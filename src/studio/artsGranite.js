// Botta's gallery. Alternate broad dressed blocks with narrower split
// courses. Set the joints out downwards from the parapet, even on the
// circular piers and inside every notch in the two long elevations.
import {
  k,Q,TAU,sin,cos,min,max,round,floor,random,tint,L,M,N,level,row,port,ring,skin,bead,
  slab,top,area,turn,block,ink,ivory
} from './artsKit.js'
import {vertex,indices} from './gateKit.js'

export const head=25.331,soffit=14.3,pitch=(head-soffit)/18,levelAt=i=>head-pitch*i
export const ledge=levelAt(5),crown=levelAt(8),breast=levelAt(22)
export const west=-77.457,east=77.456,back=76.885,south=29.084,north=-29.084
export const inlet=31.914,inside=2.028,outside=-6.786,middle=(inside+outside)*.5
export const stone=0xddb69f,rough=0xb58b7d,blush=0xc69b88,hearth=0x9c7464,
  brim=0x796154,iron=0x3e3a3b,lights=0xc0c2be,deck=.211
const cut=.216,damper=0xa17a6d
export const size=8.104
export const grid=i=>.143+i*size

function flutes(g,u,y,z,w,h,light,dark){
  if(w<.013||h<.01)return
  const l=u-w*.5,r=u+w*.5,seed=round(8513*g.x+653*g.z+u*3546+y*3351+g.a*511)
  const choose=random(seed)
  const lo=round((head-y-h)/pitch)-1,hi=floor((head-y)/pitch)
  for(let j=lo;j<=hi;j++){
    const low=levelAt(j+1),a=max(y,low),b=min(low+cut,y+h)
    if(b>a+.005)skin(g,u,a,z+.013,w,b-a,dark,k.stone)
    if(low<y-.65||low>y+h)continue
    M(g,()=>{
      if(a>=low&&a<y+h-.025&&low>=y-.005)skin(g,u,a,z+.02,w,.017,tint(dark,.83),k.stone)
      if(low+cut>y&&low+cut<y+h-.02){
        skin(g,u,low+cut,z+.021,w,.019,tint(light,1.084),k.stone)
        L(g,()=>top(g,u,low+cut+.013,z+.026,w,.048,light,k.stone))
      }
    })
    L(g,()=>{
      const block=1.713,first=l-block*(j%2===0?.328:.801)
      for(let x=first;x<r;x+=block){
        for(const [i,Y,H,c] of [[0,a,b-a,dark],[1,max(y,low+cut),min(low+pitch,y+h)-max(y,low+cut),light]]){
          const start=x+(i?.527:0),p=max(start,l),q=min(start+block,r)
          if(q-p<.035||H<.049)continue
          if(p>l+.029&&p<r-.018)skin(g,p,Y+.012,z+.026,.014,H-.015,damper,k.stone)
          if(choose()<.161)skin(g,(p+q)*.5,Y+.028,z+(i?.009:.019),q-p-.032,H-.046,tint(c,.932+.102*choose()),k.stone)
        }
      }
    })
  }
}
export function panel(g,x,y,z,w,h,c=stone,dark=rough){
  if(h<.012||w<.012)return
  skin(g,x,y,z,w,h,c,k.stone)
  flutes(g,x,y,z,w,h,c,dark)
}
// Flat rectangles in the X and Z directions, including the plane of
// the soffit. A return need not share an axial origin with its neighbour.
export function side(g,x,z,X,Z,y,Y,c,d){
  port(g,[x,z],[X,Z],w=>panel(g,0,y,0,w,Y-y,c,d))
}
export function pier(g,x,z,w,d,y,Y){
  ring(g,area(x,z,w,d),u=>{
    panel(g,0,y,0,u,Y-y)
    bead(g,0,y,.032,u+.037,.643,.129,0xcead99)
  })
  top(g,x,Y,z,w,d,rough,k.stone)
}
export function ceiling(g,x,z,w,d,y=soffit,c=hearth){
  if(w<.05||d<.05)return
  top(g,x,y,z,w,d,c,k.stone)
  M(g,()=>{
    const n=max(1,round(w/2.067)),m=max(1,round(d/1.633))
    row(n-1,w/n,u=>top(g,x+u,y-.028,z,.036,d,brim))
    row(m-1,d/m,u=>top(g,x,y-.025,z+u,w,.033,brim))
    L(g,()=>{
      const pick=random(round(8431*g.x+g.z*1327+x*3681+y*423+z*9777))
      row(n,w/n,u=>row(m,d/m,v=>{
        if(pick()<.285)top(g,x+u,y-.017,z+v,w/n-.042,d/m-.038,tint(c,.957+.12*pick()),k.stone)
      }))
    })
  })
}
export function lightWell(g,x,z,y=soffit){
  M(g,()=>{
    g.cyl(x,y-.083,z,.178,.178,.084,iron,8,k.metal)
    g.cyl(x,y-.095,z,.139,.132,.036,0xffdb9c,8,k.glow)
  })
}
export function pierColumn(g){
  const r=.864,base=levelAt(39),cap=levelAt(22)
  // Duplicate the pigment at the edge of a course, not the triangles.
  // Both rings have the same normals and the same circumference.
  M(g,()=>{
    const b=g.buf.get(g.layer,g.useDetail),n=14
    const band=(a,h,c)=>{
      const start=b.pos.length/3
      for(let i=0;i<n;i++){
        const u=sin(i*TAU/n),v=cos(i*TAU/n),p=start+2*i,q=start+2*((i+1)%n)
        vertex(g,b,r*u,a,r*v,u,0,v,c,k.stone)
        vertex(g,b,r*u,h,r*v,u,0,v,c,k.stone)
        indices(b.idx,p,q,q+1,p+1)
      }
    }
    band(.107,base,0xcca38c)
    for(let j=38;j>=23;j--){
      const a=levelAt(j+1)
      band(a,a+cut,rough)
      band(a+cut,levelAt(j),stone)
    }
    band(levelAt(23),cap,0xcca38c)
    turn(g,0,0,0,[[cap,r,0xbf9880],[cap,.346,iron,true],[soffit,.346,iron]],n,stone,k.stone)
  })
  level(g,-184,()=>turn(g,0,0,0,[[.106,r],[cap,r,0xd3a891,true],[cap,.348,rough,true],
    [cap,.346,iron,true],[soffit,.346,iron]],9,stone,k.stone))
  M(g,()=>{
    g.cyl(0,.196,0,.895,.877,.088,0xb69081,16,k.stone)
    g.cyl(0,cap-.052,0,.881,.879,.072,damper,16,k.stone)
    g.cyl(0,soffit-.063,0,.467,.494,.082,0x53494a,12,k.metal)
  })
  L(g,()=>{
    for(let j=0;j<4;j++){
      g.frame(0,0,j*Q,()=>{
        skin(g,0,.309,r+.008,.019,1.249,damper,k.stone)
        for(let i=23;i<39;i++){
          const a=levelAt(i+1),u=(i%2===0?1:-1)*.31
          g.frame(0,0,u,()=>skin(g,0,a+cut,r,.016,pitch-cut-.018,damper,k.stone))
        }
      })
    }
  })
}

const darkType=0x514745
function characters(g,x,y,z,width,scale,colour){
  g.sign('清华大学',x-width*2.5/9,y+.283*scale,z,width*4/9,1.458*scale,colour)
  g.sign('艺术博物馆',x+width*2/9,y+.283*scale,z,width*5/9,1.421*scale,colour)
  g.sign('TSINGHUA UNIVERSITY',x-width*5/29,y-.528*scale,z,width*19/29,.51*scale,colour)
  g.sign('ART MUSEUM',x+width*9.5/29,y-.528*scale,z,width*9.4/29,.513*scale,colour)
}
export function label(g,x,y,w,h=1){
  characters(g,x,y,.167,w,h,lights)
  M(g,()=>{
    characters(g,x+.048,y-.094,.058,w,h,darkType)
    N(g,()=>characters(g,x+.036,y-.06,.104,w,h,iron))
  })
}
export function tam(g,x,y,w){
  // Twelve-square, three-row mark. Each stone letter has a narrow
  // charcoal return behind its silver face.
  const u=w/12
  const ink=g.buf.signs?.add('■')
  // Clip a solid patch from the centre of the square glyph. The TAM
  // lettering then catches the same night light as its Chinese neighbour.
  const uv=ink?.map((v,i)=>v*.25+.375*(ink[i%2]+ink[i%2+4]))
  const piece=(X,Y,W,H)=>{
    const x0=x+(X+(W-12)*.5)*u,y0=y+(1.5-Y-H)*u
    const width=W*u-.023,height=H*u-.018
    slab(g,x0,y0,.123,width,height,.191,iron,k.metal)
    skin(g,x0,y0,.23,width,height,0xc6c4ba,k.metal)
    if(uv){
      const p=(s,h)=>g.p([x0+.499*s*width,y0+h*height,.254])
      g.buf.get('sign',g.useDetail).face(p(-1,0),p(1,0),p(1,1),p(-1,1),lights,'plain',uv)
    }
    L(g,()=>bead(g,x0,y0+height-.021,.221,width,.027,.044,ivory,k.metal))
  }
  for(const v of [[0,0,3,1],[1,1,1,2],[3,2,1,1],[4,1,1,1],[5,0,1,1],[5,2,1,1],
    [7,0,2,1],[7,1,1,2],[9,1,1,1],[10,0,2,1],[11,1,1,2]])piece(...v)
}
