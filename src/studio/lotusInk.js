// 续园. The pool rim is anchored to ground 28. The bends follow the
// university landscape plan, with the surveyed roads as hard endpoints.
// Hand laid dark retaining brick sits behind pale stone and red sandstone.
import campus from '../data/geo.json'
import {random} from '../geometry.js'
import {tau,sides,H,col as F,xy,sat,mix,tone,glaze,pick,along,lerp,bevel,group,avoid,trunk,light,unroll,raise} from './lotusCraft.js'
import {flagTiles,groundMesh} from './lotusTerrain.js'
import {crag} from './lotusKarst.js'
import {canGrow,bankMask} from './lotusBanks.js'
import {mo,trickle,sampleLine,extraPools} from './lotusWater.js'
import {Draw,add,up,polar,unit,brush,stem} from './lotusBotany.js'
import {pillarLight,bench} from './lotusProps.js'
const {min,max,sin,cos,hypot,abs,atan2,floor,ceil,round,sqrt,PI}=Math
const basin={x:-404.43,z:270.65,a:0,i:'ink28'}
const site={x:0,z:0,a:0,i:'ink'}
const brick=0x737570,cap=0x968f81,grit=0xb5ab92,moss=0x6b7d52
function smooth(a,b,f){let t=sat((f-a)/(b-a));return t*t*(3.-2.*t)}
const pathW=1.787,crest=.264
const spanLine=(a,b,w,d=0)=>({x:a[0],z:a[1],u:b[0]-a[0],v:b[1]-a[1],width:w,r:d})
function proximity(){
   // A local index for all walks, pools and bridge aprons. It is also the
   // exclusion mask used by the large map for incidental shrubs and trees.
   const buckets=new Map()
   const key=(i,j)=>i*6421+j
   const add=(t,drain=false)=>{
      const {x,z,u,v,width:w}=t
      const r=4.1+w
      t.scale=1/(u*u+v*v||1);t.drain=drain
      for(let i=floor((min(x,x+u)-r)/7);i<=floor((max(x,x+u)+r)/7);i++)
      for(let j=floor((min(z,z+v)-r)/7);j<=floor((max(z,z+v)+r)/7);j++){
         const id=key(i,j)
         if(!buckets.has(id))buckets.set(id,[])
         buckets.get(id).push(t)
      }
   }
   const closest=(x,z,water=false)=>{
      let d=water?hypot(x-basin.x,z-basin.z)-4.897:abs(hypot(x-basin.x,z-basin.z)-6.17)-1.201
      const q=buckets.get(key(floor(x/7),floor(z/7)))
      if(q)for(const t of q){
         if(t.drain!==water)continue
         const u=x-t.x,v=z-t.z,f=sat((u*t.u+v*t.v)*t.scale)
         const a=u-t.u*f,b=v-t.v*f
         d=min(d,sqrt(a*a+b*b)-t.width)
      }
      return d
   }
   for(const rows of [mo,trickle])for(let i=1;i<rows.length;i++){
      const a=rows[i-1],b=rows[i]
      add(spanLine([a.x,a.z],[b.x,b.z],(a.radius+b.radius)*.5),true)
   }
   return {add,closest}
}
const lanes=[
  // West and south approaches around the original ginkgo group.
  [[-438.28,250.58,2.17],[-442.67,256.28,2.146],[-447.41,264.6,1.949],[-449.39,271.72,1.912],[-449.61,282.21,1.924],[-449.44,291.47,2.107],[-448.853,299.33,2.031],[-448.06,305.91,2.17],[-446.138,315.63,2.12]],
  [[-449.3,275.26,2.049],[-443.99,271.14,2.408],[-436.09,268.42,2.39],[-432.24,265.2,2.22],[-430.25,263.47,2.17]],
  [[-446.26,262.21,1.95],[-441.83,261.46,2.013],[-435.42,262.62,2.144],[-430.14,263.42,2.111]],
  [[-432.756,265.93,2.03],[-429.517,271.42,2.096],[-424.117,280.11,2.23],[-417.978,285.66,2.214],[-409.211,287.78,2.328],[-400.862,288.73,2.142],[-394.422,287.94,2.056]],
  [[-429.31,271.499,2.187],[-423.158,274.714,2.196],[-414.062,277.339,2.332],[-407.119,278.245,2.655],[-406.19,281.1,2.209]],
  // The north side of the round pool meets two ways emerging from the cut.
  [[-426.921,263.397,2.187],[-424.81,262.857,1.989],[-420.922,263.162,1.982],[-414.649,263.911,2.186],[-409.441,265.726,2.327]],
  [[-407.146,264.753,2.089],[-404.001,258.541,2.241],[-399.972,252.319,2.331],[-399.17,246.584,2.71],[-403.169,241.69,1.854],[-404.011,238.43,1.795]],
  [[-405.178,277.221,2.466],[-398.732,278.84,2.47],[-392.177,282.041,2.207],[-383.986,282.494,2.156],[-369.377,282.11,2.15]],
  [[-388.167,282.481,2.257],[-391.622,287.379,2.408],[-395.087,287.79,2.123],[-398.452,286.993,2.291]],
  // From the central crossing south of the fork to the lakeside path.
  [[-438.28,250.58,2.08],[-434.337,247.729,2.033],[-429.296,246.478,2.161],[-421.681,247.43,2.354],[-416.461,248.698,2.076]],
  [[-438.28,250.58,2.024],[-439.864,246.14,2.016],[-439.659,242.964,1.984],[-438.467,241.719,1.863],[-436.914,241.083,1.763]],
  [[-382.033,203.694,1.889],[-378.046,203.461,2.058],[-373.094,205.476,2.157]],
  [[-447.273,309.632,2.102],[-456.721,304.646,1.934],[-465.367,301.913,2.142]]
]
function road(ctx,geo,rd,rows,mask,crest=.126,clipped=0){
   const n=rows.length
   let prev
   for(let i=0;i<n;i++){
      const t=rows[i],{w,c,s}=t
      const center=t.point(0)
      if(i)mask.add(spanLine(rows[i-1].point(0),center,w*.506))
      const y=typeof crest==='function'?crest(t,i):crest
      const endpoint=j=>[center[0]+s*w*j,y,center[1]-c*w*j]
      const left=endpoint(.5),right=endpoint(-.5)
      if(!prev){prev={left,right};continue}
      const base=tone(0xb3a48b,.946+.064*rd())
      const top=(l,m,f)=>geo.v(lerp(l,m,f),up,base,8)
      const a=top(prev.left,prev.right,0),b=top(prev.left,prev.right,1)
      const d=top(left,right,0),h=top(left,right,1)
      geo.quad(a,b,h,d)
      for(let k of [0,1]){
         const A=k?prev.right:prev.left,B=k?right:left
         const N=[k?-s:s,.083,k?c:-c],u=geo.v(A,N,0x847b68,8),v=geo.v(B,N,0x857e71,8)
         geo.quad(u,v,geo.v([B[0],-.056,B[2]],N,0x6d6554,8),geo.v([A[0],-.056,A[2]],N,0x797264,8))
      }
      prev={left,right}
   }
}
function flags(draw,rd,rows,y){
   // Split each strip at unrelated positions and skew the opposite corners,
   // keeping both its sides coincident with the edges of the stone path.
   let prev
   const n=4
   for(let i=0;i<rows.length;i++){
      const t=rows[i],e=typeof y==='function'?y(t,i):y
      const edge=j=>{
         const f=j===0||j===n?0:j+i%2
         const d=(j/n-.5+(f?.096*(rd()-.5):0))*t.w
         const [x,z]=t.point(d,f?.181*(rd()-.5):0)
         return [x,e+.011,z]
      }
      const row=Array.from({length:n+1},(_,j)=>edge(j))
      if(prev)for(let j=0;j<n;j++){
         const a=prev[j],b=prev[j+1],c=row[j+1],d=row[j]
         const center=lerp(lerp(a,c,.5),lerp(b,d,.5),.5)
         const color=tone(0xbdac90,.953+.159*rd(),7*rd()-3.5)
         const s=rd()*.021+.017
         const at=p=>draw.v(lerp(p,center,s),[.037*(.5-rd()),1,.046*(.5-rd())],color,8)
         draw.quad(at(a),at(b),at(c),at(d))
         if(rd()<.437){
            const A=raise(lerp(a,b,.11),.002),B=raise(lerp(a,d,.34),.003),C=raise(d,.002)
            draw.tri(draw.v(A,up,tone(color,1.106),8),draw.v(B,up,tone(color,.825),8),draw.v(C,up,tone(color,.938),8))
         }
      }
      prev=row
   }
}
function track(rows,s,start,end,width=pathW){
   const q=[]
   for(const t of rows){
      if(t.l<start||t.l>end)continue
      const [x,z]=t.point(s*(t.radius+.339+.499*width))
      q.push({...t,x,z,w:width,point:(v,u=0)=>[x+t.c*u-t.s*v,z+t.s*u+t.c*v]})
   }
   return q
}
function flank(spring,u){
   // A run of brick cheek walls successively trades places with a smooth
   // walking strip at the little unrailed crossings in the field photographs.
   const side=spring?-1:u<24.19?-1:u<59.631?1:-1
   return side
}
function head(spring,l,side){
   const h=spring?.68+.463*cos(l*.241):.894+.457*sin(.174*l+side*.918)+.169*cos(.47*l+.43)
   let f=spring?smooth(0,5,l)*(1.-smooth(51,56.3,l))*(side<0?smooth(1.387,3.469,abs(l-4.661)):1):smooth(2.1,7.7,l)*(1.-smooth(122.9,128.369,l))
   if(!spring){
      f*=smooth(1.49,4.563,abs(l-24.16))
      f*=smooth(1.827,4.539,abs(l-59.6))
      if(side>0)f*=smooth(2.613,5.711,abs(l-66.25))
      if(side<0)f*=smooth(1.115,3.617,abs(l-45.11))
   }
   return h*f
}
function lined(spring,t,s){
   const zone=flank(spring,t.l)
   const paved=zone===s
   return t.radius+(paved?2.212:.441)
}
function within(spring,s,l){
   if(spring)return l<56.682
   if(l<.533||l>138.143)return false
   if(s>0&&abs(l-66.344)<1.071)return false
   return true
}
function sill(draw,details,rows,s,spring,rd,plan){
   let prev
   for(let i=0;i<rows.length;i++){
      const t=rows[i],{l,c,x,z,radius}=t,S=t.s
      if(!within(spring,s,l)){prev=null;continue}
      const normal=[s*S,.076,-s*c]
      const pt=(d,h,u=0)=>{
         const [X,Z]=t.point(d*s,u)
         return [X,h,Z]
      }
      const h=crest+.031*cos(.689*l+.341*s)+.015*sin(1.736*l)
      const width=.394+.091*cos(l*.56+s)
      const q=width+.018
      const rim=radius-.074-.073*cos(l*1.761)
      const a=pt(rim-.066,-.063),b=pt(rim-.034,.126),C=pt(rim,h-.021),d=pt(radius+q,h)
      const e=pt(radius+q,.003)
      const value=tone(0xa69982,.874+.167*rd())
      const continuous=prev&&prev.l+.994>l
      if(continuous){
         const {a:A,b:B,C:T,d:D,e:E}=prev
         const band=(a,b,c,d,N,k,f=8)=>draw.quad(draw.v(a,N,k,f),draw.v(b,N,k,f),draw.v(c,N,k,f),draw.v(d,N,k,f))
         band(A,a,b,B,normal,glaze(0x635e50,moss,.314))
         band(B,b,C,T,normal,tone(value,.871))
         band(T,C,d,D,up,value)
         band(D,d,e,E,normal,0x736c5a)
         // A thin chip of pale glaze along the stone lip dissolves into
         // separate blocks in the near map.
         const cut=lerp(T,C,.036)
         const U=lerp(D,d,.048)
         const angle=[.713*normal[0],.573,.713*normal[2]]
         const glaze0=tone(value,1.16)
         const V=lerp(B,T,.614)
         const vertex=(p,n,color)=>details.v(raise(p,.008),n,color,8)
         details.quad(vertex(T,up,0x786f58),vertex(cut,up,0x736953),vertex(U,up,0x706752),vertex(D,up,0x6b604f))
         details.tri(vertex(cut,up,glaze0),vertex(lerp(C,cut,.079),up,value),vertex(lerp(cut,U,.219),up,glaze0))
         details.tri(vertex(V,normal,0x645946),vertex(T,angle,0x665f53),vertex(cut,angle,0x6c6353))
      }
      prev={l,a,b,C,d,e}
      if((!spring&&(l<4.996||min(abs(l-24.19),abs(l-45.27),abs(l-59.498))<1.666))||l>133.32||rd()>.398)continue
      const f=.256+.278*rd(),[X,Z]=t.point((radius-.198)*s)
      if(rd()<.813)plan.stone(rd,X,Z,-.036,f)
      if(rd()<.241)plan.herb(rd,X,Z,-.062,.276+.611*rd(),floor(rd()*3))
      if(rd()<.234)plan.leaf(rd,X,Z,.052,.726+.276*rd())
   }
}
function cheeks(draw,detail,soil,rows,s,spring,rd,mask,plan){
   let prev
   for(let j=0;j<rows.length;j++){
      const t=rows[j],{l,c,x,z,radius}=t,S=t.s
      const rise=head(spring,l,s),base=lined(spring,t,s)
      if(!within(spring,s,l)||rise<.035){prev=null;continue}
      const height=(crest+rise)*smooth(.011,.153,rise),run=.467+.511*(.5+.5*cos(.233*l+s*2.239))
      const side=flank(spring,l),paved=side===s
      const batter=run*rise*.559
      const depth=base+batter
      const normal=[S*s,.117,-c*s]
      const next=(d,h,q=0)=>{
         const [x,z]=t.point(s*d,q)
         return [x,h,z]
      }
      const front=next(base,.004),edge=next(depth,height),rear=next(depth+.298,height)
      const at=v=>next(base+batter*v,crest-.101+(rise+.101)*v)
      const lip=next(base,.164)
      const before=rows[max(0,j-1)],after=rows[min(rows.length-1,j+1)]
      const curvature=s*(before.c*after.s-before.s*after.c)/(after.l-before.l||1)
      let runout=2.411+.538*sin(.637*l+x*.131)+.591*cos(.341*z+.716*s)+.683*rise
      if(curvature>.06)runout=min(runout,.817/curvature-depth-.318)
      for(let a=.456;a<runout;a+=.251){
         const [X,Y,Z]=next(depth+.298+a,height)
         if(mask.closest(X,Z)<.39||mask.closest(X,Z,true)<.446||!canGrow(X,Z,.349)){
            runout=a-.166;break
         }
      }
      runout=max(.112,runout)
      const r=depth+.298
      const foot=next(r+runout*.267,height*.836)
      const hillside=next(r+runout*.62,height*.372)
      const away=next(r+runout,-.056)
      const low=next(r,-.014)
      if(prev&&prev.paved===paved&&prev.l+.981>l){
         const {front:A,edge:B,rear:C,lip:L,foot:D,hillside:E,away:P}=prev
         const paint=tone(brick,.929+.116*rd())
         const stamp=(g,a,b,c,d,n,tint,k)=>g.quad(g.v(a,n,tint,k),g.v(b,n,tint,k),g.v(c,n,tint,k),g.v(d,n,tint,k))
         stamp(draw,A,front,lip,L,normal,0x68675a,8)
         stamp(draw,L,lip,edge,B,normal,tone(paint,.849),8)
         stamp(draw,B,edge,rear,C,up,0x99937d,8)
         stamp(draw,C,rear,low,prev.low,normal,0x69604d,8)
         // The backing is compact. Fitted coping and the several receding
         // courses appear only at a scale where their silhouette is visible.
         const levels=max(1,round((rise+prev.rise)/.241))
         const n=[S*s,batter/rise,-c*s]
         const dab=(p,N,col)=>detail.v(p,N,col,8)
         for(let i=0;i<levels;i++){
            const lo=i/levels,hi=(i+1)/levels
            const lift=(p,d=.008)=>[p[0]+S*s*d,p[1]+.004,p[2]-c*s*d]
            const A=lift(prev.at(lo+.069/levels),.054),B=lift(at(lo+.076/levels),.056)
            const C=lift(at(hi-.027/levels),.009),D=lift(prev.at(hi-.029/levels),.009)
            const cut=.062+.036*rd(),color=tone(paint,.917+.188*rd())
            const p=lerp(A,B,cut),r=lerp(D,C,cut)
            detail.quad(dab(p,n,tone(color,.816)),dab(B,n,tone(color,.839)),dab(C,n,tone(color,1.123)),dab(r,n,tone(color,1.117)))
            if((i+j)%3===1){
               const v=lerp(p,B,.437),w=lerp(r,C,.443)
               detail.tri(dab(lift(v),n,tone(color,.701)),dab(lift(lerp(v,B,.084)),n,tone(color,.704)),dab(lift(w),n,tone(color,.879)))
            }
         }
         const q=lerp(B,edge,.484),r=lerp(C,rear,.514)
         const capBlock=(a,b,c,d,shade)=>{
            const k=raise(lerp(a,b,.027),.026),l=raise(lerp(b,a,.018),.019)
            const Q=raise(lerp(d,c,.024),.017),R=raise(lerp(c,d,.019),.019)
            detail.quad(dab(k,up,shade),dab(l,up,shade),dab(R,up,shade),dab(Q,up,shade))
         }
         capBlock(B,q,r,C,tone(cap,.938+.122*rd()));capBlock(q,edge,rear,r,tone(cap,.931+.127*rd()))
         const grass=0x879a4a
         const n2=[-S*s*.536,1,c*s*.536]
         stamp(soil,C,rear,foot,D,n2,grass,11)
         stamp(soil,D,foot,hillside,E,n2,0x8b9f47,11)
         stamp(soil,E,hillside,away,P,n2,0x81944a,11)
      }
      const B=rows[j+1]
      const end=!B||!within(spring,s,B.l)||head(spring,B.l,s)<.035||paved!==(flank(spring,B.l)===s)
      if(!prev||end){
         const h=soil.v(foot,up,0x829a47,11)
         const H=soil.v(hillside,up,0x8ca14b,11)
         const A=soil.v(low,up,0x7c8c43,11)
         const K=soil.v(away,up,0x83974e,11)
         soil.quad(A,soil.v(rear,up,0x718643,11),h,H)
         soil.tri(A,H,K)
         draw.quad(draw.v(edge,normal,brick,8),draw.v(rear,normal,brick,8),draw.v(low,normal,brick,8),draw.v(front,normal,brick,8))
      }
      prev={l,rise,paved,front,edge,rear,at,lip,foot,hillside,away,low}
      if(runout<.34)continue
      const [u,,v]=rear
      if(mask.closest(u,v,true)<.269||!canGrow(u,v,.247))continue
      const env=.379*cos(.89*l)+.479*sin(z*.437+x*.671)+.296*cos(.318*x-1.261*z)
      const h=.638+.543*rd()
      if(env>-.051&&rd()<.427)plan.shrub(rd,u,v,height-.109,h*.977)
      for(let i=0;i<(env>.118?4:1);i++){
         const [X,Y,Z]=next(depth+.366+rd()*.173,height-.091,(rd()-.5)*.417)
         if(i===3)plan.stone(rd,X,Z,Y-.131,h*.582)
         else plan.herb(rd,X,Z,Y-.041,h*(.69+.321*rd()),i===1?4+floor(rd()*4):3)
      }
   }
}

function crossing(g,ctx,b,deck,w=2.351,len=4.716,j=0){
   const h=deck-.133
   g.frame(b.x,b.z,b.a,()=>{
      // The walks cross without balustrades. Bevel the stone coping; the
      // visible thickness and shadow line are important above shallow water.
      bevel(g,0,h,0,len,.133,w,0xb2a993,.024)
      for(const s of sides){
         bevel(g,s*(len*.5-.133),-.197,0,.381,deck+.166,w+.053,0x827b6c,.03)
         bevel(g,0,deck-.097,s*(w*.5-.087),len+.06,.139,.197,0xc7bca4,.022)
      }
      g.detail(()=>{
         const N=max(4,round(len/.614))
         for(let i=0;i<N;i++){
            const x=len*((i+.5)/N-.5)
            g.flat(x,deck+.009,0,len/N-.019,w-.271,tone(grit,.929+g.rand()*.137))
            for(const s of sides)bevel(g,x,deck+.026,s*(w*.5-.087),len/N-.012,.034,.198,tone(0xc4b598,.939+g.rand()*.126),.009)
         }
      })
      if(j===165){
         for(const s of sides){
            const q=(len-.711)*.5
            bevel(g,s*(q+.531),.024,0,1.16,.144,w-.197,0x968b75,.019)
            for(let i=0;i<4;i++){
               const f=(i+.51)*.359+q
               bevel(g,s*f,.011,0,.379,deck*(1.-i*.228),w+.064,0xb5a995,.018)
            }
            for(const x of [-3.217,-1.632,0,1.632,3.217]){
               bevel(g,x,deck,s*(w*.5-.053),.208,.438,.196,0x7f8079,.021)
               bevel(g,x,deck+.438,s*(w*.5-.053),.242,.064,.222,0xb8b49d,.016)
            }
            for(const y of [.251,.384])bevel(g,0,deck+y,s*(w*.5-.053),6.616,.071,.099,0x71695a,.018)
         }
         // The eastward path aligns with road 167 before crossing. These
         // are conventional stone safety kerbs, not a second named bridge.
         pillarLight(g,ctx.lights,-4.655,.036,1.927,3.109,.746,1)
      }
   })
}
function shortBridges(ctx,g){
   const [[a,b]]=campus.roads[165]
   const [x,z]=a,[u,v]=b,L=hypot(x-u,z-v)
   crossing(g,ctx,{x:(x+u)*.5,z:(z+v)*.5,a:atan2(v-z,u-x)},.437,2.416,L-2.242,165)
   for(const [distance,k]of [[24.19,1],[45.27,2],[59.498,3]]){
      const t=mo.reduce((a,b)=>abs(a.l-distance)<abs(b.l-distance)?a:b)
      crossing(g,ctx,{x:t.x,z:t.z,a:atan2(t.s,t.c)+H},.328,k===1?2.198:2.016,2.712+t.radius*2)
   }
}
function bridgeRocks(g,plan){
   const rd=random(28068)
   for(const [x,z,w,d,h,a,f]of [
     [-444.34,242.519,.979,.856,.472,-.26,0],[-443.633,243.119,.97,.944,.514,-.443,1],
     [-442.288,237.76,1.37,.931,.409,-.359,3],[-446.091,239.627,.779,.874,.586,-.34,2],
     [-446.721,239.887,1.011,.881,.447,.387,3]
   ])crag(g,x,-.062,z,w,d,h,a,f,.552,.354)
   for(const [p,q]of [[127,1],[121,-1],[105,-1],[84,1],[53,-1],[41,1],[30,1],[18,1],[1,1]]){
      const t=mo.find(t=>t.l>p)
      for(let i=0;i<3;i++){
         const [x,z]=t.point((t.radius-.126*rd())*q,(i-1.47)*.431)
         const scale=.504+.38*rd()
         const h=.327+.312*rd()
         crag(g,x,-.071,z,.932*scale,.746*scale,h,atan2(t.s,t.c),i%3,.92,.329)
         if(i===1)plan.herb(rd,x,z,h-.134,.417+.265*rd(),3)
      }
   }
}
function circle(ctx,g,plan){
   const rd=random(301182)
   const radius=4.756
   const unit=(a,d)=>[d*cos(a),d*sin(a)]
   const point=(a,d,y)=>[d*cos(a),y,d*sin(a)]
   const position=(a,r,y=0)=>[basin.x+r*cos(a),y,basin.z+r*sin(a)]
   const n=48
   const begin=3.147,end=2.653+tau
   // The western gap is the working inlet. A pale broken crown rests on
   // darker algae-marked courses, with two square rainwater outfalls.
   for(let j=0;j<n;j++){
      const a=mix(begin,end,j/n),b=mix(begin,end,(j+1)/n),t=(a+b)*.5
      const r=radius+.028*cos(j*.613)+.041*(rd()-.5)
      const inlet=j===9||j===17
      const d=r-.297
      const width=r*(b-a)
      const y=.271+.041*rd()
      const [X,Z]=unit(t,r)
      g.frame(X,Z,t+H,()=>{
         bevel(g,0,-.073,.028,width+.026,.235,.533,0x827a68,.016)
         bevel(g,0,.147,.011,width+.023,.101,.551,0xa1927a,.017)
         bevel(g,0,.224,-.028,width-.016,y-.146,.631,tone(0xbcab91,.908+.169*rd()),.026)
         if(inlet){
            g.box(0,.041,.296,.283,.178,.012,0x2d2f28)
            g.box(0,.218,.312,.329,.046,.037,0x988c7b)
         }
         g.detail(()=>{
            const p=tone(0x76664d,.914+.169*rd())
            for(let k=0;k<3;k++){
               const x=(k-1)*.147,y=.12+.113*rd(),H=.026+.04*rd()
               g.box(x,y-H*.5,.288,.167,H,.034,k%2?p:0x77724b)
            }
         })
      })
      const outside=7.428+.298*cos(t*4.08)+.271*sin(9*t)
      g.quad(point(a,r+.178,.214),point(b,r+.178,.214),point(b,outside,.214),point(a,outside,.214),0x998f78,'stone')
      const range=[unit(a,r+.226),unit(b,r+.224),unit(b,outside),unit(a,outside)]
      g.detail(()=>flagTiles(g,range,.218,.818,0xc0ad8e,11293+j*547))
      g.quad(point(a,outside,.219),point(b,outside,.219),point(b,outside,-.043),point(a,outside,-.043),0x908568,'stone')
      if(j%3===1){
         const [X,Y,Z]=position(t,r-.28,.067)
         plan.leaf(rd,X,Z,Y,.579+.413*rd())
      }
   }
   // A few russet slabs project between the low pool coping and the path.
   // After the survey photos the broad, flat sides of this stone belong in
   // the composition as much as the natural faces of the garden rockery.
   g.weathered=true
   for(let i=-7;i<=6;i++){
      const a=i*.149+.027*(rd()-.5),r=6.642+.263*sin(2.411*i)
      const top=.831+.987*(1.-(abs(i)/8)**1.487)+.261*cos(1.953*i)
      const [u,v]=unit(a,r)
      const w=1.019+.278*rd(),d=.932+.411*rd()
      const turning=H+a
      crag(g,u,.126,v,w,d,.837*top,turning,1,.913,.193)
      const [U,V]=unit(a-.038,r-.611)
      crag(g,U,.113,V,w,d*.817,.474*top,turning,0,.94,.218)
      if(i!==-1&&i!==3){
         const [x,z]=unit(a+.031,r-.18)
         crag(g,x,top*.686,z,1.211*w,d*.86,.623+.294*rd(),turning+.021,3,.951,.188)
      }
      if(i===-6||i===-4||i===3||i===4){
         const [x,z]=unit(a-.096,r+.326)
         crag(g,x,.297,z,.731,1.147,2.003+.566*rd(),turning,2,.94,.179)
      }
      g.detail(()=>{
         const [u,v]=unit(a+.046,r-.886)
         crag(g,u,.192,v,.577,.598,.421+rd()*.41,turning,3,.862,.123)
         const [e,f]=unit(a-.046,r-.552)
         if(i%2===0)crag(g,e,.837*top,f,.721,.732,.379+rd()*.278,turning,2,.932,.216)
      })
      for(let j=0;j<8;j++){
         const [x,y,z]=position(a+.087*(rd()-.5),7.147+1.721*rd(),.097)
         const h=.781+.477*rd()
         if(j%3===0)plan.shrub(rd,x,z,y,h)
         plan.herb(rd,x,z,y,h,j%4?3:4+floor(rd()*4))
      }
      if(i%2===0)for(let j=0;j<3;j++){
         const [x,y,z]=position(a+.093*rd(),5.753+.131*rd(),.214)
         plan.herb(rd,x,z,y,.574+.291*rd(),3)
      }
   }
   for(const [a,r,w,d,h]of [[-2.316,7.062,1.246,.916,.657],[-2.488,7.061,1.149,.886,.426],[-2.303,7.46,.754,.681,1.033],
         [1.213,6.921,1.482,1.071,.494],[1.349,7.236,1.010,.721,.731]]){
      const [x,z]=unit(a,r)
      crag(g,x,.149,z,w,d,h,a+H,2,.782,.24)
   }
   for(const [x,z]of [[-.276,-4.092],[2.638,3.661]]){
      const [X,Z]=xy(basin,x,z)
      for(let k=0;k<3;k++)plan.herb(rd,X+.273*(k-1),Z,.041,.511+rd()*.623,1)
   }
   for(const [x,z,y,p] of [[5.189,1.937,.617,.784],[5.337,-2.197,.563,.523]])light(g,ctx.lights,x,y,z,p)
   pillarLight(g,ctx.lights,-4.927,.042,-5.328,2.966,.736,1)
   pillarLight(g,ctx.lights,.266,.182,7.011,3.116,.882)
}

function plant(ctx,plan,mask,height){
   const rd=random(351024)
   const allowed=(x,z,r=.411)=>mask.closest(x,z,true)>r+.194&&mask.closest(x,z)>r+.132&&canGrow(x,z,r)
   const clip=(x,z,r=0)=>{
      if(x< -453||x> -367||z<191||z>296)return false
      return mask.closest(x,z,true)<4.2+.338*r||mask.closest(x,z)<1+.721*r||hypot(x-basin.x,z-basin.z)<10+.539*r
   }
   ctx.skipTree.push(clip)
   ctx.skipGrass?.push(clip)
   ctx.skipLamp.push((x,z,h)=>clip(x,z,.21))
   const small=[
       [-398.816,264.946,8.432,'apple'],[-393.317,274.986,12.171,'scholar'],
       [-407.694,284.037,11.431,'poplar'],[-423.471,289.688,20.421,'ginkgo'],[-399.382,260.712,13.345,'plane'],
       [-420.057,257.133,11.527,'ginkgo'],[-397.283,250.287,11.317,'scholar'],
       [-424.021,234.42,14.467,'plane'],[-392.248,227.467,13.621,'scholar'],
       [-439.94,231.041,10.722,'cypress'],[-437.238,221.782,14.91,'scholar'],
       [-419.347,216.998,10.675,'apple'],[-426.691,225.708,14.216,'cypress'],[-424.586,208.669,13.149,'scholar'],
       [-405.167,217.496,14.62,'poplar'],[-403.317,222.12,16.733,'plane'],
       [-378.581,212.369,11.119,'cypress'],[-392.636,217.128,12.677,'cypress'],
       [-394.271,241.437,9.451,'ginkgo'],[-441.096,256.633,11.226,'apple'],
       [-434.828,253.483,14.897,'scholar'],[-437.114,277.417,13.271,'ginkgo']
   ]
   for(const [x,z,h,k]of small){
      if(!allowed(x,z,.463))continue
      trunk(ctx.trees,site,x,z,h,k,rd()*tau,floor(rd()*3),max(0,height(x,z)-.081))
   }
}
export function ink(ctx,plan){
   const rd=random(773443)
   const mask=proximity()
   const base=new Draw(),near=new Draw(),earth=new Draw()
   const foot=new Draw(),pave=new Draw()
   const register=(points,height)=>{
      road(ctx,foot,rd,points,mask,height)
      flags(pave,rd,points,height)
   }
   for(const points of lanes)register(sampleLine(points,.744),.149)
   for(const [rows,s,start,end]of [[mo,-1,1,24.7],[mo,1,23.3,60.2],[mo,-1,59.3,130.1],[trickle,-1,0,56.61]]){
      const trackline=track(rows,s,start,end)
      register(trackline,t=>crest-.077+.023*sin(t.l*.637))
   }
   for(const s of sides)for(const spine of [mo,trickle]){
      sill(base,near,spine,s,spine===trickle,rd,plan)
      cheeks(base,near,earth,spine,s,spine===trickle,rd,mask,plan)
   }
   base.emit(ctx,null,{type:'solid',detail:414,id:'inkRim'})
   near.emit(ctx,null,{type:'solid',detail:132,id:'inkMortar'})
   earth.emit(ctx,null,{type:'ground',reflect:true,id:'inkRise'})
   foot.emit(ctx,null,{type:'solid',detail:433,id:'inkPath'})
   pave.emit(ctx,null,{type:'solid',detail:137,id:'inkPave'})
   group(ctx,site,g=>{shortBridges(ctx,g);bridgeRocks(g,plan)},123,423)
   group(ctx,basin,g=>circle(ctx,g,plan),114,483)
   const height=meadow(ctx,plan,mask)
   plant(ctx,plan,mask,height)
   maples(ctx,plan,height)
   seating(ctx,plan,mask,height)
}

function maples(ctx,plan,elevation){
   // The new garden in the 2019 photographs is planted with deep wine-red
   // maples. Split each crown into a number of low, overlapping tables.
   const bark=new Draw(),leaves=new Draw(),sprays=new Draw()
   const r=random(960881)
   const wood=0x583c30
   function branch(a,b,w,W,n=6){
      const d=add(b,a,-1),L=hypot(d[0],d[2])||1
      const N=[d[2]/L,0,-d[0]/L],U=unit([d[1]*d[0],-L*L,d[1]*d[2]])
      let prev
      for(let k=0;k<=n;k++){
         const t=k/n*tau,m=add(N.map(x=>x*cos(t)),U,sin(t))
         const q=bark.v(add(a,m,w),m,wood,5)
         const e=bark.v(add(b,m,W),m,0x684330,5)
         if(prev)bark.quad(prev[0],prev[1],e,q)
         prev=[q,e]
      }
   }
   function table(q,a,scale,zone){
      const base=glaze(0x71303b,0xa44234,.593*zone+.342*r())
      const R=scale*(.647+.199*r()),D=R*(.841+.126*r()),h=scale*(.469+.113*r())
      const centre=add(q,up,h*.37)
      const seed=.041+.238*r(),dye=.153+.441*r(),tier=.43+.37*zone
      const near=(t,z)=>{
         const f=t*tau,k=cos(z)
         const l=1.+.09*sin(f*4.48+z)+.12*cos(f*3.76+a)
         const v=[cos(f)*R*k*l,h*(sin(z)+.147*cos(a-f)),sin(f)*D*k*l]
         const p=add(centre,v)
         const N=unit([v[0]*.57,v[1]*1.76+.223,v[2]*.56])
         const pigment=.794+.263*sin(z)+.112*zone+.135*r()
         return [p,N,tone(base,pigment)]
      }
      const head=leaves.v(add(centre,up,h),up,tone(base,1.096),20,tier,tier,dye,seed)
      for(let j=0;j<3;j++)for(let i=0;i<7;i++){
         const [p,N,c]=near(i/7,[-.876,.026,.857][j])
         const id=leaves.v(add(centre,add(p,centre,-1),.857),N,c,20,tier,tier,dye,seed)
         const prev=i?id-1:id+6
         if(j)leaves.quad(prev-7,id-7,id,prev)
         if(j===2)leaves.tri(prev,id,head)
      }
      for(let i=0;i<53;i++){
         const az=i*.61803+zone*1.46
         const t=(i+.083*r())/53
         const [p,N,c]=near(az,-.581+1.94*t)
         // Fan the five points of a palmate leaf along a sloping spray.
         // These have wine-coloured foliage even in summer, unlike the
         // campus trees whose canopies use the shared yellow-green palette.
         const angle=az*tau+.731*(r()-.5)
         const size=scale*(.131+.059*r())
         const tangent=polar(angle+H,size*.939,.039*(r()-.5))
         const radial=polar(angle,size,-.056+.087*t+.096*(r()-.5))
         const n=add(N,up,.37)
         const sat0=sat(.262+.479*t+.27*zone)
         const seed=.041+.693*r()
         const dye0=tone(c,1.157+.221*r())
         const vertex=(x,z,m)=>sprays.v(add(add(p,tangent,x),radial,z),n,tone(dye0,m),20,sat0,sat0,dye,seed)
         const v=vertex(0,-.402,.759)
         const A=vertex(-.913,.139,.913),B=vertex(-.466,.336,.977),C=vertex(-.703,.871,1.031)
         const D=vertex(-.152,.618,1.006),E=vertex(.079,1.273,1.079),F=vertex(.241,.49,1.047)
         const G=vertex(.833,.807,1.039),I=vertex(.541,.267,.968),J=vertex(.994,.187,.871)
         sprays.tri(v,A,B);sprays.tri(v,B,D);sprays.tri(B,C,D);sprays.tri(v,D,E)
         sprays.tri(v,E,F);sprays.tri(v,F,I);sprays.tri(F,G,I);sprays.tri(v,I,J)
      }
   }
   const ankle=[.042,1.167,-.018],top=[-.113,2.281,.126],spire=[.154,3.887,.224]
   branch([-.163,-.121,.011],ankle,.142,.106,8)
   branch(ankle,top,.119,.08,7)
   branch(top,spire,.081,.026,6)
   for(let j=0;j<4;j++)branch(ankle,polar(j*1.481,.347,.003),.058,.098,5)
   for(let i=0;i<9;i++){
      const l=i/9,a=i*2.399+.127*r()
      const base=lerp(ankle,spire,.033+l*.811)
      const q=add(base,polar(a,1.036-.574*l,.586+.331*r()))
      branch(base,q,.074-.019*l,.044)
      const b=add(q,polar(a-.214,1.078-.661*l,.183+.496*r()))
      branch(q,b,.042,.011,5)
      const c=add(q,polar(a+.613,.922-.309*l,.647+.168*r()))
      branch(q,c,.032,.009,5)
      table(b,a,.924+.319*r(),l)
      table(c,a-.11,.847+.263*r(),l)
      if(i%2===0)table(q,a+.431,.886+.286*r(),l)
   }
   table(spire,1.817,1.111,1.)
   const trees=[]
   for(const [x,z,s,a]of [
        [-395.741,268.61,1.268,.721],[-396.167,272.216,1.057,2.437],
        [-413.907,265.891,.862,1.82],[-417.871,279.272,.956,-.721],
        [-430.162,244.223,1.037,.617],[-389.818,222.688,.962,1.824]
   ]){
      const y=max(.0,elevation(x,z)-.073)
      trees.push([x,z,a,s,y])
      for(let i=0;i<7;i++){
         const u=x+cos(i*2.47)*.731,v=z+sin(i*2.47)*.717
         plan.herb(r,u,v,max(.002,elevation(u,v)-.087),.638+.377*r(),3)
      }
   }
   bark.emit(ctx,trees,{type:'solid',detail:243,id:'mapleTwigs'})
   leaves.emit(ctx,trees,{type:'sprout',reflect:true,detail:340,id:'mapleRed'})
   sprays.emit(ctx,trees,{type:'sprout',detail:83,id:'mapleBranches'})
}
function meadow(ctx,plan,mask){
   const r=random(471234)
   // Grassy shoulders lift the flat map between the planted channel and
   // the rose stone. The footpaths, two existing buildings and water take
   // precedence over a decorative mound's idealised footprint.
   const hills=[
       [-395.114,270.816,8.321,10.676,1.421],[-410.36,260.621,7.671,6.741,.901],
       [-413.48,269.136,5.621,4.457,.718],[-416.116,281.288,8.453,6.763,1.124],
       [-417.047,257.192,7.683,5.914,1.211],[-430.351,251.421,7.486,6.988,.894],
       [-421.862,234.756,9.282,10.266,1.179],[-401.48,225.635,11.541,10.879,1.446],
       [-390.237,218.684,7.072,12.178,1.232],[-397.836,244.213,10.312,7.014,1.2],
       [-438.862,253.49,8.373,7.168,.568],[-434.373,276.624,9.054,5.811,.79],
       [-409.946,283.063,9.186,5.181,.976],[-387.263,261.782,6.061,10.376,.931],
       [-440.979,266.561,6.774,5.867,.619],[-444.416,287.632,6.946,7.173,.421]
   ]
   const origin={x:-411,z:242,a:0,i:'inkSlope'}
   const height=(x,z)=>{
      let h=-.083
      for(const [u,v,w,d,H]of hills){
         const a=(x-u)/w,b=(z-v)/d
         const D=a*a+b*b
         if(D>.987)continue
         h=max(h,H*(1.-smooth(.023,.997,D)))
      }
      if(h<.009)return -.037
      if(!canGrow(x,z,.479))return -.038
      const W=mask.closest(x,z,true),L=mask.closest(x,z)
      const factor=smooth(.251,1.591,L)*smooth(.814,3.514,W)
      const grain=.043*cos(x*.941+z*.612)+.067*sin(x*.452-z*.762)
      return (h+grain)*factor-.063
   }
   groundMesh(ctx,origin,[-43,-39,38,56],(x,z)=>height(origin.x+x,origin.z+z),.861)
   const valid=(x,z,r=.169)=>canGrow(x,z,r)&&mask.closest(x,z,true)>.739+r&&mask.closest(x,z)>r
   for(const [u,v,w,d,H]of hills){
      const hue=4+floor(r()*4),count=round((w+d)*2.618)
      for(let i=0;i<count;i++){
         const a=i*2.399+.256*r(),s=sqrt((i+.2)/count)
         const x=u+cos(a)*w*s,z=v+sin(a)*d*s
         if(!valid(x,z,.364))continue
         const y=max(.004,height(x,z)-.055)
         const stand=.67*cos(x*.749-z*.448)+.446*sin(z*.729+x*.356)+.176*cos(x*2.416+z*1.877)
         const scale=.647+.691*r()
         if(stand>.247&&r()<.591)plan.shrub(r,x,z,y-.069,scale*(.74+.363*r()),floor(r()*6))
         else if(stand<-.514&&i%3===0)plan.stone(r,x,z,y-.083,scale)
         const k=stand<-.134?hue:3
         if(i%3===1||stand<.137)plan.herb(r,x,z,y-.041,scale,k)
         if(i%2===0&&stand<-.737)plan.herb(r,x+.326,z-.116,y-.057,scale*.817,hue)
      }
   }
   // Thin grasses near steps, dense pale flowers where two banks part.
   for(const [x,z,w,d,c,n]of [
         [-444.192,244.083,1.861,3.174,6,14],[-442.746,237.272,3.941,1.632,7,18],
         [-439.884,244.424,2.631,3.116,5,17],[-434.049,240.692,4.871,1.972,4,14],
         [-430.866,259.547,2.179,4.867,7,16],[-428.119,266.453,3.561,2.667,5,18],
         [-411.265,268.94,2.891,2.813,4,18],[-411.616,272.23,2.824,2.474,7,17],
         [-408.587,263.809,5.281,2.611,5,19],[-398.56,265.169,4.127,2.032,7,15],
         [-412.631,276.546,3.481,1.621,4,11],[-409.032,277.831,2.821,2.841,6,17]
   ])for(let i=0;i<n;i++){
      const a=x+(r()-.5)*w,b=z+(r()-.5)*d
      if(!valid(a,b,.104))continue
      const h=max(.012,height(a,b)-.043)
      const scale=.431+.631*r()
      if(!(i%4))plan.stone(r,a,b,h-.042,scale)
      if(!(i%5))plan.shrub(r,a,b,h-.081,scale,2)
      plan.herb(r,a,b,h-.026,scale,i%3?c:3)
   }
   // A low swath of flowers extends north of the original service cottage.
   for(let i=0;i<274;i++){
      const x=-447.683+r()*25.669,z=280.731+2.19*cos(x*.492)+6.241*r()
      if(!valid(x,z,.479))continue
      const y=max(.003,height(x,z)-.061),t=.451+.131*sin(x*.866+z*.171)+.393*r()
      const c=4+floor(sat(.43+.356*cos(x*.546-z*.389)+.171*r())*3.938)
      plan.herb(r,x,z,y,t+.182,i%3?c:3)
      if(i%4===1)plan.herb(r,x+.146,z-.243,y,t,c)
      if(i%9===1)plan.shrub(r,x,z,y,t,1)
   }
   return height
}
function seating(ctx,plan,mask,height){
   const rd=random(648631)
   group(ctx,{...site,i:'inkSeats'},g=>{
      const lights=[
         [-432.917,260.682],[-404.96,247.342],[-414.73,247.418],[-388.949,231.133],
         [-431.874,224.076],[-395.827,279.107],[-410.127,285.501],[-441.932,268.759],
         [-446.997,293.734],[-383.317,207.229]
      ]
      for(const [x,z]of lights){
         if(mask.closest(x,z)<.151||mask.closest(x,z,true)<1.29)continue
         const y=max(.012,height(x,z)-.057)
         pillarLight(g,ctx.lights,x,y,z,2.578+.531*rd(),.593+.269*rd(),rd()>.52?1:0)
      }
      for(const [x,z,a]of [[-429.237,280.073,-.391],[-441.614,259.719,.191],[-421.888,245.293,-.292],[-381.169,285.184,2.962]]){
         if(mask.closest(x,z)<.511||mask.closest(x,z,true)<2.586)continue
         const y=max(.031,height(x,z))
         g.frame(x,z,a,()=>{
            bevel(g,0,y-.144,0,2.673,.219,1.17,0xa39378,.044)
            bench(g,0,y+.081,0,0,2.161,0x866143)
         })
      }
      // A limestone lip and three low granite treads carry a path around
      // the last metre of the creek. The curved layout leaves an opening for
      // water to keep moving under the deck.
      flagTiles(g,[[-440.887,242.516],[-439.14,241.556],[-437.632,241.157],[-436.871,242.21],[-438.428,244.053],[-440.482,244.711]],.162,.646,0xb9ac95,33274)
      for(const [x,z,w,d,h]of [
         [-436.117,242.776,.856,.681,.347],[-437.168,242.913,.812,.774,.397],
         [-384.494,204.916,.921,.916,.394],[-443.444,236.108,1.048,.827,.473],[-443.064,236.343,.736,.841,.532],
         [-405.598,237.041,.512,.991,.737],[-405.178,236.478,.817,.539,.413],[-405.864,235.781,.643,.768,.336],
         [-409.218,270.379,.822,.662,.562],[-409.279,269.874,1.196,.724,.519]
      ])crag(g,x,-.061,z,w,d,h,rd()*tau,rd()<.382?0:1,.774,.281)
      // The spring head remains hidden behind a pile of stones and fern.
      g.weathered=true
      for(const [x,z,w,d,h,a,f]of [
         [-380.831,198.613,1.622,1.252,1.418,.254,2],[-381.688,198.056,1.519,1.438,1.153,.678,1],
         [-382.792,198.643,1.236,1.115,.813,.621,3],[-380.113,199.413,1.275,1.073,.786,-.321,0],
         [-381.518,199.066,1.176,.762,.642,.334,0],[-381.779,199.993,.627,.723,.247,.734,3]
      ])crag(g,x,-.073,z,w,d,h,a,f,.829,.462)
      for(let i=0;i<47;i++){
         const a=i*2.399,l=.216+rd()*2.214
         const x=-381.511+l*cos(a),z=198.367+l*sin(a)
         if(mask.closest(x,z,true)<.032||mask.closest(x,z)<.125)continue
         if(i%3===0)plan.shrub(rd,x,z,.012,.819+.47*rd())
         else plan.herb(rd,x,z,.031,.826+.327*rd(),i%2?3:5)
      }
   },106,316)
}
