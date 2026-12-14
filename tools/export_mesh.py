"""Small, deterministic Blender to WebGL asset exporter for the campus.
The map uses east/up/south. Blender source objects use east/north/up.
No add-ons or changes to user preferences are required.
"""
import bpy, struct, json, math, os
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def material(rgb, kind='plain'):
    if isinstance(rgb,str):rgb=int(rgb.strip('#'),16)
    name=f'{kind} - {rgb:06x}'
    mat=bpy.data.materials.get(name)
    if mat is None:
        mat=bpy.data.materials.new(name=name)
        # Preserve the display-space pigments used in the real-time renderer.
        mat['hex']=int(rgb)
        mat['kind']=kind
        c=[((rgb>>shift)&255)/255 for shift in [16,8,0]]
        mat.diffuse_color=[v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4 for v in c]+[1.]
        mat.roughness=.46 if kind in ('metal','roof','gold') else .83
        mat.metallic=.68 if kind in ('gold','metal') else 0
    return mat
def move(v):
    return tuple(round(x,8) for x in (v.x,v.z,-v.y))
def export(name, models, save=True):
    assert name.replace('_','').isalnum() and models
    assets=ROOT/'assets'
    out=ROOT/'src'/'data'
    assets.mkdir(exist_ok=True);out.mkdir(exist_ok=True)
    data=bytearray()
    header={}
    bpy.context.view_layer.update()
    dg=bpy.context.evaluated_depsgraph_get()
    for key,objects in models.items():
        paint=[]
        positions=[]
        normals=[]
        idx=[]
        look={}
        slots=[]
        for obj in list(objects):
            ob=obj.evaluated_get(dg)
            m=ob.to_mesh()
            if m is None:continue
            m.calc_loop_triangles()
            world=ob.matrix_world
            transform=world.inverted_safe().transposed().to_3x3()
            table=[]
            for mat in m.materials:
                if mat:
                    val=mat.get('hex',0xc1b7a4)
                    row=[int(val),str(mat.get('kind','plain'))]
                else:row=[0xc1b7a4,'plain']
                if row not in slots:slots.append(row)
                table.append(slots.index(row))
            if not table:
                row=[0xc1b7a4,'plain']
                if row not in slots:slots.append(row)
                table=[slots.index(row)]
            corners=m.corner_normals
            rv=world.to_3x3().determinant()<0
            for tri in m.loop_triangles:
                mId=table[min(len(table)-1,tri.material_index)]
                for i in (reversed(tri.loops) if rv else tri.loops):
                    vertex=m.vertices[m.loops[i].vertex_index]
                    p=move(world@vertex.co)
                    n=move((transform@corners[i].vector).normalized())
                    ns=tuple(max(-127,min(127,round(t*127))) for t in n)
                    t=(p,ns,mId)
                    if t not in look:
                        look[t]=len(positions)
                        positions.append(p)
                        normals.append(ns)
                        paint.append(mId)
                    idx.append(look[t])
            ob.to_mesh_clear()
        count=len(positions)
        if not count:raise ValueError('Empty model '+key)
        assert len(slots)<256 and count<65536,(len(slots),count)
        lo=[min(p[a] for p in positions) for a in range(3)]
        scale=[max((max(p[a] for p in positions)-lo[a])/65534.,1e-12) for a in range(3)]
        header[key]={'offset':len(data),'n':count,'m':len(idx),'min':lo,'step':scale,'paint':slots}
        for i,p in enumerate(positions):
            xyz=[round((p[a]-lo[a])/scale[a]) for a in range(3)]
            data.extend(struct.pack('<HHHbbbB',*xyz,*normals[i],paint[i]))
        data.extend(struct.pack('<'+str(len(idx))+'H',*idx))
        print('Exported',key,count,'vertices',len(idx)//3,'triangles')
    desc=json.dumps(header,separators=(',',':'),ensure_ascii=False).encode('utf-8')
    with (out/(name+'.bin')).open('wb') as file:
        file.write(struct.pack('<I',len(desc)))
        file.write(desc)
        file.write(data)
    if save:
        # Save a copy for editing, without changing startup settings or recent files.
        scene=bpy.context.scene
        scene['model_groups']=json.dumps({k:[v.name for v in objects] for k,objects in models.items()},ensure_ascii=False)
        bpy.ops.wm.save_as_mainfile(filepath=str(assets/(name+'.blend')),check_existing=False,compress=True,copy=True)
    return header
