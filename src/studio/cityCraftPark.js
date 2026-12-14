// Four detached office towers rise from the shared pedestrian podium of
// the Science Park. Preserve the measured offsets and the different roof
// plans. The central steel grove is built separately in cityCraftTrees.
import {
 k,BOTH,PI,Q,M,L,N,row,level,max,min,round,box,skin,slab,bead,top,post,area,rails,roof,
 duct,fenceRail,roofRoom,bone,cream,stone,iron,tin,glass,slate,grit,ink,jade,middle,
 glazing,lightscreen,doorleaf,awning,terrace,paving,border,saplings,rack,fanbank,rim
} from './cityCraftKit.js'
import {parkTrees} from './cityCraftTrees.js'

const deck=4.586,base=12.872,high=95.684,m=11,step=(high-base)/m
const zinc=0x9b9e9c,chrome=0xc2ccd1,blue=0x38566b,lead=0x4e5357,cloud=0xf2ead9
const faces={541:'C',552:'A',553:'D',555:'B'}

// The two-storey units sit behind thick metal transoms. Interior court
// elevations have exposed louvres. Street faces have a cleaner glass edge.
function grid(g,w,inner,major){
 const n=max(2,round(w/1.762)),p=w/n,h=high-base
 g.facade(0,base,-.464,w,h,2*m,n,lead,0,{...glazing,trim:iron,glass:blue})
 row(n-1,p,u=>skin(g,u,base,-.386,.092,h,zinc,k.metal))
 for(const u of [-w*.5,0,w*.5]){
    post(g,u,base,-.053,.401,h,.933,lead,k.metal)
    middle(g,()=>skin(g,u,base,.437,.175,h,chrome,k.metal))
 }
 row(m,step,(v,j)=>{
    const y=base+h*.5+v-step*.5
    bead(g,0,y,-.062,w,.537,.984,iron,k.metal)
    skin(g,0,y+.027,.461,w,.136,zinc,k.metal)
    bead(g,0,y+step*.5,-.151,w,.348,.633,lead,k.metal)
    if(inner||major){
       M(g,()=>row(4,.303,v=>bead(g,0,y+step*.5+1.026+v,-.101,w,.073,.542,tin,k.metal)))
    }
    middle(g,()=>row(2,step*.5,t=>skin(g,0,y+step*.616+t,-.34,w,.086,tin,k.metal)))
 })
 L(g,()=>row(m*2,step*.5,v=>row(n,p,u=>{
    if(g.rand()>.041)return
    const y=base+h*.5+v+.293,X=p*.462
    const a=[u-X,y,.032],b=[u+X,y,.032],c=[u+X,y+.941,-.364],d=[u-X,y+.941,-.364]
    g.quad(a,b,c,d,0x638291,k.dark)
    g.beam(a,b,.039,zinc,4,k.metal)
 })))
}

// The corners are real openings through the mass, bounded by two recessed
// glass walls. Alternating plant boxes and small utility racks sit inside.
function loggia(ctx,g,X,Z,x,z,s,p,variant){
 const a=s>0?-Q:Q,b=p>0?0:PI,u=s*(X-x*.5),v=p*(Z-z*.5),h=high-base
 const open=variant%3
 const wall=w=>{
    g.facade(0,base,0,w,h,2*m,4,lead,0,{...glazing,trim:iron,glass:blue})
    row(m,step,v=>{
       const y=base+h*.5+v-step*.5
       skin(g,0,y+step*.5,.04,w,.52,lead,k.metal)
    })
 }
 g.frame(u,p*(Z-z),b,()=>wall(x))
 g.frame(s*(X-x),v,a,()=>wall(z))
 post(g,s*(X-.342),base,p*(Z-.351),.731,h,.741,lead,k.metal)
 // The slab returns and slender rails make the open corners apparent even
 // under a very low sun, when neighbouring walls are almost the same tone.
 const balcony=(w,y,glassSide,shade)=>{
    bead(g,0,y,-.091,w,.576,.91,lead,k.metal)
    bead(g,0,y+.478,.252,w,.126,.318,tin,k.metal)
    if(glassSide){
       g.facade(0,y+.592,-.616,w,step-.611,2,4,lead,0,{...glazing,glass:blue})
       bead(g,0,y+step*.5,-.288,w,.47,.754,slate,k.metal)
       M(g,()=>row(3,.284,d=>skin(g,0,y+step*.5+d+.881,-.106,w,.093,tin,k.metal)))
    }else{
       skin(g,0,y+.551,-.227,w,1.087,glass,k.dark)
       bead(g,0,y+1.61,-.234,w,.114,.147,chrome,k.metal)
       middle(g,()=>row(4,w/4,u=>skin(g,u,y+.536,-.133,.081,1.061,tin,k.metal)))
       if(shade)M(g,()=>row(5,.358,v=>bead(g,0,y+5.875+v,-.411,w,.128,.592,zinc,k.metal)))
    }
 }
 row(m,step,(v0,j)=>{
    const y=base+h*.5+v0-step*.5,src=(variant+j)%4
    box(g,u,y,v,x,.394,z,slate,k.metal)
    g.frame(u,p*Z,b,()=>balcony(x,y,open===1||src===1,open===2))
    g.frame(s*X,v,a,()=>balcony(z,y,open===2||src===2,open===1))
    if(src===3){
       const bx=u+.467*s,bz=v+.474*p
       slab(g,bx,y+.39,bz,3.059,.657,2.335,stone)
       top(g,bx,y+1.053,bz,2.964,2.168,jade,k.grass)
       ctx.garden.hedge(g,'privet',bx+.68,bz,1.377,g.rand()*PI,y+1.063)
       ctx.garden.hedge(g,'box',bx-.713,bz-.186,1.268,g.rand()*PI,y+1.055)
    }else if(src===0&&open){
       M(g,()=>g.frame(u,v,b,()=>{
          slab(g,0,y+.412,0,2.687,1.44,.87,zinc,k.metal)
          for(const s of BOTH)skin(g,s*.674,y+.733,.451,1.079,.829,ink,k.metal)
       }))
    }
 })
}

// The upper garden has a four-by-four rhythm. Its white membrane canopies
// turn toward the four sides. Corner pieces are triangles spanning a
// diagonal, folded up at the centre of the outer edge.
function sail(g,x,z,w,d,a,triangle=false){
 g.frame(x,z,a,()=>{
   const X=w*.465,Z=d*.463,y=high,tip=y+3.806,low=y+2.429
   const u=[-X,tip-.355,Z],v=[X,tip-.355,Z],front=[0,tip+.497,Z*.958]
   const toe=[0,low+.821,-Z],pole=[0,tip-1.012,-.056]
   const left=triangle?toe:[-X*.862,low,-Z*.487],right=triangle?toe:[X*.862,low,-Z*.487]
   for(const [p,q]of [[u,front],[front,v],[v,right],[left,u]]){
      g.tri(p,q,pole,cloud,k.metal)
      M(g,()=>g.beam(p,q,.058,stone,4,k.metal))
   }
   if(!triangle){
      g.tri(right,toe,pole,bone,k.metal)
      g.tri(toe,left,pole,bone,k.metal)
   }
   g.cyl(0,y,-.057,.146,.218,pole[1]-y,slate,7,k.metal)
   middle(g,()=>{for(const p of [u,v,front,toe])g.beam([0,y+1.912,-.06],p,.068,tin,4,k.metal)})
 })
}

function rooftop(g,b,east,south){
 const W=b.w,D=b.d,x=W/4,z=D/4,h=high
 roof(g,area(0,0,W,D),h,grit)
 rim(g,area(0,0,W,D),h,.596,lead)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const u=(i-1.5)*x,v=(j-1.5)*z,side=i===0||i===3,end=j===0||j===3
    if(!side&&!end)continue
    top(g,u,h+.014,v,x-.322,z-.307,stone,k.walk)
    if(side&&end){
       const keep=(u>0)===(v>0)?east!==south:east===south
       if(keep){
          const w=min(x,z)
          sail(g,u,v,w*1.124,w*.836,Math.atan2(-u,v),true)
       }else{
          slab(g,u,h+.021,v,x*.724,.364,z*.769,slate)
          top(g,u,h+.397,v,x*.692,z*.746,jade,k.grass)
          M(g,()=>row(3,x*.185,q=>top(g,u+q,h+.415,v,.076,z*.751,grit,k.walk)))
       }
    }else if(end)sail(g,u,v,x,z,v>0?0:PI)
    else if(south&&(u>0)!==east&&j===1)roofRoom(g,u,h,v,x*.68,z*.78,2.673,tin,stone,2)
    else if(south&&(u>0)!==east)sail(g,u,v,z*.59,x*.641,u>0?-Q:Q)
    else sail(g,u,v,z,x,u>0?-Q:Q)
 }
 // Lift housings vary between the older northern towers and the two with
 // more covered area on the inner edge. Leave the centre of the roof open.
 const s=east?1:-1,t=south?1:-1
 roofRoom(g,-s*x*.364,h,-t*z*.289,x*1.066,z*1.031,3.054,zinc,stone,3)
 roofRoom(g,s*x*.506,h,t*z*.522,x*.632,z*.597,2.859,slate,tin,2)
 fanbank(g,s*x*.559,h,-t*z*.439,3,Q,2.114,.717)
 fanbank(g,-s*x*.372,h,t*z*.617,3,0,2.284,.767)
 duct(g,-s*x*.709,h+3.256,-t*z*.291,z*.784,.739,.692,tin,Q)
 if(!south)duct(g,-s*x*.169,h+3.256,-t*z*.439,x*.678,.487,1.153,tin)
 for(const s of BOTH){
    fenceRail(g,0,h,s*(D*.5-.543),W-.741,zinc)
    g.frame(s*(W*.5-.533),0,Q,()=>fenceRail(g,0,h,0,D-.731,zinc))
 }
}

function plinth(ctx,g,w,inner,label,outer=false){
 const m=max(3,round(w/5.92))
 if(!inner){
    lightscreen(g,0,.077,-.891,w,deck-.075,1,m*4,{c:lead,d:.179,t:.114,r:.184,transom:true})
    row(m+1,w/m,(u,j)=>{
       const end=j===0||j===m
       post(g,u+(j===0?.148:j===m?-.148:0),.091,-.386,end?.316:.674,deck-.091,1.131,stone)
    })
    bead(g,0,deck-.361,-.197,w+.117,.398,1.531,cream)
    if(outer){
       doorleaf(g,0,-.265,7.184,3.25,.532)
       terrace(g,0,-.443,9.827,.539,1.231)
       awning(g,0,3.832,-.519,10.37,2.691)
    }
 }else{
    // A few measured corners stand slightly beyond the podium edge.
    skin(g,0,.123,-.528,w,deck-.116,grit,k.stone)
 }
 lightscreen(g,0,deck,-.569,w,base-deck,2,m*3,{c:lead,pane:blue,d:.274,t:.135,r:.353,transom:true})
 row(m+1,w/m,(u,i)=>{
    const e=i===0||i===m
    post(g,u+(i===0?.137:i===m?-.137:0),deck,-.013,e?.279:.489,base-deck,.971,lead,k.metal)
    M(g,()=>skin(g,u+(i===0?.133:i===m?-.133:0),deck+.147,.485,e?.169:.331,base-deck-.147,zinc,k.metal))
 })
 bead(g,0,base-.437,-.082,w+.187,.441,1.259,tin,k.metal)
 if(!label)return
 doorleaf(g,0,.211,6.217,3.737,deck+.084,4)
 top(g,0,deck+.092,1.12,8.742,2.334,grit,k.walk)
 awning(g,0,deck+4.094,-.088,9.171,2.585)
 for(const s of BOTH){
    const x=s*4.913
    slab(g,x,deck,.296,.961,4.191,.526,ink,k.metal)
    g.sign(label,x,deck+3.337,.572,.712,.896,cloud)
    g.sign('座',x,deck+2.43,.572,.666,.787,chrome)
    M(g,()=>row(4,.144,v=>skin(g,x,deck+1.312+v,.575,.534,.062,zinc,k.metal)))
    ctx.garden.pot(g,x+s*.928,1.481,0,deck+.023)
 }
}

export function parkTower(ctx,g,b){
 const {w,d,i}=b,X=w*.5,Z=d*.5,x=w*.201,z=d*.197
 const east=i===555||i===553,south=i===541||i===553
 for(const s of BOTH){
    const innerEast=(s>0)!==east,innerSouth=(s>0)!==south
    g.frame(0,s*Z,s>0?0:PI,()=>{
       grid(g,w-2*x,innerSouth,false)
       plinth(ctx,g,w,innerSouth,null,!innerSouth&&!south)
    })
    g.frame(s*X,0,-s*Q,()=>{
       grid(g,d-2*z,innerEast,true)
       plinth(ctx,g,d,innerEast,innerEast?faces[i]:null)
    })
    for(const p of BOTH)loggia(ctx,g,X,Z,x,z,s,p,(s<0?2:0)+(p<0?1:0)+i%5)
 }
 rooftop(g,b,east,south)
}

function abutment(g,x,z,w,d,a=0){
 g.frame(x,z,a,()=>{
    for(const s of BOTH)g.frame(0,s*d*.5,s<0?PI:0,()=>{
       const m=max(1,round(w/5.99))
       lightscreen(g,0,.131,-.424,w,deck-.456,1,m*4,{c:lead,pane:glass,d:.215,r:.197,transom:true})
       row(m+1,w/m,(u,i)=>{
          const end=i===0||i===m
          post(g,u+(i===0?.147:i===m?-.147:0),.109,-.24,end?.301:.551,deck-.188,.983,stone)
       })
       bead(g,0,deck-.452,-.068,w,.484,1.323,cream)
    })
    for(const s of BOTH)g.frame(s*w*.5,0,-s*Q,()=>{
       skin(g,0,.094,0,d,deck-.095,slate,k.stone)
       row(5,.683,v=>skin(g,0,deck*.531+v,.018,d,.053,grit,k.metal))
    })
    top(g,0,deck,0,w,d,stone,k.walk)
 })
}

// Large flights need only the first riser, a ramped top and two cheeks
// outside the entrance view. Once a tread falls below a pixel its narrow
// joints would break into a checkerboard across the whole south apron.
function flight(g,z,w,h,n,run,landing,base,c){
 const span=n*run,end=z+landing+span,left=-w*.5,right=w*.5
 const high=z+landing,low=base+(h-base)/n
 slab(g,0,.041,z+landing*.5,w,h-.041,landing,c)
 level(g,-105,()=>{
    g.quad([left,h,high],[right,h,high],[right,low,end],[left,low,end],c,k.stone)
    for(const x of [left,right])g.quad([x,.032,high],[x,h,high],[x,low,end],[x,.032,end],stone,k.stone)
    skin(g,0,.032,end,w,low-.032,grit)
    const m=n===14?5:9
    for(let i=1;i<m;i++){
       const t=i/m
       top(g,0,h+(low-h)*t+.023,high+t*span,w,.094,grit)
    }
 })
 L(g,()=>{
    for(let i=0;i<n;i++){
       const v=high+run*i,Y=h-(h-base)*i/n
       const X=high+run*(i+1),B=Y-(h-base)/n
       top(g,0,Y,(v+X)*.5,w,run,c)
       skin(g,0,B,X,w,Y-B,grit)
       top(g,0,Y+.011,X-.051,w,.074,bone)
       for(const x of [left,right])g.quad([x,.032,v],[x,Y,v],[x,Y,X],[x,.032,X],stone,k.stone)
       N(g,()=>row(round(w/2.4),w/round(w/2.4),a=>top(g,a,Y+.007,(v+X)*.5,.027,run,grit)))
    }
    skin(g,0,.033,end,w,base-.033,stone)
 })
}

function sideEntry(ctx,g,sign){
 const x=sign<0?-48.821:44.118
 g.frame(x,1.14,-sign*Q,()=>{
    const n=27,run=.301,d=n*run+1.157
    flight(g,-.094,7.738,deck,n,run,1.157,.128,stone)
    for(const s of [-1,0,1]){
       const u=s*3.655
       rails(g,u,deck,0,u,deck,1.1,1,zinc,.965,.057,2)
       rails(g,u,deck,1.1,u,.127,d-.062,6,tin,.965,.061,3)
       if(!s)continue
       g.frame(s*4.232,0,0,()=>{
          const p=[-.398,.128,d],q=[-.398,deck+.196,0],r=[.398,deck+.196,0],u=[.398,.128,d]
          g.quad(p,q,r,u,cream,k.stone)
          g.tri(p,q,[-.398,.128,0],stone,k.stone)
          g.tri(r,u,[.398,.128,0],stone,k.stone)
       })
       ctx.garden.pole(g,s*5.514,7.358,.144,.994,.336)
       border(ctx,g,s*8.642,6.237,6.572,3.278,0,4,.382)
       ctx.garden.grove(g,s*8.716,6.287,'ginkgo',6.722,0,.359)
    }
    for(const s of BOTH){
       g.frame(s*8.688,0,0,()=>{
          doorleaf(g,0,-.036,5.772,3.388,.455)
          terrace(g,0,-.131,6.181,.455,1.117)
          awning(g,0,3.81,-.129,6.361,1.771)
       })
    }
 })
}

function stair(g,x,z,w,a,landing=true){
 const run=.47,n=14,d=n*run,b=.151,l=landing?3.101:1.478
 const mid=(deck+b)*.5,gap=d+l
 g.frame(x,z,a,()=>{
    for(const [Z,Y,y]of [[0,deck,mid],[gap,mid,b]]){
       flight(g,Z,w,Y,n,run,l,y,cream)
       for(const s of BOTH){
          const u=s*(w*.5-.235)
          rails(g,u,Y,Z,u,Y,Z+l,2,lead,.908,.05)
          rails(g,u,Y,Z+l,u,y,Z+l+d,5,lead,.906,.05,2)
          M(g,()=>g.beam([u,Y+.082,Z+l],[u,y+.082,Z+l+d],.092,tin,5,k.metal))
       }
    }
 })
 return gap*2
}

function mainStairs(ctx,g){
 const u=-3.68
 for(const s of BOTH){
   const z=s>0?45.8:-50.2
   g.frame(u,z,s>0?0:PI,()=>{
      const d=stair(g,0,-.017,25.641,0,s>0)
      for(const j of BOTH){
         const x=j*7.122
         g.frame(x,0,0,()=>{
            const l=s>0?3.101:1.478
            for(const [Y,y,a]of [[deck,(deck+.151)*.5,0],[(deck+.151)*.5,.151,d*.5]]){
               rails(g,0,Y,a,0,Y,a+l,2,lead,.921,.052)
               rails(g,0,Y,a+l,0,y,a+d*.5,5,lead,.921,.055,2)
            }
         })
      }
      // A stone-sided central runnel follows the centre of the broad stair.
      const point=(x,z,h)=>[x,h,z]
      const l=s>0?3.101:1.478
      const v=[[0,deck],[l,deck],[d/2,(deck+.151)*.5],[d/2+l,(deck+.151)*.5],[d,.151]]
      for(let j=1;j<v.length;j++){
         const [z,Y]=v[j-1],[Z,y]=v[j]
         for(const [x,X,h,c]of [[-1.992,-1.748,.361,cream],[-1.748,1.748,.223,slate],[1.748,1.992,.361,cream]]){
            g.quad(point(x,z,Y+h),point(X,z,Y+h),point(X,Z,y+h),point(x,Z,y+h),c,k.stone)
            for(const a of [x,X])g.quad(point(a,z,Y-.213),point(a,z,Y+h),point(a,Z,y+h),point(a,Z,y-.213),stone,k.stone)
         }
         if(j%2===0)row(7,(Z-z)/7,t=>{
            const q=(z+Z)*.5+t,H=Y+(y-Y)*(q-z)/(Z-z)
            bead(g,0,H+.166,q,3.464,.251,.261,tin)
         })
      }
      if(s>0){
         paving(g,0,d+3.421,29.581,7.376,.126,stone,0,1.537)
         ctx.garden.stops(g,0,d+4.114,13,0,1.938,.143)
      }
   })
 }
}

function verge(ctx,g,s){
 const x=s<0?-37.324:37.566
 g.frame(x,56.891,0,()=>{
    const w=s<0?24.923:23.264,L=-w*.5,R=w*.5
    paving(g,0,4.281,w+5.842,13.479,.119,stone,0,2.74)
    const a=[L,2.318,.016],b=[R,2.318,.016],c=[R,.281,6.554],d=[L,.281,9.479]
    g.quad(a,b,c,d,jade,k.grass)
    g.quad(a,b,[R,.116,.016],[L,.116,.016],grit,k.stone)
    for(const [p,q]of [[a,d],[b,c]]){
       g.quad(p,q,[q[0],.109,q[2]],[p[0],.109,p[2]],stone,k.stone)
       g.beam(p,q,.126,cream,4,k.stone)
    }
    g.quad(c,d,[L,.095,d[2]],[R,.095,c[2]],stone,k.stone)
    g.beam(c,d,.116,cream,4,k.stone)
    const a0=-.105
    g.frame(0,8.496,a0,()=>{
       if(s<0){
          slab(g,0,.124,0,11.828,.897,.628,slate)
          g.sign('启迪科技大厦',0,.613,.338,7.432,.764,bone)
       }
       border(ctx,g,s*8.348,.114,4.283,1.46,0,4,.366,.943)
    })
    ctx.garden.pole(g,-s*(w*.5+.823),5.388,.128,1.082,.486)
 })
}

export function parkDeck(ctx,g){
 // The pedestrian streets sit one floor above the service lanes. East and
 // west landings stop at their kerbs. The north and south walks continue
 // down to the surveyed paths at either end of the group.
 const L=-48.821,R=44.118,a=-18.197,b=20.52
 abutment(g,(a+b)*.5,-2.205,b-a,96.01)
 abutment(g,(a+L)*.5,-.26,30.556,a-L,Q)
 abutment(g,(b+R)*.5,-1.361,32.644,R-b,Q)
 const Y=deck+.032
 // Small differences in orientation of the towers leave tapered margins.
 // The shoulder lies under the buildings to close those narrow gaps.
 slab(g,1.177,.126,-2.047,43.611,deck-.163,95.572,tin)
 for(const s of BOTH){
    const u=-3.68+s*9.201
    top(g,u,deck+.026,-2.14,14.018,95.699,cream,k.walk)
    top(g,u-s*3.974,deck+.043,-2.17,1.814,95.3,grit,k.walk)
    top(g,u+s*4.221,deck+.051,-2.181,.323,95.314,slate,k.walk)
    top(g,u+s*6.231,deck+.037,-2.198,.115,95.688,zinc)
    M(g,()=>row(36,2.614,v=>top(g,u,deck+.058,v-2.173,13.947,.047,grit,k.metal)))
 }
 for(const s of BOTH){
    const x=s<0?-32.264:31.873,w=s<0?32.721:24.241
    top(g,x,deck+.031,1.14,w,6.182,cream,k.walk)
    for(const t of BOTH)top(g,x,deck+.042,1.14+t*3.17,w,.193,tin,k.metal)
    sideEntry(ctx,g,s)
    const v=s<0?L:R
    g.frame(v,0,-s*Q,()=>{
       for(const p of BOTH)fenceRail(g,p*9.533,deck,.013,9.396,lead,1.13)
    })
    for(const p of BOTH){
       const x=s<0?-44.783:39.374
       border(ctx,g,x,p*9.821,7.26,2.478,0,4,deck+.389,1.044)
       ctx.garden.grove(g,x,p*9.807,'ginkgo',6.487,0,deck+.394)
       ctx.garden.seat(g,x,p*7.727,p>0?PI:0,Y)
    }
 }
 for(const v of [-49.933,45.653])for(const x of [-17.287,15.176]){
    const w=x>0?11.848:1.472
    fenceRail(g,x,deck,v,w,lead,1.043)
 }
 for(const v of [-42.38,42.039]){
    border(ctx,g,15.294,v,7.706,3.212,0,4,deck+.356,1.061)
    ctx.garden.grove(g,15.398,v,'scholar',6.143,0,deck+.339)
 }
 parkTrees(ctx,g,Y)
 mainStairs(ctx,g)
 // Planted inclines alongside the south ceremonial steps, and the quieter
 // arcades on the north and west sides, with stands for short bicycle trips.
 for(const s of BOTH){
    verge(ctx,g,s)
    const x=s<0?-35.79:35.429
    paving(g,x,-57.315,35.393,12.142,.126,stone,0,2.726)
    border(ctx,g,x,-60.723,32.871,2.18,0,4,.312,.964)
    saplings(ctx,g,x,-60.769,4,8.588,0,6.364,'ginkgo',.309,0)
    for(const p of BOTH)rack(ctx,g,x+p*8.728,-57.534,15)
    ctx.garden.pole(g,x+6.421,-54.563,.129,1.213,.351)
    ctx.garden.pole(g,x-6.422,-54.569,.129,1.213,.351)
 }
 paving(g,-3.662,-70.934,27.089,9.925,.139,stone,0,2.148)
 paving(g,-55.601,-.681,6.944,100.891,.123,stone,Q*.009,2.651)
 paving(g,48.428,.362,9.384,27.174,.121,stone,0,2.263)
 for(const s of BOTH){
    border(ctx,g,-56.118,30.362*s,26.461,2.072,Q,4,.333)
    saplings(ctx,g,-56.12,30.217*s,4,7.321,Q,6.774,'scholar',.333,0)
    ctx.garden.pole(g,-54.383,19.754*s,.133,1.061,.348)
    rack(ctx,g,-58.081,31.611*s,14,Q)
 }
}
