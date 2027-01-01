import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome' }); let v = 0;
for (const k of ['fi', 'de', 'ja']) for (const w of [1024, 1280, 1920, 2560]) { const p = await (await b.newContext({ viewport: { width: w, height: 800 } })).newPage(); await p.goto(`https://uusi-ilme.laplandnightlife.pages.dev/${k}/`, { waitUntil: 'load' }); await p.waitForSelector('.yo-ilta'); await p.waitForTimeout(1200);
  const m = await p.evaluate(() => { const r = document.querySelector('main h1').closest('section').getBoundingClientRect(), h = document.querySelector('.yo-ilta-yla h2').getBoundingClientRect(), d = document.querySelector('.yo-ilta-yla p').getBoundingClientRect(); return { ala: Math.round(r.bottom + scrollY), paivaAlla: d.top >= h.bottom - 1 && Math.abs(d.left - h.left) < 2 }; });
  const o = m.ala <= 824 && m.paivaAlla; if (!o) v++; console.log(`${o ? 'OK  ' : 'VIKA'} ${k} ${w} ${JSON.stringify(m)}`); await p.close(); }
console.log(`koe yla: ${v} vikaa`); await b.close(); process.exit(v ? 1 : 0);
