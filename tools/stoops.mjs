// Extract local entry axes from the same details we use to draw the buildings.
import esbuild from 'esbuild'
import fs from 'node:fs'
const source=`
import {campus} from './src/campus.js'
const doors=[],stone=[]
const all=campus((g,type)=>{
 if(type!=='ground')return
 const a=g.attributes.position.array
 for(const i of g.index.array)stone.push(Math.round(a[i*3]*20),Math.round(a[i*3+2]*20))
},{
 add:()=>Array(8).fill(0),
 threshold:(...t)=>doors.push(t.map(v=>Math.round(v*10000)/10000))
})
const count={}
for(const d of doors){count[d[7]]=(count[d[7]]||0)+1}
console.log(count,new Set(doors.map(d=>d[0])).size,'buildings',doors.length,'doors')
require('node:fs').writeFileSync('review/stoops.json',JSON.stringify(doors))
require('node:fs').writeFileSync('review/terraces.bin',new Int16Array(stone))
`
const build=await esbuild.build({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,platform:'node',format:'cjs',write:false,loader:{'.bin':'binary'}})
fs.mkdirSync('review',{recursive:true})
fs.writeFileSync('review/stoops.cjs',build.outputFiles[0].contents)
await import('../review/stoops.cjs')
