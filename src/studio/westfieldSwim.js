// Chen Ming swimming and diving hall. Five roof strips span across
// the length of the pool. The two narrow end lunettes sit under open
// steel grilles. The main stairs and the eastern fan land on one deck.
import {
  tile,base,buildings,fields,local,plate,paving,B,F,PI,Q,BOTH,box,post,level,port,row,bead,segment,
  turn,IRON,STONE,GLASS,DARK,tint,vary,lamp,xz,max,abs,round,gardenAt,bikeStop,boundary,tree,
  settee
} from './westfieldKit.js'
import {vault,vaultEnd,profile} from './westfieldSpan.js'
import {wicket} from './westfieldStands.js'
import {hedge,waste} from './westfieldYard.js'
import {kiosk} from './westfieldFence.js'
import {
  ledge,shell,sock,taupe,linen,steel,chrome,lead,slate,vent,entry,awning,stairs,slantRail,granite,
  plaza
} from './westfieldModern.js'

const pale=0xdedac8,ice=0xafc1bd,blue=0x4285a8,water=0x416ea3,deeper=0x304e74
const tintBlue=0x578da8,metal=0x95a6a6,cream=0xdfd5bd
const deck=5.458,low=17.188,high=18.466,axis=-8.089
const fore=13.796,aft=-31.68
const court=-14.855

function shellRoof(ctx,g){
   const d=46.276,D=49.384,Y=high
   const w=64.453,sky=3.577,C=.937
   for(const s of BOTH){
      vault(ctx,g,'bath high',C+s*(w+sky)/4,axis,(w-sky)/2,D,Y,5.423,0xabb8b5)
      vault(ctx,g,'bath low',C+s*(w/2+7.54),axis,15.074,d,low,4.987,0xb6bdba)
      vault(ctx,g,'bath grille',C+s*(w/2+17.254),axis,4.364,d,low-.253,4.977,metal,true)
      vaultEnd(g,C+s*(w/2+14.671),axis,s,d,low,4.987,low-.948,0x7f8f8f)
      // A narrow arch of blue glass is visible over both lower vaults.
      g.frame(C+s*w/2,axis,-s*Q,()=>{
         const top=profile(Y,D,5.423),bottom=profile(low,d,4.987)
         const N=28
         for(let i=0;i<N;i++){
            const u=D*(i/N-.5),v=u+D/N
            g.quad([u,bottom.roof(u)-.183,0],[v,bottom.roof(v)-.183,0],[v,top.roof(v)-.274,0],[u,top.roof(u)-.274,0],water,DARK)
            level(g,184,()=>post(g,u,bottom.roof(u)-.183,.027,.077,top.roof(u)-bottom.roof(u)-.094,.117,chrome))
         }
      })
   }
   vault(ctx,g,'bath skylight',C,axis,sky,D,Y,5.424,0x7a9399,false,true)
   // Continuous suspended brise-soleil, with steel ribs in the shade.
   for(const s of BOTH){
      const z=s>0?15.967:-32.514
      g.frame(0,z,s>0?0:PI,()=>{
         for(const [x,W,l] of [[.906*s,w,Y],[-38.947*s,15.073,low],[40.709*s,15.071,low]]){
            box(g,x,l-.646,.936,W,.139,3.967,lead,IRON)
            box(g,x,l-.71,2.941,W,.199,.21,chrome,IRON)
            level(g,184,()=>{
               row(11,.331,u=>box(g,x,l-.433,u+.953,W,.141,.183,metal,IRON))
               const n=round(W/3.894)
               row(n+1,W/n,X=>{
                  post(g,x+X,l-.975,.764,.144,.434,4.144,steel)
                  segment(g,[x+X,l-1.861,-1.94],[x+X,l-.661,2.689],.136,metal)
               })
            })
         }
      })
   }
}
function buttress(g){
   // The pale flared fins project out of the glass. Their shape is more
   // legible with one crease each side and a soft ochre centre panel.
   const point=(i,u,z)=>{
      const k=i/8,W=1.091+2.308*k*k*k
      return [u*W,15.332-k*9.926,z*(.162+.591*k)]
   }
   for(let i=0;i<8;i++){
      for(const s of BOTH){
         const a=point(i,s,1),b=point(i+1,s,1)
         g.quad(point(i,0,1.174),point(i+1,0,1.174),b,a,s>0?0xdbceb4:0xe6d9c1,STONE)
         g.quad(a,b,point(i+1,s,-.321),point(i,s,-.321),0xc4b49c,STONE)
         level(g,146,()=>{
            if(i%2===1)segment(g,a,point(i,0,1.174),.026,0xad9679,STONE)
         })
      }
   }
   g.quad(point(8,-1,1),point(8,1,1),point(8,1,0),point(8,-1,0),sock,STONE)
   level(g,105,()=>box(g,0,6.058,.821,.273,.846,.122,0x837871,IRON))
}
function stripe(ctx,g,x,frontY,Z,W,H,n,fin=false){
   F(g,x,frontY,Z,W,H,deeper,IRON)
   const t=W/n
   row(n,t,(u,i)=>{
      const X=x+u
      F(g,X,frontY+.051,Z+.019,t-.061,H-.106,vary(g,i%4===0?blue:water,.086),DARK)
      level(g,184,()=>{
         post(g,X-t/2,frontY,Z+.041,.086,H,.091,metal)
         F(g,X,frontY+H-.803,Z+.03,t-.128,.622,tintBlue,DARK)
      })
   })
   box(g,x,frontY,Z+.137,W,.481,.331,steel,IRON)
   post(g,x-W/2,frontY,Z+.173,.519,H,.415,ice)
   post(g,x+W/2,frontY,Z+.173,.519,H,.415,ice)
   level(g,184,()=>{
      row(max(2,round(H/1.171)),1.126,v=>{
         const Y=frontY+H/2+v
         F(g,x,Y,Z+.109,W,.063,chrome,IRON)
      })
   })
   if(fin)ctx.repeat('pool sails',buttress,g,x,0,Z+.212)
}
function westPortal(ctx,g,z,L){
   // Narrow trusses tilt forward in front of a shallow bowed glass wall.
   const n=18
   const frontPt=x=>z+4.434*(1-(x/(L*.5))**2)
   for(let i=0;i<n;i++){
      const x=L*(i/n-.5),X=x+L/n,A=[x,frontPt(x)],D=[X,frontPt(X)]
      port(g,A,D,W=>{
         const left=abs((x+X)/2+5.91)<8.8,H=x< -22.417?low:high
         const y=left?deck+3.14:deck
         F(g,0,y,0,W+.027,H-y-.537,vary(g,i%3?blue:tintBlue,.091),DARK)
         if(i%6===1)F(g,0,y+.261,.022,W-.213,2.467,tintBlue,GLASS)
         if(left)entry(ctx,g,0,deck+.018,.042,W-.161,i===7?'陈明游泳馆':'',i%2===0,3.121)
         else F(g,0,deck,.027,W-.042,.888,deeper,DARK)
         post(g,-W/2,y,.062,.101,H-y-.494,.134,steel)
         level(g,146,()=>{
            row(8,1.342,(v,j)=>{
               const Y=deck+.97+j*1.352
               if(Y<y||Y>H-1.75)return
               bead(g,0,Y,.118,W,.068,.117,chrome,IRON)
               const d=i%2===0?.183:.069
               segment(g,[-W/2,Y,.1],[W*.363,Y+1.31,.127],d*.291,metal)
            })
            post(g,0,y,.096,.065,H-y-.514,.127,chrome)
         })
      })
      // The sloping glass fins meet the edge of the projecting grille.
      const u=x,p=frontPt(u)
      if(i%2===0){
         const foot=deck+.11,top=(x< -22.417?low:high)-.934
         post(g,u,foot,p+.183,.161,top-foot,.188,ice)
         segment(g,[u,foot,p+.83],[u,top,p+.075],.116,metal)
         level(g,146,()=>{
            row(6,1,(v,j)=>{
               const y=foot+j*(top-foot)/6,t=.814-j*.107
               segment(g,[u,y,p+.179],[u,y+1.76,p+t],.056,chrome)
            })
         })
      }
   }
   for(let i=0;i<n;i++){
      const x=L*(i/n-.5),X=x+L/n,y=(x< -22.417?low:high)-.552
      g.quad([x,y,frontPt(x)],[X,y,frontPt(X)],[X,y,z-.792],[x,y,z-.792],steel,IRON)
   }
}
function walls(ctx,g){
   box(g,.321,.0,-8.642,93.267,deck+.016,44.934,shell)
   box(g,.208,deck-.517,-8.396,93.311,.517,44.737,steel,IRON)
   box(g,.403,low-.934,-8.643,93.411,.444,45.199,lead,IRON)
   // The main entrance occupies two thirds of the long south elevation.
   g.frame(-8.469,0,0,()=>westPortal(ctx,g,fore,61.878))
   stripe(ctx,g,-43.041,deck,fore,7.277,low-deck-.391,4,true)
   for(let i=0;i<3;i++)stripe(ctx,g,26.582+8.095*i,deck,fore,8.092,low-deck-.443,4,true)
   for(const x of [-39.394,22.526]){
      post(g,x,deck-.189,fore+.145,.612,(x<0?low:high)-deck-.24,.661,ice)
      box(g,x,deck-.063,fore-.163,.844,.451,2.127,metal,IRON)
   }
   const cornerW=46.637
   for(const s of BOTH){
      const x=s*cornerW+.257,z=(fore+aft)*.5,L=fore-aft
      g.frame(x,z,-s*Q,()=>{
         row(6,L/6,(u,i)=>{
            stripe(ctx,g,u,0,0,L/6,low-.799,3)
            if(i>0&&i<5){
               // Each shorter elevation has tall splayed white frames
               // under the open grille which covers the barrel's end.
               segment(g,[u-L*.079,2.138,.406],[u,15.332,.557],.211,shell,STONE)
               segment(g,[u+L*.079,2.138,.406],[u,15.332,.557],.211,pale,STONE)
               g.tri([u-L*.073,2.472,.241],[u,15.321,.462],[u+L*.073,2.472,.241],ice,STONE)
            }
            vent(g,u,.832,.249,L/6-.644,.938)
         })
         box(g,0,.011,.374,L+.057,.453,.691,sock)
         box(g,0,low-1.368,.33,L,.358,.683,ice,IRON)
      })
   }
   g.frame(.267,aft,PI,()=>{
      const L=2*cornerW
      row(12,L/12,(u,i)=>{
         stripe(ctx,g,u,deck,.0,L/12,low-deck-.949,3,i===0||i===2||i===9||i===11)
         if(i===1||i===9){
            entry(ctx,g,u,.182,.616,4.818,'',false)
            box(g,u,3.571,1.252,5.442,.252,2.341,capStone)
         }else{
            wicket(g,u,1.118,.216,4.73,2.332,blue,4,i%3?DARK:GLASS)
         }
         box(g,u,.118,.066,L/12,.422,.431,ledge)
         B(g,u+L/24,.039,.212,.494,deck,.569,pale,.052)
      })
      F(g,0,.012,.0,L,deck,shell,STONE)
      box(g,0,deck-.554,.435,L,.579,1.076,ledge)
   })
}
const capStone=0xded1b7
function flightSide(g,x,z,s,H,D){
   for(let i=0;i<5;i++){
      const v=z+D*(1-(i+1)/5),h=H*(i+1)/5
      box(g,x,.126,v+D*.101,3.251,h-.107,D/5+.054,taupe)
      box(g,x,h-.091,v+D*.101,3.387,.191,D/5+.198,pale)
      level(g,146,()=>{
         // Small semicircular planters cantilevered on the stair cheek.
         const Z=v+D*.207
         turn(g,x,h-.432,Z,[[0,.284],[.13,.79,taupe],[.339,1.17,shell],[.431,1.209,capStone],[.473,.951,capStone],[.477,0,0x66543d]],12,shell,STONE,.569)
      })
   }
}
function flowerSign(ctx,g,x,z,sign){
   granite(g,x,.124,z-1.361,10.791,6.514,2.756,0xd7c9b1,1.076,.936)
   box(g,x,6.588,z-1.266,11.176,.143,3.089,pale)
   box(g,x,.093,z+.113,10.991,.476,.452,sock)
   if(sign){
      const a=0x51433b
      g.sign('清华大学游泳馆',x,5.173,z+.072,7.457,.729,a)
      level(g,146,()=>g.sign('THE NATATORIUM OF TSINGHUA UNIVERSITY',x,4.43,z+.067,7.633,.267,a))
   }else{
      g.sign('陈明游泳馆',x,4.378,z+.079,5.77,.719,0x735a39)
   }
   for(let i=0;i<4;i++){
      const width=10.412-i*1.071,H=.411+.411*i,v=z+4.993-i*1.151
      box(g,x,.119,v-.537,width,H,1.193,i?0x726543:sock)
      hedge(ctx,g,x-width*.454,v-.251,x+width*.454,v-.249,.764+i*.081,1.119,H+.076)
      if(i%2===0)row(8,width/8,u=>ctx.patch.herb(g.rand,...xz(g,x+u,v-.024),H+.121,.759,i?5:4))
   }
   level(g,146,()=>row(3,2.977,u=>{
      B(g,x+u,6.737,z-1.927,.184,.577,.221,lead,.03,IRON)
      B(g,x+u,7.179,z-1.844,.643,.376,.442,slate,.02,IRON)
      F(g,x+u,7.223,z-1.618,.568,.271,linen,IRON)
   }))
}
function south(ctx,g){
   box(g,-.672,.03,16.822,97.122,deck-.063,8.202,shell)
   box(g,court-.214,.02,22.794,59.029,deck-.048,4.267,0xbea989)
   g.flat(-.364,deck+.002,16.887,96.267,8.161,shell,0,STONE)
   g.flat(court-.113,deck+.006,22.259,58.371,5.527,cream,0,STONE)
   // Flights in front of the bowed glazing. The stepped cheeks carry
   // five little half-round basins on each side.
   const W=35.146,Z=24.942,D=11.358
   stairs(g,court,Z,W,deck,D,.143,0xb6a792)
   for(const s of BOTH){
      slantRail(g,court+s*W/6,.151,Z,deck-.153,D)
      flightSide(g,court+s*(W/2+1.741),Z,s,deck,D)
   }
   row(19,2.911,u=>g.flat(court+u,deck+.017,22.763,.039,4.318,0xb29d86,0,STONE))
   awning(g,court-.462,8.722,17.491,14.769,3.366,chrome)
   lamp(ctx,g,court+.024,8.171,19.135,.912)
   flowerSign(ctx,g,-42.655,25.949,false)
   flowerSign(ctx,g,41.433,20.921,true)
   for(const s of BOTH){
      const X=s<0?-32.267:2.149
      gardenAt(ctx,g,X,37.848,1.176,4,.134)
   }
}
// Three mapped flights fan east, in a different direction from the
// rectangular tiers to the south. q256 is their upper triangular landing.
function fan(ctx,g,b){
   const ring=fields[256].rings[0].map(([x,z])=>local(x,z,b))
   g.extrude([ring],.026,deck-.071,shell,STONE,capStone,STONE)
   const A=[[6.376,30.674],[13.52,27.04],[24.237,21.87],[34.927,21.112]]
   const B=[[8.261,40.479],[18.416,37.583],[28.911,33.606],[36.289,33.062]]
   const P=(i,t,h=0)=>[A[i][0]*(1-t)+B[i][0]*t,deck*(1-t)+.128*t+h,A[i][1]*(1-t)+B[i][1]*t]
   const n=31,rise=(deck-.128)/n
   for(let i=0;i<3;i++){
      const col=i===1?0xc7b7a1:0xc2b19a
      for(let j=0;j<n;j++){
         const t=j/n,v=(j+1)/n,a=P(i,t),q=P(i+1,t),c=P(i+1,v),d=P(i,v)
         g.quad(a,q,P(i+1,v,rise),P(i,v,rise),vary(g,col,.052),STONE)
         g.quad(c,d,P(i,v,rise),P(i+1,v,rise),tint(col,.837),STONE)
         level(g,146,()=>segment(g,P(i,v,rise),P(i+1,v,rise),.045,capStone,STONE))
      }
      const u=P(i,.002),v=P(i+1,.002)
      g.quad(u,v,[v[0],deck,20],[u[0],deck,20],shell,STONE)
   }
   for(let i=0;i<4;i++){
      segment(g,P(i,.0,.937),P(i,1,.937),.083,chrome)
      level(g,146,()=>{
         row(8,1,(_,j)=>segment(g,P(i,j/7,-.131),P(i,j/7,.972),.077,steel))
         segment(g,P(i,.0,.474),P(i,1,.476),.058,steel)
      })
      if(i===0||i===3){
         const [x,z]=A[i]
         g.tri(P(i,0),P(i,1),[x,.081,z],shell,STONE)
      }
   }
}
function approach(ctx,b,g,f){
   boundary(ctx,b,-52.617,-38.914,51.46,42.761)
   boundary(ctx,b,-52.669,-36.361,49.654,44.258,'skipGrass')
   plaza(f,-.122,33.873,98.997,21.267,0xb59479,.126,4.481)
   for(const z of [21.349,22.744,24.126])plate(f,22.016,z,53.834,.872,0xb7aa90,paving,.113)
   plate(f,-42.924,20.434,13.122,6.423,0xb8aa91,paving,.114)
   for(const x of [-58.068,50.987]){
      const west=x<0
      const L=81.284
      plate(f,x,.944,west?4.682:6.266,L,0xa6967f,paving,.117)
      for(let i=0;i<(west?9:3);i++){
         const z=i*7.468-36.148,U=x+(west?-3.914:3.126)
         tree(ctx,g,U+1.467*g.rand(),z+1.456*g.rand(),7.867+g.rand()*4.567,i%3===2?'cedar':i%3===1?'plane':'scholar')
         if(i%2===0)gardenAt(ctx,g,U+.867,z+.629,1.528,4)
      }
   }
   for(const s of BOTH){
      const x=s<0?-46.181:42.917
      tree(ctx,g,x,33.142,6.667,s>0?'ginkgo':'cedar',1,.129)
      gardenAt(ctx,g,x,33.243,1.73,6,.138)
      gardenAt(ctx,g,x-s*1.679,33.241,1.412,4,.14)
      hedge(ctx,g,x-2.671,34.511,x+3.271,34.515,.887,1.121,.139)
      bikeStop(ctx,g,x,39.114,8,0,.139)
      settee(ctx,g,x-s*5.33,34.631,0,.147)
      waste(ctx,g,x-s*7.734,34.56,0,.133)
   }
   kiosk(g,-34.781,37.266,0,'陈明游泳馆')
   row(4,7.329,u=>tree(ctx,g,-28.571+u,48.384+g.rand()*1.763,6.398+3.098*g.rand(),'ginkgo'))
   bikeStop(ctx,g,-6.655,42.881,11,0,.159)
   bikeStop(ctx,g,-21.436,42.888,14,0,.159)
   for(const z of [-23.59,-7.55,9.91,24.331])gardenAt(ctx,g,-53.761,z,2.358,z<0?4:0)
}
export function swim(ctx){
   const b=buildings[421],g=tile(ctx,b,'b421 pool'),f=base(ctx,b,'b421 brick and ash')
   shellRoof(ctx,g)
   walls(ctx,g)
   south(ctx,g)
   fan(ctx,g,b)
   approach(ctx,b,g,f)
   f.emit();g.emit()
}
