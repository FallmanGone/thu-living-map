// The former teaching power station at the head of the open channel.
// The gables of the hydraulic halls are absent here. A shallow white
// cornice catches the light above a single row of round-headed apertures.
import {buildings,k,level,row,wall,workshop,slab,skin,bead,top,Q,PI,sides,sidesOf,vary,rainpipe,
        porchLight,nameplate,rail,stairs,flags} from './westlabsKit.js'
import {opening,archPane,ring} from './stacksArches.js'
import {coping,apron,pieces} from './westlabsBricks.js'
import {rollRoof} from './westlabsIron.js'
import {creeper} from './stacksIvy.js'
export const stationSite=buildings[613]
const white=0xeae3cf,pale=0xd9cdb6,whitewash=0xefe7d4,iron=0x433e36,
      floor=.657,foot=.788,spring=3.558,topWall=5.096,parapet=5.569
function aperture(g,x,r,depth=.323,door=false){
 const y=door?floor:1.023,w=2*r,n=14
 const ink=door?0x4e4136:0x463f37,pane=door?0x39484a:0x465863
 const h=spring-y
 // Tall steel windows. The closed doors and roll screen occupy the same
 // deep reveals as the fanlights but have shorter lights at the sides.
 level(g,267,()=>{
    archPane(g,x,y,-depth,spring,r,ink,false,{n,rows:door?3:5,bars:door?4:6,iron:.052,dye:pane})
    ring(g,x,spring,.066,r,.191,.145,whitewash,n,false,k.wall)
    for(const s of sides){
       bead(g,x+(r+.087)*s,y-.026,.006,.184,h+.048,.123,whitewash)
       bead(g,x+(r+.122)*s,spring-.141,.068,.268,.149,.211,pale)
    }
    if(!door)slab(g,x,y-.156,-.049,w+.411,.139,.618,pale)
 })
 level(g,146,()=>{
    ring(g,x,spring,.107,r+.134,.062,.078,pale,n,false,k.stone)
    ring(g,x,spring,.137,r+.182,.081,.123,whitewash,n)
    for(const s of sides){
       const u=x+s*(r+.169)
       bead(g,u,y,.092,.051,h-.094,.105,pale)
       bead(g,u,spring-.071,.104,.37,.083,.229,whitewash)
    }
    if(!door)bead(g,x,y-.214,.047,w+.296,.079,.223,0xb4aba0)
 })
 if(door)level(g,267,()=>{
    skin(g,x,y,-.203,w,2.419,0x63574a,k.wood)
    slab(g,x,y+2.385,-.137,w+.081,.104,.141,ink,k.metal)
    for(const s of sides){
       const X=x+s*.487*r
       skin(g,X,y+.161,-.194,.837*r,.714,0x534236,k.wood)
       skin(g,X,y+.206,-.184,.737*r,.632,0x76604a,k.wood)
       skin(g,X,y+.998,-.198,.831*r,1.211,0x48626c,k.dim)
       bead(g,x+.035*s*r,y,-.174,.061,2.388,.083,iron,k.metal)
       level(g,105,()=>{
          for(const Y of [1.317,1.791])bead(g,X,y+Y,-.159,.858*r,.029,.069,ink,k.metal)
          skin(g,X,y+1.004,-.146,.037,1.182,0x695847,k.metal)
          slab(g,x+.112*s*r,y+1.016,-.098,.051,.382,.063,0xc5a069,k.metal)
          bead(g,x+.113*s*r,y+1.164,-.071,.18,.052,.054,0xd4ae74,k.metal)
       })
    }
    bead(g,x,y,-.067,w,.061,.406,0xbeb09a)
 })
 return {outline:opening(x,y,spring,r,n),depth,far:pane}
}
function ledge(g,w,i){
 // Three flat coats and a darker drip under the last one.
 slab(g,0,4.68,-.054,w+.186,.127,.351,pale)
 slab(g,0,4.8,-.03,w+.411,.123,.542,whitewash)
 slab(g,0,4.913,.012,w+.674,.164,.675,pale)
 bead(g,0,5.061,.029,w+.733,.088,.704,whitewash)
 bead(g,0,5.131,-.113,w+.019,.455,.274,white)
 coping(g,w,parapet,pale,.498,.109)
 const ends=i%2===0?.431:.327
 for(const s of sides){
    const x=s*(w*.5-ends)
    bead(g,x,.779,-.047,.354,3.932,.263,0xddd1bb)
    bead(g,x,4.529,-.031,.461,.157,.326,pale)
    level(g,105,()=>{
       skin(g,x,.846,.093,.216,3.683,whitewash,k.wall)
       for(const y of [1.203,3.624,4.381])bead(g,x,y,.035,.397,.058,.22,whitewash)
    })
 }
}
function walkIn(ctx,g){
 g.threshold(0,.873,1.931,1.744,0,3.534)
 slab(g,0,.094,.692,3.096,floor-.093,1.614,0xaba490,k.stone)
 flags(g,-1.548,1.548,.006,1.541,floor+.003,0xc2b39d,.613,.466)
 stairs(g,0,.114,1.522,3.118,3,(floor-.114)/3,.337,0xb8ad99)
 for(const s of sides){
    const x=s*1.651
    slab(g,x,.067,.756,.237,.715,1.579,0x98927e)
    bead(g,x,.751,.741,.301,.136,1.711,pale)
    g.box(x,.063,1.862,.291,.381,.626,0xafa48f)
    rail(g,x,.286,x,1.501,.804,.804,.805,true)
    rail(g,x,1.501,x,2.494,.809,.117,.801,true)
 }
 porchLight(ctx,g,-1.254,2.977,.021,.777,.253)
 nameplate(g,1.277,1.832,.16,'地质室',.804,.369,0xd4c4a8,0x4d4a38,0x887654)
 level(g,105,()=>{
    slab(g,1.188,1.48,.079,.188,.217,.172,0x786451,k.metal)
    bead(g,1.189,1.539,.171,.072,.076,.023,0xbe9762,k.metal)
 })
}
function spillway(g){
 // The open water polygon stops just short of the centre of the wall.
 // A dark mouth behind two small arches spans that last step.
 g.frame(1.249,0,0,()=>{
    const rim=0x9a9587
    skin(g,0,.009,-.041,3.98,.737,0x393936,k.granite)
    for(const s of sides){
       const x=.917*s
       const arch=(i,d,z)=>[x+d*.784*Math.cos(PI*i/12),.296+d*.396*Math.sin(PI*i/12),z]
       for(let j=0;j<12;j++){
          const A=arch(j,1,.718),B=arch(j+1,1,.718)
          g.quad(A,arch(j,1.23,.718),arch(j+1,1.23,.718),B,vary(g,rim,.112),k.stone)
          g.quad(A,B,arch(j+1,1,0),arch(j,1,0),0x594e45,k.granite)
       }
       level(g,105,()=>row(7,.213,u=>skin(g,u,.046,.078,.036,.581,0x666358,k.metal),x))
       slab(g,x,.604,.176,1.684,.16,.442,rim)
       slab(g,s*1.889,-.069,.403,.371,.844,.953,rim,k.granite)
       bead(g,s*1.89,.69,.398,.492,.135,1.026,pale)
       g.box(s*2.036,.069,1.409,.419,.563,1.482,0x928a7d,-.161*s,k.granite)
       g.box(s*2.04,.589,1.416,.49,.128,1.511,0xbab399,-.161*s,k.stone)
    }
    slab(g,0,.017,.371,.297,.609,.827,rim)
    slab(g,0,.741,.198,3.916,.084,.912,pale)
 })
}
function walls(ctx,g,w,side){
 const cuts=[],gaps=[]
 if(side===2)walkIn(ctx,g)
 const n=side%2===0?7:2
 row(n,n===2?2.668:2.357,(x,j)=>{
    const door=side===2&&j===3,r=door?.801:side%2?.841:.762
    cuts.push(aperture(g,x,r,door?.397:.341,door))
    if(door)gaps.push([x,1.911])
 })
 if(side===0){
    spillway(g)
    gaps.push([1.249,3.958])
 }
 wall(g,w,topWall,.448,cuts,white,k.wall)
 pieces(g,w,gaps,span=>apron(g,span,foot,0x918c80,1.531))
 ledge(g,w,side)
 if(side%2){
    rainpipe(g,-2.632,.142,.344,4.797,0,0x9f9784)
    level(g,146,()=>{
       skin(g,0,2.128,.016,.656,.788,0xcfc1ab,k.stone)
       skin(g,0,2.154,.021,.602,.733,0xe4d5bd,k.wall)
    })
 }else{
    rainpipe(g,8.026,.137,.389,4.798,0,0x928a7b)
    if(side===2)rainpipe(g,-8.033,.124,.389,4.78,0,0x938b7c)
 }
}
function roof(g){
 slab(g,0,4.902,0,17.342,.252,6.578,0x877f73,k.slate)
 rollRoof(g,-8.416,8.439,-3.012,3.028,5.159,0x938d7c,.953)
 const x=5.112,z=-1.613
 slab(g,x,5.162,z,1.853,.213,1.57,0x78695a)
 slab(g,x,5.371,z,1.944,.095,1.685,0xb1a488,k.metal)
 level(g,105,()=>{
    for(const u of [-.691,0,.691])bead(g,x+u,5.469,z,.041,.051,1.563,0x877762,k.metal)
    for(const u of [-6.951,-5.017,-2.917]){
       top(g,u,5.187,-2.321,1.531,1.191,0x83836f,k.granite)
       top(g,u,5.196,-2.499,1.324,.907,0x77796a,k.granite)
    }
 })
 for(const u of [-6.892,-5.713]){
    slab(g,u,5.178,-2.094,.718,.226,.71,0x66594b,k.granite)
    slab(g,u,5.397,-2.094,.558,.31,.531,0x8c8375,k.wall)
    slab(g,u,5.695,-2.095,.728,.104,.697,0xcfc3ad)
    level(g,146,()=>skin(g,u,5.445,-1.819,.389,.139,0x433d37,k.metal))
 }
}
function ivy(ctx){
 const {runner,frame,emit}=creeper(ctx,'White arches over the canal',stationSite,89442)
 frame(0,3.317,0,()=>{
    runner([[-3.678,.272,.165],[-3.419,1.668,.447],[-3.626,3.539,.653],[-4.047,4.128,.816],[-5.774,4.496,.617],[-7.712,4.692,.622],[-8.564,4.236,.261]],1,.178,.219)
    runner([[-3.582,2.175,.271],[-3.461,2.996,.651],[-3.049,4.411,.463],[-1.759,4.477,.511],[-.987,3.673,.111]],.849,.181,.221)
    runner([[-5.929,4.411,.319],[-5.698,3.684,.521],[-6.007,2.604,.466],[-5.749,1.659,.117]],.918,.161,.244)
    runner([[5.757,.256,.339],[5.968,1.719,.421],[5.647,2.674,.748],[6.142,3.612,.437],[5.741,4.259,.759],[4.733,4.578,.641],[3.216,4.514,.57],[2.441,4.333,.054]],1.027,.154,.217)
    runner([[5.625,2.881,.439],[5.041,3.661,.348],[4.085,3.646,.177],[3.746,2.929,.092]],.868,.177,.164)
    runner([[5.859,4.133,.463],[7.007,4.589,.751],[8.383,4.578,.739],[8.339,3.117,.539],[7.822,1.079,.091]],1.122,.156,.229)
 })
 frame(-8.69,0,Q,()=>{
    runner([[-2.673,.323,.314],[-2.524,2.851,.69],[-2.051,4.443,.921],[.151,4.596,.774],[1.549,4.627,.624],[3.312,4.553,.434]],1.081,.166,.216)
    runner([[.221,4.459,.623],[-.137,2.654,.426],[.353,1.36,.096]],.937,.164,.189)
 })
 frame(0,-3.32,PI,()=>{
    for(const s of sides){
       runner([[5.744*s,.313,.336],[5.912*s,1.706,.514],[5.668*s,3.012,.446],[6.037*s,4.203,.691],[7.835*s,4.753,.703],[8.627*s,4.197,.326]],1.11,.171,.228)
       runner([[5.935*s,3.861,.533],[5.114*s,4.492,.729],[3.383*s,4.638,.521],[1.473*s,4.412,.461],[.143*s,4.466,.094]],1.038,.177,.214)
       runner([[3.537*s,4.613,.43],[3.456*s,3.498,.461],[3.774*s,2.516,.301],[3.266*s,1.96,.151]],.931,.191,.204)
    }
 })
 frame(8.689,0,-Q,()=>{
    runner([[2.973,.411,.241],[2.521,2.837,.787],[2.753,4.239,.746],[.244,4.473,.788],[-1.412,4.684,.363],[-2.807,4.271,.051]],.921,.166,.214)
    runner([[.235,4.541,.612],[-.112,3.27,.653],[-.357,1.716,.302],[.354,.847,.042]],.871,.164,.207)
 })
 emit()
}
export function hydro(ctx){
 const g=workshop(ctx,'Retired hydraulic station',stationSite)
 sidesOf(g,stationSite.rings[0],(w,side)=>walls(ctx,g,w,side))
 roof(g)
 g.emit()
 ivy(ctx)
}
