// Concrete lintels, various sizes of wood and steel casement, rubble
// courses and ornamental brickwork. Give each room its own light and blind.
import {k,sides,level,wall,row,rect,skin,slab,bead,top,vary,tint,pick,ceil,round,casement,stairs,
        nameplate,porchLight} from './westlabsKit.js'
import {entrance,register} from './stacksScreen.js'

const glass=[0x466274,0x587180,0x516778,0x486168,0x4e707f,0x608293,0x6d8188,0x435866,0x4f5a60]
export const cream=0xe1d4bb,white=0xe5ddcb,iron=0x4f554f,base=0x9a8a78
export function coping(g,w,y,col=cream,deep=.57,h=.115){
 const z=.136-deep*.5
 slab(g,0,y,z,w+.177,h,deep,col)
 level(g,146,()=>{
    const n=ceil(w/1.561)
    row(n,w/n,u=>top(g,u,y+h+.008,z,w/n-.022,deep-.017,vary(g,col,.068)))
    skin(g,0,y+.029,.14,w+.16,.026,tint(col,.805),k.stone)
 })
}
export function apron(g,w,h,col=base,step=1.184){
 bead(g,0,-.06,0,w+.083,h+.058,.153,col,k.granite)
 bead(g,0,h-.064,-.006,w+.121,.106,.221,tint(col,1.178),k.stone)
 level(g,105,()=>{
    const n=ceil(w/step)
    row(n,w/n,u=>skin(g,u,.043,.079,w/n-.026,h-.136,vary(g,col,.123),k.granite))
 })
}
export function margin(g,x,y,w,h,tone,arch=.148,d=.121){
 for(const s of sides)bead(g,x+s*(w+arch)*.5,y,d*.5-.031,arch,h,d+.072,tone)
 slab(g,x,y+h,-.025,w+arch*2.394,arch,d*2+.143,tint(tone,1.097))
 level(g,105,()=>skin(g,x,y+h-.034,.018,w,.05,tint(tone,.714),k.stone))
}
export function sash(g,x,y,w,h,options={}){
 const {cols=3,rows=3,shade=iron,light=.29,frame=0,sill=cream,depth=.208,
    far=pick(g.rand,glass),blind=.16,stool=.123,recess=false,bars=0}=options
 const lit=g.rand()<light
 const outline=rect(x,y,w,h),z=-depth
 casement(g,x,y,z,w,h,cols,rows,lit,shade,184,84,far)
 if(sill)level(g,267,()=>slab(g,x,y-stool,-.025,w+.218,stool+.011,depth*2+.092,sill))
 if(frame)level(g,184,()=>margin(g,x,y,w,h,frame,.124,.086))
 if(g.rand()<blind){
    const fraction=.189+.316*g.rand(),shade=lit?0xcdb493:pick(g.rand,[0x99937e,0xb0a690,0x838689,0xa59e8f])
    const wide=(w-.136)/cols,off=round(g.rand()*(cols-1)),W=wide*(cols>3&&off<cols-1?2:1)
    const X=x-(w-.13)*.5+off*wide+W*.5,Y=y+h-fraction*h
    level(g,105,()=>{
       skin(g,X,Y,z+.087,W-.057,h*fraction-.052,shade,k.wall)
       bead(g,X,Y,z+.099,W-.057,.033,.044,0x666459,k.wood)
       row(5,h*(fraction-.065)/5,v=>skin(g,X,v,z+.092,W-.077,.022,tint(shade,.882),k.metal),Y+h*(fraction-.056)*.5)
    })
 }
 if(recess)level(g,146,()=>bead(g,x,y+h-.063,.006,w+.122,.087,.203,tint(shade,.784),k.metal))
 if(bars)level(g,84,()=>{
    row(bars+1,w/bars,u=>skin(g,u,y,-.014,.031,h,iron,k.metal),x)
    for(const q of [.214,.841])bead(g,x,y+h*q,-.02,w,.041,.049,iron,k.metal)
 })
 return {outline,depth,lit,far}
}
export function cupboard(g,x,y,w=1.786,h=2.397,col=0x4d645d,blind=false){
 const z=-.232
 level(g,267,()=>{
    skin(g,x,y,z,w,h,col,k.metal)
    for(const s of sides){
       const u=x+s*.244*w
       if(blind)register(g,u,y+.204,z+.047,w*.365,h*.754,6)
       else{
          skin(g,u,y+h*.653,z+.029,w*.39,h*.256,0x475c62,k.dim)
          skin(g,u,y+.152,z+.023,w*.381,h*.487,tint(col,.885),k.wood)
          skin(g,u,y+.192,z+.03,w*.361,h*.462,tint(col,1.031),k.wood)
       }
       bead(g,x+s*w*.46,y,z+.048,.066,h,.064,tint(col,1.18),k.metal)
    }
    bead(g,x,y,z+.062,.068,h,.075,tint(col,.767),k.wood)
    bead(g,x,y-.04,-.052,w+.1,.068,.606,cream)
 })
 level(g,105,()=>{
    for(const s of sides)slab(g,x+s*.084,y+.918,z+.137,.041,.33,.05,0xc9bf9e,k.metal)
 })
 return {outline:rect(x,y,w,h),depth:-z,far:col}
}

// Windows never cut a horizontal belt across an entry. This is also
// useful for base courses interrupted by steps.
export function pieces(g,w,voids,fn){
 let a=-w*.5
 for(const [x,d] of voids.slice().sort((a,b)=>a[0]-b[0])){
    const b=x-d*.5
    if(b>a+.073)g.frame((a+b)*.5,0,0,()=>fn(b-a))
    a=x+d*.5
 }
 if(w*.5>a+.073)g.frame((a+w*.5)*.5,0,0,()=>fn(w*.5-a))
}
export function lintelledEntry(ctx,g,w,h,label='',opts={}){
 const {y=.516,wood=0x464943,stone=0xdbcbb3,depth=.436,n=4,power=.471,
     roof=1.413,pier=.236,sign=0x32685d,lamps=true,cap=.312}=opts
 g.threshold(0,.514,w,1.103,0,y+h)
 entrance(ctx,g,w,y,-depth,n,h,power)
 const W=w+.773,Z=roof*.5-.056,H=y+h+.244
 for(const s of sides){
    const x=s*(w+pier)*.5
    slab(g,x,y-.027,.008,pier,h+.332,pier*1.29,stone)
    level(g,146,()=>{
       bead(g,x,y+.014,.022,pier+.069,.336,pier*1.587,tint(stone,.796))
       bead(g,x,y+h+.058,.049,pier+.126,.141,pier*1.737,stone)
    })
    if(lamps)porchLight(ctx,g,x,H-.628,pier*.61,.703,power*.433)
 }
 g.box(0,H,Z,W,.127,roof,wood,0,k.wood)
 slab(g,0,H+.123,Z,W+.099,cap,roof+.114,stone)
 slab(g,0,H+cap+.121,Z,W+.145,.063,roof+.181,tint(stone,.821),k.metal)
 if(label)nameplate(g,0,H+.104,Z+roof*.5+.086,label,W-.242,cap+.049,sign)
 return {outline:rect(0,y,w,h+.051),depth,far:0x425557,lit:true}
}

export function splayedSteps(g,w,y=.512,z=.921,n=2,stone=0xc5b49b){
 slab(g,0,.04,z*.5,w,y-.04,z,stone)
 stairs(g,0,.119,z,w+.136,n,(y-.119)/n,.379,tint(stone,1.025))
 level(g,146,()=>slab(g,0,y+.003,.206,w*.716,.023,.346,0x7b4c40,k.wall))
}
