// virtual clock for the page: time only moves when schritt() is called. Pictures and sound come out exact, however slow the machine is
(() => {
  const rt = window.setTimeout.bind(window), rnow = performance.now.bind(performance); let vt = 1000, id = 1, q = new Map(), rafs = new Map(), offen = 0; const basis = Date.now();
  performance.now = () => vt; Date.now = () => basis + vt;
  let z = 12345; Math.random = () => (z = (z * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  window.setTimeout = (f, ms = 0, ...a) => { q.set(++id, { t: vt + Math.max(1, +ms || 0), f, a }); return id; }; window.setInterval = (f, ms = 0, ...a) => { const p = Math.max(4, +ms || 0); q.set(++id, { t: vt + p, f, a, p }); return id; };
  window.clearTimeout = window.clearInterval = i => { q.delete(i); }; window.requestAnimationFrame = f => { rafs.set(++id, f); return id; }; window.cancelAnimationFrame = i => { rafs.delete(i); };
  const zaehl = p => { offen++; const w = () => { offen--; }; p.then(w, w); return p; };
  const F = window.fetch.bind(window); window.fetch = (...a) => zaehl(F(...a)); for (const m of ['arrayBuffer', 'json', 'text']) { const o = Response.prototype[m]; Response.prototype[m] = function () { return zaehl(o.call(this)); }; }
  const O = OfflineAudioContext, dec = BaseAudioContext.prototype.decodeAudioData; BaseAudioContext.prototype.decodeAudioData = function (b) { return zaehl(dec.call(this, b)); };
  const sus = O.prototype.suspend, res = O.prototype.resume; let C = null; window.AudioContext = function () { C = new O(2, 48000 * (window.LAENGE ?? 60), 48000); Object.defineProperty(C, 'state', { get: () => 'running' }); C.resume = C.suspend = () => Promise.resolve(); return C; };
  const mc = new MessageChannel(), W = []; mc.port1.onmessage = () => W.shift()?.(); const luft = () => new Promise(r => { W.push(r); mc.port2.postMessage(0); });
  const ruhe = async () => { for (let i = 0; i < 6; i++) await luft(); const t = rnow(); while (offen && rnow() - t < 20000) { await luft(); if (!offen) for (let i = 0; i < 6; i++) await luft(); } };
  const lauf = async ms => { const ziel = vt + ms; for (;;) { let k = null, m = null; for (const [i, x] of q) if (x.t <= ziel && (!m || x.t < m.t)) { k = i; m = x; } if (!m) break; vt = Math.max(vt, m.t); if (m.p) m.t = vt + m.p; else q.delete(k); try { m.f(...m.a); } catch (e) { console.error(e); } for (let i = 0; i < 3; i++) await luft(); } vt = ziel; };
  const geboren = new Map(); const anim = () => { for (const a of document.getAnimations()) { if (!geboren.has(a)) { geboren.set(a, vt - (a.currentTime ?? 0)); a.pause(); } const t = vt - geboren.get(a), e = a.effect?.getComputedTiming().endTime ?? Infinity; if (t >= e) { a.finish(); geboren.delete(a); } else a.currentTime = t; } };
  // time stands still while the page loads; aufnehmen.cjs moves it in even steps, so every run has the same past
  const vor = async ms => { await ruhe(); await lauf(ms); const R = [...rafs.values()]; rafs.clear(); for (const f of R) f(vt); await ruhe(); anim(); }; window.VOR = async (ms, bis) => { for (let i = 0; i < ms && !(bis && document.querySelector(bis)); i += 40) await vor(40); return !bis || !!document.querySelector(bis); };
  let ton = null, tA = 0; window.LOS = async () => { z = 12345; const p = sus.call(C, tA = .02); ton = C.startRendering(); await p; };
  window.SCHRITT = async ms => { await ruhe(); tA += ms / 1000; const p = sus.call(C, tA); await res.call(C); await p; await lauf(ms); const R = [...rafs.values()]; rafs.clear(); for (const f of R) f(vt); await ruhe(); anim(); };
  window.TON = async () => { await res.call(C); const b = await ton, L = b.getChannelData(0), R = b.getChannelData(1), n = Math.min(b.length, tA * 48000 | 0), d = new Int16Array(n * 2); for (let i = 0; i < n; i++) { d[i * 2] = Math.max(-1, Math.min(1, L[i])) * 32767; d[i * 2 + 1] = Math.max(-1, Math.min(1, R[i])) * 32767; } const u = new Uint8Array(d.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
})();
