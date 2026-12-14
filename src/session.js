import {savedKey,saveState} from './controls.js'
import {bearing} from './camera.js'

export function remember(app){
 const native=window.__LAUNCH__
 const {state:s,nav}=app
 const locked=s.wall||app.params.get('clean')==='1'
 let pending='',timer=0,last='',saved='',lastWrite=0
 // The native launcher binds a fresh loopback port on every launch.
 // Use its private local slot, shared between the two device profiles.
 const persist=()=>{
    clearTimeout(timer);timer=0
    if(!pending||pending===last||app.switching)return
    last=pending
    if(native){
       fetch('/remember',{method:'POST',headers:{'Content-Type':'application/json','X-Atlas-Launch':native.nonce},
        body:JSON.stringify({instance:native.instance,view:pending}),keepalive:true}).catch(()=>{last=''})
    }
    lastWrite=performance.now()
 }
 const store=(immediate=false)=>{
   if(locked||app.previewingPaper||app.switching||!app.ready)return
   const v=nav.easing?.b||nav.v
   pending=saveState({...v,angle:bearing(nav.rotation?.b??v.angle)},s)
   if(saved!==pending){
     saved=pending
     try{localStorage.setItem(savedKey,pending)}catch{}
   }
   if(immediate||performance.now()-lastWrite>2000)return persist()
   clearTimeout(timer);timer=setTimeout(persist,330)
 }
 // Switch and camera fragments are a one-off transfer. A wallpaper
 // link, unlike interactive navigation, deliberately stays reproducible.
 if(!locked&&location.hash){
   try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
 }
 window.addEventListener('pagehide',()=>store(true))
 document.addEventListener('visibilitychange',()=>{if(document.hidden)store(true)})
 return store
}

// The drift is a small closed curve around the last framing. On input
// the visible camera becomes the new origin. There is no return jump.
export function drifting(app){
 const {nav,state}=app
 let last=performance.now(),base=null
 const touch=()=>{last=performance.now();base=null}
 for(const name of ['pointerdown','wheel','gesturestart','gesturechange','keydown','touchstart','input','resize']){
    window.addEventListener(name,touch,{capture:true,passive:true})
 }
 return {
   touch,
   idle:t=>t-last>18000,
   get active(){return !!base},
   update(t){
     if(app.previewingPaper||!state.drift||t-last<18000||nav.moving||nav.dragging||app.playing||app.climate.moving||document.hidden){base=null;return false}
     if(!base)base={v:{...nav.v},time:t}
     const {angle,x,z,scale,tilt}=base.v
     const phase=(t-base.time)*.000031
     const u=phase-.09*(1-Math.exp(-phase/.09))
     const a=scale*.047*Math.sin(u),b=scale*.015*Math.sin(u*2)/Math.sin(tilt)
     nav.v.x=x+Math.cos(angle)*a+Math.sin(angle)*b
     nav.v.z=z-Math.sin(angle)*a+Math.cos(angle)*b
     nav.limit(nav.v)
     return true
   }
 }
}

