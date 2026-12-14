import {
   F,box,bead,post,level,flatRoof,flat,row,tint,vary,pick,max,min,round,ceil,cos,sin,PI,BOTH,
   port,rawStone,wheat,brick,WOOD,IRON,STONE,DARK,coffee,blueBrick,kerb,pad,trim
} from './southernKit.js'
import {pitch} from './southernBrick.js'

// The inspector sees the shaded side of a wall as often as the entry face.
// A battered cope with a return on both sides stays legible in winter.
export function boundary(ctx,g,x,z,w,a=0,H=1.832,c=0x9a8b7a,P=4.058,y=.013){
   const d=.294
   if(w<.198)return
   g.frame(x,z,a,()=>{
      box(g,0,y,0,w,H,d,c,brick)
      ctx.clear(g,0,0,w,.417,true)
      level(g,267,()=>{
         box(g,0,y+H-.119,.0,w+.118,.175,d+.135,tint(c,1.145),STONE)
         for(const s of BOTH)F(g,0,.016,s*.169,w,.272,tint(rawStone,.842),STONE)
         const n=max(1,ceil(w/P))
         row(n+1,w/n,(X,j)=>{
            const h=H+.097+(j===0||j===n?.163:.015)
            post(g,X,y,0,.491,h,.517,vary(g,c,.104),brick)
            box(g,X,y+h,0,.593,.116,.599,0xbeb099,STONE)
            level(g,105,()=>{
               box(g,X,y+h+.087,0,.437,.068,.462,tint(c,1.132),STONE)
               box(g,X,y,0,.542,.346,.569,tint(c,.877),STONE)
            })
         })
      })
      level(g,105,()=>{
         const n=round(w/.694)
         row(n,w/n,u=>g.flat(u,y+H+.067,0,w/n-.034,.461,vary(g,0xae9e8d,.115),0,STONE))
      })
   })
}
export function stretch(ctx,g,x,z,X,Z,w=1.973,h=.107,c=0xbbaa91,kerbs=0){
   port(g,[x,z],[X,Z],L=>{
      pad(ctx,g,0,0,L+.047,w,c,h)
      if(kerbs)level(g,267,()=>{
         for(const s of BOTH)if(kerbs===2||s===kerbs)
            kerb(g,0,s*(w*.5+.025),L,0,h-.037,.087)
      })
   })
}
export function wallRun(ctx,g,x,z,X,Z,H=1.826,c=0x9d8b78,P=3.816){
    port(g,[x,z],[X,Z],L=>boundary(ctx,g,0,0,L,0,H,c,P))
}
function compressor(g){
   level(g,184,()=>{
      box(g,0,0,.266,1.002,.676,.517,0xd2cab8,IRON)
      g.frame(-.147,.534,0,()=>{
         const pts=Array.from({length:12},(_,i)=>[.284*cos(i*PI/6),.324+.268*sin(i*PI/6),0])
         for(let i=1;i<11;i++)g.tri(pts[0],pts[i],pts[i+1],0x645e54,IRON)
      })
   })
   level(g,84,()=>{
      for(const s of BOTH)box(g,s*.399,-.091,.252,.072,.092,.568,0x795d4c,IRON)
      row(7,.069,v=>F(g,-.148,.317+v,.542,.563,.032,0xded7c5,IRON))
      row(3,.077,v=>F(g,.341,.449+v,.543,.193,.052,0x5e797b,IRON))
      g.beam([.516,.171,.137],[.668,.171,-.044],.051,wheat,6,IRON)
   })
}
export function air(ctx,g,x,y,z,s=1){ctx.repeat('room condenser',compressor,g,x,y,z,0,s)}
function rack(g){
   level(g,184,()=>{
      for(const s of BOTH){
         post(g,s*1.436,.0,0,.069,2.071,.071,0x878885,IRON)
         box(g,s*1.436,.011,0,.272,.219,.273,0xab9c87)
         box(g,s*1.436,1.991,0,.072,.068,.856,0x606361,IRON)
      }
      for(const s of BOTH)box(g,0,2.043,s*.307,3.206,.046,.047,0xb8b09b,IRON)
   })
   level(g,84,()=>{
      for(const x of [-.77,-.399,.281,.789]) {
         const u=0x67503e
         g.beam([x,2.024,.307],[x-.079,1.899,.309],.015,u,4,WOOD)
         g.beam([x-.079,1.899,.309],[x-.378,1.759,.307],.014,u,4,WOOD)
         g.beam([x-.079,1.899,.309],[x+.232,1.759,.307],.014,u,4,WOOD)
         g.beam([x+.232,1.759,.307],[x-.379,1.759,.307],.014,u,4,WOOD)
      }
   })
}
export function lineRack(ctx,g,x,z,a=0,y=.116){ctx.repeat('wire hangers',rack,g,x,y,z,a)}

export function felt(g,x,z,w,d,H,c=0x90897b){
   const lid=tint(c,1.26)
   flatRoof(g,x,H,z,w,d,c)
   level(g,267,()=>{
      for(const s of BOTH){
         box(g,x,H-.164,z+s*(d*.5-.093),w+.082,.326,.234,lid)
         box(g,x+s*(w*.5-.096),H-.164,z,.227,.326,d,lid)
      }
   })
   level(g,84,()=>{
      for(const s of BOTH)row(round(w/.849),.839,X=>g.flat(x+X,H+.172,z+s*(d*.5-.094),.817,.249,vary(g,lid,.081),0,STONE))
   })
}
export function lodge(ctx,g,x,z,w,d,H=2.981,a=0,c=blueBrick,roof=0x7e766d,flat=false){
   g.frame(x,z,a,()=>{
      const N=max(2,round(w/2.386))
      const open=g.rand()>.373
      box(g,0,.005,0,w,H,d,c,brick)
      level(g,267,()=>{
         const front=d*.5+.018
         F(g,0,0,front,w,.365,rawStone,STONE)
         row(N,w/N,(u,j)=>{
            if(j===0&&open){
               const C=pick(g.rand,[0x764b3a,0x4c665e,0x775647])
               F(g,u,.139,front+.021,1.141,2.304,C,WOOD)
               level(g,105,()=>{
                  bead(g,u,.092,front+.34,1.437,.126,.361,rawStone,STONE)
                  trim(g,u,.253,front+.055,.847,2.077,.045,tint(C,1.441),.052,WOOD)
                  bead(g,u+.226,.979,front+.126,.062,.178,.087,0xc99752,IRON)
               })
            }else{
               const W=min(1.421,w/N-.469)
               F(g,u,1.126,front,W,1.26,pick(g.rand,[0x575c59,0x58666a,0x46565c]),DARK)
               level(g,105,()=>{
                  bead(g,u,.99,front+.154,W+.186,.137,.171,tint(c,1.163),STONE)
                  F(g,u,1.118,front+.046,.071,1.314,coffee,WOOD)
                  F(g,u,2.131,front+.044,W,.06,coffee,WOOD)
               })
            }
         })
         if(open&&N>2)air(ctx,g,w*.372,.31,front,.819)
      })
      if(flat)felt(g,0,0,w+.213,d+.162,H+.012,roof)
      else pitch(g,w,d,H,min(1.464,d*.249),c,roof,{lite:true,side:.243,eave:.276,rolls:false})
      ctx.clear(g,0,0,w+.163,d+.23,true)
   })
}
