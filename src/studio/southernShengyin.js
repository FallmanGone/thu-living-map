import {
   B,F,box,trim,bead,slope,level,row,blend,tint,PI,Q,BOTH,round,lamp,rect,plenum,plumbing,brick,
   IRON,WOOD,STONE,ebony,malt,rawStone,ash,pen,coffee,verge,tree,seat,stand,flagstones,apron,pad,
   pot,thicket,edgeFlowers,kerb,beacon,litter,segment,line,post,port
} from './southernKit.js'
import {entrance,cas,sash,skirts,rough,wallLamp,board,pitch,soldiers,tag} from './southernBrick.js'

// South to the front. The tall ridge is perpendicular to its neighbour on
// each side. The short roof over the stair has its own eave, well below
// the higher verge of the principal gable.
const houses={
  252:[22,0xad674a,0x76695b,3.884,.236,1],
  253:[21,0xb07253,0x756f67,3.661,.108,0],
  254:[30,0xa96043,0x776a65,3.574,.081,2],
  255:[29,0xbb7650,0x796e65,3.611,.091,1],
  256:[28,0xb47050,0x6b6867,3.497,.029,2],
  257:[27,0xb16746,0x6e6a64,3.762,.186,1],
  258:[26,0xac6b50,0x6c6964,3.476,.128,0],
  259:[25,0xbc764e,0x776b62,3.482,.198,0]
}
const gate=-1.897,alt=0x59403a,clay=0xaf6041,wine=0x7c3e30
const X=1.083,C=4.589,A=X-C/2,BX=X+C/2,Z=5.164
const h=6.196,rise=1.451

function high(g,num,col,tiles,mode){
 const trim=blend(col,0x88482d,.239),wood=num===21?0x815238:num===27?0x5b3729:coffee
 g.frame(X,0,0,()=>{
   const south=[cas(0,.898,1.584,1.923,2,wood),cas(.002,4.048,1.574,1.689,2,wood)]
   for(const s of BOTH){
      g.frame(0,s*Z,s<0?PI:0,()=>{
         const bays=s>0?south:[cas(-1.083,.991,.982,1.81,1,wood),cas(1.14,.991,.844,1.806,1,wood),
            cas(-1.071,4.121,.877,1.502,1,wood),cas(.82,4.119,1.271,1.513,1,wood)]
         sash(g,C,0,h,col,bays,{depth:.223,heads:s<0,open:s>0&&num===22?.812:.087})
         skirts(g,C,s>0?.812:.439,0xb1a18d)
         soldiers(g,0,2.837,.0,C,trim,.241)
         if(s>0)soldiers(g,0,5.736,.003,1.873,tint(col,.964),.139)
         level(g,267,()=>{
            const y=6.537
            F(g,0,y,.021,.217,.569,0x432f29,WOOD)
            bead(g,0,y-.067,.141,.349,.084,.156,tint(col,1.07),brick)
            level(g,84,()=>{
               row(7,.065,u=>F(g,0,y+.266+u,.041,.224,.021,0x856052,WOOD))
               for(const t of BOTH)bead(g,t*.148,y,.056,.056,.572,.081,tint(col,.981),brick)
            })
         })
      })
      g.frame(s*C/2,0,-s*Q,()=>{
         const bays=s===1?[cas(-4.179,.939,.692,1.831,0,wood),
            cas(-4.051,4.263,.783,1.377,0,wood),
            cas(-2.301,4.275,.792,1.399,0,wood),
            cas(.312,4.804,1.132,1.033,1,wood),
            cas(3.432,4.193,.815,1.486,0,wood)]:
            [cas(-4.138,4.299,.776,1.348,0,wood),cas(4.232,4.368,.749,1.328,0,wood)]
         sash(g,2*Z,0,h,col,bays,{depth:.176,fleck:.024})
         if(s>0)skirts(g,2*Z,.818,0xb4a18b)
         else skirts(g,2*Z,.361)
         soldiers(g,0,2.844,0,2*Z,trim,.237)
      })
   }
   g.frame(0,0,-Q,()=>pitch(g,2*Z,C,h,rise,col,tiles,{eave:.431,side:.504,wood:alt}))
 })
}

function sideRoom(g,num,col,tiles,s,p,mode){
 const front=s<0?p:num===25?3.826:3.173,back=s<0?-3.26:-4.486,
       mid=(front+back)*.5,d=front-back,W=s<0?6.151+A:6.151-BX,
       U=s<0?A:BX,L=U+s*W/2,H=s<0?3.497:3.509,
       narrow=num===27||num===22||num===21,wood=num===21?0x81472f:coffee
 g.frame(L,mid,0,()=>{
   g.frame(s*W/2,0,-s*Q,()=>{
      const windows=[]
      if(narrow)row(3,d*.268,u=>windows.push(cas(u,.953,.738,1.813,0,wood)))
      else row(2,d*.439,u=>windows.push(cas(u,.971,1.162,1.724,1,wood)))
      sash(g,d,0,H,col,windows,{depth:.198,heads:!narrow})
      soldiers(g,0,2.779,0,d,tint(col,1.039),.172)
      skirts(g,d,mode===2?.85:.448,tint(rawStone,.938))
      level(g,184,()=>{
         bead(g,0,.843,.082,d,.091,.126,tint(col,1.096),brick)
         if(mode!==2)F(g,0,H+.491,.037,.254,.294,ebony,WOOD)
      })
      if(mode!==2)level(g,84,()=>row(4,.051,u=>F(g,0,H+.636+u,.054,.247,.021,malt,WOOD)))
      if(num===25&&s<0)level(g,146,()=>{
         plenum(g,0,.26,.208,.969,.537)
         box(g,0,.151,.228,1.124,.131,.461,ash)
      })
   })
   g.frame(0,-d/2,PI,()=>{
      sash(g,W,0,H,col,[cas(0,1.061,s<0?2.395:1.359,1.646,s<0?2:1,wood)],{depth:.168})
      skirts(g,W,.39)
   })
   g.frame(0,d/2,0,()=>{
      const height=mode===2?1.65:1.73,threshold=gate-L
      const opening=s<0?[rect(threshold,.219,1.023,2.577)]:[]
      const sashX=s<0?-.767:0,width=s<0?2.216:1.527
      sash(g,W,0,H,col,[cas(sashX,.978,width,height,2,wood)],{omit:opening,depth:.201})
      if(s<0){
         const at=threshold-.553+W/2
         g.frame((at-W)/2,0,0,()=>skirts(g,at,.839))
         entrance(g,threshold,.219,1.023,2.577,num===28?0x904c47:0x713a2b,.522,1,mode===1)
         bead(g,threshold,.12,.169,1.166,.114,.216,ash)
         soldiers(g,threshold,2.819,0,1.231,col,.162)
      }else skirts(g,W,.84)
   })
   pitch(g,W,d,H,1.581,col,tiles,{eave:.426,side:.451,wood:alt,front:s>0,back:s<0})
 })
 if(s>0)plumbing(g,6.033,.174,front+.132,3.057,0x7f7770)
}

function stairs(g,p,col,tiles){
 const front=p-.476,back=-1.863,W=1.694,U=A-W,h=5.443,Y=6.225
 g.frame(U+W*.5,front,0,()=>{
   sash(g,W,3.118,h-3.118,col,[cas(.012,4.424,.488,.516,0,alt,{high:0})],{depth:.174,heads:false})
   g.tri([-W/2,h,0],[W/2,h,0],[W/2,Y,0],col,brick)
 })
 g.frame(U,(front+back)*.5,Q,()=>sash(g,front-back,3.208,h-3.208,col,[],{fleck:.012}))
 g.frame(U+W/2,back,PI,()=>{
    F(g,0,3.214,0,W,h-3.214,col,brick)
    g.tri([-W/2,h,0],[W/2,h,0],[-W/2,Y,0],col,brick)
 })
 const X=U-.413,H=h-.21
 slope(g,[X,H,back-.391],[X,H,front+.418],[A+.019,Y,front+.418],[A+.019,Y,back-.391],tiles,{warm:false})
 for(const z of [front+.421,back-.407])line(g,X,H-.056,A+.018,Y-.061,z,.166,.13,coffee,WOOD)
 const x0=A-2.016,x1=A+.049,Q0=p+.941,Q1=p-.38
 slope(g,[x0,2.964,Q0],[x1,2.964,Q0],[x1,3.55,Q1],[x0,3.55,Q1],tiles,{warm:false})
 board(g,(x0+x1)/2,2.826,Q0,x1-x0,.128)
 for(const u of [x0,x1])segment(g,[u,2.918,Q0],[u,3.51,Q1],.119,alt,WOOD)
 level(g,84,()=>{
    for(const u of [x0+.191,x1-.168])g.frame(u,p,Q,()=>{
      line(g,0,2.571,.618,2.995,.0,.081,.085,coffee,WOOD)
      F(g,.178,2.868,.0,.457,.065,alt,WOOD)
    })
 })
}
function villa(ctx,g,b){
 const [num,col,tiles,p,v,mode]=houses[b.i]
 high(g,num,col,tiles,mode)
 for(const s of BOTH)sideRoom(g,num,col,tiles,s,p,mode)
 stairs(g,p,col,tiles)
 tag(g,-2.908,1.668,p,num+'',.399,.496,num===28?0xb17c3a:0x856049)
 if(num===22){
    tag(g,-.772,2.287,Z,'英华学者之家',.689,.294,0xb6854d)
    tag(g,-.772,1.891,Z,'胜因院 22 号',.689,.324,0xa4793d)
 }
 if(num===28)tag(g,2.424,2.014,Z+.024,'胜因院',.688,.413,0x675148)
 if(num===27||num===22){
    g.frame(-6.155,.25,Q,()=>ctx.ivy.cover(g,7.036,.169,3.666,[-1.861,0,1.861].map(u=>[u,.955,.762,1.819]),{depth:.169,amount:.637,grade:.768}))
    g.frame(-4.501,p,0,()=>ctx.ivy.cover(g,3.684,.271,3.273,[[.024,.986,2.245,1.691]],{amount:.594,grade:.744,depth:.175}))
 }
 wallLamp(ctx,g,gate-.861,2.377,p,.363)
 g.threshold(gate,p+.152,1.272,.784,0,2.684)
 yard(ctx,g,b,num,p)
}

function flagwall(g){
   level(g,267,()=>{
      box(g,0,0,0,1.924,.761,.397,0x947354,STONE)
      box(g,0,.734,0,1.94,.132,.524,0xd2b899,STONE)
   })
   level(g,105,()=>{
      rough(g,1.925,.071,.657,.217,0xd6ad75)
      F(g,0,.149,-.21,1.91,.537,0x977759,STONE)
      B(g,0,.849,0,1.919,.048,.512,0xd4c3ac,.023,STONE)
   })
}
function ledge(ctx,g,x,z,w,angle=0){
   g.frame(x,z,angle,()=>{
      const n=round(w/1.948)
      row(n,w/n,u=>ctx.repeat('Shengyin rubble',flagwall,g,u,.006,0,0,w/(n*1.924),267))
      level(g,-267,()=>box(g,0,.012,0,w,.823,.422,0xb09272,STONE))
      ctx.clear(g,0,0,w,.592,true)
   })
}
function masonryLamp(g){
   level(g,267,()=>{
      box(g,0,0,0,.804,1.012,.806,0xa5947f,STONE)
      box(g,0,1.003,0,.928,.136,.929,0xd5c0a5,STONE)
      box(g,0,1.183,0,.538,.539,.538,0xffdc91,6)
      box(g,0,1.702,0,.604,.127,.603,0x423c34,IRON)
      box(g,0,1.101,0,.626,.158,.629,0x473b31,IRON)
   })
   level(g,105,()=>{
      B(g,0,.884,0,.869,.155,.862,0xbab19c,.037)
      for(const s of BOTH)for(const d of BOTH)post(g,s*.245,1.26,d*.246,.074,.493,.074,pen)
      for(const y of [1.287,1.649])box(g,0,y,0,.57,.049,.569,pen,IRON)
      B(g,0,1.817,0,.503,.063,.506,0x5b4c42,.026,IRON)
   })
}
function treeBed(ctx,g,x,z,h,t='scholar'){
   tree(ctx,g,x,z,h,t)
   verge(ctx,g,x+.689,z+.521,.47,.782,4,false)
   ctx.put(g,'privet',x-1.318,z+.234,1.326)
   thicket(ctx,g,[[x-1.828,z-1.011,.738],[x-.148,z-1.273,1.331],[x+1.528,z-.861,.797]],h<8?1:2,.942)
}
function yard(ctx,g,b,num,p){
   const east=num===27||num===28,publicHome=num===22
   const depth=east?10.058:12.338
   const tint=publicHome||east?0xc3b39d:num===26||num===30?0xb09e89:0xb7ab97
   ctx.thin(g,0,3.018,16.532,17.918)
   pad(ctx,g,0,-.096,13.656,11.982,0x938979,.088)
   pad(ctx,g,gate,(depth+p)*.5,2.36,depth-p+.074,tint,.126)
   apron(ctx,g,-.362,6.239,13.604,2.714,num%2,.114)
   if(publicHome||east){
      pad(ctx,g,-.633,9.061,12.835,3.461,0xbdaf99,.111)
      for(const u of [-6.307,5.071])kerb(g,u,9.192,3.117,Q,.087)
   }
   if(publicHome){
      verge(ctx,g,-4.784,11.695,.13,.844,5,false)
      edgeFlowers(ctx,g,[[.588,11.451,.801],[3.578,11.454,1.114]],4,.451)
      pad(ctx,g,2.347,8.803,4.213,1.447,0x867060,.117)
      tree(ctx,g,-7.287,9.518,4.377,'apple')
      ctx.spray(g,['sedge','hosta'],.363,8.641,.611,.481,6,.791)
      ctx.put(g,'blush',.451,8.936,.803,.125)
      seat(ctx,g,2.912,8.812,.028)
      treeBed(ctx,g,7.311,11.206,7.386,'plane')
      stand(ctx,g,-4.73,9.171,-.147,4,.143,.129,false)
      ctx.put(g,'spiraea',-5.698,4.527,.72)
      pot(ctx,g,-2.972,4.185,.105,.763,'salvia')
   }else if(!east){
      flagstones(ctx,g,-4.917,8.316,.051,4)
      verge(ctx,g,3.611,8.846,.081,1.193,num%6)
      thicket(ctx,g,[[.134,9.012,.661],[.867,9.052,.971],[2.476,8.917,.831]],num%4,.932)
      if(num%2){
         tree(ctx,g,-5.773,10.215,num===21?9.281:6.482,'apple')
         seat(ctx,g,1.908,11.029,-2.876)
      }else{
         stand(ctx,g,-5.024,6.164,.046,3,.103,.124,false)
         ctx.put(g,'rose',-6.125,9.307,1.047)
      }
   }
   if(num===28){
      const k=11.009
      ledge(ctx,g,-6.533,k,6.261)
      ledge(ctx,g,5.105,k,10.857)
      for(const u of [gate-1.627,gate+1.627]){
         ctx.repeat('Shengyin gate light',masonryLamp,g,u,.081,k)
         lamp(ctx,g,u,1.663,k,.533)
      }
      pad(ctx,g,gate,k+.312,2.779,3.223,0xc3b498,.123)
      verge(ctx,g,-6.906,8.188,-.432,.978,1,true)
      tree(ctx,g,7.429,9.15,6.124,'apple')
      pot(ctx,g,3.274,5.816,.132,.798,'privet')
      pot(ctx,g,-.832,5.793,.132,.757,'box')
      thicket(ctx,g,[[.582,9.919,.756],[2.179,9.878,.937],[4.386,9.892,.867]],3)
      edgeFlowers(ctx,g,[[.519,9.332,.788],[2.213,9.337,.948],[4.021,9.268,.812]],3,.458,.128)
      edgeFlowers(ctx,g,[[-7.272,6.122,1.256],[-7.433,2.241,.81],[-7.328,.196,.966]],0,.547,.114)
      stand(ctx,g,-5.178,5.986,-.616,2,.0,.124,false)
   }else if(num===27){
      ledge(ctx,g,-7.832,9.149,8.788)
      ledge(ctx,g,4.673,9.149,10.213)
      pad(ctx,g,gate,9.795,2.948,2.624,0xb6a591,.119)
      thicket(ctx,g,[[-6.173,8.304,.673],[-5.175,8.31,1.014],[-4.628,8.025,.932]],2)
      treeBed(ctx,g,5.244,7.385,9.293,'plane')
      ctx.put(g,'lilac',3.934,5.722,.961)
   }
   // Narrow lateral paths to the back door, where the walls are darker.
   pad(ctx,g,0,-6.194,13.943,1.294,0x9b8e7c,.092)
   for(const side of BOTH){
      flagstones(ctx,g,7.184*side,-.406,Q,8,.968,.735,.084)
      const tail=side<0?-1.664:2.861
      if(side===1||num%2===1)verge(ctx,g,side*7.714,tail,-side*Q,.816,num%7,num!==22)
      else thicket(ctx,g,[[-7.642,1.546,1.171],[-7.533,-1.783,.851],[-7.64,-4.212,1.429]],num%4)
   }
   if(!east){
      const h=num===26?6.428:8.537+g.rand()*3.144
      treeBed(ctx,g,num===26?-7.415:num%2===0?-5.783:4.398,-8.201,h,num%2?'scholar':'plane')
      thicket(ctx,g,[[-7.117,-9.964,.731],[-4.637,-10.017,1.33],[1.032,-9.881,.926]],num%5,1.276)
   }else tree(ctx,g,num===28?-5.882:4.418,-9.113,12.716,'scholar')
}

function allStreets(ctx,g,b){
   const route=(x,z,X,Z,w,c=0xc0b09a,y=.113)=>{
      port(g,[x,z],[X,Z],L=>{
         pad(ctx,g,0,0,L+.211,w,c,y)
         for(const s of BOTH)kerb(g,0,s*(w/2+.071),L,0,y-.063,.088)
      })
   }
   route(9.989,-13.063,10.232,16.802,2.851)
   route(10.232,16.802,11.471,70.821,3.127)
   route(33.424,-52.853,36.883,52.077,3.316)
   route(36.883,52.077,38.254,72.677,3.316)
   route(-10.694,-10.821,-13.937,68.849,2.259,0xab9c8b)
   thicket(ctx,g,[[-14.677,-5.692,1.226],[-15.026,1.013,.938],[-15.741,9.28,1.628]],0,1.419)
   thicket(ctx,g,[[-17.227,19.567,1.411],[-16.65,31.748,.842],[-17.465,38.916,1.23]],1,1.217)
   thicket(ctx,g,[[39.978,-8.046,1.307],[40.891,-.784,.782],[41.421,6.658,1.561]],2,1.188)
   edgeFlowers(ctx,g,[[-14.715,2.558,.966],[-14.35,7.64,1.372]],1,.629)
   verge(ctx,g,5.411,16.604,.097,1.31,1,true)
   tree(ctx,g,-7.875,17.037,6.592,'apple')
   for(const z of [13.093,42.608,69.075]){
      route(-13.061,z,36.162,z+.413,z===69.075?2.839:2.511,0xc7b79f,.122)
      for(const x of [2.911,15.318,28.059]){
         if(z<14&&x<6||z>67)continue
         const u=x+.342*(g.rand()-.5)
         treeBed(ctx,g,u,z+3.182,6.41+g.rand()*4.214,x>16?'plane':x>8?'apple':'scholar')
      }
   }
   edgeFlowers(ctx,g,[[-7.258,70.475,1.23],[-4.832,70.624,.858],[-.434,70.577,1.061]],4,.436,.052)
   ctx.thin(g,13.078,70.349,51.028,6.057)
   route(38.637,49.318,99.237,51.505,2.715)
   route(53.826,49.512,53.996,72.661,2.467)
   route(75.279,50.223,74.629,72.486,2.138)
   route(96.363,51.205,95.581,72.152,2.416)
   route(38.271,70.719,94.694,71.922,2.551,0xb0a08b,.098)
   for(const [x,z] of [[-10.547,18.521],[7.617,23.613],[13.371,53.167],[34.216,37.133],[39.145,10.236],[48.549,47.092],[77.617,46.213]])beacon(ctx,g,x,z,.043,.897)
   for(const [x,z,a] of [[-14.897,6.113,Q],[-16.422,38.631,Q],[29.772,67.24,0],[40.284,47.512,-.419]]){
      verge(ctx,g,x,z,a,1.11,0,true)
   }
   for(const [x,z] of [[-9.114,0],[31.514,9.737],[29.105,37.93],[42.358,59.755],[48.723,55.927],[42.567,66.134]]){
      treeBed(ctx,g,x,z,9.48+g.rand()*4.783,z>39?'ginkgo':'plane')
   }
   ctx.thin(g,9.217,32.087,48.261,76.136)
   route(-17.936,13.011,-12.381,13.092,2.419)
   route(-20.192,42.599,-12.643,42.607,2.777)
   route(11.517,68.016,11.517,72.827,3.181)
   pad(ctx,g,9.898,70.183,9.224,2.893,0xbbab92,.092)
   ledge(ctx,g,.177,71.491,16.56)
   ledge(ctx,g,22.357,71.763,18.724)
   ledge(ctx,g,45.457,72.007,9.493)
   g.frame(18.193,72.107,0,()=>{
      level(g,146,()=>{
         B(g,-1.589,.286,.046,.549,.559,.091,0x493629,.027,IRON)
         F(g,-1.592,.417,.096,.276,.129,0xc0a078,WOOD)
         for(const s of BOTH)line(g,-1.588,.659,-1.585+s*.191,.554,.091,.057,.044,0xad8050,IRON)
         B(g,-.187,.251,.053,2.084,.591,.076,0xdab984,.034,STONE)
         g.sign('胜 因 院',-.179,.641,.122,1.911,.354,0x482615)
         g.sign('Shengyin Yuan',-.179,.376,.123,1.954,.238,0x552c18)
      })
   })
   thicket(ctx,g,[[-7.912,70.453,.941],[-1.614,70.328,1.34],[5.533,70.375,.651]],0)
   stand(ctx,g,28.388,68.487,.038,5,.18)
   litter(ctx,g,13.967,65.484,-.246)
}
export function shengyin(ctx){
   for(const id of Object.keys(houses))ctx.draw(+id,villa)
   ctx.draw(252,allStreets,'Shengyin lanes')
}
export const redHeights=Object.fromEntries(Object.keys(houses).map(i=>[i,7.81]))
