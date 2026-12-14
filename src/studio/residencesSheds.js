// A light lean-to over a bicycle stand, no enclosed wall or shed footprint.
// Tubes and ribs are kept independent of the shaded pressed sheet.
import {Q,duo,row,level,slab,post,segment,source,tint,stone,zinc,lamp,sin} from './residencesKit.js'
import {pad,kerb,ironTile} from './residencesGarden.js'
import {stand} from './residencesProps.js'
const grey=0x627173,postColour=0x485f60
function awning(g,c){
   const w=3.603
   const l=-w*.5,r=w*.5
   const point=(x,u,dy=0)=>[x,2.266+.53*sin(2.164*u)+dy,-1.256+2.658*u]
   const col=tint(c,.761)
   level(g,267,()=>{
      post(g,l,0,-.996,.123,2.43,.128,postColour,zinc)
      slab(g,0,1.934,-.978,w,.135,.116,postColour,zinc)
      slab(g,0,2.177,-1.209,w,.146,.119,col,zinc)
      slab(g,0,2.633,1.409,w,.116,.097,grey,zinc)
      for(let j=0;j<5;j++){
         const k=j/5,t=(j+1)/5
         g.quad(point(l,t),point(r,t),point(r,k),point(l,k),tint(c,j===4?.94:1),zinc)
      }
   })
   level(g,146,()=>{
      slab(g,l,0,-.993,.271,.311,.276,0xa1947f,stone)
      segment(g,l,1.46,-.987,l,2.607,.389,.057,grey,zinc)
      segment(g,l,2.361,-1.01,l,2.654,1.411,.064,grey,zinc)
      for(let i=0;i<5;i++){
         g.beam(point(l,i/5,.039),point(l,(i+1)/5,.039),.041,grey,4,zinc)
      }
      row(5,w/5,(x,j)=>{
        for(let i=0;i<5;i++){
           const a=x-.041,b=x+.041,t=i/5,s=(i+1)/5
           g.quad(point(a,s,.017),point(b,s,.017),point(b,t,.017),point(a,t,.017),tint(c,1.211),zinc)
        }
      })
      slab(g,0,2.392,-.517,.931,.073,.143,0xfde7a7,lamp)
   })
}
export function shelter(ctx,g,x,z,a,n=4,tone=0,y=.139){
   const c=[0x627983,0x68847c,0x778489,0x7a715f][tone%4],w=n*3.603
   g.frame(x,z,a,()=>{
      pad(ctx,g,0,.094,w+.608,3.036,ironTile,y)
      kerb(g,0,-1.381,w+.617,0,y,.091)
      for(const s of duo)kerb(g,s*(w*.5+.26),.037,3.009,Q,y,.09)
      row(n,3.603,(u,i)=>{
         ctx.parts.repeat('cycle-cover-'+tone,G=>awning(G,c),g,u,y,0)
         stand(ctx,g,u,.207,.014,5,.155,y+.007,false)
         if(i%2===1)source(ctx,g,u,y+2.429,-.317,.319,1)
      })
      post(g,w*.5,y,-.996,.123,2.43,.128,postColour,zinc)
      slab(g,w*.5,y,-.996,.271,.304,.274,0x978b76,stone)
      segment(g,w*.5,y+1.46,-.987,w*.5,y+2.607,.389,.057,grey,zinc)
   })
}
