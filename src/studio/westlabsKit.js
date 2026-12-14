// Reuse the glazing, stone, park furniture and per-mesh index cuts from
// the adjoining library. Each reach of the river keeps its own bounds.
import {catalogue,world,local,k,min,abs,slab,level,skin,rect,face,reveal,tint,lamp,tree,tau} from './stacksKit.js'
import {beds,litter,parked} from './stacksGarden.js'
export * from './stacksKit.js'
export {flags,walk,kerb,edge,bench,standard,poster,bikeRow,plantingRock} from './stacksGarden.js'
export {rail,soil,canopy} from './stacksBanks.js'

export function precinct(scene,tag,fn){
 const scope={...scene,add(geo,type,...args){
    const name=geo.userData.stacks||geo.name?.replace(/^stacks\//,'')||type
    delete geo.userData.stacks
    geo.userData.westlabs=tag+'/'+name
    geo.name='westlabs/'+geo.userData.westlabs
    return scene.add(geo,type,...args)
 }}
 const ctx={...scope,...catalogue(scope),pedals:[],beds:beds(scope),leaves:litter(scope)}
 fn(ctx)
 ctx.beds.finish()
 ctx.leaves.emit()
 if(ctx.pedals.length)parked(ctx)
 ctx.finish()
}

// Register only the hand-planted areas. A cheap world AABB precedes any
// local curve or path checks, since this runs on all the campus saplings.
export function reserve(ctx,site,l,r,b,f,within,options={}){
 const cx=(l+r)*.5,cz=(b+f)*.5,[X,Z]=world(cx,cz,site)
 const C=Math.cos(site.a),S=Math.sin(site.a)
 const R=(r-l)*.5,D=(f-b)*.5,W=abs(C)*R+abs(S)*D,H=abs(S)*R+abs(C)*D
 function test(x,z,p){
    if(abs(x-X)>W+p||abs(z-Z)>H+p)return false
    const u=(x-X)*C+(z-Z)*S,v=(z-Z)*C-(x-X)*S
    if(abs(u)>R+p||abs(v)>D+p)return false
    return !within||within(u+cx,v+cz,p)
 }
 if(options.trees!==false)ctx.skipTree.push((x,z,r=0)=>test(x,z,min(1.191,.27*r)))
 if(options.bikes!==false)ctx.skipBike?.push((x,z)=>test(x,z,.651))
 if(options.grass!==false)ctx.skipGrass.push((x,z,r=0)=>test(x,z,min(.618,.639*r)))
 if(options.lamps!==false)ctx.skipLamp.push((x,z)=>test(x,z,.079))
}

export function dressTree(ctx,g,x,z,h,kind,s=.874,y=.019,shade=true){
 tree(ctx,g,x,z,h,kind,g.rand()*tau,g.rand()>.58?1:0,y-.082)
 if(!s)return
 const {clump,at}=ctx.beds
 clump(g,['lawn','ground','meadow','hosta'],x,z,1.222*s,1.056*s,6,1.124*s,y)
 if(shade){
    clump(g,['privet','box','yew'],x+.091*s,z,s,.683*s,4,1.061*s,y)
    at(g,'spiraea',x-.656*s,z+.319*s,s*.907,y)
 }
}

export function wall(g,w,h,base,openings,dye,kind=k.brick,limit=267){
 level(g,limit,()=>{
   face(g,rect(0,base,w,h-base),openings.map(o=>o.outline),0,dye,kind)
   for(const {outline,depth=.214} of openings)reveal(g,outline,0,depth,tint(dye,.779),kind)
 })
 level(g,-limit,()=>{
   skin(g,0,base,0,w,h-base,dye,kind)
   for(const {outline,far=0x415967,lit} of openings){
     face(g,outline,[],.018,far,lit?k.lit:k.dim)
   }
 })
}
export function porchLight(ctx,g,x,y,z,scale=.85,power=.35,cold=0){
 const bracket=b=>{
    level(b,184,()=>{
       slab(b,0,.043,0,.152,.326,.146,0x554638,k.metal)
       b.beam([0,.269,0],[0,.358,.241],.048,0x332e29,5,k.metal)
       b.cyl(0,.31,.259,.136,.097,.096,0x614c3c,7,k.metal)
       b.cyl(0,.049,.259,.108,.139,.259,0xffefbc,7,k.lamp)
       b.cyl(0,.018,.259,.069,.126,.054,0x594437,7,k.metal)
    })
    level(b,105,()=>{
       for(const d of [-1,1])b.beam([.092*d,.043,.289],[.135*d,.319,.244],.015,0x816448,5,k.metal)
       b.cyl(0,.286,.259,.162,.151,.044,0x9e8154,7,k.metal)
    })
 }
 ctx.put(g,'Bracket lamps',bracket,x,y,z,0,scale)
 if(power)lamp(ctx,g,x,y+.111*scale,z+.491*scale,power,cold)
}

export function nameplate(g,x,y,z,label,w,h,col=0x465349,letters=0xefdfbd,metal=0xb49970){
 level(g,184,()=>{
    slab(g,x,y,z,w,h,.061,metal,k.metal)
    slab(g,x,y+.025,z+.026,w-.052,h-.05,.034,col,k.metal)
    g.sign(label,x,y+h*.496,z+.058,w*.847,h*.642,letters)
 })
 level(g,84,()=>{
    for(const s of [-1,1])for(const d of [-1,1])skin(g,x+s*(.5*w-.049),y+h*.48+d*(h*.5-.05),z+.069,.016,.019,0xf1e2b2,k.metal)
 })
}
