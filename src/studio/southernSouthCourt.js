import {
   B,F,box,level,wall,rect,row,vary,rawStone,brick,slope,WOOD,IRON,STONE,PI,Q,BOTH,coffee,
   greyTile,pen,plumbing,tree,verge,thicket,edgeFlowers,flagstones,stand,pad,seat,pot,beacon,
   canopy,line,abs
} from './southernKit.js'
import {cas,sash,skirts,stove,pitch,entrance,wallLamp,landing} from './southernBrick.js'
import {lodge,boundary,stretch,lineRack,air,felt} from './southernLane.js'

// A coal stove stood against the high wall between the living room and
// the bedrooms. Low felt roofs almost disappear below each side incline.
const warm=0xb17254,inglenook=0x734638
function bedroom(g,w,d,x,z,s,c,colour){
    const H=3.446
    g.frame(x,z,0,()=>{
       for(const v of BOTH)g.frame(0,v*d*.5,v===1?0:PI,()=>{
          sash(g,w,0,H,c,[cas(0,1.094,w*.568,1.612,1,inglenook)],{depth:.159})
          skirts(g,w,.511)
       })
       g.frame(s*w/2,0,-s*Q,()=>{
          const bays=[cas(-1.168,1.259,.922,1.343,1,coffee),cas(1.276,1.128,.911,1.465,1,coffee)]
          sash(g,d,0,H,c,bays,{depth:.181})
          skirts(g,d,.514)
       })
       felt(g,0,0,w+.205,d+.196,H,colour)
    })
}
function cottage(ctx,g,flavour=0){
   const c=[0xb87153,0xac6b51,0xa66042,0xb57c5b,0x9c6149][flavour],colour=vary(g,0x88877c)
   const W=6.776,D=8.683,H=3.928,door=1.432
   g.frame(0,D*.5,0,()=>{
      sash(g,W,0,H,c,[cas(-1.421,1.052,2.182,1.755,2,inglenook)],
         {depth:.208,omit:[rect(door,.449,1.207,2.527)],open:.257})
      g.frame(-1.304,0,0,()=>skirts(g,4.172,.521))
      g.frame(2.717,0,0,()=>skirts(g,1.257,.524))
      entrance(g,door,.449,1.203,2.525,flavour%2?0x574034:0x784032,.464,1,true)
      const X=door-.18,Z=1.29
      slope(g,[-.107,3.033,Z],[2.981,3.033,Z],[2.981,3.622,-.081],[-.107,3.622,-.081],0x78726c,{warm:false})
      box(g,1.403,2.881,Z,3.144,.146,.122,inglenook,WOOD)
      for(const x of [.018,2.944])g.frame(x,0,Q,()=>{
         line(g,0,3.531,Z,2.974,.0,.105,.151,inglenook,WOOD)
         line(g,0,2.532,.859,3.129,.0,.108,.101,inglenook,WOOD)
      })
      B(g,door,.116,.501,1.975,.362,1.167,0xb5a58b,.036)
      landing(g,door,1.058,1.927,.472,2,.104)
      wallLamp(ctx,g,.423,2.417,0,.291)
      g.threshold(door,.697,1.47,1.449,0,2.71)
      pot(ctx,g,2.883,.884,.122,.773,'salvia')
      if(flavour===2)air(ctx,g,-2.812,.641,.016,.766)
   })
   g.frame(0,-D/2,PI,()=>{
      sash(g,W,0,H,c,[cas(-1.831,1.173,1.21,1.717,1),cas(1.741,1.172,1.296,1.717,1)],{depth:.128})
      skirts(g,W,.61)
   })
   for(const s of BOTH){
      g.frame(W*.5*s,0,-s*Q,()=>{
         F(g,0,0,0,D,H,c,brick)
         skirts(g,D,.581)
      })
      bedroom(g,s<0?3.414:3.512,s<0?6.266:6.776,s*5.096,s<0?.357:-1.224,s,c,colour)
   }
   pitch(g,W,D,H,1.938,c,vary(g,greyTile),{wood:0x694334})
   stove(g,-2.342,.611,5.138,.572,1.339,c)
   plumbing(g,-3.164,.221,4.486,3.529)
   pad(ctx,g,0,.276,14.311,9.761,0xab9982,.081)
   pad(ctx,g,1.426,6.307,2.139,3.716,0xbfb09b,.101)
   verge(ctx,g,-2.913,5.508,-.126,.914,flavour+1,false)
   thicket(ctx,g,[[3.726,3.986,.974],[5.183,3.587,1.249],[6.181,3.108,.858]],1)
   ctx.put(g,'lilac',-6.366,4.389,1.229)
}

function north(ctx,g,b){
   const first=b.i===262
   for(const s of BOTH)g.frame(s*7.235,s===1?.44:-.32,s<0?.017:-.018,()=>{
      cottage(ctx,g,first?(s===1?0:4):(s===1?2:3))
   })
   stretch(ctx,g,-21.634,9.391,19.564,9.269,2.568,.114,0xb59f83,2)
   for(const s of BOTH)flagstones(ctx,g,s*7.187-3.436,7.316,.047,6)
   boundary(ctx,g,0,-7.294,36.218,.031,1.332,0xa69684)
   lineRack(ctx,g,-7.248,11.832,-.244,.032)
   stand(ctx,g,12.872,8.718,.082,3,.129,.121)
   beacon(ctx,g,15.944,7.464,.013,.892)
   canopy(ctx,g,[-16.871,-.241,9.873,'plane'],[16.765,2.562,11.315,'scholar'],[first?-2.51:2.356,-9.147,11.123,'plane'],
       [-13.896,12.291,8.176,'apple'],[first?4.869:12.666,12.178,5.894,'apple'])
   ctx.thin(g,0,0,37.861,23.314)
   verge(ctx,g,-17.316,5.91,-.438,1.181,0)
   verge(ctx,g,17.924,11.866,2.907,1.292,4)
   edgeFlowers(ctx,g,[[-13.965,11.024,.969],[-9.673,11.225,1.236],[-5.723,11.138,.961]],0,.68)
   thicket(ctx,g,[[4.32,11.693,1.211],[10.538,11.885,.882],[13.758,11.713,.782]],2,1.521)
   if(!first){
      lodge(ctx,g,-14.217,17.036,9.193,4.789,2.687,-.073,0xa78671,0x696565,true)
      tree(ctx,g,-15.964,20.457,7.655,'ginkgo')
      stretch(ctx,g,1.673,9.537,1.973,20.108,2.027,.095)
      seat(ctx,g,4.091,15.792,Q,.04)
   }
}

function lowGate(ctx,g,w,y=.111){
   for(const s of BOTH){
      box(g,s*w*.5,.023,0,.681,2.671,.673,0x99533c,brick)
      box(g,s*w*.5,.068,0,.749,.475,.739,rawStone,STONE)
      B(g,s*w*.5,2.627,0,.886,.183,.854,0xd4bd97,.037)
      box(g,s*w*.5,2.765,0,.675,.152,.631,0xb29478)
      wallLamp(ctx,g,s*w*.5,2.272,.362,.311)
      g.frame(s*(w*.5-.361),0,s*.978,()=>{
         const L=w*.468-.184
         for(const v of [.228,1.771])box(g,-s*L/2,v,0,L,.091,.081,0x424d48,IRON)
         level(g,184,()=>{
            row(11,L/11,u=>box(g,-s*L/2+u,.213,0,.045,1.752,.061,pen,IRON))
            box(g,-s*L/2,.313,0,L,.468,.069,0x515951,IRON)
         })
      })
   }
}
function southern(ctx,g,b){
   ctx.thin(g,0,0,61.515,76.162)
   boundary(ctx,g,-20.325,-36.339,19.071,PI,1.849,0x94644b)
   boundary(ctx,g,12.591,-36.339,34.505,PI,1.82,0x94644b)
   boundary(ctx,g,-29.714,-7.194,58.317,Q,1.767)
   boundary(ctx,g,-29.714,32.009,9.136,Q,1.767)
   boundary(ctx,g,29.819,0,72.337,-Q,1.891)
   boundary(ctx,g,0,36.211,59.639,0,1.718)
   g.frame(-7.726,-36.343,PI,()=>lowGate(ctx,g,6.026))
   g.frame(-29.747,24.776,Q,()=>lowGate(ctx,g,5.563))
   stretch(ctx,g,-7.734,-38.442,-7.538,20.815,3.377,.106,0xb4aa9a,2)
   stretch(ctx,g,-36.178,24.673,10.624,24.118,3.042,.098)
   stretch(ctx,g,-7.626,-18.819,26.836,-18.453,2.618,.119)
   stretch(ctx,g,-27.325,-18.814,-7.672,-18.805,2.723,.12)
   stretch(ctx,g,-7.831,3.328,26.269,3.336,2.731,.123,0xb8a383)
   stretch(ctx,g,-7.519,20.811,-7.891,24.445,3.006,.102)
   for(const [x,z,a,i] of [[-20.821,-27.073,-.031,4],[1.761,-5.648,.024,1],[19.271,-5.777,-.044,3]]){
      g.frame(x,z,a,()=>cottage(ctx,g,i))
   }
   lodge(ctx,g,16.611,-31.163,19.442,6.763,3.611,-.031,0xab9274,0x7d7968,false)
   lodge(ctx,g,24.412,-24.733,7.649,5.284,2.718,-.014,0x9c8d73,0x7d7c71,true)
   lodge(ctx,g,-23.687,-11.774,9.212,6.143,2.984,.018,0x97836e,0x73675f,true)
   lodge(ctx,g,-23.457,7.951,12.261,9.326,3.429,.029,0xa77252,0x666462,false)
   lodge(ctx,g,-16.994,32.432,23.311,6.013,3.258,.021,0xa37661,0x696361,false)
   lodge(ctx,g,14.381,29.754,13.688,5.432,2.768,-.173,0x9b8072,0x6a736d,true)
   lodge(ctx,g,21.175,11.131,8.984,5.091,3.113,Q,0x9d7d61,0x775f55,true)
   for(const u of [-23.385,-10.61,5.251,11.399,26.173])
      flagstones(ctx,g,u,-14.974,Q,5,.782,.711)
   lineRack(ctx,g,-14.203,16.342,.135,.022)
   pad(ctx,g,1.366,13.272,9.991,8.849,0xb2a48a,.104)
   seat(ctx,g,.572,9.442)
   seat(ctx,g,5.691,14.765,Q)
   stand(ctx,g,6.247,3.742,.073,4,.116)
   stand(ctx,g,1.973,-18.118,.021,5,.211)
   for(const [x,z,h,t] of [
      [-26.207,-3.669,9.16,'apple'],[-13.123,-8.604,14.316,'plane'],[-15.839,-34.177,9.864,'ginkgo'],
      [-12.414,7.466,12.537,'scholar'],[-14.64,20.323,9.241,'apple'],[-25.32,18.772,6.976,'apple'],
      [-2.275,-25.519,12.283,'scholar'],[3.17,-22.191,7.713,'apple'],[15.593,-22.364,8.134,'plane'],
      [9.564,-12.29,9.894,'scholar'],[23.391,-12.811,14.134,'plane'],[-3.899,7.369,6.782,'apple'],
      [11.213,6.477,10.426,'scholar'],[27.882,1.274,7.882,'poplar'],[23.154,20.614,13.352,'plane'],
      [10.996,19.413,11.651,'scholar'],[1.691,26.325,7.51,'apple'],[4.342,30.671,9.215,'ginkgo'],
      [-32.719,7.124,12.632,'plane'],[-32.881,-21.496,10.812,'scholar'],[-31.595,31.467,8.781,'cedar']]){
      tree(ctx,g,x,z,h,t)
      if(g.rand()>.371)verge(ctx,g,x+.663,z+.711,g.rand()-.5,.931+g.rand()*.373,roundTone(x),x>-28)
   }
   for(const [x,z] of [[-5.031,-32.314],[-10.429,-1.762],[-23.379,22.632],[19.522,5.662],[11.779,-20.829]])beacon(ctx,g,x,z)
   thicket(ctx,g,[[-32.001,-16.261,1.073],[-31.653,-6.694,1.534],[-31.462,2.242,.672]],4,1.418)
   thicket(ctx,g,[[-31.554,10.006,.972],[-31.831,16.698,1.243],[-31.636,21.314,.802]],1)
   edgeFlowers(ctx,g,[[-32.164,11.303,1.056],[-32.471,19.834,.911]],0,.576)
   thicket(ctx,g,[[-3.45,17.916,.883],[1.834,18.671,1.549],[8.721,16.329,.959]],3)
   verge(ctx,g,-4.217,-34.023,2.74,1.288,4)
}
function roundTone(x){return Math.floor(abs(x))%6}
export function southCourt(ctx){
    ctx.draw(251,north)
    ctx.draw(262,north)
    ctx.draw(302,southern)
}
export const courtHeights={251:6.48,262:6.48,302:6.48}
