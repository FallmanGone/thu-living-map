// The two generations of civil engineering share a forecourt. Brick reds
// and long stone beds step up from the grass. Beyond the bridge are two
// smaller, quieter courts and a shaded service lane.
import {
 shop,k,level,M,L,N,PI,Q,TAU,BOTH,sin,cos,min,max,abs,round,ceil,floor,hypot,port,row,ring,area,
 arc,along,list,pick,put,block,orb,box,slab,skin,top,bead,post,board,rails,steps,
 ash,grey,sand,grout,steel,slate,ivory,alum,ink,bronze,chrome,putty,brass,limestone,tint,vary,zinc
} from './civilKit.js'
import {strip,gutter,paving,avenue,paved,plot,kerbstones,signpost} from './civilGarden.js'
const flag=0xb7a692,dust=0xb0a693,blush=0xc3aa91,stone=0xb7aa94,lip=0xd1c2a8,honey=0xc59668,
 iron=0x3d4142,brick=0xaa5f45,metal=0x5d6062,shadow=0x6e594a,plum=0x70414e
function seatWall(g,p,q,y=.618,w=.431,c=stone){
 port(g,p,q,d=>{
    slab(g,0,.019,0,d,y-.063,w,c,k.stone)
    slab(g,0,y-.061,0,d+.056,.109,w+.082,lip,k.stone)
    M(g,()=>{
      const n=max(1,round(d/1.329))
      row(n,d/n,u=>{
         top(g,u,y+.054,0,d/n-.024,w+.103,vary(g,lip,.058))
         for(const s of BOTH)skin(g,u-d/n*.5,.111,s*(w*.5+.009),.022,y-.146,0x867862,k.stone)
      })
    })
 })
}
// Short runs of rail break for the parked cycles. Keep each panel a
// separate shared mesh, so that the near bars disappear as a single unit.
function ironwork(g){
 level(g,-184,()=>skin(g,0,.073,0,1.52,.695,0x595346,k.metal))
 M(g,()=>{
   for(const y of [.125,.694,.875])bead(g,0,y,0,1.575,.036,.057,iron,k.metal)
   for(const s of BOTH){
     post(g,.739*s,0,0,.061,1.062,.076,iron,k.metal)
     g.cyl(.739*s,1.026,0,.066,.017,.136,0x78684f,5,k.metal)
   }
   row(8,.175,x=>post(g,x,.098,0,.029,.796,.033,iron,k.metal))
   L(g,()=>row(4,.348,u=>{
     g.beam([u-.147,.861,.046],[u,.725,.046],.019,metal,4,k.metal)
     g.beam([u+.147,.861,.046],[u,.725,.046],.019,metal,4,k.metal)
   }))
 })
}
function fence(ctx,g,x,z,n,a){
 g.frame(x,z,a,()=>row(n,1.508,u=>ctx.stock.put('ho-iron',ironwork,g,u,.138,0)))
}
function freshTree(t,g,x,z,h,kind,i,y=.076){
 t.grove(g,x,z,kind,h,i,y)
 M(g,()=>{
   // Whitewash and a short dark ring at the base of the street poplars.
   const r=.011*h+.051
   g.cyl(x,y+.031,z,r*1.07,r*.907,1.223,0xdfd7be,10,k.stone)
   g.cyl(x,y+.019,z,r*1.534,r*1.094,.182,0xbeb39f,9,k.stone)
   g.cyl(x,y+1.234,z,r*.936,r*.927,.068,0x987366,8,k.bark)
 })
}
function landscape(ctx,t,g){
 for(const [x,z,h,kind,i] of [
   [329.448,-62.586,12.269,'ginkgo',2],[331.737,-66.524,7.472,'apple',1],
   [311.172,-59.656,8.557,'scholar',0],[292.172,-59.593,5.073,'apple',2],
   [272.752,-60.229,10.452,'ginkgo',0],[276.813,-60.31,5.716,'apple',1]
 ])t.grove(g,x,z,kind,h,i,.176)
 for(const [x,z,d,a,s,j] of [
   [330.141,-62.429,7.706,1.854,1.371,0],[310.314,-59.541,6.676,.015,1.264,1],
   [293.158,-59.411,7.927,.046,1.317,0],[273.511,-61.093,8.582,-.048,1.296,1]
 ]){
   t.driftShrubs(g,x,z,d,a,s,.217,j)
   t.trail(g,x,z+.918,d*.848,a,.243,'daisy',1.426)
 }
 // Broad entrance porch with two gaps left in the shade beds.
 paving(g,[[266.884,-56.348],[323.307,-58.341],[336.462,-57.867],[337.392,-79.93],
  [325.766,-86.842],[324.73,-68.71],[270.53,-66.897],[266.318,-73.627]],.133,flag)
 const angle=-.035
 g.frame(294.417,-59.764,angle,()=>{
   for(const [x,w] of [[-20.118,11.069],[5.074,26.147]]){
      plot(g,area(x,0,w,2.764),.206,0x777140,lip,.218)
      seatWall(g,[x-w*.5,-1.438],[x+w*.5,-1.438],.507,.419)
      if(x>0){
        t.fence(g,4.438,.006,22.669,0,1.027,.231,'yew')
        t.flowering(g,3.105,.916,6.412,.976,.231,3,.653,1)
      }
   }
   strip(g,-11.431,-1.731,6.233,8.674,.162,0xc1b098,0,true)
   gutter(g,-11.492,1.721,7,0,.193)
   t.stops(g,-11.296,1.834,3,.031,1.872,.192)
   t.bowl(g,-15.579,-1.897,'blush',1.217,.168)
   t.bowl(g,-7.677,-1.908,'salvia',1.217,.151)
   t.pot(g,.711,-2.228,.087,.151)
   t.seat(g,-2.011,-2.226,PI,.149)
   t.seat(g,2.998,-2.222,PI,.148)
   t.seat(g,12.527,-2.267,PI,.151)
 })
 strip(g,318.516,-61.467,11.719,5.679,.157,0xc3af96,-.044,true)
 t.stops(g,318.17,-58.721,5,-.03,1.978,.171)
 t.pot(g,324.857,-60.473,.254,.144)
 t.bowl(g,324.613,-64.233,'coral',1.384,.159)
 t.bowl(g,312.061,-64.109,'blush',1.367,.149)
 t.park(g,302.199,-65.323,15,-.042,.141,{turn:1.178,spacing:.639,rails:false})
 t.park(g,275.875,-64.471,8,-.029,.147,{spacing:.658})
 t.pole(g,308.35,-63.686,.137,.936,.486)
 t.drift(g,290.629,-62.751,.161,.147,.818,2)
 t.drift(g,300.351,-62.428,.163,.192,.878,1)
 // Street-level granite curb between the two broad landings.
 plot(g,area(330.267,-62.493,5.31,7.049),.216,0x788044,lip,.204)
 t.stone(g,329.369,-60.778,1.382,.33,.243,2)
 t.stone(g,331.493,-60.523,1.756,.81,.244,1)
 t.hedge(g,'hosta',330.44,-60.311,1.646,.58,.219)
 t.trail(g,330.572,-59.463,5.983,0,.241,'marigold',1.454)
 signpost(g,331.149,-68.884,.217,['凯风楼','新土木馆','何善衡楼'],.938,.149)
 t.pole(g,327.169,-66.735,.139,.912,.448)
}
// Old court. In the earlier photograph tall street trees grow in raised
// long granite boxes; the bicycle rows are tucked behind dark fencing.
function oldCourt(ctx,t,g){
 paving(g,[[333.452,-58.355],[375.869,-58.844],[374.885,-82.667],[364.51,-82.283],
    [364.651,-78.929],[336.884,-77.788],[332.162,-76.473]],.127,dust)
 g.frame(357.521,-70.113,-.038,()=>{
   strip(g,0,2.231,9.304,12.955,.161,blush,0,true)
   gutter(g,.049,-2.804,12,.019,.186)
   coverStone(g,2.774,3.191,.168)
   for(const x of [-5.316,5.116])t.bowl(g,x,-4.226,x<0?'salvia':'blush',1.419,.155)
   t.drift(g,-3.308,-.721,.174,.076,1.072,0)
 })
 // Two small cypress spires flank the lower left ribbon of windows.
 for(const x of [341.914,344.212]){
   t.grove(g,x,-76.017,'cypress',4.081,1,.128)
   t.hedge(g,'yew',x,-75.819,1.267,.12,.132)
 }
 t.park(g,343.029,-72.478,19,-.039,.142,{turn:1.192})
 t.park(g,344.731,-68.559,18,-.039,.143,{spacing:.63,turn:1.673})
 t.park(g,345.069,-64.671,16,PI-.047,.141,{spacing:.607,turn:1.304})
 t.park(g,367.141,-69.278,18,-Q-.037,.143,{spacing:.621,turn:1.363})
 fence(ctx,g,345.623,-63.037,8,-.045)
 fence(ctx,g,337.361,-69.544,5,Q-.041)
 fence(ctx,g,366.64,-62.784,6,-.037)
 t.pot(g,352.436,-69.592,-.837,.147)
 t.pole(g,354.201,-75.361,.149,.897,.48)
 // Upright, perforated garden stone left of the entrance, based on the
 // pre-construction photograph. Its exact location after paving is unclear.
 const island=[[334.169,-60.207],[339.962,-60.423],[339.894,-64.031],[336.582,-68.951],[333.937,-68.673]]
 plot(g,island,.239,0x67603f,stone,.242)
 t.grove(g,335.809,-66.457,'cedar',8.354,0,.259)
 t.hedge(g,'yew',338.112,-62.751,1.647,.41,.241)
 t.driftShrubs(g,336.689,-62.418,5.169,.259,1.238,.252,1)
 t.trail(g,336.312,-61.044,4.038,-.042,.253,'marigold',1.38)
 g.frame(336.481,-63.931,.216,()=>rock(g))
 for(const [x,z,w,d] of [[367.918,-60.767,12.352,2.089],[372.687,-72.433,2.287,17.694]]){
   g.frame(x,z,-.042,()=>{
     plot(g,area(0,0,w,d),.487,0x696246,stone,.364)
     ring(g,area(0,0,w,d),b=>seatWall(g,[-b*.5,0],[b*.5,0],.653,.375,stone))
     t.driftShrubs(g,0,0,max(w,d)*.846,w>d?0:Q,1.219,.534,1)
   })
 }
 for(const [x,z,h,knd,i] of [[363.444,-60.581,11.449,'ginkgo',0],[371.485,-60.966,13.819,'plane',1],
    [372.848,-70.223,14.567,'plane',0],[372.44,-78.996,11.371,'scholar',1]]){
    freshTree(t,g,x,z,h,knd,i,.502)
 }
 t.flowering(g,367.277,-60.462,5.42,1.183,.499,0,.681,1)
 t.seat(g,369.671,-62.818,PI,.147)
 t.stops(g,357.769,-60.759,3,-.043,2.105,.151)
}
function coverStone(g,x,z,y){
 M(g,()=>{
   g.cyl(x,y-.013,z,.385,.369,.034,0x786253,12,k.metal)
   row(6,.081,u=>bead(g,x+u,y+.018,z,.028,.022,.417,0xa39079,k.metal))
 })
}
function rock(g){
 const ochre=0xcfa465
 slab(g,0,.264,0,2.013,.231,1.473,0x715749)
 level(g,-184,()=>slab(g,0,.417,0,1.059,2.451,.837,ochre,k.rock))
 M(g,()=>{
   const shard=(x,y,z,dx,dy,dz,dye)=>{
      const n=6
      let last
      for(const [h,b,t] of [[-.5,.521,0],[-.216,.953,.122],[.177,.716,.391],[.46,.288,.61]]){
         const poly=list(n,i=>{
           const a=TAU*i/n+t,r=b*(.735+.426*g.rand())
           return [x+.376*h+dx*cos(a)*r,y+(h+.078*g.rand())*dy,z+dz*sin(a)*r]
         })
         if(last)for(let i=0;i<n;i++){
            const j=(i+1)%n
            g.tri(last[i],poly[i],poly[j],vary(g,dye,.245),k.rock)
            g.tri(last[i],poly[j],last[j],vary(g,dye,.275),k.rock)
         }
         last=poly
      }
      for(let i=2;i<n;i++)g.tri(last[0],last[i-1],last[i],dye,k.rock)
   }
   for(const p of [[.013,1.093,-.011,1.07,1.212,.687,ochre],[-.49,1.938,.113,.482,1.57,.413,0xbd934e],
      [.536,2.042,.006,.323,1.3,.457,0xc39a5d],[-.131,2.711,.073,.803,.747,.569,ochre],
      [.168,3.127,-.169,.473,.871,.366,0xcda067],[.521,1.477,.441,.337,.722,.351,0xb48c51]
   ])shard(...p)
 })
}
function eastWalk(ctx,t,g){
 const a=1.525
 avenue(g,[369.086,-79.942],[364.984,-163.771],6.543,.12,flag)
 for(const [x,z,n] of [[368.813,-89.627,17],[367.734,-106.127,14],[366.847,-126.683,14],[365.584,-154.684,12]]){
   t.park(g,x,z,n,a,.14,{turn:1.763,spacing:.652})
 }
 for(const [x,z,h,knd,j] of [
   [371.677,-88.567,13.721,'plane',0],[371.025,-98.32,16.757,'plane',1],[370.646,-107.541,15.871,'scholar',1],
   [370.274,-115.624,10.438,'ginkgo',2],[369.863,-124.936,15.617,'plane',1],[369.231,-136.744,13.243,'scholar',1],
   [368.991,-149.572,16.322,'plane',2],[368.497,-157.19,10.114,'apple',1],
   [368.114,-166.428,13.928,'plane',1],[367.499,-179.939,12.819,'ginkgo',0],
   [367.24,-190.443,15.637,'plane',1],[366.734,-199.575,13.779,'scholar',2]
 ])freshTree(t,g,x,z,h,knd,j)
 for(const [x,z,d,r,i] of [[371.175,-97.884,27.983,.974,0],[370.023,-119.937,12.264,1.326,1],
    [369.302,-137.631,14.36,1.552,2],[368.597,-157.914,14.06,1.216,1],
    [365.661,-178.431,22.416,1.984,2],[365.813,-195.521,11.732,1.867,1]]){
   t.driftShrubs(g,x,z,d,a,r,.05,i)
   t.trail(g,x+1.122,z+1.799,d*.673,a,.043,i===0?'daisy':'violet',1.452)
   if(i===1)t.fence(g,x+.433,z,d*.876,a,.79,.021)
 }
 for(const [x,z] of [[369.182,-99.166],[369.072,-115.022],[367.876,-136.749],[367.079,-144.974]]){
   strip(g,x,z,3.342,2.019,.139,flag,a,true)
   t.seat(g,x,z,Q,.154)
 }
 t.pole(g,367.88,-118.893,.143,.849,.347)
 t.pot(g,367.549,-141.124,-1.431,.147)
}
function lightWell(ctx,t,g){
 // V-shaped glass link over the paved central passage.
 avenue(g,[331.173,-59.183],[328.281,-113.104],6.103,.121,0xb3a089)
 avenue(g,[328.431,-109.386],[326.288,-165.556],5.115,.124,dust)
 paving(g,[[325.598,-89.145],[349.383,-90.403],[347.835,-115.16],[324.328,-113.513]],.128,flag)
 const a=1.529
 t.park(g,327.777,-76.431,9,a,.142)
 t.pole(g,334.798,-81.384,.139,.969,.439)
 t.pot(g,334.644,-79.954,1.479,.142)
 gutter(g,331.767,-85.376,6,-.029,.153)
 t.park(g,336.392,-110.979,14,-.046,.145,{turn:1.241,spacing:.639})
 t.park(g,334.405,-92.146,8,PI-.038,.163,{turn:1.261})
 // An irregular island and two steps around the sheltered reading seats.
 g.frame(337.828,-101.237,-.049,()=>{
   const bed=[[-5.675,4.787],[4.239,4.787],[5.761,2.118],[5.761,-4.613],
      [-3.124,-4.613],[-5.675,-1.86]]
   plot(g,bed,.287,0x7c754f,stone,.264)
   seatWall(g,bed[0],bed[1],.548)
   seatWall(g,bed[3],bed[4],.528)
   t.grove(g,-2.016,1.114,'scholar',12.857,0,.309)
   t.grove(g,2.318,-1.841,'apple',7.025,1,.291)
   t.driftShrubs(g,-1.113,.484,7.154,-.04,1.811,.303,1)
   t.driftShrubs(g,2.953,-1.443,5.728,.817,1.437,.308)
   t.flowering(g,-.489,3.121,8.41,2.211,.301,2,.916)
   t.trail(g,.252,-3.721,8.214,.062,.312,'daisy',2.035)
   t.stone(g,2.582,1.671,1.916,.712,.299,1)
   t.hedge(g,'hosta',3.686,1.231,1.671,.999,.296)
   t.seat(g,6.91,-1.899,-Q,.154)
   t.seat(g,6.947,1.417,-Q,.154)
   t.pot(g,-6.089,-4.91,.848,.148)
   t.pole(g,-6.899,.673,.148,.827,.353)
   t.drift(g,-3.274,5.657,.16,.034,1.129,2)
 })
 // Plant clusters alternating with the side doors and unloading bays.
 for(const [x,z,h,kind,j] of [
   [326.583,-94.019,9.428,'ginkgo',1],[325.53,-105.962,8.423,'apple',2],
   [331.639,-119.043,10.917,'cedar',1],[325.131,-126.812,10.733,'ginkgo',1],
   [330.563,-133.662,13.681,'scholar',2],[329.342,-141.028,7.429,'apple',0],
   [323.208,-146.237,10.493,'cedar',0],[328.607,-154.424,9.654,'ginkgo',1]
 ])t.grove(g,x,z,kind,h,j,.129)
 for(const [x,z,w,s,j] of [[326.383,-97.259,9.581,.969,0],[325.793,-106.571,7.847,1.136,2],
    [331.372,-120.124,8.213,1.313,0],[325.263,-126.922,9.689,1.035,1],
    [330.66,-135.574,13.801,1.469,0],[323.177,-144.117,11.345,1.076,2],
    [329.316,-152.196,12.03,1.527,1]]){
   t.driftShrubs(g,x,z,w,a,s,.113,j)
   if(j===1)t.trail(g,x+.423,z+.219,w*.674,a,.087,'oats',1.444)
 }
 strip(g,327.626,-137.018,9.62,5.49,.14,flag,-.044)
 strip(g,327.578,-155.264,9.616,5.361,.143,flag,-.044)
 t.pole(g,329.567,-145.134,.13,.814,.334)
}
function gateCourt(ctx,t,g){
 // Paving meets the orthogonal lane to the library. A free central band
 // frames the white portal from the western approach.
 paving(g,[[246.107,-116.293],[246.124,-109.191],[263.427,-108.291],
   [269.486,-104.728],[274.657,-105.163],[273.852,-125.937],[267.016,-125.141],
   [266.471,-118.112]],.137,flag)
 strip(g,266.779,-114.416,9.112,12.734,.165,blush,-.048,true)
 gutter(g,269.236,-114.842,14,1.531,.193)
 t.bowl(g,270.491,-123.642,'blush',1.043,.161)
 t.bowl(g,271.286,-108.234,'salvia',1.368,.16)
 t.pot(g,263.751,-117.197,1.357,.149)
 t.stops(g,249.158,-114.661,3,1.561,1.624,.164)
 t.drift(g,258.247,-110.539,.166,-.311,.982,2)
 for(const [x,z,w,i] of [[271.914,-132.587,12.22,0],[271.222,-148.436,12.951,1],
   [270.526,-165.053,13.817,0],[267.971,-85.844,15.472,2],[268.91,-70.742,8.12,1]]){
   t.driftShrubs(g,x,z,w,1.527,1.237,.053,i)
   t.trail(g,x-.714,z+.116,w*.823,1.527,.065,'marigold',1.518)
 }
 for(const [x,z,h,kind,j] of [[272.276,-128.724,7.953,'apple',2],[271.146,-146.183,10.124,'ginkgo',1],
  [270.382,-159.474,7.569,'apple',0],[270.066,-170.341,8.45,'cedar',1],[268.837,-74.526,7.671,'ginkgo',0],
  [267.967,-87.214,10.416,'scholar',1],[268.05,-94.078,7.246,'apple',1]
 ])t.grove(g,x,z,kind,h,j)
 avenue(g,[270.045,-174.122],[270.688,-182.317],3.477,.132,0xb2a191)
 avenue(g,[271.682,-175.123],[272.322,-124.681],1.883,.117,0xb4a383)
 t.pole(g,272.14,-102.494,.12,.951,.434)
 t.driftShrubs(g,272.566,-101.016,6.223,1.415,1.389,.05,1)
 t.stone(g,271.835,-102.799,1.166,.32,.043)
 t.hedge(g,'sedge',272.887,-104.383,1.431,.18,.037)
}
function northCourt(ctx,t,g){
 // The loading apron stays clear between the two wooded edges.
 avenue(g,[277.104,-190.255],[334.697,-192.883],7.937,.126,dust)
 avenue(g,[326.041,-161.988],[324.836,-205.844],6.026,.121,flag)
 avenue(g,[327.714,-167.813],[366.221,-169.496],6.927,.123,flag)
 strip(g,289.466,-188.291,10.312,6.07,.142,flag,-.04,true)
 strip(g,289.032,-197.154,8.669,12.215,.134,dust,-.043)
 strip(g,328.963,-158.69,12.361,9.211,.131,flag,-.041)
 strip(g,349.115,-165.441,6.319,5.422,.14,dust,-.041)
 strip(g,319.663,-156.962,5.517,8.379,.134,flag,-.042)
 t.stops(g,284.734,-188.486,2,1.522,2.017,.153)
 t.stops(g,293.672,-189.01,2,1.512,2.017,.151)
 t.park(g,302.881,-187.873,15,-.041,.142,{turn:1.32})
 t.park(g,340.021,-166.227,11,-.052,.139)
 t.pot(g,296.164,-188.227,.013,.15)
 t.pole(g,320.527,-195.514,.116,.962,.467)
 t.pole(g,353.819,-172.721,.114,.933,.432)
 t.drift(g,281.775,-189.034,.157,.339,1.026,1)
 // Several large tree families, not a regular strip along the road.
 for(const [x,z,h,knd,j] of [[270.768,-193.461,11.418,'cedar',0],[270.114,-185.176,7.876,'apple',1],
   [281.885,-197.427,14.759,'plane',2],[299.634,-195.453,12.731,'ginkgo',1],
   [305.227,-198.412,8.622,'apple',2],[314.649,-199.335,14.667,'scholar',0],
   [330.43,-198.301,11.458,'plane',1],[334.225,-193.284,7.924,'cedar',2],
   [338.59,-200.031,15.423,'plane',1],[351.757,-200.58,11.841,'scholar',2],
   [357.564,-192.718,13.786,'plane',0],[353.178,-189.102,7.433,'apple',2],
   [351.471,-177.128,11.362,'ginkgo',0],[343.967,-178.749,8.864,'apple',2],
   [332.108,-184.332,12.47,'cedar',2],[335.662,-176.773,9.937,'cedar',1],
   [321.357,-174.632,9.437,'ginkgo',0],[322.077,-168.993,8.234,'apple',2],
   [317.859,-186.781,8.419,'ginkgo',1],[359.624,-175.941,9.349,'apple',0]
 ])t.grove(g,x,z,knd,h,j,.064)
 for(const [x,z,d,a,s,j] of [[271.819,-191.187,13.715,1.422,1.517,1],
    [281.177,-197.43,7.637,.219,1.871,2],[304.749,-197.515,16.595,-.09,1.994,0],
    [315.678,-199.969,7.912,.076,1.435,2],[333.711,-197.636,12.273,-.062,1.871,0],
    [334.036,-190.048,13.923,1.31,1.993,1],[351.43,-198.516,16.626,.273,1.976,1],
    [357.546,-189.647,12.742,1.288,2.341,2],[354.108,-176.347,14.886,.062,1.675,0],
    [338.782,-177.738,13.241,-.237,1.878,1],[321.458,-172.442,15.117,1.485,1.2,2],
    [315.731,-187.561,9.727,-.041,1.141,1]]){
    t.driftShrubs(g,x,z,d,a,s,.049,j)
    if(j===1)t.trail(g,x+.535,z+1.667,d*.867,a+.082,.052,'daisy',1.342)
 }
 // A pair of benches face the elliptical grass clearing.
 for(const [p,q] of [[[343.527,-204.063],[344.307,-178.381]],[[343.508,-185.115],[357.943,-181.154]]]){
   avenue(g,p,q,2.183,.118,0xbbaa91)
 }
 strip(g,341.044,-189.996,3.134,7.473,.138,blush,-.028,true)
 t.seat(g,340.817,-191.727,-Q,.151)
 t.seat(g,340.938,-188.232,-Q,.151)
 t.pot(g,340.094,-186.466,.048,.15)
 t.trail(g,339.331,-189.92,11.028,1.537,.032,'violet',1.556)
 t.flowering(g,335.901,-184.37,6.481,2.524,.036,1,1.172,4)
 t.stone(g,352.776,-182.386,2.466,.134,.049,1)
 t.stone(g,351.147,-183.163,1.634,.882,.042,0)
}
export function pairCourt(ctx,t){
 const site=(x,z)=>x>266.79+.021*(z+118)&&x<378.46+.046*(z+79)&&
    z> -203.442-.047*(x-275)&&z< -53.35-.026*(x-266)
 ctx.skipGrass.push(site)
 ctx.skipTree.push(site)
 ctx.skipBike.push(site)
 ctx.skipLamp.push((x,z)=>x>265&&x<274&&z< -111&&z> -130)
 for(const f of [landscape,oldCourt,eastWalk,lightWell,gateCourt,northCourt]){
   const g=shop(ctx)
   f(ctx,t,g)
   g.emit()
 }
}

