// Small objects for the courts. Their dimensions are slightly generous at
// the smallest zooms so pegs, tabletops and turning bars read in the shade.
import {PI,Q,duo,row,round,sin,cos,slab,top,post,segment,level,stone,zinc,wood,paint,tint} from './residencesKit.js'
import {canopy} from './residencesGarden.js'

function chess(g){
   const warm=0xbea47c
   level(g,184,()=>{
      slab(g,0,.003,0,.543,.151,.537,0x887867,stone)
      slab(g,0,.151,0,.364,.514,.362,0x9a8d77,stone)
      slab(g,0,.631,0,1.077,.186,1.074,warm,stone)
      for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>{
         g.cyl(0,.016,1.061,.249,.187,.421,0x978372,8,stone)
         g.cyl(0,.414,1.061,.297,.299,.124,0xd7b990,8,stone)
      })
   })
   level(g,105,()=>{
      top(g,0,.821,0,.971,.965,0xd8b279,stone)
      row(10,.087,y=>top(g,0,.835,y,.719,.012,0x654331,zinc))
      row(9,.087,x=>{
         for(const s of duo)top(g,x,.834,s*.217,.012,.366,0x654331,zinc)
      })
      for(const [x,z,s] of [[-.246,-.301,1],[.087,.128,0],[.261,-.221,1],[.17,.301,0],[-.346,.045,1]]){
         g.cyl(x,.834,z,.041,.038,.035,s?0xa45339:0x56443c,7,zinc)
      }
   })
}
export function table(ctx,g,x,z,a=.0,y=.114){
   ctx.parts.repeat('games',chess,g,x,y,z,a,1.077)
}
function ringSeat(g){
   const d=1.59
   level(g,184,()=>{
      for(let j=0;j<8;j++)g.frame(0,0,j*PI*.25,()=>{
         slab(g,0,0,d,1.314,.353,.339,0x927e65,stone)
         for(let i=0;i<3;i++){
            const z=d+.163*(i-1)
            slab(g,0,.341,z,.812*z,.131,.149,i===1?0xb37648:0xa36643,wood)
         }
         slab(g,.496,.231,d,.137,.129,.566,0x5c554b,zinc)
      })
   })
   level(g,84,()=>{
      for(let j=0;j<8;j++)g.frame(0,0,j*PI*.25,()=>{
         for(const s of duo)g.cyl(s*.391,.471,d,.033,.028,.011,0x5e503f,6,zinc)
      })
   })
}
export function shadeSeat(ctx,g,x,z,h=13,kind='scholar',y=.126){
   const n=8,d=1.36
   canopy(ctx,g,[x,z,h,kind,2,y+.018])
   ctx.parts.repeat('tree-seat',ringSeat,g,x,y,z,.173)
   g.cyl(x,y-.011,z,d,d,.122,0x8a714b,n,wood)
   for(let j=0;j<6;j++){
      const a=j*PI/3
      ctx.put(g,j%3?'sedge':'hosta',x+.764*cos(a),z+.764*sin(a),.997,y+.147)
   }
}
function washLine(g){
   const steel=0x647265
   level(g,146,()=>{
      for(const s of duo){
         slab(g,s*1.956,.0,0,.287,.163,.276,0x97917a,stone)
         post(g,s*1.956,.147,.0,.082,2.126,.082,steel,zinc)
         slab(g,s*1.956,2.241,.0,.117,.099,1.272,steel,zinc)
         for(const z of [-.541,.546])segment(g,s*1.956,1.738,0,s*1.956,2.247,z,.039,steel)
      }
      for(const z of [-.527,.527])segment(g,-1.955,2.277,z,1.955,2.277,z,.032,0xb8b3a1)
   })
}
function linen(g,c){
   level(g,146,()=>{
      const hues=c?[0xe8dec4,0x867a95,0xc9aa79,0xc57b5e]:[0xd8c7ac,0x769195,0x97a6a5,0xd48f71]
      for(const [x,z,w,h,k] of [[-1.126,-.529,1.229,1.065,1],[.392,-.534,1.494,1.263,0],
           [1.126,.518,.766,.863,3],[-.369,.52,1.147,1.034,2]]){
         const n=5,X=t=>x+w*(t/n-.5)
         const edge=(j,t)=>[X(j)+.048*t*sin(j*.693+k),2.264-(h+.073*cos(j*1.793+k))*t,z+.078*t*sin(j*2.19+k)]
         for(let j=0;j<n;j++){
            g.quad(edge(j,0),edge(j+1,0),edge(j+1,1),edge(j,1),tint(hues[k],.93+.071*sin(j*1.68)),wood)
         }
         for(const s of duo)slab(g,x+s*.415*w,2.183,z,.047,.153,.064,0x8c7b60,wood)
      }
   })
}
export function lines(ctx,g,x,z,a=.0,y=.114,c=0){
   ctx.parts.repeat('wash-line',washLine,g,x,y,z,a)
   ctx.parts.repeat('laundry-'+c,G=>linen(G,c),g,x,y,z,a)
}

// The university describes bell ornaments on old railings southwest of
// the second gate. A small wrought outline is used here as a local motif.
function bell(g){
   level(g,84,()=>{
      const paint=0xb58c5a
      for(const s of duo){
         segment(g,0,.866,.049,s*.179,.677,.051,.028,paint)
         segment(g,s*.179,.677,.051,s*.234,.36,.061,.027,paint)
         segment(g,s*.234,.365,.061,s*.368,.272,.061,.028,paint)
         segment(g,0,.903,.06,s*.289,.731,.05,.023,paint)
      }
      segment(g,-.373,.264,.061,.373,.264,.061,.028,paint)
      g.cyl(0,.157,.061,.071,.039,.132,paint,5,zinc)
   })
}
export function heritageRail(ctx,g,x,z,w,a=.0,y=.104){
   const c=0x54716c,n=round(w/1.858)
   g.frame(x,z,a,()=>{
      slab(g,0,.013,.0,w,.201,.217,0x967d62,stone)
      level(g,184,()=>{
         slab(g,0,y+1.061,.0,w,.086,.101,c,zinc)
         slab(g,0,y+.231,.0,w,.073,.077,c,zinc)
         row(n+1,w/n,u=>slab(g,u,.139,.0,.094,1.164,.108,c,zinc))
      })
      row(n,w/n,t=>{
         ctx.parts.repeat('bell',bell,g,t,y+.161,.017)
         level(g,84,()=>{
            for(const s of duo){
               post(g,t+s*.442,y+.216,.012,.049,.887,.054,c,zinc)
               post(g,t+s*.633,y+.216,.012,.049,.887,.054,c,zinc)
            }
         })
      })
   })
}
