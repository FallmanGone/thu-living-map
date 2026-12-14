// Two small, low offices. The west court keeps white, two-light casements
// with a transom. To the east the wider openings have three timber lights
// and shallow red-brick hoods with tapered lintels.
import {block,face,reveal,flat,tint,blend,level,random,TAU,sin,cos,min,max,abs,round,ceil,BOTH,
  row,orb,lerp,vary,pick,lamp,white,bronze,STONE,IRON,WOOD,rect} from './gateKit.js'
import {downpipe} from './gateRoof.js'

const brass=0xc39957,dark=0x493f3a,soot=0x3a393c
export const west={
 cool:true, body:0x796964, mortar:0x968b80, russet:0x835b4e,
 brow:0x63514b, basis:0x76695f, course:0xbab1a5,
 glazing:0x465d67, trim:0xeee5d3, minor:0xbcb3a6, wood:0x6a5345,
 panels:0x705343, leaf:0x564336, lintel:0xafa497, porch:0xcfbfaa,sill:.933
}
export const east={
 cool:false, body:0x956754, mortar:0xb49a82, russet:0x9b5443,
 brow:0x7d4c3c, basis:0x7d6a60, course:0xbfb09f,
 glazing:0x43555c, trim:0x80503b, minor:0xa46848, wood:0x684530,
 panels:0x6e4332, leaf:0x5b3629, lintel:0xa99984, porch:0xaa8466,sill:1.077
}

function blockBond(g,w,h,y,bays,t){
 const rw=t.cool?.328:.357,rh=t.cool?.139:.157
 const n=max(1,round((h-y)/rh)),dy=(h-y)/n
 const rd=random(Math.round(10641*g.x+7139*g.z))
 const X=w*.5
 for(let j=0;j<n;j++){
    const yy=y+j*dy+.004,top=yy+dy-.009
    const seed=rd()-.5
    const offset=(j%2)*.5
    const m=(j%4===2&&t.cool?1.79:1)*w/rw
    const count=max(2,round(m)),stride=w/count
    const blocked=[]
    for(let [x,b,u,h] of bays){
       if(yy>b+h||top<b)continue
       blocked.push([x-u*.5-.004,x+u*.5+.004])
    }
    for(let k=0;k<count+offset;k++){
       const edge=(k-offset)*stride-X
       const shade=.971+.062*(rd()-.5)+.031*cos(j*.37+k*.21)+seed*.048
       const p=rd()-.5,q=rd()-.5
       const c=blend(t.body,t.russet,.023+.211*rd())
       const lift=rd()
       let a=max(-X,edge)+.005+p*.007,d=min(X,edge+stride)-.005+q*.006
       for(const [l,r] of blocked){
         if(d<=l||a>=r)continue
         if(a<l)d=l
         else a=r
       }
       if(a+.033>=d)continue
       const depth=.009+.011*lift
       const tone=tint(c,shade+.103*(lift-.5))
       g.quad([a,yy,depth],[d,yy,depth],[d,top,depth],[a,top,depth],tone,STONE)
       if(lift>.739||j%4===1&&k%3===0){
          g.quad([a,yy,depth],[d,yy,depth],[d+.004,yy-.003,.001],[a-.004,yy-.003,.001],tint(tone,.783),STONE)
       }
    }
 }
}
function base(g,t,w,h,bays){
 // At distance, retain the shape of every opening, but merge the bond.
 level(g,-74,()=>face(g,rect(0,.031,w,h-.079),bays.map(b=>rect(...b)),0,t.body,1))
 level(g,74,()=>{
    face(g,rect(0,.031,w,h-.079),bays.map(b=>rect(...b)),0,t.mortar,STONE)
    blockBond(g,w,h-.326,.543,bays,t)
 })
 g.box(0,.026,-.048,w+.067,.431,.247,t.basis,0,STONE)
 g.box(0,.434,.034,w+.162,.106,.192,t.course,0,STONE)
 g.box(0,h-.433,.041,w+.079,.177,.122,t.brow,0,STONE)
 g.box(0,h-.247,.055,w+.253,.101,.201,t.minor,0,STONE)
 level(g,198,()=>{
    g.box(0,.048,-.015,w+.084,.112,.245,tint(t.basis,.788),0,STONE)
    g.box(0,.531,.036,w+.104,.037,.134,tint(t.brow,.881),0,STONE)
    g.box(0,h-.465,.026,w+.075,.06,.112,tint(t.russet,.878),0,STONE)
    g.box(0,h-.366,.071,w+.166,.077,.16,t.russet,0,1)
    g.box(0,h-.276,.117,w+.182,.063,.128,t.course,0,STONE)
    g.box(0,h-.137,.142,w+.221,.072,.183,t.wood,0,WOOD)
 })
 level(g,79,()=>{
    const n=max(1,round(w/.807)),pitch=w/n
    row(n,pitch,x=>{
      block(g,x,.166,.078,pitch-.014,.257,.026,vary(g,t.basis,.069),.011,STONE,0,true)
      block(g,x,.452,.131,pitch-.011,.084,.047,vary(g,t.course,.052),.011,STONE)
    })
 })
}
function archHead(g,t,x,y,w,isDoor){
 const h=isDoor?.244:.206
 const brick=blend(t.brow,t.russet,.491)
 g.box(x,y+.013,.022,w+.338,h,.102,t.lintel,0,STONE)
 level(g,132,()=>{
   const n=2*max(3,round(w/.262))+1,step=(w+.331)/n
   for(let i=0;i<n;i++){
      const X=x+(i-(n-1)*.5)*step
      const middle=i===(n-1)/2
      const a=X-.5*step+.007,b=X+.5*step-.007
      const out=(i-(n-1)*.5)*.013
      const col=middle&&isDoor?t.course:vary(g,brick,.118)
      const z=middle&&isDoor?.151:.104+g.rand()*.015
      const top=y+h+.014+(middle&&isDoor?.04:0)
      g.quad([a,y+.019,z],[b,y+.019,z],[b+out,top,z],[a+out,top,z],col,STONE)
   }
   block(g,x,y-.041,.017,w+.344,.067,.253,t.course,.014,STONE)
   if(!t.cool){
     g.box(x,y+h+.026,.052,w+.539,.061,.151,brick,0,STAMP)
     for(let sign of BOTH){
       g.box(x+sign*(w+.369)*.5,y-.143,.077,.187,.176,.192,t.brow,0,STONE)
     }
   }
 })
}
const STAMP=1
function trimWindow(g,t,x,y,w,h,glass,on,index){
 const X=.5*w,H=y+h
 const trim=t.trim
 const n=t.cool?2:3
 const step=(w-.158)/n
 const th=H-(t.cool?.494:.562)
 flat(g,x,y,-.129,w,h,glass,on?4:7)
 for(let sign of BOTH){
    g.box(x+sign*(X-.047),y,-.069,.098,h,.116,trim,0,WOOD)
 }
 for(const Y of [y+.006,H-.109,th]){
    g.box(x,Y,-.057,w-.029,.098,.121,trim,0,WOOD)
 }
 for(let j=1;j<n;j++)g.box(x+(j-n*.5)*step,y+.034,-.067,.071,h-.088,.103,trim,0,WOOD)
 g.box(x,y-.122,.043,w+.303,.138,.331,t.course,0,STONE)
 level(g,171,()=>{
    block(g,x,y-.074,.134,w+.344,.086,.169,t.lintel,.019,STONE)
    g.box(x,y-.16,.068,w+.149,.063,.239,t.brow,0,STONE)
    for(let sx of BOTH){
       g.box(x+sx*(X+.018),y+.014,.003,.044,h-.015,.081,t.lintel,0,STONE)
       g.box(x+sx*(X-.106),y+.056,-.097,.033,h-.117,.046,t.minor,0,WOOD)
    }
    // The transom is a separate light in a flush outer frame.
    const offset=th-y-.114
    for(let j=0;j<n;j++){
       const u=x+(j-(n-1)*.5)*step
       for(let sy of [.41,.785]){
          g.box(u,y+.058+offset*sy,-.076,step-.026,.042,.061,trim,0,WOOD)
       }
       if(t.cool)g.box(u,y+.075,-.064,.034,offset,.064,trim,0,WOOD)
       else g.box(u,th+.096,-.061,.033,H-th-.173,.057,trim,0,WOOD)
    }
 })
 level(g,58,()=>{
    for(let sx of BOTH){
       const u=x+sx*(n===2?.077:step*.409)
       g.box(u,y+.679,-.009,.026,.186,.034,brass,0,IRON)
       for(let ty of [.143,.641])g.box(x+sx*(X-.079),y+ty*h,.004,.044,.101,.034,t.wood,0,IRON)
    }
    g.box(x,y-.029,.206,w+.276,.037,.031,white,0,STONE)
    for(let j=0;j<3;j++)g.box(x+(j-1)*.061,th+.028,.009,.032,.073,.024,t.minor,0,IRON)
 })
}
function windowPlants(g,t,x,y,w,plants,index){
 if(index%3!==1)return
 const rd=g.rand
 const count=t.cool?1+round(rd()):2,start=(rd()-.514)*.48
 level(g,87,()=>{
   for(let j=0;j<count;j++){
      const u=x+start+(j-(count-1)*.5)*.351
      const c=pick(rd,[0xb06948,0x9a513d,0x91775a,0x80675c])
      g.cyl(u,y,.128,.091,.141,.169,c,8,STONE)
      g.cyl(u,y+.148,.128,.149,.153,.041,tint(c,1.173),9,STONE)
      const key=pick(rd,['rose','apricot','ground','ground','white'])
      plants.at(key,u,y+.174,.139,.464+.244*rd(),TAU*rd(),g)
   }
 })
}
function stormDoor(g,t,x,y,w,h,isMain){
 const W=w*.5,H=y+h
 const kick=isMain?.648:.458
 const leaf=t.leaf,panels=t.panels
 const trans=H-.489
 flat(g,x,y,-.132,w,h,soot,0)
 for(let s of BOTH){
    const u=x+w*s*.239,d=w*.459
    g.box(u,y+.037,-.113,d,trans-y-.036,.051,leaf,0,WOOD)
    const c=s<0?0x3c4c54:0x415764
    const glow=isMain||s<0
    flat(g,u,y+kick,-.082,d-.133,trans-y-kick-.135,c,glow?4:7)
    flat(g,u,trans+.081,-.098,d-.059,H-trans-.168,c,glow?4:7)
    g.box(x+(W-.039)*s,y,-.009,.106,h,.149,panels,0,WOOD)
    level(g,171,()=>{
       const Y=trans-y-kick
       for(let k of BOTH)g.box(u+k*(d-.087)*.5,y+.067,-.053,.092,trans-y-.109,.087,panels,0,WOOD)
       g.box(u,y+kick-.09,-.038,d-.031,.159,.103,panels,0,WOOD)
       g.box(u,y+.159,-.061,d-.244,kick-.358,.102,t.wood,0,WOOD)
       g.box(u,y+kick,-.042,.049,Y-.107,.049,t.wood,0,WOOD)
       g.box(u,y+kick+Y*.565,-.052,d-.041,.083,.063,t.wood,0,WOOD)
       for(let j of BOTH){
          g.box(u+j*d*.233,trans+.048,-.047,.034,H-trans-.097,.057,t.wood,0,WOOD)
       }
       const mid=x+s*.128
       g.box(mid,y+.844,.032,.052,.395,.051,brass,0,IRON)
       for(let j of [.844,1.224])g.box(mid,y+j,-.019,.049,.065,.139,brass,0,IRON)
       g.box(u,y+.047,-.034,d-.093,.069,.064,0x966f4d,0,IRON)
    })
 }
 for(let Y of [y,trans-.028,H-.104])g.box(x,Y,-.015,w+.107,.118,.147,panels,0,WOOD)
 g.box(x,y+.069,-.021,.081,h-.099,.136,panels,0,WOOD)
 level(g,146,()=>{
   for(const s of BOTH){
      block(g,x+s*(W+.067),y-.05,.024,.136,h+.069,.174,t.course,.013,STONE)
      block(g,x+s*(W+.068),y-.057,.096,.186,.336,.154,t.lintel,.019,STONE)
   }
   block(g,x,y-.076,.104,w+.357,.121,.501,t.lintel,.017,STONE)
   block(g,x,H-.029,.062,w+.393,.082,.213,t.course,.014,STONE)
 })
}
export function beacon(ctx,g,x,y,z=0,power=.241,temperature=0){
 g.box(x,y-.183,z+.044,.176,.317,.123,dark,0,IRON)
 g.beam([x,y+.072,z+.065],[x,y+.148,z+.287],.035,bronze,7,IRON)
 g.cyl(x,y-.224,z+.281,.128,.169,.292,0xffe4ac,7,19)
 g.cyl(x,y+.067,z+.281,.211,.063,.134,dark,7,IRON)
 g.cyl(x,y-.257,z+.281,.109,.145,.063,dark,7,IRON)
 level(g,74,()=>{
    for(let i=0;i<4;i++){
       const a=TAU*i/4+.223
       g.beam([x+sin(a)*.117,y-.228,z+.281+cos(a)*.117],
          [x+sin(a)*.163,y+.056,z+.281+cos(a)*.163],.013,bronze,5,IRON)
    }
    orb(g,x,y-.286,z+.282,.042,brass,IRON,6)
 })
 lamp(ctx,g,x,y-.036,z+.454,power,temperature)
}
export function wall(g,t,plants,{x,z,a=0,w,h,bays=[],pipes=[],ivy=[],ground=[]}){
 const specs=bays.map(([u,width,kind='window',lo,hh])=>{
   const door=kind==='door'||kind==='main'
   const y=lo||(door?.564:t.sill)
   const height=hh||(door?min(2.864,h-y-.563):h-y-.771)
   return [u,y,width,height,kind]
 })
 g.frame(x,z,a,()=>{
    base(g,t,w,h,specs)
    const id=Math.abs(Math.round(g.x+g.z*7))
    const rd=random(919*id)
    for(let j=0;j<specs.length;j++){
       const [u,y,width,height,type]=specs[j],door=type!=='window'
       const revealCol=blend(t.body,t.basis,.591)
       reveal(g,rect(u,y,width,height),.015,.155,revealCol,STONE)
       archHead(g,t,u,y+height,width,door)
       if(door){
          stormDoor(g,t,u,y,width,height,type==='main')
          continue
       }
       const glass=blend(t.glazing,rd()<.52?0x78888d:0x22363e,.066+.514*rd())
       const on=rd()<.536
       trimWindow(g,t,u,y,width,height,glass,on,id+j)
       windowPlants(g,t,u,y,width,plants,id+j)
    }
    for(let u of pipes)downpipe(g,u,h)
    for(let [u,s,m=1] of ivy){
       plants.at('ivy',u,.061,.143,s,0,g)
       plants.at(m?'privet':'shrub',u-.163,.055,.379,s*.537,.234,g)
    }
    for(let [u,v,rate=.5] of ground){
       const n=max(1,ceil(abs(v-u)/.31))
       for(let j=0;j<n;j++){
          if(rd()>rate)continue
          const y=lerp(u,v,(j+rd())/n),s=.589+.438*rd(),z=.222+.137*rd()
          const k=pick(rd,['lawn','ground','meadow','lawn','lawn','ground'])
          plants.at(k,y,.057,z,s,TAU*rd(),g)
          if(rd()<.108)plants.at('white',y-.126,.089,z+.211,s*.881,TAU*rd(),g)
       }
    }
 })
}
export function plaque(g,title,x,y,z,w,h=.409,c=0x564742){
 block(g,x,y-h*.5,z,w,h,.103,c,.025,WOOD)
 level(g,141,()=>{
    for(let s of BOTH){
       g.box(x,y+s*(h-.044)*.5,z+.055,w-.043,.014,.011,0xb59a6d,0,IRON)
       g.box(x+s*(w-.056)*.5,y-h*.411,z+.055,.013,.833*h,.011,0xb59a6d,0,IRON)
    }
    g.sign(title,x,y,z+.049,w-.193,h-.068,0xfce9c4)
 })
}
