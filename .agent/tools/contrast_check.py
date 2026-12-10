"""Check text contrast on a document page (a tracker, worksheet, or handout).

Usage:
  python .agent/tools/contrast_check.py <page>... [--port N] [--min 7] [--all]
  python .agent/tools/contrast_check.py --all-docs [--port N]

<page> is a repo path or a site path, served by `npm run dev`. --all-docs
checks every document page under Decks/: HTML pages with
<meta name="syncdeck-doc-type" content="document">, and every Markdown file
as the page it is published as (plan.md is served as plan.html). CI runs it
that way. A Markdown page the server does not publish (404) is skipped. Every visible
element with its own text is measured against the background it actually sits
on (stacked translucent backgrounds included), on screen and in print. Each
distinct color pair is listed once, at its lowest ratio. Pairs below --min
(default 7, the repo's floor) are reported as FAIL; --all lists the passing
pairs too. Intentionally dimmed text may go to 4.5:1 (AGENTS.md); judge those
by hand.

Slides have their own checks (audit.py); this is for fillable pages, whose
colors come from the worksheet library and a course theme.
"""
import argparse
import glob
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from deck_page import deck_url  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

PROBE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'scripts', 'contrast-probe.js')


ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
DOC_META = re.compile(r'<meta\s+name=["\']syncdeck-doc-type["\']\s+content=["\']document["\']', re.I)


def document_pages():
    pages = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'Decks', '**', '*.html'), recursive=True)):
        if os.path.islink(path):  # a symlink is an index alias, not a page
            continue
        with open(path, encoding='utf-8') as f:
            if DOC_META.search(f.read()):
                pages.append(os.path.relpath(path, ROOT))
    for path in sorted(glob.glob(os.path.join(ROOT, 'Decks', '**', '*.md'), recursive=True)):
        if os.path.islink(path):
            continue
        pages.append(os.path.relpath(path[:-3] + '.html', ROOT) + '#md')
    return pages


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('pages', nargs='*')
    ap.add_argument('--all-docs', action='store_true', help='check every HTML document page under Decks/')
    ap.add_argument('--port', type=int, default=4173)
    ap.add_argument('--min', type=float, default=7.0)
    ap.add_argument('--all', action='store_true', help='also list passing color pairs')
    args = ap.parse_args()
    pages = list(args.pages) + (document_pages() if args.all_docs else [])
    if not pages:
        ap.error('give a page, or --all-docs')
    fails = 0
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={'width': 1100, 'height': 1000})
        for target in pages:
            from_md = target.endswith('#md')
            target = target.removesuffix('#md')
            resp = page.goto(deck_url(target, args.port))
            if from_md and resp and resp.status == 404:
                print(f'{target}: not published, skipped')
                continue
            if not resp or not resp.ok:
                print(f'{target}: could not load ({resp.status if resp else "no response"})')
                fails += 1
                continue
            page.wait_for_timeout(500)
            page.add_script_tag(path=PROBE)
            print(target)
            for media in ('screen', 'print'):
                page.emulate_media(media=media)
                pairs = page.evaluate('window.__contrastPairs()')
                low = [(k, v) for k, v in pairs if v['ratio'] < args.min]
                print(f'  {media}: {len(pairs)} color pair(s), {len(low)} below {args.min}:1')
                for k, v in (pairs if args.all else low):
                    flag = 'FAIL' if v['ratio'] < args.min else '    '
                    print(f"    {flag} {v['ratio']:5}  {k}  \"{v['text']}\"")
                fails += len(low)
            page.emulate_media(media='screen')
        browser.close()
    print(f'{fails} problem(s)')
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
