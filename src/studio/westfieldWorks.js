// North field, construction phase. See research/northForum.md for the site
// diagram, dates and the limits of what can be inferred from the aerial.
import {
  tile,base,plate,cut,paving,F,PI,Q,BOTH,box,post,level,port,row,IRON,
  STONE,DARK,tint,lamp,min,max,abs,round,hypot,gardenAt,boundary,
  tree
} from './westfieldKit.js'
import {excavation} from './northForumTerrain.js'
import {workshop} from './northForumPlant.js'

const site={x:464,z:-626,a:-.044,i:1682}
const X=94.2,N=-55.94,S=56.68,ng=-15.34,sg=56.32
const concrete=0xb5ad99,top=0xd5d2bc,navy=0x436480,steel=0x4e6269,white=0xf3edde
const teal=0x6d9387,blue=0x6d89a3,lead=0x495354,brick=0xb15c3d
const panelWidth=4.38
function fencePanel(g){
   // Joined sides are occluded by adjacent panels. Reserve metal folds
   // for the near view and keep a continuous sill at map distance.
   F(g,0,.108,0,panelWidth+.014,2.162,teal,IRON)
   g.flat(0,2.293,0,panelWidth+.014,.181,top,0,IRON)
   level(g,184,()=>{
      post(g,-panelWidth/2,.094,0,.124,2.205,.211,0xb2b9aa)
      for(const s of BOTH){
         F(g,0,.094,s*.088,panelWidth,.288,0x888977,STONE)
         F(g,0,2.13,s*.075,panelWidth,.161,top,IRON)
      }
      g.flat(0,.386,0,panelWidth,.193,concrete,0,STONE)
   })
   level(g,84,()=>{
      // Thin corrugations are visible on both sides of the wall.
      for(const s of BOTH){
         F(g,0,.423,s*.026,panelWidth,.108,0x537668,IRON)
         F(g,0,1.854,s*.023,panelWidth,.101,0xc1c3a8,IRON)
         row(9,.465,u=>F(g,u,.538,s*.015,.035,1.302,0x5d8278,IRON))
      }
      g.flat(-panelWidth/2,2.306,0,.178,.226,white,0,IRON)
   })
}
function stripe(g,x,y,z,w,h,n){
   F(g,x,y,z,w,h,0x393b37,IRON)
   const step=w/n
   row(n,step,u=>{
      const a=x+u-step*.46,b=a+step*.485,c=step*.4,Z=z+.008
      g.quad([a,y,Z],[b,y,Z],[b+c,y+h,Z],[a+c,y+h,Z],0xe2b24e,IRON)
   })
}
function entrance(ctx,g,s){
   const north=s<0
   const height=north?3.81:4.87
   for(const t of BOTH){
      const x=t*5.735
      box(g,x,.089,0,.704,height,.728,navy,IRON)
      box(g,x,height,0,.799,.194,.796,white,IRON)
      level(g,184,()=>{
         box(g,x,.088,.008,.91,.626,.926,lead,IRON)
         stripe(g,x,.206,.482,.879,.367,3)
         F(g,x,1.087,.379,.269,.874,white,IRON)
         F(g,x,1.532,.392,.251,.407,brick,IRON)
      })
   }
   box(g,0,height-.708,.06,12.31,.853,.647,navy,IRON)
   level(g,267,()=>{
      g.sign('清华大学学生活动中心项目',0,height-.273,.405,7.923,.53,white)
      F(g,0,height-.706,.408,12.21,.054,top,IRON)
      for(const t of BOTH){
         const u=t*7.441
         box(g,u,.722,.112,1.813,1.176,.098,white,IRON)
         F(g,u,1.323,.176,1.711,.502,navy,IRON)
         g.sign(t<0?'施工区域':'注意安全',u,1.573,.19,1.411,.323,white)
         row(3,.1,y=>F(g,u,1.024+y,.187,1.417,.046,0x8b9490,IRON))
      }
   })
   // Sliding halves, facing the site. Keep the drive clear up to this line.
   for(const t of BOTH){
      const c=t*2.72
      box(g,c,1.72,-.135,5.379,.156,.141,steel,IRON)
      level(g,267,()=>{
         box(g,c,.257,-.135,5.39,.142,.133,steel,IRON)
         row(7,.747,u=>{
            const x=c+u
            F(g,x,.369,-.125,.081,1.389,lead,IRON)
            for(const d of BOTH)g.quad([x-.347*d,.381,-.104],[x-.287*d,.381,-.104],
                [x+.354*d,1.716,-.104],[x+.294*d,1.716,-.104],0x849496,IRON)
         })
      })
   }
   for(const t of BOTH){
      const u=t*4.61
      box(g,u,height-.873,.197,.702,.168,.362,lead,IRON)
      F(g,u,height-.842,.389,.511,.095,0xffdda1,6)
      lamp(ctx,g,u,height-.863,.641,.252)
   }
}
function perimeter(ctx,g){
   const run=(A,B)=>port(g,A,B,L=>{
      const n=round(L/panelWidth),pitch=L/n
      row(n,pitch,x=>ctx.repeat('site fence',fencePanel,g,x,0,0,0,pitch/panelWidth))
   })
   for(const s of BOTH){
      run([s*X,N],[s*X,S])
      const x=s>0?sg:ng,z=s>0?S:N
      run([-X,z],[x-5.76,z])
      run([x+5.76,z],[X,z])
      g.frame(x,z,s>0?0:PI,()=>entrance(ctx,g,s))
   }
}
function office(g,pigment){
   post(g,0,.152,0,6.032,2.986,4.927,0xcac5b4,IRON)
   g.flat(0,3.261,0,6.119,5.153,pigment,0,IRON)
   for(const s of BOTH)g.frame(0,s*2.464,s<0?PI:0,()=>{
      F(g,-.968,1.087,.021,2.382,1.119,0x495f69,DARK)
      if(s>0)F(g,1.874,.221,.039,1.115,2.142,blue,IRON)
      F(g,0,2.943,.113,6.098,.318,pigment,IRON)
      level(g,184,()=>{
         F(g,0,.144,.019,6.088,.179,lead,IRON)
         F(g,-2.977,.247,.071,.136,2.742,steel,IRON)
         F(g,-.968,1.067,.04,.067,1.158,top,IRON)
         F(g,-.968,1.899,.057,2.417,.056,top,IRON)
         g.flat(-.968,1.094,.082,2.541,.282,top,0,IRON)
         if(s>0){
            box(g,1.874,.126,.354,1.51,.129,.692,concrete)
            F(g,1.874,1.408,.053,.726,.593,0x475861,DARK)
         }
      })
      level(g,105,()=>{
         for(const t of BOTH){
            F(g,-.968+t*1.181,1.079,.061,.071,1.162,top,IRON)
            F(g,-.968,1.624+t*.552,.069,2.42,.064,top,IRON)
         }
         if(s>0)F(g,2.312,1.052,.083,.066,.223,lead,IRON)
      })
   })
   level(g,146,()=>row(11,.552,x=>g.flat(x,3.275,0,.059,5.159,tint(pigment,.834),0,IRON)))
}
function camp(ctx,g,f){
   const z=-51.885
   plate(f,0,z+.716,186.532,7.877,0xb7aea0,paving,.153)
   for(const [u,n,blueRoof] of [[-87.394,2,false],[-65.841,5,false],[-36.704,4,false],
      [1.348,3,true],[38.331,8,false],[77.21,4,false]]){
      row(n,6.114,x=>ctx.repeat('site rooms '+blueRoof,o=>office(o,blueRoof?blue:0xd6d4c9),g,x+u,.016,z))
      level(g,267,()=>{
         const x=u-3.057*(n-1)
         box(g,x+.992,3.277,z+.433,1.107,.281,.872,0xb4bdb9,IRON)
         g.flat(x+.992,3.573,z+.433,.667,.582,steel,0,IRON)
         box(g,x-1.965,1.965,z+2.685,.817,.563,.397,0xd6d7c9,IRON)
         F(g,x-1.977,2.014,z+2.894,.671,.38,0x829298,IRON)
      })
   }
   // A shaded, open gallery links two long blocks of site accommodation.
   for(const [u,n] of [[-65.841,5],[38.331,8]]){
      const w=n*6.114
      box(g,u,2.615,z+3.378,w,.129,1.724,0x7a939f,IRON)
      level(g,267,()=>{
         row(n+1,6.114,x=>post(g,u+x,.156,z+4.039,.092,2.518,.097,steel))
         F(g,u,2.503,z+4.113,w,.137,steel,IRON)
      })
      level(g,105,()=>row(3*n,2.038,x=>g.flat(u+x,2.759,z+3.374,.071,1.682,0xb4bcb6,0,IRON)))
   }
   // Gatehouse and wash grate just inside the south portal.
   const x=sg+8.074
   box(g,x,.124,53.089,3.797,2.976,3.68,0xd8d0b9,IRON)
   box(g,x,3.061,53.089,4.246,.233,4.159,blue,IRON)
   for(const t of BOTH)F(g,x,1.436,53.089+t*1.853,2.917,1.321,0x567079,t>0?4:DARK)
   g.frame(x-1.909,53.089,Q,()=>{
      F(g,0,1.298,0,3.175,1.474,0x495c65,4)
      for(const s of BOTH)F(g,s*.574,1.323,.02,.069,1.476,top,IRON)
   })
   plate(f,sg,53.232,8.745,2.973,0x676c67,IRON,.169)
   level(g,184,()=>row(23,.362,u=>g.flat(sg+u,.188,53.232,.119,2.955,0x9a9c8d,0,IRON)))
}

// The campus map marks the section of Zijing Road beside the works as
// car-free. Span the gap between the two surveyed stubs, without routing
// simulated traffic through it or removing the park's north-south path.
function approaches(ctx,g,f){
   const pave=(pts,width,c)=>{
      const profile=(k,s)=>{
         const [x,z]=pts[k],a=pts[max(0,k-1)],b=pts[min(k+1,pts.length-1)]
         const dx=b[0]-a[0],dz=b[1]-a[1],k1=s*width*.5/hypot(dx,dz)
         return [x-k1*dz,.125,z+k1*dx]
      }
      for(let i=1;i<pts.length;i++)f.quad(profile(i-1,1),profile(i,1),profile(i,-1),profile(i-1,-1),c,14)
   }
   const copingRun=(x,z,X,Z)=>cut(g,x,z,X,Z,.194,0xb1aa99,STONE,.144)
   const slope=(-62.26+60.71)/(99.23+100.61)
   const axis=x=>-60.71+(x+100.61)*slope
   const north=(a,b,d)=>copingRun(a,axis(a)+d,b,axis(b)+d)
   pave([[-102.38,axis(-102.38)],[100.21,axis(100.21)]],6.96,0x888178)
   north(-99.38,-33.12,-3.473)
   north(-30.728,97.913,-3.473)
   north(-99.38,ng-6.263,3.473)
   north(ng+6.263,97.913,3.473)
   for(const x of [-73.5,-24.481,26.774,76.211]){
      const z=axis(x)-3.997
      post(g,x,.083,z,.132,5.114,.137,steel)
      box(g,x,5.131,z+.233,.221,.119,.624,steel,IRON)
      g.flat(x,5.121,z+.359,.212,.257,0xffdf9a,0,6)
      lamp(ctx,g,x,5.083,z+.361,.488)
   }
   for(const s of BOTH){
      const x=s*88.7
      row(5,1.428,d=>{
         // Low bollards distinguish the car-free middle from the through road.
         const z=axis(x)+d
         level(g,267,()=>{
            g.cyl(x,.113,z,.114,.094,.847,lead,6,IRON)
            g.cyl(x,.651,z,.118,.114,.161,0xe1b053,6,IRON)
         })
      })
   }
   // Rear service access joins the existing footpath north of the pool.
   pave([[-101.41,59.408],[-92.15,60.411],[-31.43,61.126],[10.521,64.623],[17.649,64.65]],4.437,0xa99e8b)
   copingRun(-96.83,58.064,-31.37,58.926)
   copingRun(-31.37,58.926,10.542,62.421)
   copingRun(-96.83,62.423,-31.48,63.325)
   copingRun(-31.48,63.325,10.548,66.83)
   plate(f,sg,60.466,13.718,7.726,0xb3a993,paving,.134)
   plate(f,ng,-56.966,13.186,3.114,0xaba393,paving,.136)
   for(const [x0,z0,x1,z1] of [[-100.16,-66.284,98.18,-55.73],[-99.41,56.63,18.54,68.03],[48.2,56.251,64.59,64.957]]){
      boundary(ctx,site,x0,z0,x1,z1)
      boundary(ctx,site,x0,z0,x1,z1,'skipGrass')
   }
   for(const x of [-93.01,-81.36,-69.29,-57.81,-46.61,-22.6,-10.062,2.72,15.74,28.35,41.562,56.94,70.28,83.73,93.69]){
      const z=axis(x)-5.71-.39*g.rand()
      tree(ctx,g,x,z,7.422+g.rand()*3.572,x<-45?'ginkgo':'scholar')
      if(abs(x)>78)gardenAt(ctx,g,x+.37,z-.83,1.197,0)
   }
   for(const [x,z] of [[-85.2,65.55],[-72.32,65.746],[-59.4,65.84],[-43.6,65.74],[-31.7,66.281],[-20.3,66.75],[22.3,59.68],[38.537,59.72],[74.11,59.62],[86.82,59.554]]){
      tree(ctx,g,x,z,6.697+g.rand()*3.477,x>0?'scholar':'ginkgo')
      if(x>32)gardenAt(ctx,g,x+.78,z+.42,1.211,3)
   }
   for(const z of [-44.495,-31.772,-19.64,-7.78,4.218,16.36,28.748,41.228]){
      tree(ctx,g,-97.529,z,9.141+g.rand()*3.567,z>0?'plane':'scholar')
      if(abs(z)>39)gardenAt(ctx,g,-97.416,z+.773,1.454,0)
   }
}
export function northWorks(ctx){
   const g=tile(ctx,site,'north sheeting'),f=base(ctx,site,'north excavation')
   boundary(ctx,site,-X-.8,N-.33,X+.97,S+.818)
   boundary(ctx,site,-X-.8,N-.33,X+.97,S+.818,'skipGrass')
   plate(f,0,(N+S)/2,2*X,S-N,0xad9776,22,.119)
   approaches(ctx,g,f)
   perimeter(ctx,g)
   camp(ctx,g,f)
   excavation(g,f)
   workshop(ctx,g,f)
   g.emit();f.emit()
}
