// Gardens on the two sides of Jinchunyuan's west building are narrow:
// an old service lane on the south and the path to the river in front.
import {PI,Q,k,lab,row,M,L,square,margin,trees,parking,bed,lamp,lane} from './lifeKit.js'
const gravel=0xb3a58f,stem=0x4b504e
function cup(g){
 g.cyl(0,0,0,.144,.138,.486,stem,8,k.metal)
 g.cyl(0,.485,0,.076,.062,2.84,stem,8,k.metal)
 g.cyl(0,3.163,0,.119,.449,.229,0xece6cd,11,k.lamp)
 g.cyl(0,3.394,0,.464,.473,.097,stem,11,k.metal)
 M(g,()=>g.cyl(0,3.116,0,.089,.157,.136,stem,10,k.metal))
}
function shade(ctx,g,x,z){
 ctx.stock.put('west-cup',cup,g,x,.148,z)
 lamp(ctx,g,x,3.489,z,.453)
}
function rose(ctx,g,x,z){
 const t=ctx.garden,y=.214
 margin(ctx,g,x,z,5.183,4.547,.035,.91,3,{y,rocks:false})
 for(const [u,v,h] of [[-1.044,-.682,2.367],[.184,.346,2.651],[1.194,-.214,1.851]]){
    t.hedge(g,'privet',x+u,z+v,h,.71,y+.161)
    row(4,PI*.5,a=>{
      const X=x+u+.517*Math.cos(a),Z=z+v+.526*Math.sin(a)
      t.hedge(g,'blush',X,Z,h*.62,a,y+.786)
      t.hedge(g,'rose',X+.26,Z-.171,h*.451,-a,y+.79)
    })
 }
}
function east(ctx,g){
 ctx.sight(g,28.172,2.076,16.664,26.667)
 square(ctx,g,24.738,.587,8.866,32.558,.126,0xb5ab9b)
 lane(ctx,g,[22.821,.341],[31.957,.694],7.839,.154,0xbeb3a2,1.537)
 lane(ctx,g,[25.671,9.418],[28.113,16.869],3.639,.14,gravel)
 lane(ctx,g,[26.861,-8.438],[34.51,-10.41],3.227,.145,gravel)
 square(ctx,g,23.923,16.188,7.222,5.066,.139,0xbbaf99)
 rose(ctx,g,24.796,8.551)
 margin(ctx,g,23.762,-10.585,8.263,3.398,Q,.946,4)
 shade(ctx,g,23.937,5.471)
 shade(ctx,g,23.906,-5.174)
 shade(ctx,g,26.982,13.552)
 ctx.garden.seat(g,26.472,-6.517,0,.159)
 ctx.garden.pot(g,23.946,-6.638,0,.149)
 // A low kerb parallel to the path catches the sunlight between two
 // willow trees. The strip narrows beside the bridge to the east bank.
 for(const [x,z,w,a] of [[33.783,6.341,11.896,Q+.22],[37.296,-6.526,9.683,Q+.25],[41.643,-16.734,7.951,Q+.49]]){
    margin(ctx,g,x,z,w,2.576,a,.727,4,{trim:.118,rocks:true})
 }
 trees(ctx,g,[[32.426,12.592,10.387,'willow',2,.813],[36.234,-5.887,10.717,'willow',1,.881],
   [40.694,-15.911,13.44,'willow',0,.873],[27.651,-12.122,8.401,'ginkgo',1,.641],
   [28.914,-5.465,5.105,'apple',2,.532],[24.994,13.423,6.386,'apple',1,.547]])
 parking(ctx,g,21.672,13.141,6,Q,{space:.634,y:.159})
}
function north(ctx,g){
 lane(ctx,g,[-23.613,-19.181],[25.63,-19.357],4.291,.133,gravel)
 lane(ctx,g,[24.272,-19.586],[27.687,-14.427],4.591,.137,gravel)
 lane(ctx,g,[-19.741,-19.119],[-19.816,-37.514],3.912,.138,gravel)
 lane(ctx,g,[17.332,-18.965],[21.149,-34.953],2.563,.147,gravel)
 // A screen of trees between the lecture hall and Ligong Building,
 // with a gap along the former service drive.
 for(const [x,z,L,theme] of [[-10.126,-31.632,11.841,4],[4.833,-31.614,13.626,1],[28.64,-22.366,8.889,3]]){
    margin(ctx,g,x,z,L,5.917,PI,.967,theme)
 }
 parking(ctx,g,-4.109,-23.056,23,0,{space:.683,y:.163})
 margin(ctx,g,10.196,-22.863,8.177,2.591,0,.852,3)
 shade(ctx,g,-14.012,-20.693)
 shade(ctx,g,14.916,-20.752)
 ctx.garden.seat(g,12.282,-24.699,PI,.135)
 trees(ctx,g,[[-13.584,-30.19,12.118,'plane',2,.837],[-5.252,-31.416,13.762,'ginkgo',0,1.02],
   [3.442,-31.083,10.686,'scholar',2,.814],[12.326,-30.866,7.926,'apple',1,.919],
   [26.133,-23.883,11.671,'scholar',1,.689],[31.357,-22.713,11.914,'ginkgo',0,.718],
   [-16.241,-24.844,9.674,'apple',1,.721],[-26.844,-26.398,12.758,'plane',1,.821]])
}
export function jinchunGarden(ctx){
 const g=lab(ctx,374,'garden')
 east(ctx,g)
 north(ctx,g)
 square(ctx,g,-20.796,-.455,1.769,34.383,.129,0xa49988)
 g.frame(0,15.957,0,()=>{
   for(const x of [-14.018,0,14.051]){
      bed(ctx,g,x,0,11.027,.887,0,5,.836,.219,.147)
      ctx.garden.fence(g,x,0,11.114,.016,1.357,.19,'privet')
   }
 })
 lane(ctx,g,[20.464,16.673],[23.767,17.067],2.611,.143,gravel)
 square(ctx,g,8.207,16.248,19.927,1.034,.126,0xb8a082)
 // Keep the original lane and the bend at the west end unobstructed.
 for(const [x,z] of [[-28.487,-11.791],[-27.619,4.917],[-27.611,13.667]]){
    trees(ctx,g,[[x,z,10.616+g.rand()*2.623,'scholar',1,.979]])
 }
 g.emit()
}
