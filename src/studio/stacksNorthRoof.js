// Roof survey from the north and west model views. The small white
// monitors on the two rear corners keep their shadows on the metal deck.
import {k,sides,PI,abs,ceil,min,max,vary,row,level,along,slab,bead,skin,pick,square,wallPanels,top,
        lerp,clipped,sidesOf,workshop,hypot,masonry} from './stacksKit.js'
import {northSite,fired,earth,alloy,umber,frame,glass,parapet,register} from './stacksScreen.js'
import {skylights} from './stacksRoof.js'

const base=15.448,shoulder=18.337,high=19.689,collar=20.375,deck=21.866
const zinc=0xaa9c8f,dark=0x635e5b
const outline=[[9.327,-39.183],[23.329,-39.183],[23.329,-42.107],[55.626,-42.107],[55.626,-39.134],[55.601,-32.818],[68.19,-32.818],
    [68.362,-67.439],[59.194,-77.511],[9.393,-77.809]]
const upper=[[13.406,-42.092],[62.958,-42.061],[62.976,-66.988],[57.931,-72.829],
    [47.572,-72.835],[42.793,-69.811],[35.496,-69.809],[35.455,-72.838],[13.414,-72.846]]

function tiles(g,rim,y,colour){
 g.slab([rim],y-.169,.17,colour,k.slate)
 // Short transverse seams on the margins of the cut-back roof terrace.
 sidesOf(g,rim,(w,j)=>{
    const margin=(j===4?.812:.383),edge=min(4.402,w*.267)
    level(g,146,()=>{
       row(ceil(w/1.163),w/ceil(w/1.163),x=>{
          const a=min(edge,(w*.5-abs(x))*1.673)
          if(a>margin)top(g,x,y+.012,-a*.5,.03,a,0x998b79,k.slate)
       })
       for(let t=.627;t<edge;t+=1.016)top(g,0,y+.015,-t,w-t*1.801,.033,0x988f83,k.slate)
    })
 })
}
function gallery(g){
 const windows=(w,count,centres)=>{
   const wins=[]
   for(const x of centres)row(count,1.161,(u,i)=>wins.push(square(g,u,16.397,1.028,1.49,2,2,i===1&&g.rand()>.49,
      umber,null,.193,null)),x)
   wallPanels(g,w,shoulder+.063,wins,fired,base-.498)
 }
 sidesOf(g,upper,(w,j)=>{
    const a=-w*.5,b=w*.5
    if(j===4||j===5){
       glass(g,a,b,base-.416,high,.013,j===4?3:5,{m:2,shadeBand:false,light:6})
       if(j===5)return
    }
    else if(j===0){
       // The sloping south wall continues up behind a curtain of narrow
       // vertical zinc strips. Its sides end against brick service cores.
       const L=23.279-38.182,R=55.611-38.182
       for(const [x,y] of [[a,L],[R,b]])g.frame((x+y)/2,0,0,()=>windows(y-x,3,[0]))
       glass(g,L,R,15.144,high,.018,19,{light:7,shadeBand:false})
       row(9,(R-L)/9,x=>slab(g,x,15.272,.167,1.988,4.416,.331,0x968678,k.metal),(L+R)/2)
       for(const s of sides)g.box(s===-1?L:R,15.205,.161,.377,4.491,.348,0x807a72,0,k.metal)
       for(const [x,y] of [[a,L],[R,b]])parapet(g,x-.017,y+.013,shoulder,high,.119,.429)
       return
    }
    else if(j===3)windows(w,2,[-1.951,1.974])
    else if(j===7)windows(w,4,[-6.396,1.45,7.144])
    else if(j===8)windows(w,3,[-7.39,-2.489,6.167])
    else if(j===1)windows(w,3,[-7.114,-1.735,5.228,9.764])
    else masonry(g,0,base-.301,0,w,shoulder-base+.468,earth)
    parapet(g,a-.085,b+.075,shoulder,high,.119,.429)
    level(g,146,()=>{
       if(j===1||j===8)row(ceil(w/.48),w/ceil(w/.48),x=>skin(g,x,shoulder-.474,.034,.054,.457,0xb8664c,k.brick))
    })
 })
 tiles(g,upper,19.173,0xa4988c)
}

function bands(g,outer,inner){
 const within=(p,q,t,y)=>[lerp(p[0],q[0],t),y,lerp(p[1],q[1],t)]
 for(let i=0;i<8;i++){
    const j=(i+1)%8,A=outer[i],B=outer[j],C=inner[j],D=inner[i]
    const w=hypot(B[0]-A[0],B[1]-A[1]),solid=i%2!==0
    const n=solid?1:w>27?11:5
    const lower=(t,h=0)=>within(A,B,t,collar+h),upper=(t,h=0)=>within(D,C,t,deck+h)
    g.quad([A[0],19.079,A[1]],[B[0],19.079,B[1]],lower(1),lower(0),zinc,k.metal)
    g.quad(lower(0),lower(1),upper(1),upper(0),zinc,k.metal)
    const rib=(t,d,colour)=>{
       const t0=max(0,t-d/w),t1=min(1,t+d/w)
       g.quad(lower(t0,.031),lower(t1,.031),upper(t1,.028),upper(t0,.028),colour,k.metal)
       if(t>0&&t<1)g.quad([lower(t0)[0],19.127,lower(t0)[2]],[lower(t1)[0],19.127,lower(t1)[2]],
           lower(t1,.009),lower(t0,.009),colour,k.metal)
    }
    for(let p=0;p<n;p++){
       const a=p/n,b=(p+1)/n
       if(!solid){
          const u=a+.317/n,v=b-.317/n
          const glass=pick(g.rand,[0x546574,0x4d5f68,0x6a757c,0x596d75])
          g.quad(lower(u,.044),lower(v,.044),upper(v,.057),upper(u,.057),glass,k.metal)
          const panel=(w/n)*.355
          along(g,...A,...B,()=>{
             const X=w*((u+v)*.5-.5)
             skin(g,X,19.153,.027,panel,collar-19.118,glass,k.dim)
             level(g,184,()=>bead(g,X,collar-.257,.043,panel,.062,.094,frame,k.metal))
          })
          for(const t of [u,v]){
             g.beam(lower(t,.031),upper(t,.066),.048,dark,4,k.metal)
             level(g,146,()=>g.beam([lower(t)[0],19.143,lower(t)[2]],lower(t,.053),.043,dark,4,k.metal))
          }
          level(g,105,()=>{
             g.beam(lower(u,.061),lower(v,.061),.044,alloy,4,k.metal)
             g.beam(upper(u,.077),upper(v,.077),.049,frame,4,k.metal)
             if(p%3===1){
                g.quad(lower(u+.039/n,.061),lower(u+.054/n,.061),upper(u+.068/n,.083),upper(u+.049/n,.089),0x85979a,k.metal)
             }
          })
       }
       level(g,146,()=>{
          if(p>0)rib(a,.037,0x8f8379)
          if(!solid){
             for(const s of sides){
                const l=a+(s>0?.702:.013)/n,r=l+.28/n
                g.quad(lower(l,.012),lower(r,.012),upper(r,.012),upper(l,.012),vary(g,zinc,.069),k.metal)
             }
          }
       })
    }
    g.beam(lower(0),upper(0),.077,alloy,5,k.metal)
    g.beam(upper(0),upper(1),.078,0xbeb3a6,5,k.metal)
    g.beam(lower(0),lower(1),.079,0xa89b8c,5,k.metal)
 }
}

function ridge(ctx,g){
 const x=37.854,z=-57.291
 const outer=clipped(x,z,40.863,25.174,3.133)
 const inner=clipped(x,z,36.295,20.536,2.373)
 bands(g,outer,inner)
 tiles(g,inner,deck,0xbdb1a1)
 level(g,184,()=>{
    row(15,1.733,t=>top(g,t,deck+.018,z,.03,18.756,0xa39685,k.metal),x)
    row(8,2.231,t=>top(g,x,deck+.022,t,32.463,.027,0x968d84,k.metal),z)
 })
 skylights(ctx,g,x-.643,deck+.119,z-.293,4,2.873,.709,true)
 // Wind cowls at the back of the crest and two slightly lower air intakes.
 for(const s of sides){
    const X=x+s*15.127,Z=z+8.084
    slab(g,X,deck+.007,Z,3.917,.529,2.318,0xbaafa2,k.metal)
    bead(g,X,deck+.534,Z,4.021,.109,2.391,0xdbd1c4,k.metal)
    level(g,146,()=>{
       register(g,X,deck+.091,Z+1.173,3.613,.387,4)
       g.frame(X,Z,PI,()=>register(g,0,deck+.101,1.172,3.523,.376,4))
       row(5,.734,t=>top(g,t,deck+.659,Z,.698,2.317,vary(g,0xc7bdb1,.061),k.metal),X)
    })
    const u=x+21.413*s
    slab(g,u,19.185,z+7.781,1.619,.474,1.842,0x978f83,k.metal)
    bead(g,u,19.655,z+7.781,1.739,.117,1.938,0xb8ac9f,k.metal)
    level(g,105,()=>{
       row(8,.203,Z=>top(g,u,19.785,Z,1.376,.139,0x786e65,k.metal),z+7.781)
    })
 }
}

export function northRoof(ctx){
 const g=workshop(ctx,'Li Wenzheng clerestory',northSite)
 tiles(g,outline,base,0xb9ad9b)
 gallery(g)
 ridge(ctx,g)
 g.emit()
}
