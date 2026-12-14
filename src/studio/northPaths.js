// Link the short landings of the houses to the measured street or footpath.
// Distances along long verges are measured on the tangent, not on global x.
import {Q,duo,max,min,sin,round,level,top,slab,plan,path,lawn,stone,tint,layout,rule,row,verge,
   thicket,ribbon,rocks,surface,pad,kerb,furnish,trees} from './northKit.js'

export function plot(ctx,x,z,seed,f){
 ctx.draw(plan(x,z,seed),(c,g)=>g.frame(-x,-z,0,()=>f(c,g)))
}
export function trail(ctx,g,p,w=2.17,c=0xb4a28b,y=.109,k=path,trim=false){
 for(let i=1;i<p.length;i++){
    const a=p[i-1],b=p[i],h=y+(i%2)*.007
    rule(g,a,b,L=>{
       // Where a hand-drawn walk meets the street, stop its pavers at
       // the surveyed kerb. A cut-through may cross a street twice.
       const lo=-L/2-(i===1?0:.78),hi=L/2+(i===p.length-1?0:.78)
       const n=max(2,round((hi-lo)/.419)),u=w*.323
       function free(x){
          return !(ctx.asphalt(g,x,0,.021)||ctx.asphalt(g,x,u,-.081)||ctx.asphalt(g,x,-u,-.081))
       }
       function run(a,b){
          const x=(a+b)/2,l=b-a
          if(l<.231)return
          pad(ctx,g,x,0,l,w,c,h,k)
          if(trim)for(const s of duo){
             top(g,x,h+.012,s*(w/2-.116),l,.211,0x99836e,k)
             level(g,146,()=>top(g,x,h+.017,s*(w/2-.296),l,.083,0xd2c2a3,k))
          }
       }
       let start=lo,open=free(lo),last=lo
       for(let j=1;j<=n;j++){
          const x=lo+(hi-lo)*j/n,ok=free(x)
          if(ok!==open){
             let a=last,b=x
             for(let t=0;t<4;t++){
                const mid=(a+b)/2
                if(free(mid)===open)a=mid
                else b=mid
             }
             if(open)run(start,a)
             else start=b
             open=ok
          }
          last=x
       }
       if(open)run(start,hi)
    })
 }
}
export function cross(ctx,g,x,z,w,d,a=0,n=6,y=.093){
 g.frame(x,z,a,()=>{
    surface(g,()=>{
       row(n,w/n,X=>top(g,X,y,0,w*.494/n,d,0xc3b8a2,18))
    })
    ctx.clear(g,0,0,w,d,true,true,true)
 })
}
export function stones(ctx,g,A,B,w=1.718,sep=1.023){
 rule(g,A,B,L=>{
    const n=max(1,round(L/sep))
    ctx.clear(g,0,0,L,w+.138,true,true)
    row(n,L/n,(x,i)=>{
       const d=w+.057*(g.rand()-.5),c=tint(0xbcb095,.968+.066*g.rand())
       surface(g,()=>slab(g,x,.002,.024*sin(i*2.013),L/n*.814,.088+g.rand()*.033,d,c,stone))
    })
 })
}
// Trim just along the grass edge. Use precisely the supplied centre lines.
export function border(ctx,g,index,side,start=1,end=99,k=0){
 const [r,w]=layout.roads[index]
 for(let j=start;j<min(r.length,end+1);j++)rule(g,r[j-1],r[j],L=>{
    if(L<3.31)return
    const z=side*(w/2+.651),lo=-L/2+.873,hi=L/2-.737
    if(k>=0){
       thicket(ctx,g,[[lo,z,.777],[lo*.31,z+.184*side,1.041],[hi,z,.853]],k,1.112)
       if(L>10)ribbon(ctx,g,[[lo*.656,z+.792*side,1.011],[hi*.248,z+.766*side,.933]],k+2,.58)
    }else {
       ribbon(ctx,g,[[lo,z,.982],[lo*.126,z+.125*side,1.148],[hi,z,.837]],-k,.55)
    }
 })
}
// A close-mown rectangle stays clear of the wild groundcover. The alternating
// cuts have different lengths so their ends follow the narrow path.
export function grass(ctx,g,x,z,w,d,a=0,color=0x90a846,edge=0){
 g.frame(x,z,a,()=>{
    const m=max(2,round(d/2.018))
    ctx.clear(g,0,0,w,d,false,true,false)
    surface(g,()=>{
       row(m,d/m,(v,i)=>top(g,0,.033,v,w,d/m+.004,tint(color,i%2?1.031:.978),lawn))
    })
    if(edge)for(const s of duo){
       kerb(g,0,s*d*.5,w,0,.012,.111,0xb7a685,.129)
       kerb(g,s*w*.5,0,d,Q,.012,.106,0xb9a98e,.124)
    }
 })
}
export function corner(ctx,g,x,z,a=0,s=1,t=0){
 g.frame(x,z,a,()=>{
    const X=2.281*s,Z=1.657*s
    thicket(ctx,g,[[-X,Z,.83*s],[-X,-Z,1.43*s],[X,-Z,.79*s]],t,1.031*s)
    verge(ctx,g,.164,.176,.313,s,t+1,true)
 })
}
export function beds(ctx,g,x,z,w,d,a=0,t=0){
 g.frame(x,z,a,()=>{
    grass(ctx,g,0,0,w,d,0,0x758d4c,1)
    const D=d*.351,X=w*.449
    thicket(ctx,g,[[-X,-D,.897],[-X*.231,-D,1.199],[X,-D,.808]],t,.988)
    ribbon(ctx,g,[[-X,D,.986],[X*.037,D,1.161],[X,D,.879]],t+2,.558)
    if(w>9&&d>2.39){
       rocks(ctx,g,X*.667,-D*.065,.507,.915,.035)
       ctx.spray(g,['sedge','hosta','daisy'],X*.55,.106,1.441,.537,7,.809)
       ctx.put(g,'lilac',-X*.58,-.046,1.215)
    }
 })
}
const clusters=[
 [[0,0,1,'plane'],[4.441,-.718,.86,'scholar'],[-3.311,2.023,.642,'apple'],[2.836,3.717,.532,'apple']],
 [[0,0,1,'cedar'],[-3.738,-1.418,.767,'cypress'],[4.021,-1.073,.868,'ginkgo'],[1.239,3.818,.498,'apple']],
 [[0,0,1,'scholar'],[-4.24,1.027,.82,'plane'],[-2.246,-2.775,.727,'ginkgo'],[4.684,.943,.523,'apple']],
 [[0,0,1,'ginkgo'],[-3.762,-.914,.824,'ginkgo'],[3.456,1.428,.716,'scholar']],
 [[0,0,1,'poplar'],[-3.311,1.652,.815,'poplar'],[2.638,-1.971,.861,'cedar'],[1.306,3.847,.573,'scholar']],
 [[0,0,1,'apple'],[-3.174,1.171,.857,'apple'],[2.862,.23,.71,'apple']],
]
// Every clump has a tall centre, lower side growth and an open side. A tree
// failing the actual road, root or facade clearance is simply left out.
export function copse(ctx,g,x,z,h,a=0,k=0){
 const p=clusters[k],size=min(1.55,max(.844,h/10.67))
 g.frame(x,z,a,()=>{
    let count=0
    for(const [u,v,t,kind] of p){
       const i=round(g.rand()*2.91),X=u*size,Z=v*size
       if(!ctx.sow(g,X,Z,t*h,kind,i))continue
       count++
       if(count<3)ctx.put(g,count<2?'fern':'hosta',X-.418,Z+.136,.924+.397*g.rand())
    }
    if(count>=2){
       ctx.put(g,'box',1.041,-1.143,.934)
       ctx.spray(g,['grass','sedge','hosta'],.523,-.327,1.782,.694,4)
    }
 })
}
export function copses(ctx,g,...sites){for(const site of sites)copse(ctx,g,...site)}
export function sweep(ctx,g,x,z,w,d,a=0,grass=false,lamps=false){
 // A survey canopy can obscure both a low portico and its path. Place these
 // reserves after the hand-picked stems: survey trees test them at render prep.
 g.frame(x,z,a,()=>ctx.clear(g,0,0,w,d,true,grass,lamps))
}
export function benches(ctx,g,x,z,a=0,n=7,y=.123){
 g.frame(x,z,a,()=>{
    const L=n*.716+5.78
    pad(ctx,g,0,0,L,2.717,0xb3a18c,y)
    furnish(ctx,g,'bench',1.685-L/2,.251,0,y)
    furnish(ctx,g,'park',1.14,.027,0,y,n)
    furnish(ctx,g,'lamp',L/2-.68,-.817,0,y,.889)
    furnish(ctx,g,'bin',L/2-.656,.379,0,y)
    kerb(g,0,-1.387,L,0,y,.081,0xbfaa8c)
    ribbon(ctx,g,[[-L*.434,-1.946,.824],[L*.438,-1.845,1.198]],n+1,.618)
 })
}
