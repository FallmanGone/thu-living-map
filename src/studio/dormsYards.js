import {craft,buildings,local,level,slab,top,tint,lip,post,row,duo,Q,PI,sin,round,tin,stone,paving,path,
  leaf,putty,graphite,steel,greenblack,shade} from './dormsKit.js'
import {treeWell} from './dormsPaths.js'
const warm=0xc3b59c,pale=0xd9c8aa,brickwalk=0xba9982

// A few timber slats are enough to catch a shaft of low sun on the wet
// morning after a storm. Keep the drain below the path and its coping.
function drain(g){
 level(g,146,()=>{
    slab(g,0,0,0,1.061,.042,.514,0x595753,tin)
    top(g,0,.044,0,.984,.449,0x353533,shade)
 })
 level(g,84,()=>row(8,.118,x=>top(g,x,.054,0,.049,.467,lead,tin)))
}
const lead=0x79776a

// Short cutting strips, with the tint continuous through each bend. The
// ground intentionally keeps the year, rain, leaf fall and snow response.
export function lawn(ctx,g,x,z,w,d,k=6,high=.048){
 const {bed,plant}=ctx.garden
 const r=g.rand,L=w/k
 bed(g,x,z,w,d,high)
 row(k,L,(u,i)=>{
    top(g,x+u,high,z,L+.001,d,tint(i%2?0x789451:0x71894c,.984+.043*r()),leaf)
 })
 for(let j=0;j<w*d*.12;j++){
   const u=x+w*(r()-.5),v=z+d*(r()-.5)
   plant(g,r()<.87?'lawn':'oats',u,v,r()*.479+.384,high)
 }
}
function shelter(ctx,g,x,z,a,c=0x65796a){
 const {pad,bikes,hedge}=ctx.garden
 g.frame(x,z,a,()=>{
    pad(g,0,0,9.848,3.771,0x968b7d,.112,path,true,true)
    bikes(g,0,.29,9,0,.118,1,false)
    for(const u of [-4.633,0,4.633]){
       post(g,u,.094,-1.512,.154,2.769,.146,graphite,tin)
       g.beam([u,1.504,-1.512],[u,2.442,1.128],.063,steel,5,tin)
       slab(g,u,.109,-1.512,.329,.249,.328,putty)
    }
    for(let j=0;j<6;j++){
       const i=j-3,y=t=>2.613-t*.069
       const p=(l,t)=>[l*1.605,y(t),t]
       g.quad(p(i,1.737),p(i+1,1.737),p(i+1,-1.746),p(i,-1.746),tint(c,.957+.105*g.rand()),tin)
       level(g,146,()=>g.beam(p(i,1.762),p(i,-1.747),.058,steel,5,tin))
    }
    lip(g,0,2.353,1.759,9.853,.146,.133,greenblack,tin)
    lip(g,0,2.594,-1.725,9.791,.147,.134,greenblack,tin)
    hedge(g,0,-2.306,9.328,.858,'privet')
 })
}

function approaches(ctx,g){
 const {pad,hedge,border,tree,cluster,curb,bikes,bin,display,lamp,seat}=ctx.garden
 for(const [id,n,bearing] of [[515,4,0],[516,3,0],[584,3,0],[583,2,-Q],[521,2,Q]]){
    const b=buildings[id],w=bearing?b.d:b.w,d=bearing?b.w:b.d
    const front=bearing?d*.5:id===584?d*.5:d*.5-1.004
    const [cx,cz]=local(b.x,b.z,g.b)
    g.frame(cx,cz,b.a-g.b.a+bearing,()=>{
       const pitch=w/n
       pad(g,0,front+.416,w+.457,1.009,0x8b796a,.039,path)
       row(n,pitch,(x,j)=>{
          // The eastern walk bends back towards No. 17. Its last approach
          // is short, so there is no extra planting bed at that corner.
          const stop=bearing?front+6.897:id===516&&j===2?13.053:id===515?17.567:id===516?17.5:15.162
          const L=stop-front
          const main=(id===516&&j===0)||(id===584&&j===1)
          pad(g,x,front+L/2,3.828,L,main?0xe1c6a0:0xb6a991,.074,paving,true,true)
          // A pair of brick courses turns in at the two signed doors.
          // The joints stop before the gratings and the risers.
          if(main)level(g,184,()=>{
             const near=front+2.453,far=stop-2.243
             for(const s of duo){
                top(g,x+s*1.509,.082,(near+far)/2,.214,far-near,0xaa7352,stone)
                top(g,x,.083,s<0?near:far,3.23,.147,0xb8845e,stone)
             }
          })
          for(const s of duo){
             const cut=id===515&&(s>0&&j===0||j===1&&s>0)
             const run=cut?L-3.852:L
             curb(g,x+s*1.782,front+run*.5,.173,run,.151)
             if(j===2&&id===516)continue
             const X=x+s*(pitch*.273+.627)
             hedge(g,X,front+1.337,pitch*.449-1.466,.836+.117*sin(j*2.714+s),main?'box':'yew')
             if((s<0||j===0)&&L>5.16){
                const X0=x+s*(pitch*.166+1.404)
                // Retain the count so later plantings keep their seeds.
                const width=pitch*.307,count=round(width/(1.044*.911))
                border(g,X0,front+2.162,width,main?0:(j+id)%4,main?1.161:.911,.011,count)
             }
          }
          if(L>5.64){
             for(const s of duo)ctx.modules.repeat('grate',drain,g,x+s*1.1,.065,stop-1.786)
             if((j+id)%3===0)bin(g,x+2.242,front+3.426,0,.066)
          }
       })
       if(!bearing&&id!==584){
          pad(g,0,-d*.5-1.118,w-.345,2.564,0x9e9381,.054,path)
          row(n,pitch,(x,i)=>{
             if(i%2===0)pad(g,x,-d*.5-4.327,2.293,8.785,0xb2a791,.055,path)
             hedge(g,x+4.761,-d*.5-2.886,pitch*.349,.968,'yew')
             if(i%2===1){
                pad(g,x-3.233,-d*.5-3.005,5.395,1.974,0xada18b,.049,path)
                bikes(g,x-3.233,-d*.5-1.265,5,0,.072,1,false)
             }
          })
       }
       if(id===516){
         pad(g,-29.141,front+6.488,6.227,2.123,warm,.044,path)
         pad(g,-13.373,front+6.488,9.152,2.123,warm,.044,path)
         bikes(g,-29.141,front+4.653,6,0,.112,-1)
         bikes(g,-13.373,front+4.691,9,0,.115,1)
         pad(g,-5.723,front+4.652,4.816,2.516,brickwalk,.092,path)
         seat(g,-5.313,front+4.086,.001)
         lamp(g,-2.689,front+3.599)
         cluster(g,['blush','white','hosta'],-3.294,front+4.895,.728,.996,4,.986)
         tree(g,-8.351,front+2.691,4.524,'apple',1)
         tree(g,7.087,front+3.932,9.262,'scholar',1)
         tree(g,11.824,front+2.992,5.086,'ginkgo')
         cluster(g,['box','yew','hosta'],8.234,front+4.111,6.017,1.822,9,1.396)
         border(g,10.214,front+5.097,5.063,1,1.116)
         border(g,-31.52,front+2.404,3.685,0,.974)
         display(g,3.489,front+2.611)
       }
       if(id===584){
         lamp(g,-6.731,front+3.964,.69)
         pad(g,-5.268,front+6.994,5.179,2.233,warm,.044,path)
         pad(g,5.913,front+7.148,4.491,2.209,warm,.044,path)
         bikes(g,-5.268,front+5.182,5,.022,.11)
         bikes(g,5.913,front+5.394,4,.053,.129)
         border(g,7.346,front+3.367,2.501,0,1.17)
         cluster(g,['hosta','salvia','box'],-14.151,front+4.613,2.313,1.973,7,1.131)
         tree(g,-13.502,front+4.588,8.417,'ginkgo',1)
         tree(g,14.942,front+4.246,9.646,'apple',1)
       }
       if(id===515){
         // The service road stops at the second stair. Join its turning
         // head from the side, keeping the small flower bed by the door.
         pad(g,-5.52,16.713,9.202,2.349,warm,.057,path)
         pad(g,-21.562,front+5.104,9.981,4.026,warm,.047,path)
         pad(g,16.448,front+6.131,8.131,2.081,warm,.047,path)
         bikes(g,-19.446,front+4.252,6,-.004,.114)
         bikes(g,16.448,front+4.361,8,0,.114)
         cluster(g,['hosta','salvia','privet'],1.317,front+3.325,8.662,2.437,14,1.34)
         lamp(g,24.074,front+3.951)
         tree(g,4.216,front+3.243,9.876,'scholar')
         tree(g,32.933,front+3.561,7.08,'ginkgo',1)
         tree(g,-28.661,front+3.224,6.2,'apple',1)
         border(g,-4.787,front+4.161,6.792,3,.948)
       }
       if(bearing){
         bikes(g,1.554,front+4.624,8,0,.126)
         display(g,-5.499,front+3.15)
         pad(g,0,front+6.519,w+2.657,2.081,warm,.053,path)
         for(const t of duo)tree(g,t*14.118,front+3.282,8.765+1.534*t,t<0?'scholar':'ginkgo',1)
       }
    })
 }
}
function centralWalk(ctx,g){
 const {stand,pad,lane,hedge,cluster,rock,curb,border,clear,bikes,display,seat,bin,lamp}=ctx.garden
 // Survey coordinates in this frame. The service road runs along z=-51.
 // A north-south footpath divides the rear greens at x=-1.9.
 clear(g,1,-42.009,99.94,24.653,true,true,false)
 clear(g,5,-56.631,82.46,8.3,true,true,false)
 clear(g,.637,-55.325,162.263,6.43,false,false,true)
 pad(g,.843,-54.491,110.759,1.776,0xbfab8f,.038,path,false)
 pad(g,-1.861,-39.826,4.991,21.488,0xd9bf99,.097,paving,true,true)
 pad(g,-1.842,-30.237,14.469,6.045,0xc7b294,.095,paving,true,true)
 level(g,146,()=>{
   for(const s of duo){
      top(g,-1.861+2.233*s,.103,-39.826,.17,19.311,0x965f47,stone)
   }
   for(let j=0;j<22;j++){
      const x=-1.862+(g.rand()-.5)*3.173
      top(g,x,.104,-47.87+.733*j,1.017,.724,tint(0xe1cba7,.923+.085*g.rand()),stone)
   }
 })
 shelter(ctx,g,10.284,-44.951,PI,0x858b85)

 for(const s of duo){
    const x=-1.881+s*2.374
    curb(g,x,-40.381,.241,14.643,.184)
    g.frame(x+s*.593,-40.409,-s*Q,()=>{
      hedge(g,0,0,14.39,.914)
      border(g,-.298,.833,13.836,s>0?2:0,.91)
    })
 }
 lane(g,[-53.06,-31.354],[49.261,-31.354],3.614,0xb7a68d,.068)
 curb(g,21.566,-33.171,40.574)
 curb(g,-24.173,-33.171,36.049)
 // Low clipped edges, then tall maples on either side of a light gap.
 for(const [x,w] of [[-31.381,17.553],[-12.073,12.629],[11.509,19.67],[32.416,19.752]]){
   hedge(g,x,-34.087,w,1.107,'yew')
   curb(g,x,-47.361,w,.224,.195)
 }
 hedge(g,-25.634,-46.657,32.021,.973,'yew')
 hedge(g,9.979,-47.136,11.949,.773,'box')
 border(g,10.162,-41.699,9.967,0,.997)
 hedge(g,34.346,-46.682,22.021,1.148,'yew')
 border(g,35.743,-45.773,15.446,2,1.018)
 pad(g,19.429,-45.217,6.854,10.021,warm,.052,paving)
 pad(g,14.934,-44.935,5.963,2.729,warm,.064,path)
 pad(g,20.371,-39.335,8.977,3.155,pale,.081,path)
 seat(g,17.751,-41.275,.217,.087)
 seat(g,22.961,-40.838,-.221,.087)
 bin(g,24.157,-38.949,.155,.09)
 lamp(g,15.994,-43.787,.687)
 display(g,-9.152,-34.939,PI)
 for(const x of [-6.744,3.293])lamp(g,x,-35.163,.755)
 stand(g,[
    [-50.266,-42.214,15.588,'plane'],[-45.318,-34.686,10.694,'scholar',1],
    [-38.181,-38.99,12.738,'ginkgo',1],[-35.996,-42.336,8.327,'scholar'],
    [-31.841,-36.269,15.54,'cedar'],[-29.017,-43.685,7.907,'apple',1],
    [-23.994,-40.983,12.575,'ginkgo'],[-19.611,-44.816,6.325,'apple'],
    [-18.216,-36.016,14.846,'plane',1],[-12.457,-42.493,9.146,'scholar'],
    [-9.981,-39.036,6.283,'apple',1],[3.401,-45.488,6.569,'cedar'],
    [5.874,-38.471,13.913,'scholar',1],[12.047,-40.442,7.697,'apple'],
    [12.152,-38.156,8.795,'cedar'],[15.624,-37.078,5.299,'apple',1],
    [26.485,-41.619,9.812,'ginkgo',1],[31.095,-37.621,13.962,'scholar',1],
    [34.454,-44.68,9.172,'ginkgo'],[38.693,-41.592,13.837,'cedar'],
    [44.556,-45.295,9.151,'apple'],[44.515,-38.735,13.514,'plane',1],
    [47.246,-34.512,7.044,'scholar'],[48.974,-44.421,7.07,'scholar',1]
 ])
 rock(g,4.752,-42.231,1.721,.031,true)
 rock(g,8.311,-40.381,1.371)
 rock(g,14.632,-40.741,1.127)
 rock(g,26.334,-44.639,1.868,.058,true)
 rock(g,-22.072,-44.126,1.84)
 for(const [x,z,d] of [[10.85,-39.891,8.251],[31.819,-43.847,11.021],[-32,-43.002,9.531],[-10.651,-44.918,6.417]]){
   cluster(g,['box','spiraea','privet','fern'],x,z,d,3.241,12,1.471)
   cluster(g,['salvia','lilac','white','hosta'],x-.927,z+.712,d*.808,2.742,13,1.1)
 }
 pad(g,-22.166,-29.414,7.212,2.089,warm,.056,path)
 bikes(g,-22.166,-31.455,7,-.014,.082)
}

// Two little houses face across a field of parked bicycles. Narrow
// footpaths on the plan continue here through the hedges to their doors.
function bookends(ctx,g){
 const {clear,pad,lane,stand,hedge,rock,border,cluster,seat,lamp,bikes}=ctx.garden
 clear(g,-74.554,-25.951,22.171,46.47,true,true,false)
 lane(g,[-84.223,-44.286],[-61.122,-44.286],2.916,warm)
 lane(g,[-84.223,-24.883],[-61.122,-24.883],2.699,warm)
 lawn(ctx,g,-72.475,-33.848,17.763,15.697,5)
 shelter(ctx,g,-78.669,-38.473,Q)
 hedge(g,-69.326,-41.966,10.769,1.018,'yew')
 hedge(g,-69.271,-26.947,10.948,.959,'privet')
 border(g,-69.318,-26.136,10.958,0,.94)
 rock(g,-70.486,-31.327,1.88,.017,true)
 stand(g,[
    [-79.05,-48.98,12.382,'scholar'],[-66.654,-49.286,14.336,'ginkgo'],
    [-74.102,-40.676,9.235,'apple'],[-65.377,-36.684,14.918,'plane',1],
    [-73.392,-32.838,9.052,'ginkgo',1],[-77.537,-29.074,9.527,'cedar'],
    [-64.696,-22.013,8.218,'scholar',1],[-72.86,-20.538,15.829,'scholar'],
    [-70.839,-15.417,7.947,'apple'],[-81.946,-14.769,10.67,'plane'],
    [-76.618,-8.217,13.965,'plane',1],[-65.721,-7.864,5.968,'apple']
 ])
 cluster(g,['privet','box','blush','rose','hosta'],-70.093,-30.181,8.302,2.819,18,1.365)
 lamp(g,-64.511,-42.181)
 seat(g,-73.113,-21.683,PI)
 pad(g,-67.318,-15.864,2.196,8.115,warm,.062,path)
 bikes(g,-65.413,-15.864,8,Q)
 pad(g,-77.02,-16.166,3.644,15.683,0xbda88d,.048,path)
 lane(g,[-86.331,-18.533],[-63.513,-18.533],2.071,warm)
 // East, against the wall of the shopping lane.
 clear(g,66.714,-33.783,24,32,true,true,false)
 lane(g,[54.081,-45.96],[80.231,-47.041],2.568,warm)
 lane(g,[54.051,-27.746],[80.323,-27.256],2.577,warm)
 lawn(ctx,g,66.668,-37.208,20.504,14.769,5)
 hedge(g,64.308,-43.812,14.742,1.081,'yew',.022,20)
 hedge(g,71.954,-29.456,9.415,.99)
 border(g,71.418,-30.251,8.426,1,1.131)
 g.frame(56.634,-38.545,Q,()=>hedge(g,0,0,10.926,.885))
 shelter(ctx,g,74.012,-37.644,Q)
 pad(g,74.012,-44.816,3.774,5.403,warm,.061,path)
 pad(g,61.344,-32.049,8.516,8.216,0xc6af93,.055,paving)
 seat(g,61.141,-35.07)
 seat(g,58.557,-32.756,-Q)
 lamp(g,57.609,-35.406)
 border(g,61.269,-36.112,4.366,2,1.03)
 stand(g,[
   [55.664,-48.608,14.962,'ginkgo'],[62.349,-47.9,7.561,'apple'],
   [73.349,-49.892,11.381,'cedar'],[78.683,-50.879,9.063,'scholar'],
   [57.535,-41.473,12.856,'scholar'],[66.274,-36.147,10.761,'plane',1],
   [69.913,-40.025,9.943,'ginkgo',1],[68.551,-31.782,4.869,'apple'],
   [75.871,-30.164,7.034,'scholar'],[60.259,-23.737,10.752,'ginkgo',1],
   [67.604,-18.784,13.466,'plane'],[76.842,-21.906,8.661,'scholar',1],
   [84.017,-18.575,6.054,'apple',1]
 ])
 cluster(g,['box','spiraea','yew','salvia'],63.059,-38.361,10.672,4.42,16,1.352)
 pad(g,68.57,-26.305,9.718,3.037,warm,.064,path)
 pad(g,56.221,-17.082,6.623,2.413,warm,.054,path)
 pad(g,62.118,-15.571,10.042,1.862,warm,.045,path)
 bikes(g,68.57,-24.881,10)
 bikes(g,62.118,-17.324,10)
 border(g,63.024,-19.151,8.299,3,1.111)
}

function apron(ctx,g){
 const {clear,pad,curb,hedge,border,bikes,stand,lamp,seat,bin,display,cluster}=ctx.garden
 // East landing and the two doors into the main hall.
 clear(g,42.6,1.981,16.018,68.562,true,true,true)
 pad(g,40.479,1.196,19.502,61.734,0xb4a58d,.056,paving,true,true)
 pad(g,38.04,-.48,8.248,39.844,0xe1c59b,.087,paving,true,true)
 for(const s of duo){
    const Z=18.347*s-.51
    bikes(g,47.752,s<0?Z-.551:Z,s<0?8:12,Q,.127,-s)
    bikes(g,44.46,s<0?Z-.551:Z,s<0?8:12,Q,.131,s)
    bikes(g,47.729,s*6.977-.51,8,Q,.127,-s)
    bikes(g,39.437,s*24.861-.51,7,Q,.116,s)
    g.frame(38.239,s*19.699-.51,Q,()=>{
      treeWell(ctx,g,0,-.384,3.117,1.926,.162)
      hedge(g,0,0,2.729,1.031,'yew',.109)
      border(g,.072,-.818,2.651,2,1.112,.107)
    })
    lamp(g,41.273,Z,.91)
    lamp(g,46.572,s*30.77,.76)
    bin(g,41.382,Z+1.666*s)
 }
 stand(g,[
    [36.443,-26.114,6.345,'apple',1],[42.554,-24.234,11.12,'ginkgo',1],
    [45.526,-28.773,10.588,'scholar'],[42.626,29.74,7.049,'scholar',1],
    [45.242,27.372,5.312,'apple'],[46.786,32.785,9.88,'plane']
 ])
 for(const [x,z] of [[36.443,-26.114],[42.554,-24.234],[45.526,-28.773],[42.626,29.74],[45.242,27.372]]){
    treeWell(ctx,g,x,z,1.953,1.879,.171)
 }
 display(g,40.926,-17.611,-Q)
 // South gallery and its measured twin flights. Three sunlit panels of
 // lawn below keep the silhouette clear at the neighbouring dormitories.
 clear(g,1.815,38.921,98.124,21.622,true,true,false)
 // A sheltered strip links Wenxin's ground-floor entrance to the bottom
 // of the two surveyed flights. Keep the tree lawns between the flights.
 pad(g,-3.124,28.708,58.568,3.181,0xbca993,.038,path,true,true)
 pad(g,-21.487,28.137,5.746,2.203,0xbab09a,.103,paving,true,true)
 top(g,-21.487,.121,27.754,5.253,.803,0xc9bda9,stone)
 for(const x of [-30.332,24.045]){
    pad(g,x,40.559,4.389,3.206,0xb9af9a,.076,paving,true,true)
    top(g,x,.095,41.671,3.822,.156,0x9b8b72,stone)
 }
 const walks=[[-21.474,12.336],[-3.692,18.115],[14.827,12.651]]
 for(const [i,[x,w]] of walks.entries()){
   lawn(ctx,g,x,34.614,w,8.733,round(w/2.55))
   for(const s of duo){
      const z=34.789+s*4.437
      curb(g,x,z,w,.164,.197)
      hedge(g,x,z-s*.475,w,1+i*.027,i===1?'privet':'yew')
   }
   if(i!==1)border(g,x,39.519,w-.628,1+i,.921)
   g.frame(x-w*.5+.428,34.869,Q,()=>hedge(g,0,0,7.964,1.014))
   if(i!==2)pad(g,x+w*.5+(i===1?1.629:1.385),34.02,i===1?3.674:2.671,11.64,warm,.048,path)
 }
 for(const [x,z,n] of [[-47.172,43.784,12],[-26.193,43.776,10],[-6.934,43.734,16],[13.854,43.711,11],[32.006,43.792,9]]){
    pad(g,x,z-1.342,n*.917+.851,2.689,0xb4a790,.043,path,true,true)
    bikes(g,x,z,n,.002,.109)
    hedge(g,x,z+1.987,n*.964,.922,'box')
 }
 for(const x of [-32.775,-13.783,7.393,26.644])lamp(g,x,38.848,.874)
 stand(g,[
    [-48.977,38.941,14.097,'ginkgo'],[-42.274,36.086,8.949,'scholar'],
    [-35.059,32.053,10.32,'apple',1],[-25.399,32.274,7.543,'ginkgo'],
    [-17.577,34.843,8.418,'apple'],[-9.593,33.55,6.515,'apple',1],
    [3.824,34.336,7.963,'apple'],[16.992,33.075,6.861,'scholar',1],
    [30.288,36.344,10.49,'plane'],[33.718,32.562,6.626,'apple'],
    [43.895,38.868,10.388,'scholar',1],[-45.642,47.072,12.595,'plane',1],
    [-34.214,48.114,9.251,'ginkgo'],[-20.334,46.332,12.107,'scholar'],
    [19.527,48.375,12.095,'plane',1],[27.772,45.873,8.073,'apple']
 ])
 for(const x of [-44.666,-18.362,14.902,35.967])cluster(g,['box','privet','hosta','lilac'],x,47.513,9.34,3.019,11,1.224)
 pad(g,-44.039,-.076,24.521,53.689,0xb5a998,.052,paving)
 for(const z of [-19.485,-7.06,8.623,20.251])bikes(g,-52.416,z,10,Q,.12)
 for(const z of [-18.423,17.573]){
    bikes(g,-47.942,z,10,Q,.12,-1)
    g.frame(-40.774,z,Q,()=>{
       lawn(ctx,g,0,0,10.326,7.424,4,.072)
       hedge(g,0,2.813,10.758,1.057,'privet')
       border(g,0,3.411,10.371,1,1.094)
       seat(g,.134,-4.233,PI)
       lamp(g,-4.217,-4.14)
       stand(g,[[-3.872,1.345,10.044,'scholar'],[.479,-1.247,6.763,'apple'],[4.351,1.539,7.213,'ginkgo']])
    })
 }
}

export function oldYards(ctx){
 const g=craft(ctx,401,'old-courts')
 approaches(ctx,g)
 centralWalk(ctx,g)
 ctx.garden.stand(g,[[-74.334,-83.889,11.367,'ginkgo'],[-54.611,-85.266,8.721,'scholar'],[-46.531,-84.826,13.243,'ginkgo',1],[-41.098,-84.221,9.968,'apple'],[-25.881,-84.335,11.587,'plane'],[-14.976,-80.051,7.874,'ginkgo'],[-7.666,-82.611,11.583,'apple'],[2.175,-80.269,10.486,'scholar',1],[11.548,-78.55,15.138,'plane'],[15.991,-81.28,8.966,'apple'],[23.804,-85.036,7.578,'cedar'],[39.927,-84.463,14.294,'ginkgo',1],[45.139,-83.991,9.338,'scholar'],[48.949,-83.281,11.627,'ginkgo'],[59.465,-84.03,7.712,'apple'],[77.334,-84.126,12.46,'plane']])
 bookends(ctx,g)
 apron(ctx,g)
 easternGarden(ctx,g)
 g.emit()
}

// The little garden between the dining room and the shops. Lilac and
// hydrangea were planted here in spring 2020. Preserve the grove, opening
// its lower edge towards the projecting cafe terrace.
function easternGarden(ctx,g){
 const {pad,lane,stand,lamp,bin,display,seat,hedge,rock,border,cluster,curb,clear}=ctx.garden
 clear(g,79.74,6.611,49.422,39.447,true,true,true)
 const cream=0xbcab90
 lawn(ctx,g,78.227,7.212,45.203,39.121,11,.039)
 pad(g,78.969,.218,50.087,3.246,0xb2a594,.056,paving,true,true)
 pad(g,84.102,6.394,3.444,41.073,cream,.051,path,true,true)
 pad(g,84.094,.294,8.444,7.478,0xc6b79f,.066,paving,true,true)
 for(const s of duo){
    for(const [x,w] of [[67.723,23.647],[95.183,12.587]]){
       curb(g,x,.261+s*1.657,w,.157,.167)
       hedge(g,x,.261+s*2.119,w,1.012,s<0?'yew':'privet')
    }
 }
 // A second, quieter way in from the south. The low stone seat looks
 // out over the light gap in the canopy; no formal rhythm in the trees.
 lane(g,[61.424,1.834],[61.424,16.389],2.374,cream,.057)
 lane(g,[61.444,16.27],[82.93,16.27],2.449,cream,.058)
 pad(g,61.396,16.331,5.819,5.528,0xb8a88f,.061,paving,true,true)
 pad(g,75.727,15.718,8.177,4.993,0xb8a88f,.061,paving,true,true)
 pad(g,92.217,23.526,14.241,4.816,0xb5a58b,.058,paving,true,true)
 for(const [x,z,a] of [[74.029,13.476,.009],[77.66,13.481,.017],[59.512,16.681,-Q],[94.776,24.859,PI],[89.988,24.742,PI]]){
    seat(g,x,z,a,.093)
 }
 bin(g,80.471,16.828,0,.073)
 display(g,87.216,21.976,.01)
 for(const [x,z] of [[80.794,-4.061],[87.163,3.873],[62.773,-3.849],[98.362,-3.622],[86.831,25.331],[62.814,18.797],[71.627,13.144]])lamp(g,x,z,.724)
 stand(g,[
    [57.828,-8.041,9.683,'apple'],[61.455,-10.477,14.862,'plane',1],
    [62.883,-5.793,7.155,'scholar'],[68.271,-6.774,11.632,'cedar'],
    [72.426,-10.453,16.715,'plane'],[76.27,-8.188,8.577,'apple',1],
    [79.384,-5.812,12.285,'ginkgo'],[87.994,-7.528,14.352,'plane',1],
    [92.357,-5.969,8.664,'scholar',1],[95.712,-9.865,6.374,'apple'],
    [99.16,-4.285,10.642,'plane'],[57.698,4.481,9.996,'ginkgo'],
    [58.422,11.997,12.817,'scholar'],[56.196,16.692,5.674,'apple'],
    [65.649,5.192,9.388,'apple',1],[66.93,10.518,13.829,'plane',1],
    [70.321,7.234,9.676,'ginkgo'],[79.209,8.881,6.677,'apple'],
    [81.188,5.721,9.368,'ginkgo',1],[87.565,5.071,13.717,'plane'],
    [91.128,9.434,9.041,'scholar'],[98.671,4.768,11.814,'cedar'],
    [92.473,16.177,12.862,'plane'],[88.412,14.915,7.711,'apple',1],
    [97.261,18.187,16.535,'scholar',1],[101.204,14.74,8.205,'ginkgo'],
    [100.849,23.182,12.177,'ginkgo',1],[57.831,23.384,14.277,'plane'],
    [61.067,25.754,8.682,'ginkgo'],[64.361,21.712,10.493,'apple',1],
    [71.394,24.521,14.999,'scholar'],[76.815,23.944,7.352,'apple'],
    [81.151,20.811,10.613,'ginkgo',1]
 ])
 for(const [x,z,b] of [[67.361,-6.361,2.061],[70.118,-6.924,1.244],[72.313,8.629,2.734],[74.891,10.665,1.422],[90.288,16.087,2.142],[95.891,19.015,1.688],[64.484,24.615,1.974]]){
    rock(g,x,z,b,.077,b>1.936)
 }
 for(const [x,z,w,hue] of [[63.387,-10.547,10.477,1],[72.385,-5.433,12.936,0],[89.714,-7.374,7.184,1],[67.664,4.839,7.742,3],
      [76.344,9.757,7.476,0],[93.317,17.818,10.929,3],[94.663,4.178,8.702,2],
      [69.428,23.028,13.741,0],[58.742,21.536,4.899,1]]){
    cluster(g,['box','yew','spiraea','privet'],x,z,w,3.778,round(w*1.27),1.639)
    cluster(g,['hosta','lilac','blue','salvia'],x-.92,z+1.248,w*.928,2.768,round(w*1.53),1.223)
    border(g,x+.824,z+1.594,w*.724,hue,1.14)
 }
 hedge(g,71.863,19.943,18.647,.897,'privet')
 border(g,71.972,19.095,14.824,3,.997)
}
