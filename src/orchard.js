import * as T from 'three'
import bytes from './data/orchard.bin'
import {sculptor} from './sculpt.js'
import {copies} from './furniture.js'
import {vertex} from './shaders.js'
export const carvePlant=/* @__PURE__ */sculptor(bytes)
export const botanicalLimit=126
export function garden(add,u,accents){
 const shadow=new T.ShaderMaterial({uniforms:u,defines:{BOTANY:1},side:T.DoubleSide,colorWrite:false,vertexShader:vertex,fragmentShader:'void main(){gl_FragColor=vec4(1.);}'})
 const model=(id,sites,limit,size)=>{
   copies((geo,type,detail,mat,depth,instances)=>add(geo,type,detail,mat,shadow,instances),sites,g=>carvePlant(g,id),limit,size,'botany')
 }
 for(const [id,k,h] of [['willow',4,8.7],['cedar',2,14.6],['scholar',1,10.17]]){
    const sites=accents.filter(p=>p[4]===k).map(([x,z,height,r,type,seed])=>[x,z,seed*19.16,height/h,-.055])
    model(id,sites,botanicalLimit,72)
 }
 const reeds=[]
 for(const [x,z,d] of [[-565,157,.29],[-574,159.8,-.38],[-577.2,156,.73],[-280.7,-37.15,2.61],[-285,-34,3],[-257.23,-38.3,-2.87],[-358,-45,-.12],[-364,-47.8,.11]]){
    for(let i=0;i<4;i++)reeds.push([x+Math.cos(d)*i*.6,z+Math.sin(d)*i*.6,3.43*i,.55+.63*Math.abs(Math.sin(i+z)),-.051])
 }
 model('reeds',reeds,98,100)
}
