import plan from '../data/railPlan.json'
import {pair,piece,girder,mix} from './railKit.js'

const ink=0x40494c,slate=0x51585a,grey=0x959992,glass=0x789591
const white=0xe1dfd4,metal=0xa8afaf,steel=0x838f91,light=0xffe8ae
const halfpi=Math.PI*.5
const screen={style:'curtain',glass:0x658684,trim:0x637677}

function bookWall(g,x,z,a){
 g.frame(x,z,a,()=>{
   g.box(0,.177,0,9.632,4.008,.368,0x826649,0,'wood')
   g.box(0,.341,.187,9.419,3.751,.156,0xc89968,0,'wood')
   g.box(0,4.142,.327,9.793,.316,.824,0x614f45,0,'metal')
   g.box(0,3.498,.891,5.741,.569,.778,ink,0,'metal')
   g.sign('PAGEONE',0,3.776,1.304,5.293,.722,white)
   for(const s of pair){
     g.box(2*s,.223,.33,.119,3.238,.258,0x6d5e48,0,'wood')
     g.box(4.708*s,.183,.32,.167,4.226,.274,0x665744,0,'wood')
   }
   g.box(0,.203,.382,3.067,2.85,.196,slate,0,'wood')
   g.box(0,.267,.584,2.728,2.644,.322,0x394b48,0,'glass')
   g.box(0,.218,1.161,3.633,.112,1.257,metal,0,'stone')
   g.detail(()=>{
     const bindings=[0xf6d7a0,0x8e7052,0xbebda5,0x858e80,0xecd9ac,0xc99362]
     for(let i=0;i<8;i++){
       const y=.489+i*.431
       for(const s of pair){
         g.box(3.12*s,y,.419,3.141,.048,.352,0x805e43,0,'wood')
         g.box(3.12*s,y+.089,.362,3.137,.219,.156,light,0,'light')
         g.fine(()=>{
           for(let j=0;j<13;j++){
             const v=bindings[(j*5+3*i+(s+1)*j*i)%bindings.length]
             const h=.193+((j+i)%3)*.039
             g.quad([(1.657+j*.229)*s,y+.06,.524],[(1.864+j*.229)*s,y+.06,.524],
                [(1.864+j*.229)*s,y+.06+h,.524],[(1.657+j*.229)*s,y+.06+h,.524],v,'wood')
           }
         })
       }
     }
     g.box(0,.392,.832,.065,2.639,.111,steel,0,'metal')
     for(const s of pair)g.box(.196*s,1.092,.873,.052,.916,.078,white,0,'metal')
   })
 })
}

// Each upper façade folds at an actual corner of the site. The openings
// are trapezoids in the folded sheet. The lower storey steps in behind it.
function bookshop(g){
 const outline=plan.book.rings[0]
 const height=[7.925,8.341,7.653,8.298,8.872,9.211]
 const planes=[
   [.07,.95,.26,.04,.85,.36],null,[.192,.833,.11,.27,.813,.719],
   [.032,.879,.092,.054,.58,.843],[.095,.742,.067,.282,.726,.64],
   [.061,.985,.08,.372,.72,.605]]
 const footprint=outline.map(([x,z])=>[x*.86,z*.941])
 const awning=[[[-10.53,19.45],[3.695,24.606],[9.677,23.182],[9.82,-22.991],[-6.074,-25.984],[-10.064,-9.434]]]
 g.slab([outline],0,.169,0xb9b5a8)
 g.slab(awning,4.071,.239,metal,'metal')
 for(let i=0;i<outline.length;i++){
   const j=(i+1)%outline.length
   const [X,Z]=footprint[i],[U,V]=footprint[j]
   const d=Math.hypot(U-X,V-Z),a=Math.atan2(V-Z,U-X)
   g.frame((X+U)/2,(Z+V)/2,a,()=>{
     g.facade(0,.148,0,d,3.939,1,d/1.586,0x536363,0,screen)
     g.box(0,.146,.055,d,.157,.177,slate,0,'stone')
     g.box(0,3.86,.063,d,.219,.232,steel,0,'metal')
     g.box(-d*.5,.171,0,.286,3.89,.268,grey,0,'metal')
     g.detail(()=>{
       const n=Math.round(d/1.586)
       for(let r=1;r<n;r++)g.box(d*(r/n-.5),.218,.051,.054,3.826,.064,steel,0,'metal')
     })
     if(i===5)bookWall(g,-4.073,.239,0)
     if(i===3)bookWall(g,0,.234,0)
   })
   const [x,z]=outline[i],[u,v]=outline[j],w=Math.hypot(u-x,v-z),ang=Math.atan2(v-z,u-x)
   const A=height[i],B=height[j]
   g.frame((x+u)/2,(z+v)/2,ang,()=>{
     const p=(t,k,e=0)=>[(t-.5)*w,mix(4.309,mix(A,B,t),k),e]
     function panel(a,b,c,d,e,f,col,k='metal'){
       g.quad(p(a,c),p(b,d),p(b,f),p(a,e),col,k)
     }
     const window=planes[i]
     if(window){
       const [l,r,h,t,H,T]=window
       panel(0,l,0,0,1,1,0xaeb5b4)
       panel(r,1,0,0,1,1,0xc9ccc5)
       panel(l,r,H,T,1,1,0xbec2bf)
       panel(l,r,0,0,h,t,0x9caaa8)
       panel(l,r,h,t,H,T,0x6d8993,'darkglass')
       const frames=Math.ceil((r-l)*w/1.493)
       for(let k=0;k<=frames;k++){
         const q=k/frames
         const t0=mix(l,r,q)
         const u=p(t0,mix(h,t,q),.048),v=p(t0,mix(H,T,q),.048)
         girder(g,u,v,.079,.072,slate)
       }
       for(const q of [0,.5,1]){
         girder(g,p(l,mix(h,H,q),.044),p(r,mix(t,T,q),.044),.086,.063,slate)
       }
       g.detail(()=>{
         const n=Math.ceil(w/1.946)
         for(let k=1;k<n;k++){
           const q=k/n
           if(q>l&&q<r){
             const f=(q-l)/(r-l)
             girder(g,p(q,0,.013),p(q,mix(h,t,f),.013),.048,.032,grey)
             girder(g,p(q,mix(H,T,f),.013),p(q,1,.013),.048,.032,grey)
           }else girder(g,p(q,0,.013),p(q,1,.013),.048,.032,grey)
         }
       })
     }else panel(0,1,0,0,1,1,0xa2a8a6)
     girder(g,p(0,1),p(1,1),.183,.144,0xd6d4c9)
     girder(g,p(0,0),p(1,0),.158,.114,0x939f9d)
   })
   if(i===3||i===5){
     const [xx,zz]=awning[0][i],[xx2,zz2]=awning[0][j]
     g.frame((xx+xx2)*.5,(zz+zz2)*.5,Math.atan2(zz2-zz,xx2-xx),()=>{
       const x=i===5?-4.261:0
       g.box(x,3.682,0,5.618,.797,.245,ink,0,'metal')
       g.sign('PAGEONE',x,4.082,.135,5.224,.859,white)
     })
   }
   const peak=[-2.928,9.813,-7.5],ridge=[-.39,8.799,15.17]
   const start=[x,A,z],end=[u,B,v]
   const col=[grey,metal,steel,metal,0xc3c6c1,0xb8bab0][i]
   if(i===2||i===5){
     g.tri(start,end,i===2?peak:ridge,col,'metal')
     g.tri(start,ridge,peak,0xb9bbb4,'metal')
   }else g.tri(start,end,i<2?ridge:peak,col,'metal')
 }
 girder(g,[-2.928,9.813,-7.5],[-.39,8.799,15.17],.216,.139,0xc2c6c5)
}

// A run of paired crossing ribs over the former Jingzhang path. The outer
// feet flank the walkway so the middle remains open from end to end.
function arcade(g){
 const brass=0xc6a264
 g.frame(22.49,35.55,0,()=>{
   g.slab([[[-2.64,-6.61],[-2.64,6.61],[2.64,6.61],[2.64,-6.61]]],0,.139,0xb0a38a,'paving')
   for(const s of pair){
     const v=(t,z)=>[s*(2.368-.429*t-2.164*t*t),.166+6.232*t-1.762*t*t,z]
     for(let j=0;j<9;j++){
       const z=(j-4)*1.608+s*.07
       g.box(s*2.364,.143,z,.191,.404,.242,0x827759,0,'metal')
       for(let k=0;k<9;k++){
         const a=v(k/9,z),b=v((k+1)/9,z)
         girder(g,a,b,.093,.11,brass,'gold')
         g.detail(()=>{
           const q=v((k+.5)/9,z)
           g.box(q[0],q[1],q[2],.086,.092,.131,light,0,'lamp')
         })
       }
     }
     for(const t of [.236,.535,.702,.789,.925])girder(g,v(t,-6.499),v(t,6.499),.057,.066,brass,'gold')
     for(const j of pair){
       const z=4.832*j
       g.box(2.128*s,.139,z,.423,.358,3.09,ink,0,'metal')
       g.box(2.128*s,.486,z,.64,.097,3.17,0xab8659,0,'wood')
     }
   }
 })
}

const cream=0xdac8a8,brick=0xcab89b,maroon=0xb84643
const tileColours=[0xc5c5b8,0xb4b7b2,0x8e9391,0x818c8f,0x98a1a3]
const hotel={glass:0x566d70,trim:0x9f9b88,ww:.39,wh:.512,bay:3.747,top:0x99958b}
function cinemaSign(g){
 const h=10.98,w=32.404,base=7.742
 g.box(0,base,-.348,w,h,.496,0x353f44,0,'metal')
 // The dark slots on Chengfu Road are offset Ls, tees and steps.
 const slots=[
   [2,1,'ddr'],[5,2,'rdd'],[8,1,'dd'],[11,3,'rrlu'],[14,4,'ld'],[17,2,'lud'],[20,1,'ld'],
   [23,2,'rd'],[27,1,'dddurr'],[31,2,'dd'],[35,3,'urd'],[38,1,'dl'],
   [3,7,'drdd'],[7,6,'dld'],[10,6,'rurdd'],[15,7,'rdd'],[19,4,'dddl'],
   [22,7,'uruu'],[26,7,'rruu'],[30,8,'ddur'],[34,7,'ddl'],[37,5,'rdd'],
   [2,11,'r'],[6,10,'urr'],[10,12,'rdr'],[14,10,'rdr'],[18,9,'rrdd'],
   [24,12,'ur'],[29,12,'ru'],[34,11,'r'],[38,10,'uu']]
 const cells=new Set(),nx=41,ny=14
 for(const [u,v,trace] of slots){
   let x=u,y=v
   cells.add(y*nx+x)
   for(const dir of trace){
     x+=dir==='l'?-1:dir==='r'?1:0
     y+=dir==='u'?-1:dir==='d'?1:0
     cells.add(y*nx+x)
   }
 }
 const pitch=w/nx,rise=h/ny
 for(let y=0;y<ny;y++){
   for(let x=0;x<nx;x++){
     if(cells.has(y*nx+x))continue
     const l=x*pitch-w/2,t=base+h-rise*y,b=t-rise,r=l+pitch
     const q=tileColours[Math.floor(g.rand()*tileColours.length)]
     g.quad([l,b,0],[r,b,0],[r,t,0],[l,t,0],q,'metal')
     g.fine(()=>{
       g.quad([l,b,.015],[l+.024,b,.015],[l+.024,t,.015],[l,t,.015],grey,'metal')
       g.quad([l,b,.015],[r,b,.015],[r,b+.023,.015],[l,b+.023,.015],metal,'metal')
     })
     if(!x||cells.has(y*nx+x-1))g.quad([l,b,-.1],[l,b,0],[l,t,0],[l,t,-.1],steel,'metal')
     if(x===nx-1||cells.has(y*nx+x+1))g.quad([r,b,-.1],[r,b,0],[r,t,0],[r,t,-.1],steel,'metal')
     if(cells.has((y+1)*nx+x))g.quad([l,b,0],[r,b,0],[r,b,-.1],[l,b,-.1],grey,'metal')
     if(cells.has((y-1)*nx+x))g.quad([l,t,0],[r,t,0],[r,t,-.1],[l,t,-.1],grey,'metal')
   }
 }
 g.box(0,base+h-.022,-.215,w,.143,.564,steel,0,'metal')
 g.sign('电  影  院',0,12.211,.165,7.914,2.164,maroon)
 g.sign('售票处',8.564,9.005,.168,3.663,1.27,0x976b4c)
 g.sign('Ticket',8.564,8.214,.18,3.318,.722,warmLetter)
 for(let j=-5;j<=5;j++){
   g.box(j*1.98,18.754,-.716,.09,1.837,.109,slate,0,'metal')
   g.detail(()=>girder(g,[j*1.98,20.067,-.688],[j*1.98,18.373,-2.077],.069,.063,steel))
 }
 for(const y of [19.021,20.176])g.box(0,y,-.657,21.666,.066,.084,slate,0,'metal')
 g.sign('北京市五道口工人俱乐部',0,19.633,-.489,22.171,1.848,maroon)
}
const warmLetter=0xa1815e

function cinemaEntrance(g){
 g.box(0,1.334,-.684,32.404,6.44,3.188,slate,0,'metal')
 g.box(0,7.334,1.479,32.521,.435,5.812,grey,0,'metal')
 g.box(0,7.366,4.342,32.608,.134,.117,cream,0,'metal')
 for(const s of pair){
   const x=s*11.114
   g.box(x,1.35,2.367,10.113,5.966,3.304,steel,0,'metal')
   g.facade(x,1.376,4.095,9.973,5.843,2,7,steel,0,screen)
   for(const y of [4.17,6.877])g.box(x,y,4.221,10.11,.235,.704,0xc8b5a8,0,'metal')
   g.facade(s*3.329,1.307,1.055,3.272,3.153,1,3,slate,0,{...screen,glass:0x404e52})
 }
 g.box(0,5.504,1.131,11.937,.915,.428,ink,0,'metal')
 g.box(0,.012,1.104,32.406,1.359,5.99,0x8e8882,0,'stone')
 for(let j=0;j<8;j++)g.box(0,.018,4.197+(7-j)*.352,32.431,.137+j*.152,.366,j%2?grey:0xaca597,0,'stone')
 g.detail(()=>{
   for(let i=-4;i<=4;i++)g.box(i*1.293,7.28,2.619,.283,.064,.272,light,0,'light')
   for(let i=0;i<6;i++){
     const x=7.086+i*1.637
     g.box(x,1.779,4.148,1.336,2.105,.124,ink,0,'metal')
     g.box(x,1.847,4.217,1.208,1.962,.058,tileColours[i%5],0,'paint')
   }
 })
}

function hotelWing(g){
 g.block(19.266,0,12.84,25.483,18.602,52.031,5,cream,0,hotel)
 g.box(19.244,18.603,12.84,25.808,.315,52.212,0xb6ac96,0,'roof')
 g.box(19.214,18.922,12.84,25.234,.06,51.792,0x948e80,0,'roof')
 g.box(9.585,0,39.949,6.078,18.85,2.208,cream,0,'stone')
 g.box(26.634,0,39.913,10.577,18.865,2.333,brick,0,'stone')
 g.box(17.022,13.141,39.948,8.907,5.709,2.208,cream,0,'stone')
 for(const [x,f,n,w] of [[8.256,5,1,3.239],[26.615,5,3,10.481]]){
   g.facade(x,.195,41.126,w,18.549,f,n,cream,0,hotel)
 }
 g.facade(17.021,.27,38.948,8.652,12.768,4,6,slate,0,{...screen,glass:0x3e7374})
 g.facade(17.143,13.439,41.155,8.506,4.959,1,4,cream,0,hotel)
 g.box(17.025,3.356,40.147,8.88,.468,3.011,slate,0,'metal')
 g.sign('五道口宾馆',17.026,4.659,39.127,6.643,1.468,0xc9ac86)
 for(const [j,c] of Array.from('五道口宾馆').entries())g.sign(c,11.049,16.097-j*2.245,41.104,1.367,1.746,maroon)
 g.detail(()=>{
   for(let i=0;i<12;i++){
     const z=-9.008+i*3.968
     for(const x of [12.756,19.332,25.908])g.box(x,18.984,z,5.44,.153,2.936,0xaaa99f,0,'metal')
   }
   for(let j=0;j<5;j++)g.box(31.365,18.99,9+j*3.844,.624,.226,3.807,steel,0,'metal')
 })
}

function club(g){
 g.block(-.118,0,-36.223,63.993,14.604,11.806,4,brick,0,hotel)
 g.box(-.118,14.598,-36.223,64.277,.322,12.017,grey,0,'roof')
 g.block(-28.754,0,3.767,6.614,9.862,68.566,3,cream,0,hotel)
 g.block(29.023,0,-21.729,5.88,11.04,17.271,3,cream,0,hotel)
 g.block(-9.494,0,2.106,31.882,10.544,64.98,3,brick,0,hotel)
 // Stepped fly tower and gabled auditorium, flanked by service roofs.
 g.box(-9.324,10.533,-14.942,24.334,8.955,17.513,0xb7b09e,0,'stone')
 g.box(-9.324,19.476,-14.942,24.901,.265,18.031,metal,0,'metal')
 g.box(-9.538,10.523,10.386,18.089,5.623,33.284,cream,0,'stone')
 g.roof(-9.54,16.132,10.386,33.559,1.583,18.413,0x96958d,'gable',halfpi,'roof')
 g.box(-9.534,10.324,30.87,32.142,8.183,8.524,steel,0,'metal')
 g.box(-9.534,18.501,31.032,32.442,.257,9.088,grey,0,'roof')
 g.box(-9.534,18.749,31.032,31.924,.044,8.696,0x6e7271,0,'roof')
 g.frame(-9.642,35.505,0,()=>{
   cinemaSign(g)
   cinemaEntrance(g)
 })
 g.detail(()=>{
   for(const s of pair){
     for(let j=0;j<=15;j++){
       const z=-6.085+j*2.201
       girder(g,[-9.54,17.765,z],[-9.54+s*9.184,16.181,z],.107,.103,metal)
     }
     for(let i=0;i<7;i++){
       const z=-3.887+i*4.222,x=-9.538+s*11.589
       g.box(x,10.535,z,3.685,1.211,2.804,grey,0,'metal')
       g.cyl(x,11.677,z,1.145,.929,.405,metal,10,'metal')
       g.cyl(x,12.057,z,.838,.824,.084,ink,10,'metal')
       girder(g,[x,11.448,z],[-9.54+s*8.977,14.791,z],1.187,.84,steel)
     }
   }
   for(let j=-2;j<=2;j++)g.box(-9.324+4.367*j,19.734,-14.947,.239,.166,17.872,0xbdc0b8,0,'metal')
   for(const x of [-24.388,11.811,24.776]){
     g.box(x,14.914,-36.311,5.12,2.228,7.63,brick,0,'stone')
     g.box(x,17.111,-36.31,5.35,.293,7.849,metal,0,'roof')
   }
 })
 hotelWing(g)
}

export function square(ctx){
 piece(ctx,'bookshop',plan.book,bookshop)
 piece(ctx,'arch',plan.station,arcade)
 piece(ctx,'workersClub',plan.cinema,club)
}
