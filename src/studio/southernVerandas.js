import {
   box,B,F,level,bead,row,plumbing,tint,turn,post,rect,hip,slope,ridge,PI,Q,BOTH,max,min,round,
   abs,vary,brick,WOOD,STONE,rawStone,verge,pad,flagstones,edgeFlowers,pot,tree,stand,thicket,
   seat,buildings
} from './southernKit.js'
import {cas,sash,skirts,entrance,wallLamp,board,pitch,stove,landing,tag} from './southernBrick.js'
import {boundary,stretch,air} from './southernLane.js'

// Three pairs face the road to the south, two face the courts to the west.
// Values are the front span, gallery edge, back of the parlours, three
// garden extensions [inner edge, north wall], road edge and coat of brick.
const sites=[
 [303,1,0,-14.17,14.17,8.383,-.585,[-7.258,-4.174],[-3.962,4.982,-8.438],[7.302,-3.796],11.721,0x93897b,0x77736c],
 [319,3,0,-12.75,12.78,7.861,-1.643,[-7.268,-1.687],[-5.352,2.452,-9.351],[4.637,-6.672],10.782,0x9c9082,0x787365],
 [304,5,-.042,-16.51,16.119,10.751,1.196,[-9.831,-11.19],[-6.692,2.297,-6.715],[9.518,-3.589],13.91,0x887f75,0x72716a],
 [317,7,Q,-14.633,14.62,9.178,-1.019,[-7.869,-3.467],[-4.446,4.809,-9.21],[6.636,-4.612],10.162,0x978878,0x777466],
 [318,9,Q,-13.531,13.561,8.392,.986,[-7.168,-1.089],[-4.796,4.522,-8.41],[6.784,-2.379],10.21,0x9b9282,0x706f66]
]
const E=4.688,Y=.753,cream=0xeee5d2,rafters=0x75716b,eave=0x656567,oldDoor=0x644433
function pillar(g){
   level(g,184,()=>{
      turn(g,0,0,0,[
        [.0,.342],[.082,.342],[.091,.287],[.146,.263],[.192,.246],[.294,.252],
        [3.233,.211],[3.284,.235],[3.324,.22],[3.354,.278],[3.421,.29]],
        12,0xcfc6b2,STONE)
      B(g,0,3.419,0,.657,.119,.669,0xd5cbbc,.019)
   })
   level(g,-184,()=>g.cyl(0,0,0,.287,.237,3.54,0xcabfae,6,STONE))
   level(g,84,()=>{
      turn(g,0,0,0,[[.197,.245],[.23,.287],[.254,.275],[.288,.249]],12,0xb5ad9f,STONE)
      turn(g,0,0,0,[[3.045,.213],[3.077,.24],[3.105,.231],[3.119,.215]],12,0xe1dbc9,STONE)
   })
}
function pale(g){
   level(g,184,()=>{
      const hue=0xefe7ce
      box(g,0,0,0,.081,.879,.09,hue,WOOD)
      level(g,84,()=>box(g,0,.465,.025,.122,.091,.11,0xf5eddf,WOOD))
   })
}
function guard(ctx,g,x,z,w,y,a=0,tall=false,closed=false){
   if(w<.263)return
   g.frame(x,z,a,()=>{
      const c=closed?0xb68150:0xeee6d4,H=tall?1.315:.93
      level(g,267,()=>{
         for(const v of [y+.096,y+H])box(g,0,v,0,w,.079,.126,c,WOOD)
         for(const s of BOTH)post(g,s*(w-.079)*.5,y,0,.128,H+.146,.126,c,WOOD)
         if(closed)F(g,0,y+.046,0,w,H-.048,c,WOOD)
         else{
            const n=round(w/(tall?.249:.188))
            row(n,w/n,u=>ctx.repeat('painted picket',pale,g,u,y+.137,0,0,tall?1.342:.933))
         }
      })
      level(g,105,()=>{
         B(g,0,y+H+.064,0,w+.132,.054,.168,tint(c,1.058),.018,WOOD)
         if(closed){
            const n=max(1,round(w/.243))
            row(n,w/n,u=>F(g,u,y+.163,.018,.026,H-.193,0x986745,WOOD))
         }
      })
   })
}
function gallery(ctx,g,num,x0,x1,z,s,t,c,col){
   const W=x1-x0,X=(x1+x0)*.5
   g.frame(X,z,0,()=>{
      const u=s*(-W*.5+1.338),near=s*(W*.5-.356),second=s*(-W*.5+2.918)
      const front=num===3?2.184:2.314,wood=num===9?0x7e6251:cream
      const windows=[cas(s*.532,1.682,2.091,1.954,1,wood,{high:.779,extra:true}),
        cas(s*(W/2-1.552),1.73,1.213,1.938,1,wood,{high:.756})]
      const bays=W>8.463?windows:windows.slice(0,1)
      g.frame(0,-front,0,()=>{
         sash(g,W,0,E,c,bays,{depth:.214,omit:[rect(u,Y,1.281,2.94)],open:num===1?.567:.168})
         const door=num===3?0x5a4640:num===7?0x486057:oldDoor
         entrance(g,u,Y,1.28,2.94,door,.497,1,true)
         wallLamp(ctx,g,u-s*.884,3.188,.029,.371)
         tag(g,u+s*.893,2.341,.014,String(num),.447,.34,0x7a5230)
         g.threshold(u,.357,1.431,1.417,0,3.54)
      })
      // The return beside the door is the end of the central living room.
      g.frame(-s*(W/2-.008),-.515*front,-s*Q,()=>{
         F(g,0,Y,0,front+.167,E-Y,c,brick)
         level(g,146,()=>bead(g,0,Y+.074,.029,front,.113,.061,tint(c,.791),STONE))
      })
      for(const a of [near,second])ctx.repeat('Zhaolan round column',pillar,g,a,Y,-.249,0,1,1031)
      level(g,267,()=>{
         box(g,0,4.232,-.219,W+.124,.281,.466,0xc8c0b3,STONE)
         box(g,0,4.314,-front*.5,W,.092,front-.177,0xb4a792,WOOD)
      })
      level(g,105,()=>{
         const n=round(W/.366)
         row(n,W/n,u=>bead(g,u,4.216,-.336,.09,.174,front-.239,vary(g,0x97846b,.087),WOOD))
      })
      const landingEdge=u+s*1.391
      guard(ctx,g,(near+landingEdge)/2,-.229,abs(landingEdge-near)-.134,Y,0,false,num===3)
      guard(ctx,g,near,-front*.56,front-.451,Y,Q,false,num===3)
      const stairsRun=min(4,max(3,round((t-.165)/.361)))
      landing(g,u,.139,2.174,Y,stairsRun,.111,.187)
      if(t>1.814)pad(ctx,g,u,(t+1.167)/2,2.523,t-1.008,0xb9aa92,.12)
      pot(ctx,g,landingEdge+.454*s,-.836,Y,.872,(num%3)?'rose':'salvia')
      if(num===1||num===7||num===10){
         pot(ctx,g,landingEdge+1.417*s,-.773,Y,.643,'hosta')
         pot(ctx,g,landingEdge+2.124*s,-.773,Y,.712,'blush')
      }
      level(g,146,()=>plumbing(g,s*(W*.5-.086),.214,.049,4.038,0x696562))
      const p=s*W*.346
      if(t>2.217){
         if(num%3===0||num===1){
            pad(ctx,g,p,1.129,2.113,1.903,0xb3a18a,.108)
            stand(ctx,g,p,1.184,s*.19,2,.0,.122,false)
         }
         else{
            thicket(ctx,g,[[p-1.329,.893,.874],[p+.031,.927,1.082],[p+1.279,.94,.778]],num%4,.918)
            edgeFlowers(ctx,g,[[p-1.671,1.716,1.139],[p+.844,1.658,.821]],num%6,.376)
         }
      }else {
         for(const k of [0,1,2,3])ctx.put(g,k%2?'hosta':'sedge',s*(W*.32-k*.511),.643,.811+.629*g.rand())
      }
   })
}

function trunk(ctx,g,n,c,roof,x0,x1,back,t,mode,mainDepth,mainRise){
   const W=x1-x0,D=back-t,X=(x0+x1)/2,Z=(back+t)/2
   if(D<.3)return
   const lip=mode===2?.431:.494
   g.frame(X,Z,0,()=>{
      g.frame(0,-D/2,PI,()=>{
         const windows=W>7.427?[cas(-1.916,1.78,1.352,1.792,1,cream),cas(2.116,1.811,1.118,1.651,1,cream)]:
            [cas(-.172,1.955,1.422,1.622,1,cream)]
         sash(g,W,0,E,c,windows,{depth:.167})
         skirts(g,W,.659,rawStone,true)
         if(mode===2&&n>1)air(ctx,g,1.345,.62,.113,.93)
      })
      for(const s of BOTH)g.frame(s*W/2,0,-s*Q,()=>{
         const windows=[]
         if(D>4.182)row(round(D/3.617),3.211,u=>windows.push(cas(u,1.779,1.074,1.875,1,cream)))
         sash(g,D,0,E,c,windows,{depth:.161})
         skirts(g,D,.675,rawStone)
         board(g,0,E-.19,.557,D+lip,.187,rafters)
      })
      const width=W+1.026,depth=D+width*.532+lip
      const rise=min(2.391,width*.267)
      if(mode===2){
         const x=width*.5,north=-D*.5-lip,f=D*.5-.556
         const first=north+x*.901,last=f+mainDepth*.5*rise/mainRise-.018,Y=E+rise
         for(const s of BOTH){
            const start=s===1?f:north,end=s===1?north:f
            slope(g,[x*s,E,start],[x*s,E,end],[0,Y,s===1?first:last],[0,Y,s===1?last:first],roof,{warm:false})
            ridge(g,[s*x,E,north],[0,Y,first],tint(roof,1.137),.124)
         }
         slope(g,[x,E,north],[-x,E,north],[0,Y,first],[0,Y,first],roof,{warm:false})
         ridge(g,[0,Y,first],[0,Y,last],tint(roof,1.076),.164)
      }else hip(g,0,E,-D/2-lip+depth*.5,width,depth,max(.0,width-depth),max(.0,depth-width),rise,roof,
         {warm:false,nose:true,round:.116})
      board(g,0,E-.199,-D/2-lip,W+1.053,.19,rafters)
      level(g,146,()=>box(g,0,E-.18,-D*.5,W+.943,.18,.932,tint(rafters,.776),WOOD))
      if(mode===2)stove(g,.154,-D*.5+3.384,E+rise-1.04,.692,1.634,tint(c,.957))
   })
}

function double(ctx,g,b,site){
   const [id,n,rotate,L,R,Z,F0,west,middle,east,road,c,roof]=site
   const W=R-L,D=Z-F0,X=(L+R)/2
   const centerX=n===5?-.746:n===3?-.344:.053
   const core=n===5?9.128:n===3?7.131:8.169,
         left=centerX-core*.5,right=centerX+core*.5
   const walk=road-Z
   ctx.clear(g,X,(Z+F0)/2,W+.859,D+1.007,true)
   ctx.thin(g,X,(Z+F0)/2+1.152,W+2.493,D+5.114)
   g.frame(X,(Z+F0)/2,0,()=>{
      box(g,0,.013,0,W+.118,Y-.014,D+.15,0x978878,STONE)
      g.frame(0,D/2+.081,0,()=>skirts(g,W+.228,Y,0xb89e85,true))
      level(g,184,()=>box(g,0,Y-.119,0,W+.253,.142,D+.368,0xc5b89e))
   })
   g.frame(centerX,Z,0,()=>{
      const windows=[]
      for(const s of BOTH)windows.push(cas(s*core*.248,1.747,core*.283,2.172,2,cream,{high:.756,extra:true}))
      sash(g,core,Y,E-Y,c,windows,{depth:.245,open:n===3?.651:.081,coat:0xb0a091})
      if(n===1||n===7)tag(g,0,2.642,.074,'照澜院',.881,.336,0x5f5751)
      level(g,146,()=>{
         for(const s of BOTH)bead(g,s*.291,Y+.22,.042,.198,E-Y-.671,.066,tint(c,1.09),brick)
      })
   })
   for(const s of BOTH)g.frame(s<0?L:R,(Z+F0)/2-1.12,-s*Q,()=>{
      const width=D-2.241
      const windows=[]
      if(width>5.046)row(2,width/2,u=>windows.push(cas(u,1.77,1.147,1.912,1,cream)))
      else windows.push(cas(0,1.788,1.439,1.742,1,cream))
      sash(g,width,0,E,c,windows,{depth:.219})
      skirts(g,width,.73,0xac9381,true)
   })
   gallery(ctx,g,n,L,left,Z,-1,walk,c,roof)
   gallery(ctx,g,n+1,right,R,Z,1,walk,c,roof)
   // The south slope crosses both halves without a party-wall ridge. The
   // three shorter north ridges intersect that shared pitch above the rooms.
   const d=D+1.106,w=W+1.116
   const rise=min(2.756,d*.247)
   hip(g,X,E,(Z+F0)/2,w,d,w-d+.246,0,rise,roof,{warm:false,round:.132})
   g.frame(X,Z+.555,0,()=>board(g,0,E-.236,0,w,.223,eave))
   for(const s of BOTH)g.frame(s<0?L-.561:R+.561,(Z+F0)/2,-s*Q,()=>board(g,0,E-.236,0,d,.229,eave))
   level(g,146,()=>{
      box(g,X,E-.127,Z+.25,w,.113,.812,0x4d4034,WOOD)
      for(const s of BOTH)box(g,s<0?L-.222:R+.222,E-.159,(Z+F0)/2,.731,.144,d,0x4d4034,WOOD)
   })
   for(const [x0,x1,t,mode] of [[L,west[0],west[1],1],[middle[0],middle[1],middle[2],2],[east[0],R,east[1],3]]){
      if(F0-t>.297)trunk(ctx,g,n,c,vary(g,roof,.039),x0,x1,F0,t,mode,d,rise)
   }
   for(const [x0,x1] of [[west[0],middle[0]],[middle[1],east[0]],...(n===3?[[L,west[0]]]:[])]){
      const width=x1-x0
      g.frame((x0+x1)/2,F0,PI,()=>{
         const windows=width>2.153?[cas(0,1.855,1.253,1.79,1,cream)]:[]
         sash(g,width,0,E,c,windows,{depth:.136})
         skirts(g,width,.727,rawStone)
         board(g,0,E-.186,.544,width+.044,.186,eave)
      })
   }
   planting(ctx,g,site)
}

function planting(ctx,g,site){
   const [id,n,a,L,R,Z,B,west,middle,east,road]=site
   const z=middle[2]-1.067
   const left=n===1?L-2.694:L-.898,right=n===5?R+1.14:R+.942
   const back=n===5?-11.874:z
   boundary(ctx,g,(L+R)*.5,back,R-L+.244,PI,1.839,0x9b8f82)
   if(n===1||n===3||n===5)boundary(ctx,g,left,(back+B)*.5,B-back,Q,1.765,0x9e9588)
   if(n===5||n===9)boundary(ctx,g,right,(back+B)*.5,B-back,-Q,1.791,0x9a8b7e)
   for(const p of [left,right]){
      if(p===right&&n===9)continue
      const t=n===3&&p===left?3.711:n===5&&p===right?1.88:2.348
      if(p===left&&n!==1||n===1&&p===right||p===right&&n===7||p===right&&n===5){
         tree(ctx,g,p+(p===left?-.674:.319),Z-t,n===1?10.817:8.632,n===3?'scholar':'plane')
      }
      verge(ctx,g,p,Z-.024,p===left?1.433:-1.281,.786,n%5,false)
   }
   if(n===1){
      ctx.thin(g,-1.534,Z+10.315,17.47,7.963)
      tree(ctx,g,L-2.172,Z+1.664,10.773,'plane')
      stretch(ctx,g,L-5.721,Z+2.142,L-1.133,Z+2.404,1.287,.13)
      boundary(ctx,g,L-2.584,1.164,8.113,Q,1.676,0x958377)
      guard(ctx,g,L-1.601,Z+.459,3.68,.239,Q,true)
      boundary(ctx,g,L-1.601,Z+.459,3.624,Q,.291,0x948275)
      for(const x of [L-4.517,L-3.377])ctx.put(g,'lilac',x,Z+.15,.942)
      verge(ctx,g,-3.751,Z+9.437,-.159,1.167,1,true)
      thicket(ctx,g,[[-12.668,Z+8.365,1.099],[-7.218,Z+9.014,1.444],[-5.462,Z+8.674,.873]],0)
      seat(ctx,g,2.876,Z+9.386,PI,.053)
      thicket(ctx,g,[[L-5.182,-6.364,.94],[L-4.624,-1.236,1.523],[L-4.619,5.142,.781]],1)
   }else if(n===5){
      tree(ctx,g,L-1.145,-7.161,12.249,'scholar')
   }
   for(const [x0,x1] of [[west[0],middle[0]],[middle[1],east[0]]]){
      const x=(x0+x1)*.5
      if(x1-x0>2.226&&B-back>6.827){
         flagstones(ctx,g,x,B-2.678,Q,4,.802,.657)
         ctx.put(g,'lilac',x-.231,B-5.463,.951)
         thicket(ctx,g,[[x-.192,back+1.344,1.261],[x+.487,back+2.486,.866]],1)
      }
   }
   if(n!==9&&road-Z>1.887){
      verge(ctx,g,.431,Z+1.165,-.168,n===5?1.145:.816,n+1,false)
      edgeFlowers(ctx,g,[[-2.586,Z+.923,.882],[-.867,Z+.826,1.117],[2.08,Z+.801,.834]],n%5,.584)
   }else thicket(ctx,g,[[-2.712,Z+.638,.911],[-1.286,Z+.582,.746],[1.834,Z+.551,1.02]],3,1.047)
}
export function verandas(ctx){
   for(const site of sites){
      const b=buildings[site[0]]
      ctx.draw({...b,a:b.a+site[2]},(c,g,b)=>double(c,g,b,site))
   }
}
export const verandaHeights=Object.fromEntries(sites.map(([id,n,a,L,R,Z,F])=>{
   // At 9–10 the rear stack, not the veranda ridge, is the highest point.
   const crown=id===318?7.73:E+min(2.756,(Z-F+1.106)*.247)+.188
   return [id,+crown.toFixed(2)]
}))
