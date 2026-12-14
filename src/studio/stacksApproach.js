// South approach, from Yifu's return entrances to the two parking strips.
// The gateway is a gap of sky. The old sign and the trees lead the eye
// around the corner before the copper fountain becomes visible.
import {k,sides,PI,Q,H,tau,abs,sin,cos,min,vary,row,level,along,axes,local,slab,bead,skin,block,line,
        face,orb,turn,crest,tree,lamp,clipped,library,workshop,lerp,top} from './stacksKit.js'
import {flags,walk,kerb,edge,plantingRock,standard,bench,bikeRow} from './stacksGarden.js'

const path=0xcabda4

function lantern(g){
 const pole=0x514c3f,burnished=0x8d7050
 turn(g,0,.028,0,[[0,.217],[.107,.227],[.254,.151],[.52,.132],[.586,.101],[3.979,.061],[4.123,.124]],7,pole,k.metal)
 level(g,267,()=>{
    row(4,Q,a=>{
       const X=.497*cos(a),Z=.497*sin(a)
       g.beam([0,3.857,0],[X,4.236,Z],.044,pole,5,k.metal)
       g.cyl(X,4.193,Z,.091,.119,.097,burnished,6,k.metal)
       orb(g,X,4.433,Z,.229,0xffe6bc,k.lamp,7)
    })
    g.cyl(0,3.97,0,.127,.091,.713,pole,7,k.metal)
    orb(g,0,4.859,0,.261,0xffede1,k.lamp,9)
 })
 level(g,105,()=>{
    for(const y of [.271,.552,3.899,4.251])g.cyl(0,y,0,.143,.152,.073,burnished,7,k.metal)
    row(4,Q,a=>{
       const X=.488*cos(a),Z=.488*sin(a)
       g.beam([0,4.182,0],[X,4.197,Z],.028,burnished,5,k.metal)
    })
 })
}
export function readingLamp(ctx,g,x,z,y=.069){
 ctx.put(g,'Five globes by the library',lantern,x,y,z)
 lamp(ctx,g,x,y+4.454,z,.786)
}

function title(ctx,g){
 const {clump,posy,trail}=ctx.beds
 // The south lawn POI is the low name stone. Four slabs of warm grey
 // granite stand just proud of the cut red-brick back.
 g.frame(-34.725,53.835,-.264,()=>{
    slab(g,0,.052,.316,7.076,.146,2.032,0xbfac95)
    flags(g,-3.479,3.479,.651,1.289,.202,0xd6c4a9,1.409,.662)
    crest(g,0,.185,0,6.673,1.816,1.022,6.513,.947,0xb96342,k.brick)
    slab(g,0,1.999,0,6.574,.165,.969,0xb56142,k.brick)
    slab(g,0,.394,.539,6.34,1.442,.171,0xaf9c80)
    level(g,184,()=>{
       row(4,1.58,x=>block(g,x,.42,.589,1.561,1.382,.169,vary(g,0xcebaa2,.031),.018,k.stone,0,true))
       row(27,.241,x=>{
          top(g,x,2.177,0,.229,.982,vary(g,0xb96045,.112),k.brick)
          skin(g,x,1.975,.496,.223,.194,0xc57655,0)
       })
       g.sign('清華大學圖書館',-.056,1.019,.676,5.441,.934,0x705131)
       g.sign('清華大學圖書館',-.066,1.053,.681,5.447,.934,0x9c6938)
    })
    for(const s of sides){
       clump(g,['box','privet','yew'],s*4.823,-.166,1.561,1.056,6,1.074)
       posy(g,s*4.061,.308,.913,s<0)
       plantingRock(g,s*4.947,.543,.566)
       trail(g,['iris','ground','plume'],.488,[[s*3.081,.513,.523],[s*4.682,.833,1.209],[s*6.368,.173,.713]],.369)
    }
    tree(ctx,g,-6.823,-2.557,12.375,'cedar',1.193,1)
    tree(ctx,g,-4.662,-4.746,8.49,'apple',.34)
    tree(ctx,g,7.148,-4.41,10.118,'scholar',1.477)
    tree(ctx,g,4.851,-3.491,6.379,'apple',.981)
    ctx.leaves.scatter(g,-3.361,.764,3.384,.841,.399,31,.231)
 })
}

// Red sandstone stele at the former front door of the Third Courtyard.
// The original is only 1.4 m high. A slight increase in the width of its
// incised letters keeps the short title readable even through the grass.
function relic(ctx,g){
 const rock=0xac6e5d
 g.frame(-112.473,46.701,.031,()=>{
    crest(g,0,.003,0,.574,1.343,.477,.539,.414,rock,k.stone)
    const crown=clipped(0,0,.539,.422,.037)
    g.slab([crown],1.312,.079,rock,k.stone)
    level(g,105,()=>{
       for(let j=0;j<11;j++){
          const x=(j-5)*.048,H=1.397+.018*g.rand()
          g.tri([x-.029,1.373,.187],[x+.03,1.375,.192],[x,H,.051],vary(g,0xbb7d65,.16),k.stone)
       }
       for(const y of [1.043,1.077,1.131])bead(g,0,y,.219,.54,.018,.014,0xd19a81)
       skin(g,.049,1.136,.22,.381,.079,0xba806b,k.stone)
       bead(g,0,1.209,.233,.308,.013,.015,0xcc937b)
       for(const s of sides){
          bead(g,.076*s,1.106,.234,.012,.126,.021,0xd1977b)
          bead(g,.188*s,1.076,.224,.013,.064,.022,0xc18a76)
       }
       for(let j=0;j<14;j++){
          const A=PI*j/14,B=PI*(j+1)/14
          line(g,.094*cos(A),1.218+.086*sin(A),.094*cos(B),1.218+.086*sin(B),.235,.016,.018,0xc99279,k.stone)
       }
       // Four cut characters share the same atlas slot.
       if(g.buf.signs){
          const [l,b,r,,,t]=g.buf.signs.add('三院遗址'),buf=g.buf.get('sign',84)
          for(let i=0;i<4;i++){
             const x=.083,y=.94-i*.133,W=.059
             const u=lerp(l,r,i/4),v=lerp(l,r,(i+1)/4)
             buf.face(g.p([x-W,y-W,.246]),g.p([x+W,y-W,.246]),g.p([x+W,y+W,.246]),g.p([x-W,y+W,.246]),0x4e352b,'plain',[u,b,v,b,v,t,u,t])
          }
       }
       for(let i=0;i<2;i++)for(let j=0;j<(i?4:13);j++){
          skin(g,-.091-i*.071,.866-j*.047,.247,.021,.028,0x774c3f,k.stone)
       }
       g.frame(0,0,PI,()=>{
          skin(g,0,.133,.246,.413,1.068,0xa96c5d,k.stone)
          row(6,.057,x=>skin(g,x,.222,.256,.024,.901*g.rand()*.447+.471,0x89574b,k.stone))
       })
    })
    tree(ctx,g,-3.563,-3.949,12.457,'cedar',.913,0)
    tree(ctx,g,3.553,-4.334,9.518,'cedar',.282,1)
    tree(ctx,g,6.129,-3.973,6.871,'apple',.611)
    ctx.beds.trail(g,['box','privet'],1.118,[[-4.562,-2.032,1.107],[-2.188,-1.371,.87],[2.341,-1.661,.667],[5.549,-2.111,1.082]],.142)
    ctx.beds.clump(g,['lawn','ground','iris'],-.07,.061,1.379,.977,17,.668)
    for(const s of sides){
       ctx.beds.at(g,'hosta',s*1.572,-.421,1.284)
       ctx.beds.clump(g,['iris','meadow'],s*1.843,-.518,.61,.548,5,1.171)
    }
 })
}

function racks(ctx,g,x,z,w,reverse){
 g.frame(x,z,.075,()=>{
    const d=5.418
    slab(g,0,.046,0,w,.068,d,0x928979,k.paver)
    edge(g,[[-w/2,d*.5],[-w/2,-d*.5],[w/2,-d*.5],[w/2,d*.5]],.047,.118,.159,0xada38d)
    level(g,146,()=>{
       for(const s of sides)top(g,0,.127,s*2.369,w-.347,.101,0xcebd94,k.stone)
       row(4,(w-.311)/4,t=>{
          for(const s of sides)top(g,t,.124,s*1.018,.102,2.769,0xc5b18f,k.stone)
       })
    })
    for(const s of sides){
       let groups=reverse?[[ -10.231,10],[-4.035,8],[4.132,7],[11.872,5]]:[[-8.961,10],[-1.164,11],[7.528,13]]
       if(reverse&&s>0)groups=[[-10.337,9],[-2.036,8],[10.893,7]]
       for(const [m,n] of groups){
          const turn=(s>0?0:PI)+(g.rand()-.49)*.039,x=m+(g.rand()-.57)*.312
          const Z=s*1.296
          const start=ctx.pedals.length
          bikeRow(ctx,g,x,Z,turn,n,.669,.136,.131,.231)
          for(let i=start;i<ctx.pedals.length;i++)ctx.pedals[i][2]+=(s>0?.181:-.147)
          level(g,184,()=>{
             const t=Z+s*.368,len=n*.681
             g.beam([x-len*.506,.439,t],[x+len*.506,.439,t],.037,0x71706a,4,k.metal)
             for(const k0 of sides)g.cyl(x+k0*len*.44,.132,t,.046,.041,.317,0x7b766a,5,k.metal)
          })
       }
    }
    ctx.leaves.scatter(g,-w/2,-2.268,w/2,-2.271,.488,134,.149)
 })
}

function walkway(ctx,g){
 const {trail,clump,at,posy}=ctx.beds
 // Gate steps and the oblique edges of plaza 193 meet nearly at right
 // angles. A fine pale course follows both long sides through the bend.
 const L=-64.293,R=-52.731
 flags(g,L,R,11.622,51.092,.126,0xc5b59b,1.159,.943,-64.926,-53.73)
 for(const [x,z,X,Z,a] of [[L,11.619,-64.918,51.084,-1],[R,11.627,-53.726,51.266,1]]){
    kerb(g,x,z,lerp(x,X,.111),16.032,.053,.139,.249)
    kerb(g,x+(X-x)*.186,19.132,X,Z,.051,.146,.234)
    along(g,x,z,X,Z,w=>{
       level(g,146,()=>{
          for(const l of [.361,.723])top(g,0,.152,-l*a,w,.117,0xa59276,k.stone)
          row(5,w/5,u=>top(g,u,.154,-a*.545,.044,.637,0xb9ae9a,k.stone))
       })
    })
    // The circular lamps stand clear of the two through routes.
    const m=x+a*2.086
    for(const Y of [23.021,45.77])readingLamp(ctx,g,m-(Y-11.6)*.017,Y)
    const run=[[x+a*.868,19.646,.712],[x+a*1.123,22.619,1.174],[x+a*1.469,29.438,1.297],
        [x+a*.945,32.282,1.103],[X+a*1.3,37.847,1.281],[X+a*.852,41.96,1.052],[X+a*1.038,46.909,.917],[X+a*.944,50.029,.708]]
    trail(g,['box','privet','yew'],1.143,run,.279)
    trail(g,['ground','iris','meadow'],.771,run.map(([i,j,r])=>[i-.732*a,j,.891*r]),.339)
    for(const [Y,r] of [[20.338,.911],[24.251,1.038],[30.321,.821],[34.811,1.143],[41.873,.907],[48.928,1.113]]){
       const X0=lerp(x,X,(Y-z)/(Z-z))
       posy(g,X0+a*.632,Y,r,(a*Y)%3<1)
    }
    ctx.leaves.scatter(g,x-a*.567,19.359,X-a*.418,50.448,.937,149,.176)
 }
 for(const [x,z,h,n,v] of [
   [-69.918,21.91,11.691,'plane',0],[-70.33,27.251,7.819,'cypress',0],
   [-70.536,31.867,13.034,'ginkgo',1],[-68.94,36.478,8.823,'apple',1],
   [-73.592,41.516,14.893,'cedar',1],[-69.665,45.217,9.527,'scholar',0],
   [-48.625,24.285,11.754,'ginkgo',1],[-46.817,27.676,7.011,'apple',0],
   [-48.212,33.818,13.161,'plane',1],[-49.297,38.343,9.027,'cypress',1],
   [-47.548,44.19,11.329,'scholar',1],[-48.047,48.989,6.231,'apple',0]
 ])tree(ctx,g,x,z,h,n,g.rand()*tau,v)
 // Compose generous masses on the lawn and leave the middle open.
 for(const [x,z,r] of [[-69.148,22.777,1.269],[-68.763,30.427,1.079],[-69.342,38.071,1.419],[-67.541,48.031,1.192],
    [-48.744,24.883,1.23],[-47.268,33.262,1.049],[-49.181,41.462,.884],[-48.037,48.842,1.189]]){
    plantingRock(g,x,z,r)
    plantingRock(g,x-.491*r,z+.469*r,.527*r)
    clump(g,['privet','box','yew'],x+.221,z-.223,2.027*r,1.336*r,6,1.321*r)
    clump(g,['iris','ground','lawn','white'],x-.011,z+.781,1.986*r,.956*r,9,1.179*r)
 }
 // The long approach is interrupted by a pale transverse cycleway. It
 // continues behind the sign and the two sheltered bicycle stands.
 walk(g,-62.03,52.128,-44.148,52.792,1.819,.108)
 walk(g,-44.148,52.792,-38.17,53.541,1.821,.109)
 walk(g,-31.781,53.478,-24.979,54.584,1.837,.107)
 walk(g,-25.182,54.551,-16.319,54.214,1.764,.109)
 for(const [x,z,r] of [[-24.684,53.238,1.032],[-19.638,55.658,.89],[-23.688,56.227,1.039]]){
    clump(g,['box','privet'],x,z,1.371,.657,4,1.133*r)
    posy(g,x+.338,z+.261,r,x< -21)
 }
 for(const [x,z,h,kind] of [[-21.46,51.668,8.679,'scholar'],[-23.192,56.658,7.823,'apple']])tree(ctx,g,x,z,h,kind,1.072)
 walk(g,-92.753,51.931,-62.102,52.762,1.791,.114)
 bench(ctx,g,-73.273,50.161,.054,.074,true)
 bench(ctx,g,-43.527,51.921,.066,.061,true)
 racks(ctx,g,-79.438,57.446,24.939,false)
 racks(ctx,g,-40.169,59.766,28.551,true)
 standard(ctx,g,-65.858,60.062,.067,4.293,.681)
 standard(ctx,g,-55.864,61.941,.068,4.313,.685)
}

function lowGarden(ctx,g){
 const {at,clump,posy,trail}=ctx.beds
 // Quiet green at the two service doors. Keep the two existing footpaths
 // to the courtyard axis, including the little jog at the south-east door.
 along(g,-140.218,35.943,-124.993,35.906,w=>{
    flags(g,-w*.5,w*.5,.001,1.069,.113,0xccb89c,1.127,.565)
    for(const s of sides)trail(g,['box','privet'],1.067,[[-1.541+s*2.266,1.486,1.034],[s*6.816,1.664,1.437]],.373)
 })
 along(g,-99.113,35.918,-84.519,36.032,w=>{
    flags(g,-w*.5,w*.5,.001,1.191,.118,0xcdbba1)
    for(const s of sides)trail(g,['box','yew'],1.139,[[-2.122+s*2.231,1.426,.937],[s*6.879,1.696,1.266]],.224)
 })
 along(g,-124.518,32.133,-99.063,32.716,w=>{
    flags(g,-w*.5,w*.5,.009,1.076,.13,0xbbb098)
    edge(g,[[-w/2,1.023],[w/2,1.023]],.055,.129,.183)
    trail(g,['box','yew','privet'],1.238,[[-12.131,1.758,1.372],[-8.843,1.562,.984],[-2.941,1.446,.869],
       [2.335,1.788,1.242],[7.971,1.565,1.011],[12.257,1.676,1.411]],.159)
    trail(g,['iris','meadow','lawn'],.71,[[-11.707,2.343,1.329],[-.329,2.382,.928],[11.977,2.521,1.182]],.622)
    for(const x of [-10.727,-6.313,1.227,7.46,11.668])posy(g,x,2.409,.983,x>0)
 })
 flags(g,-135.859,-132.356,36.716,50.705,.123,path,1.163,.817,-135.723,-132.297)
 flags(g,-95.617,-92.187,36.551,46.663,.117,path,1.192,.866,-95.179,-92.114)
 flags(g,-95.185,-89.711,45.194,47.242,.122,path)
 flags(g,-91.877,-89.732,47.238,52.505,.113,path)
 for(const [x,z,h,n,v=0] of [
    [-145.017,39.858,9.779,'cedar',1],[-141.794,44.291,12.835,'plane'],
    [-138.216,47.861,8.562,'apple'],[-130.116,42.651,7.653,'ginkgo'],
    [-127.682,44.313,10.798,'scholar',1],[-121.623,41.474,7.254,'cypress'],
    [-118.366,40.612,10.773,'cedar'],[-104.286,40.127,8.496,'ginkgo'],
    [-100.288,43.899,11.581,'plane'],[-98.157,48.366,7.253,'apple'],
    [-87.753,40.631,7.798,'scholar'],[-85.611,45.249,10.527,'ginkgo'],
    [-81.611,42.634,6.566,'apple'],[-80.149,38.766,12.442,'cedar',1],
    [-78.176,30.982,10.394,'plane'],[-76.946,24.241,8.191,'apple'],
    [-81.373,18.082,7.63,'cypress'],[-74.417,13.791,8.146,'apple'],
 ])tree(ctx,g,x,z,h,n,g.rand()*tau,v)
 for(const [x,z,r] of [[-142.573,43.063,1.016],[-129.638,43.281,1.167],[-121.549,41.048,.984],
    [-104.667,42.473,1.228],[-98.692,44.186,1.221],[-86.591,43.161,.918],[-81.716,38.198,1.21],
    [-78.124,28.053,1.181],[-78.622,18.877,1.038]]){
    clump(g,['privet','box','yew'],x,z,3.262,1.367,9,1.226*r)
    clump(g,['hosta','iris','lawn','meadow'],x+.233,z+.946,2.737,.979,11,1.178*r)
    posy(g,x+1.521,z+1.071,.917*r,x< -100)
    plantingRock(g,x-.541,z+.776,1.145*r)
 }
 edge(g,[[-83.888,36.825],[-83.469,10.171],[-70.11,10.275]],.055,.137,.224)
 trail(g,['box','yew','privet'],.963,[[-82.713,36.034,1.328],[-82.789,26.343,.965],[-82.611,19.831,1.168],
    [-82.721,11.326,1.774],[-80.271,11.086,1.392],[-70.874,11.171,1.151]],.306)
 trail(g,['iris','ground','spiraea'],.924,[[-81.625,32.786,.986],[-82.096,23.551,.947],[-81.976,12.091,1.019],
    [-71.015,12.016,.819]],.571)
 bench(ctx,g,-126.437,48.763,.036,.061)
 bench(ctx,g,-100.356,48.997,.071,.072)
 bench(ctx,g,-88.247,48.931,.029,.079)
 walk(g,-129.368,49.043,-124.828,49.163,1.452,.082)
 walk(g,-102.759,49.149,-98.173,49.273,1.527,.081)
 bikeRow(ctx,g,-128.449,38.877,.031,7,.679,.129,.037)
 bikeRow(ctx,g,-88.139,38.896,.026,6,.651,.126,.151)
 flags(g,-131.301,-125.76,37.581,40.138,.104,gravel)
 flags(g,-90.986,-85.461,37.658,40.124,.105,gravel)
 standard(ctx,g,-136.369,45.483,.072,3.491,.636)
 standard(ctx,g,-91.263,42.667,.059,3.911,.569)
}
const gravel=0xa59885

export function southWalks(ctx){
 const shape=(x,z,r=0)=>{
    if(x< -258-r||x> -120+r||z< -238-r||z> -149+r)return false
    const [u,v]=local(x,z,axes)
    return v<62.471+r&&(
       u> -149.161-r&&u< -84.121+r&&v>31.77-r||
       u>=-84.121-r&&u< -52.21+r&&v>8.81-r||
       u>=-52.21-r&&u< -18.432+r&&v>47.454-r)
 }
 ctx.skipTree.push((x,z,r=0)=>{
   if(shape(x,z,min(.624,r*.18)))return true
   // Two short breaks on the inland side of the towpath, where the
   // tree survey would otherwise place a crown over each inscription.
   if(z< -163||z> -131||x< -231||x> -121)return false
   const [u,v]=local(x,z,axes)
   return v>61.461&&v<79.383&&(abs(u+111.171)<2.233+r*.83||abs(u+32.031)<3.292+r*.929)
 })
 ctx.skipGrass.push((x,z,r=0)=>shape(x,z,min(r,.462)))
 ctx.skipLamp.push((x,z)=>shape(x,z,.315))
 const g=workshop(ctx,'Two southern gardens and cycle parking',axes)
 title(ctx,g)
 relic(ctx,g)
 walkway(ctx,g)
 lowGarden(ctx,g)
 g.emit()
}
