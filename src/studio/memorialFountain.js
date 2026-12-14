// The 1933 class memorial in its present form. The 2007 view has a
// narrower three-step source wall. The later photograph shows broad,
// uninterrupted spillways and the pool extended towards the footpath.
import {BufferGeometry,Float32BufferAttribute,ShaderMaterial,GLSL3,DoubleSide} from 'three'
import {
 PI,TAU,Q,BOTH,cos,sin,abs,row,list,random,pick,tint,vary,level,far,middle,close,
 crafts,box,B,F,put,lamp,turn,orb,line,bead,area,slates,brown,STONE,WOOD,IRON
} from './memorialBrick.js'
import {Sprigs,blade,floret} from './gateSprigs.js'
import {paved,pathStones,edge,bench} from './schoolBeds.js'
import {grated} from './memorialGround.js'

const rim=0xd7c5ac,flag=0xc0b095,body=0xb8a589,grit=0x907f68,
      moss=0x6a8939,brick=0xaf684a,ink=0x514338,umber=0x674735
const wet=.472,begin=24.518,end=48.697,centre=(begin+end)*.5,span=end-begin,half=3.936

// A single stream sheet uses time already supplied to the deferred
// material pass. At rest it follows the same still frame as the pool.
// Each line follows the fall under gravity. The water does not run in
// winter, and no timers or additional frame requests are made here.
function spill(ctx,g){
 const pos=[],norm=[],uv=[],ii=[]
 const point=(x,y,z,nx,ny,nz,u,v,w)=>{
    pos.push(...g.p([x,y,z]))
    norm.push(g.c*nx-g.s*nz,ny,g.s*nx+g.c*nz)
    uv.push(u,v,w)
    return pos.length/3-1
 }
 for(const [z,y,h,w,d] of [[26.075,2.123,1.251,5.903,.365],[27.593,1.251,wet,6.943,.317]]){
    const columns=31,rows=8
    for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
       const a=i/columns,t=j/rows,x=w*(a-.5),D=d+.038*sin(21*x)+.043*sin(x*7)
       const p=point(x,y-(y-h+.03)*t*t,z+t*D,0,D,2*(y-h)*t,x,t,d)
       if(i&&j)ii.push(p-columns-2,p-columns-1,p,p-columns-2,p,p-1)
    }
    const Z=z+d
    const k=point(-w*.51,h+.012,Z+.387,0,1,0,-w*.51,1,-1)
    point(w*.51,h+.012,Z+.387,0,1,0,w*.51,1,-1)
    point(w*.51,h+.012,Z-.117,0,1,0,w*.51,0,-1)
    point(-w*.51,h+.012,Z-.117,0,1,0,-w*.51,0,-1)
    ii.push(k,k+1,k+2,k,k+2,k+3)
 }
 // Pale wavelets overlay a small proportion of the true, reflective
 // water. Their distance and width change as the current spreads.
 const patch=(x0,x1,z0,z1)=>{
    const p=point(x0,wet+.022,z0,0,1,0,x0,z0-27.7,-2)
    point(x1,wet+.022,z0,0,1,0,x1,z0-27.7,-2)
    point(x1,wet+.022,z1,0,1,0,x1,z1-27.7,-2)
    point(x0,wet+.022,z1,0,1,0,x0,z1-27.7,-2)
    ii.push(p,p+2,p+1,p,p+3,p+2)
 }
 patch(-3.598,3.598,27.718,48.278)
 const geo=new BufferGeometry()
 geo.name='memorial/1933 spillways'
 geo.setAttribute('position',new Float32BufferAttribute(pos,3))
 geo.setAttribute('normal',new Float32BufferAttribute(norm,3))
 geo.setAttribute('thread',new Float32BufferAttribute(uv,3))
 geo.setIndex(ii)
 const mat=new ShaderMaterial({glslVersion:GLSL3,side:DoubleSide,uniforms:ctx.u||{},
   vertexShader:`
    in vec3 thread;
    out vec3 uvw;
    out vec3 N;
    void main(){
      N=normal;
      uvw=thread;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
   `,
   fragmentShader:`
    uniform float seconds;
    in vec3 uvw;
    in vec3 N;
    layout(location=0) out vec4 paint;
    layout(location=1) out vec4 face;
    float noise2(vec2 p) {
       vec3 k=fract(p.xyx*vec3(.1846,.2754,.9841));
       k+=dot(k,k.yzx+29.512);
       return fract(k.y*(k.x+k.z));
    }
    void main(){
       float x=uvw.x,t=uvw.y;
       float speed=seconds*2.27;
       if(uvw.z< -1.5){
         float dt=t+sin(3.*x+t*.81+seconds*.512)*.067+.153*cos(x*1.813+1.274*t-seconds);
         float flow=cos(dt*14.71-seconds*3.88+.94*sin(t*5.368-x*.578));
         float q=sin(4.197*x+1.231*dt-seconds*.67)+.481*cos(x*3.718+t*5.173);
         float hush=.5+.5*sin(1.667*t+.794*x+1.632*cos(t*2.473));
         float foam=exp(-.802*t);
         float shine=.309*q+.691*flow;
         if(shine<.814+.274*hush-.672*foam)discard;
         vec3 p=mix(vec3(.184,.443,.434),vec3(.782,.867,.758),foam*.61+.066*shine);
         paint=vec4(p,24./255.);
         face=vec4(.5+.032*q,.986,.5+.04*flow,.913);
         return;
       }
       float strand=x*11.28+.087*sin(x*13.6+9.*t-speed*3.);
       float h=noise2(vec2(floor(strand),uvw.z));
       float glow=noise2(vec2(floor(2.9*strand),floor((t-speed)*6.)));
       if(uvw.z<0.){
         if(t>.178+.405*glow+.28*h||glow<.187) discard;
       }else if(abs(fract(strand)-.5)>.481-.226*t+h*.064||h+.361*glow<.362)discard;
       float gate=smoothstep(.21,.84,h*.44+.61*glow);
       vec3 c=mix(vec3(.275,.603,.662),vec3(.964,.991,.948),gate);
       vec3 n=normalize(N+vec3(.249*(glow-.5),.117*h,.143*glow));
       paint=vec4(c,24./255.);
       face=vec4(n*.5+.5,.944);
    }
   `
 })
 const mesh=ctx.add(geo,'moss',164,mat)
 if(mesh)mesh.userData.crop=(moving,k)=>k<(moving?101:164)&&(ctx.u.season?.value?.z??0)<.371&&(ctx.u.weather?.value?.y??0)<.173
}
function rail(g,W,Z){
 box(g,0,.126,Z,W,.401,.604,body)
 B(g,0,.499,Z,W+.032,.164,.697,rim,.022)
 middle(g,()=>{
    F(g,0,.431,Z+.311,W,.034,grit,STONE)
    const n=Math.max(2,Math.round(W/1.326))
    row(n-1,W/n,x=>g.flat(x,.671,Z,.024,.682,0xa89179,0,STONE))
    row(n-1,W/n,x=>F(g,x,.232,Z+.314,.017,.261,grit,STONE))
 })
}
function basin(ctx,g){
 for(const s of BOTH)g.frame(half*s,centre,-s*Q,()=>rail(g,span+.082,0))
 g.frame(0,end,0,()=>rail(g,2*half+.662,0))
 g.frame(0,begin,PI,()=>rail(g,2*half+.663,0))
 close(g,()=>g.sign('一九三三级校友立',0,.587,end+.362,1.234,.146,0x806e5a))
 // The backing is slightly below the real water plane.
 g.flat(0,.348,centre,7.711,span-.236,0x557674,0,STONE)
 const layer=g.layer
 g.layer='water'
 g.cap([area(0,centre,7.491,span-.418)],wet,0x538c88,'water')
 g.layer=layer
 for(const [u,v,z,h,y,c] of [
   [7.642,3.777,25.562,1.102,.162,grit],[6.734,2.223,24.886,1.865,.129,body]
 ]){
    B(g,0,y,z,u,h,v,c,.033)
 }
 B(g,0,1.934,24.937,6.911,.162,2.286,rim,.031)
 B(g,0,1.117,25.544,7.747,.136,4.087,rim,.027)
 // Close the two sharp lips with a stone cheek on either side.
 for(const s of BOTH){
    B(g,s*3.472,.654,25.081,.742,1.442,2.016,body,.037)
    B(g,s*3.491,1.995,25.074,.763,.173,2.216,rim,.022)
    B(g,s*3.794,.634,26.877,.617,.72,1.694,body,.022)
    B(g,s*3.797,1.224,26.88,.709,.183,1.781,rim,.017)
 }
 // The dark stone face below the broken fall remains visible in winter.
 F(g,0,1.227,26.042,5.981,.878,0x4d544b,STONE)
 F(g,0,.463,27.554,6.992,.763,0x626457,STONE)
 g.flat(0,1.262,26.817,6.955,1.471,0x577779,0,STONE)
 g.flat(0,2.132,25.558,5.927,1.033,0x71968b,0,STONE)
 spill(ctx,g)
}
function oldLamp(ctx,g,x,z){
 const post=0x47413c
 turn(g,x,.144,z,[[0,.189],[.16,.19],[.371,.108],[2.928,.064],[3.011,.093],[3.261,.056]],8,post,IRON)
 for(const s of BOTH){
    const p=t=>[x+s*(.483-.48*cos(t)),3.112+.449*sin(t),z]
    for(let i=0;i<8;i++)g.beam(p(PI*i/8),p(PI*(i+1)/8),.041,post,5,IRON)
    const u=x+s*.966
    turn(g,u,2.641,z,[[0,.044],[.107,.171],[.318,.134],[.383,.077]],7,0xffe5a5,6)
    turn(g,u,3.009,z,[[0,.237],[.092,.14],[.201,.039]],8,post,IRON)
    lamp(ctx,g,u,2.857,z,.249)
 }
}
// Pendulous racemes hang below a mat of folded, opposite leaves.
// The regular sprig materials handle foliage colour and winter abscission.
function wisteria(ctx,groups){
 for(let family=0;family<groups.length;family++){
    const b=new Sprigs(94261+976*family)
    const leaf=(j,size)=>{
       const a=j*2.39996+family*1.714,r=.147+b.r()*.518
       const x=r*cos(a),z=r*sin(a)
       blade(b,x,.05+b.r()*.238,z,a+.313,size*(.923+b.r()*.398),-.224+b.r()*.347,.327*size,.111,
          pick(b.r,[0x59752f,0x6c933b,0x8b9c3f,0x55753b,0x7f9c3e]),20,true,.543+b.r()*.297)
    }
    for(let j=0;j<21;j++)leaf(j,.538)
    const low=b.mark()
    for(let j=0;j<21;j++)leaf(j+21,.391)
    const middle=b.mark()
    if(family!==0)for(let j=0;j<(family===1?2:3);j++){
       const u=-.489+j*.442,v=.395+.274*b.r(),l=4+Math.round(b.r()*4)
       for(let i=0;i<l;i++){
          const y=-.01-.116*i
          floret(b,u+.073*cos(i*1.712),y,v+.082*sin(i*1.497),.177-i*.014,i*2.431,
           pick(b.r,[0xa58cdc,0xd4aee3,0x8473bf,0xb5a1e3]),0,.1+b.r()*.39,.25,.659,0xffda97,5)
       }
    }
    b.draw(ctx,groups[family],227,{far:[116,low],mid:[72,middle],fast:131})
 }
}
function arbor(ctx,g,bed,ivy){
 const clusters=[[],[],[]]
 const rng=random(193305)
 for(const s of BOTH)g.frame(s*9.318,36.169,Q,()=>{
    const post=brick
    row(9,3.531,(x,j)=>{
       if(s>0&&j===5)x-=1.571
       B(g,x,.164,0,.661,.541,.651,body,.041)
       box(g,x,.624,0,.536,2.721,.522,post,1)
       B(g,x,3.249,0,.638,.176,.621,rim,.023)
       if((j+s)%3!==0){
          // The stems wind once around the supporting column.
          let a=[x-.29,.158,.153*s]
          for(let i=1;i<=12;i++){
             const t=i/12,u=t*TAU+.668*j
             const v=[x+.311*cos(u),.17+3.614*t,.322*sin(u)]
             g.beam(a,v,.089-.039*t,0x6b5036,5,WOOD)
             a=v
          }
          for(const v of BOTH)g.beam(a,[x+v*.945,3.655,s*1.021],.045,umber,5,WOOD)
          ivy.cover(g,.596,.355,3.593,[],{x,name:j+18+s,depth:.317,amount:.652,grade:.657})
       }
       if(j<8&&!(s>0&&j===5)&&!(s<0&&j===7)){
          const X=x+1.759
          bench(g,X,s*.079,s>0?0:PI,.174,2.813)
       }
       if(j===0||j===8)bed.bowl(g,x,s*.712,'coral',1.118,.159)
    })
    B(g,0,3.396,0,29.427,.256,.581,rim,.027)
    for(const v of BOTH)box(g,0,3.624,v*1.036,29.141,.164,.157,0xdcd0b8)
    row(53,.554,(x,j)=>{
       box(g,x,3.587,0,.182,.242,3.441,rim)
       middle(g,()=>box(g,x,3.819,0,.226,.049,3.473,0xede1cc))
       for(const b of BOTH){
          const cover=.452+.409*cos(.689*x+b*.821)+.179*sin(.239*x+s*.627)
          if(rng()>cover)continue
          const family=rng()<.676?0:rng()<.691?1:2
          put(g,clusters[family],x,3.792,b*(.869+rng()*.616),b===1?0:PI,.932+rng()*.314)
       }
       if(j%3!==1&&rng()<.723)put(g,clusters[0],x,3.784,rng()*.237,rng()*PI,1.039)
    })
    for(const j of [1,3,5,7]){
       const x=(j-4)*3.531
       bed.bank(g,[x-1.471,s*1.213],[x+1.477,s*1.292],.199,.122,j%3,1.241)
    }
 })
 wisteria(ctx,clusters)
}
export function memorialWater(ctx,parent,bed,ivy){
 const g=crafts(ctx,parent.b,101)
 g.stock=parent.stock
 // The two measured paths fall on the paved strip under the cantilevers.
 g.frame(-.158,0,0,()=>{
    pathStones(g,0,36.712,21.461,36.815,.167,0xc5b59e,true)
    for(const s of BOTH){
       edge(g,[s*10.712,18.581],[s*10.712,55.079],.197,.156,body)
       oldLamp(ctx,g,s*3.03,22.479)
       bed.hedge(g,'box',s*4.701,22.07,1.771,.814,.162)
       bed.hedge(g,'yew',s*4.865,23.682,1.391,-.647,.164)
       bed.tree(g,'poplar',s*5.086,20.654,s>0?7.393:8.139,.958*s,0,.165)
       grated(g,s*7.571,51.364,.176,.769,.498)
       bed.bowl(g,s*8.729,50.333,'rose',1.318,.173)
    }
    basin(ctx,g)
    arbor(ctx,g,bed,ivy)
 })
 g.emit(null,(_,geo)=>{geo.userData.memorial='1933-garden'})
}
