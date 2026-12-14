// Public static origin only. No dependencies on /api, absolute site paths
// or host configuration for content negotiation. gzip payloads are files.
import {MeshoptDecoder as decoder} from 'meshoptimizer'
import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js'
const m=__RELEASE__
const files=Object.create(null), fetched=new Map()
const message=(zh,en)=>document.getElementById('status').textContent=document.documentElement.lang==='en'?en:zh
const bytes=a=>new DataView(a.buffer,a.byteOffset,a.length)
const mobile=!!(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile\/|HarmonyOS/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/i.test(navigator.platform))
// Origin supports byte ranges. Keep completed bytes after a network drop,
// including partial responses that failed after HTTP 200. A static preview
// server ignoring Range still serves exactly one complete file.
let booting=true,downloaded=0,lastUpdate=0
// Larger pieces and more lanes keep a high-latency link busy (HTTP/2 multiplexes them on
// one connection). Pieces stay small enough to resume quickly after a drop.
const segment=384*1024
// Start the timeout after entering a transfer slot. Otherwise a busy HTTP/1
// queue can spend the entire timeout waiting behind a different response.
const queue=[]
let slots=6
function acquire(){
 if(slots){slots--;return Promise.resolve()}
 return new Promise(done=>queue.push(done))
}
function release(){
 if(queue.length)queue.shift()()
 else slots++
}
const waitFor=n=>new Promise(done=>setTimeout(done,n))
function count(n){
 if(!booting)return
 downloaded+=n
 if(performance.now()-lastUpdate<160)return
 lastUpdate=performance.now()
 const amount=(downloaded/1e6).toFixed(1)+' MB'
 message('正在读入校园地形 · '+amount,'Loading campus · '+amount)
}
async function transfer(path){
 const size=m.sizes[path],split=size>segment*1.34
 let next=0
 async function piece(start,end){
   await acquire()
   try{return await readPart(start,end)}finally{release()}
 }
 async function readPart(start,end){
   let pos=start
   const parts=[]
   for(let attempt=0;attempt<5;attempt++){
     let timer
     const control=new AbortController()
     const watchdog=()=>{clearTimeout(timer);timer=setTimeout(()=>control.abort(),120000)}
     try{
       const headers=split||pos?{Range:'bytes='+pos+'-'+(end-1)}:{}
       const url=attempt?path+'?resume='+pos+'-'+attempt:path
       const res=await fetch(url,{credentials:'omit',signal:control.signal,headers,cache:attempt?'reload':'default'})
       if(!res.ok)throw Error('HTTP '+res.status)
       const ranged=res.status===206
       if(ranged&&res.headers.get('Content-Range')!=='bytes '+pos+'-'+(end-1)+'/'+size)throw Error('Invalid range for '+path)
       if(!ranged){
         pos=0;parts.length=0
         end=size
       }
       const reader=res.body.getReader()
       for(;;){
         watchdog()
         const {value,done}=await reader.read()
         if(done)break
         parts.push(value);pos+=value.length;count(value.length)
       }
       if(pos!==end&&!res.headers.has('Content-Encoding'))throw Error('Truncated '+path)
       const data=new Uint8Array(parts.reduce((n,b)=>n+b.length,0))
       let offset=0
       for(const a of parts){data.set(a,offset);offset+=a.length}
       return {data,ranged}
     }catch(e){
       control.abort()
       if(attempt===4)throw Error(path+' · '+e.message)
       if(pos>=end){pos=start;parts.length=0}
       await waitFor(400*(attempt+1))
     }finally{clearTimeout(timer)}
   }
 }
 const end=split?segment:size
 const first=await piece(0,end)
 if(!first.ranged||end===size)return first.data
 const raw=new Uint8Array(size)
 raw.set(first.data)
 next=end
 await Promise.all(Array.from({length:4},async()=>{
   while(next<size){
     const pos=next
     next+=segment
     const chunk=await piece(pos,Math.min(next,size))
     if(chunk.ranged)raw.set(chunk.data,pos)
     else {raw.set(chunk.data);next=size}
   }
 }))
 return raw
}
async function get(path,zipped=true){
 let raw=await transfer(path)
 if(zipped&&raw[0]===31&&raw[1]===139){
   if(typeof DecompressionStream==='function'){
     const pipe=new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))
     return new Uint8Array(await new Response(pipe).arrayBuffer())
   }
   raw=gunzipSync(raw)
 }
 return raw
}
function restore(data,size){
 const d=bytes(data),base=d.getUint32(0,true)+4
 const result=new Uint8Array(size)
 result.set(data.subarray(0,base))
 let p=base
 for(const {n,m,offset} of Object.values(JSON.parse(new TextDecoder().decode(data.subarray(4,base))))){
   const v=d.getUint32(p,true),ix=d.getUint32(p+4,true),to=base+offset
   p+=8
   const decoded=new Uint8Array(n*12)
   decoder.decodeVertexBuffer(decoded,n,12,data.subarray(p,p+v))
   for(let k=0;k<n;k++)result.set(decoded.subarray(k*12,k*12+10),to+k*10)
   p+=v
   decoder.decodeIndexSequence(result.subarray(to+n*10,to+n*10+m*2),m,2,data.subarray(p,p+ix));p+=ix
 }
 if(p!==data.length)throw Error('Incomplete model')
 return result
}
function once(path,task){
 if(!fetched.has(path))fetched.set(path,task().catch(e=>{fetched.delete(path);throw e}))
 return fetched.get(path)
}
function load(id){
 const spec=m.objects[id]
 if(!spec)return Promise.resolve()
 return once(spec.url,async()=>{
   const data=await get(spec.url)
   if(spec.kind==='meshopt')await decoder.ready
   const out=spec.kind==='meshopt'?restore(data,spec.bytes):data
   if(out.length!==spec.bytes)throw Error('Incomplete data for '+id)
   if(files[id])files[id].set(out)
   else files[id]=out
 })
}
function tile({url}){
 return once(url,async()=>{
   const data=await get(url),d=bytes(data)
   const split=4+10*d.getUint32(0,true)
   let p=4
   for(const [to,end,n] of [[files.beds,split,6],[files.sward,data.length,4]]){
     let off=0
     while(p<end){
        off+=d.getUint32(p,true);p+=4
        to.set(data.subarray(p,p+n),off);p+=n
     }
   }
   if(p!==data.length)throw Error('Incomplete garden tile')
 })
}
function near(v,r){
 const edge=m.size/2
 return m.tiles.filter(t=>Math.hypot(Math.max(0,Math.abs(v.x-t.x)-edge),Math.max(0,Math.abs(v.z-t.z)-edge))<r)
}
const outside=['outerWays','outerGrove']
async function focus(v){
 const r=.66*v.scale*Math.hypot((v.aspect??Math.max(2.5,innerWidth/innerHeight)),1/Math.sin(v.tilt))+165
 const pending=near(v,r).map(tile)
 // At the campus edges the first view may include streets outside the gates.
 if(Math.abs(v.x)+r>810||Math.abs(v.z)+r>840)pending.push(...outside.map(load))
 await Promise.all(pending)
}
// Best guess of the first view (a shared link, the last visit, or home), so the garden
// tiles around it download while the browser compiles the program. The app asks for
// the exact area later; tiles already here are reused, a wrong guess costs nothing on
// desktop because it fetches every tile afterwards anyway.
function firstView(){
 let hash=location.hash.slice(1)
 if(!hash)try{hash=localStorage.getItem('qinghua.experience.3')||''}catch{}
 let v=(new URLSearchParams(hash).get('v')||'').split(',').map(Number)
 // No link and nothing saved: the summer overview of the whole campus (controls.js).
 if(v.length!==6||!v.every(Number.isFinite))v=[0,0,2,-.412,.524,Math.min(mobile?845:1300,(mobile?1420:2350)*innerHeight/innerWidth)]
 const [x,z,,,tilt,scale]=v
 return {x,z,tilt:Math.max(.3,tilt),aspect:Math.max(1,innerWidth/innerHeight),
   scale:Math.min(1400,scale>335?Math.max(960,scale*1.08):scale>143?390:Math.max(mobile?104:78,scale*1.27))}
}
async function complete(){
 const tasks=[...outside.map(id=>()=>load(id)),...m.tiles.map(t=>()=>tile(t))]
 await Promise.all(Array.from({length:5},async()=>{while(tasks.length)await tasks.shift()()}))
}
function b64(a){
 if(a.toBase64)return a.toBase64()
 const blocks=[]
 for(let i=0;i<a.length;i+=24576)blocks.push(String.fromCharCode(...a.subarray(i,i+24576)))
 return btoa(blocks.join(''))
}
async function main(){
 message('正在读入校园地形','Reading the campus landscape')
 const raw=get(m.app)
 const wait=[]
 for(const [id,spec] of Object.entries(m.objects)){
    if(spec.kind==='tile'||outside.includes(id))files[id]=new Uint8Array(spec.bytes)
    else wait.push(load(id))
 }
 for(const [id,t] of Object.entries(m.textures)){
   wait.push(get(t.lite,false).then(a=>{files[id]=URL.createObjectURL(new Blob([a],{type:'image/webp'}))}))
 }
 if(!mobile&&m.ktx.js===undefined)console.info('WebP texture path')
 const [program]=await Promise.all([raw,...wait])
 booting=false
 focus(firstView()).catch(()=>{})
 const script=new TextDecoder().decode(program)
 globalThis.__atlasFile=id=>files[id]
 globalThis.__stream={transfer,focus,complete,version:m.version,ktx:m.ktx,textures:m.textures,files}
 // Recreate the portable app only on export. Do not send the current
 // camera or clock to the server or download a second JS bundle.
 globalThis.__campusProgram=async()=>{
   await complete()
   const entries=[]
   for(const id of Object.keys(m.objects))entries.push(JSON.stringify(id)+':d("'+b64(files[id])+'")')
   for(const [id,t] of Object.entries(m.textures)){
     const img=await get(mobile?t.lite:t.full,false)
     entries.push(JSON.stringify(id)+':"data:image/webp;base64,'+b64(img)+'"')
   }
   return '(()=>{const d=x=>Uint8Array.fromBase64?Uint8Array.fromBase64(x):Uint8Array.from(atob(x),c=>c.charCodeAt(0)),f={'+entries.join(',')+'};globalThis.__atlasFile=k=>f[k];'+script+'})()'
 }
 const url=URL.createObjectURL(new Blob([script],{type:'text/javascript'}))
 const tag=document.createElement('script')
 tag.onload=()=>URL.revokeObjectURL(url)
 tag.onerror=()=>message('地图程序未能启动，请刷新页面','Please refresh to start the map')
 tag.src=url;document.head.appendChild(tag)
}
main().catch(error=>{
 console.error(error)
 message('校园载入中断，请检查网络并刷新','Could not load the map. Check your connection and refresh.')
})
