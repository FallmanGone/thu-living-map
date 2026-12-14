import shell from './index.html'
import license from '../node_modules/three/LICENSE'
import {en} from './i18n.js'
import {edition} from './edition.js'

// A small streaming ZIP writer. Members have ASCII paths and UTF-8 content.
// Use the browser's deflater when available. ZIP STORE is fully portable too.
const utf8=new TextEncoder()
const crcTable=Uint32Array.from({length:256},(_,v)=>{
 for(let bit=0;bit<8;bit++)v=(v>>>1)^((v&1)?0xedb88320:0)
 return v
})
function crc32(data){
 let crc=-1
 for(let i=0;i<data.length;i++)crc=crcTable[(crc^data[i])&255]^(crc>>>8)
 return ~crc>>>0
}
function record(...values){
 const bytes=new Uint8Array(values.reduce((n,v)=>n+(Array.isArray(v)?4:2),0))
 const view=new DataView(bytes.buffer)
 let at=0
 for(const v of values){
   if(Array.isArray(v)){view.setUint32(at,v[0],true);at+=4}
   else{view.setUint16(at,v,true);at+=2}
 }
 return bytes
}
async function archive(members){
 const bodies=[],directory=[]
 const time=new Date()
 const date=(Math.max(0,time.getFullYear()-1980)<<9)+(time.getMonth()+1)*32+time.getDate()
 const hour=time.getHours()*2048+time.getMinutes()*32+(time.getSeconds()>>1)
 let offset=0,length=0
 for(const [filename,member] of members){
   const name=utf8.encode(filename)
   const raw=typeof member==='string'?utf8.encode(member):member
   let payload=raw,method=0
   if(raw.byteLength>500&&typeof CompressionStream!=='undefined'&&!filename.endsWith('.jpg'))try{
     const stream=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))
     payload=new Uint8Array(await new Response(stream).arrayBuffer());method=8
   }catch{ /* Older WebKit can store the same member uncompressed. */ }
   const shared=[20,0x800,method,hour,date,[crc32(raw)],[payload.length],[raw.length],name.length,0]
   const local=record([0x04034b50],...shared)
   const cd=record([0x02014b50],0x0314,...shared,0,0,0,[0x81a40000],[offset])
   bodies.push(local,name,payload)
   directory.push(cd,name)
   length+=cd.length+name.length
   offset+=local.length+name.length+payload.length
 }
 return new Blob([...bodies,...directory,record([0x06054b50],0,0,members.length,members.length,[length],[offset],0)],{type:'application/zip'})
}

export function download(blob,name){
 const a=document.createElement('a')
 a.download=name
 a.href=URL.createObjectURL(blob)
 document.body.append(a)
 a.click()
 a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}

async function thumbnail(app){
 // The back buffer may have been discarded while idle. Re-blit the existing
 // colour buffer and read it in the same task. No labels or private DOM.
 const c=document.createElement('canvas')
 c.width=640;c.height=360
 const g=c.getContext('2d'),map=app.nav.node
 const s=Math.max(c.width/map.width,c.height/map.height)
 app.painter.fx.animate(app.filmTime||0)
 g.drawImage(map,(c.width-map.width*s)/2,(c.height-map.height*s)/2,map.width*s,map.height*s)
 const photo=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.91))
 if(!photo)throw Error('Missing JPEG')
 return new Uint8Array(await photo.arrayBuffer())
}

const readme=`清华园 · Tsinghua  /  ${edition}

Windows
Lively Wallpaper   https://www.rocksdanister.com/lively/
把下载的 ZIP 直接拖进 Lively。开启桌面鼠标输入。
Drag the original ZIP into Lively. Allow mouse input on the desktop.

Wallpaper Engine   https://docs.wallpaperengine.io/en/web/first/gettingstarted.html
解压到独立文件夹，在壁纸编辑器中用 index.html 创建网页壁纸。
Extract into its own folder. In Wallpaper Editor, create a web wallpaper from index.html.

macOS
Plash   https://sindresorhus.com/plash
完整解压，添加本地网站时选择 index.html。先开启浏览模式，再点右下角的调节图标。
若系统只允许读取单个本地文件，请回到网站选「单个网页」。
Extract and add index.html as a local website. Turn on Browsing Mode to edit.
If only one file is accessible, use the standalone HTML download instead.

右下角的调节按钮打开壁纸设置。大字用电脑时间，小字始终是北京当前时间。
场景天气需要联网，离线时仍会随北京时间变化。调整保存在当前播放器的本地存储。
Use the bottom-right sliders to edit. The large clock is local and the smaller one shows Beijing time.
Live weather needs a connection. The solar cycle keeps running offline. Settings are local to the player.

© OpenStreetMap contributors (ODbL)  https://www.openstreetmap.org/copyright
Canopy height, Meta & WRI, sampled and regrouped (CC BY 4.0)  https://creativecommons.org/licenses/by/4.0/
Weather and air quality, Open-Meteo and CAMS (CC BY 4.0), adapted for visual display
https://open-meteo.com/  https://open-meteo.com/en/docs/air-quality-api
Three.js license included.
`

function shellFor(frame){
 const language=en?'en':'zh'
 // Only our static source template enters the download. No DOM serialization,
 // cookies, bookmarks, visited links or settings from other people.
 return shell.replace('<html lang="zh-Hans"',()=>'<html data-wall-lang="'+language+'" data-frame="'+encodeURIComponent(JSON.stringify(frame))+'" lang="zh-Hans"')
  .replace(/<a href="diary\/index.html"[^>]*>.*?<\/a>/g,'')
  .replace('</head>',()=>'<style>#load{background:linear-gradient(147deg,#677f83,#c8b49a)}#atlas{visibility:hidden}#atlas.readyPaper{visibility:visible}</style></head>')
}
function single(raw,script){
 const blocks=[]
 for(let i=0;i<script.length;){
   let j=Math.min(script.length,i+28672)
   if(j<script.length&&/[\uD800-\uDBFF]/.test(script[j-1]))j++
   blocks.push('<script type="text/x-campus">'+script.slice(i,j)+'</script>');i=j
 }
 const loader='<script>(()=>{const parts=[...document.querySelectorAll("script[type]")].filter(p=>p.type==="text/x-campus");const u=URL.createObjectURL(new Blob(parts.map(p=>p.textContent),{type:"text/javascript"}));parts.forEach(p=>p.remove());const tag=document.createElement("script");tag.onload=()=>URL.revokeObjectURL(u);tag.src=u;document.head.append(tag)})()</script>'
 return new Blob([raw.replace('<!--bundle-->',()=>blocks.join('\n')+loader),'<\x21--\n',license,'\n-->'],{type:'text/html;charset=utf-8'})
}
export async function exportPaper(app,frame,kind){
 if(typeof window.__campusProgram!=='function')throw Error('Open the built website to export a wallpaper')
 const program=await window.__campusProgram()
 const page=shellFor(frame)
 const title=(en?'Tsinghua':'清华园')+' · '+frame.place
 const stamp='Tsinghua-'+frame.uid
 if(kind==='html'||kind==='mac'){
    download(single(page,program),stamp+'.html')
    return
 }
 const poster=await thumbnail(app)
 const lively={AppVersion:'2.0.0.0',Title:title,Thumbnail:'preview.jpg',Preview:null,Desc:en?'Tsinghua campus in Beijing time':'清华园的四季与晨昏',Author:'THU Live Map',License:'',Contact:'',Type:1,FileName:'index.html',IsAbsolutePath:false,Arguments:null}
 const files=[
   ['index.html',page.replace('<!--bundle-->','<script src="atlas.js" defer></script>')],
   ['atlas.js',program],
   ['LivelyInfo.json',JSON.stringify(lively,null,2)],
   ['preview.jpg',poster],
   ['README.txt','\uFEFF'+readme],
   ['THREE-LICENSE.txt',license]
 ]
 download(await archive(files),stamp+'.zip')
}
