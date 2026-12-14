// The east edge is a freestanding spirit wall. Leave both covered
// passages open through to the lawn and return only the short end walls.
import {
  PI,Q,BOTH,row,k,round,tint,M,box,bead,slab,top,area,ring,downlight,hip,slope,orb
} from './sceneEastKit.js'
import {courses} from './sceneEastPanels.js'
import {ridge} from './schoolCraft.js'
import {
  C,H,greyBrick,jet,red,rouge,whiteStone,greyStone,limestone,roofTile,panel,screen,ceiling,cornice,
  lantern
} from './sceneEastCollegeKit.js'
const span=17.817,wallY=3.394,gateY=4.681,axis=10.972,width=4.236,depth=3.647,slot=2.108
function inscription(g,x,z,english){
 const w=3.182,y=1.707
 bead(g,x,y,z,w,.988,.092,whiteStone)
 if(english){
    g.sign('SCHWARZMAN',x,2.449,z+.058,2.541,.354,0x735f50)
    g.sign('COLLEGE',x,1.993,z+.058,1.597,.349,0x735f50)
 }else g.sign('苏世民书院',x,2.201,z+.058,2.699,.587,0x756453)
}
function screenWall(ctx,g,w,h,n,front=false){
 const base=1.241,pitch=w/n
 slab(g,0,.021,0,w,base,.651,limestone)
 slab(g,0,base,0,w,h-base-.134,.548,greyBrick,k.brick)
 for(const s of BOTH)g.frame(0,s*.324,s===1?0:PI,()=>{
   courses(g,0,.112,.019,w,base-.117,limestone,.401,1.351)
   bead(g,0,base-.082,.023,w,.131,.123,greyStone)
   bead(g,0,h-.279,.013,w,.113,.098,red,k.wood)
   const y=base+.197,H=h-y-.426
   row(n,pitch,(u,i)=>{
     if(front&&s===1&&(i===1||i===3)){
        screen(g,u,y,0,pitch-.181,H,.052)
        inscription(g,u,.088,i===1)
     }else panel(ctx,g,u,y,.013,pitch-.163,H)
   })
   M(g,()=>{
     const t=round(w/.122)
     row(t,w/t,u=>bead(g,u,base+.054,-.04,.094,.136,.067,tint(greyBrick,1.12),k.brick))
   })
 })
 ceiling(g,0,h,0,w,1.055)
 for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
    const e=w*.5
    slope(g,[-e,h,.531],[e,h,.531],[e,h+.274,0],[-e,h+.274,0],roofTile,{warm:false,wide:.837})
    bead(g,0,h-.108,.492,w,.111,.114,red,k.wood)
 })
 ridge(g,[-w*.5,h+.274,0],[w*.5,h+.274,0],greyBrick,.109,.478)
}
function coveredGate(ctx,g){
 const w=width,h=gateY,d=depth,y=h-.318
 for(const s of BOTH){
   const p=(w-slot)*.5,x=s*(slot+p)*.5
   slab(g,x,.023,0,p,y-.022,d,limestone)
   slab(g,x,.047,0,p+.109,.389,d+.114,greyStone)
   for(const m of BOTH)g.frame(x,m*d*.5,m===1?0:PI,()=>{
      courses(g,0,.419,.013,p,y-.392,limestone,.546,1.178)
      bead(g,0,.384,.016,p+.062,.089,.132,whiteStone)
   })
   g.frame(s*slot*.5,0,s*Q,()=>{
      courses(g,0,.421,.012,d,y-.429,limestone,.587,1.322)
      lantern(ctx,g,-s*.019,2.776,.014,.572,.278)
   })
 }
 for(const s of BOTH){
    slab(g,0,y-.689,s*(d*.5-.374),slot+.031,.752,.307,red,k.wood)
    slab(g,0,y-.74,s*(d*.5-.374),slot+.048,.094,.384,rouge,k.wood)
    bead(g,0,y-.035,s*(d*.5-.016),w+.141,.163,.28,whiteStone)
 }
 downlight(ctx,g,0,y-.037,0,.348,.151)
 box(g,0,y-.243,0,w,.237,d+.161,limestone)
 const ew=w+1.348,ed=d+1.269
 ceiling(g,0,h,0,ew,ed,rouge)
 ring(g,area(0,0,ew,ed),span=>cornice(ctx,g,0,h,0,span))
 hip(g,0,h,0,ew,ed,1.477,0,1.292,roofTile,{warm:false,wide:.844,round:.114})
 for(const a of BOTH)for(const b of BOTH)M(g,()=>{
   const x=ew*.5*a,z=ed*.5*b
   g.cyl(x,h-.033,z,.099,.069,.271,jet,7,k.roof)
   orb(g,x,h+.255,z,.097,greyStone,k.stone,7)
 })
 for(const s of BOTH){
    bead(g,0,.108,s*(d*.5-.272),slot,.086,.789,whiteStone)
    top(g,0,.198,s*(d*.5-.271),slot-.13,.491,greyStone,k.pave)
 }
 top(g,0,.174,0,slot,d,tint(greyStone,.842),k.walk)
}
export function frontScreen(ctx,g){
 g.frame(44.16,C,-Q,()=>{
    screenWall(ctx,g,span,wallY,5,true)
    for(const s of BOTH){
       g.frame(s*axis,0,0,()=>coveredGate(ctx,g))
       const x=s*(axis+width*.5+1.064)
       g.frame(x,0,0,()=>screenWall(ctx,g,2.147,wallY-.134,1))
       g.frame(s*(axis+width*.5+2.035),-1.504,-s*Q,()=>screenWall(ctx,g,3.178,wallY-.164,1))
    }
 })
}
