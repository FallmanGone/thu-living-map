import {
   B,F,bead,box,face,reveal,opening,arch,rect,post,plumbing,level,row,trim,brick,WOOD,IRON,STONE,
   DARK,PI,Q,BOTH,max,min,abs,round,tint,rawStone,coffee,pen,hip,buildings,verge,thicket,
   edgeFlowers,beacon,bulletin,litter,pot,tree,stand,seat,pad,flagstones
} from './southernKit.js'
import {cas,sash,skirts,pitch,wallLamp,entrance,stove,landing,tag,board,faces} from './southernBrick.js'
import {stretch,lodge,boundary,air,lineRack} from './southernLane.js'

const fieldstone=0x978575,grey=0x969088,pencil=0x686764,ashlar=0xbeb3a0,redBeam=0x7e4734,
      green=0x55736c,plank=0x745a4f,plinth=.654,chalk=0xede2cd
const villas=[
   // In the north the side rooms are a bay deeper. The houses on the south
   // edge follow a shorter, regular rear wing and have more space in front.
   [299,0],[300,1],[301,2],[243,3],[244,4],[245,4],[246,4],
   [240,5],[238,5],[239,5],[241,5],[292,5]
]
const plans=[
   [18.917,6.773,.518,-6.737,-6.04,5.229,-.717,0x9f7764,0x76736a,coffee],
   [18.873,6.847,-2.034,-6.814,-6.221,5.174,-.832,0x9a7161,0x7a7363,0x64463a],
   [18.932,6.864,-2.029,-6.828,-6.183,5.114,-.816,0xa27b66,0x7e736b,coffee],
   [19.467,6.748,-.288,-6.741,-4.972,6.509,.442,0xaf816b,0x726b64,green],
   [18.137,6.638,-.258,-6.625,-5.117,6.063,.278,0xa47665,0x746b67,plank],
   [19.044,6.301,-.255,-6.272,-6.137,5.813,.044,0x9c7362,0x716c63,0x674435]
]

// Concrete rain hood. Hollow out the arch first, then add its inner soffit
// and outer profile. Behind the opening is a timber door, not a dark plane.
function portico(g,small=false){
   const W=small?3.363:4.086,X=W/2,
         y=plinth,Y=3.887,t=small?1.52:1.843,
         rx=small?1.11:1.497,r=.578,head=3.028
   const openingTop=opening(0,y-.033,rx*2,head+r-y+.033,r,14)
   const archOutline=[...openingTop.slice(2)]
   const perimeter=[[-X,y],[-rx,y],...archOutline.slice().reverse(),[rx,y],[X,y],[X,Y],[-X,Y]]
   face(g,perimeter,[],t,ashlar,STONE)
   reveal(g,perimeter,t,.445,0x9b9184,STONE)
   face(g,perimeter,[],t-.444,tint(ashlar,.853),STONE)
   for(const s of BOTH){
      g.frame(s*(X-.256),t*.45,-s*Q,()=>{
         const w=t-.533
         F(g,0,3.179,.15,w+.332,.736,ashlar,STONE)
         F(g,0,plinth,.154,w+.216,.491,0x999185,STONE)
         level(g,146,()=>{
            bead(g,0,3.211,.291,w+.226,.136,.237,0xdbccb5,STONE)
            bead(g,0,1.051,.313,w+.273,.193,.268,0xdacbb4,STONE)
         })
      })
      level(g,184,()=>{
         bead(g,s*(rx+.093),plinth+.062,t+.072,.148,head-plinth,.103,0xdbd1bf)
         bead(g,s*(X-.236),plinth+.042,t+.108,.533,.437,.682,0xb4a792)
         bead(g,s*(X-.239),head-.159,t+.125,.549,.157,.698,0xd7cdb9)
      })
   }
   box(g,0,.069,t*.544,W+.22,plinth-.069,t+.277,rawStone)
   level(g,184,()=>{
      arch(g,0,head,t+.086,rx,r,.172,.097,0xe6dac5,STONE,14)
      bead(g,0,Y-.116,t+.159,W+.222,.156,.281,0xd4c5ad)
      B(g,0,head+r-.162,t+.126,.283,.389,.119,0xbeb099,.028)
   })
   box(g,0,Y-.123,t*.463,W+.197,.194,t+.311,0xb7aa97)
   hip(g,0,Y+.082,t*.496,W+.478,t+.618,max(.612,W-t-.581),0,.811,0x6a625c,{warm:false,round:.092})
   landing(g,0,t+.227,rx*1.803,plinth,4,.111,.224)
}

function roof(g,w,d,H,c,rise,a,b){
   const X=w/2+.529,Z=d/2+.528
   hip(g,0,H,0,X*2,Z*2,max(0,2*(X-Z)+.151),.0,rise,c,{warm:false,round:.118})
   for(const s of BOTH){
      g.frame(0,s*Z,s===1?0:PI,()=>board(g,0,H-.174,0,X*2,.172,a))
      g.frame(s*X,0,-s*Q,()=>board(g,0,H-.174,0,Z*2,.172,a))
   }
   level(g,146,()=>{
      box(g,0,H-.14,0,w+.94,.113,d+.944,tint(a,.781),WOOD)
      for(const s of BOTH)F(g,0,H-.394,s*(d*.5+.017),w,.096,tint(b,1.136),brick)
   })
}
function mainFront(g,W,D,H,entry,c,wood,small=false){
   const sashes=[]
   for(const side of BOTH){
      const wing=W*.5+side*(-entry)
      const x=entry+side*wing*.46,X=entry+side*wing*.813
      sashes.push(cas(x,1.419,small?1.922:2.303,2.161,2,wood,{extra:true,high:.769}))
      if(wing>6.372)sashes.push(cas(X,1.441,small?1.283:1.685,2.136,1,wood,{extra:true,high:.767}))
   }
   const w=small?1.231:1.469
   sash(g,W,0,H,c,sashes,{depth:.211,open:.184,omit:[rect(entry,plinth,w,2.69)]})
   entrance(g,entry,plinth,w,2.692,wood,.514,small?1:2,true)
   for(const s of BOTH){
      const end=entry+s*(small?1.572:2.036),L=W/2-end*s
      g.frame(end+s*L*.5,0,0,()=>skirts(g,L,plinth,0xac9885,true))
   }
   g.frame(entry,0,0,()=>portico(g,small))
}
function mansion(g,index){
   const [W,Fz,back,end,L,R,X,c,r,wood]=plans[index],D=Fz-back,H=4.536
   g.frame(0,Fz,0,()=>mainFront(g,W,D,H,X,c,wood))
   for(const s of BOTH){
      const w=s===1?W/2-R:L+W/2,mid=(Fz+back)*.5
      g.frame(s*(W-w)/2,back,PI,()=>{
         sash(g,w,0,H,c,[cas(0,1.574,min(1.611,w*.544),1.936,1,wood)])
         skirts(g,w,.611)
      })
      g.frame(s*W/2,mid,-s*Q,()=>{
         const windows=[]
         row(2,D*.412,u=>windows.push(cas(u,1.566,1.298,1.89,1,wood)))
         sash(g,D,0,H,c,windows,{open:.14,depth:.182})
         skirts(g,D,.636)
      })
   }
   const mid=(L+R)/2
   g.frame(0,(Fz+back)*.5,0,()=>roof(g,W,D,H,r,min(2.39,(D+1)*.249),redBeam,c))
   // A stepped plan on the north. The narrower centre advances into the
   // service garden by two metres, behind the chimney and low kitchen eave.
   const W2=R-L,back2=end+2.051,H2=H-.191,W3=6.486
   for(const s of BOTH){
      g.frame(s===1?R:L,(back2+back)*.5,-s*Q,()=>{
         const d=back-back2
         sash(g,d,0,H2,c,[cas(.0,1.626,min(1.419,d*.486),1.853,1,wood)])
         skirts(g,d,.514)
      })
      const u=X+W3*.5*s,v=s<0?L:R
      g.frame((u+v)*.5,back2,PI,()=>{
         const span=abs(u-v)
         sash(g,span,0,H2,c,span>1.916?[cas(0,1.811,1.106,1.347,1,wood)]:[])
         skirts(g,span,.616)
      })
      g.frame(X+W3*.5*s,end+1.026,-s*Q,()=>F(g,0,0,0,2.082,H2-.116,c,brick))
   }
   g.frame(X,end,PI,()=>{
      sash(g,W3,0,H2-.107,c,[cas(-1.687,1.388,1.117,1.694,1,wood),cas(1.632,1.606,1.278,1.527,1,wood)])
      skirts(g,W3,.633)
   })
   const w=W2+.98,d=back-back2+5.186
   hip(g,mid,H2,(back2+back)*.5+1.967,w,d,max(.243,w-d),0,2.873,tint(r,1.061),{warm:false})
   hip(g,X,H2-.094,end+2.357,W3+.9,5.729,1.415,0,1.309,tint(r,.948),{warm:false})
   for(const s of BOTH){
      g.frame(s*W2*.492+mid,back2*.5+back*.5,-s*Q,()=>board(g,0,H2-.165,.465,back-back2+.94,.167,redBeam))
   }
   stove(g,mid-3.252,back+.682,5.314,.824,2.055,tint(c,.954))
   if(index===1||index===5)stove(g,mid+3.583,back-.861,4.961,.622,1.956,c)
   plumbing(g,W/2-.341,.114,Fz+.146,H-.192)
}
function mansions(ctx,g,b,key){
   const [W,Fz,back,end,L,R,X,c,r,wood]=plans[key]
   ctx.repeat('Xinlin villa '+key,q=>mansion(q,key),g,0,0,0,0,1,0)
   ctx.thin(g,0,0,W+4.72,Fz-end+4.86)
   pad(ctx,g,0,(Fz+back)*.5,W+.834,Fz-back+1.144,0xa7957f,.098)
   pad(ctx,g,X,Fz+2.018,4.854,4.466,0xb9a993,.114)
   g.threshold(X,Fz+1.34,1.947,2.183,0,3.616)
   wallLamp(ctx,g,X-1.467,2.876,Fz+.023,.311)
   if(b.i===244||b.i===239)tag(g,X-2.459,2.912,Fz+.052,'新林院',.812,.367,0x80522c)
   const north=b.i>242&&b.i<247,south=key===5
   const v=b.i%3
   if(!north&&b.i!==292)stretch(ctx,g,X,Fz+3.593,X,Fz+(south?6.91:8.366),2.291,.111)
   for(const s of BOTH){
      const a=s*(W/2+.849)
      flagstones(ctx,g,a,1.067,Q,7,.891,.731,.084)
      const U=X+s*4.865
      if((s<0&&b.i%2===1)||(s>0&&v===1))verge(ctx,g,U,Fz+1.442,s*.187,1.152,round(abs(X*9+v*3)),true)
      else{
         thicket(ctx,g,[[U-1.47,Fz+1.177,.852],[U+.091,Fz+1.073,1.311],[U+2.246,Fz+1.372,.923]],v,.92)
         edgeFlowers(ctx,g,[[U-1.953,Fz+1.811,1.097],[U+1.474,Fz+2.106,.844]],b.i%5,.51)
      }
   }
   if(v===1||b.i===292)stand(ctx,g,W*.36,Fz+3.137,-.133,2,.091,.104,false)
   if(v!==2)pot(ctx,g,X-1.73,Fz+2.687,.132,.842,v?'blush':'lilac')
   if(v===0||b.i===243)air(ctx,g,W*.45,1.041,Fz+.024,.847)
   if(b.i===301||b.i===246||b.i===238){
      g.frame(-W/2, (Fz+back)*.5,Q,()=>ctx.ivy.cover(g,Fz-back,.101,4.32,[-1,1].map(t=>[t*(Fz-back)*.206,1.565,1.327,1.905]),{amount:.795,depth:.157,grade:.742}))
   }
   if(north){
      const Z=Fz+5.171
      stretch(ctx,g,-11.513,Z,11.697,Z,2.432,.112,0xb19c81)
      tree(ctx,g,-8.337,Z-1.717,7.037+v*.752,'apple')
      tree(ctx,g,W*.46,back-2.31,10.41+v*.671,'scholar')
   }else{
      const k=b.i%2?1:-1
      if(![241,292].includes(b.i))tree(ctx,g,k*(W*.51),Fz+2.734,6.353+g.rand()*3.19,v?'plane':'apple')
      if(b.i!==300)tree(ctx,g,-k*(W*.417),back-2.921,v?9.46:10.731,'scholar')
      if(key<3)boundary(ctx,g,X,end-1.714,W+.637,.017,1.402,0x918479)
   }
}

const yards=[
   [221,0,-1.84,-1],[222,1,-2.143,1],[223,2,-.991,-1],[224,0,-1.932,1],
   [225,1,-2.152,-1],[226,2,-1.538,1],[227,1,-2.781,-1],[228,0,-2.251,1],
   [229,1,-1.994,-1],[230,2,-2.016,-1],[231,0,-1.872,1]
]
const village=[
   [15.384,8.363,4.445,0xa57968,0x726c63,plank,-.376],
   [15.611,8.811,4.183,0x99715e,0x736e6b,green,.512],
   [15.432,7.728,4.518,0xa57b68,0x7e716b,coffee,.129]
]
function cottage(g,key){
   const [W,D,H,c,roofC,wood,X]=village[key]
   const rearX=key===0?2.11:-2.99,back=-D/2
   g.frame(0,D/2,0,()=>mainFront(g,W,D,H,X,c,wood,true))
   for(const s of BOTH)g.frame(W*.5*s,0,-s*Q,()=>{
      const windows=[]
      row(2,D*.464,(x,i)=>windows.push(cas(x,1.363,i===0?1.431:1.672,2.161,1,wood,{extra:true})))
      sash(g,D,0,H,c,windows,{depth:.219})
      skirts(g,D,.664)
   })
   g.frame(0,back,PI,()=>{
      const windows=[]
      for(const x of [-5.976,-2.871,2.859,5.958])if(abs(x+rearX)>3.511)windows.push(cas(x,1.76,1.437,1.673,1,wood))
      sash(g,W,0,H,c,windows)
      skirts(g,W,.673)
   })
   const wz=key===2?6.573:5.901
   box(g,rearX,0,back-1.967,wz,H-.316,4.026,c,brick)
   g.frame(rearX,back-3.981,PI,()=>{
      for(const s of BOTH){
         F(g,s*wz*.249,1.595,.036,1.342,1.538,0x545957,DARK)
         level(g,184,()=>{
            trim(g,s*wz*.249,1.577,.094,1.366,1.567,.091,wood,.09,WOOD)
            bead(g,s*wz*.249,1.43,.173,1.626,.131,.164,rawStone)
            F(g,s*wz*.249,1.582,.119,.074,1.554,wood,WOOD)
         })
      }
   })
   if(key===1)pitch(g,W,D,H,2.407,c,roofC,{wood:redBeam})
   else roof(g,W,D,H,roofC,2.451,redBeam,c)
   hip(g,rearX,H-.274,back-.934,wz+.829,7.155,0,1.469,1.817,tint(roofC,.953),{warm:false,round:.128})
   stove(g,-rearX,back*.354,5.437,.727,1.949,c)
   plumbing(g,-W/2+.167,.172,D/2+.17,H-.273)
}
function doors(g){
   const k=0x4e5f5c
   for(const s of BOTH){
      post(g,s*1.261,.08,0,.552,2.116,.555,0x9c8b7d,brick)
      box(g,s*1.261,2.063,0,.682,.18,.669,0xbfb097)
      level(g,146,()=>{
         box(g,s*1.261,2.236,0,.558,.114,.553,0xd5c4a9)
         box(g,s*1.261,.0,0,.621,.49,.627,0x877968)
      })
      g.frame(s*.979,.0,s*1.193,()=>{
         level(g,267,()=>{
            for(const y of [.261,1.611])box(g,-s*.482,y,.0,.983,.066,.071,k,IRON)
            post(g,-s*.966,.171,0,.075,1.614,.072,k)
            F(g,-s*.483,.329,.0,.946,.573,0x55706c,IRON)
         })
         level(g,84,()=>{
            row(6,.155,x=>bead(g,x-s*.482,.197,.023,.044,1.62,.063,k,IRON))
            F(g,-s*.501,.421,.031,.665,.271,0x4d615f,IRON)
         })
      })
   }
}
function courtyard(ctx,g,b,key,z,side){
   const [W,D,H,c,r,wood,X]=village[key]
   const F=z+D/2
   ctx.thin(g,0,0,23.234,26.337)
   if(b.i===224)ctx.thin(g,0,18.17,8.832,11.111)
   ctx.repeat('Xinlin compound '+key,q=>cottage(q,key),g,0,0,z,0,1,0)
   ctx.repeat('Xinlin iron gates',doors,g,X,0,11.374)
   pad(ctx,g,0,z,W+.988,D+.88,0xb7a58a,.081)
   pad(ctx,g,X,(F+11.357)*.5,2.344,11.616-F,0xbeb39e,.119)
   pad(ctx,g,X,F+1.59,4.316,3.712,0xaea28e,.114)
   g.threshold(X,F+.932,1.736,1.731,0,3.492)
   wallLamp(ctx,g,X-1.293,2.754,F+.015,.367)
   const L=9.219
   boundary(ctx,g,0,-11.374,L*2,PI,1.61,c,4.377)
   for(const s of BOTH){
      boundary(ctx,g,s*L,0,22.732,-s*Q,1.529+key*.113,c)
      const end=X+1.352*s
      boundary(ctx,g,(end+L*s)*.5,11.374,abs(end-L*s),0,1.484,c)
      flagstones(ctx,g,s*(W/2+.65),z,Q,7,.934,.782)
      pot(ctx,g,X+s*1.587,F+2.493,.12,.66+s*.087,s===side?'salvia':'box')
   }
   if(b.i===224){
      tag(g,X+1.261,1.698,11.672,'新林院',.771,.413,0x664132)
      tag(g,X+2.282,2.591,F+.019,'新林院',.868,.352,0x704139)
   }
   const k=b.i%5,U=-5.986*side
   if(k===0||k===1){
      lodge(ctx,g,U,8.381,5.361,4.138,2.704,-side*Q,tint(c,.971),key===2?0x77807b:0x837363,k===0)
      air(ctx,g,U,1.391,11.073,.84)
   }else{
      tree(ctx,g,U,7.906,5.081+1.876*g.rand(),'apple')
      seat(ctx,g,U,10.497,PI,.121)
      thicket(ctx,g,[[U-2.197,9.189,.736],[U+.631,9.247,.803],[U+2.364,9.154,.617]],k)
   }
   if(k===1||k===4)lineRack(ctx,g,4.341*side,7.271,side*.167,.047)
   if(k===2||k===3||b.i===224){
      pad(ctx,g,5.513*side,6.957,4.222,3.716,0xb09f86,.104)
      stand(ctx,g,5.762*side,7.031,Q,3,.07,.128,false)
   }
   if(k===0||b.i===224){
      g.frame(-5.524*side,F,0,()=>ctx.ivy.cover(g,4.161,.214,4.12,[[.142,1.416,1.582,2.147]],{amount:.676,depth:.153,grade:.782}))
   }
   verge(ctx,g,4.855*side,F+1.429,side*.018,.841+g.rand()*.211,k,true)
   thicket(ctx,g,[[2.197*side,9.987,.633],[5.464*side,10.329,1.252],[8.209*side,10.132,.786]],k)
   edgeFlowers(ctx,g,[[2.044*side,9.087,.858],[4.769*side,9.227,1.163]],k,.481)
   ctx.put(g,'lilac',7.564*side,5.814,1.487)
   const reach=b.i<=222?20.117:b.i<=225?18.677:b.i<=228?19.164:17.213
   stretch(ctx,g,X,11.249,X,reach,2.064,.124)
   if(b.i!==222&&b.i!==231){
      tree(ctx,g,side*9.987,14.103,7.737+g.rand()*4.871,k===2?'plane':'scholar')
      verge(ctx,g,-side*4.724,12.888,.217,1.139,k,k!==1)
      if(k===3||k===4)thicket(ctx,g,[[2.212*side,12.472,.862],[5.778*side,12.614,1.29],[8.137*side,12.922,.745]],k)
   }
}
function turnaround(ctx,g){
   // The small U turns into the lane between the last villas and the canteen.
   lodge(ctx,g,-6.126,0,17.906,4.729,3.55,-Q,0x9d8774)
   lodge(ctx,g,2.469,5.486,11.962,7.017,3.705,PI,0x9c8d7b)
   lodge(ctx,g,.537,-7.039,8.216,3.956,3.392,0,0x947d69)
   pad(ctx,g,1.716,-1.329,12.659,7.94,0xb6a489,.12)
   tree(ctx,g,-1.587,-1.073,6.138,'apple')
   pot(ctx,g,.418,.982,.127,.886)
   stand(ctx,g,5.177,-1.621,Q,3,.12,.137)
   verge(ctx,g,4.271,10.524,.013,1.017,1,false)
   ctx.thin(g,.198,-.063,20.347,21.143)
   for(const [x,z,a,w] of [[-8.515,.0,Q,17.897],[.501,-9.047,PI,8.176],[2.46,9.017,0,11.941]]){
      g.frame(x,z,a,()=>{
         skirts(g,w,.457,0x867662,true)
         row(w>16?3:2,w/(w>16?3:2),u=>{
            F(g,u,1.644,.028,1.225,1.137,0x47545a,DARK)
            level(g,184,()=>{
               trim(g,u,1.635,.086,1.254,1.164,.137,green,.078,WOOD)
               F(g,u,2.401,.092,1.184,.073,green,WOOD)
               F(g,u,1.712,.104,.064,1.036,green,WOOD)
               bead(g,u,1.507,.227,1.402,.167,.238,rawStone)
               bead(g,u,2.773,.133,1.374,.152,.139,0xb7a384,brick)
            })
         })
         level(g,146,()=>bead(g,0,3.009,.111,w,.085,.13,0xbba589,brick))
         if(w>16){
            ctx.ivy.cover(g,w,.206,3.416,[-1,0,1].map(s=>[w*s/3,1.614,1.282,1.211]),{amount:.911,depth:.17,grade:.858})
            air(ctx,g,-3.927,.643,.039,.913)
            thicket(ctx,g,[[-8.172,.659,.794],[-6.721,.756,1.32],[-5.578,.923,.624]],2,.806)
            edgeFlowers(ctx,g,[[-7.12,1.328,.881],[-5.997,1.528,1.176]],4)
         }else{
            verge(ctx,g,-w*.327,1.118,.001,.86,w>9?3:1)
         }
      })
   }
}

// The seven buildings along the western edge are a much later addition.
// Three staircases, two floors, white metal replacement windows and a
// modest, nearly horizontal hood distinguish them from the garden houses.
const flats=[
   [108,0],[109,1],[106,0],[110,1],[111,1],[107,0],[112,0]
]
const floorplate=34.528,D=10.384,H=6.761,unit=floorplate/3
function walkup(g,t){
   const c=t?0xab8972:0xaa8068,k=t?0xddcfb8:0xe7d9c1
   const tile=t?0x88796d:0x786e65
   g.frame(0,D/2,0,()=>{
      row(3,unit,(x,j)=>g.frame(x,0,0,()=>{
         const windows=[]
         for(const s of BOTH)for(const y of [1.184,4.273]){
            const f=s===1&&t===j%2
            windows.push(cas(2.272*s,y,f?1.539:1.387,1.684,1,f?0x6d6862:k))
            windows.push(cas(4.472*s,y,1.671,1.693,2,k))
         }
         windows.push(cas(0,3.437,1.257,1.979,1,t?0x596363:coffee))
         sash(g,unit,0,H,c,windows,{depth:.154,open:.095,omit:[rect(0,.387,1.561,2.329)]})
         entrance(g,0,.387,1.561,2.329,t?0x687a74:0x3c5b59,.314,2,true)
         box(g,0,2.78,.658,2.463,.214,1.486,k)
         box(g,0,.082,.374,2.333,.316,.886,rawStone)
         landing(g,0,.813,2.167,.391,2)
         for(const s of BOTH){
            g.frame(s*(unit+1.563)*.25,0,0,()=>skirts(g,(unit-1.563)*.5,.519,0x84796b))
            level(g,146,()=>{
               post(g,s*.894,.344,.06,.223,2.447,.201,tint(k,.875))
               g.beam([s*1.08,2.213,.036],[s*1.08,2.792,1.149],.054,pen,5,IRON)
            })
         }
         level(g,146,()=>{
            bead(g,0,2.957,1.451,2.522,.112,.154,0x876d61)
            F(g,0,3.182,.021,unit,.118,tint(c,1.108),brick)
         })
      }))
      for(let i=-1;i<=2;i++)plumbing(g,(i-.5)*unit-.129,.106,.146,H-.241)
   })
   g.frame(0,-D/2,PI,()=>{
      row(3,unit,(x,j)=>g.frame(x,0,0,()=>{
         const bays=[]
         for(const s of BOTH)for(const y of [1.187,4.261]){
            bays.push(cas(4.212*s,y,1.936,1.747,2,k))
            bays.push(cas(1.493*s,y+.253,1.363,1.493,1,j===t?0x8b7866:k))
         }
         sash(g,unit,0,H,c,bays,{open:.061,fleck:.016})
         skirts(g,unit,.476,0x8d8275)
      }))
   })
   for(const s of BOTH)g.frame(s*floorplate/2,0,-s*Q,()=>{
      const bays=[]
      for(const y of [1.612,4.72])bays.push(cas(.412*s,y,.92,1.202,1,k))
      sash(g,D,0,H,c,bays)
      skirts(g,D,.514,0x8d8275)
      level(g,184,()=>{
         bead(g,0,H-.368,.103,D,.118,.146,tint(c,1.119))
         const u=3.773
         for(const n of BOTH){
            const X=n*u
            post(g,X,.169,.068,.167,H-.331,.13,tint(c,1.06),brick)
            for(const y of [1.786,4.878]){
               F(g,X,y,.141,.513,.159,pencil,IRON)
               F(g,X,y+.06,.151,.487,.031,k,IRON)
            }
         }
      })
   })
   const rise=t?2.129:2.187
   roof(g,floorplate,D,H,tile,rise,0x795346,c)
   row(3,unit,u=>{
      const z=t?-2.117:-1.856
      stove(g,u+3.271,z,7.297,.731,1.537,c)
      if(t)stove(g,u-3.044,-z,7.186,.618,1.562,c)
   })
}
function stairs(ctx,g,b,t){
   const s=b.w/floorplate,X=b.w/2,Z=D*s/2,f=Z+4.462
   ctx.repeat('Xinlin walkups '+t,q=>walkup(q,t),g,0,0,0,0,s,0)
   pad(ctx,g,0,0,b.w+1.441,Z*2+1.121,0xab9b84,.106)
   ctx.thin(g,0,.3,b.w+4.376,2*Z+5.188)
   const n=b.i%4
   row(3,b.w/3,(x,j)=>{
      pad(ctx,g,x,Z+2.251,2.373,4.751,0xbbab91,.119)
      g.threshold(x,Z+.263,1.397,1.117,0,2.72)
      if(n!==j)wallLamp(ctx,g,x,2.692*s,Z+.061,.263)
      if(b.i===106||b.i===112||j===1)tag(g,x+1.162,2.027,Z+.029,['一单元','二单元','三单元'][j],.596,.236,0x485d5b)
      if(j===n||b.i===111)pot(ctx,g,x-1.358,Z+.979,.128,.681,j?'blush':'box')
      const u= x+(t?-1:1)*3.341*s
      if(j!==n||t)air(ctx,g,u,4.113*s,Z+.011,.871)
      if(j===2||n===0)air(ctx,g,x+1.613*s,3.466*s,Z+.041,.783)
      if(j===n)lineRack(ctx,g,x+3.265,Z+2.747,.012,.11)
      else if(n===3||j!==2){
         pad(ctx,g,x+3.573,Z+1.756,3.878,2.884,0xad9e84,.111)
         stand(ctx,g,x+3.284,Z+1.662,.132,2+j%2,.147,.119,false)
      }
      verge(ctx,g,x-3.239,Z+1.324,.018,.862+j*.091,(b.i+j)%7,j===1)
   })
   if(b.i===106||b.i===112)g.frame(X,0,-Q,()=>{
      tag(g,2.244,3.907,.082,'新林楼',1.763,.783,0x5f4541)
   })
   if(t?b.i===109:n===0)g.frame(-X,0,Q,()=>ctx.ivy.cover(g,D,.114,6.49,[[-.412,1.611,.951,1.258],[-.412,4.71,.94,1.236]],{amount:.881,depth:.151,grade:.867}))
   // The two paths meet existing paving on different axes.
   stretch(ctx,g,-24.577,f,X+6.839-(b.i===107||b.i===112?1.524:0),f,2.167,.116,0xb7a58e)
   const side=t?1:-1
   tree(ctx,g,side*(X+.964),f-1.896,6.413+g.rand()*3.721,t?'apple':'plane')
   if(n===1||b.i===106||b.i===112){
      tree(ctx,g,-side*(X+1.834),-3.793,10.856+g.rand()*3.33,'scholar')
      verge(ctx,g,-side*(X+2.637),.932,side*Q,1.197,n,true)
   }
   if(b.i===106)bulletin(ctx,g,-X-2.404,2.135,Q)
   if(b.i===112){
      seat(ctx,g,3.446,f+2.216,PI)
      thicket(ctx,g,[[-5.618,f+3.068,.889],[1.124,f+3.664,1.38],[12.884,f+3.371,.883]])
   }
}
function compact(ctx,g,b){
   const W=b.w,D=b.d,H=4.19,X=b.i===218?-.626:.614
   const c=b.i===220?0xa88470:0x9d8373,wood=b.i===219?green:coffee
   g.frame(0,D/2,0,()=>mainFront(g,W,D,H,X,c,wood,true))
   faces(g,W,D,(w,s,end)=>{
      if(s>0&&!end)return
      const bays=[]
      row(3,.319*w,u=>bays.push(cas(u,1.294,1.614,1.966,1,wood)))
      sash(g,w,0,H,c,bays,{open:.184})
      skirts(g,w,.615)
   })
   roof(g,W,D,H,0x736c64,2.982,plank,c)
   stove(g,1.617,-1.071,5.994,.784,1.796,c)
   ctx.thin(g,0,0,W+4.522,D+4.292)
   pad(ctx,g,0,0,W+.816,D+.669,0xb8a48a,.104)
   pad(ctx,g,X,D/2+2.5,4.073,5.254,0xb7ab91,.121)
   g.threshold(X,D/2+1.357,1.966,2.391,0,3.514)
   wallLamp(ctx,g,X-1.322,2.794,D/2+.016,.314)
   stretch(ctx,g,X-1.927,D/2+4.441,17.779,D/2+4.441,2.037,.118)
   tree(ctx,g,-5.216,D/2+4.646,7.689,'apple')
   verge(ctx,g,-4.528,D/2+1.913,.194,1.072,b.i%7,false)
   verge(ctx,g,5.186,D/2+1.312,.103,.98,b.i%3)
   if(b.i!==218)stand(ctx,g,8.467,D/2+.165,Q,2,.023,.129)
   if(b.i===219)lineRack(ctx,g,8.278,-4.675,Q)
   if(b.i===220)boundary(ctx,g,-1.29,-D*.5-2.479,W+4.872,.031,1.548)
}
function service(ctx,g,b){
   const t=b.i%2,x=b.w/4,Z=b.d/2
   for(const s of BOTH){
      const c=t===1?0x9a826e:0x9e8b78
      lodge(ctx,g,s*x,0,b.w*.5-.018,b.d,3.296,0,c,t?0x7b7066:0x766960)
      if(s===1&&t)air(ctx,g,x-1.571,1.739,Z+.025,.886)
      if(s<0||b.i===249)verge(ctx,g,s*x,Z+1.799,.097,1.224,b.i%4)
   }
   pad(ctx,g,0,Z+3.876,b.w+1.982,2.247,0xbda98e,.111)
   pad(ctx,g,0,Z+.872,b.w-.274,2.688,0xaf9d87,.102)
   if(t)lineRack(ctx,g,7.147,Z+1.783,.012)
   else stand(ctx,g,7.383,Z+1.881,.041,3,.121,.11,false)
   const s=b.i===249||b.i===248?1:-1
   tree(ctx,g,s*9.673,Z+6.784,7.395+g.rand()*1.989,'scholar')
   boundary(ctx,g,-s*5.484,Z+7.133,11.788,.055,1.384)
   thicket(ctx,g,[[-s*9.722,Z+5.593,.847],[-s*6.276,Z+5.721,1.248],[-s*3.244,Z+5.895,.865]],b.i%4)
}
function alleys(ctx,g){
   // Intermediate gates in the east open onto four narrow paths, narrower
   // and paler than the road up the west side.
   for(const [x,z,X,Z] of [[-39.295,-23.213,12.247,-22.983],[-39.897,18.44,40.904,18.616],
      [-41.312,57.442,41.327,58.853],[-42.12,96.334,41.498,96.669]]){
      stretch(ctx,g,x,z,X,Z,2.721,.117,0xb6a58d)
   }
   stretch(ctx,g,40.663,99.212,40.24,-21.576,2.459,.109,0xb4a28a)
   stretch(ctx,g,40.668,99.113,40.678,102.223,2.747,.122)
   stretch(ctx,g,11.98,-24.042,12.872,96.231,1.973,.115,0xc0ad93)
   stretch(ctx,g,-39.782,-65.893,13.498,-64.57,2.422,.11)
   stretch(ctx,g,-43.129,-65.176,-106.391,-65.829,2.415,.109)
   stretch(ctx,g,-39.223,-80.336,13.355,-79.511,2.428,.116)
   stretch(ctx,g,-43.619,-80.891,-105.412,-80.497,2.438,.117)
   stretch(ctx,g,-39.029,-115.246,-5.613,-115.783,2.068,.111)
   stretch(ctx,g,-43.677,-115.783,-79.94,-115.655,2.068,.115)
   stretch(ctx,g,-45.577,-128.246,-45.193,-116.113,2.068,.112)
   stretch(ctx,g,-93.114,-53.767,-92.516,99.856,2.776,.119,0xb8ab94)
   stretch(ctx,g,-43.876,93.268,-92.386,92.999,2.866,.121,0xbda993)
   for(const [x,z,y] of [[-123.233,-21.586,-19.718],[-125.346,12.611,13.197],[-125.017,48.778,48.559]])stretch(ctx,g,x,z,-93.091,y,2.019,.121)
   stretch(ctx,g,-44.216,134.468,41.369,135.413,2.581,.121)
   stretch(ctx,g,77.863,135.348,94.4,134.916,2.406,.115)
   stretch(ctx,g,77.904,135.224,48.354,135.008,2.419,.112)
   stretch(ctx,g,15.324,176.433,40.748,176.451,2.348,.118)
   stretch(ctx,g,25.934,171.882,25.923,176.522,2.093,.112)
   stretch(ctx,g,69.619,109.644,69.544,135.076,2.804,.116)
   stretch(ctx,g,65.96,119.323,69.498,119.443,3.372,.112)
   for(const [x,z,h,k] of [[-34.835,-16.145,12.471,'scholar'],[-36.57,46.25,11.247,'ginkgo'],[-12.818,62.446,10.916,'plane'],
      [9.153,25.674,8.11,'apple'],[14.998,-21.374,10.769,'scholar'],[37.804,-13.773,11.582,'plane'],
      [22.196,94.432,8.008,'ginkgo'],[-36.843,89.56,12.742,'plane'],[-6.781,-115.521,8.798,'cypress'],
      [-103.393,-86.143,12.846,'plane'],[-111.127,-84.291,6.689,'apple'],[-96.671,50.89,12.845,'scholar'],
      [-89.174,86.664,11.728,'ginkgo'],[-89.932,-27.464,7.498,'apple'],[-87.82,11.941,10.375,'plane'],
      [-35.833,111.022,10.436,'plane'],[-39.306,113.717,13.522,'scholar'],[11.885,125.226,9.317,'apple']]){
      tree(ctx,g,x,z,h,k)
   }
   for(const [x,z,a] of [[-36.317,-56.679,0],[-28.556,-25.526,0],[-37.619,28.456,Q],[-37.885,50.57,Q],[-16.20,60.433,.061],
       [5.076,22.413,0],[15.814,36.635,Q],[25.458,99.118,0],[-27.732,99.08,0],[-97.61,33.426,Q],
       [-96.516,-6.617,Q],[-112.968,55.472,0],[-35.118,111.174,0]])verge(ctx,g,x,z,a,1.084+g.rand()*.428,round(g.rand()*5),true)
   for(const [x,z,a] of [[-36.766,22.482,-Q],[-25.223,60.035,PI],[-86.705,91.735,0],[15.56,52.11,Q]])seat(ctx,g,x,z,a)
   litter(ctx,g,-46.338,-44.516,-Q)
   beacon(ctx,g,-38.732,-20.229,.074,.899)
   beacon(ctx,g,37.642,54.444,.074,.891)
   beacon(ctx,g,-95.414,10.218,.074,.968)
}

export const groveHeights={
   ...Object.fromEntries(villas.map(([i])=>[i,7.37])),
   ...Object.fromEntries(yards.map(([i])=>[i,7.39])),
   ...Object.fromEntries(flats.map(([i,t])=>[i,+((H+(t?2.31:2.364))*buildings[i].w/floorplate).toFixed(2)])),
   ...Object.fromEntries([218,219,220].map(i=>[i,7.84])),
   ...Object.fromEntries([247,248,249,250].map(i=>[i,4.96])),
   293:5.46
}
export function xinlin(ctx){
   for(const [id,index] of villas)ctx.draw(id,(ctx,g,b)=>mansions(ctx,g,b,index))
   for(const [id,key,z,s] of yards)ctx.draw(id,(ctx,g,b)=>courtyard(ctx,g,b,key,z,s))
   for(const [id,t] of flats)ctx.draw(id,(ctx,g,b)=>stairs(ctx,g,b,t))
   for(const i of [218,219,220])ctx.draw(i,compact)
   for(const i of [247,248,249,250])ctx.draw(i,service)
   ctx.draw(293,turnaround)
   ctx.draw(224,alleys)
}

