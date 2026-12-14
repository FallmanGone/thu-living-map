// Gardens between the first four West rows and the three point houses.
import {PI,Q,duo} from './residencesKit.js'
import {canopy,verge,thicket,ribbon,pad,kerb,apron,patch,flagstones,backyard,sandstone,
        puttyTile,silverTile} from './residencesGarden.js'
import {fitness,beacon,bulletin,seat,litter,pot,rail} from './residencesProps.js'
import {shelter} from './residencesSheds.js'
import {shadeSeat,table} from './residencesRest.js'
import {skirts,lane,lowBed,wheelPad,linePad,recess} from './residencesRows.js'

function west43(ctx,g,b){
   // One large old tree marks the bend in a low band of cream paving.
   // The vine trellises face a second, narrower band on the north side.
   ctx.thin(g,.0,14.434,56.941,17.842)
   skirts(ctx,g,b,11.785,10.489,{finish:23.412})
   lane(ctx,g,-.149,12.837,52.618,2.832,0xbba688,false)
   pad(ctx,g,-5.663,18.548,2.849,9.644,0xc1b297,.106)
   kerb(g,-7.204,18.658,8.838,Q)
   kerb(g,-4.181,18.376,7.857,Q)
   backyard(ctx,g,-19.616,8.437,9.481,4.983,3)
   backyard(ctx,g,-10.697,8.406,7.453,4.874,4)
   lowBed(ctx,g,.922,7.861,10.649,3.168,4)
   verge(ctx,g,7.846,9.733,.321,1.022,5)
   backyard(ctx,g,14.107,8.423,8.683,4.426,1)
   verge(ctx,g,22.377,8.718,-.183,1.339,1)
   canopy(ctx,g,[-4.878,9.312,7.763,'ginkgo',1],[21.742,8.953,7.371,'apple'],
      [-23.042,18.047,11.063,'scholar',1],[-15.923,20.014,14.087,'plane'],
      [-9.739,19.537,6.881,'apple',2],[-1.392,20.391,9.131,'ginkgo'],
      [17.284,20.334,11.642,'cedar'],[23.733,17.794,13.75,'plane',2])
   ribbon(ctx,g,[[-4.311,10.362,1.132],[-.978,10.162,.983],[2.036,10.224,1.263]],1,.552)
   verge(ctx,g,-4.739,8.884,.115,.994,0,false)
   apron(ctx,g,8.443,17.289,11.956,8.046,true,.118)
   shadeSeat(ctx,g,8.819,17.537,11.663,'scholar')
   seat(ctx,g,4.464,20.267,PI)
   seat(ctx,g,13.539,18.179,Q)
   litter(ctx,g,12.829,20.729,PI)
   beacon(ctx,g,3.254,19.217,.134)
   kerb(g,8.327,21.346,11.919)
   pad(ctx,g,8.398,22.48,3.917,2.228,silverTile,.107)
   flagstones(ctx,g,18.572,14.94,.184,8,.917,.679,.109)
   thicket(ctx,g,[[15.317,17.131,1.677],[16.968,17.625,1.249],[21.676,16.939,1.748],[23.316,16.844,1.274]],1,1.256)
   ribbon(ctx,g,[[16.863,16.281,.961],[20.676,15.649,1.416],[23.851,16.019,1.011]],3,.524)
   verge(ctx,g,20.019,21.22,-.112,1.611,2)
   thicket(ctx,g,[[-3.165,18.581,1.194],[-2.097,20.438,1.606],[1.127,20.579,1.26]],3)
   verge(ctx,g,-1.034,16.892,PI-.113,1.267,4)
   // A laundry pole stands in the sunny gap next to the boundary of
   // the small bicycle court. Keep the two differently coloured racks.
   wheelPad(ctx,g,-17.374,15.977,12.251,14,.0,false)
   linePad(ctx,g,-10.267,16.106,.0,1)
   thicket(ctx,g,[[-25.168,20.945,1.037],[-23.938,19.553,1.656],[-19.641,19.492,1.227],[-15.847,20.407,1.853],[-12.157,19.288,1.213]],0,1.231)
   ribbon(ctx,g,[[-24.884,21.663,1.104],[-21.449,20.939,1.361],[-16.671,21.69,1.211]],0,.721)
   verge(ctx,g,-10.587,20.913,-.433,1.068,3)
   beacon(ctx,g,-25.217,16.443,.083)
   beacon(ctx,g,25.209,-6.819,.119)
   bulletin(ctx,g,27.954,7.218,Q,.117)
   // This wider common verge is shared by the side wall of West 47.
   canopy(ctx,g,[-32.091,-1.592,15.821,'poplar',2],[-33.186,8.181,8.828,'scholar'],
      [-32.981,13.923,11.928,'cedar'],[-36.288,23.23,8.775,'ginkgo'])
   thicket(ctx,g,[[-30.838,-7.158,1.233],[-31.412,.498,1.886],[-32.021,7.438,2.031],[-31.474,10.725,1.293]],1,1.419)
   verge(ctx,g,-31.814,8.339,-Q,1.344,3)
   verge(ctx,g,-32.775,17.666,-.986,1.589,2)
}

function west42(ctx,g,b){
   // The brick path opens onto a quieter chess corner under two mature
   // trees. West 42 keeps its southern view open through the middle.
   ctx.thin(g,.0,13.888,67.136,15.726)
   skirts(ctx,g,b,11.989,10.751,{finish:22.706})
   lane(ctx,g,.027,13.85,65.281,2.826,0xb6ac92,false)
   pad(ctx,g,15.372,18.483,3.073,7.435,sandstone,.104)
   pad(ctx,g,-13.772,18.428,2.718,7.564,silverTile,.109)
   lowBed(ctx,g,-26.94,8.353,8.287,3.332,0,.353)
   linePad(ctx,g,-21.134,10.021)
   backyard(ctx,g,-14.653,9.253,7.06,4.722,2)
   verge(ctx,g,-8.222,9.949,.137,1.127,1)
   backyard(ctx,g,-.714,9.259,9.911,4.473,1)
   backyard(ctx,g,8.573,9.284,7.834,4.366,3)
   lowBed(ctx,g,18.467,8.948,10.901,3.171,4,.251)
   rail(g,18.447,10.416,10.988,0,.313,.719)
   verge(ctx,g,26.041,9.938,.124,1.391,5)
   canopy(ctx,g,[-30.394,10.463,10.086,'ginkgo',2],[-8.887,9.754,8.111,'apple'],
      [27.838,9.391,9.439,'scholar'],[-27.688,18.591,11.233,'cedar'],
      [-20.168,19.896,15.181,'plane',1],[-16.934,20.628,6.893,'apple'],
      [-10.922,20.418,7.803,'ginkgo'],[5.493,19.793,13.311,'plane',2],
      [12.017,20.357,6.771,'apple',1],[20.742,19.434,8.989,'ginkgo'],
      [25.328,17.664,13.828,'scholar'],[30.388,19.041,10.142,'cedar',1])
   thicket(ctx,g,[[-31.072,18.945,1.344],[-27.744,18.011,1.748],[-23.122,18.627,1.364],[-18.118,19.281,1.963]],1,1.298)
   ribbon(ctx,g,[[-28.694,16.942,1.321],[-24.873,17.438,1.138],[-20.063,17.862,.995]],3,.581)
   verge(ctx,g,-28.314,20.282,-.268,1.292,3)
   verge(ctx,g,-17.836,18.638,2.932,1.077,4,false)
   wheelPad(ctx,g,-5.335,16.946,10.643,12,PI)
   apron(ctx,g,7.617,17.229,12.338,4.537,false,.127)
   seat(ctx,g,3.554,18.121,PI,.134)
   table(ctx,g,9.063,17.239,.075,.131)
   bulletin(ctx,g,13.083,17.252,Q,.133)
   beacon(ctx,g,5.976,18.803,.136)
   pot(ctx,g,2.024,19.049,.132,1.155,'blue')
   thicket(ctx,g,[[.793,20.779,.819],[3.251,20.437,1.418],[7.917,20.391,1.196],[12.764,20.873,.891]],0)
   ribbon(ctx,g,[[-8.777,20.885,1.14],[-5.271,20.331,1.544],[-1.431,20.663,1.184]],2,.659)
   verge(ctx,g,19.951,18.816,-2.957,1.689,2)
   thicket(ctx,g,[[23.219,19.527,1.583],[27.953,18.419,1.193],[30.881,16.883,1.522]],3,1.251)
   ribbon(ctx,g,[[22.167,20.11,1.165],[25.597,19.951,1.093],[31.012,19.824,1.451]],0,.616)
   beacon(ctx,g,-16.019,16.818,.106)
   beacon(ctx,g,30.864,12.199,.094)
   canopy(ctx,g,[-39.247,-1.631,14.201,'plane'],[-45.819,3.718,9.624,'ginkgo'],
      [-41.639,9.838,12.361,'poplar',1],[-43.643,17.259,14.532,'plane',2],[-38.349,17.123,7.331,'apple',2])
   thicket(ctx,g,[[-36.346,-2.141,1.312],[-36.857,3.263,1.997],[-37.813,7.689,1.492],[-36.437,12.461,1.084]],2,1.367)
   verge(ctx,g,-37.788,16.384,-1.118,1.622,4)
   verge(ctx,g,-43.661,3.882,.137,1.891,5)
}

function west41(ctx,g,b){
   ctx.thin(g,.0,13.829,64.617,16.011)
   skirts(ctx,g,b,13.451,13.883,{finish:22.281})
   lane(ctx,g,0,13.931,65.792,2.934,puttyTile,false)
   pad(ctx,g,.0,-12.793,67.321,3.381,0xb3a58d,.109)
   kerb(g,.133,-14.512,67.081)
   shelter(ctx,g,-23.946,20.128,PI,3,1,.128)
   pad(ctx,g,-23.862,16.994,11.702,3.814,silverTile,.111)
   lowBed(ctx,g,-26.371,9.207,9.839,3.973,2)
   backyard(ctx,g,-14.646,9.301,10.912,4.627,4)
   backyard(ctx,g,-5.32,9.437,6.826,4.706,2)
   backyard(ctx,g,3.711,9.254,8.695,4.548,3)
   verge(ctx,g,11.352,9.706,.188,1.361,0)
   lowBed(ctx,g,20.478,9.281,9.252,3.357,5)
   linePad(ctx,g,28.48,9.901,.0,1)
   canopy(ctx,g,[-21.28,10.683,7.611,'apple',1],[12.859,9.419,11.084,'ginkgo',2],
      [-15.402,19.892,13.116,'scholar'],[-9.687,19.008,8.771,'ginkgo'],
      [8.734,19.318,13.821,'plane',1],[15.832,18.231,10.678,'cedar'],
      [18.644,20.738,6.886,'apple'],[29.221,19.046,12.118,'scholar',2])
   thicket(ctx,g,[[-17.144,19.938,1.117],[-13.713,18.731,1.662],[-8.064,20.711,1.314]],1,1.285)
   ribbon(ctx,g,[[-17.128,18.657,.913],[-13.891,17.749,1.513],[-8.337,18.414,1.176]],3,.63)
   verge(ctx,g,-10.978,19.169,.327,1.258,1)
   pad(ctx,g,-3.678,18.216,3.244,6.768,0xc9b792,.115)
   recess(ctx,g,2.639,17.862,8.933,PI,true)
   kerb(g,-5.289,18.308,6.224,Q)
   thicket(ctx,g,[[7.883,18.341,1.243],[11.624,18.927,1.862],[13.507,18.339,1.253]],2)
   verge(ctx,g,15.446,19.478,.208,1.421,3)
   apron(ctx,g,23.874,18.178,8.157,6.226,true,.128)
   seat(ctx,g,25.482,20.281,PI,.129)
   fitness(ctx,g,21.676,19.249,-Q,.128,1)
   fitness(ctx,g,24.576,17.297,PI,.128,0)
   beacon(ctx,g,20.044,20.418,.133)
   litter(ctx,g,27.425,19.961,Q,.131)
   verge(ctx,g,30.262,17.977,PI+.103,1.07,4)
   beacon(ctx,g,-16.669,16.188)
   beacon(ctx,g,-30.501,-10.398)
   // North of the row the ground falls away to the existing brook.
   // Only short fragments of planting are brought forward here.
   thicket(ctx,g,[[-23.771,-16.712,1.479],[-17.872,-16.697,1.836],[-13.131,-16.492,1.211]],3,1.34)
   thicket(ctx,g,[[9.411,-16.86,1.077],[14.116,-16.512,1.727],[21.232,-16.736,1.512],[26.823,-16.393,1.174]],0)
   verge(ctx,g,1.838,-16.931,.121,1.261,1)
   verge(ctx,g,-28.184,-17.171,.336,1.396,5)
}

const pointEdges={21:[13.324,13.631,18.618],24:[12.638,12.991,17.061],25:[14.472,14.732,18.669]}
function pointGarden(ctx,g,b){
   const [z0,z1,D]=pointEdges[b.i],side=b.i===21?-1:1
   const edge=b.w*.5,rear=b.d*.5
   ctx.thin(g,0,.712,b.w+7,D*1.684)
   skirts(ctx,g,b,z0,z1,{finish:D,cap:b.front+.399})
   pad(ctx,g,.0,D-1.753,b.w+5.879,3.418,0xbca88f,.115)
   for(const s of duo){
      const x=s*(edge-b.inset*.469),back=b.wing-rear+.214
      // A narrow planting box is tucked inside each return. Its rear edge
      // follows the setback of the particular house, clear of both walls.
      patch(ctx,g,x,(back+5.097)*.5,b.inset-.199,5.097-back,.247,0xaf8767)
      thicket(ctx,g,[[x,.43+back,1.09],[x+s*.21,1.552,1.312],[x,3.233,1.049]],b.i,.986,.262)
      ribbon(ctx,g,[[x-s*.32,3.673,1.149],[x+s*.188,4.171,1.279],[x+s*.511,4.595,.881]],s===side?4:3,.534,.262)
      pot(ctx,g,x,5.74,.019,1.133,s===side?'lilac':'rose')
   }
   const left=b.i===21?-.719:.568
   backyard(ctx,g,-3.757+left,10.28,6.476,4.281,b.i===21?1:2)
   verge(ctx,g,3.723,10.817,-.262,1.424,b.i%5)
   canopy(ctx,g,[4.627,10.035,b.i===25?8.413:6.091,b.i===24?'apple':'ginkgo',1])
   thicket(ctx,g,[[1.492,8.451,.943],[4.328,8.082,1.112],[7.369,8.898,1.261]],3)
   flagstones(ctx,g,-6.74+left,(12.465+D-3.619)*.5,Q,b.i===24?2:3,.731,.885)
   beacon(ctx,g,-edge+.242,D-3.153,.104)
   wheelPad(ctx,g,-4.593,-rear-2.294,5.311,6,PI,b.i!==21)
   if(b.i===21){
      pad(ctx,g,.0,-13.351,b.w+6.322,3.071,0xb79d86,.117)
      pad(ctx,g,13.386,19.06,11.086,9.429,silverTile,.111)
      table(ctx,g,15.719,20.372,.334)
      seat(ctx,g,11.237,22.377,PI)
      bulletin(ctx,g,18.326,18.811,Q)
      pot(ctx,g,17.643,20.963,.121,1.222,'rose')
      shadeSeat(ctx,g,13.424,16.359,12.516,'plane')
      canopy(ctx,g,[-15.945,-4.306,14.295,'cedar'],[-13.997,7.342,9.445,'scholar'],
         [-11.846,14.839,6.844,'ginkgo'],[-4.893,22.74,9.261,'apple',1],
         [3.226,21.836,13.124,'scholar'],[21.426,19.653,9.833,'poplar',2],[27.343,8.111,12.433,'cedar'])
      thicket(ctx,g,[[-15.084,2.778,1.415],[-13.337,9.172,1.893],[-13.621,14.426,1.194]],2,1.236)
      thicket(ctx,g,[[-8.238,21.516,1.327],[-4.391,20.169,1.862],[1.917,20.933,1.492],[5.836,22.763,1.149]],1,1.454)
      ribbon(ctx,g,[[-7.983,20.239,1.149],[-2.611,19.211,1.572],[3.424,19.629,1.012]],3,.701)
      verge(ctx,g,19.842,14.468,2.318,1.427,2)
      verge(ctx,g,26.687,18.638,.816,1.898,0)
      shelter(ctx,g,14.817,5.076,Q,3,1)
      pad(ctx,g,11.411,6.946,4.468,15.276,0xbbaa92,.109)
      thicket(ctx,g,[[17.456,-7.342,1.332],[19.118,-1.177,2.032],[17.526,8.337,1.609],[18.681,12.213,1.832]],2,1.519)
      verge(ctx,g,18.939,3.741,-.171,1.56,6)
   }else if(b.i===24){
      pad(ctx,g,10.416,19.485,3.631,4.949,puttyTile,.106)
      canopy(ctx,g,[-14.141,-1.074,12.352,'poplar'],[-10.017,20.089,9.342,'cedar'],
         [-4.609,21.796,13.074,'scholar'],[3.346,21.911,8.976,'apple',1],
         [15.731,10.827,11.146,'ginkgo',2],[17.946,-.664,13.163,'plane',1])
      thicket(ctx,g,[[-13.94,-7.466,1.176],[-13.816,.836,1.836],[-13.669,5.128,1.419]],2,1.45)
      verge(ctx,g,-6.438,20.539,PI+.13,1.739,4)
      ribbon(ctx,g,[[-7.443,18.151,1.156],[-3.743,18.337,1.412],[-.818,18.117,1.062]],3,.544)
      thicket(ctx,g,[[1.745,18.911,1.183],[5.292,19.349,1.71],[7.426,18.817,1.319]],0)
      verge(ctx,g,15.898,7.821,-1.151,1.73,0)
      recess(ctx,g,14.731,15.821,8.737,Q)
      beacon(ctx,g,14.529,-3.416)
   }else{
      apron(ctx,g,2.662,22.145,12.927,7.492,false,.118)
      fitness(ctx,g,6.85,22.153,.184,.123,1)
      fitness(ctx,g,3.88,22.894,PI,.127,2)
      seat(ctx,g,-1.337,24.687,PI)
      seat(ctx,g,-2.876,21.281,-Q)
      pot(ctx,g,7.933,24.872,.129,1.046,'apricot')
      canopy(ctx,g,[-13.613,-4.121,11.661,'cedar'],[-12.532,6.734,10.154,'plane',1],
         [-9.718,18.919,6.337,'apple'],[-5.411,24.317,11.739,'scholar',2],
         [4.266,29.592,9.786,'ginkgo'],[10.031,25.253,13.38,'plane'])
      verge(ctx,g,-8.147,20.537,1.424,1.354,2)
      thicket(ctx,g,[[-5.489,26.344,1.942],[.071,27.172,1.364],[6.742,27.699,1.787],[11.616,28.776,1.238]],0,1.409)
      ribbon(ctx,g,[[-3.566,26.338,1.299],[.124,26.453,1.137],[5.539,26.33,1.16]],3,.629)
      verge(ctx,g,10.434,20.529,-Q,1.068,0)
      beacon(ctx,g,8.822,18.677)
      bulletin(ctx,g,8.47,20.246,Q)
   }
}
export const westCourts={9:west43,12:west42,13:west41,21:pointGarden,24:pointGarden,25:pointGarden}
