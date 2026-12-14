// Two fixed granite monuments. The carving is intentionally broad enough
// to read against moving shade. See the stone figures on the university's
// sculpture page, plus the side and base views in the research notes.
import {random} from '../geometry.js'
import {tau,H,col as F,sides,tone,glaze,pick,mix,sat,lerp,raise,xy,pt,avoid,group,trunk,along,unroll,
   bevel,turned,band,stroke,strip,line,light,pavers,hedge} from './lotusCraft.js'
import {groundMesh,elevatedPlants,flagTiles} from './lotusTerrain.js'
import {crag} from './lotusKarst.js'
import {canGrow} from './lotusBanks.js'
import {bench,pillarLight} from './lotusProps.js'
const {cos,sin,abs,max,min,round,floor,sqrt,hypot,sign,PI}=Math
const Kong={x:-479,z:113.86,a:-.192,i:97564078},Wu={x:-583.07,z:89.55,a:-.947,i:97564079}
const pearl=0xe0d7c7,pink=0xd5b499,basalt=0x494849,ink=0x235041
// Convert a normal sign into an inlay in the front step. The sign atlas
// remains shared with all vertical inscriptions in the campus.
export function topTitle(g,text,x,y,z,w,h,dye){
   const buf=g.buf.get('sign',g.useDetail),from=buf.pos.length
   const middle=g.p([x,y,z])
   g.sign(text,x,y,z,w,h,dye)
   for(let i=from;i<buf.pos.length;i+=3){
      const u=(buf.pos.data[i]-middle[0])*g.c+(buf.pos.data[i+2]-middle[2])*g.s
      const v=y-buf.pos.data[i+1]
      buf.pos.data[i]=middle[0]+u*g.c-v*g.s
      buf.pos.data[i+1]=y
      buf.pos.data[i+2]=middle[2]+u*g.s+v*g.c
      buf.n.data[i]=buf.n.data[i+2]=0;buf.n.data[i+1]=127
   }
}
export function uprightTitle(g,name,x,y,z,w,h,c){
   if(!g.buf.signs)return
   const letters=[...name],n=letters.length,step=h/n,size=min(w,.961*step)
   const uv=g.buf.get('sign',g.useDetail).uv
   // CJK em widths are equal. Pack up to four glyphs per atlas row, then
   // reuse subsections of the row on a succession of square inlaid faces.
   for(let j=0;j<n;j+=4){
      const word=letters.slice(j,j+4).join(''),count=[...word].length
      for(let i=0;i<count;i++){
         const first=uv.length
         g.sign(word,x,y+step*(n-1-2*(j+i))*.5,z,size,size,c)
         const l=uv[first],r=uv[first+2],margin=(r-l)*.0229,d=(r-l-2*margin)/count
         uv[first]=uv[first+6]=l+margin+i*d
         uv[first+2]=uv[first+4]=l+margin+(i+1)*d
      }
   }
}
export function carve(g,c,levels,n=12,shape=.869,flute=0){
   const q=t=>sign(t)*abs(t)**shape
   const pts=levels.map(([y,w,d,x=0,z=0,s=1],j)=>Array.from({length:n},(_,i)=>{
      const a=tau*(i+.031*sin(j*.391))/n
      const r=1+flute*(.347*cos(5*a+.639*y)+.477*sin(8*a)+.243*cos(11*a+.481*y))
      return [x+w*q(cos(a))*r,y+flute*d*.294*sin(a*3+j*.213),z+d*q(sin(a))*r]
   }))
   for(let k=1;k<levels.length;k++){
      const p=pts[k-1],m=pts[k]
      const c1=levels[k][5]??1
      for(let j=0;j<n;j++){
         const a=(j+1)%n,L=tone(c,c1*(.988+.022*g.rand()))
         if(levels[k][1]===0)g.tri(p[j],m[a],p[a],L,'stone')
         else if(levels[k-1][1]===0)g.tri(p[j],m[j],m[a],L,'stone')
         else g.quad(p[j],m[j],m[a],p[a],L,'stone')
      }
   }
}
function knot(g,x,y,z,w,h,d,c,n=8){
   carve(g,c,[[y-h,0,0,x,z],[y-h*.487,w*.904,d*.87,x,z,.937],[y+h*.228,w,d,x,z],
      [y+h*.789,w*.694,d*.613,x,z,1.016],[y+h,0,0,x,z]],n,.9)
}
function visage(g,c,y,bust=false){
   const k=bust?1.146:1.,dye=tone(c,.726)
   const rows=[
     [-.247,.062,.089,0,.037,.864],[-.187,.123,.141,0,.018,.916],[-.083,.168,.158,0,.012,.977],
     [.064,.173,.161,0,.004,1.008],[.159,.151,.149,0,-.014,1.021],[.219,.116,.112,0,-.024,1.037],[.251,0,0,0,-.02]
   ]
   carve(g,c,rows.map(([h,w,d,x,z,t])=>[y+h*k,w*k,d*k,x,z*k,t]),12,.826)
   if(bust){
      const hair=tone(c,.795)
      carve(g,hair,[[y+.149,.166,.162,-.002,-.02],[y+.201,.186,.161,-.007,-.021],
         [y+.263,.122,.138,-.022,-.024],[y+.314,.0,.0,-.036,-.023]],11,.779,.054)
      g.detail(()=>{
         for(let j=0;j<6;j++){
            const a=j/6-1.
            g.beam([a*.189,y+.162,.14],[a*.137+.051,y+.256,.076],.018,tone(c,.838),5,'stone')
         }
      })
   }else{
      knot(g,-.017,y+.238,-.114,.122,.113,.131,tone(c,.913),10)
      g.cyl(-.017,y+.261,-.107,.128,.121,.028,tone(c,.879),10,'stone')
      // The beard narrows sharply toward the chest.
      carve(g,c,[[y-.607,.029,.031,.013,.262,.883],[y-.462,.091,.064,0,.237,.937],
         [y-.238,.114,.089,.0,.151,.994],[y-.123,.099,.031,0,.148,1.013]],12,.744,.14)
      g.detail(()=>{
         for(let j=-2;j<=2;j++){
            const X=j*.032
            g.beam([X,y-.22,.226-.01*abs(j)],[X*.389+.009,y-.536,.291],.009,tone(c,.846),4,'stone')
         }
      })
   }
   for(const s of sides){
      knot(g,s*.169*k,y-.043*k,-.006,.024*k,.071*k,.037*k,tone(c,.966),7)
      g.detail(()=>{
         const t=sin(s*.16)
         const v=.145*k
         g.beam([s*.022*k,y+.047*k,v+.019*k],[s*.114*k,y+.066*k,v-.009*k],.024*k,tone(c,.927),6,'stone')
         g.beam([s*.031*k,y+.011*k,v+.016*k],[s*.112*k,y+.019*k,v-.007*k],.011*k,dye,5,'stone')
         if(!bust){
            g.beam([s*.013,y-.079,.177],[s*.11,y-.135,.142],.019,tone(c,.836),6,'stone')
            g.beam([s*.035,y+.069,.152],[s*.133,y+.067,.112],.016,tone(c,.898),5,'stone')
         }else{
            const loop=t=>[(.078+.061*cos(t*tau))*s*k,y+.008+.047*sin(t*tau),k*(.171-.021*cos(t*tau))]
            line(g,loop,9,.006,tone(c,.68),'stone',4)
            g.beam([s*.13*k,y+.022,.176],[s*.18*k,y+.011,.01],.006,dye,4,'stone')
         }
      })
   }
   g.detail(()=>{
      carve(g,c,[[y-.069*k,.041,.039,0,.162*k],[y-.019*k,.031,.04,0,.161*k],
         [y+.083*k,.011,.008,0,.147*k]],7)
      const arc=t=>[(2*t-1)*.081*k,y+k*(-.131+(bust?.025:.009)*(2*t-1)**2),k*(.179-.018*abs(2*t-1))]
      line(g,arc,7,.008,dye,'stone',4)
   })
}
function sage(g,y){
   // The long robe and the two hanging sleeves form three overlapping,
   // fluted silhouettes. The collar is crossed, the hands joined in front.
   const c=pearl
   carve(g,c,[[y,.567,.426],[y+.101,.557,.419,0,0,.906],[y+.297,.481,.356],
      [y+.873,.398,.317],[y+1.257,.364,.311],[y+1.696,.418,.258],
      [y+2.012,.414,.246],[y+2.173,.319,.194],[y+2.26,.173,.172],[y+2.421,.129,.157,0,0,.94]],21,.793,.106)
   for(const s of sides){
      const row=(v,w,d,x,z,k)=>[y+v,w,d,s*x,z,k]
      carve(g,c,[row(.627,.033,.074,.364,.31,.897),row(.742,.103,.139,.386,.274),
         row(1.123,.128,.217,.37,.21,.937),row(1.489,.176,.283,.34,.207),
         row(1.843,.191,.276,.352,.151),row(2.114,.137,.186,.28,.003),row(2.151,.049,.058,.263,0)],
         15,.671,.097)
      carve(g,c,[row(1.218,.053,.049,.258,.441,.882),row(1.331,.124,.097,.243,.438),
         row(1.863,.099,.112,.217,.458),row(1.947,.091,.102,.188,.443),row(2.064,.046,.067,.193,.391)],10,.648,.113)
      g.beam([s*.192,y+2.14,.131],[-s*.136,y+1.741,.362],.066,tone(c,.974),7,'stone')
      g.detail(()=>{
         for(let j=0;j<3;j++){
            const x=(.228+.058*j)*s
            const p=t=>[x+.078*s*cos(t*3.173+j*.633),y+.781+t*(.668+j*.083),.37+.111*t-.012*j]
            line(g,p,5,.027,tone(c,.945),'stone',5)
         }
         const z=s>0?.599:.557
         knot(g,s*.063,y+1.891,z,.129,.106,.057,c,8)
         for(let j=0;j<4;j++){
            const h=y+1.752+j*.037
            g.beam([s*.182,h,z],[-s*.109,h+.156,z+.069],.021,c,6,'stone')
            g.beam([s*.187,h+.019,z],[-s*.106,h+.174,z+.073],.006,tone(c,.796),5,'stone')
         }
      })
   }
   const A=[-.179,y+.319,.379],B=[.179,y+.319,.379],C=[.149,y+1.737,.341],D=[-.149,y+1.737,.341]
   g.quad(A,B,C,D,tone(c,.951),'stone')
   g.detail(()=>{
      for(let j=0;j<9;j++)band(g,(j-4)*.034,y+.32,.384,.011,.261,tone(c,.847),'stone')
      for(const j of [0,1,2])band(g,0,y+.599+.047*j,.382,.354,.012,tone(c,.919),'stone')
      const silk=tone(c,.878)
      // Broad vertical bands and the circular bird-and-waves pattern on
      // the middle panel. Shallow strokes do not cast detached shadows.
      const draw=(f,n,d)=>{
         let [x,h]=f(0)
         for(let j=1;j<=n;j++){
            const [X,Y]=f(j/n)
            const p=t=>.383-(t-.321)*.0268,dx=X-x,dy=Y-h
            const l=.5*d/(hypot(dx,dy)||1),u=-dy*l,v=dx*l
            g.quad([x+u,y+h+v,p(h)],[x-u,y+h-v,p(h)],[X-u,y+Y-v,p(Y)],[X+u,y+Y+v,p(Y)],silk,'stone')
            x=X;h=Y
         }
      }
      for(const j of sides)for(const x of [.131,.147])draw(t=>[j*(x-.016*t),.583+t*1.123],1,.008)
      for(const j of [0,1,2]){
         const Y=.719+j*.028
         draw(t=>[(2*t-1)*.123,Y],1,.009)
         draw(t=>[.092*cos(t*tau),1.103+.107*sin(t*tau)-.018*j],13,.011)
         draw(t=>[(2*t-1)*.112,.803+t*.101+.057*sin(t*PI+j*.51)],8,.01)
      }
      for(const s of sides){
         draw(t=>[s*.101*(.151+sin(t*2.411)),1.427+.102*t],6,.009)
         draw(t=>[s*.114*t,1.457-.069*sin(t*PI)],7,.011)
         draw(t=>[s*(.017+.085*t),1.243+.071*t],2,.011)
      }
      for(const j of [0,1,2,3])draw(t=>[.03*j-.045+.021*sin(4*t),1.047+.131*t],4,.009)
      for(const y of [1.197,1.351,1.564,1.621])draw(t=>[(2*t-1)*.115,y],1,.011)
      for(let j=-2;j<=2;j++){
         const x=j*.158
         g.beam([x,y+.046,.412-.017*abs(j)],[x*.684,y+.612,.318],.024,tone(c,.865),5,'stone')
      }
   })
   g.frame(0,.044,.047,()=>visage(g,c,y+2.412))
}
function scholar(g,y){
   // Rose-coloured granite. The left edge of the long gown descends over
   // the plinth. The right elbow tucks behind the left sleeve.
   const c=pink
   carve(g,c,[[y-.041,.493,.361],[y+.167,.463,.339,0,0,.948],
      [y+.431,.389,.302,0,0,1.02],[y+.807,.347,.235],[y+.979,.303,.193],[y+1.037,.247,.18],
      [y+1.079,.142,.138],[y+1.223,.107,.126,0,.027]],17,.728,.044)
   const la=tone(c,.931)
   const L=t=>[-.476+t*.099,y-.523+t*.734,.418-t*.011]
   const R=t=>[-.098-.076*sin(t*PI*1.212)+t*.047,y-.558+t*.743,.439-.029*t]
   const Q=t=>lerp(L(t),R(t),.221)
   strip(g,L,Q,6,la,'stone')
   strip(g,Q,R,6,tone(c,.99),'stone')
   line(g,L,5,.043,c,'stone',6)
   line(g,Q,6,.03,tone(c,.897),'stone',6)
   line(g,R,7,.041,c,'stone',6)
   g.beam(L(0),R(0),.038,tone(c,.863),6,'stone')
   g.detail(()=>{
      // Raised edge of the mandarin collar, seam and frog button.
      g.cyl(0,y+1.022,0,.174,.16,.11,c,11,'stone')
      g.cyl(0,y+1.103,0,.172,.173,.019,la,11,'stone')
      g.beam([0,y+1.137,.172],[-.231,y+.776,.231],.014,la,5,'stone')
      g.beam([0,y+1.083,.177],[-.076,y+1.063,.172],.012,la,6,'stone')
      knot(g,-.057,y+1.073,.171,.022,.021,.022,c,7)
   })
   for(const s of sides){
      const Z=s>0?.384:.311
      const Y=y+(s>0?.439:.529)
      const point=(t,w,d,x,z)=>[Y+t,w,d,s*x,z]
      carve(g,c,[point(-.074,.077,.079,.334,.108),point(-.017,.126,.134,.339,.171),
         point(.129,.109,.181,.337,.132),point(.337,.097,.141,.291,.052),point(.477,.059,.089,.231,.041)],13,.721,.079)
      const p=[s*.324,Y+.019,.202],m=[s*.191,Y+.073,Z],q=[-s*.221,Y+.147,Z-.018]
      g.beam(p,m,.127,c,10,'stone')
      g.beam(m,q,.127,c,10,'stone')
      g.beam(lerp(m,q,.873),q,.136,tone(c,.918),9,'stone')
      knot(g,s*.183,Y+.071,Z,.114,.119,.114,c,9)
      knot(g,-s*.254,Y+.144,Z-.014,.12,.097,.091,tone(c,1.026),8)
      if(s>0)g.detail(()=>{
         for(let j=0;j<4;j++)g.beam([-s*.216,Y+.094+j*.026,Z+.065],[-s*.312,Y+.122+j*.026,Z+.049],.018,c,5,'stone')
      })
   }
   g.frame(0,.039,-.373,()=>visage(g,c,y+1.259,true))
}

function platform(g,ctx,k){
   if(k){
      bevel(g,0,.019,.191,2.179,.185,2.221,basalt,.031)
      bevel(g,0,.183,0,1.584,.514,1.278,0x454644,.014)
      bevel(g,0,.692,0,1.604,.041,1.293,0x696965,.014)
      topTitle(g,'孔 子',0,.216,.941,.897,.373,F.gilt)
      sage(g,.727)
      // Low rectangular hedge above a dark stone curb.
      for(const s of sides){
         bevel(g,s*1.524,-.021,.077,.543,.157,3.481,0x969181,.018)
         hedge(g,s*1.525,.119,.077,.459,.211,3.414,0x4b673d)
         bevel(g,0,-.021,.096+1.498*s,2.927,.164,.444,0x938a77,.023)
         if(s<0)hedge(g,0,.132,-1.402,2.978,.223,.439,0x577039)
         else for(const j of sides)hedge(g,j*1.052,.132,1.594,.961,.221,.437,0x577039)
      }
   }else{
      const Y=1.352,w=1.026,D=.777
      bevel(g,0,.069,0,w,Y-.093,D,pink,.013)
      bevel(g,0,Y-.04,0,w-.019,.05,D-.009,tone(pink,.911),.009)
      band(g,.278,.437,.409,.216,.641,tone(pink,.871),'stone')
      band(g,.279,.446,.414,.202,.626,tone(pink,1.036),'stone')
      uprightTitle(g,'吴晗',.273,.929,.418,.126,.243,ink)
      uprightTitle(g,'一九〇九',.272,.784,.42,.048,.161,ink)
      uprightTitle(g,'一九六九',.273,.551,.419,.048,.163,ink)
      band(g,.273,.648,.427,.009,.031,ink)
      scholar(g,Y)
      for(const j of sides){
         const x=.838*j
         bevel(g,x,.052,-.221,.641,.119,2.464,0x938d7e,.017)
      }
      pavers(g,0,.066,0,2.028,1.569,0xaba290,.693,.721)
   }
   for(const s of sides){
      const u=(k?1.789:1.286)*s,v=k?1.831:1.076
      g.cyl(u,.073,v,.102,.083,.16,0x645a47,7,'metal')
      g.cyl(u,.224,v,.061,.077,.065,0xc9c4a2,7,'lamp')
      light(g,ctx.lights,u,.929,v,.571,s<0?1:0)
   }
}
function paths(g,ctx,k){
   const min=k?-2.528:-1.538,z=k?5.141:3.641,w=k?3.503:2.47
   const ring=[[-w,min+.496],[-w+.477,min],[w-.419,min],[w,min+.491],[w,z-.651],[w*.594,z],[-w*.588,z],[-w,z-.642]]
   g.extrude([ring],-.094,.177,F.ash,'stone',F.ash,'stone')
   flagTiles(g,ring,.082,k?.716:.692,0xb1a895,k?46612:623632)
   const inset=k?1.917:1.421
   for(const s of sides){
      pavers(g,s*(inset+.449),.108,-.057,.878,inset*2.391,F.putty,.484,.722,.5)
   }
   const spur=k?
      [[[-1.192,z-.129],[.421,z-.121],[1.615,7.882],[.056,8.461]],
       [[.056,8.461],[1.615,7.882],[3.854,13.856],[2.127,13.718]]]:
      [[[-.851,z-.036],[.826,z-.036],[.832,5.894],[-.833,6.466]]]
   for(const panel of spur){
      g.slab([panel],-.026,.088,0x857764,'stone')
      flagTiles(g,panel,.066,.756,0xb3aa94)
   }
   if(k){
      // Short side path to the original garden walk.
      along(g,[-3.39,1.691],[-13.772,1.199],L=>pavers(g,0,.063,0,L+.087,1.551,0xb7ac96,.79,.586))
      bench(g,-2.971,.117,-.711,-H,1.926)
      pillarLight(g,ctx.lights,3.619,.012,3.513,3.174,.697,1)
   }else{
      pillarLight(g,ctx.lights,-2.832,.005,1.759,2.681,.693)
      bench(g,-2.742,.021,-1.939,-.445,2.317)
   }
}
function mound(b,k){
   return (x,z)=>{
      const W=k?10.457:6.517,D=k?8.914:4.814
      const t=sat(1-(x/W)**2-((z+D+(k?2.823:2.039))/D)**2)
      const n=sin(1.036*x+z*.627)+.687*cos(x*.763-z*.916)
      const ridge=(k?2.269:1.571)+n*.254
      return -.074+t*ridge
   }
}
function backgrounds(ctx,garden,b,k){
   const hill=mound(b,k)
   const ext=k?[-10.83,-21.341,10.897,-2.512]:[-6.883,-12.386,6.861,-1.617]
   groundMesh(ctx,b,ext,hill,.732)
   const stock=k?[
      [-5.827,-7.545,12.176,'scholar'],[4.852,-5.067,11.827,'cedar'],
      [1.985,-11.734,13.134,'plane'],[-4.831,-15.161,9.784,'cedar'],
      [7.037,-12.889,10.617,'ginkgo']
   ]:[
      [-4.293,-6.619,12.033,'cedar'],[1.457,-6.812,8.784,'cedar'],[3.984,-4.714,10.693,'scholar']
   ]
   elevatedPlants(ctx,b,garden,hill,stock,{radius:k?20.5:13.144,count:k?338:173,rate:1.229})
   const rd=random(k?51237:314219)
   for(let i=0;i<(k?29:21);i++){
      const x=5.811*(rd()-.5)+sin(i*.041),z=(k?-3.021:-1.883)-rd()*1.741
      const [X,Z]=xy(b,x,z)
      const y=max(.013,hill(x,z))-.079
      garden.bamboo(rd,X,Z,y,.618+.467*rd())
      garden.herb(rd,X,Z,y+.097,.857+.338*rd(),3)
   }
   const west=k?[-6.841,4.243,7.671,'apple',1.871,2]:[-5.268,.241,10.087,'ginkgo',1.828,2]
   const east=k?[6.492,2.961,10.876,'plane',.887,0]:[5.371,1.717,7.293,'apple',1.271,2]
   for(const a of [west,east])trunk(ctx.trees,b,...a)
   if(k)for(const s of sides)for(let i=0;i<11;i++){
      const p=.321*(i-5),q=s*1.523
      const [X,Z]=xy(b,q,p+.109)
      garden.shrub(rd,X,Z,.126,.464+.117*rd(),2)
      const [u,v]=xy(b,p,q+.096)
      if(s<0||abs(p)>.614)garden.shrub(rd,u,v,.124,.439+.121*rd(),2)
   }
   const clear=k?3.887:2.864
   for(const s of sides)for(let i=0;i<61;i++){
      const x=s*(clear+rd()*2.813)
      const z=mix(-2.417,k?6.423:4.416,rd())
      if(k&&s===-1&&abs(z-1.657)<1.17)continue
      const [X,Z]=xy(b,x,z)
      if(!canGrow(X,Z,.273))continue
      const a=.611+.511*rd()
      if(i%3===0)garden.shrub(rd,X,Z,-.058,a)
      if(i%4===0)garden.stone(rd,X,Z,-.031,a)
      garden.herb(rd,X,Z,.017,a,rd()<.594?3:4+floor(rd()*4))
   }
   for(const s of sides)for(let j=0;j<(k?21:9);j++){
      const t=rd(),z=k?5.466+t*7.739:3.854+t*1.991
      const x=(k?-.164+(z-5.2)*.376:0)+s*(1.136+rd()*1.214)
      const [X,Z]=xy(b,x,z)
      if(!canGrow(X,Z,.331))continue
      const h=.417+rd()*.417
      garden.herb(rd,X,Z,.034,h,j%5===1?6:3)
      if(j%6===0)garden.shrub(rd,X,Z,-.014,h*.746,k?2:1)
   }
   for(let i=0;i<13;i++){
      const x=(rd()<.5?1:-1)*(1.973-rd()*.386)*(k?1.301:.858)
      const z=.816+rd()*2.156
      const [u,v]=xy(b,x,z)
      garden.leaf(rd,u,v,.121,.573+.294*rd())
   }
}
export function statues(ctx,garden){
   for(const b of [Kong,Wu]){
      const k=b.i===Kong.i
      avoid(ctx.skipTree,b,0,4.173,k?14.621:10.744,k?25.661:15.978,.673)
      avoid(ctx.skipLamp,b,0,1.093,k?9.736:7.65,9.849,.17)
      if(ctx.skipGrass){
         avoid(ctx.skipGrass,b,0,1.676,k?11.482:8.019,11.459,.336)
         if(k){
            avoid(ctx.skipGrass,b,-8.993,1.438,11.037,2.447,.591)
            avoid(ctx.skipGrass,b,1.849,9.386,7.163,11.679,.359)
         }
      }
      group(ctx,b,g=>{
         paths(g,ctx,k)
         platform(g,ctx,k)
         for(const s of sides){
            crag(g,s*(k?3.416:2.137),-.151,k?-2.628:-1.52,1.616,1.36,.823,s*.091,0)
            crag(g,s*(k?4.334:3.614),-.241,k?-2.039:-1.887,1.477,.982,1.396,s*.374,2)
         }
      },121)
      backgrounds(ctx,garden,b,k)
   }
}

