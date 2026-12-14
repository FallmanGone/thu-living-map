import ways from '../data/outerWays.json'
import {Builder,Collection,random} from '../geometry.js'
import {repeatProp} from './outerWaysProps.js'
import {sections,between,channel,strip,site} from './railKit.js'

const stone=0xbab4a4,granite=0x98968b,cap=0xcbbda3

function shore(ctx,rows){
 const blocks=new Map(),posts=[]
 for(const [garden,points] of rows){
   const [x,z]=points[Math.floor(points.length/2)]
   const key=Math.floor(x/563)*35+Math.floor(z/563)
   if(!blocks.has(key))blocks.set(key,new Builder(new Collection(ctx.signs)))
   const g=blocks.get(key)
   const path=sections(points.map(([x,z])=>[x,z,.012]))
   for(let j=1;j<path.length;j++){
     const a=path[j-1],b=path[j]
     if(garden){
       channel(g,a,b,0,0,.466,.251,granite,'stone',false)
       channel(g,a,b,0,.251,.538,.123,cap,'stone',false)
       g.detail(()=>{
         channel(g,a,b,0,.991,.103,.088,0x65584d,'wood',false)
         channel(g,a,b,0,.663,.067,.061,0x9e8e7a,'wood',false)
       })
       const n=Math.ceil((b.distance-a.distance)/2.34)
       for(let k=0;k<n;k++)posts.push(site(between(a,b,k/n),0,.337))
     }else{
       strip(g,a,b,-.496,0,-.213,.187,granite,'stone')
       strip(g,a,b,-.213,.187,.226,.187,stone,'stone')
       strip(g,a,b,.226,.187,.439,0,granite,'stone')
     }
   }
   if(garden)posts.push(site(path.at(-1),0,.337))
 }
 for(const g of blocks.values())g.buf.emit((shape,layer,lod)=>{
   shape.name='outer/shore'
   ctx.add(shape,layer,lod||544)
 })
 repeatProp(ctx,'shorePost',posts,365,g=>{
   g.box(0,0,0,.135,.823,.144,stone,0,'stone')
   g.box(0,.807,0,.17,.071,.177,cap,0,'stone')
 })
}

function outcrop(g,rand,x,z,r,h,col){
 const top=[x+.077,h,z-.059]
 const bottom=[],shelf=[]
 for(let i=0;i<6;i++){
   const a=(i+rand()*.471)*Math.PI/3
   const dx=Math.cos(a)*r*(.827+rand()*.417),dz=Math.sin(a)*r*(.645+rand()*.351)
   bottom.push([x+dx,.008,z+dz])
   shelf.push([x+dx*.781,h*(.522+.311*rand()),z+dz*.687])
 }
 for(let j=0;j<6;j++){
   const i=(j+1)%6
   g.quad(bottom[j],shelf[j],shelf[i],bottom[i],col,'rock')
   g.tri(shelf[j],top,shelf[i],col,'rock')
 }
}

function margins(ctx,rows){
 for(let i=0;i<3;i++){
   const sites=rows.filter((_,j)=>j%3===i)
   const rng=random(3286+i*721)
   repeatProp(ctx,'boulder',sites,369,g=>{
     outcrop(g,rng,-.131,.022,.791,.361+.136*i,0x938b7d)
     outcrop(g,rng,.676,-.032,.461,.317+.054*i,0xaaa38d)
     if(i!==1)outcrop(g,rng,-.863,.111,.351,.291,0x857f73)
   })
   repeatProp(ctx,'rushes',sites,198,g=>{
     // The long blades rise just behind each rock. The two material
     // families use the same weather response as the inner garden.
     for(let j=0;j<(i?11:6);j++){
       const x=rng()*2.541-1.29,z=-.417-rng()*.695
       const a=rng()*Math.PI,c=Math.cos(a),s=Math.sin(a)
       const h=.363+rng()*.674
       const dx=c*.126,dz=s*.126
       g.tri([x-dx,.019,z-dz],[x+dx,.019,z+dz],[x+dz,h,z-dx],j%2?0x909954:0x77874b,'bush')
       g.tri([x-dz,.016,z+dx],[x+dz,.016,z-dx],[x-dx,h*.798,z-dz],0x88945a,'bush')
     }
   })
 }
}

export function waterfront(ctx){
 shore(ctx,ways.waterfront.walls)
 margins(ctx,ways.waterfront.rocks)
}
