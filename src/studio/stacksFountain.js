// Class of 1922. Two fluted bronze dishes above a dark octagonal foot.
// This is a raised, tiled garden ornament. It does not alter the surveyed
// terrain, water polygons or the reflection atlas for the river.
import {BufferGeometry,Float32BufferAttribute,DoubleSide,GLSL3,ShaderMaterial} from 'three'
import {k,c,PI,abs,sin,cos,ceil,floor,max,vary,row,level,slab,bead,skin,line,sidesOf,lerp,tau,top,
        indices,turn,orb,octagon} from './stacksKit.js'

const plinth=0x474846,shadow=0x31383b,bronze=0x3e5149,green=0x557267,rim=0x967957
// Coordinates from the centre of the catalogue hall, not its bounding box.
export const pool=[43.024,.522],poolDeck=.729
const surface=.974
const lip=1.31
const back=-4.247,end=19.931,stem=3.872,wide=4.354,narrow=1.77
const plan=[[back,wide],[stem,wide],[stem,narrow],[end,narrow],
            [end,-narrow],[stem,-narrow],[stem,-wide],[back,-wide]]

function basin(g){
 const stone=0xd4c4ac
 g.cap([plan],poolDeck+.026,0x729c97,k.stone)
 sidesOf(g,plan,w=>{
    slab(g,0,poolDeck-.046,.005,w+.177,lip-poolDeck-.008,.315,0xb3a796)
    slab(g,0,lip-.105,.003,w+.362,.112,.403,stone)
    level(g,146,()=>{
       const n=ceil(w/.982),tiles=ceil(w/.236)
       row(n,w/n,x=>{
          top(g,x,lip+.018,0,w/n-.013,.395,vary(g,0xe4d6bf),k.stone)
          skin(g,x,poolDeck+.036,.173,w/n-.014,lip-poolDeck-.151,vary(g,0xc6b399),k.stone)
       })
       bead(g,0,lip-.045,.172,w+.295,.041,.082,0xe6dabf)
       skin(g,0,poolDeck+.04,-.171,w,lip-poolDeck-.149,0x7a8986,k.stone)
       row(tiles,w/tiles,x=>skin(g,x,poolDeck+.064,-.184,w/tiles-.009,.399,vary(g,0xc3d7ce,.037),k.stone))
    })
 })
 // The empty basin remains a real shell when the tap is turned off.
 level(g,105,()=>{
    function tessellate(l,r,d){
       const n=ceil((r-l)/.513),m=ceil(2*d/.513)
       row(m,2*d/m,z=>row(n,(r-l)/n,x=>{
          top(g,x,poolDeck+.037,z,(r-l)/n-.018,2*d/m-.019,vary(g,0x94b3aa,.17),k.stone)
       },(l+r)*.5))
    }
    tessellate(back,stem,wide)
    tessellate(stem,end,narrow)
 })
}

function flutes(g,y,height,r,inner,count){
 level(g,105,()=>{
   for(let i=0;i<count;i++){
      const a=tau*i/count,da=.927*PI/count
      const P=(q,t,m=1)=>[m*q*sin(a+t*da),y+height*(q-inner)/(r-inner),m*q*cos(a+t*da)]
      const mid=(r+inner)/2
      const A=P(inner,-.636),B=P(inner,.639),C=P(mid,1),D=P(r,.957),E=P(r,-.962),F=P(mid,-1)
      const M=P(mid,0,1.119)
      for(const [u,v] of [[A,B],[B,C],[C,D],[D,E],[E,F],[F,A]])g.tri(u,v,M,vary(g,bronze,.176),k.metal)
   }
 })
}
function tower(g){
 const base=octagon(0,0,.81)
 g.slab([base],.758,.32,shadow,k.stone)
 turn(g,0,0,0,[[.968,.828],[1.086,.778,plinth,true],[1.899,.698],[1.946,.646,0x74746a],[1.961,.011]],8,plinth,k.stone,1,PI/8)
 turn(g,0,0,0,[
   [1.933,.579],[1.994,.601,rim],[2.059,.559,green],
   [2.107,.437],[2.201,.344],[2.332,.277],[2.722,.244],[2.81,.343,green],
   [2.998,.512],[3.206,.954],[3.268,1.021,green],
   [3.344,1.025],[3.399,.964,0xa89674],[3.357,.912],[3.289,.671],[3.236,.084],
 ],24,bronze,k.metal)
 turn(g,0,0,0,[
    [3.264,.306],[3.351,.345],[3.413,.226],[3.511,.219],
    [3.634,.294,green],[3.788,.311],[4.035,.243],[4.086,.189,green],[4.196,.191],
    [4.249,.278],[4.378,.476],[4.491,.62],[4.564,.661,green],
    [4.642,.667],[4.675,.622,rim],[4.648,.564],[4.539,.452],[4.48,.052]
 ],22,bronze,k.metal)
 g.cyl(0,4.487,0,.095,.084,.226,green,10,k.metal)
 flutes(g,2.89,.351,.971,.343,29)
 flutes(g,4.204,.348,.62,.229,23)
 level(g,105,()=>{
    for(const [y,r] of [[2.09,.468],[2.211,.373],[2.785,.307],[2.848,.359],[3.612,.308],[4.09,.221],[4.213,.244]]){
       turn(g,0,y,0,[[-.054,.828*r],[.002,r],[.037,.891*r]],17,0x716047,k.metal)
    }
    for(let i=0;i<8;i++){
       g.frame(0,0,i*PI/4,()=>{
          bead(g,0,1.462,.683,.536,.018,.015,0x333535)
          bead(g,.271,1.062,.687,.014,.421,.019,0x536058)
       })
    }
    // Small drops of bronze along the casting seam under the lower rim.
    for(let i=0;i<24;i++){
       const a=tau*i/24
       orb(g,.97*sin(a),3.252,.97*cos(a),.042,0xbb9561,k.metal,4)
    }
 })
}

// Moving water writes material 24 into the studio's deferred colour pass.
// The warm brick, the copper and the spray therefore receive identical sky
// and lamp light. Ripples radiate from the stem and run over the pale tile.
const flowVertex=/* glsl */`
in vec3 reach;
out vec3 at;
out vec3 norm;
void main(){
   at=reach;
   norm=normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const flowFragment=/* glsl */`
uniform float seconds;
uniform vec3 eye;
uniform vec4 weather;
in vec3 at;
in vec3 norm;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
float rand(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1473,.1193,.1637));
   q+=dot(q,q.yzx+23.19);
   return fract((q.x+q.y)*q.z);
}
void main(){
   vec3 n=normalize(norm);
   if(dot(n,eye)<0.)n=-n;
   vec3 colour;
   float ao=.96;
   if(at.z<.5){
      vec2 p=at.xy;
      float d=length(p);
      float wave=cos(28.43*d-6.33*seconds+.14*sin(3.79*p.x));
      float near=exp(-.654*abs(d-1.31));
      vec2 drift=vec2(.025,.008)*sin(3.17*p.y+seconds*2.81)*sin(p.x*6.17+seconds*1.87);
      vec2 q=(p+drift+.029*near*wave)/.479;
      vec2 line=abs(fract(q)-.5);
      float seam=1.-smoothstep(.44,.495,max(line.x,line.y));
      float t=rand(floor(q));
      colour=mix(vec3(.24,.503,.512),vec3(.452,.694,.657),t);
      colour+=vec3(.079,.073,.061)*(1.-seam);
      float sunline=smoothstep(.773,.995,sin(q.x*2.877+seconds*2.426)*cos(q.y*3.221+seconds*1.738));
      float ring=.077*near*wave+.34*near*smoothstep(.809,.987,wave);
      colour+=vec3(.643,.728,.704)*(sunline*.199+ring);
      float froth=1.-smoothstep(.079,.34,abs(d-1.269-.053*wave));
      colour=mix(colour,vec3(.842,.941,.924),froth*(.415+.499*rand(floor(q*15.+seconds*3.))));
      n=normalize(n+vec3(.067*wave*near+.639*drift.y,.0,.041*sin(q.y*3.77+seconds*2.11)+drift.x));
      ao=.94;
   }else{
      // Height is quadratic in longitudinal distance on each falling jet.
      float a=at.x*(at.z>1.5?67.:103.);
      float t=at.y*5.-seconds*(at.z>1.5?3.47:2.99);
      float strand=rand(vec2(floor(a),at.z));
      float lace=rand(vec2(floor(a*1.906),floor(t*2.721)));
      float glow=sin(.267*a+t*1.87)*.117+.84;
      float gap=abs(fract(a+.146*cos(t*2.77))-.5);
      float width=.183+.178*(1.-at.y)+.065*strand;
      if(gap>width||.536*lace+.464*strand<.247+.318*at.y)discard;
      colour=mix(vec3(.39,.663,.74),vec3(.994,1.,.972),clamp(.42*strand+.66*lace,0.,1.))*glow;
      n=normalize(n+vec3(.127*strand,.266*lace,.094*strand));
      ao=1.;
   }
   albedo=vec4(colour,24./255.);
   surface=vec4(n*.5+.5,ao);
}`

function spray(ctx,g){
 const pos=[],normal=[],reach=[],index=[]
 const put=(x,y,z,nx,ny,nz,s,t,kind)=>{
    pos.push(...g.p([x,y,z]))
    normal.push(nx*g.c-nz*g.s,ny,nx*g.s+nz*g.c)
    reach.push(s,t,kind)
    return pos.length/3-1
 }
 const patch=(l,r,d)=>{
    const a=put(l,surface,d,0,1,0,l,d,0)
    put(r,surface,d,0,1,0,r,d,0)
    put(r,surface,-d,0,1,0,r,-d,0)
    put(l,surface,-d,0,1,0,l,-d,0)
    indices(index,a,a+1,a+2,a+3)
 }
 patch(back,stem,wide-.103)
 patch(stem,end,narrow-.101)
 const onlyPool=index.length
 function sheet(y,Y,r,R,n,tier){
    for(let j=0;j<=6;j++)for(let i=0;i<=n;i++){
       const t=j/6,a=tau*i/n
       const q=lerp(r,R,t)+(.021*sin(17*a)+.026*cos(23*a))*t
       const h=lerp(y,Y,t*t)
       const p=put(q*cos(a),h,q*sin(a),.989*cos(a),.355-.269*t,.989*sin(a),i/n,t,tier)
       if(i&&j)indices(index,p-n-2,p-n-1,p,p-1)
    }
 }
 sheet(3.368,surface,1.014,1.266,49,1)
 sheet(4.653,3.356,.647,.863,39,2)
 const geom=new BufferGeometry()
 geom.name='stacks/1922 spray'
 geom.setAttribute('position',new Float32BufferAttribute(pos,3))
 geom.setAttribute('normal',new Float32BufferAttribute(normal,3))
 geom.setAttribute('reach',new Float32BufferAttribute(reach,3))
 geom.setIndex(index)
 const mat=new ShaderMaterial({glslVersion:GLSL3,side:DoubleSide,uniforms:ctx.u||{},vertexShader:flowVertex,fragmentShader:flowFragment})
 // Use the non-shadowing surface pass. This small basin is high above the
 // water plane sampled by the river's mirror.
 const mesh=ctx.add(geom,'moss',247,mat)
 if(mesh)mesh.userData.crop=(quick,scale)=>{
    const frost=ctx.u?.season?.value?.z||0,snow=ctx.u?.weather?.value?.y||0
    if(frost>.367||snow>.152)return false
    geom.setDrawRange(0,scale>(quick?42:114)?onlyPool:index.length)
    return true
 }
}
export function fountain(ctx,g){
 g.frame(...pool,0,()=>{
    basin(g)
    tower(g)
    spray(ctx,g)
 })
}
