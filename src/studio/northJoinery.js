// Window glass is individual so each ground-floor opening can cast its own
// spill after dark. All metalwork shares a small number of profile meshes.
import {level,duo,Q,row,round,tint,pick,bead,top,slab,skin,lip,panel,lamp,ellipse,light,wall,
   tin,wood,pane,stone,shade,pewter,chalk,graphite,brass,lead,shadow,planter} from './northKit.js'

const sky=[0x435969,0x647575,0x466071,0x536864,0x394d5a,0x6e8387,0x849190,0x506475]
const reflected=[0x607785,0x93a19c,0x6e8386,0xadac9e,0x495f62,0x708797,0xc3c4bb,0x859496]
const drape=[0xbc9482,0xcebfaa,0xab866e,0xafa68a,0x799087,0x91a4ac]
const profiles={
  sun:[3.66,2.28,4,0xebe4d6], narrow:[3.06,2.24,4,0xe0dcce], kitchen:[2.57,2.04,3,0xded6c6],
  ventilator:[1.12,1.82,2,0xe4ddce],wing:[2.02,1.73,3,0xe5e0d3], wash:[1.36,1.54,2,0xe5ded1],
  stair:[1.23,1.62,2,0xc8b697],end:[1.09,1.28,2,0xe0cdb3],
  bronze:[2.17,1.65,3,0xd0bea1],half:[1.63,1.58,2,0xd6c8b1],
  loggia:[3.32,1.74,4,0xe2d8c9],bronzed:[2.74,1.72,3,0xb79572],
  landing:[1.7,1.87,2,0xc1a584],study:[2.72,2.31,3,0xe2d6bd],
  lab:[2.24,2.18,3,0xd3b995],store:[1.51,1.45,2,0xb39c82],blind:[1.31,2.11,2,0x977555],
  tall:[1.16,2.68,2,0xecdfc4],stack:[1.92,2.15,2,0xb58e75],
  steel:[2.96,1.694,4,0xe0dccc],floor:[2.43,1.753,3,0xd5cfbf],
  frame:[1.76,1.654,2,0xeee4d6],slit:[.91,1.633,2,0xe1d6be],
  step:[1.412,1.44,2,0xb4a390],nook:[.728,1.587,1,0xb8ab95],
  bronzeWide:[2.969,1.697,4,0x956d4d],oak:[1.754,1.684,2,0xa88767],
  balcony:[3.31,1.655,4,0xe9ddc8],oxide:[3.26,1.651,4,0xb49d76],
  boarding:[2.24,1.84,3,0xe7d9bb],mall:[3.13,2.55,3,0x516567]
}
function frame(g,key){
 const [w,h,n,col]=profiles[key],y=h>.01?h:1
 const bay=key==='sun'||key==='narrow'||key==='kitchen'
 if(bay)level(g,-184,()=>skin(g,0,-.062,.08,w,.228,0xd5d1bf,stone))
 const edge=bay?.063:.086,bottom=bay?.51:h>.1?y*.754:1.24
 const head=tint(col,.87)
 level(g,184,()=>{
   for(const s of duo)skin(g,s*(w-edge)*.5,-.021,.068,edge,h+.045,col,tin)
   lip(g,0,h-.038,.094,w+.044,.094,.114,head,tin)
   lip(g,0,-.082,.164,w+.126,.106,.178,col,stone)
   for(let i=1;i<n;i++)skin(g,w*(i/n-.5),0,.072,i*2===n?.091:.058,h,col,tin)
   skin(g,0,bottom,.077,w,.059,col,tin)
 })
 level(g,84,()=>{
   // Side reveals turn into the wall. The narrow jamb leaves a shadow line.
   for(const s of duo){
      const X=s*(w*.5-edge)
      g.quad([X,0,-.018],[X,0,.068],[X,h,.068],[X,h,-.018],head,tin)
      skin(g,X-s*.016,0,.043,.032,h,0x6b706e,tin)
   }
   for(let i=1;i<n;i++){
      const x=w*(i/n-.5)
      skin(g,x+.048,bottom+.043,.041,.029,h-bottom-.051,pewter,tin)
   }
   if(bay){
      // Vented apron below the two white, glassed-in sun rooms.
      row(n,w/n,x=>skin(g,x,.042,.031,w/n-.117,.443,0x647176,shade))
      row(4,.091,t=>skin(g,0,.255+t,.052,w-.188,.026,0x9c9d93,tin))
   }else {
      top(g,0,h+.057,.054,w+.058,.152,tint(col,1.069),tin)
      skin(g,0,-.094,.069,w+.094,.027,0x624939,stone)
   }
 })
}
function sheers(g,n){
 const color=drape[n%6],left=n%2?-1:1
 level(g,146,()=>{
   if(n<4){
      const w=.491+.106*(n%3)
      skin(g,left*w*.5,0,.022,w,1.62,color,n===1?shade:wood)
      for(let j=0;j<3;j++)skin(g,left*(.087+j*.144),.018,.029,.047,1.572,tint(color,.864),wood)
   }else{
      skin(g,0,1.26,.018,1.746,.354,color,wood)
      row(4,.081,v=>skin(g,0,1.429+v,.023,1.743,.033,tint(color,.917),wood))
   }
 })
}
function sash(g){
 level(g,105,()=>g.frame(0,0,.407,()=>{
    skin(g,.362,0,0,.724,1.187,0x49616e,shade)
    for(const x of [.023,.713])bead(g,x,0,0,.069,1.22,.06,chalk,tin)
    for(const y of [0,1.16])lip(g,.366,y,.036,.728,.072,.068,chalk,tin)
 }))
}
export function windowAt(ctx,g,id,x,y,z=0,chance=.44,colour=0){
 const [w,h,n,col]=profiles[id],r=g.rand
 const bay=id==='sun'||id==='narrow'||id==='kitchen'
 const dye=colour||tint(pick(r,bay?reflected:sky),.936+.131*r())
 const lit=r()<chance
 skin(g,x,y,z+.029,w,h,dye,lit?pane:shade)
 ctx.repeat('frame '+id,G=>frame(G,id),g,x,y,z+.029)
 if(chance>.18&&w>1.279&&r()<(bay?.562:.34)){
    const q=round(r()*(w>1.81?5:3)),side=q%2?-1:1
    ctx.repeat('curtain '+q,G=>sheers(G,q),g,
       x+(q>3?0:-side*(w*.5-.102)),y+(bay?.533:.021),z+.029,0,bay?1.035:.921)
 }
 if(chance>.28&&!bay&&n===3&&w>=2.16&&r()<.125)ctx.repeat('sash',sash,g,x-w*.5+.081,y+.046,z+.078)
}
function cooler(g){
 const steel=0x827c6c
 level(g,184,()=>{
    slab(g,0,.035,0,.958,.641,.386,0xded4be,tin)
    skin(g,-.121,.102,.204,.612,.498,0x4b5453,tin)
    top(g,0,.681,0,.983,.401,0xeee3cf,tin)
 })
 level(g,84,()=>{
    ellipse(g,-.122,.349,.219,.239,.24,0x293a40,tin,10)
    ellipse(g,-.122,.349,.226,.076,.076,steel,tin,7)
    row(7,.063,t=>skin(g,-.119,.335+t,.232,.584,.025,0xa5a391,tin))
    for(const s of duo){
       skin(g,-.118+s*.166,.106,.238,.018,.483,0xb3ac9b,tin)
       slab(g,s*.322,0,0,.109,.063,.44,steel,tin)
    }
    skin(g,.354,.517,.218,.114,.069,0x94735e,tin)
    g.beam([.473,.19,0],[.562,.173,-.244],.038,0x948a73,5,tin)
 })
}
export function condenser(ctx,g,x,y,z,s=1){ctx.repeat('air conditioner',cooler,g,x,y,z,0,s)}
function shelf(g){
 const w=2.47
 level(g,267,()=>{
    lip(g,0,0,.952,w,.217,1.006,0xd4c7af)
    skin(g,0,.797,.94,w,.061,0x604b43,tin)
 })
 level(g,146,()=>{
    for(const s of duo){
        g.frame(s*w/2,.453,-s*Q,()=>{
           lip(g,0,.0,0,.995,.217,.043,0xd4c7af)
           skin(g,0,.798,-.018,.928,.059,0x4e403b,tin)
        })
        skin(g,s*1.148,.214,.915,.064,.636,0x504039,tin)
    }
    skin(g,0,.283,.916,w-.109,.058,0x57473f,tin)
    skin(g,0,.431,.916,w-.107,.046,0x67574b,tin)
 })
 level(g,84,()=>{
    for(const s of duo){
       g.frame(s*(w*.5-.042),.455,-s*Q,()=>{
         row(5,.109,y=>skin(g,0,.537+y,-.022,.888,.032,0x483e38,tin))
         skin(g,.367,.219,-.015,.053,.586,0x4c423b,tin)
       })
       skin(g,s*.702,.22,.921,.047,.628,0x68554a,tin)
    }
    top(g,0,.861,.919,w-.034,.081,0x866c5a,tin)
    row(3,.094,y=>skin(g,0,.617+y,.923,w-.11,.031,0x594333,tin))
 })
}
export function louver(ctx,g,x,y,z,j){
 ctx.repeat('wire shelf',shelf,g,x,y,z)
 const p=g.rand()
 if(p<.552)condenser(ctx,g,x+(g.rand()>.5?.649:-.61),y+.217,z+.493)
 if(p>.856&&j>0||p<.104&&j<4)planter(ctx,g,x+(p<.104?.028:-.483),y+.218,z+.602,.763)
}

// Perforated aluminium beneath the weathered roof cap and a return set
// back into the housing. Look down the list of vents along the stair cores.
export function flue(g,x,y,z,w=1.082,d=.911,h=.866,c=0xb0a08b,k=wall){
 slab(g,x,y,z,w,h,d,c,k)
 slab(g,x,y+h,z,w+.171,.105,d+.135,0xd2c7b0,stone)
 level(g,184,()=>{
   top(g,x,y+h+.11,z,w-.137,d-.131,pewter,tin)
   for(const s of duo)skin(g,x,y+h*.624,z+s*(d*.5+.013),w*.714,h*.282,0x44413a,shade)
 })
 level(g,84,()=>{
    row(3,h*.07,a=>skin(g,x,y+h*.744+a,z+d*.5+.028,w*.754,.038,0x998f7e,tin))
    for(const s of duo)top(g,x+s*(w*.5-.059),y+h+.123,z,.071,d+.077,0xe1ceac,stone)
 })
}
export function vent(ctx,g,x,y,z,s=1,a=0){
 ctx.repeat('flue',G=>{
    level(G,184,()=>flue(G,0,0,0))
    level(G,-184,()=>slab(G,0,0,0,1.129,.976,.937,0xc9bca6,wall))
 },g,x,y,z,a,s)
}
export function glint(ctx,g,x,y,z,str=.38,cold=0){
 panel(g,x,y-.093,z,.646,.19,.193,0xffebbd,light)
 level(g,105,()=>{
    lip(g,x,y+.096,z+.022,.719,.067,.25,lead,tin)
    for(const s of duo)skin(g,x+s*.31,y-.087,z+.011,.043,.189,graphite,tin)
 })
 lamp(ctx,g,x,y,z+.11,str,cold)
}
export function door(ctx,g,x,z,y=.327,w=2.167,h=2.48,metal=0x605344,glazed=false){
 const st=glazed?.105:.21,glass=glazed?0x547078:0x445b61
 panel(g,x,y,z+.141,w+.238,h+.171,.208,metal,tin)
 skin(g,x,y+.128,z+.172,w-.126,h-.196,glazed?glass:0x594c3d,glazed?pane:wood)
 for(const s of duo){
    const u=x+s*w*.25
    skin(g,u,y+(glazed?.163:.733),z+.189,w*.5-st,h*(glazed?.743:.456),glass,shade)
    skin(g,u,y+h*.86,z+.19,w*.5-.077,h*.105,0x806d56,pane)
    skin(g,x+s*w*.48,y,z+.197,.061,h-.045,tint(metal,1.4),tin)
 }
 lip(g,x,y+h*.815,z+.253,w,.1,.194,metal,tin)
 level(g,146,()=>{
    for(const s of duo){
       const u=x+s*.166
       bead(g,u,y+.793,z+.262,.053,.546,.055,brass,tin)
       for(const t of [.854,1.273])bead(g,u,y+t,z+.221,.067,.054,.128,brass,tin)
       skin(g,x+s*w*.253,y+.064,z+.23,w*.441,.127,pewter,tin)
    }
    lip(g,x,y,z+.268,w+.294,.053,.312,lead,tin)
    for(const s of duo)bead(g,x+s*(w*.5+.134),y,z+.138,.122,h+.21,.26,0xd3c4ab,stone)
 })
}
