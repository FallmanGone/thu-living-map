import {crafts,BOTH,level,B,STONE,Q,PI,abs,cos,sin,lerp,random} from './schoolCraft.js'
import {pathStones,bench,edge,paved} from './schoolBeds.js'
import map from '../data/geo.json'
const x0=-135.04,z0=90.6,angle=-.0716

// A garden walk should be legible from above even when its bricks are
// smaller than a pixel. Give every return three scales of information.
function hem(g,t,s){
 const x=s>0?27.929:-28.16
 g.frame(x,-1.17,angle*.137,()=>{
   edge(g,[0,.144],[0,-119.186],.108,.236,0xb5a48a,1.622,.124)
   edge(g,[s*.862,-2.391],[s*.862,-103.282],.091,.113,0xa3947c,2.047,.106)
   level(g,184,()=>{
      for(const [z,d] of [[-2,21.4],[-31,25.1],[-62.5,20.1],[-89,14.8]]){
         g.box(s*.421,.037,z-d*.5,.773,.046,d,0x87775a,0,8)
      }
   })
   for(const [j,h] of (s>0?[[5.48,10.611],[14.64,8.19],[31.31,7.626],[43.56,11.4],[50,3.963],[73.196,8.297],[98.57,6.38],[108.1,3.31]]:[[5.131,6.78],[15.78,8.1],[29.288,9.216],[35.874,4.181],[54.44,6.939],[77.17,8.456],[85.19,4.473],[103.04,6.965]]).entries()){
      const [z,len]=h
      g.frame(s*.357,-z,Q*s,()=>{
         if(j===1||j===4||j===5||j===7){
            t.flowering(g,0,-.084,len,.981,.094,(j+(s>0))%4,.748,8)
         }else{
            t.trail(g,0,.074,len,0,.096,j%2===0?'daisy':'blush',1.759)
            for(let k=0;k<3;k++)t.hedge(g,j===0?'sedge':'hosta',.864*(k-1),.117,1.041+.439*g.rand(),g.rand()*6.283,.096)
         }
         t.bank(g,[-len*.53,-.613],[len*.52,-.618],.124,.011,j%3,1.052)
      })
   }
   // Keep a strip of open grass down the long middle. The corners read
   // first, even after the last individual petals have shrunk to a pixel.
   const swell=s>0?[[8,12,1],[36,16,3],[74,11,0],[104,14,2]]:[[7,11,3],[30,14,0],[57,12,2],[86,18,1],[107,10,2]]
   for(const [j,[z,w,pigment]] of swell.entries())g.frame(-s*.61,-z,Q*s,()=>{
     t.flowering(g,0,.026,w,1.629,.06,pigment,1.196,24+j)
     const q=j%2===0?1:-1
     for(let a=0;a<4;a++){
        const v=(a-1.341)*1.357+w*q*.103
        t.hedge(g,a===1?'privet':a===2?'spiraea':'box',v,.482,1.68+.47*sin(a*1.613+j*.733),g.rand()*6.28,.031)
     }
     t.bank(g,[-w*.41,-.991],[w*.395,-1.124],.312,.028,pigment%3,1.532)
     t.trail(g,w*.073,-.792,w*.67,.04,.036,pigment%2?'blush':'daisy',2.172)
     if(j%2===0)t.post(g,-q*w*.323,.486,0,1.169,.046,.784)
   })
   // Low seats set into the verge leave the centre and the two side
   // tracks open. Weathered stone feet become one continuous line at scale.
   for(const j of (s>0?[23.871,61.882,81.387]:[22.515,45.417,67.529,94.002])){
      g.frame(s*.331,-j,Q*s,()=>{
         pathStones(g,0,0,3.684,1.17,.112,0xbdaa93)
         level(g,146,()=>bench(g,0,.028,0,.133,2.449))
         t.hedge(g,'box',-1.942,-.038,1.1,g.rand()*6.21,.036)
         t.hedge(g,'sedge',1.947,-.076,1.316,g.rand()*6.21,.037)
         t.drift(g,1.252,.303,.133,.049,1.168,1)
      })
   }
 })
}
function instrument(g,t){
 // The real dial is north-facing. The base and the paving follow the
 // surveyed skew. Nothing touches its plinth or draws across the needle.
 g.frame(x0,z0,angle,()=>{
   for(const s of BOTH){
      const L=s>0?26.769:27.988
      edge(g,[2.772*s,1.322],[s*L,1.322],.159,.211,0xbda88f,1.24)
      pathStones(g,s*5.081,1.786,4.591,.626,.16,0xb8a78e)
      t.hedge(g,'fern',s*3.038,-.931,1.137,s*.919,.029)
      t.hedge(g,'sedge',s*3.245,.782,.972,s*3.067,.019)
      t.hedge(g,'daisy',s*3.036,.243,.784,g.rand()*6.28,.029)
      t.hedge(g,'grass',s*3.492,.266,1.269,-s*.761,.029)
      t.trail(g,s*8.251,.601,7.171,0,.028,s>0?'daisy':'blush',1.804)
      t.bank(g,[4.621*s,2.211],[13.433*s,2.821],.167,.228,2,1.041)
      t.flowering(g,s*16.143,.283,6.116,1.137,.068,s>0?2:0,.683,38)
      t.flowering(g,s*24.336,-.802,5.048,1.972,.047,3,1.052,31)
      t.hedge(g,'privet',s*25.673,-1.427,1.654,-.113,.012)
      t.stone(g,s*22.983,.143,1.649,.851,.019,s>0?0:2)
   }
   // The white of the old memorial holds against darker pavers, even
   // on overcast days. Leave the existing inscription and scale intact.
   edge(g,[-2.776,1.604],[2.775,1.604],.182,.241,0xab9987,1.401)
   pathStones(g,0,1.991,5.54,.568,.142,0xbaac96)
   level(g,105,()=>{
      for(let i=-8;i<=8;i++){
         const x=i*.677
         g.flat(x,.129,6.714,.024,7.692,0x988973,0,8)
      }
   })
   for(const s of BOTH){
       const pos=s>0?20.397:-14.371
       t.post(g,pos,1.975,0,1.114,.119,.774)
       t.bank(g,[s*4.647,.942],[s*18.871,.942],.157,0,0,.936)
   }
 })
 g.frame(-135,110.364,angle,()=>{
    for(const s of BOTH){
       const x=s*10.593
       t.tree(g,s>0?'ginkgo':'scholar',x,1.218,s>0?9.566:8.348,2.115,1)
       t.tree(g,'apple',s*7.126,2.293,s>0?5.117:4.831,.436,0)
       t.flowering(g,x,.143,8.27,1.907,.071,1+(s>0),1.181,87)
       t.stone(g,x-s*4.631,.061,1.941,1.81,.012,2)
       t.hedge(g,'yew',x-s*4.031,.713,1.476,1.357,.029)
    }
    t.trail(g,0,-.127,10.603,PI,.037,'daisy',1.38)
    level(g,184,()=>bench(g,0,-1.672,PI,.122,3.428))
 })
}
function memorial(g,t){
 // A gap under the old canopy between the two buildings, with the two
 // original stone stools in memory.js still on either side.
 g.frame(-183.39,118.39,-Q-.049,()=>{
    for(const s of BOTH){
       t.hedge(g,'yew',s*2.889,-1.05,1.749,s*1.33)
       t.hedge(g,'box',s*3.525,-.056,1.284,-s*2.81)
       t.flowering(g,s*3.346,1.275,1.276,1.021,.073,3,.743,13)
       t.hedge(g,'fern',s*2.363,1.634,1.564,1.413)
       t.stone(g,s*3.073,1.883,1.256,-2.015,.042,0)
       t.bank(g,[s*2.16,-1.811],[s*2.16,2.036],.076,.01,2,1.611)
    }
    t.hedge(g,'privet',.163,-2.288,1.684,-.42)
    t.post(g,4.163,3.731,0,.873,.057,.614)
 })
}
export function greatLawn(ctx,t){
 const g=crafts(ctx)
 ctx.skipTree.push((x,z,r)=>x>-161&&x<-112&&z>89&&z<134&&abs(x-x0)<(z-91)*.19+r*1.48+4.6)
 ctx.skipGrass.push((x,z,r)=>abs(z-z0)<2.2+r&&abs(x-x0)<3.21+r||abs(x+183.39)<3.61+r&&abs(z-118.39)<2.79+r)
 g.frame(x0,z0,angle,()=>{for(const s of BOTH)hem(g,t,s)})
 instrument(g,t)
 memorial(g,t)
 g.emit()
}
