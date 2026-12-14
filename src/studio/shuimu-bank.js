// The small hill on the north bank, as it meets the water. The steep
// stone pockets sit in the surveyed corners, with a clear strip past both
// memorials and an open view to the terrace. Local +Z points to water.
import * as T from 'three'
import {global,sculpt} from './material.js'
import {random} from '../geometry.js'
import {Paint,tint,mix,pick,tau} from './shuimu-core.js'
import {tuft,shrub} from './shuimu-garden.js'

const {sin,cos,min,max,abs,sqrt,hypot}=Math
const sat=t=>max(0,min(1,t))
const turn=(x,z,C,S)=>[C*x-S*z,S*x+C*z]
const curve=t=>Math.sign(t)*abs(t)**.663
const rockColours=[0xb7af9b,0xafa188,0xb6b193,0xb4a38f,0xa4a59b,0xb9ac8e]
const mossColours=[0x608345,0x929a48,0x576f39,0x829249,0x70854c,0xa5ab52]
// Centre, bearing, width, depth, height, lean, and the extent of the bank
// behind it and its profile. The same direction of bedding continues into the smaller rocks.
const sites=[
 [-365.52,-48.924,-1.782,3.55,2.48,2.464,1,1,2],
 [-363.718,-51.157,-1.422,1.764,1.716,1.356,1,0,0],
 [-366.54,-57.097,-1.301,2.831,2.15,2.28,-1,0,1],
 [-364.37,-64.179,-1.303,3.801,3.003,2.406,1,1,1],
 [-361.73,-67.416,-0.92,3.5,1.968,1.382,-1,2,3],
 [-354.76,-69.628,0.284,4.935,3.012,2.623,-1,2,2],
 [-339.771,-68.357,0.001,3.588,3.016,3.187,-1,1,1],
 [-334.791,-67.173,0.203,1.494,1.254,0.722,-1,0,3],
 [-328.733,-67.283,-0.211,1.721,1.419,0.917,-1,0,3],
 [-316.942,-67.358,0.191,4.47,2.559,2.499,1,1,2],
 [-313.213,-66.824,-0.528,2.886,1.888,0.898,1,0,0],
 [-302.29,-69.54,-0.293,5.419,3.852,2.741,-1,1,2],
 [-294.633,-70.885,-0.618,2.726,2.077,2.334,1,2,1],
 [-286.118,-74.643,-0.298,4.608,2.159,1.83,-1,0,0],
 [-278.971,-74.244,0.447,2.23,1.72,1.078,-1,0,3],
 [-266.886,-71.637,0.083,2.826,2.189,1.445,1,0,1],
 [-259.814,-70.393,-0.136,4.75,2.941,2.585,1,2,2],
 [-249.543,-70.799,0.391,4.434,2.97,1.615,-1,1,0],
 [-241.514,-68.46,0.918,1.92,1.592,0.74,-1,0,3],
 [-238.817,-63.784,1.192,3.413,2.682,2.395,-1,1,1],
 [-236.625,-56.798,1.702,3.429,2.127,1,-1,0,0],
 [-238.514,-49.396,1.697,2.698,1.964,1.318,-1,2,3],
 [-248.673,-43.353,2.841,2.264,1.991,1.147,-1,0,2],
 [-253.863,-40.591,2.681,2.762,1.919,1.73,-1,0,1],
 [-257.43,-39.526,3.202,1.71,1.307,1.042,-1,0,3],
 [-282.128,-38.913,3.523,2.546,1.373,1.405,1,0,2],
 [-285.387,-40.615,3.614,2.52,2.12,1.449,1,0,0],
 [-289.544,-42.343,3.341,3.084,1.829,1.379,1,0,1],
 [-299.132,-42.341,3.058,2.374,1.57,1.287,1,0,3],
 [-316.664,-40.584,3.057,3.131,1.483,1.316,-1,0,0],
 [-329.221,-40.271,3.29,1.635,1.165,0.892,-1,0,1],
 [-343.642,-39.61,2.979,2.663,1.707,1.376,-1,0,3],
 [-362.014,-40.49,-2.142,2.915,1.851,1.729,-1,0,0]
]

// Every facet joins the adjacent corners at identical points, but keeps
// the normal of its own chipped plane. The bright bevel all but disappears
// on the waterlogged lower edge. Very low stones sink past the waterline.
function boulder(g,p,r,x,z,base,w,d,h,phi,lean,tone,soil=false){
 const C=cos(phi),S=sin(phi)
 const high=h>.815
 const n=soil?13:high?8:7
 const angle=r()*tau
 const tilt=.097+.168*r()
 const leanX=lean*(.058+.103*r())*w
 const forward=d*(r()-.442)*.277
 const lift=.493+.227*r()
 const frost=pick(r,mossColours)
 const baseRock=mix(tone,soil?0x6b653f:0x465051,soil?.41:.61)
 const facets=[],tip=[x+leanX,base+h*1.029,z+forward]
 const G=soil?28:8
 const crest=.428+.349*r()
 const cap=p.vertex(g,...tip,-.223*lean,1,.212,tint(tone,1.036),G)
 const profile=soil?
   [[0,1.05,.28,.69],[.289,.908,.67,.793],[.623,.716,.81,.943],[.854,.562,.97,1.02],[.997,.23,1,1.049]]:
   [[0,.78,-.24,.572],[.153,1.,-.049,.791],[lift-.11,1.076,.073,.931],[lift-.043,.912,.14,.676],
    [lift,.977,.042,1.105],[.894,.867,.282,1.083],[1,crest,.741,1.17]]
 const layers=profile.length
 const planar=.829+.133*r()
 for(let i=0;i<n;i++){
    const theta=tau*(i+.412*r())/n+angle
    const axis=curve(cos(theta)),cross=curve(sin(theta))
    const roll=.831+.314*r()
    const grade=.973+.092*r()+axis*lean*tilt-cross*.092
    const X=w*.5*roll*axis,Z=d*.5*roll*cross
    const [nx,nz]=turn(X/(w*w),Z/(d*d),C,S),f=1/hypot(nx,nz)
    const worn=r()*.058
    const family=tint(tone,.871+.169*r(),(r()-.5)*14.7)
    const rind=mix(baseRock,0x44552e,.211+.169*r())
    const corners=[]
    for(let k=0;k<layers;k++){
       const [t,size,up,value]=profile[k]
       const amount=size+.053*sin(2.711*i+2.21*k+angle)+.052*r()
       const v=soil?t+.122*axis*t:t*(grade+sin(1.541*k+.76*i+angle)*worn)
       const [u,m]=turn(X*amount,Z*amount,C,S)
       const px=x+u+leanX*v,py=base+h*v,pz=z+m+forward*v
       const bright=soil?sat(t*1.713):sat((py+.087)*1.138+.369*t)
       const dye=soil?mix(baseRock,family,bright):mix(rind,family,bright)
       corners.push([px,py,pz,up,tint(dye,value)])
    }
    facets.push({corners,nx:nx*f,nz:nz*f})
 }
 const full=p.i,medium=p.medium,long=p.long
 const smooth=soil?.834:.249
 for(let i=0;i<n;i++){
    const A=facets[i],B=facets[(i+1)%n]
    const indices=[]
    const streak=soil?.974+.074*r():.918+.138*r()
    const [ax,ay,az]=A.corners[0], [bx,by,bz]=B.corners[0]
    const [cx,cy,cz]=A.corners[layers-1]
    const ux=(cy-ay)*(bz-az)-(cz-az)*(by-ay)
    const uy=(cz-az)*(bx-ax)-(cx-ax)*(bz-az)
    const uz=(cx-ax)*(by-ay)-(cy-ay)*(bx-ax)
    const strength=(soil?.0:.716)/max(.001,hypot(ux,uy,uz))
    for(let k=0;k<layers;k++){
       for(const [start,end] of [[A,B],[B,A]]){
          const [X,Y,Z,rise,colour]=start.corners[k]
          const shift=(1.-smooth)*.5
          const grad=rise*planar
          const size=sqrt(max(.0,1-grad*grad))
          const nx=size*(start.nx+(end.nx-start.nx)*shift+strength*ux)-.216*grad*lean
          const nz=size*(start.nz+(end.nz-start.nz)*shift+strength*uz)+.119*grad
          indices.push(p.vertex(g,X,Y,Z,nx,grad*1.462+size*strength*uy,nz,colour,G,streak))
       }
    }
    const flat=(m,a,b)=>{
       const A=indices[2*a],B=indices[2*b]
       m.push(A,A+1,B,B,A+1,B+1)
    }
    const last=indices[2*layers-2]
    const close=m=>m.push(last,cap,last+1)
    for(let k=0;k<layers-1;k++)flat(full,k,k+1)
    close(full)
    if(h>.353){
       flat(medium,0,soil?2:4)
       flat(medium,soil?2:4,layers-1)
       close(medium)
    }
    if(high||soil){
       flat(long,0,layers-1)
       close(long)
    }
    if(!high||soil||r()>.637)continue
    // Small fringes of lichen. Barycentric points on the very same
    // triangle keep them on the rock when viewed from the path behind it.
    const mode=r()>.426
    const L=mode?layers-3:1
    const a=A.corners[L],b=B.corners[L],c=A.corners[L+1]
    const [dx,dz]=[A.nx+B.nx,A.nz+B.nz]
    const offset=mode?.021:.013
    const fresh=mode?frost:mix(0x496344,frost,.437)
    const at=(u,v,tone,shade=1)=>{
       const f=1.-u-v
       return p.vertex(g,
         a[0]*f+b[0]*u+c[0]*v+offset*dx,
         a[1]*f+b[1]*u+c[1]*v+(mode?.016:.004),
         a[2]*f+b[2]*u+c[2]*v+offset*dz,
         dx,mode?1.749:.234,dz,tone,28,shade)
    }
    for(let j=0;j<4;j++){
       const u=.139+.328*r(),v=.077+(.51-u)*r(),lo=.116+.143*r(),l=.26+.223*r()
       const tint=mix(fresh,0xaeb354,.312*r())
       const a=at(u,v-l*.117,tint,.899)
       const b=at(u-lo*.671,v+l*.31,tint,1.)
       const c=at(u+lo*.877,v+l*.374,tint,1.174)
       const e=at(u+lo*.229,v+l,tint,.976)
       p.quad(a,b,e,c)
    }
 }
 return tip
}
function group(g,p,m,allowed,idx){
 const [x,z,a,w,d,h,side,mode,style]=m
 const r=random(434707+idx*87931)
 const tone=pick(r,rockColours)
 const point=(u,v)=>[u*w*side,v*d]
 const member=(u,v,W,D,H,lean,turn,ground=false)=>{
    const [X,Z]=point(u,v)
    if(ground&&!allowed(g,X,Z,W*w,D*d,turn*side))return
    const pigment=ground?pick(r,mossColours):tint(tone,.914+.162*r(),r()*13-6.41)
    return boulder(g,p,r,X,Z,-.257,W*w,D*d,H*h+.257,turn*side,lean*side,pigment,ground)
 }
 const raised=(tip,id,s=1)=>{
    const [X,Y,Z]=tip
    if(x>-290&&x< -248&&z> -44.1)s*=.764
    const sz=s*(.738+.456*r())
    if(id>10)shrub(g,X,Z,s*(style===3?1.173:.935),id-11,Y-.097)
    else{
       tuft(g,X,Z,sz,id,Y-.087)
       tuft(g,X+.083,Z-.115,sz*.924,3,Y-.104)
       if(mode&&id!==3)tuft(g,X-.164,Z+.097,.726*sz,id===7?6:4,Y-.139)
    }
 }
 // Four sorts of shoreline: low layered stone, a single lifting
 // ridge, a folded pair of crags, and a much softer planted bay.
 g.frame(x,z,a,()=>{
   if(mode){
      const bank=member(-.204,-.673,1.977,1.846,.639,1,.186,true)
      if(bank)raised(bank,11,1.427)
      const back=member(-.462,-.427,.771,.992,.638,-1,.468)
      if(r()>.32)raised(back,13,1.231)
      if(mode===1){
         const top=member(.173,-.591,.678,.792,1.072,1,-.278)
         if(r()>.351)raised(top,5,1.353)
      }
   }
   if(style===1){
       const chief=member(.152,.093,.639,.974,1.123,1,.291)
       member(-.111,.194,.472,.882,.789,1,.049)
       const left=member(-.459,.128,.446,.736,.541,-1,.197)
       const right=member(.536,.199,.379,.786,.692,1,-.53)
       if(r()>.327)raised(chief,3,.791)
       if(r()>.176)raised(left,14,1.046)
       if(r()>.322)raised(right,3,1.217)
       const lower=member(-.071,.547,.52,.471,.371,-1,.181)
       if(mode)raised(lower,7,1.24)
   }else if(style===2){
       const shelf=member(-.171,.117,.723,.936,.894,-1,.219)
       const side=member(.304,.00,.516,1.127,1.074,-1,.14)
       const stump=member(.551,.183,.378,.664,.67,1,-.385)
       if(r()>.42)raised(side,3,1.013)
       if(r()>.283)raised(stump,5,1.13)
       const low=member(-.386,.396,.476,.747,.588,-1,-.557)
       raised(low,12,mode?1.191:.873)
       const bed=member(.097,.539,.625,.413,.379,1,-.239)
       raised(bed,r()>.482?3:7,1.149)
       const ledge=member(.394,.471,.278,.676,.583,-1,.418)
       if(r()>.252)raised(ledge,3,.948)
   }else if(style===3){
       const sole=member(-.047,-.123,.819,.894,.676,1,.017)
       raised(sole,r()>.476?12:15,1.266)
       const bud=member(.317,.239,.421,.761,.477,-1,.231)
       raised(bud,5,.831)
       member(-.479,.331,.416,.376,.352,1,-.316)
       member(.04,.517,.479,.314,.236,-1,-.316)
   }else{
       const high=member(-.179,-.082,.977,.909,.812,1,-.151)
       if(r()>.332)raised(high,13,1.273)
       const shoulder=member(.372,.021,.577,.764,.717,-1,-.391)
       if(r()>.574)raised(shoulder,7,.848)
       const pan=member(-.137,.312,.873,.661,.534,1,.029)
       if(r()>.414)raised(pan,3,.694)
       member(.167,.576,.633,.517,.271,1,.111)
       member(-.651,.292,.319,.408,.262,-1,.367)
   }
   const wing=r()>.53?-1:1
   member(wing*.521,.549,.314,.481,.237,-1,.732)
   member(wing*.371,.743,.291,.237,.149,1,.091)
   if(r()>.453)member(-wing*.429,.618,.462,.432,.189,-1,-.296)
   const count=mode?8:5
   for(let i=0;i<count;i++){
      const [X,Z]=point((r()-.487)*1.287,.603+.321*r())
      const grade=r()>.581?2:0
      tuft(g,X,Z,.536+.693*r(),grade,.013)
   }
 })
}
// A single mineral pass over the new stones. Bedding planes pass through
// several neighbouring pieces. The cap faces the sky even on the far side
// of a shoulder. The waterline remains level, independent of the layers.
const rockPigment=global+/*glsl*/`
in vec4 swatch;
in vec3 P,N;
uniform sampler2D glaze;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
void main(){
 vec3 n=normalize(N);
 vec3 c=swatch.rgb;
 bool moss=floor(swatch.a*255.+.5)==28.;
 float top=SAT(.169+.831*n.y);
 float age=1.-smoothstep(.212,1.783,P.y);
 float dirt=SAT((.961-top)*.591+age*.605);
 float wet=1.-smoothstep(.014,.548,P.y);
 float ivy=float(moss);
 float small=.0,large=.0;
 if(SPAN<137.&&!(moving>.5&&quality<.5)){
    vec2 plane=vec2(dot(P.xz,vec2(.719,-.747))+.139*P.y,
        dot(P.xz,vec2(.364,.587))+.666*P.y);
    vec3 fog=texture(dabs,plane*.073).rgb-.5;
    vec3 salt=texture(dabs,plane*.228).rgb-.5;
    vec3 dust=texture(glaze,plane*.394).rgb-.5;
    large=.729*fog.b+.264*fog.g;
    small=.448*salt.r+.466*dust.r+.227*salt.g;
    float water=P.y+.149*fog.g+.094*small+.213*salt.b;
    float line=1.-smoothstep(.014,.079,abs(water-.179));
    wet=1.-smoothstep(.092,.524,water);
    // Iron streaks, a few flecks of mica, moss running up from the toe.
    float bio=SAT(.769*large+.592*fog.g+1.677*salt.b+.392*dust.g);
    float film=smoothstep(.136,.389,bio-.062+.283*dirt+.092*wet+.263*large);
    float flake=smoothstep(.152,.267,dust.r+.46*salt.g);
    float ferric=smoothstep(.092,.313,large+.217*small+.549*fog.r);
    float planeY=P.y+.082*P.x-.166*P.z+.157*large+.066*salt.b;
    float fissure=abs(fract(3.17*planeY+.133*large)-.51);
    float fracture=(1.-smoothstep(.0,.089,fissure))*(1.-top)*ferric;
    c*=.967+.191*large+.173*small+.05*flake-.202*fracture;
    c*=mix(vec3(.741,.849,.99),vec3(1.189,1.121,.903),SAT(.494+1.651*fog.b+.518*salt.r+.337*ferric));
    c+=line*vec3(.082,.079,.056);
    dirt=SAT(dirt+small*.266+.126*film);
    ivy=max(ivy,.899*film);
    n=normalize(n+vec3(.127*small,.184*large,-.103*small));
 }
 // Sun-facing shoulders have pale sandstone caps. In the breaks
 // exposed to dampness keep the cool slate beneath the oxide.
 float shoulder=smoothstep(.146,.924,.793*top+.185+.432*large-.146*wet);
 vec3 sand=vec3(1.183,1.062,.904)*c+vec3(.031,.01,.0);
 c=mix(c,sand,shoulder*(1.-.844*ivy));
 vec3 herb=mix(vec3(.195,.383,.24),vec3(.75,.829,.262),SAT(.227+.712*top+.854*large+.639*small));
 herb=mix(herb,vec3(.674,.465,.238)*(.78+.256*top),FALL*.473+WINTER*.432);
 c=mix(c,herb,ivy*(moss?.467:.808));
 c*=mix(vec3(1.),vec3(.517,.661,.679),SAT(.98*wet+.181*dirt+.161*WET));
 float ao=SAT(1.086-.183*dirt-.16*wet+.123*small);
 float kind=8.;
 if(SNOW>.004){
    float crest=smoothstep(.088,.631,n.y+.196*large+.237*small);
    float powder=SAT(1.236*crest*SNOW);
    vec3 snow=mix(vec3(.678,.791,.916),vec3(.987,.972,.931),SAT(top+.17*large));
    c=mix(c,snow,powder);
    n=normalize(n+vec3(.0,.399*powder,.0));
    kind=powder<.037?8.:43.+floor(powder*17.);
    ao=mix(ao,.963+.07*large,powder);
 }
 albedo=vec4(c,kind/255.);
 surface=vec4(.5*n+.5,ao);
}
`
function stoneMaterial(work){
 return !work.painter?null:new T.ShaderMaterial({
    uniforms:work.u,vertexShader:sculpt,fragmentShader:rockPigment,
    defines:{RIVER_STONE:1},glslVersion:T.GLSL3,side:T.DoubleSide
 })
}
export function embankments(g,nearWalk){
 const free=(g,x,z,w,d,a)=>{
    const C=cos(g.a+a),S=sin(g.a+a)
    const X=g.x+x*g.c-z*g.s,Z=g.z+x*g.s+z*g.c
    for(let i=0;i<12;i++){
       const [u,v]=turn(w*.594*cos(tau*i/12),d*.594*sin(tau*i/12),C,S)
       if(nearWalk(X+u,Z+v,1.216))return false
    }
    return true
 }
 const material=stoneMaterial(g.work)
 // Keep all three levels in the same vertex buffer. Cull the two ends
 // separately when the viewer has zoomed in to one corner of the pond.
 const blocks=Array.from({length:3},()=>{
    const p=new Paint()
    p.medium=[]
    p.long=[]
    return p
 })
 sites.forEach((m,i)=>group(g,blocks[m[0]<-327?0:m[0]<-285?1:2],m,free,i))
 for(const p of blocks)rockMesh(g.work,p,material)
}
function rockMesh(work,p,material){
 const full=p.i.length,mid=p.medium.length,far=p.long.length
 p.i=p.i.concat(p.medium,p.long)
 const geometry=p.finish()
 geometry.setDrawRange(0,full)
 const mesh=work.add(geometry,'solid',534,material)
 if(!mesh)return
 mesh.userData.crop=(quick,span,fine)=>{
    const overview=span>(quick?109:188)
    const close=span<(quick?18:fine?72:64)
    geometry.setDrawRange(overview?full+mid:close?0:full,overview?far:close?full:mid)
    return true
 }
}
