// Café on the southern island path. The cream diamond fence, offset
// parasols and Virginia creeper are as important as the roof in this view.
import buildings from '../data/buildings.json'
import {smooth} from '../environment.js'
import {random,Builder,Collection} from '../geometry.js'
import {tau,H,col as F,sides,pick,mix,sat,lerp,raise,tone,glaze,xy,pt,trunk,light,avoid,group,unroll,
    line,strip,band,stroke,bevel,turned,course,ridge,baluster,plaque,pavers,lantern} from './lotusCraft.js'
import {Draw,brush,polar,up,add,unit} from './lotusBotany.js'
import {pillarLight,rubbish,book,flask,bag} from './lotusProps.js'
import {canGrow} from './lotusBanks.js'
const {sin,cos,min,max,round,floor,ceil,abs,hypot,sqrt,PI,pow,atan2}=Math
const b=buildings[637],deck=.229
const tea=0x94523b,wine=0x713a2b,teak=0x8e5438,jade=0x377b64,gold=0xdbaa65,twig=0x52382d,black=0x353534,clay=0x787066
const ink=0x233850,screen=0x466763,plaster=0xe7dac0,brick=0x8b8376,iron=0x46423d,bone=0xe4dbc5
const W=7.282,C=-1.093,D=4.061,E=3.698,T=1.573
const wallX=6.609,wallZ=2.127,wing=5.27,wingW=W-wing,wingWall=3.582,wingCornice=4.233
const gable=t=>E+T*(.613*t+.387*t*t)
const grey=t=>glaze(0x76776f,0x838277,t)
const center=.713
function hip(g){
   // The side rooms turn their roof ridges toward the deck. The inner
   // valleys begin where the raked eaves of the two runs meet.
   for(const s of sides){
      g.frame(0,C,s<0?PI:0,()=>{
         const roof=(u,v)=>[(u-.5)*2*W,gable(v)+.153*abs(2*u-1)**12*(1.-v),D*(1.-v)]
         course(g,roof,W*2,hypot(D,T),grey(s<0?.317:.642),{step:.25,flare:.358})
         for(const a of sides)ridge(g,t=>raise(roof(a<0?0:1,t),.066),10,.094,0x8e8373)
         g.box(0,E-.333,D-.744,wallX*2,.379,.27,teak,0,'wood')
         g.detail(()=>unroll(25,(a,b)=>{
            const x=(a+b-1)*W
            g.beam([x,E-.147,D],[x,E-.069,D-1.197],.062,tea,5,'wood')
         }))
      })
   }
   const crown=(t,y)=>[W*(2*t-1),E+T+y+.173*(2*t-1)**16,C]
   line(g,t=>crown(t,.028),20,.147,0x776f61,'roof',8)
   line(g,t=>crown(t,.152),20,.082,0x9e9284,'roof',7)
   for(const s of sides)g.frame(wing*s,0,0,()=>{
      const V=v=>gable(v*wingW/D)+.061
      for(const k of sides){
         const roof=(u,v)=>{
            const join=C+D-wingW*v-.129
            const z=mix(wingCornice,join,u)
            return [k*wingW*(1.-v),V(v)+(.141*(1-v)+.049*v)*(1-u)**4,z]
         }
         course(g,roof,wingCornice-C-D+.74*wingW,wingW,grey(k<0?.368:.719),{step:.229,flare:.394})
         ridge(g,t=>raise(roof(0,t),.059),5,.084,0x8a7e75)
         g.detail(()=>{
            for(const u of [.227,.603]){
               const p=roof(u,0),q=roof(u,.631)
               g.beam(raise(p,-.141),raise(q,-.231),.079,wine,7,'wood')
            }
            const f=t=>raise(roof(0,t),-.183)
            line(g,f,7,.104,tea,'wood',6)
         })
         const pt=t=>[k*wingW*(1-t),V(t)-.027,wingWall+.123]
         strip(g,t=>[k*wingW*(1-t),E-.18,wingWall+.123],pt,6,tea,'wood')
         g.tri([0,E+.438,wingWall+.132],[k*1.226,E-.049,wingWall+.132],[0,E-.048,wingWall+.132],wine,'wood')
      }
      g.beam([0,V(1)+.092,wingCornice+.134],[0,V(1)+.037,C+D-wingW-.094],.116,0x71695f,7,'roof')
      // Each exterior gable carries a sloped grey-brick parapet.
      g.frame(s*(wallX-wing),C,-s*H,()=>{
         for(const k of sides){
            const f=t=>[k*D*(1.-t),gable(t)+.059,.049]
            strip(g,t=>[k*D*(1.-t),E-.281,.049],f,8,brick,'brick')
            line(g,t=>raise(f(t),.008),8,.081,0xa39681,'stone',6)
         }
      })
   })
}
function screenBand(g,x,y,z,w,h){
   const n=max(1,round(w/.44)),u=w/n
   band(g,x,y,z,w,h,0x263836,'darkglass')
   g.detail(()=>{
      band(g,x,y+.017,z+.007,w,.024,0x599172)
      band(g,x,y+h-.051,z+.007,w,.024,0x599172)
      for(let i=0;i<n;i++){
         const X=x+u*(i-(n-1)*.5)
         band(g,X-.472*u,y,z+.009,.036,h,jade,'wood')
         band(g,X,y+.437*h,z+.011,u,.039,0x4b9476,'wood')
         const a=i%2===0?.048:.458
         band(g,X+.193*u,y+a*h,z+.008,.033,h*.491,0x579167,'wood')
         band(g,X-.258*u,y+(.931-a-.449)*h,z+.009,.033,h*.483,0x548d68,'wood')
      }
   })
}
function casement(g,x,z,w,a,blind,tall=true,back=false){
   g.frame(x,z,a,()=>{
      const y=deck+.076,shade=0x34443c
      const col=blind?0xb68856:pick(g.rand,[0x6d8477,0x658278,0x97856f,0x8a8d72])
      const h=tall?.564:.913,H=E-.772-h-y
      g.box(0,y-.096,0,w,h+.094,.171,teak,0,'wood')
      g.box(0,y+h,-.021,w,H+.481,.082,col,0,back?'darkglass':'glass')
      g.box(0,y+h+H+.262,.035,w,.391,.224,tea,0,'wood')
      g.box(0,y+h-.033,.087,w+.123,.112,.196,wine,0,'wood')
      g.box(0,y+h+H,.086,w,.1,.153,wine,0,'wood')
      const n=max(1,round(w/1.728))
      for(let i=0;i<=n;i++){
         const X=(i/n-.5)*w
         g.box(X,y-.031,.073,.127,E-.317,.164,teak,0,'wood')
         g.detail(()=>{
            const q=i===n?-.273:.273
            const Z=.168,c=E-.804
            g.tri([X,c,Z],[X+q,c,Z],[X,c-.222,Z],F.azure,'wood')
            stroke(g,X,c-.211,X+q,c-.008,Z+.004,.027,F.mint)
            g.box(X,E-.275,.189,.231,.231,.284,0x327991,0,'wood')
            band(g,X,E-.221,.336,.134,.031,F.gilt)
         })
         if(i===n)continue
         const u=w/n,m=X+u*.5
         screenBand(g,m,y+.081,.089,u-.086,h-.112)
         screenBand(g,m,E-.783,.157,u-.108,.326)
         if(tall)g.detail(()=>{
            band(g,m,y+h+.141,.058,u-.122,.026,0x736553,'wood')
            for(let k=0;k<2;k++){
               const n=k===0?-.274:.358
               band(g,m+u*n,y+h+.067,.062,.017,H-.027,0x82664e,'wood')
               band(g,m+u*n+.023,y+h+.466,.065,.013,H*.466,0x967f59,'wood')
            }
         })
         if(blind&&i%2===0)g.detail(()=>{
            const size=H*(.478+.268*g.rand()),end=E-.845-size
            band(g,m,end,.036,u-.173,size,0xac835e,'wood')
            g.box(m,end,.039,u-.164,.046,.03,teak,0,'wood')
            g.fine(()=>{for(let j=1;j<size/.067;j++)band(g,m,end+.067*j,.046,u-.187,.012,0x876343)})
         })
      }
      g.detail(()=>{
         unroll(max(1,round(w/1.326)),(a,b)=>{
            const X=(a+b-1)*w*.5
            g.box(X,E-.454,.122,.254,.243,.201,F.ox,0,'wood')
            g.box(X,E-.278,.133,.458,.116,.282,0x2a6d75,0,'wood')
            g.box(X,E-.167,.167,.342,.108,.359,F.azure,0,'wood')
            band(g,X,E-.377,.227,.163,.052,F.gilt)
            band(g,X,E-.246,.281,.345,.044,F.mint)
         })
      })
   })
}
function door(g,ctx){
   const Z=wallZ,w=.868,Y=deck+.039
   g.frame(center,Z,0,()=>{
      const h=2.691
      for(const s of sides){
         const x=s*(w+.011)
         g.box(x,Y,0,.114,h,.23,wine,0,'wood')
         lantern(g,ctx.lights,s*1.259,Y+2.295,.387,.447,.159,.414,iron)
         g.beam([s*1.259,E-.177,-.064],[s*1.259,Y+2.908,.387],.033,iron,6,'metal')
      }
      g.box(0,Y+h,0,w*2+.224,.722,.172,tea,0,'wood')
      screenBand(g,0,E-.784,.126,2*w+.117,.334)
      g.box(0,Y+h-.119,.143,w*2+.278,.149,.276,wine,0,'wood')
      g.box(0,Y+h-.039,.331,.526,.231,.067,bone,0,'wood')
      g.sign('1911',0,Y+h+.072,.374,.428,.153,ink)
      // Recessed bar visible beyond the open door.
      g.box(0,Y,-1.514,4.866,1.075,.74,0x754533,0,'wood')
      bevel(g,0,Y+1.043,-1.491,4.931,.074,.886,0xb27e52,.016,'wood')
      g.box(0,Y,-2.724,6.39,2.991,.117,0x372821,0,'wood')
      g.detail(()=>{
         for(const s of sides){
            g.cyl(s*.529,Y+.183,-.883,.031,.049,.476,black,8,'metal')
            g.cyl(s*.529,Y,-.883,.177,.146,.187,iron,8,'metal')
            g.cyl(s*.529,Y+.637,-.883,.218,.206,.092,0xaf4228,10,'wood')
         }
         g.box(-.387,Y+1.103,-1.496,.527,.396,.368,iron,0,'metal')
         g.box(-.387,Y+1.273,-1.297,.434,.069,.029,F.marble)
         for(let j=0;j<3;j++)g.cyl(.147+j*.156,Y+1.119,-1.414,.049,.066,.148,0xfdedc8,6,'plain')
         g.box(0,Y+1.478,-2.491,2.637,.073,.403,tea,0,'wood')
         for(let j=0;j<10;j++)g.cyl((j-5)*.216,Y+1.561,-2.367,.082,.097,.191+.124*g.rand(),
             pick(g.rand,[0xa65731,0x94793b,0x654738]),7,'plain')
      })
      light(g,ctx.lights,-.194,Y+1.943,-1.267,.38)
   })
}

function hall(g,ctx){
   const back=-4.741,Y=deck
   const south=wingWall,side=3.748
   bevel(g,0,-.043,(back+south)*.5,wallX*2+.151,Y+.045,south-back+.143,brick,.035)
   g.flat(0,Y+.011,(back+south)*.5,wallX*2-.065,south-back-.067,0x815136,0,'wood')
   g.flat(0,E-.196,C+.032,wallX*2,wallZ-back+.081,0x34241a,0,'wood')
   for(const s of sides){
      const depth=south-back
      g.box(s*wallX,.149,(back+south)*.5,.261,E-.086,depth+.189,brick,0,'brick')
      bevel(g,s*wallX,-.032,(back+south)*.5,.379,.481,depth+.219,0x766b5b,.028)
      g.box(s*side,Y-.03,(south+wallZ)*.5,.233,E-.011,south-wallZ+.101,plaster,0,'wall')
      g.box(s*(wallX-.127),.063,south,.231,E,.273,F.ash,0,'brick')
      casement(g,s*(side+wallX-.148)*.5,south,wallX-side-.204,0,s<0)
      const d=center+.881*s,l=abs(s*side-d)
      casement(g,(d+s*side)*.5,wallZ,l,0,s<0)
      // Each gable has one small upper ventilation window.
      g.frame(s*wallX,-.629,-s*H,()=>{
         bevel(g,0,.168,.142,2.164,.352,.262,0x857b72,.026)
         casement(g,0,.128,1.809,0,false,false,true)
         for(const u of sides){
            g.box(u*2.277,.046,.179,.117,E-.124,.135,0x4f5950,0,'metal')
            g.detail(()=>g.box(u*2.277,.41,.179,.169,.061,.161,0x765e45,0,'metal'))
         }
      })
   }
   g.box(0,Y,back+.082,2*wallX,E,.173,0x4b352a,0,'wood')
   for(let i=-1;i<=1;i++){
      const X=(wallX*2-.223)/3
      casement(g,X*i,back-.034,X-.117,PI,i!==1,false,i===-1)
   }
   door(g,ctx)
   hip(g)
}
function lattice(g,a,b,z,soft=false){
   const y=deck-.012,l=b-a,n=max(1,round(l/1.616))
   const w=l/n,h=.86
   for(let i=0;i<=n;i++){
      const x=a+w*i,r=.047
      bevel(g,x,y-.071,z,.111,1.037,.123,bone,.013,'wood')
      if(i%2===0){
         g.cyl(x,y+.968,z,.078,.06,.038,0xf2eede,6,'wood')
         g.cyl(x,y+1.006,z,.065,.009,.114,0xebe4ce,6,'wood')
      }
      if(i===n)continue
      const curve=t=>y+h+.101*(1.-(2*t-1)**2)*(i%2?1:.46)
      const start=x+r,end=x+w-r
      g.box(x+w*.5,y+.024,z,w,.096,.072,bone,0,'wood')
      if(soft||i%2===1){
         unroll(6,(u,v)=>{
            const pt=t=>[mix(start,end,t),curve(t),z]
            g.beam(pt(u),pt(v),.047,0xf2e9d3,5,'wood')
         })
      }else g.box(x+w*.5,y+h-.035,z,w,.085,.097,bone,0,'wood')
      g.detail(()=>{
         // Clip both opposite sets of whitewashed laths to their own bay.
         const p=y+.074,dy=h-.078,L=end-start
         for(const s of sides)for(let j=-dy+.165;j<L;j+=.313){
            const x0=max(0,j),x1=min(L,j+dy)
            if(x1-x0<.036)continue
            const q=v=>s>0?start+v:end-v,m=z+s*.017
            const X=q(x1),Y=curve((X-start)/L),high=min(Y,p+x1-j+.057)
            stroke(g,q(x0),p+x0-j,q(x1),high,m,.045,0xf2ebdb,'wood')
         }
      })
   }
}
function terrace(g){
   const L=7.968,top=6.984
   bevel(g,0,.019,4.521,2*L,deck-.088,4.944,teak,.027,'wood')
   g.flat(0,deck-.016,4.547,2*L-.041,4.866,0x664a34,0,'wood')
   for(let j=0;j<22;j++){
      const z=top-.113-j*.222
      g.flat(0,deck+.003,z,L*2-.024,.208,tone(0xb68b63,.841+.237*g.rand()),0,'wood')
      g.detail(()=>{for(let i=-2;i<=1;i++){
         const X=3.562*(i+.5*(j%2))
         g.flat(X,deck+.013,z,.012,.207,0x674631,0,'wood')
      }})
   }
   g.box(0,deck-.131,top,L*2,.132,.081,0x674631,0,'wood')
   const x=center+.258
   const w=1.972
   for(const s of sides){
      const edge=x+s*w*.5
      lattice(g,s<0?-L:edge,s<0?edge:L,top)
      g.frame(s*L,top-2.101,-s*H,()=>lattice(g,-2.099,2.099,0,true))
   }
   bevel(g,x,.066,top+.148,w-.121,.084,.302,F.soap,.016)
   pavers(g,x,.081,top+.385,w+.247,.326,0xb7a488,.57,.309)
}
function placard(g,x,y,z,a,w,h,c,title,text=ink){
   g.frame(x,z,a,()=>{
      for(const s of sides)g.box(s*(w*.5-.106),y,0,.068,h+.207,.094,iron,0,'metal')
      g.box(0,y+.099,0,w+.067,h+.047,.096,iron,0,'metal')
      band(g,0,y+.134,.053,w-.033,h-.027,c)
      g.sign(title,0,y+.112+.516*h,.069,w*.807,h*.344,text)
      g.detail(()=>{
         const v=y+.268
         band(g,0,v,.062,w*.448,.012,text)
         band(g,0,v+h*.651,.062,w*.481,.017,text)
         stroke(g,-w*.27,v,0,v+h*.023,.067,.013,text)
      })
   })
}
function menu(g,x,z,a,dye=0x523d6c){
   g.frame(x,z,a,()=>{
      const y=deck
      bevel(g,0,y,0,.788,.057,.522,iron,.013,'metal')
      g.box(0,y+.032,0,.763,2.119,.067,dye)
      g.sign('1911',0,y+1.82,.041,.517,.273,0xe7dbc3)
      g.detail(()=>{
         for(let j=0;j<3;j++){
            const v=y+.475+.396*j
            band(g,0,v-.053,.052,.573,.015,0xded0b7)
            for(let k=-1;k<=1;k++){
               const X=k*.207
               band(g,X,v+.026,.047,.172,.257,F.marble)
               band(g,X,v+.092,.051,.133,.157,pick(g.rand,[0x867535,0x936236,0x9a3527,0xab592f]))
            }
         }
         for(let j=0;j<4;j++)band(g,-.016,y+.151+j*.033,.042,.523-.068*j,.012,F.sill)
      })
   })
}
function parasol(g,x,z,a,r,height,c,stand,spread){
   g.frame(x,z,a,()=>{
      const y=deck+height,side=r*stand*.842
      const tip=y+mix(.393,.564,spread),hub=(side-.196*stand)*(1-spread)
      const metallic=glaze(iron,stand>0?0xc6b9a4:0x534e42,spread)
      bevel(g,side,deck+.025,0,.581,.109,.554,0x393935,.034)
      g.cyl(side,deck+.064,0,.047,.044,height+mix(.449,.853,spread),metallic,8,'metal')
      g.beam([side,y+mix(.434,.817,spread),0],[hub,tip+.013,0],.047,metallic,6,'metal')
      g.beam([side,y+.294,0],[mix(hub,side*.678,spread),y+mix(.377,.745,spread),0],.031,metallic,5,'metal')
      g.cyl(hub,y-.321,0,.027,.049,mix(.74,.982,spread),iron,6,'metal')
      const rows=[0,.212,.678,1.]
      const N=8
      const angle=t=>tau*t+PI/8
      unroll(N,(a,b,j)=>{
         const point=(t,s)=>{
            const X=mix(cos(angle(a)),cos(angle(b)),t)
            const Z=mix(sin(angle(a)),sin(angle(b)),t)
            const fold=4*t*(1.-t)*.055*sin(PI*s*.971)
            const radius=mix(s===0?0:.081+.076*s,r*s,spread)
            const drop=mix(1.755*s,.564*(.714*sqrt(s)+.286*s),spread)
            return [hub+X*radius,tip-drop+fold*spread,Z*radius]
         }
         const tint=tone(c,.903+.155*g.rand())
         for(let k=1;k<rows.length;k++){
            const u=rows[k-1],v=rows[k]
            unroll(3,(a,b)=>{
               if(k===1)g.tri(point(0,0),point(a,v),point(b,v),tint)
               else g.quad(point(a,u),point(b,u),point(b,v),point(a,v),tone(tint,1.14-.151*v))
            })
         }
         g.quad(point(0,1),point(1,1),raise(point(1,1),-.117),raise(point(0,1),-.119),tone(tint,.85))
         g.detail(()=>{
            g.beam(point(0,0),point(0,.212),.013,tone(c,1.216),4)
            g.beam(point(0,.212),point(0,1),.014,tone(c,1.116),4)
            g.beam([hub,y,-.067],raise(point(0,.652),-.026),.018,iron,4,'metal')
            g.beam([hub,y+.176,0],raise(point(0,1),-.019),.013,iron,5,'metal')
         })
      })
      g.cyl(hub,tip+.021,0,.112,.041,.128,metallic,8,'metal')
   })
}

function bentSeat(g,x,z,a,c=0x354039){
   g.frame(x,z,a,()=>{
      g.cyl(0,deck+.401,0,.224,.216,.061,c,9,'metal')
      for(const s of sides){
         g.beam([s*.193,deck+.006,.16],[s*.142,deck+.414,.097],.021,c,5,'metal')
         g.beam([s*.211,deck+.012,-.19],[s*.161,deck+.436,-.115],.024,c,5,'metal')
         g.beam([s*.161,deck+.436,-.115],[s*.226,deck+.791,-.213],.017,c,5,'metal')
      }
      const p=t=>[.231*cos(PI*t),deck+.779+.154*sin(t*PI),-.211-.052*sin(t*PI)]
      line(g,p,6,.025,c,'metal',5)
      g.fine(()=>{
         const q=t=>[.226*cos(PI*t),deck+.669-.091*sin(t*PI),-.187-.069*sin(t*PI)]
         strip(g,p,q,7,c,'metal')
         for(const s of sides)g.beam([s*.171,deck+.416,.078],[s*.207,deck+.672,-.15],.017,c,4,'metal')
      })
   })
}
function cup(g,x,y,z,c){
   g.cyl(x,y,z,.121,.124,.026,bone,9,'plain')
   g.cyl(x,y+.025,z,.059,.076,.134,c,9,'plain')
   g.cyl(x,y+.155,z,.062,.066,.007,0x663926,9,'plain')
   g.fine(()=>line(g,t=>[x+.071+.038*sin(t*PI),y+.092+.039*cos(PI*t),z],6,.011,c,'plain',4))
}
function table(g,x,z,a,k){
   g.frame(x,z,a,()=>{
      const Y=deck+.774,c=k===2?0xa38355:0xb28856
      g.cyl(0,deck+.009,0,.212,.172,.039,iron,9,'metal')
      g.cyl(0,deck+.047,0,.058,.05,.671,black,8,'metal')
      g.cyl(0,Y-.067,0,.488,.493,.073,c,14,'wood')
      g.cyl(0,Y-.071,0,.488,.501,.035,twig,14,'wood')
      for(const s of sides)bentSeat(g,-.713*s,.074*sin(a*3+s),-s*H+.218*sin(k*3+s))
      if(k!==2)bentSeat(g,.05,.757,PI+.136*k)
   })
}
function plantpot(g,ctx,garden,x,z,r=.262,h=.426,c=0xab683d,kind=3){
   const y=deck+.012
   turned(g,x,y,z,[[0,.69*r],[.078,.714*r],[h-.051,.928*r],[h-.029,1.071*r],[h+.026,1.037*r],[h+.027,.912*r]],c,9,'stone')
   g.cyl(x,y+h-.067,z,.905*r,.926*r,.081,0x523728,9,'stone')
   const [X,Z]=xy(b,x,z)
   const p=g.rand
   if(kind===8)garden.shrub(p,X,Z,y+h-.037,1.976*r,0)
   else garden.herb(p,X,Z,y+h-.011,3.347*r,kind)
}
function pavement(g){
   g.frame(-.927,8.682,-.018,()=>{
      const L=21.476,D=3.473
      bevel(g,0,-.021,0,L+.136,.149,D+.107,0xb7ab94,.023)
      pavers(g,0,.131,0,L,D,0xbda987,.418,.422,.5)
      g.detail(()=>{
         for(const s of sides){
            for(let j=0;j<20;j++){
               const X=L*((j+.5)/20-.5),Z=s*D*.5
               bevel(g,X,.017,Z,L/20-.019,.139,.171,tone(F.soap,.962+.059*g.rand()),.015)
            }
         }
         for(let j=0;j<4;j++)bevel(g,-L*.5-.406,.013,(j-1.5)*.855,.793,.118,.831,F.ash,.021)
      })
   })
}
function furniture(g,ctx,garden){
   placard(g,7.342,deck-.095,7.287,.156,1.663,1.117,0xf4f2e5,'1911 咖啡')
   light(g,ctx.lights,7.463,.729,7.812,.386,1)
   g.detail(()=>{
      table(g,-5.883,5.158,-.164,0)
      table(g,-2.876,4.693,.127,1)
      table(g,3.369,5.149,.057,2)
      table(g,6.048,5.331,.312,3)
      menu(g,-1.154,2.992,.209)
      // A low red tea cart with two shelves, wheels and folded chairs.
      const x=2.048,z=3.271,c=0xb34229
      for(const y of [.111,.391,.706]){
         g.cyl(x,deck+y,z,.281,.284,.052,c,9,'metal')
         if(y>.35)cup(g,x,deck+y+.055,z,0xeae2d1)
      }
      for(const s of sides)for(const d of sides){
         g.box(x+s*.174,deck+.1,z+d*.149,.036,.839,.036,c,0,'metal')
         g.cyl(x+s*.164,deck+.005,z+d*.144,.066,.044,.104,iron,5,'metal')
      }
      for(let j=0;j<3;j++){
         const X=3.206-.117*j
         g.beam([X,deck+.017,2.748],[X+.312,deck+1.139,2.747],.033,iron,6,'metal')
         g.beam([X,deck+.017,3.234],[X+.312,deck+1.139,3.232],.033,iron,6,'metal')
         g.box(X+.276,deck+.917,2.992,.058,.213,.51,0x48433a,0,'wood')
      }
      for(const [x,z,h,r,dye,k]of [
         [-4.497,4.036,.368,.261,0xb55434,6],[-6.928,4.281,.412,.337,0x80735f,3],
         [-.706,6.665,.473,.246,0x9c6141,7],[7.451,4.117,.561,.374,0x985b38,8],
         [7.398,4.723,.392,.316,0xa48b72,6],[3.676,4.036,.488,.263,bone,8],
         [7.516,6.253,.45,.253,0xa96641,3],[-7.484,5.836,.377,.297,0xe5dbb9,5],
      ])plantpot(g,ctx,garden,x,z,r,h,dye,k)
      plantpot(g,ctx,garden,2.284,6.532,.317,.449,0xcc8153,8)
   })
   for(const s of sides){
      pillarLight(g,ctx.lights,s*8.421,.017,6.549,3.176,s<0?.758:.873,1)
      light(g,ctx.lights,s*5.489,1.83,4.17,.362)
   }
   rubbish(g,-9.399,.079,5.674,.119)
   pavers(g,-9.437,.054,5.811,1.473,1.111,F.ash,.564,.615)
}
function creeper(g,ctx,garden){
   // Fine shoots follow each pitched face. On a warm autumn day the
   // strongest vermilion gathers on the trunk to the west of the shop.
   const dover=new Draw(),r=random(671231)
   function sprig(p,d,l,c,dye){
      const n=unit(add(d,up,.873))
      for(let m=0;m<5;m++){
         const a=tau*r(),a1=polar(a,.236+.77*r(),r()-.42)
         const q=add(p,a1,l*(.311+r()*.256))
         const k=.769+.458*r(),f=add(d,a1,.82)
         const shade=sat(.427+k*.311+a1[1]*.248)
         brush(dover,q,unit(add(n,a1,.729)),f,l*k*.591,l*k*.783,20,tone(c,shade+.143),4+floor(8*r()),
            shade,dye,.064+.736*r(),shade)
      }
   }
   const tracery=(P,n,c,dye)=>{
      const width=r()*.173+.238
      let old=P(0)
      for(let j=0;j<n;j++){
         const p=P((j+1)/n),d=unit(add(p,old,-1))
         g.detail(()=>g.beam(old,p,j<4?.019:.011,twig,4,'wood'))
         const l=width*(1.-.408*j/n)
         sprig(p,d,l,c,dye)
         old=p
      }
   }
   const fern=[0x699341,0x748841,0x56824a,0x4d753f,0x96a343],red=[0x8f6d39,0x70633c,0x955b39,0x658447]
   for(let i=0;i<11;i++){
      const z=-2.614+i*.632,k=.983+1.816*r()
      const side=i%2===0?1:-1
      const P=t=>{
         const v=t*1.674-.574
         const u=max(0,-v),w=max(0,v)
         return [W-u*k+.086*sin(t*15.72+i)+.063,E+.235+u*k*.317-w*(.764+.613*cos(.557*i)),
           z+side*.68*t+.097*sin(t*17.36)]
      }
      tracery(P,10,pick(r,fern),.211+.522*r())
   }
   for(let i=0;i<13;i++){
      const x=4.367+.228*i,l=.422+.936*sin(.079+i*.158),seed=r()
      const P=t=>{
         const z=wingCornice-.577+1.463*t
         const v=sat((t-.419)/.581),u=sat((wingW-abs(x-wing))/D)
         return [x+.126*cos(t*11+i)+t*.318,gable(u)+.318-l*v+.044*sin(12*t),min(z,wingCornice+.097)+.037*sin(i+17*t)]
      }
      tracery(P,7,pick(r,fern),seed*.647)
   }
   for(let i=0;i<8;i++){
      const a=2.399*i
      const tree=t=>{
         const x=-8.216,z=-.579
         const d=.391+.074*cos(9*t+i)
         return [x+cos(a+4*t)*d,1.447+.99*i+2.547*t,z+sin(a+4*t)*d]
      }
      tracery(tree,9,pick(r,red),.037+.12*r())
   }
   for(let i=0;i<21;i++){
      const a=i*2.3913,x=-7.207+i*.165
      const P=t=>{
         const z=-1.373+5.696*t+.281*sin(i+.738*t)
         const v=wingW-abs(x+wing),u=min(v/D,1.)
         const f=sat(1.-abs(z-C)/D)
         return [x+.126*cos(a+13*t),gable(max(f,u))+.158+.073*cos(16.71*t+i)+.15*t**15,z]
      }
      tracery(P,11,pick(r,i<12?red:fern),.047+.073*r())
   }
   for(let j=0;j<13;j++){
      const start=-2.784+r()*2.644,z=start+.946*r()
      const p=t=>[-8.188+3.884*t,3.41+2.071*sqrt(t)+.058*sin(t*21+j),mix(z,C+.584*sin(j),t)+.239*sin(t*12+j*.398)]
      tracery(p,10,pick(r,red),.07+.131*r())
   }
   dover.emit(ctx,[[b.x,b.z,b.a,1,0]],{id:'vine637',detail:147,type:'bough'})
}

function surround(ctx,garden){
   const r=random(325212)
   avoid(ctx.skipTree,b,-.162,.411,28.812,28.234,.421)
   avoid(ctx.skipTree,b,.162,14.161,22.571,11.183,.55)
   avoid(ctx.skipLamp,b,0,4.313,18.162,12.734,.17)
   if(ctx.skipGrass)avoid(ctx.skipGrass,b,0,1.37,21.27,16.61,.231)
   for(const t of [
      [-8.216,-.579,13.871,'plane',.327,1],[-12.317,-3.824,9.869,'cedar',-.382,1],
      [10.692,-1.196,11.294,'scholar',1.937,1],[9.767,3.109,6.023,'apple',1.159,1],
      [12.632,4.154,9.493,'ginkgo',.385,2],[-11.813,4.227,8.797,'apple',-.572,0],
      [-13.256,12.541,9.477,'ginkgo',.378,2],[15.793,13.646,8.565,'willow',1.781,1],
      [6.944,-9.751,11.919,'ginkgo',.642,2],[-3.946,-9.979,10.437,'plane',.943,2],
      [-14.376,18.566,9.368,'willow',.783,0],[16.231,-2.823,14.928,'plane',.136,0]
   ])trunk(ctx.trees,b,...t)
   for(const [x,z,W,D,count]of [[-8.876,.262,3,8.29,39],[8.831,.812,3.328,9.837,54],
      [0,-7.019,13.39,3.462,43],[11.224,4.003,3.877,4.622,24],[-10.958,3.498,2.641,4.416,28]])for(let j=0;j<count;j++){
      const u=x+(r()-.5)*W,v=z+(r()-.5)*D
      if(abs(u)<8.329&&v>2.294||u<-8.977&&v>4.713)continue
      const [X,Z]=xy(b,u,v)
      if(!canGrow(X,Z,.223))continue
      const size=.632+.721*r()
      if(j%4===0)garden.shrub(r,X,Z,-.019,size)
      if(j%3===0)garden.stone(r,X,Z,-.053,size*(.682+r()*.409))
      garden.herb(r,X,Z,.007,size,r()<.427?4+floor(r()*4):3)
      if(j%7===0)garden.herb(r,X+.251,Z-.085,.016,size*.857,2)
   }
   for(let i=0;i<98;i++){
      const x=-12.497+r()*22.728,z=10.517-.018*x+2.272*r()**2
      const [X,Z]=xy(b,x,z)
      if(!canGrow(X,Z,.173))continue
      const f=.669*sin(.811*x)+.367*cos(1.621*x)+.179*sin(z*2.73)
      const size=.691+.511*r()
      if(f<-.34&&r()<.579)garden.shrub(r,X,Z,.006,size*(.574+.357*r()))
      else if(f>.356&&i%4===0)garden.stone(r,X,Z,-.041,size*.827)
      garden.herb(r,X,Z,-.031,size,f<.013?3:5+floor(r()*3))
   }
   for(let j=0;j<36;j++){
      const z=j<18?6.534+r()*.312:8.843+r()*.428
      const x=(r()-.5)*14.967,[X,Z]=xy(b,x,z)
      const h=z>7?.162:deck+.017
      garden.leaf(r,X,Z,h,.514+.378*r())
   }
}
export function cafe(ctx,garden){
   group(ctx,b,g=>{
      hall(g,ctx)
      terrace(g)
      pavement(g)
      furniture(g,ctx,garden)
      creeper(g,ctx,garden)
   },133)
   doorsAndSails(ctx)
   surround(ctx,garden)
}

// Both arrangements share one draw call. The serving hours are an art
// cue for the map, not a statement of this café's actual opening hours.
// Use one topology from the folded canopy to the open shade. The three
// poses capture the door swing and supporting ribs without another draw.
function terracePose(open){
   const C=new Collection(null),g=new Builder(C,b),buf=C.get('solid',false)
   g.detail=g.fine=draw=>draw()
   for(const s of sides){
      const w=.861,x=center+s*.874,Y=deck+.039
      g.frame(x,wallZ-.037,-1.71*s*open,()=>{
         const q=-s*w*.5,wood=glaze(wine,teak,open)
         g.box(q,Y,0,w,.476,.072,wood,0,'wood')
         g.box(q,Y+2.372,0,w,.212,.08,wood,0,'wood')
         for(const k of sides)g.box(q+k*.387,Y+.143,0,.086,2.414,.091,wood,0,'wood')
         g.box(q,Y+.447,.011,.736,1.956,.028,s<0?glaze(0x6d6e5c,tea,open):0x6d6e5c,0,'darkglass')
         g.box(q*1.629,Y+.728,.097,.041,.747,.043,gold,0,'metal')
         g.box(q,Y+.617,.063,.762,.062,.067,wood,0,'wood')
         const latch=1-.998*open
         g.box(q,Y+2.097,.071*latch,.762,.074,.077*latch,wood,0,'wood')
         g.box(q,Y+1.399,.072*latch,.764,.087,.078*latch,0xb09a68,0,'wood')
      })
   }
   parasol(g,-5.879,5.269,.017,1.655,2.229,0x277259,-1,open)
   parasol(g,-2.743,4.588,-.218,1.603,2.163,0x247665,1,open)
   parasol(g,3.329,5.037,-.157,1.739,2.346,0x9298a3,-1,open)
   const fixtures=buf.idx.length,y=deck+.783
   function prop(draw,x,h,z,...args){
      const first=buf.pos.length
      draw(g,x,h,z,...args)
      const p=g.p([x,h,z])
      for(let i=first;i<buf.pos.length;i++)buf.pos.data[i]=mix(p[i%3],buf.pos.data[i],open)
   }
   prop(cup,-3.086,y,4.641,0xf2e6c3)
   prop(cup,6.279,y,5.356,0xb44529)
   prop(cup,5.839,y,5.193,0xf2e6c3)
   prop(flask,-5.689,y,5.019)
   prop(book,-2.767,y,4.846,2.103)
   prop(bag,-3.582,deck+.069,5.455,-.587)
   return {geo:buf.finish(),fixtures}
}
function doorsAndSails(ctx){
   const {geo,fixtures}=terracePose(1)
   geo.userData.lotus='coffee637'
   const m=ctx.add(geo,'solid',176)
   if(!m)return
   const phases=[terracePose(0).geo.attributes,terracePose(.5).geo.attributes]
   const keys=['position','normal','paint']
   const dry=Object.fromEntries(keys.map(k=>[k,{array:geo.attributes[k].array.slice()}]))
   phases.push(dry)
   let previous=1
   m.userData.crop=()=>{
      const {x:rain,y:snow}=ctx.u.weather.value,t=ctx.u.space.value.z
      const daytime=smooth(432,468,t)*(1-smooth(1332,1368,t))
      const open=Math.min(daytime,1-smooth(.071,.351,rain),1-smooth(.036,.216,snow),1-smooth(.52,.84,ctx.u.season.value.z))
      if(open===previous)return true
      const eye=ctx.u.eye.value,view=ctx.u.viewSpan.value,focus=ctx.u.focus.value
      // Update the sun, skylight and pond image only when the terrace
      // is near enough for a sail or its shadow to reach the view.
      if(hypot(focus.x-b.x,focus.z-b.z)>136+.66*hypot(view.x,view.y/max(.17,eye.y)))return true
      if(ctx.painter&&round(open*64)!==round(previous*64)){
         ctx.painter.lastShadow=ctx.painter.lastCover=null
         ctx.painter.glass?.reset()
      }
      previous=open
      const j=open<.5?0:1,weight=2*open-j
      for(const name of keys){
         const attr=geo.attributes[name],buffer=attr.array
         const a=phases[j][name].array,b=phases[j+1][name].array
         if(!weight||weight===1)buffer.set(weight?b:a)
         else for(let i=0;i<buffer.length;i++)buffer[i]=mix(a[i],b[i],weight)
         attr.needsUpdate=true
      }
      geo.setDrawRange(0,open?Infinity:fixtures)
      return true
   }
}
