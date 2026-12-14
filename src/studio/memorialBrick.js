// Shared crafts for the 1930s halls. Each wall is pierced at the recorded
// openings. The frames and projecting sills use one mesh per family,
// while glass, curtains, open panels and weathering stay per window.
import {
 crafts,origin,put,level,plumbing,bead,band,trim,casement,lattice,opening,face,reveal,
 row,rect,vary,pick,random,round,tint,flecks,cos,sin,port,box,B,F,PI,TAU,Q,BOTH,IRON,WOOD,
 STONE,GLASS,DARK,brick,ink,steel,elm,oak,lead,wheat,ivory,sandstone,buff
} from './schoolCraft.js'
export * from './schoolCraft.js'

export const red=0xc47655, russet=0xad6048, crimson=0x9a4e40, russetGrey=0xa7624c,
   caramel=0xd09874, honey=0xdec3a0, pinkStone=0xd1ae8d, taupe=0x998875, brown=0x573c34,
   slates=0x776f68, coal=0x4a4040, granite=0xb0a699
export const far=(g,f)=>level(g,267,f),middle=(g,f)=>level(g,146,f),close=(g,f)=>level(g,84,f)
export function forge(ctx){
 const reg=new Map()
 function place(g,key,make,x,y,z,a=0,s=1){
   if(!reg.has(key))reg.set(key,{make,sites:[]})
   put(g,reg.get(key).sites,x,y,z,a,s)
 }
 function finish(){
    for(const [key,{make,sites}] of reg){
       const g=crafts(ctx,origin,101)
       make(g)
       g.emit(sites,(_,geo)=>{geo.userData.memorial=key})
    }
 }
 return {place,finish}
}

// Exterior glass lies just behind a solid brick or stone reveal. Frame
// hands, open casements and the light state repeat only after many bays.
const tones=[0x546b72,0x6693a4,0x75929d,0x495863,0x50606c,0x81919b,0x948472,0x728995]
function sash(g,w,h,d,opts){
 const {bars=1,t=.074,high=.731,wood=brown,sill=honey,head=0,strip=1,depth=.127}=opts
 far(g,()=>{
   F(g,0,h-t,-d+.034,w,t,wood,WOOD)
   F(g,0,0,-d+.032,w,t,wood,WOOD)
   for(const s of BOTH)F(g,s*(w-t)*.5,0,-d+.033,t,h,wood,WOOD)
   if(bars)row(bars,w/(1+bars),x=>bead(g,x,t*.49,-d+.076,t*.978,h-t,.051,wood,WOOD))
   if(high)bead(g,0,h*high,-d+.091,w,t,.096,wood,WOOD)
   if(sill)bead(g,0,-.138,depth,w+.294,.139,depth+.072,sill)
 })
 middle(g,()=>{
   if(strip){
     row(strip,h*high/(1+strip),v=>F(g,0,h*high*.5+v,-d+.042,w,.038,tint(wood,1.047),WOOD))
     if(high>0&&w>1.486)row(bars+1,w/(bars+1),x=>F(g,x,h*high,-d+.049,.039,h*(1-high),wood,WOOD))
   }
   if(head)bead(g,0,h+.016,.07,w+.293,.193,.107,head)
   if(sill)bead(g,0,-.036,depth+.061,w+.343,.051,.11,tint(sill,1.067))
 })
 close(g,()=>{
   if(sill){
     for(const s of BOTH)bead(g,s*w*.419,-.263,depth*.659,.183,.129,depth*.749,tint(sill,.898))
   }
   if(head){
     const n=round(w/.196)+1
     row(n-1,(w+.288)/n,x=>F(g,x,h+.027,.079,.016,.172,tint(head,.743),STONE))
   }
 })
}
function revealWindow(g,c,d,bay,defaults){
 const [u,v,w,h,options]=bay,o=options?{...defaults,...options}:defaults
 const {dim=.439,wood=brown,sill=honey,head=0,high=.731,bars=1,opening=.057,grille=false,shade=0}=o
 const glass=vary(g,pick(g.rand,tones),.073),k=g.rand()<dim?DARK:GLASS
 const shape=rect(u,v,w,h)
 reveal(g,shape,0,d,tint(c,.783),o.kind??brick)
 F(g,u,v,-d,w,h,glass,k)
 const key=['sash',w,h,d,wood,bars,sill,head,high,o.strip,o.t,o.depth].join('-')
 g.stock.place(g,key,t=>sash(t,w,h,d,o),u,v,0)
 if(opening&&g.rand()<opening&&!grille)casement(g,[u,v,w,h,o],g.rand()>.5?1:-1,.786+g.rand()*.442)
 else if(grille)lattice(g,bay,-.038,steel)
 else if(shade&&g.rand()<shade)middle(g,()=>{
    const h1=h*(.138+g.rand()*.437),col=pick(g.rand,[0xc3b18e,0x85766c,0xa29281,0x819295])
    F(g,u,v+h-h1,-d+.018,w,h1,col,10)
    F(g,u,v+h-h1,-d+.026,w,.047,tint(col,.694),IRON)
 })
}
export function elevation(g,w,y,h,c,bays,extra=[],defaults={}){
 const {d=.189,kind=brick,density=.043}=defaults
 const holes=bays.map(([x,y,w,h])=>rect(x,y,w,h)),all=[...holes,...extra]
 if(all.length)face(g,rect(0,y,w,h),all,0,c,kind)
 else F(g,0,y,0,w,h,c,kind)
 if(kind===brick&&density)flecks(g,0,y,0,w,h,c,all,density)
 for(const bay of bays)revealWindow(g,c,d,bay,defaults)
}

export function plinth(g,w,h,c=pinkStone,z=.069,stoneWidth=1.301){
 bead(g,0,.019,z,w,h-.021,z+.112,tint(c,.911))
 far(g,()=>{
    bead(g,0,.057,z+.063,w,.237,.171,tint(c,.792))
    bead(g,0,h-.138,z+.082,w,.135,.218,c)
 })
 middle(g,()=>{
    const n=round(w/stoneWidth)
    if(n>1)row(n-1,w/n,x=>F(g,x,.278,z+.012,.019,h-.385,tint(c,.708),STONE))
    F(g,0,h-.174,z+.011,w,.031,tint(c,.723),STONE)
 })
}
export function stringcourse(g,w,y,c=honey,z=.048){
 bead(g,0,y,z,w,.152,z+.049,c)
 middle(g,()=>{
    bead(g,0,y+.101,z+.051,w,.064,.093,tint(c,1.071))
    F(g,0,y-.054,z-.008,w,.041,tint(c,.736),STONE)
 })
}
export function eaves(g,w,y,c=honey,facing=0x73615a,over=.321){
 bead(g,0,y-.424,.121,w+.096,.216,.148,c)
 bead(g,0,y-.212,over-.023,w+.113,.19,over+.171,tint(c,.945))
 bead(g,0,y-.119,over+.011,w+.109,.121,.156,facing,IRON)
 middle(g,()=>{
   bead(g,0,y-.516,.071,w,.087,.124,tint(c,.898))
   bead(g,0,y-.264,.164,w+.112,.081,.135,tint(c,1.042))
   bead(g,0,y-.017,over+.064,w+.123,.049,.171,tint(facing,1.193),IRON)
 })
}
export function hatch(g,x,y,z,w=.949,d=.694,h=1.046,c=russet){
 box(g,x,y,z,w,h,d,c,brick)
 box(g,x,y+h,z,w+.114,.099,d+.122,0xbfa68c)
 middle(g,()=>{
    g.flat(x,y+h+.105,z,w-.076,d-.074,coal,0,IRON)
    for(const s of BOTH)box(g,x+s*.31*w,y+h+.107,z,.052,.11,d-.114,steel,IRON)
    box(g,x,y+h+.214,z,w+.029,.052,d+.056,0x897e70,IRON)
 })
}
export function nameplate(g,x,y,z,w,h,text='',col=0xd3a25b){
 middle(g,()=>{
    B(g,x,y-h*.5,z+.045,w,h,.078,col,.022,27)
    if(text)g.sign(text,x,y,z+.087,w*.851,h*.482,0x453935)
    for(const s of BOTH)for(const v of BOTH)F(g,x+s*w*.431,y+v*h*.371,z+.094,.037,.036,tint(col,.637),IRON)
 })
}
export function vertical(g,x,y,z,h,text,c=ink){
 const a=Array.from(text),pitch=h/a.length
 a.forEach((char,i)=>{
    const Y=y-i*pitch
    g.sign(char,x+.027,Y-.033,z,pitch*1.035,pitch*1.133,0x705444)
    g.sign(char,x,Y,z+.027,pitch*1.035,pitch*1.133,c)
 })
}

export function cuts(g,poly,fn){
 let i=0
 for(const A of poly){
   const B=poly[(i+1)%poly.length]
   port(g,A,B,w=>fn(w,i,A,B))
   i++
 }
}
