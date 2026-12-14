import {
   F,bead,box,post,plumbing,level,row,trim,band,brick,WOOD,IRON,STONE,PI,Q,BOTH,abs,round,vary,
   blend,tint,buff,hip,ridge,verge,thicket,edgeFlowers,beacon,bulletin,litter,pot,tree,stand,
   seat,pad,canopy,apron,fitness
} from './southernKit.js'
import {wallLamp,stove,tag,board,faces} from './southernBrick.js'
import {stretch,air,lineRack} from './southernLane.js'
import {column,unit,revealBands} from './southernPanels.js'
import {backyard} from './residencesGarden.js'

// The original 1952 drawing F1952-11-011 shows the two end blocks stepped
// down by one floor, and parallel open galleries to the shared refectory.
// The central building belongs to a separate, later-generation parcel.
const brickPale=0xb59175,cream=0xd9c7aa,umber=0x8d7058,seal=0x42595b,white=0xefe0be,
   base=.519,step=3.36,ashlar=0xab9b86,oakDark=0x684736
function stair(ctx,g,b,W,p,door=true){
   const tongue=door?.431:.293
   g.frame(0,tongue,0,()=>{
      for(const s of BOTH){
         g.frame(s*W*.5,-tongue*.5,-s*Q,()=>F(g,0,0,.0,tongue,b.H,b.wall,brick))
         post(g,s*(W*.5-.132),.046,.051,.264,b.H-.237,.224,b.trim,STONE)
      }
      if(!door){
         const width=W/2
         row(2,width,x=>column(ctx,g,b,x,width,5,{c:tint(b.wall,1.03),af:.14,painted:.42,garden:true,sill:.817}))
         F(g,0,0,.009,W,b.base,umber,STONE)
         level(g,184,()=>post(g,0,b.base,.047,.131,b.H-b.base,.168,b.trim,STONE))
      }else{
         column(ctx,g,b,0,W,5,{first:1,start:b.base+b.step-.517,bottom:0,end:b.H,c:blend(b.trim,b.wall,.446),
            af:0,open:0,painted:1,blind:0,prob:.2,sill:.509})
         unit(ctx,g,1,p)
         level(g,146,()=>{
            for(const s of BOTH)F(g,s*.342,3.52,.043,.062,b.H-3.993,tint(b.trim,.762),IRON)
         })
      }
      level(g,184,()=>{
         for(let j=1;j<b.floors;j++)bead(g,0,b.base+b.step*j-.127,.17,W+.173,.186,.272,tint(b.trim,1.045))
         bead(g,0,b.H-.571,.189,W+.152,.25,.213,b.trim)
      })
   })
}
function stringCourse(g,W,b,plaster=false){
   const c=b.trim,H=b.H
   revealBands(g,b,W,{weathered:!plaster})
   band(g,0,0,W+.441,[[H-.472,.026],[H-.348,.154],[H-.219,.154],[H-.157,.341],[H,.411]],c,STONE,.071)
   if(plaster)level(g,184,()=>{
      for(let i=1;i<b.floors;i++){
         const y=b.base+b.step*i
         bead(g,0,y-.187,.118,W,.117,.146,tint(c,.925))
         F(g,0,y-.223,.057,W,.043,0x826e5e,STONE)
      }
   })
   level(g,105,()=>{
      const n=round(W/.649)
      row(n,W/n,u=>bead(g,u,H-.441,.237,.123,.168,.241,vary(g,c,.072)))
   })
}
function section(ctx,g,b,W,low,inner){
   const D=b.d,H=b.H
   for(const s of BOTH)g.frame(0,s*D/2,s<0?PI:0,()=>{
      const n=low?1:3,cell=W/n
      row(n,cell,(x,j)=>g.frame(x,0,0,()=>{
         const door=!low&&s>0&&j<2
         const W0=door?3.297:0
         if(door)stair(ctx,g,b,W0,j+1,true)
         const N=low?5:4,width=(cell-W0)/N
         row(N,width,(u,k)=>{
            const X=u+(u<0?-1:1)*W0*.5
            column(ctx,g,b,X,width,s>0?5:8,{sill:s>0?.868:.948,af:s>0?.183:.123,painted:.775,open:.088,garden:s>0})
         })
         if(j<n-1){
            post(g,cell*.5,.213,.093,.276,H-.443,.243,blend(b.wall,b.trim,.59),STONE)
            plumbing(g,cell*.5-.249,.117,.181,H-.347)
         }
      }))
      stringCourse(g,W,b,true)
      for(const u of BOTH)level(g,146,()=>post(g,u*(W*.5-.188),.191,.067,.318,H-.714,.154,tint(b.trim,.954),STONE))
   })
   for(const s of BOTH){
      if(low&&s===inner)continue
      g.frame(s*W/2,0,-s*Q,()=>{
         const widths=D/(low?2:3)
         if(low)row(2,widths,x=>column(ctx,g,b,x,widths,1,{side:true,af:.133,painted:.728}))
         else{
            for(const p of BOTH)column(ctx,g,b,p*widths,widths,5,{side:true,af:.0,painted:1})
            F(g,0,base,0,widths,H-base,b.wall,brick)
         }
         stringCourse(g,D,b,true)
         if(s===inner)tag(g,1.65,4.531,.061,b.name,2.032,.858,0x3d6871)
      })
   }
   const mass=tint(b.wall,.813)
   box(g,0,.022,0,W,.51,D,0x9f8c72)
   g.flat(0,H+.018,0,W+.618,D+.681,0x777568,0,9)
   // Plain parapet with a return brick and visible ventilation stack.
   for(const s of BOTH){
      box(g,0,H,s*(D*.5-.085),W+.076,.476,.209,b.wall,brick)
      box(g,s*(W*.5-.074),H,0,.206,.476,D+.027,tint(b.wall,.96),brick)
      level(g,184,()=>{
         box(g,0,H+.457,s*(D*.5-.091),W+.182,.129,.348,b.trim)
         box(g,s*(W*.5-.083),H+.457,0,.361,.127,D+.097,b.trim)
      })
   }
   level(g,146,()=>{
      row(round(W/2.188),2.137,u=>g.flat(u,H+.041,.067,.072,D-.427,tint(mass,.827),0,IRON))
      g.flat(0,H+.047,-.038,W-.487,.179,0x9e8f7a,0,IRON)
   })
   const stacks=low?1:3
   row(stacks,W/stacks,u=>{
      const X=u-inner*(low?2.06:.878)
      box(g,X,H,-.663,1.662,1.187,.931,tint(b.wall,.874),brick)
      box(g,X,H+1.166,-.663,1.849,.162,1.122,0xb9a386)
      level(g,184,()=>row(3,.421,x=>g.flat(X+x,H+1.344,-.671,.327,.567,0x3a3331,0,IRON)))
   })
   if(!low){
      const X=inner*(W*.5-.275)
      box(g,X,.027,.25,1.313,H+2.721,1.343,tint(b.wall,.967),brick)
      box(g,X,H+2.736,.25,1.511,.166,1.548,b.trim)
      level(g,146,()=>{
         F(g,X,H+2.13,.948,.878,.527,0x755f46,WOOD)
         box(g,X,H+1.99,.25,1.395,.143,1.426,0xba9f7b)
         for(const s of BOTH)bead(g,X+s*.546,.244,.987,.071,H+1.611,.097,b.trim,STONE)
      })
   }
}
function firstApartments(ctx,g,site){
   const side=site.i===165?1:-1,wide=site.w*.724,short=site.w-wide
   const b={...site,base,step,floors:3,H:base+step*3,wall:site.i===165?0xb7916e:0xbe9c76,trim:0xe3ccaa,kind:brick}
   const X=side*short*.5,F=site.d*.5
   g.frame(X,0,0,()=>section(ctx,g,b,wide,false,side))
   g.frame(-side*wide*.5,0,0,()=>section(ctx,g,{...b,floors:2,H:base+step*2,wall:tint(b.wall,1.032)},short,true,side))
   pad(ctx,g,0,0,site.w+1.356,site.d+.926,0xaa9881,.113)
   pad(ctx,g,0,F+2.989,site.w+.322,2.423,0xb1997c,.114)
   const W=wide/3
   for(const u of [X-W,X]){
      pad(ctx,g,u,F+1.878,3.019,3.736,0xc5b39b,.128)
      pot(ctx,g,u+1.836,F+1.517,.142,.772,'rose')
      pot(ctx,g,u-1.797,F+1.361,.128,.66,'hosta')
   }
   ctx.thin(g,0,.441,site.w+3.041,site.d+5.646)
   for(const x of [X-W*1.337,X-W*.338,X+W*.367,-side*(site.w*.5-4.187)])verge(ctx,g,x,F+1.213,.076,.89,round(abs(x))%5,x>0)
   for(const x of [X+W,-side*(site.w*.5-9.233)]){
      pad(ctx,g,x,F+1.125,5.168,2.237,0xb29f86,.131)
      stand(ctx,g,x,F+1.143,.107,4,.232,.144,false)
   }
   stretch(ctx,g,-site.w*.5-1.804,-F-.661,site.w*.5+1.817,-F-.662,1.598,.102,0xaf9b87)
   const U=side*(site.w*.5-2.851)
   ctx.thin(g,U+side*5.359,F+4.461,9.393,8.248)
   tree(ctx,g,U-side*5.971,F+5.963,6.731,'apple')
   if(side<0)tree(ctx,g,-U,F+5.681,11.392,'scholar')
   thicket(ctx,g,[[side*6.633,-F-2.73,.722],[side*13.466,-F-2.721,1.184],[side*19.216,-F-2.844,.747]],0,1.293)
}
function links(ctx,g){
   // Local origin is the former refectory. Only draw the two connections,
   // leaving the central pavilion and both faces of its doors to its owner.
   for(const [side,left,right,z] of [[-1,-16.368,-9.082,-12.615],[1,10.122,16.464,-11.768]]){
      const W=right-left,D=2.294,H=3.218
      g.frame((left+right)/2,z,0,()=>{
         pad(ctx,g,0,0,W+.278,D+.227,0xc0ad93,.168)
         box(g,0,H,0,W+.119,.221,D+.357,buff,STONE)
         g.flat(0,H+.229,0,W+.05,D+.239,0x7b776c,0,9)
         for(const s of BOTH)g.frame(0,s*D*.5,s<0?PI:0,()=>{
            row(3,(W-1.076)*.5,x=>{
               post(g,x,.11,0,.234,H-.184,.252,0xd5c0a1,STONE)
               level(g,184,()=>{
                  box(g,x,.123,0,.382,.369,.394,0xa59279)
                  box(g,x,H-.196,0,.423,.211,.423,0xb6a085)
                  box(g,x,H-.183,0,1.057,.157,.343,0xb9a88c)
                  for(const p of BOTH)g.beam([x,H-.819,.0],[x+p*.713,H-.147,.0],.054,0x9a7756,4,WOOD)
               })
            })
            F(g,0,H-.144,.196,W,.164,0xb9916d,WOOD)
            level(g,146,()=>row(round(W/.288),.287,u=>bead(g,u,H-.216,.181,.089,.141,.311,0x835734,WOOD)))
         })
         wallLamp(ctx,g,.011,H-.357,.922,.27)
         stretch(ctx,g,0,1.094,0,6.071,2.752,.127)
      })
   }
}

// In the three southern rows the winter aerial shows the same long ridge,
// slightly offset north, and a broken chain of small flues on the dark plane.
const early=[
   // footprint, front wall, tiles, hip rise, visible stacks, secondary sill
   [94,0xb38566,0x7f7261,3.669,10,.814],
   [92,0xaf8363,0x766f64,3.493,11,.875],
   [95,0xb58a6e,0x776e60,3.793,9,.859],
   [96,0xae8369,0x7b7063,3.602,10,.774],
   [93,0xb38a70,0x7e7464,3.461,10,.823],
   [91,0xb68968,0x7e7364,3.339,9,.82]
]
function bays(ctx,g,b,W,s){
   const N=3,cell=W/N
   row(N,cell,(X,j)=>g.frame(X,0,0,()=>{
      const center=s>0?4.752:3.674
      const side=(cell-center)/2
      stair(ctx,g,b,center,j+1,s<0)
      for(const p of BOTH){
         const dx=side/2
         for(const k of [0,1]){
            const u=p*(center*.5+dx*(k+.5)),id=s<0?(k===0?1:9):(k===0?9:6)
            column(ctx,g,b,u,dx,id,{sill:b.sill+(s<0?.08:.0),af:s>0?.387:.236,painted:s<0?.444:.613,
               garden:s===1&&k===1,open:s>0?.093:.064})
         }
      }
      if(j===0||j===2){
         const u=(j===0?1:-1)*(cell*.5-.113)
         plumbing(g,u,.164,.174,b.H-.612,0x9e8972)
      }
      for(const p of BOTH)level(g,184,()=>{
         const u=p*(center*.5+.273)
         F(g,u,.564,.058,.168,b.H-.914,b.trim,STONE)
         F(g,u,.629,.079,.046,b.H-1.181,tint(b.wall,.931),brick)
      })
   }))
   stringCourse(g,W,b,false)
   F(g,0,b.base+b.step-.046,.068,W,.167,0xceac87,STONE)
}
function fourFloors(ctx,g,site,info){
   const [id,wall,tile,rise,stacks,sill]=info,W=site.w,D=site.d-.762,Z=D*.5
   const b={...site,base:.611,step:3.207,H:.611+4*3.207,floors:4,wall,kind:brick,trim:0xe3cbaa,sill}
   const H=b.H
   for(const s of BOTH){
      g.frame(0,s*Z,s<0?PI:0,()=>bays(ctx,g,b,W,s))
      g.frame(W*.5*s,0,-s*Q,()=>{
         const off=s*.68
         for(const [u,w] of [[(-D*.5+off-1.452)*.5,D*.5+off-1.452],[(D*.5+off+1.452)*.5,D*.5-off-1.452]])F(g,u,.0,.0,w,H,wall,brick)
         column(ctx,g,b,off,2.904,1,{side:true,af:.284,sill:1.072})
         stringCourse(g,D,b,false)
         tag(g,s*(D*.5-2.149),5.638,.082,b.name,2.082,.962,0x406570)
         for(const p of BOTH)post(g,p*(Z-.46),.338,.051,.369,H-.572,.117,tint(wall,1.112),brick)
         if((site.i+s)%4===1){
            const holes=[0,1,2,3].map(k=>[off,b.base+b.step*k+.912,1.666,1.927])
            ctx.ivy.cover(g,D,.622,10.367,holes,{depth:.116,amount:.748,grade:.818})
         }
      })
   }
   box(g,0,.04,0,W+.082,b.base-.034,D+.161,0xaa8e77,STONE)
   hip(g,0,H,0,W+1.211,D+1.574,W-D+1.113,0,rise,tile,{warm:false,round:.177})
   for(const s of BOTH)g.frame(0,s*(Z+.764),s<0?PI:0,()=>board(g,0,H-.218,0,W+1.174,.224,0x794933))
   row(stacks,(W-10.861)/stacks,(x,k)=>{
      const z=k%3===1?-4.119:-3.441
      const y=H+rise-rise*abs(z)/(Z+.778)
      stove(g,x,z,y-.249,.617,1.125,tint(wall,.987))
   })
   ctx.thin(g,0,.0,W+3.766,D+6.381)
   if(site.i===91||site.i===93)ctx.thin(g,0,Z+9.638,19.828,15.837)
   if(site.i===94)ctx.thin(g,.086,-Z-7.686,13.282,9.493)
   pad(ctx,g,0,0,W+1.674,D+1.184,0xb2a184,.102)
   pad(ctx,g,0,-Z-3.46,W+.418,2.827,0xb6a891,.11)
   const west=site.i===92||site.i===91||site.i===96
   row(3,W/3,(x,j)=>{
      pad(ctx,g,x,-Z-1.872,3.427,4.102,0xc1ad91,.126)
      if((site.i+j)%4!==1){
         pad(ctx,g,x-5.939,-Z-1.231,6.294,2.306,0xb2a490,.112)
         stand(ctx,g,x-5.879,-Z-1.331,PI+.018,4+j%2,.216,.127,false)
      }else g.frame(x-5.188,-Z,PI,()=>air(ctx,g,0,1.213,.015,.891))
      g.frame(x,-Z,PI,()=>{
         pot(ctx,g,-2.332,1.641,.126,.814,j?'salvia':'box')
         verge(ctx,g,-5.192,1.463,.191,.887,(site.i+j)%5,j===1)
      })
      const U=x-.106
      if((j+site.i)%3===1){
         backyard(ctx,g,U,Z+2.712,9.213,3.849,site.i%2?2:3)
      }else{
         thicket(ctx,g,[[U-8.342,Z+1.464,.735],[U-4.062,Z+1.61,1.214],[U+.814,Z+1.678,.916],
            [U+3.033,Z+1.294,1.485],[U+7.381,Z+1.639,.927]],(site.i+j)%4,1.381)
         edgeFlowers(ctx,g,[[U-5.314,Z+2.641,.74],[U+1.466,Z+2.832,1.098],[U+6.329,Z+2.476,.882]],(j+site.i)%6,.565)
         verge(ctx,g,U+2.455,Z+3.687,.327,1.061,j+1,true)
         if((site.i+j)%5===3)lineRack(ctx,g,U-3.184,Z+3.423,.041,.041)
      }
      if(j!==1||site.i===95||site.i===91){
         const u=x+(j===0?-1:1)*(1.357+g.rand()*3.478)
         tree(ctx,g,u,Z+6.236+(j%2)*.561,9.614+g.rand()*4.277,j===1?'ginkgo':'scholar')
      }
   })
   stretch(ctx,g,-W*.5-1.858,Z+5.549,W*.5+2.186,Z+5.492,1.927,.111,0xb6a186)
   if(site.i===92||site.i===94){
      const s=site.i===92?-1:1
      stretch(ctx,g,s*(W*.5+1.772),-Z-3.334,s*(W*.5+1.724),Z+5.722,2.337,.118)
   }
   if(site.i===95||site.i===96||site.i===93){
      const a=west?-1:1
      seat(ctx,g,a*(W*.232),Z+7.003,PI,.016)
      verge(ctx,g,a*(W*.293),Z+7.642,.241,.926,3)
   }
}
function saplings(ctx,g){
   // Non-orthogonal connections back to the street and flanking gardens.
   for(const [x,z,X,Z,w] of [
      [-84.185,-6.076,-15.884,-7.503,2.388],[15.718,-6.261,94.924,-6.929,2.487],
      [-76.978,-24.649,-76.662,-5.914,2.474],[76.535,-24.801,76.682,-6.643,2.493],
      [-19.326,-24.91,-19.714,-19.162,1.993],[20.032,-25.063,19.987,-18.189,1.998],
      [-84.223,4.471,-22.546,4.117,2.664],[23.272,2.632,95.953,2.447,2.758],
      [-84.678,28.823,-19.451,28.436,2.079],[22.416,27.262,94.466,27.124,2.172],
      [-84.848,40.316,-19.554,40.289,2.73],[23.292,40.141,95.084,40.114,2.73],
      [-85.212,65.137,-23.017,65.298,2.117],[23.182,65.127,94.668,65.427,2.126],
      [-85.618,76.442,-22.651,76.631,2.628],[21.484,77.488,94.719,77.682,2.592],
      [-81.347,99.995,-21.224,100.248,2.133],[19.444,101.351,94.146,101.309,2.176],
      [-20.554,3.782,-20.43,42.938,3.123],[22.422,-5.936,22.618,45.428,3.116],
      [-20.573,41.839,-19.756,102.74,3.451],[22.581,45.178,21.863,102.928,3.337],
      [-21.513,101.637,22.889,101.693,3.657],[-32.313,102.657,-32.759,110.951,2.328],
      [21.635,101.509,22.111,108.246,3.337],[-21.32,3.613,-21.292,-6.638,2.321],
      [-2.314,47.044,-1.826,101.439,2.794],[-19.792,65.373,21.801,65.609,2.186],
      [-20.344,77.189,21.675,77.562,2.146]
   ])stretch(ctx,g,x,z,X,Z,w,.106,0xb6a68e)
   for(const [x,z,h,k] of [
      [-82.446,10.844,12.684,'plane'],[-78.136,33.729,11.326,'scholar'],[-56.929,35.117,13.189,'plane'],
      [-46.588,35.893,11.529,'ginkgo'],[-35.896,33.412,7.985,'apple'],[-27.536,36.474,12.287,'plane'],
      [-15.871,48.441,14.226,'scholar'],[-15.134,61.851,11.747,'plane'],[-12.718,59.919,8.372,'ginkgo'],
      [11.328,74.407,10.973,'scholar'],[15.93,75.197,7.381,'apple'],[17.428,59.924,12.141,'plane'],
      [25.865,56.617,11.531,'scholar'],[41.761,35.122,10.827,'plane'],[47.184,33.915,13.744,'ginkgo'],
      [57.629,36.618,10.143,'scholar'],[66.641,33.782,9.672,'apple'],[76.019,37.414,13.331,'plane'],
      [-72.975,71.712,11.147,'scholar'],[-64.128,69.428,8.727,'apple'],[-55.777,73.741,12.432,'plane'],
      [-41.425,68.957,9.032,'apple'],[-27.096,73.318,13.225,'scholar'],[39.488,73.342,12.394,'plane'],
      [53.425,69.247,11.598,'scholar'],[71.617,71.372,13.336,'ginkgo'],[87.788,71.672,8.515,'apple'],
      [89.882,90.951,12.597,'plane'],[-74.967,-2.272,10.619,'scholar'],[-41.977,-2.174,9.615,'apple'],
      [30.744,-2.114,11.397,'ginkgo'],[46.216,-2.449,12.435,'plane'],[73.229,-1.911,9.937,'apple'],
      [-14.771,95.387,11.718,'scholar'],[7.137,83.331,11.346,'plane'],[12.881,97.231,8.823,'apple']
   ]){
      tree(ctx,g,x,z,h,k)
      if(g.rand()>.317)verge(ctx,g,x-.596,z+.64,.363,1.14+g.rand()*.353,round(abs(x))%6,h>10.46)
   }
   for(const [x,z,a] of [[26.861,18.384,Q],[-18.381,46.431,-Q],[-16.575,71.881,-Q],[13.404,74.721,PI],
      [49.231,37.671,.021],[-63.841,37.612,.047],[-53.271,73.426,.139],[55.632,75.198,.024]])seat(ctx,g,x,z,a,.047)
   for(const [x,z] of [[-23.77,4.921],[-23.731,37.833],[-22.567,69.218],[-17.085,99.115],
      [24.487,9.717],[25.314,42.751],[19.997,68.341],[24.651,96.042],[-63.215,32.771],[74.194,74.437]])beacon(ctx,g,x,z,.024,.96)
   for(const [x,z,X,Z] of [[27.478,34.112,41.639,34.134],[-77.736,36.821,-65.663,36.686],
      [32.72,70.36,51.283,71.678],[-53.972,69.372,-37.646,70.419],[-18.076,78.258,-17.674,93.446],
      [25.797,29.615,26.463,37.417],[25.758,65.888,25.719,73.575]]){
      thicket(ctx,g,[[x,z,.669],[(x+X)*.5,(z+Z)*.5,1.249],[X,Z,.792]],round(abs(z))%4,1.386)
   }
}
function lawn(ctx,g){
   // The source canopy is very dense. Cut two small sunny windows into it.
   ctx.thin(g,-.012,70.946,36.173,47.229)
   apron(ctx,g,6.988,58.418,12.661,9.668,true,.124)
   for(const [u,v,t] of [[3.236,54.798,1],[7.111,54.676,0],[10.918,54.719,2],[3.488,60.86,0]]){
      fitness(ctx,g,u,v,.071,.144,t)
   }
   seat(ctx,g,10.394,61.716,PI,.145)
   bulletin(ctx,g,15.872,54.738,Q)
   litter(ctx,g,14.388,60.345,-Q,.144)
   pad(ctx,g,-9.229,87.295,11.461,11.991,0xb6a790,.124)
   stand(ctx,g,-10.671,90.634,PI+.019,7,.316,.133)
   stand(ctx,g,-10.426,83.991,.021,8,.216,.132)
   stretch(ctx,g,-9.337,77.852,-9.498,82.103,2.884,.109)
   stretch(ctx,g,-9.57,92.367,-9.513,100.497,2.418,.114)
   stretch(ctx,g,-20.488,87.196,-2.164,87.198,2.872,.117)
   stretch(ctx,g,5.764,65.584,5.77,62.551,2.526,.119)
   thicket(ctx,g,[[1.414,51.338,.783],[8.775,51.617,1.281],[14.559,51.981,.712]],1,1.141)
   edgeFlowers(ctx,g,[[1.977,52.232,.712],[5.18,52.512,1.222],[11.44,52.451,.922]],3,.634)
   verge(ctx,g,15.983,62.699,.017,1.37,1,true)
   verge(ctx,g,-12.164,80.198,.162,.997,2,false)
   verge(ctx,g,-6.761,95.912,-.121,1.312,0,true)
   beacon(ctx,g,15.496,65.991,.031,.854)
   tree(ctx,g,16.787,50.776,9.374,'apple')
   tree(ctx,g,-5.711,51.298,11.218,'scholar')
   lineRack(ctx,g,-11.384,70.661,-.018,.02)
   pad(ctx,g,9.415,88.264,13.811,10.811,0xb8a990,.078)
   stretch(ctx,g,5.592,85.131,-1.682,86.673,1.888,.091)
   for(const s of BOTH){
      seat(ctx,g,8.523,88.22+4.369*s,s<0?0:PI,.102)
      verge(ctx,g,3.441,88.131+4.958*s,.374,1.391,s<0?2:0)
   }
}
export const earlyHeights={
   165:+(base+step*3+2.902).toFixed(2),166:+(base+step*3+2.902).toFixed(2),
   ...Object.fromEntries(early.map(([i,wall,tile,rise])=>[i,+(13.439+rise+.21).toFixed(2)]))
}
export function earlyHomes(ctx){
   ctx.draw(165,firstApartments)
   ctx.draw(166,firstApartments)
   for(const led of early)ctx.draw(led[0],(ctx,g,b)=>fourFloors(ctx,g,b,led))
   ctx.draw(164,links,'Dining walks')
   ctx.draw(164,saplings,'Plane trees')
   ctx.draw(164,lawn,'Plane trees')
}
