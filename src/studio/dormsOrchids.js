// The two canteens sit in the narrow gaps between the apartment slabs.
// Their west approaches look alike, but the paths meet the main avenue
// at entirely different points and the jade entrance has a marked bend.
import {craft,level,turn,rule,duo,stone,tin,paving,wood} from './dormsKit.js'
import {racks,aisle,lantern,walk,drift,shadeTree} from './dormsPaths.js'
const gray=0xb9ac99,pale=0xd6c1a0,soil=0x8f7459
function pot(g){
 level(g,184,()=>{
    turn(g,0,.02,0,[[0,.287],[.076,.334],[.137,.296],[.703,.441],[.711,.483],[.789,.483],[.793,.386]],9,0x906749,wood)
    g.cyl(0,.726,0,.382,.392,.036,soil,9,stone)
 })
 level(g,84,()=>{
    g.cyl(0,.311,0,.362,.372,.062,0xb3976b,9,tin)
    g.cyl(0,.622,0,.426,.429,.061,0xb3976b,9,tin)
 })
}
function plantingPot(ctx,g,x,z,h=.115,variant=1){
 ctx.modules.repeat('canteen-pot',pot,g,x,h,z)
 const shade=variant===1?['rose','white','rose']:['marigold','white','apricot']
 const {cluster}=ctx.garden
 cluster(g,['box','ivy'],x,z,.357,.386,4,.816,h+.664)
 cluster(g,shade,x,z,.482,.446,4,.748,h+.941)
}
function nearDoor(ctx,g,jade){
 const {lamp:park,clear,pad,rock,cluster,bin}=ctx.garden
 pad(g,2.639,5.458,11.64,3.657,0xb7aa94,.122,paving,true,true)
 clear(g,-.886,11.977,27.192,25.144,true,true,false)
 clear(g,1.348,23.826,29.466,10.522,true,true,false)
 for(const s of duo)plantingPot(ctx,g,2.633+s*4.891,2.287,.728,s)
 // A low border of liriope, the pair of pale boulders in front of Zhilan
 // and a tall forked tree at the outer edge of the glazed stair.
 drift(ctx,g,-5.337,3.587,4.626,4.323,1.147,jade?1:3)
 cluster(g,['sedge','lawn','iris','oats'],-6.563,4.559,4.981,4.643,37,1.341)
 drift(ctx,g,10.821,4.123,4.339,5.811,1.016,jade?3:1)
 if(jade){
    shadeTree(ctx,g,-9.656,4.044,11.088,'scholar',1)
    shadeTree(ctx,g,-10.168,8.157,8.182,'apple',1)
    shadeTree(ctx,g,20.311,-5.724,7.721,'plane')
    rock(g,-8.003,5.766,1.483)
    rock(g,10.284,6.239,1.91,.053,true)
    park(g,-4.959,7.367,.724)
    bin(g,-3.599,5.784,-.312)
 }else{
    shadeTree(ctx,g,-9.33,4.832,14.116,'plane',2)
    shadeTree(ctx,g,-11.662,1.399,11.047,'ginkgo',1)
    rock(g,9.173,4.667,2.282,.106,true,-.209)
    rock(g,10.632,4.924,1.656,.063,false,.723)
    cluster(g,['sedge','grass','fern'],10.361,6.043,4.311,3.729,17,1.253)
    lantern(ctx,g,-4.216,6.559)
    bin(g,-4.977,5.321,-.516)
 }
}
function lipGarden(ctx,g,A,B,s,wide,hue){
 const {border,hedge,curb}=ctx.garden
 rule(g,A,B,L=>{
    curb(g,0,0,L+.176,.212,.237,0xc2b39b)
    hedge(g,0,1.047*s,L-.274,wide?1.221:.997,wide?'yew':'privet')
    border(g,0,.468*s,L-.025,hue,wide?1.127:.972)
 })
}
function jadeGarden(ctx,g){
 const {stand,display,seat,lamp:park,rock,pad}=ctx.garden
 const A=[5.597,6.233],B=[-10.443,30.338]
 walk(ctx,g,A,B,4.015,0xb7a58e,.113)
 walk(ctx,g,[-6.677,24.673],[8.169,29.919],2.913,gray,.111)
 walk(ctx,g,[-.385,14.943],[16.171,20.893],2.645,gray,.105)
 walk(ctx,g,[17.53,7.547],[22.148,10.82],2.629,gray,.101)
 walk(ctx,g,[-15.112,12.071],[-8.774,11.303],2.016,gray,.096)
 walk(ctx,g,[-9.679,11.675],[-5.906,6.394],1.998,gray,.095)
 walk(ctx,g,[-6.746,6.931],[-2.419,6.749],2.081,gray,.097)
 lipGarden(ctx,g,[7.505,7.846],[2.636,14.813],-1,true,3)
 lipGarden(ctx,g,[.496,19.386],[-3.166,24.173],-1,false,1)
 lipGarden(ctx,g,[1.626,7.91],[-4.623,17.162],1,false,1)
 drift(ctx,g,-7.862,14.834,5.526,7.012,1.289,0)
 drift(ctx,g,-12.773,20.313,9.496,6.261,1.372,3)
 drift(ctx,g,-17.626,27.238,8.051,5.297,1.516,1)
 drift(ctx,g,10.651,11.538,6.759,5.671,1.282,3)
 drift(ctx,g,13.883,16.972,6.544,3.412,1.151,1)
 stand(g,[[-9.391,14.484,12.371,'ginkgo'],[-14.753,17.746,14.464,'scholar',1],
   [-18.716,20.373,11.829,'plane',2],[-13.582,21.681,8.722,'apple',2],
   [-20.949,28.69,14.185,'scholar'],[-16.659,27.143,10.26,'ginkgo',1],
   [12.382,8.844,7.47,'scholar',1],[14.067,13.452,8.823,'ginkgo',2],
   [10.343,13.97,5.683,'apple',1],[4.77,23.394,9.598,'apple'],
   [10.412,23.698,10.884,'scholar',2]])
 racks(ctx,g,-12.968,7.674,7,-1.553,true)
 aisle(ctx,g,16.629,6.812,11,-.942)
 racks(ctx,g,16.629,6.812,11,-.942,false)
 display(g,-9.214,21.527,-.967)
 seat(g,-7.013,18.49,-.913)
 seat(g,3.527,22.522,.545)
 rock(g,7.116,22.859,1.92,.084,true)
 park(g,-1.222,20.668,.745)
 park(g,8.797,9.036,.813)
 lantern(ctx,g,-11.999,27.67)
 lantern(ctx,g,3.567,25.193)
 drift(ctx,g,7.117,23.106,5.913,3.622,1.242,2)
 pad(g,-16.51,11.619,5.612,10.017,0xa99881,.099,paving,true,true)
 racks(ctx,g,-17.486,11.832,8,1.542,false)
}

function orchidGarden(ctx,g){
 const {stand,display,seat,lamp:park,rock,cluster,pad}=ctx.garden
 walk(ctx,g,[2.581,5.217],[2.883,29.146],4.126,0xb7a790,.111)
 walk(ctx,g,[-18.774,15.614],[2.391,14.292],2.782,gray,.104)
 walk(ctx,g,[3.643,19.211],[18.638,20.146],2.864,0xb0a08a,.106)
 walk(ctx,g,[17.877,5.716],[24.689,10.671],2.538,gray,.097)
 lipGarden(ctx,g,[.173,7.523],[.319,12.784],1,false,1)
 lipGarden(ctx,g,[.44,16.013],[.505,25.968],1,true,3)
 lipGarden(ctx,g,[5.188,7.614],[5.217,17.636],-1,false,3)
 // Low approach planting keeps the three gold letters clear at eye level.
 cluster(g,['grass','sedge','iris','fern'],-1.781,9.724,2.712,5.938,18,1.097)
 cluster(g,['grass','sedge','lawn'],7.097,10.503,2.688,7.337,21,1.044)
 drift(ctx,g,-8.507,8.181,6.796,5.714,1.328,3)
 drift(ctx,g,-9.998,20.293,9.734,6.568,1.37,0)
 drift(ctx,g,-13.721,25.35,8.36,5.33,1.638,1)
 drift(ctx,g,11.868,14.836,8.359,3.92,1.512,1)
 drift(ctx,g,8.697,24.48,6.692,6.037,1.319,2)
 stand(g,[[-13.213,8.428,11.612,'scholar'],[-17.728,10.959,14.091,'ginkgo',1],
          [-7.839,18.772,13.396,'plane',1],[-13.442,22.733,12.951,'scholar',2],
          [-16.687,25.651,9.991,'apple'],[-3.969,23.418,8.896,'apple',2],
          [11.561,9.221,9.66,'apple',1],[14.597,13.671,12.893,'scholar'],
          [9.673,15.055,8.107,'ginkgo'],[9.43,23.497,10.119,'apple',2]])
 pad(g,-11.543,13.537,9.49,3.331,0xad9f8d,.048)
 pad(g,-7.559,28.408,10.388,3.273,0xad9f8d,.046)
 racks(ctx,g,-11.543,12.227,9,-.069,true)
 racks(ctx,g,-7.559,27.436,10,.063,false)
 aisle(ctx,g,17.006,5.046,10,-.924)
 racks(ctx,g,17.006,5.046,10,-.924,true)
 rock(g,-9.187,21.982,1.846,.082,true)
 seat(g,-5.812,16.969,-.024)
 seat(g,9.991,17.412,.191)
 display(g,-4.718,12.345,-.427)
 park(g,-.465,14.172,.853)
 lantern(ctx,g,6.824,8.887)
 lantern(ctx,g,5.569,22.13)
 lantern(ctx,g,-1.631,25.489)
}

// The little door on the long southern wall is reached from the through
// path between halls. No loading platform crosses the mapped path itself.
function rear(ctx,g,jade){
 const {pad,hedge,border,lamp:park,seat}=ctx.garden
 const x=jade?10.793:17.902,z=jade?14.387:12.558,d=jade?3.814:8.881
 pad(g,x,z+d*.5,6.071,d,pale,.096)
 // The raised kitchen landings are on the diagonal end, beyond the
 // mapped service lanes. Turn at the corner to reach the lane ends.
 const turn=jade?[45.329,10.96]:[47.577,13.73]
 walk(ctx,g,jade?[35.081,-3.252]:[34.721,-.946],turn,jade?3.188:3.853,gray,.084)
 pad(g,...turn,3.166,3.127,gray,.076)
 walk(ctx,g,turn,jade?[46.631,18.872]:[49.468,21.032],3.188,gray,.092)
 for(const side of duo){
    if(!jade){
       lantern(ctx,g,x+side*3.573,z+2.27,.115,.81)
       hedge(g,x+side*10.553,z+2.157,11.596,1.07,'privet')
       border(g,x+side*10.5,z+2.832,10.946,side<0?2:1,.881)
    }else border(g,x+side*6.728,z+1.577,5.421,0,1.079)
 }
 if(jade){
    shadeTree(ctx,g,-1.317,12.249,11.168,'scholar',2)
    shadeTree(ctx,g,-6.836,13.731,10.912,'apple',1)
    shadeTree(ctx,g,26.217,12.664,11.54,'ginkgo',1)
    shadeTree(ctx,g,38.744,15.286,12.117,'scholar',2)
    pad(g,32.761,15.276,10.723,6.443,0xad9f8d,.049)
    pad(g,41.243,11.901,9.122,2.334,gray,.055)
    racks(ctx,g,32.746,12.033,11,.026,false)
    drift(ctx,g,22.764,13.952,5.631,3.524,1.331,0)
    park(g,-10.814,13.638)
 }else{
    shadeTree(ctx,g,-7.129,17.337,12.915,'scholar',2)
    shadeTree(ctx,g,-1.088,17.432,9.257,'apple',2)
    shadeTree(ctx,g,27.392,17.867,11.746,'cedar',1)
    shadeTree(ctx,g,35.766,16.556,14.215,'scholar')
    drift(ctx,g,-3.748,17.051,6.311,4.017,1.131,1)
    drift(ctx,g,30.069,17.844,7.649,3.966,1.166,0)
    park(g,-10.424,16.973)
    seat(g,22.667,17.834,.041)
 }
}
export function orchids(ctx){
 for(const id of [654,655]){
    const g=craft(ctx,id,'orchid-'+id),r=g.b.rings[0],jade=id===655
    rule(g,r[0],r[1],()=>{
       nearDoor(ctx,g,jade)
       if(jade)jadeGarden(ctx,g)
       else orchidGarden(ctx,g)
    })
    rear(ctx,g,jade)
    g.emit()
 }
}
