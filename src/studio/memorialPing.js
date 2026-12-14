// 平斋. Two narrow rows of rooms meet the stair block off centre.
// From the street the pale, high third storey marks the bay over the
// porch. Its octagon is relief work in stone, not a floating label.
import {
 PI,Q,BOTH,row,abs,level,tint,middle,close,far,box,B,F,bead,band,trim,
 elevation,plinth,plumbing,port,rect,reveal,line,dot,studs,nameplate,joinery,flights,
 lamp,plenum,hip,steel,brick,WOOD,IRON,STONE
} from './memorialBrick.js'
import {
 top,y1,y2,y3,primary,wing,bays,course,hem,lintels,foot
} from './memorialHalls.js'
import {cooling} from './memorialLab.js'
import {crossRoof} from './memorialHallsRoof.js'
import {pingGround} from './memorialPingCourt.js'

const apricot=0xd38a61,amber=0xc67a54,dark=0xab6549,ash=0xa0998d,
  faceStone=0xc4b6a6,pale=0xd6cab3,cream=0xe7cba9,lead=0x605c54,rust=0x534336
const bars=[[-28.722,28.717,-14.726,-7.036],[-28.961,28.964,7.626,14.728]]
const link=[-3.307,5.853],centre=1.273
function frontWall(g,w){
 const H=4.772
 // Eight full bays each side. The three lights over the door share a
 // single sill. The middle pair is higher than the two single panes.
 const windows=[]
 for(const s of BOTH){
    const span=(w*.5-s*centre-1.549)/8
    row(8,span,(t,i)=>{
       const u=s*(1.549+span*4+t)
       for(const y of [y1,y2,y3])windows.push([u,y,1.387,1.908])
       if(i===2||i===6)plumbing(g,u+s*span*.5,.134,.144,11.236,0xd0c3b2)
       if(i<4||i===6&&s<0)cooling(g,u,y3-.768,.032,.994)
       if(i===0||i===2&&s<0)cooling(g,u,y2-.805,.035,.934)
       if(i===4&&s>0)cooling(g,u,y1-.733,.03,.869)
    })
 }
 for(const y of [y2,y3]){
    windows.push([0,y,1.105,1.908])
    for(const s of BOTH)windows.push([s*1.031,y,.543,1.908,{bars:0,strip:2,opening:0}])
    cooling(g,0,y-.509,.162,1.257)
    middle(g,()=>{
       for(const s of BOTH){
          g.beam([s*.367,y-.199,.149],[s*.672,y-.176,.207],.032,0xd0c8b2,6,IRON)
          g.beam([s*.668,y-.176,.207],[s*1.604,y+.049,.115],.028,0xd0c8b2,6,IRON)
          g.beam([s*1.604,y+.049,.115],[s*1.712,y+1.563,.113],.029,0xd0c8b2,6,IRON)
          g.beam([s*1.712,y+1.563,.113],[s*1.543,y+1.679,.003],.028,0xd0c8b2,6,IRON)
       }
    })
 }
 const door=rect(centre,.157,2.238,3.409)
 const aligned=windows.map(([x,...rest])=>[x+centre,...rest])
 g.frame(-centre,0,0,()=>elevation(g,w,.047,top-.059,apricot,aligned,[door],primary))
 lintels(g,windows,0xb56a49,true)
 for(const s of BOTH){
    const W=w*.5-s*centre,U=W-1.288
    g.frame(s*(W-U*.5),0,0,()=>{
       plinth(g,U,.612,foot)
       course(g,U,1.092,0xc9ad88)
       course(g,U,4.17,0xb2714c)
    })
    g.frame(s*(W+H)*.5,0,0,()=>hem(g,W-H,apricot,0xdcc19e))
 }
 // A band of angled headers between the three-light openings.
 close(g,()=>row(6,.468,u=>{
    for(const s of BOTH){
       const x=u+s*.223
       for(let j=0;j<8;j++)line(g,u,6.937+j*.112,x,6.788+j*.112,.013,.014,.013,0xb97950,STONE)
    }
 }))
}
function seal(g){
 // The shield above the entrance carries a small, geometric 平.
 const ox=0,oy=11.116,z=.702
 const outline=[[-.553,-.189],[-.314,-.461],[.318,-.461],[.553,-.193],[.553,.189],[.318,.461],[-.314,.461],[-.553,.189]]
 const draw=(a,b,p,d,c)=>line(g,ox+a[0],oy+a[1],ox+b[0],oy+b[1],p,d,d,c,STONE)
 const strokes=[
    [[-.318,.246],[.32,.246]],[[-.394,-.056],[.39,-.056]],[[0,-.371],[0,.247]],
    [[-.247,.149],[-.169,.008]],[[.247,.149],[.169,.008]]
 ]
 for(const [offset,width,c] of [[0,.098,0xab865f],[.04,.067,0xf2d397]]){
    for(let i=0;i<8;i++)draw(outline[i],outline[(i+1)%8],z+offset,width,c)
    for(const [A,D] of strokes)draw(A,D,z+offset,width*.897,c)
 }
}
function attic(g){
 const w=9.594
 B(g,0,10.117,-.349,w,2.018,1.857,cream,.034)
 box(g,0,12.064,-.371,w+.167,.17,1.984,0xba9269)
 box(g,0,12.205,-.349,w+.514,.134,2.262,0x906f55)
 B(g,0,12.328,-.329,w+.647,.146,2.308,faceStone,.021)
 middle(g,()=>{
    g.flat(0,12.486,.026,w+.366,1.367,0xa4917d,0,STONE)
    studs(g,0,11.973,.739,w,.436,.261,.194,.143,0xdfbc8c)
    bead(g,0,12.186,.784,w+.537,.107,.133,0xd8b179)
    bead(g,0,12.388,.919,w+.649,.081,.18,pale)
    for(const s of BOTH){
       B(g,s*4.659,10.251,.551,.172,1.779,.176,0xe2bd92,.023)
       box(g,4.715*s,11.579,-.679,.146,.656,2.874,cream)
    }
 })
 seal(g)
}
function pier(g,x,z,w,d,front=true){
 const h=front?5.544:5.133
 B(g,x,.148,z,w,h-.054,d,0xb3a99b,.053)
 B(g,x,.144,z,w+.077,.358,d+.067,ash,.034)
 B(g,x,h-.144,z,w+.098,.261,d+.111,faceStone,.044)
 B(g,x,h+.084,z,w+.044,.166,d+.066,pale,.053)
 const v=z+d*.5
 for(const s of BOTH){
    bead(g,x+s*(w*.5-.112),.285,v+.047,.135,h-.313,.088,faceStone)
    bead(g,x+s*(w*.5-.171),.296,v+.077,.057,h-.388,.057,0xd7c7b3)
 }
 // The suspended stone pendants stop well above shoulder level.
 B(g,x,h-1.904,v+.079,.346,1.087,.176,faceStone,.026)
 B(g,x,h-1.739,v+.182,.22,.643,.128,pale,.027)
 B(g,x,h-2.047,v+.056,.188,.164,.144,0xb3a597,.024)
 middle(g,()=>{
    F(g,x,h-1.029,v+.177,.293,.029,lead,STONE)
    F(g,x,h-1.806,v+.186,.294,.046,ash,STONE)
    F(g,x,h-2.051,v+.152,.183,.052,ash,STONE)
 })
}
function porch(ctx,g){
 const w=2.238,y=.282,z=2.173
 reveal(g,rect(0,.157,2.238,3.409),0,.639,faceStone,STONE)
 joinery(g,0,y,-.512,w,3.277,rust)
 trim(g,0,y,-.084,2.351,3.423,.271,cream,.182)
 B(g,0,.07,1.014,4.376,y-.069,3.253,ash,.019)
 flights(g,0,2.626,4.497,.148,y,1,.364,faceStone)
 B(g,0,3.659,1.404,4.548,.416,2.886,ash,.028)
 for(const s of BOTH){
    const x=s*1.795
    pier(g,x,z,1.008,1.112)
    pier(g,x,.355,.966,.737,false)
    box(g,x,3.968,1.293,1.043,.918,2.243,faceStone)
    box(g,x,4.852,1.256,1.071,.145,2.244,pale)
    nameplate(g,s*1.127,1.799,.115,.386,.192,'',0xcca061)
    middle(g,()=>{
       F(g,x,3.962,2.972,.278,.036,0x8c7967,STONE)
       for(const v of BOTH)box(g,s*2.305,4.182,1.207+v*.349,.065,.351,.103,pale)
    })
 }
 B(g,0,3.576,z+.17,3.156,.966,.641,faceStone,.026)
 B(g,0,4.482,z+.121,3.082,.161,.746,pale,.012)
 B(g,0,4.624,z+.089,2.944,.47,.599,0xb0a495,.019)
 B(g,0,5.026,z+.061,2.966,.206,.768,faceStone,.019)
 B(g,0,5.172,z+.097,3.032,.185,.878,0xd0c2b1,.026)
 middle(g,()=>{
    studs(g,0,4.697,2.587,2.821,.207,.168,.157,.279,faceStone)
    bead(g,0,4.963,2.637,2.962,.09,.188,pale)
    row(3,1.191,x=>F(g,x,3.689,2.669,.011,.677,tint(faceStone,.864),STONE))
    g.flat(0,4.082,1.072,2.456,1.607,0x796d61,0,STONE)
 })
 for(const s of BOTH){
    const a=s>0?'平':'齋'
    g.sign(a,s*.492+.019,4.001,2.679,.52,.576,0x93806e)
    g.sign(a,s*.492,4.028,2.702,.518,.575,0x433a37)
 }
 lamp(ctx,g,0,3.313,1.847,.648)
 g.threshold(0,1.663,2.512,2.786,0,3.347)
}
function landings(g){
 // Two small projecting steel platforms visible in the east-end view.
 for(const y of [4.098,7.626]){
    const z=.632
    box(g,0,y,z,2.485,.122,1.31,0x514945,IRON)
    far(g,()=>{
       for(const s of BOTH){
          box(g,s*1.198,y,.673,.067,1.073,.069,steel,IRON)
          box(g,s*1.198,y+.976,.641,.076,.071,1.363,steel,IRON)
          g.beam([s*.915,y-.783,.013],[s*.915,y+.011,1.198],.044,steel,5,IRON)
       }
       box(g,0,y+.917,1.247,2.512,.084,.082,steel,IRON)
       box(g,0,y+.441,1.247,2.496,.059,.051,steel,IRON)
    })
    middle(g,()=>{
       row(8,.337,x=>box(g,x,y+.049,1.246,.039,.898,.038,steel,IRON))
       for(const s of BOTH)row(5,.249,v=>box(g,s*1.196,y+.039,.621+v,.037,.89,.038,steel,IRON))
    })
 }
}
function westPorch(g){
 // A small lower roof at the foot of the inner western face. The
 // shadow and the short return in the survey define its extent.
 const x=-10.417,z=5.862
 box(g,x,.037,z+.211,14.317,3.412,3.281,dark,brick)
 g.frame(x,4.018,PI,()=>{
    const window=bays(4,3.477).filter(([,y])=>y===y1)
    g.frame(0,.035,0,()=>elevation(g,14.379,.118,3.319,amber,window,[],{...primary,d:.195}))
    plinth(g,14.386,.636,foot)
 })
 g.frame(-17.559,z,Q,()=>{
    joinery(g,0,.271,.037,2.431,2.921,rust)
    box(g,0,.074,.291,2.826,.187,.682,faceStone)
 })
 hip(g,x,3.437,z,14.856,4.256,11.127,0,.939,0x73705e,{warm:false})
}
export function ping(ctx,g,bed,ivy){
 const [[L,R,N,S],[A,D,Z,F]]=bars,[W,E]=link
 g.frame(centre,F,0,()=>{
    // The doorway and crest follow the stair axis. The easternmost bay
    // is shortened on the road, while the west side gains the difference.
    frontWall(g,D-A)
    attic(g)
    porch(ctx,g)
 })
 g.frame((L+R)*.5,N,PI,()=>wing(ctx,g,R-L,17,{c:amber,sash:primary,entry:true,drain:true,air:[[2,y2],[6,y3],[14,y3]]}))
 for(const s of BOTH){
    const X=s>0?E:W,U=s>0?D:A,T=s>0?R:L
    g.frame(U,(Z+F)*.5,-s*Q,()=>{
       wing(ctx,g,F-Z,2,{c:amber,sash:primary})
       if(s>0)landings(g)
    })
    g.frame(T,(N+S)*.5,-s*Q,()=>wing(ctx,g,S-N,2,{c:amber,sash:primary}))
    g.frame((X+T)*.5,S,0,()=>wing(ctx,g,abs(X-T),7,{c:amber,sash:primary,drain:true,air:[[2,y3],[3,y2]]}))
    g.frame((X+U)*.5,Z,PI,()=>{
       wing(ctx,g,abs(X-U),7,{c:0xbb704d,sash:primary,
         plants:s>0?[ivy,-6.118,4.1,7.903,33]:null,skip:(x,y)=>s<0&&x<2.443&&y===y1})
    })
    g.frame(X,(S+Z)*.5,-s*Q,()=>wing(ctx,g,Z-S,5,{c:0xc47a52,entry:s>0,sash:primary,air:s>0?[[3,y3]]:[]}))
 }
 crossRoof(g,bars,[link],0x7d796d,1.625)
 westPorch(g)
 pingGround(ctx,g,bed)
}
