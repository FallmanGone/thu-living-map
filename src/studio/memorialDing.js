// 成志学校旧址 · A low grey classroom wing beside the main avenue.
// The south-facing transverse return and the shorter rear classrooms
// remain separate down to their valleys. Local north is up the path.
import {
 PI,Q,BOTH,row,tint,close,middle,far,box,B,F,bead,rect,face,reveal,line,
 port,elevation,plinth,eaves,nameplate,joinery,flights,plumbing,plenum,candle,
 gable,hip,ridge,brick,IRON,STONE,WOOD
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'
import {chengzhi,notice,guard} from './memorialDingGate.js'
import {dingCourt} from './memorialDingCourt.js'

const grey=0x979487,cinder=0x8c887f,stone=0xb5a38b,cap=0x716358,frame=0x574336,
      eave=4.527,lead=0x66625d,sill=0x8d7963
const LW=-12.474,LE=-4.032,LS=10.329,NE=4.478,NW=-11.364,NZ=-10.329,
      EZ=-3.29,ES=4.896,E=16.841,WW=-16.842,WN=-2.574,WS=3.609
const a=[LE,6.869],b=[-2.059,ES]
function backDoor(ctx,g,x){
 const w=1.758,h=2.771,y=.648
 reveal(g,rect(x,y,w,h),0,.32,0xb7a789)
 joinery(g,x,y,-.287,w,h,0x40524d)
 B(g,x,.092,.181,w+.497,.558,.641,stone,.031)
 flights(g,x,.482,w+.551,.124,y,3,.956,0xc1b397)
 box(g,x,3.609,.464,w+.847,.126,1.409,sill)
 box(g,x,3.717,.477,w+.981,.056,1.491,lead,IRON)
 for(const s of BOTH)g.beam([x+s*1.028,3.024,.044],[x+s*1.028,3.593,1.111],.066,cap,4,IRON)
 candle(ctx,g,x+1.198,2.743,0,.784)
 g.threshold(x,.966,1.922,1.741,0,3.382)
}
function schoolWall(ctx,g,A,D,n,o={}){
 port(g,A,D,w=>{
    const {width=1.485,top=eave,door=-1,ac=[],c=grey,foot=1.192,h=2.349,screen=false,
           bars=1,pad=.149,pipes=0,plain=false,board=false,union=false,shift=0}=o
    const bays=[],extras=[]
    if(n)row(n,(w-2*pad)/n,(u,j)=>{
       const x=u+shift
       if(j===door){
          extras.push(rect(x,.648,1.758,2.771))
          backDoor(ctx,g,x)
       }else{
          bays.push([x,foot,width,h])
          if(ac.includes(j))cooling(g,x-.182,.366,.102,.926)
          if(screen)g.stock.place(g,'school-guard-'+width,t=>guard(t,width,h),x,foot,0)
       }
    })
    elevation(g,w,.041,top-.039,c,bays,extras,{wood:frame,d:.188,t:.086,
       high:.481,bars,head:cinder,shade:.384,sill,strip:0,dim:.448,opening:screen?0:.063})
    plinth(g,w,.642,stone,.056,1.354)
    if(!plain)eaves(g,w,top,cinder,lead,.309)
    if(pipes)for(const s of BOTH)if(pipes===s||pipes===2)plumbing(g,s*(w*.5-.201),0,.196,top-.159,cap)
    if(board)notice(g,1.63)
    if(union){
       nameplate(g,-1.346,2.538,.029,.733,.539,'清华大学工会',0xc2ad7e)
       middle(g,()=>{
          bead(g,.442,2.923,.126,.191,.653,.224,0x867c6f,IRON)
          g.cyl(.442,3.382,.191,.089,.116,.201,sill,7,IRON)
          for(const s of BOTH)line(g,.463+s*.072,3.498,.427+s*.036,top-.327,.158,.032,.032,lead,IRON)
       })
    }
 })
}
function shell(ctx,g,ivy){
 const front={screen:true,ac:[1,2,6],pipes:1,width:1.47,pad:.154}
 schoolWall(ctx,g,b,[E,ES],8,front)
 schoolWall(ctx,g,[E,ES],[E,EZ],3,{width:1.151,plain:true,pipes:2})
 schoolWall(ctx,g,[E,EZ],[NE,EZ],5,{c:cinder,width:1.374,pipes:-1,ac:[1]})
 schoolWall(ctx,g,[NE,EZ],[NE,NZ],2,{c:cinder,plain:true,pipes:1})
 schoolWall(ctx,g,[NE,NZ],[NW,NZ],5,{door:3,pipes:2,ac:[0,1],screen:true,width:1.47})
 schoolWall(ctx,g,[NW,NZ],[NW,WN],3,{foot:1.894,h:1.37,width:1.01,plain:true,pipes:-1})
 const low={top:4.114,c:cinder,width:1.276,foot:1.332,h:1.868}
 schoolWall(ctx,g,[NW,WN],[WW,WN],2,low)
 schoolWall(ctx,g,[WW,WN],[WW,WS],2,{...low,pipes:2})
 schoolWall(ctx,g,[WW,WS],[LW,WS],2,low)
 schoolWall(ctx,g,[LW,WS],[LW,LS],2,{width:1.223,pipes:1})
 schoolWall(ctx,g,[LW,LS],[LE,LS],0,{board:true,plain:true})
 // The pair of narrow windows to the left, one deep arch and then
 // eight wider bays beyond the shoulder of the arch.
 schoolWall(ctx,g,[LE,LS],a,2,{screen:true,width:.812,bars:0,pad:.554,shift:.384,union:true})
 port(g,a,b,w=>chengzhi(ctx,g,w,grey))
}
function roof(g){
 const tile=0xab9b86,over=.342,rise=1.382
 const end=(x,z,a,w,h,c=grey,opening=true)=>{
    g.frame(x,z,a,()=>{
       const t=over*h/(w*.5+over)
       const shape=[[-w*.5,eave-.224],[w*.5,eave-.224],[w*.5,eave+t],[0,eave+h],[-w*.5,eave+t]]
       face(g,shape,[],0,c,brick)
       if(opening){
          plenum(g,0,eave+.304,.024,.847,.36)
          bead(g,0,eave+.21,.123,1.047,.111,.224,stone)
       }
    })
 }
 // The cross-gable is clipped to the main ridge at the northern end.
 const x=(LE+LW)*.5,z=(ES+EZ)*.5,Z=(NZ+EZ)*.5
 const options={over,warm:false,facing:cap,trim:.115}
 const L=x-.092
 gable(g,(E+L+over)*.5,eave,z,E-L+over,ES-EZ+2*over,rise,tile,options)
 end(E,z,-Q,ES-EZ,rise)
 gable(g,(NW+NE)*.5,eave,Z,NE-NW+2*over,EZ-NZ+2*over,1.236,0xa3937c,options)
 end(NE,Z,-Q,EZ-NZ,1.236,cinder)
 end(NW,Z,Q,EZ-NZ,1.236,cinder)
 const z0=-2.824
 g.frame(x,(LS+over+z0)*.5,Q,()=>gable(g,0,eave,0,LS+over-z0,LE-LW+over*2,1.436,0xb0a087,options))
 end(x,LS,0,LE-LW,1.436,grey,false)
 end(x,z0,PI,LE-LW,1.436,cinder,false)
 // Close the short returns hidden by intersecting tiled overhangs.
 box(g,-11.861,3.908,.442,1.242,.683,6.265,cinder,brick)
 box(g,-7.671,4.34,-3.081,7.402,.238,1.452,cap)
 box(g,-3.836,4.314,5.183,1.458,.224,1.391,0x8d7b67)
 g.slab([[[LE-.185,ES-.531],[LE-.175,a[1]],[b[0],ES-.219]]],4.294,.199,0x90816d,STONE)
 hip(g,(WW+LW+1.535)*.5,4.112,(WN+WS)*.5,LW-WW+2.241,WS-WN+.638,0,2.043,1.007,0x897661,{warm:false})
 middle(g,()=>{
    // Short lead gutter at the rear valley.
    box(g,-4.493,4.598,EZ,17.891,.119,.211,lead,IRON)
 })
}
export function ding(ctx,g,bed,ivy){
 shell(ctx,g,ivy)
 roof(g)
 dingCourt(ctx,g,bed)
}
