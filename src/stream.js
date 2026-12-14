import {Painter} from './studio/engine.js'
import {garden} from './studio/garden.js'
import {image} from './studio/startup-texture.js'
import {en} from './i18n.js'

// Reserve space for a turn in any direction, part of a pan and several
// zoom steps, including the shadows of a tall building outside the screen.
export function catchment(v,phone=false){
 const scale=v.scale
 return {...v,aspect:Math.max(1,innerWidth/innerHeight),scale:Math.min(1400,scale>335?Math.max(960,scale*1.08):scale>143?390:Math.max(phone?104:78,scale*1.27)),
   from:scale>335?170:scale>143?65:0}
}
function fits(p,v,margin=0){
 const start=p.wallView
 if(!start)return true
 if(v.scale<start.from||v.scale>start.scale)return false
 const r=Math.hypot(Math.max(1,innerWidth/innerHeight),1/Math.sin(v.tilt))*.65
 const coverage=Math.hypot(p.wallAspect,1/Math.sin(v.tilt))*.65*start.scale
 return Math.hypot(v.x-start.x,v.z-start.z)+v.scale*r+margin<=coverage+7
}
const sleep=n=>new Promise(ok=>setTimeout(ok,n))
export async function firstDistrict(p,nav,locked){
 const input=window.__stream
 if(!input)return
 if(!locked)p.wallView=catchment(nav,p.device.mobile)
 await input.focus(p.wallView)
 performance.mark('district-ready')
}

async function fullTextures(p,input){
 if(p.device.mobile)return
 const k={...input.ktx}
 const urls=[]
 async function local(url,type){
   const resource=URL.createObjectURL(new Blob([await input.transfer(url)],{type}))
   urls.push(resource)
   return resource
 }
 const transcoder=k.wasm?local(k.wasm,'application/wasm'):null
 const tasks=Object.entries({field:'field',contact:'contact'}).map(async([id,key])=>{
   let tex
   try{
     if(!k[id])throw Error('WebP')
     const [wasm,url]=await Promise.all([transcoder,local(k[id],'image/ktx2')])
     tex=await input.decodeKTX(p.renderer,url,{...k,wasm})
   }catch(e){
     if(k[id])console.warn('Texture fallback',String(e).slice(0,180))
     tex=await image(new Blob([await input.transfer(input.textures[id].full)],{type:'image/webp'}))
   }
   if(!tex)return
   const slot=p.u[key],old=slot.value
   slot.value=tex;old.dispose()
 })
 await Promise.allSettled(tasks)
 for(const url of urls)URL.revokeObjectURL(url)
}

export function progressive(app,node,gpu,swap){
 const s=window.__stream
 if(!s)return null
 const {nav}=app
 const mobile=app.painter.device.mobile
 let building=false,requested=null,failedAt=0,delay=0
 const hint=document.createElement('div')
 hint.id='moreMap';hint.hidden=true;hint.role='status'
 document.getElementById('atlas').append(hint)
 function note(failed=false){
   hint.hidden=false
   hint.textContent=failed?(en?'Network interrupted · Retry':'加载中断 · 点击重试'):(en?'Loading this area…':'正在载入这一带…')
   hint.classList.toggle('retry',failed)
 }
 hint.onclick=()=>{if(failedAt){failedAt=0;note();queue(nav.v,true)}}
 async function build(){
   if(building||app.locked||failedAt)return
   building=true
   let replacement
   try{
     let scope=null
     if(mobile){
       scope=catchment(requested||nav.v,true)
       await s.focus(scope)
     }else await s.complete()
     // Do not create a second GL context or resize the live canvas.
     const current=app.painter
     const p=replacement=new Painter(node,gpu,current.renderer)
     p.width=innerWidth;p.height=innerHeight;p.dpr=current.dpr
     p.fine=current.fine;p.shadowSize=current.shadowSize
     p.wallView=scope
     p.buildInBackground=true
     await p.init(()=>{},garden)
     if(app.env.snow>.18&&p.enableSnow?.prime)await p.enableSnow.prime()
     while(app.capture)await sleep(40)
     if(!mobile||fits(p,nav.v)||!fits(current,nav.v)){
       swap(p)
       current.dispose?.()
       replacement=null
       hint.hidden=true
       if(!mobile){
         // Navigation should not wait for the transcoder or the high-resolution masks.
         app.allDistricts=true;performance.mark('campus-ready')
         await fullTextures(p,s)
         p.lastCover=null;p.lastShadow=null
         app.change('observation');app.masksReady=true
       }
     }
   }catch(error){
     console.error(error);failedAt=Date.now();note(true)
   }finally{
     replacement?.dispose?.();building=false
     if(!failedAt&&!fits(app.painter,nav.v))queue(nav.v,true)
   }
 }
 function queue(v,urgent){
    requested={...v}
    if(building||failedAt)return
    if(delay&&!urgent)return
    clearTimeout(delay)
    delay=setTimeout(()=>{delay=0;void build()},urgent?0:360)
 }
 const controller={
   start(){
      performance.mark('campus-presented')
      if(app.locked){
         fullTextures(app.painter,s).then(()=>app.change('observation'))
      }else if(!mobile)queue(nav.v,false)
   },
   ready(){
      if(app.locked||app.allDistricts)return true
      const v=nav.v
      if(!fits(app.painter,v)){
         if(!failedAt)note()
         queue(nav.easing?.b||v,true)
         return false
      }
      if(mobile&&!fits(app.painter,v,Math.min(45,Math.max(0,app.painter.wallSpan-v.scale)))&&!building&&!failedAt)queue(nav.easing?.b||v,false)
      if(!failedAt)hint.hidden=true
      return true
   }
 }
 return controller
}
