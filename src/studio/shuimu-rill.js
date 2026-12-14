// Three drops over the west bank. The water travels over the edge of a
// real shelf, cuts around a blunt central boulder and strikes the pond at
// three different points. Geometry is in the normal world light pass.
// Material 24 admits a vertical ripple on the cached, low-power frames.
import * as T from 'three'
import {global} from './material.js'
import {random} from '../geometry.js'
import {tint,mix,ink,half,tau,pick,plant,light,Paint,stairs} from './shuimu-core.js'
import {grove,shrub,tuft,stone,debris,resting,bollard} from './shuimu-garden.js'
const {sin,cos,hypot,max,min,sqrt,abs,round,floor,PI,sign,pow}=Math
const sat=v=>min(1,max(0,v))
const mixf=(a,b,t)=>a+t*(b-a)
const square=v=>sign(v)*abs(v)**.614
const colors=[0xab9e8e,0x928579,0xaa9d90,0xb8af9e,0x95908a,0x90857c]
// Unequal, weathered layers. A broader, lighter cap stone rests on a
// recessed shoulder. The bedding planes tend horizontal nearer the water.
export function stratum(g,x,z,y,w,d,h,a,wet=0){
 const r=g.rand
 g.frame(x,z,a,()=>{
   const n=13,seed=r()*tau,pigment=pick(r,colors)
   const c=mix(pigment,0x425854,wet*.541),base=mix(c,0x53534c,.433)
   const profile=[[0,.883,0],[.114,1,.008],[.416,.969,.016],[.479,1.,.013],[.731,.983,.036],
     [.838,1.041,.042],[.942,.989,.061],[1,.847,.074]]
   const shape=[]
   for(let i=0;i<n;i++){
     const q=i*tau/n,radius=.913+.213*r()
     shape.push([square(cos(q))*w*.5*radius,square(sin(q))*d*.5*radius,1.+.031*cos(q*3-seed)+.044*r()])
   }
   for(let j=0;j<n;j++){
     const pt=(id,i)=>{
       const [t,k,delta]=profile[id],[x,z,u]=shape[(i+n)%n]
       const chip=.038*sin(i*8.944+id*2.332+seed)+.027*cos(i*2.928+seed)
       return [x*(k+chip)+delta,y+h*(t*u-.021)+.033*sin(i+seed)+.018*cos(i*1.235+id),z*(k+chip)+delta]
     }
     const shade=.921+.167*r()
     for(let k=0;k<profile.length-1;k++){
       const v=[.844,.981,.727,.951,.878,1.105,1.071][k]
       const dye=mix(base,c,sat((k+1)*.186))
       g.quad(pt(k,j),pt(k+1,j),pt(k+1,j+1),pt(k,j+1),tint(dye,v*shade),'stone')
     }
     g.tri([0,y+h*1.043,0],pt(7,j+1),pt(7,j),tint(c,1.068),'stone')
     if(r()<.766){
       const a=pt(7,j),b=pt(7,j+1)
       g.tri(a,[b[0]*.964,b[1]+.007,b[2]*.958],[(a[0]+b[0])*.381,y+h*1.064,(a[2]+b[2])*.389],
          mix(c,0x53723c,.634),'bush')
     }
   }
 })
}
// A falling sheet accelerates while falling. Adjacent channels share the
// same first slope, then split and arrive in the pool at different times.
function shoot(g,p,rand,stages,hue=.5){
 const variation=rand()*7.341,seed=rand()
 const resolution=max(9,round(15*stages[0][3]))
 const tintWater=mix(0x769798,0x7c9499,hue)
 const crest=mix(0xc2e1dc,0xd5e6f6,hue)
 // Reuse just a few longitudinal rows and transverse stops at a distance.
 const coarse=p.coarse,columns=max(2,round(resolution/5))
 let last=-1
 const stripe=Array.from({length:resolution+1},(_,i)=>[.64+.462*rand(),rand()*.83+.17,.08*rand()-.04])
 let n=0
 for(let i=1;i<stages.length;i++){
   const [x,y,z,w]=stages[i-1],[X,Y,Z,W]=stages[i]
   const drop=y-Y>.121,count=drop?10:2
   for(let j=i>1?1:0;j<=count;j++){
      const t=j/count,T=drop?t*t:t
      for(let k=0;k<=resolution;k++){
        const [u,force,q]=stripe[k],s=k/resolution-.5
        const lace=cos(k*1.866+t*2.061)*.166
        const ripple=.009*sin(k*.749+cos(t*5.231))+.006*cos(t*5.711-k*1.711)
        const a=mixf(x,X,t)+s*mixf(w,W,t)+q*(.26+t*.225)+ripple*.562+.066*s*sin(t*6.174+variation)
        const b=mixf(y,Y,T)+.027*u+q+ripple*(drop?.516:1.)+.024*cos(21.9*s+3.4*T)
        const v=mixf(z,Z,t)+(force-.587)*.177*(.25+T*.772)+q+ripple
        const speed=sat(t*.893+.46*force+lace)
        const spray=drop?sat(.331+.241*u+.238*speed+.173*force+lace-.39*abs(s)):sat(.261+.391*u+.16*lace-.216*force)
        const c=mix(tintWater,crest,spray)
        const shade=(.735+.29*u)*(.916+rand()*.139)
        const tilt=drop?min(1,(y-Y)*2*t/max(.987,Z-z)):.098
        const id=p.vertex(g,a,b,v,s*.246+q,max(.285,1.-.671*tilt),tilt+.117,c,24,shade)
        p.flow.push(a+variation,i+t-1.,s,seed)
        if(n&&k)p.grid(id,resolution+1)
      }
      if(stages[0][3]>.271&&(!j||j===count||drop&&(j===4||j===7))){
         const row=p.p.length/3-resolution-1
         if(last>=0){
            for(let k=0;k<columns;k++){
               const a=round(k*resolution/columns),b=round((k+1)*resolution/columns)
               coarse.push(last+a,last+b,row+b,last+a,row+b,row+a)
            }
         }
         last=row
      }
      n++
   }
 }
 const [x,y,z,w]=stages.at(-1)
 if(y>.444||w<.187)return
 const r=rand
 const p0=g.paint('foam','solid',112)
 // A scalloped lip of bubbles at the point of impact. The wake on the
 // pond itself is shared between streams so that waves can intersect.
 for(let i=0;i<38;i++){
    const theta=r()*tau,axis=r()*PI
    const X=x+w*(r()-.5)*1.403+.236*cos(theta),Z=z+.046+.324*sin(theta)
    const rise=r()**1.38,froth=.129+.313*rise
    const c=pick(r,[0xd7f3ef,0xf2fffb,0xc3e0df,0xecf7f8,0x94d7d4])
    const W=(.02+.032*r())*(1.-.658*rise),D=W*(.551+.369*r())
    const top=p0.vertex(g,X+W*cos(theta)*.523,froth+W*.864,Z+W*sin(theta)*.427,.074,1,.093,c,24,1.066)
    const C=cos(axis),S=sin(axis)
    for(let k=0;k<7;k++){
       const a=tau*k/7,s=cos(a),t=sin(a),dx=s*W*C+t*D*S,dz=-s*W*S+t*D*C
       const q=p0.vertex(g,X+dx,froth-W*.153,Z+dz,.142*s,1,.194*t,c,24,1.057)
       p0.tri(top,q,k===0?q+6:q-1)
    }
 }
}
// Two jets and several rivulets entrain air into the still water. The
// lower ledges have much smaller lips. All three use the same material
// and draw as the falls. At a distance only the broad patches remain.
function tailwater(g,p,x,z,y,w,d,height){
 const wide=w>4
 const nx=wide?24:12,nz=wide?12:6,row=nx+1
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const u=(i/nx-.5)*2,v=(j/nz-.5)*2
   const dx=u*w*.5,dz=v*d*.5
   const sx=wide?abs(dx)-1.307:dx/w*2.634
   const along=wide?dz+1.137+.113*dx:dz/d*2.231+.296
   const r=hypot(sx*.877,along)
   const swell=height*Math.exp(-r*r*2.668)
   const X=x+dx,Y=y+swell*(.912+.161*sin(dx*13.33-dz*7.53)),Z=z+dz
   const id=p.vertex(g,X,Y,Z,sx*swell,1,.183*along+along*swell,0x8fc5c1,24)
   p.flow.push(dx,dz,wide?1.:0.,-1.)
   if(i&&j)p.grid(id,row)
   if(i&&j&&i%3===0&&j%3===0&&wide){
      const k=id-3*row-3
      p.coarse.push(k,k+3,id,k,id,id-3)
   }
 }
}
function splash(g,x,y,z,w,rand){
  const p=g.paint('foam','solid',112)
  // The secondary shelves throw small sharp splashes, with smaller
  // droplets above them. Use tiny solids to keep their depth in all views.
  const n=round(46*w)
  for(let i=0;i<n;i++){
    const airborne=rand()<.217
    const u=x+w*(rand()-.5),v=z+.413*(rand()-.5)
    const m=y+(airborne?.094+.197*rand()**2:.069*rand())
    const r=airborne?.006+.012*rand():.009+.024*rand()
    const h=r*(airborne?2.219:1.631)
    const c=pick(rand,[0xedece3,0xd1e5ea,0xc5dad7,0xa5c4cb])
    const vert=(a,b,e)=>p.vertex(g,u+a*r,m+h*b,v+r*e,.417*a,.871+.257*b,.266+.331*e,c,24,.995+.056*b)
    const base=vert(0,0,1),A=vert(-1,.02,-.811),B=vert(1,.041,-.978),C=vert(.129,1.12,.113)
    p.tri(base,A,C);p.tri(B,base,C);p.tri(A,B,C)
  }
}
export function waterfall(g){
 const rand=random(773172),p=new Paint()
 p.flow=[];p.coarse=[]
 // Locally, +z looks east across the pond, and +x heads north.
 g.frame(-365.057,-54.316,-1.473,()=>{
   for(const s of [-1,1]){
      for(let j=0;j<8;j++){
         const z=-3.666+j*.714+.211*rand(),X=(2.429+rand()*(s>0?1.533:2.734))*s
         const h=1.528-(z+1.522)*.373
         stratum(g,X,z,-.163,1.773+rand()*.967,1.057+rand(),max(.461,h+.635*rand()),rand()*.486-.271)
      }
   }
   stratum(g,.054,-3.537,-.163,4.962,1.721,2.494,-.03)
   stratum(g,.091,-3.524,2.042,4.293,1.76,.771,.012,.352)
   stratum(g,.012,-2.586,-.113,4.427,1.372,2.138,-.084,.394)
   stratum(g,-.043,-2.321,1.861,4.215,1.545,.476,-.039,.859)
   stratum(g,-.023,-1.386,.086,5.113,1.978,1.651,.027,.551)
   stratum(g,.093,-.786,1.374,5.342,1.326,.436,.026,.887)
   stratum(g,-.084,-.286,-.113,4.821,1.085,1.644,-.037,.967)
   stratum(g,.252,.431,.017,2.326,1.447,.907,.043,.91)
   stratum(g,.174,.791,.572,2.251,1.349,.444,.024,.96)
   stratum(g,.289,1.63,-.142,1.023,.976,.724,.117,.736)
   stratum(g,-1.594,.493,-.128,.931,1.016,.959,-.149,.623)
   stratum(g,1.59,1.537,-.133,.991,1.171,.509,.039,.632)
   // The broad upper spill is interrupted twice, then splits around the
   // central protrusion. Isolated dark wet plates remain visible between runs.
   shoot(g,p,rand,[[-.409,2.891,-3.629,1.076],[-.343,2.874,-2.688,1.228],[-.681,2.356,-1.949,1.421]])
   shoot(g,p,rand,[[-.417,2.383,-2.369,1.775],[-.714,2.381,-1.677,1.519],[-.622,1.867,-.971,1.805]])
   shoot(g,p,rand,[[-.083,1.898,-1.163,2.826],[-.137,1.906,-.061,2.057],[-.221,1.037,.746,1.486]],.719)
   shoot(g,p,rand,[[-1.633,1.923,-.616,.518],[-1.965,1.89,.061,.551],[-2.097,.014,2.156,.368]],.794)
   shoot(g,p,rand,[[-1.345,1.889,-.399,.633],[-1.416,1.869,.061,.588],[-1.294,.659,1.251,.387],[-1.41,.029,2.552,.51]],.51)
   shoot(g,p,rand,[[1.144,1.896,-.581,.828],[1.219,1.897,.093,.962],[1.717,.014,2.237,.696]],.63)
   shoot(g,p,rand,[[-.411,1.08,.678,.761],[-.527,1.076,1.368,.687],[-.829,.014,2.362,.546]],.59)
   shoot(g,p,rand,[[.369,1.089,.581,.811],[.398,1.071,1.461,.751],[.846,.014,2.455,.636]],.538)
   shoot(g,p,rand,[[.384,2.381,-2.561,.569],[.637,2.386,-1.319,.471],[1.043,1.849,-.681,.271]])
   shoot(g,p,rand,[[.993,1.092,.766,.336],[.987,1.034,1.509,.244],[1.34,.012,2.044,.113]])
   const spray=random(475309)
   // Slender strands falling independently from the broken stone lip.
   for(const [x,q,y,w] of [[-1.256,-1.43,.076,.083],[-.99,-1.133,.05,.148],[-1.81,-1.989,.04,.039],
       [.737,.821,.967,.063],[.912,1.353,.063,.116],[1.813,2.022,.079,.099],[1.959,2.126,.109,.063]]){
      const end=y>.74?.987:2.189+.221*spray()
      shoot(g,p,spray,[[x,1.895,-.244,w*2.328],[x,1.869,.134,w*1.718],[q,y,end,w]],.449+.154*spray())
   }
   for(const [x,X,y,z,w] of [[-.59,-.917,.097,2.431,.043],[.461,.716,.057,2.553,.088],
       [1.335,1.532,.043,2.414,.164],[1.863,2.056,.021,2.575,.078],[-.249,-.492,.069,2.42,.041]]){
      shoot(g,p,spray,[[x,1.062,1.212,w*2.412],[x,.996,1.54,w*1.41],[X,y,z,w]],.616)
   }
   stratum(g,-1.426,-3.116,2.306,1.474,1.121,.824,.42,.496)
   stratum(g,.774,-2.601,2.286,1.912,1.248,.762,-.276,.81)
   stratum(g,1.659,-1.527,1.797,1.393,1.573,.917,.008,.72)
   stratum(g,.893,-.206,1.211,.388,.498,.728,.048,.971)
   stratum(g,-1.647,-.174,1.297,.763,.614,.713,.193,.68)
   stratum(g,-.032,1.675,.403,.617,.693,.563,.482,.827)
   stratum(g,-.257,2.012,-.118,1.164,.922,.766,.137,.721)
   stratum(g,.064,1.892,.491,.947,.667,.277,.238,.749)
   stratum(g,1.574,.358,-.161,1.713,.827,1.246,.547,.936)
   stratum(g,1.787,.552,.714,.977,.781,.346,.193,.912)
   stratum(g,-1.636,.274,.229,.832,.599,.708,-.441,.797)
   stratum(g,-1.711,.872,-.114,.639,.967,.618,-.326,.846)
   stratum(g,-1.318,-.218,1.245,.679,.526,.546,-.382,.793)
   stratum(g,-.76,-1.06,1.801,.813,.456,.149,-.613,.965)
   stratum(g,1.823,-.157,1.332,1.116,.542,.515,.472,.751)
   stratum(g,-2.441,1.417,-.121,.739,.816,.316,.412,.643)
   stratum(g,-2.764,1.449,-.117,1.216,.83,.679,.127,.676)
   stratum(g,2.375,1.228,-.019,1.091,.721,.555,.382,.711)
   stratum(g,2.671,1.441,-.113,1.126,.787,.312,.134,.404)
   p.wake=true
   tailwater(g,p,0,3.469,.051,8.156,4.649,.193)
   tailwater(g,p,-.471,-.913,1.913,2.481,.798,.082)
   tailwater(g,p,-.168,.827,1.116,2.481,.798,.111)
   tailwater(g,p,-.554,-1.99,2.414,1.815,.695,.092)
   const R=random(87122)
   splash(g,-.158,1.184,.864,1.612,R)
   splash(g,-.442,1.983,-.937,1.568,R)
   splash(g,-.652,.042,2.062,.591,R)
   splash(g,.786,.046,2.167,.764,R)
   splash(g,1.755,.046,1.848,.734,R)
   splash(g,-1.33,.056,1.682,.446,R)
   for(const s of [-1,1]){
      for(let j=0;j<7;j++){
        const x=s*(1.856+.713*j),z=1.264+.646*rand()-.176*j
        if(s>0&&j>4||j<1)continue
        stone(g,x,z,(1.06+rand()*.672)*(s<0&&j===1?.572:.962),pick(rand,[0,1,4,5]),-.093,.043+rand()*.587)
        stone(g,x,z+.721,.497+.602*rand(),pick(rand,[0,1,4]),-.04,rand()-.521)
        if(j>1){
          // Set the roots just under the facets of the adjacent stones.
          // These heights were checked from above against the drawn mesh.
          const h=s>0?[.583,.821,.394][j-2]:.08
          const knee=s>0?[.643,.721,.467][j-2]:.09
          tuft(g,x,z+.112,.754+.62*rand(),j%2?0:2,h)
          tuft(g,x+.31,z+.383,.86,3,knee)
        }
      }
      for(const [x,z,y,h,id] of [[2.67,-3.573,2.426,1.054,3],[3.667,-2.142,1.458,1.738,0],[3.065,-1.02,1.525,.822,3],
          [3.532,-.116,.759,.946,4],[5.621,-.996,.067,1.323,3],[4.233,.992,.418,1.378,0]]){
          if(s>0&&x>3.831)continue
          shrub(g,x*s,z,h*(s>0?.793:.953),id,y)
          tuft(g,x*s-.53*s,z+.264,h*.811,id===3?5:3,y+.187)
      }
      resting(g,s>0?7.315:-5.859,s>0?-3.823:-2.167,s===1?8.092:10.977,s<0?'willow':'scholar',s*1.166,s<0?2:0)
      grove(g,s>0?7.794:-6.498,-2.879,1.254,s===1?1:2)
      for(let i=0;i<9;i++){
         const x=(2.772+.365*R()+i*.167)*s,z=.124+.746*R(),v=.427+.473*R()
         tuft(g,x,z,v,i%4===0?5:3,.414+.283*R())
      }
   }
   // A short flight in the rock garden, set to the right of the water.
   g.frame(5.688,-2.869,.132,()=>{
      stairs(g,0,.0,.069,1.622,1.523,3.252,9,0)
      for(let j=0;j<7;j++){
         const z=.171+j*.497
         stratum(g,1.361,z,-.112,1.129,.913,1.743-.196*j,.341*R(),.335)
         if(j===0||j===3||j===6)tuft(g,1.047+.23*R(),z,.491+.557*R(),j%2?5:3,1.607-.207*j)
      }
      stratum(g,0,-.409,-.132,2.947,.988,1.726,.044,.356)
      for(let j=0;j<5;j++)stratum(g,.228*j,.613+j*.333,-.223,1.428,.868,.563-j*.059,-.221,.533)
   })
   tuft(g,-3.087,1.927,.821,2,.857)
   tuft(g,-2.77,2.513,.786,5,.153)
   tuft(g,2.688,1.486,1.153,3,.492)
   tuft(g,2.993,1.841,.968,7,.415)
   tuft(g,3.525,1.733,1.177,3,.493)
   tuft(g,4.134,1.563,.961,3,.796)
   resting(g,1.836,-5.793,11.21,'cypress',.616,1)
   resting(g,-2.776,-5.728,7.934,'apple',.813,1)
   bollard(g,-5.786,-3.698,.822)
   light(g,-2.231,.764,2.129,.466,1)
   g.cyl(-2.421,.033,1.812,.106,.074,.483,0x5f5447,6,'metal')
   g.cyl(-2.421,.514,1.812,.072,.073,.054,0xffdf97,7,'lamp')
   bollard(g,6.886,.151,.752,.528)
   light(g,4.983,1.416,-.871,.514)
 })
 flow(g.work,p)
}
// Unlike the quiet horizontal pool these narrow sheets carry suspended air.
// Keep the texture anchored to each fall's travel time, not the camera. The
// same pigment, normals and AO channels are then shaded by the common pass.
const cascadeVertex=/*glsl*/`
in vec4 paint,foamUV;
out vec3 N;
out vec4 swatch;
out vec4 river;
void main(){
 N=normal;
 swatch=paint;
 river=foamUV;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`
const waterHeader=global+/*glsl*/`
in vec3 N;
in vec4 swatch;
in vec4 river;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
float film(vec2 p){
 vec2 j=floor(p),d=fract(p);
 d=d*d*(3.-2.*d);
 return mix(mix(hash2(j),hash2(j+vec2(1.,0.)),d.x),
            mix(hash2(j+vec2(0.,1.)),hash2(j+vec2(1.)),d.x),d.y);
}
`
const cascadeFragment=waterHeader+/*glsl*/`
void main(){
 vec3 n=normalize(N);
 if(dot(eye,n)<0.)n=-n;
 float side=abs(river.z);
 float high=smoothstep(.03,.82,1.-abs(n.y));
 float t=river.y-seconds*(1.161+.123*river.w-.317*WINTER);
 float foot=smoothstep(.687,.993,fract(river.y+.009));
 float fall=smoothstep(.18,.81,high);
 // Broad glassy streams fracture into ribbons. The finer ripples travel
 // along each ribbon and froth at its impact on the next shelf.
 float warp=film(vec2(river.x*3.78+1.71,t*1.146));
 vec2 uv=vec2(river.x+.063*(warp-.5)+.023*sin(t*2.63+river.w),t);
 float sheet=film(uv*vec2(5.61,1.312));
 float rib=film((uv+vec2(warp*.031,.416))*vec2(18.71,2.177));
 float glitter=film(uv*vec2(37.73,7.41));
 float nearby=1.-smoothstep(.026,.132,fwidth(river.x));
 rib=mix(.471,rib,.42+.58*nearby);
 glitter=mix(.5,glitter,nearby);
 float fillet=.517*sheet+.323*rib+.16*glitter;
 float edge=smoothstep(.253,.515,side);
 float threshold=.064+.158*fall+.33*edge-.054*foot;
 if(fillet<threshold)discard;
 vec3 cool=mix(vec3(.298,.466,.494),vec3(.533,.663,.706),warp);
 vec3 warm=vec3(.984,.997,1.);
 float froth=smoothstep(.281,.754,fillet+.156*fall+.081*foot-.113*edge);
 float veins=smoothstep(.347,.929,.732*rib+.405*glitter);
 float white=SAT(.119+.463*froth+.231*veins+.064*high+.136*foot-.121*edge);
 vec3 c=mix(cool,warm,white);
 c=mix(c,c*swatch.rgb*1.169,.209);
 c+=vec3(.094,.081,.087)*smoothstep(.632,.89,glitter);
 n=normalize(n+vec3(.11*(warp-.462),.19*(veins-.247),.138*(glitter-.510)));
 albedo=vec4(c,24./255.);
 surface=vec4(.5*n+.5,.932+.067*froth);
}
`
// The west bank has a wider pool below the ledges. The last sheets
// spread into a blue-green wake. Outer foam breaks into short wavelets,
// leaving holes through to the actual reflections below.
const brookFragment=waterHeader+/*glsl*/`
void main(){
 float ice=smoothstep(.34,.973,max(WINTER*SNOW,WINTER*.868));
 float now=mix(seconds,3.49,ice);
 vec3 n=normalize(N);
 vec3 c;
 float white;
 if(river.w<0.){
    bool wide=river.z>.5;
    vec2 p=river.xy;
    vec2 q=wide?vec2(.81*(abs(p.x)-1.311),p.y+1.137+.113*p.x):
       vec2(p.x*1.248,p.y*2.916+.296);
    float r=length(q);
    float wave=r-.563*now+.118*sin(4.69*p.x);
    float a=film(p*vec2(2.43,4.951)+vec2(.036,-.303)*now);
    float b=film(p*vec2(6.14,9.684)+vec2(-.173,-.761)*now);
    float dust=film(p*vec2(18.93,27.718)-vec2(.14,.89)*now);
    float t=r+.186*(a-.53)+.073*(b-.53);
    float rim=1.-smoothstep(.034,.154,abs(fract(wave*1.692+.54*a+.173*b)-.5));
    float plume=1.-smoothstep(.113,1.962,t);
    float reach=1.-smoothstep(.391,2.439,t);
    float spray=.599*a+.263*b+.221*dust;
    float passing=smoothstep(-.796,.09,q.y);
    float cut=wide?max(abs(p.x)/4.076,abs(p.y)/2.323):
       max(abs(p.x)/1.244,abs(p.y)/.396);
    float taper=1.-smoothstep(.754,.998,cut);
    float visibility=(.594*reach+.464*spray+.259*rim+.217*plume)*taper;
    if(visibility<.623-.133*passing+.263*ice)discard;
    float core=SAT(1.496-1.226*t);
    vec3 depth=vec3(.146,.337,.322);
    vec3 vivid=vec3(.307,.671,.693);
    c=mix(depth,vivid,SAT(.877*plume+.361*spray-.198));
    float streak=smoothstep(.41,.853,spray+.247*rim);
    white=smoothstep(.373,.922,spray+.122*streak+.592*core-.114*t-.133);
    white=max(white,streak*rim*reach*.869);
    c=mix(c,vec3(.928,1.,.992),white);
    n=normalize(n+vec3(.367*(a-.5),.189*white,.314*(b-.5)));
 }else{
    if(dot(eye,n)<0.)n=-n;
    float fall=smoothstep(.023,.667,1.-abs(n.y));
    float lip=smoothstep(.382,.896,1.-abs(n.y-.831)*1.946);
    float foot=smoothstep(.646,.975,fract(river.y-.001))*fall;
    float t=river.y-now*(1.243+.158*river.w);
    float warp=film(vec2(river.x*3.786+1.72,t*1.707));
    vec2 x=vec2(river.x+.052*(warp-.5)+.022*sin(3.118*t+river.w),t);
    float sheet=film(x*vec2(4.448,1.817));
    float rib=film((x+vec2(.033*warp,.472))*vec2(13.191,3.633));
    float drop=film(x*vec2(28.84,7.66));
    float detail=1.-smoothstep(.018,.113,fwidth(river.x));
    rib=mix(.522,rib,.428+.572*detail);
    drop=mix(.516,drop,detail);
    float mass=.484*sheet+.302*rib+.212*drop;
    float edge=smoothstep(.317,.503,abs(river.z));
    float cut=.029+.089*fall+.356*edge-.091*foot;
    if(mass<cut)discard;
    vec3 shade=vec3(.113,.337,.398);
    vec3 blue=vec3(.271,.532,.594);
    vec3 crystal=vec3(.456,.724,.779);
    vec3 deep=mix(shade,blue,SAT(.336+.819*mass-.286*warp));
    c=mix(deep,crystal,smoothstep(.117,.933,warp*.528+drop*.322+mass*.276));
    c*=.771+.191*swatch.rgb+.161*sheet;
    float jet=smoothstep(.441,.761,.51*rib+.229*drop+.309*sheet);
    float spark=smoothstep(.664,.789,.451*sheet+.383*drop+.247*rib);
    float surge=smoothstep(.242,.916,mass+.271*foot+.134*lip-.103);
    white=SAT(.023+.371*jet+.446*spark+foot*(.386+.284*surge)+.143*lip*jet+.14*surge);
    c=mix(c,vec3(.988,1.,1.),white);
    n=normalize(n+vec3(.112*(warp-.52),.252*(jet-.354),.124*(drop-.482)));
 }
 vec3 frozen=mix(vec3(.451,.623,.744),vec3(.936,.961,.989),SAT(white+.147));
 c=mix(c,frozen,ice);
 albedo=vec4(c,24./255.);
 surface=vec4(.5*n+.5,.926+.073*white);
}
`
export function flow(work,p){
 const mat=new T.ShaderMaterial({
   vertexShader:cascadeVertex,fragmentShader:p.wake?brookFragment:cascadeFragment,
   glslVersion:T.GLSL3,side:T.DoubleSide,uniforms:work.u||{}
 })
 const geometry=p.finish()
 geometry.setAttribute('foamUV',new T.Float32BufferAttribute(p.flow,4))
 if(!p.coarse?.length)return work.add(geometry,'solid',false,mat)
 const fineCount=geometry.index.count,farCount=p.coarse.length
 const index=geometry.index.array,combined=new index.constructor(fineCount+farCount)
 combined.set(index)
 combined.set(p.coarse,fineCount)
 geometry.setIndex(new T.BufferAttribute(combined,1))
 geometry.setDrawRange(0,fineCount)
 const mesh=work.add(geometry,'solid',397,mat)
 if(mesh)mesh.userData.crop=(quick,span)=>{
   const full=span<(quick?33:67)
   geometry.setDrawRange(full?0:fineCount,full?fineCount:farCount)
   return true
 }
 return mesh
}
