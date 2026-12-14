// Food workshops. The west pitch of the northern building is pale and
// much shorter. The long grey building south of it is a separate low shed.
// The cart and the finish of the shutters are unmeasured details.
import {site,patch,row,duo,Q,round,edges,perimeter,slab,skin,bead,lip,top,bridge,post,steps,
  doorLamp,glassDoor,grille,housing,duct,drop,bay,condensers,lamp,tint,W,M,L,wall,tin,zinc,roof,
  shade,light,paving,path,stone} from './studentKit.js'
import {panes,kerbStone,midnight,alloy} from './studentPublic.js'
import {collectors,silverCap} from './studentSolar.js'
const grey=0x858782,ash=0xb1ac9e,steel=0x61706f,cream=0xddd2ba,frame=0x736c60
// Zinc-clad gable with a separate stone return below the inclined sheet.
export function ridge(g,x,y,z,w,d,h,col,bar=0xb6b3a4,end=cream){
 const X=w*.5,Z=d*.5,F=y+h,span=round(w/1.139)
 for(const t of duo){
   const u=x+t*X,v=z+t*Z
   g.quad([x-X*t,y,v],[x+X*t,y,v],[x+X*t,F,z],[x-X*t,F,z],col,zinc)
   g.tri([u,y-.102,z-Z],[u,F,z],[u,y-.102,z+Z],end,wall)
   slab(g,x,y-.198,v,w+.097,.224,.247,bar,tin)
   for(const s of duo)bridge(g,[x+s*X,y-.05,v],[x+s*X,F+.017,z],.169,.184,bar,tin)
   M(g,()=>{
      row(span-1,w/span,u=>bridge(g,[x+u,y+.017,v],[x+u,F+.019,z],.028,.038,tint(col,1.1),tin))
   })
 }
 slab(g,x,F-.044,z,w+.166,.164,.281,bar,tin)
}
function cart(g){
 M(g,()=>{
    slab(g,0,.236,0,1.362,.073,.871,steel,tin)
    for(const s of duo){
       for(const t of duo){
          const x=s*.529,z=t*.323
          post(g,x,.128,z,.068,.151,.069,steel,tin)
          g.beam([x,.122,z-.036],[x,.122,z+.036],.128,midnight,8,tin)
       }
       post(g,-.592,.248,s*.343,.053,.704,.053,steel,tin)
    }
    g.beam([-.593,.944,-.366],[-.593,.944,.366],.034,steel,6,tin)
    slab(g,.039,.32,0,.914,.336,.614,0x587981,tin)
    bead(g,.038,.619,0,.945,.055,.667,0x87a0a0,tin)
 })
 L(g,()=>{
    row(7,.117,u=>skin(g,u+.036,.403,.314,.054,.151,midnight,shade))
    top(g,.044,.677,0,.809,.561,0x425054,tin)
    slab(g,.074,.678,.02,.811,.271,.585,0xa66b41,wall)
    for(const t of duo)skin(g,.074,.703+.211*(t+1)/2,.322,.833,.038,0xd39e59)
 })
}
export function delivery(ctx,g,x,z,a){
 ctx.modules.repeat('produce-cart',cart,g,x,.089,z,a)
 g.frame(x,z,a,()=>ctx.yard.clear(g,0,0,1.687,1.268,true,true))
}
export function shutter(ctx,g,x,y,z,w,h,c=0x88928b){
 g.frame(x,z,0,()=>{
   bead(g,0,y,.038,w+.242,h+.205,.176,0x50463e,stone)
   skin(g,0,y+.012,.143,w,h,c,tin)
   lip(g,0,y,.274,w,.153,.154,steel,tin)
   M(g,()=>{
      const n=round(h/.209)
      row(n,h/n,u=>skin(g,0,u,.165,w,.035,tint(c,.722),tin),y+h*.5)
      const d=w*.411
      for(const t of duo){
         bead(g,t*(w+.094)*.5,y,.153,.12,h+.186,.188,frame,tin)
         skin(g,t*d*.57,y+.749,.177,.732,.11,midnight,tin)
      }
      panes(g,0,y+h*.602,.194,w*.89,h*.192,4,1,frame)
   })
   L(g,()=>{
      row(3,.292,u=>skin(g,u,y+.094,.281,.172,.061,0xe0ae42,tin))
      for(const t of duo)slab(g,t*(w*.5-.219),y+.053,.471,.144,.28,.181,steel,tin)
   })
   lip(g,0,y+h+.037,.318,w+.466,.207,.377,0x695e51,tin)
 })
}
function awning(ctx,g,w,h,d,n){
 slab(g,0,h-.166,d*.5,w,.181,d,0xd5c7ac,tin)
 lip(g,0,h-.164,d+.083,w+.192,.214,.223,steel,tin)
 M(g,()=>{
    row(n,w/n,x=>{
       top(g,x,h+.017,d*.5,.041,d,frame,tin)
       slab(g,x,h-.233,d*.589,.075,.081,d*.854,steel,tin)
       g.beam([x,h-.238,d*.676],[x,h-.975,.027],.061,steel,5,tin)
    })
    for(const t of duo)bead(g,t*w*.254,h-.241,d*.721,.944,.077,.147,0xffe6b4,light)
 })
 for(const t of duo)lamp(ctx,g,t*w*.252,h-.236,d*.727,.431)
}
function clerestory(g,w,h,n,col){
 const H=h*.339
 skin(g,0,.009,0,w,H,col,wall)
 bay(g,0,H,.016,w,h-H,1,n,col,frame,.754,.619,wall,'ribbon',0x506268)
 kerbStone(g,w,.497,0x9b907d,.194)
 M(g,()=>{
    row(n,w/n,x=>{
       const z=w*.754/n
       lip(g,x,H+(h-H)*.191-.139,.257,z+.331,.17,.28,0xb6a68d)
       bead(g,x,H+(h-H)*.19,.114,.089,(h-H)*.607,.128,frame,tin)
       skin(g,x,H+(h-H)*.63,.138,z,.082,frame,tin)
    })
 })
 W(g,()=>{
    row(n-1,w/n,x=>bead(g,x,.128,.051,.316,h-.118,.22,tint(col,.885),wall))
 })
}
function south(ctx){
 const g=site(ctx,472),w=41.216,d=20.014,y=4.947
 perimeter(g,0,0,w,d,(l,s,long)=>{
   if(long&&s>0){
      for(const t of duo){
         g.frame(t*(l*.25+3.017),0,0,()=>{
             clerestory(g,l*.5-6.034,y,4,0xd7cfbc)
             drop(g,t*6.896,.179,y-.199,grey)
             M(g,()=>grille(g,-t*4.901,.771,.056,2.107,.661,steel,4))
         })
      }
      skin(g,0,.027,.002,12.079,y,0xbbb5a6,wall)
      shutter(ctx,g,-2.381,.274,0,5.317,3.339,0x828882)
      glassDoor(ctx,g,3.123,.278,.136,2.551,3.268,steel)
      steps(g,0,.241,11.678,.277,1,1.376,.393)
      doorLamp(ctx,g,1.013,2.869,.122,.369)
      awning(ctx,g,11.571,4.139,3.364,6)
   }else{
      clerestory(g,l,y,long?11:5,0xcdc8b9)
      if(long)for(const t of duo)drop(g,t*(l*.5-.424),.394,y-.201,steel)
      else{
         grille(g,0,y-.604,.072,3.422,.88,steel,5)
         W(g,()=>{
            for(const t of duo)slab(g,t*(l*.5-.314),.021,.209,.245,y-.21,.274,ash)
         })
      }
   }
   lip(g,0,y-.443,.338,l+.133,.322,.377,cream)
 })
 g.cap(g.b.rings,y-.04,0x948875,roof)
 ridge(g,0,y,0,w+.412,d+.601,1.446,0x797c75,0xaaab9d,0xc1bbad)
 // One ridge and two long slopes dominate this roof. Only small cowls
 // break the seam beside the dark northern gutter.
 for(const x of [-16.656,-14.786,12.416])silverCap(g,x,y+.283,-7.439,.757,.966)
 g.emit()
}
function north(ctx){
 const g=site(ctx,589),r=g.b.rings[0],H=4.443,K=4.994
 edges(g,r,(w,i)=>{
   if(i===6){
      const a=23.646,d=w-a
      g.frame(-d*.5,0,0,()=>{
         skin(g,0,.017,0,a,K-.044,0xc9c1ab,wall)
         kerbStone(g,a,.477,0x8e8678)
         shutter(ctx,g,-3.724,.106,.2,4.911,3.508)
         shutter(ctx,g,2.029,.106,.2,4.907,3.512)
         glassDoor(ctx,g,8.531,.103,.218,2.763,3.414,frame)
         grille(g,-9.266,1.55,.129,2.623,.946,steel)
         doorLamp(ctx,g,-7.229,2.966,.174,.323)
         lip(g,0,4.029,1.144,a,.198,1.184,cream,tin)
      })
      g.frame(a*.5,0,0,()=>clerestory(g,d,H,5,ash))
   }else if(i===7||i===0||i===5){
      clerestory(g,w,i===5?H:K,6,i===5?0xb4af9e:0xd4cbb7)
      if(i===5){
         shutter(ctx,g,4.617,.081,.249,4.326,3.551)
         g.frame(4.628,0,0,()=>awning(ctx,g,6.252,4.183,2.11,3))
      }
   }else{
      skin(g,0,.013,0,w,H+.04,0xbcb6a6,wall)
      if(w>6.777)grille(g,0,2.141,.078,w*.694,1.334,steel)
   }
   lip(g,0,H-.148,.295,w+.047,.168,.344,0xcfc5ac)
   if(i===5||i===7)for(const t of duo)drop(g,t*(w*.5-.353),.219,H-.094,alloy)
 })
 g.cap([r],H,0x817d72,roof)
 ridge(g,-10.231,K,1.892,24.912,24.611,2.027,0xdedaca,0xb3ac9b,cream)
 g.frame(2.046,1.842,-Q,()=>skin(g,0,H-.064,0,24,.713,0xbcb29d,wall))
 slab(g,7.819,H,-4.924,10.91,.791,17.38,steel,tin)
 top(g,7.819,H+.793,-4.924,10.7,17.241,0x537573,roof)
 housing(g,7.513,H+.799,-9.283,5.133,4.39,1.406,0x92a09a)
 housing(g,7.531,H+.798,-3.129,5.129,5.499,1.157,0x647f7a)
 condensers(ctx,g,16.874,H,-3.514,4,1.002)
 collectors(ctx,g,10.536,H,9.738,15.141,6.829,7,3,0x62777d)
 duct(g,10.371,H+1.117,-2.941,15.729,-2.941,.926,.743,0xb8b6a8)
 duct(g,15.62,H+.494,-2.941,15.629,4.923,.877,.711)
 silverCap(g,18.984,H,7.051,1.407,1.562)
 g.emit()
}
function loading(ctx){
 const g=patch(ctx,'garden-472',61,-661,-.046),A=ctx.yard
 A.clear(g,8.234,16.159,52.128,10.351,true,true,false)
 A.clear(g,25.949,-25.979,14.56,31.994,true,true,false)
 A.pad(g,7.771,14.296,23.845,10.56,0xa69a82,.075,paving)
 A.lane(g,[8.067,18.522],[8.069,24.052],7.63,0xb2a693,.074,path)
 A.lane(g,[-17.812,16.407],[-3.312,16.521],2.572,0xbdb199,.072,path,true)
 A.lane(g,[19.141,16.785],[35.257,16.658],3.113,0xb5aa92,.071,path)
 A.pad(g,20.483,-31.573,5.628,6.927,0xb8ae98,.064,paving)
 A.pad(g,25.578,-25.674,14.949,25.798,0xa69d8b,.069,paving)
 A.lane(g,[25.881,-36.454],[26.025,-44.709],5.917,0xb1a796,.073,path)
 A.lane(g,[-26.723,-12.842],[26.437,-12.975],3.193,0xa39983,.075,path)
 A.pad(g,-16.025,-13.79,21.421,1.809,0xb4a990,.069,paving)
 A.lane(g,[-25.874,-12.747],[-31.817,-11.961],3.408,0xad9e86,.079,path)
 A.lane(g,[31.17,-14.146],[31.626,11.11],3.257,0xb8ab91,.073,path)
 A.lane(g,[31.341,10.478],[28.994,16.866],3.148,0xb3a58a,.081,path)
 A.bikes(g,13.79,18.061,7)
 A.bikes(g,31.396,-32.326,6,Q)
 A.pad(g,-10.489,13.842,7.273,7.428,0xb4a990,.062,paving)
 A.bikes(g,-9.775,11.493,6)
 A.lamp(g,21.076,13.651)
 A.lamp(g,-4.686,18.979)
 A.lamp(g,20.141,-10.973)
 A.lamp(g,30.007,-38.821)
 A.bin(g,17.795,10.018)
 A.bin(g,18.992,-37.439)
 A.strip(g,-9.978,19.923,11.655,-1,0,.874)
 A.hedge(g,21.879,20.337,14.823,1.046)
 delivery(ctx,g,2.712,12.452,.051)
 delivery(ctx,g,4.262,12.792,.145)
 delivery(ctx,g,20.643,-28.168,1.462)
 delivery(ctx,g,22.13,-29.837,-1.286)
 A.stand(g,[
   [-14.188,20.263,10.852,'ginkgo'],[-8.763,21.084,6.591,'apple'],[-5.896,11.768,9.487,'scholar'],
   [15.996,21.097,8.627,'apple'],[21.784,20.401,12.813,'plane'],[26.446,12.118,9.357,'ginkgo'],
   [32.846,20.926,10.854,'scholar'],[34.934,13.768,8.016,'ginkgo'],[33.827,4.621,14.653,'plane'],
   [34.399,-3.523,11.349,'ginkgo'],[34.073,-10.851,14.063,'plane'],[33.731,-20.413,11.847,'poplar'],
   [34.186,-30.158,14.533,'poplar'],[32.763,-39.64,9.291,'ginkgo'],[18.079,-40.857,10.154,'plane'],
   [-14.332,-41.472,8.152,'ginkgo'],[-22.367,-41.497,10.495,'poplar']
 ])
 A.drifts(g,[[-13.466,20.088,1.154,2],[-6.421,12.527,1.057,1],[21.763,20.816,1.128,3],
   [25.279,12.377,1.298,0],[33.617,19.459,1.207,1],[33.935,3.518,.984,3],
   [34.043,-17.134,1.023,1],[32.585,-39.786,1.222,3],[-22.074,-41.222,1.093,1]])
 g.emit()
}
export function workshops(ctx){south(ctx);north(ctx);loading(ctx)}
