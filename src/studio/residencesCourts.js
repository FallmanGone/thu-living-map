// The first court is a long band between the loggias of West 44 and the
// kink in the campus boundary. Keep an opening in the tree canopy where
// the shared terrace turns at the blind end of the service road.
import {PI,Q,duo,round,min,max,mix,batch,top,row,walk,grass} from './residencesKit.js'
import {canopy,verge,thicket,ribbon,pad,kerb,apron,patch,backyard,sandstone,puttyTile,
        silverTile,ironTile} from './residencesGarden.js'
import {fitness,beacon,bulletin,seat,stand,litter,pot} from './residencesProps.js'
import {shelter} from './residencesSheds.js'
import {westCourts} from './residencesWest.js'
import {whiteCourts} from './residencesWhiteGarden.js'
import {eastCourts} from './residencesEast.js'
import {southCourts} from './residencesSouth.js'

// Thresholds and the little branch of paving against the north face. The
// service road and the dwelling are almost never at exactly the same angle.
function approach(ctx,g,b,z0,z1,park=1){
   const d=b.d*.5,w=b.w,h=.127
   const L=w/b.n
   const distance=x=>mix(z0,z1,(x+w*.5)/w)-d
   pad(ctx,g,0,-d-.733,w+.692,1.467,silverTile,.096)
   row(b.n,L,(x,j)=>{
      const D=distance(x)-1.976
      const c=b.white?0xc9bda9:b.strut?0xb49e86:0xbbaa94
      pad(ctx,g,x,-d-D*.5,3.748,D,c,h)
      for(const s of duo){
         kerb(g,x+1.783*s,-d-(D+.108)*.5,max(.23,D-.582),Q,.037,.11,0x9c8974,.157)
         top(g,x+s*1.551,h+.009,-d-D*.5,.141,D-.321,0x997458,walk)
      }
      if(b.i<16||j%2===1)pot(ctx,g,x-1.579,-d-1.311,h,.776,'violet')
      if((j+b.i)%2===0)pot(ctx,g,x+1.566,-d-.876,h,.91,'rose')
      const next=x+L*.5
      if(j+1>=b.n)return
      const dz=distance(next)
      const width=L-4.12
      if(park&&dz>4.772&&(j+b.i)%3!==0){
         const n=min(round((width-2.442)/.72),11)
         const len=(n+1)*.715+.453
         const offset=width-len
         const cx=next-.5*offset+.296
         pad(ctx,g,cx,-d-1.638,len,2.494,ironTile,.118)
         stand(ctx,g,cx,-d-1.642,PI,n,.196,.119)
         if(offset>2.31){
            ctx.put(g,'privet',cx+len*.5+1.064,-d-1.655,1.209)
            ctx.spray(g,['sedge','hosta','blush'],cx+len*.5+1.523,-d-2.137,.88,.418,4,1.039)
         }
      }else{
         const D=min(dz-2.628,2.909)
         const y=-d-1.427
         if(D>1.056){
            patch(ctx,g,next,y,width-.205,D,.229,b.strut?0xa47058:0x9e8a72)
            thicket(ctx,g,[[next-width*.429,y,1.011],[next-width*.158,y-.211,1.304],[next+width*.42,y,.774]],b.i+j,1.037,.261)
            ribbon(ctx,g,[[next-width*.373,y-.615,1],[next+width*.367,y-.687,.937]],j+1,.567,.252)
         }
      }
   })
   const end=w*.5-.309
   for(const s of duo){
      const x=s*(end-2.777)
      thicket(ctx,g,[[x-1.727,-d-1.951,.874],[x-.47,-d-1.831,1.201],[x+1.596,-d-1.967,1.001]],b.i,1.012)
      if(b.i===3||s===1)ctx.spray(g,['grass','sedge','daisy'],x+1.274,-d-2.626,1.469,.348,4,.989)
   }
}

function west44(ctx,g,b){
   approach(ctx,g,b,11.926,10.612)
   // Pale gutter against the brick and the tiny enclosed gardens.
   pad(ctx,g,.0,5.194,b.w+.615,1.158,0xa69a89,.111)
   pad(ctx,g,.0,12.931,57.264,3.105,puttyTile,.112)
   pad(ctx,g,-27.605,.271,3.343,22.2,silverTile,.105)
   pad(ctx,g,27.356,1.71,2.766,24.672,silverTile,.097)
   kerb(g,-25.824,-1.637,18.266,Q,.077,.136)
   kerb(g,25.881,.901,21.013,Q,.093,.112)
   // The western terrace has a red edge, old blue exercise equipment and
   // one long bench on either side of a small opening out to the road.
   apron(ctx,g,-28.174,12.581,13.846,9.941,true,.121)
   fitness(ctx,g,-32.976,10.446,-.189,.121,1)
   fitness(ctx,g,-30.309,10.675,.081,.121,2)
   fitness(ctx,g,-32.644,13.373,-.613,.121,0)
   seat(ctx,g,-30.827,16.249,PI,.122)
   seat(ctx,g,-24.719,16.248,PI,.122)
   beacon(ctx,g,-28.153,16.246,.126,1.124)
   litter(ctx,g,-22.318,16.489,PI,.122)
   bulletin(ctx,g,-34.283,13.611,-Q,.122)
   pot(ctx,g,-33.809,16.182,.124,1.249,'rose')
   pot(ctx,g,-33.721,15.144,.124,.815,'blue')
   pot(ctx,g,-22.178,8.596,.124,1.249,'apricot')
   backyard(ctx,g,-16.773,8.319,7.359,4.894,1)
   backyard(ctx,g,-3.859,8.489,7.207,4.902,2)
   backyard(ctx,g,4.207,8.643,7.97,4.842,3)
   backyard(ctx,g,18.123,8.33,9.919,4.876,4)
   for(const x of [-19.897,-.781,.756,14.276]){
      pad(ctx,g,x,11.357,1.267,1.086,sandstone,.151)
      kerb(g,x,11.117,1.227,0,.133,.085,0xaa8a6a)
   }
   kerb(g,-10.589,11.336,15.707)
   kerb(g,7.652,11.317,11.664)
   kerb(g,20.864,11.336,10.668)
   kerb(g,-.013,14.531,42.669)
   kerb(g,24.581,14.529,4.134)
   // Low clipped growth close to the windows, taller crowns towards the
   // two corners and along the boundary. The centre remains sunny.
   canopy(ctx,g,[-24.619,7.157,8.528,'ginkgo',1],[-35.899,3.022,13.687,'plane'],
      [-38.423,14.775,6.607,'scholar',1],[-11.946,8.211,5.577,'apple'],
      [-14.31,16.708,8.628,'scholar',2],[-7.918,16.211,4.953,'apple'],
      [10.978,8.641,9.628,'ginkgo',1],[19.239,16.953,13.942,'plane',1],
      [25.189,16.398,8.181,'cedar'],[24.01,9.181,6.072,'apple',2])
   // The exposed roots sit behind a curved spill of hosta and bellflowers.
   verge(ctx,g,-23.916,6.627,-.074,1.14,4,false)
   verge(ctx,g,-10.279,8.942,.162,1.228,3)
   verge(ctx,g,10.258,9.264,.085,1.065,5)
   verge(ctx,g,24.131,8.577,-.23,.966,0,false)
   verge(ctx,g,-36.552,11.187,-1.114,1.195,2,true)
   thicket(ctx,g,[[-20.945,17.314,.946],[-18.37,16.282,1.867],[-15.87,16.49,1.257],[-9.439,17.568,1.689],[-6.57,17.153,.883]],1,1.236)
   ribbon(ctx,g,[[-20.001,15.83,1.073],[-18.338,15.722,1.299],[-16.591,15.624,1.344],[-14.17,16.184,.963]],3)
   ribbon(ctx,g,[[-11.383,16.188,1.066],[-8.924,15.629,1.294],[-6.02,15.847,.994]],1)
   verge(ctx,g,-14.493,16.105,PI+.292,1.276,3)
   verge(ctx,g,-5.521,16.351,-2.754,1.061,1)
   thicket(ctx,g,[[9.916,18.275,1.591],[14.111,17.033,1.864],[17.651,17.658,1.011],[20.921,17.913,1.691],[26.872,17.178,1.035]],2,1.277)
   ribbon(ctx,g,[[12.823,16.167,.977],[17.752,16.439,1.052],[21.219,16.172,1.398]],4,.718)
   verge(ctx,g,22.556,16.249,PI+.247,1.22,0)
   // Resident bicycles rather than a traffic scene.
   pad(ctx,g,2.174,15.867,11.535,2.779,0x918b7c,.119)
   kerb(g,2.174,17.293,11.713,0,0,.193)
   stand(ctx,g,1.246,15.979,PI,12,.128,.121)
   seat(ctx,g,9.527,15.715,PI,.113)
   pad(ctx,g,9.654,15.609,3.897,2.126,sandstone,.113)
   pot(ctx,g,7.657,16.648,.121,.939,'marigold')
   beacon(ctx,g,11.497,16.223,.106)
   beacon(ctx,g,-26.944,-6.944,.117)
   beacon(ctx,g,25.421,10.687,.107)
   // A thin shelter and more parked wheels can be seen over the campus
   // wall. The view stays permeable between the two southern rows.
   canopy(ctx,g,[-32.881,23.133,4.267,'apple',2],[-25.567,25.261,3.743,'apple',1],
      [-19.109,26.341,8.23,'ginkgo',2],[-17.936,21.67,5.482,'cypress',1])
   verge(ctx,g,-32.132,22.956,1.071,1.584,1)
   verge(ctx,g,-22.869,23.672,-.491,1.587,0)
   thicket(ctx,g,[[-36.27,20.863,1.302],[-27.685,21.144,2.082],[-23.361,20.629,1.25],[-16.38,20.759,1.627]],2,1.656)
   ribbon(ctx,g,[[-31.921,22.671,1.534],[-26.849,22.576,1.209],[-24.566,22.715,1.015]],3,.764)
}
function wallNeighbour(ctx,g,b){
   // Outside the campus face. The thin dark band visible in the aerial
   // picture is interpreted as an open, blue-grey bicycle shelter.
   approach(ctx,g,b,12.419,12.865,0)
   pad(ctx,g,.229,-12.497,62.634,4.194,0xa69e8d,.112)
   pad(ctx,g,-30.759,.223,3.218,27.341,0xa79c85,.103)
   pad(ctx,g,30.887,.117,3.141,29.124,0xb2a289,.107)
   kerb(g,-29.044,1.315,22.827,Q)
   kerb(g,29.228,-.388,24.514,Q)
   kerb(g,.019,-14.537,61.439,0,.097,.073)
   shelter(ctx,g,-14.953,-17.947,0,6)
   stand(ctx,g,.828,-16.575,0,8,.149)
   pad(ctx,g,.816,-16.431,7.986,3.974,ironTile,.136)
   bulletin(ctx,g,8.176,-16.439)
   pad(ctx,g,8.164,-15.584,4.038,2.534,puttyTile,.127)
   thicket(ctx,g,[[10.714,-16.631,1.089],[14.948,-17.651,1.913],[20.742,-17.26,1.239],[26.456,-16.447,1.477]],2,1.371)
   ribbon(ctx,g,[[11.763,-15.847,1.073],[15.854,-16.232,1.296],[20.851,-15.867,.986]],0,.726)
   canopy(ctx,g,[13.294,-17.966,8.345,'cedar'],[19.079,-16.478,9.817,'ginkgo',2],
       [25.831,-18.803,9.038,'apple',1],[-33.418,3.237,11.939,'plane',2],[-35.16,8.934,8.173,'cypress'],
       [-25.034,10.597,8.66,'scholar'],[-13.003,10.173,6.048,'apple',1],[12.817,9.45,11.782,'plane',1],[23.24,10.64,7.981,'ginkgo',1])
   beacon(ctx,g,-31.985,-11.874,.119)
   beacon(ctx,g,6.163,-16.824,.126)
   verge(ctx,g,23.031,-16.344,.041,1.153,5)
   verge(ctx,g,-33.586,6.014,-1.537,1.426,3)
   thicket(ctx,g,[[-33.94,-8.57,1.444],[-34.481,-3.132,2.081],[-33.689,3.133,1.57]],3,1.363)
   ribbon(ctx,g,[[-32.943,-8.623,1.347],[-33.121,-5.253,1.404],[-32.974,-1.464,1.151]],3,.672)
   // A change of paving and the walled vegetable beds separate the sunny
   // side from its outer lane. Old railings carry planted climbing frames.
   pad(ctx,g,0,6.184,57.733,.884,silverTile,.117)
   pad(ctx,g,-.018,14.34,64.664,3.441,0xb6aa96,.119)
   kerb(g,-.061,12.616,58.695)
   kerb(g,-12.118,16.089,34.962)
   kerb(g,20.047,16.092,19.517)
   backyard(ctx,g,-18.607,9.078,7.539,4.693,3)
   backyard(ctx,g,-4.766,9.384,7.854,5.281,4)
   backyard(ctx,g,4.733,9.31,8.949,4.961,2)
   backyard(ctx,g,18.166,9.373,5.689,5.023,1)
   patch(ctx,g,-26.443,9.618,4.776,5.321,.237,0xaa7b5d,true)
   verge(ctx,g,-25.799,10.702,-.153,1.194,1,false)
   thicket(ctx,g,[[-28.129,7.856,1.111],[-26.918,8.182,1.499],[-24.849,8.131,.944]],4,1.047,.277)
   ribbon(ctx,g,[[-27.991,11.631,1.072],[-24.918,11.45,1.138]],3,.476,.237)
   verge(ctx,g,-11.53,10.082,.27,1.279,3)
   verge(ctx,g,12.421,10.451,-.123,1.449,4)
   verge(ctx,g,24.809,9.622,.309,1.627,0,false)
   thicket(ctx,g,[[23.057,7.211,1.064],[26.519,7.529,1.431],[28.092,11.62,.979]],3)
   ribbon(ctx,g,[[22.463,10.867,1.472],[24.998,11.591,1.281],[28.605,11.812,1.19]],1)
   pot(ctx,g,22.087,12.084,.094,1.025,'rose')
   beacon(ctx,g,21.541,11.771,.106)
   // Green edge facing the street, old folks' terrace on the turn.
   canopy(ctx,g,[-30.449,21.19,13.267,'scholar',1],[-24.755,18.814,8.922,'cedar'],
       [-14.054,21.224,9.339,'scholar',1],[-18.933,24.217,6.678,'apple'],
       [-6.273,19.773,14.666,'plane',1],[3.864,19.472,7.915,'ginkgo'],[20.837,22.471,9.168,'apple'],
       [25.135,20.851,11.514,'scholar',2],[29.982,22.776,12.237,'poplar'])
   thicket(ctx,g,[[-31.444,19.418,1.375],[-26.894,18.122,1.802],[-22.861,18.582,1.593]],4,1.457)
   thicket(ctx,g,[[-13.152,18.114,1.275],[-10.322,17.317,1.47],[-6.887,19.422,1.692],[-3.367,18.191,1.106]],2,1.228)
   verge(ctx,g,-28.038,21.421,.199,1.636,2)
   verge(ctx,g,-12.556,18.031,PI-.168,1.433,0)
   verge(ctx,g,-6.477,21.113,-.437,1.513,1)
   verge(ctx,g,25.566,18.262,PI+.065,1.32,3)
   thicket(ctx,g,[[16.079,19.726,1.321],[20.071,18.147,1.82],[25.279,19.512,1.484],[28.419,18.943,1.182]],1,1.206)
   ribbon(ctx,g,[[15.886,18.299,1.131],[19.717,16.947,1.516],[23.51,17.638,.886]],3,.633)
   apron(ctx,g,-18.919,19.186,8.568,6.205,false,.115)
   seat(ctx,g,-20.957,21.443,PI)
   seat(ctx,g,-22.444,18.335,-Q)
   beacon(ctx,g,-22.381,20.454,.143)
   fitness(ctx,g,-16.251,18.797,PI,.126,1)
   litter(ctx,g,-15.878,21.655,PI)
   pad(ctx,g,7.672,20.711,3.759,9.528,silverTile,.115)
   pad(ctx,g,12.533,17.671,6.227,3.084,0xa49984,.122)
   stand(ctx,g,12.599,17.968,PI,7,.121,.133)
   seat(ctx,g,3.511,17.104,PI)
   pad(ctx,g,3.404,17.083,4.824,2.377,sandstone,.116)
   pot(ctx,g,1.571,17.556,.128,1.233,'violet')
   beacon(ctx,g,9.912,20.725,.118)
}

export function groundsFor(ctx,b){
   const g=batch(ctx,b,'court')
   if(b.i===3)west44(ctx,g,b)
   if(b.i===11)wallNeighbour(ctx,g,b)
   const north={4:[13.47,14.72],5:[11.479,11.836],6:[12.683,14.079],7:[14.051,13.328],8:[12.878,14.035],
      10:[11.54,11.872],14:[12.426,12.993],15:[12.864,12.46,0],19:[12.477,13.334],20:[12.713,13.157],
      9:[11.78,10.493],12:[11.991,10.771],13:[13.414,13.825],
      21:[13.162,13.169,0],24:[12.638,12.991,0],25:[14.472,14.732,0]}
   if(north[b.i])approach(ctx,g,b,...north[b.i])
   westCourts[b.i]?.(ctx,g,b)
   whiteCourts[b.i]?.(ctx,g,b)
   eastCourts[b.i]?.(ctx,g,b)
   southCourts[b.i]?.(ctx,g,b,approach)
   g.emit()
}
