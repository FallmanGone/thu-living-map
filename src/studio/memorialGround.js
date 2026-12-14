// Low hardscape. Photo-specific footprints stay in the individual site files.
import {row,box,F,B,tint,level,IRON,STONE,steel} from './schoolCraft.js'
import {edge,ribbonBed,pathStones} from './schoolBeds.js'

// Register hand-drawn places without suppressing the distant forest. A
// rejection in world space avoids a rotation for most of the grass survey.
export function reserve(ctx,g,extent,grass,tree,light){
 const {x,z,c,s}=g
 const test=mask=>(X,Z,r=.15)=>{
    const u=X-x,v=Z-z
    if(u< -extent-r||u>extent+r||v< -extent-r||v>extent+r)return false
    return mask(c*u+s*v,c*v-s*u,r)
 }
 if(grass)ctx.skipGrass.push(test(grass))
 if(tree)ctx.skipTree.push(test(tree))
 if(light)ctx.skipLamp.push(test(light))
}

export function grated(g,x,z,y=.158,w=.767,d=.419,a=0){
 level(g,146,()=>g.frame(x,z,a,()=>{
    g.flat(0,y+.008,0,w,d,0x373737,0,IRON)
    for(const s of [-1,1])g.flat(0,y+.014,s*(d*.5-.024),w,.053,0x65625b,0,IRON)
    const n=Math.max(2,Math.round(w/.078))
    row(n,(w-.061)/n,u=>g.flat(u,y+.013,0,.039,d-.068,0x817b6f,0,IRON))
 }))
}

export function taper(g,bed,x,z,w,d,options={}){
 const {pigment=0xb5aa98,y=.262,palette=0,mass=1.152,a=0,trim=.147}=options
 const s=Math.min(d*.284,w*.113,.58),u=w*.5,t=d*.5
 g.frame(x,z,a,()=>{
    const poly=[[-u,t-s],[-u+s,t],[u-s,t],[u,t-s],[u,-t],[-u,-t]]
    ribbonBed(g,poly,y,trim,pigment)
    bed.flowering(g,0,-.076,w-.461,d-.095,y-.019,palette,mass)
    bed.bank(g,[-u+s,t+.244],[u-s,t+.244],.181,.066,palette%3,.738)
 })
}

export function stoneRun(g,bed,A,D,width,y=.148,c=0xb6ab97,curb=3){
 const x=D[0]-A[0],z=D[1]-A[1],w=Math.hypot(x,z)
 if(w<.15)return
 g.frame((A[0]+D[0])*.5,(A[1]+D[1])*.5,Math.atan2(z,x),()=>{
   pathStones(g,0,0,w,width,y,c,true)
   for(const s of [-1,1])if(curbs(s)){
      edge(g,[-w*.5,s*width*.5],[w*.5,s*width*.5],y+.042,.127,tint(c,.963))
      bed.bank(g,[-w*.473,s*width*.417],[w*.473,s*width*.417],y+.019,0,0,.479)
   }
 })
 function curbs(s){return curb&(s<0?1:2)}
}

export function plaquePost(g,name,x,z,a=0,y=.161){
 g.frame(x,z,a,()=>{
   level(g,184,()=>{
      B(g,0,y,0,.191,1.883,.162,steel,.016,IRON)
      B(g,0,y+1.133,.139,1.053,.728,.137,0x866649,.019,IRON)
      F(g,0,y+1.167,.222,.977,.654,0x554d41,IRON)
      g.sign(name,0,y+1.577,.223,.829,.227,0xffedc0)
   })
   level(g,84,()=>{
      box(g,0,y,.033,.294,.306,.25,0x8b867d,STONE)
      row(3,.075,t=>F(g,0,y+1.322+t,.234,.733,.019,0xb6a988,IRON))
   })
 })
}
