// 工会俱乐部. The former dining hall has pink-red brick infill, a row
// of high windows and a small red gable above the glazed double doors.
// The six bands across the low roof follow the breaks in the aerial view.
import {
 PI,Q,BOTH,row,abs,tint,vary,level,far,middle,close,face,rect,reveal,ribbon,
 elevation,plinth,plumbing,pane,flights,joinery,trim,candle,lamp,line,segment,
 F,B,box,bead,steel,brick,IRON,STONE,WOOD,GLASS,DARK
} from './memorialBrick.js'
import {clubGround} from './memorialClubCourt.js'

const W=36.839,D=17.18,eave=4.868,H=W/2,L=D/2
const sienna=0xc27456,red=0xb95f46,mortar=0xd09b78,cream=0xdfc9a8,
      chalk=0xdac9ab,tile=0x766e61,shadow=0x645345,wood=0x684635,
      paint=0xcecab9,powder=0xaba293,brass=0xefc65b,frame=0x605245,edge=0xb9a88f
function roof(g){
 const n=6,w=(W+.51)/n,a=w*.5,z=L+.293
 const base=eave+.119
 box(g,0,eave-.201,0,W+.472,.274,D+.53,0xb99b79)
 // A long, shallow crown on each bay. The grey seen from above is
 // unbroken by chimneys or vents. Fine ribs stop at the front apron.
 row(n,w,(x,i)=>{
    const point=(t,s,k=0)=>[x+t,base+.338*(1-t*t/(a*a))+k,s*z]
    const pigment=i%3===1?0x807566:0x786f60
    for(let j=0;j<6;j++){
       const t=-a+j*w/6,r=t+w/6
       g.quad(point(t,1),point(r,1),point(r,-1),point(t,-1),tint(pigment,1+.034*Math.sin(j*1.44)),9)
       for(const s of BOTH){
          g.quad([x+t,eave-.071,s*z],[x+r,eave-.071,s*z],point(r,s),point(t,s),cream,STONE)
          segment(g,point(t,s,.041),point(r,s,.041),.124,0xb39c80,STONE)
       }
       middle(g,()=>{
          row(11,1.539,u=>{
             const t1=point(t,1,.015),r1=point(r,1,.015)
             g.quad([t1[0],t1[1],u-.028],[t1[0],t1[1],u+.028],
                    [r1[0],r1[1],u+.028],[r1[0],r1[1],u-.028],0x92816f,IRON)
          })
       })
    }
    box(g,x-a,base-.041,0,.142,.153,2*z+.128,tile,IRON)
    if(i===n-1)box(g,x+a,base-.041,0,.146,.158,2*z+.129,tile,IRON)
    for(const s of BOTH){
       if(i<1)continue
       g.frame(x-a,s*L,s<0?PI:0,()=>{
          if(i!==3||s<0)plumbing(g,0,.149,.239,eave-.17,powder)
       })
    }
 })
}
const sash={wood:0xc2c0ac,sill:0,bars:2,high:.746,strip:0,d:.213,t:.081,dim:.293,shade:0,opening:.039}
function curtain(g,x,y,w,h,c=0xb78b72){
 // The left hall windows show closed, faded curtains. Break them up
 // into short folds behind the muntins, leaving some daylight between.
 const n=Math.round(w/.183)
 middle(g,()=>row(n,w/n,(t,i)=>{
    if(i===n-3||i===3&&x<0)return
    const w0=w/n,z=-.188
    F(g,x+t,y,z,w0*.967,h,tint(c,1.027-.094*(i%3)),10)
    if(i%2===0)F(g,x+t+w0*.4,y,z+.012,w0*.114,h,0x926d61,10)
 }))
}
function wall(g,w,n,front,side=false){
 const span=w/n
 const windows=[]
 row(n,span,(x,j)=>{
    const h=side?2.479:2.719,u=side?2.891:3.67,y=side?1.387:1.119
    windows.push([x,y,u,h])
    if(front&&(j===0||j===n-1))curtain(g,x,y+.031,u-.064,h-.06)
    far(g,()=>{
       bead(g,x,y-.139,.092,u+.192,.147,.183,edge)
       bead(g,x,y+h,.037,u+.113,.191,.114,red,brick)
    })
    middle(g,()=>{
       row(16,u/17,v=>F(g,x+v,y+h+.018,.044,.017,.169,mortar,STONE))
       F(g,x,y-.194,.007,u+.211,.05,tint(shadow,1.324),brick)
    })
 })
 elevation(g,w,.036,eave-.018,sienna,windows,[],sash)
 plinth(g,w,.443,0x9e8670)
 box(g,0,3.987,-.026,w,.884,.139,cream)
 for(let j=0;j<=n;j++){
    const x=(j-n/2)*span
    B(g,x,.134,.102,.406,eave-.14,.312,chalk,.037)
    B(g,x,.159,.083,.471,.281,.344,0x916d59,.018)
    B(g,x,4.183,.113,.58,.399,.423,0xdac3a2,.018)
    middle(g,()=>{
       bead(g,x,4.468,.381,.639,.192,.489,cream)
       bead(g,x,4.675,.423,.714,.113,.514,0xc6b595)
    })
 }
 box(g,0,eave-.138,.134,w+.162,.133,.31,edge)
}
function letter(g,x,y,z,w,h,a){
 const pitch=w/a.length
 row(a.length,pitch,(u,i)=>{
    g.sign(a[i],x+u+.031,y-.039,z,pitch*.894,h,0x69402d)
    g.sign(a[i],x+u,y,z+.034,pitch*.911,h,brass)
 })
}
function vestibule(ctx,g){
 const z=.941,y=.333,w=4.692,X=w*.5
 // Keep the side strips in red header bond and the gold characters
 // in front of the masonry. The adjacent hall windows start almost
 // at the height of the letters in the smaller top line.
 const outline=[[-X,.083],[X,.083],[X,4.206],[0,5.03],[-X,4.206]]
 const hole=rect(0,y,3.153,3.026)
 face(g,outline,[hole],z,red,brick)
 reveal(g,outline,z,z+.279,0xa95642,brick)
 reveal(g,hole,z,.218,0x993f2b,brick)
 B(g,0,.096,.483,4.891,.259,1.435,edge,.021)
 B(g,0,.167,1.269,4.707,.099,.384,0xb6aa99,.015)
 F(g,0,y,-.174,3.294,3.116,0x51473e,DARK)
 pane(g,0,y,.527,3.103,2.982,{high:.748,bars:3,wood:paint,dim:.224,t:.076,glass:0x42585f})
 trim(g,0,y,.592,3.116,2.984,.163,powder,.088,IRON)
 // One of the two smaller brass leaves is partly open. A dark
 // rectangle behind it gives a glimpse of the second, inner door.
 F(g,.392,y+.033,.615,.708,2.179,0x302a29,WOOD)
 g.frame(.766,.615,-1.111,()=>{
    pane(g,-.373,y+.028,.044,.741,2.184,{wood:0xae8052,high:0,bars:0,t:.06,dim:1})
    trim(g,-.371,y+.017,.041,.756,2.197,.115,0xb1814b,.062,IRON)
    box(g,-.638,1.047,.171,.03,.669,.046,brass,IRON)
 })
 g.flat(0,.367,.918,2.756,.611,0xad4d3f,0,WOOD)
 for(const s of BOTH){
    const x=s*1.927
    // Stone trim is confined to the little cap over the brick gable.
    line(g,0,5.049,s*2.418,4.201,.621,.136,1.091,0xaa9984,STONE)
    line(g,0,5.106,s*2.438,4.246,.603,.065,1.107,0x685b4e,IRON)
    B(g,x,.174,.885,.726,.286,.127,0x955e47,.019)
    candle(ctx,g,x,2.509,1.027,.831)
    middle(g,()=>{
       row(4,.036,u=>bead(g,s*1.46+u,.35,.831,.017,2.915,.142,0x81786b,IRON))
       B(g,x,2.688,.988,.216,.194,.216,0x4e453d,.019,IRON)
       row(5,.124,u=>F(g,x+u,2.796,z+.018,.096,.226,0xc47357,brick))
       g.cyl(s*.087,1.189,.754,.023,.023,.547,brass,5,IRON)
    })
 }
 letter(g,0,3.766,.967,3.919,.659,'工会俱乐部')
 letter(g,0,4.389,.967,1.978,.391,'清华大学')
 lamp(ctx,g,0,2.849,1.297,.356)
 g.threshold(0,1.239,3.259,1.237,0,3.046)
}
function fence(g){
 // The short diamond-mesh return immediately east of the entrance.
 const w=4.216,z=.791,h=1.929
 box(g,0,.18,z,w,.177,.146,powder,IRON)
 box(g,0,.136+h,z,w,.103,.091,paint,IRON)
 row(4,w/3,x=>box(g,x,.236,z,.093,h,.099,powder,IRON))
 middle(g,()=>{
    for(const s of BOTH)for(let u=-w*.5-h;u<w*.5;u+=.211){
       const lo=Math.max(u,-w*.5),hi=Math.min(u+h,w*.5)
       if(hi<=lo+.009)continue
       line(g,s*lo,.245+lo-u,s*hi,.245+hi-u,z,.014,.014,0xa89f91,IRON)
    }
 })
}
export function club(ctx,g,bed,ivy){
 g.frame(0,L,0,()=>{
    for(const s of BOTH){
       g.frame(s*10.431,0,0,()=>wall(g,15.969,3,true))
       // Continue the cream wall into the deep brick reveal.
       B(g,s*2.361,.111,.041,.295,4.647,.192,cream,.027)
    }
    box(g,0,3.408,-.189,5.175,1.474,.381,chalk)
    vestibule(ctx,g)
    g.frame(4.494,0,0,()=>fence(g))
 })
 g.frame(0,-L,PI,()=>wall(g,W,7,false))
 for(const s of BOTH){
    g.frame(s*H,0,-s*Q,()=>wall(g,D,4,false,true))
 }
 roof(g)
 clubGround(ctx,g,bed)
}
