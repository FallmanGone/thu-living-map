// Garden inscriptions and displaced stonework. The two geocoded monuments
// fix the entrances. The arrangement of the other pieces is a reconstruction
// from the paths, museum photograph, and winter walk. See research/lotus.md.
import {Vector2,ShapeUtils} from 'three'
import {random} from '../geometry.js'
import {tau,H,col as F,sides,mix,sat,lerp,raise,tone,glaze,xy,trunk,light,avoid,group,unroll,
     along,strip,band,stroke,line,bevel,turned,pavers} from './lotusCraft.js'
import {carve,uprightTitle} from './lotusStatues.js'
import {groundMesh,elevatedPlants,flagTiles} from './lotusTerrain.js'
import {crag} from './lotusKarst.js'
import {bench,pillarLight} from './lotusProps.js'
import {canGrow} from './lotusBanks.js'
const {PI,sin,cos,hypot,sqrt,pow,abs,floor,round,max,min,atan2}=Math
const main={x:-537.1,z:64.5,a:2.866,i:97621271}
const screen={x:-550.12,z:69.43,a:-.551,i:97621272}
const relic={x:-552.86,z:101.8,a:0,i:97621273}
const alumni={x:-495.93,z:134.57,a:3.038,i:97621274}
const sea=0x214c41,fossil=0xb3a288,chalk=0xe0d6c2,slate=0xb8b3a3
function roll(g,x,y,z,w,d,h,c=.91){
   const hue=typeof c==='number'&&c<4?tone(chalk,c):c
   carve(g,hue,[[y-.5*h,.283*w,.247*d,x,z,.836],[y-.228*h,.474*w,.472*d,x,z,.951],
     [y+.163*h,.484*w,.5*d,x,z],[y+.431*h,.311*w,.349*d,x,z,1.028],[y+h*.501,0,0,x,z]],8,.693)
}
function meander(g,w,y,z,c,h=.084){
   const count=max(3,round(w/.172))
   for(let i=0;i<count;i++){
      const span=w/count,L=i*span-w*.5
      const dye=tone(c,.947+.075*g.rand())
      const p=[[0,.321],[.619,.321],[.619,.517],[.363,.517],[.363,.796],[.951,.796],[.951,.08],[.026,.08]]
      for(let j=1;j<p.length;j++)stroke(g,L+p[j-1][0]*span,y+p[j-1][1]*h,L+p[j][0]*span,y+p[j][1]*h,z,.166*h,dye,'stone')
   }
}
// Curved lotus-leaf courses taper top and bottom. Petals are reliefs shared
// around the four sides; corners turn in with a separate, shorter petal.
function lotusCourse(g,y,w,d,h,c,up=false){
   const l=up?-1:1
   const A=up?w-.213:w,B=up?d-.213:d
   const p=(a,b,k)=>[[-a,k,b],[a,k,b],[a,k,-b],[-a,k,-b]].map(([i,t,j])=>[i*.5,y+h*t,j*.5])
   const section=[p(A,B,0),p(w-(up?.106:.022),d-(up?.106:.022),.343),p(w-(up?.024:.126),d-(up?.024:.126),.768),p(w-(up?0:.212),d-(up?0:.212),1)]
   for(let j=1;j<4;j++)for(let i=0;i<4;i++){
      const q=(i+1)%4,a=section[j-1],b=section[j]
      g.quad(a[i],a[q],b[q],b[i],tone(c,.849+.046*l*(j-1)),'stone')
   }
   g.quad(...section[3],c,'stone')
   g.detail(()=>{
      for(let j=0;j<4;j++)g.frame(0,0,j*H,()=>{
         const W=(j%2?d:w)-.175,Z=(j%2?w:d)*.5
         const n=max(2,round(W/.168)),width=W/n
         const f=(t,v,x)=>[x+v*width*(.474-.107*(2*t-1)**4),y+h*(up?1-t:t),
               Z+.047-.138*t*t-.031*v*v+.012*sin(t*PI)]
         for(let i=0;i<n;i++){
            const X=W*((i+.5)/n-.5),color=tone(c,.955+.059*g.rand())
            for(const s of sides)unroll(3,(a,b)=>{
               g.quad(f(a,0,X),f(a,s,X),f(b,s,X),f(b,0,X),tone(color,s>0?1:.933),'stone')
            })
         }
      })
   })
}
function plinth(g,y,w,d,c){
   const y1=y+.138
   bevel(g,0,y,0,w,.144,d,tone(c,.843),.028)
   lotusCourse(g,y1,w-.057,d-.042,.192,c)
   bevel(g,0,y+.309,0,w-.391,.339,d-.321,tone(c,.938),.022)
   lotusCourse(g,y+.621,w-.071,d-.069,.174,c,true)
   bevel(g,0,y+.787,0,w,.191,d,c,.031)
   g.detail(()=>{
      for(const s of sides){
         const v=s*(d*.5+.004)
         meander(g,w-.042,y+.024,v,tone(c,.657),.083)
         meander(g,w-.044,y+.818,v,tone(c,.822),.095)
      }
   })
   return y+.973
}
function headpiece(g,y,c){
   const limestone=tone(c,.956),dark=tone(c,.81)
   carve(g,limestone,[[y,.57,.214],[y+.061,.581,.233],[y+.128,.546,.189],
      [y+.544,.537,.178],[y+.796,.407,.166],[y+.859,.227,.133],[y+.897,0,0]],16,.41,.024)
   bevel(g,0,y-.043,0,1.136,.096,.479,tone(c,.934),.022)
   for(const t of [0,PI])g.frame(0,0,t,()=>{
      // Raised crown. Two carved heads meet above the rectangular tablet;
      // the crests turn back over the shoulders of the stele.
      band(g,0,y+.068,.221,.358,.417,c,'stone')
      band(g,0,y+.087,.227,.298,.382,limestone,'stone')
      for(const s of sides){
         const xy=(x,h,z)=>[s*x,y+h,z]
         const spine=[[.369,.093,.163],[.486,.263,.143],[.481,.447,.137],[.433,.643,.128],
            [.317,.775,.104],[.193,.731,.153],[.177,.627,.212],[.078,.562,.239]]
         for(let j=1;j<spine.length;j++)
            g.beam(xy(...spine[j-1]),xy(...spine[j]),j>4?.103:.094,tone(c,.928+.037*g.rand()),7,'stone')
         g.detail(()=>{
            for(let j=2;j<7;j++){
               const [x,h,z]=spine[j]
               roll(g,s*x,y+h,z,.242,.161,.228,tone(limestone,.99))
            }
            roll(g,s*.151,y+.577,.257,.212,.119,.126,c)
            roll(g,s*.059,y+.536,.273,.127,.123,.086,dark)
            roll(g,s*.163,y+.657,.294,.062,.051,.063,c)
            roll(g,s*.167,y+.655,.321,.027,.017,.027,tone(c,.533))
            const horn=t=>xy(.226+.149*t,.636+.213*t,.23-.118*t)
            g.beam(horn(0),horn(.82),.037,c,6,'stone')
            g.beam(horn(.54),xy(.307,.831,.116),.021,c,5,'stone')
            for(let j=0;j<3;j++){
               const h=.18+j*.111
               const p=t=>xy(.32+.052*sin(t*4.6+j),h+.032*cos(t*4.6),.213)
               line(g,p,4,.034,tone(c,.973),'stone')
            }
         })
      }
      meander(g,1.099,y-.031,.248,dark,.068)
      for(let j=0;j<4;j++)line(g,t=>[(j-1.5)*.068+.038*sin(t*5.1),y+.49+.371*t,.211-.108*t],5,.028,c,'stone')
   })
}
function stele(g){
   const c=0xd0c9b8,y=plinth(g,.145,1.777,.923,c)
   bevel(g,0,y-.012,0,1.143,2.437,.396,c,.036)
   headpiece(g,y+2.417,c)
   for(const side of [0,PI])g.frame(0,0,side,()=>{
      const dye=tone(c,.836)
      band(g,0,y+.081,.205,1.017,2.24,tone(c,.949),'stone')
      band(g,0,y+.159,.213,.875,2.038,tone(c,1.047),'stone')
      for(const s of sides)g.detail(()=>{
         const v=t=>[s*(.483+.023*sin(t*47)),y+.096+t*2.187,.222]
         unroll(36,(a,b)=>stroke(g,v(a)[0],v(a)[1],v(b)[0],v(b)[1],.222,.016,dye,'stone'))
         meander(g,.938,y+(s===-1?.067:2.219),.216,dye,.091)
      })
      if(!side)uprightTitle(g,'近春園遺址',0,y+1.222,.213,.304,1.716,0x263e36)
      else g.detail(()=>{
         // Indicate inscriptions using irregular incisions at map scale.
         // No inferred words are added to the reverse.
         for(let j=0;j<12;j++){
            const x=(j-5.5)*.062,n=j>1?29:14+9*j
            for(let k=0;k<n;k++){
               const Y=y+2.086-k*.062
               if(j!==0||k%4!==1)band(g,x,Y,.22,.019+.024*g.rand(),.018+.022*g.rand(),tone(c,.599+g.rand()*.227),'stone')
            }
         }
      })
   })
}
function couplet(g){
   const c=0xb2b1ac
   bevel(g,0,.07,0,1.371,.097,.941,0x978f83,.017)
   bevel(g,0,.155,0,1.284,.397,.876,c,.042)
   bevel(g,0,.538,0,1.351,.162,.927,tone(c,1.087),.019)
   const r=.523,y=.696
   bevel(g,0,y,0,r*2,2.302,.339,c,.015)
   const X=r-.16,Y=y+2.289
   for(const s of sides){
      const d=s*.168
      g.quad([-r,Y,d],[r,Y,d],[X,Y+.179,d],[-X,Y+.179,d],c,'stone')
      g.quad([r*s,Y,-.168],[r*s,Y,.168],[X*s,Y+.179,.168],[X*s,Y+.179,-.168],tone(c,1.069),'stone')
   }
   g.flat(0,Y+.179,0,X*2,.338,tone(c,1.041),0,'stone')
   uprightTitle(g,'八十二载培育英才',.138,y+1.253,.169,.234,1.971,sea)
   uprightTitle(g,'廿一世纪富强中华',-.132,y+1.269,.169,.235,1.968,sea)
   uprightTitle(g,'庆贺清华母校建校八十二周年',.403,y+1.537,.17,.067,1.172,sea)
   uprightTitle(g,'一九二三级毕业生敬祝',-.349,y+.945,.171,.059,.787,sea)
   uprightTitle(g,'一九九三年立',-.434,y+.873,.171,.062,.491,sea)
}


// A pair of quarter-circle stone panels. Real openings carry the green of
// the hillside through the screen, even in a close silhouette against snow.
function screenFace(g,y,s){
   const c=0xbeb8a8,rx=.824,ry=1.091,d=.111
   const upper=t=>[s*(rx*cos(t*H)+.057),y+ry*sin(t*H)]
   const x0=.063
   const face=[[x0*s,y],[s*(rx+.057),y]]
   for(let i=1;i<=11;i++)face.push(upper(i/11))
   const rows=9,dx=.125,dy=.102
   const holes=[]
   for(let m=0;m<rows;m++){
      const yc=.078+dy*m
      for(let i=0;i<6;i++){
         const xc=dx*(i+(m%2?.5:0))+.105
         if(((xc+.039)/rx)**2+((yc+.039)/ry)**2>.912)continue
         const ring=[]
         for(let j=0;j<7;j++){
            const a=tau*j/7
            ring.push([s*(.055+xc+.032*cos(a)),y+yc+.034*sin(a)])
         }
         holes.push(ring)
      }
   }
   const shape=a=>a.map(([x,y])=>new Vector2(x,y))
   const tri=ShapeUtils.triangulateShape(shape(face),holes.map(shape))
   const vs=[face,...holes].flat()
   for(const t of sides)for(const [i,j,k] of tri){
      const A=vs[i],B=vs[j],C=vs[k]
      g.tri([...A,t*d],[...B,t*d],[...C,t*d],tone(c,.966+.064*g.rand()),'stone')
   }
   for(const p of [face,...holes]){
      const color=p===face?c:tone(c,.637)
      for(let j=0;j<p.length;j++){
         const [x,y]=p[j],[u,v]=p[(j+1)%p.length]
         g.quad([x,y,d],[u,v,d],[u,v,-d],[x,y,-d],color,'stone')
      }
   }
   g.detail(()=>{
      for(const t of sides){
         const q=t*(d+.003)
         line(g,a=>[...upper(a),q],13,.061,slate,'stone',7)
         line(g,a=>[s*(.772*cos(a*H)+.062),y+1.032*sin(a*H),q],11,.022,chalk,'stone')
         g.beam([.037*s,y,q],[.037*s,y+ry,q],.052,c,7,'stone')
         g.beam([.067*s,y,q],[.904*s,y,q],.041,tone(c,.883),6,'stone')
         for(const p of holes){
            const [x,Y]=p[0]
            stroke(g,x-.061*s,Y-.017,x-.028*s,Y-.043,q,.008,tone(c,.811),'stone')
            stroke(g,x-.031*s,Y-.043,x+.013*s,Y-.016,q,.008,tone(c,.864),'stone')
         }
      }
   })
}
function pierced(g){
   const c=0xbeb8aa
   const base=.132
   bevel(g,0,base,0,3.062,.083,1.026,slate,.022)
   bevel(g,0,base+.077,0,2.987,.174,.988,tone(c,.941),.018)
   bevel(g,0,base+.211,0,3.019,.045,1.041,tone(c,1.028),.013)
   lotusCourse(g,base+.252,2.924,.979,.252,c)
   bevel(g,0,base+.503,0,2.64,.062,.707,c,.013)
   const y=base+.554
   for(const s of sides){
      const x=.459*s
      bevel(g,x,y,0,.909,.304,.341,c,.017)
      screenFace(g,y+.317,s)
      for(const t of sides){
         g.beam([s*.869,y+.033,t*.121],[s*.878,y+.361,t*.121],.05,c,6,'stone')
         g.beam([s*.048,y+.037,t*.134],[s*.042,y+.371,t*.134],.037,c,6,'stone')
         band(g,x,y+.064,t*.179,.708,.143,tone(c,.712),'stone')
         g.detail(()=>g.frame(x,t*.181,0,()=>meander(g,.682,y+.064,0,tone(c,1.023),.151)))
      }
   }
}
function upright(g){
   const c=0xb79c77
   for(const s of sides)g.frame(.398*s,0,.023*s,()=>{
      const p=(Y,x,z,t=1)=>[Y,x,z,0,0,t]
      carve(g,c,[p(-.114,.389,.673,.872),p(.154,.397,.662,.889),p(1.413,.392,.644),
         p(1.503,.377,.632),p(1.618,.401,.664,.833),p(1.914,.403,.667),
         p(1.982,.384,.647,.817),p(2.091,.408,.674),p(2.291,.387,.643),
         p(2.683+.063*s,.397,.669),p(2.724+.051*s,.367,.631),p(2.743+.052*s,0,0)
      ],16,.128,.008)
      for(const i of sides){
         g.detail(()=>{
            const z=i*.659
            for(let j=0;j<7;j++){
               const x=(j-3)*.109
               g.beam([x-.019,1.951,z],[x+.018,2.066,z],.056,tone(c,.953+.081*g.rand()),7,'stone')
            }
            for(let j=0;j<4;j++)band(g,0,1.469+j*.029,z,.761,.017,tone(c,.742),'stone')
            if(i===1)g.frame(s*.396,0,-s*H,()=>{
               for(let j=0;j<11;j++){
                  const x=(j-5)*.102
                  g.beam([x-.024,1.957,.0],[x+.016,2.066,0],.052,tone(c,.993),7,'stone')
               }
               for(let j=0;j<4;j++)band(g,0,1.464+j*.028,0,1.238,.018,tone(c,.758),'stone')
               for(let j=0;j<11;j++){
                  const x=(j-5)*.103
                  stroke(g,x,1.112,x+.026,1.355+g.rand()*.061,.008,.021,tone(c,.829),'stone')
               }
            })
         })
      }
   })
}
function tortoise(g){
   const c=0xc5b69d,ash=tone(c,.778)
   carve(g,c,[[-.043,1.162,.726],[.113,1.219,.782,0,0,.866],
         [.219,1.185,.768],[.434,1.283,.826],[.643,1.261,.772],
         [.716,1.143,.69],[.724,0,0]],23,.821,.041)
   // The blunt fracture climbs across the shell. Cut a ragged notch from
   // the right side and run the carved scales only along the intact flank.
   const A=(u,v)=>{
      const x=-.11+1.069*cos(u*tau)*cos(v*H),z=.771*sin(u*tau)*cos(v*H)
      const cut=-.024+.033*sin(z*31.97)+.163*sin(z*5.4)-.188*v
      const cliff=sat((x-cut)*16.27)
      const y=.589+.676*sin(v*H)+.079*min(1,v*12)-cliff*(.037+sin(v*H)*.521)
      return [x+.061*cliff,y,z]
   }
   unroll(24,(a,b,i)=>{
      for(let m=1;m<=7;m++){
         const u=(m-1)/7,v=m/7
         const color=tone(c,.923+.114*g.rand())
         if(m<7)g.quad(A(a,u),A(a,v),A(b,v),A(b,u),color,'stone')
         else g.tri(A(a,u),A(a,v),A(b,u),color,'stone')
      }
      g.detail(()=>{
         if(i<6||i>=18)return
         const f=(t,h)=>raise(A(mix(a,b,t),h),.012)
         for(const v of [.136,.277,.631])g.beam(f(.0,v),f(1,v),.017,ash,5,'stone')
         if(i%2===1){
            g.beam(f(.0,.144),f(.0,.281),.013,ash,5,'stone')
            line(g,t=>f(.166,.279+.367*t),4,.014,ash,'stone',4)
            line(g,t=>f(t,.418+.131*sin(t*PI)),4,.012,ash,'stone',4)
         }
      })
   })
   for(const s of sides)g.frame(.684,s*.411,-s*.625,()=>{
      carve(g,c,[[.674,.393,.219],[.753,.396,.199],[.839,.248,.176],[.869,.174,.116],[.881,0,0]],10,.679,.23)
   })
   for(const z of sides)for(const x of sides)g.frame(.71*x,.58*z,z>0?-.334*x:PI+.331*x,()=>{
      roll(g,0,.364,.093,.452,.302,.263,ash)
      roll(g,0,.233,.161,.372,.267,.177,c)
      g.detail(()=>{
         for(let j=-1;j<=1;j++)roll(g,j*.096,.207,.236,.123,.206,.092,c)
      })
   })
   roll(g,-1.177,.371,-.011,.31,.222,.185,c)
}


// Irregular pale paving sits against the old garden walk. Keep the widths
// of the through paths intact where they meet the little viewing courts.
function court(g,p,w=.811,c=0xb9ac97,h=.071){
   g.slab([p],-.084,h+.082,tone(c,.782),'stone')
   flagTiles(g,p,h,w,c,60714)
}
function lamp(g,ctx,x,z,white=0,p=.47){
   turned(g,x,.077,z,[[0,.102],[.051,.121],[.237,.092],[.254,0]],0x49453b,7,'metal')
   g.cyl(x,.328,z,.07,.063,.063,0xf4d39f,7,'lamp')
   light(g,ctx.lights,x,.896,z,p,white)
}
function plots(garden,b,spots,seed){
   const rd=random(seed)
   for(const [x,z,w,d,n=21,k=1,h=1] of spots)for(let j=0;j<n;j++){
      const u=x+w*(rd()-.5),v=z+d*(rd()-.5)
      const [X,Z]=xy(b,u,v)
      const t=h*(.613+.736*rd())
      if(!canGrow(X,Z,.281*t))continue
      if(k===0&&j%2===0)garden.bamboo(rd,X,Z,-.041,t*.763)
      if(k===1&&j%4===0)garden.shrub(rd,X,Z,-.03,t*.889)
      if(k===2&&j%2===1)garden.stone(rd,X,Z,-.074,t)
      garden.herb(rd,X,Z,-.021,t,j%4===1?4+floor(rd()*4):3)
   }
}
function northern(ctx,garden){
   const b=main
   avoid(ctx.skipTree,b,.104,3.711,14.928,21.118,.602)
   avoid(ctx.skipLamp,b,0,0,11.011,8.113,.232)
   if(ctx.skipGrass)avoid(ctx.skipGrass,b,.311,.048,7.947,6.616,.512)
   group(ctx,b,g=>{
      court(g,[[-2.162,-2.138],[-.069,-3.843],[3.972,-.876],[3.967,3.542],
         [2.161,3.774],[-1.226,2.893],[-2.162,1.876]])
      pavers(g,-.124,.123,-.064,3.247,3.429,slate,.816,.42,0)
      stele(g)
      for(const s of sides)lamp(g,ctx,s*1.172,1.186,s>0?1:0,.482)
      bench(g,-2.093,.083,.087,-H,2.064)
      pillarLight(g,ctx.lights,3.127,.016,4.071,3.497,.819,1)
      crag(g,-2.787,-.134,1.864,1.645,1.161,.811,.872,0)
      crag(g,-2.832,-.219,-1.648,1.296,.962,1.237,.769,2)
   },128)
   plots(garden,b,[[-3.74,-.806,1.832,6.26,36,0,1.152],[-2.191,3.019,1.626,1.14,18],
      [-1.366,-3.507,.937,1.63,11],[-1.514,5.652,3.977,3.252,31],[.969,5.241,3.412,2.119,17,2]],82341)
   trunk(ctx.trees,b,6.162,-5.897,10.681,'scholar',1.657,1)
   trunk(ctx.trees,b,-4.413,1.624,8.783,'cedar',.535,2)
   trunk(ctx.trees,b,-4.715,10.283,7.156,'apple',.537,0)
   trunk(ctx.trees,b,6.659,11.613,6.366,'ginkgo',1.041,0)
}
function outcrop(ctx,garden){
   const b=screen
   const hill=(x,z)=>{
      const r=(x+8.117)/18.532,s=(z+10.329+x*.061)/9.078
      const f=sat(1.-r*r-s*s)
      const shape=.279*sin(.522*x+.294*z)+.263*cos(.479*x-.831*z)+.121*cos(1.67*x-1.487*z)
      const tide=.526*cos(.241*x-.317*z)+.074*sin(.641*x+.827*z)
      return -.051+f*(3.731+shape+tide)
   }
   groundMesh(ctx,b,[-27.079,-20.67,11.174,1.922],hill,1.026)
   elevatedPlants(ctx,b,garden,hill,[
      [1.676,-4.174,11.637,'cedar',1.397,0],[-4.78,-5.292,14.216,'plane',2.871,2],
      [-10.266,-6.598,12.171,'cedar',1.499,2],[-7.431,-12.737,12.463,'cedar',2.197,1],
      [5.718,-8.692,13.476,'scholar',1.167,2],[2.941,-13.619,11.359,'plane',1.193,1],
      [-2.931,-10.737,9.783,'apple',.141,2],[-16.935,-7.901,9.358,'ginkgo',1.37,1],
      [-18.961,-12.749,14.832,'plane',2.399,2],[-22.518,-6.672,11.238,'scholar',1.473,1],
      [-14.524,-4.179,8.189,'cedar',1.386,0],[-14.331,-13.281,10.224,'cedar',1.913,2],
      [-11.534,-18.282,8.999,'apple',.128,0],[-2.814,-17.183,11.612,'ginkgo',.176,1]
   ],{radius:29.862,count:786,rate:1.192,seed:17519})
   avoid(ctx.skipTree,b,-.781,1.342,16.311,17.184,.697)
   avoid(ctx.skipLamp,b,.792,1.486,14.531,6.288,.379)
   if(ctx.skipGrass)avoid(ctx.skipGrass,b,.514,.141,14.368,3.756,.361)
   group(ctx,b,g=>{
      court(g,[[-6.84,-.073],[-5.92,-1.361],[3.316,-1.079],[6.961,-.843],[7.981,1.749],[-6.517,1.951]])
      pavers(g,0,.116,.193,4.226,2.13,slate,.691,.487)
      pierced(g)
      bench(g,-4.331,.109,.056,.021,2.649)
      pillarLight(g,ctx.lights,6.479,.088,.913,3.419,.911,1)
      for(const s of sides){
         crag(g,2.592*s,-.183,-.752,1.111,.914,.921,.486*s,0)
         crag(g,1.714*s,-.196,-.949,.913,.762,.616,.512*s,0)
      }
   },119)
   plots(garden,b,[[-2.416,-1.272,1.435,1.621,17,0],[3.338,-.637,1.881,1.321],
      [6.142,-.941,3.643,1.395,21,1,.769],[-6.937,-1.184,3.067,2.366,22]],65917)
}
function broken(ctx,garden){
   const b=relic
   avoid(ctx.skipTree,b,-.116,-1.138,19.763,20.979,.547)
   avoid(ctx.skipLamp,b,-1.217,.011,15.626,16.642,.131)
   if(ctx.skipGrass)avoid(ctx.skipGrass,b,-.163,-.14,16.726,14.306,.297)
   group(ctx,b,g=>{
      // The mapped remains are at a four-way junction. The old stones
      // stand to either side of the diagonal, clear of walking routes.
      const ring=[[-5.112,-.921],[-3.786,-4.017],[-.921,-5.162],[3.126,-4.846],
         [5.282,-2.104],[4.319,2.147],[1.619,4.116],[-2.363,3.314],[-4.734,1.534]]
      court(g,ring,.83,0xb3a593,.123)
      g.frame(-3.336,-1.919,-.431,()=>upright(g))
      g.frame(2.811,-2.826,.362,()=>tortoise(g))
      // Broken dressed stones. Follow the aspect of the granite at the
      // existing shell rather than placing a duplicate of the sculpture.
      for(const [x,z,w,d,h,a] of [[-3.731,-4.901,1.302,.827,.741,.281],
         [3.592,-4.416,1.826,.666,.374,.523],[4.266,-3.687,1.384,.634,.44,.369],
         [-4.716,-2.913,1.047,.718,.786,.372]])g.frame(x,z,a,()=>{
            bevel(g,0,-.031,0,w,h,d,fossil,.083)
            g.box(-.012,h-.031,0,w-.112,.043,d-.098,tone(fossil,.947),.032,'stone')
            g.detail(()=>meander(g,w-.136,h-.197,d*.5+.008,tone(fossil,.676),.097))
      })
      bench(g,-3.928,.142,.815,-.871,2.053)
      lamp(g,ctx,-2.278,-.479,1,.612)
      lamp(g,ctx,2.196,-1.836,0,.481)
      pillarLight(g,ctx.lights,5.682,.01,1.76,3.832,1.016)
   },111)
   plots(garden,b,[[-3.142,-5.641,1.412,1.216,17,1,.994],[3.814,-5.278,4.484,1.278,33,1,.81],
      [5.748,-2.193,1.326,4.139,31,2,.621],[-5.51,-1.262,1.248,5.329,19,1,.883]],87642)
}
function inscription(ctx,garden){
   const b=alumni
   avoid(ctx.skipTree,b,-.551,6.679,11.851,24.886,.874)
   avoid(ctx.skipLamp,b,-.27,2.745,13.451,7.274,.281)
   if(ctx.skipGrass)avoid(ctx.skipGrass,b,.113,1.561,8.274,6.839,.407)
   group(ctx,b,g=>{
      court(g,[[-2.097,-1.344],[1.982,-1.288],[2.217,4.446],[-2.183,4.056]],.703,slate,.059)
      pavers(g,.061,.103,.588,3.573,3.377,slate,.381,.484,.034)
      couplet(g)
      lamp(g,ctx,-1.461,.834,1,.392)
      pillarLight(g,ctx.lights,-3.028,.013,3.032,3.294,.69,1)
      bench(g,2.151,.014,.799,H,2.281)
   },113)
   plots(garden,b,[[1.313,-2.288,6.388,1.472,23,1,.914],[-2.554,.472,1.387,3.941,29,0,.753],
      [3.42,1.518,1.973,4.382,34,1,.973],[-1.231,-2.611,4.646,1.177,27,2]],54417)
   trunk(ctx.trees,b,.878,-6.433,12.013,'willow',1.879,1)
   trunk(ctx.trees,b,-5.257,-3.129,11.813,'plane',1.889,0)
   trunk(ctx.trees,b,4.972,1.727,7.483,'apple',1.981,2)
}
export function relics(ctx,garden){
   northern(ctx,garden)
   outcrop(ctx,garden)
   broken(ctx,garden)
   inscription(ctx,garden)
}

