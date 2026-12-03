"""Check text contrast on a document page (a tracker, worksheet, or handout).

Usage:
  python .agent/tools/contrast_check.py <page> [--port N] [--min 7] [--all]

<page> is a repo path or a site path, served by `npm run dev`. Every visible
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
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from deck_page import deck_url  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

JS=r"""
() => {
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return {r:v[0],g:v[1],b:v[2],a:v.length>3?v[3]:1}; };
  const lum = ({r,g,b}) => { const f = x => { x/=255; return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4); }; return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b); };
  const blend = (top, bot) => ({r: top.r*top.a+bot.r*(1-top.a), g: top.g*top.a+bot.g*(1-top.a), b: top.b*top.a+bot.b*(1-top.a), a:1});
  const bgOf = el => { const stack=[]; for (let e=el; e; e=e.parentElement) { const c=parse(getComputedStyle(e).backgroundColor); if (c && c.a>0) stack.push(c); if (c && c.a===1) break; } let bg={r:255,g:255,b:255,a:1}; for (let i=stack.length-1;i>=0;i--) bg=blend(stack[i],bg); return bg; };
  const out = {};
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.display==='none' || cs.visibility==='hidden') continue;
    const own = [...el.childNodes].some(n => n.nodeType===3 && n.textContent.trim());
    if (!own) continue;
    const r = el.getBoundingClientRect(); if (!r.width) continue;
    let fg = parse(cs.color); const bg = bgOf(el); fg = blend({...fg, a: fg.a*parseFloat(cs.opacity)}, bg);
    const L1=lum(fg), L2=lum(bg); const ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
    const key = `${el.tagName.toLowerCase()}.${(el.className||'').toString().split(' ')[0]} ${cs.color} on rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)})`;
    if (!out[key] || out[key].ratio > ratio) out[key] = {ratio: Math.round(ratio*100)/100, text: el.textContent.trim().slice(0,30)};
  }
  return Object.entries(out).sort((a,b)=>a[1].ratio-b[1].ratio);
}
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('page')
    ap.add_argument('--port', type=int, default=4173)
    ap.add_argument('--min', type=float, default=7.0)
    ap.add_argument('--all', action='store_true', help='also list passing color pairs')
    args = ap.parse_args()
    fails = 0
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={'width': 1100, 'height': 1000})
        page.goto(deck_url(args.page, args.port))
        page.wait_for_timeout(800)
        for media in ('screen', 'print'):
            page.emulate_media(media=media)
            pairs = page.evaluate(JS)
            low = [(k, v) for k, v in pairs if v['ratio'] < args.min]
            print(f'{media}: {len(pairs)} color pair(s), {len(low)} below {args.min}:1')
            for k, v in (pairs if args.all else low):
                flag = 'FAIL' if v['ratio'] < args.min else '    '
                print(f"  {flag} {v['ratio']:5}  {k}  \"{v['text']}\"")
            fails += len(low)
        browser.close()
    print(f'{fails} problem(s)')
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
