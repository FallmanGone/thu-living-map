// 生物学馆. Two different elevations address the water, separated by
// an occupied attic under low hips. The clipped room faces the fountain.
import {
 PI,Q,BOTH,TAU,row,cos,sin,abs,random,tint,vary,level,bead,band,trim,hip,crest,flatRoof,
 port,flights,plumbing,line,joinery,reveal,elevation,plinth,rect,wall,plenum,segment,lamp,
 stringcourse,box,B,F,dot,far,middle,close,brick,steel,brown,STONE,IRON,WOOD,DARK
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'
import {bioDoor} from './memorialBiologyDoor.js'
import {bioGarden} from './memorialBiologyGarden.js'

const limestone=0xdeccab,pale=0xd8c4a8,honey=0xd6b795,old=0xb7a48f,mould=0xab9075,
      earth=0xbe6b4b,terra=0xc87b58,walnut=0x493429,slate=0x867e73
const eave=11.742,clerestory=14.322
const range={wood:walnut,strip:0,high:.758,sill:0xd3b899,shade:.163,opening:.053}
const store={...range,sill:old,kind:STONE,dim:.68,high:.824,opening:0}
const w=69.287,north=-12.617,south=5.063,middleZ=(south+north)*.5,d=south-north
function cornice(g,w,y=eave){
 bead(g,0,y-.687,.014,w,.604,.198,honey)
 bead(g,0,y-.112,.198,w+.084,.172,.29,pale)
 middle(g,()=>{
    bead(g,0,y-.746,.063,w,.063,.114,mould)
    bead(g,0,y-.623,.134,w,.073,.166,pale)
    bead(g,0,y-.191,.093,w,.087,.188,old)
    bead(g,0,y+.021,.243,w+.073,.064,.296,pale)
 })
}
function panel(g,x,y,z){
 B(g,x,y,z,1.426,1.586,.179,honey,.022)
 middle(g,()=>{
   B(g,x,y+.314,z+.102,.936,.681,.129,old,.019)
   trim(g,x,y+.281,z+.129,.979,.728,.072,pale,.081)
 })
 close(g,()=>B(g,x,y+.369,z+.144,.813,.564,.077,stoneShade,.011))
}
const stoneShade=0xc2a481
function blockWindow(g,w,n,side,ivy){
 const span=w/n,windows=[],basement=[]
 const rear=side==='garden',end=side==='end',porch=side==='river'
 row(n,span,(x,j)=>{
   for(const s of BOTH){
      const u=x+s*.802
      const grille=j%3===1&&end
      basement.push([u,.566,1.136,2.01,{grille}])
      for(const y of [4.063,8.162])windows.push([u,y,1.174,2.429])
      panel(g,u,6.479,.015)
      if((j*3+s)%5===2&&porch)cooling(g,u,7.611,.126,.916)
      if(end&&j===1&&s>0)cooling(g,u,3.462,.211,.941)
   }
   // Fine centre mullion between each pair and deep red outer pier.
   box(g,x,3.713,.043,.308,7.125,.224,terra,brick)
   if(rear||end){
      g.beam([x,11.135,.039],[x,11.135,.592],.164,old,9,IRON)
      middle(g,()=>{
         g.beam([x,11.135,.553],[x,11.135,.607],.18,pale,9,IRON)
         dot(g,x,11.135,.621,.136,0x766b5e,8)
         row(3,.049,u=>F(g,x,11.126+u,.634,.195,.024,pale,IRON))
      })
   }
 })
 row(n+1,span,(x,j)=>{
   const width=j===0||j===n?.297:span-3.086
   box(g,x,3.762,.046,width,7.264,.272,j%3===2?terra:earth,brick)
   middle(g,()=>F(g,x,10.926,.189,width,.103,0x9a573d,brick))
 })
 elevation(g,w,.026,3.847,old,basement,[],store)
 elevation(g,w,3.831,7.329,earth,windows,[],range)
 plinth(g,w,.413,old)
 bead(g,0,2.943,.112,w,.176,.164,0xbfa78e)
 bead(g,0,3.114,.152,w,.62,.186,honey)
 B(g,0,3.691,.14,w+.081,.181,.384,pale,.035)
 level(g,146,()=>{
    const m=Math.max(2,Math.round(w/1.721))
    row(m-1,w/m,x=>F(g,x,3.107,.169,.018,.61,mould))
    for(const s of BOTH)bead(g,0,3.037+s*.083,.164,w,.045,.185,pale)
 })
 cornice(g,w)
 const q=span*(n*.5-1)
 if(!end){
    for(const s of BOTH)plumbing(g,s*q,.062,.279,11.612,0xb9af9c)
 }else plumbing(g,span*(n*.5-1),.094,.241,11.612,0xb8a790)
 if(ivy)ivy.cover(g,5.464,.285,rear?8.238:10.44,basement.concat(windows),{
    name:n+3,x:-w*.5+3.182,amount:rear?.379:.618,depth:.219,grade:.957
 })
}
function windowRibbon(g,w,y,z,n,h){
 const pitch=w/n
 row(n,pitch,(u,i)=>{
    F(g,u,y,z,pitch+.014,h,vary(g,0x536973,.133),i%5<2?DARK:4)
    bead(g,u-pitch*.5,y,z+.076,.082,h,.115,i%3===1?0x603526:walnut,WOOD)
 })
 bead(g,0,y,z+.084,w,.096,.172,walnut,WOOD)
 bead(g,0,y+h-.092,z+.088,w,.096,.172,walnut,WOOD)
 middle(g,()=>bead(g,0,y+.087,z+.14,w,.059,.134,0x82543d,WOOD))
}
function pavilion(g,bed,ivy){
 // Slab outline retains the full width of the measured south projection,
 // cutting back only the two corners visible in both the photograph and
 // the satellite tile. A light balustrade crowns the flat roof.
 const shell=(v=0)=>[
   [-7.23-v,4.956],[-7.23-v,10.164+.39*v],[-4.512-.4*v,12.619+v],
   [4.512+.4*v,12.619+v],[7.238+v,10.164+.39*v],[7.238+v,4.956]
 ]
 g.slab([shell(.067)],.043,.493,old)
 g.slab([shell(.246)],3.563,.263,pale)
 g.slab([shell(.172)],7.524,.594,old)
 g.slab([shell(.221)],8.083,.177,pale)
 g.cap([shell()],8.268,0x8c7967,9)
 const outline=shell()
 for(let i=0;i<5;i++)port(g,outline[i],outline[i+1],W=>{
   const n=i===2?3:i===0||i===4?2:1
   const pitch=W/(n+1.39),bottom=[],bays=[]
   row(n,pitch,x=>{
      bottom.push([x,.861,1.428,1.852])
      bays.push([x,4.225,1.428,2.939])
   })
   elevation(g,W,.504,3.113,old,bottom,[],store)
   elevation(g,W,3.775,3.773,terra,bays,[],{...range,opening:0})
   bead(g,0,3.316,.099,W,.191,.181,honey)
   bead(g,0,7.506,.157,W,.178,.301,0xb89478)
   bead(g,0,8.164,.183,W,.182,.416,mould)
   bead(g,0,8.301,.229,W,.076,.391,0xceb597)
   level(g,217,()=>{
      const p=Math.ceil(W/.991)
      row(p+1,W/p,x=>box(g,x,8.319,.054,.065,.726,.063,0x774639,IRON))
      for(const y of [8.764,9.031])box(g,0,y,.047,W+.076,.054,.074,0x824535,IRON)
   })
   close(g,()=>row(Math.round(W/1.361),1.361,x=>F(g,x,7.729,.181,.019,.311,mould,STONE)))
   if(i===0||i===4)ivy.cover(g,2.337,.272,7.832,bottom.concat(bays),{name:i+61,x:.88,amount:.577,depth:.197,grade:.768})
 })
}
function gardenWall(g){
 // The middle of the garden elevation sits back, above the canted bay.
 // Two upper rows of tall narrow windows flank a short horizontal band.
 const w=11.692
 for(const s of BOTH)g.frame(7.841*s,0,0,()=>{
    const slots=[]
    for(const x of [-.811,.811]){
       for(const y of [4.063,8.162,11.566])slots.push([x,y,1.174,2.429])
       panel(g,x,6.49,.023)
       panel(g,x,10.163,.015)
    }
    elevation(g,3.971,3.591,10.732,terra,slots,[],range)
    box(g,0,10.76,.163,.321,3.17,.327,earth,brick)
    box(g,0,.025,-.121,3.977,3.592,.521,old)
    B(g,0,14.153,-.744,4.058,.322,1.815,pale,.031)
    cornice(g,4.014,14.824)
    plumbing(g,s*1.607,.086,.276,14.697,0xbcab96)
 })
 const slits=[]
 for(const x of [-3.914,-2.412,2.412,3.914,0])slits.push([x,8.756,1.273,2.022])
 elevation(g,w,7.164,5.631,old,slits,[],{...range,kind:STONE})
 bead(g,0,10.968,.08,w,1.634,.239,0xc8af92)
 bead(g,0,12.192,.173,w,.249,.275,honey)
 for(const x of [-3.103,0,3.103])g.beam([x,11.686,.056],[x,11.686,.478],.158,pale,8,IRON)
 windowRibbon(g,w-.16,12.484,.158,16,1.562)
 B(g,0,14.018,.141,w+.476,.216,.632,0x6f3026,.024,WOOD)
}
function cap(g){
 // Four haze-grey skylights on each long slope. They lie on the slope,
 // with a separate lead flash on all four edges.
 const ridge=14.088,start=11.736,width=w+.137
 box(g,0,11.321,middleZ,width-.152,.418,d-.237,honey)
 hip(g,0,start,middleZ,width,d-.072,51.766,0,ridge-start,0x928575,{warm:false,round:.119})
 for(const s of BOTH)g.frame(0,middleZ,s<0?PI:0,()=>{
   for(const x of [-26.681,-16.811,16.871,26.676]){
      const point=(u,t,e)=>[x+u,start+(ridge-start)*(1-t/(d*.5-.036))+e,t]
      const face=(W,A,D,e,c,k=IRON)=>g.quad(point(-W,D,e),point(W,D,e),point(W,A,e),point(-W,A,e),c,k)
      face(.834,2.568,5.735,.092,0x786b5c)
      face(.742,2.695,5.601,.126,0xacb4ae,DARK)
      middle(g,()=>{
         for(const t of [2.651,3.716,4.736,5.694])face(.829,t-.045,t+.047,.151,pale)
         for(const t of [-.783,0,.783])segment(g,point(t,2.622,.164),point(t,5.761,.162),.075,pale)
      })
   }
 })
 // Stone core behind the north crest. A low plant deck carries the
 // six extraction caps seen over the narrow brown clerestory.
 box(g,0,11.264,-5.107,11.229,3.499,12.33,0xb19a84)
 box(g,0,12.631,-10.347,11.386,2.974,4.065,old)
 box(g,0,12.272,-11.301,6.183,4.841,2.385,honey)
 B(g,0,15.51,-10.097,11.516,.237,4.294,pale,.038)
 B(g,0,17.029,-11.151,6.387,.176,2.434,limestone,.029)
 for(const s of BOTH){
    g.frame(s*5.699,1.19,-s*Q,()=>{
       windowRibbon(g,7.631,12.371,.061,9,1.711)
       box(g,0,11.626,-.126,7.652,.836,.272,old)
    })
    B(g,s*9.724,11.461,3.724,.127,2.721,2.389,honey,.024)
    B(g,s*7.764,11.461,2.512,3.913,2.721,.111,honey,.024)
    B(g,s*7.764,14.173,3.427,3.931,.271,1.969,honey,.017)
    B(g,s*7.764,14.393,3.443,3.964,.117,2.044,pale,.019)
 }
 box(g,0,14.017,.721,11.907,.226,9.651,0x783f2e,WOOD)
 flatRoof(g,0,14.263,.708,11.876,9.576,0xa58872)
 flatRoof(g,0,14.793,-5.326,11.31,5.583,0x887e74)
 for(const s of BOTH)box(g,s*5.579,14.728,-5.474,.173,.319,5.397,pale)
 for(const x of [-3.167,0,3.167]){
    B(g,x,14.781,-5.893,2.566,.901,2.383,0xa29688,.041,IRON)
    plenum(g,x,14.858,-4.683,2.284,.668,6)
    for(const a of BOTH){
       const u=x+.61*a,z=-5.548
       g.cyl(u,15.624,z,.544,.509,.277,pale,10,IRON)
       g.cyl(u,15.888,z,.446,.441,.017,steel,10,IRON)
       g.cyl(u,15.901,z,.153,.144,.083,pale,8,IRON)
       middle(g,()=>row(5,.145,t=>box(g,u+t,15.919,z,.036,.028,2*Math.sqrt(.176-t*t),pale,IRON)))
    }
 }
}
export function biology(ctx,g,bed,ivy){
 g.frame(0,north,PI,()=>{
    const wing=(w-12.491)*.5
    for(const s of BOTH)g.frame(s*(wing+12.491)*.5,0,0,()=>blockWindow(g,wing,7,'river'))
    bioDoor(ctx,g,bed)
 })
 for(const s of BOTH)g.frame(s*w*.5,middleZ,-s*Q,()=>blockWindow(g,d,4,'end',ivy))
 g.frame(0,south,0,()=>{
    const wing=(w-19.58)*.5
    for(const s of BOTH)g.frame(s*(wing+19.58)*.5,0,0,()=>blockWindow(g,wing,6,'garden',ivy))
    gardenWall(g)
 })
 pavilion(g,bed,ivy)
 cap(g)
 bioGarden(ctx,g,bed,ivy)
}
