// The assembly court. Each of the six bays steps a little further south
// as the red roofs approach the western garden. Opposite is a flat
// teaching block with a lantern skylight running its entire length.
import {
  tile,base,plate,paving,box,post,PI,Q,TAU,BOTH,F,level,row,bead,segment,line,dot,flatRoof,
  gable,lamp,vary,pick,sin,cos,abs,STONE,WOOD,IRON,DARK,brick,boundary,gardenAt,tree,settee,
  bikeStop
} from './westfieldKit.js'
import {
  schoolLot,classDoor,casement,chrome,slate,granite,ivory,stucco,oxide,lead,clay,charcoal,cordovan,
  brass,top,H,floorY,railing,ventCap,courses,rooms,nameBrick,perimeter
} from './westfieldPrimaryKit.js'
import {primary} from './westfieldPrimary.js'
import {stairs,plaza,granite as plinth} from './westfieldModern.js'
import {notice} from './westfieldPractice.js'
import {waste,hedge} from './westfieldYard.js'
import {dial} from './westfieldClock.js'

const slateRoof=0x988b82,ash=0x999288,cap=0xb7b9ae,coping=0xb3a999,clinker=0xa16d55,corn=0xd0aa48
const red=0xb65543,soil=0x705b48,honey=0xe7b65c
const bronze=0x724d39,green=0x617957,copper=0x9d5c3f

const bluegrey=0x556f74
const dark=0x4c3e3d,trim=0x689769

const starts=[
   [-82.313,-74.687,128.371,141.138],[-74.687,-66.798,128.418,141.108],
   [-66.798,-58.337,126.691,141.096],[-58.337,-50.534,123.896,137.155],
   [-50.534,-42.198,121.589,134.465],[-42.198,-33.832,119.767,131.068]
]
function roofUnit(ctx,g,w,d,index){
   const h=7.343,rise=2.311,ledge=2.268
   const R=w/2
   // Local +z faces the open court. Dark boarding sits well behind
   // the line of the open gable, giving the peak real depth.
   box(g,0,.096,-ledge*.5,w-.023,h-.092,d-ledge,clay,brick)
   g.frame(.0,.0,Q,()=>{
      gable(g,0,h,.0,d+1.226,w-.043,rise,vary(g,red,.043),
         {header:dark,over:.611,facing:trim,trim:.231})
   })
   for(const s of BOTH){
      g.frame(.0,d*.5*s,s>0?0:PI,()=>{
         const z=s>0?-ledge:-.017
         g.tri([-R,h,z],[.0,h+rise,z],[R,h,z],dark,WOOD)
         if(s>0){
            post(g,-R+.107,.12,-.196,.287,h-.092,.427,stucco,STONE)
            post(g,R-.107,.12,-.196,.283,h-.092,.427,stucco,STONE)
            for(const y of [floorY,3.843])box(g,.0,y-.224,-1.087,w,.238,2.276,ivory)
            box(g,.0,3.607,-.138,w,.258,.342,stucco)
            const u=index%2?1.966:-1.971
            box(g,u,3.771,-.256,3.843,3.659,.374,ivory)
            box(g,u,3.775,-1.216,3.827,.174,2.346,stucco)
            for(const y of [floorY,3.843]){
               classDoor(ctx,g,1.772,y,z+.013,y<1?green:oxide)
               casement(ctx,g,-1.699,y+.826,z+.009,2)
            }
            box(g,.0,h-.317,-.153,w,.344,.363,stucco)
            railing(g,.0,3.843,-.258,w-.234,cordovan)
            lamp(ctx,g,-1.822,3.36,-.99,.39)
            if(index>1){
               post(g,u*1.381,.127,-.446,.337,3.431,.313,stucco,STONE)
               box(g,u,1.031,-.167,3.593,2.364,.183,pick(g.rand,[0x7fa988,0x80a47d,0x81ad97,0x566f68]))
               level(g,105,()=>row(8,.368,(x,i)=>{
                  const y=1.893+.287*sin(i*.931)
                  dot(g,u+x,y,.0,.145,pick(g.rand,[corn,red,green,0x428893]),6,STONE)
                  F(g,u+x,y-.318,.023,.028,.331,green,STONE)
               }))
            }
            level(g,146,()=>{
               for(const t of BOTH){
                  line(g,t*(R-.196),h,.0,h+rise-.123,.454,.176,.263,ivory,STONE)
                  for(let i=0;i<6;i++){
                     const x=(i+.374)*(R-.377)/6,y=(1-x/R)*rise
                     F(g,x*t,h,z+.033,.076,y-.067,0x765443,WOOD)
                  }
               }
            })
         }else{
            rooms(ctx,g,w,2,{style:2,count:2,coolers:index%2===1?1:0,pipes:true})
            courses(g,w,2,{roof:false})
            box(g,0,h-.367,.041,w,.356,.203,ivory)
         }
      })
      const next=starts[index-s]
      g.frame(s*R,.0,-s*Q,()=>{
         const L=d-ledge
         F(g,-s*ledge/2,.143,.0,L,h-.139,clay,brick)
         for(const y of [.177,3.683,h-.289])bead(g,-s*ledge/2,y,.117,L+.071,.291,.153,ivory)
         if(!next&&index===5){
            nameBrick(g,'启程楼',L*.5,5.434,.048,.413)
            for(const j of [0,1])casement(ctx,g,-2.568,1.172+H*j,.071,2)
            railing(g,-(d-ledge)/2,top(1),.019,ledge-.122)
         }
      })
   }
}
function start(ctx){
   const g=tile(ctx,primary,'Qicheng'),f=base(ctx,primary,'Qicheng paths')
   for(const what of ['skipTree','skipGrass'])boundary(ctx,primary,-85.39,120.211,-33.41,143.752,what)
   for(const [i,[u,v,n,s]] of starts.entries()){
      g.frame((u+v)/2,(n+s)/2,PI,()=>roofUnit(ctx,g,v-u,s-n,i))
   }
   box(g,-82.793,.143,131.622,4.611,7.052,14.261,clay,brick)
   box(g,-82.793,7.127,131.622,4.832,.347,14.489,ivory)
   flatRoof(g,-82.793,7.482,131.622,4.577,14.348,slateRoof)
   g.frame(-85.108,131.624,Q,()=>{
      courses(g,14.376,2,{roof:false})
      rooms(ctx,g,14.359,2,{door:1,count:4})
   })
   g.frame(-82.617,124.494,PI,()=>{
      classDoor(ctx,g,.0,.172,.047)
      casement(ctx,g,.0,4.759,.043,1)
      nameBrick(g,'启程楼',-1.635,5.163,.034)
   })
   plaza(f,-62.997,141.613,46.227,2.667,0xbbad94,.117,1.491)
   plaza(f,-49.483,136.696,15.832,7.844,0xad9b8a,.119,1.733)
   for(const [x,z] of [[-71.832,126.819],[-63.827,125.371],[-52.839,122.337],[-43.836,119.617]]){
      tree(ctx,g,x,z,8.841+g.rand()*3.34,x< -60?'plane':'scholar')
      gardenAt(ctx,g,x+.328,z,1.017,5,.162)
   }
   for(const x of [-78.631,-67.219,-54.646,-45.473]){
      tree(ctx,g,x,144.277,9.166+g.rand()*3.729,'scholar')
      gardenAt(ctx,g,x+.476,144.767,1.259,6)
   }
   bikeStop(ctx,g,-53.771,139.117,9,.0,.148)
   hedge(ctx,g,-79.359,126.769,-74.631,126.874,.793,.872,.133)
   g.emit();f.emit()
}

function schoolClock(ctx,g){
   // A suspended dial in the glazed east gable.
   const y=10.117
   box(g,.0,y+.362,.0,.089,1.149,.097,lead,IRON)
   dot(g,.0,y,.139,.913,lead,26,IRON)
   dot(g,.0,y,.159,.828,ivory,27,STONE)
   level(g,146,()=>{
      for(let j=0;j<12;j++){
         const a=j*PI/6
         line(g,sin(a)*.594,y+cos(a)*.594,sin(a)*.781,y+cos(a)*.781,.184,.074,.037,oxide,IRON)
      }
      dial(ctx,g,y)
      dot(g,.0,y,.251,.111,brass,8,IRON)
   })
}
function skylight(ctx,g){
   const L=44.165,D=8.848,X=-.748,Z=-2.334,h=8.688,H=11.477
   const edge=0x43685d,sea=0x659399
   for(const s of BOTH)g.frame(X,Z,s>0?0:PI,()=>{
      const V=D/2
      const p=(x,t)=>[x,h+t*(H-h),V*(1-t)]
      F(g,.0,7.186,V,L,h-7.185,bluegrey,DARK)
      const N=25,depth=L/N
      row(N,depth,(x,i)=>{
         g.quad(p(x-depth/2,0),p(x+depth/2,0),p(x+depth/2,1),p(x-depth/2,1),vary(g,sea,.103),DARK)
      })
      row(N+1,depth,x=>{
         segment(g,p(x,0),p(x,1),.112,edge)
         level(g,184,()=>post(g,x,7.334,V,.104,h-7.322,.141,green))
      })
      for(const t of [0,.334,.668,1])segment(g,p(-L/2,t),p(L/2,t),.143,edge)
      g.frame(L/2,.0,-Q,()=>{
         g.tri([-V,h,.0],[V,h,.0],[.0,H,.0],0x396050,DARK)
         F(g,.0,7.227,.0,D,h-7.211,0x345c58,DARK)
         level(g,146,()=>{
            for(const s of BOTH)for(let j=0;j<5;j++){
               line(g,V*s,h-j*.52,.0,H-j*.52,.034,.091,.137,edge,IRON)
            }
            row(7,D/8,u=>F(g,u,7.677,.039,.087,H-7.734-abs(u)*(H-h)/V,edge,IRON))
         })
         if(s>0)schoolClock(ctx,g)
      })
   })
}
// A few raised motifs, in the same warm alloy, break up the large
// copper relief. The title and the wheel survive moderate zooms.
function relief(g){
   const Y=1.251,W=14.873,H=3.611,peat=0x80513c,ochre=0xb17c5a,lip=0xa06b51
   F(g,.0,Y,.0,W,H,peat,IRON)
   for(const s of BOTH)post(g,s*W/2,Y,.041,.143,H,.165,dark)
   for(const y of [Y,Y+H])box(g,.0,y,.047,W+.171,.129,.172,bronze,IRON)
   level(g,184,()=>{
      row(25,W/25,(x,i)=>{
         const c=vary(g,0x926044,.158)
         F(g,x,Y+.082,.066,W/25-.034,H-.109,c,IRON)
         row(6,.543,(u,j)=>{
            if(g.rand()<.269)return
            const w=.196+.339*g.rand()
            F(g,x,Y+1.748+u,.082,w,.031+g.rand()*.131,vary(g,lip,.114),IRON)
         })
      })
      for(const s of BOTH)row(9,.398,(x,i)=>{
         const h=.436+g.rand()*1.272
         const X=s*4.329+x
         bead(g,X,Y+.097,.123,.242,h,.101,lip,IRON)
         F(g,X,Y+h+.155,.139,.367,.133,ochre,IRON)
      })
      for(const u of [-5.694,-2.572,2.946]){
         const y=Y+2.072+.31*sin(u)
         for(let i=0;i<3;i++){
            const d=.843-.157*i
            const y0=y+.181*i
            for(const t of BOTH)line(g,u+t*d,y0,u,y0+.181,.133,.107,.043,ochre,IRON)
         }
      }
      g.sign('自然生命',-6.684,Y+2.671,.211,1.103,.327,honey)
      g.sign('文明发展',6.548,Y+2.672,.211,1.103,.327,honey)
   })
   box(g,.0,Y+H+.133,.017,W+.247,.813,.151,0x473a3d,IRON)
   box(g,.0,Y+H+.972,.0,W+.344,.132,.268,chrome,IRON)
   g.sign('立 人 为 本     成 志 于 学',.0,Y+H+.546,.136,9.671,.543,0xe8583b)
}
function platform(ctx,g){
   // The relief wall sits in front of the smaller clock opening.
   // Stairs run up the sides to a walkable terrace under the skylight.
   const W=15.247,top=5.883,depth=3.376
   box(g,.0,1.141,-.068,W,4.712,.784,charcoal,brick)
   g.frame(.0,.33,.0,()=>relief(g))
   plinth(g,.0,.134,1.177,W+1.119,.994,2.355,ash,1.614,.517)
   box(g,.0,1.107,1.14,W+1.286,.114,2.547,cap)
   box(g,.0,1.221,.693,W+.629,.083,1.407,granite)
   for(const s of BOTH){
      const x=s*(W/2+1.333)
      stairs(g,x,-2.736,2.737,3.912,6.331,.139,cap,false,22)
      for(const d of BOTH){
         const X=x+1.277*d
         lineRail(g,X,-2.778,3.884,6.377)
      }
      for(const j of [0,1]){
         const U=s*(7.317+j*.689)
         g.cyl(U,.815,1.041,.243,.271,.577,copper,8,STONE)
         gardenAt(ctx,g,U,1.076,.568,5,1.338)
      }
   }
   lamp(ctx,g,0,5.878,.978,.532)
}
function lineRail(g,x,z,Y,d){
   g.frame(x,z,Q,()=>{
      line(g,0,Y+.174,d,.387,.0,.49,.262,ivory,STONE)
      line(g,0,Y+.719,d,.936,.0,.111,.141,cordovan,IRON)
      level(g,146,()=>row(6,d/6,u=>{
         const v=u+d/2
         post(g,v,Y+.272-v*(Y-.212)/d,.0,.097,.487,.091,oxide,IRON)
      }))
   })
}
function history(ctx){
   const {b,g,f,emit}=schoolLot(ctx,190,'Xiuyuan')
   const Y=top(2),P=b.rings[0].map(([x,z])=>[x>19?18.186:x,z])
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-23.27,-13.914,23.937,13.741,what)
   g.cap([P],Y,0xada89b,STONE)
   perimeter(g,P,(j,W)=>{
      F(g,.0,.092,.0,W,Y-.091,clay,brick)
      courses(g,W,2)
      if(j===4){
         for(const s of BOTH){
            const x=s*6.841
            box(g,x,4.118,.063,5.937,3.731,.584,0x899091)
            row(4,1.023,u=>{
               for(const y of [5.923,6.815])F(g,x+u,y,.388,.243,.244,slate,STONE)
            })
            classDoor(ctx,g,x,.197,.079)
            box(g,x,7.782,.067,6.202,.55,.627,stucco)
         }
         F(g,.0,3.831,.1,7.613,4.344,0x344f4b,DARK)
         box(g,.0,3.685,1.386,W-.138,.341,2.851,ivory)
         box(g,.0,3.966,2.681,15.127,1.793,.317,clay,brick)
         railing(g,.0,5.744,2.797,15.091)
         for(const s of BOTH)g.frame(s*(W/2-.217),1.167,-s*Q,()=>railing(g,.0,4.014,.0,2.874))
         g.frame(.0,5.31,.0,()=>platform(ctx,g))
      }else if(j===0||j===1||j===7)rooms(ctx,g,W,2,{style:2,pitch:4.341,coolers:j===1?3:0,door:j===0?1:-1})
      else if(j===6){
         rooms(ctx,g,W,1,{style:1,count:1})
         classDoor(ctx,g,.0,top(1),.041)
      }else if(j===3)rooms(ctx,g,W,2,{style:1,pitch:3.966})
   })
   skylight(ctx,g)
   for(const x of [-18.381,-9.994,3.573,11.846]){
      ventCap(ctx,g,x,-10.139,Y)
      ventCap(ctx,g,x,6.489,Y)
   }
   for(const z of [-11.136,-5.274,7.724,11.297]){
      gardenAt(ctx,g,-23.674,z,1.219,5)
      tree(ctx,g,-24.463,z+.461,10.477+g.rand()*3.763,'plane')
   }
   emit()
}

export function primarySquare(ctx){
   start(ctx)
   history(ctx)
   assembly(ctx)
}

function solarPost(g){
   const white=0xd4d7c8
   post(g,.0,.0,.0,.079,4.567,.089,white)
   box(g,.0,.0,.0,.172,.346,.183,granite)
   box(g,.0,3.412,.389,.083,.09,.823,white,IRON)
   box(g,.0,3.453,.827,.216,.121,.391,white,IRON)
   box(g,.0,3.414,.819,.201,.053,.369,0xffe0ad,6)
   segment(g,[0,4.511,.0],[.0,4.823,.254],.077,chrome)
   g.quad([-.511,4.947,-.157],[.502,4.947,-.157],[.505,4.554,.692],[-.511,4.554,.692],0x556b7d,DARK)
   level(g,146,()=>{
      row(4,.32,x=>segment(g,[x,4.949,-.176],[x,4.568,.691],.037,chrome))
      for(const [y,z] of [[4.95,-.161],[4.559,.691]])box(g,.0,y,z,1.02,.052,.051,chrome,IRON)
   })
}
function treeSeat(ctx,g,x,z,h){
   g.cyl(x,.131,z,1.419,1.421,.614,granite,18,STONE)
   g.cyl(x,.693,z,1.678,1.688,.159,coping,18,STONE)
   g.cyl(x,.833,z,1.226,1.209,.045,soil,15,STONE)
   level(g,146,()=>row(16,1,(u,i)=>{
      const a=i*TAU/16
      post(g,x+1.449*cos(a),.312,z+1.449*sin(a),.083,.459,.088,slate)
   }))
   gardenAt(ctx,g,x-.35,z+.197,.682,0,.881)
   tree(ctx,g,x,z,h,'plane',0,.847)
}
function assembly(ctx){
   const g=tile(ctx,primary,'assembly garden'),f=base(ctx,primary,'assembly ground')
   for(const what of ['skipTree','skipGrass']){
      boundary(ctx,primary,-82.806,77.116,-12.937,125.348,what)
      boundary(ctx,primary,-13.446,58.637,44.339,115.673,what)
   }
   // A maze of narrow footways crosses the actual assembly court.
   // Keep the vehicular strip on the east and sink the little paths in
   // the larger field of paving on the west.
   const C=0x988f82
   const corners=[[-69.965,84.457],[-31.424,85.412],[-29.911,86.445],[-13.459,86.981],
      [-13.683,114.722],[-32.707,116.337],[-32.924,119.836],[-42.313,119.639],[-42.226,121.287],
      [-51.306,121.276],[-51.211,123.602],[-58.514,123.701],[-58.45,126.283],[-68.416,126.241]]
   f.cap([corners],.136,0xa49782,paving)
   plaza(f,-40.948,100.394,53.771,28.727,C,.14,1.953)
   plaza(f,-51.382,83.871,24.968,9.331,0xada08c,.134,1.681)
   plaza(f,-36.096,85.429,19.373,3.503,0xa89a83,.131,2.162)
   plaza(f,-41.536,117.142,17.972,4.897,0xa2978a,.137,1.749)
   // Red lines divide the square into four-metre stations. The open
   // centre of each small diamond is still visible from the tree seats.
   const pitch=4.421,N=10,M=6,X=-44.046,Z=101.048
   row(N+1,pitch,x=>plate(f,x,Z,.184,M*pitch+.163,clinker,paving,.151),X)
   row(M+1,pitch,z=>plate(f,X,z,N*pitch+.164,.177,clinker,paving,.152),Z)
   level(f,184,()=>row(N,pitch,x=>row(M,pitch,z=>{
      plate(f,x,z,.823,.823,clinker,paving,.154)
      plate(f,x,z,.432,.432,C,paving,.159)
   },Z),X))
   for(const [x,z,h] of [[-56.171,83.455,13.962],[-42.638,83.757,12.531],[-21.997,86.397,11.162]]){
      treeSeat(ctx,g,x,z,h)
   }
   for(const [x,z] of [[-69.962,88.323],[-67.271,120.252],[-45.724,115.788],[-17.441,88.713]]){
      gardenAt(ctx,g,x,z,1.383,6,.144)
   }
   for(const x of [-60.37,-45.183,-22.181])for(const s of BOTH){
      const z=Z+13.956*s
      ctx.repeat('school court lamp',solarPost,g,x,.137,z,s>0?PI:0)
      lamp(ctx,g,x,3.542,z-.861*s,.371)
   }
   waste(ctx,g,-39.471,89.194,.0,.131)
   notice(ctx,g,-65.966,83.061,.0,.142)
   notice(ctx,g,-46.613,118.764,-2.876,.141)
   settee(ctx,g,-61.74,83.081,.0,.141)
   hedge(ctx,g,-74.451,82.774,-68.729,83.887,.586,.776)
   // A second paved court connects the tables to the hall and the
   // covered passage. The path passes behind the sculpture.
   plaza(f,10.391,79.948,21.411,10.132,0xa79a87,.124,1.797)
   plaza(f,9.561,95.337,20.427,25.214,0xa79a87,.118,1.796)
   plaza(f,22.693,110.159,42.691,7.937,0xada190,.114,1.998)
   plaza(f,-5.586,74.775,5.258,15.926,0xa19482,.121,2.133)
   for(const x of [4.794,15.173,27.367,34.712]){
      const z=x>22?112.16:107.169
      tree(ctx,g,x,z,8.133+g.rand()*2.176,'scholar')
      gardenAt(ctx,g,x-.443,z,.927,5,.137)
      if(x<20)settee(ctx,g,x+1.842,z-.397,PI,.139)
   }
   // Privet, the row of parking bays and the older trees at the
   // teachers' entrance.
   hedge(ctx,g,2.214,55.643,25.438,55.281,.886,1.392,.113)
   plate(f,8.341,54.513,40.477,6.316,0x938673,paving,.134)
   bikeStop(ctx,g,18.337,53.944,14,PI,.144)
   bikeStop(ctx,g,-2.117,54.036,11,PI,.146)
   gardenAt(ctx,g,-8.373,58.386,1.633,6,.108)
   gardenAt(ctx,g,-7.671,63.683,1.518,5,.105)
   g.emit();f.emit()
}
