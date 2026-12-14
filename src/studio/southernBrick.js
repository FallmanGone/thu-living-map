import {
   B,F,box,bead,blend,tint,pick,vary,face,reveal,line,level,row,rect,casement,pane,trim,wall,
   slope,ridge,post,ink,ash,coffee,rawStone,steel,greyTile,bronzeTrim,brick,gild,DARK,WOOD,IRON,
   STONE,BOTH,Q,PI,round,min,max,abs,lamp,turn,orb,flights
} from './southernKit.js'

// A single frame stacks on the joint line. A few sashes open into the
// air instead of repeating a black rectangle in every window.
export const cas=(x,y,w,h,bars=2,wood=coffee,extra={})=>
  [x,y,w,h,{bars,wood,t:w<1?.059:.085,...extra}]
export function soldiers(g,x,y,z,w,c,h=.19,k=brick,n=0){
   level(g,184,()=>bead(g,x,y,z+.049,w,h,.083,c,k))
   level(g,65,()=>{
      const m=n||round(w/.103)
      row(m,w/m,u=>F(g,x+u,y+.006,z+.06,w/m-.013,h-.019,vary(g,c,.117),k))
   })
}
export function sash(g,w,y,h,c,openings,opts={}){
   const {depth=.197,wood=coffee,coat=0,open=0,reveal=1,heads=true,base=y,face=0}=opts
   const trim=coat||blend(c,0xad826c,.176)
   wall(g,w,y,h,c,openings,opts.omit||[],{x:face,depth,kind:opts.kind??brick,relief:opts.fleck??.04})
   for(const win of openings){
      const [x,u,W,H,o]=win
      if(heads&&!o.r&&H>.684&&u+H+.183<base+h+.154)
         soldiers(g,x,u+H,-.021,W+.211,tint(trim,1.098))
      level(g,184,()=>{
         bead(g,x,u-.127,.116,W+.238,.13,depth+.121,tint(trim,1.091),coat?STONE:brick)
         F(g,x,u-.157,.026,W+.277,.029,tint(trim,.811),STONE)
      })
      level(g,65,()=>{
         if(W>1)for(const s of BOTH){
            F(g,x+s*(W-.169)*.5,u+.059,.0-depth+.084,.038,H-.135,tint(o.wood||wood,1.369),WOOD)
            if(g.rand()>.731)box(g,x+s*.074,u+H*.374,-depth+.061,.032,.121,.113,bronzeTrim,IRON)
            F(g,x,u+H*(o.high??.723)+.05,-depth+.078,W,.024,tint(o.wood||wood,1.44),WOOD)
         }
         if(reveal&&g.rand()<.249&&W>1.321){
            const k=g.rand()>.5?-1:1
            box(g,x+k*W*.453,u+.046,-depth+.049,.068,.271,.081,0xaa8571,WOOD)
         }
      })
      if(open&&W>1.016&&g.rand()<open)casement(g,win,g.rand()>.481?1:-1,.873+g.rand()*.396,0)
   }
}
// Thin connected risers and deep sill. Returns are part of the wall,
// so even an oblique approach sees rough brick to the edge of a door.
export function entrance(g,x,y,w,h,pigment=coffee,overlight=.48,leaves=1,frosted=false){
   const Z=-.181,W=w-.163,d=W/leaves,H=h-overlight
   reveal(g,rect(x,y,w,h),0,.203,0x73534b,brick)
   F(g,x,y,Z-.016,w,h,ink,WOOD)
   level(g,267,()=>{
      trim(g,x,y,Z+.036,w-.021,h,.104,tint(pigment,.88),.087,WOOD)
      if(overlight>.09)pane(g,x,y+H,Z+.018,W,overlight-.057,{wood:pigment,t:.054,high:0,bars:3,k:DARK})
      row(leaves,d,(u,j)=>{
         const X=x+u,hinge=leaves===1||j===0?1:-1
         F(g,X,y+.034,Z+.013,d-.019,H-.031,pigment,WOOD)
         if(frosted)pane(g,X,y+.863,Z+.049,d-.157,H-.989,{wood:pigment,bars:1,high:0,t:.055})
         level(g,105,()=>{
            for(const [v,b] of frosted?[[.178,.512]]:[[.157,.521],[.862,H-1.045]]){
               bead(g,X,y+v,Z+.079,d-.247,b,.073,tint(pigment,.876),WOOD)
               trim(g,X,y+v-.021,Z+.112,d-.173,b+.061,.051,tint(pigment,1.147),.051,WOOD)
            }
            B(g,X+hinge*(d*.5-.1),y+.853,Z+.093,.091,.246,.062,0x7d5935,.018,IRON)
            g.beam([X+hinge*(d*.5-.106),y+.904,Z+.135],[X+hinge*(d*.5-.106),y+1.078,Z+.154],.029,0xe6b563,6,IRON)
         })
      })
      bead(g,x,y-.053,.056,w+.081,.087,.244,rawStone,STONE)
   })
   level(g,-267,()=>F(g,x,y,Z+.03,w,h,pigment,WOOD))
}

export function skirts(g,w,h,c=rawStone,stones=false){
   F(g,0,0,.028,w,h,tint(c,.914),STONE)
   level(g,184,()=>{
      bead(g,0,h-.036,.097,w+.09,.093,.126,tint(c,1.064))
      F(g,0,.029,.05,w,.101,tint(c,.786),STONE)
   })
   if(stones)level(g,84,()=>rough(g,w,.099,h-.161,.049,c))
}
export function rough(g,w,y,h,z,c=rawStone){
   if(w<.102||h<.063)return
   const n=max(1,round(h/.193)),unit=h/n,rand=g.rand
   for(let i=0;i<n;i++){
      const v=y+i*unit+.016,H=unit-.028
      let start=-w*.5
      while(start<w*.5-.03){
         let end=min(w*.5,start+.261+rand()*.623)
         if(w*.5-end<.187)end=w*.5
         const X=start+.017,U=end-.015,thick=.018+rand()*.046,
          cut=min((U-X)*.24,.053+rand()*.092),shift=.087*rand(),a=pick(rand,[0xbd8461,0x8e7b6b,0xa69787,0xbfb494,0x9e876d])
         const stone=[[X+cut,v],[U-cut*.43,v+.016],[U,v+H*.419],[U-shift,v+H],[X+shift,v+H],[X,v+H*.428]]
         const col=vary(g,blend(c,a,.73),.213)
         face(g,stone,[],z+thick,col,STONE)
         if(rand()>.49)reveal(g,stone,z+thick,thick+.012,tint(col,.816),STONE)
         start=end
      }
   }
}

export function ends(g,w,front,back,fn){
   for(const s of BOTH)g.frame(s*w/2,(front+back)/2,-s*Q,()=>fn(front-back,s))
}
export function faces(g,w,d,fn){
   for(const s of BOTH){
      g.frame(0,s*d/2,s<0?PI:0,()=>fn(w,s,0))
      g.frame(s*w/2,0,-s*Q,()=>fn(d,s,1))
   }
}
export function board(g,x,y,z,w,h,c=coffee){
   F(g,x,y,z,w,h,c,WOOD)
   level(g,146,()=>{
      g.flat(x,y,z-.197,w,.41,tint(c,.73),0,WOOD)
      bead(g,x,y+h*.677,z+.027,w+.042,h*.313,.092,tint(c,1.191),IRON)
   })
   level(g,84,()=>{
      const n=max(2,round(w/.486))
      row(n,w/n,(u,i)=>{
         const hue=vary(g,c,.138)
         bead(g,x+u,y-.096,z-.075,.102,.122,.334,hue,WOOD)
         F(g,x+u,y-.079,z-.063,.085,.083,tint(hue,1.27),WOOD)
      })
   })
}

export function pitch(g,w,d,H,rise,wall,pig=greyTile,opts={}){
   const {eave=.485,side=.47,wood=coffee,lite=false,front=true,back=true,rolls=true}=opts
   const X=w/2+side,Z=d/2+eave,Y=H+rise,low=H-eave*rise/(d/2)
   for(const s of BOTH){
      g.frame(0,0,s<0?PI:0,()=>{
         slope(g,[-X,low,Z],[X,low,Z],[X,Y,0],[-X,Y,0],pig,{warm:false,rolls,nose:!lite})
         board(g,0,low-.147,Z,X*2,.136,wood)
         if(!lite)level(g,105,()=>{
            g.quad([-X,low-.114,Z],[X,low-.114,Z],[X,H-.132,d/2-.039],[-X,H-.132,d/2-.039],tint(wood,.718),WOOD)
         })
      })
      g.frame(s*w/2,0,-s*Q,()=>{
         if(s===-1?back:front)g.tri([-d/2,H,0],[d/2,H,0],[0,Y,0],wall,brick)
         for(const t of BOTH)line(g,t*Z,low-.069,0,Y-.072,side-.058,.16,.136,wood,WOOD)
         level(g,105,()=>{
            for(const t of BOTH){
               line(g,t*Z,low+.013,0,Y-.006,side,.068,.119,tint(pig,1.223),IRON)
               line(g,t*(Z-.092),low-.124,0,Y-.142,side*.462,.068,side+.114,tint(wood,.827),WOOD)
            }
            if(!lite)row(max(3,round(d/1.13)),1.099,u=>{
               const y=Y-rise*abs(u)/(d/2)
               bead(g,u,y-.282,side-.174,.158,.144,side-.114,wood,WOOD)
            })
         })
      })
   }
   if(lite)line(g,-X,Y,X,Y,0,.171,.233,tint(pig,1.16),9)
   else ridge(g,[-X,Y,0],[X,Y,0],tint(pig,1.179),.151,.464)
}
export function stove(g,x,z,y,w=.528,tall=.991,col=0xac8871){
   box(g,x,y,z,w,tall,w,col,brick)
   level(g,184,()=>{
      box(g,x,y+tall-.115,z,w+.113,.156,w+.113,tint(col,1.116),brick)
      g.flat(x,y+tall+.052,z,w-.128,w-.128,0x403432,0,STONE)
      for(const side of BOTH)F(g,x,y+tall-.266,z+side*(w*.5+.009),w,.078,0x725649,brick)
   })
   level(g,84,()=>box(g,x,y+tall-.241,z,w+.062,.067,w+.062,ash))
}
function shade(g){
   level(g,146,()=>{
      box(g,0,-.167,.085,.148,.256,.224,0x554037,IRON)
      turn(g,0,0,.201,[[-.238,.026],[-.118,.161],[.094,.193],[.128,.231],[.218,.064],[.241,.018]],6,steel,IRON)
      turn(g,0,0,.201,[[-.125,.161],[.076,.201]],6,0xffde9b,6)
   })
   level(g,84,()=>{
      for(const s of BOTH)post(g,s*.131,-.127,.318,.026,.237,.028,steel,IRON)
      orb(g,0,.261,.201,.04,gild,IRON,5)
   })
}
export function wallLamp(ctx,g,x,y,z,power=.31){
   ctx.repeat('verandah lamp',shade,g,x,y,z)
   lamp(ctx,g,x,y,z+.442,power)
}
export function tag(g,x,y,z,name,w=.782,h=.414,col=0xa8733f){
   level(g,146,()=>{
      B(g,x,y-h*.5,z+.027,w,h,.096,0xe4c389,.029,IRON)
      F(g,x,y-h*.5+.026,z+.082,w-.063,h-.052,col,IRON)
      g.sign(name,x,y,z+.087,w-.139,h-.077,0xffe8bb)
   })
}
export function landing(g,x,z,w,y=.491,n=3,h=.112,cheek=0){
   const run=.329*n
   level(g,184,()=>flights(g,x,z,w,h,y,n,run,0xb3a28d,cheek))
   level(g,-184,()=>box(g,x,h,z+run*.5,w,y-h-.087,run,tint(rawStone,1.09)))
}
