// East Gate faces south. The stone wall is visible from both directions.
// All elements share the axis between the paired granite piers. Dimensions
// inferred from the 2019 reconstruction photographs and overhead survey.
import {ginkgoAxis} from './axis.js'
import {crystal} from './crystal.js'
import {PI,Q,TAU,BOTH,k,row,cos,sin,middle,M,L,box,slab,post,block,bead,skin,top,kerbstones,paving,
  section,district,bays,vary,tint,ring,trees,tuft,bed,lamp,downlight,turn,square,
  steel,iron,ash,duct
} from './techKit.js'
const gateSite={i:365,x:563.4,z:704,a:-.03377}
const pearl=0xe5dfd2,light=0xe0d7c7,coping=0xf6eed9,grain=0xccc6ba,edge=0xa59e97,
  plinth=0x887f75,shade=0x645f59,soffit=0x938b80,tins=0xaeb1ab,
  blue=0x4b6169,ink=0x322b2b,ruby=0x824355
const stripe=(g,x,z,w,d,y=.142,c=0xf5e9cd)=>top(g,x,y,z,w,d,c,k.paint)

function tower(ctx,g){
 // Square rusticated stone bears a double cap. Keep the front columns
 // in the round. The two narrow lines of shade either side read at 235 m.
 slab(g,0,.05,0,3.99,.336,6.926,shade)
 block(g,0,.35,0,3.834,.214,6.819,plinth,.035)
 slab(g,0,.529,0,3.499,7.35,4.931,edge)
 for(const s of BOTH){
    skin(g,0,.536,s*2.47,2.012,7.3,0x756b60)
    for(const side of BOTH){
       post(g,side*1.431,.545,s*2.605,.733,7.26,.672,grain,k.stone)
       const x=side*.632,z=s*2.983
       turn(g,x,.539,z,[[0,.501],[.088,.504],[.149,.46],[.254,.409],[.297,.421],[.333,.412],
                  [6.891,.391],[6.946,.418],[7.036,.425],[7.164,.521]],16,pearl,k.stone)
       slab(g,x,7.696,z,1.123,.145,1.083,light)
       L(g,()=>{
         for(const j of [1,2,3])g.cyl(x,.759+j*1.69,z,.414,.412,.024,0xc7bdac,14,k.stone)
         g.cyl(x,.879,z,.426,.434,.062,coping,16,k.stone)
         g.cyl(x,7.591,z,.448,.422,.042,coping,16,k.stone)
       })
    }
    // Hand-cut courses stop at the pilasters, clear of the column drums.
    middle(g,()=>g.frame(0,0,s>0?0:PI,()=>{
       row(11,.656,(Y,i)=>{
          const y=Y+3.871
          for(const side of BOTH)slab(g,side*1.454,y,2.958,.744,.613,.112,vary(g,light,.051))
          post(g,1.779,y,.02,.12,.614,5.879,vary(g,grain,.068),k.stone)
          L(g,()=>{for(const x of [-1.373,.883])post(g,1.844,y,x,.023,.596,.026,edge,k.stone)})
       })
       for(const x of [-.654,.654]){
          slab(g,x,.42,3.619,.439,.166,.258,steel,k.metal)
          top(g,x,.592,3.615,.292,.187,0xffeabd,k.glow)
       }
    }))
    lamp(ctx,g,0,2.701,s*4.113,1.002,.689)
 }
 slab(g,0,7.811,0,3.969,.171,6.971,plinth)
 block(g,0,7.975,0,4.166,.176,7.081,pearl,.043)
 block(g,0,8.139,0,4.132,.665,7.016,light,.048)
 block(g,0,8.795,0,4.153,.086,7.037,coping,.024)
 slab(g,0,8.876,0,3.207,.483,5.777,grain)
 block(g,0,9.335,0,3.262,.136,5.84,pearl,.032)
 top(g,0,9.472,0,2.967,5.587,0xa7a197,k.roof)
 M(g,()=>{for(const s of BOTH){
   row(3,1.044,x=>skin(g,x,8.15,s*3.52,.026,.633,edge))
   row(5,1.22,z=>post(g,s*2.069,8.149,z,.023,.643,.024,edge))
 }})
}
function rooms(ctx,g,s){
 // Outer L-shaped wings, a through path for bicycles and pedestrians,
 // a dark reveal under the lintel and a row of windows at desk height.
 const X=s*21.509
 slab(g,X,.06,-3.317,6.36,.362,13.269,edge)
 slab(g,X,.406,-3.431,5.938,3.142,12.865,grain)
 for(const t of BOTH){
   g.frame(X,t>0?3.067:-9.929,t>0?0:PI,()=>{
     skin(g,0,1.016,0,4.837,1.953,blue,k.dark)
     bead(g,0,.907,.148,5.022,.128,.409,pearl)
     row(5,1.201,x=>post(g,x,1.011,.092,.108,1.978,.19,steel,k.metal))
     row(4,1.2,(x,j)=>{
        skin(g,x,1.097,.022,1.069,1.372,vary(g,blue,.146),k.glass)
        L(g,()=>{
           skin(g,x,2.516,.044,1.053,.375,0x394850,k.dark)
           skin(g,x,2.397,.092,1.181,.087,steel,k.metal)
        })
     })
   })
   g.frame(X+t*3.046,-5.021,t<0?Q:-Q,()=>bays(g,8.617,.397,3.145,1,4,{c:grain,metal:steel,ww:.822,wh:.602,depth:.133}))
 }
 slab(g,X,3.531,-3.296,6.186,.353,13.512,light)
 slab(g,X,3.863,-3.319,6.234,.139,13.536,pearl)
 top(g,X,4.01,-3.319,5.961,13.224,0x88827a,k.roof)
 slab(g,16.721*s,3.32,0,15.873,.291,6.119,soffit)
 slab(g,16.784*s,3.586,0,15.866,1.306,6.351,grain)
 block(g,16.784*s,4.874,0,15.977,.168,6.438,pearl,.027)
 top(g,16.784*s,5.043,0,15.57,6.111,0x959189,k.roof)
 const P=s*14.982
 slab(g,P,.137,0,.646,3.211,5.883,grain)
 for(const t of BOTH){
    post(g,P+t*.319,.916,.06,.048,1.702,4.095,blue,k.dark)
    row(3,1.57,z=>post(g,P+t*.383,.953,z,.087,1.68,.077,tins,k.metal))
    middle(g,()=>{
       for(const y of [3.69,4.26])row(13,1.191,x=>skin(g,16.784*s+x,y,t*3.196,1.161,.53,vary(g,light,.043)))
       for(const x of [11.553,12.861,16.317,17.506]){
         block(g,s*x,.135,t*1.42,.271,.845,1.172,steel,.059,k.metal)
         top(g,s*x,.98,t*1.42,.253,.94,tins,k.metal)
         skin(g,s*x,.702,t*2.019,.156,.122,0x7fa89c,k.glow)
       }
       downlight(ctx,g,s*12.039,3.317,t*2.09,.422,.147,.158)
       downlight(ctx,g,s*16.845,3.317,t*2.09,.364,.147,.787)
    })
    lamp(ctx,g,s*12.137,3.071,t*1.388,.456,.52)
    lamp(ctx,g,s*17.137,3.071,t*2.241,.395,.254)
 }
 M(g,()=>{
    g.frame(X,-6.806,0,()=>{
       slab(g,-s*1.114,4.011,.331,1.276,.478,.806,0x827e72,k.metal)
       slab(g,-s*1.114,4.46,.329,1.366,.121,.901,0xb8b3a7,k.metal)
       duct(g,-s*1.161,4.095,.888,.884,.217,.201,tins,Q)
       duct(g,-s*1.931,4.095,1.289,1.611,.217,.201,tins)
    })
    for(const z of [-8.96,-5.572,-3.708])stripe(g,X,z,5.88,.038,4.027,0x746f67)
    for(const x of [-4.733,-2.304,-.126,3.722,6.046])stripe(g,16.784*s+x,0,.037,6.05,5.061,shade)
    g.frame(s*18.126,3.353,0,()=>{
      slab(g,0,.172,0,.098,1.974,.103,iron,k.metal)
      block(g,0,1.082,0,1.207,.858,.14,ruby,.028,k.metal)
      g.sign('东南门',0,1.534,.082,1.039,.384,0xf3e5c0)
    })
 })
}

function stoneGarden(ctx,g){
 // A thin light court and a double ring of dressed stone. The concentric
 // kerbs and the redwood boxes follow the same centre, not the corner
 // nodes of the digitised 19-sided lawn.
 const c=0xc9bfaa
 const walk=[[-10.542,41.62],[-10.697,24.2],[-10.316,21.902],[-8.492,19.658],[-5.8,17.749],[-3.247,16.812],
   [.12,16.568],[3.659,17.208],[6.09,18.362],[8.511,20.452],[10.007,22.994],[10.106,40.912]]
 paving(g,walk,.169,c)
 ring(g,walk,(w,i)=>{
   if(i===walk.length-1)return
   slab(g,0,.094,0,w+.074,.114,.193,light)
   L(g,()=>row(Math.max(1,Math.round(w)),w/Math.max(1,Math.round(w)),x=>top(g,x,.211,0,.041,.19,edge)))
 })
 const X=.192,Z=28.631
 g.frame(X,Z,0,()=>{
   middle(g,()=>{
     for(let j=-4;j<=5;j++){
       const z=j*2.156
       const n=j===-4?3:4
       row(2*n+1,2.072,(x,i)=>{
         if(x*x+z*z<62)return
         top(g,x,.178,z,1.977,2.057,vary(g,(j+i)%3?0xb9ad9b:0xa99e92,.049),k.pave)
       })
     }
   })
   g.cyl(0,.157,0,8.94,8.92,.048,light,64,k.stone)
   g.cyl(0,.202,0,7.035,7.029,.075,light,64,k.stone)
   g.cyl(0,.263,0,6.874,6.857,.039,0x70ab34,64,k.grass)
   const at=(a,y,r)=>[r*sin(a),y,-r*cos(a)]
   M(g,()=>{
     for(let j=0;j<48;j++){
       const a=j*PI/24,b=a+PI/24-.003
       for(const [r,R,y,col] of [[6.814,7.174,.283,pearl],[7.164,8.299,.213,light],[8.311,8.901,.219,0xc4b9a5]]){
         g.quad(at(a,y,r),at(a,y,R),at(b,y,R),at(b,y,r),vary(g,col,.033),k.stone)
       }
     }
   })
   // Low seats of sawn granite and recessed luminaires on both faces.
   for(const s of BOTH){
      block(g,s*3.216,.211,0,1.177,.412,.898,0x9c958b,.027)
      block(g,s*3.216,.555,0,1.136,.164,.848,shade,.014)
      slab(g,0,.299,s*.993,7.237,.088,.311,iron,k.metal)
      row(4,1.759,x=>top(g,x,.394,s*.993,1.66,.182,0xffecba,k.glow))
      for(const x of [-3.137,-1.568,0,1.568,3.137])lamp(ctx,g,x,1.467,s*1.603,x?.715:.77,.827)
   }
   block(g,0,.699,0,8.499,1.434,.812,0xe0d9cf,.059)
   // Use full cells for the four characters. Atlas packing otherwise
   // resamples the horizontal strokes to a quarter of their width.
   row(4,1.553,(x,i)=>g.sign('清华大学'[i],x,1.425,.444,1.209,1.419,0x241d24))
   g.frame(0,0,PI,()=>{
      for(const s of BOTH)row(4,.882,(x,i)=>g.sign((s<0?'自强不息':'厚德载物')[i],x+s*1.955,1.406,.442,.972,1.079,ink))
   })
   for(let i=-6;i<=6;i++){
      const a=i*PI/11.83
      g.frame(sin(a)*8.402,-cos(a)*8.402,a,()=>{
        box(g,0,.251,0,1.386,.134,.537,shade)
        block(g,0,.333,0,1.567,.412,.727,0xb46d38,.037,k.wood)
        slab(g,0,.723,0,1.64,.076,.777,0xd99a57,k.wood)
        slab(g,0,.794,0,1.482,.116,.634,0x506537,k.grass)
        ctx.garden.hedge(g,'box',-.314,0,.528,a,.861)
        ctx.garden.hedge(g,'privet',.34,0,.491,.471+a,.878)
        ctx.garden.hedge(g,Math.abs(i)%3?'daisy':'rose',-.083,.116,.619,a,.887)
        L(g,()=>{
           for(const s of BOTH)row(6,.251,x=>skin(g,x,.372,s*.374,.224,.303,vary(g,0xc48248,.091),k.wood))
        })
      })
   }
 })
}
function verge(ctx,g){
 // The small circular forecourt at the neighbouring office has two
 // straight flights, an inset tree and a fork leading back to the gate.
 const X=43.455,Z=-3.611
 const court=[[28.866,-28.477],[29.116,-13.351],[26.21,-7.768],[24.683,-1.386],[24.493,5.913],
   [29.794,10.394],[38.938,12.452],[48.891,11.393],[61.876,5.971],[69.317,1.229],[70.428,-31.319]]
 paving(g,court,.138,0xc0b5a5)
 ctx.clear(g,46,-9,41.818,43.119,true,true)
 ctx.clear(g,69.474,-8.412,12.094,45.833,true,true)
 for(let j=1;j<8;j++)kerbstones(g,court[j],court[j+1],.21,.201,edge)
 for(let i=0;i<3;i++)slab(g,47.016,.137+.146*i,-25.877-i*.55,19-i*.329,.163,1.224,light)
 for(const s of BOTH){
   bed(ctx,g,46.817+s*13.83,-23.618,8.131,3.22,0,4,1.17,.359)
   ctx.garden.pole(g,46.817+s*9.884,-21.148,.144,1.067,.471)
 }
 g.cyl(X,.132,Z,13.204,13.2,.038,0xada59b,56,k.pave)
 g.cyl(X,.161,Z,11.413,11.413,.039,0xc5b8a6,56,k.pave)
 g.cyl(X,.152,Z,5.333,5.271,.182,ash,44,k.stone)
 g.cyl(X,.324,Z,5.26,5.252,.084,light,44,k.stone)
 g.cyl(X,.364,Z,4.854,4.854,.084,0x758a40,44,k.grass)
 for(let j=0;j<19;j++){
    const a=TAU*j/19
    ctx.garden.hedge(g,j%3?'privet':'spiraea',X+3.956*cos(a),Z+3.956*sin(a),1.116+.255*cos(4*a),a,.44)
    M(g,()=>g.frame(X+8.24*cos(a),Z+8.24*sin(a),a,()=>top(g,0,.211,0,6.006,.083,pearl)))
 }
 trees(ctx,g,[[X,Z,9.341,'ginkgo',1,1.011,.427],[29.671,13.774,11.622,'plane',0,1.321],
    [35.723,15.283,10.17,'ginkgo',2,1.233],[24.17,9.808,7.895,'apple',1,1.019],
    [23.321,17.793,12.764,'scholar',1,1.324],[23.218,23.051,8.624,'cypress',1,.917],
    [-23.972,11.131,8.699,'ginkgo',0,1.291],[-28.677,12.813,11.302,'plane',2,1.27],
    [-26.361,18.553,9.711,'scholar',1,1.041],[-25.294,28.891,11.433,'plane',2,1.247],
    [-27.628,35.968,8.643,'ginkgo',1,.811],[22.543,30.811,10.741,'plane',0,1.171],
    [22.614,38.416,8.393,'cypress',1,.823]])
 bed(ctx,g,-22.814,24.584,26.064,2.249,Q,2,1.094,.228)
 bed(ctx,g,22.387,29.81,9.58,2.115,Q,1,.88,.276)
 for(const s of BOTH){
    const x=s>0?21.349:-22.248
    for(const z of [13.272,17.357,25.898,32.077,34.971])tuft(ctx,g,x,z,.924+.212*cos(z),Q,Math.round(z%3))
 }
}
function approach(ctx,g){
 ctx.clear(g,0,7.214,40.416,29.61,true,true)
 ctx.clear(g,0,29.504,37.784,25.949,true,true)
 ctx.clear(g,0,-6.71,49.162,9.783,true,true)
 ctx.clear(g,0,-11.316,12.641,13.383,true,true)
 ctx.clear(g,0,52.773,20.384,22.97,true,true)
 // Two lanes swing around the inscription, meeting in an unpainted
 // throat between the two piers. Do not leave curb teeth across this fork.
 g.layer='ground'
 g.cap([[[-6.091,-14.819],[-5.578,-16.011],[6.103,-14.243],[6.136,1.526],[16.617,16.871],
      [16.721,41.502],[-17.816,41.504],[-18.112,16.69],[-6.129,1.773]]],.133,0x8b847a,k.road)
 g.layer='solid'
 for(const s of BOTH){
   const p=[[6.516,-11.77],[5.931,-9.492],[5.993,3.347],[9.732,7.85],[14.635,13.372],[16.58,16.734],
    [19.364,15.433],[17.106,9.187],[19.782,7.223],[24.726,5.466],[24.846,-10.791]]
      .map(([x,z])=>[s*x,z])
   paving(g,p,.152,0xbcb09b)
   for(const i of [0,1,2,3,4,5,6,7,8,9])kerbstones(g,p[i],p[i+1],.191,.174,light)
   // The older carriageways meet the plaza level here. Carry the white
   // edges through the curve and leave the radial paving clear of stripes.
   const kerb=(s>0?[[6.136,1.526],[16.617,16.871],[16.721,41.502]]:
       [[-6.129,1.773],[-18.112,16.69],[-17.816,41.504]])
   kerbstones(g,kerb[1],kerb[2],.186,.19,grain)
   const u=s>0?15.752:-17.146
   top(g,u,.145,29.432,.137,23.993,pearl,k.paint)
   top(g,u-s*3.721,.145,32.261,.131,18.401,grain,k.paint)
   for(const z of [19.89,36.861]){
     slab(g,u+s*.432,.133,z,.519,.012,.946,plinth,k.metal)
     M(g,()=>row(8,.097,w=>top(g,u+s*.432,.15,z+w,.395,.042,iron,k.metal)))
   }
   for(const x of [9.731,14.972,18.601]){
      top(g,s*x,.162,0,.23,6.339,edge,k.stone)
   }
   for(const x of [9.997,18.877]){
      block(g,x*s,.125,3.531,.204,.889,.213,iron,.049,k.metal)
      block(g,x*s,.884,3.531,.213,.099,.222,0xddd6bf,.043,k.metal)
   }
   for(const z of [-8.229,-4.749,3.87,6.783])top(g,s*2.91,.146,z,.136,1.456,0xe1d1aa,k.paint)
   // Two short folding fences stop at the start of the cycle lane.
   g.frame(s*9.845,4.754,s*.696,()=>{
      M(g,()=>{
        for(const y of [.271,1.034])bead(g,0,y,0,5.241,.083,.113,pearl,k.metal)
        row(8,.619,x=>{
           for(const t of BOTH)g.beam([x-.322,t<0?.321:1.02,t*.026],[x+.322,t>0?.321:1.02,t*.026],.044,t<0?iron:edge,4,k.metal)
        })
      })
      for(const x of [-2.563,0,2.563]){
        slab(g,x,.171,0,.223,.948,.227,iron,k.metal)
        slab(g,x,1.108,0,.249,.081,.259,tins,k.metal)
      }
   })
   // Continue two ranks of tall plane trees but keep a clear channel
   // to the main building. Cypress needles flank the two low wings.
   const line=s*9.12
   bed(ctx,g,line,-20.118,28.433,2.876,Q,4,1.171,.236)
   const stock=[]
   for(let i=0;i<7;i++){
      stock.push([line+.589*sin(i*2.043),-8.841-i*7.572+s*.964,13.16+2.356*cos(i*5.327+s),'plane',i%3,1.139])
   }
   for(const [x,z,h] of [[25.762,-5.338,10.171],[25.937,-12.438,12.037],[24.167,-18.397,8.313],[20.836,-12.441,8.87]]){
      stock.push([s*x,z,h,'cypress',s>0?1:2,1.234])
   }
   trees(ctx,g,stock)
   ctx.clear(g,s*21.271,.773,7.594,12.672,true,true)
   bed(ctx,g,s*22.899,4.472,6.611,1.874,0,0,.954,.324)
   tuft(ctx,g,s*26.936,3.871,1.226,0,s<0?3:2)
   ctx.garden.pole(g,s*9.929,-5.23,.162,1.174,.657,.51)
   ctx.garden.pole(g,s*19.96,14.455,.152,1.082,.574,.136)
 }
 for(let j=0;j<5;j++)for(const s of BOTH)g.frame(.31+s*1.124,5.538+j*1.49,s*.507,()=>stripe(g,0,0,2.622,.262))
 top(g,.336,.145,-3.414,.186,15.736,0xffeec5,k.paint)
 top(g,.336,.146,12.51,8.832,.173,0xf6d5a5,k.paint)
 // The paved strip continues only to the planted median. The first
 // group of conifers is the southern frame for the school name.
 square(ctx,g,0,45.31,19.921,7.698,.166,0xb9ac97,0,2.02)
 bed(ctx,g,.146,61.539,24.648,12.541,Q,4,1.448,.269)
 trees(ctx,g,[[-2.8,55.888,10.298,'cedar',0,1.03],[2.18,54.24,7.16,'cypress',1,.86],
     [2.23,61.037,11.021,'cedar',2,1.102],[-3.084,65.334,8.871,'scholar',1,.818],
     [3.216,71.887,9.261,'cedar',1,.96],[-2.341,72.037,8.42,'cypress',0,1.162]])
 for(const s of BOTH)for(const z of [51.857,59.124,67.073,71.884])tuft(ctx,g,s*4.885,z,.959,s*.817,1)
}
export function eastGate(scene){
 const ctx=district(scene)
 ginkgoAxis(ctx)
 crystal(ctx)
 const g=section(ctx,gateSite,'two-piers')
 for(const s of BOTH){
   g.frame(s*7.718,0,0,()=>tower(ctx,g))
   rooms(ctx,g,s)
 }
 approach(ctx,g)
 stoneGarden(ctx,g)
 verge(ctx,g)
 g.emit()
 ctx.finish()
}
