// 荷二楼. The official address includes a third floor. On the survey
// the long roof has two contrasting halves and one small interruption
// on the ridge. The arrangement of the offices behind it is approximate.
import {
 PI,Q,BOTH,row,abs,tint,level,far,middle,close,F,B,box,trim,bead,
 elevation,rect,reveal,pane,joinery,plinth,eaves,plumbing,gable,segment,
 plenum,flights,candle,lamp,nameplate,vertical,IRON,WOOD,STONE,GLASS,brick
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'
import {heWalk} from './memorialHeWalk.js'

const X=25.686,Z=6.048,top=10.972,pitch=3.425
const brickWall=0xc59872,amber=0xc9956e,warm=0xbc835d,grit=0x9f8f7a,
      cream=0xe7cfaa,stone=0xd0b794,copper=0xb3a68c,zinc=0x9c9587,pewter=0x787366,
      wood=0x68503f,shade=0x7a5542
const frame={d:.184,bars:2,strip:0,high:.726,head:0xb07c57,sill:0xd7bb97,
   wood:0x866650,t:.072,dim:.507,opening:.078,shade:.163,density:.044}
const floors=[1.257,4.515,7.837]
function office(g,w,n,entry,plants){
 const span=w/n,windows=[]
 row(n,span,(x,j)=>{
    if(entry&&j===(n-1)/2)return
    for(const y of floors){
       const guard=y===floors[0]&&(j%4===0||!entry&&j%2===0)
       windows.push([x,y,1.936,1.908,guard?{grille:true}:undefined])
    }
    if(n>5&&j>0&&j%5===2&&j!==(n-1)/2)plumbing(g,x+span*.493,.177,.156,top-.354,0xb0a08b)
    if(n>5&&!entry&&j%3===1)cooling(g,x,floors[j%2+1]-.974,.121,.962)
 })
 const holes=entry?[rect(0,.257,2.153,2.712)]:[]
 elevation(g,w,.071,top-.121,entry?brickWall:warm,windows,holes,frame)
 if(entry)for(const s of BOTH)g.frame(s*(w+2.466)*.25,0,0,()=>plinth(g,(w-2.466)*.5,.747,grit))
 else plinth(g,w,.764,grit)
 for(const y of [3.762,7.061]){
    if(y<4&&!entry)continue
    bead(g,0,y,.077,w,.102,.119,0xb18160,brick)
    middle(g,()=>F(g,0,y+.108,.029,w,.027,0xd9a985,brick))
 }
 for(const s of BOTH){
    const x=s*(w*.5-.334)
    bead(g,x,.749,.12,.504,9.762,.139,0xb6815e,brick)
    middle(g,()=>row(4,1.876,t=>bead(g,x,5.664+t,.149,.567,.227,.185,0xc9936d,brick)))
 }
 eaves(g,w,top,stone,0x786853,.414)
 if(plants)plants.cover(g,3.739,.271,7.386,windows,{x:2.328,name:493,depth:.124,amount:.587,grade:.888})
}
function door(ctx,g){
 const y=.591
 reveal(g,rect(0,.257,2.153,2.712),0,.243,stone,STONE)
 joinery(g,0,y,-.179,2.153,2.36,wood,0,2)
 trim(g,0,y,.064,2.34,2.483,.132,shade,.117,WOOD)
 B(g,0,.149,.351,3.831,y-.144,1.444,stone,.031)
 flights(g,0,1.016,3.674,.144,y,3,.979,stone,.173)
 B(g,0,2.959,.591,4.061,.205,1.861,stone,.037)
 B(g,0,3.137,.641,4.16,.127,1.946,copper,.02,IRON)
 for(const s of BOTH){
    B(g,s*1.456,.531,.116,.541,2.504,.357,amber,.031,brick)
    B(g,s*1.451,.301,.153,.607,.411,.441,grit,.037)
    B(g,s*1.456,2.786,.162,.589,.178,.434,stone,.023)
    candle(ctx,g,s*1.432,2.417,.33,.651)
    middle(g,()=>g.beam([s*1.463,2.322,.379],[s*1.488,3.015,1.178],.043,pewter,5,IRON))
 }
 B(g,0,3.091,1.539,2.139,.602,.133,0x654832,.023,WOOD)
 trim(g,0,3.163,1.621,2.002,.482,.059,0xbe9664,.048,WOOD)
 g.sign('荷二楼',0,3.393,1.673,1.633,.423,0xf6d996)
 for(const x of [-1.458,1.464])nameplate(g,x,1.771,.32,.424,.596,'',x>0?0xbc9663:0xada797)
 // A pair of tall, narrow stair lights between the floors.
 B(g,0,3.283,.053,3.248,7.119,.319,amber,.029,brick)
 for(const s of BOTH){
    bead(g,s*1.298,3.293,.332,.364,7.126,.216,0xb2815d,brick)
    bead(g,s*1.296,10.256,.383,.452,.119,.288,0xe2c49d)
 }
 for(const v of [3.956,7.183]){
    F(g,0,v,.244,2.156,2.787,0x413d33,WOOD)
    pane(g,0,v+.098,.261,1.946,2.622,{wood:wood,bars:2,high:.616,t:.083,extra:true})
    trim(g,0,v,.334,2.177,2.858,.168,cream,.116)
    bead(g,0,v-.083,.438,2.279,.144,.363,stone)
    middle(g,()=>{
       for(const s of BOTH)bead(g,.877*s,v-.213,.343,.152,.167,.227,grit)
       row(6,.341,t=>F(g,t,v+2.741,.425,.024,.11,0xbc976e,STONE))
    })
 }
 g.threshold(0,.638,2.431,1.779,0,2.532)
 lamp(ctx,g,0,2.795,.664,.327)
}
function paleRoof(g){
 const rise=2.152,over=.527
 box(g,0,top-.177,0,2*(X+over)-.171,.174,2*(Z+over)-.123,zinc)
 gable(g,0,top,0,2*(X+over),2*(Z+over),rise,0xa9a595,{
    header:0xb78868,over,wide:1.488,length:1.224,warm:false,facing:0x877c66,top:false
 })
 const ridge=top+rise
 B(g,0,ridge-.044,0,2*(X+over)+.177,.163,.368,0xc6b999,.021,IRON)
 middle(g,()=>row(23,2.226,x=>box(g,x,ridge-.044,0,.049,.183,.391,zinc,IRON)))
 // A short capped interruption, roughly the width of one sash.
 B(g,-.178,ridge-.538,.187,1.372,.849,1.98,pewter,.025,IRON)
 B(g,-.181,ridge+.259,.188,1.471,.146,2.088,zinc,.029,IRON)
 plenum(g,-.179,ridge-.238,1.125,1.069,.351,3)
 for(const s of BOTH)g.frame(s*X,0,-s*Q,()=>{
    plenum(g,0,top+.427,.074,1.391,.688,5)
    for(const v of BOTH)segment(g,[v*(Z+.249),top+.031,.188],[0,ridge-.099,.188],.141,0xcaae87,STONE)
 })
}
export function heTwo(ctx,g,bed,ivy){
 g.frame(0,Z,0,()=>{office(g,2*X,15,true);door(ctx,g)})
 g.frame(0,-Z,PI,()=>office(g,2*X,15,false))
 for(const s of BOTH)g.frame(s*X,0,-s*Q,()=>office(g,2*Z,3,false,s===1?ivy:null))
 paleRoof(g)
 heWalk(ctx,g,bed)
}
