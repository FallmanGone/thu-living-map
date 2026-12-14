// Four adjoining Vs have separate footprints. Street-side stair corners and
// service lifts at the back both rise through the long strips of parapet.
import {craft,level,skin,top,post,slab,panel,lip,bridge,line,duct,lamp,stair,grille,housing,plate,drop,
  row,rowOf,edges,rule,point,duo,PI,Q,min,max,round,tint,concrete,curtain,roof,stone,brick,wall,tin,
  shade,lead,steel,brass,putty,light,paving} from './dormsKit.js'
import {glassCanopy,glassDoor,doorLamp} from './dormsJoinery.js'
import {doctorsWing,profile,plinth,white,silver,silverGrey,blue,concreteGrey} from './dormsSaws.js'
const service=0x82837e
function walkUp(ctx,g,L,p){
 const {rise,high}=p
 const h=high-plinth
 g.facade(0,plinth,.019,L,h,14,1,0x526068,0,
    {...concrete,style:'grid',trim:0x6b7476,ww:.987,wh:.579,glass:0x354c5e})
 for(let j=0;j<14;j++){
    const y=plinth+rise*j
    lip(g,0,y-.624,.373,L+.107,1.346,.478,j<2?p.brick:white)
    level(g,184,()=>{
       lip(g,0,y+.641,.403,L+.133,.123,.17,silverGrey,tin)
       skin(g,0,y+1.638,.031,L,.107,0x3e4649,tin)
       row(max(1,round(L/1.28)),1.16,x=>skin(g,x,y+.496,.036,.077,1.946,0x474947,tin))
    })
 }
 lip(g,0,high-.654,.404,L+.165,1.123,.481,white)
}
function truss(g,W,H){
 // The beam in front of the roof lift is open to the sky.
 const dz=3.781,h=3.147,apex=1.107
 for(const z of [apex,-dz]){
    slab(g,0,H-.049,z,W,.289,.269,silverGrey,tin)
    slab(g,0,H+h,z,W+.542,.319,.488,white,stone)
    const n=4
    rowOf(n,W,(x,i,w)=>{
       const A=x-.5*w,B=x+.5*w
       for(const v of [A,B])line(g,v,H+.162,x,H+h+.087,z,.245,.201,silver,tin)
       if(i===n-1)post(g,B,H+.161,z,.184,h,.201,silverGrey,tin)
       post(g,A,H+.161,z,.184,h,.201,silverGrey,tin)
    })
 }
 for(const s of duo){
    slab(g,s*W*.5,H+h,-(dz-apex)*.5,.294,.312,dz+apex,white)
    slab(g,s*W*.5,H+.122,-(dz-apex)*.5,.301,.242,dz+apex,silver)
    bridge(g,[s*W*.5,H+.26,-dz],[s*W*.5,H+h,apex],.207,.218,silver,tin)
 }
 level(g,184,()=>row(5,W/4,x=>{
    slab(g,x,H+h+.058,-(dz-apex)*.5,.147,.152,dz+apex,silver,tin)
    slab(g,x,H+.126,-(dz-apex)*.5,.161,.091,dz+apex,steel,tin)
 }))
}
function door(ctx,g,p){
 const {n}=p
 // Recessed entry, paired centre panels and narrow brick corner returns.
 const W=8.781
 slab(g,0,.111,-2.478,W,3.447,5.187,0x715349,brick)
 slab(g,0,.096,.762,W+.812,.353,1.888,0xbfae96)
 stair(g,0,.105,1.698,W+.927,.339,.733,2)
 glassDoor(ctx,g,0,.452,.186,5.979,2.687,0x595652,6)
 for(const s of duo){
    panel(g,3.749*s,.177,.577,.968,3.267,1.317,p.brick,brick)
    panel(g,3.741*s,.166,.609,1.018,.617,.461,concreteGrey)
    slab(g,3.486*s,.092,2.242,.493,.321,.489,0xb5aa9a,stone)
    g.cyl(3.487*s,.414,2.242,.134,.135,2.993,silverGrey,8,tin)
    doorLamp(ctx,g,3.658*s,2.387,.727)
 }
 glassCanopy(g,0,3.281,-.11,9.377,3.187,7)
 lip(g,0,3.033,3.201,9.517,.366,.466,0x858983,tin)
 level(g,184,()=>{
    for(const s of duo){
       skin(g,3.642*s,3.211,3.214,1.491,.085,0xffe0b5,light)
       lamp(ctx,g,3.627*s,3.033,3.211,.832)
    }
 })
 plate(g,'紫荆公寓 '+n+' 号楼',0,3.363,3.224,5.736,.898,0x446683)
}
function centre(ctx,g,p){
 const {H,rise,high,n}=p
 const r=g.b.rings[0],L=r[2],M=r[3],R=r[4]
 const F=point(L,M,.455),J=point(M,R,.545)
 const K=point(L,R,.327),N=point(L,R,.673)
 const chain=[L,F,K,N,J,R]
 // The central staircase turns towards the avenue. Its two outer fins
 // are part of the measured V, not slices of a single rectangular tower.
 for(let j=0;j<5;j++){
    const a=chain[j],b=chain[j+1]
    rule(g,a,b,t=>{
       if(j===0||j===4){
          skin(g,0,.133,.024,t+.017,H,white)
          lip(g,0,.126,.102,t+.046,rise*2+plinth,.148,p.brick,brick)
          lip(g,0,.097,.203,t+.091,.78,.244,putty)
          for(let i=2;i<14;i+=2){
             const y=plinth+rise*i
             skin(g,0,y-.119,.042,t,.141,concreteGrey)
             level(g,146,()=>lip(g,0,y+.006,.113,t,.043,.147,silver))
          }
          const s=j===0?-1:1
          panel(g,s*t*.459,plinth+.102,.216,t*.086,H-plinth+.081,.452,white)
          if(j===4)plate(g,String(n),0,5.728,.143,2.194,1.738,0x445d80,0xffedce)
       }else{
          walkUp(ctx,g,t,p)
          panel(g,0,.096,.17,t+.066,2.327,.409,0x664642,brick)
       }
       lip(g,0,high+.242,.456,t+.251,.462,.67,silver)
       lip(g,0,high+.642,.482,t+.353,.172,.934,silverGrey,tin)
    })
 }
 const hatch=[F,K,N,J,M]
 g.cap([hatch],H+.029,p.roof,roof)
 rule(g,L,R,W=>{
    door(ctx,g,p)
    truss(g,W*.681,H+.13)
    const z=-8.611
    slab(g,0,H-.418,z,W*.682,4.586,8.283,p.white)
    slab(g,0,H+4.164,z,W*.701,.351,8.477,white,wall)
    top(g,0,H+4.52,z,W*.653,7.618,0x82877d,roof)
    for(const side of duo){
       g.frame(0,z+side*4.143,side>0?0:PI,()=>{
           row(4,W*.131,x=>grille(g,x,H+1.349,.032,1.519,1.64,service,5))
           lip(g,0,H+3.686,.157,W*.691,.14,.432,silverGrey,tin)
       })
       g.frame(side*W*.339,z,-Q*side,()=>{
          slab(g,0,H-.206,.015,4.311,2.13,.167,0x9c9c93)
          panel(g,0,H+.054,.247,2.795,2.168,.35,0x858980,tin)
          level(g,146,()=>{
             skin(g,0,H+.173,.253,.063,1.976,steel,tin)
             g.beam([-.096,H+.833,.341],[.102,H+.833,.341],.034,brass,4,tin)
          })
       })
    }
    housing(g,W*.125,H+4.502,z-1.111,2.193,1.359,1.051,concreteGrey,0x727874)
    level(g,184,()=>{
       for(const s of duo)g.cyl(-W*.169+s*.372,H+4.521,z-2.022,.099,.099,.964,silverGrey,7,tin)
       duct(g,-W*.17,H+4.556,z-1.541,-W*.17,z+2.062,.443,.397,0x6f767b)
    })
 })
}
function northernLift(ctx,g,L,p,i){
 const {H,high,rise}=p,s=i===7?1:-1
 const a=L*.231
 // North faces are narrow service windows and a broad stair recess.
 g.facade(0,plinth,.024,L,high-plinth,14,6,p.white,0,
     {...concrete,ww:.482,wh:.517,glass:0x4a606a,trim:0xb2b0a9})
 g.frame(a*s,.195,0,()=>{
    const B=L*.315
    g.facade(0,.083,.038,B,high-.081,15,2,blue,0,
        {...curtain,glass:0x435661,trim:0x687373})
    for(const v of duo)panel(g,v*B*.5,.076,.773,.649,H-.031,1.028,white)
    for(let j=0;j<14;j++)lip(g,0,plinth+rise*j-.273,.316,B+.147,.542,.414,j<2?p.brick:silver)
    panel(g,0,.091,.32,B-.463,2.166,.691,0x776f69,tin)
    grille(g,0,.377,.342,B-.68,1.576,0x8e8f89,7)
 })
 lip(g,0,high-.146,.811,L+.163,.812,1.017,white)
 lip(g,0,H-.127,.887,L+.235,.187,1.42,silverGrey,tin)
 slab(g,-s*L*.124,H-.146,-5.394,L*.632,3.766,8.151,white)
 slab(g,-s*L*.124,H+3.605,-5.394,L*.641,.216,8.304,0xa3a49e)
 top(g,-s*L*.124,H+3.825,-5.403,L*.593,7.352,0x737b79,roof)
 for(const v of duo)g.frame(-s*L*.124,-5.394+v*4.073,v>0?0:PI,()=>{
    row(4,L*.129,x=>grille(g,x,H+1.368,.053,1.122,1.474,0x747675,4))
    lip(g,0,H+3.128,.146,L*.638,.161,.389,silver)
 })
 const x=s*L*.286
 housing(g,x,H+.039,-4.734,2.672,4.441,1.198,0xa5a594,0x7e8178)
 level(g,184,()=>{
    duct(g,x,H+.313,-7.117,x,-9.693,.632,.577,service)
    duct(g,x,H+.313,-9.693,-x*.226,-9.693,.652,.564,service)
    for(let j=0;j<4;j++){
       const X=x+(j%2-.5)*1.166,Z=j<2?-5.743:-3.61
       g.cyl(X,H+1.338,Z,.459,.441,.221,0x596466,9,tin)
       g.cyl(X,H+1.568,Z,.317,.317,.027,steel,9,shade)
    }
 })
}
function end(ctx,g,L,p,i){
 const {high,H,n,rise}=p
 const side=i===6||i===14,slot=i===8||i===12
 const align=i===10||slot
 const width=i===10?3:side?4:2
 if(side&&!(n===14&&i===14||n===17&&i===6))return
 g.facade(0,plinth,.052,L,high-plinth,14,width,white,0,
    {...concrete,style:slot?'slit':'normal',ww:align?.642:.389,wh:slot?.744:.511,glass:0x435361,trim:0x8d9090})
 if(align){
    for(let j=0;j<14;j++){
       const y=plinth+j*rise
       lip(g,0,y-.197,.289,L+.041,.456,.417,j<2?p.brick:0xc9c8ba)
    }
    for(const s of duo)panel(g,s*(L*.5-.318),plinth,.45,.69,H-plinth,.541,white)
 }else{
    for(const s of duo)panel(g,s*(L*.5-.288),plinth,.212,.618,high-plinth+.15,.325,p.white)
    if(side)drop(g,-L*.5+.848,.252,H-.376)
 }
 panel(g,0,.109,.091,L,plinth-.094,.214,p.brick,brick)
 lip(g,0,.131,.16,L,.628,.296,putty)
 lip(g,0,high-.311,.323,L+.167,.943,.582,white)
 lip(g,0,H-.137,.401,L+.264,.168,.732,silverGrey,tin)
 if(i===10){
    glassDoor(ctx,g,0,.231,.233,3.512,2.327,steel,4)
    glassCanopy(g,0,2.514,.114,4.768,1.609,4)
    slab(g,0,.061,.651,4.613,.216,1.431,concreteGrey)
    for(const s of duo)doorLamp(ctx,g,2.513*s,2.136,.221)
 }else grille(g,0,.857,.159,min(L*.548,3.833),1.132,0x837a72,4)
}

// The south-facing roof contains eight sloping frames. On the west V
// the membrane is notably darker than the fresh concrete on its neighbour.
function roofStrip(g,L,p,i){
 const {H,n}=p,s=i===1?1:-1
 const glazed=n===15||n===16
 const W=L-8.673
 const muted=[0x666d6b,0x88908b,0x828a81,0x929684][n-14]
 const tintA=n===14?0x515f60:glazed?0x9d9e93:0x777e79
 top(g,0,H-.042,-3.291,L-.369,6.594,tintA,roof)
 rowOf(8,W,(x,j,d)=>{
    g.frame(x-s*.72,-2.476,-.164*s,()=>{
       const X=d*.417,Z=1.652,Y=H+.031
       const u=i=>[i*X,Y+.126,Z],v=i=>[i*X,Y+.899,-Z]
       g.quad(u(-1),v(-1),v(1),u(1),tint(muted,.931+.128*g.rand()),tin)
       bridge(g,v(-1),v(1),.115,.132,silver,tin)
       for(const side of duo){
          bridge(g,u(side),v(side),.14,.131,silver,tin)
          level(g,184,()=>{
             post(g,X*side,H-.061,-Z,.123,1.049,.136,lead,tin)
             bridge(g,[X*side,H,-Z+.726],v(side),.076,.087,silverGrey,tin)
          })
       }
       level(g,184,()=>{
          bridge(g,u(0),v(0),.113,.101,silverGrey,tin)
          for(const side of duo)bridge(g,u(.5*side),v(.5*side),.062,.069,service,tin)
          bridge(g,u(-1),u(1),.114,.123,silverGrey,tin)
       })
    })
 })
 duct(g,-s*W*.374,H+.034,-6.099,s*W*.412,-6.099,.661,.48,0x9b9b91,3.197)
 row(6,W/6,(x,j)=>{
    if(j===0||j===5)return
    if(n===15||n===16||j%2){
       if(n===14&&j===3){
          for(const s of duo)post(g,x+.734*s,H-.211,-8.301,.67,1.469,.787,silver)
          return
       }
       housing(g,x,H-.063,-8.067,2.454,1.527,.675,0xbfbfb4,0x7c847e)
       level(g,184,()=>{
          for(const s of duo){
             g.cyl(x+s*.627,H+.725,-8.063,.482,.474,.141,service,9,tin)
             g.cyl(x+s*.627,H+.853,-8.054,.367,.367,.054,steel,9,shade)
          }
       })
    }
 })
}
export function doctors(ctx){
 for(const [id,n] of [[489,14],[419,15],[488,16],[487,17]]){
    const g=craft(ctx,id,'doctor-'+id),p=profile(n),rings=g.b.rings
    const H=p.H
    g.cap(rings,.129,0x978f82,paving)
    g.extrude(rings,plinth-.237,H-plinth+.096,p.white,wall,p.roof,roof)
    edges(g,rings[0],(L,i)=>{
       if(i===1||i===4||i===9||i===11){
          doctorsWing(ctx,g,L,p,i)
          if(i===1||i===4)roofStrip(g,L,p,i)
       }else if(i===7||i===13)northernLift(ctx,g,L,p,i)
       else if(i!==2&&i!==3)end(ctx,g,L,p,i)
       if(i===6&&n<17||i===14&&n>14)return
       // Keep a continuous weathering strip where the four paired decks turn.
       lip(g,0,H-.234,.027,L+.091,.286,.458,concreteGrey,tin)
    })
    centre(ctx,g,p)
    g.emit()
 }
}
