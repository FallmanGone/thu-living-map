import {
 shop,level,M,L,N,k,Q,PI,TAU,BOTH,max,min,round,cos,sin,abs,list,row,along,arc,ring,port,
 box,post,slab,bead,skin,top,panel,board,seams,rect,face,reveal,roof,parapet,ribbon,label,
 door,glyphs,downlight,steps,rails,roofHatch,condensers,lamp,tint,vary,steel,chrome,blue,
 alum,ink,slate,night,ash,grey,grout,limestone,sand,zinc,ivory
} from './civilKit.js'
import {terracotta,oxide,apricot,brown,bronze,slat,portals,wallLamp} from './civilSixCraft.js'

const W=[-35.42,-17.79],S=[-.05,17.79],E=[35.42,-17.79]
const R=[15.166,-17.79],C=[-.041,-2.694],L0=[-15.538,-17.79]
const back=[W,S,E,R,C,L0]
const base=.486,pitch=3.617,eight=base+pitch*8,nine=eight+3.77
const cream=0xded0b9, brick=0xba614b, inner=0xb25a44, rim=0xbc9277
function shaft(g,x,w,h,interval,n,s=1,sign='B区'){
 board(g,x,0,.011,w+.023,h,brick,{step:1.054,width:2.447})
 // Cut groups of small square lights into an otherwise closed stair tower.
 for(let j=0;j<n;j++){
   const a=base+j*interval+.924
   for(const i of BOTH){
     const u=x+i*.416+s*w*.151
     panel(g,u,a,.042,.496,.672,night,k.dark)
     M(g,()=>{
       post(g,u-.219,a,.073,.059,.642,.12,oxide,k.wall)
       bead(g,u,a-.051,.071,.508,.084,.147,tint(brick,1.188),k.wall)
       panel(g,u,a+.558,.086,.444,.041,zinc,k.metal)
     })
   }
 }
 if(sign)level(g,267,()=>glyphs(g,sign,x-s*w*.129,5.133,.102,2.35,1.061,ivory))
}
function sideB(ctx,g,w,s){
 const front=8.253,corner=4.177,d=w-front-corner,p=d/3
 // Three broad glazing groups, with an uninterrupted stair tower at the
 // outer corner. The bridge itself occupies only the external middle bay.
 const at=t=>s*(t-w/2),x=at(front+d/2)
 panel(g,0,0,-.134,w,nine,inner)
 board(g,at(w-corner/2),0,.001,corner+.041,eight,brick)
 shaft(g,at(front/2),front,eight,pitch,8,s)
 board(g,x,0,-.016,d,eight,brick)
 row(3,p,(u,i)=>{
   const m=x+u,l=p-1.148
   // The lower five rooms and the physics labs share a fine steel grid.
   g.facade(m,base,.038,l,pitch*8,8,5,brick,0,{glass:0x69828b,trim:brown,style:'ribbon',ww:.974,wh:.713})
   level(g,267,()=>{
     for(const a of BOTH)post(g,m+a*(l*.5+.102),.184,.068,.291,eight-.022,.304,vary(g,terracotta,.039),k.wall)
   })
   M(g,()=>{
     for(let j=0;j<8;j++){
       const y=base+j*pitch
       bead(g,m,y+.439,.161,l+.094,.134,.288,0x955441,k.wall)
       post(g,m,y+.451,.114,.124,2.759,.244,brown,k.metal)
       slat(g,m,y+2.687,.453,l+.221,.692,3,0xc1c5be)
       if(j%2===0)bead(g,m,y+.066,.1,l+.734,.049,.163,tint(terracotta,1.116),k.wall)
     }
   })
   if(i===(s>0?2:0)){
     box(g,m,0,.191,p-.442,4.818,.431,terracotta,k.wall)
     portals(ctx,g,m,.052,.417,p-.668,'第六教学楼',.546)
   }
 })
 box(g,0,eight-.126,.006,w,.414,.364,terracotta,k.wall)
 board(g,0,eight+.231,-.074,w,nine-eight-.231,0xba6146)
 const inset=4.07
 ribbon(g,at(inset*.663),eight+.517,-.026,2.561,2.184,1,{casework:brown,glass:0x62818b})
 ribbon(g,at(front+(d-1.052)*.5),eight+.518,-.011,d-.455,2.282,12,{casework:brown,glass:blue,opening:.167})
 M(g,()=>{
   const c=at(front+d/2)
   bead(g,c,eight+2.862,.121,d+.726,.171,.606,rim,k.metal)
   bead(g,c,eight+.321,.054,d+.411,.164,.326,apricot,k.wall)
   row(5,d/6,u=>post(g,c+u,eight+.27,.063,.172,2.696,.362,terracotta,k.wall))
 })
}
function endB(g,w,s){
 const d=w*.525,u=s*(w-d)*.5
 board(g,0,.02,0,w,nine-.02,brick,{width:2.498})
 // Heavy almost blind end plates and a narrow strip of north light.
 const m=-s*(d*.5+.678),span=(w-d)*.732
 g.facade(m,base,.046,span,pitch*8,8,3,inner,0,{trim:brown,glass:blue,style:'ribbon',ww:.922,wh:.696})
 board(g,u,0,.035,d,nine-.101,terracotta)
 for(let j=0;j<8;j++){
   const y=base+j*pitch
   const v=u+s*.147*d
   panel(g,v,y+1.013,.078,1.415,1.692,0x533b35,k.wall)
   ribbon(g,v,y+1.062,.105,1.247,1.546,1,{casework:brown,opening:0})
   M(g,()=>bead(g,m,y+.488,.217,span+.137,.13,.45,0xd09b78,k.wall))
 }
 for(const a of BOTH)post(g,m+a*(span+.231)*.5,.081,.194,.291,eight-.02,.433,terracotta,k.wall)
 box(g,m,eight-1.063,.151,span+1.044,1.591,.674,terracotta,k.wall)
 ribbon(g,m,eight+.667,.021,span,2.216,3,{glass:blue,casework:brown})
 M(g,()=>row(8,pitch,y=>bead(g,u,y,.117,d-.084,.072,.211,tint(brick,.901),k.wall),eight*.5))
}
function courtyardB(ctx,g,w){
 // The glazed back of the V rises above a single-storey vestibule.
 board(g,0,.018,-.091,w,nine-.018,inner)
 const p=(w-1.714)/2
 row(2,p,x=>{
   g.facade(x,base+pitch,-.009,p-.399,pitch*7,7,4,brick,0,{glass:0x5d7988,trim:brown,style:'ribbon',ww:.969,wh:.693})
   ribbon(g,x,eight+.511,.012,p-.814,2.47,4,{glass:blue,casework:brown})
   M(g,()=>{
     row(7,pitch,y=>bead(g,x,y,.115,p-.261,.114,.426,0xba7962,k.metal),base+4.167*pitch)
     for(const s of BOTH)post(g,x+s*(p-.163)*.5,.111,.091,.21,nine-.156,.383,terracotta,k.wall)
   })
 })
}
function vestibule(ctx,g){
 const a=[L0,C,R]
 g.slab([a],3.969,.279,0x8a7562,k.roof)
 roof(g,a,4.26,0xab9b8b)
 const x=-.047,z=-17.812,w=30.531
 g.frame(x,z,PI,()=>{
   board(g,0,0,0,w,4.287,terracotta)
   for(const s of BOTH){
     const f=9.39*s
     ribbon(g,f,.81,.066,9.126,2.712,5,{casework:brown,glass:0x526b77,opening:.024})
     post(g,s*4.368,0,.174,.767,4.12,.496,brick,k.wall)
     wallLamp(ctx,g,s*4.355,2.533,.441,.821)
   }
   door(g,0,.461,.061,7.661,2.691,{trim:brown,n:6})
   ribbon(g,0,3.072,.061,7.778,.756,5,{casework:brown,opening:0})
   box(g,0,3.784,.862,9.881,.338,2.226,terracotta,k.wall)
   top(g,0,4.133,1.082,9.687,1.592,ash,k.roof)
   steps(g,0,.018,8.771,.456,3,.339,.819,.088,sand)
   label(g,'B区',-4.365,1.928,.445,.786,.487)
   parapet(g,w,4.231,.436,brick,{d:.213,cap:rim})
   for(const s of BOTH)downlight(ctx,g,s*2.66,3.797,.909,.266)
 })
 for(const s of BOTH){
   const p=[s*10.26,-15.416],q=[s*.174,-5.528],d=s>0?-1:1
   port(g,p,q,len=>{
     box(g,0,4.262,0,len,.303,1.57,slate,k.metal)
     for(const j of BOTH)g.quad([-len*.5,4.562,.747*j],[len*.5,4.562,.747*j],[len*.5,4.932,0],[-len*.5,4.932,0],0x728e94,k.dark)
     M(g,()=>row(8,len/8,u=>{
        for(const j of BOTH)g.beam([u,4.591,.768*j],[u,4.972,0],.037,alum,4,k.metal)
     }))
   })
 }
}
function capB(ctx,g){
 roof(g,back,nine,0x8e8b80,[],-.782,.821)
 ring(g,back,(w,i)=>{
   parapet(g,w,nine-.042,.602,brick,{d:.299,over:i===1||i===0?.01:.041,cap:0xc9ae96})
   if(i===0||i===1){
     const s=i===0?1:-1
     // A low line of roof services, set in from the street wall.
     g.frame(s*4.553,-5.964,0,()=>{
       roofHatch(g,-2.011*s,nine+.004,-1.648,17.38,4.315,1.064,0xa29c8d,0xb2aa9b)
       condensers(ctx,g,2.455*s,nine,.173,6,0,.936)
       M(g,()=>{
         bead(g,-2.071*s,nine+.287,1.617,17.623,.541,.766,slate,k.metal)
         row(10,1.668,u=>slab(g,u-2.042*s,nine+.137,1.614,.091,.781,.896,alum,k.metal))
         rails(g,-9.013,nine,3.248,9.013,nine,3.248,8,steel,.68,.026,1)
       })
     })
   }
 })
 for(const s of BOTH){
   const x=s*23.269,z=-13.136
   g.cyl(x,nine,z,.584,.552,.313,zinc,10,k.metal)
   g.cyl(x,nine+.291,z,.341,.367,1.109,chrome,10,k.metal)
   g.cyl(x,nine+1.384,z,.529,.496,.109,alum,10,k.metal)
 }
}
export function sixB(ctx){
 const g=shop(ctx,456)
 ring(g,back,(w,i)=>{
   if(i<2)sideB(ctx,g,w,i===0?1:-1)
   else if(i===2||i===5)endB(g,w,i===2?-1:1)
   else courtyardB(ctx,g,w)
   if(i<2)g.emit()
 })
 vestibule(ctx,g)
 capB(ctx,g)
 g.emit()
}

// C is a fan of large stepped lecture rooms. The window rows are not
// independent floor slabs. The curved bright apron is visible between
// two solid ends even from the far side of the Third Building.
const x0=16.409,z0=-16.136,radius=32.626
// Survey radii exceed the return walls by nearly three metres at the
// middle of the façade. Keep the walkway tangent to the actual curve.
export const arcRadius=a=>radius+.315*cos(a*2)+2.773*max(0,-sin(2*a))**1.26
export function westCurve(offset=0,n=28){
 return list(n+1,i=>{
    const a=PI-Q*i/n,r=arcRadius(a)+offset
    return [x0+r*cos(a),z0+r*sin(a)]
 })
}
const fan=(r,n=28)=>westCurve(r-radius,n)
const corner=[x0,z0],curve=fan(radius),walk=[corner,...curve]
const roofC=21.552,highC=22.304
function radialWall(ctx,g,w,north){
 const s=north?-1:1
 const at=t=>s*(t-w*.5)
 const muted=0xb85f48
 board(g,0,.018,0,w,roofC-.018,muted)
 const outer=8.588,spine=2.214,ext=w-outer-spine
 const m=at(outer+ext*.5)
 shaft(g,at(outer*.5),outer,roofC,3.584,5,s,north?'':'C区')
 // The walk-through entrances remain legible between the return wall
 // and the pair of bridges. The long slim louvres follow the landings.
 portals(ctx,g,m,.081,.186,ext-2.36,north?'':'第六教学楼',.433)
 const count=3,p=ext/count
 row(count,p,(v,i)=>{
   const q=m+v
   for(let j=0;j<4;j++){
     const y=5.619+3.556*j
     ribbon(g,q,y,.071,p-.731,2.673,4,{casework:brown,glass:0x648189,division:.641,opening:.163})
     M(g,()=>{
       slat(g,q,y+1.948,.429,p-.446,.751,4,chrome)
       bead(g,q,y-.093,.126,p-.652,.129,.285,oxide,k.wall)
     })
   }
   M(g,()=>post(g,q-p/2,.119,.095,.527,roofC-.173,.283,terracotta,k.wall))
 })
 row(4,ext/4,u=>ribbon(g,m+u,19.814,.056,ext/4-.604,1.098,2,{opening:0,division:0,glass:blue,casework:brown}))
}
function roundC(ctx,g,w,i){
 const outer=i<5||i>22
 if(outer){
   const c=0xbd644c
   board(g,0,.01,.001,w+.025,roofC,c,{step:.914,vertical:false})
   if(i===1||i===2||i===25||i===26){
     for(const y of [6.54,10.053,13.556,17.088]){
       const u=i%2===0?-.338:.369
       panel(g,u,y,.041,.491,.448,night,k.dark)
       M(g,()=>bead(g,u,y-.052,.067,.576,.062,.177,apricot))
     }
   }
   return
 }
 const high=19.195,start=3.114,dy=(high-start)/5
 board(g,0,start-.112,-.179,w+.025,roofC-start+.112,terracotta,{vertical:false})
 for(let j=0;j<5;j++){
   const y=start+j*dy
   // Light grey spandrel panels continue past the shallow mullions.
   const h=j===0?.47:.694
   panel(g,0,y,.026,w+.013,h,j===0?brick:0xd2d2c5,j===0?k.wall:k.metal)
   ribbon(g,0,y+h,-.036,w+.079,dy-h+.017,1,{casework:brown,glass:j===0?0x64777f:0x718890,division:.704,opening:.052})
   M(g,()=>{
     bead(g,0,y+h-.03,.039,w+.027,.086,.28,chrome,k.metal)
     bead(g,0,y-.039,.025,w+.044,.119,.311,j===0?brick:0xbabcaf,k.metal)
     if(i%2===0)post(g,w*.5,y+h,.052,.073,dy-h,.181,0x684038,k.metal)
   })
 }
 if(i===5||i===22||i===11||i===16){
    const u=i===22?w*.5:-w*.5
    post(g,u,start,.086,.288,high-start,.382,0x964935,k.wall)
 }
 if(i>=9&&i<=18){
    // Seen in winter from the Third Building. A deep portico lies
    // behind the lowest band, with silver square piers at the curb.
    panel(g,0,.081,-3.111,w+.041,start,0x574840)
    if(i===13||i===14)door(g,0,.173,-2.984,w-.211,2.598,{trim:brown})
    else ribbon(g,0,.416,-3.036,w-.204,2.178,1,{casework:brown,opening:0})
    top(g,0,start-.224,-1.369,w+.034,3.418,0x826e64,k.stone)
    top(g,0,.158,-1.369,w+.056,3.459,sand,k.pave)
    if(i===9||i===18)g.frame((i===9?-1:1)*(w*.5-.044),-1.477,Q,()=>panel(g,0,.07,0,3.143,start,oxide))
    if(i===10||i===12||i===16||i===18){
       post(g,-w*.5,.012,-.816,.583,start,.586,alum,k.metal)
       M(g,()=>slab(g,-w*.5,.121,-.816,.673,.461,.676,grey))
       downlight(ctx,g,.066,start-.202,-1.728,.298)
    }
 }else panel(g,0,0,.053,w+.036,start,brick)
 bead(g,0,start-.251,.139,w+.057,.313,.458,oxide,k.wall)
 panel(g,0,high,.058,w+.024,roofC-high,terracotta)
 M(g,()=>bead(g,0,high-.114,.12,w+.034,.239,.384,oxide,k.wall))
 if(i>6&&i<21&&i%3!==2){
   for(const v of [19.732,20.316]){
     panel(g,0,v,.112,w-.322,.392,0x586673,k.dark)
     M(g,()=>bead(g,0,v-.014,.126,w-.29,.068,.167,apricot,k.wall))
     L(g,()=>post(g,0,v,.132,.049,.393,.044,brown,k.metal))
   }
 }
}
function crownC(ctx,g){
 roof(g,walk,roofC,0xb0a28c,[],.81)
 ring(g,walk,w=>parapet(g,w,roofC-.047,.489,terracotta,{cap:rim,d:.256,over:.056}))
 // Roof steps in from the curved wall, leaving a narrow service walk.
 const inner=[corner,...fan(27.967)]
 g.slab([inner],roofC,.724,0xaf9682,k.wall)
 roof(g,inner,highC,0xbbae9a,[],.804)
 ring(g,inner,(w,i)=>{
   if(i===0||i===inner.length-1)return
   M(g,()=>bead(g,0,highC-.114,.021,w+.02,.144,.296,0xd5c2a6,k.metal))
 })
 for(const j of [0,1]){
   const u=j===0?-8.884:13.739,v=j===0?-14.164:8.373
   roofHatch(g,u,roofC,v,3.901,1.514,.74,grey,ash,j===1?Q:0)
 }
 const rail=fan(30.57)
 level(g,146,()=>ring(g,rail,(w,i)=>{
   if(i<2||i>25)return
   g.beam([-w/2,roofC+.548,0],[w/2,roofC+.548,0],.024,slate,4,k.metal)
   g.beam([-w/2,roofC,0],[-w/2,roofC+.548,0],.022,steel,4,k.metal)
 },false))
}
export function sixC(ctx){
 const g=shop(ctx,427)
 port(g,corner,curve[0],w=>radialWall(ctx,g,w,true))
 port(g,curve.at(-1),corner,w=>radialWall(ctx,g,w,false))
 ring(g,curve,(w,i)=>roundC(ctx,g,w,i),false)
 crownC(ctx,g)
 g.emit()
}

