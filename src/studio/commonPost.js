import {
 section,k,PI,Q,BOTH,row,M,ring,post,bead,skin,slab,top,tint,deck,bays,entrance,door,ramp,
 roofRoom,hip,square,light,parking,margin,planter,title,porcelain,canopy,hoods,air,plumbing,
 roofTile,round
} from './commonKit.js'
const concrete=0xcbbb9b,oldRed=0x99604a,mailGreen=0x176050,clay=0xb6845d,
     pine=0x435347,ash=0x716961,cream=0xe5d3b2,blue=0x647b80
function letterbox(g,x,z){
 const ink=0x275944
 g.cyl(x,.16,z,.333,.314,.219,pine,10,k.metal)
 g.cyl(x,.373,z,.289,.273,.946,mailGreen,12,k.metal)
 g.cyl(x,1.271,z,.311,.316,.178,ink,12,k.metal)
 g.cyl(x,1.44,z,.349,.152,.126,mailGreen,12,k.metal)
 g.cyl(x,1.547,z,.139,.069,.079,ink,10,k.metal)
 skin(g,x,.689,z+.283,.257,.266,0xd8cdac)
 slab(g,x,1.108,z+.229,.426,.121,.146,0x242927,k.metal)
 bead(g,x,1.19,z+.266,.468,.083,.213,ink,k.metal)
}
export function postOffice(ctx){
 const g=section(ctx,71),w=49.082,h=7.719
 g.frame(0,6.582,0,()=>{
   bays(g,w,.011,4.224,1,11,{c:concrete,metal:pine,glass:blue,ww:.874,wh:.691,pillar:.118})
   bays(g,w,4.221,3.511,1,14,{c:cream,kind:k.brick,metal:ash,glass:blue,ww:.642,wh:.599,seam:0})
   const X=-8.893
   g.frame(X,0,0,()=>{
      slab(g,0,3.488,.827,29.718,.984,.387,mailGreen,k.metal)
      bead(g,0,4.431,.823,29.846,.143,.456,cream,k.metal)
      bead(g,0,3.487,1.013,29.863,.063,.077,0xc3a25d,k.metal)
      title(g,'中国邮政',0,4.001,1.066,6.583,.777,porcelain)
      entrance(ctx,g,0,.629,5.677,3.389,{metal:pine,glass:0x416066,mat:0x683933,depth:1.316,risers:2,blade:mailGreen})
      for(const s of BOTH)post(g,s*3.429,.199,1.344,.276,3.253,.272,concrete)
      ramp(g,4.673,.411,1.695,4.111,.453,.143)
      letterbox(g,-4.631,2.002)
      for(const x of [-12.011,-6.771,7.823,12.321])plumbing(g,x,.154,.241,3.37,pine)
   })
   for(const [x,c] of [[10.29,oldRed],[19.473,0x59646b]]){
     door(g,x,.157,.374,2.573,2.657,{n:2,trim:ash,glass:blue})
     canopy(g,x,3.48,.064,8.012,1.221,c)
     slab(g,x,3.519,.243,8.02,.827,.402,tint(c,.794),k.metal)
   }
   square(ctx,g,0,3.754,w+1.976,7.713,.149,0xbca891,0,1.997)
   top(g,0,.168,4.069,w+1.973,.215,0x958678)
   parking(ctx,g,12.647,5.729,19)
   parking(ctx,g,-18.492,5.765,11)
   margin(ctx,g,.523,1.748,7.772,2.471,0,.814,2,{fence:true})
   margin(ctx,g,-20.016,1.429,7.823,2.293,0,.783,3)
   planter(ctx,g,2.613,2.811,7.167,'scholar',2)
   planter(ctx,g,21.98,4.771,8.937,'ginkgo')
   for(const x of [-14.711,4.096,19.821])light(ctx,g,x,5.657)
 })
 for(const s of BOTH)g.frame(s*w*.5,0,-s*Q,()=>{
   bays(g,13.217,.041,h,2,3,{c:concrete,kind:k.brick,metal:pine,ww:.532,wh:.511,seam:0})
   square(ctx,g,0,1.617,13.691,3.421,.127,0xa79982)
 })
 g.frame(0,-6.586,PI,()=>bays(g,w,.031,h,2,13,{c:0xc7ae89,ww:.586,wh:.493,metal:pine,seam:0}))
 hip(g,0,h,0,49.841,14.072,40.679,4.977,1.65,0x706c60,{...roofTile,deck:0x8f8679})
 roofRoom(g,15.161,h+1.667,.013,6.641,4.137,1.672,0xc8b28a,0x74695f,4)
 M(g,()=>row(5,3.466,x=>air(ctx,g,x-11.526,4.911,-6.703,PI,.976)))
 square(ctx,g,-9.171,-12.838,31.16,12.619,.134,0xa9987e)
 square(ctx,g,-28.5,-3.034,7.977,33.537,.13,0xb3a389)
 margin(ctx,g,-9.328,-17.363,24.945,3.875,PI,.872,3)
 parking(ctx,g,-11.203,-9.017,17,PI)
 margin(ctx,g,-13.985,-26.054,21.478,3.596,PI,1.171,0)
 planter(ctx,g,-20.368,-16.918,9.842,'scholar')
 planter(ctx,g,-5.638,-16.916,6.477,'ginkgo',1)
 light(ctx,g,-25.806,-9.706)
 square(ctx,g,-25.677,-24.527,3.091,12.769,.131,0xb6aa94)
 g.emit()
}

export function hotel(ctx){
 const g=section(ctx,64),H=14.133
 const perimeter=[[-21.749,8.746],[-9.954,8.746],[-9.954,4.203],[21.741,4.203],[21.741,-8.843],[-21.749,-8.843]]
 // Guest rooms repeat tightly. The offset bay at the turn contains
 // the stair, the sheltered court occupies the residual rectangle.
 ring(g,perimeter,(w,i)=>{
   const n=Math.max(1,round(w/3.418)),pitch=w/n
   const stair=i===0||i===1
   bays(g,w,0,H,4,n,{kind:k.brick,c:stair?oldRed:0xbf8965,metal:ash,glass:blue,
     ww:stair?.788:.579,wh:stair?.743:.591,seam:0,head:true})
   row(4,3.53,(v,j)=>{
      bead(g,0,v+H*.5+1.346,.071,w+.079,.197,.267,cream)
      row(n,pitch,(x,a)=>{
         if(!stair&&j>0&&(a%2===j%2||a%4===1))air(ctx,g,x+.953,v+H*.5-1.241,.086,0,.757)
         if(j===0&&a%4===0)plumbing(g,x-pitch*.429,.142,.182,H-.247)
      })
   })
   if(i===2||i===4){
      const X=i===2?-2.84:5.446
      entrance(ctx,g,X,.503,4.732,3.427,{metal:0x5f433b,mat:oldRed,blade:cream,doorCount:4,risers:2,depth:2.116})
      slab(g,X,3.445,1.977,6.137,1.059,.391,0x785041,k.wood)
      title(g,'服务楼',X,3.971,2.24,3.729,.81,0xedcc8b)
      for(const s of BOTH)post(g,X+s*2.911,.141,2.184,.311,3.288,.351,cream)
   }
 })
 deck(g,perimeter,H,.536,cream,{clay:0x978775})
 hip(g,5.721,H+.331,-2.312,31.29,12.745,24.856,4.563,1.551,0x877968,roofTile)
 roofRoom(g,-15.672,H+.027,-1.313,7.179,6.533,2.177,0xb77b5b,0x7f7066,4)
 hoods(g,-15.639,H+.029,5.792,2)
 square(ctx,g,5.934,9.219,32.202,10.247,.147,0xb5a591,0,2.153)
 square(ctx,g,13.956,18.171,16.122,8.007,.127,0xbeae95)
 for(const s of BOTH){
    margin(ctx,g,3.011+s*8.52,5.91,7.317,2.71,0,.797,s+1)
    light(ctx,g,3.011+s*5.039,7.941,3.261)
 }
 parking(ctx,g,14.437,11.568,13)
 margin(ctx,g,24.583,1.143,17.378,4.718,-Q,1.159,4)
 square(ctx,g,.097,-11.131,43.884,4.622,.144,0xb7a897)
 parking(ctx,g,9.769,-11.511,13,PI)
 planter(ctx,g,18.074,5.982,8.693,'scholar',1)
 g.emit()
}

