// The first street corner east of the south-facing gate. Its returns are
// visible in the background of the stone inscription. The courtyard and
// the rounded return are surveyed. The roof machinery is an interpretation.
import {section,k,Q,PI,cos,sin,slab,post,bead,top,skin,bays,ring,area,
   M,L,middle,row,BOTH,skylight,roofRoom,condensers,duct,porch,square,
   blueGlass,trees,bed,edgeCap,alum} from './techKit.js'
const opal=0xe3e1d9,ribbon=0xa69d92,plinth=0x8c8884,tin=0xb3b5ae,glass=0x54717c,
 sky=0x80999f,lead=0x4e565c,warm=0xcdc2b6
const loop=[[-34.21,25.18],[3.42,25.18],[34.18,25.18],[34.18,-42.472],[-17.864,-42.472],
            [-17.864,-51.042],[-30.946,-51.042],[-30.946,-27.057],[-34.21,-27.057]]
const court=area(0,-8.965,34.677,32.528).reverse()
const roof=27.237,body=26.774
function walls(ctx,g){
 g.cap([loop,court],roof,ribbon,k.roof)
 g.cap([loop,court],.063,plinth,k.stone)
 for(const side of [loop,court])ring(g,side,(w,index)=>{
    slab(g,0,.012,-.104,w+.03,.604,.29,plinth)
    const inner=side===court,front=!inner&&!index
    const back=inner||index===3||index===5
    const n=Math.max(1,Math.round(w/(inner?3.812:3.288)))
    const base=back?.91:.843,width=w/n
    const clear=!inner&&index===7
    if(front){
       // A short canopy lands on the top of three broad steps opposite
       // the circular forecourt. Glazing is recessed behind the cheeks.
       const x=3.397
       const a=w*.5+x-5.89,b=w*.5-x-5.89
       bays(g,a,.502,3.83,1,5,{x:-w*.5+a*.5,metal:tin,c:warm,glass,ww:.782,wh:.658,depth:.173})
       bays(g,b,.502,3.83,1,3,{x:w*.5-b*.5,metal:tin,c:warm,glass,ww:.799,wh:.658,depth:.173})
       porch(ctx,g,x,.615,.079,11.84,3.684,6,lead,blueGlass,{depth:3.136,pad:1.834,base:.138,shade:opal,lit:.068})
       for(const t of BOTH){
          slab(g,x+t*5.599,.11,.053,.632,4.142,1.749,plinth)
          g.cyl(x+t*5.681,.44,2.759,.231,.222,3.795,tin,12,k.metal)
       }
    }else if(!clear){
       bays(g,w,.391,3.951,1,n,{c:plinth,glass,ww:.83,wh:.64,depth:.148,metal:tin,seam:0})
    }else post(g,0,.391,0,w,3.952,.215,warm)
    if(clear||w<4.5)post(g,0,4.271,-.103,w,22.52,.211,opal)
    else{
       bays(g,w,4.273,body-4.273,6,n,{c:opal,wh:.594,ww:.946,metal:tin,glass,depth:.208,
         style:'ribbon',horizontal:true,base:0,seam:2.16,fillet:true})
       if(!back){
          for(const s of BOTH)slab(g,s*(w/2-base*.5),.399,.012,base,26.44,.348,warm)
          middle(g,()=>row(n,width,(u,i)=>{
             if((i+1)%4)return
             slab(g,u+width*.437,4.29,.048,.186,22.57,.247,ribbon)
          }))
       }
    }
    for(const y of [4.183,11.676,19.174,26.674])slab(g,0,y,0,w+.157,.184,.269,ribbon)
    edgeCap(g,w,body,0,opal,.393,.494)
    M(g,()=>{
       bead(g,0,body+.405,.081,w+.19,.079,.461,tin,k.metal)
       for(const y of [8.039,15.464,22.973])bead(g,0,y,.027,w,.092,.194,warm)
    })
 })
 for(const s of BOTH){
    const X=s*25.94,Z=s>0?-8.411:2.172
    roofRoom(g,X,roof,Z,9.711,19.421,2.739,tin,alum,6)
    condensers(ctx,g,X,roof+2.883,Z,4,Q,.864)
    duct(g,X-s*5.699,roof,Z,24.069,.762,.48,tin,Q)
    duct(g,X,roof,Z-10.793,11.744,1.133,.604,tin)
    duct(g,X,roof,Z+10.797,11.744,1.133,.604,tin)
    condensers(ctx,g,X-s*2.712,roof,-31.363,5,0,1.043)
 }
 skylight(g,-1.71,roof,16.317,25.718,8.663,.949,0,sky,{n:10})
 roofRoom(g,-5.31,roof,-35.724,7.632,5.622,2.579,warm,ribbon,4)
 top(g,0,.169,-8.956,35,32.6,warm,k.pave)
 slab(g,0,.171,-8.956,22.62,.193,18.663,0x77834b,k.grass)
 ctx.clear(g,0,-8.942,35,33.6,true,true)
 trees(ctx,g,[[-6.86,-5.45,10.337,'ginkgo',0,.97,.37],[4.27,-9.01,12.762,'plane',2,1.087,.36],
    [-4.57,-15.286,8.104,'scholar',1,.88,.36]])
}
function wing(ctx,g){
 const arc=Array.from({length:15},(_,j)=>[11.294+22.865*sin(Q*j/14),28.071+22.865*cos(Q*j/14)])
 const outline=[[3.489,24.751],[3.489,50.934],...arc,[34.16,24.751]]
 g.cap([outline],10.047,0x9a958c,k.roof)
 ring(g,outline,(w,i)=>{
   if(i===outline.length-1)return
   const n=Math.max(1,Math.round(w/2.774))
   post(g,0,.02,-.06,w+.044,9.728,.123,glass,k.dark)
   slab(g,0,.024,-.01,w+.078,.743,.162,plinth)
   for(const y of [.759,5.332]){
      slab(g,0,y+.692,0,w+.08,.137,.218,tin,k.metal)
      slab(g,0,y+3.344,0,w+.08,.135,.259,tin,k.metal)
      M(g,()=>slab(g,0,y+2.769,.015,w+.107,.091,.203,ribbon,k.metal))
   }
   row(n,w/n,u=>slab(g,u-w*.5/n,.536,.014,.198,9.283,.228,alum,k.metal))
   slab(g,0,4.469,0,w+.144,.917,.284,opal)
   edgeCap(g,w,9.284,0,warm,.404,.778)
 })
 skylight(g,16.75,10.062,34.249,11.657,8.417,1.006,-.115,0x546879,{n:6})
 condensers(ctx,g,29.51,10.07,29.226,3,Q,.905)
}
export function crystal(ctx){
 const g=section(ctx,733,'liquid')
 walls(ctx,g)
 wing(ctx,g)
 // The sidewalk widens on the entry side and returns to the north.
 square(ctx,g,-37.161,-2.698,6.109,54.34,.131,0xbdb1a4,0,3.214)
 square(ctx,g,37.326,-11.328,6.508,71.631,.117,0xb4a999,0,3.621)
 square(ctx,g,9.316,-45.051,54.114,5.604,.153,0xbfb3a5)
 square(ctx,g,36.029,43.819,66.413,36.808,.127,0xb9afa4,0,4.419)
 for(const s of BOTH){
   const x=s*39.153
   for(let i=0;i<3;i++){
      const z=10.719-i*13.387
      bed(ctx,g,x,z,8.479,1.654,Q,(i+2)%4,1.041,.353,.143)
      trees(ctx,g,[[x,z,8.364+2.884*sin(i*4.17+s),'ginkgo',i,0,.341]])
   }
 }
 bed(ctx,g,18.788,56.788,27.697,2.18,0,1,.991,.396,.128)
 trees(ctx,g,[[9.732,56.665,10.819,'plane',1,1.121,.396],[22.651,56.576,9.235,'scholar',2,1.131,.396]])
 for(const z of [-22.632,2.926,25.034])ctx.garden.pole(g,36.82,z,.156,1.087,.373,.197)
 g.emit()
}
