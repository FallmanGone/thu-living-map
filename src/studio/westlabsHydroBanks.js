// Canal walls and a narrow promenade in the shade, north of the old
// demonstration station. The existing water outline ends at the culverts.
import {k,level,workshop,reserve,flags,kerb,rail,bench,standard,dressTree,row,slab,sides,skin,
        top,bead,along,vary,Q,ceil,turn,crest,plantingRock,walk} from './westlabsKit.js'
import {stationSite} from './westlabsHydro.js'
import {winding} from './westlabsWalk.js'
const grey=0xbeb39d,pale=0xd7cbb8,sand=0xc1af92
const reeds=['meadow','oats','iris','lawn','hosta'],under=['ground','lawn','hosta','iris'],
      shrubs=['box','privet','yew','spiraea']

function lotusPost(g){
 level(g,267,()=>{
    slab(g,0,0,0,.257,.173,.266,0xa69985)
    slab(g,0,.151,0,.208,.804,.216,grey)
    slab(g,0,.932,0,.258,.064,.257,pale)
    crest(g,0,.989,0,.248,.073,.251,.14,.147,pale)
 })
 level(g,146,()=>{
    turn(g,0,1.053,0,[[0,.081],[.034,.114],[.132,.069],[.171,.027],[.174,.011]],7,pale,k.stone)
    for(const s of sides){
       skin(g,0,.272,s*.112,.119,.569,0xcdbfa7,k.stone)
       skin(g,0,.306,s*.118,.081,.498,0xb1a591,k.stone)
    }
 })
}
function baluster(g){
 level(g,184,()=>{
    for(const s of sides){
       const p=[0,.299,0],q=[s*.212,.516,0]
       g.beam(p,q,.051,pale,4,k.stone)
       g.beam(q,[s*.132,.619,0],.061,grey,4,k.stone)
       g.beam([s*.132,.619,0],[0,.559,0],.044,pale,4,k.stone)
    }
    g.cyl(0,.381,0,.067,.072,.312,grey,5,k.stone)
 })
}
function wall(ctx,g,a,b,decor=false){
 const y=.194
 along(g,...a,...b,w=>{
    slab(g,0,-.091,0,w+.022,.221,.297,0x978c77,k.granite)
    slab(g,0,.113,0,w+.043,.112,.353,grey)
    const n=ceil(w/2.121),pitch=w/n
    row(n+1,pitch,x=>ctx.put(g,'Lotus pier',lotusPost,x,y,0))
    for(const [h,d,tone] of [[.23,.126,0xb8ac99],[.654,.127,grey],[.801,.181,pale]])bead(g,0,y+h,0,w,d*.766,d,tone)
    row(n,pitch,x=>{
       slab(g,x,y+.212,0,.116,.604,.111,grey)
       for(const s of sides){
          const u=x+s*pitch*.249
          if(decor)ctx.put(g,'Balustrade openwork',baluster,u,y,0)
          else level(g,184,()=>bead(g,u,y+.226,0,.083,.501,.077,pale))
       }
    })
    level(g,146,()=>row(n*2,pitch*.5,u=>top(g,u,y+.03,0,pitch*.5-.025,.341,vary(g,pale,.107))))
 })
}
function canal(ctx,g){
 const {trail,clump,at,posy}=ctx.beds
 const west=[[-4.027,-51.391],[-3.878,-42.296],[-3.289,-21.084],[-3.475,-6.152],[-3.512,-5.218]]
 const east=[[1.412,-51.485],[1.184,-39.317],[.78,-28.147],[.422,-15.141],[.363,-6.537],[.957,-4.866]]
 for(let i=1;i<east.length;i++)wall(ctx,g,east[i-1],east[i],i>1)
 for(let i=1;i<west.length;i++)wall(ctx,g,west[i-1],west[i],i>1)
 winding(g,[[2.969,-51.318],[2.83,-44.782],[2.374,-36.278],[2.176,-29.258],[1.761,-20.417],
    [1.682,-12.304],[1.826,-7.248],[2.974,-5.308],[8.45,-5.128],[9.931,-3.123]],1.95,.138,sand,true,.762)
 winding(g,[[2.161,-32.842],[5.223,-33.068],[8.763,-34.989],[14.221,-36.641],[19.946,-38.653],[25.67,-39.61]],1.427,.132,0xb7a689,true,.598,.106)
 flags(g,-8.413,-3.289,-5.624,-3.317,.139,sand,.867,.541)
 flags(g,.949,9.084,-5.563,-3.289,.132,grey,.807,.529)
 flags(g,-4.944,-3.659,-20.754,-5.618,.126,sand,.834,.576,-5.739,-3.677)
 walk(g,-11.593,-5.127,-4.363,-4.973,1.673,.115,grey)
 // The north courtyard has an iron rail. The first pair of shorter
 // sandstone panels picks up the last post, and the path bends inland.
 trail(g,reeds,.583,[[-3.896,-49.893,.756],[-3.411,-43.128,.943],[-3.173,-32.562,.816],[-3.052,-22.665,.777]],.273)
 trail(g,reeds,.629,[[.874,-49.389,.871],[.531,-41.832,.969],[.192,-34.075,.874],[.043,-28.163,.917],[.177,-18.171,.756]],.438)
 trail(g,shrubs,.821,[[-5.087,-49.337,.667],[-5.167,-44.002,1.012],[-4.964,-39.66,.843],[-4.407,-34.752,1.016],[-4.673,-27.042,.738]],.556)
 trail(g,under,.491,[[-5.906,-40.736,.913],[-5.341,-33.279,1.082],[-6.023,-27.541,.753],[-6.064,-19.046,.963],[-6.179,-15.195,.827],[-6.781,-7.53,.931]],.937)
 trail(g,shrubs,.872,[[-6.56,-20.547,.837],[-6.342,-16.178,1.197],[-7.401,-12.649,.939],[-9.34,-10.399,.793]],.593)
 trail(g,under,.616,[[4.145,-47.475,.971],[4.077,-42.619,.748],[3.798,-36.724,.966],[3.919,-34.613,.744]],.576)
 trail(g,shrubs,.969,[[3.735,-30.934,.817],[4.426,-26.433,1.121],[3.573,-20.964,.931],[4.533,-16.245,1.191],[3.799,-12.376,.873]],.923)
 trail(g,under,.542,[[3.576,-31.411,.841],[3.245,-25.719,.816],[3.041,-19.741,1.111],[3.245,-14.701,.893],[3.047,-10.331,.824]],.517)
 trail(g,shrubs,.939,[[5.353,-8.763,.723],[7.069,-8.296,.989],[9.451,-6.934,.79],[10.581,-4.809,.712]],.553)
 trail(g,under,.577,[[5.012,-8.139,.838],[7.154,-7.644,.892],[9.51,-6.529,.946],[10.88,-3.166,.792]],.515)
 const trees=[
    [-5.899,-45.798,10.782,'ginkgo',.829],[-5.364,-40.479,8.337,'cypress',.857],
    [-5.136,-34.437,10.432,'willow',.983],[-5.68,-27.654,8.271,'apple',.798],
    [-5.546,-24.464,11.035,'plane',.769],[-6.974,-17.928,9.711,'scholar',.928],
    [-9.195,-9.186,7.997,'cypress',.882],[-7.781,-7.728,4.951,'apple',.821],
    [5.868,-45.322,9.041,'cypress',.969],[9.803,-42.82,6.334,'apple',.792],
    [5.227,-38.663,10.768,'plane',1.012],[12.836,-37.849,6.471,'apple',.917],
    [21.318,-35.022,9.981,'scholar',.814],[19.008,-32.61,10.673,'ginkgo',.913],
    [14.65,-33.558,6.839,'cypress',.727],[6.007,-29.981,9.772,'willow',1.021],
    [5.153,-25.457,8.616,'cypress',.845],[5.788,-19.928,11.092,'plane',.915],
    [5.917,-17.034,5.197,'apple',.764],[10.931,-7.893,10.736,'cedar',1.063],
    [9.264,-8.019,7.062,'cypress',.761]]
 for(const t of trees)dressTree(ctx,g,...t)
 for(const [x,z,r] of [[-5.264,-42.261,.761],[-6.064,-32.702,.694],[-5.665,-24.617,.829],[-6.561,-18.076,.771],
    [-7.13,-12.046,.864],[-8.103,-7.291,.823],[4.186,-42.211,.874],[5.712,-35.149,.838],[13.74,-34.822,.693],
    [19.957,-37.718,.792],[4.178,-28.456,.817],[3.814,-23.149,.826],[4.328,-17.052,.769],[8.426,-7.267,.832]]){
    plantingRock(g,x,z,.86*r,.052)
    posy(g,x+.353,z-.489,.87*r,z< -22)
 }
 standard(ctx,g,-7.449,-14.693,.064,3.592,.49)
 standard(ctx,g,3.718,-33.687,.107,3.861,.442)
 standard(ctx,g,4.631,-6.254,.053,3.443,.442)
 bench(ctx,g,2.851,-14.361,Q,.138,true)
 bench(ctx,g,4.153,-5.893,-.13,.131)
 ctx.leaves.scatter(g,1.927,-41.441,2.416,-32.114,.763,53,.164)
 ctx.leaves.scatter(g,1.435,-17.603,2.016,-10.147,.714,44,.17)
 ctx.leaves.scatter(g,-8.213,-4.089,-4.822,-5.103,.641,39,.158)
}
function steps(ctx,g){
 const {clump,trail,posy}=ctx.beds
 flags(g,-10.707,9.389,4.812,6.801,.143,grey,.858,.556)
 flags(g,-2.424,2.426,3.289,4.827,.133,sand,.722,.429)
 flags(g,-10.699,-9.168,-5.194,5.549,.136,grey,.816,.541)
 flags(g,9.079,10.67,-3.723,3.528,.128,grey,.727,.637,8.894,10.277)
 winding(g,[[9.836,.462],[9.73,3.655],[8.435,5.411],[6.521,5.793]],1.35,.152,sand,true,.473)
 walk(g,-13.556,5.882,-10.147,5.871,1.951,.116,grey)
 for(const s of sides){
    kerb(g,s*2.393,4.794,s*8.806,4.794,.061,.152,.139,pale)
    trail(g,shrubs,.771,[[s*2.869,4.177,.703],[s*4.013,4.055,.903],[s*5.818,4.097,.809],[s*7.986,4.193,.673]],.353)
    trail(g,under,.449,[[s*2.416,4.53,.776],[s*4.556,4.464,.811],[s*6.197,4.446,.837],[s*8.353,4.296,.673]],.29)
    posy(g,s*3.068,4.427,.653,s>0)
    posy(g,s*6.716,4.164,.728,s<0)
 }
 // A tall, narrow planting either side calls attention to the scale of
 // the arches without closing the front as the automated row once did.
 for(const t of [[-11.132,1.284,8.072,'cypress',.826],[-11.095,3.721,7.181,'apple',.726],
    [7.918,4.051,7.827,'cypress',.667],[10.644,-2.143,8.312,'ginkgo',.812]])dressTree(ctx,g,...t)
 trail(g,shrubs,.783,[[-11.17,-3.517,.673],[-11.483,-.417,.976],[-11.754,2.976,.782],[-11.086,4.327,.722]],.381)
 trail(g,under,.468,[[-10.999,-2.827,.591],[-11.041,.67,.812],[-11.147,3.16,.941],[-11.469,4.826,.677]],.459)
 trail(g,under,.497,[[8.933,-3.174,.741],[8.958,.897,.689],[8.902,3.918,.783]],.102)
 standard(ctx,g,-8.881,4.478,.133,3.432,.416)
 ctx.leaves.scatter(g,-7.681,5.467,-1.187,6.452,.571,35,.168)
 ctx.leaves.scatter(g,2.497,5.456,8.698,5.831,.593,29,.168)
}
export function hydroBanks(ctx){
 // The eastward cut follows the agreed boundary with the sediment hall.
 reserve(ctx,stationSite,-13.59,25.917,-51.472,6.804,(x,z,p)=>
    x> (z< -22.256? -8.337+(z+22.256)*.0222:-13.652+.209*Math.max(0,3.211-z))-p&&
    x<10.29-z*.422+p&&(z> -36.411||x<4.419+.366*(z+50.822)||x>14.938&&z> -42.774))
 reserve(ctx,stationSite,-11.861,10.114,6.281,41.061,(x,z,p)=>
    x> -11.852-p&&x<Math.min(10.27-z*.422,3.281-(z-24.69)*.866)+p)
 const g=workshop(ctx,'Upstream and downstream walks',stationSite)
 canal(ctx,g)
 steps(ctx,g)
 g.emit()
}
