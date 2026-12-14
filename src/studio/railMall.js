import plan from '../data/railPlan.json'
import {pair,piece,girder} from './railKit.js'

const tau=2*Math.PI
const mullion=0xa99b86,limestone=0xc9b697,lintel=0xd7c7ad
const slate=0x43494c,louvre=0x666663,glass=0x7391a0,steel=0x838887
const bright=0xf9eccf,signage=0xe7e4d5,grey=0xb8b9b3,warm=0x98785a
const deck=16.82,storey=3.3,cornice=deck+storey*12,crown=cornice+5.42
const floor=[[[-21.3,-63.1],[-29.3,-55.1],[-29.3,63.1],[29.3,63.1],[29.3,-63.1]]]
// The high wings stand over the lower retail court and open to the east.
const upper=[[...floor[0].slice(0,4),[29.3,37.9],[-5.1,37.9],[-5.1,-36.3],
   [29.3,-36.3],[29.3,-63.1]]]

function grate(g,x,y,z,w,h,rows,col=steel){
 g.box(x,y,z,w,h,.17,slate,0,'metal')
 g.detail(()=>{
   for(let i=0;i<rows;i++)g.box(x,y+(i+.4)*h/rows,z+.133,w-.02,h/rows*.43,.143,col,0,'metal')
 })
}

function dial(g){
 const silver=0xe8e4d1
 const cy=58.62
 function hand(theta,a,b,thick){
   const u=t=>[t*Math.sin(theta),cy+t*Math.cos(theta),.578]
   girder(g,u(a),u(b),.148,thick,silver)
 }
 for(let j=0;j<12;j++){
   const ang=j*tau/12
   if(j%3===0)g.sign(String(j||12),3*Math.sin(ang),cy+2.47*Math.cos(ang),.297,j?1.16:1.81,.998,silver)
   else hand(ang,2.11,2.78,.154)
 }
 hand(17*tau/120,-.31,2.16,.135)
 hand(10.142*tau/12,-.238,1.57,.215)
 g.beam([0,cy,.47],[0,cy,.752],.233,bright,12,'metal')
}

function bevel(g){
 g.frame(-25.3,-59.1,.75*Math.PI,()=>{
   const width=Math.SQRT2*8
   g.box(0,deck,-.137,width,crown-deck,.46,slate,0,'metal')
   for(const s of pair)g.box(s*(width*.5-.38),deck,.141,.814,crown-deck,.962,limestone,0,'stone')
   g.box(0,crown-.626,.113,width,.627,1.054,limestone,0,'stone')
   g.box(0,55.454,.191,9.81,.193,.344,mullion,0,'metal')
   g.box(0,36.162,.296,9.57,19.12,.394,0x3c4549,0,'metal')
   // The contents of the street billboards change frequently. Keep the
   // raised metal cases and a simple inlaid pattern, without ad imagery.
   g.box(0,36.41,.515,9.212,18.642,.114,0xcfcabe,0,'metal')
   g.detail(()=>{
     const swatches=[0x9cbbb9,0x84a5a6,0x608085,0xe5bd89]
     for(let i=0;i<4;i++){
       const y=39.074+i*.893
       g.quad([-4.57,y,.598],[4.57,y+5.794,.598],[4.57,y+6.448,.598],[-4.57,y+.655,.598],swatches[i],'paint')
     }
     for(let i=0;i<3;i++)g.box(-3.04+i*3.05,50.251,.595,2.68,1.09,.091,0xe2d9c4,0,'metal')
   })
   g.sign('五道口',-2.198,33.281,.209,4.591,1.625,bright)
   for(const [s,y] of [['购物',34.232],['中心',32.44]])g.sign(s,2.665,y,.176,2.988,1.811,bright)
   for(const j of [-1,0,1]){
     const x=3.192*j
     g.box(x,17.088,.243,3.09,13.63,.383,0x2d383c,0,'metal')
     g.box(x,17.312,.433,2.818,13.171,.107,[0x779694,0xc5a582,0x9d7c75][j+1],0,'metal')
     g.detail(()=>{
       for(let i=0;i<5;i++){
         g.box(x,20.517+i*1.525,.511,1.16+(i%3)*.287,.62,.14,0xe9dec3,0,'paint')
       }
     })
   }
   dial(g)
   g.facade(0,.196,0,width,4.344,1,7,slate,0,{style:'curtain',glass:0x3e535b,trim:slate})
   g.box(0,4.48,.52,14.109,.413,1.744,grey,0,'metal')
   g.box(0,4.898,.696,12.83,8.892,1.355,0xd6cebb,0,'stone')
   g.facade(-2.775,4.966,1.452,7.27,4.13,1,5,steel,0,{style:'curtain',glass,trim:grey})
   g.box(0,13.518,.887,14.451,.789,2.461,grey,0,'metal')
   g.box(0,14.306,.031,width,deck-14.31,.688,slate,0,'metal')
   g.box(-1.662,10.694,1.401,7.685,1.63,.244,0xf0e7ce,0,'stone')
   g.sign('五道口购物中心',-1.662,11.502,1.544,7.084,1.242,slate)
   g.detail(()=>{
     for(let k=0;k<6;k++)g.box(0,5+k*1.442,1.382,12.79,.058,.111,mullion,0,'metal')
     for(const j of pair)g.box(j*6.198,4.899,1.443,.293,8.629,.255,grey,0,'metal')
   })
 })
}

function podium(g,w,n,doors){
 const bay=w/n
 g.facade(0,.147,-.025,w,9.197,2,4*n,steel,0,{style:'curtain',glass:0x647e81,trim:0x565f60})
 g.box(0,0,0,w,.258,.512,mullion,0,'stone')
 g.box(0,4.17,.078,w,.581,.4,grey,0,'metal')
 grate(g,0,9.163,.12,w,deck-9.163,10,steel)
 g.box(0,deck-.214,.226,w,.292,.634,slate,0,'metal')
 for(let i=0;i<=n;i++){
   const x=-w/2+i*bay
   g.box(x,.027,.076,.478,9.218,.412,0xc0beb6,0,'stone')
 }
 for(const [i,label,clock] of doors){
   const x=(i+.5)*bay-w/2
   if(clock){
     g.box(x,4.434,.516,bay+.22,9.862,1.409,0xc8a67a,0,'stone')
     g.sign(label,x+bay*.24,12.521,1.289,1.942,2.791,signage)
     g.detail(()=>{
       for(let j=0;j<6;j++)g.box(x,5.601+j*1.539,1.224,bay+.13,.055,.042,mullion,0,'metal')
     })
   }else{
     const w1=bay*1.348
     g.box(x,3.826,1.269,w1,.636,3.462,steel,0,'metal')
     g.box(x,4.38,.367,w1,7.625,1.138,slate,0,'stone')
     g.facade(x,4.85,1.056,w1-.732,6.681,2,7,slate,0,{style:'curtain',glass,trim:steel})
     g.box(x,11.826,.545,w1+.267,.52,1.827,slate,0,'metal')
     for(const s of pair){
       g.box(x+s*(w1/2-.398),.021,.473,.758,12.685,1.249,warm,0,'stone')
       g.box(x+s*(w1/2-.398),12.306,1.281,.821,2.56,.731,mullion,0,'stone')
       g.box(x+s*2.236,.083,.086,2.376,3.671,.288,0x3f535c,0,'glass')
     }
     g.box(x,11.999,.602,w1+.54,.412,2.157,limestone,0,'stone')
     if(label)g.sign(label,x,7.818,1.167,1.874,3.122,signage)
     g.fine(()=>{
       for(let j=-3;j<=3;j++)g.box(x+j*1.088,.121,.274,.078,3.721,.238,steel,0,'metal')
       for(let j=0;j<7;j++)g.box(x,4.124,.384+j*.371,w1,.094,.151,grey,0,'metal')
     })
   }
 }
}

// The piers read as pairs of floors except for three central bays. The
// open terraces have real returns and balconies, casting deep shadows.
function elevation(g,x,z,a,w,n,opts={}){
 const {recess=[],single=[],letters=[],opening=[],y=deck,doors=[]}=opts
 const h=cornice-y,bay=w/n
 g.frame(x,z,a,()=>{
   if(y===deck&&!opts.upperOnly)podium(g,w,n,doors)
   for(let i=0;i<=n;i++){
     const b=i*bay-w*.5,edge=i===0||i===n
     const full=opening.includes(i)&&opening.includes(i-1)
     g.box(b,y,.064,edge?.694:.73,(full?cornice:crown)-y,.864,limestone,0,'stone')
     if(i===n)break
     const u=b+bay*.5,open=recess.includes(i),narrow=single.includes(i)
     const paneZ=open?-2.788:-.212
     const back=open?0x48636c:narrow?0x7798a5:glass
     g.facade(u,y,paneZ,bay,h,Math.round(h/storey),4,slate,0,{
       style:'curtain',glass:back,trim:0x647075})
     if(open){
       for(const s of pair)g.box(u+s*(bay*.5-.31),y,-1.433,.596,h,2.854,mullion,0,'stone')
       g.box(u,y,-1.282,bay,.253,2.982,limestone,0,'stone')
     }
     // A continuous belt spans all pairs of floors.
     if(narrow)for(let j=0;j<6;j++)g.box(u,deck+(j*2+1)*storey-.249,.081,bay-.61,.481,.728,limestone,0,'stone')
     if(!open){
       g.detail(()=>{
         const y2=Math.round((y-deck)/storey)
         for(let j=y2+1;j<12;j+=2){
           if(!narrow)g.box(u,deck+j*storey-.196,-.128,bay-.612,.322,.225,0x5e7681,0,'metal')
         }
         for(const s of [-1,0,1])g.box(u+s*bay*.231,y,-.134,s===0?.151:.082,h,.179,steel,0,'metal')
       })
     }else for(let j=0;j<6;j++){
       const v=deck+storey*2*j
       g.box(u,v,-1.279,bay-.61,.171,2.791,grey,0,'roof')
       g.box(u,v+storey,-1.592,bay-.621,.261,2.346,grey,0,'roof')
       g.detail(()=>{
         for(const [Y,Z] of [[v,.197],[v+storey,-.493]]){
           g.box(u,Y+.878,Z,bay-.618,.107,.096,steel,0,'metal')
           for(let t=-3;t<=3;t++)g.box(u+t*.967,Y+.136,Z,.062,.764,.069,steel,0,'metal')
         }
       })
     }
     if(!opening.includes(i)&&!letters.includes(i))grate(g,u,cornice,-.038,bay,5.1,11,louvre)
   }
   const first=Math.ceil((y-deck)/(storey*2))
   for(let j=first;j<=6;j++){
     const v=deck+j*storey*2
     g.box(0,v-.279,.061,w,.561,.763,limestone,0,'stone')
     g.detail(()=>g.box(0,v+.225,.469,w,.075,.089,lintel,0,'stone'))
   }
   if(y>deck)g.box(0,y,.041,w,.351,.666,limestone,0,'stone')
   g.box(0,crown-.55,.062,w,.55,.872,limestone,0,'stone')
   if(letters.length){
     const u=(letters[0]+1)*bay-w*.5
     grate(g,u,cornice+.171,.396,bay*2-.67,4.689,12,louvre)
     g.sign('U-CENTER',u,cornice+3.35,.641,bay*2-1.41,2.433,signage)
     g.sign('优 盛 大 厦',u,cornice+1.345,.641,bay*1.284,1.955,signage)
   }
 })
}

function services(g){
 const terrace=23.42
 g.box(12.1,deck,.8,34.4,terrace-deck,74.2,mullion,0,'roof')
 g.facade(29.355,deck,.8,74.2,terrace-deck,2,35,grey,-tau/4,{style:'ribbon',glass,trim:steel})
 g.box(29.145,terrace,.8,.379,1.103,74.244,limestone,0,'stone')
 for(const s of pair){
   const z=s*19.8
   // Long low skylights over the shopping court.
   g.box(12.3,terrace,z,10.81,.625,19.576,grey,0,'metal')
   g.roof(12.3,terrace+.646,z,19.564,1.614,10.809,glass,'gable',tau/4,'darkglass')
   for(const j of pair){
     g.tri([6.91,terrace+.643,z+j*9.794],[17.685,terrace+.643,z+j*9.794],[12.3,terrace+2.254,z+j*9.794],glass,'darkglass')
     g.detail(()=>{
       for(let i=-6;i<=6;i++){
         const t=z+i*1.619
         girder(g,[12.3,terrace+2.294,t],[12.3+5.427*j,terrace+.697,t],.146,.102,grey)
       }
     })
   }
   g.box(12.3,terrace+2.204,z,.299,.144,19.658,grey,0,'metal')
   g.box(-.417,terrace,z,6.679,3.185,14.259,steel,0,'metal')
   g.box(-.445,terrace+3.147,z,6.938,.261,14.413,grey,0,'roof')
   g.box(24.423,terrace,z,1.831,1.146,27.269,steel,0,'metal')
 }
 for(const [x,z,w,d,h] of [[-16.8,0,12.7,20.8,4.83],[-15.6,-44.2,10.18,13.1,3.89],
    [7.6,-49.2,15.41,11.4,3.93],[-15.7,44,10.94,12.1,3.99],[7.6,50.2,15.41,10.68,4.21]]){
   g.box(x,cornice,z,w,h,d,grey,0,'metal')
   g.box(x,cornice+h,z,w+.49,.288,d+.478,steel,0,'roof')
   g.detail(()=>{
     g.box(x,cornice+h+.301,z,w-.563,.202,d-.527,grey,0,'roof')
     for(const s of pair)g.frame(x+s*w/2,z,-s*tau/4,()=>{
       grate(g,0,cornice+.443,.143,d-1.036,h-.823,7,steel)
     })
     for(const s of pair){
       const t=x+s*w*.21
       g.box(t,cornice+h+.443,z,2.391,.69,2.196,steel,0,'metal')
       g.cyl(t,cornice+h+1.107,z,.924,.942,.336,grey,10,'metal')
       g.cyl(t,cornice+h+1.433,z,.76,.76,.061,slate,10,'metal')
     }
   })
 }
 for(const s of pair){
   g.box(-17.2,cornice,26.432*s,2.214,.725,34.98,steel,0,'metal')
   g.box(-5.4,cornice,48.114*s,21.419,.762,2.22,steel,0,'metal')
   g.detail(()=>{
     for(let i=0;i<5;i++){
       const z=(15.187+i*3.874)*s
       g.box(-10.27,cornice,z,3.351,1.633,3.27,grey,0,'metal')
       g.cyl(-10.27,cornice+1.616,z,1.262,1.142,.449,steel,10,'metal')
       g.cyl(-10.27,cornice+2.061,z,1.052,1.052,.042,slate,10,'metal')
     }
   })
 }
}

export function mall(ctx){
 piece(ctx,'ucenter',plan.mall,g=>{
   g.slab(floor,0,.142,stonePaving)
   g.slab(floor,deck-.197,.206,grey,'metal')
   g.cap(upper,cornice,0xaaa394,'roof')
   bevel(g)
   elevation(g,-29.3,4,tau/4,118.2,13,{recess:[2,10],single:[5,6,7],letters:[0,1],
      opening:[2,5,6,7,10],doors:[[0,'A',true],[3,'B'],[9,'C']]})
   elevation(g,4,-63.1,Math.PI,50.6,6,{recess:[3],letters:[4,5],opening:[3],doors:[[2]]})
   elevation(g,0,63.1,0,58.6,7,{recess:[2,4],opening:[2,4],doors:[[3]]})
   g.frame(29.3,0,-tau/4,()=>podium(g,126.2,14,[[2],[11]]))
   elevation(g,29.3,50.5,-tau/4,25.2,3,{upperOnly:true})
   elevation(g,29.3,-49.7,-tau/4,26.8,3,{upperOnly:true})
   elevation(g,12.1,-36.3,0,34.4,4,{y:23.42,opening:[1,2]})
   elevation(g,12.1,37.9,Math.PI,34.4,4,{y:23.42,opening:[1,2]})
   elevation(g,-5.1,.8,-tau/4,74.2,9,{y:23.42,opening:[3,4,5]})
   services(g)
 })
}
const stonePaving=0xb4a797
