// Low brick and timber buildings in the grove south of 工字厅.
// The surveyed wall list, not a repeated rectangle, decides which eaves,
// doors and joinery face outdoors. Roofs are laid across the list.
import {
 PI,Q,BOTH,row,tint,level,close,middle,far,box,B,F,bead,port,rect,reveal,
 elevation,plinth,eaves,trim,candle,joinery,flights,plumbing,plenum,
 gable,hip,flatRoof,ridge,segment,line,IRON,WOOD,STONE,brick,steel,granite,lead
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'

export const stone=0xc9b599,pale=0xdac9ad,sand=0xc0a887,putty=0xb1a089,
      oldBrick=0xac9680,greenbrick=0xa79986,grey=0xa69684,slate=0x786e64,
      timber=0x604638,cedar=0x754c39,tea=0x674239,metal=0x493f39,soot=0x584c46

const frames={wood:metal,sill:stone,strip:0,bars:2,t:.079,d:.211,high:.694,shade:.386,opening:.064,dim:.36}
const dimensions={
 guest:[1.313,1.986,2.35],long:[1.313,2.458,2.35],small:[1.378,1.445,2.137],bath:[2.179,1.244,1.284],
 glass:[.837,2.65,2.679],low:[1.134,2.392,2.086],narrow:[1.233,.934,1.951]
}
function cornerCorbel(g){
 far(g,()=>box(g,0,0,.153,.156,.369,.442,timber,WOOD))
 middle(g,()=>{
    box(g,0,.219,.214,.214,.167,.544,0x81634e,WOOD)
    box(g,0,-.109,.08,.186,.161,.201,timber,WOOD)
    box(g,0,.24,.463,.156,.126,.068,0xa58762,WOOD)
    g.beam([0,-.051,.119],[0,.251,.379],.065,0x88664d,4,WOOD)
 })
}
function innDoor(ctx,g,x,w,h,opts){
 const {foot=.587,threshold=1.441,wood=timber,steps=3,canopy=true,run=1.036,
     landing=.491,doorLight=true,bed,style=1}=opts
 reveal(g,rect(x,foot,w,h),.061,.387,0x76604e,STONE)
 joinery(g,x,foot,-.284,w+.012,h,wood,0,style)
 trim(g,x,foot,.119,w+.247,h+.154,.237,wood,.107,WOOD)
 B(g,x,.087,.017,w+.592,foot-.088,landing*2,0xb1a28f,.028)
 flights(g,x,landing,w+.634,.144,foot,steps,run,0xbfb09b)
 if(canopy){
   B(g,x,foot+h+.276,.499,w+1.211,.148,1.511,0xc0ad90,.029)
   box(g,x,foot+h+.42,.479,w+1.256,.079,1.553,soot,IRON)
   for(const s of BOTH){
      g.beam([x+s*(w*.5+.19),foot+h-.205,.08],[x+s*(w*.5+.19),foot+h+.296,.961],.071,wood,4,WOOD)
   }
 }
 if(doorLight)candle(ctx,g,x+w*.5+.409,foot+h*.741,.103,.824)
 if(bed)bed.bowl(g,x-w*.5-.741,.742,'coral',.912,.163)
 g.threshold(x,landing,w+.143,threshold,0,h+.14)
}
export function guestWall(ctx,g,ivy,A,Bp,n,eave,o={}){
 port(g,A,Bp,w=>{
    const {c=oldBrick,kind='guest',cornice=stone,foot=.587,door=-1,doorH=2.784,
       doorW=2.016,water=0,vines=0,xVines=0,ac=-1,brickwork=brick,
       wood=metal,decor=0,sill=stone,depth=.439,offset=0,seed=31,head=0,
       dado=1.023,grille=false,blank=[],trimEnd=true,d=0}=o
    const pitch=(w-d*2)/Math.max(1,n),bays=[],mask=[]
    let entrance=0
    if(n>0)row(n,pitch,(x,j)=>{
       x+=offset
       if(blank.includes(j))return
       if(j===door){
          entrance=x
          mask.push(rect(x,foot,doorW,doorH))
       }else{
          const [y,W,h]=dimensions[kind]
          // Keep both masonry reveals intact even on a short corner.
          const bw=W<pitch-.288?W:pitch>1.821?1.445:.934
          if(bw+.193>pitch||Math.abs(x)+bw*.5>w*.5-.067)return
          const window=grille?{grille:true}:kind==='bath'||kind==='narrow'?{bars:1}:null
          bays.push([x,y,bw,h,window])
          if(ac===j)cooling(g,x+.277,.394,.103,.776)
       }
    })
    elevation(g,w,.027,eave-.11,c,bays,mask,{...frames,kind:brickwork,head,wood,sill,
       opening:o.opening??frames.opening,density:brickwork===brick?.046:0})
    const base=(x,w)=>g.frame(x,0,0,()=>plinth(g,w,dado,putty,.065))
    if(mask.length){
       for(const s of BOTH){
          const w0=w*.5-entrance*s-doorW*.5-.128
          if(w0>.164)base(s*(w-w0)*.5,w0)
       }
       innDoor(ctx,g,entrance,doorW,doorH,o)
    }else base(0,w)
    if(trimEnd)eaves(g,w,eave,cornice,soot,depth)
    if(decor){
       const m=Math.max(2,Math.round(w/decor))
       row(m,w/m,x=>g.stock.place(g,'lodge-bracket',cornerCorbel,x,eave-.776,0))
    }
    if(water)for(const s of BOTH){
       if(water===2||water===s)plumbing(g,s*(w*.5-.272),.153,.163,eave-.277,0xb5a38a)
    }
    if(vines)ivy.cover(g,vines,.17,eave-.267,[...bays,...(mask.length?[[entrance,foot,doorW+.846,doorH+.377]]:[])],
       {x:xVines,name:seed,amount:o.mass??.533,grade:.873,depth:.169})
 })
}
export function lodgeRoof(g,x,z,a,w,d,y,rise,c=slate,o={}){
 const {over=.529,hipped=0,header=oldBrick,attic=[],trim=.159,deck=0}=o
 const W=w+over*2,D=d+over*2
 g.frame(x,z,a,()=>{
    box(g,0,y-.191,0,W-.087,.187,D-.087,0xb29b80)
    if(hipped){
       hip(g,0,y,0,W,D,hipped,deck,rise,c,{warm:false,round:.167})
       return
    }
    gable(g,0,y,0,W,D,rise,c,{header,over,facing:soot,warm:false,trim})
    for(const s of BOTH)g.frame(s*w*.5,0,-s*Q,()=>{
       bead(g,0,y-.21,.133,d+.129,.198,.306,0xbca689)
       middle(g,()=>{
          for(const v of BOTH){
             const end=d*.5*v
             line(g,0,y+rise-.283,end,y-.142,.118,.103,.191,0xd4b898)
             line(g,0,y+rise-.462,end,y-.282,.052,.068,.118,0x897257)
          }
       })
       if(attic.includes(s))plenum(g,0,y+.259,.116,1.613,.714,6)
    })
 })
}
export function chimneyPot(g,x,y,z,h=1.416,c=oldBrick){
 const r=.414
 box(g,x,y-.769,z,2*r,h+.735,.733,c,brick)
 B(g,x,y+h-.092,z,.981,.138,.862,putty,.024)
 g.flat(x,y+h+.051,z,.751,.589,0x4a3d36,0,IRON)
 middle(g,()=>{
    for(const s of BOTH){
       B(g,x+s*.304,y+h+.056,z,.118,.24,.536,c,.019)
       box(g,x,y+h-.213,z,.926,.108,.798,0xbfaa8c)
    }
    B(g,x,y+h+.279,z,.964,.091,.816,stone,.014)
 })
}
// Narrow bands of metal along a flat connection. No counter-flashing
// above a wall that is already hidden under the neighbour's pitch.
export function lodgeDeck(g,L,R,N,S,y,c=0x8b8173,exposed=[1,2,3,4]){
 const x=(L+R)*.5,z=(N+S)*.5,w=R-L,d=S-N
 box(g,x,y-.314,z,w,.309,d,0x9e8c79)
 flatRoof(g,x,y,z,w,d,c)
 for(const [i,pts] of [[[L,S],[R,S]],[[R,S],[R,N]],[[R,N],[L,N]],[[L,N],[L,S]]].entries()){
    if(!exposed.includes(i+1))continue
    port(g,...pts,w=>{
       box(g,0,y-.191,-.049,w+.11,.374,.212,stone)
       box(g,0,y+.161,-.071,w+.119,.091,.303,putty,IRON)
    })
 }
}
