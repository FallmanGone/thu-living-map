// Bands of dark collectors run from west to east on numerous post-1979
// roofs. Keep the tilt, space for maintenance and the warm return pipe.
import {row,duo,round,max,level,W,M,L,top,skin,bead,slab,post,lip,Q,ellipse,shade,stone,tin,iron,
  graphite,steel,putty,tint} from './studentKit.js'
const silver=0xb3b1a2,bronze=0x916948,ash=0x656b66
export function collectors(ctx,g,x,y,z,width,depth,n=0,m=0,color=0x476473){
 const rows=m||max(1,round(depth/2.657)),units=n||max(2,round(width/2.369))
 const step=depth/rows,p=width/units,D=step*.439,h=.235,H=h+step*.197
 g.frame(x,z,0,()=>{
    for(let j=0;j<rows;j++){
       const center=(j-(rows-1)*.5)*step,t=center+D,b=center-D
       const L=width*.499
       const c=j%2===0?color:tint(color,.941)
       g.quad([-L,y+h,t],[L,y+h,t],[L,y+H,b],[-L,y+H,b],c,shade)
       skin(g,0,y+h-.136,t,width,.152,0x34434a,tin)
       skin(g,0,y+H-.15,b,width,.158,steel,tin)
       for(const s of duo)g.quad([s*L,y+h,t],[s*L,y+h-.137,t],[s*L,y+H-.15,b],[s*L,y+H,b],iron,tin)
       W(g,()=>{
          lip(g,0,y+h-.071,t+.039,width+.08,.102,.114,silver,tin)
          lip(g,0,y+H-.052,b+.072,width+.082,.088,.116,putty,tin)
          row(units+1,p,u=>{
            const hw=.056
            g.quad([u-hw,y+h+.022,t],[u+hw,y+h+.022,t],[u+hw,y+H+.022,b],
             [u-hw,y+H+.022,b],0xbcb6a8,tin)
          })
       })
       M(g,()=>{
          const n=max(2,round(width/4.037))
          row(n,width/n,u=>{
             post(g,u,y,b+.132,.121,H,.107,iron,tin)
             post(g,u,y,t-.135,.121,h,.107,iron,tin)
          })
          top(g,0,y+(h+H)*.5+.022,center,width,.047,0x85949a,tin)
          for(const s of duo){
             const u=s*(L+.061)
             g.beam([u,y+h-.055,t],[u,y+H-.016,b],.073,silver,5,tin)
          }
       })
       level(g,85,()=>row(units,p,u=>row(5,p/6,v=>{
          const a=u+v,r=.013
          g.quad([a-r,y+h+.019,t],[a+r,y+h+.019,t],[a+r,y+H+.019,b],[a-r,y+H+.019,b],0x81989c,tin)
       })))
    }
    M(g,()=>{
       const X=-width*.5-.244
       g.beam([X,y+.276,-depth*.5],[X,y+.276,depth*.5],.088,bronze,6,tin)
       row(rows,step,z=>g.beam([X,y+.266,z],[X+.421,y+h,z+D*.679],.059,silver,5,tin))
    })
 })
}
export function tanks(ctx,g,x,y,z,n=2,angle=0,scale=1){
 g.frame(x,z,angle,()=>{
    const s=scale
    slab(g,0,y,0,4.151*s,.215*s,1.482*n*s,0x867e70,stone)
    row(n,1.391*s,z=>{
       const h=y+1.082*s
       for(const t of duo)bead(g,t*1.38*s,y+.195*s,z,.237*s,.724*s,1.04*s,iron,tin)
       g.beam([-1.97*s,h,z],[1.97*s,h,z],.528*s,0xc6c3b5,12,tin)
       for(const t of duo)g.frame(t*1.97*s,z,-t*Q,()=>ellipse(g,0,h,0,.528*s,.528*s,0xc2bead,tin,12))
       M(g,()=>{
          for(const x of [-1.81,-1.377,1.377,1.81])
             g.beam([(x-.049)*s,h,z],[(x+.049)*s,h,z],.557*s,steel,10,tin)
          g.beam([1.927*s,h,z],[2.254*s,h,z],.117*s,bronze,7,tin)
          g.beam([2.254*s,h,z],[2.254*s,y+.19*s,z],.117*s,bronze,7,tin)
       })
       L(g,()=>{
          for(const t of duo)g.beam([t*1.976*s,h,z],[t*1.996*s,h,z],.456*s,0x949ea0,10,tin)
       })
    })
 })
}
export function silverCap(g,x,y,z,h=1.236,s=1){
   W(g,()=>{
      g.cyl(x,y,z,.178*s,.188*s,h,0x928d80,8,tin)
      g.cyl(x,y+h,z,.354*s,.089*s,.183*s,steel,8,tin)
   })
   M(g,()=>{
      g.cyl(x,y+.071,z,.311*s,.296*s,.175*s,0x9e9582,8,tin)
      g.cyl(x,y+h-.16*s,z,.211*s,.234*s,.115*s,silver,8,tin)
      g.cyl(x,y+h-.101*s,z,.165*s,.146*s,.112*s,graphite,8,tin)
   })
}
