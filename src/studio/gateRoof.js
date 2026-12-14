// Measured-in-place hipped roofs over the offices. Starting from each eave,
// walk courses uphill until their sides meet a hip. Cut the end tiles off at
// that line. Above the gatehouse porch the same laps run onto a gable.
import {line,vertex,indices,tint,level,Q,PI,sin,cos,min,max,hypot,floor,round,ceil,BOTH,row,orb,
  lerp,vary,STONE,IRON,WOOD} from './gateKit.js'

const tile=9
const graphite=0x504b4a
const lower=0x564c44,lead=0x6e6860
const pencil=0x544540

// The top of a lap bears on the preceding course. Its lower edge turns down
// with a shallow trough on the left and a thickened roll on the right. A fine
// gap shows a dark backing at the staggered tail. Normals follow the roll.
function slates(g,y,run,rise,wide,clipA,clipB,pigment,small){
 const rd=g.rand
 const count=max(1,round(hypot(run,rise)/(small?.227:.323)))
 const pitch=wide/max(2,round(wide/(small?.236:.32)))
 const slope=rise/run
 const base=-wide*.5
 const b=g.buf.get('solid',g.useDetail)
 for(let j=0;j<count;j++){
    const t0=j/count,t1=(j+1)/count
    const lo=base+t0*clipA,hi=-base-t0*clipB
    const l=base+t1*clipA,r=-base-t1*clipB
    const h0=y+t0*rise,h1=y+t1*rise,z0=-run*t0,z1=-run*t1
    const first=base-(j%2?.5:0)*pitch
    const m0=floor((lo-first)/pitch),m1=ceil((hi-first)/pitch)
    const patt=.015*cos(j*.574)+.019*rd()
    for(let m=m0;m<m1;m++){
       const start=first+m*pitch
       const a=max(lo,start+.004),d=min(hi,start+pitch-.002)
       if(d<=a+.014)continue
       const f=min(r,max(l,start+.002)),k=max(l,min(r,start+pitch-.003))
       const color=tint(pigment,.905+.131*rd()+patt+.051*cos(m*.473+j*.569)+.039*sin(m*.85-j*.436))
       const h=small?.039:.053
       const depth=rd()*.012+.014
       const lift=rd()*.016
       const t=.783-.163*rd()
       const dr=rd()*.029
       const p0=z0+.006+dr,p1=z1+.003
       const n=b.pos.length/3
       // Lip, upper face left, crest and upper face right.
       const put=(x,v,z,nx,ny,nz,c)=>vertex(g,b,x,v,z,nx,ny,nz,c,tile)
       const edge=tint(color,.789)
       const peak=tint(color,1.053),shade=tint(color,.924)
       const H=h0+h+lift
       put(a,H-depth,p0-.013,-.176,-.423,1,edge)
       put(d,H-depth+.005,p0-.013,.266,-.421,1,edge)
       put(a,H,p0,-.182,1,slope+.19,shade)
       put(d,H+.005,p0,.481,1,slope+.19,shade)
       put(lerp(a,d,t),H+.019,p0+.005,.016,1,slope+.081,peak)
       put(f,h1+.008,p1,-.147,1,slope-.037,color)
       put(k,h1+.017,p1,.436,1,slope-.044,color)
       put(lerp(f,k,t),h1+.022,p1,.035,1,slope-.089,peak)
       indices(b.idx,n,n+1,n+3,n+2)
       indices(b.idx,n+2,n+4,n+7,n+5)
       indices(b.idx,n+4,n+3,n+6,n+7)
       b.idx.push(n+2,n+3,n+4)
    }
 }
}
function ridge(g,a,b,s,pigment){
 const rd=g.rand
 const [x,y,z]=a,[u,v,w]=b
 const n=max(1,round(hypot(u-x,v-y,w-z)/(.386*s)))
 const at=t=>[lerp(x,u,t),lerp(y,v,t)+s*.091,lerp(z,w,t)]
 level(g,-104,()=>g.beam(at(0),at(1),s*.121,pigment,6,tile))
 level(g,104,()=>{
    // Join the ridge segments as tubes. The dark tile behind the fillet
    // still catches light in the sliver between two raised caps.
    for(let j=0;j<n;j++){
       const p=j/n,t=(j+1)/n
       const c=vary(g,pigment,.071)
       g.beam(at(p-.016/n),at(t+.016/n),s*(.119+.016*rd()),c,7,tile)
       g.beam(at(p),at(p+.116/n),s*.139,tint(c,1.076),7,tile)
    }
 })
}
function plane(g,y,w,run,rise,left,right,pigment,small=false){
 const X=w*.5,h=y+rise
 const b=[-X,y,0],c=[X,y,0],p=[-X+left,h,-run],q=[X-right,h,-run]
 level(g,-104,()=>g.quad(b,c,q,p,pigment,2))
 level(g,104,()=>{
   g.quad(b,c,q,p,tint(pigment,.568),tile)
   slates(g,y,run,rise,w,left,right,pigment,small)
 })
}
// Common eave with a charcoal bargeboard, thin pale fascia and zinc gutter.
// Rafters are visible under the rim even where the eye misses the gutter.
function eaves(g,y,w,projection,timber,small=false,gutter=true){
 const h=small?.131:.169,w0=w-.041
 const f=small?.52:1
 g.box(0,y-h,-.126,w0,h,.249,timber,0,WOOD)
 level(g,219,()=>{
    g.box(0,y-.127*f,-.007,w+.017,.101*f,.058,0xc2b7a9,0,WOOD)
    g.box(0,y-.025,-.009,w+.023,.048,.085,lead,0,IRON)
    g.box(0,y-h-.025,-.133,w-.021,.054,.159,lower,0,WOOD)
    if(gutter){
       g.box(0,y-.147,.049,w-.265,.086,.156,graphite,0,IRON)
       g.box(0,y-.077,.121,w-.256,.033,.033,0x8d8378,0,IRON)
       const n=max(1,round(w/2.91))
       row(n,w/n,x=>g.box(x,y-.175,.061,.071,.098,.168,lead,0,IRON))
    }
 })
 level(g,104,()=>{
    const n=max(3,round((w-.311)/(small?.286:.548)))
    row(n,(w-.33)/n,x=>{
       g.box(x,y-h-.151*f,-projection*.57,.084,.135*f,projection*.729,vary(g,timber),0,WOOD)
       g.box(x,y-h-.179*f,-.157,.099,.089*f,.067,timber,0,WOOD)
    })
 })
}
export function cover(g,opts){
 const {x=0,z=0,a=0,w,d,y,rise,e=.464,pigment=0x7e7776,timber=0x5c4e47,
    left=true,right=true,small=false,gutter=true}=opts
 g.frame(x,z,a,()=>{
    const X=w*.5+e,Z=d*.5+e
    const h=y+rise
    const ha=left?min(Z*.949,X*.902):0,hb=right?min(Z*.949,X*.902):0
    const detail=small?.728:1
    const tone=tint(pigment,1.061)
    // Keep a thin soffit. At buried intersections the smaller cross-wing
    // dies into the main plane, so no exposed gable peeks out.
    g.box(0,y-(small?.152:.187),0,2*X-.223,small?.139:.171,2*Z-.223,timber,0,WOOD)
    for(const side of BOTH){
      g.frame(0,side*Z,side>0?0:PI,()=>{
         plane(g,y,2*X,Z,rise,side>0?ha:hb,side>0?hb:ha,pigment,small)
         eaves(g,y,2*X,e,timber,small,gutter)
      })
      const cut=side<0?ha:hb
      if(cut>.004){
         g.frame(side*X,0,-Q*side,()=>{
           plane(g,y,2*Z,cut,rise,Z,Z,pigment,small)
           eaves(g,y,2*Z,e,timber,small,gutter)
         })
         for(let sign of BOTH){
            const tip=[side*X,y,sign*Z],crown=[side*(X-cut),h,0]
            ridge(g,tip,crown,detail*.897,tone)
            level(g,104,()=>{
              orb(g,tip[0],tip[1]+.082,tip[2],detail*.148,tint(tone,.951),tile,7)
            })
         }
      }
    }
    ridge(g,[-X+ha,h,0],[X-hb,h,0],detail*1.149,tone)
    for(let i of BOTH){
      if(i<0&&!left||i>0&&!right)continue
      const x=i<0?-X+ha:X-hb
      level(g,146,()=>{
        g.cyl(x,h+.048,0,.198*detail,.171*detail,.176*detail,pigment,9,tile)
        g.cyl(x,h+.214*detail,0,.175*detail,.082*detail,.129*detail,tone,9,tile)
      })
    }
 })
}
export function porchRoof(g,x,z,y,w,d,rise,pigment,trim){
 const X=w*.5,Z=d*.5
 g.frame(x,z,Q,()=>{
    for(let sign of BOTH){
       g.frame(0,sign*X,sign>0?0:PI,()=>{
          plane(g,y,d,X,rise,0,0,pigment,true)
          eaves(g,y,d,.374,pencil,true,false)
       })
    }
    ridge(g,[-Z,y+rise,0],[Z+.033,y+rise,0],.821,tint(pigment,1.158))
 })
 g.frame(x,z+Z,0,()=>{
    for(let side of BOTH){
       line(g,0,y+rise,side*(X+.032),y-.026,.0,.129,.169,trim,STONE,.022)
       line(g,0,y+rise-.139,side*(X-.139),y-.061,-.039,.067,.113,0x887d72,STONE,.011)
       g.box(side*(X-.118),y-.173,.028,.194,.088,.243,trim,0,STONE)
    }
    g.beam([0,y+rise+.064,-.074],[0,y+rise+.066,.154],.123,tint(pigment,1.065),9,tile)
 })
}
export function downpipe(g,x,h,z=.045,depth=.47){
 const lead=0x6f6e6d,silver=0x8a8076
 g.frame(x,z,0,()=>{
    level(g,204,()=>{
       g.cyl(0,.297,.075,.065,.063,h-.864,lead,8,IRON)
       g.beam([0,h-.589,.075],[0,h-.305,depth],.067,lead,8,IRON)
       g.cyl(0,h-.354,depth,.078,.123,.207,silver,8,IRON)
       g.beam([0,.329,.075],[0,.163,.241],.068,silver,8,IRON)
       g.box(0,.018,.281,.311,.077,.341,0x797166,0,STONE)
    })
    level(g,83,()=>{
       for(let a of [.447,h*.46,h-.787]){
         g.box(0,a,.04,.199,.064,.09,graphite,0,IRON)
         g.cyl(0,a,.073,.082,.083,.056,silver,8,IRON)
       }
       for(let side of BOTH){
          g.box(side*.112,.08,.325,.044,.026,.339,ash,0,STONE)
       }
    })
 })
}
const ash=0xad9f8d
