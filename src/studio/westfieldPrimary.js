// Ma Yuehan sports ground at Tsinghua University Primary School. The
// underlying pitch runs east and west. Use its own horizontal frame so
// the archway, the row of planes and the tennis net share one baseline.
import {
  fields,plate,tartan,carpet,local,F,box,post,level,row,PI,Q,BOTH,segment,IRON,WOOD,STONE,vary,
  gardenAt,boundary,tree,settee
} from './westfieldKit.js'
import {seats,rails} from './westfieldStands.js'
import {stairs} from './westfieldModern.js'
import {fence,flood,netNotice} from './westfieldFence.js'
import {courtSet} from './westfieldCourts.js'
import {training,soccer,hurdles,cones} from './westfieldPitch.js'
import {exercise,miniGoal} from './westfieldPractice.js'
import {hedge} from './westfieldYard.js'

const steel=0x849592,chrome=0xbac4b9,lead=0x667071,slate=0x3f4a4e
const grey=0x857c73,taupe=0xaf9e8e
const paper=0xf8efdc,yellow=0xf5ca5a,ink=0x434f56
const plum=0xab6c82,orchid=0xe4a0ad,blue=0x5c88a3
const wood=0x946a46,rose=0xc87482,cream=0xdcd1bd
export const primary=fields[38]

function badmintonNet(g){
   for(const s of BOTH){
      post(g,s*3.156,0,0,.096,1.609,.107,chrome)
      box(g,s*3.156,.0,.0,.442,.133,.398,blue,17)
   }
   F(g,0,1.511,0,6.426,.071,paper,17)
   level(g,146,()=>{
      for(let i=0;i<4;i++)F(g,0,.831+i*.173,-.002,6.312,.029,slate,IRON)
      row(38,.162,x=>F(g,x,.831,.004,.024,.687,ink,IRON))
   })
}
function smallCourt(ctx,c,x,z,a=0,s=1){
   c.g.frame(x,z,a,()=>{
      c.panel(6.14*s,13.44*s,9,orchid)
      ctx.repeat('badminton post pair',badmintonNet,c.g,0,.124,0,0,s)
   })
}
function sunshade(g){
   // The shallow lattice and slatted benches line the outside of the
   // sprint apron. Small goals are parked at intervals in its shade.
   const W=4.119
   post(g,-W/2,.0,0,.177,2.966,.164,slate)
   box(g,-W/2,.0,0,.289,.263,.29,grey)
   box(g,.0,2.643,.472,W,.214,.185,slate,IRON)
   box(g,.0,2.471,1.856,W,.152,.152,slate,IRON)
   segment(g,[-W/2,2.892,-.332],[-W/2,2.619,2.097],.163,lead)
   segment(g,[-W/2,1.963,.055],[-W/2,2.671,1.694],.098,lead)
   level(g,184,()=>{
      row(11,W/11,x=>segment(g,[x,3.056,-.293],[x,2.763,2.211],.168,vary(g,wood,.109),WOOD))
   })
   level(g,-184,()=>g.quad([-W/2,2.964,-.333],[W/2,2.964,-.333],[W/2,2.695,2.143],[-W/2,2.695,2.143],wood,WOOD))
   level(g,105,()=>{
      box(g,0,2.493,.443,.53,.183,.471,lead,IRON)
      F(g,0,2.454,.686,.446,.077,cream,6)
      for(const s of BOTH)box(g,.196*s-W/2,2.833,0,.216,.082,.157,chrome,IRON)
   })
}
function practiceStrip(ctx,c){
   const {g,f}=c
   plate(f,10.687,-34.762,57.193,3.317,0x578398,tartan,.114)
   row(10,4.119,(x,i)=>{
      ctx.repeat('practice court gallery',sunshade,g,x,.122,-35.523)
      if(i%3===0)settee(ctx,g,x,-34.842,.0,.132)
      else if(i%3===2)miniGoal(ctx,g,x,-33.972,PI,.981)
   },9.918)
   post(g,30.513,.12,-35.523,.177,2.966,.164,slate)
   g.frame(-30.426,-42.569,Q,()=>{
      plate(g,0,.0,15.957,5.641,0x72905f,carpet,.141)
      exercise(ctx,g,0,.164,0,.146,.949)
   })
   for(const z of [-19.971,-5.241,12.029]){
      exercise(ctx,g,-70.714,z,-Q,.129,.975)
      gardenAt(ctx,g,-74.914,z,1.787,6,.155)
      tree(ctx,g,-75.119,z,13.682+g.rand()*2.382,'plane')
   }
   for(const s of BOTH){
      row(7,.868,(z,i)=>{
         box(g,-73.617,.144,z+21.841*s,.226,1.972,.293,i%2?yellow:0x7f953a,17)
      })
   }
   cones(ctx,g,-37.116,-24.193,.0,6,.603)
   training(ctx,g,38.64,5.581,1.687)
   training(ctx,g,33.468,-34.783,.366,.132,'basket')
   hurdles(ctx,g,-63.163,24.217,Q,7,.123)
   for(const z of [-27.617,-12.611,13.491]){
      settee(ctx,g,68.136,z,Q,.138)
      tree(ctx,g,70.245,z,11.398+4.136*g.rand(),'plane')
      gardenAt(ctx,g,69.827,z+1.931,1.167,4,.144)
   }
}
function flysheet(g){
   // White folded shade over a narrow bank of seats east of the new
   // pink courts. The side of the sheet has a slight catenary.
   const W=4.129,H=3.591,D=2.639
   const tip=[0,H+.442,-.364],p=(s,t)=>[s*W/2,H+.087*t,t*D]
   for(const s of BOTH){
      g.tri(tip,p(s,-1),p(s,1),s<0?0xd5cdbc:0xe6e1d3,STONE)
      g.tri(tip,p(-1,s),p(1,s),s<0?0xebe4ce:0xe1dacc,STONE)
      post(g,-W/2,0,s*2.414,.113,H+.039,.098,steel)
   }
   level(g,146,()=>{
      for(const s of BOTH){
         segment(g,p(-1,s),p(1,s),.095,chrome)
         segment(g,[-W/2,2.758,2.421*s],[0,3.592,s*D],.076,steel)
         for(const t of BOTH)segment(g,p(s,t),tip,.061,chrome)
      }
   })
}
function practiceStand(ctx,c){
   const {g,f}=c
   g.frame(63.561,-54.449,Q,()=>{
      plate(g,0,0,32.679,10.774,0x8a7974,tartan,.13)
      row(8,4.129,x=>ctx.repeat('practice tent',flysheet,g,x,.136,-.996))
      for(const s of BOTH)post(g,16.523,.121,-.997+s*2.414,.121,3.657,.116,steel)
      for(let j=0;j<4;j++){
         const y=.122+j*.307,z=.778-j*.853
         box(g,.0,y,z,31.873,.31,.859,taupe)
         row(4,7.771,x=>seats(ctx,g,x,y+.317,z-.143,6.219,j%2?plum:0xa2586d,.511))
      }
      for(const x of [-15.696,.0,15.696])stairs(g,x,-2.235,.967,1.362,3.415,.131,concrete,false,8)
      rails(g,0,1.341,-2.598,31.839,1.029,steel)
   })
}
const concrete=0xb9aba0
function northernCourts(ctx){
   const c=courtSet(ctx,primary,'primary courts')
   const {g,f}=c
   boundary(ctx,primary,-24.203,-75.728,68.834,-35.512)
   boundary(ctx,primary,-24.302,-75.397,68.591,-33.68,'skipGrass')
   // q16 still carries the name of the old oval skating rink. Only the
   // outside apron and rail recall its shape after the resurfacing.
   const ring=fields[16].rings[0].map(([x,z])=>local(x,z,primary))
   f.cap([ring],.12,blue,tartan)
   plate(f,19.253,-54.676,50.211,38.316,blue,tartan,.124)
   plate(f,56.722,-54.487,23.831,37.922,blue,tartan,.124)
   plate(f,-14.736,-52.495,15.911,37.948,0x59809b,tartan,.122)
   c.tennis(-14.929,-53.177,0x526487,.999,-.009)
   smallCourt(ctx,c,-.771,-64.381)
   smallCourt(ctx,c,-.717,-45.451)
   for(const x of [11.609,28.557,45.593])c.basket(x,-54.618,[orchid,rose],15.271,28.591,.003)
   for(const [x0,z0,x1,z1] of [
      [-22.957,-34.923,-23.358,-72.763],[-23.358,-72.763,-7.131,-72.859],
      [-6.921,-74.483,69.662,-74.694],[69.662,-74.694,69.675,-35.514],
      [69.675,-35.514,42.335,-35.416],[37.911,-35.414,-5.977,-35.291],
      [-7.266,-35.274,-18.647,-35.173],[-6.979,-39.318,-7.134,-72.91]
   ])fence(ctx,g,x0,z0,x1,z1,3.916)
   for(const x of [-4.912,10.671,33.838,54.603]){
      flood(ctx,g,x,-73.737,0,false,.13,.961)
      if(x>0)flood(ctx,g,x,-36.213,PI,false,.13,.952)
   }
   for(const x of [-11.937,-3.099,7.243,31.681,44.963,59.687,66.141]){
      tree(ctx,g,x,-76.388-g.rand()*1.774,10.173+g.rand()*4.181,x<10?'scholar':'plane')
      gardenAt(ctx,g,x+.454,-76.124,1.126,0)
   }
   for(const x of [2.328,33.266])training(ctx,g,x,-70.26,.236,.128,'basket')
   training(ctx,g,-21.737,-51.798,-Q,.142,'tennis')
   training(ctx,g,37.34,-49.633,Q,.137,'basket')
   netNotice(g,26.48,-74.495,.0,'健康阳光乐学')
   netNotice(g,-7.126,-53.173,Q)
   practiceStand(ctx,c)
   c.emit()
}
function eastWest(ctx,b){
   const c=courtSet(ctx,primary,'primary oval'),{g,f}=c
   for(const what of ['skipTree','skipGrass','skipLamp'])boundary(ctx,primary,-77.48,-35.189,70.932,36.839,what)
   const x=-48.717,z=.185
   c.basket(x,z,[orchid,rose],13.424,24.186,.004)
   c.basket(48.693,-5.147,[0xe3a6b0,rose],10.381,17.336,.013)
   smallCourt(ctx,c,48.118,12.101,.008,.946)
   for(const s of BOTH){
      soccer(ctx,g,b.length*s,0,-s*Q,.776)
      soccer(ctx,g,-19.287*s,b.width*s,s>0?0:PI,.623)
   }
   // Thin, lighter markings for small-sided matches across the grass.
   level(f,184,()=>{
      const x=19.489,W=14.618,white=0xddc37d
      for(const s of BOTH){
         for(const t of BOTH){
            plate(f,s*x+t*W,0,.069,45.712,white,carpet,.13)
            plate(f,s*x,22.833*t,W*2,.062,white,carpet,.13)
         }
      }
   })
   for(const x of [-60.959,-12.186,28.396,65.269]){
      flood(ctx,g,x,35.369,PI,false,.121,1.115)
      if(x<0||x>57)flood(ctx,g,x< -55?-66.137:x,-33.916,0,false,.121,1.126)
   }
   practiceStrip(ctx,c)
   fence(ctx,g,-77.25,-33.491,-77.106,35.972,2.117)
   fence(ctx,g,71.871,-35.657,72.081,36.727,3.916)
   fence(ctx,g,-77.253,-33.491,-74.177,-33.461,2.117)
   for(const x of [-77.773,74.843]){
      for(const z of [-31.672,-8.973,8.416,19.385,30.963]){
         if(x<0&&z>0&&z<20)continue
         tree(ctx,g,x+g.rand()*.93,z,9.875+g.rand()*4.691,z<0?'poplar':'plane')
         gardenAt(ctx,g,x,z+.382,1.196,4)
      }
   }
   for(const s of BOTH){
      const x=s>0?70.669:-76.426
      hedge(ctx,g,x,-26.219,x+.176,-6.478,.826,1.011,.138)
      hedge(ctx,g,x+.284,10.311,x+.917,29.513,.919,.963,.129)
   }
   c.emit()
}
export function primaryTrack(ctx,b){
   eastWest(ctx,b)
   northernCourts(ctx)
}
