// International School. Local north is the long glazed frontage behind
// the green court. Its western stair hall rises past the teaching bays.
import {
  fields,plate,paving,tartan,box,post,PI,Q,TAU,BOTH,F,level,row,bead,segment,flatRoof,plumbing,
  local,lamp,vary,pick,sin,cos,STONE,WOOD,IRON,GLASS,DARK,brick,boundary,gardenAt,tree,settee,
  bikeStop,face,reveal,tint
} from './westfieldKit.js'
import {
  schoolLot,air,classDoor,steel,chrome,slate,granite,ivory,stucco,grey,lead,brass,railing,ventCap,
  hallSteps
} from './westfieldPrimaryKit.js'
import {stairs,slantRail,glassDoor,plaza} from './westfieldModern.js'
import {cast} from './westfieldBronze.js'
import {waste,hedge} from './westfieldYard.js'
import {fence} from './westfieldFence.js'
import {miniGoal,notice} from './westfieldPractice.js'
import {training,cones} from './westfieldPitch.js'

const red=0xbc4a3f,rust=0x924338,wine=0x8c433d,sepia=0x733c34
const cinder=0x493e41,char=0x4a5055,tileStone=0xbdb09c,chalk=0xf0e7d7
const purple=0x754f82,sea=0x335962,opal=0x5e8d90
const copper=0xad775c,plum=0x785263,walnut=0x935935
const azure=0x446d97,courtyard=0x548668,glass=0x57707c,pale=0x929e9f
const floorY=.813,story=3.749
const sideY=17.582,midY=16.118,eastY=16.851,lowY=11.952

// Model the cut-out lettering as solids. The letters hold up the
// front edge of a painted pergola, casting readable shadows both ways.
function letters(g){
   const glyphs={
     T:[1.282,[[0,2.678],[1,2.678],[1,2.312],[.637,2.312],[.637,.0],[.363,.0],[.363,2.312],[.0,2.312]]],
     H:[1.334,[[.0,.0],[.0,2.678],[.274,2.678],[.274,1.619],[.72,1.619],[.72,2.678],[1,2.678],[1,.0],[.72,.0],[.72,1.237],[.274,1.237],[.274,.0]]],
     I:[.352,[[0,0],[0,2.678],[1,2.678],[1,.0]]],
     S:[1.286,[[.0,.469],[.013,.758],[.262,.751],[.289,.429],[.417,.321],[.595,.353],[.711,.494],
       [.676,.884],[.294,1.233],[.107,1.449],[.011,1.737],[.014,2.267],[.166,2.537],[.351,2.653],[.641,2.678],
       [.849,2.562],[.958,2.337],[.981,1.962],[.712,1.947],[.671,2.191],[.569,2.291],[.394,2.282],
       [.297,2.126],[.314,1.851],[.507,1.682],[.831,1.352],[.97,1.083],[1,.671],[.936,.327],
       [.806,.137],[.627,.024],[.336,.011],[.12,.167]]],
     F:[1.204,[[0,0],[0,2.678],[1,2.678],[1,2.298],[.31,2.298],[.31,1.619],[.904,1.619],[.904,1.243],[.31,1.243],[.31,.0]]],
     A:[1.447,[[0,0],[.354,2.678],[.647,2.678],[1,0],[.741,.0],[.667,.547],[.331,.547],[.26,.0]],
       [[.375,.918],[.621,.918],[.5,1.879]]],
     M:[1.716,[[0,.0],[.0,2.678],[.216,2.678],[.501,1.238],[.779,2.678],[1,2.678],[1,.0],[.793,.0],
       [.793,1.537],[.555,.596],[.443,.596],[.209,1.536],[.209,.0]]],
     L:[1.152,[[0,.0],[0,2.678],[.317,2.678],[.317,.396],[1,.396],[1,.0]]],
     Y:[1.471,[[.0,2.678],[.287,2.678],[.503,1.727],[.708,2.678],[1,2.678],[.623,1.185],[.623,.0],[.373,.0],[.373,1.185]]]
   }
   const msg='THIS FAMILY',step=.186
   const width=t=>t===' '?.76:glyphs[t][0]
   const W=Array.from(msg).reduce((a,t)=>a+width(t)+step,.0)-step
   let X=-W/2
   const inks=[0x754987,0x814b8b,0x8b5597,0x93619c,0x8a5e99,0x835298,0x88549c,0x9659a1,0x9c61a0,0xa56caa,0xb281b9]
   level(g,267,()=>{
      for(const [i,t] of Array.from(msg).entries()){
         const w=width(t)
         if(t!==' '){
            const map=a=>a.map(([x,y])=>[x*w+X,y+.233])
            const ring=map(glyphs[t][1]),holes=t==='A'?[map(glyphs.A[2])]:[]
            const c=inks[i]
            face(g,ring,holes,1.419,c,STONE)
            face(g,ring,holes,1.137,c,STONE)
            for(const loop of [ring,...holes])reveal(g,loop,1.417,.279,tint(c,.859),STONE)
         }
         X+=w+step
      }
   })
   const L=W+.883
   box(g,.0,.133,.0,L,.128,3.513,0xc89d71,WOOD)
   box(g,.0,2.912,1.277,L,.258,.301,chalk)
   box(g,.0,2.912,-1.277,L,.258,.301,ivory)
   row(5,(L-.182)/4,x=>post(g,x,.232,-1.293,.149,2.746,.143,ivory,STONE))
   box(g,.0,.159,-1.279,L,.408,.823,walnut,WOOD)
   for(const x of [-5.451,-1.934,1.592,5.157])post(g,x,.237,1.274,.103,2.71,.127,ivory,STONE)
   level(g,184,()=>{
      row(16,(L-.129)/15,x=>box(g,x,2.954,.0,.129,.173,2.331,chalk))
      row(44,(L-.197)/43,x=>post(g,x,.491,-1.288,.106,2.463,.119,ivory,STONE))
      row(3,.114,t=>F(g,.0,t+.347,-.849,L,.036,sepia,WOOD))
      row(67,L/67,x=>g.flat(x,.269,.0,.018,3.513,walnut,0,WOOD))
   })
   for(const e of BOTH){
      post(g,e*(L/2-.078),.241,1.267,.144,2.712,.166,red,STONE)
      box(g,e*(L/2-.064),.164,1.114,.154,3.04,.819,rust,brick)
   }
}
function jambs(g){
   const h=2.274,w=5.439
   level(g,267,()=>{
      for(const s of BOTH)F(g,.0,s>0?h-.073:.0,.062,w,.078,cinder,IRON)
      F(g,.0,1.693,.064,w,.076,char,IRON)
      row(5,w/4,x=>F(g,x,.0,.066,.092,h,cinder,IRON))
   })
   level(g,146,()=>{
      row(3,w/4,x=>post(g,x,.0,.079,.062,h,.047,char))
      bead(g,.0,-.116,.094,w+.197,.139,.197,concrete)
      bead(g,.0,h,.138,w+.167,.112,.266,sepia)
      row(4,w/4,x=>F(g,x,1.702,.058,w/4-.056,.487,0x78888a,DARK))
   })
   level(g,84,()=>{
      for(const t of BOTH){
         F(g,w*.25*t,.019,.084,.079,h-.037,steel,IRON)
         F(g,w*.25*t-t*.088,.874,.078,.027,.191,brass,IRON)
         F(g,t*(w*.5-.154),.068,.056,.241,h-.124,marble,STONE)
      }
   })
}
const concrete=0xb1aa9e,marble=0xd1c6b1
function longWindow(ctx,g,x,y,z=.036,scale=1,dim=false){
   const c=pick(g.rand,[glass,sea,pale,grey,grey,opal])
   F(g,x,y,z,5.418*scale,2.264*scale,vary(g,c,.079),dim?DARK:GLASS)
   ctx.repeat('THIS long classroom window',jambs,g,x,y,z,.0,scale)
}
function tallWindow(g,x,y,z=.0,W=1.01,H=2.473){
   F(g,x,y,z+.041,W,H,cinder,IRON)
   F(g,x,y+.061,z+.057,W-.147,H-.122,vary(g,glass,.207),g.rand()<.517?DARK:GLASS)
   level(g,184,()=>{
      F(g,x,y+H*.767,z+.086,W,.073,char,IRON)
      bead(g,x,y-.062,z+.119,W+.093,.073,.194,red)
   })
}
function topEdge(g,W,y,c=stucco){
   box(g,.0,y-.277,-.084,W+.044,.368,.292,c)
   level(g,146,()=>{
      bead(g,.0,y-.333,.046,W+.062,.07,.117,sepia)
      bead(g,.0,y+.044,.063,W+.117,.077,.361,ivory)
   })
}
function glazed(g,x,y,z,w,h,n=5){
   F(g,x,y,z,w,h,sea,DARK)
   row(n,w/n,(u,i)=>{
      const X=x+u
      F(g,X,y+.076,z+.044,w/n-.089,h-.123,pick(g.rand,[glass,opal,sea]),i%3?DARK:GLASS)
      F(g,X,y+h-.916,z+.065,w/n-.076,.883,vary(g,pale,.079),DARK)
      level(g,184,()=>post(g,X-w/n/2,y,z+.078,.073,h,.092,char))
   })
   F(g,x,y+h-.979,z+.11,w,.089,char,IRON)
   F(g,x,y+.934,z+.087,w,.071,lead,IRON)
}

function placard(g){
   const X=3.274
   for(const [s,y,w,h] of [
      ['TSINGHUA',15.384,3.478,.442],['INTERNATIONAL',14.573,5.362,.423],
      ['SCHOOL',13.744,2.796,.426],['国   际   部',12.209,6.171,1.074]
   ]){
      level(g,267,()=>{
         g.sign(s,X+.068,y-.057,.044,w,h,0x582e30)
         g.sign(s,X,y,.061,w,h,chalk)
      })
   }
   const x=-3.776
   F(g,x,1.211,.019,.629,15.417,sepia,IRON)
   F(g,x,1.258,.035,.511,15.321,glass,DARK)
   level(g,184,()=>{
      row(21,.726,v=>{
         F(g,x,8.727+v,.061,.547,.698,vary(g,0x5f8399,.159),DARK)
      })
      for(const s of BOTH)post(g,x+s*.291,1.207,.073,.044,15.431,.067,char)
      // A single tipped-out top light in the tall staircase slit.
      g.quad([x-.259,15.131,.368],[x+.259,15.131,.368],[x+.259,15.873,.114],[x-.259,15.873,.114],sea,DARK)
      box(g,x,15.118,.36,.567,.048,.064,char,IRON)
      box(g,-1.277,sideY+.283,-.149,.482,.299,.327,char,IRON)
      F(g,-1.277,sideY+.343,.023,.429,.168,white,6)
      post(g,-1.277,sideY,-.149,.089,.33,.069,char)
   })
}
const white=0xece2d1
function entryWing(ctx,g){
   // Northwest corner. The glass wraps around the corner, with a
   // flight up from the playground and a ramp back toward the trees.
   const W=17.701,X=-22.263,h=sideY
   box(g,X,.087,13.713,W,h-.194,21.571,red,brick)
   flatRoof(g,X,h-.092,13.746,W-.264,21.289,0xd9d3be)
   g.frame(X,2.927,PI,()=>{
      topEdge(g,W,h)
      bead(g,.0,.113,.122,W,.61,.249,concrete)
      placard(g)
      glazed(g,5.673,.771,.149,6.336,3.431,5)
   })
   g.frame(-31.114,13.713,Q,()=>{
      const D=21.567
      topEdge(g,D,h)
      bead(g,.0,.093,.112,D,.604,.229,concrete)
      for(const u of [-9.364,-7.233,-5.177]){
         for(let j=1;j<4;j++)tallWindow(g,u,floorY+story*j+.791,.0,1.041,2.337)
      }
      for(let i=0;i<4;i++){
         const y=floorY+story*i
         for(const x of [-.434,3.651,7.662])longWindow(ctx,g,x,y+.947,.052,.668,i===0)
         if(i<3)air(ctx,g,1.692,y+.713,.153)
      }
      plumbing(g,9.893,.17,.187,h-.419)
   })
   // Foyer, west door, step lights and two stainless-steel rails.
   g.frame(-31.117,6.574,Q,()=>{
      glazed(g,.0,floorY,.154,7.298,3.379,6)
      glassDoor(g,-1.024,floorY,.293,2.755,2.393,2,sea)
      box(g,.0,.094,1.211,7.49,floorY-.094,2.436,concrete)
      bead(g,.0,4.167,.163,7.483,.083,.277,ink,IRON)
      for(const x of [-2.801,1.004,2.774])bead(g,x,.801,.247,.096,3.294,.171,ink,IRON)
      box(g,.0,floorY-.154,1.212,7.513,.164,2.511,marble)
      railing(g,.913,floorY,2.356,2.487,pale,.927)
      g.frame(-3.717,1.303,Q,()=>{
         stairs(g,.0,.081,2.558,floorY,1.506,.143,ivory,false,4)
      })
      stairs(g,-1.779,2.467,2.803,floorY,1.474,.119,tileStone,false,4)
      for(const s of BOTH){
         slantRail(g,-1.768+s*1.378,.138,2.441,floorY-.127,1.514,.931,.081,pale)
      }
      const W=1.677,x=2.831,z=2.446,L=7.431,y=.143
      const point=(s,q)=>[x+s*W/2,floorY-(floorY-y)*q,z+L*q]
      g.quad(point(1,0),point(1,1),point(-1,1),point(-1,0),granite,STONE)
      for(const s of BOTH){
         const A=point(s,0),T=point(s,1)
         g.tri(A,T,[A[0],y,z],concrete,STONE)
         slantRail(g,x+s*W/2,y,z,floorY-y,L,.914,.078,chrome)
      }
      lamp(ctx,g,-.847,3.308,.611,.588)
      lamp(ctx,g,2.241,2.953,.687,.321)
      notice(ctx,g,1.813,.314,.0,1.171)
   })
   // Service penthouse on the west end.
   g.frame(X,2.927+4.174,.0,()=>{
      box(g,.0,h-.061,.646,16.113,.346,8.107,granite)
      flatRoof(g,.0,h+.304,.646,16.231,8.222,0x918e82)
      ventCap(ctx,g,-4.391,-1.074,h+.317)
   })
   g.frame(X,24.497,.0,()=>{
      topEdge(g,W,h)
      southern(ctx,g,W,3,.886)
   })
}
function southern(ctx,g,W,n,scale=1){
   const pitch=W/n
   bead(g,.0,.108,.063,W,.664,.194,concrete)
   for(let j=0;j<4;j++){
      const y=floorY+j*story
      row(n,pitch,(x,i)=>{
         longWindow(ctx,g,x,y+.862,.064,scale,j===0&&i%2===0)
         if(i<n-1){
            if(j>0&&(i+j)%2===0)air(ctx,g,x+pitch/2,y+.862,.171)
            level(g,184,()=>F(g,x+pitch/2,y+.146,.066,.101,story-.072,sepia,STONE))
         }
      })
      level(g,184,()=>bead(g,.0,y+.696,.109,W,.138,.169,copper))
   }
   if(W>24)for(const e of BOTH)plumbing(g,e*(W/2-.374),.226,.267,midY-.646)
}
function middle(ctx,g){
   const x=2.365,w=31.554,Y=midY
   box(g,x,.109,13.883,w,Y-.218,21.218,rust,brick)
   flatRoof(g,x,Y-.076,13.885,w-.169,21.026,0xd4cdbc)
   for(const e of BOTH)g.frame(x,e<0?3.27:24.493,e<0?PI:.0,()=>{
      topEdge(g,w,Y)
      if(e>0){
         southern(ctx,g,w,5,.932)
         return
      }
      bead(g,.0,.103,.096,w,.63,.218,concrete)
      row(5,w/5,(u,i)=>{
         for(let j=0;j<4;j++){
            const y=floorY+j*story
            longWindow(ctx,g,u,y+.814,.092,.904,j%2)
            bead(g,u,y+2.909,.236,w/5-.407,.119,.478,lead)
            if(i>0)air(ctx,g,u-w/10,y+.812,.261)
            if(j===3){
               const p=u-w/10+.042
               post(g,p,y+.667,.411,.195,story-.472,.638,ivory,STONE)
            }
         }
         if(i>0)level(g,184,()=>{
            const t=u-w/10
            post(g,t,.274,.149,.089,Y-.631,.122,plum)
         })
      })
      // Purple protective pads face the playground.
      row(20,w/20,u=>box(g,u,.121,.344,w/20-.047,1.134,.358,vary(g,purple,.081),WOOD))
      for(const t of [-8.416,5.146,13.616]){
         box(g,t,Y+.226,.0,.486,.289,.293,lead,IRON)
         post(g,t,Y,.0,.058,.274,.071,ink)
      }
   })
   ventCap(ctx,g,1.12,11.863,Y)
   ventCap(ctx,g,3.684,12.771,Y)
}
const ink=0x474442
function lowEast(ctx,g){
   const X=26.341,Z=-11.059,W=23.163,D=26.877,Y=lowY
   box(g,X,.078,Z,W,Y-.159,D,wine,brick)
   flatRoof(g,X,Y-.062,Z,W-.105,D-.167,0x958d82)
   for(const a of [Q,PI,-Q])g.frame(X,Z,a,()=>{
      const L=a===PI?W:D,z=a===PI?D/2:W/2
      g.frame(.0,z,.0,()=>{
         topEdge(g,L,Y)
         bead(g,.0,.133,.097,L,.596,.164,concrete)
         const count=a===PI?4:5
         row(count,L/count,(x,i)=>{
            for(let j=0;j<3;j++){
               const y=floorY+j*story
               if(j===0&&i===2){
                  classDoor(ctx,g,x,.486,.0,slate)
                  hallSteps(g,x,.0,2.991,.486,.658)
                  lamp(ctx,g,x,3.164,.456,.361)
               }else longWindow(ctx,g,x,y+.731,.033,.687,a===Q)
               if(i>0&&j>0&&i%2===0)air(ctx,g,x-L/count/2,y+1.013,.167)
            }
         })
         if(a!==PI)plumbing(g,L*.47,.142,.263,Y-.392)
         if(a===Q)box(g,1.313,.119,.231,21.617,1.223,.328,purple)
      })
   })
   box(g,31.492,Y-.094,-17.116,9.822,.62,4.862,granite)
   flatRoof(g,31.503,Y+.532,-17.144,9.974,4.947,0x998f7e)
   box(g,20.865,Y-.083,-1.167,9.811,1.047,5.933,ivory)
   flatRoof(g,20.861,Y+.967,-1.142,9.932,6.043,0xb6afa5)
   for(const x of [22.621,25.133,27.027])ventCap(ctx,g,x,-7.856,Y)
}
function east(ctx,g){
   const X=28.011,Z=13.411,W=19.783,D=22.166,Y=eastY
   box(g,X,.086,Z,W,Y-.164,D,red,brick)
   flatRoof(g,X,Y-.067,Z,W-.132,D-.144,0xd5d0bf)
   g.frame(X,24.494,.0,()=>{
      topEdge(g,W,Y)
      southern(ctx,g,W,3,.981)
   })
   g.frame(X,2.327,PI,()=>{
      topEdge(g,W,Y)
      row(5,W/5,u=>tallWindow(g,u,13.034,.0,1.673,2.278))
   })
   g.frame(37.906,Z,-Q,()=>{
      topEdge(g,D,Y)
      bead(g,.0,.083,.103,D,.718,.206,concrete)
      row(5,D/5,(x,i)=>{
         for(let j=0;j<4;j++){
            const y=floorY+story*j
            if(j===0&&i===2){
               glassDoor(g,x,.647,.113,3.217,2.631,3)
               stairs(g,x,.38,3.834,.647,1.018,.137,ivory,false,3)
               box(g,x,3.627,.558,4.843,.231,1.397,ivory)
               lamp(ctx,g,x,3.313,.719,.457)
            }else longWindow(ctx,g,x,y+.927,.051,.608,true)
         }
      })
   })
   for(const e of BOTH)ventCap(ctx,g,25.641,12.942+e*3.259,Y)
   box(g,29.986,Y-.073,5.833,5.639,.947,6.323,ivory)
   flatRoof(g,29.983,Y+.893,5.838,5.713,6.473,0x7b8d93)
}

function rollingBasket(g){
   box(g,.0,.023,.149,1.123,.436,1.581,azure,IRON)
   box(g,.0,.227,-.194,.282,2.53,.248,azure,IRON)
   for(const s of BOTH){
      segment(g,[.347*s,.343,.864],[.0,3.217,-.328],.118,white)
      segment(g,[.0,2.493,-.131],[s*.647,3.682,-1.216],.079,chrome)
   }
   F(g,.0,3.143,-1.281,1.811,.997,ivory,IRON)
   F(g,.0,3.193,-1.304,1.702,.914,0x98bcbd,DARK)
   box(g,.0,3.211,-1.282,1.919,.132,.142,white)
   level(g,184,()=>{
      for(const s of BOTH)post(g,s*.909,3.126,-1.283,.083,1.012,.126,white)
      box(g,.0,4.104,-1.287,1.931,.078,.129,white,IRON)
      box(g,.0,3.146,-1.479,.123,.097,.34,wine,IRON)
      const R=.261
      for(let j=0;j<11;j++){
         const a=TAU*j/11,b=TAU*(j+1)/11
         segment(g,[R*sin(a),3.124,-1.659+R*cos(a)],[R*sin(b),3.124,-1.659+R*cos(b)],.048,red)
      }
   })
}
function yard(ctx,b,g,f){
   for(const type of ['skipTree','skipGrass'])boundary(ctx,b,-46.311,-24.779,42.781,24.979,type)
   // The aerial shows a long unpainted green playing surface. Only
   // portable equipment is indicated. Anchor to the q172 ring.
   const q=fields[172]
   const turf=q.rings.map(r=>r.map(([x,z])=>local(x,z,b)))
   f.cap(turf,.129,courtyard,tartan)
   level(f,267,()=>row(9,4.873,(x,i)=>{
      plate(f,x,-10.251,4.861,19.882,vary(f,courtyard,.048),tartan,.138)
   },-9.538))
   plaza(f,-10.225,1.352,46.643,3.394,0x698b77,.127,2.146)
   plate(f,-8.913,-27.18,47.163,14.379,0x658965,tartan,.115)
   plate(f,-16.13,-28.786,32.788,2.493,marble,paving,.117)
   plaza(f,-30.117,-28.127,24.621,13.169,0x848989,.121,2.171)
   plaza(f,-14.591,-38.728,59.416,7.976,0xaca294,.117,2.069)
   for(const x of [-14.152,-5.571,10.977]){
      gardenAt(ctx,g,x,-36.219,1.781,0,.138)
      settee(ctx,g,x+2.976,-35.786,.0,.134)
   }
   hedge(ctx,g,-2.173,-35.311,8.711,-35.337,.681)
   bikeStop(ctx,g,-30.23,-38.11,11,PI,.13)
   fence(ctx,g,-31.589,-20.836,-5.057,-20.62,3.916)
   fence(ctx,g,.653,-20.599,13.366,-20.316,3.916)
   miniGoal(ctx,g,-27.993,-8.914,Q,.809,.142)
   miniGoal(ctx,g,11.417,-9.267,-Q,.804,.142)
   g.frame(-23.57,-19.347,PI,()=>rollingBasket(g))
   training(ctx,g,12.543,-17.832,Q,.141)
   cones(ctx,g,-2.768,-18.543,.072,4,1.463)
   g.frame(-35.747,-7.879,Q,()=>{
      letters(g)
      for(const s of BOTH){
         box(g,s*5.619,2.866,1.543,.607,.101,.212,ivory,IRON)
         F(g,s*5.619,2.874,1.659,.507,.067,white,6)
         lamp(ctx,g,s*5.619,2.608,1.979,.331)
      }
   })
   g.frame(-37.767,-19.227,Q,()=>{
      box(g,.0,.131,.0,2.617,.297,2.673,granite)
      cast(g,0xa89c8c,[[.0,.399,.0,.951,.657],[-.159,1.066,.081,1.044,.753],
        [.077,1.726,-.148,.701,.577],[-.027,2.282,.0,.884,.516],
        [-.171,2.852,.071,.652,.549],[.067,3.441,-.074,.891,.466],
        [.152,3.981,.0,.554,.338]],8,.12)
   })
   plaza(f,-37.895,-5.267,15.621,38.521,0xa66d59,.117,.912)
   plaza(f,-37.198,6.914,17.138,6.791,0xb2a895,.134,2.079)
   plate(f,-34.563,1.143,8.225,3.063,0x789281,tartan,.126)
   // East and south service strips and a small shaded cycle stand.
   plaza(f,40.634,.0,5.586,46.724,0xa6907d,.119,2.047)
   plaza(f,3.453,26.736,79.372,4.736,0xb2a795,.124,3.082)
   plaza(f,-39.782,18.825,5.271,12.867,0xa7947b,.118,1.871)
   plate(f,-35.112,11.673,2.782,2.276,0xad9b86,paving,.132)
   bikeStop(ctx,g,-39.713,18.137,9,Q,.131)
   bikeStop(ctx,g,-24.628,27.523,14,.0,.131)
   bikeStop(ctx,g,40.318,-12.611,14,-Q,.124)
   settee(ctx,g,-40.116,-14.911,-Q,.149)
   settee(ctx,g,42.142,19.861,-Q,.124)
   waste(ctx,g,-34.712,11.763,.0,.141)
   waste(ctx,g,39.662,3.277,-Q,.122)
   for(const [x,z,h,k] of [[-41.948,-22.193,13.643,'ginkgo'],[-43.437,1.648,4.817,'apple'],
      [-38.886,11.412,13.979,'ginkgo'],[-37.532,25.311,11.713,'cedar'],
      [-27.463,34.011,13.17,'plane'],[-15.871,33.058,14.492,'scholar'],[3.573,36.021,12.172,'plane'],
      [19.826,35.717,10.622,'cedar'],[31.013,36.613,8.914,'apple'],[44.626,23.721,12.135,'plane'],
      [44.663,2.56,10.633,'ginkgo'],[44.361,-5.437,11.232,'ginkgo']]){
      tree(ctx,g,x,z,h,k)
      gardenAt(ctx,g,x-.579,z+.547,1.533,h>11.8?5:0,.127)
   }
   hedge(ctx,g,-41.832,-17.944,-41.752,-3.663,.517)
   hedge(ctx,g,-25.894,31.79,-7.841,32.023,.911)
   hedge(ctx,g,19.471,33.127,34.736,32.844,1.341)
   hedge(ctx,g,44.589,-.923,44.211,18.221,1.097)
}
export function international(ctx){
   const {b,g,f,emit}=schoolLot(ctx,585,'THIS school')
   entryWing(ctx,g)
   middle(ctx,g)
   lowEast(ctx,g)
   east(ctx,g)
   yard(ctx,b,g,f)
   emit()
}
