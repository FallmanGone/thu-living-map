// 新斋. The three long roofs and four open courts follow the 王 plan.
// Their offsets are intentionally different on the two sides of the spine.
import {
 PI,Q,BOTH,row,abs,box,F,B,bead,studs,plumbing,plinth,hip,elevation,
 middle,IRON,STONE,brick
} from './memorialBrick.js'
import {wing,top,y1,y2,y3,hallSash,bays,hem,course,lintels,foot} from './memorialHalls.js'
import {crossRoof} from './memorialHallsRoof.js'
import {xinPortal} from './memorialXinPortal.js'
import {xinGround} from './memorialXinCourt.js'

const bars=[[-28.91,28.918,-27.036,-20.834],[-28.621,28.184,-.776,5.228],[-28.219,28.196,21.115,27.038]]
const links=[[-4.932,4.693],[-4.608,3.895]]
const red=0xbf7553,peach=0xd28962,salmon=0xc97d57,dark=0xac6246,slate=0x797467
const returns=[[-28.219,-23.642,16.821],[25.015,28.196,16.443]]
function south(g,w){
 const windows=bays(7,w/7,{grills:true})
 elevation(g,w,.103,top-.12,peach,windows,[],hallSash)
 plinth(g,w,.668,foot)
 course(g,w,1.11,0xd3ae86)
 course(g,w,4.167,0xb97852)
 hem(g,w,peach,0xdcb991)
 lintels(g,windows,0xb36a4e,true)
 for(const x of [-w*5/14,w*3/14])plumbing(g,x,.162,.151,11.235,0xb1967a)
}
function rooms(ctx,g,W,E,z,a,n,options){
 g.frame((W+E)*.5,z,a,()=>wing(ctx,g,E-W,n,options))
}
function outer(ctx,g){
 const [[L,R,N],[A,D,Z,F],[W,E,B,S]]=bars
 rooms(ctx,g,L,R,N,PI,17,{c:red,entry:true,drain:true})
 for(const s of BOTH){
    for(const [x,z,d] of [
      [s>0?R:L,(bars[0][3]+N)*.5,bars[0][3]-N],
      [s>0?D:A,(Z+F)*.5,F-Z]
    ])g.frame(x,z,-s*Q,()=>wing(ctx,g,d,2,{c:salmon,shaft:true}))
    const J=s>0?E:W,U=s>0?4.569:-4.569
    g.frame((J+U)*.5,S,0,()=>south(g,abs(J-U)))
    const [X,Y,N0]=returns[s<0?0:1]
    // Both ends turn into the southern courts. The western return is
    // noticeably broader than the pair of windows across the east.
    g.frame(J,(N0+S)*.5,-s*Q,()=>wing(ctx,g,S-N0,3,{c:salmon,drain:true}))
    rooms(ctx,g,X,Y,N0,PI,1,{c:red})
    g.frame(s<0?Y:X,(N0+B)*.5,s*Q,()=>wing(ctx,g,B-N0,1,{c:red}))
    box(g,(X+Y)*.5,11.112,(N0+B)*.5,Y-X,.324,B-N0+.001,0xb37654)
    hip(g,(X+Y)*.5,11.448,(N0+B)*.5+.942,Y-X+.74,B-N0+2.714,0,4.116,1.017,slate,{warm:false})
 }
 g.frame(0,S+.206,0,()=>xinPortal(ctx,g))
}
function inner(ctx,g,ivy){
 for(let i=0;i<2;i++){
    const [west,east,,N]=bars[i],[L,R,S]=bars[i+1],[W,E]=links[i]
    for(const s of BOTH){
       const X=s<0?W:E
       const m=i===0?(s<0?L:R):(s<0?returns[0][1]:returns[1][0])
       const north=s<0?west:east
       g.frame((X+north)*.5,N,0,()=>wing(ctx,g,abs(X-north),7,{
          c:salmon,drain:true,plants:s>0&&i===0?[ivy,7.238,4.164,7.914,24]:null
       }))
       g.frame((X+m)*.5,S,PI,()=>wing(ctx,g,abs(X-m),i?6:7,{
          c:red,drain:true,plants:s<0&&i?[ivy,4.711,4.773,7.056,55]:null
       }))
       g.frame(X,(N+S)*.5,-s*Q,()=>wing(ctx,g,S-N,i?5:7,{c:i?red:salmon,entry:s===(i?1:-1)}))
    }
 }
}
export function xin(ctx,g,bed,ivy){
 outer(ctx,g)
 inner(ctx,g,ivy)
 crossRoof(g,bars,links,slate,1.523)
 xinGround(ctx,g,bed)
}
