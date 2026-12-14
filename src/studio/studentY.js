// Three Y towers. The two halves of 14 are not mirror copies: the three
// short chords and the three end walls change index in the eastern half.
import {site,edges,row,duo,tint,round,min,entry,glassCanopy,skin,slab,bead,top,lip,ledge,drop,
  grille,apron,terrace,condensers,housing,duct,bay,brick,stone,wall,roof,tin,shade,iron,cream,M,L,
  W,cooler,lead} from './studentKit.js'
import {galleries} from './studentBalconies.js'
const front=0xe4d3b6,sill=0xb49a78,salt=0xc2b296,mat=0x8c8074
function core(g,outline,h,H){
 const f=.925
 const loop=outline.map(([x,z])=>[g.hx+(x-g.hx)*f,g.hz+(z-g.hz)*f])
 g.cap([loop],H-.14,0x98958b,roof)
 edges(g,loop,(w,k)=>{
    skin(g,0,h-.166,0,w,H-h+.147,k%2?0xcebc9f:0xb7a18b,wall)
    ledge(g,0,H-.152,0,w+.136,.155,.152,salt)
    if(k%2===1){
       grille(g,0,h+.467,.024,w*.41,H-h-1.011,0x827465,5)
       for(const s of duo)bead(g,s*w*.276,h+.094,.04,.187,H-h-.218,.143,front,wall)
    }else W(g,()=>{
       skin(g,0,h+.278,.007,w*.474,H-h-.694,0x8b8271,wall)
       bay(g,0,h+.621,.023,w*.344,H-h-1.367,1,2,sill,iron,.822,.81,wall,'normal')
       lip(g,0,h+.571,.23,w*.417,.127,.242,cream,stone)
    })
 })
 M(g,()=>{
    const x=g.hx,z=g.hz
    for(const s of duo){
       top(g,x+1.827*s,H-.131,z,.081,5.011,0x787468,stone)
       top(g,x,H-.123,z+1.885*s,6.433,.082,0x787468,stone)
    }
    slab(g,x-.791,H-.149,z+1.687,1.477,.109,1.307,lead,tin)
 })
}
function tip(ctx,g,w,inside,cap){
 const {H,F,P,tall:h,red:b}=g
 const W=min(4.721,w*.39)
 apron(g,w,P+.017,0x937863)
 skin(g,0,P,0,w,h-P,b,brick)
 bay(g,0,P,.06,W,H*F,F,2,0xa38a73,0x64564b,.761,.729,wall,'grid',0x31505b)
 for(const s of duo){
    const u=s*(W/2+.174)
    bead(g,u,.05,.231,.361,h+.625,.555,front,wall)
    bead(g,s*(w/2-.358),.034,.019,.736,h+.209,.095,tint(b,.899),brick)
    M(g,()=>skin(g,u-s*.095,P+.19,.521,.059,h-P-.194,0xb6a58f,wall))
 }
 for(let j=0;j<F;j++){
    const y=P+j*H
    lip(g,0,y-.049,.495,W+.458,.253,.485,cream)
    M(g,()=>{
       lip(g,0,y+.294,.272,W-.082,.118,.256,sill)
       for(const s of duo)skin(g,s*(W*.5+.683),y+H*.72,.016,.695,.116,tint(b,.812),brick)
    })
 }
 if(inside){
    glassCanopy(g,0,3.153,.366,W+.63,1.896,4,0x648998)
 }else{
    for(const s of duo){
       const u=s*(w*.5-1.328)
       for(let j=0;j<F;j++)M(g,()=>{
          const y=P+j*H+1.238
          skin(g,u,y,.02,.418,.656,0x704130,shade)
          L(g,()=>row(3,.192,z=>skin(g,u,y+.285+z,.037,.383,.06,0xae6c47,brick)))
       })
    }
 }
 // Paired ventilation boxes occupy the outer tip of each flat roof.
 const z=cap?-3.541:-3.129
 housing(g,.094,h,z,w*.338,2.627,cap?1.668:1.514,0xb4a798,0x7d756d)
 if(cap)condensers(ctx,g,.601,h,z-2.703,2,.806)
 else M(g,()=>duct(g,-w*.172,h+.104,z-2.639,w*.211,z-2.639,.364,.336,0x9b968a))
}
function neck(ctx,g,w,i,door){
 const {H,F,P,tall:h,red:b}=g
 skin(g,0,.017,0,w,h,b,brick)
 const d=door?1:0
 bay(g,0,P+H*d,.071,w*.593,(F-d)*H,F-d,1,0x996e59,0x735e49,.579,.687,brick,'normal',0x39515a)
 for(let j=d;j<F;j++){
    const y=P+H*j
    lip(g,0,y+.366,.289,w*.455,.183,.251,salt)
    M(g,()=>skin(g,0,y+2.654,.178,w*.393,.108,tint(b,.842),brick))
 }
 for(const s of duo)drop(g,s*(w*.5-.827),.211,h-.092,0x917763)
 if(door){
    entry(ctx,g,0,.164,g.b.name,min(4.879,w-.728),.489,0x486369,front,2.126)
    for(const s of duo)ctx.yard.pot(g,s*2.996,1.77,.094,.823,'white')
 }
}
function flank(ctx,g,w,i,big){
 const {H,F,P,tall:h,red:b}=g
 const bands=big?6:4,e=.703
 apron(g,w,.568,0x9b836d)
 for(const t of duo){
    const u=t*(w-e)*.5
    skin(g,u,P,.008,e,h-P,b,brick)
    bead(g,t*(w*.5-.158),.026,.176,.322,h+.126,.421,tint(b,.882),brick)
 }
 const W=w-2*e
 const n=round(W/3.619)
 const d=(i%4===0?1.329:1.196)*(big?1.037:1)
 galleries(ctx,g,W,H,F,b,{y:P,n,d,low:1,pier:true,trim:big?0xead6b8:0xe3d3bd,
    screen:i%2===0,brickFront:false})
 lip(g,0,h-.034,d+.151,W+.395,.194,d+.187,front)
 for(const s of duo){
    const p=s*(W/2+.224)
    drop(g,p,.383,h,0x9c846a)
 }
 M(g,()=>row(n,W/n,(x,j)=>{
    lip(g,x,1.084,.295,W/n*.792,.136,.329,sill)
    if((i+j)%3===2)cooler(ctx,g,x+.478,.552,.182,.752)
 }))
 // A short, offset rooftop screen behind each row of balconies.
 if(big)M(g,()=>duct(g,-w*.29,h+.169,-1.661,w*.264,-1.661,.328,.289,0x9e968a))
}
function tower(ctx,id){
 const g=site(ctx,id),r=g.b.rings[0],big=id===438,east=id===471
 const T=big?27.2:24.1,P=.421,F=big?8:7,H=big?3.021:3.014
 const h=P+H*F,b=big?0xb0654b:east?0xb57455:0xb56e52
 const necks=east?[2,6,10]:[1,5,9]
 const central=necks.flatMap(i=>[r[i],r[i+1]])
 const x=central.reduce((a,p)=>a+p[0],0)/6,z=central.reduce((a,p)=>a+p[1],0)/6
 Object.assign(g,{P,H,F,tall:h,red:b,hx:x,hz:z})
 g.cap([r],h,0xa69b8a,roof)
 edges(g,r,(w,i)=>{
    const end=east?i%4===0:i%4===3,hub=necks.includes(i)
    if(end)tip(ctx,g,w,(east&&i===0||id===470&&i===3),big)
    else if(hub)neck(ctx,g,w,i,i===(big?5:east?2:1))
    else flank(ctx,g,w,i,big)
    terrace(g,w,h,0xc4b296,0xb6a895,.613,.289)
    if(hub||end)ledge(g,0,h-.213,.052,w+.191,.347,.219,front)
 })
 core(g,central,h,T)
 g.emit()
}
export function towers(ctx){
 tower(ctx,470);tower(ctx,471);tower(ctx,438)
}
