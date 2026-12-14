// Shuangqing, north to south. The first and third lots have deep open
// courts. The middle one steps back twice, around a lowered services roof.
import {
 k,BOTH,PI,Q,M,L,row,max,min,round,box,skin,slab,bead,top,post,tint,area,ring,roof,
 duct,ramp,bays,roofRoom,skylight,port,bone,cream,stone,clay,iron,
 tin,glass,slate,grit,ink,middle,lightscreen,doorleaf,awning,terrace,paving,
 border,saplings,rack,fanbank,collectors,rim
} from './cityCraftKit.js'
import {northFronts,forecourt,westWalk,gardenCourt,pairedRooms,roofVents,southPorch} from './shuangqingCourt.js'

const terra=0xa56d58,cap=0xc7ae98,reveal=0x414246,ceramic=0xb16c52
const H=84.41,low=8.51,annex=low+15*3.036

// Horizontal ceramic tiles in front of recessed three-light windows. A few
// partly open sashes keep the sunlit and shaded elevations from matching.
function dormWindows(g,w,y,h,n,opts={}){
 const {c=terra,pitch=3.635,recess=.287,inner=false,office=false,m=max(1,round(w/pitch))}=opts
 if(!office&&!inner&&w>=6.083)return pairedRooms(g,w,y,h,n)
 const ww=office?.707:inner?.639:.728,wh=office?.67:inner?.622:.634
 const dx=w/m,dy=h/n
 bays(g,w,y,h,n,m,{ww,wh,depth:recess,c,metal:reveal,glass:0x405360,seam:0,
   grain:.048,base:0,fillet:false})
 if(inner)return
 M(g,()=>{
    row(n,dy,v=>{
       const Y=y+h*.5+v
       top(g,0,Y-dy*wh*.5+.012,-recess*.45,w,recess+.104,stone,k.metal)
       skin(g,0,Y+dy*(.274+wh*.29),.021,w,.031,tint(c,.677),k.wall)
       skin(g,0,Y+dy*wh*.219,-recess+.036,w,.068,iron,k.metal)
    })
    row(m,dx,u=>skin(g,u+dx*ww*.179,y,-recess+.048,.089,h,iron,k.metal))
 })
 L(g,()=>{
    row(m,dx,u=>row(n,dy,v=>{
       const a=g.rand()
       if(a>.115)return
       const X=u+dx*ww*.348,Y=y+h*.5+v+dy*wh*.211
       const x0=X-dx*ww*.146,x1=X+dx*ww*.146,Z=-recess+.057
       const b=Y+dy*wh*.254
       if(a<.039){
          const A=[x0,Y,Z+.224],B=[x1,Y,Z+.224],C=[x1,b,Z],D=[x0,b,Z]
          g.quad(A,B,C,D,tin,k.dark)
          g.beam(A,B,.039,slate,4,k.metal)
          g.beam(A,D,.028,slate,4,k.metal)
          g.beam(C,B,.028,slate,4,k.metal)
       }else skin(g,X,Y,Z+.014,x1-x0,b-Y,tint(stone,.729+a),k.metal)
    }))
 })
}

function lift(g,w,y,h,n,c=iron){
 const m=max(3,round(w/1.439))
 lightscreen(g,0,y,-.19,w,h,n,m,{d:.429,t:.128,c,r:.233,transom:true})
 for(const s of BOTH)post(g,s*(w*.5-.163),y,-.015,.327,h,.655,c,k.metal)
 row(n-1,h/n,v=>bead(g,0,y+h*.5+v-.209,.177,w-.318,.377,.218,slate,k.metal))
 middle(g,()=>row(n,h/n,v=>skin(g,0,y+h*.5+v-.343,-.141,w,.068,stone,k.metal)))
}

function lobby(g,w,h,opts={}){
 const {depth=.78,n=max(1,round(w/6.893)),c=slate,rows=2}=opts
 lightscreen(g,0,.124,-depth,w,h-.124,rows,n*4,{c:iron,pane:ink,d:.171,r:.173,t:.106,transom:true})
 const b=min(.85,w/n*.193)
 row(n+1,w/n,(u,j)=>{
    const X=u+(j===0?1:j===n?-1:0)*b*.25,W=j===0||j===n?b*.5:b
    post(g,X,.088,-depth*.434,W,h-.089,depth*1.27,c,k.stone)
    M(g,()=>row(max(2,round(h/1.27)),h/max(2,round(h/1.27)),v=>{
       skin(g,X,.448+h*.5+v,depth*.201+.006,W,.032,iron,k.metal)
    }))
 })
 top(g,0,h-.031,-depth*.422,w,depth*1.22,tint(c,.694),k.metal)
 bead(g,0,h-.294,.019,w,.317,.316,cap,k.stone)
 bead(g,0,.106,-depth*.481,w,.154,depth+.424,grit,k.stone)
}

function longElevation(g,w,h,n,opts={}){
 const {base=low,shaft=6.31,y=0,inner=false,podium=base,c=terra}=opts
 const width=(w-shaft)*.5
 if(!y)lobby(g,w,podium,{n:shaft?7:max(2,round(w/6.8)),depth:inner?.333:.746})
 const start=y||base,H=h-start
 if(shaft)lift(g,shaft,start,H,n)
 if(!shaft)dormWindows(g,w,start,H,n,{inner,c})
 else for(const s of BOTH){
    const at=s*(width+shaft)*.5
    g.frame(at,0,0,()=>dormWindows(g,width,start,H,n,{c,inner}))
 }
 for(const s of BOTH)post(g,s*(w-.416)*.5,start,-.041,.429,H,.273,c,k.wall)
 if(!inner){
    bead(g,0,h-.368,.107,w+.122,.339,.48,cap,k.wall)
    M(g,()=>bead(g,0,start+.076,.102,w,.121,.374,slate,k.metal))
 }
}

// The north gable has narrower openings and a strip over the escape stairs.
function endWall(g,w,h,n,y=0,back=false){
 const start=y||low
 if(!y)lobby(g,w,start,{depth:.637,n:3,c:grit})
 const blank=w*.218,a=back?1:-1
 g.frame(-a*blank*.5,0,0,()=>dormWindows(g,w-blank,start,h-start,n,{pitch:3.475,c:terra}))
 const u=a*(w-blank)*.5
 skin(g,u,start,0,blank,h-start,terra)
 M(g,()=>{
    const t=(h-start)/n
    row(n,t,v=>{
       const Y=start+v+(h-start)*.5
       for(const j of [-1,0,1])skin(g,u,Y+t*(.32+j*.113),.021,blank,.033,slate)
       skin(g,u,Y-.762,.043,1.272,1.573,iron,k.dark)
       bead(g,u,Y-.813,.054,1.424,.116,.287,cream)
    })
 })
 bead(g,0,h-.251,.028,w+.06,.269,.304,cap)
}

function northTower(g){
 const X=35.17,Z=30.86,spine=-11.38,front=13.02,highWidth=X+spine,eastWidth=X-spine
 const tallX=(spine-X)*.5,shortX=(spine+X)*.5
 northFronts(g,X,Z,spine,H,annex)
 g.frame(tallX,-Z,PI,()=>endWall(g,highWidth,H,25,0,true))
 g.frame(X,(Z+front)*.5,-Q,()=>longElevation(g,Z-front,annex,15,{shaft:0}))
 // Above the lower roofs, return into the court only as far as the joint.
 g.frame(spine,(-Z+front)*.5,-Q,()=>longElevation(g,Z+front,H,25,{shaft:4.12,inner:true}))
 g.frame(spine,(Z+front)*.5,-Q,()=>longElevation(g,Z-front,H,10,{shaft:0,inner:true,y:annex}))
 g.frame(shortX,front,PI,()=>longElevation(g,eastWidth,annex,15,{shaft:6.03,inner:true}))
 // Two short arms of the service wing close the original outside ring.
 const edge=X-6.37,back=-Z+8.27
 const l=[[spine,back],[edge,back],[edge,front],[X,front],[X,-Z],[spine,-Z]]
 for(const [p,q] of [[0,1],[1,2],[3,4],[4,5]])port(g,l[p],l[q],w=>lobby(g,w,low,{depth:.366,c:grit}))
 roof(g,l,low,stone)
 rim(g,l,low,.441,bone)
 skylight(g,X-3.17,low,-5.21,27.3,3.7,.911,Q,glass)
 fanbank(g,2.33,low,-26.63,5,0,2.172)
 duct(g,17.4,low,-28.33,20.73,1.06,.732,tin)
 roof(g,area(tallX,0,highWidth,2*Z),H,stone)
 rim(g,area(tallX,0,highWidth,2*Z),H,1.166,cap)
 roof(g,area(shortX,(Z+front)*.5,eastWidth,Z-front),annex,stone)
 rim(g,area(shortX,(Z+front)*.5,eastWidth,Z-front),annex,.795,cap)
 for(const s of BOTH){
    roofRoom(g,-15.74,H,23.65*s,6.23,10.01,3.01,stone,cream,3)
    roofVents(g,-15.74,H,23.65*s,6.23,10.01,3.01)
    collectors(g,-28.49,H,14.77*s,8.53,26.38,8)
    fanbank(g,-20.82,H,10.93*s,5,Q,2.433,.989)
 }
 roofRoom(g,-17.912,H,0,9.77,8.62,4.25,stone,bone,3)
 roofVents(g,-17.912,H,0,9.77,8.62,4.25)
 duct(g,-23.633,H,.259,49.34,.711,.677,tin,Q)
 collectors(g,4.888,annex,22.05,25.67,14.91,5)
 roofRoom(g,22.57,annex,25.7,7.34,6.774,3.33,stone,bone,2)
 roofVents(g,22.57,annex,25.7,7.34,6.774,3.33)
 fanbank(g,25.682,annex,17.3,5,0,2.44,.986)
 duct(g,29.91,annex,23.681,8.146,.9,.987,tin,Q)
}

function northEntrance(ctx,g){
 // The anti-slip course, turning step and ramp all end before the public
 // footway (local z=47.8). Preserve a clear lane through the parked bikes.
 forecourt(ctx,g)
 g.frame(-1.34,30.865,0,()=>{
    doorleaf(g,0,-.023,9.47,3.612,.739,6)
    awning(g,0,4.524,-.183,13.63,3.556,'双清公寓')
    terrace(g,0,-.15,13.46,.739,1.668,true,.164)
    ramp(g,7.61,.017,1.684,6.31,.739,.144,stone)
    for(const s of BOTH){
       skin(g,s*5.164,.763,.136,.72,3.953,iron)
       slab(g,s*5.758,.735,1.256,.181,3.793,.184,iron,k.metal)
       slab(g,s*5.755,.736,1.266,.366,.284,.404,stone)
       skin(g,s*4.818,1.941,.259,.763,.869,stone)
    }
    M(g,()=>row(3,3.18,u=>bead(g,u,.757,.732,2.858,.032,.924,slate,k.walk)))
 })
 g.frame(-35.17,0,Q,()=>westWalk(ctx,g))
 paving(g,37.57,-1.168,4.899,59.124,.119,stone)
 saplings(ctx,g,38.056,19.171,2,9.63,Q,5.75,'ginkgo',.122)
 saplings(ctx,g,37.818,-14.361,1,1,Q,6.642,'scholar',.122)
 border(ctx,g,37.67,-.671,16.37,1.189,Q,5,.281,.758)
 saplings(ctx,g,37.67,-.671,2,10.129,Q,5.11,'ginkgo',.235,0)
 rack(ctx,g,37.355,-22.677,8,Q,.132)
}

export function residence(ctx,g){
 northTower(g)
 northEntrance(ctx,g)
 gardenCourt(ctx,g,8.732,-4.787,40.093,35.482)
}

function southGable(g,w,a,h,floors){
 lobby(g,w,a,{rows:4,depth:.574,n:max(3,round(w/5.86)),c:iron})
 const width=(w-4.16)*.5,y=a
 lift(g,4.16,y,h-y,floors)
 for(const s of BOTH)g.frame(s*(w-width)*.5,0,0,()=>dormWindows(g,width,y,h-y,floors,{pitch:3.213,c:ceramic}))
 bead(g,0,y-.173,.097,w+.144,.299,.572,slate,k.metal)
 bead(g,0,h-.382,.072,w+.143,.366,.432,cap)
}

export function southHome(ctx,g){
 const X=27.91,Z=30.364,left=-11.31,right=20.44,front=15.49,back=-14.79
 const tower=53.46,podium=15.232,wing=podium+8*3.19,westEnd=podium+10*3.19
 const w=X+left,cx=(left-X)*.5,W=X-left,U=(left+X)*.5
 // Four-storey glass base below smaller punched windows. The west wing
 // climbs above the pair of transverse blocks, leaving an east light well.
 g.frame(-X,0,Q,()=>southGable(g,2*Z,podium,tower,12))
 for(const s of BOTH){
   const z=s*Z,angle=s<0?PI:0,D=s<0?Z+back:Z-front,T=s<0?wing:westEnd
   g.frame(cx,z,angle,()=>southGable(g,w,podium,tower,12))
   g.frame(U,z,angle,()=>southGable(g,W,podium,T,s<0?8:10))
   g.frame(X,z-s*D*.5,-Q,()=>southGable(g,D,podium,T,s<0?8:10))
   g.frame(U,z-s*D,angle+PI,()=>longElevation(g,W,T,s<0?8:10,{shaft:0,inner:true,base:podium}))
   g.frame(left,z-s*D*.5,-Q,()=>longElevation(g,D,tower,s<0?4:2,{shaft:0,inner:true,y:T}))
   const r=area(U,z-s*D*.5,W,D)
   roof(g,r,T,stone)
   rim(g,r,T,.841,cap)
   if(s>0){
      collectors(g,5.67,T,z-D*.5,19.96,11.97,4)
      roofRoom(g,20.7,T,z-6,8.77,6.33,3.271,stone,bone,2)
   }else{
      roofRoom(g,.44,T,z+5.796,14.77,6.973,3.153,stone,cap,4)
      fanbank(g,17.15,T,z+10.233,6)
   }
 }
 g.frame(left,(front+back)*.5,-Q,()=>longElevation(g,front-back,tower,12,{base:podium,inner:true,shaft:0}))
 g.frame(X,.35,-Q,()=>lobby(g,front-back,podium,{rows:4,n:6}))
 g.frame(right,.35,Q,()=>lobby(g,front-back,podium,{rows:4,n:5}))
 const r=area((right+X)*.5,.35,X-right,front-back)
 roof(g,r,podium,grit)
 rim(g,r,podium,.581,bone)
 skylight(g,(right+X)*.5,podium,.51,22.65,4.171,.786,Q)
 const high=area(cx,0,w,2*Z)
 roof(g,high,tower,stone)
 rim(g,high,tower,1.034,cap)
 roofRoom(g,cx,tower,23.5,11,9,3.341,stone,bone,3)
 collectors(g,cx,tower,-13.717,12.562,27.38,8)
 collectors(g,cx,tower,10.752,12.562,13.286,4)
 fanbank(g,cx,tower,1.941,3,0,2.4)
 gardenCourt(ctx,g,4.57,.35,right-left,front-back)
 paving(g,-32.48,0,9.189,60.832,.135,stone,0,2.31)
 g.frame(-X,0,Q,()=>{
    southPorch(ctx,g)
    doorleaf(g,0,-.017,7.682,3.983,.586)
    awning(g,0,4.393,.006,9.841,2.616,'双清公寓南楼')
    terrace(g,0,-.13,7.869,.586,.876)
    for(const s of BOTH){
       rack(ctx,g,s*16.264,7.438,18,0,.143)
       ctx.garden.seat(g,s*7.673,2.241)
       border(ctx,g,s*19.613,1.658,18.99,1.947,0,4,.366)
       ctx.garden.pole(g,s*6.776,6.23,.134,.936,.318)
    }
 })
 paving(g,-2.085,33.344,60.232,5.948,.134,stone)
 for(const s of BOTH)border(ctx,g,s*16.371,33.672,15.93,2.819,0,4,.384)
 saplings(ctx,g,-1,33.784,5,10.241,0,5.123,'ginkgo',.32,0)
}

function officeWing(g,w,H,m,south=false){
 const n=max(1,m||round(w/3.712)),t=7.096
 lobby(g,w,t,{depth:south?1.163:.922,c:iron,n:max(1,round(w/7.16))})
 dormWindows(g,w,t,H-t,round((H-t)/3.763),{m:n,office:true,recess:.322,c:ceramic})
 bead(g,0,H-.356,.053,w+.116,.367,.296,cap)
}

function bistro(ctx,g){
 // The broad glass entrance and its suspended grille face the south
 // service lane. The curb on the other side is left to the road survey.
 paving(g,0,38.456,58.811,2.919,.129,stone)
 g.frame(-13.79,37.206,0,()=>{
    doorleaf(g,0,-.051,10.184,3.264,.472,6)
    awning(g,0,3.983,-.228,11.463,2.193,'双清园')
    terrace(g,0,-.231,10.571,.47,.635,true,.118)
 })
 for(const s of BOTH){
    const x=-13.79+s*9.293
    border(ctx,g,x,38.444,4.861,1.732,0,2,.347)
    ctx.garden.grove(g,x,38.413,'apple',4.081,0,.341)
 }
 paving(g,12.547,31.411,29.921,15.427,.131,stone,0,2.369)
 border(ctx,g,21.811,32.948,9.383,4.847,0,4,.411,1.07)
 ctx.garden.grove(g,21.737,32.91,'scholar',6.4,0,.353)
 ctx.garden.pole(g,25.551,36.718,.144,.83,.273)
 for(const z of [28.714,32.556]){
   for(const x of [5.432,10.739]){
     g.cyl(x,.147,z,.151,.093,.682,iron,7,k.metal)
     g.cyl(x,.821,z,.753,.741,.097,cream,14,k.wood)
     for(const s of BOTH)g.frame(x+s*1.073,z,-s*Q,()=>{
        slab(g,0,.532,0,.584,.069,.514,clay,k.wood)
        post(g,0,.148,0,.117,.393,.122,iron,k.metal)
        box(g,0,.594,-.257,.578,.48,.073,clay,k.wood)
     })
   }
 }
 rack(ctx,g,8.813,37.831,15)
}

export function complex(ctx,g){
 const h=45.21,base=7.096
 // The upper roof has two offset shoulders, unlike the regular courtyard
 // of the neighbouring residences. The service well is capped below them.
 const outline=[[-29.44,-29.104],[-29.44,27.662],[-4.989,27.662],[-4.989,17.924],
    [29.046,17.924],[29.046,-37.589],[4.734,-37.589],[4.734,-29.104]]
 const well=area(.132,-4.434,28.482,28.291).reverse()
 ring(g,outline,(w,i)=>{
    if(i===0||i===4){
       const span=w*.734
       for(const s of BOTH)g.frame(s*(span+w)*.25,0,0,()=>officeWing(g,(w-span)*.5,h,2))
       g.frame(0,0,0,()=>{
         lobby(g,span,base,{depth:.938,c:iron})
         for(const s of BOTH){
            const width=(span-6.78)*.5
            g.frame(s*(width+6.78)*.5,0,0,()=>dormWindows(g,width,base,h-base,10,{office:true,c:terra}))
         }
         lift(g,6.78,base,h-base,10)
       })
    }else officeWing(g,w,h)
 })
 roof(g,outline,h,stone,[well])
 rim(g,outline,h,1.19,cap)
 rim(g,well,h,.968,stone)
 ring(g,well,w=>bays(g,w,h-5.187,5.187,1,max(2,round(w/2.46)),{depth:.185,style:'slit',wh:.442,c:stone,seam:0}))
 roof(g,well.slice().reverse(),h-5.187,grit)
 roofRoom(g,-4.171,h-5.187,-4.261,13.49,14.386,4.335,stone,cream,6)
 fanbank(g,8.792,h-5.187,-4.786,8,Q,2.821,1.102)
 duct(g,1.09,h-5.187,5.628,16.77,1.38,1.511)
 for(const x of [-23.721,23.372]){
    collectors(g,x,h,-4.5,7.539,35.27,8)
    duct(g,x*.729,h,-2.355,35.411,.823,.472,grit,Q)
 }
 roofRoom(g,-15.211,h,19.519,13.437,8.513,3.933,stone,bone,4)
 roofRoom(g,17.011,h,-29.471,13.773,8.731,3.929,stone,bone,4)
 fanbank(g,6.474,h,13.692,5)
 fanbank(g,-12.55,h,-24.03,6)
 // Entrance wings at grade stay within the surveyed parcel.
 const A=[[-29.44,-37.6],[-29.44,-29.104],[4.734,-29.104],[4.734,-37.6]]
 const B=[[-29.44,27.662],[-29.44,37.306],[-1.83,37.306],[-1.83,22.987],[29.051,22.987],
    [29.051,17.924],[-4.989,17.924],[-4.989,27.662]]
 for(const [loop,exposed,y] of [[A,[0,3],base],[B,[0,1,2,3,4],9.23]]){
    ring(g,loop,(w,i)=>{if(exposed.includes(i))lobby(g,w,y,{depth:.836,c:iron,n:max(2,round(w/5.61))})})
    roof(g,loop,y,slate)
    rim(g,loop,y,.386,cream)
 }
 skylight(g,-13.774,9.23,32.044,18.88,6.211,.842)
 paving(g,-.931,-42.608,61.492,10.338,.136,stone,0,2.131)
 g.frame(-6.516,-37.6,PI,()=>{
    doorleaf(g,0,-.039,8.839,4.486,.591,4)
    terrace(g,0,-.221,11.871,.591,1.56)
    g.sign('双清综合楼',0,5.477,.139,6.926,1.03,bone)
    slab(g,5.179,.787,0,.898,3.609,.43,iron)
    g.sign('A',5.17,3.318,.248,.643,.912,cream)
    ramp(g,-6.772,.04,1.596,4.606,.59,.148,cream)
 })
 border(ctx,g,17.241,-43.466,17.393,2.61,0,4,.332)
 saplings(ctx,g,17.241,-43.46,3,6.429,0,6.021,'scholar',.33,0)
 rack(ctx,g,-22.179,-44.346,17)
 paving(g,-34.16,-1.053,9.904,76.821,.138,stone)
 g.frame(-29.44,0,Q,()=>{
    doorleaf(g,0,-.067,7.84,3.656,.56)
    awning(g,0,4.331,-.017,9.381,2.941)
    terrace(g,0,-.087,8.987,.561,1.313)
    for(const s of BOTH){
       const x=s*19.263
       border(ctx,g,x,2.118,19.22,2.22,0,4,.318)
       rack(ctx,g,x,7.642,20,0,.144)
       saplings(ctx,g,x,2.128,3,7.133,0,5.728,'ginkgo',.315,0)
       ctx.garden.pole(g,s*7.156,7.65,.135,.942,.337)
    }
 })
 bistro(ctx,g)
}
