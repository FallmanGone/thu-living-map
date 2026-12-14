// Low recirculating nozzles visible in the photographs of the restored
// waterway. Air breaks the thin bell into separate beads near the foot.
// Material 24 keeps their highlights moving in the cached wallpaper pass.
import {origin,world,shop,level,TAU,cos,sin,sat,lerp,blend,tint,pick,IRON} from './gateKit.js'
const foam=24,water=0x65989c,air=0xd3e9e8,bright=0xe9f8fc
const mist=[0x8eb6b4,0x93b5bb,0x96bcb7,0x729d9f,0xc1dcda]
const metal=0x464f48,stem=0x586361
function filament(g,a,h,r,t0,t1){
 const rd=g.rand,width=.007+.0125*rd()
 const count=7,skew=(rd()-.5)*.181
 const c=pick(rd,mist)
 function point(i){
    const t=lerp(t0,t1,i/count)
    const w=width*(.623+.583*rd())*(1-.324*t)
    // Deflected horizontally at the nozzle. Downward speed increases
    // with t while the rim pinches in under surface tension.
    const reach=.033+(r-.033)*t*(1.61-.61*t)
    const y=h*(1+.071*t-1.059*t*t)+.008*(rd()-.5)
    const u=a+t*skew
    return [-1,1].map(d=>[cos(u)*reach-d*w*sin(u),y,sin(u)*reach+d*w*cos(u)])
 }
 let [p,q]=point(0)
 for(let i=1;i<=count;i++){
    const [u,v]=point(i)
    const f=.62*(1-i/count)+rd()*.33
    const color=blend(c,air,sat(f))
    g.quad(p,u,v,q,tint(color,.891+.237*rd()),foam)
    p=u;q=v
 }
}
function wake(g,t0,t1,r,w,c){
 const n=Math.max(1,Math.ceil((t1-t0)/.127)),rd=g.rand
 const shape=t=>{
    const a=lerp(t0,t1,t)
    const d=w*(.482+.779*rd())*(.611+.41*sin(t*Math.PI))
    const radius=r+.013*sin(5*a)+.01*sin(11*a)
    return [-1,1].map(s=>[(radius+s*d)*cos(a),.014+.008*rd(),(radius+s*d)*sin(a)])
 }
 let [p,q]=shape(0)
 for(let j=1;j<=n;j++){
    const [u,v]=shape(j/n)
    g.quad(p,u,v,q,tint(c,.851+.277*rd()),foam)
    p=u;q=v
 }
}
function bell(g){
 const rd=g.rand
 for(let j=0;j<31;j++){
    const a=(j+.53*rd())*TAU/31,r=.464+.039*sin(4*a)+rd()*.057
    if(j%5!==2)filament(g,a,.412,r,.012,rd()<.22?.724:1)
    if(j%6===2)filament(g,a+.051,.428,r*.964,.111,.694)
    if(rd()<.612)wake(g,a,a+.066+.174*rd(),r,.015+.014*rd(),pick(rd,mist))
 }
 for(let j=0;j<52;j++){
    const a=rd()*TAU,r=.419+.211*rd(),h=.014+rd()*.046
    const u=cos(a),v=sin(a),w=.019*rd()+.009,x=u*r,z=v*r
    const c=rd()<.076?bright:pick(rd,mist)
    const l=[x-w*v,h,z+w*u],m=[x+w*v,h,z-w*u],n=[x-w*u,.004,z-w*v]
    g.tri(l,m,n,c,foam)
    if(j%3===1)g.tri(l,m,[x+w*u,h+w,z+w*v],tint(c,.944),foam)
 }
 for(let j=0;j<18;j++){
    const r=.557+.379*rd(),a=j*TAU/18
    wake(g,a,a+.097+.521*rd(),r,.005+.011*rd(),tint(water,.976+.416*rd()))
 }
}
export function bells(ctx){
 const g=shop(ctx,origin,'cobble')
 const tube=shop(ctx,origin)
 const sites=[]
 // Survey geometry fixes the water and shouldering bridges. No nozzle
 // coordinates are given, so follow the channel centre at uneven intervals.
 for(let [x,z] of [[-9.82,30.19],[-22.52,31.34],[-39.07,37.29],
     [-59,50.08],[-75.84,60.53],[-93.44,71.47],[-114.23,84.37],
     [-132.106,95.73],[-152.169,107.48],[-173.183,115.63],[-196.14,117.49]]){
    const [X,Z]=world(x,z)
    sites.push([X,Z,g.rand()*TAU,.92+.202*g.rand(),.032])
 }
 level(tube,92,()=>{
    tube.cyl(0,-.016,0,.116,.087,.062,metal,9,IRON)
    tube.cyl(0,.031,0,.027,.021,.366,stem,7,IRON)
    tube.cyl(0,.353,0,.051,.054,.056,metal,9,IRON)
    tube.cyl(0,.409,0,.069,.064,.027,0x968868,9,IRON)
 })
 tube.emit(sites)
 bell(g)
 g.emit(sites,mesh=>{
    if(!mesh)return
    mesh.userData.crop=(quick,scale)=>!quick&&scale<62&&
        ctx.u.season.value.z<.31&&ctx.u.weather.value.y<.164
 })
}
