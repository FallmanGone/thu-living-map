// Pale block paving across the court and below the glass bridge. The
// openings between the beds lead straight to the three-step recesses.
// The paving ends at the walk beside the original laboratory.
import {
 PI,Q,BOTH,row,tint,vary,middle,far,close,box,B,F,bead,abs,STONE,IRON
} from './memorialBrick.js'
import {pathStones,paved,edge,bench} from './schoolBeds.js'
import {reserve,grated,stoneRun} from './memorialGround.js'

const curb=0xb6a994,flags=0xb1a18a,paver=0xbfae97,loam=0x827552
function utility(g,x,z,r,y=.162){
 g.cyl(x,y-.034,z,r+.059,r+.044,.052,0x8a7e6d,15,IRON)
 g.cyl(x,y,z,r,r,.024,0x696158,14,IRON)
 close(g,()=>{
    row(9,r*.181,u=>g.flat(x+u,y+.029,z,.021,2*Math.sqrt(r*r*.861-u*u),0x877f71,0,IRON))
    row(2,r*.769,v=>g.flat(x,y+.032,z+v,1.62*r,.022,0x82766a,0,IRON))
 })
}
function islands(g,bed){
 const S=15.307,N=8.348
 const cells=[[-23.622,-10.327,2],[-7.274,5.842,3],[9.117,21.043,0]]
 for(const [i,[L,R,palette]] of cells.entries()){
    const w=R-L,x=(R+L)*.5
    const curve=.977
    const plant=[[L,N],[L,S-curve*.359],[L+curve*.613,S],[R-curve,S],[R-.291,S-.242],
         [R,S-.864],[R,N+.649],[R-.491,N],[L,N]]
    g.slab([plant.slice(0,-1)],.034,.135,loam,STONE)
    g.cap([plant.slice(0,-1)],.183,0x8b9950,11)
    plant.slice(1).forEach((point,j)=>edge(g,plant[j],point,.232,.158,curb,.984,.16))
    bed.flowering(g,x-.348,10.302,w-1.255,2.695,.196,palette,.903,607+i,true)
    bed.flowering(g,i===1?R-3.43:L+3.473,13.118,w*.422,1.707,.198,(palette+1)%4,.891,610+i)
    bed.trail(g,x+.302,14.643,w-2.066,.031,.197,i===1?'violet':'daisy',.977)
    bed.trail(g,x,9.241,w-1.139,.009,.199,'grass',1.193)
    bed.hedge(g,'yew',R-2.145,11.814,1.766,1.849,.191)
    bed.hedge(g,'box',R-1.113,12.083,1.187,.187,.199)
    bed.stone(g,R-2.996,12.748,1.159,2.382,.18,2)
    bed.stone(g,R-3.664,12.997,.851,.462,.183,1)
    for(const s of BOTH){
       bed.post(g,x+s*(w*.5-.926),14.593,0,.861,.213,.536)
       if(s>0||i!==1)bed.post(g,x+s*(w*.5-.768),9.087,1,.846,.193,.431)
    }
    bed.bank(g,[L+.433,S+.324],[R-1.118,S+.304],.163,.125,palette%3,.76)
 }
 for(const [x,z,h,k] of [
    [-21.157,10.463,5.424,'apple'],[-15.349,12.076,7.729,'ginkgo'],[-12.619,10.716,6.477,'plane'],
    [-4.412,10.522,6.823,'ginkgo'],[2.02,12.554,4.442,'apple'],
    [11.704,11.759,5.301,'apple'],[17.435,10.663,6.411,'ginkgo']
 ])bed.tree(g,k,x,z,h,.352*x,0,.184)
}
function approach(g,bed){
 pathStones(g,-.193,5.883,53.848,4.948,.149,paver,true)
 pathStones(g,-.222,16.961,53.673,3.407,.144,flags,true)
 for(const [x,w] of [[-25.338,3.456],[-8.848,3.016],[7.483,3.324],[23.854,5.679]]){
    pathStones(g,x,11.865,w+.048,6.973,.141,flags,true)
 }
 islands(g,bed)
 pathStones(g,-34.464,17.332,15.163,3.456,.136,flags,true)
 bench(g,-16.875,16.203,0,.163)
 bench(g,16.126,16.165,0,.157)
 bench(g,-14.413,7.712,PI,.164)
 bed.park(g,-35.261,16.998,8,.047,.153,.657,927)
 bed.bowl(g,-25.697,11.716,'blush',1.143,.151)
 for(const x of [-19.641,-7.815,4.227,19.271])grated(g,x,7.831,.163,.791,.381)
 utility(g,-8.667,10.682,.353)
 utility(g,6.625,16.632,.394)
}
function drive(g,bed){
 // The western boundary of He Tian's paving is very slightly skew to
 // this one. A broad stone join fills the tapered edge under the bridge.
 paved(g,[[26.495,19.273],[35.217,19.27],[34.38,-25.821],[24.935,-25.498],
          [24.922,-4.226],[26.491,-4.061]],.133,paver,true)
 pathStones(g,26.717,-15.129,2.997,21.939,.145,flags,true)
 pathStones(g,34.531,-4.478,1.953,44.867,.154,0xbaa98e,true)
 utility(g,30.282,3.864,.439)
 utility(g,31.277,8.328,.513)
 utility(g,29.184,-10.381,.434)
 grated(g,27.261,-13.678,.155,.959,.351,Q)
 grated(g,27.313,2.734,.161,.878,.427,Q)
 bed.park(g,27.843,-17.135,7,Q,.161,.659,928)
 bed.post(g,34.763,15.712,0,.964,.17,.58)
 bed.post(g,33.384,-23.671,1,.899,.142,.526)
 for(const z of [-2.393,-9.31]){
    for(const x of [28.039,33.634]){
       g.cyl(x,.166,z,.098,.081,.657,0x696252,7,IRON)
       g.cyl(x,.613,z,.102,.103,.086,0xd3b17c,7,IRON)
       g.cyl(x,.766,z,.096,.106,.137,0x75695c,7,IRON)
    }
 }
 // Connect to the existing service road north of the passage.
 paved(g,[[31.238,-24.436],[40.16,-24.317],[40.183,-27.489],[35.962,-27.627]],.128,flags,true)
}
function service(g,bed){
 pathStones(g,-1.664,-18.961,54.74,6.903,.143,0xab9c88,true)
 stoneRun(g,bed,[-39.353,-8.273],[-27.59,-20.187],4.16,.134,flags)
 stoneRun(g,bed,[-44.693,-2.564],[-38.54,-8.971],3.984,.142,flags,1)
 pathStones(g,-44.613,8.099,5.946,19.146,.138,0xac9d8a,true)
 pathStones(g,-45.683,17.824,8.217,5.216,.143,flags,true)
 edge(g,[-28.932,-22.419],[24.93,-22.419],.194,.168,curb,1.54)
 bed.park(g,-11.283,-21.323,8,PI,.156,.642,528)
 bed.park(g,-1.241,-21.224,11,PI,.158,.674,529)
 bed.park(g,-43.437,6.793,9,Q,.157,.672,530)
 bed.post(g,-46.554,12.137,0,.988,.157,.521)
 bed.post(g,-45.959,2.591,1,1.027,.142,.535)
 bench(g,16.513,-21.611,PI,.159)
 for(const [x,z,h,k] of [
    [-40.939,-12.321,9.113,'ginkgo'],[-36.812,-15.293,9.446,'cypress'],
    [-31.147,-21.587,7.172,'ginkgo'],[-25.237,-24.616,6.392,'apple'],
    [-19.861,-26.731,10.423,'plane'],[-15.427,-24.818,8.179,'scholar'],
    [-10.646,-26.549,7.789,'cedar'],[-2.447,-26.343,6.392,'ginkgo'],
    [5.019,-25.098,9.981,'scholar'],[8.761,-27.642,7.485,'plane'],
    [15.273,-25.694,7.166,'apple'],[21.492,-26.478,8.894,'ginkgo'],
    [28.248,-27.931,7.287,'cypress']
 ])bed.tree(g,k,x,z,h,x*.631+z*.249)
 for(const [x,w,p] of [[-22.514,10.477,0],[-10.747,9.446,3],[2.837,12.117,2],[18.232,13.179,1]]){
    bed.flowering(g,x,-24.332,w,2.327,.063,p,1.149,929+p,true)
    bed.trail(g,x,-26.376,w-.526,-.071,.06,p%2?'violet':'grass',1.163)
    bed.post(g,x+.345*w,-22.964,0,.972,.048,.541)
 }
 bed.trail(g,-37.923,-14.397,7.274,-.739,.067,'daisy',1.104)
 bed.stone(g,-30.154,-22.639,1.691,.847,.058,1)
 bed.stone(g,-29.273,-22.928,1.482,.371,.053,2)
}
export function northCourt(ctx,g,bed){
 reserve(ctx,g,65,
   (x,z)=>x>= -48.603&&x<=35.427&&z<=20.211&&(
       z>3.147||x>=24.734&&z>= -25.925||
       x< -41.449&&z> -1.546||z< -15.175&&x> -29.376&&z>= -22.692||
       x<=-26.219&&abs(x+z+47.564)<3.013),
   (x,z)=>x>= -47.272&&x<35.328&&z> -27.374&&z<=20.143,
   (x,z)=>x>= -47.238&&x<35.211&&z> -25.229&&z<=20.943)
 approach(g,bed)
 drive(g,bed)
 service(g,bed)
}
