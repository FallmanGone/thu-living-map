// The New Hydraulic Engineering Hall, Tsinghua. Drawn in the local frame of
// footprint 495. The south entrance and the two ends of the U are different.
// Evidence, measured proportions and deliberate approximations in research/hydraulics.md.
import * as T from 'three'
import {Builder,Collection,random,triangulate} from '../geometry.js'
import buildings from '../data/buildings.json'

const site=buildings[495]
const {sin,cos,PI,hypot,min,max,round,ceil,floor}=Math
const quarter=PI/2,sign=[-1,1],circle=2*PI
const wall=0xc98260,brick=0xb46b50,deep=0x97553e,terra=0xd79470
const shell=0xefd4aa,chalk=0xf7dfb7,honey=0xdaba94,ash=0xb9a08a,clay=0x997d6d
const iron=0x494040,fold=0x534039,zinc=0x716e69,blue=0x464a52,brass=0xce9b55
const glass=[0x638792,0x435d66,0x7c9da7,0x526674,0x55778d]
const C=cos(site.a),S=sin(site.a)
const color=(a,b,t=.5)=>round((a>>16)*(1-t)+(b>>16)*t)<<16|
 round((a>>8&255)*(1-t)+(b>>8&255)*t)<<8|round((a&255)*(1-t)+(b&255)*t)
const tint=(c,d)=>color(c,d>0?0xffeed0:0x432e30,Math.abs(d))
const row=(n,p,f,x=0)=>{for(let i=0;i<n;i++)f(x+(i-.5*n+.5)*p,i)}
const local=(x,z,y,w)=>[site.x+x*C-z*S,y,site.z+x*S+z*C,w]
const H=18.61,W=14.326
// Local points, west and east. The east street runs at a slight angle to
// the axis of the court. The small roof trays sit in the two junctions.
const [A,B,D,E,F,G,I,J]=site.rings[0]
const X=[-29.88,-4.65],Y=[28.92,-4.097]
const U=[-29.67,-32.276],V=[29.18,-31.789]
const axis=(p,q)=>{
  const x=(p[0]+q[0])*.5,z=(p[1]+q[1])*.5,dx=q[0]-p[0],dz=q[1]-p[1]
  return {x,z,w:hypot(dx,dz),a:Math.atan2(dz,dx)}
}
function orbit(g,p,q,f){
  const {x,z,w,a}=axis(p,q)
  g.frame(x,z,a,()=>f(w))
}
function at(p,q,x,z,y,intensity){
 const b=axis(p,q)
 return local(b.x+cos(b.a)*x-sin(b.a)*z,b.z+sin(b.a)*x+cos(b.a)*z,y,intensity)
}
// The transverse line of the lawn continues through the entrance in the
// west wing. The second bay from A is on this line, well south of centre.
const west=(axis(J,A).w-1.682)/3
const sconce=2.674
export const hydroLights=sign.flatMap(s=>[
  at(X,Y,5.665*s,.778,3.158,.527),at(X,Y,7.73*s,2.7,3.69,.745),
  at(J,A,west+sconce*s,.653,3.544,.619),
  at(V,U,2.654*s,.658,3.095,.481),s<0?at(A,B,-2.3,1.71,3.09,.432):at(F,G,2.3,1.71,3.09,.432)
])
function layer(g,d,fn){
  const prev=g.useDetail
  g.useDetail=d
  try{fn()}finally{g.useDetail=prev}
}
function pane(g,x,y,z,w,h,c,k){
  g.quad([x-w*.5,y,z],[x+w*.5,y,z],[x+w*.5,y+h,z],[x-w*.5,y+h,z],c,k)
}
function plank(g,x,y,u,v,z,w,c,k=5){
  const l=hypot(u-x,v-y)
  if(l<.0001)return
  const a=(v-y)*w*.5/l,b=(x-u)*w*.5/l
  g.quad([x+a,y+b,z],[u+a,v+b,z],[u-a,v-b,z],[x-a,y-b,z],c,k)
}
// A folded cornice course. A warm bevel leads into a dark throat below the lip.
function band(g,x,y,z,w,h,d,c,b=.038,k=8){
  const a=x-w/2,t=x+w/2,r=min(w*.38,h*.38,d*.46,b)
  const steps=[[y,d-r],[y+r,d],[y+h-r,d],[y+h,d-r]]
  for(let j=0;j<3;j++){
    const [y1,z1]=steps[j],[y2,z2]=steps[j+1]
    g.quad([a,y1,z+z1],[t,y1,z+z1],[t,y2,z+z2],[a,y2,z+z2],
      tint(c,j===0?-.135:j===2?.16:0),k)
  }
  g.flat(x,y+h,z+(d-r)*.5,w,d-r,c,0,k)
  g.flat(x,y,z+(d-r)*.5,w,d-r,tint(c,-.123),0,k)
  for(const xx of [a,t])
    g.quad([xx,y,z],[xx,y,z+d-r],[xx,y+h,z+d-r],[xx,y+h,z],c,k)
}
function recess(g,x,y,w,h,z=-.29,c=brick,d=0){
  const l=x-w*.5,r=x+w*.5,t=y+h
  for(const u of [l,r])g.quad([u,y,d],[u,y,z],[u,t,z],[u,t,d],c,1)
  for(const v of [y,t])g.quad([l,v,d],[l,v,z],[r,v,z],[r,v,d],c,1)
}
function rect(x,y,w,h){
  return [[x-w*.5,y],[x+w*.5,y],[x+w*.5,y+h],[x-w*.5,y+h]]
}
function cut(g,w,y,h,slots,c=wall){
  const {pts,faces}=triangulate([rect(0,y,w,h),...slots])
  const p=pts.map(a=>[a.x,a.y,0])
  for(const [i,j,k] of faces)g.tri(p[i],p[j],p[k],c,1)
}
function overhang(g,w,h,gap=0,offset=0){
  for(const s of sign){
    const width=(w-gap)*.5-offset*s
    const center=s*(w+gap)*.25+offset*.5
    pane(g,center,-.078,.027,width,1.722,ash,8)
    pane(g,center,.014,.043,width,.216,clay,8)
    g.box(center,1.576,.05,width,.17,.22,honey,0,8)
  }
  g.box(0,h-.526,.104,w+.1,.275,.461,clay,0,8)
  g.detail(()=>{
    for(const s of sign)band(g,s*(w+gap)*.25+offset*.5,1.53,-.023,(w-gap)*.5-offset*s,.106,.192,ash)
    band(g,0,h-.779,-.047,w,.146,.316,honey)
    band(g,0,h-.658,-.035,w,.178,.415,shell)
    band(g,0,h-.489,-.027,w,.114,.58,ash)
    row(round(w/1.51),w/round(w/1.51),x=>{
      g.box(x,h-.448,.611,.127,.227,1.036,honey,0,8)
    })
  })
}
function bracket(g,x,y,z){
  for(const [l,t,c] of [[.073,.232,ash],[.104,.323,honey],[.111,.396,shell],[.063,.424,honey]]){
    band(g,x,y+l*.24,z,.223+l*.43,l,t,c,.028)
    y+=l
  }
  for(const s of sign)g.beam([x+s*.103,y-.236,z+.258],[x+s*.103,y-.236,z+.336],.103,shell,8,8)
}
// The sunlit face has small square lights by the stair. The wide laboratory
// windows occur in pairs. A few upper pivoted casements stand open.
function window(g,holes,x,y,w,h,style=0,canOpen=false,lit){
  const tall=style===2,square=style===1,cap=style===3
  const z=-.237,bars=square?[-.307,.307]:tall?[-.25,0,.25]:style===4?[0]:[-.166,.166]
  const col=glass[floor(g.rand()*glass.length)]
  const bright=lit??(g.rand()<.396)
  const barsY1=square?.194:.141,barsY2=square?.806:.843
  holes.push(rect(x,y,w,h))
  pane(g,x,y,z,w,h,col,bright?4:7)
  layer(g,-360,()=>pane(g,x,y,-.003,w,h,col,bright?4:7))
  g.detail(()=>{
    recess(g,x,y,w,h,z,tint(brick,-.145))
    pane(g,x,y+h-.051,z+.013,w,.051,iron,5)
    pane(g,x,y,z+.012,w,.063,iron,5)
    for(const i of sign)pane(g,x+i*(w*.5-.038),y,z+.014,.079,h,fold,5)
    for(const j of [barsY1,barsY2])pane(g,x,y+j*h-.046,z+.024,w,.092,iron,5)
    for(const j of bars)pane(g,x+j*w,y+.021,z+.032,.078,h-.042,fold,5)
    if(!square)curtains(g,x,y,z,w,h,bright)
    // The sill and lintel courses are laid with the short end exposed.
    if(!cap){
      g.box(x,y-.119,.029,w+.153,.113,.174,brick,0,8)
      pane(g,x,y+h,.014,w+.184,.175,0xd88c62,8)
    }
    if(square){
      const gap=.242
      for(const s of sign)pane(g,x+s*(w/2+gap*.5),y-gap,.007,gap,h+gap*2,brick,1)
      band(g,x,y+h+gap,.002,w+.58,.079,.105,terra,.018,8)
    }
  })
  if(cap){
    band(g,x,y-.196,-.065,w+.882,.196,.453,shell)
    g.detail(()=>{
      band(g,x,y-.272,-.032,w+.753,.111,.329,ash)
      band(g,x,y+h+.049,-.021,w+.518,.204,.172,honey)
      for(const s of sign){
        band(g,x+s*(w*.5+.116),y,-.013,.232,h+.051,.168,honey)
        g.fine(()=>bracket(g,x+s*(w*.5+.113),y-.633,.03))
      }
    })
  }
  g.fine(()=>{
    let swung=false
    if(canOpen&&g.rand()<.159){
      swung=true
      const a=g.rand()>.5?1:-1
      const len=w/3
      g.frame(x-a*len*.5,z+.036,-a*.948,()=>{
        const yc=y+barsY1*h,hc=(barsY2-barsY1)*h
        pane(g,a*len*.5,yc,.0,len,hc,col,7)
        for(const xx of [0,len*a])g.box(xx-.001,yc,.007,.073,hc,.083,fold,0,5)
        for(const yy of [yc,yc+hc-.091])g.box(a*len*.5,yy,.011,len,.091,.092,fold,0,5)
      })
    }
    if(canOpen&&!swung&&y<11.7&&Math.sin(x*13.587+y*6.238+g.x+g.z)>.939)
      herbs(g,x+w*.276,y+.052,z+.018)
    if(!cap){
      if(!square)row(round(w/.195),w/round(w/.195),u=>pane(g,x+u,y+h+.008,.022,.166,.158,tint(terra,-g.rand()*.154),8))
      pane(g,x,y+h-.156,z+.022,w,.125,tint(blue,-.13),7)
    }
  })
}
function pair(g,holes,x,h,rows,north=false){
  const dy=rows===4?4.19:4.11,low=1.89,wide=2.095,gap=.65
  let bias=g.rand()
  for(let j=0;j<rows;j++){
    const y=low+j*dy,winH=j===0?2.98:j===rows-1?2.721:2.886
    let on=g.rand()+bias*.182<.495
    if(north&&j===0)on=false
    for(const s of sign)
      window(g,holes,x+s*(wide+gap)*.5,y,wide,winH,0,j!==0,on)
    if(j<rows-1){
      const bandH=dy-winH
      pane(g,x,y+winH,.037,wide*2+gap,bandH,honey,8)
      g.detail(()=>{
        band(g,x,y+winH+.01,-.002,wide*2+gap+.062,.118,.138,ash)
        pane(g,x,y+winH+.152,.046,wide*2+gap-.33,bandH-.373,tint(honey,-.055),8)
        pane(g,x,y+winH+.176,.053,wide*2+gap-.42,bandH-.418,tint(honey,.064),8)
      })
    }
  }
  g.detail(()=>{
    const w=wide*2+gap
    for(const s of sign){
      g.box(x+s*(w*.5+.114),1.736,.013,.243,h-2.425,.17,tint(wall,.062),0,1)
    }
    band(g,x,h-.871,-.028,w+.514,.169,.175,terra,.02,8)
  })
}

function voussoir(g,x,y,r,outer,z,depth,c,n=16){
  const f=(i,rad,h)=>[x+rad*cos(PI*i/n),y+rad*sin(PI*i/n),h]
  for(let j=0;j<n;j++){
    g.quad(f(j,r,z),f(j,outer,z),f(j+1,outer,z),f(j+1,r,z),c,8)
    if(depth){
      g.quad(f(j,r,z-depth),f(j,r,z),f(j+1,r,z),f(j+1,r,z-depth),tint(c,-.14),8)
      g.quad(f(j,outer,z),f(j,outer,z-depth),f(j+1,outer,z-depth),f(j+1,outer,z),c,8)
    }
  }
}
function rosette(g,x,y,z){
  const pt=(a,r,h)=>[x+r*cos(a),y+r*sin(a),z+h]
  for(let j=0;j<12;j++){
    const a=j*circle/12,p=pt(a,.116,.093),b=pt(a-.217,.176,.047),c=pt(a+.217,.176,.047)
    const peak=pt(a,.232,.135),tip=pt(a,.297,.067)
    const d=pt(a-.105,.266,.099),e=pt(a+.105,.266,.099)
    for(const [u,v] of [[p,b],[b,d],[d,tip],[tip,e],[e,c],[c,p]])
      g.tri(u,v,peak,tint(shell,-g.rand()*.19),8)
    g.tri(pt(a,.0,.148),pt(a-.27,.123,.094),pt(a+.27,.123,.094),chalk,8)
    g.tri(pt(a,.078,.084),pt(a+.259,.158,.096),pt(a+.523,.078,.084),honey,8)
    g.quad(pt(a,.098,.047),pt(a+.524,.098,.047),pt(a+.524,.236,.026),pt(a,.236,.026),clay,8)
  }
}
function railing(g,x,y,z,w){
  pane(g,x,y,z,w,.922,blue,7)
  const n=5
  row(n,w/n,(u)=>{
    for(const a of sign)for(const b of sign){
      let dx=(w/n)*.258
      const path=t=>{
        const r=1.-.93*t,angle=6.735*t-.36
        return [x+u+(dx-dx*.923*r*cos(angle))*a,y+.456+(.221+.228*r*sin(angle))*b]
      }
      for(let j=0;j<14;j++){
        const p=path(j/14),q=path((j+1)/14)
        plank(g,...p,...q,z+.089,.069,shell,8)
        plank(g,...p,...q,z+.102,.033,chalk,8)
      }
      const p=path(0)
      plank(g,...p,x+u,y+.456,z+.106,.077,honey,8)
    }
  })
}
function head(g,holes,x,y,r,sill,bay=0,fan=null){
  const north=bay===1,vent=bay===2,n=16,w=2*r
  const maybe=bay===0?x>=0:bay===1
  const z=-.303
  const p=(j,rr,h)=>[x+rr*cos(j*PI/n),y+rr*sin(j*PI/n),h]
  const line=Array.from({length:n+1},(_,j)=>p(j,r,0).slice(0,2))
  holes.push([[x-r,sill],[x+r,sill],...line])
  pane(g,x,sill,z,w,y-sill,fan?fan[4]:glass[2],maybe?4:7)
  if(bay===0)g.detail(()=>curtains(g,x,sill,z,w,y-sill,maybe,true))
  for(let j=0;j<n;j++)g.tri([x,y,z],p(j,r,z),p(j+1,r,z),fan?fan[floor(j*4/n)]:glass[2],maybe?4:7)
  voussoir(g,x,y,r,r+.428,.156,.471,shell)
  for(const s of sign){
    g.box(x+s*(r+.08),sill,-.081,.165,y-sill,.463,honey,0,8)
  }
  g.detail(()=>{
    voussoir(g,x,y,r+.113,r+.182,.237,.099,honey)
    voussoir(g,x,y,r+.369,r+.426,.238,.108,chalk)
    if(!north&&!vent)voussoir(g,x,y,r*.622,r*.674,z+.052,0,iron)
    for(let j=1;j<=3;j++){
      const q=j*n/4
      const [a,b]=p(q,north||vent?0:r*.649,0),[u,v]=p(q,r,0)
      plank(g,a,b,u,v,z+.041,.084,iron,5)
    }
    pane(g,x,y-.061,z+.052,w,.122,fold,5)
    for(const u of [-.328,0,.328])pane(g,x+u*w,sill,z+.063,.093,y-sill,fold,5)
    if(!north)
      for(const s of sign)for(const t of sign)pane(g,x+s*r*.824,(sill+y)*.5+(y-sill)*.276*t,z+.067,.337*r,.081,fold,5)
    for(const s of sign){
      const col=x+s*(r+.219)
      if(bay===0&&s<0&&x>-2.)continue
      const ww=bay===0?.96:.578
      const cx=bay===0?x+s*1.753:col
      band(g,cx,y-.896,.029,ww-.059,.121,.247,ash)
      band(g,cx,y-.772,.024,ww-.078,.25,.227,honey)
      band(g,cx,y-.529,.033,ww-.038,.082,.258,shell)
      band(g,cx,y-.447,.039,ww,.362,.261,honey)
      band(g,cx,y-.086,.041,ww+.142,.1,.323,chalk)
      g.fine(()=>{
        const count=bay===0?7:4
        row(count,ww/count,(u)=>{
          pane(g,cx+u,y-.408,.305,.074,.281,ash,8)
          g.box(cx+u,y-.363,.31,.049,.236,.031,shell,0,8)
          g.cyl(cx+u,y-.194,.295,.056,.07,.091,shell,6,8)
        })
      })
    }
  })
}
function door(g,holes,x,y,w,h,lit=true,single=false){
  const z=-.336
  holes.push(rect(x,y,w,h))
  recess(g,x,y,w,h,z,ash,.03)
  pane(g,x,y,z,w,h,0x476472,lit?4:7)
  const trans=y+h*.756
  for(const s of sign){
    band(g,x+s*(w*.5+.076),y,-.034,.147,h,.192,honey)
    g.box(x+s*(w*.5-.075),y,z+.024,.14,h,.116,fold,0,5)
  }
  if(!single){
    for(const s of sign)pane(g,x+s*w*(lit?.347:.242),y+.14,z+.023,(lit?.186:.38)*w,h*.589,lit?0x83674a:0x334352,10)
    pane(g,x,trans+.128,z+.021,w,.145,0x89acb6,10)
  }
  g.box(x,y,z+.03,.148,h,.124,iron,0,5)
  g.box(x,trans,z+.036,w,.129,.111,iron,0,5)
  g.detail(()=>{
    for(const s of sign){
      if(single)pane(g,x+s*(w*.286),y,z+.051,.083,h,fold,5)
      if(!single){
        pane(g,x+s*(w*.243),y+.026,z+.061,w*.417,.142,fold,5)
        pane(g,x+s*(w*.234),y+.186,z+.071,w*.392,.566,0x293139,7)
      }
      const a=x+s*.13
      for(const v of [.528,1.702])g.beam([a,y+v,z+.074],[a,y+v,z+.216],.024,shell,6,3)
      g.beam([a,y+.451,z+.195],[a,y+1.761,z+.195],.027,honey,6,3)
    }
    pane(g,x,trans+.14,z+.052,w,.087,iron,5)
  })
}
function candle(g,x,z,y){
  g.box(x,y-.212,z,.106,.381,.27,iron,0,3)
  for(const s of sign){
    const u=x+s*.167
    g.beam([x,y-.136,z+.063],[u,y-.079,z+.269],.052,iron,6,3)
    g.cyl(u,y-.102,z+.265,.067,.089,.118,iron,7,3)
    g.cyl(u,y-.01,z+.265,.081,.109,.174,0xffe29a,8,6)
    g.cyl(u,y+.164,z+.265,.109,.04,.169,0xffe0a1,8,6)
  }
}
function plaques(g,s){
  const x=s*1.753
  for(let i=0;i<2;i++){
    const y=1.756+i*.432,c=s<0&&i===0?blue:brass
    g.box(x,y,.113,.787,.343,.076,c,0,3)
    if(s<0&&i===0){
      g.sign('水利水电工程系',x,y+.194,.156,.71,.128,shell)
      pane(g,x,y+.092,.158,.513,.018,color(c,chalk,.587),8)
    }else{
      for(let j=0;j<2;j++)pane(g,x,y+.097+j*.128,.157,.532,.022,color(c,iron,.452),8)
    }
  }
}
function front(g,w){
  const holes=[]
  overhang(g,w,H,10.347)
  for(const s of sign){
    for(const xx of [12.72,19.28,25.84])pair(g,holes,s*xx,H,4)
    for(let j=0;j<4;j++)window(g,holes,s*7.548,2.229+4.143*j,1.651,1.839,1,false,j===2)
    g.detail(()=>{candle(g,5.724*s,.07,2.878);plaques(g,s)})
  }
  for(const x of [-3.506,0,3.506]){
    door(g,holes,x,.852,2.334,3.363,x===0)
    band(g,x,4.204,-.057,2.42,.316,.134,ash)
    band(g,x,4.52,-.047,2.424,.249,.113,honey)
    band(g,x,4.777,-.064,2.44,.134,.206,shell)
    pane(g,x,4.896,.051,2.436,1.198,honey,8)
    head(g,holes,x,7.871,1.177,6.09,0)
    g.detail(()=>{
      band(g,x,5.995,-.029,2.428,.137,.189,shell)
      pane(g,x,5.041,.062,2.136,.837,ash,8)
      pane(g,x,5.073,.067,2.065,.776,tint(honey,-.064),8)
      rosette(g,x,5.451,.074)
    })
    window(g,holes,x,9.936,1.825,2.902,0,true,x===0)
    window(g,holes,x,14.14,1.924,2.895,3,false,x!==0)
  }
  for(const x of [-5.259,-1.753,1.753,5.259]){
    g.box(x,1.628,.031,.798,5.828,.097,tint(wall,.046),0,1)
    band(g,x,.018,-.044,.963,1.46,.263,ash,.062)
    band(g,x,1.443,-.028,1.046,.237,.327,honey)
  }
  cut(g,w,-.125,H-.009,holes)
}
function back(g,w){
  const holes=[]
  overhang(g,w,H,4.143)
  for(const s of sign){
    for(const x of [5.642,12.236,18.829,25.426])pair(g,holes,x*s,H,4,true)
    g.detail(()=>candle(g,2.511*s,.09,2.861))
  }
  door(g,holes,0,.831,3.486,3.793,false,true)
  band(g,0,4.599,-.042,3.698,.34,.294,honey)
  band(g,0,4.945,-.035,3.699,.164,.346,shell)
  head(g,holes,0,6.902,1.818,5.896,1)
  railing(g,0,5.018,.058,3.552)
  for(const y of [9.955,14.115]){
    for(const s of sign)window(g,holes,1.079*s,y,1.956,2.932,2,false,s>0)
    band(g,0,y-.218,-.027,4.788,.211,.374,shell)
    g.detail(()=>row(4,1.315,u=>bracket(g,u,y-.57,.037)))
  }
  cut(g,w,-.125,H-.009,holes)
}
function wingEnd(g,w,side){
  const holes=[]
  overhang(g,w,W,2.641)
  door(g,holes,0,.582,2.164,3.263,false)
  for(const a of sign){
    for(let j=0;j<3;j++)
      window(g,holes,a*4.152,1.815+j*4.066,2.438,2.819,2,false,side===a?j===0:j===1)
    for(let j=0;j<2;j++){
      const y=4.641+j*4.066
      pane(g,a*4.152,y,.029,2.438,1.215,tint(honey,-.068),8)
      g.detail(()=>pane(g,a*4.152,y+.1,.043,2.122,1.014,honey,8))
    }
    band(g,a*1.226,.509,-.011,.197,3.534,.206,shell)
  }
  band(g,0,3.866,-.009,2.652,.195,.225,shell)
  window(g,holes,0,5.881,2.322,2.819,2,false,true)
  window(g,holes,0,9.947,2.322,2.819,3,false,false)
  cut(g,w,-.125,W-.016,holes)
}
// Four lights across each wide bay and recessed, pale spandrels.
// The narrower bays farther north are visible in the aerial view.
function plazaWindows(g,holes){
  function bay(offset,narrow=false){
    const x=west+offset,w=narrow?1.423:2.427
    const floors=[[1.892,2.978],[6.004,2.886],[10.113,2.724]]
    for(let j=0;j<3;j++){
      const [y,h]=floors[j],t=y+h
      const warm=j===0?offset<0&&offset>-7||g.rand()<.1:g.rand()<.34
      window(g,holes,x,y,w,h,narrow?0:2,false,warm)
      if(j===2||narrow)continue
      const len=floors[j+1][0]-t
      pane(g,x,t,.037,w,len,honey,8)
      g.detail(()=>{
        const inside=t+.158,l=len-.313
        band(g,x,t+.023,-.042,w+.106,.106,.196,ash)
        // The panel has two clipped lower corners.
        pane(g,x,inside,.049,w-.377,l,tint(ash,-.025),8)
        pane(g,x,inside+.046,.063,w-.46,l-.08,tint(honey,-.049),8)
        for(const s of sign)pane(g,x+s*(w*.5-.265),inside,.074,.166,.134,honey,8)
      })
    }
  }
  for(let i=0;i<12;i++)bay(-5.51-i*4.06,i===3||i===4)
  bay(5.493)
  bay(9.018)
}
function westScrollwork(g,x,y,z,width){
  // Each pair curls back on itself in all four quadrants. Use continuous
  // mitres at the bends, so the scroll doesn't read as a string of flecks.
  const pitch=width/5
  row(5,pitch,u=>{
    for(const a of sign)for(const b of sign){
      const path=v=>{
        const f=v/15,r=1-f*.811,t=-.839+f*6.863
        return [x+u+a*(.165+.152*r*cos(t)),y+b*(.234+.201*r*sin(t))]
      }
      const pts=[[x+u,y],...Array.from({length:16},(_,i)=>path(i))]
      let left,right
      for(let j=0;j<pts.length;j++){
        const v=pts[j],p=pts[max(0,j-1)],q=pts[min(pts.length-1,j+1)]
        const span=(.038-j*.00054)/hypot(q[0]-p[0],q[1]-p[1])
        const dx=(q[1]-p[1])*span,dy=(p[0]-q[0])*span
        const l=[v[0]-dx,v[1]-dy,z],r=[v[0]+dx,v[1]+dy,z]
        if(left){
          g.quad(left,right,r,l,tint(honey,-.042+dy*2.11),8)
          g.fine(()=>{
            g.quad(left,l,pad(l,0,0,-.067),pad(left,0,0,-.067),clay,8)
            g.quad(right,r,pad(r,0,0,-.067),pad(right,0,0,-.067),ash,8)
          })
        }
        left=l;right=r
      }
    }
    const knot=[x+u,y,z+.064]
    const diamond=i=>[x+u+.082*cos(quarter*i),y+.092*sin(quarter*i),z+.003]
    for(let j=0;j<4;j++)g.tri(diamond(j),diamond(j+1),knot,j<2?shell:ash,8)
  })
}
// Small patches of more deeply fired brick to either side of the entrance.
// Match the actual world-space bond. Leave the wall behind the stone clear.
function burntHeaders(g,x){
  const rng=random(93446),joint=.523,rowHeight=.219
  const offset=g.z+x*g.s
  for(let j=9;j<60;j++){
    const y=rowHeight*(j+.5)
    for(let i=-8;i<9;i++){
      const center=(floor(offset/joint)+i+(j%2?0:.5))*joint
      const dx=(center-offset)/g.s,p=Math.abs(dx)
      if(p<2.83||p>3.95||rng()>.31+.127*sin(5*dx+y*.87))continue
      const dark=rng()<.58,head=rng()<.47
      const tinting=dark?color(0xa95e46,0xc27655,rng()):color(wall,0xe39b73,rng())
      const w=(head?.232:.498)/g.s,d=.004+rng()*.006
      const u=x+dx+(head?(rng()<.5?-1:1)*.125:0.)
      pane(g,u,y-.092,d,w,.184,tinting,0)
    }
  }
}
function plazaEntry(g,holes){
  const x=west,sill=1.042,t=4.853,r=1.776,headY=7.206,low=6.328
  const w=3.38,z=-.385,mould=0xc9a682
  // The half-light over the door and its slender sidelights sit in a single
  // inset frame. Keep the interior dark below the transom even at night.
  holes.push(rect(x,sill,w,t-sill))
  recess(g,x,sill,w,t-sill,z,ash,.031)
  pane(g,x,sill,z,w,t-sill,0x2f3940,7)
  // Vary the cool, downward reflection per pane. Keep the hardware in the
  // foreground and avoid changing the emission ID of the upper transom.
  g.detail(()=>{
    for(const [u,len,base,top] of [[-1.346,.596,0x404949,0x829393],[-.497,.941,0x1e2729,0x6a7e81],
      [.497,.941,0x30373a,0x647374],[1.346,.596,0x424542,0x849295]]){
      pane(g,x+u,sill,z+.016,len,2.714,base,7)
      const paint=g.buf.get('solid',g.useDetail).paint.view()
      for(let j=paint.length-8;j<paint.length;j+=4){
        paint[j]=top>>16;paint[j+1]=top>>8&255;paint[j+2]=top&255
      }
    }
  })
  pane(g,x,3.821,z+.008,w-.1,t-3.846,0x677982,4)
  g.box(x,3.732,z+.056,w,.113,.134,iron,0,5)
  g.box(x,sill,z+.058,w,.119,.129,iron,0,5)
  g.box(x,sill,z+.064,.111,t-sill,.126,iron,0,5)
  for(const s of sign){
    const post=x+s*(w*.5+.157)
    g.box(post,sill,.046,.31,t-sill,.214,mould,0,8)
    g.box(x+s*(w*.5-.049),sill,z+.038,.104,t-sill,.143,fold,0,5)
    g.box(x+s*.994,sill,z+.042,.128,t-sill,.144,fold,0,5)
    g.detail(()=>{
      const side=x+s*1.335
      pane(g,side,2.408,z+.1,.594,.096,iron,5)
      pane(g,side,1.208,z+.019,.482,1.134,0x304652,7)
      pane(g,x+.512*s,1.154,z+.024,.853,.165,0x2a383e,10)
      for(const y of [1.818,2.919]){
        g.beam([x+s*.106,y,z+.047],[x+s*.106,y,z+.243],.027,brass,6,3)
        g.beam([x+s*.106,y,z+.021],[x+s*.106,y,z+.082],.051,iron,7,3)
      }
      g.beam([x+s*.106,1.764,z+.221],[x+s*.106,2.964,z+.221],.032,brass,8,3)
      for(const yy of [1.756,2.929])g.cyl(x+s*.106,yy,z+.221,.042,.042,.039,chalk,8,3)
      // Rounded haunches over the sidelights join the lintel and jamb.
      const corner=[x+s*(w*.5+.008),t+.011,.135]
      const p=j=>[corner[0]+s*(.276*cos(j*quarter/6)-.434),t-.407+.276*sin(j*quarter/6),.135]
      const lip=[pad(corner,0,-.418,0),...Array.from({length:7},(_,i)=>p(i)),pad(corner,-s*.434,0,0)]
      for(let j=0;j<8;j++){
        const a=lip[j],b=lip[j+1]
        g.tri(corner,a,b,honey,8)
        g.quad(a,b,pad(b,0,0,-.398),pad(a,0,0,-.398),ash,8)
      }
      candle(g,x+s*sconce,.112,3.414)
      g.fine(()=>{
        const center=x+s*sconce
        band(g,center,3.196,-.005,.216,.211,.137,0x513b2c,.043,3)
        for(const a of sign){
          g.cyl(center+a*.167,3.36,.38,.09,.084,.064,brass,8,3)
          g.cyl(center+a*.167,3.723,.38,.062,.034,.066,0x6c5234,8,3)
        }
      })
    })
  }
  band(g,x,t,-.034,3.989,.323,.247,mould)
  band(g,x,t+.317,-.033,4.015,.26,.229,honey)
  band(g,x,t+.57,-.025,4.042,.126,.288,shell)
  // Five pairs of limestone scrolls face each other across a shadowed inset.
  // The arch above has three radial muntins, no inner concentric crossbar.
  pane(g,x,5.49,.047,3.794,.913,ash,8)
  pane(g,x,5.528,.058,3.443,.811,0x624734,5)
  g.detail(()=>westScrollwork(g,x,5.922,.191,3.417))
  // Return the sill to the glass plane so steep views cannot see below it.
  band(g,x,6.324,-.313,3.761,.089,.523,honey)
  head(g,holes,x,headY,r,low,1,[0x879ea4,0xa9c9d7,0x9dbed0,0x7599a9,0x668183])
  g.fine(()=>{
    burntHeaders(g,x)
    for(let i=0;i<18;i++){
      const v=(i+.5)*PI/18
      const line=radius=>[x+radius*cos(v),headY+radius*sin(v)]
      plank(g,...line(r+.187),...line(r+.362),.159,.014,ash,8)
    }
  })
  for(const s of sign){
    g.box(x+1.905*s,1.487,.023,.261,5.644,.187,mould,0,8)
    g.detail(()=>band(g,x+s*1.937,1.081,.021,.236,5.286,.136,honey,.019))
  }
  // One long ledge shared by three thin lights on the top storey.
  row(3,1.512,(u,i)=>window(g,holes,x+u,10.131,1.236,2.626,4,false,i===2))
  band(g,x,9.939,-.029,5.222,.193,.442,honey)
  g.detail(()=>{
    band(g,x,9.875,-.027,5.088,.083,.348,ash)
    band(g,x,10.045,-.034,5.294,.086,.496,shell,.021)
    row(4,1.475,u=>bracket(g,x+u,9.501,.022))
  })
}
function plazaSteps(g){
  const len=steps(g,9.614,1.043,6,1.053,.389)
  for(const s of sign){
    const x=s*5.049
    g.box(x,.045,len*.5,.477,1.183,len+.091,ash,0,8)
    g.box(x,1.204,len*.5,.537,.143,len+.159,honey,0,8)
    g.detail(()=>{
      for(let j=0;j<4;j++){
        const d=len/4
        g.box(x,1.341,d*(j+.5),.55,.036,d-.013,tint(shell,-g.rand()*.147),0,8)
      }
      band(g,x,1.182,len*.5+.016,.579,.128,len*.5+.144,shell,.028)
      // Return the low stone bed along the landing. Leave the passage
      // and the service lane between the landing and grass unobstructed.
      const planter=x+1.83*s,d=1.827,w=3.186
      g.box(planter,.023,d*.5,w,.183,d,0x685341,0,26)
      g.box(planter,.025,d,w,.309,.18,ash,0,8)
      g.box(x+3.422*s,.032,d*.5,.19,.318,d,honey,0,8)
      row(4,w*.25,u=>g.box(planter+u,.318,d,w*.25-.008,.083,.247,shell,0,8))
      g.box(x+3.422*s,.321,d*.5,.239,.087,d+.246,shell,0,8)
    })
  }
  pavement(g,11.184,6.251)
}
function wingWall(g,w,n,plaza=false){
  const holes=[]
  if(plaza){
    overhang(g,w,W,4.128,west)
    plazaWindows(g,holes)
    plazaEntry(g,holes)
  }else{
    overhang(g,w,W)
    const spacing=(w-1.682)/n
    row(n,spacing,x=>pair(g,holes,x,W,3))
  }
  cut(g,w,-.125,W-.02,holes)
  g.detail(()=>{
    for(const s of sign){
      const x=s*(w*.5-.703)
      g.cyl(x,.107,.164,.087,.084,W-.521,clay,8,3)
      for(let j=0;j<4;j++)g.cyl(x,.57+j*3.87,.164,.117,.117,.102,zinc,8,3)
      g.beam([x,.162,.168],[x,.064,.584],.093,zinc,8,3)
    }
  })
}
function wingNorth(g,w){
  const holes=[]
  overhang(g,w,W)
  // A broad lower workshop across the north end, including the tall
  // round-headed middle light. Its low coping reads below the hip eave.
  for(const s of sign)window(g,holes,5.818*s,10.691,2.319,2.113,2,false,true)
  window(g,holes,0,10.703,3.481,2.151,2,false,false)
  cut(g,w,-.125,W-.016,holes)
  g.frame(0,.514,0,()=>{
    const lower=[]
    head(g,lower,0,7.271,1.563,4.331,2)
    for(const s of sign){
      window(g,lower,3.708*s,4.734,1.073,3.272,1,false,false)
      pane(g,s*6.027,2.106,.025,.911,.313,blue,7)
      g.detail(()=>row(3,.085,j=>pane(g,s*6.027,2.256+j,.046,.928,.028,clay,8)))
      const x=s*7.778
      g.quad([x,.05,0],[x,.05,-.531],[x,10.349,-.531],[x,10.349,0],brick,1)
    }
    cut(g,15.556,-.116,10.449,lower)
    band(g,0,-.063,-.041,15.556,1.594,.133,ash)
    band(g,0,1.494,-.034,15.574,.213,.223,honey)
    band(g,0,9.592,-.056,15.675,.655,.292,ash)
    band(g,0,10.224,-.537,15.815,.191,.841,honey)
    g.detail(()=>{
      band(g,0,3.954,-.031,3.88,.323,.375,honey)
      band(g,0,9.417,-.035,15.592,.159,.246,clay)
      band(g,0,10.431,-.558,15.835,.082,.898,shell,.027)
    })
  })
}

// Each valley is a lower tray with grouped condensers, behind a waist-high
// parapet. Pitched covers on either side overlap its long edges only.
function tray(g,p,q,u,v){
  const r=[[p,q,u,v]]
  g.extrude(r,-.076,W+.008,wall,1,clay,9)
  orbit(g,p,q,w=>{
    band(g,0,.036,-.025,w,1.63,.165,ash)
    band(g,0,W-.762,-.025,w,.638,.234,honey)
    band(g,0,W-.121,-.021,w,.184,.325,shell)
    pane(g,0,2.362,.028,w*.438,2.362,blue,7)
    pane(g,0,6.681,.031,w*.438,2.326,glass[0],7)
  })
  orbit(g,u,v,w=>{
    band(g,0,.044,-.023,w,1.628,.164,ash)
    band(g,0,W-.732,-.038,w,.547,.184,honey)
    band(g,0,W-.181,-.036,w,.193,.267,shell)
  })
  g.detail(()=>{
    const [x,z]=p.map((t,i)=>(t+q[i]+u[i]+v[i])*.25)
    g.frame(x,z,.01,()=>{
      g.box(0,W-.061,0,2.329,.186,21.852,zinc,0,3)
      g.fine(()=>{
        for(const side of sign){
          g.beam([side*.992,W+.196,-10.428],[side*.992,W+.196,10.128],.074,0x9e927e,6,3)
          row(8,2.488,v=>g.beam([side*.836,W+.272,v],[side*.992,W+.195,v],.096,zinc,6,3))
        }
      })
      row(8,2.488,v=>{
        g.box(0,W+.094,v,1.717,.923,1.796,0xaca89a,0,3)
        g.box(0,W+.991,v,1.815,.081,1.86,0xc5c2ae,0,3)
        g.cyl(0,W+1.072,v,.673,.673,.054,blue,10,3)
        for(let i=0;i<3;i++){
          const t=i*circle/3+g.rand()*.192
          g.flat(.344*cos(t),W+1.165,v+.344*sin(t),.524,.169,ash,.213+t,3)
        }
        g.fine(()=>{
          g.cyl(0,W+1.128,v,.147,.149,.034,zinc,7,3)
          for(const s of sign){
            pane(g,0,W+.216,v+s*.902,1.392,.592,zinc,3)
            row(5,.122,y=>pane(g,0,W+.512+y,v+s*.914,1.369,.048,0xb1ad9f,3))
          }
        })
      })
    })
  })
}
function cover(g,x,z,h,a,w,d,rise,seed){
  const rnd=random(seed*492719)
  const X=w*.5,Z=d*.5,R=X-Z,dy=rise/Z
  g.frame(x,z,a,()=>{
    g.box(0,h-.295,0,w-.178,.254,d-.178,ash,0,8)
    g.box(0,h-.104,0,w,.163,d,honey,0,8)
    g.box(0,h-.057,0,w+.16,.124,d+.16,zinc,0,3)
    const spine=[[-R,h+rise+.097,0],[R,h+rise+.097,0]]
    g.beam(...spine,.258,zinc,7,8)
    for(const s of sign){
      for(const t of sign){
        const start=[s*X,h+.104,t*Z],end=[s*R,h+rise+.112,0]
        g.beam(start,end,.202,zinc,7,8)
        // A dark stringer with short pale caps crossing every change in pitch.
        g.detail(()=>{
          const n=ceil(Z/.69)
          for(let i=0;i<n;i++){
            const p=(f,h)=>start.map((v,j)=>v+(end[j]-v)*f+(j===1?h:0))
            g.beam(p(i/n,.056),p((i+.988)/n,.084),.205,tint(0x7b7975,.17*rnd()-.064),6,8)
          }
          g.beam(pad(start,0,.003,0),pad(start,.19*s,.088,.19*t),.208,0x77736d,8,8)
        })
      }
    }
    g.detail(()=>{
      const n=round((w-d)/.686)
      row(n,(w-d)/n,xx=>{
        g.beam([xx-(w-d)/n*.514,h+rise+.194,.0],[xx+(w-d)/n*.496,h+rise+.178,0],.245,tint(0x85817a,.205*rnd()-.076),7,8)
      })
      for(const s of sign){
        g.cyl(s*R,h+rise+.164,0,.237,.163,.313,zinc,8,8)
        const count=round(w/1.992)
        row(count,w/count,u=>g.box(u,h-.196,Z*s,.032,.164,.093,ash,0,8))
        row(round(d/1.983),d/round(d/1.983),u=>g.box(X*s,h-.195,u,.086,.158,.034,ash,0,8))
      }
    })
    // The under-skin takes over at map scale. A continuous backing remains
    // under the laid slate to close the narrow joints along the hips.
    for(const [a,k,j] of [[0,X,Z],[PI,X,Z],[quarter,Z,X],[-quarter,Z,X]]){
      g.frame(0,0,a,()=>{
        const p=[-k,h+.038,j],q=[k,h+.038,j],r=[k-Z,h+rise+.038,j-Z],s=[-k+Z,h+rise+.038,j-Z]
        if(k===Z)g.tri(p,q,r,0x777877,2)
        else g.quad(p,q,r,s,0x747576,2)
        layer(g,144,()=>slates(g,k,j,Z,h,dy,rnd))
      })
    }
  })
}
function pad(p,x,y,z){return [p[0]+x,p[1]+y,p[2]+z]}
function slates(g,k,j,l,h,dy,rnd){
  const tile=.632,rows=ceil(l/.686),step=l/rows
  const base=g.buf.get('solid',g.useDetail),finish=g.buf.get('solid','fine'),offset=rnd()*12
  let m=base
  function point(x,y,z,dx,c){
    const i=m.pos.length/3,s=127/hypot(1,dy,dx)
    m.pos.push(g.x+g.c*x-g.s*z,y,g.z+g.s*x+g.c*z)
    m.n.push(round((g.c*dx-g.s*dy)*s),round(s),round((g.s*dx+g.c*dy)*s))
    m.paint.push(c>>16,c>>8&255,c&255,9)
    return i
  }
  for(let r=0;r<rows;r++){
    const v=r*step,half=k-v-.007,inside=half-step+.029
    const n=round(2*half/tile)
    if(n<1)continue
    const period=(2*half)/n,width=period
    const wind=Math.sin(v*.738+offset)
    for(let i=0;i<n;i++){
      const x=(i-.5*n+.5)*period
      // Gently grouped repairs and kiln colour changes are visible even
      // before the viewer can pick out individual overlaps.
      const mood=.411*sin(x*.439+v*.313+offset)+.35*sin(x*.188-v*.691+wind)+.196*wind
      const mottle=.418*sin(x*.513-v*.279+offset)+.52*cos(v*.788+x*.696)+.31*rnd()
      const moss=(r<2||k-Math.abs(x)<v+1.84)&&mottle>.598
      const c=tint(color(0x687384,moss?0x868066:0x917d70,.442+.456*mood+.066*mottle),rnd()*.147-.074+.061*mood)
      const y=h+v*dy+.151+rnd()*.011,y1=y+step*dy-.029
      const z=j-v+.028+.016*sin(offset+x*3.4+v),z1=z-step-.041
      const a=x-width*.5,b=x+width*.5,u=max(a,-inside),t=min(b,inside)
      if(t<=u)continue
      // Keep neighbouring corners on the same plane at the coarse level.
      // Thin gaps under the faces sparkle in motion on a single-sample buffer.
      m=base
      const heel=h+v*dy+.076,toe=heel+step*dy
      const lower=tint(c,-.077),shadow=tint(c,-.148)
      const e=point(a,heel,j-v,-.047,shadow)
      point(b,heel,j-v,.099,lower)
      point(t,toe,j-v-step,.093,tint(c,.046))
      point(u,toe,j-v-step,-.064,c)
      m.idx.push(e,e+1,e+2,e,e+2,e+3)
      m=finish
      const top=.013+rnd()*.017
      const q=point(a,y,z,-.131,c)
      point(x,y+top,z,.023,c)
      point(b,y-.002,z,.092,c)
      point(u,y1,z1,-.094,lower)
      point((u+t)*.5,y1+top,z1,.019,c)
      point(t,y1,z1,.112,lower)
      m.idx.push(q,q+1,q+4,q,q+4,q+3,q+1,q+2,q+5,q+1,q+5,q+4)
    }
  }
}
function house(g){
  orbit(g,X,Y,w=>front(g,w))
  orbit(g,V,U,w=>back(g,w))
  for(const [p,q] of [[U,X],[Y,V]]){
    orbit(g,p,q,w=>{
      pane(g,0,.058,0,w,H-.181,wall,1)
      overhang(g,w,H)
      g.detail(()=>row(5,4.714,x=>{
        pane(g,x,15.392,.027,1.614,1.662,blue,7)
        band(g,x,15.236,-.037,1.883,.161,.228,honey)
        pane(g,x,15.392,.048,.082,1.659,fold,5)
        pane(g,x,16.47,.049,1.616,.091,fold,5)
      }))
    })
  }
  tray(g,D,X,U,[-32.79,-32.303])
  tray(g,Y,E,[31.991,-31.765],V)
  orbit(g,A,B,w=>wingEnd(g,w,-1))
  orbit(g,F,G,w=>wingEnd(g,w,1))
  orbit(g,J,A,w=>wingWall(g,w,9,true))
  orbit(g,G,I,w=>wingWall(g,w,9))
  for(const [p,q] of [[B,D],[E,F]])orbit(g,p,q,w=>wingWall(g,w,5))
  for(const [p,q] of [[D,[-32.79,-32.303]],[[31.991,-31.765],E]])orbit(g,p,q,w=>pane(g,0,.061,-.063,w,W-.14,brick,1))
  orbit(g,[-32.79,-32.303],J,w=>wingNorth(g,w))
  orbit(g,I,[31.991,-31.765],w=>wingNorth(g,w))
  cover(g,-.359,-18.194,H,.0092,60.427,29.636,4.594,381)
  cover(g,-43.508,.037,W,quarter+.005,66.928,23.331,3.994,701)
  cover(g,42.37,-.092,W,quarter+.0168,65.462,23.158,3.993,94)
}

// Broad south steps have a thinned lip and two pink granite lamp plinths.
// Keep the ramp to the east, beyond the plinth but clear of the bike stands.
function steps(g,width,base,count,landing,tread){
  const run=count*tread,rise=(base-.105)/count
  g.box(0,.045,landing*.5-.082,width+.092,base-.046,landing+.243,ash,0,8)
  g.box(0,base-.106,landing*.5,width+.095,.112,landing+.089,shell,0,8)
  for(let j=0;j<count;j++){
    const y=base-(j+1)*rise,z=landing+tread*(j+.5),w=width+.006*j
    g.box(0,.008,z,w,y-.008,tread,tint(honey,.04*g.rand()),0,8)
    g.detail(()=>{
      const n=round(w/1.69)
      row(n,w/n,x=>band(g,x,y-.089,z-tread*.5,w/n-.011,.093,tread+.04,tint(shell,.119*g.rand()-.125),.017))
    })
  }
  g.detail(()=>{
    const n=round(width/1.261)
    row(n,width/n,x=>g.flat(x,base+.011,landing*.5,width/n-.015,landing-.054,tint(shell,-g.rand()*.107),0,8))
  })
  return run+landing
}
function blossom(g,x,z){
  g.box(x,.022,z,1.31,.654,1.66,ash,0,8)
  g.box(x,.659,z,1.27,.571,1.61,0xc48d73,0,8)
  g.box(x,1.215,z,1.39,.115,1.713,shell,0,8)
  g.box(x,1.328,z,.608,1.637,.608,honey,0,8)
  g.box(x,2.959,z,.74,.195,.74,shell,0,8)
  g.cyl(x,3.129,z,.136,.088,.483,iron,7,3)
  g.detail(()=>{
    for(const s of sign)for(const t of sign)
      g.box(x+s*.252,1.376,z+t*.25,.109,1.479,.117,shell,0,8)
    for(const y of [1.375,2.785,3.149])g.box(x,y,z,.723,.092,.718,shell,0,8)
  })
  for(let j=0;j<5;j++){
    const a=j*quarter+.461,dx=j<4?.433*cos(a):0,dz=j<4?.433*sin(a):0
    const y=j<4?3.546:3.823
    if(j<4)g.detail(()=>{
      g.beam([x,3.291,z],[x+.353*dx,3.247,z+.353*dz],.036,iron,7,3)
      g.beam([x+.353*dx,3.247,z+.353*dz],[x+dx,3.32,z+dz],.036,iron,7,3)
      g.beam([x+dx,3.314,z+dz],[x+dx,y,z+dz],.032,iron,7,3)
    })
    g.cyl(x+dx,y-.118,z+dz,.047,.118,.133,iron,7,3)
    g.cyl(x+dx,y,z+dz,.095,.164,.167,0xffe6a8,8,6)
    g.cyl(x+dx,y+.167,z+dz,.164,.037,.201,0xffe8a5,8,6)
    g.detail(()=>{
      const petal=(a,r,h)=>[x+dx+r*cos(a),y+h,z+dz+r*sin(a)]
      for(let i=0;i<7;i++){
        const a=i*circle/7
        const b=petal(a,.136,.038),m=petal(a,.19,.198),tip=petal(a,.089,.364)
        for(const s of sign){
          const q=petal(a+s*.404,.173,.178),e=petal(a+s*.352,.138,.285)
          g.tri(b,m,q,0xfddb8f,6)
          g.tri(m,e,q,0xffe6a4,6)
          g.tri(m,tip,e,0xffebb1,6)
        }
      }
    })
  }
}
function approach(g){
  orbit(g,J,A,()=>g.frame(west,0,0,()=>plazaSteps(g)))
  orbit(g,X,Y,()=>{
    steps(g,14.174,.853,5,1.958,.41)
    for(const s of sign)blossom(g,7.721*s,2.746)
    pavement(g,25.416,13.41)
    g.detail(()=>{
      g.flat(14.934,.108,2.509,4.494,4.988,0xb5aa98,0,13)
      row(5,.892,(x,i)=>row(6,.829,z=>g.flat(x,.129,z,.874,.81,
        tint(0xbcae96,.058*cos(13.722*x+.482*z)),0,13),2.507),14.945)
    })
    g.detail(()=>{
      g.quad([8.404,.849,1.448],[10.265,.849,1.448],[10.265,.131,6.074],[8.404,.131,6.074],ash,8)
      g.box(9.335,.006,.698,1.861,.844,1.514,ash,0,8)
      for(const x of [8.404,10.265]){
        g.quad([x,.855,1.448],[x,.124,6.074],[x,.068,6.074],[x,.069,1.448],ash,8)
        for(const y of [.375,.923]){
          g.beam([x,y+.852,.096],[x,y+.852,1.448],.041,zinc,7,3)
          g.beam([x,y+.852,1.448],[x,y+.139,6.062],.041,zinc,7,3)
        }
        for(let j=0;j<4;j++){
          const y=.853-.239*j,z=1.448+1.536*j
          g.cyl(x,y-.104,z,.039,.039,1.023,zinc,7,3)
        }
      }
    })
  })
  orbit(g,V,U,()=>{
    const len=steps(g,9.144,.833,5,1.365,.397)
    for(const s of sign){
      g.box(s*4.733,.024,len*.5,.517,1.036,len,ash,0,8)
      g.box(s*4.733,1.031,len*.5,.577,.134,len+.076,honey,0,8)
    }
    pavement(g,11.36,12.71)
  })
  for(const [p,q] of [[A,B],[F,G]])orbit(g,p,q,()=>{
    steps(g,3.674,.584,3,.581,.316)
    standard(g,p===A?-2.306:2.312,.869)
  })
}
export function hydraulics(add,signs,u){
  const groups=new Map()
  const layers={signs,get(type,detail){
    if(!groups.has(detail))groups.set(detail,new Collection(signs))
    return groups.get(detail).get(type,false)
  }}
  const g=new Builder(layers,site)
  house(g)
  approach(g)
  bicycles(g,add)
  gardens(g,add,u)
  for(const [d,b] of groups)b.emit((geometry,kind)=>add(geometry,kind,d))
  return {title:'新水利馆',note:'南院三连拱下有石花与五头花灯。西门对着礼堂前的广场，放射拱窗下是一排卷草纹。两侧三层翼楼较中段低一层。',confidence:'photo'}
}

// Side doors are plain and smaller. The glass globe hangs from the bend.
function standard(g,x,z){
  g.cyl(x,.046,z,.145,.103,.389,iron,8,3)
  g.cyl(x,.403,z,.071,.049,3.119,iron,8,3)
  g.detail(()=>{
    const p=a=>[x,3.514+.395*sin(a),z+.385-.385*cos(a)]
    for(let j=0;j<9;j++)g.beam(p(j*PI/9),p((j+1)*PI/9),.046,iron,6,3)
    g.cyl(x,3.343,z+.77,.191,.084,.135,iron,7,3)
    for(const h of [.405,2.999,3.432])g.cyl(x,h,z,.086,.086,.072,iron,8,3)
  })
  g.cyl(x,3.018,z+.77,.126,.209,.168,0xffe6ad,9,6)
  g.cyl(x,3.186,z+.77,.209,.127,.158,0xffdea6,9,6)
}
function curtains(g,x,y,z,w,h,bright,door=false){
  const rng=random(Math.abs(31979*(g.x+x)+791485*(g.z+y)))
  const mode=rng()
  if(mode<.215&&!door)return
  const c=bright?0xb69367:color(0xb4c0b7,0x97a6b2,rng())
  const thick=rng()*.213+.057
  const top=y+h-.078,depth=z+.008
  if(mode<.481&&!door){
    const drop=.176+rng()*.38
    pane(g,x,top-drop*h,depth,w-.07,drop*h,c,10)
    pane(g,x,top-drop*h,depth+.005,w-.07,.062,ash,8)
    return
  }
  for(const s of sign){
    if(mode>.79&&s===1&&!door)continue
    const t=rng()*.095+thick
    const start=x+s*(w*.5-.053)
    const w1=w*t,extend=door?.75:1.114
    const lower=y+.234+(rng()*.087)*h
    const edge=(k,r)=>[start-s*w1*k*(r?extend:1),r?top:lower+.034*sin(k*12),depth]
    g.quad(edge(0,0),edge(1,0),edge(1,1),edge(0,1),c,10)
    g.fine(()=>{
      const count=door?4:2
      for(let i=0;i<count;i++){
        const u=(i+.419)/count
        const a=edge(u,0),b=edge(u,1),p=edge(u+.147/count,0),q=edge(u+.147/count,1)
        g.quad(pad(a,0,0,.008),pad(p,0,0,.008),pad(q,0,0,.008),pad(b,0,0,.008),tint(c,-.191),10)
      }
    })
  }
}

// Low broad paving at both entrances. Course joints are staggered across
// the landing. Drain covers break up the edge at the bottom of the steps.
function pavement(g,w,d){
  g.flat(0,.102,d*.5,w,d,0xb6a592,0,13)
  layer(g,144,()=>{
    const rng=random(31314*round(w)),n=ceil(d/.759),a=d/n,m=round((w-.638)/1.086),b=(w-.638)/m
    for(let r=0;r<n;r++){
      const z=r*a
      const offset=r%2*.5
      for(let j=0;j<m+offset;j++){
        const l=max(-m*.5,j-offset-m*.5)*b
        const u=min(m*.5,j+1-offset-m*.5)*b
        const wear=sin(l*.565+z*.272)*.54+cos(l*.463-z*.572)*.411
        const c=tint(0xcebca3,(rng()-.5)*.14+.073*wear)
        g.flat((l+u)*.5,.121,z+a*.5,u-l,a,c,0,13)
        const seam=tint(c,-.136-.056*rng())
        g.flat(l+.014,.123,z+a*.5,.028,a,seam,0,13)
        g.flat((l+u)*.5,.124,z+.015,u-l,.03,seam,0,13)
      }
      for(const s of sign)g.flat(s*(w*.5-.16),.135,z+a*.5,.306,a-.021,tint(0xa48e76,.095*rng()),0,8)
    }
    for(const s of sign){
      const x=s*(w*.5-1.935),z=min(6.473,d-.493)
      g.flat(x,.15,z,.693,.484,clay,0,3)
      g.flat(x,.157,z,.612,.39,iron,0,3)
      row(6,.091,v=>g.flat(x+v,.164,z,.043,.361,0x806f59,0,3))
    }
  })
}
// Wheels get a continuous dark tyre, a second pale rim and a handful of
// spokes. The seat and handlebar sit at different heights and orientations.
function cycle(g,c,basket){
  const tube=(p,q,r=.031,color=c)=>g.beam(p,q,r,color,5,3)
  for(const s of sign){
    const a=(t,r,d=0)=>[s*.577+r*cos(t),.352+r*sin(t),d]
    const n=17
    for(let j=0;j<n;j++){
      const t=j*circle/n,u=(j+1)*circle/n
      g.quad(a(t,.351),a(t,.299),a(u,.299),a(u,.351),0x352e2e,3)
      g.quad(a(t,.351,-.029),a(t,.351,.032),a(u,.351,.032),a(u,.351,-.029),iron,3)
      g.quad(a(t,.313,.008),a(t,.277,.008),a(u,.277,.008),a(u,.313,.008),0xb9bcb3,3)
      if(j%3===0)plank(g,s*.577,.352,a(t,.303)[0],a(t,.303)[1],0,.018,ash,3)
    }
    g.beam(a(0,0,-.05),a(0,0,.055),.041,shell,6,3)
  }
  const A=[-.577,.352,0],B=[-.232,.77,0],C=[-.085,.313,0],D=[.401,.786,0],E=[.577,.352,0]
  for(const [p,q] of [[A,B],[B,C],[A,C],[C,D],[D,E]])tube(p,q)
  tube(B,[.227,basket?.44:.788,0],.033)
  tube([.227,basket?.44:.788,0],D,.033)
  tube(B,[-.258,.872,0],.024,iron)
  tube(D,[.348,.987,0],.032,zinc)
  g.box(-.264,.852,0,.312,.077,.171,fold,0,5)
  g.box(-.274,.913,0,.229,.028,.113,iron,0,5)
  tube([.348,.983,-.248],[.348,.983,.248],.021,zinc)
  for(const s of sign)tube([.348,.982,s*.231],[.263,.964,s*.296],.033,iron)
  if(basket){
    g.box(.567,.743,0,.284,.18,.295,0x685342,0,5)
    g.box(.567,.923,0,.311,.032,.319,honey,0,5)
    g.flat(.567,.958,0,.231,.268,iron,0,5)
  }
  g.box(-.568,.729,0,.399,.034,.158,zinc,0,3)
  tube([-.614,.726,0],A,.018,zinc)
  tube(C,[.132,.018,-.139],.023,iron)
  g.beam([-.086,.313,-.048],[-.086,.313,.082],.096,zinc,9,3)
  g.box(-.721,.682,0,.073,.077,.093,0xee5235,0,3)
}
function bicycles(g,add){
  const colors=[0xd88945,0x47a3ae,0xadb6b2],batches=[[],[],[]],rnd=random(912382)
  orbit(g,X,Y,()=>{
    for(let i=0;i<7;i++){
      const x=11.372+i*.843
      const [u,y,v]=g.p([x,.124,2.61+rnd()*.485])
      batches[i%3].push([u,v,g.a+quarter-.316+rnd()*.187,.969+rnd()*.084,y])
    }
    for(const i of [0,1,2]){
      const [u,y,v]=g.p([-11.634+i*.852,.125,1.62+rnd()*.697])
      batches[(i+1)%3].push([u,v,g.a+quarter+.162+rnd()*.126,.934+rnd()*.109,y])
    }
    g.detail(()=>{
      for(const x of [10.874,16.998,-12.356,-9.287]){
        g.cyl(x,.131,3.799,.102,.074,.622,0xb15138,8,3)
        g.cyl(x,.493,3.799,.098,.09,.084,shell,8,3)
        g.cyl(x,.719,3.799,.084,.077,.047,honey,8,3)
      }
    })
  })
  colors.forEach((c,i)=>{
    const buf=new Collection()
    cycle(new Builder(buf),c,i!==1)
    buf.emit(t=>add(t,'solid',124,null,null,batches[i]))
  })
}

// The round clipped shrubs in the forecourt have a dense evergreen core.
// Short grouped twigs sit around it instead of hundreds of disconnected leaves.
function topiary(add,sites,u){
  if(!sites.length)return
  const rng=random(219253)
  const geo=new T.SphereGeometry(1,7,5),pos=geo.attributes.position,normal=geo.attributes.normal
  const touch=[],paint=[]
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),k=(y+1)*.5
    pos.setXYZ(i,x*.826,.734+y*.644,z*.826)
    const c=color(0x35583a,0x76a851,k)
    paint.push(c>>16,c>>8&255,c&255,29)
    touch.push(103+134*k,51+195*k,31,149)
    normal.setXYZ(i,x,y,z)
  }
  geo.setAttribute('paint',new T.Uint8BufferAttribute(paint,4,true))
  geo.setAttribute('touch',new T.Uint8BufferAttribute(touch,4,true))
  geo.computeBoundingSphere()
  add(geo,'sprout',226,null,null,sites)
  if(!u?.sprigs?.value)return
  const leaf=new T.BufferGeometry(),a=[],n=[],tone=[],attrs=[],stamp=[],shoot=[],ix=[]
  const count=108
  for(let j=0;j<count;j++){
    const f=(j<27?j+rng():(j-27+rng())/3)/27,h=-.816+1.816*f,t=2.39996323*j+.241*rng(),r=Math.sqrt(1-h*h)
    const x=r*cos(t),z=r*sin(t),rad=.809+.116*rng(),len=.211+.218*rng(),width=.776*len
    const hue=.314*rng()+.67*f,form=4+floor(rng()*12)
    const c=color(0x325947,0x78aa4d,hue),base=a.length/3
    const mag=hypot(x,h+.324,z)
    for(const [s,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      a.push(x*rad,.736+h*rad*.782,z*rad)
      n.push(round(x*127),round(h*127),round(z*127))
      shoot.push(x/mag,(h+.324)/mag,z/mag)
      stamp.push(s*width,b*len,(form%4+.5+s*.48)/4,(floor(form/4)+.5-b*.48)/4)
      tone.push(c>>16,c>>8&255,c&255,29)
      attrs.push(76+146*hue,62+169*f,65+165*hue,133+98*hue)
    }
    ix.push(base,base+1,base+2,base,base+2,base+3)
  }
  leaf.setIndex(ix)
  leaf.setAttribute('position',new T.Float32BufferAttribute(a,3))
  leaf.setAttribute('paint',new T.Uint8BufferAttribute(tone,4,true))
  leaf.setAttribute('normal',new T.Int8BufferAttribute(n,3,true))
  leaf.setAttribute('shoot',new T.Float32BufferAttribute(shoot,3))
  leaf.setAttribute('stamp',new T.Float32BufferAttribute(stamp,4))
  leaf.setAttribute('touch',new T.Uint8BufferAttribute(attrs,4,true))
  leaf.computeBoundingSphere()
  leaf.boundingSphere.radius+=.579
  const basic=leaf.clone()
  basic.setDrawRange(0,6*27)
  leaf.setDrawRange(6*27,6*(count-27))
  add(basic,'bough',101,null,null,sites)
  add(leaf,'bough','near',null,null,sites)
}
function border(add,sites,col){
  const pos=[],normal=[],tint=[],touch=[],ix=[],rng=random(col)
  const put=(p,n,c,k,a,h,s,hue)=>{
    const m=127/hypot(...n)
    pos.push(...p)
    normal.push(...n.map(t=>round(t*m)))
    tint.push(c>>16,c>>8&255,c&255,k)
    touch.push(a,h,s,hue)
    return pos.length/3-1
  }
  const j=2.39996323
  for(let i=0;i<24;i++){
    const a=i*j,l=.213+rng()*.326,h=.107+rng()*.254,q=.045+rng()*.062,x=cos(a),z=sin(a)
    const c=color(0x50814b,0xb7c960,rng()),s=rng()*244,u=rng()*215
    const start=put([0,-.038,0],[x,.364,z],0x466434,28,108,34,s,u)
    put([x*l*.523+z*q,h*.824,z*l*.523-x*q],[x,.864,z],c,28,182,165,s,u)
    put([x*l,h*(.798+rng()*.316),z*l],[x,1.165,z],c,28,237,208,s,u)
    put([x*l*.582-z*q,h*.721,z*l*.582+x*q],[x,.863,z],c,28,168,156,s,u)
    ix.push(start,start+1,start+2,start,start+2,start+3)
  }
  for(let i=0;i<5;i++){
    const a=i*j,w=.117+.19*rng(),x=w*cos(a),z=w*sin(a),h=.323+.266*rng(),s=122+130*rng(),u=67+127*rng()
    const m=put([0,0,0],[.23,.837,.109],0x649044,30,161,176,s,u)
    put([x-.017,h,z-.011],[.011,1,.161],0x91af50,30,233,199,s,u)
    put([x+.014,h,z+.013],[.12,1,.123],0x92aa51,30,235,199,s,u)
    ix.push(m,m+1,m+2)
    for(let t=0;t<5;t++){
      const v=circle*t/5+.217*i,dx=cos(v),dz=sin(v),r=.077+.039*rng()
      const c=color(col,0xffedde,rng()*.365),n=[dx*.443,.857,dz*.431]
      const first=put([x,h,z],n,0xfbb55d,30,233,248,s,u)
      put([x+dx*r+dz*r*.583,h+.039,z+dz*r-dx*r*.583],n,c,30,243,229,s,u)
      put([x+dx*r*1.13,h+.087,z+dz*r*1.13],n,c,30,235,253,s,u)
      put([x+dx*r-dz*r*.572,h+.049,z+dz*r+dx*r*.572],n,c,30,231,225,s,u)
      ix.push(first,first+1,first+2,first,first+2,first+3)
    }
  }
  const m=new T.BufferGeometry()
  m.setIndex(ix)
  m.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  m.setAttribute('normal',new T.Int8BufferAttribute(normal,3,true))
  m.setAttribute('paint',new T.Uint8BufferAttribute(tint,4,true))
  m.setAttribute('touch',new T.Uint8BufferAttribute(touch,4,true))
  m.computeBoundingSphere()
  add(m,'sprout',96,null,null,sites.filter((_,i)=>i%3===0))
  add(m,'sprout','near',null,null,sites.filter((_,i)=>i%3!==0))
}
function gardens(g,add,u){
  const box=[],light=[],rose=[],rng=random(852125)
  function plant(to,x,z,s,y=0){
    const [X,h,Z]=g.p([x,y,z])
    to.push([X,Z,g.a+rng()*circle,s,h])
  }
  function flowers(x,z,w,n,base=0){
    const color=rng()>.528
    for(let j=0;j<n;j++){
      const r=w*Math.sqrt(rng()),a=j*2.39996
      plant((rng()>.165)===color?light:rose,x+r*cos(a),z+r*sin(a),.557+.663*rng(),base)
    }
  }
  function island(x,z,r,y,s){
    g.detail(()=>{
      g.cyl(x,y-.047,z,r-.071,r-.071,.284,0x806143,15,26)
      const count=ceil(r*circle/.626)
      for(let j=0;j<count;j++){
        const a=j*circle/count,p=circle*r/count
        g.box(x+r*cos(a),y-.032,z+r*sin(a),p-.016,.314,.194,tint(ash,rng()*.114),quarter+a,8)
        g.box(x+r*cos(a),y+.23,z+r*sin(a),p-.005,.072,.251,tint(shell,-rng()*.112),quarter+a,8)
      }
    })
    plant(box,x,z,r*s,.145+y)
    for(let j=0;j<ceil(9.71*r);j++){
      const a=j*circle/ceil(9.71*r)
      plant(j%3===0?rose:light,x+.843*r*cos(a),z+.843*r*sin(a),.582+rng()*.429,y+.226)
    }
  }
  // Narrow pots stay behind the lamp standards and away from the doors.
  function crock(x,z,s,y){
    g.detail(()=>{
      const t=(a,b,p,q,c)=>g.cyl(x,y+a*s,z,p*s,q*s,(b-a)*s,c,11,8)
      t(0,.077,.221,.237,0xa46044)
      t(.076,.42,.198,.329,0xb76b4d)
      t(.397,.497,.352,.352,0xd89062)
      t(.497,.516,.326,.323,0x5c4c3e)
    })
    for(let i=0;i<4;i++){
      const a=i*quarter,x1=x+s*.116*cos(a),z1=z+s*.116*sin(a)
      plant(i===3?rose:light,x1,z1,(.563+rng()*.247)*s,y+.501*s)
    }
  }
  orbit(g,X,Y,()=>{
    for(const s of sign)crock(s*6.498,.567,.942,.861)
    island(-13.836,7.124,1.93,0,.734)
    island(14.122,7.209,1.897,0,.813)
    for(const s of sign){
      for(let j=0;j<9;j++)plant(box,s*(18.225+1.218*j),1.393+rng()*.463,.697+.432*rng())
      flowers(s*23.394,2.72,1.013,16)
      flowers(s*19.381,2.584,1.237,10)
      flowers(s*13.775,9.392,.746,7)
    }
  })
  orbit(g,V,U,()=>{
    for(const s of sign){
      crock(s*3.671,.717,.931,.845)
      for(let j=0;j<16;j++)plant(box,s*(7.471+j*1.353),1.546+rng()*.147,.795+rng()*.378)
      for(let j=0;j<5;j++)plant(box,s*(6.411+.194*rng()),2.546+j*1.136,.586+.294*rng())
      plant(box,s*8.161,4.198,1.588)
      flowers(s*6.834,7.784,1.201,18)
      flowers(s*10.805,2.895,.763,8)
    }
  })
  for(const [p,q] of [[J,A],[G,I],[B,D],[E,F]])orbit(g,p,q,w=>{
    const short=w<40
    const centers=short?[-12.982,3.724,12.594]:[-27.215,-18.725,-6.881,9.985]
    if(!short&&p!==J)centers.push(22.34)
    for(const x of centers){
      for(let i=0;i<4;i++)plant(box,x+i*.984,1.144+rng()*.231,.573+.491*rng())
      flowers(x+1.341,2.223,.764,6)
    }
  })
  orbit(g,J,A,()=>g.frame(west,0,0,()=>{
    for(const s of sign){
      for(let i=0;i<4;i++)plant(box,s*(5.961+i*.635),.675+rng()*.219,.611+rng()*.383,.175)
      flowers(s*6.347,1.34,.461,4,.205)
      flowers(s*7.653,1.311,.48,3,.205)
      flowers(s*6.123,2.742,.412,4)
      flowers(s*6.319,3.394,.374,3)
    }
  }))
  for(const [p,q] of [[A,B],[F,G]])orbit(g,p,q,()=>{
    for(const s of sign){
      for(let j=0;j<6;j++)plant(box,s*(3.782+.977*j),.59,.465+.094*rng())
      flowers(s*5.99,.76,.41,8)
    }
  })
  topiary(add,box,u)
  border(add,light,0xf6dd8d)
  border(add,rose,0xc28bd4)
}

// A few indoor pots behind the glass, clear of the moving casements.
function herbs(g,x,y,z){
  const rng=random(Math.abs((g.x+x)*46281+(g.z+y)*16771))
  const c=rng()<.36?0x759387:0xb6684d
  pane(g,x,y,z,.278,.228,c,8)
  pane(g,x,y+.174,z+.003,.327,.048,tint(c,.18),8)
  for(let i=0;i<7;i++){
    const s=i%2?1:-1
    const u=.289*s*rng(),v=.248+rng()*.239
    const p=[x,y+.219,z+.005],t=[x+u,y+v,z+.005]
    g.tri(p,[x+u*.64+.075,y+v-.102,z+.011],t,color(0x599244,0x9bae55,rng()),28)
    g.tri(p,[x+u*.64-.059,y+v-.052,z+.013],t,color(0x49734a,0x79ae57,rng()),28)
  }
}

