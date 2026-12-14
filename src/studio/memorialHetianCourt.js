// The diagonal entrance opens on to a square grid of brick pavers.
// Two greens and the cycle stands interrupt it before the street.
import {
 PI,Q,BOTH,row,tint,vary,level,close,middle,far,box,B,F,bead,rect,face,port,
 abs,sin,cos,STONE,IRON
} from './memorialBrick.js'
import {pathStones,paved,edge,bench,ribbonBed} from './schoolBeds.js'
import {reserve,stoneRun,grated,taper} from './memorialGround.js'

// Intersect each portion of a paving course with the corner of the
// paved court. The pale borders describe the grid even at middle zoom.
function paveGrid(g){
 const C=0xbd8969,base=0x9f6d56,w=2.863
 const edgePoints=[[1.307,28.056],[1.309,31.329],[10.316,42.717],[18.12,42.632],
                   [32.672,29.832],[32.628,19.863],[30.781,16.521],[16.967,16.523]]
 // The invisible part under the portico also closes the cut corner.
 g.slab([edgePoints],.018,.112,base,STONE)
 level(g,-146,()=>g.cap([edgePoints],.147,0xb88968,15))
 function crop(P,i,n,high){
    if(!P.length)return P
    let A=P.at(-1),inside=(A[i]<=n)===high
    const shape=[]
    for(const D of P){
       const ok=(D[i]<=n)===high
       if(ok!==inside){
          const t=(n-A[i])/(D[i]-A[i])
          shape.push([A[0]+t*(D[0]-A[0]),A[1]+t*(D[1]-A[1])])
       }
       if(ok)shape.push(D)
       A=D
       inside=ok
    }
    return shape
 }
 function lay(x,z,W,D,y,color,kind=STONE){
    const shape=crop(crop(crop(crop(edgePoints,0,x,false),0,x+W,true),1,z,false),1,z+D,true)
    const P=shape.map(([u,v])=>[u,y,v])
    for(let j=2;j<P.length;j++)g.tri(P[0],P[j-1],P[j],color,kind)
 }
 middle(g,()=>{
    for(let i=0;i<12;i++)for(let j=0;j<10;j++){
       const x=.971+i*w,z=15.417+j*w
       lay(x,z,w-.008,.31,.149,0xc69d80)
       lay(x,z+.315,.312,w-.319,.147,0xc39675)
       lay(x,z,.32,.32,.156,tint(0xe2c6a3,.867+.223*g.rand()))
       lay(x+.322,z+.314,w-.334,w-.323,.143,vary(g,C,.074))
    }
 })
 close(g,()=>{
    for(let i=0;i<12;i++)for(let j=0;j<10;j++){
       const x=1.301+i*w,z=15.742+j*w
       for(let k=0;k<6;k++){
          const y=z+.416*k
          if(g.rand()>.363)lay(x,y,2.507,.017,.153,0x875f4c)
          if(g.rand()>.554)lay(x+Math.floor(3*g.rand())*.821,y,.801,.392,.151,vary(g,C,.162))
       }
    }
 })
 for(const i of [1,3,5,6])edge(g,edgePoints[i],edgePoints[i+1],.174,.156,0xae9b84,1.41)
 grated(g,11.082,40.532,.159)
 grated(g,30.312,24.128,.162)
}
function southern(g,bed){
 paveGrid(g)
 // Breaks in the planting match both the shorter, ground-level glass
 // passage and the plaza by the tall name panel.
 pathStones(g,-8.283,29.928,19.456,3.548,.137,0xaa9075,true)
 pathStones(g,-19.994,28.817,7.999,5.192,.142,0xb7a890,true)
 pathStones(g,-8.198,41.275,32.452,2.494,.145,0xb3a58f,true)
 pathStones(g,-22.053,38.784,4.464,5.311,.133,0xb6a181,true)
 edge(g,[-23.857,31.413],[.979,31.714],.171,.171,0xb2a08c,1.31)
 edge(g,[-19.83,40.027],[7.995,40.028],.185,.164,0xbaa98d,1.529)
 stoneRun(g,bed,[6.481,41.287],[11.083,41.545],2.358,.134,0xb3a58f,0)
 bed.park(g,.273,30.081,9,.031,.154,.681,517)
 bed.park(g,-11.385,30.115,6,-.016,.154,.664,518)
 bed.park(g,20.523,11.594,8,-Q+.012,.154,.731,519)
 for(const [x,z,h,k] of [
    [-20.813,34.024,8.816,'plane'],[-15.376,35.826,10.998,'ginkgo'],
    [-11.641,34.112,9.015,'scholar'],[-8.214,37.089,8.129,'plane'],
    [-3.753,34.623,10.236,'plane'],[.318,37.715,6.085,'apple'],
    [4.275,38.136,5.723,'ginkgo'],[23.152,41.021,6.732,'scholar'],
    [29.853,38.794,8.084,'plane'],[31.213,35.161,6.349,'apple']
 ])bed.tree(g,k,x,z,h,z*.876+x*.543,0,.044)
 for(const [x,z,w,d,p,j] of [
    [-16.41,33.47,10.816,2.381,1,117],[-4.772,34.163,8.248,2.816,2,118],
    [-3.931,38.811,13.612,1.531,3,119],[26.143,40.393,11.106,2.275,0,120]
 ])bed.flowering(g,x,z,w,d,.041,p,1.196,j,true)
 bed.hedge(g,'box',1.738,36.521,1.178,2.047)
 bed.hedge(g,'yew',2.758,37.638,1.643,.84)
 bed.stone(g,-10.741,37.551,1.587,1.78,.033,1)
 bed.stone(g,-11.766,37.256,1.139,.143,.032,0)
 bed.trail(g,-13.529,38.927,8.616,-.119,.045,'daisy',1.264)
 bed.trail(g,1.953,37.861,5.41,.735,.055,'grass',1.438)
 bed.trail(g,27.279,37.049,9.93,-.721,.05,'violet',1.276)
 bed.post(g,-18.963,39.647,0,.988,.047)
 bed.post(g,4.619,39.464,0,1.113,.047)
 bed.post(g,29.04,33.951,1,1.169,.073)
 bench(g,-15.591,41.176,0,.158)
 bed.bank(g,[-18.912,40.334],[2.741,40.384],.155,.112,1,.853)
 bed.bank(g,[-15.178,31.236],[2.188,31.336],.165,.152,2,.804)
}
function eastern(g,bed){
 pathStones(g,19.893,-6.104,5.791,46.037,.137,0xb29d87,true)
 pathStones(g,21.683,18.033,3.142,3.437,.124,0xbf9579,true)
 edge(g,[22.799,16.467],[22.799,-28.713],.19,.181,0xb8a58d,1.432)
 pathStones(g,27.909,-25.904,10.691,3.838,.128,0xab9c89,true)
 pathStones(g,27.798,5.675,10.591,3.651,.132,0xb59779,true)
 for(const [x,z,h,k] of [
    [25.16,12.884,7.771,'apple'],[29.237,11.383,8.114,'ginkgo'],
    [27.539,1.237,9.712,'plane'],[24.541,-2.827,7.449,'scholar'],
    [28.142,-6.357,10.259,'ginkgo'],[25.19,-12.781,8.346,'apple'],
    [28.192,-16.322,9.227,'plane'],[27.264,-21.331,8.427,'cedar'],
    [28.983,-30.243,8.312,'scholar'],[19.628,-32.72,6.872,'ginkgo']
 ])bed.tree(g,k,x,z,h,x*.214+z*.651)
 for(const [z,w,p] of [[11.799,6.891,0],[-2.051,9.748,3],[-13.771,11.738,2],[-20.747,3.947,1]]){
    g.frame(24.392,z,Q,()=>{
       bed.flowering(g,0,0,w,1.647,.051,p,1.043,121+p)
       bed.bank(g,[-w*.491,1.946],[w*.491,1.946],.155,.112,2,.839)
    })
 }
 bed.trail(g,30.882,12.009,6.881,1.39,.049,'daisy',1.42)
 bed.trail(g,29.893,-4.918,11.812,1.663,.044,'grass',1.41)
 bed.stone(g,24.886,-7.804,1.551,.777,.052,2)
 bed.stone(g,25.363,-8.829,1.216,.797,.041,0)
 bed.park(g,19.179,-18.259,11,-Q,.159,.649,520)
 bed.park(g,19.137,-6.424,8,-Q,.154,.713,521)
 bed.post(g,23.341,8.301,0,1.018,.053)
 bed.post(g,23.267,-14.125,0,.942,.059)
 bench(g,28.603,-26.96,0,.144)
}
function inner(g,bed){
 // The open side of the U joins the drive beneath the new glazed bridge.
 pathStones(g,-20.454,-3.116,8.174,34.271,.143,0xab9d87,true)
 pathStones(g,-19.427,17.142,4.989,7.832,.135,0xb29a80,true)
 pathStones(g,-20.491,-25.358,7.869,12.234,.151,0xb3a389,true)
 pathStones(g,-5.937,-10.346,22.963,3.455,.138,0xb9a28b,true)
 pathStones(g,-5.996,-.093,22.768,4.013,.139,0xb59b7e,true)
 pathStones(g,3.492,-5.656,3.772,7.786,.147,0xae9d82,true)
 pathStones(g,-15.662,-5.521,4.052,7.488,.148,0xb1a18a,true)
 const green=[[-13.718,-8.611],[-13.718,-2.102],[1.655,-2.102],[1.655,-8.611]]
 for(const [i,A] of green.entries())edge(g,A,green[(i+1)%4],.239,.189,0xb5a98d)
 bed.tree(g,'ginkgo',-10.966,-5.841,9.81,.698)
 bed.tree(g,'apple',-3.818,-4.792,6.431,3.173)
 bed.tree(g,'cypress',-1.094,-5.261,4.151,2.119)
 bed.flowering(g,-9.143,-4.386,7.712,2.173,.089,0,1.174,127)
 bed.flowering(g,-1.373,-6.791,4.353,1.815,.062,3,1.211,128)
 bed.trail(g,-7.656,-7.834,8.452,-.111,.049,'daisy',1.227)
 bed.stone(g,-5.831,-5.573,1.689,.671,.034,1)
 bed.stone(g,-6.708,-5.974,1.134,1.638,.034,0)
 bench(g,-8.646,-1.558,0,.161)
 bench(g,-6.479,-9.241,PI,.153)
 bed.post(g,-13.182,-2.692,0,.862,.068)
 bed.post(g,.733,-7.495,1,1.061,.062)
 bed.park(g,-18.313,6.954,9,Q,.161,.654,522)
 // A slim footway runs behind the northern classrooms.
 pathStones(g,.722,-30.175,41.915,3.869,.136,0xaf9e8b,true)
 pathStones(g,-21.244,-34.797,6.619,6.874,.147,0xb7a48c,true)
 pathStones(g,27.161,-30.231,11.078,3.448,.129,0xb49f85,true)
 for(const [x,z,h,k] of [[-10.334,-34.184,7.941,'cedar'],[-4.488,-34.449,8.363,'ginkgo'],[5.793,-34.042,7.568,'apple'],[12.481,-33.776,9.113,'plane']]){
    bed.tree(g,k,x,z,h,x*.571)
 }
 for(const x of [-10.121,1.271,12.666]){
    bed.flowering(g,x,-34.699,9.457,2.981,.058,x<0?2:3,1.041,133+Math.floor(x))
 }
 bed.park(g,8.926,-31.046,7,PI,.148,.747,523)
 bed.post(g,-11.712,-32.663,1,.884,.051)
}
export function hetianCourt(ctx,g,bed){
 reserve(ctx,g,65,
    (x,z)=>x> -24.53&&x<32.926&&z> -37.122&&z<43.036&&(
       x< -16.33||z>39.94||z>27.63&&z<31.69||
       x>.962&&z>16.129&&(x<18.426||z<29.9+(32.98-x)*.866)||
       z< -28.066&&z> -32.46||x>16.794&&(x<22.885||abs(z-5.616)<2.002||abs(z+25.86)<2)||
       x<5.886&&z> -12.869&&z<2.154&&(x< -13.381||x>1.37||z< -8.237||z> -2.406)),
    (x,z)=>x>= -24.888&&x<=32.831&&z>= -36.799&&z<=42.751,
    (x,z)=>x>= -24.333&&x<=32.282&&z>= -36.228&&z<=42.445)
 southern(g,bed)
 eastern(g,bed)
 inner(g,bed)
}
