import * as T from 'three'
import {mix,smooth} from '../environment.js'
import {random} from '../geometry.js'
import {treeStudy,loft} from './crest.js'
import {standSize,woodland} from './woodland.js'
import {groupsOfTrees} from './groves.js'
import {species,skeleton} from './grove.js'
import {tuft,stencil} from './bough.js'
import {sculpt,coat,shadowInk,global} from './material.js'

// Relightable orthographic tree reliefs. World headings are fixed for each
// tree. Neither leaves nor shadows rotate to follow the camera. The tiny
// source scene uses exactly the branches seen at walking distance.
const side=1.42, mid=.556, tau=2*Math.PI
export function canopyHeading(angle,turns=4){
 return Math.round(angle*turns/tau)*tau/turns
}
const vsBake=/*glsl*/`
#define main buildTree
`+sculpt+/*glsl*/`
#undef main
uniform vec2 grid;
in vec4 imprint;
uniform float loft;
#ifdef BOUGH
in vec4 crease,fork;
in vec3 foldNormal;
#endif
void main(){
   buildTree();
   if(gl_Position.z>1.)return;
${loft}
#ifdef BOUGH
   // No tint in the atlas. Each site adds its own dye after lookup.
   swatch.rgb+=vec3(.124,.062,-.037)*.5;
#else
   // The bark shader varies its wash with height in metres.
   P=(P+vec3(0.,${mid},0.))/instanceMatrix[1].y;
#endif
   float cell=imprint.x;
   vec2 tile=vec2(mod(cell,grid.x),floor(cell/grid.x));
   vec2 box=gl_Position.xy*imprint.yz+vec2(0.,imprint.w);
   gl_Position.xy=(2.*tile+1.+clamp(box,-.987,.987))/grid-1.;
}
`
// Octahedral view normal, signed distance from the middle of the crown,
// then AO. Reserve the bottom of the AO range for bare wood.
const relief=/*glsl*/`
vec4 recordSurface(vec3 n,float value){
   vec3 v=mat3(viewMatrix)*n;
   v/=abs(v.x)+abs(v.y)+abs(v.z);
   vec2 oct=v.z>=0.?v.xy:(1.-abs(v.yx))*sign(v.xy);
   return vec4(oct*.5+.5,1.-gl_FragCoord.z,value);
}
`
// Specialise the bark wash. On drivers that compile lazily, bringing the
// unrelated stone, tile and window branches into this pass stalls the map.
const fsBark=global+relief+/*glsl*/`
in vec3 P,N;
in vec4 swatch;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
void main(){
   vec3 n=normalize(N);
   if(dot(n,eye)<0.)n=-n;
   vec2 p=n.y>.6?P.xz:vec2(abs(n.x)<=abs(n.z)?P.x:P.z,P.y);
   float hue=texture(dabs,p*.00377).g-.5;
   float grain0=texture(dabs,p*.068).b-.5;
   vec3 bark=swatch.rgb*(1.+.087*hue+.052*grain0);
   bark*=.903+.097*smoothstep(.02,1.42,P.y);
   float cap=smoothstep(.238,.859,n.y+.264*hue+.146*grain0);
   bark=mix(bark,vec3(.92,.914,.931)*(.986+.088*hue),SAT(SNOW*1.21*cap));
   albedo=vec4(bark,1.);
   surface=recordSurface(n,0.);
}
`
const fsBake=relief+/*glsl*/`
// A 40 px canopy undersamples young shoots. Conserve their area as the
// stencil shrinks into coarse mip levels and its gaps begin to average out.
uniform float coverageGain;
vec4 inkDensity(sampler2D atlas,vec2 p){
  vec4 sampleInk=texture(atlas,p);
  sampleInk.a*=coverageGain;
  return sampleInk;
}
#define texture inkDensity
#define main collect
`+coat+/*glsl*/`
#undef main
#undef texture
void main(){
   collect();
   albedo.a=1.;
   surface=recordSurface(surface.xyz*2.-1.,.158+.842*surface.a);
}
`
const fsMask=/*glsl*/`
#define main silhouette
`+shadowInk+/*glsl*/`
#undef main
layout(location=0) out vec4 relief;
void main(){
  silhouette();
  relief=vec4(1.-gl_FragCoord.z,.0,.0,1.);
}
`
const vsRead=global+/*glsl*/`
in vec2 cell;
uniform sampler2D distanceToEdge;
in vec3 fit;
uniform vec2 grid;
uniform float lanes;
#ifndef CAST
uniform sampler2D forms,colours;
uniform mat3 axes;
uniform float footprint;
#endif
out vec2 uvTree;
flat out vec3 sampleTree;
out vec2 candle;
flat out vec2 hues;
void main(){
   hues=vec2(instanceMatrix[1].z,instanceMatrix[2].y);
   vec3 p=instanceMatrix[3].xyz;
   float h=instanceMatrix[1].y;
${standSize}
#ifdef QUARTERS
   vec2 dir=instanceMatrix[0].xz;
   float lane=abs(dir.x)>abs(dir.y)?(dir.x>0.?0.:2.):(dir.y>0.?1.:3.);
#else
   float angle=atan(instanceMatrix[0].z,instanceMatrix[0].x);
   float lane=mod(floor(.5+angle*(lanes*.15915494309)),lanes);
#endif
   candle=(uv-.5)*fit.xy+vec2(0.,fit.z*.5);
   float index=cell.x+lane;
   vec2 corner=vec2(mod(index,grid.x),floor(index/grid.x));
   vec2 lookup=(uv-.5)*fit.xy+vec2(0.,fit.z*.5);
   uvTree=(corner+.5+lookup)/grid;
   vec4 view=viewMatrix*vec4(p+vec3(0.,h*heightGain*${mid},0.),1.);
   float tint=hash2(floor(p.xz*17.42))-.5;
   float depthScale=projectionMatrix[2][2]*(.5*${side})*h;
   vec3 offset=vec3(uv-.5,0.);
#ifndef CAST
   // Reconstruct the front of the crown in world space while turning. The
   // wide footprint gives a stable shape through fine gaps in the leaves.
   if(footprint>0.){
      vec2 q=(corner+.5+clamp(lookup,vec2(-.424),vec2(.424)))/grid;
      float alpha=textureLod(colours,q,footprint).a;
      float z=textureLod(forms,q,footprint).z/max(.011,alpha)-.5;
      float fill=clamp(offset.y*axes[2].y+.052,-.31,.09);
      float front=mix(fill,z,smoothstep(.023,.294,alpha));
      mat3 delta=mat3(viewMatrix)*axes;
      offset=delta*offset;
      offset.xy+=delta[2].xy*front;
      depthScale*=delta[2].z;
   }
#endif
   offset.xy=vec2(offset.x*widthGain+offset.y*skew,offset.y*vertical);
   depthScale*=breadth;
   view.xyz+=offset*(h*${side});
   sampleTree=vec3(depthScale,cell.y,tint);
   gl_Position=projectionMatrix*view;
}
`
const fsRead=global+/*glsl*/`
in vec2 uvTree;
flat in vec3 sampleTree;
in vec2 candle;
flat in vec2 hues;
uniform vec2 grid;
#ifdef CAST
uniform sampler2D shadows;
#else
uniform sampler2D colours,forms;
uniform mat3 axes;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
#endif
void main(){
   float small=smoothstep(127.,1257.,SPAN);
   float bareness=WINTER*(1.-smoothstep(.05,.72,LEAF))*(1.-smoothstep(.026,.57,SNOW));
   float frost=SNOW*smoothstep(59.,151.,SPAN);
   float lean=bareness*smoothstep(61.,223.,SPAN)*float(sampleTree.y==38.);
   float cutoff=mix(.445,.298,small)-.055*smoothstep(82.,323.,SPAN)*grove.x;
   cutoff*=1.-.497*lean-.139*frost;
#ifdef CAST
   vec4 maskDepth=texture(shadows,uvTree);
   if(maskDepth.a<cutoff)discard;
   float depth=maskDepth.r/maskDepth.a;
#else
   float districtCut=smoothstep(52.,147.,SPAN);
   float mass=grove.w*(.68*districtCut+.32*smoothstep(73.,197.,SPAN));
   float middle=smoothstep(51.,123.,SPAN)*(1.-smoothstep(143.,221.,SPAN));
   float softness=(.477-.233*treeMix.w)*mass-.165*(1.-mass)+lean*.87+frost*.405+.426*middle;
   vec4 colour=texture(colours,uvTree,-.21+softness);
   if(colour.a<cutoff)discard;
   vec4 form=texture(forms,uvTree,-.21+softness)/colour.a;
   // Average the tree's relief, never the finished image. This keeps
   // the contact with the wall and the silhouette against sky crisp.
   if(mass>.001&&form.w>.156-frost*.071){
      float lod=clamp(log2(float(textureSize(forms,0).x)/grid.x*(.066-.025*treeMix.w)),.31,3.47);
      vec2 midUV=uvTree-clamp(abs(candle)-.378,0.,1.)*sign(candle)/grid;
      vec4 softPigment=textureLod(colours,midUV,lod);
      vec4 softForm=textureLod(forms,midUV,lod)/max(.001,softPigment.a);
      float bush=mass*smoothstep(.271,.639,softPigment.a);
      form=mix(form,softForm,clamp(bush*(.773-.111*treeMix.w),0.,.931));
      colour.rgb=mix(colour.rgb,softPigment.rgb*colour.a/max(.001,softPigment.a),clamp(.795*bush,0.,.945));
   }
   float depth=form.z;
   vec2 oct=form.xy*2.-1.;
   vec3 v=vec3(oct,1.-abs(oct.x)-abs(oct.y));
   if(v.z<0.)v.xy=(1.-abs(v.yx))*sign(v.xy);
   vec3 n=normalize(axes*v);
   vec2 f=candle*vec2(2.36,2.702)-vec2(.024,.367);
   float bell=sqrt(max(.108,1.-dot(f,f)));
   f.x+=sin(f.y*4.281+sampleTree.z*3.61)*.108;
   f.y+=f.x*sampleTree.z*.346;
   vec3 lobe=normalize(axes*vec3(f,bell)+vec3(.0,.261,.0));
   vec3 relief=n;
   n=normalize(mix(n,lobe,clamp(.319*mass,0.,.82)));
   vec3 c=colour.rgb/colour.a;
   bool wood=form.w<.14-.092*frost;
   // A shower darkens exposed bark without changing the relief. Apply
   // it here so drying pavement never invalidates the three tree atlases.
   if(wood)c*=1.-WET*mix(.048,.17,smoothstep(.05,.92,n.y));
   float ao=wood?1.:SAT((form.w-.158)/.842);
   float hollowSoft=ao;
   if(!wood)ao=mix(ao,SAT(.604+.338*f.y+.145*bell),min(.92,.539*mass));
   if(!wood&&mass>.001){
      // The soft relief above sets the light and colour of the whole crown.
      // Read the crown at the size of its leaf clusters, several pixels
      // across, and keep only how much each cluster is lighter or darker
      // than the crown around it. A short edge between them paints the
      // crown in layers without lifting its average. Single leaves would
      // be lost again once the frame is upscaled.
      float fineBias=.62+.5*middle;
      vec4 fineInk=texture(colours,uvTree,fineBias);
      vec4 fineForm=texture(forms,uvTree,fineBias)/max(.001,fineInk.a);
      vec2 o2=fineForm.xy*2.-1.;
      vec3 w=vec3(o2,1.-abs(o2.x)-abs(o2.y));
      if(w.z<0.)w.xy=(1.-abs(w.yx))*sign(w.xy);
      float solid=smoothstep(.18,.5,fineInk.a);
      float lift=mix(-.3,dot(normalize(axes*w),sun)-dot(relief,sun),solid);
      float hollow=mix(-.25,SAT((fineForm.w-.158)/.842)-hollowSoft,solid);
      float layer=mass*(1.-.6*SNOW)*(1.-lean);
      n=normalize(n+sun*(smoothstep(-.1,.1,lift)-.5)*1.02*layer);
      ao=SAT(ao+(smoothstep(-.07,.07,hollow)-.5)*.28*layer);
   }
   float tint=sampleTree.z*(1.-.96*FALL)*(1.-SNOW);
   if(!wood)c+=vec3(.124,.062,-.037)*tint*(1.+mass*.519);
   if(!wood&&mass>.0){
      c.r+=mass*(sampleTree.z*.213-.043)*min(1.,.54+FALL*2.1)*(1.-SNOW);
      c.b-=mass*.161*sampleTree.z*(1.-SNOW);
      c.g+=mass*.087*sampleTree.z*(1.-SNOW);
   }
   if(!wood&&mass>0.){
     float pitch=SAT((.436+.696*hues.x)-.434);
     float mixVal=smoothstep(86.,218.,SPAN)*treeMix.z*(1.-SNOW);
     c.r=mix(c.r,c.b+(pitch-.249)*.348,mixVal*(1.-.453*FALL));
     c.g*=1.-mixVal*.168*hues.y;
     ao*=1.-.667*min(1.45,treeMix.y)*smoothstep(73.,208.,SPAN)*hues.y;
   }
   albedo=vec4(c,(wood?23.:sampleTree.y)/255.);
   surface=vec4(n*.5+.5,ao);
#endif
   gl_FragDepth=gl_FragCoord.z+(depth-.5)*sampleTree.x;
}
`
function material(vertexShader,fragmentShader,uniforms,defines={}){
 return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,defines,side:T.DoubleSide,glslVersion:T.GLSL3})
}
function target(n){
 const image=new T.WebGLRenderTarget(1,1,{count:n,format:T.RGBAFormat,type:T.UnsignedByteType,
    depthBuffer:true,stencilBuffer:false,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true})
 return image
}
// Tight screen-space support over 0..90 degrees elevation, including the
// lowest hanging willow tips. Avoid shading empty space around narrow trees.
const support={
 cedar:[.343,.39,.455],plane:[.34,.38,.43],scholar:[.36,.40,.43],ginkgo:[.25,.35,.43],
 cypress:[.21,.35,.43],poplar:[.19,.34,.43],apple:[.41,.41,.45],willow:[.43,.43,.49]
}
function envelope(kind){
 const [sideLimit,upper,low]=support[kind]||[.5,.5,.5]
 const half=sideLimit*1.029,high=upper+.048
 const vertical=.966/(high+low)
 return {half,high,low,fit:[.483/half,vertical,(low-high)*vertical]}
}
function plate(kind,index,k,segments=1){
 const {half,high,low,fit}=envelope(kind)
 const geometry=new T.PlaneGeometry(side*half*2,side*(high+low),segments,segments)
 geometry.translate(0,mid+side*(high-low)*.5,0)
 const uv=geometry.getAttribute('uv')
 const cell=[],crop=[]
 for(let i=0;i<uv.count;i++){
    uv.setXY(i,.5+(uv.getX(i)*2-1)*half,.5-low+uv.getY(i)*(high+low))
    cell.push(index,k)
    crop.push(...fit)
 }
 geometry.setAttribute('cell',new T.Float32BufferAttribute(cell,2))
 geometry.setAttribute('fit',new T.Float32BufferAttribute(crop,3))
 geometry.computeBoundingSphere()
 geometry.boundingSphere.radius*=1.74
 return geometry
}
// Keep the perimeter and a thin sampling of the interior first. Shuffle
// the rest once so gradually adding cards doesn't fill one branch at a time.
// Only the draw range changes as foliage or snow cover increases.
function ranked(g,imprint,kind,thin){
 const out=new T.BufferGeometry()
 for(const [name,attribute] of Object.entries(g.attributes))out.setAttribute(name,attribute)
 out.setAttribute('imprint',imprint)
 if(thin){
   const fraction=kind==='cedar'?.571:kind==='willow'?.736:.709
   const src=g.index.array,draw=new src.constructor(src.length),n=g.index.count/6
   const extra=[],rand=random(n+3173)
   let cursor=0
   function append(i){
      for(let j=0;j<6;j++)draw[cursor++]=src[i*6+j]
   }
   for(let i=0;i<n;i++){
      if(i>.142*n&&Math.floor(i*fraction)===Math.floor((i+1)*fraction))extra.push(i)
      else append(i)
   }
   out.userData.retained=cursor
   while(extra.length){
      const i=Math.floor(rand()*extra.length)
      append(extra[i])
      extra[i]=extra[extra.length-1]
      extra.pop()
   }
   out.setIndex(new T.BufferAttribute(draw,1))
 }else out.setIndex(g.index)
 out.boundingSphere=g.boundingSphere
 return out
}
function previewStencil(full){
 const c=document.createElement('canvas')
 c.width=128;c.height=256
 const ctx=c.getContext('2d')
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(full.image,0,0,c.width,c.height)
 const t=new T.CanvasTexture(c)
 t.flipY=false
 t.minFilter=T.LinearMipmapNearestFilter
 return t
}
// `start` is the vertical map span in metres. A template map can share the
// near level's existing shapes by kind + variant -> {tree, leaves, stub}.
// Call prepare(painter) after the view and weather uniforms are up to date.
export function canopy(add,signs,u,sites,{start=84,turns=4,pixels,templates,parallax=true,slots}={}){
 groupsOfTrees(sites,species)
 woodland(u,sites)
 // Fixed views may have only a subset of species. Keep their original
 // atlas coordinates so coverage and mip sampling match the full campus.
 const kinds=new Map(),order=slots?Object.keys(slots):[]
 for(const s of sites){
   const {kind,variant=0,x,z,a=0,h,y=0}=s
   const key=kind+variant
   if(!kinds.has(key))kinds.set(key,{kind,variant,key,bias:s.bias||0,index:turns*kinds.size,sites:[]})
   kinds.get(key).sites.push([x,z,canopyHeading(a-(s.bias||0),turns),h,y,s.habit])
 }
 if(!kinds.size)return {prepare(){},async warm(){},invalidate(){}}
  if(order.length){
   for(const key of kinds.keys())if(!order.includes(key))order.push(key)
   for(const batch of kinds.values())batch.index=turns*order.indexOf(batch.key)
 }
 const cells=turns*(order.length||kinds.size),cols=Math.ceil(Math.sqrt(cells)),rows=Math.ceil(cells/cols)
 const grid=new T.Vector2(cols,rows)
 const atlas=target(2),preview=target(2),shadow=target(1),top=target(1)
 const axes=new T.Matrix3()
 const read={...u,axes:{value:axes},footprint:{value:0},lanes:{value:turns},grid:{value:grid},shadows:{value:shadow.texture},colours:{value:atlas.textures[0]},forms:{value:atlas.textures[1]}}
 const fixed=turns===4?{QUARTERS:1}:{}
 const brush=material(vsRead,fsRead,read,fixed)
 const mask=material(vsRead,fsRead,read,{...fixed,CAST:1})
 mask.colorWrite=false
 const figures=new T.Scene(),parts=[]
 const copy={...u,loft:{value:0},grid:{value:grid},quality:{value:1},moving:{value:0},sprigs:{value:null},coverageGain:{value:1},probe2:{value:u.probe2.value.clone()}}
 const full=[material(vsBake,fsBark,copy),material(vsBake,fsBake,copy,{BOUGH:1})]
 const shade=[material(vsBake,fsMask,copy),material(vsBake,fsMask,copy,{BOUGH:1})]
 let stamps,ready=0
 const batches=[...kinds.values()]
 // Do not bake tree bearings never referenced by any placement.
 for(const family of batches){
   family.lanes=[...new Set(family.sites.map(([, ,a])=>(Math.round(a*turns/tau)%turns+turns)%turns))]
 }
 function populate(max=Infinity){
   if(ready===batches.length)return
   if(!u.sprigs.value?.isCanvasTexture)u.sprigs.value=stencil()
   stamps??=previewStencil(u.sprigs.value)
   const end=Math.min(batches.length,ready+max)
   while(ready<end){
     const {kind,variant,key,index,bias,lanes}=batches[ready]
     const template=templates?.get(key)
     const tree=template?.tree||skeleton(kind,true,variant)
     const stub=template?.stub||skeleton(kind,false,variant)
     const leaves=template?.leaves||tuft(tree,0)
     const {fit}=envelope(kind)
     const imprint=new T.InstancedBufferAttribute(new Float32Array(turns*4),4)
     for(let i=0;i<lanes.length;i++)imprint.setXYZW(i,index+lanes[i],...fit)
     const [crease,foldNormal,fork]=treeStudy(leaves,tree)
     function part(source,leaf=false,winter=false,sparse=source){
       if(!source)return
       const g=ranked(source,imprint)
       const quick=leaf||sparse!==source?ranked(sparse,imprint,kind,leaf):g
       if(leaf)for(const a of [g,quick])a.setAttribute('crease',crease).setAttribute('foldNormal',foldNormal).setAttribute('fork',fork)
       const model=new T.InstancedMesh(g,full[+leaf],lanes.length)
       const transform=new T.Matrix4(),unit=new T.Vector3().setScalar(1/tree.h)
       for(let i=0;i<lanes.length;i++){
         transform.makeRotationY(-bias-tau*lanes[i]/turns).scale(unit).setPosition(0,-mid,0)
         model.setMatrixAt(i,transform)
       }
       model.frustumCulled=false
       figures.add(model)
       parts.push({model,leaf:+leaf,winter,evergreen:tree.ink===29,full:g,quick})
     }
     part(tree.wood,false,false,stub.wood)
     part(tree.detail,false,true)
     part(leaves,true)
     ready++
   }
   if(ready===batches.length)templates=null
 }
 const stage=[]
 for(const group of batches){
   const {kind,index,sites:instances}=group
   const k=kind==='cedar'||kind==='cypress'?39:38
   const tree=add(plate(kind,index,k),'canopy',start?-start:false,brush,mask,instances)
   tree.renderOrder=2
   stage.push({tree,kind,index,k,levels:{1:tree.geometry}})
   group.sites=null
 }
 const camera=new T.OrthographicCamera(-side/2,side/2,side/2,-side/2,.1,side+.1)
 const previous=new T.Color()
 const up=new T.Vector3(0,1,0)
 let cache={}
 const counts={view:0,light:0,sky:0}
 let active=atlas,bird=null
 mask.onBeforeRender=(renderer,scene,camera)=>{
    read.shadows.value=camera===bird?top.texture:shadow.texture
 }
 function invalidate(){
   cache={}
 }
 function prepare(p,force=false){
   if(!force&&u.campus.value.z<start)return
   populate()
   const {renderer}=p
   bird=p.bird
   const scale=u.campus.value.z
   const moving=u.moving.value>.5, fine=!!p.fine
   const sun=u.sun.value
   const ideal=renderer.domElement.height*26/scale
   const s=u.season.value
   // Resizing the atlas during the first snowfall re-samples every tree
   // at once. Only the view and its quality setting choose the grid.
   const candidate=moving?(fine?Math.min(272,ideal*.843):Math.min(scale<43?144:112,ideal*.433))
                         :(fine?Math.min(352,ideal*1.152):Math.min(192,ideal*.824))
   const ice=smooth(.115,.5,u.weather.value.y),leafy=smooth(.40,.87,s.x)
   // A near atlas and its motion preview can coexist. Bound the tile
   // dimensions together so the two RGBA attachments + depth + mipmaps
   // cannot grow to a screen-sized allocation for each tree species.
   const mobile=p.device?.mobile
   const cap=Math.floor((p.limit||8192)/Math.max(cols,rows)/8)*8
   const request=pixels||Math.max(moving?(fine?80:64):fine?96:80,Math.ceil(candidate/16)*16)
   const size=Math.min(cap,request,mobile?(moving?96:fine?176:p.device.low?112:128):Infinity)
   const rank=Math.min(cap,mobile?(fine?96:64):Infinity,fine?(scale<196?160:96):(scale<196?96:64))
   const blend=Math.min(1,Math.max(0,(scale-81)/108))
   const steps=moving?(fine?18:12):52
   const shaping=Math.round(blend*blend*(3-2*blend)*steps)/steps*u.grove.value.x
   const foliage=[shaping,s.x,s.y,s.z,s.w,u.weather.value.y,u.probe2.value.x].map(x=>x.toFixed(3)).join('/')
   // The depth masks don't depend on leaf colour. During accumulation
   // they are consumed only on the same snow steps as the shadow map.
   const silhouette=[shaping,s.x.toFixed(3),moving?Math.round(u.weather.value.y*64):u.weather.value.y.toFixed(3),u.probe2.value.x].join('/')
   const stamp=name=>name==='light'||name==='sky'?silhouette:foliage
   let dirty,alpha,changed=false
   function valid(name,eye,cell,error){
     const old=cache[name]
     if(!old||old.foliage!==stamp(name)||old.cell<cell)return false
     if((old.quick&&fine)||(name==='view'&&!moving&&old.cell>2*cell))return false
     const max2=error*error
     return old.eye.distanceToSquared(eye)<max2&&(!old.right||old.right.distanceToSquared(u.rightV.value)<max2)
   }
   function capture(name,destination,eye,cell,colour){
     const quick=destination===preview&&!fine
     if(!changed){
       dirty=renderer.getRenderTarget()
       alpha=renderer.getClearAlpha()
       renderer.getClearColor(previous)
       renderer.setClearColor(0,0)
       changed=true
     }
     destination.setSize(cols*cell,rows*cell)
     camera.position.copy(eye).multiplyScalar(side*.5+.1)
     camera.up.set(0,eye===up?0:1,eye===up?1:0)
     camera.lookAt(0,0,0)
     camera.updateMatrixWorld()
     copy.loft.value=shaping
     copy.sprigs.value=quick&&cell<144?stamps:u.sprigs.value
     // Snow conceals the thin tips. The same preview can bake the
     // sparse stem and use its larger ice flecks to preserve coverage.
     copy.coverageGain.value=quick?mix(mix(mix(1.13,1.424,ice),1.336,leafy),mix(1.33,1.243,leafy),smooth(112,144,cell)):1
     copy.probe2.value.copy(u.probe2.value)
     if(quick)copy.probe2.value.x*=mix(mix(1.011,1.039,ice),1.029,leafy)
     const thinning=Math.max(smooth(.77,1,s.x),ice)
     const twigs=(1-smooth(.52,.8,s.x))*(quick?1-ice:1)
     for(const {model,leaf,winter,evergreen,full:g,quick:sparse} of parts){
       model.geometry=quick?sparse:g
       if(quick&&leaf){
         const limit=sparse.userData.retained
         const extra=evergreen?0:Math.round((1-thinning)*(sparse.index.count-limit)/6)
         sparse.setDrawRange(0,limit+extra*6)
       }
       // One complete fork in winterTwigs has four triangular tube segments.
       if(winter)g.setDrawRange(0,72*Math.round(g.index.count/72*twigs))
       model.material=(colour?full:shade)[leaf]
       model.visible=(!winter||g.drawRange.count>0)&&(!leaf||evergreen||s.x>0||u.weather.value.y>0)
     }
     renderer.setRenderTarget(destination)
     renderer.render(figures,camera)
     cache[name]={foliage:stamp(name),cell,quick,eye:eye.clone(),right:colour?u.rightV.value.clone():null,basis:colour?new T.Matrix3().setFromMatrix4(camera.matrixWorld):null}
     counts[colour?'view':name]++
   }
   // As the camera turns, briefly reproject the previous relief. At rest
   // render the new direction exactly. No reprojection during a pure pan.
   const segments=parallax&&moving&&scale<490?(scale<175?7:scale<287?5:3):1
   const angular=fine?.018*mix(.542,1,leafy):mix(.039,.076,Math.max(leafy,ice))
   const budget=!moving?1e-6:segments>1?Math.min(.112,angular+scale/(9*u.res.value.y)):Math.min(.136,scale/(14*u.res.value.y))
   const eye=u.eye.value
   try{
      if(valid('view',eye,size,budget)){
         active=atlas
      }else if(moving){
         active=preview
         if(!valid('preview',eye,size,budget))capture('preview',preview,eye,size,true)
      }else{
         active=atlas
         capture('view',atlas,eye,size,true)
      }
      // A fraction of a texel in the tiny crown mask. The full scene
      // still projects shadows from the current direction on every cast.
      const drift=moving?.42/rank*Math.max(.44,Math.hypot(sun.x,sun.z)):.001
      if(!valid('light',sun,rank,drift))capture('light',shadow,sun,rank,false)
      if(fine&&scale<516&&!valid('sky',up,64,.001))capture('sky',top,up,64,false)
   }finally{
      if(changed){
         renderer.setClearColor(previous,alpha)
         renderer.setRenderTarget(dirty)
      }
   }
   read.colours.value=active.textures[0]
   read.forms.value=active.textures[1]
   const current=active===atlas?cache.view:cache.preview
   axes.copy(current.basis)
   const remesh=segments>1&&current.eye.distanceToSquared(eye)>1e-6
   const degree=remesh?segments:1
   read.footprint.value=remesh?Math.max(.2,Math.log2(current.cell/segments)-.69):0
   for(const {tree,levels,kind,index,k} of stage){
      // When drawing the reduced G-buffer put the foliage relief first.
      // Its depth can then reject distant architecture and the ground.
      tree.renderOrder=moving&&!fine?-2:2
      tree.geometry=levels[degree]??(levels[degree]=plate(kind,index,k,degree))
   }
 }
 // Optional work after first paint. If the map crosses the switch distance
 // early, prepare() completes the outstanding species on demand.
 const idle=()=>new Promise(resolve=>{
   if(globalThis.requestIdleCallback)requestIdleCallback(resolve,{timeout:360})
   else setTimeout(resolve,22)
 })
 let warming
 async function preload(p){
   while(ready<batches.length){
     await idle()
     if(p.disposed||p.gl?.isContextLost())return
     populate(1)
   }
   if(cache.view||cache.preview)return
   await idle()
   if(p.disposed)return
   const {renderer}=p
   if(renderer.compileAsync){
      const samples=new T.Scene()
      function sample(g,mat){
         const m=new T.InstancedMesh(g,mat,1)
         m.visible=false
         m.frustumCulled=false
         samples.add(m)
      }
      for(const i of [0,1]){
        const g=parts.find(x=>x.leaf===i).full
        sample(g,full[i])
        sample(g,shade[i])
      }
      sample(stage[0].levels[1],brush)
      sample(stage[0].levels[1],mask)
      const prev=renderer.getRenderTarget()
      let compiling
      try{
        renderer.setRenderTarget(atlas)
        compiling=renderer.compileAsync(samples,camera)
      }finally{
        renderer.setRenderTarget(prev)
      }
      p.atlasCompile=compiling
      try{await compiling}finally{p.atlasCompile=null}
      if(p.disposed){
         for(const sample of samples.children)sample.dispose()
         return
      }
      // Some drivers defer native pipeline creation until the first real
      // draw. Spread six one-pixel trials over separate idle periods.
      const single=target(1),pair=target(2)
      try{
         for(const sample of samples.children){
            await idle()
            if(p.disposed||cache.view||cache.preview||p.gl?.isContextLost())break
            const before=renderer.getRenderTarget()
            sample.visible=true
            try{
               const dual=sample.material===brush||full.includes(sample.material)
               renderer.setRenderTarget(dual?pair:single)
               renderer.render(samples,camera)
            }finally{
               sample.visible=false
               renderer.setRenderTarget(before)
            }
         }
      }finally{
         for(const sample of samples.children)sample.dispose()
         single.dispose()
         pair.dispose()
      }
   }
   await idle()
   if(!p.disposed&&!cache.view&&!cache.preview&&!p.gl?.isContextLost()&&!u.moving.value&&u.eye.value.lengthSq()>.99)prepare(p,true)
 }
 function warm(p){
    return warming??=preload(p)
 }
 function resources(){
   return [atlas,preview,shadow,top,brush,mask,figures,full,shade,stamps,
     parts.flatMap(x=>[x.full,x.quick]),stage.map(x=>Object.values(x.levels))]
 }
 return {resources,prepare,warm,invalidate,counts,get atlas(){return active},shadow,top,treeKinds:batches.map(v=>v.key),cols,rows}
}

