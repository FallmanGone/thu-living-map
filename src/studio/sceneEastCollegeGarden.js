// The east lawn lies between the library and the covered gates. From the
// street the shadow of the middle avenue tree crosses the centre panel.
import {
  atelier,PI,Q,TAU,BOTH,row,k,sin,cos,tint,vary,M,slab,top,area,ring,lamp,iron,soil,kerbstones,
  pathStones,gutter,tuft,rack,bed,trees,turn
} from './sceneEastKit.js'
import {X,B,F,C,A,jet,greyStone,limestone,bronze} from './sceneEastCollegeKit.js'
const sand=0xc5b598,shade=0x9a8f7f,stone=0xc6bcab,cut=0x859c55,grey=0xa79981
function frontLawn(ctx,g){
 const t=ctx.garden,w=18.611,d=17.302,x=30.613
 ctx.walk(g,30.591,C,27.556,F-B+.085,.133,sand)
 ctx.walk(g,19.112,C,4.456,19.421,.142,stone,Q*2)
 pathStones(g,19.152,C,4.073,8.693,.152,stone,true)
 slab(g,x,.076,C,w,.095,d,cut,k.grass)
 top(g,x,.18,C,w-.133,d-.119,cut,k.grass)
 // Traces of mowing and fallen blossom stay below the level of the
 // edging. Avoid a second layer of turf sprites over the college lawn.
 M(g,()=>{
    row(8,w/8,(u,i)=>top(g,x+u,.185,C,w/8-.011,d-.171,tint(cut,i%2?.977:1.024),k.grass))
    for(let i=0;i<491;i++){
       const u=(g.rand()-.5)*(w-.326),v=(g.rand()-.5)*(d-.368),s=.016+.053*g.rand()
       const tone=g.rand()>.921?0xcbbc73:vary(g,0x708744,.184)
       g.flat(x+u,.196,C+v,s*1.94,s,tone,6.283*g.rand(),k.grass)
    }
 })
 t.bank(g,[31.389,6.584],[36.899,6.935],.211,.023,0,.733)
 t.bank(g,[25.923,3.961],[30.101,4.094],.209,.344,1,.608)
 // A thin sandstone seam runs round all four sides of the clipped lawn.
 ring(g,area(x,C,w,d),span=>kerbstones(g,[-span*.5,0],[span*.5,0],.192,.138,limestone))
 for(const s of BOTH){
    const z=C+s*11.864,Y=.233
    bed(ctx,g,20.997,z,7.518,1.416,0,s>0?1:3,.98,Y)
    bed(ctx,g,33.691,z,8.499,1.473,0,s>0?6:2,.887,Y)
    bed(ctx,g,18.257,C+s*7.121,6.061,1.561,Q,4,.789,.254)
    bed(ctx,g,42.901,C+s*5.398,6.775,1.431,Q,6,1.126,.214)
    bed(ctx,g,42.684,C+s*1.462,1.826,1.832,0,0,.716,.218)
    for(const u of [23.891,32.83,37.274]){
       const a=(s+1)*Q+.221
       t.hedge(g,'yew',u,z,1.196,a,Y)
       t.hedge(g,'rose',u-.631,z-s*.308,1.501,a,Y)
    }
    t.bowl(g,19.412,C+s*3.578,s>0?'daisy':'rose',1.076,.148)
    gutter(g,20.477,C+s*6.513,4,Q,.168)
    for(const X of [21.548,31.273,37.618])smallLamp(ctx,g,X,C+s*11.016,.14)
    t.bank(g,[21.891,z-s*.959],[27.972,z-s*.896],.149,.03,0,.731)
    t.bank(g,[33.159,z-s*.861],[37.833,z-s*.884],.149,.07,1,.746)
    for(const u of [26.41,28.774])M(g,()=>top(g,u,.151,z-.951*s,.067,1.927,greyStone,k.walk))
 }
 trees(ctx,g,[
    [33.732,5.588,7.46,'cypress',0,0,.187],[27.747,3.437,4.627,'apple',1,0,.187],
    [21.932,12.503,4.938,'apple',0,0,.234],[33.561,-11.249,5.614,'apple',1,0,.238],
    [18.245,-7.875,4.166,'scholar',0,0,.259],[42.104,-5.143,3.482,'apple',1,0,.244]
 ])
 M(g,()=>{
   for(const [x,z] of [[33.732,5.588],[27.747,3.437]]){
      row(3,TAU/3,a=>g.beam([x+1.175*cos(a),.165,z+1.175*sin(a)],[x,2.167,z],.029,bronze,5,k.wood))
      g.cyl(x,.193,z,.456,.434,.048,soil,10,k.grass)
   }
 })
}
function lampBase(g){
 const iron=0x524c46
 g.cyl(0,0,0,.168,.101,6.652,iron,10,k.metal)
 g.cyl(0,0,0,.258,.194,.743,iron,10,k.metal)
 const A=[[0,6.226,0],[.146,6.663,0],[.521,6.987,0],[1.042,7.144,0],[1.772,7.146,0]]
 for(let i=1;i<A.length;i++)g.beam(A[i-1],A[i],.071,iron,7,k.metal)
 turn(g,1.827,7.108,0,[[-.163,.124],[-.047,.329],[.048,.314],[.099,.139]],9,iron,k.metal,.654)
 g.cyl(1.827,6.978,0,.124,.224,.082,0xffe1a3,7,k.glow)
 M(g,()=>{
   for(const y of [.17,.633,.781,3.044])g.cyl(0,y,0,.227,.223,.036,bronze,8,k.metal)
   g.beam([0,5.717,0],[.506,6.946,0],.043,iron,6,k.metal)
 })
}
function roadLamp(ctx,g,x,z,a=0){
 ctx.stock.put('741-avenue',lampBase,g,x,.091,z,a)
 lamp(ctx,g,x+1.63*cos(a),6.881,z+1.63*sin(a),.766)
}
function gardenLamp(g){
 slab(g,0,0,0,.148,.556,.154,jet,k.metal)
 slab(g,0,.556,0,.156,.126,.162,0xffdfab,k.glow)
 slab(g,0,.682,0,.173,.051,.174,jet,k.metal)
}
function smallLamp(ctx,g,x,z,y=.067){
 ctx.stock.put('741-pathlight',gardenLamp,g,x,y,z)
 lamp(ctx,g,x,y+.674,z,.141)
}
function avenue(ctx,g){
 const t=ctx.garden
 // The two cuts between the great wall and the road are aligned with
 // the actual gate openings. They are not paved across the planting.
 ctx.sight(g,49.713,C,20.427,58.179)
 ctx.walk(g,53.811,.664,3.364,64.897,.131,shade,.008)
 ctx.walk(g,48.732,C,3.05,32.12,.142,stone)
 kerbstones(g,[58.252,33.114],[59.336,-35.456],.151,.171,greyStone)
 for(const s of BOTH){
    const z=C+s*10.972
    ctx.walk(g,49.453,z,19.547,2.851,.151,stone)
    ctx.walk(g,56.484,z,4.68,3.621,.157,sand)
    gutter(g,51.202,z,4,Q,.172)
    bed(ctx,g,45.29,C+s*4.128,7.97,1.551,Q,5,.727,.221)
    t.flowering(g,46.357,C+s*4.209,1.027,2.218,.081,2,.731,s===1?2:1)
    t.pot(g,47.588,z+1.778*s,s*Q,.148,.89)
    t.stops(g,57.597,z,2,Q,2.232,.155)
    for(const u of [45.674,50.88,56.25]){
       smallLamp(ctx,g,u,z+s*1.637,.116)
       if(u!==45.674)smallLamp(ctx,g,u,z-s*1.677,.113)
    }
    t.bank(g,[48.531,z-s*2.537],[48.562,C+s*1.38],.158,.03,1,.629)
    t.bank(g,[53.426,z+s*1.967],[53.496,z+s*5.211],.151,.079,2,.682)
 }
 roadLamp(ctx,g,57.366,-4.084)
 bed(ctx,g,56.904,-19.191,11.965,2.107,Q,6,1.298,.24)
 bed(ctx,g,56.626,19.894,10.817,1.982,Q,4,1.087,.223)
 trees(ctx,g,[
    [56.211,17.144,9.353,'scholar',1,.802,.224],[56.746,-16.517,10.117,'plane',0,.712,.242],
    [56.912,-.231,8.719,'scholar',0,.557],[49.187,20.561,8.836,'apple',1,1.061],
    [56.654,22.779,13.782,'ginkgo',0,.812,.229],[50.614,25.044,6.834,'apple',0,1.035],
    [55.328,-23.182,11.277,'scholar',1,1.018],[46.911,-18.667,7.18,'apple',0,1.412],
    [46.327,-24.013,9.651,'ginkgo',0,1.112],[56.317,-29.274,12.218,'cedar',0,1.283],
    [45.722,29.618,10.983,'ginkgo',1,.834],[56.937,29.778,9.427,'apple',0,.823]
 ])
 for(const s of BOTH){
    const z=s*19.718
    t.driftShrubs(g,42.916,z,10.039,Q,1.527,.052,1)
    t.flowering(g,44.229,z+1.296,2.172,2.356,.059,2,1.266,s+2)
    t.hedge(g,'spiraea',48.315,z-1.555,1.476,s*1.566,.031)
    t.seat(g,52.166,z,s===1?Q:-Q,.075)
 }
}
function service(ctx,g){
 const t=ctx.garden
 // A secondary west door below a tall wall. Two parking bays are
 // pulled off the through cycleway, beside low hedges and street lamps.
 ctx.walk(g,-43.074,.153,3.672,60.482,.129,shade)
 ctx.walk(g,.083,-27.783,82.71,3.11,.111,shade)
 ctx.walk(g,13.074,27.519,7.621,2.589,.118,shade)
 ctx.walk(g,-.13,-33.817,29.268,3.895,.114,greyStone)
 ctx.walk(g,-45.591,0,7.967,4.036,.139,sand)
 ctx.walk(g,-44.729,-7.023,9.634,1.971,.142,shade)
 ctx.walk(g,-44.642,20.143,9.677,1.927,.144,shade)
 ctx.walk(g,-.316,-30.998,91.517,2.258,.127,shade)
 ctx.walk(g,.288,29.689,91.561,2.211,.123,stone)
 for(const s of BOTH){
    const z=s*30.701
    ctx.walk(g,12.849,z,3.282,8.782,.138,sand)
    t.stops(g,12.844,s*32.182,2,0,2.326,.141)
    t.pot(g,14.707,s*29.212,0,.124,.921)
    t.pole(g,16.458,s*30.618,.132,.911)
    bed(ctx,g,-16.128,s*27.471,38.212,1.678,0,s>0?5:6,.916,.251)
    t.driftShrubs(g,31.481,s*27.884,18.137,0,1.366,.024,1)
    t.driftShrubs(g,4.348,s*28.213,9.173,0,1.146,.023,0)
    for(const u of [-36.772,-29.194,-15.173,-7.369,1.772,22.971,36.459])smallLamp(ctx,g,u,s*28.391,.166)
    t.bank(g,[-15.533,s*29.098],[-7.142,s*29.319],.148,.054,2,.795)
    t.bank(g,[19.533,s*30.313],[24.942,s*30.397],.154,.045,0,.784)
 }
 ctx.walk(g,45.617,-31.632,17.471,2.638,.148,shade)
 ctx.walk(g,47.533,30.721,14.528,2.352,.147,sand)
 ctx.walk(g,8.821,31.946,2.554,4.832,.124,stone)
 rack(ctx,g,-17.161,32.059,16,PI,.671,.14,.133)
 rack(ctx,g,-5.526,31.985,9,PI,.696,.138,.203)
 rack(ctx,g,-14.286,-33.534,11,.022,.701,.128,.151)
 rack(ctx,g,-46.485,10.169,12,-Q,.68,.129,.187)
 for(const [x,z,a] of [[-29.14,30.831,PI],[-25.033,30.862,PI],[-41.97,-16.978,Q],[-43.916,24.07,Q]]){
    t.seat(g,x,z,a,.14)
 }
 t.pole(g,-25.832,31.626,.077,1.129)
 t.pole(g,-46.761,2.376,.057,1.042)
 t.pole(g,-32.794,-32.294,.053,.914)
 t.pole(g,-47.384,-27.437,.046,1.177)
 trees(ctx,g,[
   [-47.427,-23.217,11.122,'plane',0,1.271],[-46.728,-16.634,9.525,'apple',1,.962],
   [-47.642,-11.353,13.241,'ginkgo',1,.877],[-48.288,17.257,10.133,'scholar',0,.937],
   [-46.732,24.711,11.424,'cedar',1,1.319],[-42.779,32.269,10.931,'scholar',1,1.083],
   [-38.129,31.793,7.426,'apple',1,.912],[-29.764,32.563,10.042,'ginkgo',1,.784],
   [1.006,32.412,9.373,'scholar',0,.714],[5.207,31.856,6.936,'apple',0,.791],
   [24.486,32.222,10.181,'plane',1,1.043],[31.678,32.014,8.614,'apple',1,.751],
   [37.221,31.937,11.372,'ginkgo',0,.937]
 ])
 tuft(ctx,g,-38.635,28.323,1.204,.077,2)
 tuft(ctx,g,-46.467,-3.792,1.241,Q,1)
 tuft(ctx,g,-33.414,31.749,1.237,.224,0)
 tuft(ctx,g,19.838,27.757,1.11,.044,3)
 for(const s of BOTH){
    t.driftShrubs(g,-47.508,s*27.749,5.17,Q,1.343,.048,1)
    t.flowering(g,21.119,27.778*s,5.622,1.384,.039,1,.977,s+1)
    t.flowering(g,37.341,27.323*s,6.119,1.641,.058,0,1.206,s+3)
 }
}
export function collegeGarden(ctx){
 const g=atelier(ctx,741,'741-garden')
 frontLawn(ctx,g)
 avenue(ctx,g)
 service(ctx,g)
 g.emit()
}
