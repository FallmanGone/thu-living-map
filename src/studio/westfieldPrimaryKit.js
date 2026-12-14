// Shared joinery and external galleries of the primary school. Positive
// local z always points out of a door. The grey walls are set behind the
// columns so that the open walkway shades both storeys.
import {
  tile,base,buildings,F,BOTH,box,post,port,level,row,bead,segment,pick,dot,IRON,WOOD,STONE,GLASS,
  DARK,vary,tint,lamp,max,round,floor,hypot,plumbing
} from './westfieldKit.js'
import {stairs} from './westfieldModern.js'

export const clay=0x807874,charcoal=0x6b6765,stucco=0xede8db,ivory=0xdcd6c7
export const slate=0x666861,granite=0x9a9587,steel=0x8c9998,chrome=0xbbc0b8
export const windowRed=0x813f3f,oxide=0x753e3c,cordovan=0x75434a,copper=0x9c6046
export const blue=0x596d71,grey=0x788489,shade=0x454449,lead=0x4c5659,brass=0xcf9c54
export const floorY=.316,H=3.631,top=(n,y=floorY)=>y+n*H

export function schoolLot(ctx,i,name){
   const b=buildings[i],g=tile(ctx,b,name),f=base(ctx,b,name+' footway')
   const emit=()=>{f.emit();g.emit()}
   return {ctx,b,g,f,emit}
}
// One red casement, made from two or four panes. Glass in a run of
// windows varies independently from the repeating frame and sill.
const widths=[.892,1.782,2.637,3.516,4.389]
export function casement(ctx,g,x,y,z,style=1,white=false,dim=false){
   const w=widths[style],h=2.136
   F(g,x,y,z+.027,w,h,vary(g,pick(g.rand,[blue,grey,0x465c6a,0x576878,0x647377]),.153),dim||g.rand()<.31?DARK:GLASS)
   if(g.rand()<.228)level(g,105,()=>{
      const s=g.rand()<.5?1:-1,a=g.rand()*.169+.179
      const c=pick(g.rand,[0x9fa696,0x94897e,0xb9b098,0xa9a68a])
      F(g,x+s*.5*w*(1-a),y+.123,z+.041,a*w-.039,h-.236,c,STONE)
      row(4,a*w/4,u=>F(g,x+s*.5*w*(1-a)+u,y+.124,z+.053,.036,h-.24,tint(c,.757),STONE))
   })
   function frame(o){
      const col=white?ivory:windowRed,ink=white?chrome:oxide
      level(o,267,()=>{
         F(o,.0,h-.101,.074,w,.116,col,WOOD)
         F(o,.0,.0,.074,w,.081,col,WOOD)
         row(style+2,w/(style+1),u=>F(o,u,0,.073,.094,h,col,WOOD))
         F(o,.0,1.536,.084,w,.092,col,WOOD)
      })
      level(o,146,()=>{
         bead(o,.0,-.094,.193,w+.237,.099,.21,ivory)
         bead(o,.0,h,.079,w+.127,.057,.082,shade)
         for(const t of BOTH)post(o,t*w*.5,.017,.119,.077,h,.112,ink,WOOD)
         bead(o,.0,1.523,.129,w,.063,.092,col,WOOD)
      })
      level(o,84,()=>{
         row(style+1,w/(style+1),(u,j)=>{
            if(j%2)F(o,u,.067,.062,w/(style+1),.468,blue,DARK)
            if((style+j)%3===1)F(o,u,.563,.092,w/(style+1),.068,col,WOOD)
            F(o,u,.052,.093,.032,1.462,tint(col,1.178),WOOD)
         })
         for(const t of BOTH){
            F(o,.122*t,.931,.123,.035,.173,brass,IRON)
            bead(o,t*(w/2-.162),-.157,.132,.128,.071,.103,granite)
         }
      })
   }
   ctx.repeat('primary casement '+style+white,frame,g,x,y,z)
}
function cooler(g){
   level(g,184,()=>{
      box(g,.0,.0,.192,.948,.673,.412,0xc1beae,IRON)
      F(g,.191,.062,.407,.438,.533,0xb2ad9e,IRON)
      dot(g,-.118,.345,.433,.259,slate,12,IRON)
   })
   level(g,84,()=>{
      row(11,.043,y=>{
         F(g,-.118,y,.446,.487,.024,chrome,IRON)
         F(g,.294,y,.421,.149,.026,ivory,IRON)
      },.341)
      dot(g,-.118,.347,.454,.077,granite,9,IRON)
      for(const s of BOTH)box(g,.359*s,-.064,.209,.066,.069,.491,steel,IRON)
      box(g,.317,.441,.424,.174,.077,.027,0x598488,IRON)
      segment(g,[.41,.119,.287],[.681,.049,.198],.052,ivory)
      post(g,.667,.032,.163,.051,.549,.059,ivory,IRON)
   })
}
export function air(ctx,g,x,y,z=.116){
   ctx.repeat('wall air conditioner',cooler,g,x,y,z)
}
export function nameBrick(g,text,x,y,z,letter=.409){
   level(g,184,()=>row(text.length,letter*1.13,(u,i)=>{
      const v=y-u
      g.sign(text[i],x+.035,v-.035,z+.091,letter,letter,0x403331)
      g.sign(text[i],x,v,z+.107,letter,letter,stucco)
   }))
}
export function classDoor(ctx,g,x,y,z=.0,col=windowRed,white=false){
   F(g,x,y,z+.043,1.786,2.878,shade,IRON)
   F(g,x,y+2.277,z+.054,1.631,.523,blue,DARK)
   for(const s of BOTH){
      const X=x+s*.412
      F(g,X,y+.022,z+.072,.799,2.246,col,WOOD)
      F(g,X,y+.919,z+.097,.635,1.186,vary(g,blue,.131),GLASS)
      level(g,105,()=>{
         F(g,X,y+.089,z+.118,.611,.732,tint(col,1.122),WOOD)
         F(g,X,y+.163,z+.129,.503,.577,tint(col,.909),WOOD)
         box(g,x+s*.137,y+.752,z+.156,.059,.437,.061,brass,IRON)
      })
   }
   level(g,146,()=>{
      for(const s of BOTH)post(g,x+s*.882,y,z+.093,.095,2.839,.129,white?ivory:oxide,WOOD)
      bead(g,x,y+2.217,z+.173,1.797,.091,.186,col,WOOD)
      bead(g,x,y+2.831,z+.143,1.911,.126,.146,col,WOOD)
      box(g,x+1.221,y+1.749,z+.098,.327,.174,.117,0x8d6c50,IRON)
      F(g,x+1.221,y+1.799,z+.168,.23,.062,ivory,IRON)
   })
   if(y<1)lamp(ctx,g,x,y+2.727,z+.764,.416)
}
// Use the recorded perimeter for each building. Return the ordinal of
// the source side even when the face is reversed to point outwards.
export function perimeter(g,ring,body){
   const negative=ring.reduce((v,[x,z],j)=>{
      const [X,Z]=ring[(j+1)%ring.length]
      return v+x*Z-X*z
   },0)<0
   ring.forEach((A,j)=>{
      const B=ring[(j+1)%ring.length]
      if(hypot(A[0]-B[0],A[1]-B[1])<.091)return
      port(g,negative?A:B,negative?B:A,w=>body(j,w,A,B))
   })
}
export function parapet(g,x,z,W,Y,roof=.612){
   const bottom=Y-.353
   box(g,x,bottom,z-.047,W+.084,.447+roof,.286,stucco)
   level(g,184,()=>{
      bead(g,x,Y-.197,z+.112,W+.147,.142,.237,ivory)
      bead(g,x,Y+.073+roof,z+.176,W+.202,.078,.362,0xe9dfc8)
      bead(g,x,Y+.046+roof,z+.11,W+.145,.048,.111,granite)
   })
   level(g,84,()=>{
      row(max(1,round(W/1.4)-1),W/max(2,round(W/1.4)),t=>F(g,x+t,bottom+.016,z+.103,.016,.387+roof,0xbaaba1,STONE))
   })
}
export function courses(g,W,n,{base=floorY,roof=.613,sill=true}={}){
   const Y=top(n,base)
   if(roof!==false)parapet(g,.0,.0,W,Y,roof)
   if(sill){
      F(g,.0,.131,.017,W,base+.337,granite,STONE)
      level(g,184,()=>bead(g,0,base+.264,.092,W+.043,.128,.116,0xaba595))
   }
   for(let j=1;j<n;j++){
      const y=top(j,base)
      F(g,0,y-.232,.041,W+.034,.648,ivory,STONE)
      level(g,184,()=>{
         bead(g,.0,y-.167,.089,W+.091,.479,.102,stucco)
         bead(g,.0,y-.298,.066,W+.086,.093,.079,0xafa89c)
      })
   }
}
export function rooms(ctx,g,W,n,opts={}){
   const {style=1,pitch=3.872,base=floorY,door=-1,leaf=windowRed,head=.866,
      coolers=0,white=false,extra=true,count=max(1,round(W/pitch)),solid=false,pipes=true}=opts
   if(W<1.386||count===0||solid)return
   const p=W/count,small=style===0
   let kind=style
   while(kind>0&&widths[kind]>p-.161)kind--
   for(let j=0;j<n;j++){
      const y=top(j,base)
      row(count,p,(x,i)=>{
         if(door===i&&j===0)classDoor(ctx,g,x,y,.014,leaf,white)
         else casement(ctx,g,x,y+head,.021,kind,white)
         if(coolers&&j&&((i+1)*3+j)%coolers===0)air(ctx,g,x+(p>3.273?.899:.473),y-.296)
      })
   }
   if(pipes&&W>6.726&&p-widths[kind]>.426)plumbing(g,-W/2+.183,.113,.134,top(n)-.136,chrome)
   if(extra&&W>8.165)level(g,105,()=>{
      const k=round(W/.516)
      row(k,W/k,(x,i)=>{
         if(g.rand()>.163)return
         const y=top(floor(g.rand()*n),base)
         F(g,x,y+.482,.022,.503,.187,vary(g,charcoal,.127),STONE)
      })
   })
}
export function railing(g,x,y,z,L,c=cordovan,h=1.056){
   const n=max(1,round(L/1.729)),step=L/n
   box(g,x,y+h-.065,z,L,.086,.097,c,IRON)
   F(g,x,y+.117,z,L,.142,tint(c,.856),IRON)
   level(g,184,()=>{
      F(g,x,y+h-.239,z,L,.066,c,IRON)
      row(n+1,step,u=>post(g,x+u,y,z,.079,h,.078,c))
   })
   level(g,105,()=>row(n,step,U=>{
      row(8,step/9,u=>F(g,x+U+u,y+.076,z+.017,.039,h-.134,c,IRON))
   }))
}
export function balcony(ctx,g,W,n,D=1.998,pitch=5.013,metal=cordovan,N=max(1,round(W/pitch))){
   const p=(W-.392)/N
   for(let j=0;j<=n;j++){
      const y=top(j)
      box(g,.0,y-(j?.261:.21),D*.5,W,.26,D,ivory)
      if(j&&j<n)railing(g,.0,y,D-.198,W-.195,metal)
      if(j===n)parapet(g,0,D-.074,W,y)
      else if(j)box(g,.0,y-.393,D-.053,W,.483,.308,stucco)
   }
   row(N+1,p,u=>post(g,u,.146,D-.219,.393,H*n+.16,.391,stucco,STONE))
   level(g,105,()=>{
      for(let j=0;j<n;j++){
         row(N,p,x=>{
            const y=top(j+1)-.331
            box(g,x,y,.672,.784,.095,.294,chrome,IRON)
            F(g,x,y,.826,.641,.059,0xe9e3c2,6)
         })
      }
   })
}
export function ventCap(ctx,g,x,z,y){
   ctx.repeat('primary roof vent',o=>{
      level(o,267,()=>{
         box(o,0,.0,0,.673,.486,.658,granite)
         box(o,0,.472,0,.681,.268,.671,slate)
         box(o,0,.741,0,.827,.131,.821,ivory)
      })
      level(o,146,()=>{
         for(let j=0;j<3;j++)box(o,0,.516+.079*j,0,.715,.036,.716,chrome,IRON)
      })
   },g,x,y,z,0,.694+g.rand()*.313)
}
export function hallSteps(g,x,z,W,y=floorY,run=.566){
   box(g,x,.113,z+.299,W,y-.113,.711,granite)
   stairs(g,x,z+.636,W,y,run,.126,ivory,false)
}
