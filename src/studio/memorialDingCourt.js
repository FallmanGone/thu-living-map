// The red walk to the former Chengzhi School. Keep the protected
// egress broad enough for the clipped corners of the four steps.
import {Q,PI,close,middle,box,B,F,tint,vary,row,abs,STONE,IRON} from './memorialBrick.js'
import {edge,paved,pathStones,bench} from './schoolBeds.js'
import {reserve,stoneRun,grated} from './memorialGround.js'

const red=0xbb7b55,pale=0xbeab91
function redWalk(g){
 // Small running-bond bricks at the arch. The two curb lines meet the
 // avenue at different points and finish level with its long pavement.
 const W=2.867,x=-2.232,z=11.67,H=11.344
 g.slab([[[-3.68,17.381],[-.723,17.239],[-.723,6.078],[-3.68,6.078]]],.03,.113,red,STONE)
 middle(g,()=>{
    g.frame(x,z,0,()=>{
       for(let j=0;j<38;j++){
          const v=H*((j+.5)/38-.5)
          const count=j%2?6:5
          for(let i=0;i<count;i++){
             const a=Math.max(-.5,i/5-.5-(j%2)*.1),b=Math.min(.5,(i+1)/5-.5-(j%2)*.1)
             const col=g.rand()<.538?0xbf835e:0xcd8f66
             g.flat(W*(a+b)/2,.153+g.rand()*.002,v,W*(b-a)-.012,H/38-.013,vary(g,col,.125),0,STONE)
          }
       }
    })
 })
 edge(g,[-.753,7.172],[-.753,17.001],.194,.155,pale)
 edge(g,[-3.698,10.381],[-3.698,17.296],.185,.219,pale)
 edge(g,[-4.058,6.911],[-4.058,10.402],.181,.524,pale)
 paved(g,[[-.749,7.155],[.513,7.155],[.513,4.922],[-.749,4.922]],.138,pale)
 pathStones(g,-6.907,11.411,6.536,2.251,.136,0xb99e80)
 edge(g,[-10.14,12.543],[-3.698,12.543],.172,.164,pale)
 grated(g,-3.342,16.713)
}
function porch(g,bed){
 redWalk(g)
 pathStones(g,8.715,5.516,16.956,1.367,.126,0xad9982,true)
 edge(g,[.515,6.216],[17.145,6.216],.185,.145,pale)
 // Dark spires just outside the arch, a lighter flowering crown
 // behind them and old trees around the foot of the longer wing.
 for(const [x,z,h,k] of [
    [1.274,8.652,4.104,'cypress'],[2.965,8.942,3.701,'cypress'],
    [3.922,6.719,5.264,'apple'],[6.229,7.617,4.123,'apple'],
    [12.182,10.914,7.313,'ginkgo'],[15.748,8.162,6.426,'cypress'],[17.938,10.288,8.294,'scholar'],
    [-12.118,12.641,7.862,'cedar'],[-16.215,9.186,11.005,'scholar'],
    [-17.131,13.704,8.364,'plane'],[-10.846,14.927,4.617,'cypress']
 ])bed.tree(g,k,x,z,h,z*.468+x*.717)
 bed.hedge(g,'yew',.632,8.634,1.039,1.638)
 bed.hedge(g,'box',.48,9.733,.916,.301)
 bed.hedge(g,'box',1.221,10.125,1.152,.437)
 bed.hedge(g,'yew',1.866,9.913,1.294,1.722)
 bed.hedge(g,'privet',2.795,10.588,.863,1.061)
 bed.flowering(g,5.773,7.832,5.668,1.711,.061,2,1.184,458)
 bed.flowering(g,14.293,7.325,5.842,1.758,.067,0,1.081,459)
 bed.flowering(g,-11.826,14.297,8.28,2.607,.058,1,1.379,460)
 bed.trail(g,3.432,11.462,6.353,.23,.041,'daisy',1.33)
 bed.trail(g,13.719,12.627,7.354,-.19,.038,'grass',1.221)
 bed.stone(g,11.784,11.463,1.618,.864,.024,0)
 bed.stone(g,12.849,11.627,1.023,.319,.026,2)
 bed.stone(g,-10.052,13.476,1.619,.837,.031,1)
 bed.trail(g,-7.733,13.541,4.057,-.311,.045,'violet',1.24)
 bed.park(g,-8.769,11.407,3,-.126,.149,.676,461)
 bed.post(g,-4.323,15.012,0,.894,.07,.598)
 bed.bank(g,[-1.032,7.548],[-1.076,15.327],.173,.094,2,.767)
 bed.bank(g,[-3.56,10.717],[-3.515,16.731],.173,.064,0,1.069)
}
function back(g,bed){
 const A=[-10.539,-18.271],D=[-15.422,-25.528]
 pathStones(g,-3.526,-12.111,16.688,3.917,.143,0xb6a38b,true)
 stoneRun(g,bed,[-6.382,-13.481],A,2.832,.137,pale)
 stoneRun(g,bed,[-10.089,-17.683],D,2.683,.133,0xb1a086)
 bed.park(g,-.841,-12.733,6,.074,.159,.699,464)
 bench(g,-9.792,-12.915,PI,.157)
 bed.post(g,-9.529,-19.919,0,1.129,.055,.561)
 for(const [x,z,h,k] of [
    [-15.331,-15.236,9.934,'scholar'],[-20.089,-9.952,7.211,'cedar'],
    [-19.267,-6.024,5.838,'apple'],[-20.025,.743,8.011,'plane'],
    [-7.032,-18.906,8.919,'ginkgo'],[-2.392,-17.755,10.934,'plane'],
    [2.941,-16.297,6.256,'cedar'],[3.711,-20.216,8.271,'cypress'],
    [9.171,-16.133,10.248,'scholar'],[12.835,-11.319,9.922,'plane'],[18.634,-7.698,7.136,'apple']
 ])bed.tree(g,k,x,z,h,z*.468+x*.723)
 bed.flowering(g,-2.134,-15.974,10.056,2.148,.073,3,1.304,462)
 bed.flowering(g,-15.117,-7.762,6.179,2.479,.049,1,1.532,463)
 bed.trail(g,-15.636,-19.376,7.448,.781,.051,'grass',1.387)
 bed.stone(g,-12.417,-16.233,1.308,.461,.024,1)
 bed.stone(g,-13.327,-16.512,1.729,1.361,.054,0)
}
export function dingCourt(ctx,g,bed){
 const lane=(x,z)=>z< -12&&z>= -25.8&&abs(x-.721*(z+13.581)+6.638)<2.186
 reserve(ctx,g,36,
    (x,z)=>lane(x,z)||z> -14.483&&(
       x> -12.882&&x<5.146&&z< -9.833||
       x> -10.516&&x<17.256&&z>4.352&&z<6.29||
       x> -4.284&&x<.257&&z<17.734&&z>5.449||
       x> -10.553&&x< -3.694&&z<12.65&&z>9.764),
    (x,z)=>lane(x,z)||x>=-20.942&&x<=19.474&&z>= -19.763&&z<17.335-.101*x,
    (x,z)=>x> -12.621&&x<8.643&&z>= -22.357&&z<=17.534)
 porch(g,bed)
 back(g,bed)
}
