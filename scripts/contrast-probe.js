/* Contrast probe: measures every visible text element's color against the
   background it actually sits on (stacked translucent backgrounds included)
   and returns each distinct color pair once, at its lowest ratio:
   [[ "tag.class color on bg", { ratio, text } ], ...], lowest first.

   Shared by .agent/tools/contrast_check.py (CI, screen and print) and the
   dev server, which loads it into document pages and prints pairs under
   7:1 in its terminal. Plain browser script: defines window.__contrastPairs. */
window.__contrastPairs = function () {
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
  return Object.entries(out).sort((a, b) => a[1].ratio - b[1].ratio);
};
