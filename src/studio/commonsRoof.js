// The two lecture houses keep their surveyed, very different elevations.
// Condense the ridge profile into a lead-coloured stroke at distance, then
// resolve its cap courses, turn-ups and round eaves on the near approach.
import {build as teaching} from '../heritage.js'
import {Builder,Collection} from '../geometry.js'
import {crafts,level,Q,BOTH,abs,max,ceil,cos,sin,PI,tint,lerp} from './schoolCraft.js'
function cap(g,a,b,r,c){
 const length=Math.hypot(...b.map((p,i)=>p-a[i])),n=ceil(length/.731)
 const pt=t=>a.map((x,i)=>lerp(x,b[i],t))
 level(g,-105,()=>g.beam(a,b,r,c,5,'tile'))
 level(g,105,()=>{
   for(let i=0;i<n;i++){
     const color=tint(c,.958+g.rand()*.089)
     g.beam(pt(i/n-.003/n),pt((i+1.013)/n),r,color,7,'tile')
     g.beam(pt((i+.037)/n),pt((i+.145)/n),r*1.116,tint(color,1.135),7,'tile')
   }
 })
}
function hips(g,x,z,w,d,y,rise,c,branch=false){
 const W=w/2,D=d/2,L=max(.09*w,W-D*.82)
 g.frame(x,z,0,()=>{
    cap(g,[-L-.156,y+rise+.091,0],[L+.156,y+rise+.091,0],.127,c)
    for(const s of BOTH){
       if(!branch||s<0)for(const t of BOTH){
          cap(g,[L*s,y+rise+.041,0],[s*(W+.061),y+.037,t*(D+.063)],.122,tint(c,.887))
       }
       g.frame(0,D*s,s>0?0:PI,()=>{
          const end=branch?W-3.31:W
          g.box((end-W)*.5,y-.201,0,end+W,.096,.085,0x50473f,0,'metal')
          level(g,105,()=>{
            const n=Math.round((end+W)/.37)
            for(let i=0;i<n;i++){
               const X=-W+(i+.5)*(W+end)/n
               g.beam([X,y-.032,.057],[X,y+.015,-.083],.083,
                 tint(c,1.016+.127*g.rand()),6,'tile')
            }
          })
       })
    }
 })
}
export function classrooms(ctx,b){
 const first=b.i===58,buf=new Collection(ctx.signs)
 buf.estate={cosine:cos(b.a),sine:sin(b.a)}
 const walls=new Builder(buf,b)
 teaching(b,walls)
 buf.emit(ctx.add)
 const g=crafts(ctx,b)
 if(first){
    g.frame(0,0,-Q,()=>hips(g,0,0,61.136,17.856,13.483,4.13,0x877460))
 }else{
    g.frame(4.81,0,-Q,()=>hips(g,0,0,43.833,16.682,11.163,3.85,0x806f60))
    hips(g,-3.29,12.81,19.92,18.15,11.203,3.94,0x806b5b,true)
 }
 g.emit()
}

