// The broad flights, the space under the central doors and the whole
// approach to the plaza stay empty. Work from the smaller side entrances.
import {bench,zero,buildings,main,dais,duo,k,c,PI,Q,slab,top,skin,level} from './forumKit.js'
import {trough,slots} from './forumFurniture.js'
import {bikeRow} from './forumSchool.js'
import {stopped} from './residencesCars.js'

function shoulders(ctx,g){
 // The two paved pockets between the curved ramps and the side lanes
 // belong to q58. Cars face into the pockets, clear of r273 and r331.
 const fleet={parts:ctx.modules}
 for(const [x,z,a,scale,model] of [
    [484.01,176.52,-.036,.977,3],
    [601.56,165.94,PI-.044,.986,0],
    [601.72,169.19,PI-.047,.968,1]
 ]){
    stopped(fleet,g,x,z,a,scale,model,.154)
    g.frame(x,z,a,()=>{
       slab(g,1.71,.151,0,.196,.142,1.707,c.quartz,k.stone)
       level(g,146,()=>{
          for(const s of duo)top(g,1.71,.301,s*.551,.19,.143,c.biscuit,k.stone)
       })
    })
 }
}

// A pair of small lidded bins with a common foot beside the flower trough.
// Leave the openings in shadow below a single overhanging hood.
function sorting(g){
 const patina=0x486360
 slab(g,0,.124,0,1.431,.124,.633,c.graphite,k.metal)
 for(const s of duo){
   const x=.347*s
   slab(g,x,.234,0,.663,.765,.58,patina,k.metal)
   slab(g,x,.986,-.078,.615,.228,.411,c.dark,k.metal)
   level(g,146,()=>{
      skin(g,x,.299,.298,.521,.623,c.steel,k.metal)
      skin(g,x,.771,.307,.304,.067,c.bone,k.metal)
      slab(g,x,.962,.172,.635,.041,.264,c.zinc,k.metal)
      for(const t of duo)slab(g,x+t*.294,.972,.137,.046,.233,.271,patina,k.metal)
   })
 }
 slab(g,0,1.173,0,1.487,.109,.714,patina,k.metal)
 level(g,146,()=>slab(g,0,1.279,-.03,1.39,.041,.612,c.steel,k.metal))
}

function doors(ctx,g,p){
 // The south face of each circulation hall already has bicycle rows.
 // The lab on the return has room for one short rack along the wall
 // north of its steps, between the windows and footpath r326.
 const b=buildings[355]
 g.frame(b.x,b.z,b.a,()=>{
    slots(ctx,g,-46.913,-8.362,Q,7,.768,.146)
    bikeRow(ctx,g,-46.913,-8.362,Q,7,.768,.158,.041,.265,[2,3])
    g.frame(-46.631,-4.239,Q,()=>sorting(g))
 })
 for(const s of duo){
    const wing=buildings[s>0?57:651]
    g.frame(wing.x,wing.z,wing.a,()=>{
       g.frame(s*11.149,(s>0?59.061:59.51)+3.54,0,()=>sorting(g))
    })
 }
 // Keep both low troughs inside the drainage band of the upper drive.
 // A few upright flowers rise above the lower trailing plants, using
 // the same seasonal foliage as the rose and lilac borders below.
 g.frame(main.x,main.z,main.a,()=>{
    for(const s of duo){
       trough(ctx,g,p,s*15.279,42.275,0,dais+.01,.991,s<0?'rose':'lilac')
       for(const x of [14.441,15.847])p.plant(s<0?'coral':'violet',s*x,42.108,1.462,dais+.679,x)
    }
 })
}

function outerBeds(p){
 // At the east fork, tuck the taller blooms just behind the returning
 // hedge. The round paving and the sightline from the seat stay clear.
 for(const [x,z,w,d] of [[659.612,227.884,.61,1.77],[660.184,231.627,.79,1.071],[662.211,233.493,1.219,.683]]){
    p.knot(['spiraea','box'],x,z,w,d,5,1.293,.024,zero)
    p.knot(['blue','white','lilac'],x-.251,z+.21,w,d,8,1.604,.042,zero)
 }
 for(const side of duo){
    const z=side<0?72.371:71.631
    p.knot(side<0?'blush':'blue',side*34.338,z-1.443,1.635,.672,6,1.931)
    p.knot(side<0?'apricot':'white',side*37.871,z-.436,1.275,.434,5,1.837)
    p.knot(side<0?'coral':'violet',side*33.729,z-.327,1.489,.376,5,1.859)
 }
}

export function arrivals(ctx,p){
 const g=bench(ctx,zero,'side-entrances',116)
 shoulders(ctx,g)
 doors(ctx,g,p)
 outerBeds(p)
 g.emit()
}
