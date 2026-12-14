// Renhuan Building predates the four newer Biomedical wings. Keep
// the long copper-red roof, the smaller return at the south end and
// the parallel light-coloured strip of service equipment to the west.
import {
 Q,BOTH,k,lab,ring,skin,top,post,slab,bead,box,segment,M,L,middle,row,vary,trim,umber,
 glassBlue,ash,lime,alum,iron,ivory,copingLip,brickwork,socle,ribbon,metalRoof,foyer,
 downlight,title,steps,sideDoor,unit,roof,towers,trunkMain,plantRoom,cowls,condensers,
 square,lane,margin,parking,trees
} from './lifeKit.js'

const outline=[
 [-4.441,-35.038],[-4.241,11.078],[2.493,11.402],[2.254,18.602],[-17.254,18.465],
 [-17.682,35.106],[17.741,35.106],[17.687,-35.003]]
const H=16.107,c=0xb56245,walnut=0x7e493c,travertine=0xdac7ac,pewter=0x70767a
const warm=0xc67f59,base=0xb5a797,step=3.953
const lobbyX=-5.742
function classroom(ctx,g,w,n,shade=false,utility=false){
 const W=w/n,D=utility?.263:.357,y=.292
 const WW=utility?.497:.622,glass=0x577986
 brickwork(g,w,y,H-y,4,n,c,{glass,metal:pewter,ww:WW,wh:.596,depth:D,cover:.287,head:true})
 socle(g,w,.863,base)
 for(let j=0;j<4;j++){
    const Y=j*step,xh=W*WW
    const shadeY=Y+3.548
    if(shade){
       // A thin pale shelf and a second brick lip above it wrap each
       // group of windows. No overlap with the vertical stair strip.
       box(g,0,shadeY,.111,w+.079,.167,.687,travertine,k.stone)
       M(g,()=>skin(g,0,shadeY+.031,.466,w,.063,0x8b735d))
       bead(g,0,shadeY+.148,.04,w,.107,.272,umber,k.brick)
    }else bead(g,0,shadeY+.197,.017,w,.083,.107,0xcd9877,k.brick)
    row(n,W,(u,i)=>{
       const Y1=Y+1.014
       middle(g,()=>{
          bead(g,u,Y1-.057,-.049,xh+.126,.126,.254,travertine,k.stone)
          if((i+j)%4===0&&utility)unit(ctx,g,u+W*.452,Y+.553,.019,.828)
       })
       M(g,()=>{
          skin(g,u,Y1+.017,-D+.074,.064,2.371,0xbac0bc,k.metal)
          skin(g,u,Y1+1.687,-D+.071,xh,.073,0xbfc1b9,k.metal)
          for(const s of BOTH)skin(g,u+s*xh*.456,Y1-.016,-D+.114,.037,2.378,iron,k.metal)
       })
       L(g,()=>{
          for(const s of BOTH)bead(g,u+s*xh*.424,Y1-.122,.033,.083,.113,.233,0xa48d70)
          if(shade)bead(g,u,shadeY-.154,.094,.163,.177,.473,vary(g,c),k.brick)
       })
    })
 }
 if(utility){
    const x=-w*.5+.397
    middle(g,()=>g.cyl(x,.182,.139,.092,.099,H-.093,0x9c9487,7,k.metal))
    M(g,()=>row(7,2.173,v=>bead(g,x,8.516+v,.129,.297,.095,.257,iron,k.metal)))
 }
}
function stair(ctx,g,w,entry=false){
 const U=w-1.027,Y=entry?3.707:.849
 skin(g,0,.012,-.503,w,H,0x93503a,k.brick)
 ribbon(g,0,Y,-.349,U,H-Y,2,{casework:pewter,glass:glassBlue,rows:entry?3:4,division:.661})
 for(const s of BOTH)post(g,s*(w-.497)*.5,.009,-.071,.519,H,.843,c,k.brick)
 for(let j=entry?1:0;j<4;j++){
   const y=j*step+.026
   bead(g,0,y,-.124,U,.863,.423,travertine,k.stone)
   middle(g,()=>bead(g,0,y+.822,-.124,U+.063,.123,.591,0xa4927c))
 }
 slab(g,0,H-.211,.062,w+.183,.261,.719,travertine)
 if(entry)sideDoor(ctx,g,0,.118,U+.224,0,3.468,true)
}
function entry(ctx,g){
 const W=7.221,H0=3.683
 g.frame(lobbyX,35.106,0,()=>{
    const d=2.546
    skin(g,0,.104,-.891,W,4.147,walnut,k.brick)
    foyer(ctx,g,0,.619,.141,W-1.148,3.025,4,trim,glassBlue,0x883940)
    steps(g,0,-.721,W+1.352,.623,3,.384,4.013,.158,base)
    // Two pale square columns and a cornice turn onto the side walls.
    for(const s of BOTH){
       for(const z of [-.158,d-.242]){
          const X=(W*.5-.227)*s
          post(g,X,.568,z,.48,H0-.342,.579,travertine)
          slab(g,X,.617,z,.604,.414,.63,0xa89a89)
          M(g,()=>skin(g,X,H0-.334,z+.302,.476,.064,0xb69879,k.stone))
       }
       downlight(ctx,g,s*1.812,H0-.117,1.731,.411)
       railsAt(g,s*(W*.5+.417))
    }
    slab(g,0,H0-.091,.988,W+.817,.669,3.508,c,k.brick)
    top(g,0,H0+.589,1.019,W+.901,3.619,0xa49783)
    for(const y of [H0-.174,H0+.545])bead(g,0,y,2.693,W+1.058,.134,.346,travertine)
    title(g,'人环楼',0,H0+.191,2.786,2.944,.628,ivory)
    // A small secondary identification plate sits by the right pier.
    slab(g,2.417,1.736,.28,1.116,.532,.13,0xe0b878,k.gold)
    title(g,'生物医学馆B座',2.412,1.987,.371,1.019,.207,0x654632)
    ribbon(g,0,4.19,-.282,W,H-4.138,4,{casework:pewter,glass:0x517281,rows:3,division:.747})
    for(const s of BOTH){
       const X=s*(W*.5-.388)
       post(g,X,4.114,.091,.813,H-4.156,.996,c,k.brick)
       for(const y of [4.441,8.568,12.316])bead(g,X,y,.051,.927,.178,1.145,travertine)
    }
    for(const y of [4.242,8.16,12.134])bead(g,0,y,-.092,W,.412,.418,0x777e7e,k.metal)
    row(3,1.564,u=>post(g,u,4.391,-.03,.143,11.719,.529,0xdab08d))
    bead(g,0,H-.257,.143,W+.633,.624,1.237,warm,k.brick)
    slab(g,0,H+.396,.136,W+.738,.139,1.301,travertine)
 })
 function railsAt(g,x){
    slab(g,x,.086,1.793,.337,1.084,3.313,c,k.brick)
    slab(g,x,1.143,1.791,.411,.111,3.418,travertine)
    segment(g,[x,1.201,3.473],[x,.717,4.511],.175,alum,k.metal)
    post(g,x,.118,4.471,.171,.667,.162,pewter,k.metal)
 }
}
function elevation(ctx,g,w,i){
 if(i===5){
   const L=lobbyX-7.221*.5+17.682,R=17.741-(lobbyX+7.221*.5)
   g.frame((L-w)*.5,0,0,()=>classroom(ctx,g,L,2,true))
   g.frame((w-R)*.5,0,0,()=>classroom(ctx,g,R,5,true))
 }else if(i===6){
   // Two recessed stair lights interrupt the broad east elevation.
   const gap=4.667,end=18.824,body=w-2*end-2*gap
   for(const s of BOTH){
      g.frame(s*(w-end)*.5,0,0,()=>classroom(ctx,g,end,5,true))
      g.frame(s*(body+gap)*.5,0,0,()=>stair(ctx,g,gap,s===1))
   }
   classroom(ctx,g,body,6,true)
 }else if(i===0){
   const d=5.211,U=(w-d)*.5
   for(const s of BOTH)g.frame(s*(w-U)*.5,0,0,()=>classroom(ctx,g,U,5,false,true))
   stair(ctx,g,d,true)
 }else if(i===2)stair(ctx,g,w)
 else classroom(ctx,g,w,[0,2,0,5,4,0,0,5][i],false,true)
 copingLip(g,w,H,.466,lime)
}
function upper(ctx,g){
 roof(g,outline,H+.031,0x9f9887)
 // Slightly hipped east strip. Copper-red folds stay legible at the
 // closest map scale, as do the short caps above the two stairs.
 metalRoof(g,12.036,H+.586,.036,69.657,10.587,1.436,Q,0xae6648,
   {pitch:.493,cap:0x874939,left:3.741,right:3.741})
 for(const z of [-13.906,13.906]){
    slab(g,16.141,H+.466,z,2.747,.394,3.874,0xa29383,k.metal)
    slab(g,16.356,H+.848,z,2.688,.148,4.076,0xd8c8af,k.metal)
 }
 const Y=H+.053
 plantRoom(g,1.221,Y,-11.453,34.651,7.264,2.476,10,Q,0xe2dfd4)
 trunkMain(g,[[-1.952,-28.837],[-1.952,-32.315],[4.389,-32.315],[4.389,-28.837]],Y,.679,.493,alum)
 cowls(ctx,g,5.778,Y,-12.074,15,Q,.753,2.639)
 M(g,()=>row(14,2.26,v=>top(g,1.207,Y+2.783,-11.446+v,6.981,.064,0x8c877e,k.metal)))
 towers(ctx,g,-12.999,Y,25.917,2,4,0,.917)
 plantRoom(g,-2.719,Y,23.579,9.441,4.464,2.137,3,0,0xc1b29c)
 trunkMain(g,[[1.016,25.91],[1.016,30.831],[-9.109,30.831]],Y,.786,.629,ash)
 condensers(ctx,g,-9.693,Y+.097,32.682,6,0,.927)
 cowls(ctx,g,4.381,Y,12.111,5,Q,.954,2.312)
}
export function renhuan(ctx){
 const g=lab(ctx,558)
 ring(g,outline,(w,i)=>elevation(ctx,g,w,i))
 entry(ctx,g)
 upper(ctx,g)
 g.emit()
 yard(ctx)
}
function yard(ctx){
 const g=lab(ctx,558,'garden')
 // A broad apron opens south and turns east to meet the service road.
 square(ctx,g,.152,39.781,35.712,9.742,.131,0xbfb3a1)
 square(ctx,g,lobbyX,41.371,8.783,7.574,.167,0xc8bba4,0,1.311)
 lane(ctx,g,[-14.962,46.054],[25.628,46.737],5.156,.151,0xb4a793)
 lane(ctx,g,[-16.253,44.135],[-35.677,44.171],3.34,.126)
 lane(ctx,g,[-35.317,44.371],[-44.018,35.191],3.485,.132)
 square(ctx,g,-18.811,21.763,3.812,46.539,.138)
 lane(ctx,g,[-36.011,23.916],[-17.549,24.327],3.137,.132)
 lane(ctx,g,[-22.253,-11.998],[-3.205,-11.998],3.634,.143)
 square(ctx,g,-6.224,-10.037,3.887,55.377,.118)
 square(ctx,g,-11.498,1.271,8.039,7.714,.121)
 lane(ctx,g,[-18.62,.157],[-13.381,.168],2.737,.148)
 lane(ctx,g,[-15.471,15.364],[2.324,15.822],4.663,.147)
 parking(ctx,g,-10.977,.468,10,0,{space:.678,y:.148})
 parking(ctx,g,10.811,39.411,14,0,{space:.682,y:.163})
 margin(ctx,g,-14.257,38.289,5.814,4.283,0,.918,2)
 margin(ctx,g,2.613,39.317,5.481,4.163,0,.812,1)
 margin(ctx,g,-12.031,-6.447,7.235,3.844,.073,.82,1)
 margin(ctx,g,-11.636,8.647,6.987,4.941,-.046,1.226,2)
 margin(ctx,g,-12.031,-24.141,15.881,5.484,Q,1.251,4)
 margin(ctx,g,-23.609,33.009,13.804,4.219,Q,.893,2)
 for(const z of [-30.539,-8.446,11.452,26.343]){
    margin(ctx,g,19.412,z,6.347,1.803,Q,.623,1,{rocks:false})
 }
 square(ctx,g,20.857,2.381,1.416,66.434,.125)
 lane(ctx,g,[17.491,-13.818],[24.321,-13.837],3.764,.157)
 lane(ctx,g,[17.721,31.179],[23.924,30.564],2.306,.133)
 square(ctx,g,.953,-37.236,42.349,3.044,.131)
 trees(ctx,g,[[-13.561,38.044,8.974,'ginkgo',2,.687,.196],[2.155,38.962,7.952,'ginkgo',0,.652,.191],
   [-22.581,37.278,10.776,'plane',2,.932],[-25.622,30.232,8.269,'apple',0,.766],
   [-26.716,16.049,12.219,'scholar',2,1.113],[-23.721,8.571,9.84,'ginkgo',0,.694],
   [-12.18,8.443,9.864,'scholar',1,.812,.189],[-11.262,-5.878,7.046,'apple',1,.478,.186],
   [-11.383,-19.615,10.036,'ginkgo',2,.731],[-12.577,-27.929,11.569,'plane',1,.679],
   [19.146,-30.314,6.722,'apple',0,.414],[19.267,11.243,6.321,'apple',1,.302],
   [19.514,26.176,7.721,'ginkgo',1,.436],[-19.156,-33.083,13.164,'scholar',0,.877]])
 for(const [x,z] of [[-10.713,42.247],[.439,43.229],[-16.461,.381],[20.182,-23.614],[20.097,19.991]])
    ctx.garden.pole(g,x,z,.133,.927)
 ctx.garden.seat(g,-14.814,41.471,0,.153)
 ctx.garden.seat(g,-8.487,-4.144,-Q,.131)
 ctx.garden.pot(g,-12.754,41.557,.17,.147)
 g.emit()
}
