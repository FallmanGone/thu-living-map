// East entrance, side gardens, bridge underpasses and the old temple grove.
// Each walk is set out from the face it serves, including the two rotations
// either side of the corner stair. World coordinates fix the ancient trees.
import {
 shop,level,M,L,N,k,PI,Q,TAU,BOTH,min,max,round,hypot,abs,sin,cos,atan2,list,row,
 along,port,ring,arc,area,box,top,slab,post,skin,bead,block,face,tint,vary,rails,
 glyphs,label,turn,steel,alum,ink,ivory,grey,slate,limestone,bronze,grout,ash,sand,brass
} from './civilKit.js'
import {
 strip,paving,paved,avenue,kerbstones,gutter,plot,oval,walkway,kerb,warm,signpost
} from './civilGarden.js'
import {arcRadius,westCurve} from './civilSixBC.js'

const cement=0xb6a895,marble=0xd1c3ae,ochre=0xa99278,scarlet=0xaa493e
function stele(g,t){
 // A streaked, roughly dressed slab. Keep the inscription on its smooth
 // face. The reverse side, facing the stairs, has a long donor inscription.
 const profile=[
   [-2.514,.268],[-2.492,.681],[-2.281,.916],[-2.004,1.329],[-1.473,1.766],
   [-.718,2.007],[-.409,2.037],[.327,2.29],[1.017,2.194],[1.629,2.212],
   [1.991,2.062],[2.262,1.702],[2.386,1.187],[2.301,.962],[2.415,.761],[2.321,.283]
 ]
 const ordered=(scale,off,d,z)=>profile.map(([u,h])=>[u*scale+off,h*scale+d,z])
 const core=ordered(1,0,0,-.061),front=ordered(.897,.103,.041,.588),
    back=ordered(.904,-.021,.088,-.697)
 const stone=0xa8a696
 for(let j=0;j<profile.length;j++){
   const p=(j+1)%profile.length
   for(const [side,tone] of [[front,1.053],[back,.883]]){
     const c=tint(stone,tone*(.844+.233*g.rand()))
     g.quad(core[j],core[p],side[p],side[j],c,k.rock)
   }
   g.tri(front[j],front[p],[.1,.946,.588],vary(g,stone,.033),k.rock)
   g.tri(back[p],back[j],[0,1,-.697],vary(g,stone,.041),k.rock)
 }
 M(g,()=>{
   glyphs(g,'第六教学楼',.348,1.328,.601,3.142,.631,0x36352f)
   glyphs(g,'裕元楼',1.012,.774,.604,1.615,.473,0x39342c)
   for(const [x,y,w] of [[-1.019,1.649,.742],[-1.672,1.126,.478],[.193,1.841,1.338],[-1.402,.531,.911],[1.592,1.778,.639]]){
      const c=vary(g,0x817c70)
      g.tri([x-w*.61,y-.134,.599],[x+w*.427,y+.051,.599],[x-w*.35,y-.033,.599],c,k.rock)
      g.tri([x-w*.311,y-.014,.601],[x+w*.583,y+.068,.601],[x+w*.452,y+.017,.601],0xc4bfb1,k.rock)
   }
   g.frame(0,0,PI,()=>{
     row(8,.086,v=>skin(g,0,1.203+v,.71,2.483+.332*g.rand(),.034,grout,k.rock))
     skin(g,.916,.67,.71,.804,.038,grout,k.rock)
   })
 })
 L(g,()=>{
   for(let i=0;i<34;i++){
      const x=(g.rand()-.5)*3.84,y=.533+g.rand()*.961
      const s=.044+g.rand()*.129
      g.tri([x,y,.595],[x-s,y+.024,.597],[x+s*.779,y+.023,.597],vary(g,0x8f8c7f,.137),k.rock)
   }
 })
 t.stone(g,-2.233,.466,1.282,.59,.243,2)
 t.stone(g,-2.787,.725,.811,.137,.229,0)
 t.stone(g,2.281,.368,.739,.319,.241,1)
 t.trail(g,-1.534,.656,2.288,.026,.242,'blush',3.3)
 t.hedge(g,'fern',2.078,.611,.865,.578,.286)
}
function eastGate(ctx,g,t){
 const plaza=[[-12.137,8.372],[12.927,8.372],[13.926,15.822],[5.156,24.563],[-.491,20.761],[-11.758,9.471]]
 paved(g,plaza,.144,warm,true)
 for(const i of [2,3,4])kerbstones(g,plaza[i],plaza[i+1],.157,.169,cement)
 gutter(g,-2.72,8.944,19,0,.169)
 // White granite channels and low steel bollards set on either approach.
 L(g,()=>{
   for(const x of [-4.44,8.902]){
     const a=x<0?13.525:18.672
     row(round((a-9.086)/.703),.696,z=>top(g,x,.163,z,.494,.669,0xceb890,k.stone),(a+9.086)*.5)
   }
 })
 t.stops(g,-6.214,14.356,4,.783,1.945,.156)
 t.stops(g,11.527,17.389,3,-.754,2.035,.156)
 const bed=[[-2.528,14.331],[5.911,14.331],[7.711,15.521],[7.784,19.461],[5.097,21.828],[1.448,20.897],[-2.438,17.349]]
 plot(g,bed,.267,0x6f7743,marble,.217)
 t.fence(g,2.318,14.938,7.657,.013,.894,.264)
 t.hedge(g,'box',-.991,16.561,2.84,.341,.269)
 t.hedge(g,'privet',.881,17.112,1.651,.673,.267)
 t.hedge(g,'yew',6.817,17.321,1.965,.246,.267)
 t.hedge(g,'spiraea',6.512,16.141,1.837,.797,.267)
 t.flowering(g,1.949,19.271,1.362,1.114,.266,3,.447,4)
 t.hedge(g,'daisy',5.881,19.381,.96,.713,.26)
 t.hedge(g,'salvia',6.148,19.672,.93,.417,.26)
 t.hedge(g,'hosta',4.039,19.474,.621,.117,.261)
 t.trail(g,-.177,18.431,3.281,.724,.27,'salvia',1.731)
 t.trail(g,6.732,19.451,1.293,-.776,.268,'violet',2.257)
 g.frame(3.571,18.124,-.087,()=>stele(g,t))
 // Side verge with plane trees shading the two outer rails.
 const wedge=[[12.071,-.471],[19.848,-5.874],[23.552,-2.093],[20.559,8.073],[14.471,14.968],[12.239,13.222]]
 plot(g,wedge,.184,0x767849,cement,.157)
 t.grove(g,15.783,8.268,'plane',16.147,1,.173)
 t.grove(g,15.172,12.376,'apple',5.574,2,.173)
 t.driftShrubs(g,13.766,6.824,10.216,Q,1.547,.177)
 t.driftShrubs(g,15.139,.757,6.201,-.702,1.264,.177,2)
 t.driftShrubs(g,19.596,4.216,7.302,-1.314,1.782,.177)
 t.driftShrubs(g,16.416,5.527,5.861,1.169,.827,.177,1)
 t.flowering(g,15.662,2.673,5.772,2.117,.178,3,.772,4)
 t.stone(g,17.021,6.532,1.844,.646,.185,2)
 t.stone(g,17.963,7.019,1.094,.885,.185,1)
 t.driftShrubs(g,17.263,10.418,7.621,-.767,1.581,.177,2)
 t.trail(g,12.807,6.197,11.061,Q,.179,'marigold')
 t.flowering(g,14.537,11.968,3.877,2.373,.171,1,1.012)
 t.pole(g,12.644,14.361,.155,.932,.681)
 signpost(g,11.932,13.971,.954,['A区','B区','C区'],.938,.167)
 t.pot(g,11.304,12.096,-Q,.163)
 t.seat(g,11.568,10.166,Q,.157,.947)
 t.drift(g,10.267,11.793,.169,-Q,.911,1)
 t.drift(g,4.981,14.061,.168,-.031,1.142,2)
 t.drift(g,9.364,8.949,.171,.031,.836,0)
 t.bowl(g,-8.973,3.147,'rose',1.153,2.081)
 t.bowl(g,8.973,3.147,'rose',1.153,2.081)
 t.bowl(g,9.164,9.126,'blush',.934,.162)
 t.bowl(g,-9.164,9.126,'blush',.934,.162)
}
function bank(g,t,w,s){
 const x=u=>s*(u-w*.5),east=s<0,clear=east?12.016:6.738
 const v=east?7.411:4.988
 const end=x(w-1.029),start=x(2.617)
 const side=(w-21.37-9.269)/6,entries=[2,5].map(i=>x(21.364+side*3)+(i-2.5)*side)
 strip(g,x(w*.5),v,w+2.343,2.116,.117,walkway)
 kerbstones(g,[start,v+1.064],[end,v+1.064],.153,.153)
 for(const u of entries){
   strip(g,u,(clear+.781)*.5,4.064,clear-.463,.129,sand,0,true)
   gutter(g,u,1.483,6,0,.161)
   t.bowl(g,u-2.411,1.417,'coral',.881,.017)
   t.bowl(g,u+2.411,1.422,'blush',.946,.021)
 }
 const buds=[x(7.263),x(15.661),x(23.17),x(w-6.748)]
 for(const [i,u] of buds.entries()){
    if(entries.some(p=>abs(p-u)<4.092))continue
    const z=i<2?2.518:1.79
    t.driftShrubs(g,u,z,7.406,.017,i<2?1.361:1.015,.023,i%3)
    t.trail(g,u,z+.662,5.663,.014,.017,i%2?'violet':'daisy',1.256)
 }
 for(let j=0;j<6;j++){
   if(j===2||j===5)continue
   const u=entries[0]+(j-2)*side
   const d=east?4.288:2.774,W=side-.637
   // Tapered concrete knee-walls and an upper rail along the basement.
   for(const a of BOTH){
     const X=u+a*W*.5
     const end=d*.873
     const loop=[[.622,.166],[end,.105],[end,.447],[.591,1.527]]
     g.frame(X,0,Q,()=>{
       face(g,loop,[],.112,cement,k.stone)
       face(g,loop,[],-.112,tint(cement,.947),k.stone)
       g.quad([.591,1.527,-.112],[.591,1.527,.112],[end,.447,.112],[end,.447,-.112],marble,k.stone)
       g.quad([end,.447,.112],[end,.447,-.112],[end,.105,-.112],[end,.105,.112],cement,k.stone)
     })
   }
   rails(g,u-W*.5,.237,d*.852,u+W*.5,.237,d*.852,4,alum,.733,.032,1)
   const scale=east?1.061:.874
   t.flowering(g,u,d*.867,W,1.409,.04,j%3,scale,1+j,true)
   if(east)t.fence(g,u,5.416,W+.572,0,1.371,.013,j%2?'yew':'privet')
 }
 // Bunches of trees at the two corners. The long upper strip of the sun
 // screen remains visible from the playing field.
 if(east){
   for(const [u,z,h,type,r] of [[6.601,9.472,15.32,'poplar',1],[10.97,10.77,11.64,'apple',2],
     [15.273,9.87,18.172,'poplar',0],[28.857,10.039,12.74,'scholar',1],[34.167,9.672,7.541,'apple',0],
     [55.441,9.753,13.2,'plane',0],[60.831,10.418,9.083,'apple',1]]){
      if(entries.every(a=>abs(a-x(u))>2.327))t.grove(g,x(u),z,type,h,r)
   }
   for(const [u,n,s,j] of [[7.632,10.732,1.768,1],[18.641,10.89,1.29,2],[32.118,7.494,1.44,1],[57.387,12.831,1.622,2]]){
      t.driftShrubs(g,x(u),10.473,n,0,s,.027,j)
      t.trail(g,x(u),9.124,n-.751,0,.032,j===1?'salvia':'daisy')
   }
   t.pole(g,x(19.042),8.559,.099,.977)
   t.seat(g,x(31.051),8.184,PI,.123)
   t.pot(g,x(32.737),8.217,PI,.121)
 }else{
   t.grove(g,x(6.283),3.731,'scholar',14.672,1)
   t.grove(g,x(17.084),3.637,'apple',7.913,0)
   t.grove(g,x(w-3.721),3.015,'plane',16.152,0)
   t.pole(g,x(19.617),3.811,.077,1)
   t.grove(g,x(44.713),3.167,'ginkgo',12.382,1)
   t.seat(g,x(10.75),4.217,0,.131)
 }
 for(const u of [16.842,30.381,48.172,w-7.94])t.drift(g,x(u),v-.762,.143,s<0?PI:0,.931,1)
}
function mainWing(ctx,t){
 const g=shop(ctx,426)
 port(g,[24.69,14.69],[24.73,-9.49],()=>eastGate(ctx,g,t))
 port(g,[-24.23,60.77],[24.69,14.69],w=>bank(g,t,w,1))
 port(g,[24.73,-9.49],[-24.13,-60.77],w=>bank(g,t,w,-1))
 g.emit()
}

function atTheBridges(ctx,t){
 const g=shop(ctx,426)
 const edge=[[-36.312,-41.862],[-25.173,-62.531],[-24.014,60.937],[-36.053,43.133]]
 paving(g,edge,.119,cement)
 // The full cycle route passes underneath four galleries.
 strip(g,-31.322,.735,3.515,121.964,.123,0xa69889)
 for(const side of BOTH){
    const x=-31.329+side*1.792
    top(g,x,.14,.714,.106,120.879,0xcabb9d,k.stone)
 }
 M(g,()=>row(53,2.243,z=>top(g,-31.324,.138,z,.079,.916,0xd7c7aa,k.paint)))
 const pavingLane=(u,z,w,d)=>strip(g,u,z,w,d,.134,sand,0,true)
 pavingLane(-26.883,0,5.813,28.391)
 for(const s of BOTH){
    pavingLane(-26.999,s*37.371-1.496,6.008,29.663)
    const u=s>0?54.247:-53.911
    t.park(g,-26.379,u,10,Q,.127,{turn:1.17})
    const end=s>0?22.129:-25.904
    t.bowl(g,-25.491,end,'rose',.997,.154)
    t.pot(g,-25.014,s*16.539,Q,.124)
    t.pole(g,-28.176,s*17.476,.135,.878,.569)
    t.drift(g,-27.144,u,.161,Q,1.117,2)
 }
 t.park(g,-34.538,11.628,15,-Q,.126,{miss:.074,turn:1.233})
 t.park(g,-34.297,-14.663,11,-Q,.126,{turn:1.389})
 t.park(g,-34.336,35.339,6,-Q,.128,{miss:.046,mark:false})
 for(const [x,z,h,k] of [[-26.752,-21.151,6.129,1],[-26.561,18.911,5.821,0],[-34.421,-1.654,5.121,2]]){
    const y=.446
    plot(g,area(x,z,2.141,4.331),y,0x6f6c42,marble,.237)
    t.grove(g,x,z+.449,'apple',h,k,y-.127)
    g.frame(x,z,Q,()=>t.flowering(g,0,0,3.787,1.649,y,k,.754))
    t.drift(g,x-1.566,z+.818,.184,Q,.891,0)
 }
 t.seat(g,-26.998,-13.548,Q,.155)
 t.seat(g,-25.169,13.181,Q,.153)
 signpost(g,-24.965,35.376,.954,['A区','B区','C区'],.946,.154)
 t.bowl(g,-25.364,11.432,'marigold',1.167,.157)
 t.bowl(g,-25.364,-11.667,'coral',1.185,.157)
 t.stops(g,-28.464,40.574,2,0,1.821,.154)
 // A few diagonal cuts echo the lines of the soffits.
 for(const s of BOTH){
    g.frame(-30.472,s*29.576-1.867,0,()=>{
       for(const a of BOTH)gutter(g,0,a*5.861,16,-.024,.169)
       t.drift(g,2.874,-5.126,.173,.418,.715,0)
       t.drift(g,-2.927,4.917,.172,.029,.794,1)
    })
 }
 g.emit()
}
function sickle(ctx,t){
 const g=shop(ctx,427),x=16.409,z=-16.136
 const outer=westCurve(2.921)
 paving(g,[...westCurve(-.451),...outer.slice().reverse()],.123,0xb8a990)
 for(let i=0;i<28;i++)kerbstones(g,outer[i],outer[i+1],.163,.181)
 for(const [a,n,p] of [[1.862,11,.097],[2.126,7,.274],[2.584,14,.132],[2.922,9,.092]]){
   const r=arcRadius(a)+1.492,tangent=a-Q-atan2((arcRadius(a+.01)-arcRadius(a-.01))/.02,r)
   t.park(g,x+r*cos(a),z+r*sin(a),n,tangent,.127,{miss:p,turn:1.166,spacing:.597})
 }
 for(const a of [1.674,2.326,2.396,2.788,3.098]){
   const r=arcRadius(a)+1.769
   g.frame(x+r*cos(a),z+r*sin(a),a-Q,()=>{
      t.bowl(g,-.413,-.936,a>2.41?'blush':'coral',1.151,.135)
      t.drift(g,.855,-.719,.149,-.711,1.172,1)
   })
 }
 paddock(g,t)
 g.emit()
}
function paddock(g,t){
 // Access to the short B/C lobby and the glazed entrance on the curve.
 paving(g,[[-20.563,-15.617],[-20.212,-21.966],[15.801,-22.081],[15.791,-15.891]],.111,ochre)
 paving(g,[[15.559,21.816],[9.226,20.711],[8.714,15.731],[16.768,15.637],[21.384,17.692],[21.383,21.862]],.116,walkway)
 t.park(g,-8.871,-17.772,6,PI,.117,{turn:1.382})
 t.pot(g,-17.819,-17.624,PI,.114)
 t.pole(g,-18.684,-16.971,.12,.914,.583)
 t.pole(g,16.371,18.967,.12,.944,.627)
 t.seat(g,14.224,17.529,-.099,.119,.853)
 t.pot(g,15.866,17.391,0,.122)
 signpost(g,10.722,17.302,-.16,['C区','B区','A区'],.991,.127)
}
function bYard(ctx,t){
 const g=shop(ctx,456)
 strip(g,0,-21.726,73.142,7.966,.12,cement)
 strip(g,0,-25.952,11.742,16.018,.135,sand,0,true)
 for(const s of BOTH){
    const x=s*11.879
    plot(g,area(x,-19.186,11.176,2.297),.228,0x6e6840,ash)
    g.frame(x,-19.146,PI,()=>t.flowering(g,0,0,10.496,1.869,.236,3,.896))
    t.park(g,s*24.198,-22.644,23,0,.126,{miss:s>0?.126:.081,spacing:.637})
    t.park(g,s*11.432,-23.031,10,0,.125,{miss:.154})
    t.pot(g,s*6.462,-19.994,PI,.132)
    t.seat(g,s*19.226,-18.871,PI,.123)
    t.pole(g,s*6.131,-25.264,.129,1.078,.723)
    t.stops(g,s*3.394,-31.409,3,0,1.746,.154)
    t.drift(g,s*7.81,-20.912,.152,.071,.863,2)
    t.drift(g,s*32.41,-24.627,.144,.024,1.139,0)
    t.bowl(g,s*4.916,-20.014,'rose',.979,.153)
    t.driftShrubs(g,s*15.071,-29.112,13.867,-.062,1.686,.025,s>0?0:1)
    t.driftShrubs(g,s*33.402,-27.341,12.876,-.091,1.481,.027,2)
    t.trail(g,s*14.872,-26.998,14.166,.034,.031,'salvia',1.191)
    t.trail(g,s*32.473,-30.922,8.667,-.125,.032,'daisy',1.329)
    kerbstones(g,[s*5.966,-24.956],[s*36.389,-24.956],.177,.228)
    kerbstones(g,[s*6.096,-25.047],[s*6.096,-32.249],.177,.212)
 }
 for(const [x,z,h,type,v] of [[-34.413,-26.891,15.63,'plane',2],[-29.161,-29.572,17.57,'plane',0],
    [-23.811,-28.81,6.43,'apple',1],[-13.433,-27.86,11.236,'ginkgo',2],[9.685,-29.25,7.011,'apple',2],
    [15.631,-28.431,14.39,'plane',1],[26.911,-27.48,15.83,'ginkgo',0],[33.688,-29.692,12.81,'scholar',1],
    [39.611,-26.913,6.412,'apple',1],[-43.482,-27.071,13.376,'cedar',0],[-45.134,-31.231,8.734,'cedar',1]]){
     t.grove(g,x,z,type,h,v)
 }
 gutter(g,0,-20.084,14,0,.156)
 signpost(g,6.631,-22.062,-2.778,['A区','B区','C区'],.922,.148)
 port(g,[-35.41,-17.79],[-.05,17.79],w=>{
    // The back lane follows the V. It is narrow beside the C wing.
    strip(g,0,1.576,w+.318,3.189,.127,walkway)
    t.park(g,-18.532,1.368,7,0,.129,{turn:1.331,mark:false})
    t.seat(g,-10.928,.783,0,.134)
    t.pot(g,-9.238,.792,0,.137)
    t.bowl(g,-14.133,.813,'rose',.891,.131)
    t.pole(g,-21.976,2.626,.127,.938,.61)
    t.drift(g,-11.084,1.326,.142,-.028,1.271,1)
 })
 g.emit()
}
function memorial(t,g,x,z,r,a,age){
 // Thin protective ironwork with low stone feet. The date of the lost
 // temple is not inferred from the age of its trees.
 const c=0x485447,N=age?18:12
 for(let i=0;i<N;i++){
   const angle=TAU*i/N,v=angle+TAU/N
   const p=[x+r*cos(angle),z+r*sin(angle)],q=[x+r*cos(v),z+r*sin(v)]
   M(g,()=>{
     post(g,p[0],.147,p[1],.067,.695,.067,c,k.metal)
     slab(g,p[0],.021,p[1],.172,.166,.171,grey)
     for(const y of [.343,.774])g.beam([p[0],y,p[1]],[q[0],y,q[1]],.027,c,4,k.metal)
   })
   L(g,()=>row(3,.251,h=>{
     const v=.5+h
     const [X,Z]=along(p,q,v)
     post(g,X,.338,Z,.031,.431,.032,c,k.metal)
   }))
 }
 g.frame(x-sin(a)*r,z+cos(a)*r,a,()=>{
    post(g,0,.048,.233,.076,1.226,.074,steel,k.metal)
    slab(g,0,.946,.237,age?1.179:.592,.517,.114,0x405548,k.metal)
    if(age)L(g,()=>g.sign('清华第一古树',0,1.277,.303,1.049,.178,ivory))
    L(g,()=>row(4,.044,y=>skin(g,0,1.081+y,.302,(age?.783:.431)+.068*g.rand(),.017,0xc8c5a9,k.stone)))
 })
}
function temple(ctx,t){
 const g=shop(ctx)
 // Five surviving trees on the former Yong'an temple grounds.
 const trees=[[267.704,24.956,'scholar',18,0],[265.371,43.611,'ginkgo',17.52,1],[276.172,43.212,'ginkgo',18.762,0],
    [262.731,-23.332,'cypress',13.742,2],[272.941,-22.975,'cypress',14.138,1]]
 for(const [i,[x,z,name,h,p]] of trees.entries()){
   const r=i===0?2.898:1.676
   t.grove(g,x,z,name,h,p)
   memorial(t,g,x,z,r,i===0?Q:i<3?-.173:2.341,!i)
   for(let j=0;j<4;j++){
     const a=1.467*j+.418*i,R=r*.687
     t.hedge(g,j%3?'hosta':'fern',x+R*cos(a),z+R*sin(a),1.014+.557*g.rand(),a,.019)
   }
   t.drift(g,x-r,z+1.331,.069,.279,1.247,i%3)
 }
 const x=267.704,z=24.956
 // The scholar tree has a 1.27 m trunk. Exposed roots splay into the lawn.
 turn(g,x,.01,z,[[0,.871],[.337,.729],[.672,.654],[1.253,.591],[1.677,.422],[1.867,.147],[1.881,.012]],11,0x675043,k.bark)
 plot(g,oval(x,z,6.629,6.611,18),.093,0x7f6245,0x988263,.132)
 M(g,()=>row(8,TAU/8,a=>g.frame(x,z,a,()=>{
    const v=1.163+g.rand()*.942
    g.beam([.429,.517,0],[v*.679,.181,.121],.147,0x624736,6,k.bark)
    g.beam([v*.681,.179,.113],[v,.037,.027],.097,0x634b39,5,k.bark)
 })))
 const walk=[[262.578,7.12],[264.127,17.668],[263.318,25.421],[266.326,33.792],[272.448,36.661],[281.111,39.412]]
 for(let j=1;j<walk.length;j++){
   const p=walk[j-1],q=walk[j],a=atan2(q[1]-p[1],q[0]-p[0])
   const u=[p[0]-.222*cos(a),p[1]-.222*sin(a)]
   avenue(g,u,q,1.852,.096+.002*j,0xb2a687,true)
   const X=(p[0]+q[0])*.5,Z=(p[1]+q[1])*.5
   t.drift(g,X+.496*sin(a),Z-.496*cos(a),.152,a,.847,0)
 }
 avenue(g,[263.217,25.334],[260.917,24.729],1.792,.111,0xb2a884,true)
 for(const [x,z,n,a,r,j] of [[264.837,11.38,6.331,.387,1.642,1],[269.112,17.013,6.429,.923,1.272,2],
   [277.861,28.292,10.21,.717,1.513,1],[272.438,31.237,5.811,-.757,1.133,1],[265.894,38.243,5.761,.146,1.49,2],
   [268.143,47.572,9.109,-.792,1.612,0],[265.283,52.478,4.513,-.521,1.564,1],
   [263.136,-4.711,9.628,.144,1.721,2],[267.529,-11.797,6.761,-.881,1.864,0],[264.761,-29.841,8.456,.412,1.386,2],
   [262.341,-34.984,6.481,-.254,1.853,1],[273.461,-38.021,12.153,.576,1.645,1],
   [366.327,-36.613,12.321,-.942,1.671,0],[372.444,-47.56,8.112,-.613,1.842,2],[361.573,-46.541,8.131,.446,1.403,1]]){
   t.driftShrubs(g,x,z,n,a,r,.036,j)
   if(j===1)t.trail(g,x-.894*sin(a),z+.894*cos(a),n*.866,a,.037,'violet',1.355)
 }
 for(const [x,z,kind,h,j] of [[268.117,10.422,'apple',6.617,2],[274.912,29.334,'apple',6.336,1],[265.643,-9.932,'plane',11.633,1],
    [265.32,-31.551,'scholar',11.644,2],[271.61,-39.718,'plane',15.386,0],[267.131,-43.613,'apple',6.817,0],
    [369.317,-40.831,'ginkgo',16.214,0],[374.526,-47.32,'plane',13.748,2],[359.467,-47.237,'apple',7.646,0],
    [369.416,-36.401,'apple',7.321,2],[278.329,52.439,'plane',14.329,0],[285.527,53.841,'apple',7.148,1],
    [284.733,43.828,'ginkgo',12.728,1]]){
    t.grove(g,x,z,kind,h,j)
 }
 for(const [x,z,r] of [[271.151,19.831,2.021],[269.809,20.666,1.243],[278.827,29.717,1.849],[263.163,-16.833,2.136],
    [264.681,-17.424,1.411],[265.494,-16.764,.793],[270.651,-3.462,1.273],[265.927,32.493,1.057]]){
    t.stone(g,x,z,r,TAU*g.rand(),.012,round(g.rand()*2))
    t.hedge(g,'grass',x+.476,z+.317,1.39,TAU*g.rand(),.013)
 }
 t.seat(g,263.039,19.292,-Q,.132)
 t.seat(g,270.367,36.79,-2.716,.139)
 t.pot(g,268.912,36.382,-2.74,.148)
 t.pole(g,263.922,16.621,.032,.965,.551)
 t.pole(g,275.116,38.862,.136,.941,.59)
 t.pole(g,276.633,-14.651,.017,.962,.571)
 g.emit()
}
export function sixCourt(ctx,t){
 const site=(x,z)=>x>257.819+z*.061&&x<381.851+z*.047&&z> -50.996-(x-258)*.028&&z<59.476-(x-258)*.049
 ctx.skipTree.push(site)
 ctx.skipGrass.push(site)
 ctx.skipBike?.push(site)
 ctx.skipLamp.push((x,z)=>x>365&&x<380&&z>44&&z<56||x>321&&x<325&&z> -4&&z<1||x>260&&x<263&&z>16&&z<18)
 mainWing(ctx,t)
 atTheBridges(ctx,t)
 sickle(ctx,t)
 bYard(ctx,t)
 temple(ctx,t)
}


