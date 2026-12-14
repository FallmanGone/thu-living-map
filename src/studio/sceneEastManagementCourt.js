// 176 • Entry square, bicycle aprons and a covered route to the lawn.
import {
  atelier,PI,Q,TAU,BOTH,row,k,sin,cos,round,M,skin,top,soil,paving,kerbstones,gutter,rack,bed,trees,
  signpost
} from './sceneEastKit.js'
import {fenceRail} from './sceneEastLanterns.js'
const flagsGrey=0xa9a398,flagsLight=0xbfb7a8,pavingShade=0x968b82,pebble=0xd6c9b4,
 rail=0x78726c,bronze=0x74655b,slateRock=0x656361,ashGrey=0x928880,
 bay=-27.408

function grill(g){
 const w=2.116
 top(g,0,0,0,w,w,0x4c4b46,k.metal)
 for(const s of BOTH){
    top(g,s*(w*.5-.042),.013,0,.074,w,rail,k.metal)
    top(g,0,.014,s*(w*.5-.042),w,.071,rail,k.metal)
 }
 M(g,()=>{
    row(15,.127,x=>top(g,x,.009,0,.043,w-.048,0x77746a,k.metal))
    row(4,.439,z=>top(g,0,.012,z,w-.11,.031,0x868173,k.metal))
    top(g,0,.023,0,.644,.642,soil,k.stone)
    for(let i=0;i<3;i++){
       const a=TAU*i/3+.318
       g.beam([1.164*cos(a),.009,1.164*sin(a)],[.078*cos(a),3.143,.078*sin(a)],.064,0x845435,5,k.wood)
    }
    g.cyl(0,2.99,0,.213,.219,.093,0x5e4d41,8,k.metal)
 })
}
function youngTrees(ctx,g,sites){
 for(const [x,z,h,s=1,j=0] of sites){
    ctx.stock.put('sem-grid',grill,g,x,.171,z,j*.172,s)
    ctx.garden.grove(g,x,z,j===1?'ginkgo':'scholar',h,j%2,.188)
 }
}
function entryCourt(ctx,g){
 const t=ctx.garden
 const fore=[[-79.914,-80.011],[-2.014,-68.227],[14.957,-68.411],[14.969,-50.925],
    [12.259,-50.914],[12.252,-59.565],[-67.062,-59.561],[-67.102,-51.073],[-79.838,-51.091]]
 ctx.clear(g,-32.93,-65.471,94.176,13.221,true,true)
 ctx.clear(g,-64.127,-73.227,34.414,10.572,true)
 paving(g,fore,.142,flagsGrey)
 // The pale walk in the centre has a second grid and a deep bronze
 // strip leading the eye towards the brass letters above its doors.
 ctx.walk(g,bay,-66.691,18.793,14.37,.151,flagsLight)
 for(const s of BOTH){
    const x=bay+s*9.241
    top(g,x,.162,-65.471,.263,11.48,0x8e887d)
    g.frame(x+s*.287,-64.019,Q*s,()=>{
       fenceRail(g,0,.172,0,8.293,rail,.914,5)
       M(g,()=>row(5,1.651,u=>skin(g,u,.286,-.064,1.589,.517,0x797766,k.dark)))
    })
    gutter(g,bay+s*8.834,-64.399,12,Q,.167)
    const u=bay+13.163*s,w=6.414,d=s>0?8.389:10.036
    bed(ctx,g,u,-60.093-d*.5,d,w,-Q,6,1.069,.252)
    t.flowering(g,u,-59.978-d*.88,w-.513,1.552,.274,s>0?2:3,.926,2)
    t.hedge(g,'fern',u+s*1.837,-61.694,1.383,.431,.263)
    t.stone(g,u+s*1.118,-60.647,.831,.222,.275,0)
 }
 M(g,()=>{
    row(10,1.762,u=>top(g,bay+u,.163,-66.429,.055,13.626,ashGrey,k.metal))
    row(7,1.968,v=>top(g,bay,.168,-66.176+v,18.403,.061,ashGrey,k.metal))
    row(19,1.601,u=>top(g,-61.48+u,.157,-66.518,.041,13.581,0x8d877f))
    row(8,1.627,v=>top(g,-61.381,.159,-66.365+v,30.822,.047,0x8d877f))
 })
 trees(ctx,g,[[-14.978,-64.717,8.621,'ginkgo',0,.877,.27],
    [-41.744,-64.517,7.193,'apple',0,.959,.26],
    [-62.611,-65.683,10.39,'plane',1,.993,.276],
    [-71.846,-66.442,11.736,'scholar',0,1.277,.296]])
 bed(ctx,g,-60.471,-65.886,11.834,4.428,.027,0,1.143)
 bed(ctx,g,-71.563,-66.421,11.832,3.745,.927,4,1.283)
 bed(ctx,g,-.949,-61.066,13.481,1.742,0,1,.935)
 // An open side and a low rail to the west of the left bank.
 t.seat(g,-65.161,-68.949,PI,.163)
 t.seat(g,-61.669,-68.955,PI,.161)
 t.seat(g,-44.982,-66.138,Q,.164)
 t.pot(g,-56.279,-63.276,0,.171)
 t.pot(g,-15.489,-69.034,PI,.167)
 t.pole(g,-48.834,-70.281,.161,1.181)
 t.pole(g,-9.766,-66.044,.171,1.139)
 t.stops(g,-65.161,-75.245,4,.17,1.91,.178)
 t.stops(g,-1.841,-66.652,4,.017,2.122,.166)
 t.bank(g,[-54.821,-64.237],[-65.674,-64.471],.167,.432,2,.885)
 t.bank(g,[-14.879,-69.288],[-5.269,-68.738],.18,.162,0,.545)
 t.bowl(g,-38.143,-61.486,'rose',1.229,.327)
 t.bowl(g,-16.751,-61.331,'coral',1.322,.329)
 signpost(g,-51.482,-68.862,PI,['李华楼','建华楼','廖凯原楼'],1.131,.147)
}
function frontWalk(ctx,g){
 const t=ctx.garden
 ctx.clear(g,43.006,-51.079,62.383,40.051,true,true)
 // A curve cut into the square makes room for the grass. Keep the
 // two wide paving runs separate either side of the line of new trees.
 const edge=[[15.003,-68.991],[22.476,-69.181],[34.897,-68.481],[39.148,-66.619],[42.824,-64.384],
    [47.528,-62.996],[52.838,-62.498],[60.413,-62.386],[66.296,-63.366],[72.361,-65.518],[74.139,-65.92]]
 const court=[...edge,[74.221,-39.568],[34.319,-39.543],[34.348,-29.276],[17.193,-29.276],[17.213,-30.732],[12.28,-30.815],[12.328,-50.98],[14.967,-51.068]]
 paving(g,court,.141,0xb0aaa1)
 for(let j=2;j<edge.length-1;j++)kerbstones(g,edge[j],edge[j+1],.158,.161,0xc7bba8)
 // Return the unpaved sweep at the road to the meadow. The surrounding
 // lawn surfaces on the road side support a second cluster of small trees.
 const layer=g.layer
 g.layer='ground'
 g.cap([[...edge.slice(3),[74.139,-67.138],[39.112,-67.313]]],.101,0x9fa957,k.grass)
 g.layer=layer
 ctx.walk(g,25.816,-15.114,17.31,33.213,.152,flagsGrey)
 ctx.walk(g,7.912,1.54,34.626,10.402,.134,flagsGrey)
 ctx.walk(g,18.414,6.544,12.273,3.415,.121,flagsGrey)
 ctx.walk(g,28.75,30.631,11.558,60.814,.141,flagsGrey)
 ctx.walk(g,24.465,3.679,6.112,10.621,.158,flagsLight)
 ctx.walk(g,23.777,59.161,7.71,6.92,.145,flagsLight)
 M(g,()=>{
    for(const [x,v,w,d] of [[31.632,-54.688,31.13,14.863],[59.278,-51.514,25.913,16.985],[25.819,-24.524,14.258,26.834]]){
       const m=round(w/2.571),n=round(d/2.46)
       row(n,d/n,z=>top(g,x,.161,v+z,w,.054,ashGrey))
       row(m,w/m,u=>top(g,x+u,.163,v,.052,d,ashGrey))
    }
    row(3,18.441,u=>top(g,37.681+u,.164,-50.496,.278,20.332,flagsLight))
 })
 // The lane under the upper floors is continuous in plan.
 g.cap([[[23.781,-69.067],[29.186,-69.068],[28.732,-11.81],[28.527,2.971],[23.672,2.986]]],.163,0xb8ab99,k.stone)
 for(const x of [23.818,28.654])top(g,x,.171,-33.294,.119,68.416,0x8e8270,k.metal)
 gutter(g,26.143,-60.677,9,0,.177)
 gutter(g,26.181,-14.652,9,0,.177)
 youngTrees(ctx,g,[[57.718,-56.416,10.131,.998,0],[42.273,-56.203,8.711,1.022,1],[32.174,-55.924,8.536,1,1],
    [13.737,-64.931,7.663,.921,0],[1.745,-65.418,8.641,1.069,1]])
 bed(ctx,g,47.416,-45.038,10.795,3.177,0,4,1.198)
 bed(ctx,g,29.674,-47.138,4.994,1.987,-Q,5,1.163,.241)
 bed(ctx,g,13.619,-35.834,7.506,1.914,Q,2,1.033)
 bed(ctx,g,31.677,-24.228,12.246,2.327,Q,6,1.14)
 bed(ctx,g,19.24,-18.811,9.814,2.631,Q,0,.943)
 bed(ctx,g,31.207,-.673,8.779,2.327,Q,4,1.061)
 t.seat(g,29.448,-25.741,Q,.158)
 t.seat(g,29.462,-22.171,Q,.158)
 t.seat(g,49.468,-42.618,0,.158)
 t.seat(g,33.491,-59.758,PI,.158)
 t.pot(g,51.448,-42.433,0,.153)
 t.pot(g,20.488,-13.381,Q,.171)
 t.pole(g,7.011,-65.451,.156,1.363)
 t.pole(g,35.779,-59.394,.163,1.271)
 t.pole(g,64.461,-58.619,.153,1.427)
 t.pole(g,29.442,-6.986,.151,1.114)
 t.bank(g,[31.475,-52.191],[53.111,-52.315],.18,.084,2,.554)
 trees(ctx,g,[[45.682,-65.937,10.271,'ginkgo',1,.831,.114],[55.875,-64.621,13.776,'plane',0,1.181,.127],
   [69.441,-65.722,11.423,'scholar',1,1.114,.114],[30.983,-2.011,8.973,'apple',1,.841,.294]])
}
function boundary(ctx,g){
 const t=ctx.garden
 // West apron and the walk between the two buildings.
 ctx.walk(g,-71.426,-31.349,13.229,39.696,.145,flagsGrey)
 ctx.walk(g,-73.812,-7.393,9.853,9.732,.132,flagsLight)
 ctx.walk(g,-24.281,-7.161,82.444,10.64,.141,flagsLight)
 ctx.walk(g,-67.419,-7.887,5.239,10.377,.151,flagsGrey)
 ctx.clear(g,-71.508,-32.471,17.614,61.053,true,true)
 ctx.clear(g,-20.35,-6.52,97.476,10.995,true,true)
 rack(ctx,g,-74.692,-43.137,14,Q,.692,.172)
 rack(ctx,g,-74.754,-18.257,12,Q,.701,.173)
 rack(ctx,g,-57.422,-5.852,13,0,.695,.176)
 rack(ctx,g,-37.714,-5.734,14,0,.677,.167)
 rack(ctx,g,4.366,-6.834,12,0,.673,.166)
 for(const z of [-47.163,-36.117,-23.327,-16.19])bed(ctx,g,-67.149,z,5.989,2.337,Q,4,1.074)
 for(const [x,w,d] of [[-60.971,6.287,3.129],[-43.406,10.459,3.617],[-31.141,9.181,2.87],
    [-12.205,6.847,3.017],[8.531,9.23,2.356]])bed(ctx,g,x,-9.968,w,d,0,x< -10?6:1,1.118)
 t.seat(g,-75.694,-35.865,-Q,.163)
 t.seat(g,-75.713,-26.103,-Q,.162)
 t.seat(g,-46.719,-7.198,0,.156)
 t.seat(g,-21.718,-8.77,0,.156)
 t.pot(g,-74.827,-34.673,-Q,.172)
 t.pot(g,-31.382,-7.704,0,.163)
 t.pole(g,-72.296,-51.871,.163,1.165)
 t.pole(g,-75.497,-32.356,.163,1.086)
 t.pole(g,-69.419,-8.816,.168,1.255)
 t.pole(g,-44.736,-5.117,.153,1.197)
 t.pole(g,-18.771,-5.881,.155,1.144)
 t.pole(g,12.919,-5.683,.162,1.241)
 t.bank(g,[-48.814,-10.119],[-21.372,-9.922],.18,.294,2,.566)
 trees(ctx,g,[[-67.353,-44.641,7.584,'apple',0,.829,.278],[-67.253,-19.349,9.436,'ginkgo',0,.814,.27],
   [-61.047,-9.872,10.517,'ginkgo',1,1.052,.274],[-42.447,-10.22,8.787,'apple',1,.986,.278],
   [-28.611,-9.717,9.548,'scholar',1,.853,.278],[-11.822,-9.679,8.826,'ginkgo',0,.853,.271],
   [9.387,-9.851,9.848,'plane',1,1.14,.293]])
 // Long red wing with narrow drifts under the fins and a short bicycle
 // row on each side of the walk to the inner student entrance.
 ctx.walk(g,70.831,10.133,7.399,99.357,.144,flagsGrey)
 ctx.walk(g,66.391,-26.121,2.203,27.491,.147,flagsGrey)
 ctx.walk(g,50.901,60.291,33.103,1.357,.125,flagsGrey)
 ctx.clear(g,70.931,3.864,7.514,113.291,true,true)
 for(const [x,z,w,s] of [[32.723,9.448,6.943,.987],[32.172,22.364,12.677,1.143],[31.346,49.113,12.654,1.328],
    [68.931,-31.282,8.846,.992],[69.284,-1.614,13.384,1.136],[69.112,11.716,5.956,.949],
    [69.038,27.347,7.012,1.032],[69.117,49.778,11.374,1.158]]){
   bed(ctx,g,x,z,w,2.174,Q,z>25?1:6,s)
 }
 rack(ctx,g,29.711,15.114,8,Q,.687,.169)
 rack(ctx,g,29.143,50.278,13,Q,.693,.174)
 rack(ctx,g,72.659,-4.125,12,Q,.679,.175)
 rack(ctx,g,72.657,39.336,15,Q,.726,.172)
 t.seat(g,30.343,25.464,Q,.161)
 t.seat(g,30.336,22.551,Q,.157)
 t.seat(g,70.861,26.211,-Q,.165)
 t.pole(g,30.438,6.521,.156,1.129)
 t.pole(g,28.911,31.563,.156,1.263)
 t.pole(g,28.746,56.818,.152,1.121)
 t.pole(g,73.488,-26.756,.156,1.112)
 t.pole(g,72.94,10.186,.151,1.194)
 t.pole(g,72.884,32.761,.15,1.11)
 t.pole(g,72.762,56.129,.144,1.24)
 t.pot(g,29.719,28.832,Q,.158)
 t.pot(g,71.755,22.572,-Q,.158)
 t.bowl(g,30.372,30.877,'coral',1.322,.156)
 t.bowl(g,30.296,40.711,'rose',1.324,.16)
 trees(ctx,g,[[31.857,20.277,9.834,'apple',1,.91,.286],[30.814,47.794,11.688,'scholar',1,.992,.288],
   [69.553,-30.841,10.136,'ginkgo',0,.961,.288],[69.434,-4.628,8.62,'apple',0,.891,.288],
   [69.529,12.134,9.39,'ginkgo',1,.921,.28],[69.324,28.778,10.023,'scholar',0,.895,.286],
   [69.285,54.186,10.579,'ginkgo',1,.986,.281]])
}
export function managementCourt(ctx){
 const g=atelier(ctx,176,'176-court')
 entryCourt(ctx,g)
 frontWalk(ctx,g)
 boundary(ctx,g)
 g.emit()
}
