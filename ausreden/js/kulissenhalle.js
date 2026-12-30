// The event hall behind the scenes. Concrete, trusses and molton carry the light that Blender has calculated (werkzeug/halle/halle.py), the exhibits are the paper of the play.
// The camera flies through one connected space, and what lies in front of or behind its focus gets blurred like with a real lens.
import * as T from 'three';
import { card, F } from './papier.js';

export const STATIONEN = [
  ['buehne', 'Die Bühne', 'Bitte nicht auftreten.', 0], ['licht', 'Das Licht', 'Bitte nicht auspusten.', 0], ['figur', 'Die Figuren', 'Bitte nicht füttern.', 1],
  ['werkstatt', 'Die Werkstatt', 'Bitte einzeln reden.', -1], ['archiv', 'Das Archiv', 'Bitte nichts verraten.', 1], ['papierkorb', 'Der Papierkorb', 'Hauptwerk. Nicht leeren!', -1]
];
const MASS = { werkstatt: 1.5, archiv: 1.35, papierkorb: 1.45 }, HOEHE = { werkstatt: 2.18, archiv: .14, papierkorb: 1.86 };
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const lade = src => new Promise((ok, nein) => { const i = new Image(); i.onload = () => { const t = new T.CanvasTexture(i); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; ok(t); }; i.onerror = nein; i.src = src; });

export async function halle(R, S, rueckseiten) {
  const [D, licht, wand, boden] = await Promise.all([import('../kulissen/halle/halle.js').then(m => m.default), ...['licht', 'wand', 'boden'].map(n => lade(`kulissen/halle/${n}.webp`))]); for (const t of [wand, boden]) t.wrapS = t.wrapT = 1002; licht.channel = 1;
  const stoffe = [], G = {}, stell = (g, m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); g.add(m); return m; };
  const basis = o => { const m = new T.MeshBasicMaterial(o); stoffe.push([m, new T.Color(m.color)]); return m; };
  /* floor and walls: close-up of the concrete times the light */
  for (const f of D.flaechen) { const [p, a, b] = [f.p, f.a, f.b].map(v => new T.Vector3(...v)), g = new T.BufferGeometry(), E = [p, p.clone().add(a), p.clone().add(a).add(b), p.clone().add(b)], [x, y, w, h] = f.r, lu = a.length() / 12, lv = b.length() / 12, u0 = f.n === 'schildwand' ? .07 : 0;
    g.setAttribute('position', new T.Float32BufferAttribute(E.flatMap(q => [q.x, q.y, q.z]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute([u0, 0, u0 + lu, 0, u0 + lu, lv, u0, lv], 2)); g.setAttribute('uv1', new T.Float32BufferAttribute([x, y, x + w, y, x + w, y + h, x, y + h].map((q, i) => (q + (i % 2 === 0 ? (i === 0 || i === 6 ? 1 : -1) : (i < 4 ? 1 : -1))) / 2048), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    S.add(new T.Mesh(g, basis({ map: f.k ? { wand, boden }[f.k] : null, lightMap: licht, lightMapIntensity: Math.PI * (f.k ? 2.2 : 1), side: 2 }))); }
  /* everything of metal, cloth and wood: one mesh, the light sits in its corners */
  { const q = bytes(D.ort), P = new Uint16Array(q.buffer), p = new Float32Array(D.n * 3); for (let i = 0; i < p.length; i++) p[i] = D.lo[i % 3] + (D.hi[i % 3] - D.lo[i % 3]) * P[i] / 65535; const c = bytes(D.licht), l = new Float32Array(c.length); for (let i = 0; i < l.length; i++) { const v = c[i] / 255; l[i] = v < .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(l, 3)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(D.ecken).buffer), 1)); S.add(new T.Mesh(g, basis({ vertexColors: true, side: 2 }))); }
  /* lamps: a lens brighter than white, a halo, and the beam in the haze */
  const strahl = []; { const linse = new T.PlaneGeometry(1, 1), scheibe = { vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', transparent: true, depthWrite: false, blending: 2, side: 2 };
    for (const l of D.lampen) { const d = new T.Vector3(...l.d), farbe = new T.Color(...l.f), g = new T.Group(); g.position.set(...l.p); g.lookAt(g.position.clone().add(d)); S.add(g);
      const m = new T.Mesh(linse, new T.ShaderMaterial({ ...scheibe, uniforms: { f: { value: farbe }, k: { value: 1 } }, fragmentShader: 'varying vec2 u; uniform vec3 f; uniform float k; void main(){float r=length(u-.5)*2.; gl_FragColor=vec4(mix(f,vec3(1.),.45)*(smoothstep(.36,.3,r)*7.+pow(max(0.,1.-r),3.)*1.2)*k,1.);}' })); m.scale.setScalar(l.g * 6.2); m.position.z = .06; g.add(m); strahl.push([m.material.uniforms.k, 1]);
      const L = Math.min(l.l * .92, 13), R1 = Math.tan(l.w * Math.PI / 400) * L, K = 28, P = [], I = [], U = []; for (let i = 0; i <= K; i++) { const w = i / K * 6.2832; P.push(Math.cos(w) * l.g * .8, Math.sin(w) * l.g * .8, .08, Math.cos(w) * (R1 + l.g), Math.sin(w) * (R1 + l.g), L); U.push(i / K, 0, i / K, 1); if (i < K) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
      const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); q.setIndex(I);
      const dunst = new T.Mesh(q, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: 2, side: 2, uniforms: { f: { value: farbe }, k: { value: 1 } }, vertexShader: 'varying float t; varying vec3 n,v,w; void main(){t=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); v=-p.xyz; w=(modelMatrix*vec4(position,1.)).xyz; n=normalMatrix*vec3(position.xy,0.); gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float t; varying vec3 n,v,w; uniform vec3 f; uniform float k; void main(){float r=pow(clamp(abs(dot(n,v))/max(1e-4,length(n)*length(v)),0.,1.),2.4); float s=.8+.2*sin(w.x*.7+w.y*1.1+sin(w.z*.6)*2.); gl_FragColor=vec4(f*r*s*pow(clamp(1.-t,0.,1.),1.7)*smoothstep(0.,.5,length(v)/8.)*k,1.);}' })); g.add(dunst); strahl.push([dunst.material.uniforms.k, .13 * l.k]); } }
  S.fog = new T.Fog('#0d1117', 30, 130);
  /* the exhibits of paper that stand in the corners */
  const bau = {
    werkstatt(g) { 
      stell(g, card(1.4, 2.6, k => { k.rect(-.05, .2, .1, 1.2, F.tusche, { edge: .02 }); k.ell(0, .2, .5, .14, F.tusche); k.kurve([[-.34, 1.3], [.34, 1.3], [.36, 2.3], [-.36, 2.3]], '#8d96a0'); for (let i = 0; i < 4; i++) k.line([[-.26, 1.5 + i * .2], [.26, 1.5 + i * .2]], F.tusche, .03); }), -1.15, 1.25, .5);
      stell(g, card(2.2, 1.8, k => { k.rect(-1, .1, 2, 1.5, F.tusche); for (let i = 0; i < 19; i++) { const h = .12 + .5 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6)); k.flat(-.88 + i * .094, .85 - h, .055, h * 2, i % 5 === 3 ? F.rot : F.gelb); } }), .75, 1.25, .3);
      stell(g, card(2.4, 1.5, k => { k.rect(-1.1, .1, 2.2, 1.2, F.creme); k.text('Halt! Wer ist da?', 0, .62, .18); }), 0, 3.15, -.6); },
    archiv(g) { stell(g, card(3, 3.9, k => { k.rect(-1.35, .05, 2.7, 3.7, '#4d6b63'); for (let i = 0; i < 4; i++) { k.rect(-1.2, .22 + i * .88, 2.4, .74, '#5f8278', { edge: .03 }); k.rect(-.42, .56 + i * .88, .84, .24, F.creme, { edge: .02 }); k.text(['Q–Z', 'I–P', 'D–H', 'A–C'][i], 0, .61 + i * .88, .16, F.tusche, 'Atkinson'); k.rect(-.2, .34 + i * .88, .4, .1, F.gold, { edge: .015 }); } }), -.3, 0, .1);
      stell(g, card(1.5, 1.9, k => { k.g.strokeStyle = '#8d96a0'; k.g.lineWidth = .16; k.g.beginPath(); k.g.arc(0, 1.05, .34, 0, Math.PI); k.g.stroke(); k.kurve([[-.62, .1], [.62, .1], [.62, 1.12], [-.62, 1.12]], F.gold); k.dot(0, .68, .13, F.tusche); k.cut([[-.06, .65], [.06, .65], [.1, .3], [-.1, .3]], F.tusche, { edge: 0 }); }), 1.35, 0, .8); stell(g, card(1.6, 1, k => { k.cut([[-.7, .1], [.6, .1], [.72, .8], [-.6, .85]], F.creme); for (let i = 0; i < 3; i++) k.line([[-.45, .3 + i * .16], [.45, .3 + i * .16]], '#8a7a6a', .03); }, { cast: false }), -.5, 3.68, .05); },
    papierkorb(g) { const korb = k => { k.cut([[-.62, .05], [.62, .05], [.85, 1.5], [-.85, 1.5]], '#8d96a0'); for (let i = -3; i < 4; i++) k.line([[i * .17, .15], [i * .23, 1.4]], '#4c545c', .04); for (const y of [.5, .95]) k.line([[-.66 - y * .1, y], [.66 + y * .1, y]], '#4c545c', .04); k.rect(-.9, 1.38, 1.8, .16, '#6c757e'); }; const knuell = k => { k.cut([[-.4, .25], [-.15, .05], [.25, .1], [.42, .4], [.2, .75], [-.2, .72], [-.45, .5]], F.creme, { jit: .08 }); k.line([[-.2, .3], [.05, .5], [.2, .35]], '#a99a86', .03); k.line([[-.1, .62], [.05, .5]], '#a99a86', .03); };
      for (const [x, y, z, r] of [[-.35, 2.35, -.05, .3], [.3, 2.4, -.08, 1.2], [0, 2.62, -.12, 2.2]]) stell(g, card(1, .9, knuell), x, y, z).rotation.z = r > 2 ? .4 : r > 1 ? -.3 : .1; stell(g, card(2, 1.7, korb), 0, 1.05, .1); stell(g, card(1, .9, knuell), 1.05, 1.02, .45); stell(g, card(1, .9, knuell), 1.75, 0, 1.3);
    }
  };
  for (const id in bau) { const g = G[id] = new T.Group(), [x, y, z] = D.station[id]; bau[id](g); g.position.set(x, y + HOEHE[id], z); g.scale.setScalar(MASS[id]); S.add(g); rueckseiten(g); }
  /* the signs on the wall: enamel, an arrow at one end, four screws */
  const zeichen = STATIONEN.map(([id, name, bitte, wohin]) => { const c = document.createElement('canvas'), b = 1024, h = 224; c.width = b; c.height = h; const g = c.getContext('2d'), s = 86; g.beginPath();
    if (wohin < 0) { g.moveTo(8, h / 2); g.lineTo(s, 8); g.lineTo(b - 8, 8); g.lineTo(b - 8, h - 8); g.lineTo(s, h - 8); } else if (wohin > 0) { g.moveTo(b - 8, h / 2); g.lineTo(b - s, 8); g.lineTo(8, 8); g.lineTo(8, h - 8); g.lineTo(b - s, h - 8); } else g.rect(8, 8, b - 16, h - 16); g.closePath(); const v = g.createLinearGradient(0, 0, b * .4, h); v.addColorStop(0, '#fffdf4'); v.addColorStop(.5, '#efe9da'); v.addColorStop(1, '#ddd6c5'); g.fillStyle = v; g.fill(); g.strokeStyle = '#a99f8b'; g.lineWidth = 5; g.stroke();
    const x = wohin < 0 ? s + 34 : wohin > 0 ? 44 : 190; g.fillStyle = '#17131a'; g.textBaseline = 'alphabetic'; g.font = '84px Bowlby'; g.fillText(name, x, 112); g.font = '700 50px Atkinson'; g.fillStyle = '#5a5058'; g.fillText(bitte, x + 3, 180);
    if (!wohin) { g.fillStyle = '#b3241c'; g.beginPath(); g.moveTo(100, 40); g.lineTo(160, 108); g.lineTo(120, 108); g.lineTo(120, 184); g.lineTo(80, 184); g.lineTo(80, 108); g.lineTo(40, 108); g.fill(); } for (const [i, j] of [[wohin < 0 ? s + 8 : 30, 30], [wohin > 0 ? b - s - 8 : b - 30, 30], [wohin < 0 ? s + 8 : 30, h - 30], [wohin > 0 ? b - s - 8 : b - 30, h - 30]]) { g.fillStyle = '#8b8d8f'; g.beginPath(); g.arc(i, j, 9, 0, 7); g.fill(); g.strokeStyle = '#3f4143'; g.lineWidth = 3; g.beginPath(); g.moveTo(i - 6, j - 4); g.lineTo(i + 6, j + 4); g.stroke(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = new T.Mesh(new T.PlaneGeometry(5.3, 1.16), basis({ map: t, transparent: true, color: '#e6e0d6' })), sch = new T.Mesh(new T.PlaneGeometry(5.7, 1.5), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u; void main(){vec2 d=smoothstep(vec2(0.),vec2(.07,.24),u)*smoothstep(vec2(0.),vec2(.07,.24),1.-u);gl_FragColor=vec4(0.,0.,0.,.62*d.x*d.y);}' })); S.add(sch, m); return { id, m, sch }; });
  const [, wy, wz] = D.station.wand; let hoch = false;
  const haenge = eng => { hoch = eng; zeichen.forEach((z, i) => { const s = eng ? 0 : i % 2 ? 1 : -1, r = eng ? i : i / 2 | 0, y = eng ? 6.95 - r * 1.22 : 6.2 - r * 1.75; z.m.position.set(eng ? 0 : s * 2.95, wy + y, wz + .09); z.m.rotation.z = [.008, -.012, .006, -.005, .011, -.008][i]; z.sch.position.set(z.m.position.x + .1, z.m.position.y - .16, wz + .03); z.sch.rotation.z = z.m.rotation.z; }); };
  /* on a wide screen the signs that point left hang left */
  const ordne = () => { if (hoch) return; const l = ['buehne', 'werkstatt', 'papierkorb'], r = ['licht', 'figur', 'archiv']; [[l, -1], [r, 1]].forEach(([a, s]) => a.forEach((id, i) => { const z = zeichen.find(q => q.id === id); z.m.position.set(s * 2.95, wy + 6.2 - i * 1.75, wz + .09); z.sch.position.set(z.m.position.x + .1, z.m.position.y - .16, wz + .03); })); };

  /* the picture: first the hall into a buffer, then through the lens. If the device is too slow, without blur */
  const quer = new T.BufferGeometry(); quer.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const ziel = new T.WebGLRenderTarget(4, 4, { type: 1016, samples: 4, generateMipmaps: true, minFilter: 1008, depthTexture: new T.DepthTexture(4, 4) }), SL = new T.Scene(), KL = new T.PerspectiveCamera();
  const linse = new T.ShaderMaterial({ depthTest: false, depthWrite: false, defines: { N: 48 }, uniforms: { bild: { value: ziel.texture }, tiefe: { value: ziel.depthTexture }, px: { value: new T.Vector2() }, nah: { value: .1 }, fern: { value: 200 }, scharf: { value: 10 }, blende: { value: 1 }, spiel: { value: 1.5 }, gr: { value: 20 }, zeit: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 u; uniform sampler2D bild, tiefe; uniform vec2 px; uniform float nah, fern, scharf, blende, spiel, gr, zeit;
      float z(vec2 p){ float d=texture2D(tiefe,p).x*2.-1.; return 2.*nah*fern/(fern+nah-d*(fern-nah)); }
      float kreis(float d){ float a=max(0.,abs(d-scharf)-spiel)*sign(d-scharf); return clamp(a/d*blende,-1.,1.)*gr; }
      vec3 hol(vec2 p, float g){ vec3 c=textureLod(bild,p,g).rgb; return c.r>=0.&&c.g>=0.&&c.b>=0.?min(c,vec3(2.6)):vec3(0.); }
      float wuerfel(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+zeit)*43758.5453); }
      void main(){ float d0=z(u), c0=abs(kreis(d0)), w0=wuerfel(gl_FragCoord.xy*.37); vec3 s=hol(u,0.); float g=1.;
        for(int i=1;i<N;i++){ float f=(float(i)+w0*.5)/float(N), r=sqrt(f)*gr, w=float(i)*2.39996+w0*.6; vec2 q=u+vec2(cos(w),sin(w))*r*px; float d=z(q), c=abs(kreis(d)); if(d>d0) c=min(c,c0*1.6); float m=smoothstep(r-1.2,r+1.2,c); s+=mix(s/g,hol(q,clamp(log2(c*.3),0.,2.6)),m); g+=1.; }
        vec3 c=s/g; vec3 h=max(c-.8,0.); c=min(c,.8)+.2*(1.-exp(-h*3.)); vec2 e=u-.5; c*=1.-dot(e,e)*.62; gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(wuerfel(gl_FragCoord.xy)-.5)*.026; }` }); const flaeche = new T.Mesh(quer, linse); flaeche.frustumCulled = false; SL.add(flaeche);
  let maß = [1, 1], guete = 2, lang = 0, bilder = 0, hell = 0, dunst = 1, zahl = null; const fest = /schoen/.test(location.search);
  const v = new T.Vector3();
  return {
    D, G, zeichen, get guete() { return guete; }, get zahl() { return zahl; },
    groesse(w, h) { const p = Math.min(devicePixelRatio || 1, guete > 1 ? 2 : 1.25); maß = [w, h]; R.setPixelRatio(p); R.setSize(w, h, false); ziel.setSize(w * p | 0, h * p | 0); linse.uniforms.px.value.set(1 / w / p, 1 / h / p); linse.uniforms.gr.value = Math.min(26, h * p / 48); const eng = w / h < .95; haenge(eng); ordne(); },
    /* where a sign is on the screen: left, top, right, bottom */
    rahmen(C, z) { const q = []; for (const [i, j] of [[-1, -1], [1, 1]]) { v.set(z.m.position.x + i * 2.65, z.m.position.y + j * .58, z.m.position.z).project(C); q.push((v.x + 1) / 2 * maß[0], (1 - v.y) / 2 * maß[1]); } return [q[0], q[3], q[2], q[1]]; },
    dimm(k, nebel) { dunst += (nebel - dunst) * .06; const x = k + dunst; if (Math.abs(x - hell) < .004 && (k < 1 || hell === x)) return; hell = x; for (const [m, c] of stoffe) m.color.copy(c).multiplyScalar(k); for (const [u, w] of strahl) u.value = w * k * (w < 1 ? dunst : 1); },
    male(C, scharf, blende, spiel, dt) { if (guete < 1 && !fest) return R.render(S, C); const n = linse.uniforms; n.nah.value = C.near; n.fern.value = C.far; n.scharf.value = scharf; n.blende.value = blende; n.spiel.value = spiel; n.zeit.value = (n.zeit.value + .37) % 7; R.setRenderTarget(ziel); R.render(S, C); zahl = { ...R.info.render }; R.setRenderTarget(null); R.render(SL, KL);
      if (!fest && document.visibilityState === 'visible') { bilder++; if (bilder > 20) lang += dt; if (bilder === 65) { const t = lang / 45; if (t > .03) { guete--; this.groesse(...maß); } bilder = lang = 0; } } }
  };
}
