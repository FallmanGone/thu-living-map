// Xuetang Road and Xinmin Road between Qinghua Road and the Zijing
// dormitories: what lies outside the classroom and dining-hall doors.
//
// Sources (see webmap_notes/report-districts.md):
// - Bicycle lots, covered sheds and marked crossings follow OpenStreetMap
//   amenity=bicycle_parking and highway=crossing records.
// - Xuetang Road is lined with the poplars planted in 1970 (Canadian
//   poplar). Xinmin Road has a single row of plane trees on either side and
//   a dashed white centre line.
// - Dense rows of bicycles stand in front of the Fourth Building, Tingtao,
//   Qingfen, Dingxiang and Wenxin; at the Sixth Building a crossing, stone
//   ball bollards and bicycles along the base.
// The existing census trees keep their measured positions and heights. Only
// their species changes, so the canopy count and cost stay the same.
import layout from '../data/geo.json'
import census from '../data/garden.bin'
import {species} from './grove.js'
import {shop,M,k,PI,BOTH,row,orb,sin,cos,atan2,hypot,max,min,round,abs} from './civilKit.js'

// A raised stone pad. The ground-layer strip is tinted by the lawn under
// it, so lots on former verges need their own solid slab.
function pad(g,x,z,w,d,y,c,a){
 g.frame(x,z,a,()=>g.box(0,.012,0,w,y-.012,d,c,0,k.pave))
}

const paint=0xe4ddcc,lotStone=0xa9a294,shedRoof=0x8d9fa3,shedFrame=0x5d6467
const roadY=.093

// Road centre lines from the campus layout (OSM ways 743595613 and
// 79697524/743191138).
const xueLine=layout.roads[124][0]
const xinmin=[...layout.roads[656][0],...layout.roads[85][0].slice().reverse()]
function nearest(line,x,z){
 let best=1e9,ang=0
 for(let i=0;i<line.length-1;i++){
   const [ax,az]=line[i],[bx,bz]=line[i+1],dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz
   const t=max(0,min(1,((x-ax)*dx+(z-az)*dz)/L))
   const d=hypot(x-ax-t*dx,z-az-t*dz)
   if(d<best){best=d;ang=atan2(dz,dx)}
 }
 return [best,ang]
}
// A rotated rectangle as a skip test for grass, census trees and old bikes.
const rect=(x,z,a,w,d)=>(X,Z,r=0)=>{
 const u=(X-x)*cos(a)+(Z-z)*sin(a),v=(Z-z)*cos(a)-(X-x)*sin(a)
 return abs(u)<w*.5+r&&abs(v)<d*.5+r
}
function avenueTrees(ctx){
 const names=Object.keys(species),moved=new Set()
 const view=new DataView(census.buffer,census.byteOffset,census.byteLength)
 for(let i=0;i+7<=census.length;i+=7){
   const X=view.getInt16(i,true),Z=view.getInt16(i+2,true),x=X/20,z=Z/20
   let kind=null
   if(z> -785&&z<203&&nearest(xueLine,x,z)[0]<9.6)kind='poplar'
   else if(z> -884&&z<192&&nearest(xinmin,x,z)[0]<9.2)kind='plane'
   if(!kind)continue
   const h=census[i+4]/10,a=census[i+5]*2*PI/255,variant=census[i+6]&3
   if(names[census[i+6]>>2]==='willow')continue
   moved.add(X*65536+Z)
   ctx.trees.push({x,z,a,variant,kind,h:kind==='poplar'?min(23,max(11.5,h*1.12)):max(8.5,h)})
 }
 ctx.skipTree.push((x,z)=>moved.has(round(x*20)*65536+round(z*20)))
}
function centreLine(g,line,from,to){
 // White dashes, 3 m on and 4 m off, only between the two junctions.
 for(let i=0;i<line.length-1;i++){
   const [ax,az]=line[i],[bx,bz]=line[i+1]
   if(max(az,bz)<from||min(az,bz)>to)continue
   const L=hypot(bx-ax,bz-az),a=atan2(bz-az,bx-ax)
   for(let s=2;s+3<L-2;s+=7){
     const x=ax+(bx-ax)*(s+1.5)/L,z=az+(bz-az)*(s+1.5)/L
     if(z<from||z>to)continue
     g.frame(x,z,a,()=>g.flat(0,roadY,0,3,.15,paint,0,k.paint))
   }
 }
}
function crossing(g,x,z,road,width=7.4,depth=3.6){
 // Stripes run with the traffic, laid across the carriageway.
 g.frame(x,z,road,()=>{
   const n=round(width/.9)
   row(n,.9,v=>g.flat(0,roadY+.002,v,depth,.45,paint,0,k.paint))
 })
}
// Rows of bicycles on a stone strip. `a` runs along the row; bikes stand
// across it with the front wheel towards `face`.
function lot(ctx,t,g,x,z,a,len,rows=1,y=.128,opts={}){
 const depth=rows*2.05+.5
 pad(g,x,z,len+.6,depth,y,opts.stone??lotStone,a)
 const skip=rect(x,z,a,len+.6,depth)
 ctx.skipGrass.push(skip)
 ctx.skipBike.push(skip)
 const n=max(2,round(len/.64))
 g.frame(x,z,a,()=>{
   for(let r=0;r<rows;r++){
     const v=(r-(rows-1)*.5)*2.05
     t.park(g,0,v,n,0,y+.006,{spacing:len/n,miss:opts.miss??.13,turn:(r%2?-1:1)*1.48,rails:false,mark:opts.mark??true})
   }
 })
}
// Covered bicycle shed: steel frame, single-pitch translucent sheet.
function shed(ctx,t,g,pts){
 const [p,q,r]=pts
 const len=hypot(q[0]-p[0],q[1]-p[1]),dep=hypot(r[0]-q[0],r[1]-q[1])
 const a=atan2(q[1]-p[1],q[0]-p[0]),x=(p[0]+r[0])*.5,z=(p[1]+r[1])*.5
 pad(g,x,z,len+.4,dep+.4,.122,0x9c968a,a)
 const skip=rect(x,z,a,len+1.2,dep+1.2)
 ctx.skipGrass.push(skip);ctx.skipTree.push(skip);ctx.skipBike.push(skip)
 g.frame(x,z,a,()=>{
   const n=max(2,round(len/4.2))
   const h0=2.38,h1=2.12,e=dep*.5+.35
   for(const s of BOTH)row(n+1,len/n,u=>{
     g.box(u,.12,s*(dep*.5-.25),.09,(s<0?h0:h1)-.12,.09,shedFrame,0,k.metal)
   })
   const roof=(o,c)=>{
     const A=[-len*.5-.2,h0+o,-e],B=[len*.5+.2,h0+o,-e],C=[len*.5+.2,h1+o,e],D=[-len*.5-.2,h1+o,e]
     g.quad(A,D,C,B,c,k.metal)
     g.quad(A,B,C,D,c,k.metal)
   }
   roof(0,shedRoof)
   for(const s of BOTH)g.box(0,(s<0?h0:h1)-.08,s*(dep*.5-.25),len+.2,.09,.09,shedFrame,0,k.metal)
   const m=max(2,round(len/.66))
   for(const s of BOTH)t.park(g,0,s*.95,m,0,.128,{spacing:len/m,miss:.09,turn:s*1.5,rails:false,mark:false})
 })
}
function bollards(g,x,z,a,n,gap){
 g.frame(x,z,a,()=>row(n,gap,u=>{
   M(g,()=>orb(g,u,.13+.3,0,.3,0xcfc8b9,k.stone,10))
 }))
}

export function xuetang(ctx,t){
 avenueTrees(ctx)
 const g=shop(ctx)
 const Xa=s=>nearest(xueLine,s[0],s[1])[1]
 // Xinmin Road: dashed centre line from Qinghua Road to the Zijing junction.
 centreLine(g,xinmin,-880,190)
 // Marked crossings (OSM highway=crossing), each across its own road.
 for(const [x,z,road] of [
   [389.98,194.59,-1.606],[343.65,196.51,-1.617],
   [330.94,-886.28,3.102],[352.69,-887.22,3.097],[343.27,-877.42,1.511],[345.21,-681.41,-.056],
   [227.78,-882.3,3.103],[219.71,-891.34,1.561],[209.57,-881.07,3.051],[220.55,-871.71,-1.639],
   [135.39,-196.82,-.037]
 ])crossing(g,x,z,road)
 // Inferred: Xuetang Road crossings at the Qinghua Road junction, between
 // the Third and Fourth Buildings, at Qingfen/Tingtao and before Dingxiang.
 for(const [x,z] of [[155.2,201.6],[141.2,-2.2],[149,63],[117.6,-357],[103.6,-602]])crossing(g,x,z,Xa([x,z]),8.4,4)
 // Sixth Building: crossing in front of the south-east stair and across
 // Xinmin Road, with stone ball bollards at the plaza edge.
 crossing(g,361,54.2,-.04+PI*.5,6.6,4)
 crossing(g,383.6,44,nearest(xinmin,383.6,44)[1],7.4,4)
 bollards(g,361,49.4,-.04,6,1.45)
 bollards(g,377.6,44,PI*.5-.04,4,1.45)
 g.emit()

 // Bicycle fields along Xuetang Road. Each lot faces the road, with the
 // ends left open at the cross paths and building entrances.
 const along=(z0,z1,off,rows,opts={})=>{
   const [x0]=at(xueLine,z0),[x1]=at(xueLine,z1)
   const a=atan2(z1-z0,x1-x0),len=hypot(x1-x0,z1-z0)
   const nx=-sin(a),nz=cos(a)
   const h=shop(ctx)
   lot(ctx,t,h,(x0+x1)*.5+nx*off,(z0+z1)*.5+nz*off,a,len,rows,.128,opts)
   h.emit()
 }
 // Fourth Building (west side) and Third Building (east side).
 // Footways run 7-10 m off the centre line, so the lots stand behind them.
 along(-44,-8,11.6,2);along(6,32,-12.2,2);along(40,60,-12.2,2)
 // West side stops at the Fourth Building cross path (z 26) and resumes
 // along its east front.
 along(-46,-16,-12.2,2);along(8,22.5,12.4,2);along(30.5,57,11.2,1)
 // Tingtao and the cross street at Qingfen: west and east verges.
 along(-394,-372,9.5,2);along(-444,-405,9.3,2)
 // Along the humanities library and the student plaza (east).
 along(-250,-212,-11,1);along(-174,-150,-11,1)
 // Dingxiang and the dormitory reach.
 along(-560,-520,9.4,1);along(-700,-640,-9.4,1)

 // Qingfen: the OSM lot between the walk and the west front.
 {
   const h=shop(ctx)
   lot(ctx,t,h,133.9,-342.2,PI*.5-.07,20,2)
   lot(ctx,t,h,146.2,-345.6,PI*.5-.03,13,1)
   t.pot(h,135.6,-330.6,PI*.5,.13)
   h.emit()
 }
 // Tingtao: south front (OSM node) and the west service side.
 {
   const h=shop(ctx)
   lot(ctx,t,h,72.4,-371.6,-.05,22,2)
   lot(ctx,t,h,37.8,-414.6,PI*.5-.06,16,1)
   t.pot(h,85.6,-372.4,0,.13)
   h.emit()
 }
 // Wenxin: electric bikes and bicycles along the street side (photo
 // 2020; the exact side is inferred).
 {
   const h=shop(ctx)
   lot(ctx,t,h,192.8,-442,PI*.5+.02,24,2)
   h.emit()
 }
 // Dingxiang: east lot (OSM way 1113711598) beside Xuetang Road.
 {
   const h=shop(ctx)
   lot(ctx,t,h,90.3,-583,PI*.5+.064,17,2)
   h.emit()
 }
 // Humanities library north edge (OSM node).
 {
   const h=shop(ctx)
   lot(ctx,t,h,211.5,-188.4,-.04,18,2)
   h.emit()
 }
 // Sixth Building: a row along the far kerb of the road south of it
 // (2023 photo).
 {
   const h=shop(ctx)
   lot(ctx,t,h,300,59.2,-.04,40,1,.128,{mark:false})
   lot(ctx,t,h,333,59.9,-.04,20,1,.128,{mark:false})
   h.emit()
 }
 // Zijing: bicycles in a line along the west kerb (OSM ways 1442584532-4).
 {
   const h=shop(ctx)
   for(const [[ax,az],[bx,bz]] of [[[225.27,-709.24],[222.66,-746.33]],[[222.45,-753.11],[219.24,-801.25]],[[218.41,-807.11],[216.32,-845.38]]]){
     const a=atan2(bz-az,bx-ax)
     lot(ctx,t,h,(ax+bx)*.5-1.3*cos(a+PI*.5),(az+bz)*.5-1.3*sin(a+PI*.5),a,hypot(bx-ax,bz-az)-1,1)
   }
   h.emit()
 }
 // Covered bicycle sheds among the north dormitories (OSM covered=yes).
 {
   const h=shop(ctx)
   for(const pts of [
     [[-7.91,-642.46],[36.75,-644.64],[37.01,-639.5]],
     [[-7.19,-630.64],[37.48,-632.82],[37.73,-627.67]],
     [[-60.06,-660.24],[-26.57,-662.29],[-26.48,-655.88]],
     [[-90.54,-588.25],[-64.25,-589.19],[-64.07,-584.1]],
     [[-53.78,-554.04],[-15.5,-555.76],[-15.32,-551.61]]
   ])shed(ctx,t,h,pts)
   h.emit()
 }
}
function at(line,z){
 for(let i=0;i<line.length-1;i++){
   const [ax,az]=line[i],[bx,bz]=line[i+1]
   if((z-az)*(z-bz)<=0){const s=(z-az)/(bz-az||1);return [ax+(bx-ax)*s,az+(bz-az)*s]}
 }
 return line[0]
}
