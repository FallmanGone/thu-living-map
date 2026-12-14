// A root wrapped around each post, two canes laid over the trellis, and
// folded, lobed leaves reaching beyond the slats. The bare canes remain
// when the foliage shader sheds the leaves for winter.
import {Sprigs} from './gateSprigs.js'
import {cos,sin,PI,TAU,duo,round,max,from,random,tint,choose,level,wood,turn} from './residencesKit.js'

const palette=[0x4d7936,0x678b30,0x80a545,0x79a23f,0x8cab42,0x57873b,0x759842]
const outline=[[-.173,.186],[-.066,.616],[.203,.439],[.419,.794],[.573,.502],
   [.693,.604],[.685,.314],[1.151,0],[.722,-.318],[.817,-.521],[.612,-.488],
   [.384,-.761],[.238,-.393],[-.052,-.573],[-.166,-.186],[.019,0]]
function blade(b,x,z,h,a,r,down){
   const c=choose(b.r,palette),seed=b.r(),dye=b.r(),u=cos(a),v=sin(a)
   const curl=.43*b.r()-.164
   function leaf(s,t,k,d){
      return b.put(x+r*(s*u-t*v),h+r*(k+curl*t-down*s*s),z+r*(s*v+t*u),
         (s-.173+down)*u-t*v,.91,(s-.173+down)*v+t*u,tint(c,d),20,
         .621+s*.239,.41+.407*s,seed,dye)
   }
   const centre=leaf(.319,0,.396,1.063)
   const ids=outline.map(([s,t])=>leaf(s,t,.081+.174*b.r(),.741+.311*b.r()+s*.107))
   for(let k=0;k<ids.length;k++)b.ix.push(centre,ids[(k+1)%ids.length],ids[k])
}
export function grapeLeaves(ctx,sites){
   if(!sites.length)return
   const b=new Sprigs(811751)
   function flush(n,size,top){
      for(let i=0;i<n;i++){
         const side=i%2?1:-1,x=(i*2%n)/n-.461+b.r()*.242
         blade(b,x,.133*side+.241*b.r()-.112,.038+b.r()*top,
            (.193+.617*b.r())*PI*side,(.759+.442*b.r())*size,.156+.476*b.r())
      }
   }
   flush(7,.463,.11)
   const far=b.mark()
   flush(9,.374,.138)
   const mid=b.mark()
   flush(13,.311,.206)
   b.draw(ctx,sites,154,{far:[83,far],mid:[46,mid],fast:86})
}

function fruit(g){
   const r=random(83103)
   level(g,65,()=>{
      g.beam([0,.021,0],[.011,-.304,.033],.016,0x7d7140,4,wood)
      for(let layer=0;layer<3;layer++){
         const n=[5,3,1][layer]
         for(let j=0;j<n;j++){
            const a=j*TAU/n+layer*.611,f=[.103,.067,0][layer]
            const x=f*cos(a)+.009,y=-.265-layer*.105+r()*.041,z=f*sin(a)+.034
            const c=choose(r,[0x4b4269,0x745384,0x40385b,0x494476,0x564577,0x52457a])
            turn(g,x,y,z,[[-.087,.001],[-.033,.069],[.038,.068],[.078,.001]],5,c,0)
         }
      }
   })
}
export function trained(ctx,g,x,y,z,span,depth,root){
   const [X,Z]=from(g,x,z)
   const r=random(round(X*89-Z*422)),bark=0x735130
   const line=(a,b,t)=>g.beam(a,b,t,bark,4,wood)
   const steps=max(2,round(span/1.227))
   level(g,105,()=>{
      for(const side of duo){
         const u=x+side*span*.5
         const p=[u+.017,root,z+.077],q=[u+.093,(root+y)*.53,z-.028]
         const o=[u-.031,y-.494,z-.079]
         line(p,q,.048)
         line(q,o,.037)
         for(const t of duo)line(o,[u,y,z+t*depth],.034)
      }
   })
   for(const side of duo){
      let prior=[x-span*.5,y,z+side*depth]
      for(let i=0;i<steps;i++){
         const next=[x+span*((i+1)/steps-.5),y+.063*r(),z+side*depth+.11*(r()-.5)]
         const u=.5*(prior[0]+next[0]),v=.5*(prior[2]+next[2])
         level(g,105,()=>line(prior,next,.031))
         if(side>0&&depth>.51&&(i===1||i===steps-2)){
            level(g,105,()=>line([u-.228,y+.014,v],[u+.217,y+.023,z-depth],.025))
            ctx.vines.push([...from(g,u,z),g.a+1.821,.964,y+.039])
         }
         if(i!==steps-1||r()<.536)ctx.vines.push([...from(g,u,v),g.a+(i%2?PI:0)+r()*.127,.937+.146*r(),y+.009])
         if(r()<(side===1?.852:.336))ctx.parts.repeat('fruit',fruit,g,u,y,v,r()*TAU,.819+.423*r())
         prior=next
      }
   }
}
