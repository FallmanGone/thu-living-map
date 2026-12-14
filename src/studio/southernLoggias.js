import {
   F,box,bead,level,post,row,segment,brick,WOOD,IRON,STONE,GLASS,DARK,Q,BOTH,pick,floor,vary,
   tint,blend,lamp,pad
} from './southernKit.js'
import {tag} from './southernBrick.js'
import {planter} from './residencesWindows.js'
import {column} from './southernPanels.js'

// Glazed-in balconies in the campus housing photographs have a tiny return
// window each side. At grazing angles even their thin end posts matter.
const zinc=0xd6cebc,chalk=0xf1e4ca,leather=0x8b684d,teal=0x375654,lead=0x4a5152
const skies=[0x5c7279,0x53656a,0x6c787a,0x746c63,0x717e79,0x5d6b71,0x415462,0x79837e]
const curtains=[0xb77b65,0xe3cea9,0xa39984,0xa7ab93,0x728782,0xaf8d7b,0xd8aa6b,0x969b93]
export const widths=[3.057,3.329,3.662]
const d=1.394,hand=.914
export const step=2.927
function enclosure(g,W,style){
   const metal=style?0x966f59:0xe5dbc6,slab=style?0xbca387:0xd5c9b4
   const H=step,X=W*.5,T=H-hand-.137,V=hand+T*.743
   level(g,267,()=>{
      F(g,0,H-.146,d+.043,W,.158,slab,STONE)
      F(g,0,hand-.068,d+.039,W,.119,metal,IRON)
      for(const s of BOTH){
         F(g,s*(X-.053),hand,d+.022,.094,T,metal,IRON)
         g.frame(s*(X-.019),d*.5,-s*Q,()=>{
            F(g,0,hand,.041,d-.014,T,0x677576,DARK)
            F(g,0,.0,.045,d,hand,slab,STONE)
            F(g,0,H-.152,.044,d,.153,slab,STONE)
            F(g,0,hand-.066,.064,d,.127,metal,IRON)
         })
      }
      row(3,W*.25,x=>F(g,x,hand,d+.023,.066,T,metal,IRON))
   })
   level(g,184,()=>{
      F(g,0,V,d+.026,W,.053,metal,IRON)
      F(g,0,H-.216,d+.027,W,.066,metal,IRON)
      F(g,0,.076,d+.042,W,.071,tint(slab,.804),STONE)
      g.flat(0,hand+.051,d+.047,W+.065,.216,chalk,0,STONE)
      F(g,0,hand-.122,d+.161,W+.086,.159,slab,STONE)
      for(const s of BOTH){
         g.frame(s*X,d*.5,-s*Q,()=>{
            F(g,0,V,.067,d,.049,metal,IRON)
            for(const u of [-.641,.0,.626])F(g,u,hand,.058,.073,T,metal,IRON)
         })
         F(g,s*(X-.173),hand,d+.039,.046,T,metal,IRON)
         F(g,s*(X-.134),.023,d+.024,.098,hand-.064,slab,STONE)
      }
   })
   level(g,105,()=>{
      for(const s of BOTH){
         const x=s*(X-.653)
         row(6,.132,u=>{
            const X=x+u
            g.quad([X-.039,.117,d+.038],[X,.187,d+.103],[X,.731,d+.103],[X-.039,.777,d+.038],tint(slab,.902),STONE)
            g.quad([X+.039,.117,d+.038],[X,.187,d+.103],[X,.731,d+.103],[X+.039,.777,d+.038],tint(slab,1.097),STONE)
         })
         F(g,s*W*.229,hand,d+.046,.017,V-hand,lead,IRON)
      }
      F(g,0,hand+.107,d+.065,W,.022,tint(metal,.81),IRON)
      F(g,0,.018,d+.052,W,.036,tint(slab,.731),STONE)
      for(const s of BOTH)F(g,s*.082,hand+.549,d+.049,.043,.189,tint(metal,.635),IRON)
   })
}
function drying(g,j,hang){
   level(g,105,()=>{
      if(!hang){
         for(const s of BOTH)segment(g,[s*1.189,-.097,.02],[s*1.107,.038,.849],.027,lead)
         segment(g,[-1.292,.033,.847],[1.289,.033,.847],.036,0xc4b68e)
         return
      }
      const colors=[0xc87150,0x688fab,0xe7ce89,0x577e71,0x9f5f59,0xe6d8bb]
      row(3,.687,(x,k)=>{
         const base=colors[(k*2+j)%6],L=[.768,.553,.899][(k+j)%3],w=k===2?.511:.593
         const pt=(p,s,dz=0)=>[x+(p-.5)*w,.041-L*s,.857+s*.097+Math.cos(p*11)*.049+dz]
         for(let i=0;i<4;i++){
            const u=i/4,v=(i+1)/4
            g.quad(pt(u,0),pt(u,1),pt(v,1),pt(v,0),tint(base,i===2?.899:1.027),WOOD)
            if(j===k)g.quad(pt(u,.764,.011),pt(u,.877,.011),pt(v,.877,.011),pt(v,.764,.011),chalk,WOOD)
         }
         for(const s of BOTH)F(g,x+s*.22,-.036,.913,.037,.104,leather,WOOD)
      })
   })
}
function open(g,W){
   level(g,267,()=>{
      F(g,0,step-.144,d+.016,W,.145,zinc,STONE)
      F(g,0,.0,d+.023,W,.216,zinc,STONE)
      F(g,0,.916,d+.045,W,.094,teal,IRON)
      for(const s of BOTH)g.frame(s*W*.5,d*.5,-s*Q,()=>{
         F(g,0,.0,0,d,.217,zinc,STONE)
         F(g,0,.916,0,d,.093,teal,IRON)
         F(g,0,step-.144,.0,d,.145,zinc,STONE)
      })
      g.flat(0,.103,d*.5,W,d,0x90755f,0,STONE)
   })
   level(g,146,()=>{
      row(16,W/16,x=>F(g,x,.191,d+.031,.046,.764,teal,IRON))
      F(g,0,.424,d+.037,W,.049,teal,IRON)
      F(g,-.527,.174,.137,.094,2.44,zinc,IRON)
      F(g,.281,.174,.137,.079,2.44,zinc,IRON)
      for(const s of BOTH)g.frame(s*W*.5,d*.5,-s*Q,()=>{
         row(7,d/7,x=>F(g,x,.19,.023,.052,.764,teal,IRON))
      })
   })
}
export function stack(ctx,g,b,x,index,baseFloor=1){
   const W=widths[index],H=b.H,A=baseFloor*b.step+b.base
   const c=b.apron,r=g.rand
   if(baseFloor>0){
      column(ctx,g,b,x,W,2,{count:1,packed:true,af:.348,blind:.617,open:0,garden:false})
   }
   F(g,x,A,-.179,W,H-A,tint(b.wall,.847),brick)
   for(const s of BOTH)g.frame(x+s*(W*.5-.039),d*.5,-s*Q,()=>{
      F(g,0,A-.063,.0,d,H-A+.184,tint(c,.94),STONE)
   })
   F(g,x,A-.134,d+.027,W,.147,c,STONE)
   g.flat(x,A-.116,d*.5,W,d,0x827768,0,STONE)
   g.flat(x,H+.112,d*.491,W+.066,d+.174,tint(b.cover,1.061),0,9)
   F(g,x,H-.067,d+.091,W+.087,.186,c,STONE)
   for(let j=baseFloor;j<b.floors;j++){
      const y=b.base+j*b.step,glass=vary(g,pick(r,skies),.092)
      const vacant=r()<(b.age===1?.097:.039)
      const style=r()<(b.age===1?.377:.119)?1:0
      if(vacant){
         F(g,x,y-.01,.089,W,b.step+.011,0x463b35,DARK)
         F(g,x-.246,y+.127,.109,W*.697,b.step-.381,glass,r()>.528?GLASS:DARK)
         ctx.repeat('Balustrade '+index,p=>open(p,W),g,x,y,0)
         planter(ctx,g,x+.539,y+.11,.878,1.347)
         continue
      }
      F(g,x,y-.012,d+.011,W,hand+.024,vary(g,c,.069),STONE)
      F(g,x,y+hand,d-.076,W,b.step-hand,glass,r()<.427?GLASS:DARK)
      ctx.repeat('Glazed corner '+index+' '+style,p=>enclosure(p,W,style),g,x,y,0)
      const f=r()
      if(f<.523)level(g,146,()=>{
         const side=r()>.514?1:-1,w=W*(.118+r()*.38)
         const u=x+side*(W-w-.246)*.5,tintCurtain=pick(r,curtains)
         F(g,u,y+hand+.068,d-.057,w,1.379,tintCurtain,WOOD)
         if(f<.214)F(g,x-side*(W-.628)*.5,y+hand+.06,d-.059,.436,1.374,tint(tintCurtain,1.074),WOOD)
         level(g,84,()=>row(4,w/4,v=>F(g,u+v,y+hand+.061,d-.043,w*.076,1.384,tint(tintCurtain,.789),WOOD)))
      })
      if(f>.787){
         level(g,105,()=>bead(g,x+.267,y+.834,d+.346,1.327,.102,.434,blend(c,lead,.31)))
         planter(ctx,g,x+.242,y+.947,d+.082,.756+r()*.171)
      }else if(j>0&&r()<.264){
         const a=floor(r()*3)
         ctx.repeat('rack only',p=>drying(p,0,false),g,x,y+2.26,d)
         ctx.repeat('laundry-'+a,p=>drying(p,a,true),g,x,y+2.26,d)
      }
      if(r()<.176)level(g,84,()=>{
         F(g,x+.436,y+hand+.106,d-.049,.614,1.254,0x363b3f,DARK)
         F(g,x+.131,y+hand+.123,d+.074,.046,1.224,zinc,IRON)
      })
   }
   return W
}

function liftStorey(g,m){
   const W=3.148,t=step
   const c=m===1?0x9f8f79:0xbcb5a5,joint=0x565b56
   level(g,267,()=>{
      F(g,0,-.053,.033,W,.252,c,IRON)
      F(g,0,t-.182,.048,W,.214,c,IRON)
      for(const s of BOTH){
         F(g,s*(W*.5-.158),0,.066,.316,t,c,IRON)
         F(g,s*.49,.0,.041,.078,t,c,IRON)
         g.frame(s*W*.5,-1.368,-s*Q,()=>{
            F(g,0,.0,-.028,2.721,t,0x5d7277,DARK)
            F(g,0,-.049,.019,2.737,.262,c,IRON)
            F(g,0,t-.194,.033,2.737,.288,c,IRON)
            for(const x of [-1.267,.133,1.299])F(g,x,.0,.026,.172,t,c,IRON)
         })
      }
   })
   level(g,146,()=>{
      F(g,0,.075,.111,W,.039,joint,IRON)
      F(g,0,t*.768,.087,W-.264,.066,c,IRON)
      for(const s of BOTH){
         F(g,s*.49,.181,.069,.021,t-.346,joint,IRON)
         F(g,s*1.371,.146,.093,.062,t-.233,tint(c,1.183),IRON)
      }
   })
}
function liftDoor(g){
   const c=0xaca08d
   level(g,267,()=>{
      box(g,0,0,-1.337,3.159,step+.589,2.715,0x84786c,IRON)
      box(g,0,2.697,.498,3.492,.218,1.297,0xbab29d,IRON)
      for(const s of BOTH){
         F(g,s*.56,.161,.045,1.097,2.531,0x41565d,DARK)
         post(g,s*1.371,.073,.053,.437,2.718,.289,c,IRON)
         F(g,s*.531,2.196,.061,1.024,.086,zinc,IRON)
         F(g,s*.091,.102,.071,.075,2.421,c,IRON)
         F(g,s*.482,.184,.067,.914,.301,c,IRON)
         F(g,s*.144,.881,.086,.061,.418,zinc,IRON)
      }
      box(g,0,.024,.546,3.296,.125,1.131,0xc4b597,STONE)
      box(g,0,2.619,.503,.926,.083,.341,0xffe6ae,6)
   })
   level(g,105,()=>{
      F(g,-1.341,1.071,.212,.198,.346,lead,IRON)
      F(g,-1.344,1.262,.222,.099,.085,0xffb862,6)
      for(const s of BOTH)F(g,s*.47,1.128,.082,.971,.052,c,IRON)
   })
}
// Account for the landing extension between the old exposed brick wall and
// the newer lift enclosure. In the source images only the bright cap reads.
export function lift(ctx,g,b,number){
   const W=3.148,H=b.H+.763,D=b.reach
   const m=b.i%3===2?1:0,c=m===1?0xb8a183:0xc2b9a6
   box(g,0,.017,D*.5-.087,W-.101,H-.016,D-.107,tint(c,.814),IRON)
   g.frame(0,D,0,()=>{
      for(let j=1;j<b.floors;j++){
         const y=b.base+b.step*j
         F(g,0,y,-.012,W,b.step+.019,j%3===2?0x4b6269:0x5b737a,DARK)
         ctx.repeat('Lift floors '+m,h=>liftStorey(h,m),g,0,y,0)
         for(const s of BOTH)level(g,184,()=>g.frame(s*1.56,-D+.516,-s*Q,()=>{
            F(g,0,y+.423,.043,.917,1.576,0x83786e,j%3===1?GLASS:DARK)
            F(g,0,y+1.984,.058,1.113,.167,zinc,IRON)
         }))
      }
      ctx.repeat('Lift threshold',liftDoor,g,0,0,0)
      level(g,-267,()=>F(g,0,.114,.012,2.533,2.601,0x435259,DARK))
      F(g,0,b.H,.039,W,.789,tint(c,.946),IRON)
      box(g,0,H-.093,-1.384,W+.214,.214,3.107,tint(c,1.122),IRON)
      g.flat(0,H+.133,-1.385,W+.018,2.944,0xebe4ce,0,IRON)
      level(g,146,()=>{
         F(g,0,H-.123,.234,W+.177,.066,tint(c,.774),IRON)
         F(g,0,b.H+.147,.082,1.277,.261,lead,IRON)
         for(const u of [.184,.311])F(g,0,b.H+u,.096,1.354,.051,c,IRON)
      })
      tag(g,1.317,2.121,.221,'一二三四五六七八'[number-1]+'单元',.732,.317,0x426670)
      g.threshold(0,.427,2.217,1.427,0,2.582,7)
      lamp(ctx,g,0,2.449,.762,.381)
   })
   pad(ctx,g,0,D*.533,W+.317,D+1.836,0xbbad92,.132)
}
