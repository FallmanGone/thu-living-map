// A sill, a shutter, a drain and sometimes an enclosing grill. Windows in
// adjacent flats have acquired different trim over the years.
import {Q,duo,level,from,tint,row,slab,skin,lip,top,post,wall,wood,tin,stone,ivory,planter,
   stair} from './northKit.js'
import {condenser,glint,door} from './northJoinery.js'

const walnut=0x614534,metal=0x8d8678,aged=0xb2a28b,linen=0xded5bf
export function plaque(ctx,g,x,y,n,k='西北'){
 const blue=k==='西北'?0x344f72:0x43605d
 level(g,184,()=>{
    lip(g,x,y,.133,1.867,.973,.141,0xebdfcd,tin)
    skin(g,x-.331,y+.033,.154,1.142,.903,blue,tin)
    g.sign('清华大学',x-.318,y+.714,.168,1.057,.312,ivory)
    g.sign(k,x-.324,y+.302,.168,.909,.344,ivory)
    g.sign(String(n),x+.564,y+.498,.157,n<10?.454:.631,.719,0xb9442e)
 })
}
function rain(g,c){
 for(const s of duo){
    g.quad([0,3.729,-.121],[s*1.754,3.192,-.121],[s*1.754,3.192,1.746],[0,3.729,1.746],c,tin)
    g.tri([0,3.706,1.724],[s*1.718,3.169,1.724],[0,3.169,1.724],0x906a4e,wood)
    g.beam([s*1.788,3.154,1.754],[0,3.727,1.754],.106,tint(c,1.29),4,tin)
    g.frame(s*1.767,.809,-s*Q,()=>lip(g,0,3.065,.042,1.896,.128,.16,c,tin))
    level(g,105,()=>row(11,.151,x=>g.beam([s*(.892+x),3.751-(.892+x)*.301,.049],[s*(.892+x),3.751-(.892+x)*.301,1.773],.034,tint(c,1.147),5,tin)))
 }
 lip(g,0,3.056,1.817,3.575,.135,1.903,0xd5cbb0,stone)
 level(g,84,()=>{
    for(const t of duo)g.beam([t*.118,3.192,1.756],[t*.527,3.505,1.756],.046,linen,5,wood)
    lip(g,0,3.141,1.775,.086,.565,.066,linen,tin)
 })
}
function lobby(g,k){
 const old=k===2,slate=k===1
 level(g,184,()=>{
    door(null,g,0,0,.346,1.843,2.419,old?0x705849:0x46635e)
    if(slate){
       slab(g,0,2.923,.769,3.281,.204,1.726,0x986640,wall)
       lip(g,0,2.87,1.674,3.524,.306,1.766,0xcebb9e)
       top(g,0,3.189,.833,3.25,1.582,0x7c7365,stone)
    }else rain(g,old?0x71685b:0x446579)
    for(const s of duo){
       const X=s*1.325
       post(g,X,.251,.72,.286,2.772,1.467,old?0xa57d61:0xc1b296,wall)
       slab(g,X,.225,.74,.394,.373,1.485,0x876c54,stone)
       lip(g,X,2.808,1.531,.437,.179,1.572,linen)
       g.beam([X,2.147,.845],[X,2.978,1.592],.104,0x827569,5,tin)
    }
    slab(g,0,.059,.851,3.247,.287,1.842,0xae967b,stone)
    stair(g,0,.093,1.784,3.141,.253,.663,2,0xbca98f)
 })
 level(g,105,()=>{
    top(g,0,.357,.719,1.603,.562,0x775442,wood)
    row(3,.119,v=>top(g,0,.366,.712+v,1.581,.026,0xb28753,wood))
    for(const s of duo){
       const X=s*1.335
       skin(g,X,1.044,1.472,.147,1.062,0xa79785,tin)
       lip(g,X,1.776,1.563,.275,.257,.102,0x62807e,tin)
       skin(g,X,1.833,1.574,.219,.123,0xe8dbbf,tin)
       lip(g,X,1.472,1.548,.214,.194,.098,0x866e52,tin)
    }
 })
 level(g,-184,()=>{
    skin(g,0,.086,.092,1.996,2.795,0x554841,wood)
    lip(g,0,2.817,1.741,3.449,.399,1.833,slate?0xbdad96:0x5d7784,tin)
 })
}
export function frontDoor(ctx,g,x,j,k=0){
 ctx.repeat('eaves '+k,G=>lobby(G,k),g,x,0,0)
 glint(ctx,g,x,2.807,1.216,.357)
 level(g,146,()=>{
    g.sign(j+'单元',x,3.016,1.827,1.033,.265,0x4f5745)
 })
}
function grille(g,wide){
 const w=wide?3.16:2.047,h=1.924,c=wide?0x80756a:0x726760
 level(g,146,()=>{
   for(const s of duo)skin(g,s*w/2,-.103,.552,.057,h,c,tin)
   for(const y of [-.09,.78,h-.163])skin(g,0,y,.555,w,.054,c,tin)
   lip(g,0,-.131,.58,w+.097,.058,.558,metal,tin)
 })
 level(g,84,()=>{
    row(wide?17:11,.183,x=>skin(g,x,-.053,.549,.022,h-.136,c,tin))
    for(const s of duo)g.frame(s*w/2,.287,-s*Q,()=>{
       for(const y of [-.09,.78,h-.163])skin(g,0,y,0,.516,.056,c,tin)
       for(const u of [-.161,.025,.18])skin(g,u,-.072,0,.027,h-.113,c,tin)
    })
    for(const y of [.07,.641,1.517])skin(g,0,y,.576,w,.024,0x908781,tin)
 })
}
export function guard(ctx,g,x,y,z=0,wide=false){
 ctx.repeat('window grate '+Number(wide),G=>grille(G,wide),g,x,y,z)
}
function bars(g){
 // Light-coloured tubular clothes rack on brackets. Corners turn in to
 // the actual drain, distinct from the thick slab of the enclosed loggia.
 level(g,184,()=>{
    lip(g,0,.018,.813,2.25,.094,.868,0xa59f94,tin)
    skin(g,0,.562,.82,2.255,.069,0xd6c9b6,tin)
    for(const t of duo){
       skin(g,t*1.095,.076,.815,.054,.534,aged,tin)
       g.frame(t*1.111,.399,-t*Q,()=>{
         skin(g,0,.562,0,.833,.069,linen,tin)
         skin(g,0,.06,0,.833,.061,metal,tin)
       })
    }
 })
 level(g,105,()=>{
    for(const t of duo){
       g.beam([t*.806,-.289,.092],[t*.806,.045,.754],.041,metal,4,tin)
       g.frame(t*1.094,.397,Q,()=>row(3,.124,v=>skin(g,0,.341+v,0,.829,.036,aged,tin)))
    }
    row(3,.121,v=>skin(g,0,.337+v,.818,2.214,.041,0xbcb3a5,tin))
    for(const x of [-.536,.536])skin(g,x,.082,.806,.035,.487,metal,tin)
 })
}
export function racks(ctx,g,x,y,z=0){
 ctx.repeat('wire basket',bars,g,x,y,z)
 const r=g.rand()
 if(r<.342)condenser(ctx,g,x+(r<.161?.511:-.512),y+.117,z+.414,.874)
 if(r>.869)planter(ctx,g,x+.137,y+.115,z+.444,.816)
}
