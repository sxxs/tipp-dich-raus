// The ways through episode 1, drawn from the script itself: every choice splits the way, the drawing changes with the script.
import { lies, merken, wahlWorte } from './skript.js';

const SPUR = { garderobe: -1, buero: 1, aufzug: -1 }, NS = 'http://www.w3.org/2000/svg'; // rooms that lie beside each other
const mach = (t, a = {}, x) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (x) e.textContent = x; return e; };
const html = (t, c, x) => Object.assign(document.createElement(t), { className: c, textContent: x ?? '' });

/* Points: the start of a scene, a choice, the end. Lines: one per answer, plus the walk from the start of a scene to its first choice */
export function graph(S) {
  const gr = wahlWorte(S), P = new Map(), W = new Map(), fertig = new Map(), gilt = (z, M) => !z.wenn || (z.wenn[0] === '!' ? !M.includes(z.wenn.slice(1)) : M.includes(z.wenn));
  const punkt = (id, o) => { if (!P.has(id)) P.set(id, { id, ...o }); return id; };
  // from here to the next point; returns the number of ways to the end
  const geh = (von, art, si, zi, M, frage = '') => {
    const zieh = nach => { const k = von + '|' + (art?.i ?? '') + '|' + nach; if (von && !W.has(k)) W.set(k, { k, von, nach, ...art }); };
    if (zi < 0) { const id = punkt('s:' + S[si].id, { szene: S[si].id, titel: S[si].titel }); zieh(id); const key = id + M.slice().sort(); if (!fertig.has(key)) fertig.set(key, geh(id, null, si, 0, M)); return fertig.get(key); }
    M = [...M]; for (let i = zi; i < S[si].zeilen.length; i++) { const z = S[si].zeilen[i]; if (z.art !== 'wahl' && !gilt(z, M)) continue;
      if (z.art === 'regie' && z.b === 'merke') merken(M, z.a[0], gr); if (z.o?.merke) merken(M, z.o.merke, gr); if (z.art === 'sag') frage = z;
      if (z.art === 'regie' && z.b === 'geh') { return geh(von, art, S.findIndex(s => s.id === z.a[0]), -1, M); }
      if (z.art === 'wahl') { const id = punkt(`w:${S[si].id}:${i}`, { szene: S[si].id, frage }); zieh(id); const key = id + M.slice().sort(); if (!fertig.has(key)) fertig.set(key, z.liste.reduce((n, l, j) => { const N = [...M]; merken(N, l.o.merke, gr); return n + geh(id, { i: j, text: l.text, merke: l.o.merke, danach: l.danach.find(d => d.art === 'sag') }, si, i + 1, N); }, 0)); return fertig.get(key); } }
    if (si + 1 < S.length) return geh(von, art, si + 1, -1, M); zieh(punkt('ende', { titel: 'Ende' })); return 1;
  };
  const zahl = geh(null, null, 0, -1, []); const L = [...W.values()], rang = new Map([['s:' + S[0].id, 0]]); for (let k = 0; k < P.size; k++) for (const w of L) if (rang.has(w.von)) rang.set(w.nach, Math.max(rang.get(w.nach) ?? 0, rang.get(w.von) + 1));
  for (const p of P.values()) { p.r = rang.get(p.id); p.s = SPUR[p.szene] ?? 0; }
  // whoever remembers an answer: a spoken line that depends on it
  const merkt = []; for (const w of L) if (w.merke) for (const s of S) if (s.zeilen.some(z => z.art === 'sag' && z.wenn === w.merke) && P.has('s:' + s.id) && P.get('s:' + s.id).r > P.get(w.von).r + 1) merkt.push({ w, nach: 's:' + s.id });
  return { P, L, merkt, zahl };
}

export async function baum(box, ruhig) {
  const S = lies(await (await fetch('folgen/folge-1.txt')).text(), () => { }), { P, L, merkt, zahl } = graph(S), war = new Set(), antworten = L.filter(w => w.text);
  const kopf = html('div', 'kopf'), los = html('button', 'gross', 'Geist loslassen'), stand = html('span', '', `${zahl.toLocaleString('de-DE')} verschiedene Wege`), was = html('p', 'was', 'Lass den Geist los oder tipp auf einen Weg.'), svg = mach('svg', { role: 'img', 'aria-label': `Alle Wege durch Folge 1, ${zahl} an der Zahl` }); los.type = 'button'; kopf.append(los, stand); box.append(kopf, svg, was);
  const linie = new Map(); let geist, quer = null, lauf = 0; const max = Math.max(...[...P.values()].map(p => p.r));
  const satz = w => { was.textContent = ''; const f = P.get(w.von).frage; if (f?.text) was.append(html('span', '', `${f.wer}: ${f.text} `)); was.append(html('b', '', `„${w.text}“`)); if (w.danach) was.append(` ${w.danach.wer}: ${w.danach.text}`); };
  function male() {
    const q = box.clientWidth >= 760; if (q === quer) return; quer = q; svg.replaceChildren(); linie.clear(); const T = q ? 1160 : 340, H = q ? 330 : 40 + max * 56 + 50, mitte = q ? 190 : 150, weit = q ? 78 : 74; svg.setAttribute('viewBox', `0 0 ${q ? 1160 : 340} ${q ? 350 : H}`);
    const ort = (r, s) => { const t = q ? 34 + r * (T - 90) / max : 30 + r * 56, c = mitte + s * weit; return q ? [t, c] : [c, t]; }, xy = p => ort(p.r, p.s), bogen = (a, b, d) => { const [x1, y1] = xy(a), [x2, y2] = xy(b), z = q ? [[x1 + (x2 - x1) * .3, y1 + d], [x2 - (x2 - x1) * .3, y2 + d]] : [[x1 + d, y1 + (y2 - y1) * .3], [x2 + d, y2 - (y2 - y1) * .3]]; return `M${x1} ${y1}C${z[0]} ${z[1]} ${x2} ${y2}`; };
    for (const { w, nach } of merkt) { const a = P.get(w.von), b = P.get(nach); svg.append(mach('path', { class: 'merkt', d: bogen(a, b, q ? -150 - (b.r - a.r) * 7 : 125 + (b.r - a.r) * 5) })); }
    for (const w of L) { const a = P.get(w.von), b = P.get(w.nach), zwei = a.id[0] === 'w', d = bogen(a, b, zwei ? (a.s === b.s ? 30 : 12) * (w.i ? -1 : 1) * (b.r - a.r > 1 ? 1.6 : 1) : 0), p = mach('path', { class: 'weg', d }); if (war.has(w.k)) p.classList.add('war'); linie.set(w.k, p); svg.append(p); if (w.text) { const g = mach('path', { class: 'griff', d }); g.onclick = () => { satz(w); }; g.append(mach('title', {}, w.text)); svg.append(g); } }
    for (const p of P.values()) { const [x, y] = xy(p); if (p.id[0] === 'w') svg.append(mach('circle', { cx: x, cy: y, r: 6 })); else { svg.append(mach('circle', { cx: x, cy: y, r: 9, style: 'fill:#ffd23f' })); const oben = p.s < 0; svg.append(q ? mach('text', { x: p.id === 'ende' ? x + 6 : x - 8, y: y + (oben || p.id === 'ende' ? -22 : p.r === 1 ? 56 : 34), 'text-anchor': p.id === 'ende' ? 'end' : 'start' }, p.titel) : mach('text', { x: x + (oben ? -12 : p.s ? 14 : 16), y: y + 5 - (p.s ? 22 : 0), 'text-anchor': p.s ? 'middle' : 'start' }, p.titel)); } }
    geist = mach('g', { style: 'opacity:0' }); geist.append(mach('path', { d: 'M-13 14V-4a13 13 0 0 1 26 0V14l-6-5-7 6-7-6z', fill: '#fff', stroke: '#17161c', 'stroke-width': 1.5 }), mach('circle', { cx: -4.5, cy: -4, r: 2.4, style: 'fill:#17161c' }), mach('circle', { cx: 4.5, cy: -4, r: 2.4, style: 'fill:#17161c' })); svg.append(geist);
  }
  new ResizeObserver(male).observe(box); male();
  /* The ghost really walks: with the flags of its own answers, and it prefers what nobody has tried yet */
  const schritt = (w, ms) => new Promise(ok => { if (ruhig || document.hidden) return ok(); const p = linie.get(w.k), len = p.getTotalLength(), t0 = performance.now(); const f = now => { const u = Math.min(1, (now - t0) / ms), pt = linie.get(w.k).getPointAtLength(len * u); geist.setAttribute('transform', `translate(${pt.x} ${pt.y})`); u < 1 && box.offsetParent ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
  const offen = (id, tief = 0) => { const n = L.filter(w => w.von === id); return n.length && tief < 40 ? Math.max(...n.map(w => (w.text && !war.has(w.k) ? 1 : 0) + offen(w.nach, tief + 1))) : 0; };
  los.onclick = async () => {
    if (los.disabled) return; los.disabled = true; if (antworten.every(w => war.has(w.k))) { war.clear(); lauf = 0; linie.forEach(p => p.classList.remove('war')); }
    while (!antworten.every(w => war.has(w.k))) { lauf++; let id = 's:' + S[0].id; geist.style.opacity = 1; while (id !== 'ende') { const n = L.filter(w => w.von === id).sort((a, b) => (offen(b.nach) + !war.has(b.k)) - (offen(a.nach) + !war.has(a.k))), w = n[0]; if (w.text) satz(w); await schritt(w, w.text ? 420 : 240); war.add(w.k); linie.get(w.k).classList.add('war'); stand.textContent = `Rundgang ${lauf}: ${antworten.filter(w => war.has(w.k)).length} von ${antworten.length} Antworten probiert`; id = w.nach; } geist.style.opacity = 0; }
    was.textContent = `Fertig. Nach ${lauf} Rundgängen kennt der Geist jede Antwort. Alle Kombinationen wären ${zahl.toLocaleString('de-DE')} Rundgänge.`; los.textContent = 'Noch einmal'; los.disabled = false;
  };
}
