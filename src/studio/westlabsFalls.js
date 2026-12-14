// The rockery below Yiting. Thin horizontal beds of slate carry the
// water over two separate lips. The wall, spray and pool are independently
// drawn, sharing the same moving water material as the Shuimu falls.
import {k,row,level,PI,sides,sin,cos,tint,vary,blend,slab,bead,along,kerb,max,ceil,round,pick} from './westlabsKit.js'
import {Paint} from './shuimu-core.js'
import {flow} from './shuimu-rill.js'
import {specimen} from './westlabsLayers.js'
const grey=0x776d5f,ochre=0x967a58,iron=0x5f655e,pool=.101
const sundial=[[-4.239,5.906],[2.551,5.906],[3.166,5.657],[3.754,4.434],[3.781,1.193],
   [3.462,.341],[2.717,-.214],[-3.99,-.214],[-4.146,.927]]
// Sheet coordinates advance in flight time. The upper and lower ribbons
// can break into separate streams where the lip has an exposed seam.
function ribbon(g,p,x,z,w,h,y,travel,phase,rank=0){
 const cols=max(4,round(15*w)),rows=9,seed=g.rand()
 const offset=Array.from({length:cols+1},()=>.058*(g.rand()-.5))
 const direction=rank?-.059:.035
 let last
 for(let j=0;j<=rows;j++){
    const t=j/rows,f=t*t*.935+t*.065,first=p.p.length/3
    for(let i=0;i<=cols;i++){
       const q=i/cols-.5,flux=sin(8.371*q+phase+t*2.11)
       const a=x+q*w*(1-.361*sin(PI*t)+.184*t)+.011*flux+direction*t
       const b=h+(y-h)*f+.017*flux+.009*cos(phase*13.754+2.23*t-i)
       const v=z+t*travel+offset[i]*(.353+1.72*t)+.029*flux
       const u=travel,delta=(h-y)*(1.87*t+.065)
       const id=p.vertex(g,a,b,v,.079*flux,u,delta,blend(0x6d9b98,0xc1dfdc,.512+.213*flux),24,.956+.107*g.rand())
       p.flow.push(a+phase,t*.994,q,seed)
       if(i&&j)p.grid(id,cols+1)
    }
    if(w>.126&&(j===0||j===2||j===5||j===9)){
       if(last!==undefined){
          for(const i of [0,1,2]){
             const a=round(i*cols/3),b=round((i+1)*cols/3)
             p.coarse.push(last+a,last+b,first+b,last+a,first+b,first+a)
          }
       }
       last=first
    }
 }
}

function froth(g,x,z,w,y,r=1){
 level(g,146,()=>{
    for(let i=0;i<14;i++){
       const d=pick(g.rand,[0xb5d3cb,0xcddfd8,0x95bbb2,0x9fc3bc])
       const u=x+w*(g.rand()-.5),v=z+.229*r*(g.rand()-.47),f=.034*r+.102*r*g.rand()
       g.tri([u-f,y+.016,v],[u+.05,y+.064*r,v-.633*f],[u+.033,y+.037,v+f*.436],d,24)
    }
 })
 level(g,84,()=>{
    for(let j=0;j<3;j++){
       const q=.619+j*.639
       const cx=x+.244*g.rand(),a=.633*q*w,b=q*.227*r
       for(let i=0;i<12;i++){
          if(g.rand()<.417)continue
          const t=i*PI/12,h=(i+.843+g.rand()*.271)*PI/12
          const p=(t,f)=>[cx+(a+f)*cos(t),y+.026+.002*j,z+(b+f)*sin(t)]
          g.quad(p(t,0),p(t,.029),p(h,.038),p(h,.009),vary(g,0x8ab9b3),24)
       }
    }
 })
}
function runWater(ctx,g){
 const p=new Paint()
 p.coarse=[]
 p.flow=[]
 const old=g.layer
 g.layer='water'
 try{g.cap([sundial],pool,0x5b9b99,'water')}finally{g.layer=old}
 const streams=[[-2.529,.231,1],[-2.227,.147,0],[-1.88,.512,1],[-1.437,.091,0],[-1.029,.327,1],
    [-.541,.106,0],[-.27,.298,1],[.218,.533,1],[.631,.127,1],[1.062,.261,0],[1.671,.692,1],[2.251,.179,1],[2.556,.163,0]]
 for(const [x,w,first] of streams){
    if(first){
       ribbon(g,p,x,.107,w,2.347,1.235,.514+g.rand()*.117,4*g.rand())
       froth(g,x,.661,w*1.136,1.229,.741)
    }
    const second=w*(.541+.662*g.rand())
    ribbon(g,p,x+.118*g.rand(),.829,second,1.257,pool+.013,.422+.284*g.rand(),6*g.rand(),1)
    if(w>.286)ribbon(g,p,x-.659*w,.862,second*.311,1.258,pool+.007,.413+.297*g.rand(),6*g.rand(),1)
    if(first&&w>.213)ribbon(g,p,x+.623*w,.103,w*.231,2.332,1.199,.476+.221*g.rand(),5.211*g.rand())
    froth(g,x,1.322,second*1.211,pool)
 }
 for(const [x,z,h,r] of [[-1.44,2.741,.197,.728],[.409,3.368,.148,1.217],[1.961,2.373,.126,.671]]){
    level(g,105,()=>{
       for(let i=0;i<23;i++){
          const a=5.523*g.rand(),b=a+.081+.617*g.rand(),s=(.517+.627*g.rand())*r
          const at=(t,d)=>[x+(s+d)*cos(t),h*.133+pool,z+(s+d)*.582*sin(t)]
          g.quad(at(a,0),at(b,.016),at(b,.032),at(a,.032),pick(g.rand,[0x71a29e,0x83aaa7,0xb3cbc2]),24)
       }
    })
 }
 flow(ctx,p)
}

function layering(g,x,y,z,w,h,d,stone,wet=false){
 const base=wet?blend(stone,0x374c45,.633):stone
 slab(g,x,y-.096,z,w,h,d,base,k.granite)
 const count=ceil(h/.136),dy=h/count
 level(g,184,()=>{
    for(let j=0;j<count;j++){
       const n=ceil(w/(.639+.747*g.rand()))
       row(n,w/n,u=>{
          const f=wet?.056:.096
          const z1=z+.491*d-.019+f*g.rand(),col=vary(g,tint(base,.802+.412*g.rand()),.173)
          slab(g,u,y+j*dy-.038,z1,w/n-.007,dy*(.752+.247*g.rand()),.093+.029*g.rand(),col,k.stone)
          if(g.rand()<.489)level(g,84,()=>bead(g,u,y+j*dy+.009,z1+.032,w/n-.043,.021,.097,tint(col,1.292),k.granite))
       },x)
    }
 })
}
function ledges(g){
 layering(g,0,0,-.661,6.575,2.281,1.372,grey,true)
 layering(g,.033,0,.147,6.916,1.161,1.089,0x6e6854,true)
 for(const [u,v,w,d,y] of [[-2.651,.59,.763,.549,1.028],[-1.137,.637,.86,.442,.958],[.442,.56,1.11,.553,.976],[1.518,.627,.841,.47,1.002],[2.734,.581,.982,.461,.963]]){
    specimen(g,u,y,v,w,d,.248,.03*g.rand(),0x66624f,7,1)
 }
 slab(g,0,2.202,-.116,6.295,.114,.631,0x71715f,k.stone)
 slab(g,0,1.109,.528,6.471,.128,.714,0x546057,k.granite)
 level(g,146,()=>{
    row(11,.569,u=>slab(g,u,1.121,.717,.561,.081+.039*g.rand(),.317,vary(g,0x676b58,.185),k.granite))
    row(13,.473,u=>slab(g,u,2.203,-.034,.469,.061+.046*g.rand(),.417,vary(g,0x767660,.243),k.granite))
 })
 for(const s of sides){
    for(const [u,v,w,d,h,a] of [[3.198,-.609,1.234,1.304,2.358,.13],[3.836,-.572,1.57,1.24,2.239,-.135],
       [3.534,.282,1.222,1.131,1.906,-.216],[3.516,1.202,.991,1.027,1.363,-.138],[4.188,1.636,.923,1.403,1.426,.049],
       [3.741,2.203,.983,1.771,.86,-.141],[3.756,3.163,1.101,.912,.594,.273],[3.792,4.222,.961,1.543,.512,-.193]]){
       const p=s<0?.842:1
       specimen(g,u*s,-.074,v,w*p,d,h*(.921+.13*g.rand()),s*a,pick(g.rand,[0x947f66,0x7a6c55,0x987558]),8,1)
    }
 }
 for(const [x,w,z] of [[-2.969,1.088,-.671],[-2.101,.967,-.492],[-.946,1.193,-.611],[.421,1.179,-.633],[1.627,1.366,-.665],[2.893,1.066,-.607]]){
    specimen(g,x,2.177,z,w,.857,.211+.166*g.rand(),.166*g.rand(),0x80796b,8)
 }
 specimen(g,-1.27,.013,3.108,1.525,1.348,.668,-.278,0x6d7b70,9)
 specimen(g,-1.887,.007,3.169,.876,.848,.357,.431,0x8e8b7b,7)
 specimen(g,2.904,.007,4.361,1.089,.911,.393,.686,0x79675a,8)
}
function edge(g){
 const p0=[[-4.227,1.419],[-4.216,5.862],[2.563,5.862],[3.195,5.718],[3.735,4.47]]
 for(let i=1;i<p0.length;i++){
    const a=p0[i-1],b=p0[i]
    kerb(g,...a,...b,.002,.257,.281,0x9d9280)
    along(g,...a,...b,w=>{
       const n=ceil(w/1.559)
       row(n,w/n,x=>{
          const u=x-w/n*.5
          slab(g,u,.161,0,.14,.347,.144,iron,k.metal)
          slab(g,u,.491,0,.183,.086,.186,0x87857b,k.metal)
          level(g,146,()=>g.cyl(u,.563,0,.066,.047,.078,0xa49681,7,k.metal))
       })
       bead(g,0,.436,0,w,.089,.096,iron,k.metal)
       level(g,146,()=>bead(g,0,.511,0,w,.026,.082,0xabb4a4,k.metal))
    })
 }
}
export function falls(ctx,g){
 g.frame(-4.371,13.806,PI,()=>{
    ledges(g)
    edge(g)
    runWater(ctx,g)
 })
}
