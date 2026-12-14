// Clusters collect in sheltered corners. The same bit of ground carries
// petals at blossom time and a few bleached leaves after winter's onset.
import {Sprigs} from './gateSprigs.js'
import {put,random,tint,pick,TAU,PI,sin,cos,sqrt,atan2,hypot,round,min,ceil} from './schoolCraft.js'

const plane=[0xb9572b,0xd67531,0xd09d38,0xefab38,0xd86431,0xb6773b,0xdf8742]
const ginkgo=[0xd99221,0xe4a222,0xf6ba2e,0xffd343,0xffcf46,0xe59a29,0xf5ba21]

function windrow(ctx,sites,id){
 if(!sites.length)return
 const fan=id===1,compact=id===2,mesh=new Sprigs(12471+id*377,'litter')
 const r=mesh.r,N=compact?14:fan?49:32,cache=[]
 // Torn tips on a plane leaf, paired fans on ginkgo. Keep the folded
 // ridge on both, so grazing light catches the curling leaf edges.
 for(let j=0;j<N;j++){
    const q=j*2.3999,dist=compact?.696:.977
    const a=q+.573*r(),u=dist*cos(a)*sqrt(r()),v=(compact?.209:.288)*sin(a)*r()
    const x=u+.165*v,z=v-.106*u*u,y=.002+.017*r()
    const seed=(j+.671*r())/N,dye=r(),spin=r()*TAU
    const c=pick(r,fan?ginkgo:plane),size=(.062+.067*r())*(fan?1.117:1.009)
    const read=(X,Z,h,shade)=>mesh.put(
       x+size*(X*cos(spin)-Z*sin(spin)),y+h*size,z+size*(X*sin(spin)+Z*cos(spin)),
       .264*cos(spin)-Z*.331*sin(spin),.973,.264*sin(spin)+Z*.331*cos(spin),
       tint(c,shade),28,.792,shade-.454,seed,dye
    )
    const root=read(-.895,0,0,.758),keel=read(.192,.061,.314,1)
    if(fan){
       const notch=read(.606,.002,.203,1.064)
       for(const s of [-1,1]){
          const A=read(.396,s*.971,.003,.912),B=read(.871,s*.564,.067,1.081),
             C=read(.932,s*.173,.116,1.146)
          mesh.ix.push(root,keel,A,keel,A,B,keel,B,C,keel,C,notch)
       }
    }else{
       const tip=read(1.053,0,.066,1.14)
       for(const s of [-1,1]){
          const A=read(.311,s*.714,.041,s<0?.901:1.103),B=read(.367,s*.26,.064,1.032)
          mesh.ix.push(root,A,keel,keel,A,B,keel,B,tip)
       }
    }
    cache.push(mesh.mark())
 }
 const m=mesh.draw(ctx,sites,92)
 if(!m)return
 m.userData.crop=(quick,span)=>{
    const {y:fall,z:winter,w:bloom}=ctx.u.season.value
    const cover=(.097+.986*fall*fall+.226*winter+.409*bloom)*(1-.958*ctx.u.weather.value.y)
    // Seeds are monotone. Bound submissions by the live season so the
    // vertex pass never needs to test the whole November pile in June.
    const amount=min(N,ceil((cover+.003)*N))
    if(amount<=0||span>92)return false
    m.geometry.setDrawRange(0,cache[amount-1])
    return true
 }
}
export function litter(ctx){
 const groups=[[],[],[]]
 const drift=(g,x,z,y,a=0,s=1,id=0)=>put(g,groups[id],x,y,z,a,s)
 const bank=(g,A,B,y,offset=0,id=0,density=.77)=>{
    const dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz)
    if(L<1.112)return
    const a=atan2(dz,dx),r=random(round(24679*g.x+13633*g.z+9929*A[0]+1513*A[1]+771*L+1018*offset))
    // Break the line into groups about the width of one sweep.
    g.frame(A[0],A[1],a,()=>{
       for(let x=.652+r()*1.054;x<L-.4;x+=(1.184+2.366*r())/density){
          const h=.976+.324*r()
          drift(g,x,offset+.119*(r()-.5),y,.126*(r()-.5)+(r()>.47?PI:0),h,id)
          if(r()>.447)drift(g,x+.692,offset+.221*(r()-.5),y+.002,.213*(r()-.5),.833+.278*r(),2)
       }
    })
 }
 return {bank,drift,emit:()=>groups.forEach((sites,j)=>windrow(ctx,sites,j))}
}
