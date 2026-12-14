// NODE build, no API secrets, servers or private data enter the web root.
import fs from 'node:fs'
import {door} from './door.mjs'
import path from 'node:path'

import {build} from 'esbuild'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {MeshoptEncoder as enc} from 'meshoptimizer'
import {edition} from '../src/edition.js'
const version=process.argv[2]||'local'
if(version!=='local'&&!/^\d{8}-[1-9]\d*$/.test(version))throw Error('Supply a deployment id e.g. 20261214-1')
const out='dist'
fs.mkdirSync(out+'/assets',{recursive:true})
const write=(name,bytes)=>fs.writeFileSync(out+'/'+name,bytes)
const read=fs.readFileSync
const text=f=>read(f,'utf8')
const list=[]
function asset(id,b,ext='gz'){
 if(ext==='gz')b=gzipSync(b,{level:8})
 const path='assets/'+id+'.'+createHash('sha256').update(b).digest('hex').slice(0,16)+'.'+ext
 write(path,b);list.push({path,size:b.length});return path
}
function u32(...ii){const b=Buffer.alloc(4*ii.length);ii.forEach((x,i)=>b.writeUInt32LE(x,4*i));return b}
await enc.ready
// Meshopt encodes padded 12-byte records losslessly and preserves every
// index (including the provoking vertex for materials with flat shading).
function mesh(b){
 const off=b.readUInt32LE()+4,head=b.subarray(0,off)
 const pieces=[head]
 for(const {offset,n,m} of Object.values(JSON.parse(head.subarray(4)))){
  const data=Buffer.alloc(n*12),start=off+offset
  for(let i=0;i<n;++i)b.copy(data,i*12,start+i*10,start+i*10+10)
  const v=enc.encodeVertexBuffer(data,n,12)
  const ix=enc.encodeIndexSequence(Uint8Array.from(b.subarray(start+n*10,start+n*10+m*2)),m,2)
  pieces.push(u32(v.length,ix.length),v,ix)
 }
 return Buffer.concat(pieces)
}
const tiles=new Map()
const tileSize=384
function section(id,b){
 const step=id==='beds'?6:4
 for(let off=0;off<b.length;off+=step){
   const v=b.readUInt32LE(off)
   const x=step===6?b.readInt16LE(off)/20:(v<<18>>18)/7.55
   const z=step===6?b.readInt16LE(off+2)/20:(v<<4>>18)/7.55
   const i=Math.round(x/tileSize)||0,j=Math.round(z/tileSize)||0,key=(i+10)+'_'+(j+10)
   if(!tiles.has(key))tiles.set(key,{x:i*tileSize,z:j*tileSize,beds:[],sward:[]})
   tiles.get(key)[id].push(off)
 }
}
const sources={},objects={},streams={}
const manifest={version,edition,size:tileSize,objects,tiles:[],textures:{},ktx:{}}
const standard={bundle:true,write:false,format:'iife',target:['chrome96','safari16','firefox109'],minify:true,legalComments:'inline'}
const result=await build({...standard,stdin:{contents:"import {decodeKTX} from './src/studio/ktx.js'; if(globalThis.__stream)globalThis.__stream.decodeKTX=decodeKTX; import './src/main.js';",resolveDir:process.cwd()},loader:{'.html':'text','.css':'text','.svg':'text'},
 plugins:[{name:'staticAsset',setup(b){
  b.onLoad({filter:/[\\/]three[\\/]LICENSE$/},args=>({contents:text(args.path),loader:'text'}))
  b.onLoad({filter:/\.(bin|webp)$/},({path:f})=>{
    const id=path.parse(f).name
    sources[id]=f
    return {contents:'export default /* @__PURE__ */ globalThis.__atlasFile('+JSON.stringify(id)+')',loader:'js'}
  })
 }}]})
const source=result.outputFiles[0].text

for(const id of Object.keys(sources).sort()){
 const f=sources[id]
 if(!source.includes('__atlasFile("'+id+'")'))continue
 const b=read(f)
 if(f.endsWith('webp')){
   if(!['field','contact'].includes(id))throw Error(id)
   manifest.textures[id]={lite:asset(id+'Lite',read(f.replace('.webp','Lite.webp')),'webp'),full:asset(id,b,'webp')}
   continue
 }
 let url=null,kind='raw'
 if(id==='sward'||id==='beds'){section(id,b);streams[id]=b;kind='tile'}
 else if(['carving','portico','orchard'].includes(id)){url=asset(id,mesh(b));kind='meshopt'}
 else url=asset(id,b)
 objects[id]={kind,url,bytes:b.length}
}
for(const [key,{x,z,beds,sward}] of tiles){
 const count=beds.length+sward.length
 const buf=Buffer.alloc(4+10*beds.length+8*sward.length)
 buf.writeUInt32LE(beds.length)
 let cursor=4
 for(const [name,rows,len] of [['beds',beds,6],['sward',sward,4]]){
   let prev=0
   for(const off of rows){
     buf.writeUInt32LE(off-prev,cursor);prev=off
     streams[name].copy(buf,cursor+4,off,off+len)
     cursor+=len+4
   }
 }
 if(count)manifest.tiles.push({x,z,url:asset('garden_'+key,buf)})
}
const basisDir='node_modules/three/examples/jsm/libs/basis/'

{
 for(const id of ['field','contact'])manifest.ktx[id]=asset(id,read('public/'+id+'.ktx2'),'ktx2')
 manifest.ktx.js=asset('transcoder',read(basisDir+'basis_transcoder.js'),'js')
 manifest.ktx.wasm=asset('transcoder',read(basisDir+'basis_transcoder.wasm'),'wasm')
}
manifest.app=asset('atlas',Buffer.from(source))
manifest.sizes=Object.fromEntries(list.map(a=>[a.path,a.size]))
const loader=await build({...standard,entryPoints:['src/stream-loader.js'],define:{__RELEASE__:JSON.stringify(manifest)}})
const entry=asset('arrival',loader.outputFiles[0].contents,'js')
const template=text('src/index.html').replace('<html lang=', '<html data-site="static" data-release="'+version+'" lang=')
 .replace('</head>',()=>'<meta property="og:title" content="THU Live Map · 清华园"><meta property="og:description" content="在清华园漫游，带走一张会随晨昏和四季变化的壁纸。 Explore Tsinghua and keep a live wallpaper."><meta property="og:image" content="cover.jpg"><link rel="preload" as="image" href="cover.jpg"><style>'+text('tools/arrival.css')+'</style></head>')

 .replace('<!--bundle-->',()=>door(entry))

write('index.html',template)
write('cover.jpg',read('public/cover.jpg'))
write('THREE-LICENSE.txt',text('node_modules/three/LICENSE')+'\n'+text('tools/ktx-notices.txt'))
write('MESHOPT-LICENSE.txt',read('node_modules/meshoptimizer/LICENSE.md'))
write('release.json',JSON.stringify({version,edition})+'\n')
for(const file of fs.readdirSync(out+'/assets'))if(/^[\w-]+\.[a-f0-9]{16}\.\w+$/.test(file)&&!list.some(a=>a.path==='assets/'+file))fs.unlinkSync(out+'/assets/'+file)


console.log(version,edition,'assets',list.length,'bytes',list.reduce((sum,x)=>sum+x.size,0),'tiles',tiles.size)
console.log(list.filter(x=>x.size>140000).map(x=>[x.path,x.size]))
