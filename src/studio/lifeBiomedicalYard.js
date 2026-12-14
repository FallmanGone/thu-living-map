import {PI,Q,BOTH,lab,row,k,slab,top,M,square,lane,trees,margin,parking} from './lifeKit.js'
import {ivory,faceBrick} from './lifeBiomedicalFaces.js'
const sand=0xbeb39d,pave=0xb2a995

function entry(ctx,g,x){
 // A broad brick seat on a grass bed faces the junction. The upper
 // canopy and signs belong to the building and are kept clear of trees.
 ctx.sight(g,13.981,40.736,50.663,16.11)
 square(ctx,g,15.717,36.366,41.954,4.686,.116,pave)
 square(ctx,g,x,37.498,13.31,5.476,.154,sand,0,1.548)
 square(ctx,g,x,43.126,8.193,11.711,.146,sand,0,1.378)
 lane(ctx,g,[x,47.879],[10.261,51.426],8.366,.15,sand)
 for(const s of BOTH){
    top(g,x+s*3.871,.179,43.982,.247,10.449,0x8e8676)
    top(g,x+s*3.686,.18,43.984,.069,10.453,0xede1ce)
    margin(ctx,g,x+s*7.063,36.292,4.346,2.814,0,.648,1,{rocks:false,y:.212})
    ctx.garden.pole(g,x+s*4.548,42.537,.149,.925)
 }
 for(const [X,Z,W,D] of [[.86,40.344,9.891,3.883],[1.337,46.403,10.151,3.904],
    [29.582,38.266,13.883,3.931],[26.826,46.782,17.392,3.832]]){
    margin(ctx,g,X,Z,W,D,0,.828,2,{y:.191,trim:.103})
 }
 square(ctx,g,20.627,42.867,33.449,3.413,.132,pave,0,1.681)
 square(ctx,g,-.172,43.571,16.427,2.662,.143,pave)
 const X=3.311,Z=40.938
 slab(g,X,.118,Z,4.19,1.292,.937,faceBrick,k.brick)
 slab(g,X,1.405,Z,4.323,.157,1.057,ivory)
 M(g,()=>{
   top(g,X,1.574,Z,3.535,.553,0xc2a47a,k.metal)
   row(9,.329,u=>top(g,X+u,1.596,Z,.097,.358,0x897761,k.metal))
 })
 for(const [u,v,h,s] of [[-1.113,39.717,8.336,1],[21.492,37.431,8.179,0],
    [29.229,38.748,9.469,2],[34.981,39.078,8.515,1],[-2.628,46.964,9.687,0]]){
    trees(ctx,g,[[u,v,h,'ginkgo',s,.639,.168]])
 }
 trees(ctx,g,[[29.534,46.19,6.826,'apple',1,.827,.202],[36.996,46.539,9.538,'scholar',2,.831]])
 ctx.garden.seat(g,21.17,43.967,PI,.153)
 ctx.garden.seat(g,32.621,41.431,0,.143)
 ctx.garden.stops(g,11.423,48.783,4,0,2.347,.151)
}
function court(ctx,g,s){
 const x=s>0?16.27:-16.96,Z=s>0?-.5:-.714,u=s>0?27.021:-27.455
 const a=s>0?0:PI
 square(ctx,g,s*27.213,Z,21.923,16.756,.122,pave)
 lane(ctx,g,[x,Z],[s*43.469,Z],4.491,.143,sand,1.527)
 lane(ctx,g,[u,Z],[u,s*8.983],4.732,.151,sand,1.64)
 for(const t of BOTH){
   const X=s*21.985,z=Z+t*5.261
   margin(ctx,g,X,z,5.133,3.828,a,.828,s>0?3:2,{y:.267})
   margin(ctx,g,s*33.647,z,7.171,3.917,a,.716,s>0?1:4,{y:.243})
   trees(ctx,g,[[X+.711,z,6.791+(t>0?2.213:.168),t>0?'ginkgo':'apple',1,.513,.27],
     [s*34.184,z,8.891,t>0?'apple':'scholar',2,.706,.253]])
   if(s*t<0)ctx.garden.seat(g,u,z,t>0?PI:0,.147)
 }
 ctx.garden.pot(g,s*28.824,-s*4.736,0,.151)
 ctx.garden.pole(g,s*29.719,1.627,.147,.841)
 ctx.garden.pole(g,s*38.219,-2.884,.147,.905)
}
function side(ctx,g,s){
 // A direct walk crosses the outer planting strip at each service door.
 const x=s>0?31.64:-32.16,z=s>0?-32.644:32.531,W=s>0?46.603:-43.174
 const axis=s>0?40.223:-39.786
 lane(ctx,g,[x,z],[W,z],4.297,.149,sand)
 lane(ctx,g,[axis,45.533],[axis,-50.021],2.922,.133,pave)
 lane(ctx,g,[x,-s*2.046],[W,-s*2.046],4.559,.136,pave)
 for(const q of [14.423,24.913,39.991])if(q!==39.991||s>0){
    margin(ctx,g,s*36.136,-s*q,7.644,3.124,Q,.836,4)
    trees(ctx,g,[[s*36.216,-s*q,11.387+(q>18?1.259:0),'plane',2,.834]])
 }
 for(const v of [-28.377,-14.516,11.449,26.341,39.229]){
    const X=s>0?44.081:-41.914
    const V=s<0&&v===-14.516?-10.613:v
    trees(ctx,g,[[X,V,10.736+g.rand()*2.511,'scholar',1,.891]])
 }
 parking(ctx,g,s>0?43.326:-41.687,18.884*s,14,Q,{space:.673,y:.166})
 for(const z of [-41.318,-24.111,6.272,30.141]){
    ctx.garden.pole(g,axis+s*1.664,z,.143,.934)
 }
}
function rear(ctx,g){
 square(ctx,g,-17.881,-38.072,41.483,5.387,.126,pave)
 lane(ctx,g,[-24.921,-35.451],[-24.921,-59.307],5.342,.154,sand,1.783)
 lane(ctx,g,[-44.531,-48.049],[46.612,-48.049],4.652,.133,pave)
 square(ctx,g,17.321,-44.914,27.923,3.343,.124,pave)
 for(const X of [-35.811,-14.921,-1.488,12.69,27.327,39.429]){
    margin(ctx,g,X,-53.687,10.215,4.638,PI,.997,3)
    trees(ctx,g,[[X-2.316,-53.204,11.521+g.rand()*1.714,'scholar',1,.598],
      [X+2.972,-54.314,10.201+g.rand()*2.847,'ginkgo',2,.837]])
 }
 for(const X of [-33.182,-13.107]){
    margin(ctx,g,X,-42.569,9.163,3.896,PI,.797,1)
    trees(ctx,g,[[X+.111,-42.171,8.914,'apple',1,.731]])
 }
 parking(ctx,g,-7.513,-38.124,21,0,{y:.144,space:.683})
 for(const x of [-23.914,5.331,32.273])ctx.garden.pole(g,x,-50.818,.157,.929)
 lane(ctx,g,[-42.768,46.016],[-5.161,46.016],3.697,.134,pave)
 parking(ctx,g,-20.892,45.583,20,0,{space:.711,y:.149})
}
export function biomedicalYard(ctx,x){
 const g=lab(ctx,580,'courts')
 entry(ctx,g,x)
 for(const s of BOTH){
    court(ctx,g,s)
    side(ctx,g,s)
 }
 rear(ctx,g)
 g.emit()
}
