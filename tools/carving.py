"""Rebuild close-up architectural sculpture for the west campus in Blender.

Run from the project root:
  blender --background --factory-startup --disable-autoexec -t 4 --python tools/carving.py

Meshes are authored in metres. Local triples below are (right, height, front).
The Blender scene stores X, -front, height. Each collection is a separate
editable prototype. Only the project mesh exporter is needed at runtime.
"""
from pathlib import Path
from math import cos, sin, pi, tau, hypot, radians
import sys
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from export_mesh import material, export

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0
scene['description'] = 'Tsinghua University: west campus. Local origin per prototype. Show one collection at a time.'
groups = {}


def color(rgb, kind='stone'):
    return material(rgb, kind)


marble = color(0xefe7d5)
edge = color(0xf9f1df)
warm = color(0xddceb5)
shadow = color(0xb2a389)
deep = color(0x958a78)
ridge = color(0x888580, 'plain')
dark_tile = color(0x535359, 'plain')
mid_tile = color(0x76777a, 'plain')


def group(key, title):
    global collection
    collection = bpy.data.collections.new(key+' | '+title)
    scene.collection.children.link(collection)
    collection['prototype'] = key
    groups[key] = []


class Mesh:
    """A compact editable mesh with indexed vertices and flat or smooth faces."""
    def __init__(self):
        self.verts, self.faces, self.mats, self.smooth = [], [], [], []
        self.indices = {}

    def add(self, v):
        key = tuple(round(a, 7) for a in (v[0], -v[2], v[1]))
        if key not in self.indices:
            self.indices[key] = len(self.verts)
            self.verts.append(key)
        return self.indices[key]

    def face(self, points, mat, smooth=False):
        poly = list(dict.fromkeys(self.add(p) for p in points))
        if len(poly) > 2:
            self.faces.append(poly)
            self.mats.append(mat)
            self.smooth.append(smooth)

    def join(self, a, b, mat, smooth=False, close=True, reverse=False):
        n = len(a)
        assert len(b) == n
        for i in range(n if close else n-1):
            j = (i+1) % n
            points = [a[i], a[j], b[j], b[i]]
            self.face(points[::-1] if reverse else points, mat, smooth)

    def front(self, outline, f1, f2, mat, end=None):
        # Extrude a polygon in elevation. Normals always point outwards.
        poly = list(outline)
        if sum(p[0]*q[1]-p[1]*q[0] for p, q in zip(poly, poly[1:]+poly[:1])) < 0:
            poly.reverse()
        a = [(x, y, f1) for x, y in poly]
        b = [(x, y, f2) for x, y in poly]
        self.face(a[::-1], mat)
        self.face(b, end or mat)
        self.join(a, b, mat)

    def box(self, x, y, z, w, h, d, mat):
        l, r, t = x-w*.5, x+w*.5, y+h
        self.front([(l, y), (r, y), (r, t), (l, t)], z-d*.5, z+d*.5, mat)

    def loft(self, levels, n, mat, smooth=True, cap=False, angle=0.0):
        """Each station specifies height, width/depth radii, x and z."""
        last = None
        for level in levels:
            y, w, d, x, z = level
            row = [(x+w*cos(tau*i/n+angle), y, z+d*sin(tau*i/n+angle)) for i in range(n)]
            if last is not None:
                self.join(last, row, mat, smooth, reverse=True)
            elif cap:
                self.face(row, mat)
            last = row
        if cap:
            self.face(last[::-1], mat)

    def round(self, profile, n, mat, x=0., z=0., smooth=True, cap=False):
        self.loft([(y, r, r, x, z) for y, r in profile], n, mat, smooth, cap)

    def boss(self, x, y, profile, n, mat, smooth=True, cap=True):
        last = None
        for f, r in profile:
            row = [(x+r*cos(tau*i/n), y+r*sin(tau*i/n), f) for i in range(n)]
            if last is not None:
                self.join(last, row, mat, smooth)
            last = row
        if cap:
            self.face(last, mat)

    def oval(self, x, y, z, w, h, d, mat, n=7, levels=4, smooth=True):
        self.loft([(y-h*cos(pi*k/levels), w*sin(pi*k/levels), d*sin(pi*k/levels), x, z)
                   for k in range(levels+1)], n, mat, smooth)

    def ribbon(self, points, halfwidth, depth, mat):
        """Raised linework in front elevation. End bevels share vertices."""
        edges = []
        for i, (x, y) in enumerate(points):
            a, b = points[max(0, i-1)], points[min(i+1, len(points)-1)]
            r = halfwidth/(hypot(b[0]-a[0], b[1]-a[1]) or 1.)
            dx, dy = (a[1]-b[1])*r, (b[0]-a[0])*r
            edges.append([(x-dx, y-dy, depth), (x+dx, y+dy, depth)])
        self.join([p[0] for p in edges], [p[1] for p in edges], mat, close=False)

    def finish(self, label, bevel=0, register=True, reduce=1.0):
        data = bpy.data.meshes.new(label)
        data.from_pydata(self.verts, [], self.faces, shade_flat=False)
        palette = list(dict.fromkeys(self.mats))
        for mat in palette:
            data.materials.append(mat)
        for face, mat, sm in zip(data.polygons, self.mats, self.smooth):
            face.material_index = palette.index(mat)
            face.use_smooth = sm
        data.validate()
        data.update()
        obj = bpy.data.objects.new(label, data)
        collection.objects.link(obj)
        if bevel:
            mod = obj.modifiers.new('Broken edge • stonework', 'BEVEL')
            mod.width = bevel
            mod.segments = 1
            mod.limit_method = 'ANGLE'
            mod.angle_limit = radians(36)
            mod.harden_normals = True
        if reduce < 1.0:
            mod = obj.modifiers.new('Map scale • retain silhouette', 'DECIMATE')
            mod.ratio = reduce
        if register:
            groups[collection['prototype']].append(obj)
        return obj


def ionic():
    """The photograph has two substantial scrolls facing the lawn.
    The block behind them narrows at its belt and flares at both ends.
    """
    group('ionic', '大礼堂 · 双涡卷柱头')
    m = Mesh()
    m.round([(-.291, .432), (-.27, .473), (-.234, .48), (-.203, .433),
             (-.17, .445), (-.112, .493), (-.036, .51)], 16, marble)
    m.box(0, -.055, .0, .893, .18, 1.023, warm)
    m.finish('Neck • astragal and echinus')
    m = Mesh()
    m.box(0, .142, 0., 1.231, .116, 1.163, edge)
    m.finish('Abacus • marble', .027)
    m = Mesh()
    for s in (-1, 1):
        x = s*.38
        m.boss(x, -.031, [(-.542, .172), (-.423, .201), (0., .128),
                           (.407, .201), (.499, .19)], 12, marble)
        m.boss(x, -.031, [(-.055, .147), (.054, .147)], 10, warm, cap=False)
        m.boss(x, -.031, [(.482, .197), (.538, .187)], 14, warm)
        m.boss(x, -.031, [(.535, .16), (.545, .165)], 14, shadow)
        m.face([(x+.176*cos(tau*k/12), -.031+.176*sin(tau*k/12), -.542)
                for k in reversed(range(12))], warm)
        # The spiral is a real ridge sitting proud of its recessed centre.
        coil = []
        for i in range(24):
            t = i/23
            a = pi*.582-t*3.42*pi
            r = .195*(1.-t)**1.27+.017
            width = .023-.014*t
            coil.append([(x+s*R*cos(a), -.026+R*sin(a), z)
                         for R, z in [(r-width, .546), (r, .587-t*.013), (r+width, .546)]])
        for i in range(2):
            m.join([p[i] for p in coil], [p[i+1] for p in coil], edge if i else marble,
                   smooth=True, close=False, reverse=s<0)
        m.boss(x, -.025, [(.549, .036), (.58, .024)], 7, edge)
    m.finish('Volutes • outward curls and pulvinus')
    m = Mesh()
    for j in range(-2, 3):
        x = .083*j
        w = .041
        z = .51-.53*x*x
        m.face([(x-w, -.088, z), (x, -.166, z+.012), (x, -.063, z+.036)], warm)
        m.face([(x, -.166, z+.012), (x+w, -.088, z), (x, -.063, z+.036)], marble)
    m.box(0, .096, .536, .64, .061, .072, edge)
    m.front([(-.073, .156), (.073, .156), (.046, .039), (.0, .013), (-.046, .039)], .496, .587, marble)
    m.finish('Eggs and centre pendant')

    group('flutes', '大礼堂 · 柱身浅槽')
    # Twenty-four concave flutes with narrow rounded arrises. The fine mesh
    # wraps the simpler shaft, so removal at distance leaves a complete column.
    m = Mesh()
    rows = []
    for y, r, cut in [(0., .481, .004), (.106, .483, .018), (7.061, .432, .018), (7.149, .43, .003)]:
        row = []
        for j in range(24):
            for f, k in [(0., 0.), (.121, 0.), (.552, 1.), (.94, 0.)]:
                a = tau*(j+f)/24
                row.append(((r-cut*k)*cos(a), y, (r-cut*k)*sin(a)))
        if rows:
            m.join(rows[-1], row, marble, smooth=False, reverse=True)
        rows.append(row)
    m.finish('Fluting • tapered channels with eased ends')


def cornice():
    group('modillion', '大礼堂 · 檐托与齿饰')
    m = Mesh()
    # Shape the undercut with horizontal sections instead of a rectangular
    # tooth. The last two steps catch a separate band of light at low sun.
    sections = [
        (-.035, .147, .12), (.006, .173, .126), (.037, .192, .152),
        (.069, .203, .185), (.136, .212, .215), (.169, .258, .239), (.204, .258, .239)]
    last = None
    for y, w, z in sections:
        row = [(-w*.5, y, -.083), (-w*.5, y, z), (w*.5, y, z), (w*.5, y, -.083)]
        if last:
            m.join(last, row, warm if y < .07 else marble, close=False)
        else:
            m.face(row[::-1], warm)
        last = row
    m.face(last, marble)
    # Small teeth below the modillions. Side faces are buried at the rear.
    for i in range(5):
        x = (i-2)*.132
        Q = [(x-.037, -.26, -.061), (x-.037, -.26, .087),
             (x+.037, -.26, .087), (x+.037, -.26, -.061)]
        P = [(a, -.166, b) for a, _, b in Q]
        m.join(Q, P, warm, close=False)
        m.face(Q[::-1], shadow)
        m.face(P, marble)
    m.finish('Stepped modillion and narrow dentils')

    group('brickKnot', '大礼堂 · 鼓座砖织纹')
    m = Mesh()
    terra = color(0xb56449, 'plain')
    umber = color(0x884332, 'plain')
    tint = color(0xc87e59, 'plain')
    for k in range(-2, 3):
        x = k*.3817
        top = [(x-.208, 0., .019), (x, -.225, .019), (x+.208, 0., .019), (x, .225, .019)]
        inner = [(x-.091, 0., .038), (x, -.103, .038), (x+.091, 0., .038), (x, .103, .038)]
        if k:
            m.face([inner[j] for j in (1, 2, 3)] if k == -2 else
                   [inner[j] for j in (3, 0, 1)] if k == 2 else inner, umber)
        for j in range(4):
            if (k == -2 and j in (0, 3)) or (k == 2 and j in (1, 2)):
                continue
            a, b = top[j], top[(j+1) % 4]
            m.face([a, b, inner[(j+1) % 4], inner[j]], tint if (j+k) % 2 else terra)
    m.finish('Woven brick surround • three red lozenges per marble inset')

    group('ironLamp', '大礼堂 · 台阶球灯')
    m = Mesh()
    iron = color(0x49433c, 'metal')
    bronze = color(0x6a5541, 'metal')
    m.round([(0., .249), (.135, .238), (.238, .208)], 8, iron, cap=True)
    for i in range(4):
        a = tau*i/4+pi*.25
        m.loft([(.151, .034, .034, cos(a)*.151, sin(a)*.151),
                (1.467, .046, .046, cos(a)*.208, sin(a)*.208)], 5, iron, False)
    m.round([(1.191, .232), (1.26, .244)], 8, bronze)
    m.round([(1.354, .227), (1.441, .298), (1.525, .298), (1.572, .193),
             (1.646, .183), (1.69, .134)], 9, iron, cap=True)
    m.oval(0., 1.861, 0., .221, .227, .221, color(0xffefc5, 'light'), n=12, levels=6)
    m.finish('Tapering openwork post and opal globe')


def copper():
    group('dome', '大礼堂 · 铜片穹面')
    # Fitted to the visible profile in the south elevation and the oblique
    # aerial. The bottom joint is a standing seam over a two-step flashing.
    profile = [(8.72, 0.), (8.29, .58), (7.5, 1.46), (6.56, 2.22),
               (5.41, 2.9), (4.1, 3.42), (2.65, 3.79), (1.19, 3.97), (0., 4.01)]
    m = Mesh()
    tints = [color(rgb, 'metal') for rgb in (0x55766e, 0x577a72, 0x587b73, 0x587b73, 0x587d73, 0x597a71)]
    n = 56
    last = None
    for r, h in profile:
        row = [(r*cos(i*tau/n), h, r*sin(i*tau/n)) for i in range(n)]
        if last:
            for i in range(n):
                j = (i+1) % n
                mat = tints[(i*179+int(13*sin(i*2.391))) % len(tints)]
                m.face([last[i], row[i], row[j], last[j]], mat, smooth=True)
        last = row
    m.finish('Copper skin • continuous smooth normals')

    group('standingSeam', '大礼堂 · 铜顶立缝')
    m = Mesh()
    ribs = [color(c, 'metal') for c in (0x45635c, 0x799489, 0x405d59)]
    levels = []
    for r, h in profile[:-1]:
        s = r/8.72
        w = .042*(.55+.45*s)
        h0 = .019
        cross = [(0., -w, h0), (.032*s, -.46*w, .069), (.032*s, .46*w, .069), (0., w, h0)]
        levels.append([(r+dr, h+dh, z) for dr, z, dh in cross])
    for i in range(3):
        m.join([p[i] for p in levels], [p[i+1] for p in levels], ribs[i], smooth=True, close=False)
    m.finish('Raised seam • folded sides and bright crown')


def guardian():
    """South palace gate, seen from the lawn. Local +X points toward the
    entrance. The planted paw and the raised paw are deliberately asymmetric.
    The gate pair share this body but have distinct attributes underfoot.
    """
    group('guardian', '工字厅 · 蹲狮')
    body = color(0xd8cbb5, 'plain')
    mane = color(0xc7b89f, 'plain')
    face = color(0xe4d7bf, 'plain')
    cuts = color(0x8e7f6c, 'plain')
    dark = color(0x58493a, 'plain')
    m = Mesh()
    # Curved back, belly, projecting chest and low haunches.
    m.loft([(0., .29, .34, 0., -.179), (.19, .382, .403, 0., -.166),
            (.482, .346, .387, 0., -.121), (.768, .351, .403, 0., -.02),
            (.931, .403, .394, 0., .061), (1.09, .297, .31, 0., .087),
            (1.19, .208, .289, 0., .119)], 11, body)
    for s in (-1, 1):
        m.loft([(.006, .164, .226, .315*s, -.229), (.181, .196, .301, .311*s, -.266),
                (.426, .171, .247, .292*s, -.313), (.575, .123, .196, .243*s, -.305),
                (.661, .033, .104, .241*s, -.233)], 8, body)
        m.oval(.383*s, .11, -.026, .115, .126, .224, warm, 6, 3)
        raised = s == 1
        h = .309 if raised else 0.
        paw = .264 if raised else -.358
        m.loft([(h+.062, .137, .142, paw, .405), (h+.146, .112, .116, paw, .412),
                (.635, .139, .148, .362*s, .26), (.842, .177, .213, .36*s, .203),
                (.978, .152, .199, .338*s, .135), (1.078, .101, .148, .256*s, .115)],
               7, body, angle=.22)
        m.oval(paw, h+.091, .473, .158, .106, .163, face, 7, 3)
        for j in range(3):
            m.oval(paw+(j-1)*.092, h+.075, .571-.019*abs(j-1), .064, .083, .089,
                   face, 5, 3)
        # A slanting fold of the collar, or its short knotted tassel.
        m.loft([(.583, .016, .046, -.073*s, .274), (.792, .036, .063, .113*s, .39),
                (1.021, .061, .084, .252*s, .319)], 5, mane)
    m.boss(.0, .913, [(.387, .121), (.461, .089), (.497, .049)], 9, mane)
    m.oval(0., .742, .413, .055, .091, .046, warm, 5, 3)
    # Rear tail turns up between the haunches.
    m.loft([(.107, .131, .079, -.092, -.546), (.348, .118, .086, -.124, -.593),
            (.56, .094, .091, -.222, -.533), (.668, .049, .054, -.164, -.471)],
           6, mane)
    m.finish('Seated body • raised paw and knotted collar', reduce=.72)

    m = Mesh()
    # Face with an undercut chin, deep open mouth and low brow.
    m.loft([(.951, .153, .142, .017, .3), (1.108, .231, .237, .008, .251),
            (1.211, .303, .321, 0., .203), (1.353, .374, .337, 0., .168),
            (1.514, .366, .36, 0., .123), (1.652, .25, .286, 0., .116),
            (1.695, .128, .152, 0., .086)], 10, body, cap=True)
    m.oval(.0, 1.095, .473, .221, .12, .189, mane, 9, 4)
    m.oval(.0, 1.158, .545, .246, .112, .159, dark, 9, 4)
    m.oval(.0, 1.097, .63, .164, .043, .081, warm, 7, 3)
    m.oval(.0, 1.345, .484, .115, .133, .126, face, 7, 3)
    for s in (-1, 1):
        m.oval(.179*s, 1.341, .478, .098, .102, .072, cuts, 8, 3)
        m.oval(.16*s, 1.335, .526, .06, .059, .051, face, 7, 3)
        m.boss(.152*s, 1.342, [(.564, .027), (.581, .023)], 6, dark)
        m.loft([(1.341, .026, .044, .068*s, .506), (1.433, .12, .081, .166*s, .517),
                (1.5, .116, .077, .218*s, .412), (1.558, .078, .072, .213*s, .339)],
               6, face)
        m.oval(.099*s, 1.25, .599, .163, .082, .146, face, 8, 4)
        m.oval(.076*s, 1.31, .675, .059, .04, .049, mane, 6, 3)
        m.oval(.279*s, 1.216, .382, .092, .163, .123, mane, 6, 3)
        m.oval(.343*s, 1.499, .209, .093, .146, .112, body, 7, 3)
        m.oval(.379*s, 1.49, .283, .041, .076, .047, shadow, 5, 3)
        m.loft([(1.132, .005, .005, .195*s, .666), (1.218, .035, .035, .181*s, .644)],
               5, edge)
    m.oval(0., 1.306, .696, .061, .041, .055, cuts, 7, 3)
    m.finish('Mask • eyes, square muzzle and carved teeth', reduce=.84)

    m = Mesh()
    # The mane wraps far enough around the nape to read from above the roof.
    for k, n in enumerate((5, 6, 7, 6, 4)):
        y = 1.035 + k*.152
        rx = [.274, .354, .361, .311, .213][k]
        rz = [.334, .346, .394, .348, .243][k]
        for j in range(n):
            a = pi*.916 + j*pi*1.158/(n-1) + .127*(k % 2) + .053*cos(j*1.3)
            x, z = rx*cos(a), .074+rz*sin(a)
            r = .123 + .021*cos(k*7+j*2.531)
            m.oval(x, y+.027*sin(j*1.768), z, 1.182*r, 1.249*r, 1.128*r,
                   mane if (j+k) % 4 else body, 5, 3)
    m.finish('Mane • five courses of curls', reduce=.73)

    group('pearl', '工字厅 · 绣球')
    m = Mesh()
    m.oval(.268, .177, .475, .188, .186, .194, warm, 9, 5)
    for j in range(5):
        a = j*tau/5
        m.boss(.268+.105*cos(a), .176+.096*sin(a), [(.61, .044), (.654, .028)], 6, mane)
    m.boss(.268, .18, [(.651, .068), (.673, .047)], 8, body)
    m.finish('Embroidered ball')

    group('cub', '工字厅 · 幼狮')
    m = Mesh()
    m.oval(.286, .132, .473, .178, .137, .202, mane, 7, 4)
    m.oval(.31, .211, .581, .141, .144, .118, face, 8, 4)
    m.oval(.294, .178, .676, .093, .053, .064, body, 6, 3)
    for s in (-1, 1):
        m.oval(.303+.099*s, .302, .554, .05, .064, .046, warm, 5, 3)
        m.oval(.306+.071*s, .239, .664, .018, .022, .018, cuts, 5, 3)
        m.oval(.304+.128*s, .079, .604, .077, .077, .11, body, 5, 3)
    m.finish('A smaller lion under the left paw')

    group('wovenPlinth', '工字厅 · 石狮座')
    m = Mesh()
    m.front([(-.456, .472), (.456, .472), (0., .157)], .726, .794, warm, marble)
    m.boss(.0, .135, [(.728, .056), (.779, .067), (.797, .039)], 8, warm)
    for s in (-1, 1):
        m.box(.553*s, .113, .706, .172, .34, .113, warm)
        m.box(.66*s, .102, 0., .047, .049, 1.21, shadow)
        p, q, r = (.683*s, .438, -.543), (.683*s, .438, .543), (.685*s, .144, 0.)
        m.face([p, q, r], marble)
        m.face([p, r, (.64*s, .144, 0.), (.64*s, .438, -.543)], warm)
        m.face([r, q, (.64*s, .438, .543), (.64*s, .144, 0.)], warm)
        m.face([(.659*s, .452, .543), (.659*s, .452, -.543), p, q], warm)
    for j in range(8):
        x = (j-3.5)*.14
        m.front([(x-.061, .095), (x+.061, .095), (x+.05, .057), (x, .04),
                 (x-.05, .057)], .731, .778, body)
    m.finish('Woven cloth over pedestal')


def gallery():
    # One rectangular span of the railing. The cloud-shaped apertures are
    # true through-cuts so they read on both sides and in the pond reflection.
    group('gardenRail', '水木清华 · 双孔透雕栏板')
    m = Mesh()
    m.box(0., .0, .0, 1.799, .512, .136, color(0xd9cfbc))
    slab = m.finish('White stone • pierced balustrade')
    m = Mesh()
    motif = [(-.365, .0), (-.312, -.067), (-.195, -.074), (-.127, -.148),
             (.128, -.148), (.197, -.074), (.305, -.067), (.372, .0),
             (.305, .068), (.201, .069), (.116, .164), (-.112, .164),
             (-.196, .069), (-.306, .068)]
    for x in (-.387, .387):
        m.front([(x+dx, .247+dy) for dx, dy in motif], -.124, .124, marble)
    cutter = m.finish('Cutter • paired cloud openings', register=False)
    cutter.display_type = 'WIRE'
    cutter.hide_render = True
    cutter.hide_set(True)
    mod = slab.modifiers.new('Twin cloud apertures', 'BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.object = cutter
    mod.solver = 'EXACT'
    m = Mesh()
    m.box(0., .483, .0, 1.799, .066, .177, marble)
    m.box(0., -.021, .0, 1.799, .066, .151, warm)
    for s in (-1, 1):
        m.box(.84*s, .016, .0, .057, .48, .156, marble)
    m.face([(-.089, .352, .076), (.0, .417, .092), (.089, .352, .076), (.0, .293, .09)], warm)
    m.face([(-.089, .146, .076), (.0, .211, .09), (.089, .146, .076), (.0, .09, .089)], warm)
    m.finish('Stone relief • moulded frame')

    group('tileEnd', '卷棚 · 瓦当与滴水')
    m = Mesh()
    # A half-round clay cover, stepped disc, and the adjacent concave drip.
    # Interior faces behind the eaves are buried and need no matching backs.
    arc1 = [(.075*cos(j*pi/4), .075*sin(j*pi/4), .073) for j in range(5)]
    arc2 = [(x, y+.127, -.32) for x, y, z in arc1]
    m.join(arc2, arc1, mid_tile, smooth=True, close=False)
    m.boss(0., .0, [(.061, .079), (.098, .063)], 8, ridge, cap=False)
    m.face([(.064*cos(tau*k/8), .064*sin(tau*k/8), .098) for k in range(8)], dark_tile)
    m.face([(.036*cos(tau*k/6), .036*sin(tau*k/6), .106) for k in range(6)], ridge)
    m.face([(.049, .008, .049), (.216, .008, .049), (.207, -.052, .066),
            (.132, -.095, .085), (.063, -.051, .065)], mid_tile)
    # The rafter end is square and slightly recessed behind the discs.
    m.face([(.078, -.118, .013), (.194, -.118, .013),
            (.194, -.224, .013), (.078, -.224, .013)], color(0xb8ad8c, 'wood'))
    m.face([(.084, -.219, .011), (.188, -.219, .011),
            (.188, -.133, -.346), (.084, -.133, -.346)], color(0x633a2b, 'wood'))
    m.finish('Clay roll • disc, scallop and rafter end')

    group('sparrowBrace', '工字厅 · 彩画雀替')
    m = Mesh()
    blue = color(0x235273, 'wood')
    green = color(0x2c6c61, 'wood')
    bluegreen = color(0x4f8077, 'wood')
    glint = color(0xe2b76f, 'plain')
    red = color(0x963e2b, 'wood')
    outline = [(-.04, 0.), (.81, 0.), (.755, -.124), (.682, -.225),
               (.553, -.197), (.453, -.191), (.379, -.211), (.32, -.277),
               (.28, -.357), (.212, -.389), (.097, -.393), (.056, -.45), (-.04, -.45)]
    m.front(outline, -.114, .123, green, blue)
    m.ribbon(outline[1:-1], .017, .132, glint)
    m.ribbon([(.214, -.296), (.175, -.233), (.202, -.168), (.269, -.126),
              (.46, -.121), (.545, -.09), (.614, -.123), (.683, -.078)], .025, .139, bluegreen)
    m.ribbon([(.12, -.211), (.142, -.163), (.235, -.081), (.394, -.065)], .012, .142, glint)
    m.box(.022, -.37, .0, .118, .403, .274, red)
    m.box(.035, -.382, .004, .173, .062, .301, glint)
    m.boss(.223, -.253, [(.123, .046), (.159, .035)], 7, glint)
    m.boss(.619, -.103, [(.123, .036), (.151, .022)], 6, glint)
    m.finish('Curved brace • blue field with gilt edge')

    group('lotusDrop', '古月堂 · 垂花柱')
    m = Mesh()
    m.round([(-.712, .024), (-.636, .106), (-.58, .129), (-.516, .104),
             (-.469, .077), (-.446, .114), (-.39, .107)], 9, glint)
    m.round([(-.445, .138), (-.36, .15), (-.303, .117), (-.206, .123)], 9, green)
    m.round([(-.25, .123), (.011, .128)], 9, red)
    for j in range(8):
        a = j*tau/8
        def p(y, r, q=0.):
            return r*cos(a+q), y, r*sin(a+q)
        m.face([p(-.302, .146), p(-.432, .17, .357), p(-.552, .131), p(-.431, .17, -.357)], bluegreen)
        m.face([p(-.394, .176), p(-.445, .176, .167), p(-.505, .158), p(-.445, .176, -.167)], glint)
    m.finish('Pendant • carved petals and painted collar')


def relief():
    group('gateScroll', '二校门 · 椭圆涡卷')
    m = Mesh()
    # The wings have broad low curls at the end of the concave shoulders,
    # unlike the compact scrolls on the columns of the Auditorium.
    m.front([(-.365, -.254), (.083, -.254), (.253, -.197), (.331, -.124),
             (.374, -.003), (.356, .124), (.298, .201), (.166, .263),
             (-.353, .272)], -.056, .023, marble)
    m.finish('Dressed stone • broken edge', .016)
    m = Mesh()
    lines = []
    for i in range(29):
        t = i/28
        a = pi*.91 + t*pi*3.26
        r = .952*(1.-t)**1.278+.093
        w = .08-.032*t
        lines.append([(.316*(r+u*w)*cos(a), .214*(r+u*w)*sin(a), f)
                      for u, f in [(-1, .024), (-.26, .075), (.61, .075), (1, .024)]])
    for i, mat in enumerate([warm, edge, marble]):
        m.join([v[i] for v in lines], [v[i+1] for v in lines], mat, smooth=True, close=False)
    m.boss(0., 0., [(.023, .049), (.069, .031)], 7, marble)
    m.finish('Relief spiral')
    m = Mesh()
    m.front([(-1.671, -.107), (-1.768, .036), (-1.253, .578), (-1.082, .516)],
            -.059, .047, warm, edge)
    m.finish('Diagonal stone band', .012)

    group('roundel', '二校门 · 圆饰')
    m = Mesh()
    m.boss(0., 0., [(-.039, .117), (.027, .12), (.041, .095)], 12, marble, cap=False)
    m.boss(0., 0., [(.038, .096), (.033, .074)], 12, warm)
    m.boss(0., 0., [(.034, .071), (.054, .064)], 12, edge)
    for i in range(3):
        m.box((i-1)*.049, -.207, .007, .026, .122, .047, marble)
    m.finish('Rosette and drops')

    group('balcony', '大礼堂 · 小阳台格栅')
    m = Mesh()
    # Shallow meander relief, six modules wide with crossed returns.
    for col in range(6):
        xc = (col-2.5)*.268
        for row in range(3):
            yc = (row+.5)*.219
            m.ribbon([(xc-.114, yc-.097), (xc-.114, yc+.096), (xc+.101, yc+.096),
                      (xc+.101, yc-.08), (xc-.063, yc-.08), (xc-.063, yc+.043),
                      (xc+.043, yc+.043), (xc+.043, yc-.021)], .018, .009, marble)
        m.box(xc-.134, -.01, -.048, .031, .681, .093, warm)
    m.box(0., -.012, -.046, 1.656, .044, .111, marble)
    m.box(0., .638, -.039, 1.656, .049, .123, marble)
    m.finish('Fretwork • double returns')


def lecture_halls():
    """The stone balcony above Classroom II, and its four leaf capitals.
    Compare the photograph next to the first and second classroom elevation
    drawings in research/heritage.md. No casts or photographic textures.
    """
    group('scrollRail', '二教 · 阳台卷草纹')
    m = Mesh()
    body, rim = color(0xc4af89), color(0xe0caa7)
    m.box(0., .067, .009, .047, .571, .076, body)
    for s in [-1., 1.]:
        # Large curled frond and the turned leaf inside the base.
        points = []
        for i in range(16):
            t = i / 15.
            r = .203*(1.-t*.879)
            a = pi-.21-1.87*pi*t
            points.append((s*(.189+r*cos(a)), .462+r*sin(a)))
        points = [(0., .172), (.081*s, .294), (.032*s, .381)] + points
        m.ribbon(points, .0236, .069, rim)
        m.ribbon([(x+.012*s, y-.011) for x, y in points], .026, .026, body)
        m.ribbon([(.019*s, .258), (.133*s, .319), (.257*s, .331), (.33*s, .221),
                  (.319*s, .13), (.227*s, .068), (.126*s, .082), (.092*s, .163),
                  (.154*s, .228), (.225*s, .198), (.208*s, .159)], .022, .056, rim)
        m.ribbon([(.176*s, .638), (.268*s, .644), (.374*s, .679)], .033, .05, body)
    m.front([(0., .0), (.092, .034), (.023, .149), (-.023, .149), (-.092, .034)], -.013, .046, body)
    m.finish('Scrolls • paired stems and inrolled leaves')

    group('leafCap', '二教 · 卷叶柱头')
    m = Mesh()
    m.round([(0., .238), (.025, .282), (.061, .281), (.081, .254),
             (.281, .302), (.335, .363), (.358, .362), (.399, .329)], 12, body)
    for i in range(8):
        a = i*tau/8.
        tip = .015 if i % 2 else .0
        levels = [(.064, .251, .033), (.179, .293, .081), (.259, .37, .092), (.231+tip, .421, .073), (.184, .402, .039)]
        band = []
        for j in [-1., 0., 1.]:
            row = []
            for y, r, b in levels:
                r += .019 if j == 0 else -.005
                row.append((r*cos(a)-j*b*sin(a), y, r*sin(a)+j*b*cos(a)))
            band.append(row)
        for j in [0,1]:
            m.join(band[j], band[j+1], rim if j == 1 else warm, close=False)
    m.box(0., .384, 0., .734, .054, .736, warm)
    m.finish('Eight curled stone leaves')

    group('schoolFret', '清华学堂 · 栏杆花饰')
    m = Mesh()
    # One oval return, with a deep inner edge visible against the entrance.
    outer, inner = [], []
    for i in range(14):
        a = i*tau/14.
        outer.append((.206*cos(a), .289+.313*sin(a), .081))
        inner.append((.136*cos(a), .289+.247*sin(a), .081))
    m.join(outer, inner, edge)
    m.join(inner, [(x,y,-.043) for x,y,z in inner], warm)
    m.join(outer, [(x,y,-.043) for x,y,z in outer], warm, reverse=True)
    m.box(0., .025, .023, .047, .547, .092, marble)
    m.boss(0., .289, [(.074,.082), (.111,.054)], 8, marble)
    m.finish('White oval returns and button')

def finish_scene():
    for j, coll in enumerate(scene.collection.children):
        # All prototypes stay at their own origins for reproducible export.
        # Only one group is shown when opening the native editing file.
        coll.color_tag = 'COLOR_%02d' % (j % 8 + 1)
    bpy.context.view_layer.update()
    header = export('carving', groups, save=False)
    first = 'dome'
    for coll in scene.collection.children:
        if coll.get('prototype') != first:
            bpy.context.view_layer.layer_collection.children[coll.name].hide_viewport = True
            coll.hide_render = True
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type != 'VIEW_3D':
                continue
            space = area.spaces.active
            space.shading.type = 'SOLID'
            space.shading.color_type = 'MATERIAL'
            space.shading.show_cavity = True
            space.region_3d.view_distance = 22.
            space.region_3d.view_location = (0., 0., 1.8)
    import json
    scene['model_groups'] = json.dumps({k:[v.name for v in objs] for k, objs in groups.items()}, ensure_ascii=False)
    scene['notes'] = 'To inspect a different asset, hide all other collections and enable the desired collection in the Outliner.'
    out = Path(__file__).resolve().parents[1]/'assets'/'carving.blend'
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True, copy=True, check_existing=False)
    return header


if __name__ == '__main__':
    ionic()
    cornice()
    copper()
    guardian()
    gallery()
    relief()
    lecture_halls()
    finish_scene()

