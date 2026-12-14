import {glassLights} from './halation.js'
import {reading} from './night.js'
import {tenant,roomSchedule} from './envelope.js'
import * as T from 'three'

// Small, warm pools on the pavement beneath real glazed openings. Project
// triangles along their own facade normals. This pass works behind trees
// and outside the main camera; its result is independent of camera bearing.
export function windowLight(painter){
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const marks=[],axes=[],colours=[],idx=[],lights=[]
  function stamp(x,z,nx,nz,w,h,power,tint,level=-1){
    const i=marks.length/4
    const radius=Math.min(9,2.115+h*.629),depth=Math.min(7.,1.881+.694*h)
    for(let s of [-1,1])for(let t of [-1,1]){
       const u=(.56*w+.647*radius)*s,v=(t*.654+.369)*depth
       marks.push(x+u*nz+v*nx,z-u*nx+v*nz,u,v)
       axes.push(w,h,radius,power)
       // Every corner must test the *window*, even when the light
       // reaches the next parcel. Clipping only some corners smears a
       // lit triangle all the way across the light map.
       colours.push(tint,level,x,z)
    }
    idx.push(i,i+1,i+2,i+1,i+2,i+3)
  }
  const candidates=new Map()
  const table=painter.u.campusUses.value.image.data
  const closed=(x,z)=>Math.max(Math.abs(x),Math.abs(z))>=1254||table[(640+Math.floor(z*.5))*1280+640+Math.floor(x*.5)]>=7
  for(const {mesh,type,detail} of painter.parts){
    if(mesh.userData.cast)continue
    if((type!=='solid'&&type!=='facade')||detail<0||detail==='fine'||detail==='near'||mesh.isInstancedMesh)continue
    const g=mesh.geometry, id=g.index?.array
    if(!id)continue
    const {position,normal,paint,pane,coord,siteSeed}=g.attributes
    const p=position.array,n=normal.array,c=paint.array
    for(let j=g.drawRange.start,end=Math.min(id.length,j+g.drawRange.count);j<end;j+=3){
       const v=id[j],a=v*3
       if(type==='facade'){
         if(j%6!==0)continue
         const b=id[j+1]*3,stories=coord.getY(id[j+5])
         const nx=n[a]/127,nz=n[a+2]/127
         const bays=coord.getX(id[j+1]),w=coord.getZ(v),height=coord.getW(v)
         if(!bays||!height||w>12)continue
         let breadth=w*pane.getW(v)
         const wall=siteSeed.getX(v)
         for(let k=0;k<bays;k++){
            const t=(k+.5)/bays
            const x=p[a]*(1-t)+p[b]*t,z=p[a+2]*(1-t)+p[b+2]*t
            if(closed(x,z))continue
            for(let row=0;row<stories;row++){
               const room=tenant(wall,k,row),chance=(room&255)/255
               if(chance>.645)continue
               const seed=(room>>>8&255)/255,amount=(room>>>16&255)/255
               const h=p[a+1]+height*(row+.5)
               const factor=.63+.447*amount,level=chance
               if(h<5.36)stamp(x,z,nx,nz,breadth,h,.327*factor*Math.min(1,3.26/h),seed,level)
               // The orientation of glazing in a recessed passage is
               // ambiguous. Let the return catch light on either side.
               if(breadth>.55)lights.push(x,h,z,Math.min(3.36,breadth),nx,nz,seed,factor,level)
            }
         }
         continue
       }
       if(c[v*4+3]!==4||p[a+1]>39.82||Math.abs(n[a+1])>51)continue
       const b=id[j+1]*3,d=id[j+2]*3
       const x=(p[a]+p[b]+p[d])/3,z=(p[a+2]+p[b+2]+p[d+2])/3,h=(p[a+1]+p[b+1]+p[d+1])/3
       if(h>40.64||h<.129||closed(x,z))continue
       const nx=n[a]/127,nz=n[a+2]/127
       const dx=(p[b]-p[a])*nz-(p[b+2]-p[a+2])*nx,dz=(p[d]-p[a])*nz-(p[d+2]-p[a+2])*nx
       const area=.5*Math.abs(dx*(p[d+1]-p[a+1])-dz*(p[b+1]-p[a+1]))
       if(area<.016)continue
       const seed=((c[v*4]&7)+8*(c[v*4+1]&3)+32*(c[v*4+2]&7)+.5)/256
       const k=(Math.round(x*.47)+4096)*32*8192+Math.round(z*.47)*32+Math.floor(h*.294)
       const w=candidates.get(k)||{x:0,z:0,h:0,nx,nz,area:0,seed}
       w.area+=area;w.x+=x*area;w.z+=z*area;w.h+=h*area
       candidates.set(k,w)
    }
  }
  for(const p of candidates.values()){
     const {area,x,z,nx,nz,seed}=p,h=p.h/area
     if(area>.101)lights.push(x/area,h,z/area,Math.min(3,Math.sqrt(area)),nx,nz,seed,Math.min(1,area*.387),seed)
     if(h>6.98)continue
     const power=Math.min(1,area*.413)*(.291+.596*seed)*Math.min(1.,3.81/h)
     stamp(x/area,z/area,nx,nz,Math.max(.516,Math.sqrt(area)*.883),h,power,seed,seed)
  }
  const geometry=new T.BufferGeometry()
  geometry.setIndex(idx)
  geometry.setAttribute('position',new T.Float32BufferAttribute(marks,4))
  geometry.setAttribute('projector',new T.Float32BufferAttribute(axes,4))
  geometry.setAttribute('tone',new T.Float32BufferAttribute(colours,4))
  const {renderer,u,roomImage}=painter
  const mat=new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:u,
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,side:T.DoubleSide,
   vertexShader:`
    precision highp float;
    in vec4 position,projector;
    in vec4 tone;
    uniform vec4 time;
    out vec2 p;
    out vec4 source;
    out float tint;
    uniform vec3 roomArea;
    ${reading}
      ${roomSchedule}
    void main(){
       gl_Position=vec4((position.xy-roomArea.xy)*roomArea.z*2.,0.,1.);
       float occupancy=roomLevel(tone.y,expectedLight(tone.zw));
       if(occupancy<=0.)gl_Position=vec4(2.,2.,2.,1.);
       p=position.zw; source=projector; tint=tone.x;
       source.w*=occupancy;
    }`,
   fragmentShader:`
    precision highp float;
    in vec2 p;
    in vec4 source;
    in float tint;
    out vec4 floorGlow;
    void main(){
      vec2 st=vec2((abs(p.x)-source.x*.37)/(.739+source.y*.139),(p.y-.17*source.y)/(.873+source.y*.57));
      st.x=max(.0,st.x);
      float halo=1./(1.+dot(st,st)*1.331);
      halo*=smoothstep(-1.26,.427,p.y)*(1.-smoothstep(.54,1.03,length(p)/source.z));
      vec2 k=vec2(abs(p.x)/(.439*source.x+.15*p.y),p.y/(1.24+source.y));
      float pane=(1.-smoothstep(.691,1.337,k.x))*(1.-smoothstep(.512,.999,k.y));
      float bar=smoothstep(.026,.276,k.x);
      float light=source.w*(.601*halo+.297*pane*bar)*smoothstep(-.813,.057,p.y);
      vec3 colour=tint>.923?vec3(.588,.793,1.):mix(vec3(1.,.528,.118),vec3(1.,.782,.347),tint);
      floorGlow=vec4(colour*light,1.);
    }`})
  mat.forceSinglePass=true
  const mesh=new T.Mesh(geometry,mat)
  painter.track?.(mesh)
  mesh.frustumCulled=false
  scene.add(mesh)
  let last
  function capture(v){
     if(u.time.value.z<.01||v.scale>669){u.roomArea.value.z=0;last=null;return}
     const diam=v.scale*Math.hypot(painter.width/painter.height,1/Math.sin(v.tilt))
     const side=Math.min(2400,Math.max(148,diam*1.572))
     const occupancy=[...u.closing.value,...u.staying.value].map(v=>Math.round(v*256)).join('/')
     if(last&&last.fine===painter.fine&&last.occupancy===occupancy&&Math.hypot(last.x-v.x,last.z-v.z)<(last.span-diam)*.443&&last.span<side*2.122)return
     const size=painter.fine?1024:512
     roomImage.setSize(size,size)
     u.roomArea.value.set(v.x,v.z,1/side)
     renderer.setRenderTarget(roomImage)
     renderer.setClearColor(0,0)
     renderer.render(scene,camera)
     u.rooms.value=roomImage.texture
     last={x:v.x,z:v.z,span:side,occupancy,fine:painter.fine}
  }
  painter.highlights=glassLights(painter,painter.sources,lights)
  const bounce=interiorGlow(painter,lights,camera)
  return {capture,windows:idx.length/6,bounce,mat}
}


// Render a small volume per opening into the deferred buffer. A façade seen
// through a tree only lights leaves which are actually beside the window.
function interiorGlow(painter,lights,camera){
   const {renderer,u}=painter
   const target=new T.WebGLRenderTarget(2,2,{depthBuffer:false})
   const m=new T.RawShaderMaterial({
    glslVersion:T.GLSL3, side:T.DoubleSide,
    depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    uniforms:u,
    vertexShader:`
      precision highp float;
      in vec2 position;
      in vec4 center,niche;
      in float level;
      uniform vec4 time;
      flat out vec4 source;
      flat out vec4 wall;
      uniform vec3 focus,rightV,upV;
      uniform vec2 viewSpan;
      ${reading}
      ${roomSchedule}
      void main(){
        vec3 d=center.xyz-focus;
        vec2 uv=vec2(dot(d,rightV),dot(d,upV));
        float r=center.w*.86+1.84;
        gl_Position=vec4((uv+r*position)*2./viewSpan,0.,1.);
        float occupancy=roomLevel(level,expectedLight(center.xz));
        if(occupancy<=0.)gl_Position=vec4(2.,2.,2.,1.);
        source=center;
        wall=niche;
        if(level>=0.)wall.w=-wall.w*occupancy;
      }`,
    fragmentShader:`
      precision highp float;
      uniform highp sampler2D sight;
      uniform vec3 focus,rightV,upV,eye;
      uniform vec2 viewSpan,res;
      uniform vec4 time;
      flat in vec4 source,wall;
      out vec4 result;
      void main(){
        vec2 uv=gl_FragCoord.xy/ceil(res*.5);
        float z=textureLod(sight,uv,0.).r;
        vec3 v=focus+rightV*((uv.x-.5)*viewSpan.x)+upV*((uv.y-.5)*viewSpan.y)+eye*(1900.-z*3800.)-source.xyz;
        float f=dot(v.xz,wall.xy);
        float x=abs(dot(v.xz,vec2(wall.y,-wall.x)));
        float inward=wall.w<0.?(.668+.332*smoothstep(-.381,.217,f)):smoothstep(-.49,.14,f);
        float width=.378*source.w;
        vec3 a=vec3(max(.0,x-width*.733),max(.0,abs(v.y)-width),f-.086);
        float dist=length(a);
        float shine=1.-smoothstep(.184,.961+.226*source.w,dist);
        float falloff=1.-smoothstep(.086,1.886+.341*source.w,dist);
        vec3 hue=mix(vec3(1.,.582,.312),vec3(.968,.838,.617),wall.z);
        if(wall.z>.923&&wall.w<0.)hue=vec3(.513,.758,1.);
        float level=wall.w<0.?(-wall.w)*1.028:wall.w*(.495+.505*wall.z)*min(1.,.144+time.w*1.342+wall.z*.71);
        float glare=(.211*shine+.124*falloff)*level*inward;
        result=vec4(hue*glare,1.);
      }`
   })
   m.forceSinglePass=true
   // Only submit the occupied streets around the focus. The unit quads
   // are expanded in screen metres by the vertex shader above.
   const scene=new T.Scene(),groups=new Map(),tiles=[]
   painter.track?.(scene,target,m)
   for(let i=0;i<lights.length;i+=9){
      const k=Math.floor(lights[i]/152)+32*Math.floor(lights[i+2]/152)
      let row=groups.get(k)
      if(!row){row=[];groups.set(k,row)}
      for(let j=i;j<i+9;j++)row.push(lights[j])
   }
   for(const row of groups.values()){
      const geo=new T.InstancedBufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3))
      geo.setIndex([0,1,2,2,1,3])
      const data=new T.InstancedInterleavedBuffer(new Float32Array(row),9)
      geo.setAttribute('center',new T.InterleavedBufferAttribute(data,4,0))
      geo.setAttribute('niche',new T.InterleavedBufferAttribute(data,4,4))
      geo.setAttribute('level',new T.InterleavedBufferAttribute(data,1,8))
      geo.instanceCount=row.length/9
      const mesh=new T.Mesh(geo,m)
      mesh.frustumCulled=false
      const x=(Math.floor(row[0]/152)+.5)*152,z=(Math.floor(row[2]/152)+.5)*152
      tiles.push({x,z,mesh});scene.add(mesh)
   }
   const none=u.litWalls.value
   const bounce=(v,w,h,motion)=>{
      if(u.time.value.z<.016||v.scale>340||motion&&!painter.fine||!lights.length){
        u.litWalls.value=none
        return
      }
      target.setSize(Math.ceil(w*.5),Math.ceil(h*.5))
      renderer.setRenderTarget(target)
      renderer.setClearColor(0,0)
      const a=u.rightV.value,b=u.upV.value,d=u.viewSpan.value
      for(const {x,z,mesh} of tiles){
         const dx=x-v.x,dz=z-v.z
         mesh.visible=Math.abs(dx*a.x+dz*a.z)<d.x*.5+114&&Math.abs(dx*b.x+dz*b.z+(22-(v.y||0))*b.y)<d.y*.5+119
      }
      renderer.render(scene,camera)
      u.litWalls.value=target.texture
   }
   bounce.mat=m;return bounce
}

