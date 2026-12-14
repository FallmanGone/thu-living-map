// The little garden, the old trees on the narrow verge and the open
// rectangular grove between the guest houses serve different purposes.
import {PI,TAU,Q,BOTH,cos,sin,row,abs,middle,close,box,B,F,turn,steel,STONE,IRON} from './memorialBrick.js'
import {reserve,taper,grated,plaquePost,stoneRun} from './memorialGround.js'
import {edge,paved,pathStones,bench} from './schoolBeds.js'
import {frontX,frontZ} from './memorialJiaDoor.js'

const paver=0xb6a792,base=0xb0a58f,curb=0xb4a28b
function lobby(g,bed){
 const stripes=[[15.588,-29.858],[15.611,3.067],[19.131,2.201],[19.043,-29.784]]
 paved(g,stripes,.143,paver,true)
 edge(g,[18.89,-29.741],[19.003,-1.348],.178,.147,0x988b74)
 for(const s of BOTH){
    // The flower pots stand just beyond the short stone ramps.
    const z=frontZ+s*2.812
    bed.bowl(g,17.606,z,'rose',1.269,.158)
    bed.bowl(g,17.599,z+s*.779,'marigold',.813,.166)
    bed.hedge(g,'privet',16.821,z+s*1.33,1.163,.109,.159)
    bed.hedge(g,'box',16.813,z+s*3.533,1.184,.472,.147)
    grated(g,18.416,frontZ+s*3.286,.166,.639,.286,Q)
    bed.bank(g,[18.294,z+s*1.94],[18.61,z+s*6.946],.169,.068,2,.637)
 }
 for(const [x,z,h,k] of [[17.928,-17.953,7.791,'cypress'],[17.73,-19.943,9.674,'cypress'],[18.127,-3.347,7.834,'ginkgo']]){
    edge(g,[x-.488,z-.452],[x+.488,z-.452],.18,.083)
    edge(g,[x-.488,z+.452],[x+.488,z+.452],.18,.083)
    g.flat(x,.174,z,1.053,.807,0x755e44,0,STONE)
    bed.tree(g,k,x,z,h,z*.844,0,.178)
    bed.hedge(g,'hosta',x-.202,z+.216,1.073,x,.178)
 }
 bed.park(g,17.593,-22.979,7,-Q,.161,.623,278)
 bed.park(g,17.596,-1.462,3,-Q,.167,.634,279)
 bed.post(g,18.066,-26.641,0,.958,.157)
}
function court(g,bed){
 // A paved loop follows four unequal facades. Its inner edge has three
 // notches around the trunks and changes direction at the glazed walk.
 pathStones(g,-14.241,-11.126,43.653,5.376,.141,paver,true)
 pathStones(g,-25.348,-1.804,22.764,4.059,.147,base,true)
 pathStones(g,-5.126,2.76,23.548,4.189,.142,0xc0ad90,true)
 pathStones(g,5.44,-4.126,4.435,17.661,.146,paver,true)
 pathStones(g,-14.446,-.329,4.689,5.99,.149,base,true)
 stoneRun(g,bed,[-36.493,-11.572],[-36.364,-1.607],3.736,.145,paver)
 stoneRun(g,bed,[-50.657,-6.483],[-36.494,-6.582],2.914,.133,paver)
 for(const [A,D] of [
   [[-34.636,-8.487],[3.298,-8.487]],[[3.29,-8.498],[3.263,.703]],
   [[3.269,.694],[-12.102,.684]],[[-12.104,.69],[-12.129,-3.772]],
   [[-12.122,-3.762],[-34.587,-3.786]],[[-34.599,-3.784],[-34.611,-8.474]]
 ])edge(g,A,D,.184,.137,curb)
 for(const [x,z,w,d,p,m] of [
    [-31.836,-6.078,5.366,3.179,0,1.211],[-20.33,-6.331,8.128,3.45,1,.996],
    [-9.427,-5.454,4.678,5.261,3,1.161],[.246,-2.174,5.786,3.169,0,.936]
 ]){
    bed.flowering(g,x,z,w,d,.031,p,m,339+p)
    bed.trail(g,x,z+d*.471,w-.274,0,.044,'coral',.874)
 }
 for(const [x,z,h,k] of [
    [-31.615,-6.483,8.179,'apple'],[-19.674,-6.563,10.671,'scholar'],
    [-10.663,-6.049,11.678,'ginkgo'],[-8.28,-2.166,8.191,'apple'],[.994,-2.766,9.434,'cedar']
 ])bed.tree(g,k,x,z,h,z*.841)
 bed.hedge(g,'yew',-23.934,-6.147,1.446,.379)
 bed.hedge(g,'spiraea',-22.866,-5.883,1.277,.752)
 bed.stone(g,-9.651,-2.174,2.032,1.201,.024,2)
 bed.stone(g,-10.126,-2.769,1.287,1.763,.031,1)
 for(const [x,z,a] of [[-10.121,-9.096,PI],[-24.456,-9.169,PI],[-21.768,-3.069,0],[.186,1.164,0]]){
    bench(g,x,z,a,.158)
    bed.bank(g,[x-1.523,z+.562],[x+1.547,z+.369],.165,.171,0,.743)
 }
 bed.post(g,-33.707,-8.744,0,.799,.163)
 bed.post(g,-12.08,-8.945,0,.854,.155)
 bed.post(g,3.694,.061,0,.753,.156)
 bed.bowl(g,6.241,-6.331,'rose',1.088,.156)
 bed.bowl(g,6.361,-2.554,'blush',1.166,.156)
 for(const [x,z] of [[-12.959,-12.324],[4.139,-11.857],[-30.781,-1.658],[2.741,3.388]])grated(g,x,z,.166)
}
function service(g,bed){
 const north=[[-36.62,-26.52],[-35.968,-24.336],[-11.286,-23.563],[18.189,-23.681],
  [18.54,-30.55],[-15.875,-30.271],[-24.773,-28.197]]
 // A tapered edge keeps the triangular return off the road.
 paved(g,north,.134,base,true)
 bed.park(g,-20.055,-26.802,4,.091,.15,.681,467)
 bed.bowl(g,-14.761,-26.257,'coral',1.126,.154)
 bed.post(g,-13.447,-29.023,0,.885,.148)
 for(const x of [9.214,14.871])bed.bowl(g,x,-25.669,'blush',1.26,.155)
 taper(g,bed,11.226,-29.121,7.214,1.938,{palette:0,mass:.882})
 bed.tree(g,'cedar',9.486,-28.841,9.26,.571,0,.264)
 bed.tree(g,'apple',13.749,-29.233,6.514,1.81,0,.264)
 pathStones(g,-37.312,-19.122,4.892,14.962,.147,0xa59986,true)
 pathStones(g,-35.683,7.816,3.879,17.123,.14,0xaca18f,true)
 bed.park(g,-38.416,-15.948,5,Q,.153,.692,573)
 bed.post(g,-38.81,-22.559,1,.913,.159,.498)
 for(const [x,z,w,d,p] of [[-40.496,-18.298,11.214,1.532,3],[-39.026,6.312,14.157,2.097,0]]){
    g.frame(x,z,Q,()=>bed.flowering(g,0,0,w,d,.063,p,1.291,18))
 }
}
function south(g,bed){
 // The north wall of the southeast wing is almost on the road. Keep
 // the original lane clear at the two landings.
 pathStones(g,26.181,2.669,18.769,1.987,.124,0xa3988b,true)
 pathStones(g,9.534,31.524,20.566,3.316,.139,paver,true)
 pathStones(g,36.483,11.234,3.114,18.69,.137,paver,true)
 pathStones(g,-24.156,16.412,20.466,2.464,.142,base,true)
 pathStones(g,-4.369,11.743,23.262,3.203,.139,base,true)
 stoneRun(g,bed,[8.724,32.882],[8.424,37.636],2.65,.136,paver)
 stoneRun(g,bed,[-1.042,11.567],[-.982,31.063],2.847,.142,paver,1)
 for(const [x,z,w,d,p] of [
    [26.392,20.975,17.794,3.321,0],[-26.477,18.763,15.13,2.537,1],
    [10.562,35.227,3.614,2.968,0],[3.238,35.687,6.527,3.462,2],[-8.181,14.713,9.938,2.263,3]
 ])bed.flowering(g,x,z,w,d,.068,p,1.048)
 for(const [x,z,h,k] of [
    [21.664,21.961,10.97,'plane'],[34.868,21.146,7.652,'ginkgo'],
    [3.293,34.828,8.217,'cypress'],[15.722,35.254,11.627,'scholar'],
    [-9.537,15.583,7.671,'apple'],[-18.587,19.074,8.732,'cedar']
 ])bed.tree(g,k,x,z,h,x*.689)
 bed.post(g,18.204,32.646,0,.981,.161)
 bed.post(g,-2.634,12.623,0,.851,.154)
 bed.post(g,37.637,4.397,0,.932,.157)
 bed.bank(g,[24.241,19.424],[34.976,19.527],.059,.104,1,.902)
}
function guard(g){
 turn(g,0,.012,0,[[0,.114],[.063,.129],[.113,.087],[.684,.074],[.731,.061],[.764,0]],6,0x51453b,IRON)
 for(const y of [.171,.36,.544])g.cyl(0,.031+y,0,.084,.089,.083,0xd3a752,6,IRON)
}
// The campus view shows plane trees, tall ginkgos, column lights and
// short black roadside posts. Keep the group of old trees intact rather
// than paving the entire island in the middle of the two guest houses.
function grove(g,bed){
 const C=0xb1a28e
 paved(g,[[23.274,-15.821],[23.486,-9.426],[31.422,-9.822],[36.339,-12.461],[35.026,-16.151]],.139,C,true)
 stoneRun(g,bed,[33.209,-13.761],[35.961,-19.224],2.089,.133,0xb4a78f)
 for(const [A,B] of [
    [[23.418,-29.964],[23.461,-15.898]],[[23.546,-9.479],[23.534,-1.919]],
    [[23.541,-1.791],[58.123,-1.384]],[[58.368,-1.418],[58.963,-30.676]],
    [[58.951,-30.691],[23.614,-30.498]]
 ])edge(g,A,B,.128,.183,0xa99985,1.712,.164)
 for(const [x,z,h,k] of [
  [26.932,-26.884,8.533,'cypress'],[32.359,-27.079,9.519,'ginkgo'],
  [38.523,-26.295,12.771,'plane'],[48.763,-27.755,13.543,'scholar'],
  [54.077,-27.046,9.892,'ginkgo'],[43.224,-20.817,11.68,'plane'],
  [27.551,-20.164,6.611,'apple'],[48.34,-17.947,8.711,'ginkgo'],
  [54.699,-21.827,10.381,'plane'],[39.833,-11.074,11.98,'scholar'],
  [51.95,-9.853,6.672,'apple'],[53.314,-4.162,5.617,'cedar'],
  [43.134,-5.57,11.866,'ginkgo'],[36.099,-5.331,10.048,'plane'],
  [27.422,-6.291,8.869,'cedar']
 ])bed.tree(g,k,x,z,h,x*.264+z*.161)
 for(const [x,z,w,d,p] of [[27.092,-18.125,5.392,2.226,1],[31.472,-6.249,9.856,2.981,2],[52.569,-25.069,8.29,1.991,3]]){
    bed.flowering(g,x,z,w,d,.043,p,.946,572)
 }
 bed.hedge(g,'box',38.288,-19.273,1.613,.641)
 bed.hedge(g,'yew',39.518,-20.353,2.181,1.668)
 bed.stone(g,38.579,-20.169,1.618,.102,.056,1)
 bed.trail(g,43.684,-19.988,11.776,.992,.038,'daisy',1.13)
 bed.trail(g,48.717,-9.818,12.814,-.889,.049,'grass',1.091)
 bed.post(g,24.215,-20.381,0,1.121,.051)
 bed.post(g,36.588,-29.753,0,1.131,.055)
 bed.post(g,53.753,-3.286,0,1.017,.047)
 bench(g,30.354,-15.681,0,.15)
 bench(g,29.151,-10.032,PI,.157)
 for(const [x,z,N,a] of [[41.193,-29.997,9,-.011],[40.972,-2.103,9,.013],[58.259,-16.433,7,-Q]]){
    g.frame(x,z,a,()=>row(N,3.697,u=>g.stock.place(g,'grove-post',guard,u,.061,0)))
 }
 bed.bank(g,[23.867,-15.573],[34.126,-15.935],.157,.112,2,.986)
}
export function jiaGarden(ctx,g,bed){
 reserve(ctx,g,72,
    (x,z)=>x> -40.474&&x<39.056&&z>= -30.631&&z<(x>19?20.178:x< -3?17.768:34.057)&&(
       x<23.522||z> -2.039||z< -29.711||x<37.62&&z> -20.413&&z< -8.354)
     ||x> -50.412&&x<=-40.47&&abs(z+6.547)<1.731,
    (x,z)=>x> -41.11&&x<39.456&&z> -30.386&&z<(x>19?24.558:x< -3?20.267:37.437)
     ||x>22&&x<59.962&&z> -31.127&&z<.354
     ||x> -50.462&&x<=-41.044&&abs(z+6.547)<2.137,
    (x,z)=>x> -41&&x<59.316&&z> -31.188&&z<34.1)
 lobby(g,bed)
 court(g,bed)
 service(g,bed)
 south(g,bed)
 grove(g,bed)
}
