// The reception desk at 甲所. Three steps, pale return around the
// canopy and dark, jointed stone columns are visible in both photographs.
import {
 Q,BOTH,row,tint,middle,close,far,box,B,F,line,path,bead,trim,
 pane,rect,reveal,face,elevation,flights,plumbing,lamp,candle,joinery,
 gable,slope,ridge,segment,flatRoof,granite,steel,IRON,STONE,WOOD,GLASS,brick
} from './memorialBrick.js'
import {greenbrick,stone,putty,metal,pale} from './memorialLodge.js'
import {cornerPad} from './memorialLab.js'

const ebony=0x423b37,basalt=0x595752,slab=0xe2cda7,
      purple=0x8f4176,reddish=0xa93830,foot=.681
export const frontX=15.903,frontZ=-12.161

function lobby(ctx,g){
 const w=4.191,y=.68,h=3.392
 reveal(g,rect(0,y,w,h),.079,1.512,0x6b5d4b,STONE)
 F(g,0,y,-1.41,w,h,0x5f4734,WOOD)
 middle(g,()=>{
    box(g,.317,.695,-1.097,3.513,.806,.5,0xbf9c75)
    box(g,.317,1.484,-1.179,3.621,.067,.524,0x70452c,WOOD)
 })
 box(g,0,3.379,.04,w+.078,.233,.273,ebony,IRON)
 pane(g,0,3.611,.053,w,.461,{wood:metal,bars:0,high:0,t:.081,glass:0x676c68,dim:.042})
 for(const s of BOTH){
    const x=s*1.605
    // Matte purple bands at eye level on either leaf of the sliding door.
    pane(g,x,foot,.038,.944,2.721,{wood:ebony,high:0,bars:0,t:.071,glass:0x5f706e,dim:.338})
    box(g,x,1.919,.135,.932,.061,.016,purple,IRON)
    box(g,s*1.019,3.616,.143,.113,.431,.093,ebony,IRON)
    close(g,()=>{
       F(g,x,1.996,.136,.932,.024,purple,WOOD)
       F(g,x,2.044,.136,.932,.029,purple,WOOD)
       F(g,x,1.943,.153,.224,.052,0xe3c5a7,STONE)
       F(g,x,.697,.181,.929,.156,0x998b79,IRON)
       const u=s*1.141
       box(g,u,.871,.181,.067,2.491,.116,ebony,IRON)
       box(g,u,1.286,.226,.057,.938,.049,putty,IRON)
    })
 }
 g.flat(0,foot+.036,.554,3.512,1.091,reddish,0,WOOD)
 close(g,()=>row(2,.056,t=>g.flat(0,foot+.043,.973+t,3.493,.016,0xd96340,0,WOOD)))
 lamp(ctx,g,0,2.782,-.633,.622)
}
function marble(g,x){
 B(g,x,.16,.582,.553,4.402,1.423,basalt,.041)
 B(g,x,.29,.618,.634,.403,1.437,0x6d665c,.031)
 B(g,x,4.364,.584,.64,.144,1.468,0x867d6e,.021)
 middle(g,()=>{
    for(let j=0;j<6;j++){
       const y=.704+j*.593
       F(g,x,y,1.304,.529,.017,0x858076,STONE)
       for(const s of BOTH)g.frame(x+s*.28,.578,-s*Q,()=>F(g,0,y,.015,1.375,.018,0x837869,STONE))
    }
 })
}
function lanterns(ctx,g){
 for(const s of BOTH){
    const X=s*2.353
    marble(g,X)
    // A squared return, open at its centre. This is much shallower
    // than the elaborate timber heads of a classical courtyard gate.
    path(g,[[s*2.138,4.519],[s*2.138,4.057],[s*1.447,4.057],[s*1.447,4.199]],1.305,.098,.226,slab)
    path(g,[[s*1.873,4.537],[s*1.873,4.254],[s*1.621,4.254]],1.313,.121,.229,slab)
    B(g,X,4.503,.611,.661,.202,1.565,stone,.019)
    close(g,()=>box(g,s*.833,4.237,1.257,.11,.312,.183,slab))
    lamp(ctx,g,X*.54,4.262,.774,.238)
 }
 B(g,0,4.19,1.273,3.356,.109,.257,slab,.019)
 // The two white characters on a vertical black board are on the
 // right-hand column, level with the lower transom.
 B(g,2.368,2.126,1.36,.58,1.206,.148,0x423f3d,.034,IRON)
 for(const [ch,y] of [['甲',3.015],['所',2.488]]){
    g.sign(ch,2.38,y-.021,1.433,.489,.526,0x2c2c29)
    g.sign(ch,2.362,y,1.461,.497,.537,0xf1e2c7)
 }
}
function porch(ctx,g){
 const cut=rect(0,foot,4.191,3.392)
 elevation(g,5.761,.021,4.717,greenbrick,[],[cut])
 cornerPad(g,0,.107,5.574,2.548,.132,foot-.13,stone)
 flights(g,0,1.324,3.142,.157,foot,3,1.024,0xbaad9d)
 for(const s of BOTH){
    // The short slanted ramps are flush with the stair at both ends.
    const x=s*1.839,l=x-.268,r=x+.268
    g.quad([l,.171,2.449],[r,.171,2.449],[r,foot+.014,1.316],[l,foot+.014,1.316],0xc7b9a2,STONE)
    for(const u of [l,r])g.tri([u,foot+.014,1.316],[u,.171,2.449],[u,.137,1.316],0xad9e8b,STONE)
 }
 lobby(ctx,g)
 lanterns(ctx,g)
 B(g,0,4.534,.516,5.705,.383,2.073,0xc4ac86,.044)
 B(g,0,4.864,.582,5.811,.162,2.114,slab,.029)
 flatRoof(g,0,5.036,.632,5.648,1.983,0xbca588)
 g.threshold(0,1.382,3.572,1.867,0,3.296)
}
function eastRow(g,s,wide){
 const w=wide-2.864,windows=[],n=s>0?3:4
 row(n,w/n,(x,i)=>{
    windows.push([x,1.306,2.181,2.374])
    if(i<n-1)bead(g,x+w/(2*n),.167,.178,.46,3.733,.221,0xc8b28f)
 })
 elevation(g,w,.032,4.004,greenbrick,windows,[],{sill:0,wood:metal,bars:1,t:.083,high:.664,opening:0,strip:0,dim:.2})
 bead(g,0,.063,.086,w,1.131,.145,0xb9aa96)
 bead(g,0,1.143,.114,w,.151,.164,0xcfbea5)
 bead(g,0,3.886,.552,w+.052,.261,.828,stone)
 // Ribbed coping behind the deeper canopy of the lobby.
 box(g,0,4.131,-.52,w+.061,.124,2.165,slab)
 box(g,0,4.183,.491,w+.061,.349,.166,0xb6a48c)
 middle(g,()=>row(Math.max(2,Math.round(w/.195)),w/Math.round(w/.195),x=>F(g,x,4.199,.584,.052,.323,0x8b7968,STONE)))
 B(g,0,4.518,.484,w+.07,.081,.267,0xcbb79b,.018)
 flatRoof(g,0,4.271,-.781,w+.048,2.227,0xa5998b)
 plumbing(g,s*(w*.5-.341),.146,.151,3.855,0xb6aa91)
}
// The attic window projecting just above and left of the porch appears
// behind the low band of the flat gallery in the 2019 campus walk.
function dormer(g){
 const w=4.426,z=-1.511,y=5.196,h=1.426
 const u=w*.5
 F(g,0,4.169,z,w,1.009,greenbrick,brick)
 g.tri([-u,y-.037,z],[u,y-.037,z],[0,y+h,z],greenbrick,brick)
 pane(g,0,4.337,z+.047,1.471,1.066,{wood:metal,bars:1,t:.103,high:0,dim:.253})
 trim(g,0,4.284,z+.074,1.665,1.221,.174,pale,.078)
 for(const s of BOTH){
    const X=u*s
    g.quad([X,4.179,z],[X,y,z],[X,y,z-2.286],[X,4.253,z-2.286],greenbrick,brick)
    const Z=z+.248,a=Z+.011,b=Z-3.407,X1=(u+.167)*s
    const A=[X1,y,s>0?a:b],B=[X1,y,s>0?b:a],C=[0,y+h,s>0?b:a],D=[0,y+h,s>0?a:b]
    slope(g,A,B,C,D,0x8c7a68,{warm:false})
    line(g,0,y+h-.077,X1,y-.099,Z,.197,.203,0xd2bea5,STONE)
 }
 ridge(g,[0,y+h,z+.243],[0,y+h,z-3.15],0x76685c,.104)
}
export function jiaEntrance(ctx,g){
 g.frame(frontX,frontZ,-Q,()=>{
    porch(ctx,g)
    for(const s of BOTH){
       const len=s>0?24.404+frontZ:2.704-frontZ
       g.frame(s*(len+2.869)*.5,0,0,()=>eastRow(g,s,len))
    }
    g.frame(-5.241,0,0,()=>dormer(g))
 })
}
