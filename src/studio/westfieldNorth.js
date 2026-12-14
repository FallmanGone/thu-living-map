// North Gymnasium, 2022. The long screen walls of the ice-hall and
// the pearly box of the racquet courts stand on the same concourse.
// Seen from the south it is terraced, from the north almost full height.
import {
  tile,base,buildings,plate,paving,B,F,PI,Q,BOTH,box,post,level,row,bead,segment,pick,face,IRON,
  WOOD,STONE,GLASS,DARK,vary,lamp,sin,abs,round,gardenAt,bikeStop,boundary,tree,settee
} from './westfieldKit.js'
import {vault,vaultEnd,profile} from './westfieldSpan.js'
import {rink} from './westfieldRink.js'
import {northCliff} from './westfieldClimb.js'
import {wicket} from './westfieldStands.js'
import {waste} from './westfieldYard.js'
import {kiosk} from './westfieldFence.js'
import {
  ledge,shell,sock,taupe,linen,steel,chrome,lead,slate,vent,entry,gallery,stairs,granite,plaza
} from './westfieldModern.js'
const cream=0xded8c8,ice=0xcbd1c5,warm=0xc9b69d,stone=0xd1c8b5,rim=0xa9aaa1
const wood=0x9b6345,walnut=0x884f32,reed=0xa87851
const steelBlue=0x708d90,green=0x537e81,grey=0x505c5e,tone=0x4b7279,dark=0x3e5663
const left=-20.473,right=77.119,front=14.369,rear=-30.718
const Y=5.458,top=13.294,mid=(front+rear)/2,pivot=(left+right)/2

function tin(ctx,g){
   const W=102.283,D=50.931
   box(g,pivot,top-.601,mid,W,.527,D,0xafb0a8,IRON)
   box(g,pivot,top-.144,mid,W+.291,.144,D+.292,0xc4c5b9,IRON)
   row(23,W/23,x=>g.flat(x+pivot,top+.007,mid,.042,D,0x909388,0,IRON))
   const L=85.611,d=45.753
   vault(ctx,g,'north',pivot,mid,L,d,top+.612,3.844,0xa8b6b5,false,false,1.062)
   for(const s of BOTH){
      const x=pivot+s*L/2
      vaultEnd(g,x,mid,s,d,top+.612,3.844,top-.103,0x9caba9,true)
      // A service cowl with a grilled middle projects at each end.
      g.frame(x,mid,-Q*s,()=>{
         const {roof}=profile(top+.612,d,3.844)
         const n=30
         for(let i=0;i<n;i++){
            const a=d*(i/n-.5),b=a+d/n,y=roof(a)-.118,h=roof(b)-.118
            if(i<8||i>=22){
               g.quad([a,y,.002],[b,h,.002],[b,h,5.102],[a,y,5.102],0xa4aba2,IRON)
               g.quad([a,top,5.102],[b,top,5.102],[b,h,5.102],[a,y,5.102],0x879593,IRON)
               level(g,146,()=>box(g,a,y-.037,2.576,.084,.129,5.144,chrome,IRON))
            }else{
               const u=(a+b)/2,H=roof(u)-.181
               box(g,u,H-.121,2.58,.28,.227,5.124,lead,IRON)
               segment(g,[a,y,5.026],[b,h,5.026],.131,chrome)
               level(g,146,()=>{
                  post(g,u,top,5.063,.091,H-top,.133,steel)
                  F(g,u,top+.087,5.092,b-a-.079,H-top-.119,slate,IRON)
               })
            }
         }
      })
   }
   for(const s of BOTH){
      g.frame(pivot,s>0?front:rear,s>0?0:PI,()=>{
         level(g,184,()=>{
            row(24,4.153,u=>{
               g.flat(u,top-.607,1.361,.049,2.908,slate,0,IRON)
               if(abs(u)<47)box(g,u,top-.673,1.448,.311,.077,.313,linen,IRON)
            })
         })
      })
   }
}
// The blonde fins are in projecting panels set inside dark window walls,
// with a band of mirrored blue visible above, below and on both sides.
function woodPanel(g,tall){
   const H=tall?8.233:5.398,W=5.266
   box(g,0,.026,.114,W,H,.314,0x71644e,IRON)
   F(g,0,.143,.284,W-.237,H-.263,0xc4ac88,WOOD)
   const n=tall?5:4
   level(g,267,()=>{
      row(16,.309,(u,i)=>{
         const c=pick(g.rand,[0xb49a76,0xc0ab8a,0xb79776,0xd6c4a0,0x997d5b])
         F(g,u,.134,.299,.283,H-.241,c,WOOD)
      })
      row(n+1,(H-.147)/n,v=>bead(g,0,H*.5+v,.384,W,.081,.447,0x4e4c47,IRON))
   })
   level(g,146,()=>{
      for(const s of BOTH)post(g,s*(W/2-.061),.046,.111,.121,H-.037,.451,grey)
      row(9,.544,u=>post(g,u,.11,.314,.048,H-.157,.081,0xead4a6,WOOD))
   })
}
function colonnade(ctx,g,x,y,z,a,W,number,tall){
   g.frame(x,z,a,()=>{
      const step=W/number,h=top-y-.617
      F(g,0,y,0,W,h,dark,IRON)
      row(number,step,(u,i)=>{
         F(g,u,y+.107,.039,step-.533,h-.179,vary(g,i%2?steelBlue:tone,.091),DARK)
         const below=tall?2.992:.633
         if(tall)wicket(g,u,y+.076,.064,step-.653,2.798,green,4,i%5?DARK:GLASS)
         post(g,u-step*.5,y,.329,.772,h,.749,ice,STONE)
         level(g,146,()=>{
            row(4,(step-.948)/5,t=>post(g,u+t,y+.051,.12,.077,h-.107,.133,slate))
            row(5,h/6,t=>F(g,u,y+h/2+t,.162,step-.735,.072,slate,IRON))
         })
         ctx.repeat('north timber '+tall,o=>woodPanel(o,tall),g,u,y+below,.414)
      })
      post(g,W/2,y,.319,.751,h,.776,ice,STONE)
      box(g,0,top-1.182,.297,W+.716,.579,.749,cream)
      if(tall)box(g,0,y,.123,W,.356,.887,stone)
   })
}
function solidWalls(ctx,g){
   // The recessed south windows have deep slab-like metal fins.
   const L=right-left,D=front-rear
   box(g,pivot,.0,mid,L-.021,top-.838,D-.019,0xd0d0c5)
   g.frame(pivot,rear,PI,()=>{
      colonnade(ctx,g,0,.126,0,0,L-4.234,14,true)
      for(const s of BOTH)granite(g,(L/2-1.05)*s,.123,.426,2.123,top-.819,.863,cream,1.153,2.458)
   })
   g.frame(right,mid,-Q,()=>{
      colonnade(ctx,g,0,.12,.016,0,D-3.483,6,true)
      for(const s of BOTH)granite(g,(D/2-.903)*s,.122,.429,1.824,top-.824,.86,cream,1.177,2.489)
   })
   g.frame(left,mid,Q,()=>{
      colonnade(ctx,g,-3.976,Y,.023,0,D-10.379,5,false)
      granite(g,-D/2+1.145,Y,.374,2.291,top-Y-.707,.89,cream,1.236,2.166)
      const x=17.078
      entry(ctx,g,x,Y,.127,5.694,'',true,4.192)
      wicket(g,x,Y+4.254,.121,5.858,2.751,steelBlue,4)
      for(const s of BOTH)granite(g,x+3.593*s,Y,1.384,1.163,6.572,2.764,cream,1.103,2.458)
      box(g,x,Y+5.73,1.436,8.376,1.021,3.118,cream)
      box(g,-4.578,Y+.119,1.551,31.102,.646,2.158,rim)
      gallery(g,-4.579,Y+.766,2.452,31.037,.873,.614,slate)
      granite(g,21.91,Y,.329,1.389,7.168,.767,cream,1.276,2.879)
   })
   g.frame(pivot,front,0,()=>{
      F(g,0,Y,.037,L,top-.696-Y,green,DARK)
      row(39,L/39,(x,i)=>{
         F(g,x,Y+.067,.086,L/39-.095,top-Y-.791,vary(g,tone,.089),i%8?DARK:GLASS)
         post(g,x-L/78,Y,.132,.123,top-.693-Y,.127,grey)
         level(g,184,()=>row(5,1.029,v=>F(g,x,Y+3.74+v,.197,L/39,.074,grey,IRON)))
      })
   })
}
function plazaFins(g){
   box(g,0,0,.212,.147,4.694,.459,0x6c888a,IRON)
   box(g,0,.043,.472,.131,4.591,.173,0xa1afa7,IRON)
   level(g,146,()=>{
      for(const t of [1.638,3.043])box(g,0,t,.489,.189,.091,.188,grey,IRON)
   })
}
function galleryWall(ctx,g){
   // The changing rooms sit behind a rose-beige plinth, with the signed
   // white return cantilevered out from the western corner.
   const W=30.336,x=left-1.786+W/2,z=20.112
   box(g,x,Y+.571,z,W,5.714,.643,0xd9d7cb)
   box(g,x+W/2-.58,Y+.314,17.47,1.218,5.982,5.628,0xd1cfc4)
   box(g,x-W/2+.17,Y+.018,17.47,.653,6.33,5.837,cream)
   level(g,184,()=>{
      row(20,W/20,u=>F(g,x+u,Y+.588,z+.343,.024,5.663,0xa8a99f,STONE))
      F(g,x,Y+3.437,z+.351,W,.042,0x9b9d90,STONE)
      row(8,W/8,u=>box(g,x+u,Y+.053,z,.159,.611,.253,rim))
   })
   const X=left+.736
   g.sign('北体育馆',X,Y+4.684,z+.358,4.271,.951,0x86573b)
   g.sign('North Gymnasium',X,Y+3.914,z+.366,4.272,.438,0x80523f)
   const u=32.116,d=17.195
   box(g,u,Y+.17,d-1.024,49.303,4.593,3.663,0x5f6a63,IRON)
   box(g,u,Y+4.689,d-1.058,49.672,1.188,4.406,stone)
   box(g,u,Y+5.816,d-1.091,50.112,.14,4.764,shell)
   gallery(g,u,Y+5.957,d+.994,49.253,.674,.351,grey)
   row(17,2.87,(q,i)=>{
      const x=u+q
      F(g,x,Y+.407,d+.851,2.839,4.267,vary(g,green,.077),DARK)
      if(i===0||i===1||i===8||i===16)entry(ctx,g,x,Y+.332,d+.888,2.745,'',true,3.413)
      else{
         wicket(g,x,Y+.391,d+.872,2.743,3.512,green,2,i%6===3?GLASS:DARK)
      }
      ctx.repeat('north blue fins',plazaFins,g,x-1.435,Y+.268,d+.896)
   })
   box(g,u,Y,d+1.574,49.739,.324,1.622,ledge)
   box(g,u,Y+.286,d+1.559,49.922,.107,1.719,cream)
   box(g,66.377,Y+.038,16.427,21.404,7.287,4.221,0xd2d0c5)
   for(const x of [58.769,74.391])wicket(g,x,Y+.118,18.561,3.57,6.746,dark,3,DARK,3)
   vent(g,59.789,Y+.11,18.653,2.717,1.598)
   g.frame(66.714,18.769,0,()=>northCliff(ctx,g))
}
function bench(g){
   // Reusable trapezoidal teak loungers on the upper landing.
   const sy=.626
   const lower=[[-2.611,0,.873],[2.611,0,.873],[2.611,0,-.873],[-2.611,0,-.873]]
   const upper=[[-2.03,sy,.778],[2.03,sy,.778],[2.03,sy,-.778],[-2.03,sy,-.778]]
   g.quad(...upper,wood,WOOD)
   for(let j=0;j<4;j++){
      const k=(j+1)%4
      g.quad(lower[j],lower[k],upper[k],upper[j],walnut,WOOD)
   }
   level(g,146,()=>{
      row(18,.224,x=>g.flat(x,.634,0,.206,1.572,vary(g,wood,.103),0,WOOD))
      for(const s of BOTH){
         for(let j=0;j<4;j++){
            const y=.151*j
            segment(g,[-2.596+.133*j,y,.883*s],[2.596-.133*j,y,.883*s],.038,reed)
         }
         row(8,.199,z=>segment(g,[s*2.607,.009,z],[s*2.029,.633,z*.89],.019,0x603d28))
      }
   })
}
export function north(ctx){
   const b={...buildings[682],a:-.04296}
   const g=tile(ctx,b,'b682 barrel'),p=tile(ctx,b,'b682 concourse'),f=base(ctx,b,'b682 terrace')
   tin(ctx,g)
   solidWalls(ctx,g)
   galleryWall(ctx,g)
   podium(ctx,b,p,f)
   rink(ctx,p)
   apron(ctx,b,p,f)
   g.emit();p.emit();f.emit()
}

function mats(g,x,y,z,w,d,step=2.211){
   const n=round(w/step),m=round(d/step)
   level(g,146,()=>{
      row(n-1,w/n,u=>g.flat(x+u,y+.011,z,.031,d,0x9e9282,0,STONE))
      row(m-1,d/m,v=>g.flat(x,y+.019,z+v,w,.027,0xb1a895,0,STONE))
   })
}
function mainDoor(ctx,g){
   const x=-23.916,start=19.06,z=32.032
   // Deeply shaded undercroft, paired glass doors set behind square piers.
   box(g,x,.028,16.397,16.783,Y-.111,5.412,0xa79d8e)
   entry(ctx,g,x,.213,27.376,13.641,'北体育馆',true,3.273)
   box(g,x,.045,23.341,14.871,3.684,7.944,slate)
   for(const s of BOTH){
      post(g,x+s*6.891,.197,28.678,.353,3.569,3.426,grey)
      F(g,x+s*7.784,.199,27.324,1.758,3.43,stone,STONE)
   }
   box(g,x,.08,(z+start)/2,17.333,.152,z-start+.638,sock)
   box(g,x,3.733,(z+start)/2,17.622,Y-3.741,z-start+.154,0xc0ab94)
   for(const s of BOTH)for(const i of [0,1]){
      const u=x+s*7.329,v=i?30.644:24.431
      granite(g,u,.161,v,.744,3.771,.946,stone,.884,1.138)
      lamp(ctx,g,u-s*.74,3.439,v,.948)
   }
   for(let i=0;i<3;i++){
      const v=22.044+i*3.32
      box(g,x,3.648,v,13.615,.108,.207,linen,6)
   }
   granite(g,x,3.672,z,17.373,1.791,.261,0xc9b49d,1.418,.794)
   box(g,x,3.474,z,17.42,.247,.413,0x8d7b68)
   row(4,3.419,u=>box(g,x+u,3.412,z-.133,1.164,.073,.327,linen,6))
}
function stairStand(ctx,g){
   // Slatted spectator steps at the foot of the north gym. Accessible
   // from the broad upper terrace and the recessed lower entrances.
   const Z=30.833,H=2.677,n=7,W=24.277,X=20.294,D=7.83
   box(g,X,.05,29.093,W,H-.084,3.917,0xbba895)
   box(g,X,H-.064,29.088,W,.121,4.131,cream)
   for(let j=0;j<n;j++){
      const h=.135+(H-.135)*(n-j)/n,z=Z+D*j/n
      const light=j===0?0xd6c9b7:0xbcae98
      box(g,X,.097,z+D/n*.5,W,h-.088,D/n+.016,light)
      box(g,X,h-.021,z+D/n*.5,W+.119,.086,D/n+.049,cream)
      const x=X+1.544
      box(g,x,h-.304,z+D/n+.057,12.347,.388,.108,wood,WOOD)
      box(g,x,h+.045,z+D/n*.606,12.349,.092,D/n*.831,reed,WOOD)
      level(g,146,()=>{
         row(6,D/(n*8),u=>g.flat(x,h+.144,z+D/n*.611+u,12.342,D/(n*8)-.028,vary(g,wood,.114),0,WOOD))
         row(3,.114,v=>F(g,x,h+v-.147,z+D/n+.118,12.347,.032,walnut,WOOD))
      })
   }
   for(const [x,w] of [[1.418,4.339],[6.117,3.066]]){
      stairs(g,x,Z,w,H,D,.154,stone,true,16)
      box(g,x,.042,29.069,w+.144,H-.046,3.565,shell)
      for(const s of BOTH)g.frame(x+s*w/2,Z,Q,()=>{
         face(g,[[0,.146],[D,.146],[0,H]],[],s*.077,stone,STONE)
      })
   }
   g.frame(32.499,33.926,-Q,()=>{
      stairs(g,0,0,8.129,H,5.487,.162,stone,true,16)
   })
   const L=8.752,run=6.413,x=28.116
   stairs(g,x,21.162,L,Y,run,H+.016,stone,true)
   box(g,x,.165,24.26,L,H-.143,6.574,taupe)
   g.frame(32.271,24.218,Q,()=>{
      face(g,[[-3.072,H],[-3.072,Y+.204],[3.763,H+.181],[3.763,H]],[],.075,cream,STONE)
   })
   gallery(g,10.811,Y,21.09,25.262,.936,.683)
   for(let i=0;i<4;i++){
      const x=-.611+i*6.224
      box(g,x,H-.044,27.68,6.18,.117,.574,0x988d77)
      B(g,x,H-.059,27.97,5.836,.524,.471,0xbda991,.039)
   }
}
function podium(ctx,b,g,f){
   // Rink, foyer and changing room roof. Retain the projecting west
   // link and the very narrow service tail of the mapped outline.
   box(g,-51.364,.024,.78,38.507,Y-.097,62.398,0xc8b49b)
   box(g,-25.715,.015,-4.574,18.013,Y-.015,47.919,0xc6b49f)
   box(g,-49.603,.054,-30.231,26.176,3.687,9.569,ledge)
   box(g,-51.211,.094,-35.273,42.394,3.971,4.04,stone)
   box(g,-51.22,4.045,-35.265,42.801,.229,4.345,cream)
   box(g,-50.317,4.114,-33.164,26.336,.511,5.811,taupe)
   vent(g,-50.461,4.113,-30.172,23.292,.418)
   box(g,-51.341,Y-.071,.718,38.786,.069,62.568,stone)
   // Link to the elevated eastern platform of Chen Ming.
   box(g,-75.886,4.937,17.743,10.846,.521,5.996,shell)
   for(const s of BOTH)gallery(g,-75.922,Y,17.786+s*2.894,10.874,1.072,.592)
   g.frame(-70.534,-7.494,Q,()=>gallery(g,0,Y,0,43.494,1.046,.678))
   g.frame(-70.538,25.796,Q,()=>gallery(g,0,Y,0,10.617,1.048,.693))
   gallery(g,-51.681,Y,31.997,38.197,1.016,.677)
   granite(g,-51.418,.128,31.948,38.567,Y-.033,.42,warm,1.592,.94)
   box(g,-51.271,.082,32.081,38.424,.471,.476,sock)
   mainDoor(ctx,g)
   box(g,8.38,.063,17.347,48.274,Y-.063,7.834,0xc0ae98)
   box(g,-4.344,.043,25.159,22.965,Y-.057,8.721,warm)
   box(g,15.488,.036,24.477,16.686,2.596,6.682,shell)
   box(g,15.497,2.612,24.47,16.671,.087,6.769,cream)
   granite(g,-4.239,.159,29.409,22.668,Y+.776,.248,warm,1.563,.879)
   F(g,-4.236,2.318,29.566,22.588,.461,dark,DARK)
   level(g,146,()=>row(14,1.554,u=>post(g,-4.258+u,2.32,29.623,.069,.461,.087,slate)))
   box(g,-4.317,Y+.877,29.464,22.871,.114,.487,cream)
   gallery(g,-15.416,Y,30.622,2.733,.811,.552)
   box(g,-15.463,3.967,30.588,1.158,1.501,2.622,warm)
   gallery(g,-24.203,Y,31.846,16.628,.917,.681)
   mats(g,-11.089,Y,21.81,34.12,14.019)
   stairStand(ctx,g)
   // Open-sided spectator terrace east of the stairs. The long shadow
   // at ground level belongs to the doors below the raised plaza.
   box(g,55.977,.01,16.399,47.226,Y-.023,5.033,stone)
   box(g,56.089,4.175,28.193,47.048,Y-4.304,18.884,0xb5a698)
   box(g,56.148,Y-.113,28.241,47.379,.113,19.156,cream)
   mats(g,56.119,Y,28.159,46.752,18.851)
   entry(ctx,g,50.316,.176,18.954,15.513,'',true)
   for(let i=0;i<2;i++){
      const Z=i?36.377:25.631
      row(7,7.469,(x,j)=>{
         granite(g,56.133+x,.149,Z,.674,4.117,.767,shell,1.446,1.182)
         if(i!==0&&j%2===1)lamp(ctx,g,56.13+x,3.819,Z-.99,.813)
      })
   }
   box(g,56.108,4.067,37.598,47.314,1.307,.456,0xcac4b4)
   granite(g,56.128,4.145,37.887,47.344,1.311,.193,0xc9c4b3,2.231,.689)
   gallery(g,56.108,Y,37.651,47.562,1.124,.339)
   for(const x of [32.684,79.716]){
      g.frame(x,28.997,Q,()=>gallery(g,0,Y,0,17.303,1.117,.58))
   }
   for(const [x,z] of [[40.111,28.374],[50.666,32.487],[52.218,24.997],[67.144,31.657],[73.448,27.267]])ctx.repeat('teak seats',bench,g,x,Y+.026,z)
}
function apron(ctx,b,g,f){
   boundary(ctx,b,-81.277,-37.788,80.881,45.228)
   boundary(ctx,b,-82.986,-36.697,85.643,47.244,'skipGrass')
   plaza(f,2.545,33.127,155.574,27.297,0xb1a593,.125,2.772)
   plaza(f,-29.128,45.647,96.524,10.013,0xaf9f86,.141,2.671)
   const pX=83.008
   plate(f,pX,1.743,10.628,75.568,0xb7ac97,paving,.129)
   plate(f,5.543,-36.091,153.293,8.442,0xada18c,paving,.117)
   plate(f,-76.388,3.615,13.283,78.792,0xb3a489,paving,.105)
   for(let j=0;j<5;j++){
      const x=3.372+12.741*j,z=-34.512
      B(g,x,.118,z,3.763,.429,2.427,taupe,.037)
      g.flat(x,.553,z,3.163,2.039,0x604329,0,WOOD)
      tree(ctx,g,x,z,6.143+g.rand()*3.534,j%3===1?'ginkgo':'scholar',0,.526)
      gardenAt(ctx,g,x+.474,z+.129,1.131,3,.549)
   }
   for(let j=0;j<8;j++){
      const z=-28.073+j*8.468,x=86.957+.647*sin(j*.86)
      tree(ctx,g,x,z,7.358+g.rand()*4.021,j%2?'ginkgo':'plane')
      gardenAt(ctx,g,x+.124,z+.811,1.657+g.rand()*.64,4)
      if(j<5)settee(ctx,g,x-2.554,z+.728,Q,.144)
   }
   // East entrance from the campus walk, with an open colonnade.
   g.frame(right,mid,-Q,()=>{
      const x=1.549,L=28.174
      box(g,x,3.159,1.833,L,.877,3.352,cream)
      for(const u of [-13.893,-7.541,0,7.541,13.893])granite(g,x+u,.127,3.087,.791,3.144,.912,shell,.858,1.05)
      entry(ctx,g,x,.179,1.118,10.763,'',true,2.931)
      box(g,x,.103,1.927,14.261,.083,3.821,ledge)
      for(const s of BOTH){
         ctx.repeat('teak seats',bench,g,s*15.094,.141,5.721)
         waste(ctx,g,s*11.067,5.677,0,.147)
      }
   })
   for(const [x,z,h,kind] of [[-62.788,43.056,9.716,'plane'],[-57.58,42.832,8.123,'ginkgo'],[-49.995,43.993,8.963,'scholar'],[-41.22,43.928,8.236,'plane'],[-11.925,43.204,6.528,'ginkgo'],[-3.735,46.153,9.491,'scholar'],[33.192,44.395,8.646,'ginkgo'],[41.474,44.632,10.195,'plane'],[54.121,43.74,8.899,'plane'],[62.308,44.19,7.495,'scholar'],[73.165,42.72,8.321,'ginkgo'],[79.626,44.178,9.726,'apple']]){
      plate(f,x,z,1.568,1.584,0x7c6d4a,paving,.154)
      tree(ctx,g,x,z,h,kind,1,.15)
      if(x< -31||x>40)gardenAt(ctx,g,x,z+.359,1.415,4,.149)
   }
   bikeStop(ctx,g,-51.885,37.273,14,0,.142)
   bikeStop(ctx,g,-39.379,37.141,12,0,.148)
   bikeStop(ctx,g,42.464,40.179,13,0,.149)
   bikeStop(ctx,g,66.533,40.138,14,0,.151)
   for(const u of [-60.683,-47.047,-10.413,70.276])settee(ctx,g,u,45.177,PI,.152)
   for(const u of [-33.803,-15.386])waste(ctx,g,u,34.051,0,.157)
   kiosk(g,-34.864,34.342,0,'北体育馆')
   gardenAt(ctx,g,-36.879,33.574,1.213,4,.142)
   gardenAt(ctx,g,-62.384,34.131,1.713,5,.137)
   for(const j of [0,1,2,3])gardenAt(ctx,g,43.291+j*7.163,46.987,2.342,j%2?3:5,.117)
}
