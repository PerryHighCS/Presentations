"""Check how a printable document page (a tracker or worksheet) prints.

Usage:
  python .agent/tools/print_check.py <page> [--port N] [--ws-pages N] [--out DIR]

<page> is a repo path (Decks/CSP/.../final-exam-review-packet.html) or a site path,
served by `npm run dev`. The page is printed to Letter PDF the same way
Chrome's Print does it, once for each choice in the library's print dialog:
Everything two-sided and one-sided, and each part ([data-print]) on its own:

  PAGES     the page count for each choice, against the part's
            data-print-pages (or --ws-pages, default 2, when it has none).
            "Everything" should be the sum, plus one for each `.ws-blank` (a
            blank page that keeps a part on its own sheet) when two-sided. A worksheet whose columns grow too long spills onto
            an extra page, which shows up here.
  OVERFLOW  an element that reaches past the right edge of the printable
            width, where the printer would cut it off.

With --out, each printed page is also saved as a PNG (needs pdftoppm from
poppler-utils), so you can look at the layout. Always look: this check counts
pages, it cannot tell whether the page reads well.
"""
import argparse
import os
import shutil
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from deck_page import deck_url  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

# Letter with 1in and 0.5in side margins (the library's @page rules), at 96 CSS px per inch.
PRINT_WIDTH_PX = round((8.5 - 1.5) * 96)

OVERFLOW_JS = r"""
(limit) => {
  const out = [];
  for (const el of document.querySelectorAll('main *')) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    // A table with collapsed borders draws its outer border partly outside
    // its box: measure from the last cell's box plus that cell's border.
    let right = r.right;
    if (el.tagName === 'TABLE' && cs.borderCollapse === 'collapse') {
      const cell = el.querySelector('td:last-child, th:last-child');
      if (cell) right = Math.max(right, cell.getBoundingClientRect().right + parseFloat(getComputedStyle(cell).borderRightWidth));
    }
    if (right > limit + 0.25) {
      const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50);
      out.push(`${el.tagName.toLowerCase()}${el.className ? '.' + String(el.className).split(' ')[0] : ''} "${text}" right edge ${Math.round(right * 10) / 10}px > ${limit}px`);
    }
  }
  return out.slice(0, 10);
}
"""


def pdf_pages(path):
    with open(path, 'rb') as f:
        data = f.read()
    # Count page objects; avoids depending on pdfinfo being installed.
    return data.count(b'/Type /Page') - data.count(b'/Type /Pages')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('page')
    ap.add_argument('--port', type=int, default=4173)
    ap.add_argument('--ws-pages', type=int, default=2, help='expected pages for a part with no data-print-pages')
    ap.add_argument('--out', help='save each printed page as a PNG in this folder')
    ap.add_argument('--dpi', type=int, default=70, help='PNG resolution for --out (raise it to inspect fine lines)')
    args = ap.parse_args()

    problems = 0
    tmp = tempfile.mkdtemp()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={'width': PRINT_WIDTH_PX, 'height': 1000})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(deck_url(args.page, args.port))
        page.wait_for_timeout(800)

        # The print dialog's choices (worksheet.js): Everything or one part,
        # on two-sided or one-sided paper. Everything is printed both ways;
        # a part prints the same either way, so it is printed once.
        has_dialog = page.evaluate("() => !!(window.Worksheet && Worksheet.printChoices)")
        parts_list = page.evaluate("() => Worksheet.printChoices()") if has_dialog else [{'id': 'all', 'label': 'Everything'}]
        # Expected pages: each printable part ([data-print]) declares its own
        # with data-print-pages; parts without one fall back to --ws-pages.
        # Everything is their sum, plus one per .ws-blank when two-sided (a
        # blank page that keeps a part on its own sheet).
        parts = page.evaluate(
            "() => [...document.querySelectorAll('[data-print]')].map(p =>"
            " [p.getAttribute('data-print-id'), p.getAttribute('data-print-pages')])"
        )
        expected = {pid: int(n) if n else args.ws_pages for pid, n in parts}
        choices = []
        if len(parts_list) > 1:
            blanks = page.evaluate("document.querySelectorAll('.ws-blank').length")
            total = sum(expected.values())
            choices.append(('all', 'two', 'Everything, two-sided', total + blanks))
            choices.append(('all', 'one', 'Everything, one-sided', total))
            for c in parts_list[1:]:
                choices.append((c['id'], 'two', f"{c['label']} only", expected.get(c['id'])))
        else:
            choices.append(('all', 'two', 'Everything', None))

        for value, sides, label, want in choices:
            page.evaluate(
                "([v, sides]) => { if (window.Worksheet && Worksheet.setPrint) Worksheet.setPrint({ what: v, sides });"
                " window.dispatchEvent(new Event('beforeprint')); }",
                [value, sides],
            )
            page.emulate_media(media='print')
            overflow = page.evaluate(OVERFLOW_JS, PRINT_WIDTH_PX)
            name = value if sides == 'two' else f'{value}-one-sided'
            pdf = os.path.join(tmp, f'{name}.pdf')
            page.pdf(path=pdf, format='Letter', print_background=True)
            page.emulate_media(media='screen')
            page.evaluate("() => window.dispatchEvent(new Event('afterprint'))")

            pages = pdf_pages(pdf)
            status = 'ok' if want is None or pages == want else 'FAIL'
            if status == 'FAIL':
                problems += 1
            print(f'{label}: {pages} page(s)' + (f' (expected {want})' if want is not None else '') + ('' if status == 'ok' else '  PAGES FAIL'))
            for line in overflow:
                problems += 1
                print(f'  OVERFLOW {line}')
            if args.out:
                if not shutil.which('pdftoppm'):
                    print('  (pdftoppm not found; skipping PNGs)')
                else:
                    os.makedirs(args.out, exist_ok=True)
                    subprocess.run(['pdftoppm', '-png', '-r', str(args.dpi), pdf, os.path.join(args.out, name)], check=True)
        browser.close()

    if errors:
        problems += len(errors)
        for e in errors:
            print(f'PAGE ERROR {e}')
    print(f'{problems} problem(s)')
    sys.exit(1 if problems else 0)


if __name__ == '__main__':
    main()
