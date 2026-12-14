// The three long blocks of 1979-83 are staggered. Don't let the two narrow
// footprints touch down over the east-west paths; these are overpasses.
import {site,Q,duo,row,round,max,tint,slab,skin,top,bead,lip,perimeter,bay,ledge,apron,drop,entry,
  housing,duct,terrace,cooler,stone,brick,tin,roof,light,paving,cream,lamp,L,M} from './studentKit.js'
import {collectors,tanks,silverCap} from './studentSolar.js'
const P=.412,R=2.983,F=6,E=P+F*R,shell=0xd5bc9e,brickRed=0x93513f,oak=0x574439
const houses=[
   // Arcades measured in outward wall coordinates: rear, front.
   [476,6.92,null,[18.711,4.82],0xb87554],
   [490,-9.281,[15.88,4.82],[17.573,5.28],0xb76c4f],
   [510,7.191,[12.728,5.28],null,0xb97659]
]
function inset(g){
 M(g,()=>{
    lip(g,0,-.056,.243,1.911,.098,.274,0xdbc3a2)
    skin(g,0,1.749,.026,1.743,.141,0x9c563f,brick)
 })
 L(g,()=>{
    lip(g,0,1.236,.084,1.621,.063,.137,oak,tin)
    skin(g,.235,.01,.071,.047,1.219,oak,tin)
    for(const t of duo)skin(g,t*.786,.021,.043,.061,1.711,oak,tin)
 })
}
function lights(ctx,g,w,b,s){
 const n=max(1,round(w/3.267)),p=w/n
 if(w<2.66){
   skin(g,0,P,0,w,E-P,b,brick)
   return
 }
 bay(g,0,P,0,w,R*F,F,n,b,oak,1.592/p,.577,brick,'normal',0x375361)
 row(n,p,(x,j)=>{
    for(let i=0;i<F;i++){
       const h=P+i*R
       g.modules.repeat('paired-sash',inset,g,x,h+.626,.034)
       if(g.rand()<(s>0?.775:.557))cooler(ctx,g,x+(j%2?-.35:.363),h-.133,.051,.863)
    }
 })
}
function side(ctx,g,w,s,x,b,arcade){
 const entered=s===1,points=[]
 apron(g,w,.469,0x93785f)
 if(entered)points.push([x,4.23,'stairs'])
 if(arcade)points.push([arcade[0],arcade[1]+.306,'bridge'])
 points.sort((a,b)=>a[0]-b[0])
 let start=-w*.5
 for(const [u,d,type] of points){
    const stop=u-d*.5
    if(start<stop)g.frame((start+stop)*.5,0,0,()=>lights(ctx,g,stop-start,b,s))
    start=u+d*.5
    g.frame(u,0,0,()=>{
       if(type==='bridge'){
          skin(g,0,.023,0,d,E,b,brick)
          bay(g,0,P,.043,d-.157,R,1,2,0xa46b50,shell,.781,.611,brick,'normal')
          ledge(g,0,P+.377,.049,d-.127,.17,.146,cream)
       }else{
          skin(g,0,.013,.016,d,E,shell,stone)
          bay(g,0,P+R,.094,d-.369,R*5,5,1,0xae7457,0x625047,.619,.753,brick,'grid')
          for(const t of duo){
             bead(g,t*(.5*d-.149),P,.117,.314,E-P,.316,shell,stone)
             drop(g,t*(d*.5+.262),.202,E-.026,0xa08b75)
             ctx.yard.pot(g,t*3.13,1.224,.096,.827,t>0?'rose':'white')
          }
          for(let i=1;i<F;i++)lip(g,0,P+(i+.083)*R,.382,d-.42,.17,.381,shell)
          entry(ctx,g,0,.137,g.b.name,d,.476,0x41585a,shell,1.875)
       }
    })
 }
 if(start<w*.5)g.frame((w*.5+start)*.5,0,0,()=>lights(ctx,g,w*.5-start,b,s))
 for(const t of duo){
    drop(g,t*(w*.5-.429),.211,E+.073,0x8a735f)
    bead(g,t*(w*.5-.188),P,.084,.359,E-P,.186,tint(b,.842),brick)
 }
 for(let j=1;j<6;j++)skin(g,0,P+j*R-.104,.025,w,.218,tint(b,.892),brick)
}
function end(g,w,b){
 apron(g,w,.52,0x9f8266)
 skin(g,0,P,0,w,E-P,b,brick)
 bay(g,0,P,.026,3.433,E-P,F,1,tint(b,.941),oak,.477,.651,brick,'normal')
 for(const s of duo){
    bead(g,s*1.741,.244,.085,.207,E-.193,.191,tint(b,.831),brick)
    M(g,()=>lip(g,s*1.746,.367,.25,.357,.121,.257,shell))
 }
 for(let i=0;i<F;i++){
    const Y=P+R*i
    lip(g,0,Y+.428,.223,1.963,.144,.241,shell)
    M(g,()=>{
       for(const t of duo)skin(g,t*2.231,Y+1.519,.038,.377,.417,brickRed,brick)
       skin(g,0,Y+R-.119,.034,w,.143,tint(b,.862),brick)
    })
 }
}
function home(ctx,id,x,rear,front,b){
 const g=site(ctx,id),{w,d}=g.b
 perimeter(g,0,0,w,d,(L,s,long)=>{
   if(long)side(ctx,g,L,s,x,b,s<0?rear:front)
   else end(g,L,b)
   lip(g,0,E-.204,.323,L+.587,.237,.373,shell)
   terrace(g,L,E,0xbc997c,0xe0d0b5,.569)
   M(g,()=>skin(g,0,E-.299,.036,L,.116,0x784532,brick))
 })
 top(g,0,E,0,w,d,0xa89f8c,roof)
 const setback=id===490?10.931:11.461
 collectors(ctx,g,3.108,E,.135,w-setback,d-2.997,0,3,id===476?0x506c78:0x4a626f)
 tanks(ctx,g,-w*.5+4.34,E,-1.724,2,-.014,.918)
 housing(g,-w*.5+4.575,E,1.841,4.109,2.014,1.814,0xa0927d,0x766c5e)
 duct(g,-w*.5+7.064,E+.16,-3.73,-w*.5+7.064,4.157,.309,.34,0x948b80)
 for(const t of duo){
    silverCap(g,w*.5-1.417,E,t*(d*.5-1.676),1.079)
    silverCap(g,-w*.5+1.521,E,t*(d*.5-1.857),.973)
 }
 g.emit()
}
function overpass(ctx,id,b){
 const g=site(ctx,id),{w,d}=g.b,V=P+R+.113
 top(g,0,E,0,w,d+.324,0x9a917f,roof)
 // The bottom of the crossing is seen from either end under the lintel.
 top(g,0,V-.151,0,-w,d+.297,0xb4a189,stone)
 // The lower wall is a pair of short, capped abutments at each end.
 for(const t of duo)g.frame(t*w*.5,0,-t*Q,()=>{
    const D=d+.325
    bay(g,0,V,0,D,E-V,5,4,b,oak,.598,.536,brick,'normal',0x415963)
    ledge(g,0,V-.23,0,D,.294,.331,0xd1bea2)
    ledge(g,0,E-.177,0,D,.306,.22,cream)
    terrace(g,D,E,0xb89b80,shell,.564)
    row(5,(E-V)/5,y=>{
       M(g,()=>{
          lip(g,0,y+(E+V)*.5-.706,.142,D,.082,.151,shell)
          skin(g,0,y+(E+V)*.5+1.213,.033,D,.119,tint(b,.811),brick)
       })
    })
    for(const s of duo){
       const x=s*(d*.5-.816)
       bead(g,x,.027,-.247,1.721,V-.082,.618,b,brick)
       bead(g,x,.018,-.133,1.868,.558,.971,0xa0866c)
       drop(g,s*(d*.5-.509),.364,E-.094,0x826958)
       M(g,()=>{
          skin(g,x,1.636,.151,1.246,.533,0x95543c,brick)
          lip(g,x,.512,.327,1.928,.116,.499,shell)
          lip(g,x,V-.473,.239,1.866,.116,.341,shell)
          // A small bulkhead on the abutment faces the passage.
          const u=x-s*.682
          slab(g,u,2.037,.183,.198,.367,.157,0x473d35,tin)
          slab(g,u,2.098,.261,.147,.251,.125,0xffe4a4,light)
          L(g,()=>row(3,.074,v=>skin(g,u,v,.338,.153,.016,0x554b43,tin),2.217))
       })
    }
 })
 for(const t of duo){
    const z=t*(d*.5-.734)
    slab(g,0,.017,z,w,3.231,1.458,tint(b,.891),brick)
    ledge(g,0,V-.324,z,w,.269,.267,0xb19474)
 }
 for(const t of duo){
    const x=t*w*.291
    M(g,()=>slab(g,x,V-.261,0,.256,.121,1.031,0xffe0a7,light))
    lamp(ctx,g,x,V-.339,0,.487)
 }
 ctx.yard.clear(g,0,0,w+2.4,d,true,true)
 ctx.yard.pad(g,.294,0,w+(id===492?1.234:2.512),d-2.858,0xa18a72,.074,paving)
 g.emit()
}
export function bridges(ctx){
 for(const p of houses)home(ctx,...p)
 overpass(ctx,492,0xaa654d)
 overpass(ctx,579,0xb47052)
}
