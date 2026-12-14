// The two buildings carry different names at the middle school. One is a
// basketball training hall; the larger one is the gymnasium beyond the
// west grandstand. Its most prominent face is the cantilever to the north.
import {
  tile,base,plate,B,F,box,bead,post,level,turn,orb,segment,row,PI,Q,BOTH,IRON,STONE,GLASS,
  DARK,buildings,lamp,round,tint,vary,bikeStop,boundary,gardenAt,tree,settee,paving
} from './westfieldKit.js'
import {wicket,rails} from './westfieldStands.js'
import {granite,plaza,vent,glassDoor,entry,stairs,awning} from './westfieldModern.js'
import {flood} from './westfieldFence.js'
import {notice,vending} from './westfieldPractice.js'
import {hedge,waste} from './westfieldYard.js'
const ivory=0xddd6c7,cream=0xeee2c3,slate=0x4c5459,smoke=0x565f6a
const copper=0x9d5546,red=0xaf5745,brick=0x9f4e39,umber=0x643c30
const grey=0xa29c8b,sock=0x92836f,chrome=0xb9bdb0,steel=0x8b9998,zinc=0xa7ada5
const shadow=0x3d464a
const bath=0x5c7888,pane=0x48626d,coffee=0x80574a,lead=0x5d655f
const stucco=0xb7aa98
function redPanel(g,x,y,z,w,h,col=copper,step=.491,span=1.759){
   F(g,x,y,z,w,h,col,STONE)
   const n=round(h/step),m=round(w/span)
   level(g,146,()=>{
      row(n-1,h/n,v=>F(g,x,y+h/2+v,z+.013,w,.026,tint(col,.737),STONE))
      row(m-1,w/m,u=>F(g,x+u,y,z+.014,.022,h,tint(col,.815),STONE))
   })
}
function tallPane(g,x,y,z,w,h,k=GLASS,divisions=3){
   const count=round(w/.913)
   const pitch=w/count
   F(g,x,y,z,w,h,slate,IRON)
   row(count,pitch,(u,i)=>{
      F(g,x+u,y+.066,z+.019,pitch-.068,h-.147,vary(g,h>11?i%3?0x688c9e:0x749aaf:i%3?pane:bath,.139),i%5===2?DARK:k)
      level(g,146,()=>{
         post(g,x+u-pitch/2,y+.032,z+.057,.071,h-.048,.141,smoke)
         if(i%4===1)F(g,x+u-pitch/2,y+.033,z+.139,.044,h-.077,zinc,IRON)
      })
   })
   box(g,x,y-.024,z+.136,w+.029,.079,.279,steel,IRON)
   for(let i=1;i<divisions;i++)bead(g,x,y+h*i/divisions-.011,z+.116,w,.08,.122,smoke,IRON)
}
// A contrasting pair of horizontal glass strips on the east elevation.
function trainingElevation(g,half,flip=1){
   const W=half*2
   granite(g,0,.093,0,W,.78,.262,stucco,1.22,.426)
   redPanel(g,0,.87,.136,W,1.72,copper,.313)
   redPanel(g,0,2.578,.137,W,3.196,ivory,.439)
   redPanel(g,0,5.768,.139,W,3.243,copper,.318)
   redPanel(g,0,9.007,.139,W,1.966,ivory,.447)
   box(g,0,10.937,.052,W+.214,.238,.532,brick,IRON)
   tallPane(g,-.546*flip,2.593,.205,21.926,3.177,DARK,2)
   tallPane(g,-7.506*flip,5.759,.203,17.263,3.251,GLASS,1)
   box(g,0,5.701,.232,W+.074,.114,.134,0xa38e76,IRON)
   box(g,0,8.966,.199,W+.086,.111,.151,chrome,IRON)
   box(g,0,2.538,.21,W+.011,.093,.123,0xa18264,IRON)
   level(g,105,()=>{
      row(4,1.572,x=>vent(g,x+10.641*flip,1.034,.231,1.361,.617,.104,0x96503d))
      post(g,flip*(half-.19),.921,.227,.096,9.982,.111,chrome)
      for(const z of [1.419,3.231,7.117,10.125])box(g,flip*(half-.19),z,.287,.149,.08,.081,sock,IRON)
   })
}
export function basketballGym(ctx){
   const b=buildings[566],g=tile(ctx,b,'school basketball gym'),f=base(ctx,b,'school basketball entry')
   const W=18.181,D=16.227
   boundary(ctx,b,-19.693,-17.443,19.772,18.263)
   boundary(ctx,b,-19.692,-17.623,20.585,20.267,'skipGrass')
   box(g,0,.102,0,W*2,10.953,D*2,copper)
   for(const s of BOTH){
      g.frame(s*W,.0,-s*Q,()=>trainingElevation(g,D,s))
      g.frame(.0,s*D,s>0?0:PI,()=>{
         granite(g,0,.121,.064,W*2,.68,.176,grey)
         redPanel(g,0,.768,.093,W*2,1.841,copper,.37)
         redPanel(g,0,2.609,.106,W*2,3.186,ivory,.412)
         redPanel(g,0,5.747,.095,W*2,3.275,copper,.331)
         redPanel(g,0,9.017,.111,W*2,1.952,ivory,.416)
         box(g,.0,10.945,.069,W*2+.146,.217,.477,brick,IRON)
         if(s===1){
            tallPane(g,7.272,5.791,.151,21.774,3.222)
            tallPane(g,-1.112,2.682,.171,22.168,3.063,DARK,2)
            g.sign('篮 球 馆',14.187,10.229,.193,2.997,.694,umber)
            g.sign('Basketball Gym',14.187,9.551,.205,3.143,.276,umber)
            entry(ctx,g,-2.39,.419,.228,8.163,'篮球馆',true,2.832)
            awning(g,-2.413,3.111,.296,9.136,1.723,chrome)
            stairs(g,-2.399,.36,8.857,.419,1.029,.128,stucco,false,2)
            tallPane(g,13.211,2.669,.144,5.763,3.048,DARK,2)
            for(const t of BOTH)post(g,-2.419+t*6.397,.76,.306,.214,4.929,.174,ivory)
            box(g,-2.419,5.518,.442,14.039,.269,.961,ivory,IRON)
            notice(ctx,g,-10.739,.254)
            notice(ctx,g,5.814,.234)
            vending(ctx,g,-15.026,.893,0)
         }else{
            for(const t of BOTH){
               tallPane(g,t*8.539,2.592,.158,11.939,3.151,DARK,2)
               vent(g,t*13.271,.849,.174,2.287,.93,.139,lead)
            }
            glassDoor(g,0,.132,.166,2.912,2.49,2,bath,false)
            box(g,0,2.599,.678,3.566,.197,1.178,steel,IRON)
         }
         for(const t of BOTH){
            const x=t*(W-.294)
            post(g,x,.138,.184,.14,10.693,.166,chrome)
            for(let j=0;j<5;j++)box(g,x,.664+j*2.219,.227,.182,.065,.139,lead,IRON)
         }
      })
   }
   // A shallow, two-colour ridge that disappears behind the fascia.
   for(const s of BOTH){
      const p=(x,t,y=.0)=>[x,y+11.362-.33*t,s*t*16.126]
      g.quad(p(-W,0),p(W,0),p(W,1),p(-W,1),s>0?ivory:0xc1b9a9,IRON)
      level(g,184,()=>row(34,1.045,x=>g.quad(p(x-.031,0,.039),p(x+.031,0,.039),p(x+.031,1,.039),p(x-.031,1,.039),zinc,IRON)))
      post(g,s*16.426,.373,15.941,.281,10.84,.24,silver)
   }
   box(g,0,11.351,.0,W*2,.079,.236,chrome,IRON)
   plaza(f,0,20.758,38.301,8.842,0xb49e85)
   plate(f,.293,-19.936,40.287,7.085,0xb4ac96,paving,.115)
   plate(f,-19.183,.576,2.236,36.616,0xb59f87,paving,.116)
   for(const s of BOTH){
      tree(ctx,g,s*15.731,-20.433,9.664+g.rand()*3.053,s>0?'plane':'ginkgo')
      gardenAt(ctx,g,s*15.784,-20.113,1.669,4,.129)
      hedge(ctx,g,s*6.747,-20.776,s*14.256,-20.776,1.071,1.479,.129)
      settee(ctx,g,s*10.658,17.327,0,.131)
      bikeStop(ctx,g,s*11.183,21.728,9,.0,.136)
   }
   waste(ctx,g,6.637,17.562)
   gardenAt(ctx,g,-17.664,18.265,1.165,6,.136)
   flood(ctx,g,18.746,14.716,-Q,false,.128,1.226)
   g.emit();f.emit()
}
const silver=0xb1b9af

// b624. Look towards the south to keep the beam and the glazed foyer
// in one frame. The front of the gym is about seventeen metres behind the
// northern roof edge. The entry columns are round throughout their height.
const L=21.329,datum=.719,wall=21.638,back=-38.863,front=38.949
const length=wall-back,Z=(back+wall)/2,rise=17.796,beam=13.284,gate=34.583
function pylon(g){
   const R=1.189
   turn(g,0,.56,.0,[[0,R+.065],[.303,R+.064,umber],[.386,R,brick],[12.011,R,red],[12.188,R,umber],[12.867,.928,shadow]],20,red,IRON)
   level(g,146,()=>row(33,.341,y=>turn(g,0,y,0,[[0,R+.019],[.022,R+.019]],20,0x873c34,IRON),6.802))
   level(g,84,()=>row(8,1,(u,i)=>{
      const a=i*PI/4
      g.frame(0,0,a,()=>row(17,.686,y=>F(g,0,y,R+.018,.019,.317,0x9f4939,IRON),6.707))
   }))
}
function labels(g,x,z,a){
   g.frame(x,z,a,()=>{
      level(g,184,()=>{
         g.sign('体 育 馆',0,16.436,.043,3.998,.981,cream)
         g.sign('Gymnasium',0,15.532,.048,3.45,.416,0xe3cfaa)
      })
   })
}
function fascia(g,W,full=false){
   const H=4.096
   // Two pale courses wrap round the corner underneath the red panels.
   box(g,0,rise-H,-.162,W,H,.393,0x9a4e45,IRON)
   granite(g,.0,13.723,-.024,W,1.033,.223,0xc4c4b7,1.946,.514)
   redPanel(g,0,14.776,.091,W,2.915,0xad5b4d,.366,1.832)
   box(g,0,17.685,-.057,W+.053,.111,.379,zinc,IRON)
   box(g,0,13.549,-.129,W+.016,.184,.524,slate,IRON)
   if(full)box(g,0,13.377,-.128,W,.209,.749,smoke,IRON)
}
function canopy(ctx,g){
   const D=front-wall
   const W=2*L
   g.frame(0,front,0,()=>{
      fascia(g,W+.379,true)
      labels(g,17.586,.087,.0)
   })
   for(const s of BOTH)g.frame(s*(L+.088),(front+wall)/2,-s*Q,()=>{
      fascia(g,D+.161,true)
      if(s===1)labels(g,-5.121,.091,.0)
   })
   box(g,0,beam-.433,gate,W+.047,1.376,1.187,0x8a918c,IRON)
   box(g,0,beam-.499,gate,W+.107,.09,1.301,zinc,IRON)
   box(g,0,beam+.872,gate,W+.111,.137,1.286,chrome,IRON)
   box(g,0,beam+.024,wall+.28,W,.772,.827,slate,IRON)
   const y=14.526
   for(const s of BOTH){
      const x=16.37*s
      ctx.repeat('school gym red column',pylon,g,x,.0,gate)
      box(g,x,12.786,gate,2.187,.206,1.963,smoke,IRON)
      box(g,x,13.201,(front+wall)/2,.926,.873,D-.089,steel,IRON)
      box(g,x,13.161,(front+wall)/2,1.026,.091,D,chrome,IRON)
      if(s===1){
         B(g,x,datum+.017,gate+1.216,.916,5.419,.227,0xc5432b,.092,IRON)
         for(let i=0;i<3;i++)g.sign('体育馆'[i],x,5.113-1.526*i,gate+1.362,.669,1.103,0x432921)
      }
      for(const z of [wall+2.573,gate+1.192]){
         const u=s*14.052
         box(g,u,13.427,z,.733,.081,.469,cream,6)
         lamp(ctx,g,u,12.732,z,.689)
      }
   }
   // Glass panels, shallow purlins, the exposed front beam, diagonal ties.
   const n=42,pitch=W/n
   row(n,pitch,(x,i)=>{
      box(g,x,14.438,(front+wall)/2,pitch,.235,D-.218,i%4?0xa6bebd:0x9fb7b3,IRON)
      post(g,x-pitch/2,13.838,(front+wall)/2,.119,.839,D-.308,0x8e9b9f)
      level(g,146,()=>{
         box(g,x-pitch/2,14.647,(front+wall)/2,.141,.086,D-.207,0xc9c8b3,IRON)
         box(g,x-pitch/2,13.807,(front+wall)/2,.143,.077,D-.184,chrome,IRON)
      })
   })
   row(10,(D-.467)/10,z=>box(g,0,14.534,z,W-.266,.162,.069,steel,IRON),(wall+front)/2)
   level(g,146,()=>{
      row(7,5.836,x=>{
         for(const s of BOTH)segment(g,[x+s*2.76,13.755,22.228],[x-s*2.76,13.721,34.141],.069,chrome)
      })
      row(6,6.467,x=>g.cyl(x,13.713,26.891,.196,.197,.168,ivory,7,6))
      row(5,6.43,x=>lamp(ctx,g,x,12.636,27.963,.449))
   })
   // Give the side faces a firm shadow return rather than a paper edge.
   for(const s of BOTH)box(g,(L-.232)*s,14.384,(front+wall)/2,.221,3.31,D,0xa06a58,IRON)
}
function trainingWing(g,s){
   const v=length/2
   // Long runs refer to the framing of the two tall sports floors. The
   // shorter walls by the plant bays have a denser rhythm of openings.
   granite(g,.0,.123,.036,length,.687,.241,grey,1.352,.651)
   redPanel(g,.0,.814,.097,length,6.254,copper,.479)
   redPanel(g,.0,7.079,.091,length,.524,0xc7bcac,.34)
   redPanel(g,.0,7.571,.096,length,6.561,copper,.516)
   const u=s>0?-1:1
   for(let i=0;i<2;i++){
      const y=i?9.651:3.169
      row(5,7.491,(x,j)=>{
         const a=x+u*1.183
         wicket(g,a,y,.177,6.87,i?2.741:2.556,pane,5,j%3===1?GLASS:DARK,2)
         box(g,a,y+(i?2.729:2.539),.261,7.013,.214,.437,0xb9b9aa,IRON)
         level(g,105,()=>row(4,.236,v=>F(g,a,y+.321+v,.289,6.244,.055,steel,IRON),.616))
      })
   }
   tallPane(g,u*(v-4.833),.811,.177,9.448,12.614,DARK,3)
   tallPane(g,-u*(v-6.124),.837,.182,3.288,12.556,DARK,4)
   wicket(g,-u*(v-2.144),3.163,.199,3.179,2.538,bath,3)
   wicket(g,-u*(v-2.144),9.722,.199,3.179,2.658,bath,3)
   level(g,146,()=>row(5,7.491,x=>{
      post(g,x+u*1.183+3.719,.262,.196,.137,13.422,.181,zinc)
      for(let j=0;j<5;j++)box(g,x+u*1.183+3.719,1.044+2.615*j,.217,.18,.093,.222,smoke,IRON)
   }))
   for(const x of [-12.861,13.347])vent(g,x,1.026,.171,4.152,1.097,.127,0x665750)
   g.frame(0,.0,0,()=>fascia(g,length+.214))
}
function body(ctx,g){
   box(g,0,.119,Z,L*2,17.326,length,0x9b5042)
   for(const s of BOTH)g.frame(s*L,Z,-s*Q,()=>trainingWing(g,s))
   g.frame(0,back,PI,()=>{
      granite(g,0,.103,.072,2*L,.693,.264,grey,1.411,.496)
      redPanel(g,0,.797,.129,2*L,12.864,0x9e5347,.458)
      box(g,0,6.966,.113,L*2,.613,.297,0xb6afa1)
      row(5,7.798,(x,i)=>{
         wicket(g,x,3.144,.238,6.982,2.689,bath,6,GLASS,1)
         wicket(g,x,9.533,.238,6.978,2.771,bath,6,DARK,1)
         if(i%2===0){
            glassDoor(g,x,.197,.226,2.629,2.513,2,bath,false)
            box(g,x,2.691,.709,3.72,.177,1.251,chrome,IRON)
            lamp(ctx,g,x,2.617,1.25,.379)
         }else vent(g,x,1.028,.221,5.216,1.354,.134,0x715e55)
      })
      fascia(g,2*L+.377)
   })
   g.frame(0,wall,0,()=>{
      granite(g,.0,.216,.081,L*2,.545,.232,grey,1.321,.44)
      tallPane(g,.0,datum,.177,L*2-.132,12.298,GLASS,2)
      row(4,8.367,x=>post(g,x,datum,.298,.173,12.726,.269,lead))
      for(const s of BOTH){
         glassDoor(g,s*4.186,datum,.372,6.051,3.328,4,bath,true)
         box(g,s*4.186,4.016,.611,6.41,.223,.789,zinc,IRON)
         box(g,s*4.186,3.928,.686,4.397,.117,.234,ivory,6)
         lamp(ctx,g,s*4.186,3.823,.924,.691)
      }
      box(g,.0,12.857,.139,2*L,1.364,.368,lead,IRON)
      box(g,0,14.212,.194,L*2,.384,.464,slate,IRON)
      redPanel(g,.0,14.374,.397,L*2,2.986,brick)
      box(g,.0,17.36,.203,L*2,.231,.68,zinc,IRON)
   })
   // The metal deck is nearly flat. Three broad paler roof strips and
   // the split in the roof are visible from over the schoolyard.
   box(g,0,17.36,Z,L*2-.382,.149,length-.658,0x899694,IRON)
   g.flat(-.736,17.537,Z,.237,length-.683,chrome,0,IRON)
   for(const z of [-29.888,-16.326])plate(g,-10.853,z,18.564,2.657,0xb1b9aa,IRON,17.529)
   for(const s of BOTH){
      box(g,s*(L-.189),17.468,Z,.393,.224,length,zinc,IRON)
      post(g,s*19.742,17.461,-35.16,.882,.225,.617,slate)
      box(g,s*19.742,17.678,-35.16,.953,.117,.773,zinc,IRON)
   }
   level(g,184,()=>row(44,.941,x=>g.flat(x,17.564,Z,.057,length-.663,0xa7afa2,0,IRON)))
   level(g,105,()=>row(14,4.162,z=>g.flat(0,17.561,z,2*L-.681,.043,0x707e7b,0,IRON),Z))
}
function concourse(ctx,g,f){
   // Stadium courtyard, with a recessed railing behind the photo boards.
   const depth=front-wall
   box(g,.0,.129,(wall+front)/2,L*2-.349,datum-.129,depth,stucco)
   stairs(g,6.977,front,28.122,datum,1.661,.136,0xc2b9a9,false,4)
   g.frame(L-.211,32.61,-Q,()=>stairs(g,0,0,12.611,datum,1.549,.127,stucco,false,4))
   plaza(f,.0,40.174,44.013,3.364,0xbaa888,.131,1.628)
   plate(f,-.161,front-1.214,L*2-.722,2.208,0xbfaf9b,paving,.725)
   plate(f,.0,29.226,L*2-.469,14.819,0xc3b5a1,paving,.724)
   box(g,-13.939,.718,37.764,12.772,.107,1.768,slate)
   for(const z of [36.784,38.749]){
      rails(g,-13.794,.742,z,13.015,1.071,chrome,1.294)
      row(9,1.449,x=>F(g,x-13.817,.841,z,1.301,.826,0x8baba6,DARK))
   }
   row(4,2.424,(x,i)=>{
      const u=x-14.219
      for(const s of BOTH)segment(g,[u+s*.663,.139,40.181],[u+s*.663,1.636,39.857],.067,steel)
      notice(ctx,g,u,40.133,.0,.63)
   })
   for(const s of BOTH){
      g.cyl(s*14.527,datum,27.188,.725,.711,.391,coffee,12,STONE)
      gardenAt(ctx,g,s*14.527,27.21,.761,5,datum+.333)
      row(5,.758,x=>g.cyl(x+s*16.413,datum+.012,33.361,.21,.223,.311,0xadb3a4,9,STONE))
      row(5,.758,x=>gardenAt(ctx,g,x+s*16.412,33.363,.315,4,datum+.264))
   }
   // The garden is behind the cross-campus lane. Leave that lane open
   // along its whole length, especially opposite the classroom block.
   plaza(f,.0,52.773,42.437,12.941,0xb5a387,.119,3.978)
   for(const x of [-17.769,-10.828,-4.762,4.371,21.173]){
      const z=49.183+(x>16?1.793:.336)*g.rand()
      B(g,x,.13,z,3.113,.414,2.223,sock,.076,STONE)
      box(g,x,.502,z,2.947,.089,2.119,0x79583e)
      tree(ctx,g,x,z,(x>0?6.381:8.613)+g.rand()*4.997,'ginkgo',0,.612)
      gardenAt(ctx,g,x-.437,z+.021,.784,4,.592)
      gardenAt(ctx,g,x+.739,z-.071,.699,0,.592)
      if(x< -2||x>12)settee(ctx,g,x,z+1.586,0,.127)
   }
   for(const s of BOTH){
      bikeStop(ctx,g,s*11.212,56.979,11,.0,.131)
      row(5,2.452,x=>orb(g,s*(12.926+x),.377,41.042,.281,grey,STONE,8))
   }
   plate(f,-21.779,6.677,1.461,67.729,0xb1997f,paving,.122)
   plate(f,24.179,-1.138,5.221,81.615,0xb7987c,paving,.122)
   plate(f,.0,-41.495,46.715,5.747,0xba9e7c,paving,.124)
   for(const z of [-34.494,-21.587,-11.64,1.933,14.932,25.886,37.038]){
      if(z< -8||z>1.34){
         const x=25.897+g.rand()*.38
         tree(ctx,g,x,z,8.625+g.rand()*5.438,z>0?'plane':'ginkgo')
         gardenAt(ctx,g,x+.427,z+.231,1.391,4,.133)
      }
      if(z<15)gardenAt(ctx,g,-21.986,z,.551,0,.141)
   }
   row(4,10.464,(x,i)=>{
      tree(ctx,g,x+2.149,-43.117,8.559+g.rand()*3.793,i===2?'scholar':'plane')
      gardenAt(ctx,g,x+1.852,-43.17,1.389,5,.136)
   })
   hedge(ctx,g,25.812,.732,25.814,21.832,.921,1.23,.137)
   waste(ctx,g,24.697,24.181,.0,.141)
}
export function schoolHall(ctx){
   const b=buildings[624],g=tile(ctx,b,'middle school gymnasium'),f=base(ctx,b,'school gate apron')
   boundary(ctx,b,-27.539,-58.772,21.945,42.414)
   boundary(ctx,b,-26.884,-58.911,21.925,44.863,'skipGrass')
   g.frame(.0,.0,PI,()=>{
      body(ctx,g)
      canopy(ctx,g)
      f.frame(.0,.0,PI,()=>concourse(ctx,g,f))
   })
   g.emit();f.emit()
   basketballGym(ctx)
}
