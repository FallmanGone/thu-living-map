// Nine POIs lie on the seven museum lawns. The tenth work stands in
// the pool. Museum materials and photographs establish shape and height.
// Tilt and the precise location of the little labels are approximations.
import campus from '../data/geo.json'
import {
  workshop,buildings,local,k,BOTH,Q,TAU,PI,sin,cos,hypot,row,slab,bead,skin,post,L,M,
  level,tint,vary,mix3
} from './artsKit.js'
import {traveller,sun,scholars,rooster} from './artsCast.js'
import {turf} from './artsMuseumWalk.js'

const rust=0x81553b,black=0x533f34,iron=0x4d413a,copper=0xbb7547
const ivory=0xeae0ce,pearl=0xfff6e1,dark=0x4f5759,glass=0x738180
// Folded metal, cast as a series of rectangular sections. Each section
// uses a different cross vector, so the long faces can twist around corners.
function folded(g,path,w,d,c){
  let prev
  for(let i=0;i<path.length;i++){
    const [x,y,z]=path[i],p=path[i?i-1:0],q=path[i<path.length-1?i+1:i]
    let X=q[1]-p[1],Y=p[0]-q[0]
    const length=hypot(X,Y)||1
    X*=w/length
    Y*=w/length
    const rim=[[x-X,y-Y,z-d],[x+X,y+Y,z-d],[x+X,y+Y,z+d],[x-X,y-Y,z+d]]
    if(i===0||i===path.length-1)g.quad(...rim,c,k.metal)
    if(prev)for(let j=0;j<4;j++){
      const next=(j+1)%4
      g.quad(rim[j],rim[next],prev[next],prev[j],tint(c,[.899,.791,1.106,1.264][j]),k.metal)
    }
    prev=rim
  }
}
// City screen. Its brushed surround contrasts with the rippling squares.
// Each tile has its own twist so the apparent sky line changes at the seam.
function screen(g,y){
  const size=1.093,w=6*size,h=3*size,cy=y+.224
  for(const s of BOTH){
    post(g,s*(w*.5+.103),y-.019,0,.221,h+.456,.327,rust,k.metal)
    slab(g,0,s<0?cy-.147:cy+h,0,w+.089,.173,.288,black,k.metal)
  }
  row(5,size,x=>post(g,x,cy,0,.037,h,.215,black,k.metal))
  row(2,size,a=>bead(g,0,cy+h*.5+a,.007,w,.043,.251,iron,k.metal))
  row(3,size,(dy,j)=>row(6,size,(x,i)=>{
    const Y=cy+h*.5+dy
    const v=(p,q)=>{
      const a=p/4,b=q/4,flip=(i+j)%2?1:-1
      return [x+(a-.5)*size,Y+(b-.5)*size,.188*flip*sin(PI*a)*sin(PI*b+.312*sin(4*i))+.048]
    }
    M(g,()=>{
      for(let a=0;a<4;a++)for(let b=0;b<4;b++){
        const u=sin(i*8.393+j*27.286+a*2.72+b*6.187)
        const c=[[0x756850,0x52634e],[0x313f3e,0x484745],
          [0x658597,0x8b8577],[0xb4c1c6,0x75898d]][b][u<.164?0:1]
        g.quad(v(a,b),v(a+1,b),v(a+1,b+1),v(a,b+1),tint(c,1+u*.209),k.metal)
      }
    })
    skin(g,x,Y-size*.5,-.148,size,size,(i+j)%2?dark:glass,k.metal)
  }))
}
// The low copper U is on the diagonal. One bundle is straight and its
// neighbour is bent twice before the billets flare away from each other.
function magnet(g,y){
  const a=-.451,c=cos(a),s=sin(a),r=.816
  const at=(x,v,z=0)=>[c*x-s*v-.341,y+1.004+.953*(s*x+c*v),z]
  const loop=[at(-r,1.069),at(-r,.264)]
  for(let i=0;i<=11;i++)loop.push(at(-r*cos(PI*i/11),-r*sin(PI*i/11)))
  loop.push(at(r,.266),at(r,.823))
  folded(g,loop,.259,.481,0x846143)
  // Small corner facets catch bright, narrow reflections at the ends.
  for(const d of BOTH)row(4,.117,u=>row(5,.181,(v,j)=>{
    const p=r*d+u,off=d>0?.716:.947
    const path=[at(p,off,v),at(p,off+.394,v)]
    if(d>0)path.push(at(p+.154,off+.597,v),at(p+.297,off+.728,v))
    path.push(at(p+(d>0?.291:0),off+(d>0?1.418:.816)+.047*cos(j),v))
    folded(g,path,.047,.069,j%2?0xb2916d:0xc1a17c)
    L(g,()=>{
      const P=path.at(-1),A=path.at(-2)
      g.beam(P,mix3(P,A,.096),.073,ivory,4,k.metal)
    })
  }))
}
function blade(g,A,B,C,D,bend,sun,shade){
  const u=mix3(A,B,.548),v=mix3(D,C,.618)
  for(const p of [u,v])p[2]+=bend
  g.quad(A,u,v,D,sun,k.metal)
  g.quad(u,B,C,v,shade,k.metal)
  L(g,()=>g.beam(u,v,.017,tint(sun,1.204),4,k.metal))
}
function bamboo(g,y){
  slab(g,0,y-.104,0,5.763,.242,2.647,0xcbbaa1,k.stone)
  slab(g,0,y+.097,0,5.911,.083,2.696,ivory,k.stone)
  const p=(x,h,z)=>[x,y+h,z]
  const a=p(1.469,3.481,.114),b=p(2.134,3.324,-.394),
    c=p(.982,3.098,.462),d=p(1.538,2.749,.907)
  blade(g,p(-2.724,2.408,.117),p(-2.211,2.631,.169),a,c,.118,0xfac486,0xf8d6a6)
  blade(g,c,a,b,d,.137,0xffdbab,0xc9774a)
  blade(g,p(-.188,2.094,.972),c,b,p(2.264,2.467,.618),.133,0xe39651,0xf6bb74)
  for(const [x,z,x1,h,z1,w,sd] of [
    [-2.179,.303,.846,3.087,.341,.402,1],[-1.784,.823,1.36,3.441,.19,.217,-1],
    [-1.413,-.617,.741,3.111,-.149,.383,.95],[-1.274,.252,1.139,2.943,.596,.213,1],
    [-.858,-.713,1.747,3.145,-.312,.361,-1],[-.41,.162,1.562,2.832,.431,.341,1],
    [.167,-.197,1.742,2.638,-.159,.317,-1],[.458,.938,1.696,2.721,.758,.239,1],
    [1.691,.769,1.864,2.564,.629,.419,1],[2.363,-.518,2.146,3.324,-.384,.151,-1]
  ]){
    blade(g,p(x,.163,z),p(x+.042,.166,z+.033),p(x1+w,h-.078,z1+.134),
      p(x1,h,z1),.211*sd,vary(g,0xf3b46d,.205),vary(g,copper,.267))
  }
}
// Broad uprights meet at sharp vertices. An open hook and a half ring
// float within the two frames, leaving several views right through them.
function energy(g,y){
  const p=(x,h,z)=>[x,y+h,z]
  const line=(a,b,c,d,z,t=.182)=>folded(g,[p(a,b,z),p(c,d,z)],t,.158,black)
  for(const r of BOTH){
    const z=.86*r
    line(-1.59,-.059,-1.022,4.326,z)
    line(-1.031,4.304,.183,-.063,z)
    line(.168,-.062,.959,4.336,z)
    line(.953,4.342,1.538,-.028,z)
    line(-1.148,4.329,1.071,4.329,z,.152)
    line(-.548,2.599,.704,2.311,z,.091)
    const half=[]
    if(r<0)for(let i=0;i<12;i++){
      const a=1.867*i/11
      half.push(p(-1.547-1.223*sin(a),1.074+1.416*cos(a),-.476))
    }
    if(half.length)folded(g,half,.105,.097,0x624b37)
  }
  const loop=[p(-.546,2.241,-.131)]
  for(let i=0;i<=8;i++)loop.push(p(-.094-.455*cos(PI*i/8),3.302+.507*sin(PI*i/8),-.166))
  loop.push(p(.395,2.189,-.063))
  folded(g,loop,.113,.151,iron)
  for(const [x,h] of [[-.992,4.336],[.954,4.336],[.043,2.496]])slab(g,x,y+h-.101,0,.296,.217,1.828,black,k.metal)
  slab(g,-1.541,y+2.406,-.568,.482,.17,.759,black,k.metal)
}
// History wheel. Rotate each section through half a turn and join the
// end back to the opposite face. Its rusted base has a much gentler arc.
function wheel(g,y){
  const steps=32,cx=.163,cy=y+2.681
  const arch=[]
  for(let i=0;i<=18;i++){
    const a=i*PI/18
    arch.push([2.426*cos(a),y-.061+1.372*sin(a),0])
  }
  for(let i=1;i<arch.length;i++){
    const [x,u]=arch[i-1],[a,b]=arch[i]
    g.quad([x,u,-.313],[a,b,-.313],[a,b,.314],[x,u,.314],rust,k.metal)
    for(const s of BOTH)g.quad([x,y-.114,s*.313],[x,u,s*.313],
      [a,b,s*.313],[a,y-.114,s*.313],s<0?black:0x623e2e,k.metal)
  }
  const point=(i,j)=>{
    const a=i*TAU/steps,p=a*.5-.673
    const [u,v]=[[.419,.148],[.36,.243],[-.36,.243],[-.419,.148],
      [-.419,-.148],[-.36,-.243],[.36,-.243],[.419,-.148]][j%8]
    const r=1.056+u*cos(p)+v*sin(p)+.052*sin(a*3)
    return [cx+r*cos(a),cy+r*sin(a),.264*cos(3*a)+u*sin(p)-v*cos(p)]
  }
  const sky=[0xc0ccd1,0x70818a,0x35433c,0x819363,0x584f40,0xb7a496,0x434947,0xe9e2cd]
  for(let i=0;i<steps;i++)for(let j=0;j<8;j++){
    const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1)
    const shade=sky[(j+Math.floor((i+2)/5))%8]
    g.quad(a,b,c,d,tint(shade,1+.126*sin(i*.45)),k.metal)
    if(j===2||j===6)L(g,()=>g.beam(a,b,.018,pearl,4,k.metal))
  }
}
function label(g){
  // White sloping stones and oxidised inset plaques, as beside the horse.
  const base=[[.39,.035,.263],[.39,.429,-.231],[-.39,.429,-.231],[-.39,.035,.263]]
  const foot=base.map(([x,,z])=>[x,-.068,z])
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    g.quad(base[i],base[j],foot[j],foot[i],0xb9af9a,k.stone)
  }
  g.quad(...base,ivory,k.stone)
  const slab=(w,t,h,c)=>{
    const at=(x,z)=>[x,.267-.799*z,z]
    g.quad(at(-w,t),at(w,t),at(w,t-h),at(-w,t-h),c,k.metal)
  }
  slab(.31,.184,.359,iron)
  L(g,()=>{
    for(let i=0;i<3;i++)g.beam([-.182,.338-i*.048,-.067+i*.06],[.184,.338-i*.048,-.067+i*.06],
      i?.007:.014,0xc7b9a2,4,k.metal)
  })
}
// yaw, small label offset, sculpture. Heading faces the nearest path.
const works={
  '国学四大导师':[.028,3.422,1.349,scholars],
  '一，二，三，捉金鸡':[Q,1.356,.969,rooster],
  '城市屏风':[.097,3.548,1.391,screen],
  '磁力':[-.073,1.923,1.11,magnet],
  '历史之轮':[PI,2.848,1.256,wheel],
  '能量中心':[-1.487,2.926,1.153,energy],
  '行者':[-1.171,-1.926,1.568,traveller],
  '后羿射日':[-1.172,-1.943,1.318,sun],
  '一竿风骨':[-.276,2.515,2.397,bamboo]
}
export function exhibit(ctx){
  const g=workshop(ctx,657,'museum:exhibits')
  for(const [x,z,name,kind] of campus.points){
    if(kind!=='sculpture'||!Object.hasOwn(works,name)||x<695||x>907||z<48||z>163)continue
    const [u,v]=local(x,z,buildings[657]),[a,b,d,draw]=works[name]
    g.frame(u,v,a,()=>{
      level(g,267,()=>draw(g,turf))
      ctx.series.put('museum:plaque',label,g,b,turf,d)
    })
  }
  g.emit()
}
