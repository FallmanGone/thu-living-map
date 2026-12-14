import {
  fields,tile,base,plate,boundary,box,post,level,dot,B,F,trim,row,PI,Q,TAU,BOTH,sin,cos,min,tartan
} from './westfieldKit.js'
import {courtBrush} from './westfieldChalk.js'
import {fence,flood,corner} from './westfieldFence.js'

const kit=17
const green=0x3a6e66,pine=0x284b4c,haze=0x71928c,jade=0x52897c
const ash=0xcfc4ac,white=0xfff2db,ivory=0xe4ddc9,red=0xcf5838,cream=0xf5dfad
const night=0x3a4649,net=0x425353,olive=0x536365,steel=0x8c9695

function rim(g){
   const y=3.046,R=.267
   let prior=[R,y,0]
   for(let i=1;i<=16;i++){
      const a=i*TAU/16,x=R*cos(a),z=R*sin(a)
      const now=[x,y,z]
      g.beam(prior,now,.027,red,4,kit)
      prior=now
      if(i%2===0){
         const A=[x,y-.029,z]
         for(const s of BOTH){
            const c=a+s*TAU/8
            const B=[.174*cos(c),y-.394,.174*sin(c)]
            g.quad(A,B,[B[0]+.017,B[1],B[2]+.012],[x+.017,y-.034,z+.012],ivory,kit)
         }
      }
   }
   for(let i=0;i<8;i++){
      const a=i*PI/4,b=a+PI/4
      g.quad([.164*cos(a),2.633,.164*sin(a)],[.164*cos(b),2.633,.164*sin(b)],
             [.174*cos(b),2.667,.174*sin(b)],[.174*cos(a),2.667,.174*sin(a)],ivory,kit)
   }
}
// An articulated arm holds the board well over the paint. The base
// remains on or just behind the baseline in a tight group of courts.
function backboard(g){
   const x=.021
   box(g,0,0,.347,.912,.256,.803,pine,kit)
   post(g,0,.147,.322,.253,2.147,.253,green)
   box(g,0,.137,.154,.324,1.467,.171,jade,kit)
   g.beam([0,2.193,.334],[0,3.231,-1.095],.132,green,5,kit)
   box(g,0,3.094,-1.124,1.869,1.126,.126,ivory,kit)
   F(g,0,3.191,-1.193,1.738,.933,0x99b3af,kit)
   level(g,184,()=>{
      trim(g,0,3.141,-1.197,1.809,1.037,.023,white,.053,kit)
      trim(g,0,3.164,-1.219,.674,.502,.024,red,.044,kit)
      box(g,0,3.022,-1.221,.321,.172,.213,red,kit)
      g.flat(0,3.076,-1.308,.128,.217,red,0,kit)
      for(const s of BOTH){
         g.beam([0,2.326,.209],[s*.705,3.612,-1.042],.048,green,4,kit)
         post(g,.527*s,3.103,-1.012,.084,.941,.071,haze)
      }
   })
   level(g,-84,()=>g.flat(0,3.069,-1.551,.389,.393,red,0,kit))
   level(g,84,()=>{
      g.frame(0,-1.549,0,()=>rim(g))
      B(g,0,.197,.411,.767,.199,.687,green,.042,kit)
      for(const s of BOTH){
         g.frame(s*.448,.576,-s*Q,()=>{
            dot(g,0,.121,.038,.107,night,9,kit)
            dot(g,0,.121,.044,.048,steel,6,kit)
         })
         box(g,s*.166,.412,.156,.086,.597,.321,pine,kit)
      }
      box(g,0,1.332,.051,.227,.131,.031,ivory,kit)
      F(g,0,3.552,-1.054,.731,.076,white,kit)
   })
}
function hoops(ctx,g,x,z,a=0,s=1){
   ctx.repeat('basketball stand',backboard,g,x,.134,z,a,s)
}
function cord(g,W,v){
   const h=v?2.447:1.076,b=v?1.444:.138
   const bar=v?white:ash
   const sag=v?.053:.106
   for(const s of BOTH){
      post(g,s*W,0,0,.119,h+.103,.116,v?0x719f99:green)
      box(g,s*W,.0,0,.218,.216,.226,olive,kit)
   }
   const point=(x,H)=>[x,H-sag*(1-(x/W)**2),0]
   function tape(H,t,c){
      for(let j=0;j<4;j++){
         const u=W*(j/2-1),q=u+W/2
         g.quad(point(u,H),point(q,H),point(q,H+t),point(u,H+t),c,kit)
      }
   }
   tape(h-.073,.084,white)
   tape(b,.047,bar)
   level(g,184,()=>{
      for(let j=1;j<5;j++)tape(b+(h-b)*j/5,.029,net)
      row(25,W/12.5,x=>F(g,x,point(x,b)[1],.004,.024,h-b,net,kit))
      for(const s of BOTH){
         box(g,W*s,h-.316,0,.143,.039,.139,cream,kit)
         box(g,W*s,.131,0,.181,.631,.176,v?haze:pine,kit)
      }
   })
   level(g,84,()=>{
      for(let j=0;j<5;j++)tape(b+(h-b)*(j+.5)/5,.021,olive)
      row(50,W/25,x=>F(g,x,point(x,b)[1],-.002,.018,h-b,olive,kit))
      if(v){
         for(const s of BOTH){
            post(g,s*(W-.338),b,0,.043,1.676,.048,red)
            for(let i=0;i<3;i++)box(g,s*(W-.338),h+i*.231,0,.055,.107,.054,white,kit)
         }
      }else F(g,0,.037,.027,.043,h-sag-.058,ivory,kit)
   })
}
function handNet(g){
   for(const s of BOTH){
      box(g,s*1.541,0,0,.108,2.025,.114,red,kit)
      g.beam([1.54*s,.091,1.141],[1.54*s,1.99,.652],.041,ivory,5,kit)
      box(g,1.541*s,0,.553,.089,.116,1.173,ivory,kit)
      box(g,1.54*s,1.972,.286,.089,.081,.731,ivory,kit)
      level(g,146,()=>row(5,.403,Y=>box(g,1.541*s,Y,0,.116,.203,.119,white,kit),.956))
   }
   box(g,0,1.961,0,3.189,.109,.109,red,kit)
   box(g,0,0,1.133,3.137,.071,.117,ivory,kit)
   box(g,0,1.985,.623,3.143,.078,.064,ivory,kit)
   level(g,146,()=>{
      row(7,.419,X=>box(g,X,1.957,0,.209,.119,.117,white,kit))
      row(16,.189,x=>g.quad([x,.087,1.137],[x+.029,.087,1.137],[x+.029,2.02,.623],[x,2.02,.623],ash,kit))
      row(9,.202,y=>F(g,0,y,1.153-y*.259,3.081,.031,ash,kit),1.047)
   })
}
export const peach=[0xe5b778,0xb77851],teal=[0x56888a,0xcf836b],ink=[0x455d86,0x6d929b]
export const rose=[0xd99ba6,0xa86b7b],leaves=[0x598f75,0xcb8669],sky=[0x61789d,0xb97857]
export function courtSet(ctx,b,name,apron,options={}){
   if(typeof b==='number')b={...fields[b],i:b}
   const f=base(ctx,b,name+' apron'),g=tile(ctx,b,name+' courts')
   const brush=courtBrush(ctx,g,name)
   if(apron){
      const {w,d}=b
      boundary(ctx,b,-w/2,-d/2,w/2,d/2,'skipGrass')
      boundary(ctx,b,-w/2,-d/2,w/2,d/2)
      if(options.bounds){
         const [x,z,W,D]=options.bounds
         plate(f,x,z,W,D,apron,tartan,.119)
      }else{
         const c=Math.cos(b.a),s=Math.sin(b.a)
         const rings=b.rings.map(r=>r.map(([x,z])=>[(x-b.x)*c+(z-b.z)*s,(z-b.z)*c-(x-b.x)*s]))
         f.cap(rings,.119,apron,tartan)
      }
   }
   function basket(x,z,col=teal,width=14.776,length=27.563,a=0,half=false,cloud=false){
      g.frame(x,z,a,()=>{
         brush.panel(width,length,half===2?7:half?1:cloud?6:0,...col)
         hoops(ctx,g,0,length/2,0,min(1,width/14.9+.062))
         if(!half)hoops(ctx,g,0,-length/2,PI,min(1,width/14.9+.062))
      })
   }
   function tennis(x,z,col=0x496b99,scale=1,a=0){
      g.frame(x,z,a,()=>{
         brush.panel(10.97*scale,23.77*scale,2,col)
         ctx.repeat('tennis',o=>cord(o,6.365,false),g,0,.134,0,0,scale)
      })
   }
   function volley(x,z,col=0xe5ac96,scale=1,a=0,sand=false){
      g.frame(x,z,a,()=>{
         brush.panel((sand?19.422:9)*scale,(sand?35.262:18)*scale,sand?4:3,col)
         ctx.repeat('volleyball',o=>cord(o,5.055,true),g,0,.134,0,0,scale)
      })
   }
   function handball(x=0,z=0,col=0x4d739e,a=Q){
      g.frame(x,z,a,()=>{
         brush.panel(20,40,5,col)
         for(const s of BOTH)ctx.repeat('handball goal',handNet,g,0,.134,20*s,s>0?0:PI)
      })
   }
   function cage(W=b.w,D=b.d,H=3.916,x=0,z=0,gate=3.619){
      g.frame(x,z,0,()=>corner(ctx,g,-W/2,-D/2,W/2,D/2,H,gate))
   }
   function lamps(w=b.w,d=b.d,n=2,u=0,v=0,scale=1){
      for(const s of BOTH)row(n,d/n,(z,i)=>flood(ctx,g,u+s*w/2,v+z,s*Q,false,.119,scale))
   }
   function line(x,y,z,w,H=3.916){fence(ctx,g,x,y,z,w,H)}
   function emit(){brush.emit();f.emit();g.emit()}
   return {f,g,b,emit,panel:brush.panel,basket,tennis,volley,handball,cage,lamps,line}
}
