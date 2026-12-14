// The 1991 gate. The south side has paired Tuscan shafts, while the north
// side has square pilasters. Only the tall arch has a keystone and imposts.
// See research/gate.md for the measured proportions and remaining inferences.
import {block,line,face,reveal,vertex,indices,tint,blend,level,PI,Q,sin,cos,min,max,hypot,
  round,floor,BOTH,row,list,ORIGIN,shop,turn,orb,ribbon,crest,vary,lime,white,chalk,biscuit,
  sandstone,STONE,IRON} from './gateKit.js'
import {plaque} from './gateInk.js'
import {wash,chippedBrick} from './gateMasonry.js'
import {sculptor} from '../sculpt.js'
import carvings from '../data/carving.bin'
import {snowfield} from './powder.js'

const carve=sculptor(carvings)
const base=0xada395, stone=0xc8b7a3, pale=0xd8cdbd, milk=0xfff9ed
const rise=3.833,inner=1.429
const outerX=5.401, gateX=4.23, mainX=2.546
function twin(g,fn){fn();g.frame(0,0,PI,fn)}

// The pale gate has individual courses, with a cream face on some blocks
// and a cooler, pearl-grey face on others. Respect the overall white mass.
const stoneTones=[0xe6d3bb,0xe6e4e0,0xf4ecd7,0xf0dfcd,0xf2ede6,0xd9d8cf,0xf7f3da,0xfff7ed]
function cutStone(g,j){
 const color=stoneTones[(j+floor(g.rand()*6)+2)%stoneTones.length]
 return vary(g,color,.031)
}
// Use a different patch of stone on every exposed façade.
const age=(g,i)=>Math.round(1009*g.x+5321*g.z+7567*g.c+2311*g.s+293*(i+i*i*.391))
// Chamfered reveals of the fan-shaped voussoirs. A lighter lower arris
// catches the reflected light from the sidewalk, even with indirect sun.
function dressed(g,loop,depth,pigment){
 const n=loop.length
 const cx=loop.reduce((s,q)=>s+q[0]/n,0),cy=loop.reduce((s,q)=>s+q[1]/n,0)
 const cut=.011+g.rand()*.009,z=depth-cut
 const inner=loop.map(([x,y])=>{
   const i=min(.094,cut/max(.037,hypot(x-cx,y-cy)))
   return [x+(cx-x)*i,y+(cy-y)*i]
 })
 reveal(g,loop,z,2*z,blend(pigment,0xc5b498,.214),STONE)
 for(let s of BOTH){
    face(g,inner,[],depth*s,pigment,STONE)
    for(let j=0;j<n;j++){
       const k=(j+1)%n
       g.quad([...loop[j],z*s],[...loop[k],z*s],[...inner[k],depth*s],[...inner[j],depth*s],vary(g,pigment,.083),STONE)
    }
 }
}

// Thin exposed joints form a cross bond, in four brick courses per fillet.
// A light mortar bed sits behind the darker grey face. At distance the
// material takes over and only the horizontal rustication remains.
function bond(g,x,w,d,y,h,j,axis,side){
 const count=4,dh=(h-.016)/count
 g.frame(x,0,axis,()=>{
   const shoulder=side?.004:.009
   for(let row=0;row<count;row++){
     const short=(row+j)%2===0,span=short?.155:.302
     const n=max(2,round(w/span)),dw=w/n,offset=(j+row+1)%2*.5
     const step=y+.008+row*dh
     const id=(a,b,m)=>{
       const shade=.483+.199*sin(a*9.28+j*.716)+.144*cos(row*1.31+j)+.792*(g.rand()-.5)
       const tone=blend(0x47536a,0x92735a,max(.014,min(.991,shade)))
       // The edges are relieved by a few millimetres. In grazing light a
       // shallow return reads even when the face itself is in shade.
       const z=d*.5+shoulder+.003+g.rand()*.015
       const left=a+.002+g.rand()*.011,right=b-.003-g.rand()*.009
       const high=step+dh-.003-.011*g.rand()
       const col=tint(tone,.841+.307*g.rand())
       const lower=step+.006*g.rand(),upper=high-.007*g.rand()
       const seam=m*7+j*(row+13)+row*8+round(g.x*5)+round(g.z*3)+round(g.s*13-g.c*7)
       if(seam%11===0&&right-left>.112){
          chippedBrick(g,left,right,step,high,z,col,j%2,age(g,seam))
       }else{
          g.quad([left,step,z],[right,lower,z+.003],[right,high,z],[left,upper,z],col,STONE)
       }
       if(m%5===1||row===0){
          const t=tint(col,.82),v=z-.014
          g.quad([left,step,z],[right,step,z],[right+.002,step-.004,v],[left-.002,step-.004,v],t,STONE)
       }
     }
     for(let k=0;k<n+offset;k++)id(-w*.5+max(0,k-offset)*dw,-w*.5+min(n,k+1-offset)*dw,k)
   }
 })
}
function rustica(g,x,w,d,y,end,n,outer=false){
 const t=(end-y)/n
 level(g,-91,()=>g.box(x,y,0,w,end-y,d,0x64646c,0,'brick'))
 level(g,91,()=>{
   g.box(x,y-.005,0,w-.053,end-y+.009,d-.076,0x484646,0,STONE)
   for(let i=0;i<n;i++){
      const h=t-.031,b=y+t*i+.016
      block(g,x,b,0,w,h,d,vary(g,i%2?0x9a9589:0x8b8988,.05),.015,STONE)
      for(let s of BOTH){
        g.frame(x,0,s<0?PI:0,()=>bond(g,0,w,d,b,h,i,0,false))
        if(outer||i>=n-4||s*x>0)g.frame(x,0,-s*Q,()=>bond(g,0,d,w,b,h,i,0,true))
      }
   }
 })
 level(g,264,()=>{
    for(let j=1;j<n;j++){
      const h=y+t*j
      g.box(x,h-.02,0,w+.024,.033,d+.047,0x494346,0,STONE)
      g.box(x,h-.026,0,w+.036,.021,d+.061,0x8f8077,0,STONE)
    }
 })
}
function foundation(g,x,w,d){
 g.box(x,.104,0,w+.173,.489,d+.159,base,0,STONE)
 level(g,212,()=>{
   block(g,x,.11,0,w+.19,.079,d+.185,0x9d9184,.014)
   block(g,x,.186,0,w+.168,.416,d+.169,base,.021)
   for(let s of BOTH){
       g.frame(x,0,s<0?PI:0,()=>wash(g,0,.197,d*.5+.086,w+.122,.381,base,age(g,17)))
       g.frame(x,0,s*Q,()=>wash(g,0,.213,w*.5+.086,d+.113,.357,base,age(g,41)))
    }
 })
 crest(g,x,.591,0,w+.168,.169,d+.168,w+.032,d+.032,stone)
 g.box(x,.742,0,w+.047,.056,d+.081,0xc4b8a7,0,STONE)
}
function pedestal(g,x,z,s){
 // The central stone plinth projects in front of each brick pier. A
 // shallow niche and a second thin quirk turn the white face into depth.
 const w=1.456
 g.box(x,.087,z,w+.074,.613,.982,base,0,STONE)
 g.box(x,.684,z,w,1.233,.919,stone,0,STONE)
 g.box(x,1.897,z,w+.021,.154,.978,0xdfd3bf,0,STONE)
 level(g,179,()=>{
    block(g,x,.13,z,w+.11,.113,1.028,0x93887b,.023)
    g.frame(x,z,s<0?PI:0,()=>wash(g,0,.231,.493,w+.039,.449,base,age(g,22)))
    for(let v of BOTH){
       g.frame(x,z,v*Q,()=>{
          wash(g,0,.222,(w+.076)*.5,.958,.427,base,age(g,27))
          wash(g,0,.772,w*.5,.879,1.034,stone,age(g,31),'face')
       })
    }
    block(g,x,.685,z,w+.038,.083,.96,sandstone,.022)
    g.box(x,1.84,z,w+.013,.072,.949,0xb4a18b,0,STONE)
    const plane=z+s*.464
    const frame=(u,y0,h,d,colour,m)=>{
      for(let i of BOTH)block(g,x+i*(u-m)*.5,y0,plane+d*s,m,h,.037,colour,.007)
      for(const y of [y0,y0+h-m])block(g,x,y,plane+d*s,u-.013,m,.039,colour,.006)
    }
    frame(1.071,.888,.789,.009,0x9d9081,.045)
    frame(.991,.917,.709,.023,0xd9ccb7,.033)
    g.frame(x,z,s<0?PI:0,()=>{
       wash(g,0,.935,.482,.923,.662,x>0?0xbfb8a8:0xcab39b,age(g,45),'face')
       wash(g,0,1.695,.461,w-.062,.139,pale,age(g,49),'soffit')
    })
    block(g,x,1.911,z,w+.04,.123,.997,pale,.018)
    for(let i of BOTH)block(g,x+i*.366,2.016,z,.724,.039,.97,white,.011)
 })
}
function southShaft(g,x){
 level(g,-143,()=>{
    turn(g,x,2.036,1.105,[[0,.337],[.126,.336],[.171,.291],[3.298,.256],
       [3.343,.279],[3.382,.259],[3.521,.329],[3.61,.335]],12,white)
 })
 level(g,143,()=>{
   const z=1.105
   turn(g,x,2.036,z,[
      [0,.339,biscuit,true],[.022,.354,white],[.061,.354,lime],[.093,.333,milk],
      [.113,.293,pale,true],[.118,.293,chalk],[.138,.303,white],[.163,.303,lime],
      [.178,.286,pale,true],[.306,.29,chalk],[.68,.288,x>0?0xeee8de:0xf3e6d4],
      [1.135,.284,white],[2.684,.266,x>0?0xf9f4e5:milk],[3.274,.258,white,true],[3.277,.262,biscuit],
      [3.296,.278,lime],[3.322,.275,milk],[3.343,.254,white,true],
      [3.405,.255,chalk,true],[3.413,.266,biscuit],[3.427,.277,lime],
      [3.454,.278,milk,true],[3.461,.297,biscuit],[3.506,.317,white],
      [3.551,.331,lime],[3.591,.338,white],[3.609,.337,white]
   ],24)
 })
 block(g,x,5.64,1.104,.702,.097,.701,milk,.017)
}
function northShaft(g,x){
 const z=-1.013
 g.box(x,2.045,z,.489,3.559,.486,0xfbf3e4,0,STONE)
 g.box(x,2.042,z,.586,.117,.562,lime,0,STONE)
 g.box(x,5.467,z,.555,.169,.549,white,0,STONE)
 g.box(x,5.638,z,.623,.099,.627,milk,0,STONE)
 level(g,131,()=>{
    block(g,x,2.063,z,.611,.085,.604,milk,.031)
    block(g,x,2.152,z,.534,.05,.544,white,.014)
    block(g,x,5.323,z,.519,.061,.529,chalk,.014)
    block(g,x,5.49,z,.598,.055,.58,milk,.016)
    crest(g,x,5.544,z,.544,.089,.55,.608,.612,lime)
 })
}
function shafts(g,s){
 const x=s*mainX
 for(let t of BOTH)pedestal(g,x,t>0?1.061:-.939,t)
 for(let j of BOTH){
    southShaft(g,x+j*.352)
    northShaft(g,x+j*.333)
 }
}

// Swept bands on the central arch and its underside. Carve the depth all
// the way through, retaining shadows when viewed low from the north path.
function archivolt(g,radius,radial,n=32){
 const b=g.buf.get(g.layer,g.useDetail)
 let last
 for(let i=0;i<radial.length;i++){
    const [dr,z,c,hard]=radial[i]
    const a=radial[max(0,i-1)],v=radial[min(i+1,radial.length-1)]
    function loop(p,q){
       const first=b.pos.length/3,dz=q[1]-p[1],du=q[0]-p[0]
       for(let j=0;j<=n;j++){
          const theta=PI*j/n,x=cos(theta),y=sin(theta)
          vertex(g,b,(radius+dr)*x,rise+(radius+dr)*y,z,-dz*x,-dz*y,du,c,STONE)
       }
       return first
    }
    const left=loop(a,hard&&i?radial[i]:v)
    if(i)for(let j=0;j<n;j++)indices(b.idx,last+j,left+j,left+j+1,last+j+1)
    last=hard&&i&&i<radial.length-1?loop(radial[i],v):left
 }
}
function mainPortal(g){
 const edge=1.76,top=5.847,soffit=1.683
 const curve=list(33,j=>[soffit*cos(j*PI/32),rise+soffit*sin(j*PI/32)])
 const outline=[...curve,[-edge,rise],[-edge,top],[edge,top],[edge,rise]]
 ribbon(g,outline,.507,1.014,white)
 g.box(0,top-.008,0,3.898,.985,1.195,white,0,STONE)
 for(let s of BOTH){
    g.box(1.544*s,.326,0,.229,3.437,1.081,white,0,STONE)
    g.box(1.575*s,.107,0,.296,.492,1.189,pale,0,STONE)
    crest(g,s*1.54,.597,0,.318,.133,1.162,.239,1.091,chalk)
    g.box(1.588*s,3.611,0,.411,.154,1.197,chalk,0,STONE)
    block(g,1.586*s,3.735,0,.448,.104,1.329,lime,.018)
    level(g,138,()=>{
       block(g,s*1.545,.68,0,.277,.092,1.104,milk,.014)
       block(g,s*1.552,3.571,0,.325,.062,1.127,white,.017)
       block(g,s*1.555,3.68,0,.359,.048,1.242,white,.011)
       block(g,s*1.548,.244,0,.354,.061,1.241,stone,.011)
    })
 }
 level(g,-146,()=>archivolt(g,inner,[[.299,-.56,white],[0,-.56,white],[0,.56,chalk],[.299,.56,white]],17))
 level(g,146,()=>{
    const band=[
      [0,.57,white,true],[.015,.592,lime],[.066,.59,milk,true],[.077,.566,chalk],
      [.081,.546,biscuit,true],[.117,.546,white,true],[.131,.571,white],[.151,.574,milk],
      [.162,.562,white,true],[.17,.525,chalk,true],[.215,.525,white,true],
      [.227,.549,white],[.244,.555,lime],[.264,.55,white],[.275,.525,pale],
      [.286,.485,pale]
    ]
    archivolt(g,inner,[...band.slice().reverse().map(([r,z,c,h])=>[r,-z,c,h]),...band])
 })
 twin(g,()=>{
    g.box(0,5.814,.507,3.509,.113,.269,0xfef6e6,0,STONE)
    g.box(0,5.906,.585,3.373,.057,.166,chalk,0,STONE)
    const stone=[[.119,5.214],[.196,5.829],[-.196,5.829],[-.119,5.214]]
    ribbon(g,stone,.728,.302,lime)
    level(g,155,()=>{
       block(g,0,5.788,.618,.429,.067,.329,white,.017)
       carve(g,'roundel',0,5.627,.726,.718,.771,.704)
       block(g,0,5.275,.724,.234,.061,.029,milk,.009)
       for(let t of BOTH){
          // Triangular fields fill the left and right spandrels.
          const x=t*1.596
          line(g,t*.692,5.476,x,5.476,.514,.051,.072,lime,STONE,.012)
          line(g,x,5.476,x,4.669,.514,.053,.072,lime,STONE,.012)
          let p
          for(let j=0;j<12;j++){
             const a=.489+j*.0608
             const q=[1.798*cos(a)*t,1.798*sin(a)+rise]
             if(p)line(g,p[0]+.007*t,p[1]-.011,q[0]-.007*t,q[1]+.011,.513,.045,.074,lime,STONE,.004)
             p=q
          }
       }
    })
 })
 plaque(g)
}

// The smaller openings have individually dressed, splayed blocks running all
// the way into the crown, instead of a scaled-down copy of the large keystone.
function sideOpening(g,side){
 const a=side*gateX,x=.814,r=.536,y=2.152,top=3.428
 g.frame(a,0,0,()=>{
   // Continuous, recessed intrados behind the individual stones.
   for(let t of BOTH){
     const o=t*(x+r)*.5
     g.box(o,.188,0,x-r-.004,y-.178,.88,0xb4a488,0,STONE)
     g.box(o,.125,0,x-r+.044,.351,1.046,chalk,0,STONE)
     for(let j=0;j<4;j++){
       block(g,o,.474+j*.42,0,x-r+.017,.403,1.027+j*.011,
         cutStone(g,j),.019)
     }
   }
   const points=[[x,y],[x,y+.317],[x,y+.716],[.592,y+.716],[.297,y+1.024],[.255,top],[-.255,top],[-.297,y+1.024],[-.592,y+.716],[-x,y+.716],[-x,y+.317],[-x,y]]
   const shoulder=[[x,y],[x,y+.322],[x,y+.722],[x,top],[-x,top],[-x,y+.722],[-x,y+.322],[-x,y]]
   const arch=t=>[r*cos(PI*t),y+r*sin(PI*t)]
   const outer=[...shoulder,...list(23,j=>arch(1-j/22))]
   ribbon(g,outer,.455,.91,0xa59580)
   for(let j=0;j<7;j++){
     const section=[0,.134,.272,.412,.588,.728,.866,1]
     const lo=section[j],hi=section[j+1]
     const stone=list(5,i=>arch(hi-.004-(hi-lo-.008)*i/4))
     const intervals=[0,1,3,5,6,8,10,11]
     let p=intervals[j],q=intervals[j+1]
     const keys=points.slice(p,q+1)
     for(let i=0;i<keys.length;i++){
        let [u,v]=keys[i]
        if(i===0){u-=.008;v+=.007}
        if(i===keys.length-1){u+=.008;v-=.007}
        stone.push([u,v])
     }
     const depth=.507+.034*g.rand()
     dressed(g,stone,depth,j===3?lime:cutStone(g,j))
   }
   // The upper corners cap the joint line above the fifth and sixth voussoir.
   for(const s of BOTH){
      const left=.27*s,r=.601*s
      ribbon(g,[[left,top],[.307*s,y+1.03],[r,y+.737],[s*x,y+.737],[s*x,top]],.516,1.032,lime)
   }
 })
 const x0=side*outerX
 for(let t of BOTH){
    g.box(x0,2.935,.58*t,.395,.429,.148,white,0,STONE)
    level(g,158,()=>{
       carve(g,'roundel',x0,3.219,t*.654,.966,.933,t)
       block(g,x0,2.922,.568*t,.787,.057,.273,lime,.012)
       row(5,.083,X=>block(g,X,2.753,t*.602,.054,.116,.138,milk,.011),x0)
       block(g,x0,2.867,.597*t,.484,.07,.181,chalk,.012)
    })
 }
 const x1=4.62*side
 g.box(x1,3.389,0,2.412,.136,1.127,chalk,0,STONE)
 block(g,x1,3.494,0,2.52,.194,1.315,milk,.019)
 g.box(x1,3.677,0,2.343,.074,1.116,white,0,STONE)
 level(g,183,()=>{
    block(g,x1,3.457,0,2.499,.053,1.211,lime,.011)
    for(let s of BOTH)g.frame(x1,0,s<0?PI:0,()=>wash(g,0,3.519,.659,2.472,.142,milk,age(g,71),'soffit'))
    block(g,5.404*side,3.726,0,.811,.081,.922,chalk,.019)
 })
}
// Continue the normal over the full wing. The narrow arris rolls down
// onto the relief, and the diagonal stone band dies into this return.
function rolled(g,d,loop){
 const b=g.buf.get(g.layer,g.useDetail),n=loop.length,base=b.pos.length/3,front=[]
 for(let j=0;j<n;j++){
    const [x,y]=loop[j],[x0,y0]=loop[(j+n-1)%n],[x1,y1]=loop[(j+1)%n]
    const p=hypot(x-x0,y-y0),q=hypot(x1-x,y1-y)
    const X=-d*((y-y0)/p+(y1-y)/q),Y=d*((x-x0)/p+(x1-x)/q)
    const u=X/hypot(X,Y),v=Y/hypot(X,Y)
    const a=x-.016*u,h=y-.016*v
    front.push([a,h])
    vertex(g,b,a,h,.371,.146*u,.146*v,1,white,STONE)
    vertex(g,b,x,y,.352,u,v,.126,lime,STONE)
    vertex(g,b,x,y,-.352,u,v,-.126,white,STONE)
    vertex(g,b,a,h,-.371,.146*u,.146*v,-1,white,STONE)
    const start=base+j*4,end=base+((j+1)%n)*4
    for(let t=0;t<3;t++)indices(b.idx,start+t,end+t,end+t+1,start+t+1,d<0)
 }
 face(g,front,[],.371,white,STONE)
 face(g,front,[],-.371,white,STONE)
}
function scroll(g,d){
 // Sweep down to a horizontal shelf and turn it into the broad spiral at
 // the tip. The raised face and rosette were modelled in Blender (carving).
 const strip=list(18,j=>{
    const a=PI*.5*j/17
    return [d*(3.513+1.509*(1-cos(a))),5.69-1.348*sin(a)+.123*sin(2*a)**2]
 })
 const cap=[[d*3.416,5.851],[d*3.503,5.819],...strip,[d*5.127,4.368],
   [d*5.151,4.335],[d*5.422,4.332],[d*5.598,4.267],[d*5.673,4.207],[d*5.717,4.086],
   [d*5.725,4.028],[d*5.684,3.914],[d*5.597,3.826],[d*5.366,3.73],[d*3.37,3.73]]
 rolled(g,d,cap)
 level(g,173,()=>{
    for(let t of BOTH){
       carve(g,'gateScroll',5.361*d,4.043,.359*t,d*.998,1.008,t)
       line(g,3.434*d,4.351,3.772*d,4.816,t*.36,.057,.083,lime,STONE,.009)
       block(g,d*4.236,3.783,t*.354,1.539,.069,.076,lime,.011)
       block(g,d*4.198,3.854,t*.353,1.544,.045,.091,lime,.011)
    }
 })
}
function head(g,x){
 // The architrave is a brick core with a band that returns around the pair
 // of columns on each side. A very slight bevel catches the rake of sunset.
 const profile=[
   [5.694,.103,1.422,2.754,white],
   [5.79,.11,1.499,2.86,milk],
   [5.888,.319,1.482,2.846,white],
   [6.193,.472,1.412,2.777,0x938e88,STONE],
   [6.634,.135,1.497,2.926,biscuit],
   [6.748,.183,1.572,3.054,white],
   [6.878,.162,1.773,3.242,lime],
   [7.024,.117,1.928,3.471,milk]
 ]
 for(let [y,h,w,d,c,k=STONE] of profile){
   g.box(x,y,.072,w,h,d,c,0,k)
 }
 level(g,196,()=>{
    for(let [y,h,w,d,c] of [[5.766,.061,1.447,2.852,lime],[5.852,.069,1.529,2.933,white],
        [5.955,.045,1.506,2.941,chalk],[6.089,.054,1.597,3.004,milk],
        [6.143,.064,1.659,3.087,milk],[6.661,.051,1.555,3.011,white],
        [6.838,.073,1.654,3.166,white],[7.024,.099,1.989,3.551,milk]]){
      block(g,x,y,.072,w,h,d,c,.013)
    }
    crest(g,x,6.759,.072,1.58,.111,3.076,1.697,3.201,lime)
 })
 level(g,91,()=>{
    for(let t of BOTH){
       g.frame(x,.072,t<0?PI:0,()=>bond(g,0,1.412,2.777,6.197,.478,3,0,false))
       g.frame(x,.072,-t*Q,()=>bond(g,0,2.777,1.412,6.197,.478,3,0,true))
       g.frame(x,.072,t<0?PI:0,()=>{
          wash(g,0,6.912,1.622,1.702,.096,lime,age(g,81),'soffit')
          wash(g,0,5.996,1.425,1.422,.089,white,age(g,82),'soffit')
       })
    }
 })
 level(g,-91,()=>g.box(x,6.191,.072,1.425,.478,2.796,0x646369,0,'brick'))
 // One stack of low steps, backing into the two shallow stone peaks.
 g.box(x,7.096,.053,1.638,.281,2.916,white,0,STONE)
 crest(g,x,7.314,.05,1.629,.249,2.882,1.461,2.638,milk)
 g.box(x,7.54,.047,1.429,.434,2.653,white,0,STONE)
 g.box(x,7.948,.048,1.453,.146,2.754,milk,0,STONE)
 g.box(x,8.093,.051,1.256,.289,2.54,milk,0,STONE)
 crest(g,x,8.361,.051,1.235,.111,2.512,.108,.952,white)
 level(g,172,()=>{
    for(let t of BOTH){
       block(g,x,7.96,t*1.384+.051,1.446,.154,.124,milk,.019)
       for(let d of [-1,0,1])block(g,x+d*.086,7.75,t*1.348+.051,.045,.511,.093,d?chalk:milk,.012)
       carve(g,'roundel',x,8.022,t*1.469+.051,.813,.841,t*.856)
       g.frame(x,.047,t<0?PI:0,()=>wash(g,0,7.568,1.328,1.421,.365,white,age(g,36),'soffit'))
    }
 })
}
function parapet(g){
 // The brick risers retreat from the face of the cornice. The middle of
 // the parapet is lower than the pair of peaks. No flags or European finials.
 const steps=[
    [5.761,.341,7.032,1.562,white],[6.03,.171,7.141,1.605,milk],
    [6.642,.148,7.229,1.845,white],[6.789,.14,7.38,1.977,chalk],
    [6.923,.168,7.689,2.085,milk],[7.083,.074,7.874,2.256,lime],
    [7.147,.218,7.056,1.784,white],[7.35,.129,6.893,1.56,milk],
    [7.448,.417,6.517,1.395,white],[7.849,.158,6.452,1.532,milk],
    [7.997,.139,6.416,1.401,white],[8.119,.124,1.936,1.344,lime],[8.232,.149,.79,1.198,milk]
 ]
 for(let [y,h,w,d,c] of steps){
    // Keep the opening for the inscription down at eye level.
    if(y<6.453){
       for(let s of BOTH)g.box(s*(w+3.332)*.25,y,0,(w-3.332)*.5,h,d,c,0,STONE)
    }else g.box(0,y,0,w,h,d,c,0,STONE)
 }
 level(g,167,()=>{
    crest(g,0,6.758,0,7.202,.098,1.814,7.408,1.979,lime)
    crest(g,0,6.887,0,7.388,.151,1.998,7.761,2.169,chalk)
    block(g,0,6.605,0,3.97,.061,1.445,milk,.013)
    block(g,0,6.766,0,4.095,.067,1.652,lime,.015)
    block(g,0,6.91,0,7.661,.056,2.041,lime,.012)
    block(g,0,7.316,0,6.986,.071,1.776,white,.013)
    block(g,0,8.193,0,1.947,.067,1.395,milk,.015)
    block(g,0,8.353,0,.831,.048,1.213,white,.012)
    row(7,.099,x=>g.box(x,8.358,0,.047,.038,.586,0xccbfb1,0,STONE))
 })
 // A stainless-steel staff stands alone in today's photographs.
 g.cyl(0,8.383,0,.095,.084,.099,0xb1a698,9,IRON)
 g.cyl(0,8.418,0,.038,.026,3.169,0xb4a798,9,IRON)
 orb(g,0,11.589,0,.058,0xaf9164,IRON,8)
}
export function gateArch(ctx){
 const g=shop(ctx)
 mainPortal(g)
 for(const side of BOTH){
    const x=side*mainX,out=side*outerX
    foundation(g,x,1.813,1.444)
    foundation(g,out,.721,1.087)
    rustica(g,x,1.804,1.409,.764,5.787,12)
    rustica(g,x,1.806,1.396,6.145,6.72,1)
    rustica(g,out,.731,1.073,.755,3.427,6,true)
    sideOpening(g,side)
    scroll(g,side)
    shafts(g,side)
    head(g,x)
 }
 parapet(g)
 g.emit(null,(_,geometry,type)=>{
    if(type==='solid')snowfield(ctx.add,[geometry],ORIGIN,{
       left:-6.27,right:6.27,back:-1.89,front:1.89,interval:.079,level:.119
    })
 })
}
