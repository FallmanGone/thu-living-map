import * as T from 'three'
import {prepareWorld,prepareActors,prepareArea,prime} from './startup-compile.js'
import {Inscriptions} from './inscriptions.js'
import {random} from '../geometry.js'
import {smooth} from '../environment.js'
import fieldURI from '../data/field.webp'
import vergeURI from '../data/contact.webp'
import {machine,captureLimits} from '../device.js'
import {sculpt,coat,shadowInk} from './material.js'
import {setting} from './colour.js'
import {brush as motionPigment,movingRange} from './travel.js'
import {markGrove} from './groves.js'
import {splitAt,wholeTree,inBand} from './relay.js'
import {simplify} from './filigree.js'
import {movingCrop} from './glide.js'
import {history} from './persistence.js'
import {numberPanes,addresses} from './night.js'
import {trimWall} from './wallSlice.js'
import {collate,drawBlock} from './blocks.js'
import {swift,quickFilm} from './swift.js'
import {screen,lit} from './radiance.js'
import {dilation,bokeh,scatter,photograph,breeze,resolveFast} from './lens.js'
import {windowLight} from './windowlight.js'
import {lookingGlass} from './mirror.js'
import {promenade} from './promenade.js'
import {meadowFloor} from './grass.js'
import {flurry} from './flurry.js'
import {critters} from './critters.js'
import {arrange} from './scene.js'
import {marginTexture} from './horizon.js'
import {registerPainter,retirePainter} from './retire.js'

const V2=()=>new T.Vector2(),V3=()=>new T.Vector3(),V4=()=>new T.Vector4()
const pack=obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,{value:v}]))
function mat(uniforms,vertexShader,fragmentShader,more){
 return new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,glslVersion:T.GLSL3,side:T.DoubleSide,...more})
}
function swatches(){
 const n=256,data=new Uint8Array(n*n*4),r=random(43301)
 for(let ch=0;ch<3;ch++){
   const m=[256,41,12][ch]
   const noise=Array.from({length:m*m},r)
   const pick=(x,y)=>noise[y%m*m+x%m]
   const sm=x=>x*x*(3-2*x)
   for(let i=0;i<n*n;i++){
     const x=(i%n)*m/n,y=Math.floor(i/n)*m/n,j=Math.floor(x),k=Math.floor(y),u=sm(x-j),v=sm(y-k)
     data[4*i+ch]=255*((1-v)*((1-u)*pick(j,k)+u*pick(j+1,k))+v*((1-u)*pick(j,k+1)+u*pick(j+1,k+1)))
   }
 }
 const tex=new T.DataTexture(data,n,n,T.RGBAFormat,T.UnsignedByteType)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.generateMipmaps=true;tex.needsUpdate=true
 return tex
}
function plate(n=1,depth=false,high=false){
 const target=new T.WebGLRenderTarget(2,2,{count:n,type:high?T.HalfFloatType:T.UnsignedByteType,
   minFilter:depth?T.NearestFilter:T.LinearFilter,magFilter:depth?T.NearestFilter:T.LinearFilter,depthBuffer:depth})
 if(depth)target.depthTexture=new T.DepthTexture(2,2,T.UnsignedIntType)
 return target
}
// The signed shoreline texture is 1728 x 2304. WebGL 2 also permits
// 2048-limited devices and Three cannot resize a typed DataTexture for us.
function fitCoast(t,limit){
 if(!t.isDataTexture||t.format!==T.RedFormat||t.image.height<=limit)return t
 const {width,height,data}=t.image,short=new Uint8Array(width*limit)
 for(let y=0;y<limit;y++){
   const z=(y+.5)*height/limit-.5,j=Math.floor(z),mix=z-j
   for(let x=0;x<width;x++){
     const k=j*width+x
     short[y*width+x]=Math.round(data[k]+(data[k+width]-data[k])*mix)
   }
 }
 const next=new T.DataTexture(short,width,limit,T.RedFormat)
 next.magFilter=next.minFilter=T.LinearFilter;next.needsUpdate=true
 return next
}
import {image} from './startup-texture.js'
function directional(){
 const c=new T.OrthographicCamera(-1,1,1,-1,.1,3800.1)
 return c
}
function point(c,x,y,z,sx,sy,offset,d,near,far){
 c.left=-sx*.5;c.right=sx*.5;c.top=sy*.5;c.bottom=-sy*.5
 c.near=near;c.far=far
 c.position.copy(offset).multiplyScalar(d).add(new T.Vector3(x,y,z))
 c.lookAt(x,y,z);c.updateProjectionMatrix();c.updateMatrixWorld()
 return c
}
function screenEffects(engine){
 const {u,renderer,hdr}=engine
 const saveExposure=history(engine,u,plate,hdr)
 const f=new T.Mesh(new T.PlaneGeometry(2,2))
 f.frustumCulled=false
 const c=directional()
 const flat=(shader,custom={})=>mat({...u,...pack(custom)},screen,shader,{depthTest:false,depthWrite:false})
 function blit(target,material){
    f.material=material
    renderer.setRenderTarget(target)
    renderer.render(f,c)
 }
 const light=flat(lit),defocus=flat(bokeh),glow=flat(scatter,{layer:null,delta:V2(),extract:0}),film=flat(photograph)
 const quick=Object.fromEntries(['NIGHT','DAY','TWILIGHT','BLEND'].map(mode=>[mode,flat('#define SWIFT_FILM 1\n#define SWIFT_'+mode+' 1\n'+swift,{quickWash:0})]))
 const low=plate(),broad=plate(),radius=flat(dilation)
 const frame=flat(resolveFast,{plate:low.texture,cropUV:new T.Vector3(.5,.5,1.)})
 u.spreadMap.value=broad.texture
 // calm: clock time of the first still frame after motion. The breeze eases in from it.
 const still=plate(),live=flat(breeze,{plate:still.texture,pixel:V2(),calm:-99})
 const raw=plate(1,false,hdr),soft=plate(),a=plate(),b=plate(),large=plate(),halo=plate()
 engine.track(f,light,defocus,glow,film,Object.values(quick),low,broad,radius,frame,still,live,raw,soft,a,b,large,halo)
 u.full.value=raw.texture
 u.blurred.value=soft.texture;u.glow.value=b.texture;u.halo.value=halo.texture
 function blur(target,image,x,y,extract=0){
    const g=glow.uniforms
    g.layer.value=image.texture;g.delta.value.set(x/target.width,y/target.height);g.extract.value=extract
    blit(target,glow)
 }
 const animate=(seconds)=>{
   u.seconds.value=seconds
   live.uniforms.pixel.value.set(1/still.width,1/still.height)
   blit(null,live)
   engine.life?.draw(u.seconds.value);engine.highlights?.draw();engine.air.draw();engine.critters?.draw()
 }
 function lenses(width,height,source,motion){
    const factor=motion?(engine.fine?.427:.327):engine.fine?.67:.548
    const scale=Math.min(factor,Math.sqrt(3700000/(width*height)))
    broad.setSize(Math.max(2,Math.ceil(width*.126)),Math.max(2,Math.ceil(height*.126)))
    soft.setSize(Math.ceil(width*scale),Math.ceil(height*scale))
    u.full.value=source.texture
    blit(broad,radius)
    blit(soft,defocus)
    u.full.value=source.texture
 }
 function reframe(x=.5,y=.5,factor=1){
    frame.uniforms.cropUV.value.set(x,y,factor)
    blit(null,frame)
 }
 function draw(w,h,motion,overscan=1){
   const width=renderer.domElement.width,height=renderer.domElement.height
   const surface=saveExposure(motion,motion&&!engine.fine?low:raw,w,h)
   surface.setSize(w,h)
   if(motion&&!engine.fine){
      blit(surface,quickFilm(quick,u))
      frame.uniforms.plate.value=surface.texture
      if(u.tilt.value>.001)lenses(width*overscan,height*overscan,surface,motion)
      reframe(.5,.5,1/overscan)
      engine.life?.draw(u.seconds.value);engine.highlights?.draw();engine.air.draw();engine.critters?.draw()
      engine.wasMoving=true
      return
   }
   u.full.value=surface.texture
   const ax=Math.ceil(w/4),ay=Math.ceil(h/4)
   a.setSize(ax,ay);b.setSize(ax,ay)
   const bx=Math.ceil(ax/4),by=Math.ceil(ay/4)
   large.setSize(bx,by);halo.setSize(bx,by)
   blit(surface,light)
   if(u.tilt.value>0.){
      lenses(width,height,surface,motion)
   }
   blur(a,surface,1.01,0,1);blur(b,a,0,1.01)
   blur(large,b,1.11,0);blur(halo,large,0,1.11)
   if(!motion){
     if(engine.wasMoving)live.uniforms.calm.value=u.seconds.value
     engine.wasMoving=false
     still.setSize(width,height)
     blit(still,film);animate(u.seconds.value)
   }else{engine.wasMoving=true;blit(null,film);engine.life?.draw(u.seconds.value);engine.highlights?.draw();engine.air.draw();engine.critters?.draw()}
 }
 return {animate,draw,still,raw,blit,light,defocus,glow,film,quick,live,radius,frame,reframe}
}
// Repack visible instance transforms for each orthographic pass. The sun, sky
// and eye have different frusta. A tree outside the viewport can cast into it.
const volume=new T.Frustum(),viewProjection=new T.Matrix4()
// Plane tests alone miss a frequent separating axis in a bird's eye map.
// Slice the frustum at the bottom and top of a building before submitting
// its masonry. The section is a parallelogram even when looking diagonally.
const section={usable:false}
function slice(camera){
 const v=camera.matrixWorld.elements, d=v[9]
 if(Math.abs(d)<.024){section.usable=false;return}
 section.usable=true
 const rx=v[8]/d,rz=v[10]/d
 section.x=v[12]-rx*v[13];section.z=v[14]-rz*v[13]
 section.w=Math.abs(v[0]-rx*v[1])*camera.right+Math.abs(v[4]-rx*v[5])*camera.top+.17
 section.h=Math.abs(v[2]-rz*v[1])*camera.right+Math.abs(v[6]-rz*v[5])*camera.top+.17
 section.dx=rx;section.dz=rz
}
function inFrame(b){
 if(section.usable){
    const {x,z,w,h,dx,dz}=section,lo=b.min,hi=b.max
    if(hi.x<x+(dx<0?hi.y:lo.y)*dx-w||lo.x>x+(dx>0?hi.y:lo.y)*dx+w||
       hi.z<z+(dz<0?hi.y:lo.y)*dz-h||lo.z>z+(dz>0?hi.y:lo.y)*dz+h)return false
 }
 return volume.intersectsBox(b)
}
// A 40 m cell covers several tree crowns or one group of garden beds.
// Reorder each transform list once. A shadow camera and a colour camera
// can then compact visible instances independently without scanning campus.
const packedSites=new WeakMap()
function spatialOrder(list){
   if(list.length<492)return list
   let result=packedSites.get(list)
   if(result)return result
   const tiles=new Map()
   for(const site of list){
      const key=Math.floor(site[0]*.025)+256*Math.floor(site[1]*.025)
      let block=tiles.get(key)
      if(!block)tiles.set(key,block=[])
      block.push(site)
   }
   if(tiles.size<3)return list
   const out=new Array(list.length),ends=[]
   let i=0
   for(const sites of tiles.values()){
      for(const v of sites)out[i++]=v
      ends.push(i)
   }
   out.ends=ends
   packedSites.set(list,out)
   return out
}
import {grassData} from './grassdata.js'
function instanceData(mesh,ends){
 const n=mesh.count
 if(!n||n<2)return null
 const src=mesh.instanceMatrix.array.slice(),boxes=new Float32Array(4*n)
 const mat=new T.Matrix4(),sphere=new T.Sphere()
 for(let i=0;i<n;i++){
    mat.fromArray(src,16*i)
    sphere.copy(mesh.geometry.boundingSphere).applyMatrix4(mat)
    sphere.center.toArray(boxes,i*4)
    boxes[4*i+3]=sphere.radius
 }
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const last=new Int32Array(n)
 for(let i=0;i<n;i++)last[i]=i
 let cells=null
 if(ends){
    cells=new Float32Array(ends.length*5)
    let p=0,i=0
    for(const end of ends){
       let x0=1e5,z0=x0,y0=x0,x1=-1e5,z1=x1,y1=x1
       for(;i<end;i++){
          const j=4*i,x=boxes[j],y=boxes[j+1],z=boxes[j+2],r=boxes[j+3]
          x0=Math.min(x0,x-r);x1=Math.max(x1,x+r)
          z0=Math.min(z0,z-r);z1=Math.max(z1,z+r)
          y0=Math.min(y0,y-r);y1=Math.max(y1,y+r)
       }
       cells[p++]=.5*(x0+x1);cells[p++]=.5*(y0+y1);cells[p++]=.5*(z0+z1)
       cells[p++]=Math.hypot(x1-x0,y1-y0,z1-z0)*.5+.026;cells[p++]=end
    }
 }
 return {src,boxes,n,last,cells}
}
function selectInstances(mesh,data,cam,band){
 const {boxes,src,n,last,cells}=data
 const dst=mesh.instanceMatrix.array
 const m=cam.matrixWorldInverse.elements
 const x=m[0],y=m[4],z=m[8],cx=m[12],dy=m[1],ey=m[5],fy=m[9],cy=m[13]
 const hw=cam.right,hh=cam.top
 let count=0,change=false
 let i=0
 const lim=cells?cells.length:5
 for(let t=0;t<lim;t+=5){
   const end=cells?cells[t+4]:n
   if(cells){
      const a=cells[t],b=cells[t+1],c=cells[t+2],r=cells[t+3]
      if(Math.abs(a*x+b*y+c*z+cx)>hw+r||Math.abs(a*dy+b*ey+c*fy+cy)>hh+r){i=end;continue}
   }
   for(;i<end;i++){
    const j=i*4,a=boxes[j],b=boxes[j+1],c=boxes[j+2],r=boxes[j+3]
    if(Math.abs(a*x+b*y+c*z+cx)>hw+r || Math.abs(a*dy+b*ey+c*fy+cy)>hh+r)continue
    if(band&&!inBand(src,i,band))continue
    if(count>=last.length)break
     if(last[count]!==i){
       last[count]=i;change=true
       const start=i*16,to=count*16
       if(src){
            for(let k=0;k<16;k++)dst[to+k]=src[start+k]
         }else{
            const yaw=data.yaw,j=i*3
            dst[to]=yaw[j];dst[to+2]=yaw[j+1];dst[to+5]=yaw[j+2]
            dst[to+8]=-yaw[j+1];dst[to+10]=yaw[j]
            dst[to+12]=a;dst[to+13]=b;dst[to+14]=c
         }
    }
    count++
   }
 }
 mesh.count=count
 if(change){
   mesh.instanceMatrix.clearUpdateRanges()
   mesh.instanceMatrix.addUpdateRange(0,count*16)
   mesh.instanceMatrix.needsUpdate=true
 }
 return count>0
}
export class Painter{
 constructor(canvas,gpu='auto',sharedRenderer=null){
    const gl=canvas.getContext('webgl2',{powerPreference:({integrated:'low-power',discrete:'high-performance'})[gpu]||'default',alpha:false,antialias:false,preserveDrawingBuffer:true,stencil:false})
    if(!gl)throw Error('需要浏览器开启 WebGL 2 和硬件加速。')
    this.gl=gl
    const debug=gl.getExtension('WEBGL_debug_renderer_info')
    this.gpu=debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'WebGL 2'
    this.device=machine(this.gpu)
    this.fast=this.device.fast
    this.limit=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),...gl.getParameter(gl.MAX_VIEWPORT_DIMS))
    this.hdr=(!this.device.mobile||!this.device.low)&&!!gl.getExtension('EXT_color_buffer_float')
    this.fine=this.fast
    this.renderer=sharedRenderer||new T.WebGLRenderer({canvas,context:gl,antialias:false,alpha:false})
    this.renderer.info.autoReset=false
    this.prewarmed=!!sharedRenderer
    this.resources=new Set()
    this.scene=new T.Scene()
    // All studio positions are already in world space. Draw just the
    // surviving meshes for each pass and keep the complete scene graph
    // for warm-up, context recovery and inspection between passes.
    this.scene.matrixWorldAutoUpdate=false
    this.active=[];this.drawList=[]
    this.camera=directional();this.light=directional();this.bird=directional()
    this.bird.up.set(0,0,1)
    this.shapes=plate(2,true)
    this.shadow=plate(1,true)
    this.shadow.depthTexture.compareFunction=T.LessEqualCompare
    this.shadow.depthTexture.magFilter=this.shadow.depthTexture.minFilter=T.LinearFilter
    this.horizon=plate(1,true)
    // Both passes only read depth. A single colour channel keeps these
    // targets renderable on tiled hardware without changing depth accuracy.
    if(this.device.mobile){
       this.shadow.texture.format=T.RedFormat
       this.horizon.texture.format=T.RedFormat
    }
    this.roomImage=plate()
    this.signs=new Inscriptions()
    const black=new T.DataTexture(new Uint8Array(4),1,1)
    this.track(black)
    black.needsUpdate=true
    this.u=pack({
       sun:V3(),wind:V2(),advection:V2(),beam:V3(),sky:V3(),ink:V3(),dome:V3(),veil:V3(),time:V4(),weather:V4(),climate:V4(),fieldLights:V3(),season:V4(),space:V4(),campus:V4(),air:V4(),hatch:0,campusUses:addresses(),closing:V4(),staying:V4(),distanceAir:V4(),mood:V4(),toneLo:new T.Vector4(1,1,1,1),toneHi:new T.Vector4(1,1,1,1),
       verge:black,vergeArea:V3(),sprigs:black,windMap:black,glaze:black,field:black,contact:black,groveHeight:black,grove:new T.Vector4(1,1,1,1),dabs:swatches(),paper:this.signs.tex,
       lastColour:black,lastArea:V4(),shadowTex:this.shadow.depthTexture,lightVP:new T.Matrix4(),shadowInfo:V3(),
       shelter:this.horizon.depthTexture,coverArea:V3(),
       mirrorVP:new T.Matrix4(),mirrorInfo:V4(),mirror:black,
       coast:black,distanceToEdge:marginTexture(),uLampGrid:black,rooms:black,litWalls:black,roomArea:V3(),
       shell:this.shapes.textures[0],normals:this.shapes.textures[1],sight:this.shapes.depthTexture,
       focus:V3(),eye:V3(),rightV:V3(),upV:V3(),viewSpan:V2(),res:V2(),
       treeMix:new T.Vector4(.798,1.185,.701,1.153),probe:new T.Vector4(1,1,1,1),probe2:new T.Vector4(1,1,1,1),quality:1,seconds:0,moving:0,tilt:1,spreadMap:null,full:null,glow:null,blurred:black,halo:null
    })
    if(this.device.mobile)this.u.groveHeight.side=1024
    this.glass=lookingGlass(this)
    this.air=flurry(this)
    this.fx=screenEffects(this)
    this.meadow=meadowFloor(this,screen)
    this.parts=[];this.library=new Map()
    this.travel=mat(this.u,sculpt,motionPigment,{defines:{SOLID:1}})
    this.travel.defaultAttributeValues={...this.travel.defaultAttributeValues,slabUV:[0,0]}
    this.shot=0;this.stats={};this.dpr=1
    this.shadowSize=this.device.mobile?1024:this.fast?4096:2048
    this.sprays=true;this.focusStrength=1.
    this.lastShadow=null;this.lastCover=null
    registerPainter(this)
 }
 track(...resources){for(const x of resources)this.resources.add(x)}
 dispose(){retirePainter(this)}
 captureLimits(){return captureLimits(this.device,this.limit)}
 getMaterial(type,depth=false){
    const id=(depth?'d:':'p:')+type
    if(!this.library.has(id)){
       const material=mat(this.u,sculpt,depth?shadowInk:coat,{defines:{[type.toUpperCase()]:1},colorWrite:!depth,side:type==='pith'?T.FrontSide:T.DoubleSide})
       material.defaultAttributeValues={...material.defaultAttributeValues,slabUV:[0,0],touch:[1,1,.67,.5],brush:[0,0],importance:[1]}
       this.library.set(id,material)
    }
    return this.library.get(id)
 }
 add=(g,type='solid',detail=false,paint,depth,sites)=>{
    if(type==='solid')numberPanes(g)
    if(!g.boundingSphere)g.computeBoundingSphere()
    if(!g.boundingSphere||!Number.isFinite(g.boundingSphere.radius))throw Error('Invalid bounds: '+type)
    if(type==='bough'&&!g.attributes.importance)g.setAttribute('importance',new T.Uint8BufferAttribute(new Uint8Array(g.attributes.position.count).fill(1),1))
    const brush=paint||this.getMaterial(type)
    let mesh
    let grass
    if(sites?.carpet){
       sites=spatialOrder(sites)
       mesh=new T.InstancedMesh(g,brush,Math.min(sites.length,16384))
       mesh.boundingSphere=new T.Sphere(new T.Vector3(),1901)
       grass=grassData(mesh,sites)
    }else if(sites?.length){
       sites=spatialOrder(sites)
       mesh=new T.InstancedMesh(g,brush,sites.length)
       const t=new T.Matrix4(),scale=V3()
       let i=0
       for(const [x,z,angle=0,s=1,y=0] of sites){
          t.makeRotationY(-angle).scale(scale.setScalar(s)).setPosition(x,y,z)
          mesh.setMatrixAt(i++,t)
       }
       mesh.computeBoundingSphere()
    }else mesh=new T.Mesh(g,brush)
    mesh.matrixAutoUpdate=false
    mesh.frustumCulled=false // visibleTo has already tested this same sphere
    const cast=!grass&&type!=='spray'&&type!=='ground'&&type!=='sign'&&type!=='water'&&type!=='moss'&&type!=='cobble'
    const block=cast?depth||this.getMaterial(type,true):null
    mesh.renderOrder=type==='ground'?6:type==='water'?5:type==='crown'||type==='bough'?1:type==='pith'?-1:0
    // Most roofs are very flat. Their spheres can overlap a close view
    // long after the last corner has gone off screen. Only fixed batches
    // have world-space bounds. Leave instanced or windy geometry alone.
    const fixed=!sites?.length&&['solid','ground','facade','sign','cobble','water','litter'].includes(type)
    if(fixed&&!g.boundingBox)g.computeBoundingBox()
    this.parts.push({mesh,type,detail,brush,travel:type==='solid'&&!paint?this.travel:null,block,bounds:fixed?g.boundingBox:null,
       instances:grass||instanceData(mesh,sites?.ends),bound:mesh.boundingSphere||g.boundingSphere})
    if(type==='canopy')markGrove(mesh,this.parts.at(-1).instances,sites)
    this.scene.add(mesh)
    return mesh
 }
 prepareArea(){prime(this);prepareArea(this)}
 prime(){prime(this)}
 async init(progress=()=>{},plan=arrange){
    const maps=Promise.all([image(fieldURI),image(vergeURI)])
    prepareWorld(this,'all')
    this.buildings=await plan(this.add,this.signs,this.u,progress,this)
    this.signs.finish()
    this.u.coast.value=fitCoast(this.u.coast.value,this.limit)
    const [field,verge]=await maps
    this.u.field.value=field;this.u.contact.value=verge
    // Hold on to roof bounds before street blocks are coalesced. A tall
    // foreground roof may be almost two street widths nearer than its
    // projected footprint. The sun and the sky must see that roof too.
    this.upper=this.parts.filter(p=>p.bounds?.max.y>37&&p.type==='solid').map(p=>p.bounds)
    if(this.wallSlice)trimWall(this)
    this.lantern=windowLight(this)
    if(!this.wallSlice||this.wallSpan*1.088>=268)collate(this)
    if(this.wallSlice)trimWall(this,true)
    this.life=promenade(this)
    this.critters=critters(this)
    prepareActors(this)
    prepareArea(this)
    progress(83)
 }
 resize(w,h,dpr=1){
   this.width=w;this.height=h;this.dpr=dpr
   const px=Math.max(2,Math.round(w*dpr)),py=Math.max(2,Math.round(h*dpr))
   if(px!==this.renderer.domElement.width||py!==this.renderer.domElement.height)this.renderer.setSize(px,py,false)
 }
 cameraAt(v,c=this.camera){
   const u=this.u,{x,z,y=0,tilt,angle,scale}=v,ca=Math.cos(angle),sa=Math.sin(angle),st=Math.sin(tilt),ct=Math.cos(tilt)
   u.eye.value.set(sa*ct,st,ca*ct)
   u.rightV.value.set(ca,0,-sa);u.upV.value.set(-sa*st,ct,-ca*st)
   u.viewSpan.value.set(scale*this.width/this.height,scale)
   u.focus.value.set(x,y,z)
   return point(c,x,y,z,u.viewSpan.value.x,scale,u.eye.value,1900.1, .1,3800.1)
 }
 visibility(v){
   const max=v.scale*Math.hypot(this.width/this.height,1/Math.sin(v.tilt))*.6
   const quick=!this.fine&&this.u.moving.value>.5
   const leaf=this.u.season.value.x,snow=this.u.weather.value.y
   const thinning=smooth(.77,1,leaf),core=smooth(.35,.72,leaf),twigs=1-smooth(.52,.8,leaf)
   const grass=quick?1-smooth(.21,.63,snow):1,shrub=quick?1-smooth(.13,.48,snow):1
   // A bed changes by individual plants. Petals and shoots inherit
   // the rank of the very same root in both the shadow and colour passes.
   const shrubPhase=quick?1:smooth(65,96,v.scale)
   const bedPhase=smooth(71,99,v.scale)
   const footprint=v.scale/this.u.res.value.y*(this.u.moving.value>.5?(quick?1.21:1.):.624)
   this.active.length=0
   for(const p of this.parts){
      if(p.original){p.mesh.geometry=p.original;p.original=null}
      const {detail:l,bound}=p
      const x=v.x-bound.center.x,z=v.z-bound.center.z
      const reach=bound.radius+max+(p.type==='sprout'?12:Math.max(127,1.763*(bound.center.y-(v.y||0))))
      if(x*x+z*z>=reach*reach){
         if(p.on!==false){p.on=false;p.mesh.visible=false}
         continue
      }
      let ok=!l||(l==='fine'?this.fine&&v.scale<160:l==='near'?this.fine&&v.scale<84:l<0?v.scale>=-l:v.scale<(l===true?360:l))
      const attrs=p.mesh.userData
      const g=p.mesh.geometry
      if(attrs.shrub){
         const near=attrs.shrub===1
         ok=p.mesh.isInstancedMesh?wholeTree(p,shrubPhase,near):(shrubPhase<.5)===near
         if(!near&&v.scale>=(quick?187:263))ok=false
      }else if((l===84||l===-84)&&(p.type==='sprout'||p.type==='bough')&&!attrs.nearTree&&p.mesh.isInstancedMesh){
         ok=wholeTree(p,bedPhase,l>0)
      }
      if(quick&&!attrs.shrub&&!movingRange(p,v.scale,attrs))ok=false
      if(p.closeLimit&&v.scale>=p.closeLimit)ok=false
      if(ok&&g.userData.bands)ok=drawBlock(g,footprint)
      if(p.type==='sprout'&&l<0&&v.scale>345)ok=false
      const cuts=g.userData.motionRange
      if(ok&&cuts){
         g.setDrawRange(quick?cuts[0]:0,quick?cuts[1]:cuts[0])
         if(!g.drawRange.count)ok=false
      }
      if(attrs.nearTree){
        ok=wholeTree(p,this.phase,true)
        if(attrs.woodLod!==undefined)ok=ok&&attrs.woodLod===(quick&&v.scale>16?1:0)
      }
      if(p.type==='canopy')ok=wholeTree(p,this.phase,false)
      if(p.type==='powder'&&snow<.2)ok=false
      // Grow one complete backing lobe or fork at a time, keeping the
      // same draw range for the visible tree and for its shadow.
      if(p.type==='pith'){
         if(!quick)ok=false
         else if(!g.userData.evergreen){
            g.setDrawRange(0,144*Math.round(g.index.count/144*core))
            if(!g.drawRange.count)ok=false
         }
      }
      if(attrs.branchlets){
         g.setDrawRange(0,72*Math.round(g.index.count/72*twigs))
         if(!g.drawRange.count)ok=false
      }
      if(p.type==='bough'&&g.userData.budget){
         const drop=quick?(g.userData.evergreen?1:thinning):0
         g.setDrawRange(0,g.index.count-6*Math.round((g.index.count-g.userData.budget)*drop/6))
         if(!g.userData.evergreen&&leaf===0&&snow===0)ok=false
      }
      // Keep the inner flower beds at the intermediate level during motion.
      const field=p.type==='sprout'||p.type==='bough'&&!attrs.nearTree
      if(ok&&attrs.crop){
        if(attrs.crop(quick,field&&quick?Math.max(36,v.scale):v.scale,this.fine,this.u.moving.value>.5)===false)ok=false
        if(p.mesh.geometry!==g)this.track(g)
      }
      if(quick&&attrs.sward&&(v.scale>27||v.y>10))ok=false
      if(ok&&(attrs.sward||attrs.shrub===1&&p.type==='bough')){
         const amount=attrs.sward?grass:shrub
         const range=attrs.crop||cuts||g.userData.budget?g.drawRange:null
         const start=range?.start||0,count=Math.min(g.index.count-start,range?.count??Infinity)
         const unit=p.type==='bough'?6:3
         g.setDrawRange(start,amount===1?count:unit*Math.round(count*amount/unit))
         if(!g.drawRange.count)ok=false
      }
      if(!ok||this.sprays&&attrs.broad||!this.sprays&&p.type==='bough'){p.on=false;p.mesh.visible=false;continue}
      p.on=true
      this.active.push(p)
   }
 }
 drawVisible(camera){
    const scene=this.scene,children=scene.children
    scene.children=this.drawList
    try{this.renderer.render(scene,camera)}finally{scene.children=children}
 }
 visibleTo(camera,depth=false){
    slice(camera)
    volume.setFromProjectionMatrix(viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    const quick=!depth&&!this.fine&&this.u.moving.value>.5
    const pitch=this.trim!==false&&this.u.moving.value>.5?this.u.viewSpan.value.y/this.u.res.value.y*(this.fine?.83:1.291):0
    this.drawList.length=0
    for(const p of this.active){
       const {mesh,brush,block,instances,bound}=p
       const material=depth?block:quick&&p.travel?p.travel:brush
       mesh.visible=!!(material&&volume.intersectsSphere(bound)&&
         (!p.bounds||inFrame(p.bounds))&&(!instances||selectInstances(mesh,instances,camera,p.slice))&&(!pitch||simplify(p,pitch))&&mesh.geometry.drawRange.count)
       if(mesh.visible){
          mesh.material=material
          this.drawList.push(mesh)
       }
    }
 }
 capture(v,e,motion){
    const {u,renderer,scene,light,bird,shadow,horizon}=this
    const sun=u.sun.value
    const height=v.y||0,eye=u.eye.value
    const cone=v.scale*Math.hypot(this.width/this.height,1/eye.y)
    let roof=0
    if(this.upper&&cone<1398){
       // Include only high rises within reach of this camera. Ease the
       // guard space away before the building leaves the light pass.
       for(const b of this.upper){
          const h=b.max.y
          const dx=Math.max(0,b.min.x-v.x,v.x-b.max.x)
          const dz=Math.max(0,b.min.z-v.z,v.z-b.max.z)
          const r=cone*.5+1.74*Math.max(height,h-height)
          if(dx>r+80||dz>r+80)continue
          const t=1-smooth(r,r+80,Math.sqrt(dx*dx+dz*dz))
          roof=Math.max(roof,h*t)
       }
       roof*=1-smooth(820,1398,cone)
    }
    const weight=Math.max(smooth(19,39,roof),smooth(17,35,height))
    const mid=weight*Math.max(13.8,roof*.5)
    const shift=(mid-weight*height)/eye.y
    const x=v.x+eye.x*shift,z=v.z+eye.z*shift
    const diameter=cone+weight*Math.max(27.6,roof)/eye.y
    const side=Math.min(3310,Math.max(68.,cone*(motion?1.54:1.182),diameter*(motion?1.15:1.04)))
    const marker=[this.sprays,this.atlas,v.scale<84,v.scale<160,v.scale<360,this.fine,e.leaves.toFixed(3),Math.round(e.snow*64),
       this.u.grove.value.x,this.u.treeMix.value.x,this.u.treeMix.value.w].join('/')
    const within=(last,span)=>last&&last.mark===marker&&(Math.hypot(x-last.x,z-last.z,mid-last.mid)<(last.side-diameter)*.464)&&last.side<span*(motion?2.41:1.23)
    const redrawShadow=!within(this.lastShadow,side)||this.lastShadow.sun.dot(sun)<.999999||(!motion&&this.lastShadow.motion)
    const redrawSky=(this.fine||!motion)&&v.scale<516&&(!within(this.lastCover,side*1.2)||!motion&&this.lastCover.motion)
    if(!redrawShadow&&!redrawSky)return
    if(redrawShadow){
       const n=Math.min(this.limit,this.shadowSize)
       shadow.setSize(n,n)
       point(light,x,mid,z,side,side,sun,2160.,1,4321)
       u.lightVP.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
       u.shadowInfo.value.set(1/n,side/n,side)
       this.visibleTo(light,true)
       renderer.setRenderTarget(shadow);this.drawVisible(light)
       this.lastShadow={mark:marker,x,z,mid,side,sun:sun.clone(),motion}
       this.stats.cast=true
    }
    if(redrawSky){
       const extent=side*1.15
       const sky=this.device.mobile?(this.fine?768:512):1024
       horizon.setSize(sky,sky)
       point(bird,x,0,z,extent,extent,new T.Vector3(0,1,0),144,0,160)
       u.coverArea.value.set(x,z,1/extent)
       this.visibleTo(bird,true)
       renderer.setRenderTarget(horizon);this.drawVisible(bird)
       this.lastCover={mark:marker,x,z,mid,side:extent,motion}
    }
 }
 draw(v,env,seconds=0,motion=false,{ratio=1}={}){
    const t=performance.now(),{u,renderer,scene,shapes}=this
    renderer.info.reset()
    this.stats.cast=false
    setting(env,v,u);this.cameraAt(v);this.air.set(env)
    u.seconds.value=seconds
    const guard=movingCrop(this,v,env,seconds,ratio,motion)
    this.stats.reprojected=!guard
    if(!guard){
        this.life?.draw(seconds);this.highlights?.draw();this.air.draw();this.critters?.draw()
        Object.assign(this.stats,{cpu:performance.now()-t,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,frames:++this.shot})
        return
    }
    const framed=guard===1?v:{...v,scale:v.scale*guard}
    if(guard!==1)this.cameraAt(framed)
    const w=Math.max(2,Math.min(this.limit,Math.round(guard*this.width*this.dpr*ratio)))
    const h=Math.max(2,Math.min(this.limit,Math.round(guard*this.height*this.dpr*ratio)))
    u.res.value.set(w,h)
    u.quality.value=(this.fine||!motion)?1:0;u.moving.value=motion?1:0;u.seconds.value=seconds
    u.tilt.value=this.focusStrength*(1.-.666*smooth(68,347,v.scale)-.205*smooth(349,794,v.scale))
    if(this.enableSnow&&env.snow>.165&&v.scale<156){this.enableSnow();this.enableSnow=null;this.lastShadow=null;this.lastCover=null}
    this.phase=splitAt(v.scale,this.canopy,this.fine,motion)
    this.atlas=this.phase>0
    if(this.atlas)this.canopy.prepare(this)
    this.roads?.(v,motion)
    this.visibility(framed)
    this.capture(framed,env,motion)
    this.lantern.capture(v)
    this.glass.capture(v,env,w,h,motion)
    this.visibleTo(this.camera)
    shapes.setSize(w,h)
    renderer.setClearColor(0,1)
    renderer.setRenderTarget(shapes);this.drawVisible(this.camera)
    this.meadow.draw(v,w,h,motion)
    this.lantern.bounce(v,w,h,motion)
    this.fx.draw(w,h,motion,guard)
    if(guard!==1)this.cameraAt(v)
    if(!this.shot&&!this.atlas&&!this.device.mobile)this.canopy?.warm(this).catch(error=>console.warn('canopy',error))
    const r=renderer.info.render
    Object.assign(this.stats,{cpu:performance.now()-t,calls:r.calls,triangles:r.triangles,w,h,frames:++this.shot})
 }
}

