import buildings from './data/buildings.json'
import {reading} from './studio/notes.js'
import {area} from './areas.js'
import {Builder,Collection} from './geometry.js'
import {build as heritage} from './heritage.js'
import {build as east} from './east.js'
import {build as living} from './living.js'
import {build as other} from './other.js'
const regions={heritage,east,living,other}
export function campus(add,signs,except=new Set()){
 const tiles=new Map()
 for(const b of buildings){
   b.zone=area(b.i)
   if(except.has(b.i))continue
   const k=Math.floor(b.x/195)+','+Math.floor(b.z/195)
   if(!tiles.has(k))tiles.set(k,[])
   tiles.get(k).push(b)
 }
 for(const list of tiles.values()){
   const buf=new Collection(signs)
   buf.estate={}
   for(const b of list){
     const g=new Builder(buf,b)
     buf.estate.sine=g.s;buf.estate.cosine=g.c
     const info=reading(b.i,regions[b.zone](b,g))
     if(!info)throw Error('Missing building '+b.i)
     b.info=info;b.label=info.name||b.name
     b.height=g.maxY
   }
   buf.emit(add)
 }
 return buildings
}
