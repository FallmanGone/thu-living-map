// River and Ecology laboratory. The 24 m roof over the model channel
// passes a lower return at its southern end. The pale gallery on the
// west is a separate span, with a narrow row of vents at the valley.
import {
 shop,k,level,M,L,N,PI,Q,TAU,BOTH,sin,cos,min,max,ceil,round,port,row,ring,area,put,block,
 panel,box,slab,skin,top,bead,post,ribbon,roof,board,door,parapet,coping,downlight,label,
 rails,steps,condensers,roofHatch,lamp,ash,grey,sand,grout,steel,slate,ivory,alum,ink,bronze,
 chrome,putty,brass,limestone,tint,vary,zinc
} from './civilKit.js'
import {strip,plot,gutter,paving,paved,avenue,kerbstones,kerb,warm,walkway,signpost} from './civilGarden.js'
import {slope} from './schoolCraft.js'
const white=0xe1d5bc,clay=0xaa765d,ochre=0xb9846c,umber=0x835748,pane=0x5b777d,buff=0xd4b897,
  base=.436,toe=0x938173,slabColor=0x85847e
function folded(g,x,z,w,d,h,rise,color,axis=0,ribbed=false){
 g.frame(x,z,axis,()=>{
   const p=w/2,q=d/2
   for(const s of BOTH){
      g.frame(0,0,s>0?0:PI,()=>{
        const low=h,high=h+rise,Y=(v)=>high-v/q*rise
        if(ribbed){
           // The low span drains in three runs. Wide laps and gently
           // mismatched sheets break up the long expanse at a distance.
           const n=w>40?3:1,run=w/n,wide=run/(.804*round(run/.82))
           row(n,run,(u,i)=>{
              const a=u-run/2,b=u+run/2
              slope(g,[a,low,q],[b,low,q],[b,high,0],[a,high,0],
                 tint(color,[1,.941,1.021][s>0?i:n-1-i]),{metal:true,wide})
              if(i)g.beam([a,low+.027,q],[a,high+.026,0],.076,slate,5,k.metal)
           })
        }else g.quad([-p,low,q],[p,low,q],[p,high,0],[-p,high,0],color,k.metal)
        bead(g,0,h-.271,q-.064,w+.082,.297,.139,tint(color,.806),k.metal)
        M(g,()=>{
           bead(g,0,h-.029,q,w+.149,.091,.157,tint(color,1.219),k.metal)
           if(ribbed)return
           const n=round(w/3.321)
           row(n-1,w/n,u=>{
              g.quad([u-.024,low+.014,q],[u+.035,low+.014,q],[u+.035,high+.013,0],
                 [u-.024,high+.013,0],tint(color,1.161),k.roof)
           })
           row(4,q/4,v=>g.quad([-p,Y(v+.031)+.014,v+.031],[p,Y(v+.031)+.014,v+.031],
             [p,Y(v-.024)+.014,v-.024],[-p,Y(v-.024)+.014,v-.024],tint(color,.857),k.roof),q*.5)
        })
        if(!ribbed)L(g,()=>{
           const rows=round(w/.858)
           row(rows,w/rows,u=>g.quad([u-.009,low+.036,q],[u+.019,low+.036,q],
             [u+.019,high+.029,0],[u-.009,high+.029,0],tint(color,1.092),k.roof))
        })
      })
      const X=p*s
      skinReturn(g,X,h,rise,q,color)
   }
   slab(g,0,h+rise-.082,0,w+.222,.153,.352,tint(color,1.153),k.metal)
 })
}
function skinReturn(g,x,h,rise,q,color){
 g.tri([x,h-.109,-q],[x,h-.109,q],[x,h+rise,0],tint(color,.777),k.wall)
 g.quad([x,h-.406,-q],[x,h-.406,q],[x,h-.093,q],[x,h-.093,-q],tint(color,.824),k.metal)
 for(const s of BOTH)g.beam([x,h,q*s],[x,h+rise,0],.096,tint(color,1.239),4,k.metal)
}
function waterCourse(g,w,h,brick=true){
 panel(g,0,.008,0,w,h,brick?clay:white,brick?k.brick:k.wall)
 slab(g,0,.017,.078,w,.839,.243,toe)
 bead(g,0,.757,.092,w,.171,.329,buff)
 slab(g,0,h-.529,.102,w+.036,.538,.379,buff)
 M(g,()=>{
    bead(g,0,h-.175,.197,w+.113,.103,.343,white)
    skin(g,0,h-.628,.108,w,.128,tint(umber,.813),k.wall)
 })
}
function industrial(g,w,h,n,opts={}){
 const {gallery=false,omit=()=>false,upper=true,rows=gallery?1:2,glass=pane}=opts
 waterCourse(g,w,h,!gallery)
 const p=(w-.54)/n
 row(n,p,(u,i)=>{
    const b=p-.673,H=gallery?h-2.253:2.84,y=gallery?1.116:1.184
    if(!omit(i)){
      ribbon(g,u,y,.038,b,H,max(3,round(b/.993)),{casework:steel,glass:vary(g,glass,.073),division:.667,rows,jambs:0,opening:.104})
      M(g,()=>{
         bead(g,u,y-.141,.084,b+.169,.143,.321,buff)
         bead(g,u,y+H-.044,.121,b+.22,.123,.316,tint(buff,.946))
      })
    }
    if(upper&&!gallery){
       const v=h-3.527
       ribbon(g,u,v,.034,b,2.657,4,{casework:steel,glass:vary(g,0x63848b),division:.551,
          opening:.124,jambs:2,bar:.096})
       bead(g,u,v-.136,.076,b+.179,.146,.347,buff)
    }
    if(!gallery&&h>7&&((i+1)%4===0))M(g,()=>{
       const x=u-.5*p-.232
       g.cyl(x,.501,.317,.087,.081,h-.673,slate,8,k.metal)
       row(3,2.77,v=>g.cyl(x,v,.32,.119,.124,.073,alum,7,k.metal),h*.534)
    })
 })
 row(n+1,p,(u,i)=>{
    const r=i===0||i===n?.537:.421
    slab(g,u,.086,.149,r,h-.403,.481,gallery?buff:ochre,gallery?k.wall:k.brick)
    M(g,()=>bead(g,u,.061,.134,r+.158,.741,.533,toe))
 })
 if(!gallery)slab(g,0,4.271,.099,w,.397,.329,0xc7ae93)
}
function loading(ctx,g,x,y=0,z=0,w=4.331){
 const h=4.319-y
 panel(g,x,.038,z+.019,w,h,steel,k.metal)
 for(const s of BOTH){
   const u=x+w*.256*s
   panel(g,u,.083,z+.036,w*.482,h-.097,0x617070,k.metal)
   ribbon(g,u,h-.935,z+.063,w*.435,.756,3,{casework:steel,division:0,glass:0x546265})
   M(g,()=>{
      row(7,w*.062,v=>skin(g,u+v,.139,z+.051,.039,h-1.123,0x4d5a58,k.metal))
      post(g,x+s*(w*.5+.034),.019,z+.137,.117,h,.337,steel,k.metal)
   })
   L(g,()=>{
      const X=x+s*.189
      g.beam([X,1.13,z+.098],[X,1.55,z+.098],.039,alum,5,k.metal)
      for(const b of [1.13,1.55])g.beam([X,b,z+.098],[X,b,z+.029],.033,alum,5,k.metal)
   })
 }
 box(g,x,h+.124,z+.873,w+.592,.179,2.091,slate,k.metal)
 top(g,x,h+.309,z+.866,w+.611,2.101,0x929d99,k.metal)
 downlight(ctx,g,x,h+.119,z+.956,.454,.146)
}
function channel(ctx,g){
 const x=8.546,z=-13.104,w=24.37,d=83.68,h=10.405,P=area(x,z,w,d)
 ring(g,P,(L,i)=>{
   if(i===1)industrial(g,L,h,15)
   if(i===3)industrial(g,L,h,15,{omit:()=>true})
   if(i===0)industrial(g,L,h,4,{omit:()=>true})
   if(i===2)industrial(g,L,h,4,{omit:()=>true})
 })
 folded(g,x,z,d+.66,w+.743,h,1.716,0x787a74,Q)
 // The cross seam and its double gutter are visible even at site scale.
 g.frame(x,z-.062,Q,()=>{
    for(const s of BOTH)g.beam([0,h+1.759,0],[0,h+.073,s*(w*.5+.381)],.106,0x424a46,6,k.metal)
 })
 // Lower western lean-to, returned under the northern equipment court.
 const W=[[-20.742,38.658],[-10.731,38.658],[-10.731,28.714],[-3.601,28.714],
   [-3.601,-54.352],[-20.743,-54.352]]
 ring(g,W,(v,i)=>{
   if(i===5)industrial(g,v,5.286,16,{gallery:true,rows:1,omit:j=>j===5||j===13})
   else if(i!==3)waterCourse(g,v,5.286)
   if(i===5){
      const p=(v-.54)/16
      loading(ctx,g,-2.5*p,.211,0,p-.731)
      loading(ctx,g,5.5*p,.211,0,p-.777)
   }
 })
 roof(g,W,5.298,0xa79f91)
 folded(g,-12.183,3.37,70.671,17.572,5.329,.958,0x908e82,Q,true)
 folded(g,-14.711,35.621,6.351,12.368,5.344,.514,0x86887e,Q,true)
 const north=area(3.104,-59.099,35.261,8.262)
 ring(g,north,(v,i)=>{
    if(i===0)return waterCourse(g,v,7.646)
    industrial(g,v,7.646,i===2?7:2,{gallery:true,rows:2,omit:n=>i===2&&n===3})
    if(i===2){
       door(g,0,base,.031,2.844,2.561,{trim:steel,glass:pane})
       ribbon(g,0,3.512,.048,3.892,3.226,4,{casework:steel,division:.532})
       steps(g,0,0,4.233,base,2,.332,.761,.147,putty)
       label(g,'泥沙实验室',3.761,2.473,.118,1.723,.894)
       box(g,0,3.197,.682,5.038,.217,1.621,buff)
       downlight(ctx,g,0,3.222,.761,.384,.133)
    }
 })
 roof(g,north,7.647,0x918d85)
 coping(g,north,7.651,.412,buff)
 for(const [x,z,n] of [[-11.327,-57.86,2],[12.836,-58.913,3],[17.154,-61.754,1],
    [-16.756,-36.132,4],[-16.926,-44.726,4]])condensers(ctx,g,x,z< -55?7.647:5.298,z,n)
 roofHatch(g,-8.782,5.298,-39.673,5.32,11.683,1.416,putty,0x83817a,Q)
 for(let i=0;i<6;i++){
    const z= -26.213+8.72*i
    M(g,()=>{
       g.cyl(-4.729,5.259,z,.331,.346,1.131,steel,10,k.metal)
       g.cyl(-4.729,6.382,z,.528,.311,.334,alum,10,k.metal)
    })
 }
}
function south(ctx,g){
 const loop=area(1.441,46.02,24.309,34.407),h=7.699
 ring(g,loop,(w,i)=>{
   if(i===2)return waterCourse(g,w,h)
   if(i===0){
      waterCourse(g,w,h)
      for(const s of BOTH){
         const x=s*8.133
         for(let j=0;j<2;j++)ribbon(g,x,1.21+3.18*j,.056,6.732,2.164,6,
           {casework:0x5b433b,division:.667,glass:pane,jambs:3,bar:.258})
         slab(g,s*4.452,.128,.248,.688,h-.394,.732,ochre,k.brick)
      }
      panel(g,0,0,.032,8.384,h-.231,umber,k.brick)
      board(g,0,3.772,.086,7.847,3.086,buff)
      ribbon(g,0,4.398,.142,5.976,2.064,6,{casework:steel,glass:pane})
      door(g,0,.672,.046,4.147,2.442,{n:4,trim:steel,glass:0x455c63,sash:0x6f5375})
      ribbon(g,0,3.047,.087,4.159,.531,4,{casework:steel,division:0})
      steps(g,0,0,7.766,.672,3,.369,1.751,.14,putty)
      box(g,0,3.582,1.072,8.917,.527,2.632,white)
      top(g,0,4.133,1.124,8.743,2.424,slate,k.metal)
      for(const s of BOTH)downlight(ctx,g,s*1.454,3.597,1.497,.39,.141)
      label(g,'泥沙实验室',-3.146,2.417,.14,1.587,.839)
      M(g,()=>g.sign('泥沙实验室',.021,3.855,2.396,2.838,.412,0x4d3a33))
      return
   }
   industrial(g,w,h,6,{gallery:true,rows:2,omit:q=>i===1&&q===3})
   if(i===1)loading(ctx,g,(w-.541)/12,.362,0,4.273)
 })
 folded(g,1.441,46.02,34.927,24.849,h,1.122,0x787973,Q)
}
function storehouse(ctx,g){
 // Only portray what stands above grade. The OSM label describes the
 // underground use. A weathered red roof occupies the centre of the pad.
 const pad=area(0,0,30.925,47.796),h=.359
 slab(g,0,.003,0,30.925,h-.009,47.796,0xa69c86)
 roof(g,pad,h+.009,0xa19783)
 const shed=area(.037,-3.037,24.023,18.312),wall=4.171
 ring(g,shed,(w,i)=>{
   panel(g,0,h,0,w,wall-h,0xb88769,k.brick)
   slab(g,0,h,.076,w,.721,.187,toe)
   if(i===0||i===2){
      const x=i===0?2.187:-2.134
      loading(ctx,g,x,.838,.021,3.819)
      row(4,5.391,(u,n)=>{
         if(i===0&&n===2||i===2&&n===1)return
         ribbon(g,u,2.186,.088,3.724,1.137,4,{casework:steel,division:.623,glass:0x627474})
      })
   }else row(4,4.124,u=>ribbon(g,u,2.283,.051,3.058,1.147,3,{casework:steel,division:.64}))
 })
 folded(g,.036,-3.037,24.971,19.284,wall,1.739,0xb85d43)
 roofHatch(g,-7.514,h,12.329,7.371,8.33,3.327,0xc0ae90,putty,0)
 roofHatch(g,-.831,h,-18.211,5.139,3.423,2.533,0xa98d77,slate,0)
 level(g,267,()=>{
    row(6,1.729,u=>slab(g,u-6.832,h,-15.602,1.406,.674,2.287,0x847b6e,k.metal))
    row(6,1.729,u=>top(g,u-6.832,h+.681,-15.602,1.317,2.042,0xafa98d,k.metal))
 })
 for(const s of BOTH){
    const z=s*23.924
    g.frame(0,z,s<0?PI:0,()=>{
       steps(g,4.162,.003,5.721,h,2,.372,.02,.111,putty)
       rails(g,-14.87,h,.022,.916,h,.022,8,steel,.866,.037,2)
    })
 }
}
export function sediment(ctx){
 const g=shop(ctx,437),h=shop(ctx,588)
 channel(ctx,g);south(ctx,g);g.emit()
 storehouse(ctx,h);h.emit()
}
function forecourt(ctx,t,g){
 // Leave an opening in the tree belt for the loading bay and one at
 // the quieter entrance opposite the line of fourth classroom windows.
 const south=[[-11.912,62.808],[-11.894,68.453],[27.387,68.469],[27.548,49.219],[12.91,49.144],[12.816,62.73]]
 paving(g,south,.129,0xaea28d)
 strip(g,1.514,65.746,15.472,5.401,.144,warm,0,true)
 t.park(g,14.496,65.839,11,PI,.142,{turn:1.297})
 t.park(g,15.504,55.484,11,Q,.144,{turn:1.614})
 t.bowl(g,-1.886,64.577,'rose',.962,.669)
 t.bowl(g,4.844,64.582,'salvia',.899,.669)
 t.pot(g,5.921,65.717,.317,.152)
 t.stops(g,-3.537,67.518,3,0,1.611,.151)
 t.pole(g,7.948,66.668,.145,.951,.452)
 t.drift(g,5.401,66.526,.172,.566,1.083,1)
 plot(g,area(22.841,57.543,7.503,15.868),.226,0x6e7043,kerb,.148)
 t.grove(g,21.114,60.774,'plane',13.926,0,.224)
 t.grove(g,23.432,54.918,'ginkgo',11.124,1,.214)
 t.grove(g,20.677,50.783,'apple',6.352,2,.214)
 t.driftShrubs(g,22.536,57.474,13.154,Q,1.814,.227,2)
 t.fence(g,25.646,57.647,13.671,Q,1.087,.231)
 t.hedge(g,'spiraea',20.465,63.471,1.739,.198,.226)
 t.flowering(g,22.812,64.104,5.924,1.87,.236,2,.726)
 t.trail(g,19.66,57.246,10.317,Q,.229,'blush',1.489)
 strip(g,20.618,45.17,14.742,7.392,.137,0xb5ab9a)
 gutter(g,16.602,45.543,9,Q,.171)
 t.stops(g,25.792,45.222,2,Q,5.534,.142)
 signpost(g,25.128,48.259,-Q,['泥沙实验室','第四教室楼','蒙民伟人文楼'],.876,.152)
 strip(g,17.083,35.293,7.672,12.296,.142,warm)
 t.park(g,15.256,35.771,13,-Q,.151,{turn:1.316})
 t.pole(g,20.049,40.422,.136,.932,.518)
 t.pot(g,19.372,40.842,.711,.149)
 // Tree shadows should trace the long workshop without glazing it over.
 strip(g,21.428,-11.061,1.917,80.983,.118,0xbaad95)
 strip(g,24.811,-56.718,8.611,13.158,.134,warm)
 t.park(g,22.658,-56.874,12,-Q,.138,{turn:1.25})
 for(const [x,z,h,name,i] of [[25.435,35.421,14.588,'scholar',1],[22.761,31.933,8.762,'cedar',0],
   [24.951,22.67,10.883,'ginkgo',2],[25.638,12.488,14.722,'plane',0],[24.606,7.133,8.817,'apple',2],
   [25.421,-5.196,11.042,'plane',1],[24.68,-19.317,14.614,'scholar',1],
   [25.773,-26.863,10.692,'ginkgo',2],[24.435,-40.148,13.858,'plane',1],[25.319,-46.719,8.012,'apple',0],
   [-15.683,44.619,10.738,'cedar',2],[-18.433,55.325,12.936,'plane',1],[-15.796,63.079,8.51,'ginkgo',1],
   [-22.238,-19.915,10.326,'scholar',2],[-22.383,-32.518,9.465,'apple',0]]){
    t.grove(g,x,z,name,h,i)
 }
 for(const [x,z,d,s,i] of [[24.396,-42.064,12.876,1.851,1],[24.496,-22.673,22.184,1.923,2],
   [24.891,-3.268,12.443,1.341,1],[24.465,12.412,14.435,1.738,0],[24.86,29.627,15.468,1.532,1],
   [-15.538,50.893,22.62,1.77,2],[-21.719,-8.452,21.121,.816,0],[-21.751,17.451,22.29,.836,2]]){
   t.driftShrubs(g,x,z,d,Q,s,.031,i)
   if(i===1)t.trail(g,x+1.311,z,d*.723,-Q,.035,'daisy',1.441)
 }
 for(const [x,z] of [[24.591,-50.023],[25.117,-31.124],[24.522,-9.227],[25.586,3.462],[24.917,21.886],[25.841,40.798]]){
   strip(g,x,z,4.381,2.271,.13,warm,Q,true)
   t.seat(g,x,z,-Q,.151)
   t.drift(g,x+.384,z+.963,.151,.734,.812,2)
 }
 t.fence(g,22.932,-7.799,21.758,Q,.841,.02,'yew')
 t.stone(g,23.638,38.121,1.857,.941,.039,1)
 t.stone(g,24.042,38.665,.979,.68,.025)
 // The narrow north path twists west around the end of the blue-grey roof.
 strip(g,3.214,-64.299,35.69,2.739,.124,0xb1a591)
 strip(g,2.11,-64.671,12.98,3.217,.139,warm,0,true)
 t.bowl(g,6.489,-64.416,'rose',.816,.15)
 t.pot(g,-2.164,-64.216,PI,.156)
}
function storesCourt(ctx,t,g){
 strip(g,.075,27.654,30.438,7.884,.121,0xb9ad98)
 strip(g,-.061,-28.693,31.549,10.647,.119,0xb2a891)
 strip(g,-17.514,1.262,4.157,54.627,.126,0xaba798)
 strip(g,17.943,1.693,5.002,53.916,.126,0xafa78f)
 avenue(g,[10.341,-32.046],[2.964,-42.182],3.941,.135,walkway)
 avenue(g,[17.644,28.123],[22.417,29.242],4.191,.134,walkway)
 t.park(g,5.466,26.294,11,0,.138,{spacing:.626})
 t.park(g,17.198,11.727,7,-Q,.14,{turn:1.641})
 t.pole(g,14.461,27.113,.127,.994,.469)
 t.pot(g,-1.034,26.753,.226,.147)
 for(const [x,z,h,name,j] of [[-7.791,-33.743,14.191,'plane',1],[2.185,-34.328,9.967,'apple',2],
    [15.848,-34.403,12.687,'cedar',1],[18.163,-28.148,10.412,'scholar',2],[-20.117,-20.381,10.943,'cedar',1],
    [21.032,-8.689,11.754,'ginkgo',2],[21.133,15.153,9.438,'ginkgo',0],
    [-11.933,27.163,10.449,'apple',1],[-5.917,27.924,14.951,'scholar',0]]){
    t.grove(g,x,z,name,h,j)
 }
 for(const [x,z,w,a,r] of [[-9.96,-33.079,11.547,0,1.871],[16.62,-34.536,10.438,.341,1.76],
   [20.956,-15.841,22.811,Q,1.344],[21.64,9.349,24.859,Q,1.113],
   [-8.392,27.758,11.489,0,1.619],[-21.069,-17.482,17.086,Q,1.145]]){
   t.driftShrubs(g,x,z,w,a,r,.109)
 }
 t.fence(g,-8.739,25.728,12.194,0,.821,.127)
 t.trail(g,-7.793,28.946,10.454,0,.137,'violet',1.384)
 t.flowering(g,-11.796,-30.962,5.265,1.761,.142,3,.648,1)
 t.seat(g,-2.61,-29.922,.133,.138)
 t.seat(g,-5.768,-29.844,.031,.135)
 t.pole(g,-8.741,-30.487,.125,.938,.387)
}
export function sedimentCourt(ctx,t){
 const site=(x,z)=>x>73+.019*(z+45)&&x<140+.076*z&&z<29.627-.062*(x-76.523)&&z> -181.574&&
    (z> -101||x>77||z< -133)
 ctx.skipTree.push(site)
 ctx.skipGrass.push(site)
 ctx.skipBike.push(site)
 const south=shop(ctx,437),north=shop(ctx,588)
 forecourt(ctx,t,south)
 storesCourt(ctx,t,north)
 south.emit()
 north.emit()
}


