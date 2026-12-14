// Boston ivy for the old Engineering halls. A broad, scalloped mass
// carries the light. The leaves along its edge are three-lobed physical
// silhouettes. Stems take a separate, persistent pass through winter.
import * as T from 'three'
import {put,level,line,random,blend,sin,cos,PI,TAU,min,max,hypot,ceil,round,sat} from './schoolCraft.js'

const colours=[
 [0x18382c,0x3d6936,0x7fa23f],[0x103126,0x235833,0x5f953d],
 [0x193b39,0x376c3c,0x92ac4b],[0x1a3524,0x456f35,0xa7c24f],
 [0x12332e,0x214932,0x58813a]
]
const weights=[.036,.272,.147,.474,.073]
function template(ctx,sites,variant){
 const [deep,body,pale]=colours[variant],fall=weights[variant]
 const pos=[],normal=[],pigment=[],touch=[],idx=[]
 const rd=random(324+variant*100171)
 const v=(x,y,z,nx,ny,nz,c,ambient,tip,drop,p=fall)=>{
    const j=pos.length/3,scale=127/max(.00001,hypot(nx,ny,nz))
    pos.push(x,y,z)
    normal.push(round(nx*scale),round(ny*scale),round(nz*scale))
    pigment.push(c>>16,c>>8&255,c&255,20)
    touch.push(round(255*sat(ambient)),round(255*sat(tip)),round(255*sat(drop)),round(255*sat(p)))
    return j
 }
 const N=11,phase=TAU*rd(),dx=variant===2?.473:.564,dy=variant===4?.737:.637
 const bell=(a,u)=>{
    const twist=cos(3*a+phase)*.079+.052*sin(a*7+1.737)
    const x=dx*u*cos(a)*(1+twist)+sin(a)*.082
    const y=dy*u*sin(a)*(1+.591*twist)+.043*cos(4*a)
    const z=.025+.093*(1-u*u)+y*.096+.025*sin(a*3.81+1.43)
    return [x,y,z]
 }
 const seed=.468+.282*rd()
 // Radial falloff belongs to the whole pad, not each tiny leaf. A
 // coherent yellow-green crest leads down to the dark teal underside.
 v(0,.049,.213,0,.313,1,body,.693,.637,seed)
 for(const u of [.684,1.039])for(let j=0;j<N;j++){
    const a=TAU*j/N,[x,y,z]=bell(a,u)
    const mix=sat(.531+y*.702-(u-.581)*.341+.052*sin(3*a))
    const c=mix<.5?blend(deep,body,mix*2):blend(body,pale,(mix-.5)*1.568)
    v(x,y,z,.193*x,.173+y*.56,.921,c,.277+.508*mix,mix,seed)
 }
 for(let j=0;j<N;j++){
    const a=j+1,b=(j+1)%N+1
    idx.push(0,a,b,a,a+N,b+N,a,b+N,b)
 }
 const simple=idx.length
 function leaf(x,y,z,a,h,culm){
    const p=rd(),width=.503+.076*rd(),tilt=-.30+rd()*.439
    const si=sin(a),co=cos(a),l=sat(.561+.483*y+culm+.146*rd())
    const c=blend(body,pale,sat(l*.985-.303)),tip=blend(c,pale,.413)
    const point=(u,d,light,extra)=>{
       const t=h*u*width,V=h*d
       const Y=y+si*V+co*t,X=x+co*V-si*t
       const n=.207*co+.226*x-.163*t
       const col=light<0?blend(c,deep,-light):light>0?blend(c,tip,light):c
       v(X,Y,z+h*(.175+tilt*d+extra),n,.302+.519*y+.157*light,.92,col,.269+.448*l+.099*light,l,p,fall)
    }
    const root=pos.length/3
    point(0,.419,.209,.093)
    // Three corners and the shallow heart-shaped sinus at the petiole.
    point(0,.003,-.327,-.142)
    point(.641,-.064,-.19,-.055)
    point(1.055,.439,.005,-.079)
    point(.547,.404,.043,-.008)
    point(.039,1.042,1,.022)
    point(-.584,.439,.141,-.002)
    point(-1.037,.494,.027,-.079)
    point(-.702,-.081,-.246,-.081)
    for(let i=0;i<8;i++)idx.push(root,root+1+i,root+1+(i+1)%8)
 }
 // Distribute the first leaves across the full outline so the quick
 // moving view keeps the same missing bites on either side.
 let medium=simple
 for(let j=0;j<17;j++){
    const a=phase+j*2.39996+.233*(rd()-.5)
    const u=(j%4===1||j===0)?.361+.27*rd():.728+.19*rd()
    const [x,y,z]=bell(a,u)
    const h=(.173+.132*rd())*(variant===3?1.086:1)
    const pitch=sin(a)<.44?-.825+.851*rd():.051+.55*rd()
    const dir=cos(a)>.016?pitch:PI-pitch
    leaf(x,y,z+.048,dir,h,j%4===1?.038:-.068)
    if(j===6)medium=idx.length
 }
 const full=idx.length
 // The broad crown dominates at distance. Its rim has broad scoops and
 // subtle points. Reuse five intact sprays from the near mesh to break
 // the silhouette in motion. Even an underpowered device gets real ivy.
 const offset=pos.length/3,count=14
 for(let j=0;j<count;j++){
    const a=TAU*(j+.253*rd())/count+phase*.487,point=j%2===0&&rd()>.153
    const [x,y,z]=bell(a,point?1.084+.173*rd():.845+.158*rd())
    const L=sat(.373+y*.698+(point?.138:-.051)+.031*rd())
    const c=L<.5?blend(deep,body,L*2):blend(body,pale,(L-.5)*1.633)
    v(x,y,z+.026,.201*x,.189+y*.531,.904,c,.262+.498*L,L,seed)
    idx.push(0,offset+j,offset+(j+1)%count)
 }
 const outline=idx.length-full
 for(const j of [2,4,7,11,14]){
    const start=simple+j*24
    idx.push(...idx.slice(start,start+24))
 }
 const brisk=idx.length-full
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('normal',new T.Int8BufferAttribute(normal,3,true))
 g.setAttribute('paint',new T.Uint8BufferAttribute(pigment,4,true))
 g.setAttribute('touch',new T.Uint8BufferAttribute(touch,4,true))
 g.setIndex(idx)
 g.computeBoundingSphere()
 const m=ctx.add(g,'sprout',267,null,null,sites)
 if(m)m.userData.crop=(quick,span)=>{
    const outer=quick||span>94
    const n=outer?(span>71?outline:brisk):span>55?medium:full
    g.setDrawRange(outer?full:0,n)
    return ctx.u.season.value.x>.002||ctx.u.weather.value.y>.005
 }
}
export function creeper(ctx){
 const rack=colours.map(()=>[])
 const tuft=(g,x,y,z,scale,k,angle=0)=>put(g,rack[k],x,y,z,angle,scale)
 const cover=(g,w,y0,y1,openings,settings={})=>{
    const {name=0,depth=.097,amount=.74,grade=.983,x=0,branches=true,edge=.004}=settings
    const r=random(341+round(927*g.x+761*g.z+131*g.a+name*54741))
    const bays=openings.map(([u,v,W,H])=>[u-W*.5,u+W*.5,v,v+H])
    const near=(u,v,m=0)=>{
       for(const [a,b,c,d] of bays)if(u>a-m&&u<b+m&&v>c-m&&v<d+m)return true
       return false
    }
    const phase=r()*TAU
    const hill=(u,v)=>.494*sin(u*.869+sin(v*.733+phase)*.947+phase)*cos(v*.438-.33*u)+.184*sin(u*1.631-v*.716+phase)
    const right=x+w/2,left=x-w/2
    if(branches)level(g,146,()=>{
       // Route a living stem around the sill. If it can find no way up,
       // stop there. Skipping intervening spans leaves unsupported twigs
       // hanging in thin air once the leaves have fallen.
       const bare=random(117277+round(287*g.x+671*g.z+461*g.a+7927*name))
       const clear=(u,v)=>u>left+.039&&u<right-.038&&!near(u,v,.062)
       const path=(a,b,c,d)=>clear(c,d)&&clear((a+c)/2,(b+d)/2)&&
          clear(a*.77+c*.23,b*.77+d*.23)&&clear(c*.77+a*.23,d*.77+b*.23)
       const lane=(u,v,t,h)=>{
          for(const reach of [.78,.324,.013]){
             for(let i=0;i<=18;i++){
                const delta=(i%2===1?-1:1)*ceil(i/2)*.133
                const w=t+delta
                if(path(u,v,w,h)&&clear(w,h+reach))return w
             }
          }
       }
       for(let p=left+.241;p<right-.124;p+=1.181+bare()*1.294){
          const weight=typeof amount==='function'?amount(p,.5*(y0+y1)):amount
          const end=min(y1-.083,y1-(1-weight)*bare()*(y1-y0))
          let u=p,v=y0-.173
          if(!clear(u,v))continue
          if(v>.127&&v<1.35&&clear(u,.137))
             line(g,u,.115,u,v+.024,depth-.031,.087,.049,0x694934,5)
          while(v<end-.13){
             const h=min(end,v+.767+bare()*.334)
             const drift=.265*sin(v*.798+phase)+.554*(bare()-.5)
             const U=lane(u,v,min(right-.131,max(left+.097,u+drift)),h)
             if(U===undefined)break
             const t=.025+.064*(y1-v)/(y1-y0),z=depth-.028
             line(g,u,v,U,h+.014,z,t,.036,0x664333,5)
             if(bare()>.171){
                const sign=bare()>.5?1:-1,A=U+sign*(.391+.592*bare()),B=h+.29*bare()
                const x=.556*u+.444*U,y=.556*v+.444*h
                if(B<y1&&path(x,y,A,B)){
                   line(g,x,y,A,B,z+.026,t*.581,.024,0x75513f,5)
                   const e=A+sign*(.133+bare()*.312),f=B+.233+bare()*.251
                   if(f<y1&&path(A,B,e,f))
                      level(g,65,()=>line(g,A,B,e,f,z+.033,.023,.019,0x7b5942,5))
                }
             }
             u=U
             v=h
          }
       }
    })
    const rows=max(1,ceil((y1-y0)/(.826*grade))),cols=max(1,ceil(w/(.683*grade)))
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
       const u=left+(i+(j%2?.703:.315)+.407*(r()-.5))*w/cols
       const v=y0+(j+.438+.352*(r()-.5))*(y1-y0)/rows
       const field=hill(u,v),coverage=typeof amount==='function'?amount(u,v):amount
       if(coverage<=0||field+coverage<.392+.373*r()||near(u,v,edge))continue
       const light=sat(.491+.283*sin(u*.387+cos(v*.948)+phase)+.202*cos(v*.691-u*.152)+.157*(r()-.5))
       const shade=light<.22?4:light<.438?1:light<.65?0:light<.838?2:3
       const scale=grade*(1.133+.401*r())*(near(u,v,.285)?.734:1)
       tuft(g,u,v,depth+.023+.097*field,scale,shade,.224*(r()-.5))
       if(v<y1-.732&&field>.296&&r()>.611&&!near(u+.31,v+.509,.207))
          tuft(g,u+.31,v+.435,depth+.153,scale*.706,light>.55?3:2,.226*(r()-.5))
    }
 }
 const finish=()=>rack.forEach((sites,j)=>{if(sites.length)template(ctx,sites,j)})
 return {cover,tuft,finish}
}
