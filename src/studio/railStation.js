import plan from '../data/railPlan.json'
import {pair,piece,girder,mix} from './railKit.js'

const chalk=0xe7e4dc,panel=0xcecfc9,aluminium=0xb6bcb9,steel=0x859297,ink=0x455057
const base=0xada689,warm=0xbcb296,wall=0xc9c4b9,door=0x4d6471,glass=0x789198,bar=0x57696b
const cobalt=0x255982,lemon=0xeabb40,canary=0xf0cc56
const concrete=0xbcb8ad,screenTint=0x69838a,silver=0xc4cbca
const panes=[0x657f86,0x749198,0x819fa6,0x76969d,0x6f8c94]
const half=plan.station.d*.5
const floor=8.835
const light=3.084

// Wide canopies at the ends, a slightly narrower span over Chengfu Road.
// The translucent central strip follows each wave all the way through.
const roofs=[
 {start:-half,end:-18.84,w:10.32,rise:2.38,steps:28,rooms:[-half,-54.96],crest:13.58},
 {start:-18.84,end:19.04,w:8.97,rise:2.71,steps:22,crest:13.51},
 {start:19.04,end:half,w:10.15,rise:2.16,steps:28,rooms:[64.36,half],crest:13.58},
]
function wave(r,z){
 const t=(z-r.start)/(r.end-r.start)
 const arch=Math.sin(Math.PI*t)
 return r.crest+r.rise*arch*arch*(r.rooms?1.31-.31*arch*arch:1)
}
function roofSheet(g,r){
 const {start,end,w,steps}=r
 const section=(i,x,h=0)=>{
   const z=mix(start,end,i/steps)
   return [x,wave(r,z)+h+.035*(w-Math.max(light,Math.abs(x))),z]
 }
 const face=(j,x0,h0,x1,h1,col,k='metal')=>g.quad(
    section(j,x0,h0),section(j+1,x0,h0),section(j+1,x1,h1),section(j,x1,h1),col,k)
 for(let i=0;i<steps;i++){
   face(i,-light,-.111,light,-.111,glass,'darkglass')
   for(const s of pair){
     const x=s*w,v=s*light
     face(i,v,0,x,0,chalk)
     face(i,x,0,x,-.578,panel)
     face(i,x,-.578,x-s*.576,-.616,steel)
     face(i,x-s*.576,-.616,v,-.475,aluminium)
     face(i,v,-.475,v,0,steel)
     // Raised edges throw a shadow onto the inset glazing, preserving
     // the axial stripe in the monochrome, snowy and distant views.
     face(i,v,-.109,v,.091,steel)
     face(i,v,.091,v+s*.14,.091,aluminium)
     g.detail(()=>{
       face(i,x+s*.044,-.094,x+s*.044,.032,chalk)
       face(i,x+s*.044,.032,x-s*.145,.032,chalk)
       face(i,x+s*.039,-.591,x+s*.039,-.512,steel)
       face(i,v*.485,-.067,v*.485+s*.091,-.067,aluminium)
     })
   }
   if(i){
     const major=i%5===0
     const a=section(i,-light,-.072),b=section(i,light,-.072)
     g.detail(()=>{
       girder(g,a,b,major?.145:.081,major?.163:.085,aluminium)
       for(const s of pair){
         const L=section(i,s*light,.018),R=section(i,s*w,.018)
         if(major)girder(g,L,R,.098,.066,panel)
         else g.fine(()=>girder(g,L,R,.046,.038,panel))
         const x=s*w
         g.box(x+s*.019,R[1]-.589,R[2],.048,.498,.043,aluminium,0,'metal')
       }
     })
   }
 }
 for(const j of [0,steps]){
   for(const s of pair){
     const x=s*w,v=s*light
     g.quad(section(j,x,0),section(j,v,0),section(j,v,-.512),section(j,x,-.578),panel,'metal')
   }
   g.quad(section(j,-light,-.111),section(j,light,-.111),section(j,light,-.49),section(j,-light,-.49),steel,'metal')
 }
}

function glazedSide(g,r,s){
 const {start,end,w,rooms}=r
 const x=s*(w-.51),sill=floor+.208
 const l=rooms&&rooms[0]===start?rooms[1]:start
 const h=rooms&&rooms[1]===end?rooms[0]:end
 const n=Math.max(3,Math.round((h-l)/2.76))
 const top=z=>wave(r,z)-.47
 const side=(z1,z2,y0,y1,Y0,Y1,c,k='darkglass')=>{
    g.quad([x,y0,z1],[x,y1,z2],[x,Y1,z2],[x,Y0,z1],c,k)
 }
 for(let i=0;i<n;i++){
   const a=mix(l,h,i/n),b=mix(l,h,(i+1)/n)
   side(a,b,sill,sill,top(a),top(b),panes[(i*3+(s+1))%panes.length])
   if(i%3===0){
     g.box(x+s*.058,floor,a,.265,top(a)-floor+.012,.219,chalk,0,'metal')
   }else{
     g.detail(()=>g.box(x+s*.035,sill,a,.089,top(a)-sill,.087,aluminium,0,'metal'))
   }
   g.fine(()=>{
     for(const y of [sill+.923,sill+2.006,sill+3.109]){
       for(const j of pair)g.box(x+.077*s,y,a+.081*j,.073,.071,.059,steel,0,'metal')
     }
   })
 }
 g.box(x+s*.07,floor-.022,(start+end)*.5,.313,.264,end-start,aluminium,0,'metal')
 g.box(x+s*.066,sill+1.067,(l+h)*.5,.153,.081,h-l,panel,0,'metal')
 g.detail(()=>{
   for(const y of [sill+.572,sill+2.058,sill+3.095]){
     g.box(x+s*.042,y,(l+h)*.5,.09,.044,h-l,steel,0,'metal')
   }
 })
 for(const z of [l,h])g.box(x+s*.067,floor,z,.29,top(z)-floor,.231,panel,0,'metal')
 if(rooms){
   const [a,b]=rooms,z=(a+b)*.5
   const count=Math.round((b-a)/1.2)
   for(let i=0;i<count;i++){
     const u=mix(a,b,i/count),v=mix(a,b,(i+1)/count)
     side(u,v,sill,sill,top(u),top(v),i%3?panel:0xc9ccc9,'metal')
     g.detail(()=>g.box(x+.016*s,sill,u,.072,top(u)-sill,.04,aluminium,0,'metal'))
   }
   for(const y of [10.297,11.594,12.622])g.detail(()=>g.box(x+s*.009,y,z,.07,.032,b-a,aluminium,0,'metal'))
   if(a<0){
     for(const j of pair){
       const q=z+2.532*j
       g.box(x+s*.091,10.316,q,.186,1.026,1.518,steel,0,'metal')
       g.box(x+s*.206,10.419,q,.057,.811,1.298,door,0,'darkglass')
       g.box(x+s*.241,10.402,q,.073,.851,.084,panel,0,'metal')
     }
   }
 }
}

function platform(g,r){
 const {start,end,w}=r,d=end-start,z=(start+end)*.5
 const side=w-.338,inside=3.515
 for(const s of pair){
   const x=s*(side+inside)*.5
   g.box(x,6.334,z,side-inside,floor-6.334,d,panel,0,'metal')
   g.box(s*(side-.074),8.316,z,.285,.387,d,aluminium,0,'metal')
   g.box(x,6.117,z,side-inside-.218,.228,d,wall,0,'stone')
   g.box(s*3.756,floor,z,.245,.033,d-.08,canary,0,'paint')
   g.box(s*4.219,floor+.002,z,.318,.026,d-.084,0xccae61,0,'paving')
   // Screen doors at the platform edge remain legible at the open ends.
   g.box(s*3.72,floor+.034,z,.091,1.434,d-.72,screenTint,0,'darkglass')
   g.box(s*3.722,floor+1.458,z,.144,.105,d-.671,steel,0,'metal')
   g.detail(()=>{
     const n=Math.round(d/4.05)
     for(let k=0;k<n;k++){
       const t=mix(start+.24,end-.24,(k+.5)/n)
       g.box(s*3.711,floor,t,.135,1.575,.139,panel,0,'metal')
     }
     for(const v of [6.892,7.814])g.box(s*(side+.018),v,z,.046,.041,d,aluminium,0,'metal')
   })
   glazedSide(g,r,s)
 }
}

function portal(g,s){
 const z=(half-.195)*s,w=s<0?9.982:9.81
 for(const j of pair){
   const x=j*(w+4.25)*.5
   g.box(x,8.646,z,w-4.25,4.44,.396,panel,0,'metal')
   g.box(x,9.432,z+.222*s,w-4.667,2.524,.091,glass,0,'darkglass')
   for(const t of [-1,0,1])g.box(x+t*1.267,9.312,z+.282*s,.12,2.726,.088,chalk,0,'metal')
   g.box(x,10.884,z+.281*s,w-4.451,.097,.127,aluminium,0,'metal')
   g.box(4.325*j,7.448,z,.264,5.49,.562,panel,0,'metal')
   g.detail(()=>{
     g.box(x,12.212,z+s*.261,w-4.43,.614,.127,aluminium,0,'metal')
     for(let j=0;j<4;j++)g.box(x,12.283+j*.139,z+s*.349,w-4.583,.063,.104,steel,0,'metal')
     g.box(4.198*Math.sign(x),8.88,z,.111,2.146,.274,lemon,0,'metal')
   })
 }
 g.box(0,12.367,z,2*w,.939,.562,panel,0,'metal')
 g.box(0,12.201,z,8.278,.219,.533,steel,0,'metal')
 for(const j of pair){
   g.box(4.121*j,7.52,z-s*.721,.62,1.29,1.822,concrete,0,'stone')
   g.detail(()=>g.box(3.684*j,12.245,z-s*.692,.416,.374,.195,bar,0,'metal'))
 }
 // Leave the rail envelope open between the side platforms. A pair of
 // arched portal members and a narrow soffit can be seen through it.
 g.detail(()=>{
   for(const t of [1.76,7.57,13.39]){
     const u=s*(half-t)
     const nodes=[[-5.368,10.752,u],[-4.56,12.34,u],[-2.371,12.951,u],[0,13.229,u],
                  [2.371,12.951,u],[4.56,12.34,u],[5.368,10.752,u]]
     for(let i=1;i<nodes.length;i++)girder(g,nodes[i-1],nodes[i],.222,.169,aluminium)
     for(const j of pair)g.cyl(5.365*j,floor,u,.129,.13,2.009,panel,8,'metal')
   }
 })
}

function threshold(g,x,z,angle,id,w){
 // Local +Z faces the street. There's a recessed bank of doors, then the
 // thin metal cap, raised lettering, tactile pads and the rail next to it.
 g.frame(x,z,angle,()=>{
   g.box(0,.166,.011,w,3.414,.184,ink,0,'metal')
   const n=Math.max(3,Math.round(w/1.332)),u=(w-.438)/n
   for(let i=0;i<n;i++){
     const a=(i-(n-1)*.5)*u
     g.box(a,.212,.118,u-.087,2.487,.058,door,0,'darkglass')
     g.box(a,2.776,.116,u-.087,.531,.057,glass,0,'darkglass')
     g.detail(()=>{
       g.box(a,1.215,.167,u-.083,.063,.056,aluminium,0,'metal')
       g.box(a+u*.337,.817,.206,.043,.862,.058,chalk,0,'metal')
     })
   }
   g.box(0,3.434,.455,w+.5,.194,1.229,chalk,0,'metal')
   g.box(0,3.546,.899,w+.361,.696,.253,cobalt,0,'metal')
   g.box(-w*.433,3.566,1.052,.68,.658,.097,ink,0,'metal')
   g.sign(id,-w*.433,3.895,1.117,1.18,.64,chalk)
   g.sign('五道口站',.1,3.928,1.054,Math.min(3.98,w*.565),.536,chalk)
   for(const j of pair)g.box(j*(w*.5-.066),.122,.378,.312,3.367,.913,panel,0,'metal')
   g.box(0,0,.873,w-.106,.17,1.414,wall,0,'paving')
   g.flat(0,.181,1.093,w-.648,.246,canary,0,'paving')
 })
}

function concourse(g,s){
 const id=s===-1?'A':'B',front=s<0?-17.677:23.346
 const back=s*(half-.428),d=Math.abs(back-front),z=(front+back)*.5
 g.box(0,0,z,18.944,6.24,d,warm,0,'wall')
 g.box(0,0,z,19.279,.575,d+.212,base,0,'stone')
 g.box(0,4.028,z,19.172,1.812,d+.172,base,0,'wall')
 g.box(0,5.793,z,19.548,.479,d+.251,wall,0,'stone')
 const entrance=front+7.458*s
 threshold(g,-9.549,entrance,Math.PI*.5,id,8.914)
 threshold(g,-2.965,front,-Math.PI*(s+1)*.5,id,9.344)
 // Service rooms on the east and at the ends have just a few small
 // windows. The public west entrance has a projecting glass canopy.
 for(const j of pair){
   const n=s<0?7:6
   for(let i=0;i<n;i++){
     if(j<0&&i<2)continue
     const t=front+(i+.5)*s*d/n
     const wide=i%3===1
     if(i===n-2){
       g.box(j*9.518,.114,t,.263,2.924,2.22,steel,0,'metal')
       g.box(j*9.694,.239,t,.111,2.598,1.875,bar,0,'metal')
       g.box(j*9.76,.213,t,.069,2.631,.068,steel,0,'metal')
       g.box(j*9.714,2.977,t,.579,.086,2.381,panel,0,'metal')
       continue
     }
     const w=wide?3.494:2.161
     const x=j*9.568
     g.box(x,1.626,t,.227,1.996,w,panel,0,'metal')
     g.box(x+j*.135,1.758,t,.077,1.724,w-.194,door,0,'darkglass')
     g.detail(()=>{
       g.box(x+j*.173,1.592,t,.264,.083,w+.143,chalk,0,'stone')
       for(const u of [-.244,0,.244])g.box(x+j*.211,1.712,t+w*u,.074,1.841,.082,aluminium,0,'metal')
       g.box(x+j*.237,2.925,t,.087,.078,w-.075,panel,0,'metal')
     })
   }
 }
 const end=back+.189*s
 for(const j of pair){
   g.box(5.46*j,.494,end,3.073,2.806,.17,steel,0,'metal')
   g.box(5.46*j,1.774,end+s*.12,2.717,1.343,.1,glass,0,'darkglass')
 }
 g.box(-10.762,3.482,entrance,2.819,.151,10.298,glass,0,'darkglass')
 g.box(-12.117,3.401,entrance,.224,.36,10.547,aluminium,0,'metal')
 for(const j of pair){
   g.box(-12.014,.124,entrance+4.93*j,.221,3.429,.247,aluminium,0,'metal')
   g.box(-10.722,3.44,entrance+4.98*j,2.93,.277,.168,panel,0,'metal')
 }
 g.detail(()=>{
   for(let i=-3;i<=3;i++)g.box(-10.706,3.577,entrance+1.243*i,2.862,.101,.073,panel,0,'metal')
   // Free-standing information pylon, ticket map and the queueing rails.
   g.frame(-12.177,front+1.497*s,Math.PI*.5,()=>{
     g.box(0,0,0,1.05,.263,.829,steel,0,'stone')
     g.box(0,.246,0,.867,2.899,.667,ink,0,'metal')
     g.box(0,3.21,0,.936,1.167,.728,ink,0,'metal')
     g.sign(id,0,2.271,.362,1.442,.812,chalk)
     g.sign('地铁',0,3.717,.368,.883,.382,chalk)
     const m=1.974*s
     g.frame(0,.816,0,()=>{
     g.box(m,.456,0,2.348,2.155,.307,bar,0,'metal')
     g.box(m,.602,.165,2.109,1.681,.056,panel,0,'metal')
     g.box(m,2.611,0,2.463,.082,.636,aluminium,0,'metal')
     for(const j of pair)g.box(m+j*.98,.087,0,.128,.418,.172,ink,0,'metal')
     for(let i=0;i<3;i++){
       g.box(m-.633+i*.632,.788,.204,.533,1.269,.043,i===1?0x9fb5b2:0xc5c2b3,0,'plain')
     }
     })
   })
   for(const t of [-1.98,1.98]){
     const p=entrance+t
     g.box(-11.022,1.087,p,2.548,.075,.069,silver,0,'metal')
     for(const i of [-1,0,1])g.box(-11.022+1.215*i,.17,p,.083,.967,.089,silver,0,'metal')
   }
 })
 // Narrow aprons beside the halls, with a flush centre and inclined
 // tactile paths. Their inner corners meet the existing pavement.
 const z0=front-.46*s,z1=front+14.368*s
 g.box(-11.789,0,(z0+z1)/2,4.767,.154,Math.abs(z1-z0),0xc9bdac,0,'paving')
 g.box(-11.29,0,front-1.371*s,5.764,.153,2.771,0xccc2ad,0,'paving')
 g.box(-3.216,0,front-.919*s,11.697,.146,1.914,0xcbbca9,0,'paving')
 g.detail(()=>{
   const tactile=0xd1ae65
   g.flat(-13.267,.178,front+3.076*s,.352,9.443,tactile,0,'paving')
   g.flat(-12.193,.178,entrance,2.487,.352,tactile,0,'paving')
   g.flat(-13.267,.181,entrance,.536,.536,lemon,0,'paving')
   for(let i=0;i<4;i++){
     const t=front+(11.923+i*.708)*s
     g.cyl(-13.781,.133,t,.111,.101,.748,steel,8,'metal')
     g.cyl(-13.781,.742,t,.118,.117,.089,chalk,8,'metal')
   }
   const slope=(x,z,width,d)=>{
     g.quad([x-width*.5,.151,z],[x+width*.5,.151,z],
            [x+width*.5,.071,z+d],[x-width*.5,.071,z+d],wall,'paving')
   }
   slope(-12.945,z1,2.156,1.947*s)
   slope(-4.082,front-1.86*s,4.164,-.982*s)
 })
}

function stationBoard(g,s,z){
 const x=z<0?9.176:9.914
 g.frame(x*s,z,-s*Math.PI*.5,()=>{
   g.box(0,6.854,0,4.227,.842,.23,cobalt,0,'metal')
   g.box(1.857,6.874,.131,.458,.792,.061,lemon,0,'metal')
   g.sign('地铁五道口站',.035,7.378,.142,3.032,.44,chalk)
   g.sign('WUDAOKOU',0,7.047,.142,2.528,.22,panel)
   g.sign('13',1.857,7.311,.195,.476,.376,ink)
   g.detail(()=>{
     const x=-1.784,y=7.274
     for(let i=0;i<16;i++){
       const t=i*Math.PI/8,v=t+Math.PI/8
       const pt=(a,r)=>[x+r*Math.cos(a),y+r*Math.sin(a),.186]
       g.quad(pt(t,.452),pt(v,.452),pt(v,.581),pt(t,.581),chalk,'metal')
     }
     g.sign('B',x,y,.207,.98,.669,chalk)
   })
 })
}

function underpass(g){
 g.box(0,6.163,0,7.094,1.322,2*half,concrete,0,'stone')
 g.box(0,5.724,2.91,15.536,.551,42.973,concrete,0,'stone')
 for(const s of pair){
   g.box(8.438*s,6.123,.102,.436,2.349,37.713,panel,0,'metal')
   for(const z of [-11.884,19.39]){
     for(const x of [3.221,7.884]){
       g.box(s*x,0,z,.918,5.864,.849,aluminium,0,'metal')
       g.box(s*x,5.387,z,1.178,.497,1.012,concrete,0,'stone')
       g.box(s*x,0,z,.971,.259,.926,base,0,'stone')
       g.detail(()=>{
         g.box(s*x,.232,z,.983,.969,.876,ink,0,'metal')
         for(let i=0;i<3;i++)g.box(s*x,.288+i*.315,z,.995,.126,.897,lemon,0,'metal')
       })
     }
     g.box(s*4.285,5.698,z,8.662,.629,1.183,panel,0,'stone')
   }
   for(const z of [-14.787,21.401]){
     g.box(s*8.508,5.852,z,1.133,2.479,5.011,panel,0,'metal')
   }
   stationBoard(g,s,-14.792)
   stationBoard(g,s,21.359)
 }
 for(let i=-8;i<=11;i++)g.box(0,5.539,i*1.927,16.782,.239,.224,steel,0,'metal')
 // The pavement, two cycleways and both carriageways keep their original
 // levels. Only the tactile curbs and short guardrails are added here.
 g.detail(()=>{
   for(const z of [-10.878,18.976]){
     g.box(0,.098,z,19.59,.183,.375,aluminium,0,'stone')
     for(const t of [.506,1.061])g.box(0,t,z,19.59,.065,.057,panel,0,'metal')
     for(let i=-7;i<=7;i++)g.box(i*1.372,.174,z,.087,.904,.082,aluminium,0,'metal')
   }
 })
}

export function wudaokou(ctx){
 piece(ctx,'wudaokou',plan.station,g=>{
   underpass(g)
   for(const s of pair)concourse(g,s)
   for(const r of roofs){platform(g,r);roofSheet(g,r)}
   for(const s of pair)portal(g,s)
   for(const z of [-18.84,19.04]){
     g.box(0,13.653,z,20.58,.127,.339,aluminium,0,'metal')
     for(const s of pair){
       g.box(s*9.009,6.314,z,1.713,6.792,.231,panel,0,'metal')
       g.box(s*9.329,12.293,z,.833,.794,.328,aluminium,0,'metal')
     }
   }
 })
}
