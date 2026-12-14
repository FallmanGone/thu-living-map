// The three pale, washed-aggregate professors' houses. The backing behind
// their corner windows is recessed. The top storey's fanlight meets the
// shadow of the broad roof fascia. Stairs and planted sills are independent.
import {duo,PI,Q,row,round,min,choose,slab,skin,top,bead,post,lip,label,level,tint,belt,stone,
        wood,zinc} from './residencesKit.js'
import {column,footing,back} from './residencesMasonry.js'
import {pane,planter} from './residencesWindows.js'
import {flatRoof} from './residencesRoof.js'

const enamel=0xada99a
function corner(ctx,g,b,w,n,side){
   const {base,step,floors}=b,r=g.rand
   for(let j=0;j<floors;j++){
      const y=base+j*step
      const h=j===floors-1?step-.927:step-.973
      const p=y+.712,f=j>0?choose(r,[0xbaaf9f,0xcdbfa7,0xd4ccb7,0x9b9c8d]):0x98795e
      skin(g,0,y,.024,w,.789,b.wall,stone)
      skin(g,0,p,.029,w,h,f,zinc)
      skin(g,0,p+h,.031,w,step-h-.685,b.wall,stone)
      const tone=choose(r,[0x476972,0x7a938e,0x687d81,0x607780,0x556564])
      pane(g,0,p+.083,.053,w-.112,h-.154,tone,.421)
      const split=h*(j%3===0?.698:.779)
      level(g,267,()=>{
         lip(g,0,p+split,.116,w,.089,.127,f,zinc)
         for(let k=1;k<n;k++){
            const x=w*(k/n-.5)
            post(g,x,p,.073,.077,h,.104,f,zinc)
         }
         for(const s of duo)post(g,s*(w*.5-.027),p,.083,.109,h,.162,f,zinc)
         lip(g,0,p-.107,.181,w+.079,.151,.192,tint(b.trim,.917),stone)
      })
      level(g,105,()=>{
         lip(g,0,p+h-.061,.118,w+.086,.102,.114,0xe4ddcc,stone)
         if(j===0)row(round(w/.173),.174,X=>skin(g,X,p+.175,.163,.034,h-.34,enamel,zinc))
         if(!side&&j>0&&j!==b.floors-1&&r()<.39){
            const X=(r()-.5)*w*.36
            slab(g,X,p-.163,.221,1.637,.228,.419,0xdbd1bd,stone)
            planter(ctx,g,X,p+.074,.211,1.118+r()*.171)
         }
      })
   }
}

// Three small returns stand either side of the strip of stone that carries
// the building number. Their fanlights have the same rhythm as the old photo.
function end(ctx,g,b,s,span){
   const glassD=b.corner[1],w=span-glassD,centre=-s*(span*.5-glassD*.5)
   g.frame(centre,0,0,()=>corner(ctx,g,b,glassD,3,true))
   g.frame(s*glassD*.5,0,0,()=>{
      const width=w*.311
      column(ctx,g,b,-s*(w-width)*.5,width,{width:1.563,white:true,flowers:false,side:true,fans:.097})
      skin(g,0,b.base,0,w-2*width,b.H-b.base,b.wall,stone)
      column(ctx,g,b,s*(w-width)*.5,width,{width:1.603,white:true,side:true,fans:.212})
      label(g,b.name,.023,b.base+b.step*2.046,.089,0x436c75)
      post(g,s*w*.454,.283,.159,.126,b.H-.582,.142,b.pipe,zinc)
      level(g,84,()=>{
         for(let i=1;i<b.floors;i++)bead(g,s*w*.454,b.base+b.step*i-.137,.182,.192,.068,.216,0x848478,zinc)
      })
   })
}

function doorToGarden(ctx,g,b,x,w,ww){
   const h=2.527,y=b.base,f=0x91a19c,W=min(w-.389,ww)
   skin(g,x,y,.0,w,b.step,b.wall,stone)
   skin(g,x,y,.039,W,h,0x485a5d,wood)
   for(const s of duo){
      pane(g,x+s*.238*W,y+.311,.061,W*.433,h-.432,null,.278)
      post(g,x+s*(W*.5-.025),y,.118,.077,h,.122,f,zinc)
      skin(g,x+s*.24*W,y+.034,.094,.437*W,.488,f,zinc)
      bead(g,x+s*.249*W,y+.552,.136,.481*W,.059,.117,f,zinc)
      post(g,x+s*.071,y,.148,.094,h,.119,f,zinc)
      post(g,x+s*.148,y+1.062,.207,.045,.289,.067,0xd1ac63,zinc)
   }
   lip(g,x,y+h+.019,.299,W+.263,.152,.311,b.trim,stone)
   const steps=4
   for(let i=0;i<steps;i++)slab(g,x,.028,.326+i*.283,W+.164,(y-.076)*(1-i/steps),.411,0xb3a38f,stone)
   level(g,146,()=>{
      for(let i=0;i<steps;i++)top(g,x,.039+(y-.076)*(1-i/steps),.363+i*.283,W+.165,.278,0xe1c9a6,stone)
   })
}

function facing(ctx,g,b){
   const W=b.w*.5,u=b.corner[0],centres=b.centres
   for(const s of duo)g.frame(s*(W-u*.5),0,0,()=>corner(ctx,g,b,u,u>4?5:4,false))
   let edge=-W+u
   for(let i=0;i<centres.length;i++){
      const x=centres[i],next=i===centres.length-1?W-u:(x+centres[i+1])*.5
      const span=next-edge,mid=(edge+next)*.5,w=b.openings[i]
      const door=i===2||i===centres.length-3||b.i===4&&i===6
      if(door)doorToGarden(ctx,g,b,mid,span,w)
      column(ctx,g,b,mid,span,{white:true,first:+door,width:w,panes:w>2.131?3:2,fans:.181,
         sill:.784,h:b.i===4?1.937:1.834})
      if(i%4===1){
         const c=tint(b.trim,.964)
         post(g,next,b.base,.051,.166,b.H-b.base-.317,.219,c,stone)
         if(i%8===1)post(g,next,.179,.198,.113,b.H-.432,.104,0xa49d90,zinc)
      }
      edge=next
   }
   level(g,184,()=>{
      // Seams between the precast flower trays, not heavy belt courses.
      for(let i=1;i<b.floors;i++)lip(g,0,b.base+i*b.step-.122,.046,b.w-2*u,.065,.076,0xd9cdbb,stone)
   })
}
export function whiteHouse(ctx,g,b){
   const d=b.d-b.out,z=-b.out*.5
   footing(g,b,b.w,d,z)
   for(const s of duo)g.frame(s*b.w*.5,z,-s*Q,()=>end(ctx,g,b,s,d))
   g.frame(0,-b.d*.5,PI,()=>back(ctx,g,b,b.w,3))
   g.frame(0,b.front,.0,()=>facing(ctx,g,b))
   // Dark, continuous recess immediately under the pale overhanging terrace.
   belt(g,b.w,d,b.H-.482,.184,.174,0x6b655a,stone,z)
   belt(g,b.w,d,b.H-.372,.189,.349,0x9b9588,stone,z)
   flatRoof(ctx,g,b,b.w,d,z)
}
