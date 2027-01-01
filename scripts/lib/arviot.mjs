/** Viikkotiedon arvosanat rivien päälle. Heittää virheen, jos lähde on vajaa, jotta tiedosto ei muutu väärin. */
export function yhdistaArviot(vanhat, kuva) {
  const paiva = String(kuva?.generatedAt ?? '').slice(0, 10);
  if (!/^\d{4}-\d\d-\d\d$/.test(paiva) || Object.keys(kuva.places ?? {}).length < 100) throw new Error('lähde on vajaa');
  const muutokset = [];
  let loytyi = 0;
  const rivit = vanhat.map((r) => {
    const u = r.matched && r.placeId ? kuva.places[r.placeId] : undefined;
    if (!u || !(u.r >= 1 && u.r <= 5) || !(Number.isInteger(u.rc) && u.rc > 0)) return r;
    loytyi++;
    if ((r.fetchedAt ?? '') >= paiva) return r;
    if (u.r !== r.rating || u.rc !== r.reviewCount) muutokset.push(`${r.name}: ${r.rating} (${r.reviewCount}) -> ${u.r} (${u.rc})`);
    return { ...r, rating: u.r, reviewCount: u.rc, fetchedAt: paiva };
  });
  return { rivit, muutokset, loytyi };
}

/** Aukiolojen varasto (generated/aukiolot.json): samat kentät kuin /api/baarit-nyt, vain tämän sivuston varmat paikat. */
export function rajaaAukiolot(rivit, kuva) {
  const places = {};
  for (const r of rivit) {
    const x = r.matched && r.placeId ? kuva.places[r.placeId] : undefined;
    if (!x) continue;
    const o = {};
    if (x.a === 1) o.a = 1;
    for (const k of ['w', 'c', 'u']) if (Array.isArray(x[k]) && x[k].length) o[k] = x[k];
    if (typeof x.r === 'number' && x.rc > 0) { o.r = x.r; o.rc = x.rc; }
    if (o.a || o.w || o.c || o.r) places[r.placeId] = o;
  }
  return { generatedAt: kuva.generatedAt, base: kuva.base, days: kuva.days || 7, places };
}
