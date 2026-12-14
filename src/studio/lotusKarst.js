// Water-worn limestone for the rock gardens. Deep vertical seams and
// bedded ledges use different sections. A shallow hollow and an overhang
// are made with intersecting volumes and a real gap beneath the cap.
import {tau,col as F,sides,pick,mix,sat,lerp,raise,tone,glaze,unroll,line} from './lotusCraft.js'
const {abs,sin,cos,round,min,max,hypot,PI,pow,sign}=Math
const gray=[0x918d83,0x8f8d82,0xa59d92,0xa6988b,0x9d978e,0xb5aa9c,0x938c81,0xa29f96]
const surface=[0xc6ad8f,0xb08c74,0xaa8369,0x996e55,0xb68264,0xc49a73]
const upright=[[0,.926,.689],[.171,1.018,.744],[.499,.929,.882],[.723,1.006,.954],[.917,.776,.977],[1.,.514,1.083]]
const cleft=[[0,.997,.646],[.214,1.047,.856],[.379,.931,.866],[.421,.803,.731],[.579,.892,.958],[.922,.781,1.01],[1,.549,1.077]]
const beds=[[0,.941,.719],[.314,.993,.917],[.518,.973,.959],[.576,.932,.813],[.633,1.011,.898],[.917,1.047,1.036],[1.,.941,1.098]]
const flat=[[0,.989,.686],[.446,.938,.831],[.812,1.051,.97],[.959,.953,1.043],[1.028,.761,1.086]]
export function crag(g,x,y,z,w,d,h,a,form=0,rust=0,moss=.27){
   g.frame(x,z,a,()=>{
      const r=g.rand,c=glaze(pick(r,gray),pick(r,surface),rust)
      const off=r()*tau,theta=r()*.529+.361,lean=(r()-.5)*.26
      const side=form===1||form===2
      const profile=[beds,upright,cleft,flat][form]
      const n=side?11:10
      const square=t=>sign(t)*abs(t)**theta
      const terms=[]
      for(let i=0;i<n;i++){
         const t=tau*(i+.416*r())/n,S=square(sin(t)),C=square(cos(t))
         const stria=side?.791+.281*r()+.071*sin(4*t+off):.903+.179*r()
         const top=.883+.261*r()+.093*S
         const drift=side?.117*sin(4*t+.774*off):.063*cos(3*t+off)
         terms.push({S,C,stria,top,drift,salt:.842+.236*r(),phase:tau*r()})
      }
      const row=profile.map(([u,q],k)=>terms.map(({S,C,stria,top,drift,phase},i)=>{
         const e=.028*sin(k*.87+phase)+.033*cos(k*2.39+off+i)+.021*r()
         const R=(q+e)*stria
         const t=u*(side?top:1.+.31*(top-1))
         const shape=side?drift*u:.31*drift+.026*sin(i*1.834+off)
         const y1=y+h*(t+shape+.016*r()+lean*C*.29)
         const heave=side?.16*sin(u*4.337+off):.029*u
         const x1=w*(.5*C*R+u*(lean+.017*S)+heave)
         const z1=d*(.5*S*R+.037*u+.026*cos(off+u))
         return [x1,y1,z1]
      }))
      const cap=row.at(-1),top=[0,0,0]
      for(const [x,y,z] of cap){top[0]+=x/n;top[1]+=(y+h*.033)/n;top[2]+=z/n}
      const tint=glaze(c,0x687448,moss)
      for(let i=0;i<n;i++){
         const j=(i+1)%n,t=terms[i]
         for(let k=1;k<profile.length;k++){
            const A=row[k-1][i],B=row[k-1][j],C=row[k][j],D=row[k][i]
            const shade=profile[k][2]*t.salt
            const color=tone(k===1?tint:c,shade)
            if(k%2===0&&side){
               g.tri(A,B,D,tone(color,.976),'stone')
               g.tri(B,C,D,tone(color,1.055),'stone')
            }else g.quad(A,B,C,D,color,'stone')
            g.detail(()=>{
               if(k===1||i%3===2)return
               // Strips of light and shadow are placed on the same face,
               // set off by millimetres in the direction of its edge.
               const q=(u,v)=>{
                  const p=lerp(lerp(A,B,u),lerp(D,C,u),v)
                  return [p[0]*1.017,p[1]+.004,p[2]*1.019]
               }
               if(g.weathered&&i%4!==3)g.fine(()=>{
                  // Narrow, broken flakes pick up sky near a fracture. The
                  // moss grows into the joint and curls around the lip.
                  const f=off+i*1.741+k*.311
                  const b=.193+.234*(1+sin(f))
                  const tone1=tone(color,.644+.116*sin(f*3.54))
                  const tone2=glaze(tone(color,1.349),0xdacfb8,.29)
                  const light=glaze(tone2,0xa4ad66,.722)
                  const deep=glaze(tone1,0x53603c,.616)
                  if(side){
                     g.tri(q(b,.091),q(b+.092,.146),q(b+.167,.813),tone1,'stone')
                     g.tri(q(b+.081,.137),q(b+.176,.857),q(b+.155,.507),tone2,'stone')
                     if(k===4&&i%3===1){
                        g.tri(q(.062,.593),q(.653,.554),q(.583,.607),tone2,'stone')
                        g.tri(q(.317,.548),q(.918,.623),q(.927,.704),tone1,'stone')
                     }
                  }else{
                     g.tri(q(.019,b+.037),q(.186,b+.11),q(.871,b+.081),tone2,'stone')
                     g.tri(q(.186,b+.117),q(.889,b+.097),q(.926,b+.143),tone1,'stone')
                  }
                  if((i+k)%4!==2||moss<.247)return
                  const a=.661+.313*sin(f*2.881)
                  g.tri(q(.092,.987),q(.641,a),q(.977,.887),deep,'bush')
                  g.tri(q(.419,.987),q(.691,.5+.491*a),q(.945,.949),light,'bush')
               })
               const a=r()*.19
               if(side){
                  const b=mix(.091,.384,r())
                  g.tri(q(.04,a),q(b,.829),q(.037,.993),tone(color,i%3===0?1.123:.771),'stone')
                  if(i%4===0&&k===3)g.quad(q(.117,.368),q(.946,.485),q(1,.533),q(.033,.386),tone(color,.692),'stone')
               }else{
                  const l=.061+.572*r()
                  g.quad(q(a,l),q(.983,l+.022),q(.95,l+.133),q(.017,l+.036),tone(color,k%3?.819:1.2),'stone')
               }
            })
         }
         const A=cap[i],B=cap[j],T=tone(c,1.046+.065*sin(off+i))
         g.tri(A,B,top,T,'stone')
         g.fine(()=>{
            if(g.weathered&&i%3===2){
               const drift=sin(off+2.13*i),C=raise(lerp(A,top,.232),.023)
               const v=raise(lerp(B,top,.096),.021),D=raise(lerp(B,top,.541),.027)
               const e=raise(lerp(A,top,.687),.012)
               const f=glaze(c,drift<.21?0x748349:0xbaad85,.772)
               g.tri(e,C,D,tone(f,.891),'bush')
               g.tri(v,C,D,tone(f,1.179),'bush')
            }
            if(r()<moss){
               const p=raise(lerp(A,top,.317),.009)
               const q=raise(lerp(B,top,.007),.014)
               const u=raise(lerp(A,B,.098),.013)
               g.tri(p,q,u,glaze(T,0x728445,.743),'bush')
            }
            if(i%4===1){
               const a=raise(lerp(A,B,.391),.011)
               const b=raise(lerp(A,B,.434),.011)
               const u=raise(lerp(a,top,.662),.011)
               g.tri(a,b,u,tone(T,.739),'stone')
            }
         })
      }
   })
}
export function archRock(g,x,y,z,a,s=1,rust=.03){
   g.frame(x,z,a,()=>{
      crag(g,0,y,0,2.349*s,1.295*s,.468*s,.231,0,rust)
      crag(g,-.642*s,y+.264*s,.026*s,.693*s,1.201*s,1.392*s,-.108,2,rust)
      crag(g,.683*s,y+.232*s,-.143*s,.88*s,1.17*s,1.414*s,.137,1,rust)
      crag(g,.024*s,y+1.238*s,-.042*s,1.973*s,1.084*s,.567*s,.036,0,rust)
      crag(g,-.5*s,y+1.467*s,.118*s,.997*s,1.02*s,.714*s,.189,1,rust)
   })
}

