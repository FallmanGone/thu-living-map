import {en,t,onLanguageChange,localizeControls,publicMode} from './i18n.js'
import {placeName,placeNote,tourLabel} from './placeEnglish.js'
import {icon} from './icons.js'
import {previewChange} from './preview.js'
import {stops,home} from './places.js'
import {digits,asBJ,hhmm,sunVector,weatherNames} from './environment.js'
import {saveState} from './controls.js'
import {cameraRules} from './camera.js'
const $=s=>document.querySelector('#'+s)
const set=(id,s)=>{$(id).textContent=t(s)}
const original=new WeakMap()
const nameOf=q=>en?placeName(q.id):q.name
const smallOf=q=>en?placeName(q.id,true):q.small
const stopName=i=>en?tourLabel(stops[i][0]):stops[i][1]
function button(parent,text,fn,attrs={}){
 const x=document.createElement('button');x.textContent=t(text);if(text)original.set(x,text);x.type='button';x.onclick=fn
 Object.assign(x.dataset,attrs);$(parent).append(x);return x
}
function chosen(id,value){
 document.querySelectorAll('#'+id+' button').forEach(el=>{
   const on=Object.values(el.dataset)[0]===String(value)
   el.classList.toggle('chosen',on);el.setAttribute('aria-pressed',String(on))
 })
}
const modeNames={auto:'自动',integrated:'节能核显',discrete:'高性能独显'}
export function deviceName(gpu){
 const m=gpu.match(/ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|,)/)
 return m?.[1]||gpu
}
export function notice(s,ms=2800){
 set('notice',s);$('notice').hidden=false
 clearTimeout(notice.timer);notice.timer=setTimeout(()=>$('notice').hidden=true,ms)
}
const native=window.__LAUNCH__
async function send(route,data){
 const res=await fetch('/'+route,{method:'POST',headers:{'X-Atlas-Launch':native.nonce,'Content-Type':'application/json'},keepalive:route==='bookmarks',body:JSON.stringify({...data,instance:native.instance})})
 if(!res.ok)throw Error(String(res.status))
 return res
}
function gpuControl(app,update=false){
 const {painter:p,nav,state}=app,name=deviceName(p.gpu)
 if(!native&&p.device.apple){
   const reported=name==='WebGL 2'||name==='WebKit WebGL'?'浏览器未公开显卡型号':name
   set('gpuName',t('实际渲染 · ')+t(reported))
   set('modeBadge','macOS')
   $('gpus').hidden=true
   set('gpuNote','由 macOS 管理显卡。双指滑动平移，捏合缩放。自动档在移动时调节分辨率，停稳后恢复精细绘制。')
   return
 }
 const mode=native?.gpu||app.gpu
 chosen('gpus',mode)
 set('gpuName',t('实际渲染 · ')+name)
 set('modeBadge',native?'独立窗口':'浏览器偏好')
 const ignored=mode==='discrete'&&/Intel.*(UHD|Iris)|SwiftShader/.test(name)||mode==='integrated'&&/NVIDIA|Radeon RX/.test(name)
 const explain=publicMode&&!p.device.mac?'浏览器和系统决定实际使用的显卡。切换后会重新载入当前视角。':p.device.mac?'系统和浏览器决定实际使用的显卡。双指滑动平移，捏合缩放。':native?'切换时会在新窗口恢复视角、时刻和天气。':'浏览器可能忽略显卡偏好。需要指定显卡时，请双击“独显启动”或“省电启动”。'
 set('gpuNote',(ignored?t('当前设备与偏好不符。'):'')+t(explain))
 if(update)return
 if(ignored)notice(en?'Your browser is still using '+name+'.':'浏览器仍在使用 '+name+'。',6300)
 if(native){
   const ping=()=>send('ping',{actual:p.gpu,ready:!!app.presented}).then(r=>r.json()).then(a=>{
    if(a.close){
      clearInterval(interval);app.suspend()
      window.close()
      notice('新窗口已接手，可关闭这个窗口。',300000)
    }else if(a.failed&&app.switching){
      app.switching=false;notice('新窗口未就绪，已保留当前地图。',4500)
    }
   }).catch(()=>{if(app.switching){app.switching=false;notice('启动器已关闭，重新双击启动器即可换卡。',5000)}})
   const interval=setInterval(ping,2400)
   app.ping=ping
   ping()
 }
 $('gpus').onclick=async e=>{
  const pick=e.target.closest('button')?.dataset.g
  if(!pick||app.switching)return
  const view=saveState(nav.v,state,{panel:'gpu',...(state.wall?{wall:1}:{})})
  if(pick===mode){notice((en?'Already using ':'当前使用 ')+name);return}
  if(native){
    app.switching=true;notice((en?'Switching to ':'正在切换到')+t(modeNames[pick])+'…',24000)
    try{
      await app.savingViews
      await send('switch',{mode:pick,view})
    }catch{app.switching=false;notice('此时无法切换，请稍后重试或使用显卡启动器。')}
  }else{
    try{localStorage.setItem('qinghua.gpu',pick)}catch{}
    const url=location.href.split('#')[0]+'#'+view+'&gpu='+pick
    location.replace(url);location.reload()
  }
 }
}
function weatherControls(app){
 const s=app.state
 function edit(data,kind='weather'){
   app.playing=false
   Object.assign(s,{scene:''},previewChange(s,data,app.obs));app.change(kind)
 }
 const scenes=[
   ['summer','盛夏午后',6,17,930,'sun'],['rose','夕阳西下',6,28,1146,'sun'],
   ['rain','下雨',7,13,870,'rain'],['night','雨夜',9,1,1210,'rain'],['snow','冬雪',1,23,648,'snow']
 ]
 for(const [scene,n,month,day,minute,weather] of scenes)button('scenes',n,()=>edit({scene,month,day,minute,weather}),{scene})
 $('play').onclick=()=>{
   if(app.playing){edit({minute:app.env.minute},'pause');return}
   s.scene='';s.minute=app.env.minute;app.playing=true;app.change('play')
 }
 $('now').onclick=()=>{edit({weather:null,minute:null,month:null,day:null});if(!app.obs||app.obs.estimate)app.refresh?.()}
 $('timeRange').oninput=e=>edit({minute:+e.target.value},'scrub')
 $('time').onchange=e=>{if(e.target.value){let [h,m]=e.target.value.split(':');edit({minute:+h*60+ +m})}}
 $('date').onchange=e=>{if(e.target.value){
  const [year,month,day]=e.target.value.split('-').map(Number)
  edit({month,day})
 }}
 const yr=asBJ().year
 $('date').min=yr+'-01-01';$('date').max=yr+'-12-31'
 const times=[['清晨',6],['正午',12],['黄昏',18],['夜晚',21]]
 for(const [t,h] of times)button('times',t,()=>{
   const e=app.goal||app.env
   let minute=h*60
   if(h===6||h===18){
     let delta=1e6
     for(let i=h===6?180:850;i<(h===6?600:1300);i+=2){
      const v=Math.abs(sunVector(e.year,e.month,e.day,i).alt-(h===6?5:2))
      if(v<delta){delta=v;minute=i}
     }
   }
   edit({minute})
 },{h})
 for(const [t,m,d] of [['春',4,10],['夏',7,15],['秋',10,26],['冬',1,8]])button('seasons',t,()=>edit({month:m,day:d}),{m})
 for(const [w,n] of Object.entries({live:'实时',...weatherNames})){
   const bt=button('conditions',n,()=>{edit({weather:w==='live'?null:w});if(w==='live'&&(!app.obs||app.obs.estimate))app.refresh?.()},{w})
   bt.insertAdjacentHTML('afterbegin',icon(w,21))
 }
 app.clock=()=>{
  const {env:shown,obs,cache}=app
  const e=app.goal||shown
  const playing=!!app.playing
  if($('play').getAttribute('aria-pressed')!==String(playing)||$('play').title!==t(playing?'暂停快进':'一分钟过一天')){
    $('play').setAttribute('aria-pressed',playing)
    $('play').title=t(playing?'暂停快进':'一分钟过一天')
    $('play').setAttribute('aria-label',$('play').title)
    $('play').innerHTML=icon(playing?'pause':'play',13)+t(playing?'暂停':'快进')
  }
  chosen('scenes',s.scene||'')
  const manual=!!(s.month||s.weather||s.minute!=null)
  const w=e.weather,now=hhmm(e.minute),temperature=obs&&Number.isFinite(obs.temp)&&!s.weather?Number(obs.temp.toFixed(1))+'°':''
  const wx=s.weather||obs&&!obs.estimate?weatherNames[w]:obs?.estimate?'云况未知':app.pending?'连接中':'离线'
  const symbol=!s.weather&&(!obs||obs.estimate)?'live':w==='sun'&&e.sun.alt<-3?'moon':w
  $('atlas').classList.toggle('night',shown.daylight<.46)
  $('clockIcon').innerHTML=icon(symbol,31)
  $('clockFace').firstElementChild.textContent=hhmm(shown.minute)+'  '+temperature
  $('clockFace').lastElementChild.textContent=t(playing?'快进':manual?'预览':obs?cache?'缓存':'北京':'北京')+' · '+t(wx)
  $('clockFace').lastElementChild.className=(!manual&&obs&&!cache)?'live':''
  set('calendarText',en?new Date(e.year,e.month-1,e.day).toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric'}):e.year+' 年 '+e.month+' 月 '+e.day+' 日')
  $('hourIcon').innerHTML=icon(e.sun.alt<-3?'moon':'sun',24)
  if(document.activeElement!==$('time')||playing)$('time').value=now
  $('timeRange').value=Math.floor(e.minute)
  if(document.activeElement!==$('date'))$('date').value=[e.year,digits(e.month),digits(e.day)].join('-')
  chosen('conditions',s.weather||'live')
  chosen('seasons',[1,4,7,10][e.season])
  chosen('times',e.minute===720?12:e.minute===1260?21:e.sun.alt>=0&&e.sun.alt<=7?e.minute<720?6:18:0)
  if(en||publicMode){
   const us=publicMode||obs?.airSource==='cams'
   const stamp=v=>hhmm(asBJ(v).minute)
   const aqi=Number.isFinite(obs?.aqi)&&Math.abs(Date.now()-obs.airTime)<182*60000
   if(en){
     const desc=!obs?app.pending?(us?'Checking the weather near campus…':'Checking Haidian station and the campus grid…'):'Weather unavailable. Showing clear skies while we retry.':
       (cache?'Cached · ':'')+(obs.station?'Haidian station':'Campus forecast')+' at '+stamp(obs.time)+', '+Number(obs.temp).toFixed(1)+' °C.'+(obs.estimate?' No sky data. Showing clear skies.':'')
     const model=obs?.grid&&obs.station?' Cloud cover from the '+(obs.cachedGrid?'cached ':'')+stamp(obs.gridTime)+' Open-Meteo grid.':''
     const air=aqi?' '+(us?'Estimated US AQI ':'Beijing AQI ')+obs.aqi+' ('+stamp(obs.airTime)+').':''
     set('observation',(s.weather?'Preview · '+t(wx)+'. ':'')+desc+air+model)
   }else{
     const desc=!obs?app.pending?'正在读取清华园附近网格天气。':'未取得近期天气。暂用晴空光照，稍后自动重试。':
       (cache?'缓存 · ':'')+'校园附近天气估算 '+stamp(obs.time)+'，'+Number(obs.temp).toFixed(1)+' °C。'+(obs.estimate?'天气现象缺测，暂用晴空光照。':'')
     const air=aqi?'美标 AQI 估算 '+obs.aqi+'（'+stamp(obs.airTime)+'）。':''
     set('observation',(s.weather?'正在预览'+wx+'。':'')+desc+air)
   }
   return
  }
  const desc=!obs?app.pending?'正在读取海淀站天气与清华园附近网格。':'未取得近期天气。实时模式暂用晴空光照，稍后自动重试。':
    (cache?'缓存 · ':'')+(obs.station?'海淀站观测':'Open-Meteo 网格估算')+' '+hhmm(asBJ(obs.time).minute)+'，'+Number(obs.temp).toFixed(1)+' °C。'+
    (obs.estimate?'天气现象缺测，暂用晴空光照。':'')
  const model=obs?.grid&&obs.station?(obs.cachedGrid?'最近缓存的':'')+'Open-Meteo 在 '+hhmm(asBJ(obs.gridTime).minute)+' 的校园网格估算补充了'+(obs.viaGrid?'天气、云量':'云量')+'等信息。':''
  const air=obs?.aqi&&Math.abs(Date.now()-obs.airTime)<182*60000?'北京 AQI '+obs.aqi+'（'+hhmm(asBJ(obs.airTime).minute)+'）。':''
  set('observation',(s.weather?'正在预览'+wx+'。':'')+desc+air+model)
 }
}
export function bind(app){
 localizeControls()
 const {state:s,nav,places}=app
 let panel='',stop=0,current=null
 const ids=['places','weather','settings','story']
 function close(){
   for(const id of ids)$(id).hidden=true
   for(const [id,label] of [['clock','weather'],['locations','places'],['options','settings']]){
    $(id).classList.remove('active');$(id).setAttribute('aria-expanded','false')
   }
   places.picked=null
   panel=''
   nav.node.style.cursor=''
   app.labels()
 }
 function open(what){
   if(what==='weather')void app.painter.enableSnow?.prime?.()
   const was=panel
   close()
   if(!what||what===was&&what!=='story')return
   panel=what;$(what).hidden=false
   const id={weather:'clock',places:'locations',settings:'options'}[what]
   if(id){$(id).classList.add('active');$(id).setAttribute('aria-expanded','true')}
 }
 function select(q,fly=true,write=true){
   if(!q)return
   if(write)open('story')
   else close()
   const i=stops.findIndex(b=>b[0]===q.id)
   if(i>=0){stop=i;chosen('bookmarks',q.id)}
   set('currentStop',i>=0?stopName(i):smallOf(q));current=q
   const info=q.b?.info
   set('storyType',t(q.group)+(info?.confidence==='inferred'?en?' · Approximate exterior':'　·　外观推定':''))
   $('story').querySelector('h2').textContent=nameOf(q)
   $('story').querySelector('p').textContent=en?placeNote(q):info?.note||q.note||({lake:'池岸随季节变色，日落之后来看看水面的灯影。',field:'缩小地图，看看附近的球场和道路。'}[q.kind]||'来自校园底图的地点标记。')
   const div=$('story').querySelector('div')
   div.replaceChildren()
   for(const [title,fn] of [['近看',()=>nav.to(places.view(q))],['周边',()=>{const t=places.view(q);nav.to({...t,scale:Math.max(250,t.scale*2.4),tilt:.78})}]]){
    const btn=document.createElement('button');btn.textContent=t(title);btn.onclick=fn;div.append(btn)
   }
   if(write)places.picked=q.id
   if(fly)nav.to(places.view(q),765)
   app.labels()
 }
 places.onPick=q=>select(q,false)
 app.onHit=(x,y,place)=>{
    if(s.plain){if(!s.wall)app.reveal();return}
    const q=place?places.byId.get(+place):places.hit(nav.v,x,y)
    if(q)select(q,false)
    else close()
 }
 function jump(i,write=false){
    stop=(i+stops.length)%stops.length
    const q=places.byId.get(stops[stop][0])
    if(q)select(q,true,write)
 }
 $('clock').onclick=()=>open('weather')
 $('options').onclick=()=>open('settings')
 $('locations').onclick=()=>open('places')
 for(let i=0;i<stops.length;i++){
   const b=button('bookmarks',stopName(i),()=>jump(i,true),{stop:stops[i][0]})
   const n=document.createElement('span');n.textContent=digits(i+1);b.prepend(n)
 }
 let saved=[],writing=Promise.resolve()
 try{
    const data=native?.bookmarks??JSON.parse(localStorage.getItem('qinghua.views.1'))
    if(Array.isArray(data))saved=data.filter(q=>typeof q?.name==='string'&&q.v&&['x','z','y','angle','tilt','scale'].every(k=>Number.isFinite(q.v[k]))).slice(0,16)
 }catch{}
 function savedName(item){
    const part=item.name.split(' · ')
    const q=places.list.find(a=>a.small===part[0]||placeName(a.id,true)===part[0])
    return q?[smallOf(q),...part.slice(1)].join(' · '):item.name
 }
 function favorites(){
   $('saved').replaceChildren()
   saved.forEach((item,i)=>{
     const row=document.createElement('div'),bt=document.createElement('button'),del=document.createElement('button')
     row.className='row';bt.textContent=savedName(item);bt.onclick=()=>{close();nav.to(item.v);current=item;set('currentStop',savedName(item))}
     del.innerHTML=icon('close',15);del.setAttribute('aria-label',(en?'Remove view ':'删除收藏 ')+savedName(item))
     del.onclick=()=>{saved.splice(i,1);storeViews();favorites()}
     row.append(bt,del);$('saved').append(row)
   })
 }
 function storeViews(){
   if(native){
      const bookmarks=saved.slice()
      writing=writing.then(()=>send('bookmarks',{bookmarks})).catch(()=>notice('收藏未能保存到启动器。'))
      app.savingViews=writing
   }
   try{localStorage.setItem('qinghua.views.1',JSON.stringify(saved))}catch{if(!native)notice('浏览器关闭了本地存储，收藏只在当前窗口有效。')}
 }
 $('saveView').onclick=()=>{
    const v={...nav.v}
    const near=places.list.filter(q=>q.name&&q.priority>43).sort((a,b)=>Math.hypot(v.x-a.x,v.z-a.z)-Math.hypot(v.x-b.x,v.z-b.z))[0]
    saved.unshift({v,name:near.small+' · '+hhmm(app.env.minute)})
    saved=saved.slice(0,16);storeViews();favorites()
 }
 favorites()
 $('in').onclick=()=>nav.zoom(.67);$('out').onclick=()=>nav.zoom(1.5)
 $('turnL').onclick=()=>nav.turn(-1);$('turnR').onclick=()=>nav.turn(1);$('north').onclick=()=>nav.turn(0)
 $('fit').onclick=()=>{close();nav.overview();current=null;set('currentStop','')}
 function plain(flag,announce){
   s.plain=flag
   if(!flag)s.wall=false
   close()
   $('atlas').classList.toggle('plain',flag)
   $('hud').inert=flag;$('labels').inert=flag
   $('show').hidden=true;app.labels()
   if(flag)$('notice').hidden=true
   app.overlay()
 }
 $('plain').onclick=()=>plain(true,true)
 $('show').onclick=app.reveal=()=>plain(false)
 let hideTimer
 window.addEventListener('pointermove',()=>{
   if(!s.plain||s.wall||!matchMedia('(pointer:coarse)').matches)return
   $('show').hidden=false;clearTimeout(hideTimer)
   hideTimer=setTimeout(()=>$('show').hidden=true,1600)
 })
 $('full').onclick=async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('当前浏览器不支持页面全屏，可用系统全屏快捷键。')}
 }
 // iPhone Safari has no page full screen; hide the button rather than fail.
 if(!document.fullscreenEnabled)$('full').hidden=true
 function fullLabel(){
   const on=!!document.fullscreenElement
   $('full').innerHTML=icon(on?'shrink':'expand',19)
   $('full').title=t(on?'退出全屏  (F)':'全屏  (F)')
   $('full').setAttribute('aria-label',t(on?'退出全屏':'全屏'))
 }
 document.addEventListener('fullscreenchange',fullLabel)
 // The key strip starts open; folding it is remembered.
 const guideKey='qinghua.guide.1'
 let guideOpen=true
 try{guideOpen=localStorage.getItem(guideKey)!=='0'}catch{}
 function guide(open,write=true){
   guideOpen=open
   $('guideKeys').hidden=!open
   $('guide').classList.toggle('folded',!open)
   $('guideToggle').setAttribute('aria-expanded',String(open))
   if(write)try{localStorage.setItem(guideKey,open?'1':'0')}catch{}
 }
 $('guideToggle').onclick=()=>guide(!guideOpen)
 guide(guideOpen,false)
 $('wallLink').onclick=async()=>{
   const url=new URL(location.href)
   url.search=publicMode?'?lang='+(en?'en':'zh'):'';url.hash=saveState(nav.v,null,{wall:1,q:s.quality,drift:s.drift?1:0})
   if(native){url.pathname='/';url.port='4297'}
   try{await navigator.clipboard.writeText(url.href);notice(native?'已复制壁纸地址。请保持常驻服务运行，详见启动说明。':'壁纸链接已复制，时刻和天气会自动更新。',5200)}
   catch{window.prompt(t('复制下方壁纸链接'),url.href)}
 }
 $('help').onclick=$('creditBtn').onclick=()=>{close();$('info').showModal()}
 $('info').querySelector('button').onclick=()=>$('info').close()
 document.querySelectorAll('#hud .dismiss').forEach(b=>b.onclick=close)
 for(const [id,key] of Object.entries({labelToggle:'labels',fpsToggle:'fps',savePower:'economy',driftToggle:'drift'})){
   $(id).checked=s[key]
   $(id).onchange=e=>{s[key]=e.target.checked;showLabels();app.labels();app.overlay();app.change('options')}
 }
 // The toolbar button and the settings switch are the same setting.
 function showLabels(){
   $('labelBtn').setAttribute('aria-pressed',String(!!s.labels))
   $('labelToggle').checked=!!s.labels
 }
 function toggleLabels(){s.labels=!s.labels;showLabels();app.labels();app.change('options')}
 $('labelBtn').onclick=toggleLabels
 showLabels()
 chosen('quality',s.quality)
 $('quality').onclick=e=>{const q=e.target.closest('[data-q]')?.dataset.q;if(q){s.quality=q;chosen('quality',q);app.quality();app.change('quality')}}
 chosen('scrollInput',nav.scrollInput)
 $('scrollInput').onclick=e=>{
   const input=e.target.closest('[data-input]')?.dataset.input
   if(input){nav.setScrollInput(input);chosen('scrollInput',nav.scrollInput)}
 }
 const panKeys=['w','a','s','d']
 const turnKeys=['arrowleft','arrowright','arrowup','arrowdown']
 window.addEventListener('keyup',e=>{nav.key(e.key.toLowerCase(),false)})
 window.addEventListener('blur',()=>{for(const k of panKeys)nav.key(k,false)})
 window.addEventListener('keydown',e=>{
   if($('info').open&&e.key.toLowerCase()==='h'&&!e.defaultPrevented&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.isComposing){
     e.preventDefault();$('info').close();plain(true,true);return
   }
   if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='INPUT'&&(e.target.type!=='checkbox'&&!(e.target.type==='range'&&!e.key.startsWith('Arrow')))||$('info').open||e.isComposing)return
   const key=e.key.toLowerCase()
   if(panKeys.includes(key)){e.preventDefault();nav.key(key,true);return}
   if(turnKeys.includes(key)){e.preventDefault();if(!e.repeat)nav.key(key,true);return}
   if(e.repeat&&['q','e','p','h','n','f','l','home','0'].includes(key))return
   const actions={h:()=>plain(!s.plain,true),f:()=>$('full').click(),p:()=>{close();app.snapshot()},q:()=>nav.turn(-1),e:()=>nav.turn(1),n:()=>nav.turn(0),
    l:toggleLabels,'0':()=>$('fit').click(),home:()=>$('fit').click(),'-':()=>nav.zoom(1.35),'+':()=>nav.zoom(.74),'=':()=>nav.zoom(.74),
    escape:()=>{if(s.plain)plain(false);else close()}}
   if(actions[key]){e.preventDefault();actions[key]()}
 })
 app.close=close
 app.updateMap=()=>{
    $('needle').style.transform='rotate('+nav.v.angle+'rad)'
    $('in').disabled=nav.v.scale<=cameraRules.nearest+.002
    $('out').disabled=nav.v.scale>=nav.maximum()-.002
    const scale=nav.v.scale/innerHeight
    const target=scale*(innerWidth>600?87:52)
    let n=10**Math.floor(Math.log10(target))
    n*=target/n>=5?5:target/n>=2?2:1
    $('scale').firstChild.textContent=n>=1000?n/1000+' km':n+' m'
    $('scale').lastChild.style.width=n/scale+'px'
 }
 onLanguageChange(()=>{
   for(const b of document.querySelectorAll('#conditions button,#scenes button,#times button,#seasons button')){
     if(original.has(b))b.lastChild.nodeValue=t(original.get(b))
   }
   Array.from($('bookmarks').children).forEach((bt,i)=>{bt.lastChild.nodeValue=stopName(i)})
   places.pool.forEach(el=>delete el.dataset.place)
   $('notice').hidden=true
   favorites()
   if(current?.v)set('currentStop',savedName(current))
   else if(current){
     const i=stops.findIndex(s=>s[0]===current.id)
     set('currentStop',i>=0?stopName(i):smallOf(current))
   }else set('currentStop','')
   if(panel==='story'&&current?.id)select(current,false)
   gpuControl(app,true)
   // The Play/Pause label may have been rebuilt since the initial binding.
   $('play').removeAttribute('aria-pressed')
   fullLabel()
   app.clock();app.labels();app.overlay()
 })
 gpuControl(app);weatherControls(app);plain(s.plain,false)
 if(app.params.get('panel')==='gpu')open('settings')
 app.updateMap();app.clock()
}


