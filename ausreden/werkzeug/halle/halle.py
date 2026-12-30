"""Bakes the light of the event hall behind the scenes with Blender (pip install bpy pillow numpy). The page flies through it in real time, the light is already in it.
python halle.py <out folder> <samples> [kachel|flaechen|teile|alles]
kachel: wand.webp, boden.webp, close-ups of the concrete to repeat. flaechen: licht.webp, the light on floor, walls and signpost wall. teile: halle.js, trusses, cases, molton with light per corner, and where everything stands.
Coordinates in this file are those of the page: x right, y up, z towards the audience. 4 units are about a grown-up. The stage stands at 0, the floor of the hall lies at -1."""
import bpy, json, math, os, random, sys, base64
import numpy as np
from mathutils import Vector
from PIL import Image
ZIEL, PROBEN, TEIL = sys.argv[1], int(sys.argv[2]), (sys.argv[3:] or ['alles'])[0]; random.seed(4)
X, HINTEN, VORN, U, H = 34, -34, 54, -1, 17
STATION = dict(figur=(25, 0, -9), werkstatt=(-25, U, -9), archiv=(25, U, 15), papierkorb=(-25, U, 15), wand=(0, U, 30))
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; col = sc.collection
B = lambda p: Vector((p[0], -p[2], p[1]))
def neu(name, d): o = bpy.data.objects.new(name, d); col.objects.link(o); return o

# ---------- materials ----------
def stoff(name, f): m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; f(n, l, n['Principled BSDF']); return m
def rau(n, l, skala, detail=8, r=.6, streck=None):
    c = n.new('ShaderNodeTexCoord'); t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = skala; t.inputs['Detail'].default_value = detail; t.inputs['Roughness'].default_value = r; q = c.outputs['Object']
    if streck: k = n.new('ShaderNodeMapping'); k.inputs['Scale'].default_value = streck; l.new(q, k.inputs[0]); q = k.outputs[0]
    l.new(q, t.inputs['Vector']); return t.outputs['Fac']
def stufe(n, l, q, a, b):
    r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    for x, (s, f) in zip(e, (a, b)): x.position = s; x.color = (*f, 1) if isinstance(f, tuple) else (f, f, f, 1)
    l.new(q, r.inputs[0]); return r.outputs[0]
def mal(n, l, a, b): m = n.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.blend_type = 'MULTIPLY'; m.inputs[0].default_value = 1; l.new(a, m.inputs[6]); l.new(b, m.inputs[7]); return m.outputs[2]
def buckel(n, l, p, q, kraft, weite, vor=None):
    u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = kraft; u.inputs['Distance'].default_value = weite; l.new(q, u.inputs['Height']); vor and l.new(vor, u.inputs['Normal']); l.new(u.outputs[0], p.inputs['Normal']); return u.outputs[0]
def nah(boden):  # the close-up: pores, stains, runs, cracks
    def f(n, l, p):
        c = mal(n, l, stufe(n, l, rau(n, l, .55, 10, .68), (.3, (.25, .243, .235)), (.7, (.42, .41, .39))), stufe(n, l, rau(n, l, 8, 12, .78), (.25, .6), (.7, 1.05)))
        c = mal(n, l, c, stufe(n, l, rau(n, l, 1.1, 9, .7), (.4, .5), (.55, 1)) if boden else stufe(n, l, rau(n, l, 1, 6, .6, (2.2, 2.2, .16)), (.36, .62), (.6, 1)))
        v = n.new('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value = .2; k = n.new('ShaderNodeTexCoord'); w = n.new('ShaderNodeMix'); w.data_type = 'VECTOR'; w.inputs[0].default_value = .22; t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 1.6; t.inputs['Detail'].default_value = 8; l.new(k.outputs['Object'], t.inputs['Vector']); l.new(k.outputs['Object'], w.inputs[4]); l.new(t.outputs['Color'], w.inputs[5]); l.new(w.outputs[1], v.inputs['Vector']); c = mal(n, l, c, stufe(n, l, v.outputs['Distance'], (0, .62), (.0025, 1)))
        l.new(c, p.inputs['Base Color']); p.inputs['Roughness'].default_value = .9; a = buckel(n, l, p, rau(n, l, 1.7, 8, .6), .35, .12); buckel(n, l, p, stufe(n, l, rau(n, l, 24, 6, .8), (.3, 0.), (.45, 1.)), .35 if boden else .5, .04, a)
    return f
def fern(hell): return lambda n, l, p: (l.new(mal(n, l, stufe(n, l, rau(n, l, .11, 6, .6), (.3, hell * .62), (.7, hell * 1.15)), stufe(n, l, rau(n, l, .3, 5, .6, (1, 1, .15)), (.3, .72), (.65, 1))), p.inputs['Base Color']), setattr(p.inputs['Roughness'], 'default_value', .85))
def glatt(farbe, r=.6, metall=0): return lambda n, l, p: (setattr(p.inputs['Base Color'], 'default_value', (*farbe, 1)), setattr(p.inputs['Roughness'], 'default_value', r), setattr(p.inputs['Metallic'], 'default_value', metall))
M = {k: stoff(k, f) for k, f in dict(nahwand=nah(False), nahboden=nah(True), fernwand=fern(.4), fernboden=fern(.3), decke=glatt((.05, .05, .055)), alu=glatt((.62, .64, .67), .42, .55), stahl=glatt((.3, .31, .32), .5, .4), lack=glatt((.05, .05, .056), .5), holz=glatt((.2, .13, .075), .8), tuch=glatt((.06, .058, .064), .95), gummi=glatt((.03, .03, .03), .9), band=glatt((.7, .7, .66), .7), gelb=glatt((.75, .45, .03), .6), rot=glatt((.5, .04, .03), .6), tor=glatt((.16, .2, .22), .55, .3), buehne=glatt((.03, .03, .035), .7), innen=glatt((.75, .72, .66), .6), glut=lambda n, l, p: (setattr(p.inputs['Emission Color'], 'default_value', (1, .74, .42, 1)), setattr(p.inputs['Emission Strength'], 'default_value', 5))).items()}

def matt(a):  # screed that has been driven over for forty years: soft clouds read as a polished shine, so they go, and grain, pits, scratches and stains come instead. a: linear picture
    from PIL import ImageDraw
    r = np.random.default_rng(3); n = a.shape[0]; q2 = np.fft.fftfreq(n)[:, None] ** 2 + np.fft.rfftfreq(n)[None] ** 2; weich = lambda x, s: np.fft.irfft2(np.fft.rfft2(x) * np.exp(-2 * (math.pi * s) ** 2 * q2), (n, n)); g = a.mean(2); g = g / weich(g, 14) ** .85; g /= g.mean(); rausch = lambda s: (lambda q: q / q.std())(weich(r.standard_normal((n, n)), s))
    g = 1 + (g - 1) * .9 + .085 * rausch(.7) + .06 * rausch(2) + .045 * rausch(9) + .05 * rausch(70); g *= 1 - .4 * np.clip(rausch(1.1) - 2.1, 0, 1); g *= 1 + .3 * np.clip(rausch(1.0) - 2.3, 0, 1)  # stones and pits
    b = Image.new('F', (n, n), 0); d = ImageDraw.Draw(b)
    for _ in range(260): x, y = r.uniform(0, n, 2); w = r.normal(.6, .5); l = r.uniform(20, 240); d.line((x, y, x + math.cos(w) * l, y + math.sin(w) * l), fill=float(r.uniform(-.5, .9)), width=1)
    g *= 1 + .16 * weich(np.asarray(b), .7)
    b = Image.new('F', (n, n), 0); d = ImageDraw.Draw(b)
    for _ in range(9): x, y = r.uniform(0, n, 2); k = r.uniform(14, 70); [d.ellipse((x + u - k * v, y + w - k * v, x + u + k * v, y + w + k * v), fill=1.) for u, w, v in zip(r.normal(0, k * .5, 6), r.normal(0, k * .5, 6), r.uniform(.3, .9, 6))]
    g *= 1 - .3 * weich(np.asarray(b), 5) * np.clip(.8 + .25 * rausch(5), 0, 1.2)
    return np.clip(g, .25, 1.6)[..., None] * np.array([1.03, 1, .955]) * .3

# ---------- flat faces with a picture of their light: corner, two edges, metres of concrete per repeat, place in the picture of 2048 ----------
wx, wh = 6.1, 8.2; wz = STATION['wand'][2]; F = []
def flaeche(name, p, a, b, m, rect, kachel=None): F.append(dict(name=name, p=p, a=a, b=b, m=m, r=rect, k=kachel))
flaeche('boden', (-X, U, VORN), (2 * X, 0, 0), (0, 0, HINTEN - VORN), 'fernboden', (0, 0, 1100, 1392), 'boden')
flaeche('hinten', (-X, U, HINTEN), (2 * X, 0, 0), (0, H, 0), 'fernwand', (0, 1400, 1100, 290), 'wand'); flaeche('vorn', (X, U, VORN), (-2 * X, 0, 0), (0, H, 0), 'fernwand', (0, 1700, 1100, 290), 'wand')
flaeche('links', (-X, U, VORN), (0, 0, HINTEN - VORN), (0, H, 0), 'fernwand', (1108, 0, 936, 190), 'wand'); flaeche('rechts', (X, U, HINTEN), (0, 0, VORN - HINTEN), (0, H, 0), 'fernwand', (1108, 198, 936, 190), 'wand')
flaeche('decke', (-X, U + H, HINTEN), (2 * X, 0, 0), (0, 0, VORN - HINTEN), 'decke', (1108, 396, 390, 500))
flaeche('schildwand', (-wx, U, wz), (2 * wx, 0, 0), (0, wh, 0), 'fernwand', (1108, 904, 930, 600), 'wand'); flaeche('schildrueck', (wx, U, wz - .7), (-2 * wx, 0, 0), (0, wh, 0), 'fernwand', (1108, 1512, 700, 460), 'wand')
flaeche('schildlinks', (-wx, U, wz - .7), (0, 0, .7), (0, wh, 0), 'fernwand', (1816, 1512, 40, 460), 'wand'); flaeche('schildrechts', (wx, U, wz), (0, 0, -.7), (0, wh, 0), 'fernwand', (1864, 1512, 40, 460), 'wand'); flaeche('schildoben', (-wx, U + wh, wz), (2 * wx, 0, 0), (0, 0, -.7), 'fernwand', (1108, 1980, 900, 50), 'wand')
flaeche('podium', (-9, -.06, 4.4), (18, 0, 0), (0, 0, -18.4), 'buehne', (1508, 396, 490, 500))
def flaechen():
    me = bpy.data.meshes.new('flaechen'); v, f, uv, mi = [], [], [], []; namen = []
    for q in F:
        p, a, b = map(Vector, (q['p'], q['a'], q['b'])); i = len(v); v += [B(p), B(p + a), B(p + a + b), B(p + b)]; f.append((i, i + 1, i + 2, i + 3)); x, y, w, h = q['r']; uv += [(x / 2048, y / 2048), ((x + w) / 2048, y / 2048), ((x + w) / 2048, (y + h) / 2048), (x / 2048, (y + h) / 2048)]
        if q['m'] not in namen: namen.append(q['m']); me.materials.append(M[q['m']])
        mi.append(namen.index(q['m']))
    me.from_pydata(v, [], f); u = me.uv_layers.new(name='licht'); [setattr(u.data[i], 'uv', c) for i, c in enumerate(uv)]; [setattr(q, 'material_index', m) for q, m in zip(me.polygons, mi)]; return neu('flaechen', me)

# ---------- parts with light per corner ----------
V, FL, MI, GL = [], [], [], []; MN = list(M)
def dazu(v, f, m, glattig=False): i = len(V); V.extend(v); FL.extend(tuple(i + k for k in q) for q in f); MI.extend([MN.index(m)] * len(f)); GL.extend([glattig] * len(f))
def quader(x, y, z, a, b, c, m, fein=1.6, dreh=0, seiten='xXyYzZ'):  # centre, sizes along x y z
    co, si = math.cos(dreh), math.sin(dreh); O, D = (x, y, z), (a, b, c)
    for s in seiten:
        k = 'xyz'.index(s.lower()); u, w = (k + 1) % 3, (k + 2) % 3; g = 1 if s.isupper() else -1; nu, nw = max(1, round(D[u] / fein)), max(1, round(D[w] / fein)); v = []
        for i in range(nu + 1):
            for j in range(nw + 1): p = [0, 0, 0]; p[k] = g * D[k] / 2; p[u] = (i / nu - .5) * D[u]; p[w] = (j / nw - .5) * D[w]; v.append((O[0] + p[0] * co + p[2] * si, O[1] + p[1], O[2] - p[0] * si + p[2] * co))
        dazu(v, [(q := i * (nw + 1) + j, q + nw + 1, q + nw + 2, q + 1)[::g] for i in range(nu) for j in range(nw)], m)
def rohr(a, b, r, m, ecken=6, fein=2.2):
    a, b = Vector(a), Vector(b); d = b - a; L = d.length; d.normalize(); u = d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized(); w = d.cross(u); n = max(1, round(L / fein)); v = [a + d * L * k / n + (u * math.cos(i * math.tau / ecken) + w * math.sin(i * math.tau / ecken)) * r for k in range(n + 1) for i in range(ecken)]
    dazu([tuple(p) for p in v], [(k * ecken + i, k * ecken + (i + 1) % ecken, (k + 1) * ecken + (i + 1) % ecken, (k + 1) * ecken + i) for k in range(n) for i in range(ecken)], m, True)
def traverse(a, b, s=.8, m='alu'):
    a, b = Vector(a), Vector(b); d = b - a; L = d.length; d.normalize(); u = d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized(); w = d.cross(u); E = [(u * i + w * j) * s / 2 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; n = max(2, round(L / s / 1.05))
    for e in E: rohr(a + e, b + e, .065, m)
    for k in range(n):
        for i in range(4): e, g = E[i], E[(i + 1) % 4]; rohr(a + d * L * k / n + (e if k % 2 else g), a + d * L * (k + 1) / n + (g if k % 2 else e), .03, m, 4, 9)
def vorhang(a, b, y0, y1, tief=.34):
    a, b = Vector(a), Vector(b); d = b - a; L = d.length; d.normalize(); q = Vector((-d.z, 0, d.x)); nx, nz = round(L / .2), 7; v = []
    for k in range(nz + 1):
        for i in range(nx + 1): s = L * i / nx; t = k / nz; v.append(tuple(a + d * s + q * (tief * (1.25 - .5 * t) * math.sin(s * 4.6 + .8 * math.sin(s * .9)) + .15 * math.sin(s * .7 + t)) + Vector((0, y0 + (y1 - y0) * t, 0))))
    dazu(v, [(p := k * (nx + 1) + i, p + 1, p + nx + 2, p + nx + 1) for k in range(nz) for i in range(nx)], 'tuch', True)
def kiste(x, y, z, a, b, c, dreh=0):  # a flight case: black boards, metal edges, castors
    quader(x, y + .16 + b / 2, z, a, b, c, 'lack', .8, dreh); co, si = math.cos(dreh), math.sin(dreh); P = lambda i, j, k: (x + i * a / 2 * co + k * c / 2 * si, y + .16 + (j + 1) * b / 2, z - i * a / 2 * si + k * c / 2 * co); e = .045
    for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1)): rohr(P(i, j, -1), P(i, j, 1), e, 'alu', 4, 1.2); rohr(P(-1, i, j), P(1, i, j), e, 'alu', 4, 1.2); rohr(P(i, -1, j), P(i, 1, j), e, 'alu', 4, 1.2)
    for t in (.62,): rohr(tuple(Vector(P(-1, 2 * t - 1, 1))), tuple(Vector(P(1, 2 * t - 1, 1))), .03, 'stahl', 4, 1.2)
    for i in (-.8, .8):
        for k in (-.7, .7): p = P(i, -1, k); quader(p[0], y + .08, p[2], .16, .16, .16, 'gummi', 1, dreh)
        p = P(i * .6, .24, 1.01); quader(*p, .26, .28, .05, 'alu', 1, dreh)
LAMPEN = []
def lampe(p, ziel, farbe, watt, winkel=36, weich=.6, gross=.34, kegel=1):  # a stage lamp that hangs, its light, and for the page: lens and beam in the haze
    a, z = Vector(p), Vector(ziel); d = (z - a).normalized(); rohr(a - d * .75, a, gross, 'lack', 10, .8); rohr(a - d * .4, a - d * .4 + Vector((0, .9, 0)), .05, 'stahl', 4); l = bpy.data.lights.new('l', 'SPOT'); l.energy = watt; l.color = farbe; l.spot_size = math.radians(winkel); l.spot_blend = weich; l.shadow_soft_size = .18; o = neu('l', l); o.location = B(a + d * .12); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (B(z) - B(a)).to_track_quat('-Z', 'Y'); LAMPEN.append(dict(p=[round(c, 2) for c in a + d * .04], d=[round(c, 3) for c in d], f=farbe, w=winkel, g=gross, k=kegel, l=round((z - a).length, 1)))
def scheibe(p, r, m, ecken=16): x, y, z = p; dazu([(x, y, z)] + [(x + math.cos(i * math.tau / ecken) * r, y, z + math.sin(i * math.tau / ecken) * r) for i in range(ecken)], [(0, (i + 1) % ecken + 1, i + 1) for i in range(ecken)], m)
def kegel(p, r0, r1, h, m, ecken=16, drehsinn=1): x, y, z = p; dazu([(x + math.cos(i * math.tau / ecken) * r, y + j * h, z + math.sin(i * math.tau / ecken) * r) for j, r in ((0, r0), (1, r1)) for i in range(ecken)], [(i, (i + 1) % ecken, ecken + (i + 1) % ecken, ecken + i)[::drehsinn] for i in range(ecken)], m, True)
def kuebel(x, y, z, watt=1500, oben=14.2):  # an industrial lamp with a bucket of a shade on a long cable
    rohr((x, y + 1.5, z), (x, oben, z), .035, 'gummi', 4, 9); kegel((x, y, z), .92, .3, .85, 'lack', drehsinn=-1); kegel((x, y + .01, z), .87, .27, .83, 'innen'); kegel((x, y + .85, z), .3, .2, .65, 'lack', drehsinn=-1); kegel((x, y + .02, z), .16, .3, .24, 'glut', 10, -1); kegel((x, y + .26, z), .3, .12, .3, 'glut', 10, -1); scheibe((x, y + .02, z), .16, 'glut', 10)
    l = bpy.data.lights.new('l', 'SPOT'); l.energy = watt; l.color = (1, .7, .4); l.spot_size = math.radians(104); l.spot_blend = .7; l.shadow_soft_size = .3; o = neu('l', l); o.location = B((x, y - .02, z)); LAMPEN.append(dict(p=[x, round(y + .1, 2), z], d=[.001, -1, 0], f=(1, .74, .42), w=62, g=.5, k=.55, l=round(y - U, 1)))
def trommel(x, z, r=1.3, b=1.5): scheibe((x, U + .16, z), r, 'holz'); kegel((x, U, z), r, r, .16, 'holz', drehsinn=-1); kegel((x, U + .16, z), r * .74, r * .74, b, 'gummi', drehsinn=-1); kegel((x, U + .16 + b, z), r, r, .16, 'holz', drehsinn=-1); scheibe((x, U + .32 + b, z), r, 'holz')  # a drum of cable, lying
def fass(x, y, z, m): kegel((x, y, z), .62, .62, 1.9, m, drehsinn=-1); [kegel((x, y + h, z), .66, .66, .07, m, drehsinn=-1) for h in (0, .62, 1.24, 1.83)]; scheibe((x, y + 1.84, z), .62, m)
def flut(p, ziel, farbe, watt, gross): l = bpy.data.lights.new('a', 'AREA'); l.energy = watt; l.color = farbe; l.size = gross; o = neu('a', l); o.location = B(p); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (B(ziel) - B(p)).to_track_quat('-Z', 'Y')
def wurf(x, y, z, a, b, c=.1): me = bpy.data.meshes.new('w'); q = Vector((x, y, z)); me.from_pydata([B(q + Vector((i * a / 2, j * b, k * c / 2))) for i in (-1, 1) for j in (0, 1) for k in (-1, 1)], [], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]); me.materials.append(M['holz']); return neu('wurf', me)  # only throws a shadow where an exhibit will stand

WARM, WEISS, KALT, PETROL, BERN = (1, .72, .42), (1, .88, .72), (.5, .7, 1), (.05, .5, .58), (1, .4, .1)
def teile():
    # the stage: skirt of cloth, towers, beams, molton behind it
    for a, b in (((-9, 0, 4.3), (9, 0, 4.3)), ((9, 0, 4.3), (9, 0, -14)), ((-9, 0, -14), (-9, 0, 4.3))): vorhang(a, b, U, -.08, .05)
    rohr((-9, -.07, 4.42), (9, -.07, 4.42), .05, 'alu'); oben = 11.2
    for x in (-10.6, 10.6):
        for z in (5.4, -15): traverse((x, U, z), (x, oben + .4, z)); quader(x, U + .05, z, 1.8, .1, 1.8, 'stahl')
        traverse((x, oben, 5), (x, oben, -14.6))
    for z in (5.4, -4.8, -15): traverse((-10.2, oben, z), (10.2, oben, z))
    vorhang((-15, 0, -21), (15, 0, -21), U, 10.4); traverse((-16, 10.9, -21), (16, 10.9, -21))
    # molton along the walls and round the corners, on pipes below the roof, and one that divides the right half
    for a, b in (((-33, 0, -33), (-33, 0, -14)), ((33, 0, -33), (33, 0, -12)), ((-33, 0, 17), (-33, 0, 53)), ((33, 0, 11), (33, 0, 30)), ((33, 0, 37), (33, 0, 53)), ((-33, 0, -33), (-28.6, 0, -33)), ((-15.2, 0, -33), (-2, 0, -33)), ((6, 0, -33), (26, 0, -33)), ((30, 0, -33), (33, 0, -33)), ((-33, 0, 53), (-12, 0, 53)), ((12, 0, 53), (33, 0, 53))): vorhang(a, b, U, 13.2, .4); rohr((a[0], 13.3, a[2]), (b[0], 13.3, b[2]), .07, 'stahl')
    vorhang((17.2, 0, 10), (32.8, 0, 10), U, 11, .42); traverse((16.2, 11.5, 10), (33.6, 11.5, 10)); [rohr((x, 11.9, 10), (x, 14, 10), .04, 'stahl', 4) for x in (17.5, 25, 32.5)]
    # the roof: trusses across, ducts, pipes
    for z in (-26, -8, 10, 28, 46): traverse((-X, 14.4, z), (X, 14.4, z), 1.3, 'stahl')
    for x, r in ((-19, .9), (19.5, .9), (-22, .22), (22.4, .22), (23, .16)): rohr((x, 13, HINTEN), (x, 13, VORN), r, 'stahl', 14 if r > .5 else 6, 3)
    # the gate for the lorries, a door, a ladder
    for i in range(18): quader(-22, U + .32 + i * .6, HINTEN + .12, 11, .5, .16, 'tor', 2, 0, 'YzZ')
    for x in (-27.7, -16.3): quader(x, U + 5.6, HINTEN + .25, .5, 11.4, .5, 'gelb', 1.5)
    quader(28, U + 2.6, HINTEN + .06, 2.8, 5.2, .12, 'rot'); quader(28.9, U + 2.4, HINTEN + .18, .3, .12, .2, 'alu')
    for x in (-33.6, -33.6): [rohr((x, U, z), (x, 13, z), .05, 'stahl') for z in (6, 7.2)]
    for k in range(18): rohr((-33.6, U + .6 + k * .72, 6), (-33.6, U + .6 + k * .72, 7.2), .035, 'stahl', 4)
    # stacks of cases
    for k in ((16, U, -24.5, 3, 2.2, 1.8, .1), (16.2, 1.4, -24.4, 2.6, 1.6, 1.7, -.1), (19.8, U, -25, 2.4, 2.8, 1.8, -.2), (31, U, 3, 2, 2.4, 3.4, .05), (31, 1.6, 3, 1.8, 1.4, 2.6, -.08), (31.2, U, 7, 1.8, 1.8, 2.6, .12), (-31.3, U, 1, 2, 2, 3, -.06), (-14.5, U, 9.5, 2.2, 1.5, 1.6, .5), (13.6, U, 21, 2.6, 1.7, 1.6, -.35), (-11.5, U, 31, 2.8, 1.8, 1.8, .3), (-11.4, 1, 31, 2.2, 1.2, 1.6, .1), (11.8, U, 29.5, 2, 2.6, 1.8, -.25)): kiste(*k)
    # the corners: what is left over from other evenings
    for k in ((29.6, U, -29.5, 3.4, 2.6, 2.2, .3), (29.4, 1.8, -29.4, 2.6, 1.6, 2, .15), (24.6, U, -30.6, 2.4, 3.6, 2, -.1), (21.4, U, -30.4, 2.6, 1.8, 2.2, .2), (30.6, U, -23.5, 2, 3.2, 2.6, 0), (30.6, U, 14.4, 2.2, 2.6, 2.6, .1), (30.7, 1.8, 14.4, 1.8, 1.5, 2.2, -.12), (30.8, U, 19, 1.9, 1.9, 3, .06), (-30.6, U, 21, 2.2, 3.2, 2.8, .1), (-30.8, U, 25.4, 2, 2, 3, -.1), (-30.9, 1.2, 25.3, 1.8, 1.6, 2.2, .1), (-30, U, 45, 3, 2.6, 2.4, .4), (30, U, 45, 3, 2.8, 2.4, -.3)): kiste(*k)
    trommel(-30, -30); trommel(-26.9, -31.2, 1, 1.1); trommel(-30.4, -24.6, 1.5, 1.7); trommel(29.2, -19, 1.2, 1.4)
    for x, y, z, m in ((-31.6, U, -20.4, 'rot'), (-30.1, U, -20.9, 'stahl'), (-31.2, U, -18.9, 'stahl'), (18.4, U, -31.2, 'rot'), (31.7, U, 23.4, 'stahl'), (30.3, U, 23, 'rot')): fass(x, y, z, m)
    for i, j in ((0, 0), (1, 0), (.5, 1)): traverse((-12.6 + i * .95, U + .5 + j * .9, -31.4), (-3.4 + i * .3, U + .5 + j * .9, -30.2 + i * .3))  # spare truss, lying
    for i in range(3): traverse((8 + i * 1.1, U + .1, -30.8 + i * .2), (8.5 + i * 1.1, 8.2 - i * .9, -32.2), .7)  # and standing
    # exhibits: a deck for the characters, a workbench, a case for the basket with barriers
    x, y, z = STATION['figur']; quader(x, -.14, z, 5.6, .2, 9.6, 'buehne', .8); [rohr((x + a, U, z + b), (x + a, -.2, z + b), .09, 'alu') for a in (-2.6, 2.6) for b in (-4.6, 0, 4.6)]; [rohr((x + a, -.1, z - 4.82), (x + a, -.1, z + 4.82), .06, 'alu') for a in (-2.82, 2.82)]; rohr((x - 2.8, -.1, z + 4.82), (x + 2.8, -.1, z + 4.82), .06, 'alu')
    x, y, z = STATION['werkstatt']; quader(x, U + 2.1, z, 8.4, .16, 3.4, 'holz', .7); [rohr((x + a, U, z + b), (x + a, U + 2.05, z + b), .08, 'stahl') for a in (-3.9, 3.9) for b in (-1.4, 1.4)]; [rohr((x - 3.9, U + .5, z + b), (x + 3.9, U + .5, z + b), .06, 'stahl') for b in (-1.4, 1.4)]; kiste(x + 5.8, U, z + .4, 1.9, 1.9, 1.9, .2); kiste(x - 6, U, z, 2, 2.4, 1.8, -.15); quader(x + 1.5, U + .28, z, 2, .5, 1.6, 'lack', .8)
    x, y, z = STATION['archiv']; quader(x, U + .07, z, 10.5, .14, 4, 'holz', .8); kiste(x - 6.6, U, z + .5, 1.8, 2.6, 1.8, .2)
    x, y, z = STATION['papierkorb']; kiste(x, U, z, 4.4, 1.7, 3); P = [(x + 3.9 * i, z + 3.3 * j) for i, j in ((-1, -1), (-1, 1), (1, 1), (1, -1))]
    for a, b in P: rohr((a, U, b), (a, U + 2, b), .07, 'gelb', 8, .8); rohr((a, U, b), (a, U + .08, b), .42, 'stahl', 12); quader(a, U + 2.06, b, .2, .14, .2, 'gelb')
    for (a, b), (c, d) in zip(P, P[1:]): v = [(a + (c - a) * t / 9, U + 1.9 - .75 * (1 - (2 * t / 9 - 1) ** 2), b + (d - b) * t / 9) for t in range(10)]; [rohr(p, q, .085, 'rot', 6, 1) for p, q in zip(v, v[1:])]
    # cables and tape
    for n in range(4):
        x0, z0 = random.uniform(-3, 3), 4.8; p = (x0, U + .04, z0); w = random.uniform(-.6, .6) + math.pi / 2 * (1 if n < 2 else -1)
        for k in range(26): w += random.uniform(-.35, .35); r = (p[0] + math.sin(w) * .9, U + .04, p[2] + abs(math.cos(w)) * .55 + .2); rohr(p, r, .045, 'gummi', 5); p = r
    for a, b, w in ((-13, 12, .3), (13, 6, 0), (20, 24, .5), (-19, 22, .1), (0, 24, 0), (6, 43, .2), (-7, 45, .6)): quader(a, U + .012, b, 1, .02, .13, 'band', 1, w, 'Y'); quader(a, U + .016, b, .13, .02, 1, 'band', 1, w, 'Y')
    # lamps
    for x, f, w in ((-7, WARM, 900), (-2.4, WEISS, 1500), (2.4, WEISS, 1500), (7, KALT, 1000)): lampe((x, oben - .75, 5.3), (x * .45, 1.4, -1.5), f, w, 34)
    for x, f in ((-7.5, PETROL), (0, KALT), (7.5, PETROL)): lampe((x, oben - .75, -14.6), (x * .55, 0, -4), f, 1300, 36)
    for k, f in dict(figur=WEISS, werkstatt=WARM, archiv=KALT, papierkorb=WEISS).items(): x, y, z = STATION[k]; s = 1 if x > 0 else -1; lampe((x - s * 3.4, 13.2, z + 9), (x, y + 2, z), f, 5200 if k != 'papierkorb' else 6500, 27 if k != 'papierkorb' else 17, .4, .42); lampe((x + s * 3.5, 13.2, z - 4), (x, y + 1, z), PETROL if f != KALT else BERN, 2200, 34)
    for x, zx, f, w in ((-5.2, -3, WEISS, 3000), (5.2, 3, WARM, 2700)): lampe((x, 13.2, wz + 8.6), (zx, U + 3.8, wz), f, w, 44, .8, .4)
    for i in range(9): x = -28 + i * 7; lampe((x, U + .35, HINTEN + 1.6), (x, 12, HINTEN + .2), PETROL if i % 2 else BERN, 380, 70, 1, .24, .5)
    for s in (-1, 1):
        for i in range(5): z = -8 + i * 8; lampe((s * (X - 1.6), U + .35, z), (s * (X - .2), 12, z), BERN if (i + (s > 0)) % 2 else PETROL, 300, 70, 1, .24, .5)
    for x, y, z in ((-27, 10.2, -27), (27, 10.2, -27), (-13.5, 10.6, -28), (13.5, 10.6, -28), (0, 10.6, -28), (-29.5, 9.8, -12), (29.5, 9.8, -14), (-17, 10, 3), (17.2, 10, -3), (-29.5, 9.6, 6), (29.4, 9.8, 5), (-14.5, 10, 20), (14.5, 10, 20), (0, 10.4, 24), (-29, 9.8, 25), (29.2, 9.8, 25), (-19, 10, 38), (19, 10, 38), (0, 10.6, 43)): kuebel(x, y, z)
    # what throws a shadow or shines, but is made of paper on the page
    wurf(0, 0, -7, 10, 5.4); wurf(-2.6, 0, 0, 1.5, 4); wurf(2.6, 0, 0, 1.4, 3); wurf(25, 0, -9, 1.6, 4, .4); wurf(-26.6, U + 2.2, -9, .8, 3); wurf(-23.6, U + 2.2, -9, 2.6, 2.2); [wurf(25 + a, U + .1, 15, 2.6, 4.4, .3) for a in (-2.9, 0, 2.9)]; wurf(-25, U + 1.9, 15, 2, 2.6, 1.4)
    for r in range(4): [wurf((i - 5) * 1.75 + r % 2 * .8, U + r * .2, 11.5 + r * 2.1, 1.4, 1.5) for i in range(11)]
    flut((0, 2.5, 5), (0, 0, 14), (1, .72, .5), 900, 7); flut((0, 15.6, 40), (0, 0, 34), KALT, 260, 22); flut((0, 15.6, -6), (0, 0, -7), (.6, .66, .8), 420, 34); [flut((s * 26, 15.6, 6), (s * 26, 0, 6), (.6, .66, .8), 220, 20) for s in (-1, 1)]

sc.render.engine = 'CYCLES'; c = sc.cycles; c.samples = PROBEN; c.use_denoising = False; c.max_bounces = 5; c.sample_clamp_indirect = 3; M['glut'].cycles.emission_sampling = 'NONE'; c.caustics_reflective = c.caustics_refractive = False; sc.view_settings.view_transform = 'Standard'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.012, .014, .018, 1)
def film(x): x = np.maximum(x, 0); return 1 - np.exp(-2.1 * x)
srgb = lambda x: np.where(x < .0031308, 12.92 * x, 1.055 * np.maximum(x, 1e-6) ** (1 / 2.4) - .055)
def allein(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o

if TEIL in ('kachel', 'alles'):  # close-up from the front under raking light, evened out, so that it can be repeated
    o = [k for k in bpy.data.objects]; me = bpy.data.meshes.new('k'); me.from_pydata([(-6, 0, 0), (6, 0, 0), (6, 0, 12), (-6, 0, 12)], [], [(0, 1, 2, 3)]); me.materials.append(None); k = neu('k', me); ka = bpy.data.cameras.new('c'); ka.type = 'ORTHO'; ka.ortho_scale = 12; co = neu('c', ka); co.location = (0, -20, 6); co.rotation_euler = (math.pi / 2, 0, 0); sc.camera = co; s = bpy.data.lights.new('s', 'SUN'); s.energy = 3; so = neu('s', s); so.rotation_euler = (.5, .5, 0); w.node_tree.nodes['Background'].inputs[1].default_value = 12; r = sc.render; r.resolution_x = r.resolution_y = 1536; r.use_persistent_data = True; r.image_settings.file_format = 'OPEN_EXR' if False else 'PNG'; c.samples = 48; c.use_denoising = True
    for n in ('wand', 'boden'):
        me.materials[0] = M['nah' + n]; r.filepath = os.path.join(ZIEL, n + '.png'); bpy.ops.render.render(write_still=True); b = Image.open(r.filepath).convert('RGB'); a = np.asarray(b, float) / 255; a = np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4); a = a / a.mean() * .42
        if n == 'wand':  # joints of the shuttering and the holes of its ties
            y, x = np.mgrid[0:1536, 0:1536] / 128.; f = np.ones((1536, 1536))
            for p, d in ((x, 3), (y, 3)): e = np.abs((p + d / 2) % d - d / 2); f *= 1 - .62 * np.clip(1.6 - e / .018, 0, 1)
            for u in (.5, 2.5):
                for v in (.6, 2.4): e = np.hypot(x % 3 - u, y % 3 - v); f *= 1 - .78 * np.clip((.085 - e) / .02, 0, 1); f *= 1 + .16 * np.clip(1 - np.abs(e - .11) / .03, 0, 1)
            a *= f[..., None]
        else: a = matt(a)
        Image.fromarray((srgb(np.clip(a, 0, 1)) * 255 + .5).astype('uint8')).save(os.path.join(ZIEL, n + '.webp'), quality=82, method=6); os.remove(r.filepath)
    for q in (k, co, so): bpy.data.objects.remove(q)
    w.node_tree.nodes['Background'].inputs[1].default_value = 1; c.samples = PROBEN; c.use_denoising = False
if TEIL != 'kachel':
    fl = flaechen(); teile(); me = bpy.data.meshes.new('teile'); me.from_pydata([B(p) for p in V], [], FL); [me.materials.append(M[n]) for n in MN]; me.polygons.foreach_set('material_index', MI); me.polygons.foreach_set('use_smooth', GL); te = neu('teile', me); print('Ecken', len(V), 'Flächen', len(FL), flush=True); bk = sc.render.bake
    if TEIL in ('flaechen', 'alles'):
        bild = bpy.data.images.new('licht', 2048, 2048, float_buffer=True); allein(fl)
        for m in fl.data.materials: n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = bild; m.node_tree.nodes.active = n
        bk.use_pass_glossy = False; bk.margin = 4; bpy.ops.object.bake(type='COMBINED'); a = np.empty(2048 * 2048 * 4, 'f'); bild.pixels.foreach_get(a); a = a.reshape(2048, 2048, 4)[::-1, :, :3].copy()

        try:  # denoise with Blender's own OpenImageDenoise through the compositor would need a scene, a small edge-keeping blur is enough
            for q in F:
                x, y, b_, h_ = q['r']; y = 2048 - y - h_; t = np.log1p(a[y:y + h_, x:x + b_] * 8); p = np.pad(t, ((1, 1), (1, 1), (0, 0)), 'edge'); t = np.median(np.stack([p[1 + i:1 + i + h_, 1 + j:1 + j + b_] for i in (-1, 0, 1) for j in (-1, 0, 1)]), 0)  # single bright grains
                for _ in range(2):
                    p = np.pad(t, ((2, 2), (2, 2), (0, 0)), 'edge'); s = 0; g = 0
                    for i in range(-2, 3):
                        for j in range(-2, 3): u = p[2 + i:2 + i + h_, 2 + j:2 + j + b_]; k = np.exp(-(i * i + j * j) / 4 - ((u - t).mean(2, keepdims=True) / .22) ** 2); s = s + u * k; g = g + k
                    t = s / g
                a[y:y + h_, x:x + b_] = np.expm1(t) / 8
        finally: Image.fromarray((srgb(film(a)) * 255 + np.random.rand(2048, 2048, 1)).clip(0, 255).astype('uint8')).save(os.path.join(ZIEL, 'licht.webp'), quality=92, method=6)  # dark and smooth, below 90 it shows steps
    if TEIL in ('teile', 'alles'):
        allein(te); ca = bpy.data.cameras.new('c'); co = neu('c', ca); co.location = B((0, 5, 34)); sc.camera = co; at = me.color_attributes.new('licht', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = at; bk.target = 'VERTEX_COLORS'; bk.view_from = 'ABOVE_SURFACE'; bk.use_pass_glossy = True; bpy.ops.object.bake(type='COMBINED')
        a = np.empty(len(me.loops) * 4, 'f'); at.data.foreach_get('color', a); a = (srgb(film(a.reshape(-1, 4)[:, :3])) * 255 + .5).clip(0, 255).astype('uint8'); idx = np.empty(len(me.loops), 'i'); me.loops.foreach_get('vertex_index', idx); P = np.array(V); lo, hi = P.min(0), P.max(0); Q = ((P - lo) / (hi - lo) * 65535 + .5).astype('u2'); sm = np.zeros(len(me.loops), bool)
        for p in me.polygons: sm[p.loop_start:p.loop_start + p.loop_total] = p.use_smooth
        summe = np.zeros((len(V), 3)); zahl = np.zeros(len(V)); np.add.at(summe, idx, a); np.add.at(zahl, idx, 1); mitte = (summe / np.maximum(zahl, 1)[:, None] + .5).astype('uint8'); aus_p, aus_c, I = Q, mitte, []
        for p in me.polygons: v = list(p.vertices); I += [v[0], v[1], v[2]] + ([v[0], v[2], v[3]] if len(v) == 4 else [])
        b64 = lambda x: base64.b64encode(x.tobytes()).decode(); rund = lambda q: [round(c, 3) for c in q]
        d = json.dumps(dict(station=STATION, wand=[wx, wh], lo=rund(lo), hi=rund(hi), n=len(aus_p), ort=b64(aus_p.astype('<u2')), licht=b64(aus_c), ecken=b64(np.array(I, '<u4' if len(aus_p) > 65535 else '<u2')), lampen=LAMPEN, flaechen=[dict(n=q['name'], p=q['p'], a=q['a'], b=q['b'], r=q['r'], k=q['k']) for q in F]), separators=(',', ':')); open(os.path.join(ZIEL, 'halle.js'), 'w').write('export default ' + d + ';\n')
print('FERTIG')
