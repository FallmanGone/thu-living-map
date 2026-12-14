// Four walks among the undergraduates' houses. For a bent house each
// landing is set from the local eave, not from its axis-aligned bounds.
import {craft,buildings,level,top,tint,lamp,skin,light,paving,path,duo,Q,PI,TAU,mix,round,min,max,sin,point,rule,
  cos,abs,dir,len,stone} from './dormsKit.js'
import {undergraduatePlan} from './dormsCollege.js'
import {walk,walkToRoad,racks,aisle,arbor,lantern,crescent,drift,shadeTree,sward,treeWell} from './dormsPaths.js'
const tuff=0xb6ab9b,pale=0xd4c3a9,warm=0xb69a80
const ids=[415,416,417,408,409,410,411,412,403,404,405,406,407]

// Distances from the actual eave to the lane, measured on each rear door
// axis. The two arms of a bent building have different offsets and bearings.
const rear=[
 [4.746,4.711],[4.327,4.203],[3.571],[4.417,3.879],[3.886,4.671],
 [5.767,14.688],[20.533],[2.487],[4.339],[14.592],[3.766],[4.061],[14.614]
]
// Gables on the east edge of a group have a return to the front path,
// leaving the lawn between that path and the diagonal avenue intact.
const through=[15.742,7.193,0,10.392,16.581,10.207,0,6.713,7.553,7.272,0,0,0]
function returns(ctx,g,n,arms){
 const {pad,curb}=ctx.garden
 for(const {C,D,entry,N,i} of arms){
    // A narrow paved strip at the open piloti lets a rider turn out from
    // between two piers. In the shallow yards it meets the parallel walk.
    // In the deep yards the trees still stand between this and the road.
    const reach=rear[n-1][i]
    const depth=reach>5?2.236:max(1.791,reach-.961)
    rule(g,D,C,L=>pad(g,0,depth*.5-.131,L,depth+.4,0xa69e92,i?.066:.054,path,true,true))
    g.frame(...point(C,D,(entry+.5)/N),dir(D,C),()=>{
       if(n===7){
          pad(g,0,reach-1.161,5.92,3.358,warm,.068,paving,true,true)
          return
       }
       if(reach>9)walkToRoad(ctx,g,[0,-.167],[0,reach],4.316,tuff,.079)
       else walk(ctx,g,[0,-.167],[0,reach],4.316,tuff,.079)
       pad(g,0,.882,5.364,2.134,0xb9ab95,.102,paving,true,true)
       if(reach>9)for(const s of duo)g.frame(s*2.173,reach*.531,Q,()=>{
          curb(g,0,0,reach-3.247,.18,.153)
       })
    })
 }
 const {A,C}=arms[0],{B,D}=arms[arms.length-1]
 if(n===8||n===13)rule(g,C,A,()=>{
    walkToRoad(ctx,g,[0,.094],[0,n===8?4.261:3.419],4.102,tuff,.096)
 })
 rule(g,B,D,w=>{
    const reach=through[n-1]
    if(reach){
       walkToRoad(ctx,g,[0,.098],[0,reach],3.966,tuff,.095,n===5||n===6?2.413:1.584)
       if(reach>6)for(const s of duo)g.frame(s*2.009,reach*.511,Q,()=>{
          curb(g,0,0,reach-2.779,.179,.172)
       })
    }else{
       const front=w*.5+(n===7?6.188:n===11?9.918:4.567)
       const back=n===3||n===7?w*.5+4.307:1.183
       pad(g,0,2.133,4.658,4.334,0xb9ab95,.112,paving,true,true)
       if(n===11)walkToRoad(ctx,g,[back,2.085],[-front,2.085],3.598,tuff,.081,2.139)
       else walk(ctx,g,[-front,2.085],[back,2.085],3.598,tuff,.081)
       if(n===11)pad(g,-w*.5-2.114,.874,3.424,3.73,tuff,.075)
    }
 })
}

function court(ctx,n,compose){
 const id=ids[n-1],g=craft(ctx,id,'court-'+n)
 const arms=undergraduatePlan(buildings[id],n)
 function wing(i,design){
    const {A,B,N,entry}=arms[i]
    const length=len(A,B),gate=length*(entry+.5)/N
    g.frame(...A,dir(A,B),()=>design(g,length,gate))
 }
 compose(g,wing)
 returns(ctx,g,n,arms)
 g.emit()
}

function apron(ctx,g,L,x,d=5.4,cycle=true,road=false){
 const {pad,border,bin}=ctx.garden
 // Keep the overlapping inside corners of bent wings on separate planes.
 pad(g,L*.5,1.417,L,2.911,tuff,L<77?.063:.058,path)
 const flat=road?d-1.935:d
 pad(g,x,flat*.491,6.847,flat+.141,warm,.101,paving,true,true)
 if(road)pad(g,x,d-.94,6.847,2.642,warm,.038,paving,true,true)
 for(const s of duo){
    const u=x+s*3.342
    top(g,u,.118,flat*.5,.241,flat,pale,stone)
    if(d>4.154){
       treeWell(ctx,g,u+s*2.814,2.146,5.257,1.146,.177)
       border(g,u+2.814*s,2.146,5.044,s<0?0:2,.831,.112)
    }
    lantern(ctx,g,u+s*.344,max(1.104,d-1.726),.107,.927)
 }
 bin(g,x+4.616,1.033,-.272,.081)
 if(cycle&&x>21.06&&d>3.523)racks(ctx,g,x-15.563,1.521,11,0,true)
 if(cycle&&x<L-24)racks(ctx,g,x+16.434,1.484,14,0,false,-1)
}

function corner(ctx,g,x,z,d,lip=0){
 const {pad,hedge,bin}=ctx.garden
 // A shallow landing abuts the stair tower. Leave the entire number
 // plaque legible over the hedge, even from across the next building.
 g.frame(x,z,Q,()=>{
   const full=d+lip
   const span=full-min(2.327,full*.251)
   pad(g,0,(full+span)*.5,4.273,full-span+.616,tuff,.043,paving,true,true)
   pad(g,0,span*.498,4.273,span+.156,tuff,.097,paving,true,true)
   for(const s of duo){
      top(g,s*2.092,.114,span*.5,.137,span,pale,stone)
      hedge(g,s*4.107,1.307,3.772,.86,s<0?'yew':'privet',.041)
      g.frame(s*2.374,d*.511,Q,()=>hedge(g,0,0,d-2.014,.773,'box',.028))
      if(s>0)lantern(ctx,g,s*2.584,d-.764,.077)
      else bin(g,s*1.662,d-1.761,.083,.109)
   }
 })
}

// A small inlay at the split in the walk. The petals are individual pieces
// of warm and grey stone cut around a bronze centre. The colours mute with
// the ordinary paving in shade, rain and snow.
function blossom(g,x,z){
 const layer=g.layer
 g.layer='ground'
 const P=(r,a,y=.124)=>[x+r*cos(a),y,z+r*sin(a)]
 const n=20
 for(let j=0;j<n;j++){
    const t=j*TAU/n,u=(j+1)*TAU/n
    const ring=(r,R,y,c)=>g.quad(P(r,t,y),P(R,t,y),P(R,u,y),P(r,u,y),c,stone)
    g.tri([x,.124,z],P(4.427,t),P(4.427,u),tint(0xbfa98c,.958+.052*sin(j*1.967)),paving)
    ring(4.427,4.79,.124,tint(0xe2cca7,.972+.049*sin(j*1.322)))
    level(g,146,()=>{
       ring(4.293,4.387,.132,0x8a7566)
       ring(3.497,3.531,.133,0x958471)
       ring(1.812,1.885,.133,0x70695d)
       ring(1.594,1.793,.132,0xe7ceab)
       ring(.216,.331,.139,0x8b6c51)
       g.tri([x,.14,z],P(.216,t,.14),P(.216,u,.14),0xdfad64,stone)
       g.quad(P(1.885,t,.132),P(4.437,t,.132),P(4.437,t+.008,.132),P(1.885,t+.012,.132),0x9e8c76,stone)
    })
 }
 level(g,146,()=>{
   const outline=[[.216,0],[.759,-.402],[1.188,-.388],[1.411,-.197],[1.336,-.009],[1.44,.188],[1.225,.406],[.667,.412]]
   for(let j=0;j<5;j++)g.frame(x,z,j*TAU/5+.14,()=>{
      for(const s of duo){
         const hue=s<0?0xb28679:0x976d6a
         const side=s<0?outline.slice(0,5):[outline[0],...outline.slice(4)]
         g.cap([side],.137,tint(hue,.972+.036*cos(j*2.35)),stone)
         g.tri([.324,.145,0],[1.213,.145,.118*s],[.781,.145,.038*s],0xe8c4a1,stone)
      }
      g.frame(1.281,.951,.618,()=>top(g,.44,.141,0,.134,.123,0x836c57,stone))
   })
 })
 g.layer=layer
}

// On the diagonal, between Nos 6 and 7, a small paved half circle looks
// back at Taoli. Its open edge falls on the line of the two path entries.
function seven(ctx,g,L,x){
 const {pad,stand,hedge,curb,border,tree,clear,rock,seat,display,bin}=ctx.garden
 clear(g,21.13,-.702,107.42,54.365,true,true,false)
 clear(g,11,-11.066,65.337,38.152,true,true,false)
 // Existing map centre lines 1.5 m wide. Broaden the two lips of each
 // walk near the cycle banks, to match the broad paved approaches.
 walk(ctx,g,[-22.197,6.346],[103.111,4.472],3.183,tuff,.091)
 walk(ctx,g,[-28.878,19.847],[99.726,21.321],3.154,tuff,.093)
 walkToRoad(ctx,g,[-39.328,43.393],[.163,-34.683],1.069,0xad9d88,.086,2.581,1)
 apron(ctx,g,L,x,5.538)
 corner(ctx,g,0,-7.756,14.967)
 // Gentle side walk, across the corner rather than through a row of bikes.
 walk(ctx,g,[-9.671,-7.785],[-4.057,6.064],2.537,0xbfa891,.099)
 sward(ctx,g,-4.537,-2.056,9.128,11.307)
 drift(ctx,g,-2.792,-3.191,4.263,3.368,1.218,0)
 border(g,-2.663,.627,3.845,2,1.194)
 rock(g,-3.465,1.315,1.901,.059,false,-.284)
 shadeTree(ctx,g,-2.417,3.059,9.338,'scholar',1,1.252)
 shadeTree(ctx,g,2.845,3.832,6.628,'apple',0,1.322)
 drift(ctx,g,3.914,3.219,6.056,2.313,1.029,1)
 // A little group of high trees over the north end of the gable.
 sward(ctx,g,-4.536,-20.446,13.016,18.208,0x748e48)
 stand(g,[[-4.917,-14.279,14.176,'ginkgo',1],[-7.823,-16.608,9.672,'scholar',2],
     [-3.316,-21.081,7.561,'apple'],[-1.026,-18.647,12.76,'cedar'],
     [-10.485,-14.884,6.761,'cypress'],[-5.16,-26.08,11.924,'plane',1]])
 drift(ctx,g,-5.172,-13.976,7.411,4.552,1.538,1)
 drift(ctx,g,-4.672,-19.277,6.109,5.366,1.358,3)
 rock(g,-8.78,-14.03,1.726,.063,true)
 shadeTree(ctx,g,-12.683,.316,9.713,'scholar',0,1.453)
 shadeTree(ctx,g,-17.781,2.338,6.951,'apple')
 drift(ctx,g,-12.08,1.019,4.937,3.666,1.333,2)
 hedge(g,-12.142,3.445,12.117,1.066,'privet')
 border(g,-15.193,4.016,5.829,0,.959)
 racks(ctx,g,-17.348,9.414,10,0,false)
 // Rounded sitting wall and protected stands facing the street.
 pad(g,-8.739,13.318,18.431,10.698,0xbda992,.101,paving,true,true)
 pad(g,-21.664,14.273,8.179,7.823,0xa49a8c,.103,paving,true,true)
 racks(ctx,g,-16.741,16.431,17,0,true)
 racks(ctx,g,-15.682,12.842,13,0,false,-1)
 curb(g,-16.551,18.027,17.273,.218,.184)
 lantern(ctx,g,-23.716,11.068,.111)
 lantern(ctx,g,-8.174,17.719,.111)
 bin(g,-10.796,8.559,-.121,.121)
 display(g,-7.941,8.613,.022,.112)
 // A paved fan has a lower rim cut into a group of plants. Separate
 // the bike row and a pair of seats with an arc of bluestone.
 const X=-4.168,Z=13.326
 blossom(g,X,Z)
 crescent(ctx,g,X,Z,5.031,-1.245,1.274,.516,0xad9172,2)
 // Two dim strips under the slats leave pools of light on the inlay.
 for(const [u,v,a] of [[2.661,-1.466,.987],[2.762,1.476,2.019]]){
    seat(g,X+u,Z+v,a,.139)
    g.frame(X+u,Z+v,a,()=>{
       level(g,105,()=>skin(g,0,.539,.218,1.766,.052,0xffd496,light))
       lamp(ctx,g,0,.515,.558,.526)
    })
 }
 // Planting fills the island between the independent crossing walks.
 sward(ctx,g,15.931,13.13,30.941,10.747)
 clear(g,4.227,12.939,22.813,10.336,true,false,false)
 drift(ctx,g,3.627,12.249,5.397,7.136,1.68,0)
 drift(ctx,g,8.673,14.612,7.582,4.487,1.393,2)
 drift(ctx,g,4.261,8.692,5.148,2.382,1.05,1)
 hedge(g,7.033,17.456,10.563,1.277,'privet')
 border(g,7.896,17.939,8.314,2,1.129,.076)
 stand(g,[[2.833,11.22,9.511,'cedar'],[6.714,14.041,12.385,'ginkgo',1],
  [10.977,13.527,8.616,'scholar',2],[8.978,9.871,6.563,'apple'],
  [16.744,12.752,13.632,'plane',1],[22.579,12.075,10.612,'ginkgo'],
  [26.94,8.819,6.794,'cypress']])
 rock(g,3.113,15.742,2.055,.05,true,.33)
 rock(g,11.323,11.765,1.679)
 border(g,21.638,8.837,13.597,0,1.374)
 hedge(g,19.971,14.09,11.072,.991,'box')
 pad(g,20.256,18.288,15.091,3.869,tuff,.072)
 racks(ctx,g,20.256,16.875,15,.01,false,-1)
 // At the main entrance, one cross walk continues to the rear of Six.
 const near=[x,5.957],far=[x-5.685,24.626]
 walk(ctx,g,near,far,3.527,0xb6997c,.116)
 sward(ctx,g,47.467,12.922,31.827,12.264,0x7f9f50)
 arbor(ctx,g,40.567,10.154)
 pad(g,40.641,7.844,7.116,1.943,warm,.087,paving)
 shadeTree(ctx,g,34.966,15.337,12.163,'scholar',2,1.394)
 shadeTree(ctx,g,37.687,16.487,9.241,'apple',1)
 shadeTree(ctx,g,47.706,9.859,11.156,'plane',0)
 shadeTree(ctx,g,54.773,14.937,16.211,'ginkgo',1,1.416)
 shadeTree(ctx,g,61.236,13.854,11.416,'cedar')
 shadeTree(ctx,g,68.513,15.763,11.642,'ginkgo')
 drift(ctx,g,61.265,9.591,8.388,4.158,1.363,2)
 drift(ctx,g,50.858,15.199,7.357,4.71,1.016,3)
 hedge(g,43.066,17.173,16.316,1.392,'privet')
 lantern(ctx,g,31.027,16.285)
 lantern(ctx,g,52.449,8.111)
 // Gable of No. 6. The diagonal service road runs quite close to this
 // corner and only a low clipped hedge fits on the road side.
 sward(ctx,g,-27.133,34.642,6.464,20.327,0x7a984d)
 corner(ctx,g,-22.943,35.856,9.497,5.547)
 pad(g,-7.488,21.832,27.865,4.841,tuff,.067)
 racks(ctx,g,-14.943,23.367,11,0,true,-1)
 racks(ctx,g,-.565,23.632,12,0,false)
 curb(g,-7.488,25.123,27.86,.197,.164)
 lantern(ctx,g,-23.048,24.109,.118)
 drift(ctx,g,-26.547,27.751,4.569,4.357,1.276,2)
 drift(ctx,g,-27.418,41.957,5.22,4.567,1.661,1)
 rock(g,-29.579,29.573,1.255)
 shadeTree(ctx,g,-27.70,26.277,7.147,'apple')
 shadeTree(ctx,g,-28.946,44.235,13.383,'scholar',0,1.348)
 shadeTree(ctx,g,-32.902,41.308,9.763,'cedar')
 tree(g,-36.323,42.511,8.279,'apple')
 border(g,-27.346,45.937,7.321,0,1.247)
 // The middle stretch of the rear court meets the western street trees.
 walk(ctx,g,[.523,-19.652],[67.983,-19.614],3.866,tuff,.089)
 pad(g,x,-24.594,5.924,18.722,warm,.093)
 for(const s of duo){
    const X=x+16.831*s
    sward(ctx,g,X,-26.991,26.267,10.29)
    pad(g,X,-21.846,15.873,3.973,tuff,.069)
    racks(ctx,g,X,-23.443,16,0,s<0)
    hedge(g,X,-25.463,18.726,1.203,'privet')
    border(g,X-.914,-25.061,11.754,s<0?1:3,1.221)
    lantern(ctx,g,X+s*10.456,-24.128)
 }
 stand(g,[[7.958,-27.276,9.266,'ginkgo'],[14.569,-28.143,13.632,'scholar'],
    [20.427,-30.829,15.451,'poplar',1],[23.776,-28.741,11.623,'ginkgo'],
    [35.776,-29.422,11.683,'plane',2],[41.201,-30.113,14.84,'poplar'],
    [44.082,-28.762,9.172,'cypress'],[56.541,-27.534,15.229,'scholar',1],
    [62.224,-26.649,10.433,'ginkgo'],[67.512,-27.802,12.944,'plane']])
}

// Coordinates are local to each front wing. Keep a continuous route
// across the two walks. A stretch without a wall can open out to grass.
function tandem(ctx,g,L,x,A,B,C,D,k,scheme=0,shelter=0){
 const {pad,clear,seat,hedge,rock,curb,border}=ctx.garden
 const left=A[0],right=B[0],W=right-left
 const up=t=>mix(A[1],B[1],(t-left)/W)
 const down=t=>mix(C[1],D[1],(t-C[0])/(D[0]-C[0]))
 const cross=x+k,turn=.46*k
 const lane=up(x),far=down(cross)
 clear(g,left+W*.5,(lane+far)*.5,W,far-lane+4.473,true,true,false)
 apron(ctx,g,L,x,lane,lane>4.314)
 walk(ctx,g,A,B,3.152,tuff,.086)
 walk(ctx,g,C,D,2.673,0xafa492,.089)
 // Two slanting segments meet on a square of darker paving.
 const spot=[x+turn,mix(lane,far,.566)]
 walk(ctx,g,[x,lane+.538],spot,3.232,0xba9e81,.104)
 walk(ctx,g,[cross,far-.453],spot,2.712,0xbc9d7c,.107)
 pad(g,...spot,4.333,3.398,warm,.123,paving,true,true)
 for(const s of duo){
    top(g,spot[0]+s*1.967,.131,spot[1],.145,3.231,pale,stone)
    top(g,spot[0],.132,spot[1]+s*1.555,4.081,.137,pale,stone)
 }
 // Each side is planned from its entrance. The ends are deliberately
 // unequal, so an arbor and the open-air seats do not mirror each other.
 for(const s of duo){
    const gap=max(abs(k)*.55+2.14,3.491)
    const start=s<0?left+.52:spot[0]+gap,stop=s<0?spot[0]-gap:right-.81
    const width=stop-start
    if(width<6.71)continue
    const u=(start+stop)*.5,z0=up(u)+1.661,z1=down(u)-1.4
    const d=z1-z0,v=(z0+z1)*.5
    sward(ctx,g,u,v,width,d,scheme===1?0x899b4d:0x88a14a)
    const P=s<0?stop-4.12:start+4.209
    const seated=k>0?s<0:s>0
    const face=seated?z0+1.682:z1-1.738
    if(width>12.452&&seated){
       pad(g,P,z0-.143,6.413,2.054,tuff,.072)
       if(shelter){
          arbor(ctx,g,P,face,shelter>1?PI:0)
       }else{
          pad(g,P,face,6.429,3.779,tuff,.111,paving)
          for(const j of duo)seat(g,P+j*1.484,face+.842,PI,.119)
          hedge(g,P,face+2.227,6.345,1.041,'box')
       }
       lantern(ctx,g,P-s*3.381,face-.447,.105)
       border(g,P,face+2.534,5.829,scheme,1.083,.038)
       if(width>25)drift(ctx,g,P+s*6.711,face+.448,4.377,3.338,1.421,(scheme+1)%4)
    }else{
       lantern(ctx,g,P-s*2.787,v-.948)
       rock(g,P,face-1.495,k>0?1.84:1.471,.062,k>2)
       drift(ctx,g,P+s*1.516,face-2.347,5.946,4.125,1.472,scheme)
    }
    if(width<18.632)continue
    const cap=min(width*.588,21.358)
    const gapX=u+s*width*.167
    hedge(g,gapX,z0+.795,cap,1.104,scheme%2?'yew':'privet')
    border(g,gapX+s*.844,z0+.342,cap*.723,scheme,1.098,.073)
    if(width>23.174){
       const length=min(21,round(width*.497))
       pad(g,gapX,z1-.169,length*.914+1.223,2.436,tuff,.071)
       racks(ctx,g,gapX,z1-1.327,length,0,s<0,s)
       curb(g,gapX,z1-2.802,length*.923,.202,.241)
       hedge(g,gapX,z1-3.296,length*.912,1.013,'box')
       drift(ctx,g,u+s*width*.318,v,5.151,3.344,1.443,(scheme+2)%4)
    }
 }
}

function planted(ctx,g,plan){
 for(const [x,z,h,k,v] of plan){
    const kind={s:'scholar',g:'ginkgo',p:'plane',a:'apple',f:'cedar',c:'cypress',t:'poplar'}[k]
    shadeTree(ctx,g,x,z,h,kind,v||0,h>11?1.296:.922)
 }
}
// A pause at a change in direction. The double row of bicycles is on
// one side. On the inside of the elbow only a few stone seats fit.
function elbow(ctx,g,L,x,front,far,colour,mirror=false){
 const {rock,border,hedge,curb}=ctx.garden
 apron(ctx,g,L,x,front,false)
 walk(ctx,g,[-.869,front+.248],[L+2.282,front-.348],3.219,tuff,.092)
 walk(ctx,g,[4.465,far+.2],[L+2.139,far-.215],2.816,tuff,.09)
 walk(ctx,g,[x,front],[x+3.49,far],2.922,warm,.109)
 const Z=(front+far)*.5,U=mirror?x+11.241:x-6.07
 const W=mirror?L-U:U
 sward(ctx,g,U,Z,min(14.034,W*2),far-front-3.396)
 rock(g,U+1,Z,2.131,.063,mirror)
 drift(ctx,g,U-1.131,Z+1.319,6.811,4.683,1.482,colour)
 hedge(g,U,front+2.646,9.642,1.154,'privet')
 border(g,U+.968,front+2.063,6.924,colour,1.118)
 shadeTree(ctx,g,U-1.442,Z-1.112,10.758,'scholar',1)
 shadeTree(ctx,g,U+3.324,Z+1.647,7.688,'apple',0)
 const X=mirror?x-5.11:L-7.486
 const size=mirror?7:12
 ctx.garden.pad(g,X,front+3.834,size*.914+1.226,7.532,tuff,.071)
 racks(ctx,g,X,front+3.097,size,0,false)
 racks(ctx,g,X,front+6.247,size,0,true,-1)
 curb(g,X,front+7.751,size*.933,.219,.234)
 border(g,X,front+8.474,size*.935,3,1.352,.091)
 shadeTree(ctx,g,X-1.876,front+9.361,11.754,'ginkgo',2)
 shadeTree(ctx,g,X+2.922,front+10.477,8.719,'cedar')
 lantern(ctx,g,X+size*.485,front+4.781)
}

// There is no second walk in front of the first row. Beds taper off
// at the bend of the street, and individual banks alternate with trees.
function avenue(ctx,g,L,x,depth,plan,double=true){
 const {rock,curb,border,hedge}=ctx.garden
 apron(ctx,g,L,x,depth,true,true)
 walk(ctx,g,[.582,3.257],[L-.053,3.263],1.639,tuff,L<70?.083:.089)
 for(const [u,z,w,s] of plan){
    sward(ctx,g,u,z,w,3.529)
    if(s===4){
       ctx.garden.pad(g,u,(z+3.466)*.5,w+.229,z-2.731,tuff,.074)
       racks(ctx,g,u,z,round(w*.981),0,double,-1)
       lantern(ctx,g,u-w*.49,z-1.543)
       curb(g,u,z+1.428,w,.18,.197)
       continue
    }
    hedge(g,u,z+1.177,w,.963,'privet')
    border(g,u-w*.086,z+1.463,w*.751,s,.971,.077)
    curb(g,u,z+1.654,w,.198,.179)
    if(w>12.953){
       drift(ctx,g,u-w*.249,z-.606,5.237,1.916,1.121,(s+1)%4)
       rock(g,u+w*.259,z-.143,1.211)
    }
 }
}
function diagonal(ctx){
 court(ctx,6,(_,wing)=>{
   wing(0,(g,L,x)=>{
      tandem(ctx,g,L,x,[-18.832,4.931],[115.237,3.108],[-31.504,19.46],[105.866,19.93],-6.176,1,1)
      planted(ctx,g,[
        [-17.133,11.697,8.671,'a'],[-11.58,10.214,12.512,'g',1],
        [-6.291,14.793,8.841,'s',2],[.634,9.967,6.816,'c'],[5.677,12.53,13.959,'p',1],
        [9.611,8.947,10.324,'g'],[22.779,11.926,11.672,'s',2],[27.28,10.133,13.437,'g'],
        [32.147,14.177,9.722,'c'],[38.741,9.143,8.954,'s'],[53.174,10.481,10.52,'a'],
        [58.141,13.763,14.719,'g',1],[64.119,9.721,11.612,'s'],[68.022,13.269,10.361,'g'],
        [79.377,10.79,15.183,'p',1],[86.307,11.123,11.966,'s',1],
        [90.488,8.717,13.293,'g'],[98.354,13.132,7.94,'a'],[101.22,10.783,12.933,'f'],
        [107.286,13.592,11.318,'p',2]])
      // Rear stairs of No. 5 face the last bend before the service alley.
      walk(ctx,g,[-13.631,4.837],[-24.169,18.956],2.44,0xb29d85,.121)
      drift(ctx,g,-8.449,8.116,6.831,3.077,1.214,2)
      shadeTree(ctx,g,88.671,-26.176,14.443,'scholar',1)
      shadeTree(ctx,g,81.128,-28.966,8.831,'ginkgo')
   })
   wing(1,(g,L,x)=>elbow(ctx,g,L,x,6.262,24.062,0,true))
 })
 court(ctx,5,(_,wing)=>{
   wing(0,(g,L,x)=>{
      tandem(ctx,g,L,x,[-8.644,4.583],[118.382,4.116],[-8.57,20.304],[111.953,20.571],3.558,2)
      corner(ctx,g,.287,-9.457,8.362,1.929)
      planted(ctx,g,[
       [-5.639,-16.824,10.641,'f'],[-3.962,-4.087,8.32,'a'],
       [-3.41,11.99,7.419,'s'],[4.34,9.611,5.913,'g',1],[9.177,12.471,8.41,'p'],
       [18.536,12.005,11.467,'p',1],[23.142,10.964,6.925,'a'],[30.49,9.885,14.388,'f'],
       [35.372,12.278,18.272,'t'],[46.513,9.377,10.919,'g',2],[53.916,14.431,9.977,'p'],
       [57.487,12.245,7.137,'a'],[73.774,11.894,13.476,'g',1],[79.826,9.451,10.742,'s'],
       [85.216,12.032,14.374,'g'],[97.336,10.699,11.824,'f'],[101.631,13.065,14.412,'p',2],
       [108.868,9.312,11.448,'s'],[114.445,13.491,7.748,'c']])
      drift(ctx,g,-3.643,-17.683,4.415,6.124,1.552,3)
      drift(ctx,g,-4.339,.115,6.135,4.427,1.318,2)
   })
   wing(1,(g,L,x)=>elbow(ctx,g,L,x,3.531,19.114,2))
 })
 court(ctx,4,(_,wing)=>{
   wing(0,(g,L,x)=>{
      avenue(ctx,g,L,x,11.438,[[11.11,6.539,15.47,2],[27.038,6.787,12.116,4],
       [52.217,7.473,15.588,0],[70.374,8.329,14.118,3],[85.462,8.964,12.317,4]])
      planted(ctx,g,[
       [-6.478,-14.655,12.641,'s'],[-9.237,-7.189,11.912,'t'],[-4.619,-3.062,10.754,'f'],
       [6.632,6.188,14.163,'g'],[14.566,6.392,22.798,'t'],[19.237,6.672,12.431,'s'],
       [46.071,7.092,6.176,'a'],[55.779,6.871,7.864,'g',1],[63.016,7.593,9.212,'g'],
       [69.441,8.082,16.472,'s',2],[76.087,8.136,18.495,'t']])
      corner(ctx,g,.061,-10.135,12.182,1.658)
      ctx.garden.pad(g,-11.819,-18.358,4.329,2.651,tuff,.073)
      aisle(ctx,g,-7.799,-18.347,8,0,-1)
      racks(ctx,g,-7.799,-18.347,8,0,true)
      drift(ctx,g,-8.527,-3.376,6.462,5.813,1.462,2)
   })
   wing(1,(g,L,x)=>{
      avenue(ctx,g,L,x,13.221,[[10.367,8.892,11.466,1],[30.522,7.114,9.375,2]],false)
      ctx.garden.pad(g,7.776,14.113,5.839,4.446,tuff,.076)
      arbor(ctx,g,7.776,12.512,-.231)
      planted(ctx,g,[[13.524,8.242,10.236,'g'],[3.03,7.877,12.966,'s'],[27.223,6.658,8.618,'a'],[33.812,6.265,12.717,'p']])
   })
 })
}

function lowerWest(ctx){
 // Leave light at the Taoli end of Three. The taller groups in the
 // two gardens below it alternate, so the long roofs overlap in depth.
 court(ctx,3,(_,wing)=>wing(0,(g,L,x)=>{
   tandem(ctx,g,L,x,[-10.557,3.667],[81.107,3.176],[-10.573,19.67],[78.693,18.757],6.442,0,2)
   corner(ctx,g,0,-9.35,10.526,1.714)
   planted(ctx,g,[
     [-5.538,-16.831,11.241,'p'],[-7.48,-4.119,12.262,'g',2],[-4.237,10.167,12.513,'s'],
     [.871,11.277,7.758,'a'],[7.34,9.436,16.271,'t',1],[12.714,10.794,23.162,'t',2],
     [19.077,9.433,18.519,'g'],[25.721,13.647,8.277,'a'],[40.284,11.188,14.188,'f'],
     [45.219,9.166,19.728,'t'],[55.971,11.573,8.319,'s'],[62.586,9.971,8.424,'p',1],
     [67.349,11.697,5.077,'a'],[72.773,9.267,6.937,'g'],[77.346,12.912,7.473,'f']])
   // North of Three, Taoli's service drive traverses the back lane.
   walk(ctx,g,[-10.528,-22.171],[79.313,-21.994],2.657,tuff,.091)
   ctx.garden.pad(g,13.667,-23.727,17.706,4.246,tuff,.076)
   ctx.garden.pad(g,53.747,-23.598,14.947,4.009,tuff,.076)
   racks(ctx,g,13.667,-25.531,18,0,true)
   racks(ctx,g,53.747,-25.163,15,0,false)
   drift(ctx,g,-6.121,-2.113,5.034,4.322,1.711,2)
   drift(ctx,g,-5.633,-15.534,6.418,4.481,1.371,1)
 }))
 court(ctx,2,(_,wing)=>{
   wing(0,(g,L,x)=>{
      tandem(ctx,g,L,x,[-11.285,6.069],[90.818,5.607],[-11.264,21.788],[95.715,22.934],-6.877,1)
      corner(ctx,g,.193,-10.18,11.248,1.896)
      planted(ctx,g,[
       [-6.528,-17.351,11.378,'c'],[-7.527,-4.653,13.446,'p',2],[-4.759,-1.271,8.711,'s'],
       [-7.951,13.276,8.711,'g'],[-3.111,12.228,10.763,'g'],[8.229,12.178,13.877,'t',2],
       [13.261,14.758,7.718,'p',1],[21.771,13.936,6.934,'t'],[26.636,11.271,7.311,'s'],
       [46.773,13.747,12.371,'s',1],[52.071,11.272,18.618,'p'],
       [60.988,14.357,23.661,'t'],[65.847,11.221,21.556,'t',1],[73.662,12.453,14.052,'g'],
       [79.637,14.38,8.217,'f'],[86.172,11.842,6.961,'s']])
      ctx.garden.pad(g,-6.242,4.304,7.649,3.884,tuff,.071)
      racks(ctx,g,-6.242,2.569,7,0,true)
      drift(ctx,g,-6.59,-4.646,5.561,4.425,1.223,1)
      drift(ctx,g,-6.76,-16.486,5.294,4.343,1.631,2)
   })
   wing(1,(g,L,x)=>{
      tandem(ctx,g,L,x,[0,5.953],[63.967,3.649],[3.83,21.312],[64.737,19.355],3.772,3)
      planted(ctx,g,[
       [5.457,12.479,8.572,'p'],[11.558,12.732,9.922,'t',1],[17.081,14.013,7.375,'s'],
       [20.573,12.377,6.619,'a'],[40.882,10.679,15.465,'g'],[46.585,12.621,17.771,'s',2],
       [53.176,10.44,24.332,'t'],[59.523,12.117,17.628,'g']])
   })
 })
 court(ctx,1,(_,wing)=>{
   wing(0,(g,L,x)=>{
      avenue(ctx,g,L,x,9.227,[[10.046,6.422,14.411,0],[28.918,6.416,17.133,4],[43.227,6.401,9.353,2],
          [70.932,6.579,15.29,2],[88.664,6.489,17.373,4]])
      corner(ctx,g,0,-11.135,14.524,1.852)
      planted(ctx,g,[
       [-8.712,-17.334,12.474,'s'],[-12.149,-20.565,14.153,'t'],[-5.844,-19.666,8.799,'c'],
       [-9.227,-2.721,11.725,'g',2],[-4.61,4.439,14.665,'s',1],
       [4.832,6.211,12.562,'p'],[12.746,6.339,11.61,'g'],[17.335,6.157,8.94,'a'],
       [41.116,6.223,12.811,'p',1],[46.562,6.262,8.531,'a'],[65.114,6.197,11.921,'t'],
       [69.379,6.059,14.663,'s'],[77.061,6.164,9.775,'g']])
      drift(ctx,g,-7.263,-3.499,8.542,5.533,1.38,2)
      drift(ctx,g,-6.537,-18.233,7.169,5.311,1.537,1)
      ctx.garden.pad(g,-2.141,1.376,6.119,2.651,tuff,.071)
      aisle(ctx,g,-5.946,1.376,9,0,-1)
      racks(ctx,g,-5.946,1.376,9,0,true)
   })
   wing(1,(g,L,x)=>{
      apron(ctx,g,L,x,7.618,false,true)
      walk(ctx,g,[1.142,2.02],[70.166,2.122],2.981,tuff,.083)
      ctx.garden.hedge(g,20.799,4.876,29.115,.962,'privet')
      ctx.garden.border(g,19.374,5.207,22.752,1,.931)
      ctx.garden.hedge(g,58.197,5.362,19.681,.956,'privet')
      ctx.garden.border(g,56.184,5.914,14.758,0,1.149)
      planted(ctx,g,[
       [6.537,4.741,10.461,'g'],[12.427,4.887,13.341,'p',1],[20.221,4.794,9.241,'a'],
       [30.139,4.706,13.146,'g'],[35.263,4.676,11.726,'s',2],[49.145,4.776,9.759,'g'],
       [56.911,5.061,14.517,'p'],[65.934,5.338,12.15,'s']])
   })
 })
}

// The long straight terraces face the track. The avenue leaves two
// shaded courts on each side of the lane that leads to the tennis courts.
function east(ctx){
 const plans=[
   [8,[[15.111,6.473,18.375,2],[35.928,6.214,17.286,4],[49.163,6.463,8.014,1],
        [76.779,6.614,18.193,0],[95.431,6.487,14.712,4]],[
       [9.904,6.223,8.51,'p'],[18.316,6.452,7.456,'g'],[23.448,6.371,5.687,'a'],
       [49.376,6.249,9.871,'g'],[68.329,6.151,15.693,'s',1],[74.814,6.411,21.714,'g'],
       [82.739,6.409,16.531,'p'],[112.638,-4.517,8.625,'f'],[112.157,-16.799,10.137,'c']]],
   [11,[[14.21,6.733,18.579,1],[34.527,6.694,17.273,4],[60.63,6.596,12.432,1],
        [79.47,6.479,18.529,4],[97.187,6.279,12.748,3]],[
       [6.779,6.206,13.231,'g'],[12.548,6.336,10.487,'s'],[19.366,6.684,13.416,'p',2],
       [59.821,6.274,9.621,'a'],[65.263,6.381,12.369,'s',1],[93.817,5.916,10.899,'f'],
       [101.467,5.879,12.144,'g'],[-4.228,-4.813,11.631,'s'],[-3.717,-16.81,7.811,'a']]]
 ]
 for(const [n,beds,trees] of plans)cout(n,(g,L,x)=>{
    avenue(ctx,g,L,x,9.844,beds)
    planted(ctx,g,trees)
    if(n===11)corner(ctx,g,0,-10.766,6.164,1.468)
 })
 function cout(n,draw){court(ctx,n,(_,wing)=>wing(0,draw))}
 cout(9,(g,L,x)=>{
    tandem(ctx,g,L,x,[-18.779,4.361],[89.568,4.111],[-19.502,22.188],[89.468,21.943],-6.879,0,2)
    corner(ctx,g,0,-10.215,11.259,1.358)
    planted(ctx,g,[
      [-6.347,-16.129,12.242,'f'],[-8.342,-5.336,10.526,'a'],[-3.12,-1.656,13.711,'p'],
      [-14.846,11.427,6.411,'s'],[-6.857,14.076,8.347,'g'],[.188,10.791,8.272,'p',2],
      [10.52,12.941,15.541,'s'],[17.682,9.826,21.316,'t'],[23.531,13.814,23.637,'t'],
      [29.618,11.682,16.155,'g'],[46.661,12.269,8.661,'f'],[52.87,10.774,7.314,'c'],
      [58.946,13.227,9.643,'p'],[70.232,10.677,12.336,'g'],[76.056,14.638,15.841,'s'],
      [81.932,11.386,7.814,'a'],[87.114,-15.803,12.377,'g']])
    drift(ctx,g,-6.751,-4.426,6.766,5.186,1.673,1)
    ctx.garden.pad(g,-8.828,2.417,8.541,4.291,tuff,.073)
    racks(ctx,g,-8.828,.379,8,0,true)
 })
 cout(10,(g,L,x)=>{
    tandem(ctx,g,L,x,[-20.798,3.286],[65.116,4.377],[-29.495,20.277],[65.46,20.448],5.611,3)
    corner(ctx,g,.039,-9.113,14.836,4.854)
    planted(ctx,g,[
      [-9.739,-15.866,13.621,'s',2],[-11.405,-3.34,10.824,'f'],[-4.612,-4.287,8.273,'c'],
      [-14.818,10.388,11.637,'f'],[-5.776,12.37,13.12,'s'],[2.77,9.967,11.129,'g',1],
      [10.771,13.536,8.323,'p'],[14.853,11.882,6.421,'c'],[33.879,11.777,14.728,'f'],
      [39.478,9.823,19.435,'g'],[48.419,11.313,22.438,'t',2],[57.149,11.576,14.476,'g']])
    drift(ctx,g,-9.461,-3.278,8.398,4.737,1.175,2)
 })
 cout(12,(g,L,x)=>{
    tandem(ctx,g,L,x,[-4.112,4.202],[82.537,4.417],[-4.745,21.907],[82.519,21.476],3.776,2,2)
    corner(ctx,g,0,-10.533,4.398)
    planted(ctx,g,[
      [1.344,10.047,13.523,'p',2],[6.517,13.815,11.177,'f'],[13.23,10.541,9.947,'g'],
      [21.871,12.837,14.187,'s'],[26.447,10.252,11.933,'p'],[33.684,13.466,8.638,'a'],
      [46.723,11.546,12.046,'g',1],[53.572,13.979,14.741,'s',2],[59.133,10.848,10.174,'p'],
      [68.967,12.614,12.777,'g'],[77.247,10.249,11.746,'s']])
 })
 cout(13,(g,L,x)=>{
    tandem(ctx,g,L,x,[-2.665,3.168],[71.072,3.357],[-2.393,19.229],[74.594,20.244],-4.759,1)
    planted(ctx,g,[
       [3.172,10.289,10.183,'s'],[8.869,11.247,12.647,'p',1],[14.489,9.116,6.732,'a'],
       [30.531,11.161,12.868,'g'],[37.784,8.929,9.731,'c'],[45.679,12.461,13.542,'s',2],
       [53.232,10.436,10.413,'g'],[59.621,12.119,14.321,'f'],[67.388,9.976,11.422,'p']])
 })
}
export function groves(ctx){
 court(ctx,7,(_,wing)=>wing(0,(g,L,x)=>seven(ctx,g,L,x)))
 diagonal(ctx)
 lowerWest(ctx)
 east(ctx)
}
