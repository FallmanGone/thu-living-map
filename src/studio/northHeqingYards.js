// Repeating buildings, different gardens. One courtyard has a line of cut
// tree stumps, one a vine shelter, a third has an opening in the lawn.
import {duo,PI,Q,TAU,sin,row,level,top,skin,post,slab,box,lip,tint,verge,thicket,pad,ribbon,
   rocks,wood,path,tin,stone,wall,ivory,furnish,trees,ironRail,turn,leaf} from './northKit.js'
import {plot,sweep,stones,grass,beds,corner,copses,border,trail,cross} from './northPaths.js'
import {archBoard} from './northHeqing.js'
import {glint} from './northJoinery.js'

function locker(g){
 // The side panels are purple and the small recycling hatches have four
 // subdued enamel colours. Leave the resident notices and codes unreadable.
 const wine=0x773449
 slab(g,0,.015,0,5.041,2.336,.935,wine,tin)
 top(g,0,2.368,.116,5.244,1.334,0x923b55,tin)
 lip(g,0,2.306,.797,5.296,.071,1.459,wine,tin)
 row(7,.706,(x,j)=>{
    const c=j===0?0x9e4846:j<4?0x6e6864:j===6?0x336288:0x496d43
    skin(g,x,.056,.487,.674,1.37,c,tin)
    skin(g,x,1.458,.488,.666,.398,tint(c,.845),tin)
    level(g,105,()=>{
       skin(g,x,1.948,.497,.67,.257,0xe0ceac,tin)
       skin(g,x,1.993,.512,.339,.146,c,tin)
       lip(g,x,1.577,.541,.331,.098,.085,0x322d34,tin)
       skin(g,x,1.161,.528,.208,.149,0xaaa28d,tin)
       skin(g,x-.248,.815,.528,.056,.196,0x352c2d,tin)
    })
 })
}
function logStep(g){
 const bark=0x7d5334
 level(g,184,()=>{
    turn(g,0,0,0,[[0,.207],[.102,.181],[.384,.168],[.427,.181]],8,bark,wood)
    g.cyl(0,.425,0,.179,.172,.021,0xc49f6d,8,wood)
 })
 level(g,84,()=>{
    for(let i=0;i<6;i++)g.frame(0,0,TAU*i/6,()=>skin(g,0,.053,.178,.038,.337,i%2?0x573828:0x9a714b,wood))
    g.cyl(.031,.447,-.016,.091,.094,.005,0xb48851,8,wood)
 })
}
function stumpWalk(ctx,g){
 // Outside the side path. Leave openings at both ends of the bench.
 const x=-159.518,z=-976.349
 g.frame(x,z,.041,()=>{
   pad(ctx,g,0,0,9.174,4.487,0xae957b,.119)
   furnish(ctx,g,'bench',1.346,1.328,PI,.119)
   for(const side of duo){
      const n=side>0?9:14
      row(n,.439,(u,j)=>{
         const X=u+(side>0?-.707:0)
         ctx.repeat('tree stump',logStep,g,X,.022,side*(2.34+.132*sin(X*2.1)),.066*j,.832+g.rand()*.361)
      })
   }
   rocks(ctx,g,4.971,-1.134,.414,1.011,.034,true)
   ctx.spray(g,['sedge','daisy','oats'],5.306,-.043,1.261,1.844,12,.918)
   furnish(ctx,g,'lamp',-4.018,1.473,0,.119,.859)
   pad(ctx,g,-3.873,2.693,1.477,1.288,0xa9896d,.113)
 })
}
function frontLane(ctx,g){
 // The recycling point, one lamp and two poster frames on the west end
 // wall are visible together in the photograph of building four.
 pad(ctx,g,-207.721,-1001.43,8.482,25.33,0xb3a08a,.099)
 pad(ctx,g,-211.583,-1002.345,1.682,27.432,0xb7a993,.105,8)
 ctx.repeat('recycling cabinet',locker,g,-207.714,.105,-995.787,Q)
 ctx.clear(g,-207.714,-995.787,1.962,5.18,true,true,true)
 furnish(ctx,g,'lamp',-207.731,-999.992,0,.103,1.039)
 furnish(ctx,g,'notice',-207.633,-1003.426,Q,.103)
 furnish(ctx,g,'notice',-207.655,-1007.052,Q,.103)
 furnish(ctx,g,'park',-205.504,-999.812,Q,.103,5)
 trail(ctx,g,[[-207.94,-990.733],[-208.095,-984.412],[-210.22,-976.312]],2.482,0xbcaa91,.103,15,true)
 trail(ctx,g,[[-207.66,-1013.991],[-210.698,-1019.144],[-212.89,-1019.066]],3.317,0xb5a089,.103)
 beds(ctx,g,-205.498,-1006.732,6.15,1.289,Q,2)
 // Thicker planting at the road junction and an interruption around the
 // electrical box, where the pavement turns towards the low west wing.
 verge(ctx,g,-205.861,-991.412,Q,.918,2,true)
 thicket(ctx,g,[[-205.884,-990.601,1.18],[-205.711,-984.538,1.36],[-207.181,-979.835,.972]],1)
 ribbon(ctx,g,[[-206.88,-988.462],[ -206.866,-983.663],[ -207.88,-980.816]],3)
 furnish(ctx,g,'lamp',-208.124,-981.342,0,.04,.963)
 furnish(ctx,g,'bench',-204.019,-984.124,Q,.112)
 pad(ctx,g,-204.03,-984.124,1.438,4.337,0xb09e86,.103)
 stones(ctx,g,[-206.49,-982.38],[-202.631,-982.38],1.211,.783)
 grass(ctx,g,-197.362,-984.451,8.713,10.327,.021,0x92a650)
 // One larger tree behind the cabinet leaves the sign visible from the road.
 trees(ctx,g,[-205.73,-996.31,9.78,'ginkgo',2],[-209.88,-1009.27,11.41,'plane',1])
 copses(ctx,g,[-200.376,-986.13,13.43,-.37,2],[-211.05,-984.34,8.79,1.63,1],[-203.613,-977.547,9.508,.318,0])
 sweep(ctx,g,-206.712,-994.862,12.74,29.504,-.041,false,true)
 ctx.clear(g,-212.161,-1001.76,1.902,27.662,false,true)
}
function four(ctx,g){
 frontLane(ctx,g)
 // The path just in front of the corner bends around a tiny garden. Use
 // the two measured bends as its limits; the planted centre stays off it.
 trail(ctx,g,[[-191.237,-973.334],[-188.774,-977.694],[-187.041,-979.176]],1.846,0xaa9e89,.105)
 trail(ctx,g,[[-161.463,-976.821],[-155.577,-979.313]],2.115,0xb69c7d,.108)
 trail(ctx,g,[[-144.283,-973.091],[-142.541,-980.234],[-141.89,-984.069]],1.778,0xbda88d,.108)
 stones(ctx,g,[-174.293,-974.09],[-174.971,-985.645],1.276,.983)
 grass(ctx,g,-148.175,-978.971,7.073,6.314,-.115)
 grass(ctx,g,-181.042,-978.972,6.442,8.492,.023,0x90a349)
 stumpWalk(ctx,g)
 thicket(ctx,g,[[-185.043,-977.147,.883],[-183.182,-981.612,1.17],[-180.31,-984.107,1.211],[-177.811,-984.37,.787]],2,.983)
 ribbon(ctx,g,[[-181.694,-982.498],[-178.92,-983.363],[-176.812,-983.389]],4)
 verge(ctx,g,-153.471,-984.601,.438,.911,6)
 rocks(ctx,g,-168.419,-981.272,-1.714,1.311,.028,true)
 ctx.spray(g,['oats','blue','sedge'],-167.021,-980.71,1.406,1.747,13,1.112)
 border(ctx,g,921,-1,6,6,-3)
 border(ctx,g,921,-1,7,10,0)
 border(ctx,g,921,1,9,10,-4)
 trail(ctx,g,[[-138.824,-1013.167],[-132.749,-1013.144]],2.459)
 trail(ctx,g,[[-138.719,-1013.279],[-141.411,-1013.256]],2.439)
 trail(ctx,g,[[-128.563,-1013.416],[-131.995,-1013.294]],2.387)
 trail(ctx,g,[[-132.17,-980.24],[-133.263,-973.459]],1.82)
 trail(ctx,g,[[-108.938,-983.638],[-108.89,-984.921]],1.496)
 grass(ctx,g,-148.628,-988.039,13.08,3.338,.016,0x93a94d)
 corner(ctx,g,-137.025,-987.988,.027,.921,2)
 corner(ctx,g,-141.022,-979.029,PI,.873,5)
 grass(ctx,g,-115.997,-990.721,17.43,6.41,.025,0x8c9f48)
 stones(ctx,g,[-120.498,-993.718],[-120.241,-986.464],1.349,.999)
 beds(ctx,g,-138.104,-1004.454,10.618,1.262,Q,3)
 trail(ctx,g,[[-135.978,-1013.68],[-135.896,-1001.369],[-136.175,-984.123]],2.17,0xb09e82,.105)
 furnish(ctx,g,'lamp',-134.049,-995.738,0,.023,.935)
 furnish(ctx,g,'lamp',-154.137,-986.561,0,.038,.926)
 furnish(ctx,g,'bench',-137.73,-994.968,-Q,.109)
 pad(ctx,g,-137.861,-994.968,1.207,3.629,0xad967a,.105)
 // Leave the two entrances under the trees visible from the diagonal.
 copses(ctx,g,[-190.813,-986.385,11.966,.16,3],[-193.113,-977.115,8.171,-.754,5],
   [-182.172,-981.624,6.52,1.365,5],[-164.198,-986.859,12.836,.195,0],
   [-171.758,-980.849,8.623,-1.539,1],[-148.747,-988.017,8.14,.526,5],
   [-138.781,-980.363,11.153,.029,4],[-127.314,-991.054,13.935,-.529,2],
   [-114.075,-991.174,7.62,.416,5],[-101.962,-990.62,13.21,-.302,1],
   [-88.12,-989.318,10.07,1.119,3])
 trees(ctx,g,[-162.91,-979.621,6.471,'cypress',2],[-154.482,-975.611,7.357,'apple',0],
    [-137.188,-990.567,8.267,'ginkgo',1],[-128.947,-1001.653,9.518,'cypress',1],
    [-129.412,-1005.159,7.214,'cypress'],[-137.902,-1009.791,12.437,'poplar',2])
 sweep(ctx,g,-168.117,-982.676,73.66,19.483,.011)
 sweep(ctx,g,-118.978,-990.558,35.547,12.453)
 sweep(ctx,g,-134.892,-1005.486,12.09,22.93,0,false,true)
}
// The photograph shows a single broad opening with flat shoulders spanning
// the road between buildings 1 and 2. There is no solid wall across it.
function southernGate(ctx,g){
 const x=-215.359,z=-959.234
 g.frame(x,z,-.029,()=>{
    const c=0xcabc9f,w=11.804
    archBoard(g,w,1.394,2.822,3.984,1.458,true,0xd8c9af)
    for(const s of duo){
       const offset=s*7.694+1.002,depth=3.621+s*2.004
       slab(g,offset,3.921,0,depth,1.964,2.824,0xd8c9af,stone)
       post(g,s*6.022,.103,0,.737,4.041,2.819,c,stone)
       slab(g,s*6.022,.042,0,.844,.711,2.967,0x8d7765,stone)
       lip(g,offset,3.912,1.471,depth-.037,.146,.188,ivory)
       slab(g,s*6.022,3.788,0,.97,.243,3.01,0xe1ccb2,stone)
       level(g,146,()=>{
          for(const a of duo)slab(g,s*6.11,0,a*1.32,.976,3.775,.522,0xab947b,stone)
          for(let j=1;j<6;j++)skin(g,s*6.003,j*.641,1.593,.968,.043,0x7b6a58,stone)
       })
       glint(ctx,g,s*6.108,3.322,1.783,.603)
       ironRail(g,offset+.17*s,0,depth-.614,0,.127,2.47,0x365c56)
       ironRail(g,s*5.221,-2.827,3.416,-Q,.117,2.497,0x365557)
       pad(ctx,g,offset,.015,depth+.321,8.61,0xb4a48c,.116)
       pad(ctx,g,s*5.177,.015,1.424,10.344,0x967e6c,.096)
    }
    slab(g,2.004,5.826,0,19.113,.199,3.194,0xebdfc9,stone)
    top(g,2.004,6.031,0,18.643,2.749,0x908675,tin)
    for(const s of duo){
       skin(g,2.004,5.693,s*1.443,18.813,.098,0x8c7861,stone)
       level(g,105,()=>row(17,1.087,t=>skin(g,t+2.004,5.822,s*1.612,.04,.202,0xb9a485,stone)))
    }
    level(g,146,()=>{
       // One sliding leaf and castors remain folded behind each pier.
       for(const s of duo)g.frame(s*4.758,-2.221,0,()=>{
          for(let k=0;k<4;k++)g.frame(0,k*.531,0,()=>{
             for(const side of duo)g.beam([side*.219,.46,0],[-side*.219,1.71,.548],.022,0x506260,5,tin)
             post(g,0,.192,0,.078,1.843,.086,0x335251,tin)
             g.cyl(0,.123,0,.123,.127,.169,0x35363a,6,tin)
          })
       })
    })
 })
 // A bed of marigolds and a tall lilac next to the entrance. Keep the
 // through-road open, even though the photo shows a temporary planter.
 trail(ctx,g,[[-208.164,-962.716],[-210.175,-970.589],[-210.281,-977.492]],2.817,0xb5a18a,.105,15,true)
 trail(ctx,g,[[-206.567,-972.696],[-203.536,-972.664]],2.541)
 trail(ctx,g,[[-221.021,-961.823],[-220.577,-968.196],[-222.686,-971.166]],1.891)
 trail(ctx,g,[[-221.977,-969.779],[-223.97,-969.709]],1.761)
 const bed=[-208.209,-952.257]
 g.frame(...bed,0,()=>{
   g.cyl(0,.013,0,1.845,1.754,.29,0xb29e7c,24,stone)
   g.cyl(0,.297,0,1.616,1.607,.028,0x785b48,20,wood)
   level(g,105,()=>{
     for(let i=0;i<40;i++)g.frame(0,0,i*TAU/40,()=>{
       post(g,0,.117,1.742,.156,.363,.066,0xe1d9be,wood)
       g.tri([-.076,.479,1.775],[.076,.479,1.775],[0,.571,1.775],0xe1d9be,wood)
     })
   })
   ctx.spray(g,'marigold',0,0,1.43,1.48,27,1.23,.31)
   ctx.spray(g,'coral',0,0,1.075,1.133,16,1.397,.412)
   ctx.put(g,'lilac',0,0,1.081,.525)
   ctx.spray(g,'blush',0,0,.585,.544,7,1.103,.971)
   ctx.clear(g,0,0,3.763,3.763,true,true,true)
 })
 furnish(ctx,g,'lamp',-206.527,-955.964,0,.112,.92)
 furnish(ctx,g,'notice',-208.091,-969.259,Q,.11)
 furnish(ctx,g,'park',-206.017,-964.48,Q,.119,4)
 pad(ctx,g,-206.036,-966.396,2.975,7.827,0xac9e88,.107)
 corner(ctx,g,-204.862,-950.299,-.014,1.012,6)
 copses(ctx,g,[-202.74,-948.03,11.31,.207,1],[-194.613,-944.239,13.725,.274,2],
   [-218.634,-940.18,11.086,1.36,4],[-228.47,-942.683,8.312,-.234,3])
 trees(ctx,g,[-211.302,-964.593,9.627,'scholar'],[-222.017,-947.472,10.321,'ginkgo',2],
    [-207.122,-943.392,5.279,'apple',2],[-201.42,-950.02,6.702,'apple',1])
 sweep(ctx,g,-212.614,-954.803,19.88,19.924,.063,false,true)
 sweep(ctx,g,-213.818,-939.253,14.826,14.48,.01)
 ribbon(ctx,g,[[-220.03,-939.071,.845],[-219.314,-943.341,1.119],[-219.436,-946.273,.918]],2)
 thicket(ctx,g,[[-225.526,-933.011,1.142],[-222.082,-934.183,.763],[-221.858,-937.623,.929]],1)
 ribbon(ctx,g,[[-209.011,-944.097,.976],[-207.993,-939.121,1.144],[-205.71,-937.007,.776]],3,.54)
 border(ctx,g,972,-1,4,5,-3)
 border(ctx,g,971,-1,3,3,1)
 cross(ctx,g,-215.196,-936.428,6.918,2.788,-.029,8)
}
export function pilot(ctx){
 plot(ctx,-171,-984,9104,four)
 plot(ctx,-213,-960,9101,southernGate)
}
