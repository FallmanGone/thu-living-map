// Site coordinates are in metres, with +Z facing out of a door.
// The classrooms and the gym shared their masons and some of their details.
import {
  crafts,put,shop,level,F,IRON,WOOD,world,PI,TAU,cos,sin,hypot,abs,min,atan2,buildings
} from './schoolCraft.js'
import {garden} from './lotusGarden.js'
import {creeper} from './schoolVines.js'
import {parked,bikeRow} from './forumSchool.js'
import {slots,settee} from './forumFurniture.js'
import campus from '../data/geo.json'
export * from './schoolCraft.js'
export {slots,settee,bikeRow,campus}
export const fields=campus.ground
export const west=buildings[506],zero={i:506,x:0,z:0,a:0}
export const mark=18,tartan=16,carpet=17,bulb=19,paving=13,plaster=10
export const xz=(g,x,z)=>[g.x+g.c*x-g.s*z,g.z+g.s*x+g.c*z]
export const grass=11,whiteLine=0xfff3d6
export const plate=(g,x,z,w,d,c,k=mark,y=.138,a=0)=>g.flat(x,y,z,w,d,c,a,k)
export const cut=(g,x1,z1,x2,z2,w,c,k=mark,y=.141)=>plate(g,(x1+x2)/2,(z1+z2)/2,hypot(x2-x1,z2-z1),w,c,k,y,atan2(z2-z1,x2-x1))
export function arc(g,x,z,r,lo,hi,c,y=.14,t=.108,n=22,k=mark){
 const pt=(i,j)=>[x+(r+j)*cos(lo+i*(hi-lo)/n),y,z+(r+j)*sin(lo+i*(hi-lo)/n)]
 for(let i=0;i<n;i++)g.quad(pt(i,-t/2),pt(i,t/2),pt(i+1,t/2),pt(i+1,-t/2),c,k)
}
export function spot(g,x,z,r,c,y=.142,n=14,k=mark){
 const pt=i=>[x+r*cos(i*TAU/n),y,z+r*sin(i*TAU/n)]
 for(let i=0;i<n;i++)g.tri([x,y,z],pt(i+1),pt(i),c,k)
}
// Beyond a few hundred metres even an upright bike becomes a stroke.
// Stop updating hidden components before the instance matrices are tested.
const visibility={
   'training lamp':881,'courtyard-seat':397,'recycling':317,'dugout':591,
   'pull-up bars':286,'twisting stand':275,'parallel bars':272,
   'sports drinks':298,'sports poster':252,'softball kit':273,'junior goal':461,
   'Jiehua hoops':298,'Jiehua play roofs':496,'gateball markings':223,
   'badminton post pair':249,'site lumber':349,'table tennis':311,
   'north timber true':536,'north timber false':536,
   'basketball stand':634,'school court lamp':571,'green dugout':586,
   'tennis':454,'hurdle':271,'bollard':239,'volleyball':417,'goal':649,
   'fountain jet':253,'stands speaker':418,'teak seats':542,'Portico grille':551,
   'arena fins':617,'north blue fins':756,'air units':622
}
function reach(key){
   return visibility[key]||(key.startsWith('mesh ')?(key==='mesh 3.916'?622:436):
      key.startsWith('climbing ')?327:key.startsWith('seat ')?628:
      key.startsWith('barrel ')?632:false)
}
export function tile(ctx,b,id='unit',quick=116,layer='solid'){
 const params={add:(geo,type,...rest)=>{
   geo.userData.westfield=id
   const limit=type==='sign'?689:reach(id)
   if(limit)rest[0]=rest[0]?min(rest[0],limit):limit
   return ctx.add(geo,type,...rest)
 },signs:ctx.signs,movingRange:quick}
 return layer==='solid'?crafts(params,b,quick):shop(params,b,layer)
}
export function base(ctx,b,id='court'){
 return tile(ctx,b,id,134,'ground')
}
export function studio(scene){
 const table=new Map(),gardenBeds=garden()
 const ctx={...scene,pedals:[],patch:gardenBeds}
 ctx.add=(geo,type,...rest)=>{
    geo.userData.westfield??=geo.userData.lotus||geo.userData.forum||type
    return scene.add(geo,type,...rest)
 }
 const ivy=creeper(ctx)
 function repeat(key,make,g,x,y,z,angle=0,scale=1){
    let list=table.get(key)
    if(!list)table.set(key,list={make,sites:[]})
    put(g,list.sites,x,y,z,angle,scale)
 }
 ctx.ivy=ivy
 ctx.repeat=repeat
 ctx.modules={repeat}
 ctx.finish=()=>{
    for(const [key,{make,sites}] of table){
       const g=tile(ctx,zero,key,121)
       if(key==='courtyard-seat'){
          level(g,146,()=>make(g,ctx))
          level(g,-146,()=>{
             g.flat(.0,.519,.0,2.767,.754,0xa4693e,.0,WOOD)
             F(g,.0,.509,-.301,2.727,.401,0x955132,WOOD)
             F(g,.0,.39,.331,2.769,.136,0x794130,WOOD)
             for(const x of [-1.053,1.053])F(g,x,.019,.0,.268,.469,0xb4a381,IRON)
          })
       }else make(g,ctx)
       g.emit(sites)
    }
    ivy.finish()
    gardenBeds.emit(ctx)
    if(ctx.pedals.length)parked(ctx)
 }
 return ctx
}
export function tree(ctx,g,x,z,h,kind='scholar',variant=0,y=0){
 const [u,v]=xz(g,x,z)
 ctx.trees.push({x:u,z:v,h,kind,variant,a:TAU*g.rand(),y})
}
// A simple rectangle guard rejects unrelated raster cells before converting
// to the local datum. It is also used on the reserve behind the bleachers.
export function boundary(ctx,b,x0,z0,x1,z1,what='skipTree'){
 const [x,z]=world((x0+x1)*.5,(z0+z1)*.5,b),r=hypot(x1-x0,z1-z0)*.5
 const C=cos(b.a),S=sin(b.a)
 ctx[what].push((X,Z)=>{
   if(abs(X-x)>r||abs(Z-z)>r)return false
   const dx=X-b.x,dz=Z-b.z,u=C*dx+S*dz,v=C*dz-S*dx
   return u>x0&&u<x1&&v>z0&&v<z1
 })
}
export function gardenAt(ctx,g,x,z,scale=1,flower=5,y=.025){
 const rand=g.rand,P=ctx.patch
 const place=(fn,dx,dz,s,i)=>fn(rand,...xz(g,x+dx*scale,z+dz*scale),y,s*scale,i)
 place(P.shrub,-.36,-.16,.81+.32*rand(),3)
 place(P.shrub,.56,-.24,.57+.23*rand(),1)
 place(P.shrub,-.96,.267,.41+.247*rand(),2)
 if(flower){
   place(P.stone,.76,.361,.55+.317*rand(),2)
   place(P.stone,.582,.592,.327+.213*rand(),1)
   place(P.stone,1.125,.191,.25+.178*rand(),1)
 }
 const count=flower?16:8
 for(let i=0;i<count;i++){
   const a=rand()*PI*.934+.13,r=.781+rand()*.509
   place(P.herb,cos(a)*r*.973,sin(a)*r*.731,(.456+rand()*.634)*(i===2?1.26:1),!flower||i%3===0?3:i%5===2?4:flower)
 }
}
export function bikeStop(ctx,g,x,z,n,a=0,y=.147,pitch=.713){
 slots(ctx,g,x,z,a,n,pitch,y)
 bikeRow(ctx,g,x,z,a,n,pitch,y+.02,.109,.29)
}
export function post(g,x,y,z,w,h,d,c,k=3){
 const X=w/2,Z=d/2
 for(let s=-1;s<=1;s+=2){
   g.quad([x-X*s,y,z+Z*s],[x+X*s,y,z+Z*s],[x+X*s,y+h,z+Z*s],[x-X*s,y+h,z+Z*s],c,k)
   g.quad([x+X*s,y,z+Z*s],[x+X*s,y,z-Z*s],[x+X*s,y+h,z-Z*s],[x+X*s,y+h,z+Z*s],c,k)
 }
}
