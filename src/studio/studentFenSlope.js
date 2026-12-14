// The original green bank at the junction of Zhishan and Xuetang was kept
// in the architect's plan. Preserve its surveyed edge and curve a low wall
// around it. Plant the trees on the actual triangles of the raised bank.
import {row,PI,cos,sin,max,round,segment,bridge,lip,M,paving,path,brick,stone,wood} from './studentKit.js'
import {group} from './forumStone.js'
import {diagonal} from './studentFenNorth.js'
export function plate(ctx,g,loop,col=0xb9ac97,y=.073,k=paving,holes=[]){
 const layer=g.layer
 g.layer='ground'
 g.cap([loop,...holes],y,col,k)
 g.layer=layer
}
// Keep each patch at its own height. Only the central points are high.
// The marked green outline in geo.json gives the edge beside the two roads.
const ring=[[-10.58,-1.036],[-3.463,1.053],[4.08,.053],[4.867,3.116],[24.473,3.116],
 [26.11,6.762],[29.26,13.08],[30.615,15.48],[29.961,18.153],[27.578,20.946],
 [24.846,22.299],[-1.427,17.96],[-10.2,13.92],[-13.319,10.548],[-16.064,3.286]]
const heights=[1.137,1.764,1.753,2.225,.55,.521,.626,.679,.723,.774,.814,.992,1.187,1.27,1.169]
function edge(g,w,h,k){
  g.quad([-w*.5,.031,0],[w*.5,.031,0],[w*.5,k,0],[-w*.5,h,0],0xba9772,brick)
  bridge(g,[-w*.5,h,0],[w*.5,k,0],.389,.144,0xe1c8a0,stone)
  M(g,()=>{
    const n=max(1,round(w/.627)),d=w/n
    row(n,d,(x,i)=>{
       const y=(h+k)*.5+(k-h)*x/w
       const a=.114+((i*13)%7)*.013
       lip(g,x,y-.276,.076,d-.065,.186,a,0xa08665)
       if(y>.639&&i+1<n)lip(g,x+d*.5,y-.485,.079,d-.052,.183,a,0xd2ac80)
       if(y>.889&&i%3!==0)lip(g,x,y-.715,.093,d-.073,.211,a,0xc2a17c)
    })
  })
}
function bank(ctx,g){
 const A=ctx.yard,T=[]
 const emit=(a,b,c,col)=>{
   T.push([a,b,c])
   g.tri(a,b,c,col,11)
 }
 const centre=[4.329,3.611,7.116],m=ring.length
 let prev
 for(const t of [1,.796,.523,.264]){
    const pts=ring.map(([X,Z],i)=>{
       const x=centre[0]+(X-centre[0])*t,z=centre[2]+(Z-centre[2])*t
       const h=heights[i],y=h+(centre[1]-h)*(1-t*t)+.145*sin(i*5.334)*sin(t*PI)
       return [x,y,z]
    })
    if(prev)for(let i=0;i<m;i++){
       const j=(i+1)%m
       emit(pts[i],prev[j],prev[i],0x859a47)
       emit(pts[i],pts[j],prev[j],0x83994d)
    }
    prev=pts
 }
 for(let i=0;i<m;i++){
    const j=(i+1)%m
    emit(centre,prev[j],prev[i],0x809945)
    segment(g,ring[j],ring[i],w=>edge(g,w,heights[j],heights[i]))
 }
 function ground(x,z){
    for(const [[a,b,c],[d,e,f],[u,v,w]] of T){
       const D=(a-u)*(f-w)-(d-u)*(c-w)
       if(Math.abs(D)<.001)continue
       const i=((x-u)*(f-w)-(z-w)*(d-u))/D,j=((a-u)*(z-w)-(c-w)*(x-u))/D
       if(i>=-.001&&j>=-.001&&i+j<=1.001)return b*i+e*j+v*(1-i-j)
    }
    return .01
 }
 for(const [x,z,h,k] of [[-6.138,8.447,10.537,'cedar'],[-1.528,10.415,8.418,'cedar'],
   [3.253,6.633,13.072,'scholar'],[7.838,9.345,10.581,'cedar'],[11.682,7.922,7.726,'cedar'],
   [13.927,9.663,10.782,'scholar'],[20.794,8.559,6.626,'cedar']]){
    const Y=ground(x,z)
    A.tree(g,x,z,h,k)
    ctx.trees.at(-1).y=Y-.087
    // The pine supports also give a scale to the mounded corner.
    M(g,()=>{
       for(const a of [.166,2.283,4.161]){
          const u=x+1.427*cos(a),v=z+1.427*sin(a)
          g.beam([u,ground(u,v)-.117,v],[x,Y+2.408,z],.068,0x745233,6,wood)
       }
    })
 }
 for(const [x,z,s,t] of [[11.947,15.184,1.972,1],[14.272,15.149,1.336,0],[-8.347,9.625,1.189,0],
    [19.733,9.921,1.052,0],[3.953,11.054,1.146,1],[23.979,13.277,.938,0]]){
    group(ctx,g,x,z,x*.281,s,ground(x,z)-.111,t)
 }
 // Grass blades follow the grade rather than a flat scatter at y=0.
 for(let j=0;j<228;j++){
    const u=j*.61803398875%1,v=j*.2138565%1
    const x=u*42.72-12.712,z=v*18.061+3.005,y=ground(x,z)
    if(y<.164)continue
    const clump=j%6===0
    A.plant(g,clump?'ground':j%7?'carpet':'fern',x,z,.75+.43*cos(43.277*j),y-.041)
 }
 for(const [x,z,s] of [[-10.641,4.574,1.376],[-6.288,7.629,1.184],[2.796,6.474,1.239],
    [6.525,11.453,.944],[11.482,14.976,1.121],[13.038,15.939,.957],[22.169,9.466,1.147],
    [18.654,11.681,.954],[25.043,14.942,1.218],[-4.733,11.552,1.181]]){
    for(let i=0;i<11;i++){
       const u=x+1.743*cos(i*2.399)*i/11,v=z+1.259*sin(i*2.399)*i/11
       A.plant(g,i%3===0?'hosta':i%3===1?'sedge':'fern',u,v,s*(.816+.281*sin(i)),ground(u,v)-.088)
    }
 }
}
export function bankAndSquare(ctx,g){
 const A=ctx.yard
 A.clear(g,-5.556,-42.916,56.652,42.637,true,true)
 A.clear(g,-34.626,-32.427,21.695,22.812,true,true)
 A.clear(g,9.783,-65.727,24.913,8.562,true,true)
 diagonal(g,()=>bank(ctx,g))
 // North square in the angle between the café entrance and the bank.
 plate(ctx,g,[[-41.394,-21.312],[-21.423,-21.378],[-8.173,-22.291],[-4.48,-26.657],
    [-7.189,-28.661],[-11.1,-29.543],[-18.024,-30.92],[-20.752,-31.317],
    [-22.465,-33.471],[-23.215,-37.065],[-22.612,-40.053],[-26.242,-43.774],
    [-34.279,-39.071],[-43.13,-35.823],[-41.361,-29.625]],0xbdb09b,.067)
 plate(ctx,g,[[-26.391,-43.85],[-22.612,-40.053],[-3.098,-58.172],[5.467,-62.637],
   [10.042,-63.039],[17.465,-60.764],[17.526,-53.782],[21.287,-53.783],
   [20.763,-69.432],[7.034,-66.912],[-3.519,-61.44],[-12.386,-54.952],[-22.658,-46.784]],0xafa594,.061,path)
 A.lamp(g,-24.538,-33.614)
 A.lamp(g,-13.698,-52.385)
 A.lamp(g,11.837,-65.274)
 A.bin(g,-20.269,-23.139)
 A.bikes(g,-35.001,-26.958,8,-.111)
}
