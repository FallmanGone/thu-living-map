// Tsinghua University High School, west stand. The stored footprint is an
// L. The short southern turn belongs to the service rooms. The running
// track faces the long side, with entry openings below the seats.
import {
  tile,base,buildings,fields,plate,paving,tartan,local,B,F,PI,Q,BOTH,box,post,orb,level,row,
  segment,face,IRON,WOOD,STONE,GLASS,DARK,tint,vary,lamp,sin,max,abs,gardenAt,boundary,tree,settee,
  vertex,indices
} from './westfieldKit.js'
import {rails,seats,wicket} from './westfieldStands.js'
import {plaza,glassDoor,vent,stairs} from './westfieldModern.js'
import {fence,flood,kiosk,netNotice} from './westfieldFence.js'
import {courtSet} from './westfieldCourts.js'
import {training,goals,hurdles,jumps,cones} from './westfieldPitch.js'
import {exercise,notice,vending} from './westfieldPractice.js'
import {waste,hedge} from './westfieldYard.js'

const steel=0x849692,chrome=0xbac3bc,lead=0x707a77,slate=0x4a5151,bath=0x719699
const concrete=0xb7ad9c, pale=0xd1c8b4, sand=0xd4b684, grey=0x908679
const vermilion=0xc45738,red=0x9e4736,copper=0xab543d,brick=0xb56549
const amber=0xeaae3f, blue=0x45809d, ruby=0xcb4532, pink=0xc66b58
const shell=0xe8e3d5,ivory=0xe7d6b9,pine=0x486559
const tar=0x4a5659, ink=0x44464a, saffron=0xf9cf66, violet=0x8f4e8c
const length=165.64,H=.5*length,X=8.817,W=6.389,depth=4.882
const steps=9,run=.821,rise=.379,deck=2.527,top=deck+steps*rise
const first=3.425,last=first-steps*run

// The peak of each truss follows a shallow camber. Between trusses the
// cream fabric falls down to the drain held by the X at the back. Two
// openings mark the front cable and the join of neighbouring sails.
function contour(r){
   return 10.646+2.207*r+.716*sin(PI*r)
}
function membrane(u,r){
   const v=abs(u),q=1.-v
   const draw=(1.-v*v)*(.513+.373*(1-r))+.446*q
   const edge=4*v*q
   const y=contour(r)-draw*(.814+.961*(1-r)*(1-r))
   const Z=-5.714+r*13.193-.364*(2*r-1.)*edge
   const opening= .238*max(0,1-v*8)**.5+.203*max(0,1-q*8)**.5
   return [W*.5*u,y,Z-opening*r**6]
}
function cloth(g,D,U){
   const buffer=g.buf.get(g.layer,g.useDetail)
   const n=U+1
   for(const t of BOTH){
      const base=buffer.pos.length/3
      for(let i=0;i<=D;i++){
         const v=i/D
         for(let j=0;j<=U;j++){
            const u=j/U
            const p=membrane(t*u,v)
            const h=.006
            const rise=(membrane(u+h,v)[1]-membrane(u,v)[1])/(h*.5*W)
            const slope=(membrane(u,v+h)[1]-membrane(u,v)[1])/(h*13.193)
            const c=tint(shell,.923+.063*u+.022*v)
            vertex(g,buffer,...p,-t*rise,1,-slope,c,STONE)
            if(i&&j){
               const k=base+i*n+j
               indices(buffer.idx,k-n-1,k-1,k,k-n,t<0)
            }
         }
      }
   }
}
function sail(g){
   level(g,267,()=>cloth(g,9,8))
   level(g,-267,()=>cloth(g,4,2))
   // Cables and sewn bands are retained at a scale where the points
   // between each bay are still visible.
   level(g,146,()=>{
      for(const s of BOTH){
         for(let i=0;i<8;i++)segment(g,membrane(s*i/8,1),membrane(s*(i+1)/8,1),.048,steel)
         for(const j of [2,4,6]){
            const pt=(u,i)=>{
               const p=membrane(s*u/8,i/9)
               p[1]+=.027
               return p
            }
            for(let i=0;i<9;i++){
               g.quad(pt(j-.057,i),pt(j+.057,i),pt(j+.057,i+1),pt(j-.057,i+1),0xc6bfaf,STONE)
            }
         }
      }
      segment(g,[0,8.206,-5.636],[0,8.089,-4.391],.198,lead)
      g.cyl(0,8.134,-5.431,.199,.289,.203,steel,9,IRON)
      for(const s of BOTH)segment(g,[0,8.202,-4.371],[s*W/2,top+.267,-4.371],.133,chrome)
   })
   // The tie under the copper-coloured edge is continuous across bays.
   box(g,0,8.112,-4.459,W,.154,.131,chrome,IRON)
   box(g,0,11.014,4.645,W,.094,.123,chrome,IRON)
   level(g,84,()=>{
      for(const s of BOTH){
         segment(g,[0,8.136,-4.411],[s*W/2,9.783,-4.411],.097,chrome)
         segment(g,membrane(0,1),[0,11.016,4.616],.047,steel)
      }
      g.cyl(0,11.723,7.233,.069,.072,.154,lead,6,IRON)
   })
}
function mast(g){
   const z=-4.37,zenith=contour(.101)
   post(g,0,11.017,4.647,.103,1.329,.121,chrome)
   const profile=(r,k)=>[.0,contour(r)-.094-(k?1.024-.931*r**3:0),-5.681+r*13.137]
   level(g,-184,()=>{
      post(g,0,top,z,.191,zenith-top-.123,.193,chrome)
      for(let i=0;i<4;i++)segment(g,profile(i/4,0),profile((i+1)/4,0),.177,steel)
   })
   level(g,184,()=>{
      const n=12
      for(const u of [-.211,.211])g.cyl(u,top,z,.103,.112,zenith-top-.117,chrome,7,IRON)
      for(let j=0;j<n;j++){
         const a=j/n,b=(j+1)/n
         for(const k of [0,1])segment(g,profile(a,k),profile(b,k),k?.144:.096,k?chrome:steel)
         segment(g,profile(a,j%2),profile(b,1-j%2),.084,steel)
         if(j%2===0)segment(g,profile(a,0),profile(a,1),.073,steel)
      }
   })
   level(g,84,()=>{
      g.cyl(0,top+.037,z,.426,.393,.164,steel,8,IRON)
      for(let j=0;j<3;j++)box(g,0,top+1.142+j*1.183,z,.518,.073,.151,chrome,IRON)
      for(const t of BOTH){
         const p=[.186*t,zenith-.731,z],a=[t*.934,8.079,z]
         g.beam(p,a,.045,steel,5,IRON)
         g.beam(p,profile(.218,0),.047,chrome,5,IRON)
      }
      g.cyl(.0,12.645,7.446,.083,.086,.262,steel,6,IRON)
   })
}
function trackLight(g){
   level(g,267,()=>{
      post(g,0,10.89,4.656,.107,1.212,.138,steel)
      box(g,0,10.539,4.625,.917,.341,.589,lead,IRON)
      g.quad([-.384,10.518,4.833],[.384,10.518,4.833],[.384,10.849,4.983],[-.384,10.849,4.983],0xf6f3db,17)
      for(const s of BOTH)box(g,s*.416,10.249,4.834,.089,.597,.397,chrome,IRON)
   })
}
function tent(ctx,g){
   row(23,W,(x,i)=>{
      ctx.repeat('school sail',sail,g,x,0,0)
      ctx.repeat('school truss',mast,g,x-W/2,0,0)
      if(i%3===2)ctx.repeat('school box light',trackLight,g,x,0,0)
   },X)
   ctx.repeat('school truss',mast,g,X+11.5*W,0,0)
}

function seatsAndSteps(g){
   const companion=1.174
   for(const [x,w,n] of [[-.5*companion,W-companion,steps],[(W-companion)/2,companion,steps*2]]){
      level(g,-184,()=>{
         g.quad([x-w/2,deck,first],[x+w/2,deck,first],[x+w/2,top,last],[x-w/2,top,last],n>9?pale:concrete,STONE)
      })
      level(g,184,()=>{
         const dy=(top-deck)/n,t=(first-last)/n
         for(let j=0;j<n;j++){
            const y=deck+j*dy,z=first-j*t
            F(g,x,y,z,w,dy,concrete,STONE)
            g.flat(x,y+dy,z-t/2,w,t,pale,0,STONE)
         }
      })
      if(n>9)level(g,105,()=>{
         for(let j=0;j<n;j++)g.flat(x,deck+.008+(j+1)*rise/2,first-j*run/2-.061,w,.093,ivory,0,STONE)
      })
   }
}
function galleryBay(ctx,g,x,i){
   const tint=i<5||i>17?blue:i<9||i>13?amber:ruby
   ctx.repeat('school bleachers',seatsAndSteps,g,x,.0,.0)
   for(let j=0;j<steps;j++)seats(ctx,g,x-.591,deck+rise*(j+1)+.014,first-run*(j+.589),5.129,tint,.557)
   if((i%5===2||i===9||i===12)&&i!==11){
      const u=x+W/2-.165
      level(g,146,()=>{
         segment(g,[u,deck+.952,first],[u,top+.957,last],.078,chrome)
         row(5,1,(v,j)=>post(g,u,deck+rise*(j*2),first-run*(j*2),.069,.98,.076,steel))
      })
   }
}
function galleryWall(g,gate=false){
   const w=W-.005,z=depth-.172
   const left=(w-3.137)*.5
   for(const s of BOTH){
      const d=gate?left:w/2,x=s*(w-d)/2
      F(g,x,.049,z,d,2.364,brick,STONE)
      F(g,x,.052,z+.026,d,.587,pale,STONE)
      F(g,x,2.087,z+.021,d,.253,ivory,STONE)
      level(g,105,()=>{
         row(9,d/9,u=>F(g,x+u,.661,z+.016,.023,1.424,copper,STONE))
         row(5,.229,h=>F(g,x,h,z+.022,d,.023,red,STONE),1.329)
      })
   }
   F(g,0,2.293,z,w,.229,pale,STONE)
   post(g,-w/2,.052,z+.003,.26,2.465,.201,ivory,STONE)
   if(gate){
      // A genuine recess, with a landing and a doorway at the far end.
      F(g,0,.104,z-1.749,3.172,2.337,0x574740,STONE)
      for(const s of BOTH){
         g.frame(1.569*s,z-.853,Q,()=>{
            F(g,.0,.089,0,1.769,2.224,copper,STONE)
            F(g,.0,.091,s*.012,1.765,.541,concrete,STONE)
         })
      }
      box(g,0,.122,z-.89,3.147,.219,1.71,concrete)
      box(g,0,2.265,z-.862,3.151,.134,1.768,pale)
      glassDoor(g,.0,.342,z-1.674,2.714,1.926,2,slate,false)
      F(g,.0,2.246,z+.11,.747,.223,blue,IRON)
      level(g,146,()=>box(g,.0,2.258,z-.484,1.198,.067,.183,shell,6))
   }else{
      wicket(g,.0,.934,z+.052,5.526,1.182,bath,6,DARK,1)
      level(g,84,()=>row(23,.231,x=>F(g,x,.909,z+.172,.037,1.214,chrome,IRON)))
   }
   rails(g,.0,deck,depth+.131,w,1.039,steel,1.235,true)
   level(g,146,()=>row(5,W/5,x=>box(g,x,deck-.327,depth,.118,.256,.547,shell)))
}
function galleryBack(g,entered){
   const w=W-.017
   F(g,0,.049,0,w,top-.046,0xb6614c,STONE)
   F(g,0,.044,.042,w,.701,concrete,STONE)
   F(g,0,2.361,.023,w,.321,pale,STONE)
   F(g,0,4.891,.024,w,.254,0xb9aba0,STONE)
   post(g,w/2,.093,.039,.264,top-.099,.351,concrete,STONE)
   if(entered){
      glassDoor(g,.0,.207,.143,3.346,2.178,3,bath,true)
      box(g,0,2.323,.431,3.971,.249,1.017,pale)
      box(g,0,.069,.331,3.591,.136,.616,grey)
   }else wicket(g,.0,1.056,.138,4.821,1.19,bath,5,GLASS)
   wicket(g,.0,3.021,.083,4.711,1.668,bath,5,DARK)
   level(g,146,()=>{
      row(3,2.072,u=>F(g,u,5.156,.031,.031,.631,copper,STONE))
      box(g,w/2,.099,.243,.104,top-.147,.114,chrome,IRON)
      for(let i=0;i<4;i++)box(g,w/2,.608+1.646*i,.238,.137,.062,.153,lead,IRON)
   })
}
function announcement(ctx,g){
   // Red tiled lower rostrum, a six-pane commentary cabin and a
   // broad table below. The writing on race-day banners changes.
   g.frame(X,0,0,()=>{
      const W=10.327
      box(g,0,deck,-1.145,W,2.378,5.642,concrete)
      F(g,0,deck+.161,1.691,W,2.087,brick,STONE)
      F(g,0,deck+1.752,1.709,W,.331,ivory,STONE)
      F(g,0,deck+.238,1.707,W,.134,0x923c31,STONE)
      for(const s of BOTH){
         stairs(g,s*5.722,1.471,.989,deck+2.348,2.496,deck,pale,true,14)
      }
      box(g,0,deck,3.237,10.349,.186,3.121,grey)
      box(g,0,deck+.171,3.187,10.352,.064,3.253,0x9f7660,WOOD)
      box(g,0,deck+.214,3.662,7.731,.762,.671,0x9e3432,WOOD)
      box(g,0,deck+.979,3.671,7.86,.091,.843,vermilion,WOOD)
      row(8,.887,x=>{
         B(g,x,deck+.249,2.626,.626,.951,.451,ruby,.14,WOOD)
         level(g,84,()=>{
            box(g,x,deck+1.08,3.861,.327,.136,.061,pale,IRON)
            box(g,x+.264,deck+1.081,3.671,.078,.164,.079,0x88bac2,IRON)
         })
      })
      const y=deck+2.347
      box(g,0,y,-1.774,W-1.242,3.021,4.993,0xd3c9b2)
      box(g,0,y+2.824,-1.783,W-.996,.191,5.272,shell,IRON)
      box(g,0,y-.197,-1.81,W+.137,.214,7.129,pale)
      for(const s of BOTH){
         g.frame(0,s>0?.749:-4.287,s>0?0:PI,()=>{
            wicket(g,0,y+.726,0,W-1.491,1.911,0x779aa3,7,GLASS,0)
            for(const t of BOTH)post(g,t*2.916,y-.083,.078,.289,3.007,.276,0xeee7da,STONE)
            box(g,0,y+.572,.025,W-1.448,.163,.137,slate,IRON)
         })
         g.frame(s*4.584,-1.714,-s*Q,()=>wicket(g,0,y+.753,0,4.353,1.863,bath,4))
      }
      level(g,146,()=>row(22,.451,u=>F(g,u,deck+.207,1.723,.026,1.515,copper,STONE)))
      box(g,0,y-.353,1.836,10.891,.876,.095,violet,WOOD)
      F(g,0,y-.29,1.9,10.778,.039,amber,IRON)
      g.sign('自强不息   厚德载物',0,y+.116,1.918,5.641,.617,cream)
      for(const s of BOTH)lamp(ctx,g,s*3.876,deck+1.437,1.83,.486)
   })
}
const cream=0xf4e8c8
function wing(ctx,g){
   // South end folded around the corner of the court. The roof is a
   // shallow paved deck with a low return wall and an outside stair.
   const x=-H-7.15,z=3.951,A=14.322,D=17.634
   box(g,x,.071,z,A,2.479,D,copper)
   box(g,x,2.484,z,A+.224,.191,D+.218,pale)
   box(g,x,2.669,z,A,.082,D,0xb7856e)
   for(const t of BOTH){
      g.frame(x,z+D*t/2,t>0?0:PI,()=>{
         F(g,0,.123,.027,A,.391,concrete,STONE)
         for(const s of BOTH)wicket(g,4.826*s,.796,.057,3.927,1.27,bath,4)
         glassDoor(g,.0,.141,.139,2.768,2.25,2,bath,false)
         box(g,0,2.263,.216,3.356,.194,.779,chrome,IRON)
         lamp(ctx,g,.0,2.264,.516,.466)
         rails(g,0,2.749,.0,A,.924,steel,1.497,true)
      })
      g.frame(x+t*A*.5,z,-t*Q,()=>{
         if(t<0){
            row(3,5.494,q=>wicket(g,q,1.046,.149,4.646,1.136,pine,4))
            rails(g,0,2.753,.029,D,1.044,steel,1.504,true)
         }else{
            vent(g,-5.615,.791,.117,4.025,1.447,.238,lead)
            rails(g,-4.923,2.753,.027,7.812,1.017,steel,1.364,true)
         }
      })
   }
   // The west-side connection is flat. The east-side connection
   // has steps within the open strip between building and track.
   const l=H+X-11.5*W
   const centre=-H+l*.5
   box(g,centre,.046,0,l,deck-.055,depth*2,copper)
   for(const s of BOTH){
      g.frame(centre,s*depth,s>0?0:PI,()=>{
         box(g,0,.108,.031,l,.526,.164,pale)
         row(3,l/3,x=>s<0?wicket(g,x,.949,.158,l/3-.618,1.181,bath,5,GLASS):vent(g,x,.822,.167,l/3-.912,1.261,.205,lead))
         if(s<0)rails(g,0,deck,0,l,1.055,steel,1.343,true)
         else rails(g,2.537,deck,0,l-5.078,1.055,steel,1.343,true)
      })
   }
   plate(g,centre,.0,l,depth*2,0xb68067,STONE,deck+.013)
   stairs(g,-H+2.513,depth,4.515,deck,5.723,.113,concrete,true,15)
   g.frame(-H+10.494,-depth,PI,()=>notice(ctx,g,0,.249))
   vending(ctx,g,-H+12.162,depth+.669)

}

function stand(ctx){
   const b=buildings[568],g=tile(ctx,b,'b568 grandstand',125),f=base(ctx,b,'middle school circulation')
   boundary(ctx,b,-9.963,-91.237,1.541,90.672)
   boundary(ctx,b,-9.764,-90.841,1.948,91.124,'skipGrass')
   g.frame(-3.929,-7.17,-Q,()=>{
      const start=X-11.5*W,end=X+11.5*W
      const L=end-start
      box(g,X,deck-.149,0,L,.151,2*depth+.283,pale)
      plate(g,X,.0,L,2*depth+.212,0xc7bbab,STONE,deck+.007)
      box(g,X,top-.193,(last-depth)/2,L,.197,depth+last+.055,pale)
      box(g,X,top-.16,-depth,L,.112,.223,shell)
      row(23,W,(x,i)=>{
         const gate=i%5===3||i===6||i===16
         ctx.repeat('school front '+gate,o=>galleryWall(o,gate),g,x,0,.0)
         ctx.repeat('school rear '+gate,o=>galleryBack(o,gate),g,x,0,-depth,PI)
         if(gate){
            lamp(ctx,g,x,2.121,depth+.23,.419)
            lamp(ctx,g,x,2.163,-depth-.524,.301)
            if(i%2!==0){
               waste(ctx,g,x+2.398,depth+.429)
               training(ctx,g,x-2.315,depth+.297,.0,.123,'football')
            }
         }
         if(i!==10&&i!==11)galleryBay(ctx,g,x,i)
         if(!gate&&i%2===0){
            const z=-5.284
            box(g,x,.117,z,3.784,.353,.451,0x95654b,WOOD)
            gardenAt(ctx,g,x-.754,z,.493,5,.427)
            gardenAt(ctx,g,x+.679,z,.531,4,.431)
            gardenAt(ctx,g,x+.077,z,.441,0,.422)
         }
      },X)
      // The last rises have a sloping side plate. Two vertical slots
      // give depth to the stair entrances at the north end.
      for(const s of BOTH){
         g.frame(s<0?start:end,0,Q,()=>{
            const flank=[[-depth,deck],[first,deck],[first,deck+rise],[last,top],[-depth,top]]
            face(g,flank,[],.0,concrete,STONE)
            segment(g,[first,deck+rise,.0],[last,top+.127,.0],.191,shell)
         })
      }
      g.frame(end,.0,-Q,()=>{
         F(g,0,.118,.088,depth*2,deck-.212,copper,STONE)
         wicket(g,2.982,1.041,.192,2.943,1.189,bath,3)
         glassDoor(g,-1.762,.132,.197,3.949,2.137,4,pine,false)
         box(g,-1.859,2.189,.471,4.319,.207,.913,pale)
         box(g,0,2.382,.156,depth*2+.069,.208,.381,shell)
      })
      const gap=H-end
      box(g,(end+H)/2,.063,0,gap,.181,depth*2,concrete)
      g.frame(-W*.5,0,0,()=>announcement(ctx,g))
      tent(ctx,g)
      wing(ctx,g)
      seats(ctx,g,X-W*.5-3.081,.143,depth+.431,5.131,ruby,.553)
      for(const t of BOTH)g.frame(X-W*.5+t*5.689,.0,Q,()=>{
         const X0=first+.818
         segment(g,[X0,deck+1.014,0],[first,deck+1.18,0],.067,chrome)
         segment(g,[first,deck+1.181,0],[last,top+.938,0],.069,chrome)
         level(g,146,()=>row(5,1,(q,j)=>post(g,first-j*1.642,deck+.743*j,0,.079,1.163,.071,steel)))
      })
   })
   f.frame(-3.929,-7.17,-Q,()=>{
      plate(f,0,5.965,166.694,2.891,0x6d8172,tartan,.113)
      plaza(f,-91.059,7.626,26.924,29.113,0xb39d84,.118)
      plate(f,.0,-5.296,length,1.126,0xb89f89,paving,.123)
      plate(f,86.304,0,7.124,10.326,0xad9982,paving,.118)
   })
   g.emit();f.emit()
}

function jumpLanes(f){
   const x=49.239
   for(const s of BOTH){
      plate(f,x,s*38.536,3.932,8.249,0x796c57,22,.131)
      plate(f,x,s*38.536,3.447,7.959,sand,22,.134)
      plate(f,x,32.419*s,3.696,.332,ivory,tartan,.136)
      plate(f,x,32.716*s,3.685,.119,ink,tartan,.139)
      level(f,105,()=>row(37,.169,t=>plate(f,x-1.417+2.798*f.rand(),s*38.536+t,.327,.136,vary(f,0xc49f74,.177),22,.149,f.rand()*PI)))
   }
   for(const dx of [-1.648,-.411,.411,1.648])plate(f,x+dx,0,.094,68.449,cream,tartan,.14)
}
function courtColours(f,x,z,a){
   // Yellow transverse training lines on top of the white basketball set.
   f.frame(x,z,a,()=>{
      for(const s of BOTH){
         plate(f,0,8.926*s,8.974,.094,saffron,tartan,.15)
         plate(f,0,2.924*s,8.974,.094,saffron,tartan,.15)
         plate(f,4.485*s,0,.095,17.974,saffron,tartan,.15)
      }
   })
}
function fenceLine(ctx,g){
   const H=3.916
   fence(ctx,g,-20.916,-126.717,45.606,-127.41,H)
   fence(ctx,g,45.606,-127.41,49.514,-76.592,H)
   fence(ctx,g,49.976,-70.138,56.237,57.473,H)
   fence(ctx,g,56.237,57.473,56.483,94.178,H)
   fence(ctx,g,56.483,94.178,-34.968,91.16,H)
   fence(ctx,g,-20.917,-126.717,-20.117,-111.617,H)
   fence(ctx,g,-20.117,-106.991,-19.904,-90.231,H)
   fence(ctx,g,-47.517,-74.406,-48.106,-80.639,H)
   fence(ctx,g,-48.106,-80.639,-24.049,-82.779,H)
   for(const s of BOTH){
      fence(ctx,g,-32.742,s*54.792,-5.817,s*54.792,H)
      fence(ctx,g,5.732,s*54.792,32.671,s*54.792,H)
      g.frame(s*18.222,54.941,PI,()=>netNotice(g,0,0,0,'爱护场地'))
      for(const t of BOTH){
         const x=s>0?51.288+t*2.632:-44.293,z=s>0?61.716*t:t*76.258
         flood(ctx,g,x,z,s>0?Q+t*.743:-Q-t*.713,true,.119)
      }
   }
   for(const x of [-12.848,17.092,40.973]){
      flood(ctx,g,x,-124.47,0,false,.119,1.148)
   }
   for(const z of [-49.719,8.773,57.712]){
      const x=55.598+.048*z
      tree(ctx,g,x,z,11.842+g.rand()*3.413,'plane')
      gardenAt(ctx,g,x-.378,z,.938,6)
      gardenAt(ctx,g,x+.361,z+.889,.884,4)
   }
   for(const x of [-16.437,-5.921,12.728,18.527,28.337,41.638]){
      const z=-129.054+g.rand()*.616
      tree(ctx,g,x,z,9.723+g.rand()*3.749,x<0?'scholar':'plane')
      gardenAt(ctx,g,x,z,.877,4)
   }
   for(const x of [-34.887,-27.418,-16.511,-9.767,3.72,14.38,32.687,43.91,52.854]){
      const z=95.16+.024*x+g.rand()*.621
      tree(ctx,g,x,z,10.159+g.rand()*3.492,x<0?'ginkgo':'scholar')
      gardenAt(ctx,g,x-.237,z+.276,1.175,5)
   }
   for(const z of [-8.733,5.118,11.871,22.269,39.691,46.132,51.889]){
      const x=-64.353-(.029*z+g.rand())
      tree(ctx,g,x,z,8.973+g.rand()*5.233,z>28?'scholar':'plane')
      gardenAt(ctx,g,x+.571,z+.422,1.112,6)
      if(z>0)gardenAt(ctx,g,x-.643,z-1.101,1.219,0)
   }
   for(const z of [18.486,28.438,35.617]){
      settee(ctx,g,-65.247,z,-Q,.125)
      plate(g,-65.421,z,3.167,4.177,0xb39a7c,paving,.111)
   }
   hedge(ctx,g,-65.121,5.262,-66.022,14.949,.882,1.289,.113)
   hedge(ctx,g,-66.822,38.402,-66.623,52.123,.991,1.369,.083)
   hedge(ctx,g,55.837,.319,57.981,39.174,.993,1.247,.077)
   hedge(ctx,g,5.264,95.396,32.415,96.543,.898,1.186,.086)
}
function benchKit(ctx,g){
   jumps(ctx,g,38.292,78.473,.182,2)
   training(ctx,g,22.311,-58.836,.577,.132,'basket')
   training(ctx,g,-32.874,17.734,.455)
   training(ctx,g,28.994,-113.896,-.074,.125,'basket')
   for(const t of BOTH){
      hurdles(ctx,g,-29.149+t*1.98,-73.733,.219,6,.126)
      cones(ctx,g,48.324,67.187+t*2.024,-Q,5,.581)
      settee(ctx,g,t<0?-17.742:27.64,-123.334)
   }
   exercise(ctx,g,33.512,-80.476,.0,.127)
   kiosk(g,48.717,-78.383,Q,'清华附中操场',.122)
   waste(ctx,g,48.883,-82.218)
   netNotice(g,53.761,16.604,Q)
   for(const x of [-8.165,10.892]){
      settee(ctx,g,x,89.116,PI,.118)
      settee(ctx,g,x+3.329,89.116,PI,.118)
   }
   // In the recess between the older basketball gym and the west stand,
   // the paved lane turns round the sharp corner of the painted apron.
   plate(g,-38.977,-83.496,17.852,5.097,0xb3a184,paving,.109)
   plate(g,-20.613,-89.673,4.447,5.813,0xb3a184,paving,.109)
   row(3,2.163,u=>{
      g.cyl(37.217+u,0,88.489,.103,.078,11.47,chrome,9,IRON)
      box(g,37.217+u,.116,88.489,.634,.29,.511,grey)
      level(g,146,()=>orb(g,37.217+u,11.48,88.489,.141,amber,IRON,8))
   })
}
export function schoolTrack(ctx,b){
   stand(ctx)
   const court=courtSet(ctx,b,'middle school fields')
   const {g,f}=court
   for(const what of ['skipGrass','skipTree','skipLamp']){
      boundary(ctx,b,-47.571,-79.562,49.919,89.478,what)
      boundary(ctx,b,-20.27,-127.444,46.248,-79.523,what)
      boundary(ctx,b,48.979,-39.53,54.641,91.529,what)
   }
   jumpLanes(f)
   fenceLine(ctx,g)
   goals(ctx,g,b)
   benchKit(ctx,g)
   for(const i of [131,132,133,134,123,124,169,170]){
      const q=fields[i],[x,z]=local(q.x,q.z,b),full=i>130&&i<135
      const w=(full?q.w:q.d)-.458,d=(full?q.d:q.w)-.537,a=q.a-b.a+(full?0:Q)
      court.basket(x,z,[full?0xc4644d:0xc97f61,full?0x669173:0x769175],w,d,a)
      if(full)courtColours(f,x,z,a)
   }
   court.emit()
}
