// W houses. One ivory return and one dark sunroom stack share a 5 m bay.
// Keep actual room faces in the wall pass for independent light and blinds.
import {level,skin,top,slab,post,lip,panel,rule,row,rowOf,duo,Q,min,max,round,sin,tint,pick,grille,drop,
  lamp,concrete,lead,graphite,stone,wall,shade,brick,wood,tin,light,paving,steel} from './dormsKit.js'
import {cooler,towel} from './dormsJoinery.js'
export const plinth=2.536,white=0xeee9d9,silver=0xd4d2c8,silverGrey=0xa1a3a1,blue=0x415260,
   deep=0x364654,concreteGrey=0xb5b3a8
const cladding=[0xd5d6cd,0xded9ce,0xe1ddce,0xdad7cd]
export function profile(n){
  const H=n<16?46.17:46.82,rise=(H-plinth-.728)/14
  return {n,H,rise,high:H-.728,
    white:cladding[n-14],
    brick:[0xaf6556,0xb76252,0xc16c59,0xb46357][n-14],
    roof:[0x85877d,0xb8b6aa,0x9e9d90,0x97988a][n-14]}
}
const palette=[0x3f5361,0x3f505c,0x455864,0x455663,0x45545e,0x4a5a5e]
const detail=[0xa6a89e,0x9c9e99,0x929897,0xa8a79c]
// Galvanised drying rails and perforated caps below the opening.
// Frame geometry is shared by the eight long elevations under their own LOD.
function screen(g,style){
 const hue=[0xcdcfc2,0xb2b5b1,0x93a3a5,0xc8c7b6][style]
 const side=style===1?1:-1
 level(g,267,()=>{
    skin(g,0,.936,.067,3.914,.121,0x98a0a0,tin)
    skin(g,side*.486,.369,.064,2.038,.519,hue,tin)
 })
 level(g,146,()=>{
    top(g,0,1.057,-.014,3.914,.162,0x98a0a0,tin)
    skin(g,0,.088,.036,3.931,.086,0x647077,tin)
    top(g,side*.486,.888,-.014,2.038,.157,hue,tin)
    for(const s of duo)skin(g,s*1.842,.156,.073,.052,.861,steel,tin)
    for(let j=0;j<3;j++)skin(g,0,.302+.189*j,.055,3.875,.043,0x788287,tin)
    for(const s of duo)skin(g,s*.616,.185,.09,.066,.83,steel,tin)
    level(g,105,()=>{for(let j=0;j<7;j++)skin(g,.472*side,.424+j*.061,.08,1.809,.028,0x7e898b,tin)})
    lip(g,-side*1.051,.372,.098,.829,.502,.148,hue,tin)
    skin(g,-side*1.053,.421,.108,.739,.381,0x60717a,tin)
 })
 level(g,84,()=>{
    row(6,.106,u=>skin(g,u-side*1.051,.442,.121,.047,.331,0x96a49f,tin))
    row(13,.307,u=>skin(g,u,.148,.062,.026,.824,0xa4a8a3,tin))
    skin(g,0,.998,.089,3.842,.036,0xcfd0c5,tin)
    for(const x of [-1.376,.323])panel(g,x,.31,.112,.116,.078,.257,lead,tin)
 })
}
const screens=[0,1,2,3].map(i=>g=>screen(g,i))
function shelf(g){
 level(g,184,()=>{
    lip(g,0,0,.094,2.426,.127,.159,0xc8c7bb,tin)
    skin(g,-.296,.101,.006,.073,1.935,0x4e5559,tin)
    skin(g,0,1.498,.024,2.292,.089,0x535456,tin)
 })
 level(g,84,()=>{
    for(const s of duo)skin(g,1.092*s,.054,.016,.068,1.943,0x6a6560,tin)
    skin(g,.531,.111,.021,.049,1.857,graphite,tin)
    lip(g,0,1.994,.08,2.42,.125,.164,concreteGrey,tin)
    skin(g,-.451,.914,.042,.055,.243,silver,tin)
 })
}
function dormBay(ctx,g,w,p,reverse,luminous,upper){
 const {high,rise,brick:tile}=p
 // The outgoing corner bends a little way round the drying rack. Each
 // terminal bay turns white on the outer end of the wing.
 const s=reverse?-1:1
 const stonework=luminous?white:p.white
 const inlay=luminous?0xacaeac:pick(g.rand,detail)
 const rail=luminous?0xc2c0b8:0x728087
 const c=luminous?0x989b9b:pick(g.rand,[0x48545c,0x4e5d64,0x52616a,0x53616b])
 const glass=pick(g.rand,palette)
 const W=w-.716,width=W*.5,head=high-plinth
 g.facade(0,plinth,.132,W,head,14,1,c,0,{...concrete,style:'grid',glass,trim:0x718085,ww:.926,wh:.774})
 for(const t of duo){
    const ending=t===s
    const X=t*width
    g.frame(X,.47,-t*Q,()=>{
       skin(g,0,plinth,0,.924,head,ending?0x616d70:0x798389,tin)
       for(let j=0;j<14;j++){
          const y=plinth+rise*j
          level(g,267,()=>{
             skin(g,0,y+1.119,.017,.733,1.49,0x455563,shade)
             skin(g,0,y+1.062,.024,.899,.123,inlay,tin)
          })
       }
    })
    const col=luminous?stonework:ending?0x626e70:0x53636d
    panel(g,X+.171*t,plinth-.103,.938,.378,head+.236,.979,col,luminous?wall:tin)
    if(ending){
       lip(g,X+.019*t,plinth,.988,.112,head,.09,rail,tin)
       level(g,184,()=>skin(g,X+t*.328,plinth,.963,.041,head,deep,tin))
    }
 }
 for(let j=0;j<14;j++){
    const y=plinth+j*rise
    const tone=tint(inlay,.984+.051*sin(.124*j+(upper?1:0)))
    skin(g,0,y-.155,.882,W+.035,.301,tone,tin)
    level(g,267,()=>{
       top(g,0,y+.146,.3615,W+.035,1.041,tone,tin)
       skin(g,0,y+.143,.145,W,.241,tint(c,.76),shade)
       lip(g,0,y-.204,.946,W+.082,.068,.266,rail,tin)
       skin(g,0,y+.747,.192,.078,2.153,steel,tin)
    })
    const k=g.rand()<.61?0:1+Math.floor(g.rand()*3)
    ctx.modules.repeat('doctoral-screen-'+k,screens[k],g,0,y,.813,0,min(W/3.923,1.117))
    if(g.rand()<.207)towel(ctx,g,(g.rand()-.547)*2.381,y+1.104,.967)
    if(g.rand()<.123)cooler(ctx,g,-1.169*s,y+.333,1.044,.887)
    if(g.rand()<.161)level(g,146,()=>{
       slab(g,s*1.117,y+.993,1.02,.669,.149,.249,0x865442,wood)
       const kind=pick(g.rand,['lilac','apricot','rose','box'])
       ctx.garden.plant(g,kind,s*1.122,1.044,.502,y+1.057)
    })
 }
 // The ends of the two lowest storeys carry a muted red facing.
 if(luminous)panel(g,s*(w*.5-.208),plinth,.997,.462,rise*2,.212,tile,brick)
}
function bow(ctx,g,w,p,j){
 const {high,rise,brick:tile}=p
 const H=high-plinth,v=w*.5
 const glass=pick(g.rand,palette)
 // Raked window front, narrow glass return, short recessed white panel.
 const A=[-v,.087],B=[-v+.634,1.119],C=[1.016,1.119],D=[1.503,.087],E=[v,.087]
 for(const [k,L,R] of [[0,A,B],[1,B,C],[2,C,D],[3,D,E]]){
   const opaque=k===3
   rule(g,L,R,t=>{
      const style={...concrete,style:'grid',ww:opaque?.494:k===1?.853:.879,wh:opaque?.468:.604,glass,trim:0x646361}
      g.facade(0,plinth,0,t,rise*2,2,1,tile,0,style)
      g.facade(0,plinth+rise*2,0,t,rise*12,12,1,white,0,style)
      for(let i=0;i<14;i++){
         const y=plinth+i*rise
         const c=i<2?0xa55447:0xdad8c9
         const band=()=>skin(g,0,y-.214,.084,t+.042,.561,c,stone)
         if(k===1)band()
         else level(g,267,band)
         level(g,184,()=>{
            top(g,0,y+.347,.0015,t+.042,.165,c,stone)
            skin(g,0,y+.286,.099,t,.046,tint(c,1.119),stone)
         })
         if(k===1)ctx.modules.repeat('doctoral-ledge',shelf,g,0,y+.564,.056)
      }
   })
 }
 panel(g,-v+.668,plinth,.191,.241,H,.294,white)
 panel(g,v-.118,plinth,.286,.212,H,.343,p.white)
 if((j&1)===0)drop(g,v-.286,.337,high+.022,0xb4b1a9)
 for(let j=0;j<14;j++){
    if(g.rand()<.334)cooler(ctx,g,1.823,plinth+j*rise+.294,.214,.772)
 }
 top(g,-.347,high+.027,.577,w-.652,1.171,concreteGrey,stone)
}
function bikeVault(ctx,g,L,n,p,forward,s){
 const {bikes}=ctx.garden
 // Leave the aisles and most of the column bases open so that the
 // continuous paved parking strip reads even through two rows of trees.
 const W=L-1.561
 top(g,0,.138,-2.063,W+1.631,6.211,0x948b7d,paving)
 ctx.garden.clear(g,0,-2.063,W+1.631,6.211,false)
 const stations=max(3,round(W/7.221))
 rowOf(stations,W,(u,j,d)=>{
    for(const z of [-.324,-3.832]){
       post(g,u,.116,z,.579,plinth-.183,.555,0xc6bba9)
       level(g,184,()=>{
          slab(g,u,.097,z,.717,.496,.679,0x97948c)
          panel(g,u,1.826,z+.387,.669,.337,.76,0xa6907c)
          skin(g,u,1.257,z+.289,.581,.096,0xa65443,brick)
       })
    }
    if(j<stations-1){
       const x=u+d*.5
       lip(g,x,2.055,.171,d+.133,.305,.79,p.brick,brick)
       if(j%3!==2)bikes(g,x,-1.716,6+(j&1),0,.152,s,false)
       if(j%2===0){
          skin(g,x,2.172,.191,1.274,.089,0xffebb3,light)
          lamp(ctx,g,x,2.093,.209,.662,1)
       }
    }
 })
 level(g,184,()=>{
    for(const z of [-.926,-3.976])slab(g,0,2.11,z,L,.231,.186,0x74685e,tin)
    skin(g,0,.159,-4.679,L*.937,2.045,0x575353,shade)
    for(const x of [-.247*W,.247*W]){
       panel(g,x,.137,-4.531,6.214,2.171,.191,0x635956,tin)
       grille(g,x,.356,-4.313,5.827,1.646,steel,5)
    }
 })
}
export function doctorsWing(ctx,g,L,p,i){
 const forward=i===1||i===4,s=(i===1||i===11)?1:-1,high=p.high
 const n=forward?9:7
 const A=forward?3.166:1.894,B=forward?1.078:1.322
 // Nine bays of sunrooms and seven back windows between the lift cores.
 const W=L-A-B,t=W/n
 skin(g,0,plinth-.288,.017,L,.479,0x8d7d71,stone)
 rowOf(n,W,(x,j,w)=>{
    g.frame(x,0,0,()=>{
      if(forward)dormBay(ctx,g,w,p,s<0,j===(s<0?n-1:0),j%2)
      else bow(ctx,g,w,p,j)
    })
 },s*(B-A)*.5)
 for(const v of duo){
    const end=v===s,w=end?A:B,x=(L-w)*.5*v
    panel(g,x,plinth-.162,.729,w+.091,high-plinth+.199,.802,end?white:p.white)
    panel(g,x,plinth-.173,.775,w+.081,p.rise*2+.118,.089,p.brick,brick)
    level(g,184,()=>{
      if(end)for(let k=2;k<14;k+=2){
         skin(g,x,plinth+k*p.rise-.07,.736,w-.011,.09,concreteGrey,stone)
      }
    })
 }
 bikeVault(ctx,g,L,n,p,forward,s)
 lip(g,0,high-.152,forward?.991:1.247,L+.337,.812,forward?1.133:1.409,white,stone)
 lip(g,0,high+.639,forward?1.114:1.306,L+.464,.125,1.647,silverGrey,tin)
 level(g,184,()=>skin(g,0,high-.089,forward?1.001:1.253,L+.307,.132,0x95978e,tin))
}
