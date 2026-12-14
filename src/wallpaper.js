import {asBJ,clamp,hhmm,digits} from './environment.js'
import {en,onLanguageChange,setLanguage} from './i18n.js'
import {readState,saveState} from './controls.js'
import {icon} from './icons.js'
import {placeName} from './placeEnglish.js'
import {exportPaper} from './wallpaper-pack.js'
import paperCss from './wallpaper.css'

const root=document.documentElement
const $=id=>document.getElementById(id)
const say=(zh,eng)=>en?eng:zh
const live={weather:null,month:null,day:null,minute:null,scene:''}
const pick=s=>Object.fromEntries(Object.keys(live).map(k=>[k,s[k]]))
const defaults={font:0,tone:0,scale:1,x:.18,y:.21,show:true,date:true,beijing:true,cycle:0,mode:0}
const swatches=['#fffef9','#ffe3b7','#ccf5e9','#ffd6d0','#dbe5ff','#203939']
const valid=(v,b,lo,hi)=>Number.isFinite(v)?clamp(v,lo,hi):b
const string=(v,f)=>typeof v==='string'?v:f
function clockOptions(input){
 const o={...defaults,...input}
 for(const key of ['date','show','beijing'])o[key]=!!o[key]
 for(const [k,max] of [['font',2],['tone',5],['mode',2],['cycle',2]])o[k]=Math.floor(valid(o[k],0,0,max))
 o.scale=valid(o.scale,1,.58,1.52)
 o.x=valid(o.x,.18,0,1);o.y=valid(o.y,.21,0,1)
 return o
}
// Keep the chosen sky and date even when the map was following the live feed.
function freeze(s,goal){
 return {month:goal.month,day:goal.day,minute:Math.floor(goal.minute),
   weather:!s.weather&&goal.snow>.35&&goal.weather==='sun'?'powder':goal.weather,
   scene:s.scene||''}
}
function scene(mode,base){
 return mode===0?live:mode===1?{...base,minute:null,scene:''}:base
}
const marker=id=>'qinghua.wallpaper.2.'+id
const freshId=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),i=>i.toString(16).padStart(2,'0')).join('')
function get(store,key){try{return JSON.parse(window[store].getItem(key))}catch{return null}}
function put(store,key,v){try{window[store].setItem(key,JSON.stringify(v));return true}catch{return false}}

// Resolve the saved camera before a single mesh is made. An editing visit
// deliberately gets a complete scene. It never overwrites the regular map.
export function wallpaperStart(){
 let frame=null
 if(root.dataset.frame)try{frame=JSON.parse(decodeURIComponent(root.dataset.frame))}catch{}
 const initial=readState(frame?.view)
 if(!frame&&!initial.state.wall)return initial
 if(!frame)frame={uid:'link-'+initial.p.toString().slice(0,420),view:initial.p.toString(),clock:defaults}
 const key=marker(frame.uid)
 const prior=get('localStorage',key)||{}
 const editing=get('sessionStorage',key+'.edit')===true
 if(editing)put('sessionStorage',key+'.edit',false)
 const opts=clockOptions(prior.clock||frame.clock)
 const view=string(prior.view,frame.view)
 const {camera,state,p}=readState(view)
 const selected=pick(state)
 Object.assign(state,scene(opts.mode,selected))
 Object.assign(state,{wall:true,plain:!editing,labels:editing,economy:true,drift:false,fps:false})
 if(prior.lang)setLanguage(prior.lang)
 return {camera,state,p,wall:{key,view,opts,selected,editing,frame}}
}

const landscape='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><rect width="20" height="16" x="2" y="4" rx="4"/><circle cx="8" cy="9.2" r="1.35"/><path d="M3 17l4-3.7 3.1 2.7 5.4-5.3 6.3 6.1M13.7 19.9 10 16"/></svg>'
const down='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>'
const done='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>'
const tick=(time,cycle,local=true)=>{
 const h=Math.floor(time/60),m=digits(Math.floor(time)%60)
 if(cycle===2||cycle===0&&local&&!new Intl.DateTimeFormat(undefined,{hour:'numeric'}).resolvedOptions().hour12)return [hhmm(time),'']
 return [(h%12||12)+':'+m,h<12?'AM':'PM']
}
function area(app){
 const {x,z,scale}=app.nav.v
 if(scale>380)return say('清华园','Tsinghua')
 const q=app.places.list.filter(v=>v.name&&v.priority>=40)
   .sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0]
 if(!q||Math.hypot(q.x-x,q.z-z)>Math.max(68,scale*.75))return say('清华园','Tsinghua')
 return en?placeName(q.id,true)||'Tsinghua':q.small||q.name
}

export function wallpaperUI(app){
 const {wall,nav,state:s}=app
 const embedded=!!wall,player=embedded&&!wall.editing
 const style=document.createElement('style')
 style.textContent=paperCss
 document.head.append(style)
 const ui=document.createElement('section')
 ui.id='paper'
 ui.innerHTML='<div id="wallClock" hidden><div id="wallDate"></div><div id="wallHour"><span></span><small></small></div><div id="wallBJ"></div></div><button id="wallTool" hidden>'+icon('settings',18)+'</button><div id="wallEditor" role="dialog" hidden></div>'
 $('atlas').append(ui)
 $('atlas').classList.add('readyPaper')
 const tool=$('wallTool'),box=$('wallEditor'),face=$('wallClock')
 const entry=document.createElement('button')
 entry.id='getPaper'
 entry.className='top right floating'
 $('hud').prepend(entry)
 let options=wall?.opts||clockOptions(get('localStorage','qinghua.clock.2'))
 let original=pick(s),base=wall?.selected?.month&&wall.selected.weather&&wall.selected.minute!=null?wall.selected:freeze(s,app.goal),opened=false,preview=false,busy=false,tab='live',label=''
 let format=/Macintosh/.test(navigator.userAgent)?'mac':'win'
 let timer,drag=null
 const lang=()=>en?'en':'zh'
 function entryLabel(){
    const title=embedded?say('完成取景','Apply view'):say('制作壁纸','Make wallpaper')
    entry.innerHTML=(embedded?done:landscape)+'<span>'+title+'</span>'
    entry.title=entry.ariaLabel=title
    tool.title=tool.ariaLabel=say('调整壁纸','Edit wallpaper')
    box.ariaLabel=tool.title
 }
 entryLabel()
 onLanguageChange(()=>{entryLabel();if(opened)render();if(preview)drawClock()})
 function save(){
    if(!embedded){put('localStorage','qinghua.clock.2',options);return true}
    return put('localStorage',wall.key,{clock:options,view:wall.view,lang:lang()})
 }
 function position(){
   if(face.hidden)return
   const w=face.offsetWidth,h=face.offsetHeight,W=innerWidth,H=innerHeight
   const dx=Math.min(.042*W,60),dy=Math.min(.065*H,86)
   const x=clamp(W*options.x-w/2,dx,Math.max(dx,W-dx-w))
   const y=clamp(H*options.y-h/2,dy,Math.max(dy,H-dy-h))
   ui.classList.toggle('dockLeft',options.x>.56)
   face.style.left=Math.round(x)+'px';face.style.top=Math.round(y)+'px'
 }
 function drawClock(){
   clearTimeout(timer)
   face.hidden=!(options.show&&preview&&tab==='live')
   if(face.hidden)return
   face.className='cut'+options.font+(options.tone===5?' deep':'')
   face.style.color=swatches[options.tone]
   const size=Math.min(.137*innerHeight,(innerWidth<600?.155:.094)*innerWidth)*options.scale
   face.style.fontSize=Math.max(26,Math.min(innerWidth*.18,size))+'px'
   const d=new Date()
   const a=tick(d.getHours()*60+d.getMinutes(),options.cycle)
   const b=tick(asBJ(d).minute,options.cycle,false)
   const stamp=new Intl.DateTimeFormat(en?'en-US':'zh-CN',{weekday:'short',month:'long',day:'numeric'}).format(d)
   $('wallDate').textContent=en?stamp:stamp.replace('日周','日  周')
   $('wallDate').hidden=!options.date
   $('wallHour').firstChild.textContent=a[0]
   $('wallHour').lastChild.textContent=a[1]
   $('wallHour').lastChild.hidden=!a[1]
   $('wallBJ').textContent=say('清华园','Tsinghua')+'  ·  '+b.filter(Boolean).join(' ')
   $('wallBJ').hidden=!options.beijing
   position()
   timer=setTimeout(drawClock,60100-d.getSeconds()*1000-d.getMilliseconds())
 }
 function switchMode(mode){
    if(player&&mode!==0)wall.view=saveState(nav.v,{...s,...base},{wall:1})
    options.mode=mode
    const to=tab==='still'?original:scene(mode,base)
    app.playing=false
    Object.assign(s,to)
    app.change('weather')
    if(opened)sync()
 }
 function clearMove(){
    nav.interrupt()
    nav.keys.clear();nav.axis={x:0,y:0};nav.dragging=false
    app.drift.touch()
 }
 function wallSurface(flag){
    preview=flag
    app.previewingPaper=flag
    $('atlas').classList.toggle('wallOn',flag)
    $('hud').inert=flag
    $('map').inert=flag
    $('labels').inert=flag
    if(flag){app.close();clearMove();$('notice').hidden=true}
    drawClock()
 }
 function close(){
    if(busy)return
    save()
    box.hidden=true;opened=false
    ui.classList.remove('tuning')
    tool.hidden=!player
    wallSurface(player)
    if(!player){
      Object.assign(s,original)
      app.change('weather')
      app.labels()
      entry.focus({preventScroll:true})
    }
 }
 function open(){
    if(busy||opened)return
    if(player&&options.mode===0&&!wall.selected.month)base=freeze(s,app.goal)
    if(!player){
       if(app.playing){app.playing=false;s.minute=app.env.minute;app.change('pause')}
       original=pick(s)
       base=freeze(s,app.goal)
       if(!s.weather&&s.minute==null&&!s.month)options.mode=0
       else options.mode=s.minute==null?1:2
       label=area(app)
    }
    tab='live'
    opened=true;tool.hidden=true;box.hidden=false
    wallSurface(true)
    ui.classList.add('tuning')
    render()
    box.scrollTop=0
    $('wallClose').focus({preventScroll:true})
 }
 function editView(){
   if(save()&&put('sessionStorage',wall.key+'.edit',true))location.reload()
   else message(say('播放器无法保存设置，请允许本地存储。','Your player needs local storage to reframe.'))
 }
 function applyView(){
   clearMove()
   const changed=['weather','month','day','minute'].some(k=>s[k]!==original[k])
   if(changed)options.mode=(!s.weather&&!s.month&&s.minute==null)?0:s.minute==null?1:2
   wall.view=saveState(nav.v,{...s,...(changed?freeze(s,app.goal):base)},{wall:1})
   if(save())location.reload()
   else alert(say('设置未保存，请允许本地存储。','Please allow local storage.'))
 }
 entry.onclick=embedded?applyView:open
 function fold(hide){
    box.hidden=hide;tool.hidden=!hide
    if(hide)tool.focus({preventScroll:true})
    else $('wallClose').focus({preventScroll:true})
 }
 tool.onclick=()=>opened?fold(false):open()
 if(embedded){
   $('plain').hidden=true;$('wallLink').hidden=true
   $('getPaper').classList.add('reframe')
   if(player){wallSurface(true);tool.hidden=false}
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)drawClock()})
 window.addEventListener('resize',drawClock)
 window.addEventListener('keydown',e=>{
   if($('info').open)return
   if((e.ctrlKey||e.metaKey||e.altKey)&&!preview)return
   if(preview||(embedded&&e.key.toLowerCase()==='h'&&!/INPUT/.test(e.target.tagName))){
      e.stopImmediatePropagation()
      if(e.key==='Escape'&&opened){e.preventDefault();if(box.hidden)fold(false);else close()}
   }
 },true)
 face.onpointerdown=e=>{
   if(!opened)return
   e.preventDefault()
   const r=face.getBoundingClientRect()
   drag={x:r.left+r.width/2-e.clientX,y:r.top+r.height/2-e.clientY}
   ui.classList.add('dragClock')
   face.setPointerCapture(e.pointerId)
 }
 face.onpointermove=e=>{
   if(!drag)return
   options.x=clamp((e.clientX+drag.x)/innerWidth)
   options.y=clamp((e.clientY+drag.y)/innerHeight)
   position()
 }
 face.onlostpointercapture=()=>{drag=null;ui.classList.remove('dragClock');save()}
 const buttons=(name,arr)=>'<div class="paperChoice" data-key="'+name+'">'+arr.map((v,i)=>'<button data-idx="'+i+'">'+v+'</button>').join('')+'</div>'
 const row=(name,body)=>'<div class="paperRow"><span>'+name+'</span>'+body+'</div>'
 const toggle=(id,name)=>'<label class="paperRow">'+name+'<input class="paperSwitch" type="checkbox" data-switch="'+id+'"></label>'
 function sync(){
   for(const group of box.querySelectorAll('[data-key]')){
      const k=group.dataset.key
      const selected=k==='quality'?['auto','ultra','eco'].indexOf(s.quality):k==='tab'?(tab==='live'?0:1):options[k]
      for(const bt of group.querySelectorAll('button'))bt.setAttribute('aria-pressed',String(+bt.dataset.idx===selected))
   }
   for(const el of box.querySelectorAll('[data-switch]'))el.checked=options[el.dataset.switch]
   if($('paperLook'))$('paperLook').hidden=!options.show
   if($('wallModeHint'))$('wallModeHint').textContent=[
     say('光影、季节与天气跟随清华园实况。','Light, season and weather follow Beijing.'),
     say('保留所选季节与天气，日夜随北京变化。','Keep this season and sky. Follow Beijing’s sun.'),
     say('保留这一刻的光影，风、水和天气仍在动。','Hold this light. Wind, water and weather keep moving.')
   ][options.mode]
   drawClock()
 }
 function message(msg){
    $('paperNote').textContent=msg
    $('paperNote').hidden=false
 }
 function render(){
   const normal=tab==='live',show=say('时钟','Clock')
   const heading=player?say('调整壁纸','Edit wallpaper'):say('保存壁纸','Save wallpaper')
   const prev=box.scrollTop
   box.innerHTML='<div class="paperTop"><h2>'+heading+'</h2><button id="wallEnd"></button><button id="wallPeek" title="'+say('预览全屏画面','Preview without panel')+'">'+icon('eye',18)+'</button><button id="wallClose" title="'+say('关闭','Close')+'">'+icon('close',18)+'</button></div>'+
     (!player?buttons('tab',[say('动态壁纸','Live wallpaper'),say('静态图片','Still image')]):'')+
     (normal?
      '<div class="paperBlock">'+toggle('show',show)+
       '<div id="paperLook">'+
       '<div class="paperFaces" data-key="font">'+[0,1,2].map((n)=>'<button data-idx="'+n+'" class="cut'+n+'" aria-label="'+[say('轻盈','Light'),say('衬线','Serif'),say('圆润','Rounded')][n]+'">09:41</button>').join('')+'</div>'+
       '<div class="paperTones" data-key="tone">'+swatches.map((t,i)=>'<button aria-label="'+[say('月白','Pearl'),say('杏色','Apricot'),say('薄荷','Mint'),say('胭脂','Blush'),say('浅蓝','Sky'),say('松墨','Ink')][i]+'" data-idx="'+i+'" style="--tone:'+t+'"><i></i></button>').join('')+'</div>'+
       '<div class="paperSize"><span>A</span><input id="clockSize" type="range" aria-label="'+say('时钟大小','Clock size')+'" min="58" max="152" value="'+Math.round(options.scale*100)+'"><span>A</span></div>'+
       row(say('时间制','Format'),buttons('cycle',[say('系统','Auto'),'12 h','24 h']))+
       toggle('date',say('本地日期','Local date'))+toggle('beijing',say('清华园时间','Beijing time'))+
       '<div class="paperHint">'+say('拖动时钟调整位置','Drag the clock to move it')+'<button id="clockReset">'+say('复位','Reset')+'</button></div></div></div>'+
       '<div class="paperBlock">'+buttons('mode',[say('校园实况','Live'),say('固定天气','Keep sky'),say('此刻光影','Hold light')])+
       '<p class="paperFine" id="wallModeHint"></p></div>'+
       (player?'<div class="paperBlock">'+row(say('画质','Quality'),buttons('quality',[say('自动','Auto'),say('高','High'),say('省电','Eco')]))+
         '<button id="recompose">'+landscape+say('调整机位与天气','Reframe & change weather')+'</button></div>':
         '<div class="paperPlatform"><select id="platform" aria-label="'+say('安装方式','Wallpaper player')+'">'+
          '<option value="win">Windows · Lively / Wallpaper Engine</option><option value="mac">macOS · Plash</option><option value="html">'+say('单个网页 · HTML','Standalone HTML')+'</option></select>'+icon('down',15)+'</div>'):
       '<div class="paperBlock stillText"><p>'+say('按当前视角和光线保存高清 PNG，自动隐去时钟、地名和地图工具。','Save the current view and light as a high-resolution PNG without the clock, labels or controls.')+'</p><p class="paperFine">'+say('按 P 也能直接存图。','You can also press P directly from the map.')+'</p></div>')+
     '<div class="paperActions"><button id="wallSave"></button>'+
     '<p id="paperNote" role="status" class="paperFine" hidden></p></div>'+
     (player?'<div class="pBottom"><button id="wallLanguage">'+(en?'简体中文':'English')+'</button><button id="wallSources">'+say('地图来源','Map credits')+'</button></div>':'')
   $('wallClose').onclick=close
   $('wallPeek').onclick=()=>fold(true)
   $('wallEnd').textContent=player?say('完成','Done'):say('保存选项','Save options')+' ↓'
   $('wallEnd').onclick=()=>player?close():box.scrollTo({top:box.scrollHeight,behavior:'smooth'})
   function action(){
     $('wallSave').innerHTML=(player?done:down)+(player?say('完成','Done'):normal?(format==='html'?say('下载网页','Download HTML'):say('下载动态壁纸','Download wallpaper')):say('保存高清图片','Save PNG'))
   }
   action()
   if(normal){
     $('clockReset').onclick=()=>{options.x=defaults.x;options.y=defaults.y;position()}
     $('clockSize').oninput=e=>{options.scale=Number(e.target.value)/100;drawClock()}
     if(player){
       $('recompose').onclick=editView
       $('wallLanguage').onclick=()=>{setLanguage(en?'zh':'en');save()}
       $('wallSources').onclick=()=>$('info').showModal()
     }else{
       const explain=()=>{
          const links={
           win:say('把 ZIP 拖进 <a href="https://www.rocksdanister.com/lively/">Lively</a>。用 <a href="https://docs.wallpaperengine.io/en/web/first/gettingstarted.html">Wallpaper Engine</a> 时，解压到独立目录，导入 index.html。','Drag the ZIP into <a href="https://www.rocksdanister.com/lively/">Lively</a>. For <a href="https://docs.wallpaperengine.io/en/web/first/gettingstarted.html">Wallpaper Engine</a>, extract to a dedicated folder and import index.html.'),
           mac:say('用 <a href="https://sindresorhus.com/plash">Plash</a> 添加下载的 HTML 为本地网站。开启浏览模式即可调整。','Add the downloaded HTML file as a local website in <a href="https://sindresorhus.com/plash">Plash</a>. Enable Browsing Mode to edit.'),
           html:say('一个文件就能预览，也可交给支持本地网页的壁纸软件。','Open in a browser or use a wallpaper player that supports local HTML.')
          }
          $('paperNote').hidden=false
          $('paperNote').innerHTML=links[format]
          for(const link of $('paperNote').querySelectorAll('a')){link.rel='noopener noreferrer';link.target='_blank'}
          action()
       }
       $('platform').value=format
       $('platform').onchange=e=>{format=e.target.value;explain()}
       explain()
     }
   }
   for(const control of box.querySelectorAll('[data-switch]')){
     control.onchange=()=>{options[control.dataset.switch]=control.checked;sync()}
   }
   for(const group of box.querySelectorAll('[data-key]'))group.onclick=e=>{
     const bt=e.target.closest('button')
     if(!bt||busy)return
     const n=+bt.dataset.idx,key=group.dataset.key
     if(key==='tab'){
        if((n===0)===(tab==='live'))return
        tab=n===0?'live':'still'
        switchMode(options.mode);render();return
     }
     if(key==='quality'){
        s.quality=['auto','ultra','eco'][n]
        wall.view=saveState(nav.v,{...s,...base},{wall:1})
        app.quality();app.change('quality')
     }else if(key==='mode')switchMode(n)
     else options[key]=n
     sync()
   }
   $('wallSave').onclick=async()=>{
     if(busy)return
     if(player){close();return}
     save()
     if(!normal){
       close()
       await app.snapshot()
       return
     }
     busy=true
     box.classList.add('packing')
     $('wallSave').disabled=true
     $('wallSave').textContent=say('正在打包…','Packing…')
     try{
       await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
       const view=saveState(nav.v,{...s,...base,labels:false,economy:true,drift:false,fps:false},{wall:1})
       await exportPaper(app,{uid:freshId(),clock:{...options},view,place:label},format)
       $('wallSave').innerHTML=done+say('已生成壁纸','Wallpaper ready')
     }catch(error){console.error(error);message(say('导出失败，请允许下载，或从网站重新打开。','Could not export. Allow downloads or reopen the site.'));action()}
     finally{
       busy=false;box.classList.remove('packing')
       if($('wallSave'))$('wallSave').disabled=false
       setTimeout(()=>{if(opened&&$('wallSave')?.textContent===say('已生成壁纸','Wallpaper ready'))action()},2800)
     }
   }
   sync()
   box.scrollTop=prev
 }
}
