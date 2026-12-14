// The western courtyard, and the second office behind its own pale fence.
// All dimensions are local to the supplied polygons. At the two very tight
// road corners the mark on plan is taken to be a drip edge rather than the
// face of the wall, leaving space for the lines of upright junipers.
import {block,line,face,reveal,flat,tint,level,TAU,Q,PI,max,abs,round,BOTH,row,shop,turn,vary,
  pick,lamp,buildings,white,STONE,IRON,WOOD} from './gateKit.js'
import {cover,porchRoof} from './gateRoof.js'
import {wall,beacon,plaque,west,east} from './gateWalls.js'

const slate=0x81797a,ceramic=0x796f6c,ash=0xb4a797,bluestone=0xa3988d
const sandstone2=0xcebeaa
function shell(g,x,z,w,d,h){
 g.box(x,.056,z,w-.347,h-.108,d-.347,0x514944,0,0)
 g.box(x,.033,z,w-.068,.178,d-.063,0x675d5b,0,STONE)
 g.box(x,h-.286,z,w+.069,.136,d+.061,0x554844,0,WOOD)
}
function stair(g,z,w,deck=.545,h0=.065,n=3,d=.358){
 const step=(deck-h0)/n,rd=g.rand
 for(let j=0;j<n;j++){
    const h=deck-step*(j+1),v=z+(j+.5)*d
    g.box(0,.035,v,w,h-.009,d+.042,bluestone,0,STONE)
    level(g,151,()=>{
       g.box(0,h-.012,v+.016,w+.039,.042,d+.061,ash,0,STONE)
       const count=max(2,round(w/1.349)),u=(w+.069)/count
       row(count,u,x=>{
          block(g,x,h+.019,v+.043,u-.014,.061,d+.017,vary(g,sandstone2,.051),.014,STONE,0,true)
       })
    })
 }
}
function board(g,x,y,z,w,h,c=0x806358){
 g.box(x,y,z,w,h,.076,c,0,WOOD)
 level(g,94,()=>{
   block(g,x,y+.046,z+.049,w-.062,h-.087,.041,0xb2a18a,.011,STONE)
   const n=4
   for(let j=0;j<2;j++)for(let i=0;i<n;i++){
      const ink=[0xefe8d7,0xeaeddd,0xded5bf,0xe8e6ce,0xb89094]
      const pitch=(w-.169)/n,sw=pitch*.864
      const u=x+(i-(n-1)*.5)*pitch
      const v=y+.071+j*h*.411+.031*g.rand()
      flat(g,u,v,z+.082,sw,h*.329,pick(g.rand,ink),0)
      for(let q=0;q<4;q++)flat(g,u,v+.044+.041*q,z+.084,sw*(.331+.472*g.rand()),.011,0xa8a296,0)
   }
   g.box(x,y+h-.057,z+.058,w+.094,.071,.224,tint(c,.811),0,IRON)
 })
}
function pots(g,plants,x,z,s,key){
 level(g,113,()=>{
   turn(g,x,.022,z,[[0,.186*s],[.074*s,.218*s],[.378*s,.277*s],[.393*s,.307*s],[.472*s,.296*s],[.469*s,.236*s],[.411*s,.228*s]],11,0xa46045,STONE)
   g.cyl(x,.391*s,z,.226*s,.232*s,.073*s,0x6e4936,8,0)
 })
 plants.at('ground',x,.417*s,z,.901*s,g.rand()*TAU,g)
 plants.at(key,x,.564*s,z,1.17*s,g.rand()*TAU,g)
}
function southDoor(ctx,g,plants){
 g.frame(-12.523,13.511,0,()=>{
   // A small, street-facing portico. The two square returns beneath the
   // pediment are deep enough to throw a shadow on the recessed doors.
   g.box(0,.021,.797,4.388,.413,1.733,0x887b6e,0,STONE)
   block(g,0,.417,.852,4.429,.136,1.817,ash,.018,STONE)
   stair(g,1.682,3.783,.548,.032,3,.331)
   for(let s of BOTH){
      const x=s*1.639
      g.box(x,.541,.787,.365,2.869,1.451,0xb5ab9b,0,STONE)
      g.box(x,.541,1.465,.433,2.746,.342,0xc9bdab,0,STONE)
      block(g,x,.552,1.479,.511,.313,.489,0xb6a791,.023,STONE)
      block(g,x,.837,1.483,.479,.121,.457,0xcfbca7,.019,STONE)
      block(g,x,3.149,1.467,.502,.188,.467,sandstone2,.019,STONE)
      block(g,x,3.311,1.462,.576,.132,.531,white,.016,STONE)
      level(g,131,()=>{
         flat(g,x,1.053,1.639,.271,1.973,0xbcae9c,STONE)
         for(let t of BOTH)g.box(x+t*.133,.993,1.648,.034,2.084,.036,0xd8c8b6,0,STONE)
         g.box(x,.984,1.654,.266,.059,.038,0xac9b86,0,STONE)
      })
      beacon(ctx,g,x,2.628,1.64,.291,s<0?0:1)
      pots(g,plants,s*2.232,1.374,.944,s<0?'white':'rose')
   }
   block(g,0,3.429,.854,4.137,.243,1.932,ash,.025)
   g.box(0,3.646,.844,4.359,.103,2.04,sandstone2,0,STONE)
   const pediment=[[[-2.197,3.718],[2.197,3.718],[0,4.867]],0x958778]
   face(g,pediment[0],[],1.823,pediment[1],STONE)
   reveal(g,pediment[0],1.823,1.886,pediment[1],STONE)
   level(g,178,()=>{
      for(let s of BOTH){
         line(g,0,4.621,s*1.637,3.813,1.834,.077,.065,0xc7b9a6,STONE,.014)
         line(g,0,4.529,s*1.375,3.877,1.836,.041,.037,0x897766,STONE,.009)
      }
      g.box(0,3.801,1.852,3.339,.079,.108,0xc9bca8,0,STONE)
      for(let k=-2;k<=2;k++){
         g.box(k*.112,3.957,1.827,.063,.294-abs(k)*.043,.029,0x50443c,0,IRON)
         g.box(k*.112,3.954,1.848,.072,.049,.036,0xa8947d,0,IRON)
      }
   })
   porchRoof(g,0,.492,3.736,4.539,2.864,1.151,slate,0xd2c5b6)
   plaque(g,'本科招生办公室',0,3.432,1.844,2.719,.387,0x514947)
   lamp(ctx,g,-.073,2.971,.756,.249,1)
   board(g,2.382,1.593,.096,.876,.764)
 })
}
function shelter(ctx,g,t,x,z,a,w,plants){
 g.frame(x,z,a,()=>{
    const depth=w>2.9?1.096:.881
    g.box(0,.026,.341,w-.293,.451,.76,t.basis,0,STONE)
    block(g,0,.462,.335,w-.173,.087,.808,t.course,.019,STONE)
    stair(g,.724,w-.414,.539,.112,2,.287)
    g.box(0,3.47,depth*.5,w,.094,depth,0x5d6265,0,IRON)
    level(g,139,()=>{
      for(let s of BOTH){
         g.box(s*(w*.5-.039),3.454,depth*.496,.077,.126,depth,0x736c63,0,IRON)
         g.beam([s*w*.43,3.099,.079],[s*w*.43,3.47,depth*.879],.034,t.wood,6,IRON)
      }
      g.box(0,3.418,depth-.052,w,.077,.104,0x5a534d,0,IRON)
      row(max(5,round(w/.173)),.171,x=>g.box(x,3.569,depth*.5,.026,.017,depth,0x8c8b86,0,IRON))
    })
    beacon(ctx,g,-w*.493,2.597,.062,.226,0)
 })
}
function western(ctx,plants){
 const g=shop(ctx,buildings[181]),t=west
 const westWing=4.236,long=4.107,returnWing=3.994,nook=3.711
 shell(g,-12.515,.0,10.113,27.031,westWing)
 shell(g,-5.776,-11.996,3.672,3.039,nook)
 shell(g,4.897,-6.209,25.069,8.521,long)
 shell(g,13.026,3.254,8.576,10.628,returnWing)
 const extent=(x,z,a,w,h,bays=[],pipes=[],ivy=[],ground=[])=>wall(g,t,plants,{x,z,a,w,h,bays,pipes,ivy,ground})
 extent(-17.57,0,Q,27.028,westWing,[
   [-11.289,1.652],[-8.128,1.571],[-4.666,1.711],[-1.496,1.741],
   [1.663,1.674],[4.972,1.697],[8.335,1.637],[11.569,1.457]
 ],[-12.704,.075,12.51],[[-9.976,1.371],[-3.122,.882],[6.574,1.16]],[[-13.017,12.673,.787]])
 extent(-12.512,13.51,0,10.114,westWing,[[-3.528,1.287],[0,2.327,'main',.573,2.662],[3.518,1.283]],[-4.582,4.577],[[-4.218,.914]],[[-4.945,-1.976,.91],[1.931,5.013,.712]])
 extent(-7.456,5.779,-Q,15.463,westWing,[[-5.81,1.476],[-2.218,1.693],[1.377,1.683],[5.191,1.557]],[6.464],[[-.271,1.051],[-6.911,.826]])
 extent(-12.516,-13.514,PI,10.107,westWing,[[-3.236,1.537],[.071,1.472],[3.237,1.497]],[-4.384,4.379],[[1.711,1.289]],[[1.006,4.78,.754],[-3.973,-2.618,.859]])
 extent(-5.778,-13.512,PI,3.352,nook,[[.047,1.283,'window',1.631,1.173]])
 extent(-4.108,-11.993,-Q,3.041,nook,[[.041,1.221,'window',1.313,1.372]])
 extent(6.611,-10.478,PI,21.432,long,[
   [-8.695,1.703],[-5.382,1.753],[-1.911,1.698],[1.691,1.704],[5.221,1.726],[8.678,1.478]
 ],[-9.889,3.618],[[-6.911,1.152],[7.058,.737]],[[.027,10.245,.78],[-10.042,-4.964,.894]])
 extent(.646,-1.951,0,16.191,long,[
   [-6.183,1.642],[-2.92,1.795],[.875,2.132,'main',.566,2.728],[5.474,1.716]
 ],[-7.152,7.267],[[-4.415,.892],[6.897,.828]])
 extent(17.316,-6.215,-Q,8.529,long,[[-2.123,1.537],[1.766,1.683]],[-3.612],[[.081,.93]])
 extent(17.316,3.267,-Q,10.437,returnWing,[
   [-3.331,1.457],[-.173,1.403],[3.196,1.487]
 ],[-4.57],[[1.62,.953],[-4.356,.772]])
 extent(13.032,8.487,0,8.583,returnWing,[[-2.086,1.441],[1.782,1.619]],[-3.619],[[-.099,1.291]])
 extent(8.745,3.271,Q,10.438,returnWing,[[-3.418,1.647],[0,1.669],[3.336,1.566]],[4.719],[[1.744,.997]])
 // Use a lower hipped cap in the little step on the NW footprint, where
 // the eaves of the long return overlap the narrower transverse block.
 cover(g,{x:-12.516,z:0,a:Q,w:27.032,d:10.114,y:westWing,rise:2.323,pigment:slate})
 cover(g,{x:-5.919,z:-11.936,w:3.717,d:3.159,e:.375,y:nook,rise:1.057,pigment:ceramic,small:true})
 cover(g,{x:2.771,z:-6.213,w:29.089,d:8.526,y:long,rise:2.061,left:false,pigment:0x7c7876})
 cover(g,{x:13.034,z:1.267,a:Q,w:14.442,d:8.572,y:returnWing,rise:1.931,left:false,pigment:0x79736f,e:.439})
 southDoor(ctx,g,plants)
 shelter(ctx,g,t,1.522,-1.949,0,3.24,plants)
 board(g,3.752,1.533,-1.846,1.811,.861,0x735b4d)
 g.emit()
}

// A shallower, timber-fronted shelter in the lane beside the east office.
// A low course of stone separates the exposed posts from wet pavement.
function easternDoor(ctx,g,plants){
 g.frame(-11.919,5.297,Q,()=>{
   const X=1.869
   g.box(0,.027,.814,4.557,.421,1.748,0x988573,0,STONE)
   block(g,0,.432,.851,4.621,.121,1.846,0xb3a693,.023)
   stair(g,1.768,3.341,.541,.062,3,.262)
   for(let s of BOTH){
      let x=X*s
      block(g,x,.538,1.378,.411,.426,.421,0xaa9883,.036)
      block(g,x,.926,1.38,.377,.092,.394,0xc6b29d,.017)
      g.box(x,.996,1.379,.252,2.554,.247,0x744832,0,WOOD)
      g.beam([x,2.898,1.373],[x-s*.626,3.517,1.373],.096,0x6f4936,6,WOOD)
      g.beam([x,2.964,1.345],[x,3.568,.687],.087,0x684632,6,WOOD)
      level(g,112,()=>{
         g.box(x,3.314,1.379,.321,.109,.322,0x987052,0,WOOD)
         g.box(x,3.392,1.38,.419,.117,.364,0x755142,0,WOOD)
         for(let j=0;j<3;j++){
            const z=.242+j*.488
            g.box(x,3.676,z,.372,.103,.198,0x965f49,0,WOOD)
         }
         g.box(x,1.027,1.39,.275,.086,.281,0x624230,0,IRON)
      })
      beacon(ctx,g,x*.831,2.734,.069,.226,s>0?0:1)
      pots(g,plants,s*2.353,.92,1.024,s>0?'rose':'lilac')
   }
   g.box(0,3.497,1.373,4.74,.201,.347,0x634532,0,WOOD)
   g.box(0,3.653,.829,4.948,.163,1.924,0xad825f,0,WOOD)
   cover(g,{x:0,z:.967,w:4.574,d:1.81,y:3.837,rise:.843,e:.374,pigment:0x665958,timber:0x684536,small:true,gutter:false})
   plaque(g,'研究生招生办公室',0,3.254,1.793,2.936,.415,0x574038)
   lamp(ctx,g,0,3.005,1.37,.291)
 })
}
function eastern(ctx,plants){
 const g=shop(ctx,buildings[182]),t=east,h=4.491,low=4.011
 shell(g,0,2.617,23.828,18.496,h)
 shell(g,2.023,-9.49,19.791,5.681,low)
 const extent=(x,z,a,w,height,bays=[],pipes=[],ivy=[],ground=[])=>wall(g,t,plants,{x,z,a,w,h:height,bays,pipes,ivy,ground})
 extent(-11.918,2.617,Q,18.499,h,[
   [-7.347,1.681],[-4.068,1.754],[-.912,1.568],[2.68,2.276,'main',.569,2.851],[6.783,1.811]
 ],[-8.671,8.474],[[-5.614,1.341],[-2.573,.92],[7.977,.69]],[[-9.093,.539,.617],[5.771,8.713,.751]])
 extent(0,11.863,0,23.833,h,[
   [-9.975,1.893],[-6.074,2.028],[-2.061,2.135],[2.047,2.143],[6.044,2.027],[9.951,1.867]
 ],[-11.329,0,11.41],[[-7.878,1.074],[3.967,.641],[7.471,1.216]],[[-11.222,-3.46,.726],[4.536,11.335,.661]])
 extent(11.918,2.617,-Q,18.499,h,[
   [-6.499,1.83,'door',.566,2.673],[-3.098,1.571],[.228,1.82],[3.843,1.796],[7.36,1.614]
 ],[-8.539,5.437],[[-4.733,1.264],[1.986,.847]],[[.02,8.726,.61],[-4.863,-2.816,.42]])
 extent(-9.896,-6.632,PI,4.051,h,[[0,1.671]],[-1.42])
 extent(2.026,-6.631,PI,19.792,h,[],[],[],[])
 extent(11.917,-9.479,-Q,5.698,low,[[-1.155,1.456],[1.128,1.453]],[],[[2.208,.939]],[[.077,2.124,.81]])
 extent(2.025,-12.328,PI,19.791,low,[
   [-7.947,1.616],[-4.011,1.769],[.067,1.81],[4.023,1.738],[7.915,1.647]
 ],[-8.996,9.116],[[-6.072,.911],[-2.116,1.283],[5.309,.696]],[[-9.696,-3.774,.62],[-2.706,9.409,.871]])
 extent(-7.863,-9.481,Q,5.698,low,[[.057,1.703]],[2.078],[[-1.886,.982]],[[-1.675,1.82,.73]])
 cover(g,{x:0,z:2.617,w:23.834,d:18.497,y:h,rise:2.956,e:.458,pigment:0x857875,timber:0x6e4938})
 cover(g,{x:2.028,z:-9.397,w:19.79,d:5.86,y:low,rise:1.633,e:.431,pigment:0x796f67,timber:0x76503b})
 easternDoor(ctx,g,plants)
 shelter(ctx,g,t,11.917,9.116,-Q,2.778,plants)
 g.frame(-11.91,.331,Q,()=>board(g,0,1.59,.088,1.338,.819))
 g.emit()
}
export function offices(ctx,plants){
  western(ctx,plants)
  eastern(ctx,plants)
}
