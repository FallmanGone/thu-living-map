// A loopback-only preview server for the generated, trusted dist/ directory.
import http from 'node:http'
import {readFileSync,realpathSync} from 'node:fs'
import path from 'node:path'
const root=realpathSync('dist')
const types={html:'text/html; charset=utf-8',js:'text/javascript',json:'application/json',jpg:'image/jpeg',webp:'image/webp',ktx2:'image/ktx2',wasm:'application/wasm',txt:'text/plain',gz:'application/octet-stream'}
const server=http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html'
 if(!['HEAD','GET'].includes(req.method)){res.writeHead(405);return res.end()}
 try{
   if(!/^(assets\/)?[\w-]+(?:\.[\w-]+)+$/.test(name))throw Error()
   const file=realpathSync(path.join(root,name))
   if(!file.startsWith(root+path.sep))throw Error()
   const body=readFileSync(file)
   const headers={'Content-Type':types[name.split('.').pop()]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}
   let slice=body,status=200
   const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
   if(range){
     const start=Number(range[1]),end=Math.min(range[2]?Number(range[2]):body.length-1,body.length-1)
     if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+body.length});return res.end()}
     status=206
     headers['Content-Range']='bytes '+start+'-'+end+'/'+body.length
     slice=body.subarray(start,end+1)
   }
   res.writeHead(status,{...headers,'Content-Length':slice.length})
   res.end(req.method==='HEAD'?undefined:slice)
 }catch{res.writeHead(404);res.end()}
})
server.listen(Number(process.argv[2]||4173),'localhost',()=>console.log('http://localhost:'+server.address().port+'/'))
