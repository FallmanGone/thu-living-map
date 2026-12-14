// Administrative corner. Keep the asymmetric lobes of the measured
// plan. Only the red upper drum rounds the five corners by the square.
import {PI,Q,TAU,duo,abs,max,sin,cos,round,level,row,rowOf,rule,top,bead,skin,slab,post,lip,
   wood,stone,tin,pad,arch,ironRail,local,from,plan,stair,brick,shade,pick,pane,boundary,clean,
   panel,sheet,drop,point} from './northKit.js'
import {marble,snow} from './northAcademy.js'
import {red,clay,lightStone,metal,plum,basement,corrugated,classWindow,machines,lift,campusDoor,
   parapet,downlight} from './northTeaching.js'
import {glassWall} from './northMarket.js'
import {vent,door} from './northJoinery.js'

const claret=0x9a3e31,rust=0xaa5038,paprika=0xb5533e,cloud=0xebe1d0,
 ink=0x3f3741,quartz=0xb1a590,pale=0xeadcc3,cedar=0x665348
const G=11.537,R=8.44,W=14.453,A=11.733
export const officeHeights={627:12.342,572:13.234,575:16.477}

function oldLetters(g){
 // A white arc set into a brick gable. The characters and the brick
 // rake are both built on the same centre line as the dark doorway.
 const h=3.719,w=5.779,o=.946
 g.tri([-w/2,h,o],[w/2,h,o],[0,h+1.938,o],claret,brick)
 for(const s of duo){
    const X=s*w*.538
    g.quad([X,h-.07,o+.181],[0,h+2.019,o+.181],[0,h+2.02,-.251],[X,h-.076,-.251],plum,brick)
    g.quad([X,h-.07,o+.181],[0,h+2.019,o+.181],[0,h+1.837,o+.181],[X,h-.251,o+.181],rust,brick)
    level(g,105,()=>row(10,.281,x=>{
       const t=1.415+x,u=(w*.5-t)*s,v=h+.662*t
       g.beam([u,v-.114,o+.188],[u+.077*s,v+.076,o+.188],.012,0x734335,4,brick)
    }))
 }
 arch(g,0,3.492,1.013,1.729,.677,.686,.066,marble,stone,16,.928,PI-.928)
 level(g,146,()=>row(3,.657,(x,i)=>{
    g.sign('成志楼'[i],x,4.58-.164*abs(x),1.041,.473,.525,claret)
 }))
}
function adminEntry(ctx,g){
 pad(ctx,g,0,.976,7.221,2.342,0xb79e87,.118)
 slab(g,0,.071,.631,5.73,.299,1.446,0x9c8e7f)
 stair(g,0,.117,1.334,5.77,.257,.783,2,quartz)
 post(g,0,3.438,.422,5.478,.334,1.105,rust,brick)
 skin(g,0,.386,.064,4.739,3.193,0x59372e,brick)
 arch(g,0,2.982,.929,2.326,.355,.331,.966,red,brick,18)
 for(const s of duo){
    const x=s*2.674
    post(g,x,.099,.601,.652,3.846,1.381,claret,brick)
    slab(g,x,.079,.604,.682,.362,1.479,0x87604e,stone)
    lip(g,x,3.664,1.479,.794,.143,.486,plum,brick)
    lip(g,x,3.816,1.502,.821,.122,.296,claret,brick)
    level(g,105,()=>row(14,.219,y=>skin(g,x,2.052+y,1.314,.655,.017,0xb2785e,brick)))
    skin(g,s*1.653,.969,.105,.766,1.919,0x5b6e71,pane)
    for(const t of duo)bead(g,s*1.653+.411*t,.931,.13,.069,1.938,.154,cloud,tin)
    lip(g,s*1.653,2.436,.174,.794,.072,.068,snow,tin)
    lip(g,s*1.653,.976,.218,.933,.098,.216,marble)
 }
 door(ctx,g,0,.199,.391,2.348,2.61,0x8c7b70,true)
 downlight(ctx,g,0,3.228,.633,false,.379)
 oldLetters(g)
}
function eased(p){
 const pts=[]
 for(let i=0;i<p.length;i++){
    const v=p[i]
    if(i===0||i===p.length-1){pts.push(v);continue}
    const a=point(v,p[i-1],.273),b=point(v,p[i+1],.265)
    for(let j=0;j<=3;j++){
       const t=j/3
       pts.push(point(point(a,v,t),point(v,b,t),t))
    }
 }
 return pts
}
function whiteTrim(g){
 for(const s of duo)bead(g,s*.925,-.053,.163,.164,1.971,.153,cloud,tin)
 lip(g,0,-.09,.24,2.054,.15,.201,snow)
 lip(g,0,1.827,.209,2.038,.151,.174,cloud)
 skin(g,0,1.243,.097,1.781,.095,cloud,tin)
 level(g,146,()=>{
    skin(g,-.098,.042,.105,.081,1.243,snow,tin)
    skin(g,.414,1.261,.083,.056,.548,snow,tin)
    skin(g,.474,.02,.066,.613,1.193,0x7e7774,wood)
 })
}
function officePane(ctx,g,x,y,z){
 skin(g,x,y,z+.037,1.813,1.911,pick(g.rand,[0x405160,0x62767e,0x495560]),g.rand()<.49?pane:shade)
 ctx.repeat('white office trim',whiteTrim,g,x,y,z,0,1,184)
}
function office(ctx,g,b){
 const r=b.rings[0],shell=eased(r.slice(0,8))
 const upper=[r[7],r[8],r[9],r[10],r[11],r[0],[2.698,-1.783]]
 // The western shoulder rises one floor above the rounded hall.
 sheet(g,[shell],R,0x6f7d70)
 sheet(g,[upper],G,0x766e65)
 for(let j=1;j<shell.length;j++){
    const p=shell[j-1],q=shell[j]
    rule(g,q,p,L=>{
       skin(g,0,3.637,0,L+.052,R-3.524,paprika,brick)
       lip(g,0,3.561,.093,L+.134,.312,.414,rust,brick)
       lip(g,0,R-.575,.039,L+.063,.247,.08,cloud)
       lip(g,0,R-.057,.072,L+.119,.309,.304,red,brick)
    })
 }
 boundary(g,r,(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    if(j<7){
       g.frame(0,-.682,0,()=>{
          basement(g,w+.471,3.593,claret)
          if(w>3.676)glassWall(ctx,g,0,.723,.073,w-1.351,2.421,round(w/1.464),0x9c9084,1)
          post(g,-w*.5,.167,.259,.434,3.632,.657,red,brick)
       })
       lip(g,0,3.394,.036,w+.119,.378,1.188,rust,brick)
       lip(g,0,.059,-.184,w+.189,.333,.761,0x72605a)
       if(j===1){
          panel(g,0,4.161,.161,w-.461,3.282,.447,0x8e7564,stone)
          skin(g,0,4.298,.177,w-.689,3.017,0x413946,tin)
          skin(g,0,4.393,.206,w-.819,2.837,0xa93130,wood)
          level(g,146,()=>{
             g.sign('清华大学附属中学',0,6.528,.227,w-.933,.537,0xfae1a9)
             row(3,.371,v=>skin(g,0,5.241+v,.235,w-1.466,.089,0xe4b56f,wood))
          })
       }
       if(j!==1&&j!==5&&w>2.57){
          row(j===2?2:1,2.846,u=>officePane(ctx,g,u,4.753,.125))
       }
       if(j===5)drop(g,0,.147,R-.242,0x885542)
       return
    }
    basement(g,w,G,clay)
    lip(g,0,G-.189,.137,w+.251,.278,.213,cloud)
    for(const h of [3.787,7.464])lip(g,0,h,.085,w+.117,.242,.148,marble)
    const d=j===9
    if(d){
       adminEntry(ctx,g)
       row(2,2.338,u=>classWindow(ctx,g,u,8.726,.035,'class'))
    }else if(w>4.389){
       const n=max(1,round(w/3.461))
       rowOf(n,w,(u,k)=>{
          for(let m=0;m<3;m++){
             const Y=m*3.645
             classWindow(ctx,g,u,Y+1.226,.019,w>6?'staff':'class',.393)
             if(j===8&&k===1)machines(ctx,g,u,Y+.248,.022,.868,.818)
          }
       })
    }
 })
 // Close the two sides behind the rounded hall, including the small
 // gap at the return. Light slots stand just proud of the masonry.
 for(const [p,q]of [[r[0],[2.698,-1.783]],[[2.698,-1.783],r[7]]])
    rule(g,q,p,L=>{
       skin(g,0,.181,0,L,G-.162,claret,brick)
       for(const y of [8.079,10.938])lip(g,0,y,.11,L+.2,.227,.246,marble)
       row(max(1,round(L/2.781)),2.437,x=>classWindow(ctx,g,x,8.718,.073,'staff'))
    })
 // Teal, barrel-ended roof in the orthophoto and three pale rings
 // projecting over the higher southwest corner in the autumn photograph.
 const oval=Array.from({length:30},(_,i)=>{
    const a=TAU*i/30
    return [2.199+6.042*cos(a),-4.456+3.356*sin(a)]
 })
 g.cap([oval],R+.528,0x5f8475,tin)
 boundary(g,oval,w=>skin(g,0,R+.063,0,w,.464,0x536c64,tin))
 level(g,184,()=>{
    row(9,1.298,x=>{
       const dz=3.356*Math.sqrt(max(0,1-(x/6.042)**2))
       top(g,x+2.199,R+.546,-4.456+dz*.071,.079,dz*1.741,0x91a695,tin)
    })
 })
 const corner=[]
 for(let i=0;i<=10;i++)corner.push([-7.516+3.317*cos(PI+i*.151),4.69+3.238*sin(PI+i*.151)])
 corner.push([-1.678,1.447])
 for(let j=1;j<corner.length;j++)rule(g,corner[j],corner[j-1],L=>{
    for(const y of [10.999,11.555,12.099])lip(g,0,y,.033,L+.088,.176,.453,marble)
    if(j%3===1)post(g,0,10.421,-.193,.13,1.767,.126,metal,tin)
 })
 vent(ctx,g,-6.628,G,6.379,.814)
}
function offRows(ctx,g,w,f,n,front,grade=0,ac=false){
 rowOf(n,w,(x,j,t)=>{
    for(let i=grade;i<f;i++){
       const y=i*3.457+.166
       classWindow(ctx,g,x,y+.983,.033,front?'staff':t>3.827?'broad':'class',front?.339:.477)
       if(ac&&j%3===1)machines(ctx,g,x+t*.231,y+.222,.014,.848,.819)
    }
    if(j%6===3)drop(g,x+t*.453,.161,W-.431,0xdbbda6)
 })
}
function rear(ctx,g,b){
 sheet(g,b.rings,W,0x928976)
 boundary(g,clean(b.rings[0]),(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    basement(g,w,W,rust)
    parapet(g,w,W,lightStone)
    for(let i=1;i<4;i++)lip(g,0,3.456*i-.074,.154,w+.216,.293,.198,marble)
    if(c>.947&&w>30){
       rowOf(14,w,(u,j,t)=>{
          for(let i=0;i<4;i++){
             if(i===0&&(j===1||j===2))continue
             const y=i*3.457+.139
             classWindow(ctx,g,u,y+.861,.039,j%4>1?'white':'class',.559)
             if(i>0&&j%3===1)machines(ctx,g,u+t*.392,y+.221,.026,.831,.914)
          }
          if(j%4===2)drop(g,u+t*.461,.168,W-.403,0xc2aca1)
       })
       campusDoor(ctx,g,-w*.356,.019,5.041,2.832)
       return
    }
    if(w>29&&c<-.911){offRows(ctx,g,w,4,10,false,0,true);return}
    if(c<-.911&&w>7.971){
       offRows(ctx,g,w,4,2,true,3)
       return
    }
    if(s>.936&&w>8.236){
       for(const q of duo)for(let i=0;i<4;i++)classWindow(ctx,g,q*4.097,i*3.456+1.184,.028,'tall')
       return
    }
 })
 lift(g,-18.921,1.298,9.832,5.994,W,2.012,0x9b6248,0xa39b8c)
 for(const x of [-23.318,10.027,16.395])vent(ctx,g,x,W,3.554,.721)
 for(const x of [-5.492,6.232])top(g,x,W+.018,1.714,.104,9.718,0x666154,stone)
}
function annex(ctx,g,b){
 sheet(g,b.rings,A,0x85797a)
 boundary(g,clean(b.rings[0]),(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    basement(g,w,A,clay)
    parapet(g,w,A,pale)
    for(let i=1;i<3;i++)lip(g,0,i*3.712-.115,.126,w+.138,.293,.162,marble)
    if(c<-.92&&w>18){
       row(5,3.923,(u,j)=>{
          for(let i=0;i<3;i++){
             if(j===2&&!i)continue
             officePane(ctx,g,u,1.063+i*3.739,.064)
          }
       })
       campusDoor(ctx,g,0,.084,4.713)
    }else if(w>11.919){
       rowOf(round(w/3.749),w,(u,j,t)=>{
          for(let i=0;i<3;i++){
             officePane(ctx,g,u,1.019+3.697*i,.054)
             if(j%3===2)machines(ctx,g,u,3.698*i+.364,.028,.918,.774)
          }
          if(j===1)drop(g,u-t*.469,.188,A-.326)
       })
    }
 })
 corrugated(g,.273,-3.546,18.911,14.286,A+.084,0x8d8889,1,.249)
 lift(g,4.231,6.427,6.811,4.776,A,1.489,0x8b5747,0x8f8786)
 vent(ctx,g,-7.157,A,-6.878,.966)
 // The three-storey end seen beyond the sculpture has a fine dark edge.
 ironRail(g,2.289,-10.876,15.831,.0,A+.549,.593,0x666768)
 ironRail(g,-10.367,-3.366,13.487,Q,A+.573,.597,0x666768)
}
export function chengzhi(ctx){
 ctx.draw(627,office)
 ctx.draw(575,rear)
 ctx.draw(572,annex)
}
