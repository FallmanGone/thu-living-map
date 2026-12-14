// Stone doorways and the primary school's miniature outdoor exhibition.
// Positions are in the q38 frame. The long southern kerb is behind them.
import {
  tile,base,plate,paving,grass,B,F,PI,Q,TAU,BOTH,box,post,orb,level,row,segment,turn,dot,IRON,
  STONE,vary,lamp,sin,cos,abs,max,min,gardenAt,boundary,tree,settee
} from './westfieldKit.js'
import {primary} from './westfieldPrimary.js'
import {cast,head,stamp} from './westfieldBronze.js'
import {plaza,granite,stairs} from './westfieldModern.js'
import {edging,hedge} from './westfieldYard.js'

const slate=0x555251,grey=0x706c67,white=0xe7e2d7,shade=0x454545,lead=0x61625d
const shell=0xdcd5c2,steel=0x98a7a7,chrome=0xb8bdb1,concrete=0xb4a994,ochre=0xc89c4d
const cream=0xf1e3ba,black=0x414139,jade=0x60765f,copper=0xab5a47
const berry=0xbc5345,rope=0x9b4544,brass=0xb48b48,burnish=0x8c6a39
const soil=0x6a5743,onyx=0x514c48,honey=0xdaba7a
const R=1.068

// Quarter brick rings reach for each other, leaving the deliberate slit
// in the crown clear. Light plaster wraps inside each reveal.
function schoolDoor(g){
   level(g,267,()=>detailedDoor(g))
   level(g,-267,()=>{
      for(const s of BOTH){
         box(g,s*.689,.0,.0,.257,2.817,.936,slate)
         const pt=(x,y,z)=>[s*x,y,.468*z]
         for(const t of BOTH)g.quad(pt(.817,2.781,t),pt(.041,3.596,t),
            pt(.041,3.343,t),pt(.561,2.781,t),slate,STONE)
         g.quad(pt(.817,2.781,1),pt(.041,3.596,1),pt(.041,3.596,-1),pt(.817,2.781,-1),grey,STONE)
      }
   })
}
function detailedDoor(g){
   const radius=.817,t=.257,clear=2.78,depth=.468,inner=radius-t
   for(const s of BOTH){
      const point=(i,r,z)=>{
         const a=i*(Q-.049)/10
         return [s*r*cos(a),clear+r*sin(a),z]
      }
      const x=s*(radius+inner)/2
      box(g,x,0,0,t,clear,depth*2,grey)
      for(const z of BOTH){
         F(g,x,.009,z*(depth+.006),t+.008,clear-.014,slate,STONE)
         level(g,105,()=>row(27,.1,y=>F(g,x,y,z*(depth+.018),t,.018,0x959287,STONE),clear/2))
      }
      g.frame(s*inner,0,s*Q,()=>F(g,0,.711,.015,depth*1.983,clear-.707,white,STONE))
      for(let j=0;j<10;j++){
         for(const z of BOTH){
            const d=depth*z
            g.quad(point(j,radius,d),point(j+1,radius,d),point(j+1,inner,d),point(j,inner,d),
               j%3===0?grey:slate,STONE)
         }
         for(const r of [inner,radius]){
            g.quad(point(j,r,-depth),point(j+1,r,-depth),point(j+1,r,depth),point(j,r,depth),r===inner?white:vary(g,grey,.047),STONE)
         }
      }
      g.quad(point(10,inner,-depth),point(10,radius,-depth),point(10,radius,depth),point(10,inner,depth),white,STONE)
      g.frame(s*radius,0,-s*Q,()=>level(g,105,()=>{
         row(27,.1,y=>F(g,0,y,.008,depth*2,.018,0x99988f,STONE),clear/2)
      }))
   }
}
function victoryGate(ctx,g){
   const h=.769
   box(g,0,.117,0,16.819,h-.128,4.483,0xad9c89)
   box(g,0,h-.092,0,16.873,.106,4.514,concrete)
   granite(g,.0,.123,2.188,16.863,.639,.283,concrete,1.922,.68)
   stairs(g,0,2.306,13.869,h,1.426,.123,shell,false,4)
   g.frame(0,-2.241,PI,()=>stairs(g,0,.0,12.889,h,.819,.119,concrete,false,4))
   ctx.repeat('primary brick arch',schoolDoor,g,.0,h,-.276,0,1.594)
   for(const s of BOTH){
      const x=s*6.876
      for(const i of [0,1,2]){
         const u=s*(4.367+i*1.421)
         g.cyl(u,h,1.937,.209,.241,.298,copper,9,STONE)
         gardenAt(ctx,g,u,1.949,.496,5,h+.266)
      }
      lamp(ctx,g,x,.946,.913,.227)
   }
   level(g,105,()=>row(8,1.862,x=>g.flat(x,h+.031,.0,.026,4.464,grey,0,STONE)))
}
function bust(g){
   // Dark bronze on a low rectangular red-brown stone, facing the turf.
   const green=0x545848
   box(g,.0,0,0,1.312,.116,1.074,grey)
   B(g,0,.107,0,1.02,.963,.843,0xa3604a,.042,STONE)
   box(g,.0,1.051,0,1.056,.081,.873,0x734b41)
   box(g,.0,1.137,.0,.943,.079,.732,onyx)
   cast(g,green,[[0,1.196,.06,.287,.207],[0,1.371,.021,.514,.274],[0,1.537,.0,.449,.218],
      [.0,1.606,.023,.155,.131],[0,1.716,.029,.117]],10)
   head(g,0,1.67,.044,1.236,green,-.04,black)
   for(const s of BOTH){
      g.tri([s*.238,1.597,.169],[.0,1.284,.278],[s*.047,1.532,.299],0x79745b,IRON)
      g.tri([s*.233,1.565,.184],[s*.144,1.416,.266],[s*.327,1.406,.231],jade,IRON)
      segment(g,[0,1.844,.223],[s*.121,1.847,.199],.027,black)
   }
   level(g,105,()=>{
      g.sign('马约翰',0,.833,.436,.679,.217,0x522f29)
      g.sign('1882—1966',0,.597,.439,.677,.084,0x522f29)
   })
}
function allee(ctx,g,f){
   g.frame(-.613,38.873,PI,()=>victoryGate(ctx,g))
   row(11,2.042,(x,i)=>{
      ctx.repeat('primary brick arch',schoolDoor,g,x,.134,40.871)
      if(i%3===1)lamp(ctx,g,x,3.322,40.672,.224)
   },-22.697)
   level(g,184,()=>g.frame(-22.992,38.917,PI,()=>bust(g)))
   plaza(f,-22.883,39.372,26.963,7.673,0xb7ab92,.129,2.071)
   for(const x of [-36.367,-31.659,-14.759,-9.74,7.562,12.91,24.19,34.793]){
      const z=x>0?41.782:43.277
      B(g,x,.125,z,2.257,.211,1.769,grey,.031)
      plate(f,x,z,1.937,1.546,soil,paving,.36)
      tree(ctx,g,x,z,11.374+g.rand()*4.591,'plane',0,.363)
      gardenAt(ctx,g,x-.28,z,.792,0,.373)
      gardenAt(ctx,g,x+.523,z-.218,.619,5,.365)
   }
   for(const x of [9.513,22.162,32.361]){
      settee(ctx,g,x,38.632,PI,.128)
   }
   hedge(ctx,g,8.623,41.948,13.233,41.947,.916,1.449,.122)
   hedge(ctx,g,23.886,41.657,34.729,41.201,1.013,1.197,.129)
   for(const x of [-31.691,-13.237]){
      gardenAt(ctx,g,x,37.177,.721,5,.142)
      settee(ctx,g,x+(x< -20?2.471:-2.158),37.291,PI,.153)
   }
}

// 大道微茫. The red core is visible through a twisted metal skin.
// Each wire winds obliquely around a taper. Sparse strands carry the
// silhouette, the small curly loops enter with the close view.
function mist(ctx,g){
   box(g,.0,.137,.0,1.816,.343,1.831,onyx)
   level(g,184,()=>{
      const c=0xa0a298,h=2.719
      const radial=u=>.153+.741*(1-u)**.416*(.462+.659*sin(PI*u)**.491)
      const coil=(seed,count,loops,frizz,size)=>{
         let prior
         const t=seed*2.39994
         const colour=vary(g,seed%3?0x989d93:0x666b64,.153)
         for(let j=0;j<=count;j++){
            const v=j/count,s=v*TAU*loops+t
            const a=t+v*TAU*(seed%2?1:-1)+.191*sin(s)
            const u=min(1,max(0,v+frizz*.057*cos(s*1.112)))
            const r=radial(u)+.118*sin(s+.042*j)
            const q=[r*sin(a),.493+h*u,r*cos(a)]
            if(prior){
               const offset=[.751*size*cos(a),size,-.751*size*sin(a)]
               g.quad(prior,q,q.map((v,i)=>v+offset[i]),prior.map((v,i)=>v+offset[i]),colour,IRON)
            }
            prior=q
         }
      }
      for(let i=0;i<17;i++)coil(i,29,4.266,.783,.046)
      level(g,84,()=>{for(let i=17;i<38;i++)coil(i,52,7.619,1.121,.041)})
      turn(g,0,.438,0,[[0,.172],[.631,.171],[.672,.293],[1.193,.251],[1.332,.138],[1.69,.077]],8,copper,IRON)
      g.cyl(.0,1.247,.0,.177,.213,.362,0xe96c33,9,6)
      stamp(g,1.313,.131,.85,'大道微茫')
   })
   lamp(ctx,g,0,1.487,0,.176)
}
function foldedHome(g){
   // 我们的家. Folded corners point up, the deeper creases touch the
   // ground. The open bays allow one to see through the shelter.
   const pale=0xede7d9,off=0xd0cfc6,pearl=0xe5e0d7
   const p=(a,r,h)=>[sin(a)*r,h,cos(a)*r]
   const top=[0,4.158,0]
   for(let j=0;j<5;j++){
      const a=j*TAU/5-.36,b=a+TAU/5,m=(a+b)/2
      const L=p(a,3.572,.151),R=p(b,3.572,.151)
      const A=p(a,3.168,2.689),B=p(b,3.168,2.689)
      const V=p(m,2.642,2.952),U=p(m,2.376,3.526)
      const J=p(a,1.987,3.261),K=p(b,1.987,3.261)
      const left=p(a+.299,3.026,2.297),wing=p(a+.152,3.973,3.227)
      const side=p(b-.287,3.057,2.296)
      g.tri(L,A,left,off,STONE)
      g.tri(L,left,V,pale,STONE)
      g.tri(R,B,side,pale,STONE)
      g.tri(R,side,V,pearl,STONE)
      g.tri(A,V,left,cream,STONE)
      g.tri(B,side,V,off,STONE)
      g.tri(left,wing,A,white,STONE)
      g.tri(A,wing,J,pearl,STONE)
      g.tri(U,A,V,pale,STONE)
      g.tri(U,V,B,off,STONE)
      g.tri(U,J,A,off,STONE)
      g.tri(U,B,K,vary(g,pearl,.033),STONE)
      g.tri(top,J,U,white,STONE)
      g.tri(top,U,K,vary(g,pearl,.043),STONE)
      level(g,146,()=>{
         for(const [a,b] of [[L,V],[R,V],[L,A],[A,wing],[A,J],[U,V],[U,top]]){
            segment(g,a,b,.057,0xb8b8af)
         }
         box(g,L[0],.114,L[2],.377,.17,.341,grey)
      })
   }
   stamp(g,-2.073,.142,3.117,'我们的家')
}
function climbing(g){
   // A steel tetrahedral frame with burgundy connectors, as seen
   // immediately to the west of the archways on race days.
   const h=1.114,c=0x9b4b49
   const point=(k,i,r=1)=>[r*(2-abs(2-k))*1.164*cos(i*Q),.297+h*k,r*(2-abs(2-k))*1.164*sin(i*Q)]
   const corner=i=>[2.227*cos(i*Q),.247,2.227*sin(i*Q)]
   const end=point(4,0)
   for(let i=0;i<4;i++){
      const A=corner(i),Q0=point(2,i),B=corner(i+1)
      for(const [u,v] of [[A,Q0],[A,B],[Q0,point(2,i+1)],[Q0,end],[A,point(1,i+1)]]){
         segment(g,u,v,.081,chrome)
      }
      for(let k=1;k<=3;k++){
         const x=point(k,i),q=point(k,i+1)
         if(k!==2)segment(g,x,q,.067,steel)
         orb(g,...x,.121,c,IRON,6)
      }
      orb(g,...A,.149,berry,IRON,6)
      level(g,105,()=>{
         for(let j=0;j<5;j++){
            const t=(j+.397)/5
            const v=point(2,i,t),w=point(2,i+1,t)
            segment(g,v,point(1,i+1,1-t),.029,rope)
            segment(g,w,point(3,i,1-t),.029,rope)
            segment(g,v,w,.031,rope)
            if(j===0)segment(g,point(2,i,.516),point(3,i+1,1),.031,rope)
         }
      })
   }
   orb(g,...end,.149,berry,IRON,7)
}
function ring(g,y,r,z,t,c,n=25){
   const p=(i,d)=>[d*sin(i*TAU/n),y+d*cos(i*TAU/n),z]
   for(let i=0;i<n;i++)g.quad(p(i,r-t),p(i,r),p(i+1,r),p(i+1,r-t),c,IRON)
}
function moon(g){
   // 月光. The dial has a pair of opposed parentheses on each side,
   // and two long bearing rails leading up to the inclined plate.
   const y=2.713,a=.0
   box(g,0,.124,0,1.683,1.307,1.227,0x4d443e)
   B(g,0,1.408,0,1.184,.217,.784,burnish,.049,IRON)
   box(g,0,1.605,.0,.283,.427,.284,brass,IRON)
   ring(g,y,1.067,.0,.177,brass,32)
   for(const s of BOTH){
      const z=.131*s
      ring(g,y,1.008,z,.123,burnish,32)
      ring(g,y,.555,z,.086,ochre)
      post(g,.087*s,y+.891,0,.067,3.544,.143,brass)
      segment(g,[s*.087,5.881,.0],[s*.113,7.642,.089],.052,burnish)
      for(const k of [0,1]){
         const pts=t=>[s*(.991+t*t*(k?.561:.913)),y+t*(k?1.014:1.418),.0]
         for(let j=0;j<10;j++)segment(g,pts(-1+j*.2),pts(-.8+j*.2),k?.052:.08,k?ochre:brass)
      }
   }
   box(g,.0,4.137,.0,.067,3.379,.107,burnish,IRON)
   segment(g,[-.308,7.363,.029],[.383,7.684,.051],.414,burnish,IRON)
   dot(g,0,y,.044,.411,brass,19,IRON)
   dot(g,0,y,.093,.268,burnish,15,IRON)
   dot(g,0,y,.113,.177,honey,12,IRON)
   level(g,105,()=>{
      const pt=(j,r,z,n=18)=>[r*cos(TAU*j/n),y+r*sin(TAU*j/n),z]
      for(let j=0;j<18;j++){
         const A=pt(j,.917,.106),B=pt(j+.5,.367,.087)
         segment(g,A,B,.074,burnish)
         segment(g,A,pt(j-.5,.432,.128),.033,ochre)
      }
      for(let j=0;j<54;j++){
         const A=pt(j,1.018,0,54),B=pt(j,1.112,0,54)
         segment(g,A,B,.067,brass)
      }
      row(18,.156,y=>F(g,.0,y,.096,.185,.052,lead,IRON),5.271)
   })
   stamp(g,-1.47,.139,.548,'月光')
}
function tower(g){
   // Five polished blocks of 凝固的风景. Dark recesses are drawn as
   // small irregular facets on alternating faces.
   B(g,.0,.111,.0,2.148,.257,1.839,onyx,.047)
   for(let j=0;j<5;j++){
      const y=.356+j*.838
      box(g,0,y,0,.636,.184,.583,slate,IRON)
      B(g,0,y+.155,0,.837,.697,.861,j%2?0x798989:0xa5b4a9,.014,IRON)
      g.frame(0,0,Q*j,()=>{
         for(const s of BOTH){
            g.frame(.0,s*.436,s>0?0:PI,()=>{
               g.tri([-.406,y+.184,.013],[.378,y+.433,.013],[.409,y+.836,.013],0x72929a,IRON)
               level(g,84,()=>row(16,.034,u=>{
                  const x=.098+g.rand()*.215,v=.519+u
                  g.tri([x,y+v,.033],[x-.183-g.rand()*.254,y+v+.055,.033],[.354,y+v+.109,.033],vary(g,onyx,.22),IRON)
               }))
            })
         }
      })
   }
   stamp(g,-1.671,.137,.674,'凝固的风景')
}

function schoolLamp(ctx,g,x,z){
   box(g,x,.129,z,.701,2.211,.699,grey)
   box(g,x,2.321,z,.806,.157,.799,white)
   box(g,x,2.437,z,.442,.122,.454,lead,IRON)
   orb(g,x,2.723,z,.244,0xf1e7ca,6,10)
   lamp(ctx,g,x,2.654,z,.736)
}
function greyWall(g,x,z,w,h=2.513,showName=true){
   box(g,x,.13,z,w,h,.429,grey)
   box(g,x,.136+h,z,w+.064,.193,.506,shell)
   level(g,105,()=>{
      for(const t of BOTH){
         row(13,h/14,y=>F(g,x,y,z+t*.226,w,.026,0x504e47,STONE),.131+h/2)
         row(6,1.062,(u,i)=>{
            const d=h/14
            for(let j=0;j<14;j++){
               F(g,x+u+(j%2?.173:-.173)*w/8,.126+j*d,z+t*.241,.026,d,0x555752,STONE)
            }
         })
      }
   })
   if(showName){
      g.sign('清 华 大 学 附 属 小 学',x,1.857,z+.247,5.316,.699,0xe8ca8e)
      g.sign('Tsinghua University Primary School',x,1.223,z+.259,5.289,.201,cream)
   }
}
function entrance(ctx,g,f){
   // North wall of the gate, then a walkway between two open leaves.
   g.frame(-84.753,40.421,Q,()=>{
      greyWall(g,-.347,0,8.961,2.609)
      for(const x of [4.283,6.43,13.636,16.559])schoolLamp(ctx,g,x,0)
      for(const x of [5.361,15.063]){
         row(13,.132,u=>post(g,u+x,.138,0,.049,1.948,.066,shade))
         box(g,x,1.991,0,2.172,.148,.176,shade)
         box(g,x,.141,0,2.126,.447,.267,grey)
      }
      for(const s of BOTH)g.frame(9.981+3.592*s,-1.611,Q,()=>{
         row(18,.158,u=>post(g,u,.159,0,.063,1.917,.061,0x604339))
         for(const y of [.344,1.784,2.021])box(g,0,y,0,3.173,.069,.077,0x815348)
      })
   })
   level(g,184,()=>g.frame(-88.396,44.663,Q,()=>tower(g)))
   level(g,184,()=>g.frame(58.891,41.753,-Q,()=>moon(g)))
   g.frame(70.161,39.872,.0,()=>{
      greyWall(g,.0,.0,21.837,2.151,false)
      level(g,146,()=>{
         row(13,1.461,(x,i)=>{
            if(i>7)return
            for(const y of [.628,1.362]){
               F(g,x,y,.228,1.274,.649,i%3?0xab8858:0xb1aea2,IRON)
               F(g,x,y+.196,.244,1.004,.065,0x664a3d,IRON)
               F(g,x,y+.364,.244,.761,.105,0x654a3b,IRON)
            }
         })
         g.sign('清华大学附属小学',6.147,1.459,.247,6.041,.629,cream)
         g.sign('TSINGHUA UNIVERSITY PRIMARY SCHOOL',6.151,.883,.249,5.876,.211,cream)
      })
      for(const x of [-10.826,10.829])schoolLamp(ctx,g,x,.0)
   })
   for(const x of [67.853,75.974]){
      const z=37.217
      tree(ctx,g,x,z,12.338+4.619*g.rand(),'plane')
      gardenAt(ctx,g,x+.662,z,1.245,5,.139)
      gardenAt(ctx,g,x-.673,z,.914,0,.121)
      settee(ctx,g,x+.422,41.122,0,.139)
   }
   g.frame(52.011,39.607,-Q,()=>stamp(g,.0,.126,.0,'彼此的抵达'))
   plaza(f,-82.236,41.834,19.874,11.083,0xb2a189,.124,2.431)
   plaza(f,65.491,39.941,36.295,4.474,0xb3a58d,.124,2.062)
   // Charcoal kerbs curve away from the gangway on each side.
   edging(g,46.091,42.427,80.331,41.199,.147,.217,.144,grey)
   edging(g,-80.718,46.891,-58.076,46.139,.149,.194,.133,grey)
}
export function primaryArt(ctx){
   const b=primary,g=tile(ctx,b,'primary gateway pieces'),f=base(ctx,b,'gate footpath')
   for(const what of ['skipTree','skipGrass']){
      boundary(ctx,b,-91.367,34.996,81.324,46.249,what)
      boundary(ctx,b,-56.847,45.587,-24.346,47.125,what)
   }
   plaza(f,-13.316,39.943,132.713,7.347,0xb0a390,.116,3.685)
   plate(f,-42.902,44.491,30.557,3.814,0xa79d8a,paving,.117)
   entryGrass(ctx,g,f)
   allee(ctx,g,f)
   g.frame(17.189,38.738,PI,()=>mist(ctx,g))
   g.frame(-52.618,42.683,-.143,()=>foldedHome(g))
   level(g,184,()=>g.frame(-40.937,39.764,.383,()=>climbing(g)))
   entrance(ctx,g,f)
   g.emit();f.emit()
}
function entryGrass(ctx,g,f){
   plate(f,-41.108,39.994,9.809,5.768,0x768f4b,grass,.126)
   for(const z of [37.178,42.671])edging(g,-46.011,z,-36.226,z,.162,.194,.127,grey)
   for(const x of [-73.683,-59.173,-46.188]){
      const z=x< -56?37.579:44.891
      tree(ctx,g,x,z,10.209+g.rand()*4.446,x< -56?'plane':'ginkgo')
      gardenAt(ctx,g,x-.189,z,1.118,6,.137)
   }
}
