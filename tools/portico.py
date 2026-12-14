"""Carved details of the Tsinghua Auditorium south porch.

Run Blender with --background --factory-startup --disable-autoexec
--python-exit-code 1 --python tools/portico.py from the project directory.
Dimensions are in metres. The portable shapes use east, up, south. The
editable Blender copy uses east, north, up and an exploded arrangement.
"""
from pathlib import Path
from math import sin, cos, pi, tau, hypot
import json
import sys
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from export_mesh import export, material, ROOT

for item in list(bpy.data.objects):
    bpy.data.objects.remove(item, do_unlink=True)

groups = {}
sections = {}
ivory, milk, buff = 0xF6EDD3, 0xFFF5DE, 0xE5D0AE
ash, shade = 0xD2BB9E, 0xBB9E7D
iron, green, brass = 0x404443, 0x536664, 0xB49154


def section(key, name):
    global current
    current = key
    groups[key] = []
    c = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(c)
    sections[key] = c


def model(name, verts, faces, pigments, smooth=True, kind='stone', bevel=0):
    data = bpy.data.meshes.new(name)
    data.from_pydata([(x, -z, y) for x, y, z in verts], [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    sections[current].objects.link(obj)
    groups[current].append(obj)
    if isinstance(pigments, int):
        pigments = [pigments] * len(faces)
    slots = list(dict.fromkeys(pigments))
    for col in slots:
        data.materials.append(material(col, kind))
    for f, col in zip(data.polygons, pigments, strict=True):
        f.material_index = slots.index(col)
        f.use_smooth = smooth
    if bevel:
        mod = obj.modifiers.new('Soft carved edge', 'BEVEL')
        mod.width = bevel
        mod.segments = 2
        mod.limit_method = 'ANGLE'
        mod.harden_normals = True
        mod = obj.modifiers.new('Retain the broad cut', 'WEIGHTED_NORMAL')
        mod.keep_sharp = True
    return obj


def block(name, x, y, z, w, h, d, pigment, bevel=.015, kind='stone'):
    v = [(x + p*w/2, y + q*h/2, z + r*d/2)
         for q in (-1, 1) for p, r in [(-1, 1), (1, 1), (1, -1), (-1, -1)]]
    f = [(0, 3, 2, 1), (4, 5, 6, 7)]
    f += [(i, (i+1) % 4, 4 + (i+1) % 4, 4+i) for i in range(4)]
    return model(name, v, f, pigment, False, kind, bevel)


def skin(name, rings, colors, caps=False, flip=False, **options):
    n = len(rings[0])
    verts = [p for row in rings for p in row]
    faces, pigments = [], []
    for layer in range(len(rings)-1):
        for i in range(n):
            a, b = layer*n + i, layer*n + (i+1) % n
            faces.append((a, b, b+n, a+n))
            pigments.append(colors(layer, i))
    if caps:
        end = n*(len(rings)-1)
        faces.extend([tuple(reversed(range(n))), tuple(range(end, end+n))])
        pigments.extend([colors(0, 0), colors(len(rings)-2, 0)])
    if flip:
        faces = [tuple(reversed(poly)) for poly in faces]
    return model(name, verts, faces, pigments, **options)


def turned(name, profile, n=28, x=0, y=0, z=0, axis='y', caps=False, kind='stone'):
    contours = []
    for distance, r, *_ in profile:
        if axis == 'y':
            contours.append([(x+r*sin(tau*i/n), y+distance, z+r*cos(tau*i/n))
                             for i in range(n)])
        else:
            contours.append([(x+r*cos(tau*i/n), y+r*sin(tau*i/n), z+distance)
                             for i in range(n)])
    def shade_at(layer, _):
        return profile[layer][2] if len(profile[layer]) > 2 else ivory
    return skin(name, contours, shade_at, caps=caps, kind=kind)


def curl(name, route, pen, pigment, n=6, kind='stone'):
    """The spiral has a round cross section in its own normal plane."""
    rings = []
    for j, (x, y, z) in enumerate(route):
        x0, y0, _ = route[max(j-1, 0)]
        x1, y1, _ = route[min(j+1, len(route)-1)]
        dx, dy = x1-x0, y1-y0
        length = hypot(dx, dy)
        radius = pen(j / (len(route)-1))
        rings.append([(x-dy/length*radius*cos(tau*k/n),
                       y+dx/length*radius*cos(tau*k/n),
                       z+radius*sin(tau*k/n)) for k in range(n)])
    skin(name, rings, lambda j, _: pigment, caps=True, kind=kind)


section('column', '01  Ionic order • 8.18 m')
block('Lower plinth', 0, .068, 0, 1.35, .136, 1.32, ash, .03)
block('Second plinth', 0, .162, 0, 1.275, .078, 1.26, buff, .019)
turned('Torus and scotia', [
    (.184, .578, buff), (.207, .621), (.23, .64, milk), (.26, .645),
    (.296, .621), (.318, .559, buff), (.329, .529, ash), (.345, .522, buff),
    (.393, .49, buff), (.422, .502), (.428, .547), (.453, .574, milk),
    (.49, .57), (.5, .555), (.51, .533, buff), (.536, .524),
    (.563, .521)], 36)

# There is a narrow uncut fillet between flutes. The grooves terminate in
# spoon-shaped ends before they meet the neck and foot mouldings.
count = 20
samples = [(0., 0.), (.08, .001), (.17, .016), (.34, .031), (.5, .035),
           (.66, .031), (.83, .016), (.92, .001)]
courses = [(.551, 0), (.57, .04), (.602, .6), (.659, 1),
           (2.65, 1), (5.47, 1), (7.51, 1), (7.58, .6), (7.61, .08), (7.64, 0)]
flutes = []
for level, depth in courses:
    u = (level-.55) / (7.64-.55)
    radius = .521 - .084*u + .021*sin(u*pi)
    row = []
    for i in range(count):
        for t, dent in samples:
            a = (i+t) * tau/count
            r = radius - dent*depth
            row.append((r*sin(a), level, r*cos(a)))
    flutes.append(row)
skin('Reeded shaft • twenty scoops', flutes,
     lambda row, i: (milk, ivory, ivory, 0xF0E2C8, 0xF0E2C8,
                     ivory, ivory, milk)[i % 8])
turned('Neck beads', [
    (7.622, .432), (7.643, .454), (7.655, .467, milk), (7.687, .464),
    (7.701, .437, buff), (7.726, .435), (7.733, .469), (7.749, .481, milk),
    (7.777, .48), (7.792, .463, buff), (7.823, .469), (7.889, .531),
    (7.953, .536)], 32)
block('Abacus • lower step', 0, 8.03, 0, 1.12, .106, 1.034, buff, .019)
block('Abacus • concave trim', 0, 8.098, 0, 1.2, .06, 1.095, ivory, .019)
block('Abacus • table', 0, 8.15, 0, 1.293, .071, 1.164, milk, .016)
for s in [-1, 1]:
    cx, cy = .386*s, 7.891
    turned('Cushion between volutes', [
        (-.552, .179, buff), (-.53, .209), (-.49, .216), (-.45, .202, buff),
        (-.417, .197), (-.36, .211), (-.321, .205, buff),
        (-.12, .156), (-.078, .155), (-.068, .174), (.068, .174, buff),
        (.078, .155), (.12, .156), (.321, .205), (.36, .211, buff),
        (.417, .197), (.45, .202), (.49, .216), (.53, .209, buff), (.552, .179)],
        16, x=cx, y=cy, axis='z', caps=True)
    for outward in [-1, 1]:
        side = .55*outward
        profile = [(-.019, .186, buff), (.007, .185, ash), (.009, .164, ash),
                   (.012, .124, buff), (.011, .087, ash), (.016, .046),
                   (.026, .041), (.046, .029, milk), (.052, .011)]
        if outward < 0:
            profile = [(-z, r, c[0] if c else ivory) for z, r, *c in reversed(profile)]
        turned('Volute • eye and recessed field', profile, 18, x=cx, y=cy,
               z=side, axis='z', caps=True)
        path = []
        for j in range(42):
            t = j/41
            a = pi*.5 - tau*1.81*t
            radius = .192 - .149*(t**.913)
            path.append((cx+s*radius*cos(a), cy+radius*sin(a), side+outward*.022))
        curl('Continuous spiral', path, lambda u: .028-.015*u, milk)
        path = [(cx*(1-j/11), 8.083-.03*sin(j/11*pi/2)**2,
                 side+outward*.022) for j in range(12)]
        curl('Bridge to the centre', path, lambda u: .029, ivory, 5)

# The small ovolos are shaped like dropped eggs. Their face depth tapers at
# both ends so that the spirals remain the primary shapes in silhouette.
for s in [-1, 1]:
    for i in range(5):
        a = (i-2)*.157
        x, z = .504*sin(a), s*.506*cos(a)
        turned('Egg moulding', [(0, .008, buff), (.032, .029),
                               (.078, .037, milk), (.109, .03), (.124, .01)],
               7, x=x, y=7.792, z=z, caps=True)
    block('Central agraffe', 0, 8.04, s*.562, .102, .148, .092, ivory, .017)

section('balustrade', '02  Pierced balcony panel')
# One complete panel, subdivided into a six-by-three set of separately
# hollowed fret modules. The inner fields remain open.
for j in range(3):
    for i in range(6):
        cx, cy = (i - 2.5)*.263, (j - 1)*.25
        w, h = .2625, .249
        rings = []
        for inset, z in [(0, -.05), (0, .027), (.014, .048), (.035, .048),
                         (.047, .035), (.047, -.043)]:
            rings.append([(cx+(w*.5-inset)*dx, cy+(h*.5-inset)*dy, z)
                          for dx, dy in [(1, 1), (-1, 1), (-1, -1), (1, -1)]])
        skin('Square fret • hollowed', rings,
             lambda k, _: [buff, ivory, milk, ivory, ash][k], smooth=False)
        spin = 1 if (i+j) % 2 == 0 else -1
        path = [(-.081, .044), (.043, .044), (.043, -.045),
                (-.037, -.045), (-.037, -.008), (.008, -.008)]
        for (x0, y0), (x1, y1) in zip(path, path[1:]):
            block('Returning fret', cx+(x0+x1)*spin/2, cy+(y0+y1)/2, .013,
                  abs(x1-x0)+.023, abs(y1-y0)+.023, .046, ivory, 0)

section('taperlamp', '03  Bronze stand and opal globe')
turned('Octagonal foot', [(0, .303, iron), (.068, .303, iron), (.079, .264, green),
                          (.105, .249, green), (.185, .162, iron), (.202, .157)],
       n=8, caps=True, kind='metal')
for i in range(4):
    a = tau*(i+.5)/4
    rings = []
    for y, d, r in [(.17, .12, .032), (.23, .132, .028),
                    (1.266, .214, .03), (1.341, .214, .041)]:
        rings.append([(d*cos(a)+r*cos(tau*j/6), y,
                       d*sin(a)+r*sin(tau*j/6)) for j in range(6)])
    skin('Raked stanchion', rings, lambda layer, _: iron,
         flip=True, kind='metal')
    path = [(.108*cos(a), .48, .108*sin(a)), (.207*cos(a), .589, .207*sin(a)),
            (.205*cos(a), .647, .205*sin(a)), (.175*cos(a), .692, .175*sin(a))]
    curl('Scroll in the lower grille', path, lambda x: .018, green, 5, 'metal')
for y, r in [(.479, .15), (.93, .192), (1.247, .223)]:
    turned('Open frame • retaining ring', [(y, r, green), (y+.016, r+.012, green),
                                         (y+.049, r+.012, iron), (y+.06, r)],
           8, kind='metal')
turned('Ridged cup', [(1.305, .18, green), (1.351, .277, green),
                     (1.394, .282, iron), (1.418, .225, iron),
                     (1.46, .221, green), (1.52, .2, green),
                     (1.584, .126, iron), (1.633, .136, brass),
                     (1.667, .147)], 16, caps=True, kind='metal')
turned('Milk-glass globe',
       [(1.818-.193*cos(pi*i/10), .195*sin(pi*i/10), 0xFFF1C9)
        for i in range(1, 10)], n=16, caps=True, kind='lamp')

section('coffer', '04  Bronze double door • recessed boss')
# Square-shouldered bronze border, with an inset octagonal rosette.
rings = []
for z, r in [(0, .216), (.017, .229), (.035, .199), (.036, .174),
             (.016, .151), (.017, .124), (.041, .107), (.056, .074),
             (.048, .042), (.064, .031), (.07, .012)]:
    rings.append([(r*cos(tau*i/12), r*sin(tau*i/12), z) for i in range(12)])
skin('Cast boss • concentric steps', rings,
     lambda j, _: [0x75523B, 0x906A4B, 0x704D38, 0x543E34, 0x4A362D,
                   0x815A39, 0x75563C, 0x503B2E, 0x926D4C, 0xB48C5C][j],
     caps=True, kind='metal')

# Export local origins before spacing the source pieces on the workbench.
export('portico', groups, save=False)
for key, offset in [('balustrade', (2.5, 0, 5.63)), ('taperlamp', (2.5, 0, 0)),
                    ('coffer', (2.5, 0, 3.65))]:
    for obj in groups[key]:
        obj.location = offset
scene = bpy.context.scene
scene['model_groups'] = json.dumps({k: [v.name for v in objects]
                                     for k, objects in groups.items()})
scene.unit_settings.system = 'METRIC'
for area in bpy.context.screen.areas:
    if area.type == 'VIEW_3D':
        viewport = area.spaces.active
        viewport.region_3d.view_location = (1.13, 0, 4.05)
        viewport.region_3d.view_distance = 12.4
        viewport.overlay.show_floor = False
        viewport.shading.color_type = 'MATERIAL'
        viewport.shading.show_cavity = True
        viewport.shading.cavity_type = 'BOTH'
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'assets'/'portico.blend'),
                            check_existing=False, compress=True, copy=True)
