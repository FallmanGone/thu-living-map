// 23 through 28 sit between the two arms of the stream and Dingxiang.
// The roof groups and connecting elbow are specific to each footprint.
import {site,edges,duo,row,Q,round,max,tint,skin,lip,bead,ledge,terrace,apron,drop,bay,cooler,
  housing,brick,roof,M,duct} from './studentKit.js'
import {collectors,tanks,silverCap} from './studentSolar.js'
import {galleries,windowCourse} from './studentBalconies.js'
import {staircase,arches,fireEscape} from './studentArches.js'
const P=.432,R=2.983,E=6*R+P
const stock=[0xbd7858,0xb9704f,0xba7552,0xb16b4b,0xc17958,0xae634b]
const wallStone=0xd7b08c
function cap(ctx,g,n){
 const h=E
 const pv=(x,z,w,d,k,m=3)=>collectors(ctx,g,x,h,z,w,d,k,m,n%2?0x4f6974:0x526976)
 function shaft(x,z,angle=0,size=1){
    g.frame(x,z,angle,()=>{
       housing(g,0,h,0,3.847*size,3.125,1.852,0xb09b83,0x817964)
       tanks(ctx,g,-.276,h,-2.784,1,.012,.839)
       silverCap(g,-1.134,h,2.576,1.353)
       silverCap(g,.978,h,2.726,1.121)
    })
 }
 if(n===28){
    pv(-12.881,-20.67,11.249,10.239,5)
    pv(2.128,-20.572,13.572,10.439,6)
    shaft(13.483,-20.024,0,1.537)
    shaft(-23.328,-20.457,0,1.153)
    pv(-8.427,19.472,12.352,10.916,5)
    pv(6.97,19.548,13.711,10.781,6)
    shaft(17.353,19.238,0,1.103)
    g.frame(23.292,-5.88,Q,()=>{
       pv(-8.449,0,12.867,8.48,6,3)
       pv(9.342,.162,12.417,8.649,5,3)
       duct(g,-15.811,h+.142,4.977,15.838,4.977,.318,.362,0xa39986)
    })
    return
 }
 if(n===24||n===25){
    pv(-10.372,.07,18.327,9.664,7)
    pv(12.435,.091,15.369,9.381,6)
    shaft(1.703,1.143,0,1.048)
    for(const t of duo)silverCap(g,t*21.111,h,-3.421)
    return
 }
 if(n===27){
    pv(3.823,.069,41.252,8.203,14,2)
    shaft(-19.651,-.037,0,1.243)
    return
 }
 const panels=n===23?[
    [-27.894,1.29,14.308],[-5.925,1.378,10.003],[6.608,-.971,10.681],[27.532,-.946,15.431]
 ]:[
    [-25.567,1.108,15.504],[-8.511,1.038,10.16],[6.124,-1.148,12.317],[27.328,-1.174,12.001]
 ]
 for(const [x,z,w] of panels)pv(x,z,w,n===23?10.263:9.337,round(w/2.874))
 shaft(n===23?-15.204:-15.688,1.825,0,n===23?1.401:.839)
 shaft(n===23?16.024:16.821,-.466,0,n===23?1.193:1.32)
}
function end(g,w,b){
 apron(g,w,.518,0x96795f)
 skin(g,0,P,0,w,E-P,b,brick)
 bay(g,0,P,.113,w*.341,R*6,6,1,tint(b,.871),0x5d4a37,.41,.627,brick,'arch')
 for(const t of duo){
    const u=t*w*.187
    bead(g,u,.111,.138,.244,E-.049,.339,tint(b,.854),brick)
    drop(g,t*(w*.5-.623),.147,E-.19,0x8d735d)
 }
 for(let j=0;j<6;j++){
    lip(g,0,P+j*R+.391,.284,w*.229,.143,.288,wallStone)
    if(j===1||j===5)lip(g,0,P+j*R-.119,.227,w,.177,.281,0xc98d63,brick)
 }
}
function light(ctx,g,w,b,n,shade=false){
 if(w<2.68){
    skin(g,0,P,0,w,E-P,b,brick)
    return
 }
 const wall=.458,p=w-2*wall,k=max(1,round(p/3.383))
 galleries(ctx,g,p,R,6,b,{y:P,d:1.017,n:k,low:1,pier:true,brickFront:true,
    trim:wallStone,screen:shade})
 for(const t of duo){
    const u=t*(w-wall)*.5
    bead(g,u,P,.089,wall,E-P,.194,b,brick)
    if(w>=8.63)drop(g,u,.261,E-.083,0x825d47)
 }
 arches(g,p,k,1.047,E-.089)
 M(g,()=>row(k,p/k,(x,j)=>{
    lip(g,x,P+.397,.268,.746*p/k,.139,.287,wallStone)
    if(j%2===0)cooler(ctx,g,x-.336,P-.095,.071,.824)
 }))
}
function rowOfRooms(ctx,g,w,n,b,id,recess=false){
 apron(g,w,.51,0x927659)
 const gate=id===1,featured=n===28
 const width=gate?5.873:4.139
 const s=recess?2.176:.064
 const size=(w-width)*.5-s
 for(const t of duo)g.frame(t*(width+size)*.5,0,0,()=>{
    light(ctx,g,size,b,n,n===27||featured)
    if(s>.1)skin(g,t*(size+s)*.5,P,0,s,E-P,b,brick)
 })
 staircase(ctx,g,width,R,6,P,b,gate,gate?g.b.name:'',n===23||n===26?0:1)
 lip(g,0,P+.079,.126,w,.116,.141,0x9f8261)
}
function elbow(ctx,g,w,b){
 const W=6.247
 apron(g,w,.566,0x96775c)
 for(const t of duo)g.frame(t*(w+W)*.25,0,0,()=>{
    const broad=(w-W)*.5
    windowCourse(g,broad,R,6,b,1,{ww:.421,y:P,style:'arch'})
    drop(g,t*broad*.351,.21,E-.044,0x8b6755)
    for(let j=1;j<=5;j++)lip(g,0,P+j*R-.028,.251,broad,.188,.261,wallStone)
 })
 staircase(ctx,g,W,R,6,P,b,true,g.b.name,1)
}
function shape(ctx,id,n){
 const g=site(ctx,id),r=g.b.rings[0],b=stock[n-23]
 g.cap([r],E,0x948c7f,roof)
 edges(g,r,(w,i)=>{
    if(n===28&&(i===0||i===4))fireEscape(ctx,g,w,b,R,P)
    else if(n===28&&i===6)elbow(ctx,g,w,b)
    else if(w<3.3){
       skin(g,0,.021,0,w,E,b,brick)
       apron(g,w,.534,0x96765c)
    }else if(w<16.001)end(g,w,b)
    else{
       // Keep the outer corner of 28 solid where it returns into the wings.
       const door=n===23?i===1:n===26?i===4:n===27?i===2:n===28?false:i===1
       const wide=n===28&&i===8
       const hollow=n===28&&i>=1&&i<=3
       if(wide)row(2,w/2,u=>g.frame(u,0,0,()=>rowOfRooms(ctx,g,w*.5,n,b,0)))
       else rowOfRooms(ctx,g,w,n,b,door?1:0,hollow)
    }
    ledge(g,0,E-.273,0,w+.084,.363,.228,0xc49a73)
    terrace(g,w,E,tint(b,.974),wallStone,.569,.263)
 })
 cap(ctx,g,n)
 g.emit()
}
export function riverHouses(ctx){
 for(const [i,n] of [[508,23],[503,24],[504,25],[467,26],[468,27],[505,28]])shape(ctx,i,n)
}
