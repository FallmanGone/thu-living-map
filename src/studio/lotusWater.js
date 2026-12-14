// Two small water features are visible in the field photos but absent in
// the supplied hydrography. Anchor the stream to the bank, footbridge 165
// and survey basin 28. Source for bends and the side channel — 2019 plan
// reproduced in https://www.tsinghua.edu.cn/info/1708/70292.htm .
const {hypot,max,min,ceil,cos,sin,PI}=Math
export const fish={x:-534.03,z:113.919,a:PI-.0663,i:962116}
export const bowl=[
   [-8.691,-1.261],[-7.834,-2.473],[-4.768,-2.724],[-1.284,-2.893],[2.531,-2.784],
   [5.766,-2.314],[7.974,-2.052],[8.699,-.992],[8.167,.913],[7.296,1.617],[5.916,2.317],
   [4.037,2.387],[2.03,2.94],[.666,2.571],[-.579,2.432],[-1.682,2.912],[-3.016,3.041],
   [-4.949,2.82],[-6.986,2.037],[-7.916,1.368],[-8.663,.317]
]
const {x,z,a}=fish
export const fishPond=bowl.map(([u,v])=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)])
const main=[
   [-408.671,270.823,1.946],[-411.382,272.638,1.729],[-415.521,272.983,1.663],
   [-420.322,271.041,1.462],[-425.881,267.616,1.579],[-428.562,263.369,1.736],
   [-427.019,256.758,1.858],[-423.717,251.503,1.844],[-418.636,250.255,1.525],
   [-412.908,250.592,1.869],[-408.229,248.605,1.794],[-406.484,244.116,1.723],
   [-406.561,236.477,2.415],[-411.191,230.741,2.013],[-413.261,222.169,1.722],
   [-415.534,214.583,1.647],[-419.337,212.331,1.737],[-423.492,214.689,1.936],
   [-428.294,221.479,2.146],[-431.13,231.477,2.155],[-434.018,237.073,2.622],
   [-438.788,238.918,2.777],[-442.92,240.5,3.309],[-448.732,242.216,3.917]
]
const spring=[
   [-381.114,199.061,1.673],[-384.174,203.644,1.628],[-387.092,210.971,1.532],
   [-386.522,216.344,1.408],[-383.664,222.997,1.478],[-383.853,230.031,1.753],
   [-387.727,234.153,1.791],[-396.527,236.447,1.867],[-406.5,236.477,2.137]
]
// Cubic handles are independent of display resolution. Radius is the
// surveyed/estimated half-width of the open cut before fitting stones.
export function sampleLine(points,spacing=.73){
   const rows=[]
   let length=0
   for(let i=1;i<points.length;i++){
      const p=points[max(0,i-2)],q=points[i-1],r=points[i],s=points[min(i+1,points.length-1)]
      const N=max(3,ceil(hypot(q[0]-r[0],q[1]-r[1])/spacing))
      for(let k=i>1?1:0;k<=N;k++){
         const t=k/N,T=1-t,d=t*t*(3.-2*t)
         const [x,z,w]=q.map((m,j)=>m+(r[j]-m)*d+.5*t*T*(T*(r[j]-p[j])+t*(m-s[j])))
         if(rows.length)length+=hypot(x-rows.at(-1).x,z-rows.at(-1).z)
         rows.push({x,z,w,l:length})
      }
   }
   for(let i=0;i<rows.length;i++){
      const a=rows[max(0,i-1)],b=rows[min(rows.length-1,i+1)]
      const len=hypot(b.x-a.x,b.z-a.z)||1
      const c=(b.x-a.x)/len,s=(b.z-a.z)/len
      const {x,z,w}=rows[i]
      Object.assign(rows[i],{c,s,point:(v,u=0)=>[x+c*u-s*v,z+s*u+c*v],radius:w*.5})
   }
   return rows
}
const ribbon=r=>r.map(t=>t.point(t.radius)).concat(r.map(t=>t.point(-t.radius)).reverse())
export const mo=sampleLine(main),trickle=sampleLine(spring)
export const extraPools=[[fishPond],[ribbon(mo)],[ribbon(trickle)]]

