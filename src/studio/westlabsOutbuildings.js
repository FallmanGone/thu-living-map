// Two low, unlabelled footprints bordering the grove. The slight
// offsets between their axes are present in the original survey.
import {buildings,k,workshop,wall,row,sidesOf,slab,bead,level,Q,rainpipe,porchLight} from './westlabsKit.js'
import {apron,pieces,margin,coping,iron,sash,cupboard} from './westlabsBricks.js'
import {rollRoof,standing,chimney,condenser} from './westlabsIron.js'
import {register} from './stacksScreen.js'

const grey=0xbeb59d,ochre=0xb08a67,ash=0x877c6b
function service(ctx,g,w,side,west,H){
 const cuts=[],gaps=[]
 const pane=(x,w,y=1.157,h=1.496)=>{
    cuts.push(sash(g,x,y,w,h,{light:.099,depth:.183,blind:.231,shade:west?iron:0xd0cbbb,
          cols:w<1.874?2:3,rows:2,bars:Math.ceil(w/.242),sill:0xd8c6ab}))
 }
 const door=(x,w,shade,grille=false)=>{
    gaps.push([x,w+.146])
    cuts.push(cupboard(g,x,.235,w,2.316,shade,grille))
    margin(g,x,.243,w,2.316,west?0xd2b692:0xb9ad96,.117,.064)
    slab(g,x,.07,.363,w+.626,.168,.864,0xb1a389)
    slab(g,x,2.741,.361,w+.742,.113,1.02,0xbfb39a)
    if(!grille){
       g.threshold(x,.598,w,1.26)
       porchLight(ctx,g,x+w*.5+.321,2.135,.037,.68,.232)
       level(g,105,()=>{
          for(const u of [-1,1])g.beam([x+.437*w*u,2.798,.712],[x+.437*w*u,3.103,.058],.027,iron,4,k.metal)
       })
    }
 }
 if(west){
   if(side===1){
      door(1.371,2.813,0x466359)
      door(-6.467,1.72,0x5a685a)
      for(const x of [-4.09,-1.847,4.515,6.961])pane(x,1.707,1.094,1.518)
      rainpipe(g,-.311,.082,.389,H-.404)
      condenser(ctx,g,-2.918,.26,0,0,.872)
   }else if(side===0){
      register(g,1.916,1.918,.023,1.263,.717,5)
      rainpipe(g,2.813,.079,.376,H-.408)
      pane(-1.227,2.37,1.709,.987)
   }else if(side===2){
      register(g,1.929,2.145,.033,1.383,.531,4)
   }else{
      row(5,3.194,x=>pane(x,2.317,1.644,1.026))
      for(const x of [-7.481,7.384])rainpipe(g,x,.086,.402,H-.406)
   }
 }else{
   if(side===0){
      door(-4.038,2.617,0x6c6054,true)
      for(const x of [.634,3.395,6.164])pane(x,1.981)
      for(const x of [-7.311,7.214])rainpipe(g,x,.116,.381,H-.419)
   }else if(side===1){
      door(.376,2.137,0x516656)
      pane(-2.891,2.263)
      pane(3.179,1.937)
      condenser(ctx,g,-4.451,.348)
      rainpipe(g,4.793,.109,.392,H-.388)
   }else if(side===2){
      pane(-5.492,2.21,1.551,1.232)
      door(-1.851,2.659,0x546354)
      pane(1.447,1.952)
      pane(4.371,1.986)
      register(g,6.761,1.861,.016,1.191,.787,4)
      rainpipe(g,3.046,.104,.376,H-.426)
   }else{
      row(2,5.141,x=>pane(x,2.173,1.828,.871))
   }
 }
 wall(g,w,H,.073,cuts,west?ochre:grey,west?k.brick:k.wall)
 pieces(g,w,gaps,span=>apron(g,span,.626,ash))
 slab(g,0,H-.387,-.027,w+.062,.142,.413,west?0x9e7659:0xc7b393,k.brick)
 level(g,146,()=>bead(g,0,H-.235,.033,w+.146,.077,.516,0xdbc4a5))
 if(!west)coping(g,w,H,0xcfc9b7,.582,.097)
}
export function sheds(ctx){
 for(const west of [false,true]){
   const site=buildings[west?619:618],ring=site.rings[0]
   const g=workshop(ctx,west?'West shed':'East shed',site),H=west?3.418:3.891
   sidesOf(g,ring,(w,i)=>service(ctx,g,w,i,west,H))
   if(west){
      for(const q of [-1,1])g.frame(8.237*q,0,-Q*q,()=>{
         g.tri([-3.648,H-.061,0],[3.648,H-.061,0],[0,H+.778,0],0x937455,k.brick)
         register(g,0,H+.134,.032,.971,.252,2)
      })
      g.frame(0,0,Q,()=>standing(g,-3.968,3.999,-8.697,8.693,H,.693,0x817b70,.504,0x9c8d7e))
   }else{
      g.slab([ring],H-.229,.277,0xa19886,k.slate)
      rollRoof(g,-4.913,4.899,-7.693,7.688,H+.063,0x958e7f,.899,false)
      chimney(ctx,g,-1.094,H+.091,-1.633,.592)
      const ventZ=-5.225
      slab(g,2.692,H+.08,ventZ,2.263,.356,1.434,0xab9982)
      slab(g,2.692,H+.412,ventZ,2.377,.094,1.546,0xc4bda8)
      register(g,2.692,H+.103,ventZ+.733,1.837,.237,3)
   }
   g.emit()
 }
}
