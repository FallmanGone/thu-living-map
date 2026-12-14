import style from './style.css'
import {firstDistrict,progressive} from './stream.js'
import {Painter} from './studio/engine.js'
import {resolution,adjust} from './device.js'
import {garden} from './studio/garden.js'
import {bind,notice,deviceName} from './ui.js'
import {icons} from './icons.js'
import {Navigator} from './controls.js'
import {en,t,publicMode} from './i18n.js'
import {wallpaperStart,wallpaperUI} from './wallpaper.js'
import {watchPublicWeather} from './public-weather.js'
import {Places} from './places.js'
import {remember,drifting} from './session.js'
import {Climate} from './climate.js'
import {soundscape} from './sound.js'
import {edition,editionDate} from './edition.js'
import {environment,watchWeather,clamp,hhmm,digits} from './environment.js'

const $=s=>document.getElementById(s)
$('version').textContent=edition+'   '+editionDate
const css=document.createElement('style');css.textContent=style;document.head.append(css)
icons()
function storageGPU(){
 try{return localStorage.getItem('qinghua.gpu')||'auto'}catch{return 'auto'}
}
const wait=()=>new Promise(resolve=>requestAnimationFrame(resolve))
const gpuPrefs=['auto','integrated','discrete']
function failed(error){
 console.error(error)
 if(window.atlas){window.atlas.presented=false;window.atlas.ready=false}
 window.atlasError=error.message||String(error)
 $('load').classList.remove('hide')
 $('status').textContent=t(error.message||'地图未能载入。请尝试刷新。')
}
async function boot(){
 const {camera,state,p:params,wall}=wallpaperStart()
 const locked=!!(wall&&!wall.editing)
 const pref=document.documentElement.dataset.site?'auto':window.__LAUNCH__?.gpu||params.get('gpu')||storageGPU()
 const gpu=gpuPrefs.includes(pref)?pref:'auto'
 const app={state,gpu,params,wall,locked,pending:true,obs:null,cache:false,env:environment(state,Date.now()),ready:false}
 const climate=app.climate=new Climate(app.env)
 app.goal=app.env
 const node=$('map')
 node.addEventListener('webglcontextlost',e=>{e.preventDefault();app.suspend?.();failed(Error('显卡上下文中断，等待浏览器恢复…'))})
 node.addEventListener('webglcontextrestored',()=>location.reload())
 let painter=app.painter=new Painter(node,gpu)
 if(locked)painter.wallView={...camera}
 const {apple}=painter.device
 let active=true,dirty=true,idleTime=0,dirtyLabels=true,fullDue=true,resizeSoon=false
 let lastFrame=0,filmTime=0,scheduleId=0,idleId=0,raf=0,overlayLast=0
 let moveScale=1,grid,moving=false,motionCount=0
 const times=[]
 const fences=[]
 function hasCapacity(){
   const gl=painter.gl
   while(fences.length){
     const f=fences[0],status=gl.clientWaitSync(f,0,0)
     if(status===gl.TIMEOUT_EXPIRED)break
     gl.deleteSync(f);fences.shift()
   }
   return fences.length<2
 }
 function queueFrame(){
   const gl=painter.gl
   const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
   if(f)fences.push(f)
 }
 const stats=app.stats={idle:0,renders:0,motions:0,fps:0,times,detail:0,canvas:0}
 function refresh(mode='live'){
   app.goal=environment(state,Date.now(),app.obs)
   app.env=app.ready?climate.target(app.goal,mode):climate.reset(app.goal)
   if(app.goal.snow>.05&&painter.enableSnow?.prime)void painter.enableSnow.prime()
   app.clock?.()
 }
 app.refresh=(publicMode?watchPublicWeather:watchWeather)((obs,cache)=>{
   app.pending=false;app.obs=obs;app.cache=cache
   const launch=window.__LAUNCH__
   if(obs&&launch&&!cache)fetch('/conditions',{method:'POST',headers:{'X-Atlas-Launch':launch.nonce,'Content-Type':'application/json'},
      body:JSON.stringify({instance:launch.instance,conditions:obs})}).catch(()=>{})
   refresh()
   if(app.ready)app.change('observation')
 })
 app.quality=()=>{
   grid=app.grid=resolution(painter.device,state.quality,innerWidth,innerHeight,devicePixelRatio,painter.limit)
   painter.fine=grid.fine
   painter.shadowSize=grid.shadows
   painter.lastShadow=null
   painter.resize(innerWidth,innerHeight,grid.dpr)
   painter.lastCover=null
   moveScale=grid.move;motionCount=0;times.length=0
 }
 app.quality()
 await wait()
 const progress=n=>{
   performance.mark('p'+n)
   $('load').querySelector('i').style.width=n+'%'
   $('status').textContent=t(n<20?'铺设道路与水面':n<37?'搭建校园建筑':n<42?'砌筑老校区与水岸':n<51?'铺设广场与院落':n<61?'修整宿舍和运动场':n<67?'描绘院系与食堂':n<74?'布置花境与小径':n<81?'栽植林木':n<95?'准备光影':'绘制第一帧')+'　'+n+'%'
 }
 progress(5)
 await firstDistrict(painter,camera,locked)
 await painter.init(progress,garden)
 performance.mark('init-done')
 progress(89)
 refresh()
 if(app.env.snow>.18&&painter.enableSnow?.prime)await painter.enableSnow.prime()
 // A first visit to a district otherwise queues thousands of transfers
 // after the first wheel tick. Stage the main visibility bands
 // while the progress curtain is still on, with a reduced shadow budget.
 async function prepareRoute(){
   const v=camera
   const size=Math.max(192,Math.round(544*innerWidth/innerHeight))
   const base={...v,y:Math.min(18,v.y)}
   const ratio=Math.min(2.57,Math.max(1.,innerHeight*grid.dpr*grid.move/544))
   painter.resize(Math.min(1344,size),544,1)
   painter.shadowSize=512
   for(const [scale,step] of [[132,90],[265,91],[478,92],[804,94]]){
      progress(step);await wait()
      painter.draw({...base,scale},app.env,0,true,{ratio})
      painter.gl.flush()
   }
   painter.boundsCrop=null
   painter.lastSpan=0
   painter.canopy.invalidate()
   app.quality()
 }
 if(!locked&&!window.__stream&&!painter.device.mobile)await prepareRoute()
 performance.mark('route-done')
 const places=app.places=new Places(painter.buildings)
 const nav=app.nav=new Navigator(node,camera,(kind)=>{
   if(kind==='down')app.close?.()
   app.change(kind)
 },(x,y,place)=>app.onHit(x,y,place))
 const stream=app.stream=progressive(app,node,gpu,p=>{
    painter=app.painter=p
    app.quality();app.change('observation')
 })
 const drift=app.drift=drifting(app)
 const store=app.store=remember(app)
 let stateDue=false,lastClock=0,lastSun=performance.now(),lastPlay=0
 app.labels=()=>{dirtyLabels=true;if(app.ready&&!nav.moving){places.labels(nav.v,state.labels&&!state.plain);dirtyLabels=false}}
 app.overlay=()=>{
   const show=state.fps&&!state.plain&&!app.previewingPaper
   $('fps').hidden=!show
   if(!show)return
   const {w,h}=painter.stats
   $('fps').textContent=(moving?stats.fps.toFixed(1)+' fps':(en?'Idle · ':'静置 · ')+Math.round(1000/idleStep())+(en?' fps cap':' fps 上限'))+'   '+(w||0)+' × '+(h||0)+'\n'+deviceName(painter.gpu)
 }
 const idleStep=()=>{
    const save=state.economy&&(locked||drift.idle(performance.now()))
    if(locked&&save&&!drift.active)return app.env.fall||app.env.rain?138:apple?650:475
    if(drift.active)return save?(apple?267:217):99
    if(app.env.fall||app.env.rain)return save?(apple?130:102):44
    return save?(apple?510:267):state.economy?96:60
 }
 function clearIdle(){clearTimeout(idleId);idleId=0}
 function schedule(){
   if(document.hidden||!active||!app.ready||raf)return
   clearIdle()
   raf=requestAnimationFrame(frame)
 }
 function rest(){
   if(!active||document.hidden||!app.ready||raf)return
   clearIdle()
   idleId=setTimeout(()=>{idleId=0;raf=requestAnimationFrame(frame)},idleStep())
 }
 app.suspend=()=>{
   app.sound?.stop()
   active=false;clearIdle();cancelAnimationFrame(raf);raf=0;clearInterval(scheduleId)
 }
 app.change=kind=>{
   if(kind==='weather'||kind==='scrub'||kind==='play'||kind==='pause'){
     lastPlay=performance.now()
     if(kind==='play'||kind==='pause')climate.clock=null
     refresh(kind==='weather'?'preset':kind==='pause'?'play':kind)
   }
   if(!['time','observation','down','move','screenshot','resize'].includes(kind))stateDue=true
   if(kind==='down')return
   dirty=true;dirtyLabels=true;fullDue=true
   schedule()
 }
 function frame(t){
   raf=0
   if(!active||document.hidden||app.capture)return
   if((nav.moving||moving||climate.moving||app.playing)&&!hasCapacity()){schedule();return}
   const dt=lastFrame?Math.max(0,t-lastFrame):0
   const step=nav.advance(t)
   const prev=moving
   const changeSky=climate.moving||app.playing
   if(app.playing){
     const span=clamp(t-lastPlay,0,320)
     state.minute=(state.minute+span*.024)%1440
     lastPlay=t
     app.goal=environment(state,Date.now(),app.obs)
     climate.target(app.goal,'play')
   }
   if(changeSky){
     app.env=climate.update(Math.min(180,dt)*.001)
     if(t-lastClock>84||!climate.moving&&!app.playing){app.clock();lastClock=t}
   }else if(!state.month||state.minute==null){
     // A drift frame or an active camera already has to recompute light.
     // Near sunrise repaint more often, even when the picture is still.
     const lowSun=Math.abs(app.env.sun.alt)<9
     const wake=locked?(lowSun?4900:20000):nav.moving||drift.active?200:lowSun?950:drift.idle(t)?12000:3450
     if(t-lastSun>wake){
       const old=app.env
       refresh();lastSun=t
       if(old.minute!==app.env.minute||old.solarDay!==app.env.solarDay)dirty=true
     }
   }
   const glide=drift.update(t)
   app.sound?.update()
   moving=nav.moving||climate.moving||app.playing
   if(stream&&!stream.ready()){
      lastFrame=t
      if(moving)schedule()
      else rest()
      return
   }
   const redraw=dirty||step||changeSky||glide||prev!==moving||fullDue
   if(redraw){
     clearIdle()
     if(moving){
       if(dt>0&&dt<250&&prev){
         times.push(dt);if(times.length>65)times.shift()
         motionCount++
         if(motionCount%42===0)moveScale=adjust(grid,moveScale,times)
         stats.fps=times.length*1000/times.reduce((a,b)=>a+b,0)
       }
       stats.motions++
     }else if(prev){motionCount=0}
     const ratio=moving?moveScale:glide?grid.drift:grid.still
     app.filmTime=filmTime=t*.001
     painter.draw(nav.v,app.env,filmTime,moving,{ratio})
     if(moving)queueFrame()
     stats.renders++;if(!moving)stats.detail++
     stats.canvas++
     if(dirtyLabels||step||prev!==moving||glide){
       app.updateMap()
       places.labels(nav.v,state.labels&&!state.plain)
       dirtyLabels=false
     }
     dirty=false
     fullDue=moving
     if(!nav.moving&&stateDue&&!app.previewingPaper){store();stateDue=false}
   }else{
     if(t-idleTime>=idleStep()*.73){
       app.filmTime=filmTime=t*.001
       painter.fx.animate(filmTime)
       stats.canvas++;idleTime=t
     }
     stats.idle++
   }
   if(t-overlayLast>250||moving!==prev){app.overlay();overlayLast=t}
   lastFrame=t
   if(climate.moving||app.playing||nav.moving&&(!nav.dragging||step||nav.rotation||nav.easing||nav.inertia))schedule()
   else if(!nav.dragging)rest()
 }
 // PNG encoding and a hidden tab can overlap. Keep one pause interval
 // so that flights and compass turns resume at their last displayed pose.
 let heldAt=null
 function holdView(){
    heldAt??=lastFrame||performance.now()
 }
 function releaseView(){
    if(heldAt===null||app.capture||document.hidden)return
    const t=performance.now()
    for(const path of [nav.easing,nav.rotation])if(path){
       path.time+=Math.max(0,t-Math.max(heldAt,path.time))
       if(path.sample!=null)path.sample=t
    }
    if(nav.inertia)nav.inertia.time=t
    nav.lastKeyFrame=t
    lastFrame=lastPlay=t
    heldAt=null
 }
 app.snapshot=async()=>{
   if(app.capture||stream&&!stream.ready())return
   // The picture is the frame the user chose, including drifting motes.
   // Pause the flight and then resume it from that frame. Never snap a
   // rotating view to a different bearing just because P was pressed.
   const still={v:{...nav.v},env:{...app.env},t:filmTime}
   holdView()
   app.capture=true
   clearIdle()
   try{
     notice('正在绘制高清壁纸…',3600)
     await wait();await wait()
     const {edge,pixels,shadow}=painter.captureLimits()
     const k=Math.min(edge/Math.max(innerWidth,innerHeight),Math.sqrt(pixels/(innerWidth*innerHeight)),Math.max(2,devicePixelRatio,2880/Math.max(innerWidth,innerHeight)))
     painter.fine=true; painter.lastCover=null
     painter.resize(innerWidth,innerHeight,k)
     painter.shadowSize=shadow;painter.lastShadow=null
     painter.draw(still.v,still.env,still.t,false)
     const copy=document.createElement('canvas');copy.width=node.width;copy.height=node.height
     const c=copy.getContext('2d')
     c.drawImage(node,0,0)
     const blob=await new Promise(resolve=>copy.toBlob(resolve,'image/png'))
     if(!blob)throw Error()
     const a=document.createElement('a'),e=still.env
     const file=(en?'Tsinghua-':'清华园-')+digits(e.month)+digits(e.day)+'-'+hhmm(e.minute).replace(':','')+'.png'
     a.download=file;a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove()
     setTimeout(()=>URL.revokeObjectURL(a.href),50000)
     notice('已生成 '+copy.width+' × '+copy.height+' 无界面壁纸')
   }catch{notice('存图未成功，请尝试退出全屏后重试。')}
   finally{
     app.quality()
     app.capture=false;releaseView();app.change('screenshot')
   }
 }
 bind(app)
 wallpaperUI(app)
 app.sound=soundscape(app,$('ambient'),notice)
 function refreshViewport(){
    clearTimeout(resizeSoon)
    resizeSoon=setTimeout(()=>{
      if(!innerHeight||!innerWidth)return
      if(locked){
         const target=wallpaperStart().camera
         const cropped=painter.wallView
         if(Math.abs(target.x-cropped.x)>.02||Math.abs(target.z-cropped.z)>.02||
           innerWidth/innerHeight>painter.wallAspect+.002||target.scale>cropped.scale+.02||
           target.scale<Math.min(cropped.scale,340)-.02){
            location.reload();return
         }
         Object.assign(nav.v,target)
      }
      app.quality();nav.limit(nav.v);app.change('resize')
    },locked?380:75)
 }
 window.addEventListener('resize',refreshViewport)
 // Crossing to a display with a different pixel density need not
 // change the window's size in CSS pixels.
 function density(){
   const query=window.matchMedia('(resolution: '+devicePixelRatio+'dppx)')
   query.addEventListener?.('change',()=>{density();refreshViewport()},{once:true})
 }
 density()
 const onVisible=()=>{
    if(document.hidden){holdView();clearIdle();cancelAnimationFrame(raf);raf=0;return}
    releaseView();app.ping?.();drift.touch();lastFrame=lastPlay=performance.now()
    refresh();app.change('wake')
 }
 document.addEventListener('visibilitychange',onVisible)
 window.addEventListener('pageshow',e=>{if(e.persisted)onVisible()})
 progress(96)
 await wait()
 // A maximize, fullscreen or monitor change can precede the binding
 // above by almost the entire time spent building the campus.
 app.quality();nav.limit(nav.v)
 if(locked)refreshViewport()
 app.ready=true
 window.atlas=app
 frame(performance.now())
 app.overlay()
 progress(100)
 store(true)
 await wait();await wait()
 $('load').classList.add('hide')
 if(!window.atlasError&&!painter.gl.isContextLost?.())app.presented=true
 stream?.start()
 app.ping?.()
}
boot().catch(failed)

