// Keep the camera, selected place, weather and rendering context alive when switching.
const html=globalThis.document?.documentElement
export const publicMode=!!html&&(!!html.dataset.site||!!html.dataset.wallLang)
const key='qinghua.language.1'
function locale(){
  if(!html)return 'zh'
  let saved
  try{saved=localStorage.getItem(key)}catch{}
  for(const choice of [html.dataset.wallLang,new URLSearchParams(location.search).get('lang'),saved]){
    if(choice==='zh'||choice==='en')return choice
  }
  if(window.__LAUNCH__||location.protocol==='file:'&&!publicMode)return 'zh'
  return /^zh(?:-|$)/i.test(navigator.language||'')?'zh':'en'
}
export let en=locale()==='en'
const listeners=new Set()
export function onLanguageChange(fn){listeners.add(fn);return ()=>listeners.delete(fn)}
export function setLanguage(language){
  if(!html||!['zh','en'].includes(language))return
  en=language==='en'
  if(html.dataset.wallLang)html.dataset.wallLang=language
  else {
    try{localStorage.setItem(key,language)}catch{}
    try{
      const url=new URL(location.href)
      url.searchParams.set('lang',language)
      history.replaceState(history.state,'',url.href)
    }catch{}
  }
  html.lang=en?'en':'zh-Hans'
  for(const fn of listeners)fn(language)
}
const words={
 '非官方作品，与清华大学无隶属关系。':'Unofficial project. Not affiliated with Tsinghua University.',
 '开源代码 ↗':'Source on GitHub ↗',
 '清华园':'Tsinghua',
 'THU Live Map · 清华园':'THU Live Map · Tsinghua',
 '清华园的实时立体校园地图。沿清华路，穿过银杏与荷塘，在四季的光线里重访校园。':'Explore Tsinghua University in 3D as daylight, weather and seasons change. Follow the ginkgos down Tsinghua Road to the lotus pond.',
 '清华大学立体校园地图。拖动平移，滚轮缩放，方向键或 Q 和 E 转向，按斜杠搜索。':'3D map of Tsinghua University. Drag to pan, scroll to zoom, use the arrow keys or Q and E to turn and / to search.',
 '地图工具':'Map tools','按当前朝向回到大礼堂':'Return to the Auditorium without turning',
 '清华园，按当前朝向回到大礼堂':'Tsinghua, return to the Auditorium without turning',
 '搜索校园':'Search campus','搜索建筑、地点':'Search','清除搜索':'Clear search',
 '常去地点':'Popular places','时间、天气与四季':'Time, weather and seasons',
 '时间与天气':'Time & weather','收起':'Close','回到实时':'Go live',
 '北京时间':'Beijing time','一分钟过一天':'Play a day in one minute','快进':'Play','暂停':'Pause','暂停快进':'Pause time lapse',
 '一天中的时刻':'Time of day','季节':'Season','预览日期':'Preview date','天气':'Weather',
 '恢复初始方向':'Reset bearing','初始方向  (N)':'Reset bearing  (N)',
 '向左转 45°  (Q)':'Turn left 45°  (Q)','向左转':'Turn left','向右转 45°  (E)':'Turn right 45°  (E)','向右转':'Turn right',
 '放大  (+)':'Zoom in  (+)','放大':'Zoom in','缩小  (−)':'Zoom out  (−)','缩小':'Zoom out',
 '片区远景  (0)':'Overview  (0)','片区远景':'Overview','沉浸模式  (H)':'Hide controls  (H)','沉浸模式':'Hide controls',
 '保存无界面壁纸  (P)':'Save a clean image  (P)','保存壁纸':'Save wallpaper','显示与显卡设置':'Display and graphics settings',
 '设置':'Settings','显示与性能':'Display & performance','地图设置':'Map settings','地图标注':'Place labels',
 '静置省电':'Save power when idle','待机时缓慢漂移':'Drift when idle','环境声':'Ambient sound','帧率与设备':'Frame rate & GPU',
 '画质':'Quality','自动':'Auto','高':'High','省电':'Eco','渲染显卡':'Graphics processor',
 '高性能独显':'Discrete','节能核显':'Integrated','全屏':'Full screen','复制壁纸链接':'Copy wallpaper link','说明':'Help',
 '地点一览':'All places','漫游清华园':'Explore','上一处':'Previous place','下一处':'Next place','收藏当前视角':'Save this view',
 '关闭地点介绍':'Close place guide','退出沉浸模式':'Show controls','显示工具  (H)':'Show controls  (H)','关闭说明':'Close help',
 '拖动平移，鼠标滚轮缩放。触控板双指滑动平移，捏合缩放。如果识别有误，可在设置的“滚动输入”中指定设备。点建筑读故事，点右上角看季节与时刻。点击方位针恢复初始方向，点左上角的清华园回到大礼堂，保留当前朝向。':'Drag to pan and use the mouse wheel to zoom. On a trackpad, swipe with two fingers to pan and pinch to zoom. If detection fails, choose your device under Scroll input in Settings. Select a building to read its story. Change the weather, season or time at the top right. Tap the compass to reset your bearing, or Tsinghua at the top left to return to the Auditorium without turning.',
 '滚动输入':'Scroll input','鼠标':'Mouse','触控板':'Trackpad','滚轮缩放':'Scroll to zoom','双指滑动平移，捏合缩放':'Swipe with two fingers to pan and pinch to zoom',
 '平移':'Pan','转动 45°':'Turn 45°','转动 90°':'Turn 90°','缩放':'Zoom','回位':'Home','转向':'Turn','远景':'Overview','纯画面':'Hide UI','搜索':'Search','存图':'Save PNG',
 '选好视角，点左下角的壁纸按钮即可保存静态图片或制作动态壁纸。静置时保留光线与水面变化，标签页隐藏后暂停绘制。快进时一分钟走过一天，再点一次暂停。浏览地图时，按 H 或轻点画面退出沉浸。':'Choose a view, then select Wallpaper at the bottom left to save a still image or create a live wallpaper. Light and water keep changing while idle. Drawing pauses in hidden tabs. Play runs a day in one minute. On the map, press H or tap to bring back the controls.',
 '这是一张建筑插画地图。建筑按照片、校史与建筑群特征概括。部分屋面、层数、树种和街景为推断，底图名称也可能沿用旧称。':'This illustrated map draws on photographs, university archives and the layout of each neighborhood. Some roofs, floor counts, trees and street details are estimates. The base map may still use older names.',
 '轮廓已投影并简化，树冠采样经筛选与分组。':'Building outlines have been projected and simplified. Tree canopy samples have been filtered and grouped.',
 '天气来自':'Weather from','中央气象台海淀站':'the NMC Haidian station','、北京空气质量指数和':', Beijing AQI and',
 '校园附近网格。':'model data near campus.','引擎使用':'Built with','。':'.','翻阅制作手记 ↗':'Making the map (Chinese) ↗',
 '盛夏午后':'Summer','夕阳西下':'Sunset','下雨':'Rain','雨夜':'Wet night','冬雪':'Snowfall',
 '清晨':'Dawn','正午':'Noon','黄昏':'Dusk','夜晚':'Night','春':'Spring','夏':'Summer','秋':'Autumn','冬':'Winter',
 '实时':'Live','晴':'Clear','多云':'Cloudy','阴':'Overcast','雨':'Rain','落雪':'Snow','雪霁':'After snow','雾':'Fog','雷雨':'Storm',
 '云况未知':'No data','连接中':'Updating','离线':'Offline','预览':'Preview','缓存':'Cached','北京':'Beijing',
 '浏览器未公开显卡型号':'GPU model hidden by browser','实际渲染 · ':'GPU in use · ',
 '由 macOS 管理显卡。双指滑动平移，捏合缩放。自动档在移动时调节分辨率，停稳后恢复精细绘制。':'macOS selects the GPU. Swipe with two fingers to pan and pinch to zoom. Auto adjusts resolution while moving and restores detail when you stop.',
 '独立窗口':'App window','浏览器偏好':'Browser preference','系统和浏览器决定实际使用的显卡。双指滑动平移，捏合缩放。':'Your system and browser select the GPU. Swipe with two fingers to pan and pinch to zoom.',
 '切换时会在新窗口恢复视角、时刻和天气。':'Your view, time and weather carry over to the new window.',
 '浏览器可能忽略显卡偏好。需要指定显卡时，请双击“独显启动”或“省电启动”。':'The browser may override your preference. Use the discrete or integrated GPU launcher to request a specific GPU.',
 '浏览器和系统决定实际使用的显卡。切换后会重新载入当前视角。':'Your browser and system choose the GPU. Changing this preference reloads your current view.',
 '当前设备与偏好不符。':'The active GPU differs from your preference. ',
 '新窗口已接手，可关闭这个窗口。':'The map is open in a new window. You can close this one.',
 '新窗口未就绪，已保留当前地图。':'The new window did not open. Your current map is still here.',
 '启动器已关闭，重新双击启动器即可换卡。':'Open the launcher again to switch GPUs.',
 '此时无法切换，请稍后重试或使用显卡启动器。':'Could not switch GPUs. Try again later or use the GPU launcher.',
 '近看':'Close up','周边':'Nearby','查找地点':'Search results','没有找到，试试简称或楼号':'Try a shorter name or a building number',
 '收藏未能保存到启动器。':'Could not save this view in the launcher.',
 '浏览器关闭了本地存储，收藏只在当前窗口有效。':'Local storage is off. Saved views will only last for this session.',
 '当前浏览器不支持页面全屏，可用系统全屏快捷键。':'Full screen is unavailable here. Try your system shortcut.',
 '已复制壁纸地址。请保持常驻服务运行，详见启动说明。':'Wallpaper link copied. Keep the local service running as described in the startup guide.',
 '壁纸链接已复制，时刻和天气会自动更新。':'Wallpaper link copied. Time and weather will update automatically.',
 '复制下方壁纸链接':'Copy this wallpaper link',
 '环境声 · 浏览器不支持':'Ambient sound unavailable','暂时无法播放环境声，请检查浏览器的声音权限。':'Sound is unavailable. Check your browser’s audio permissions.',
 '地图未能载入。请尝试刷新。':'Could not load the map. Please refresh the page.',
 '需要浏览器开启 WebGL 2 和硬件加速。':'Enable WebGL 2 and hardware acceleration in your browser to view the map.',
 '显卡上下文中断，等待浏览器恢复…':'Graphics interrupted. Waiting for the browser to recover…',
 '正在绘制校园':'Drawing the campus','铺设道路与水面':'Tracing roads and water','搭建校园建筑':'Building the campus',
 '砌筑老校区与水岸':'Shaping the old campus and shoreline','铺设广场与院落':'Paving courtyards and squares',
 '修整宿舍和运动场':'Finishing residences and fields','描绘院系与食堂':'Detailing schools and dining halls',
 '布置花境与小径':'Planting borders and paths','栽植林木':'Planting trees','准备光影':'Setting the light','绘制第一帧':'Drawing the first frame',
 '正在绘制高清壁纸…':'Rendering a high-resolution image…','存图未成功，请尝试退出全屏后重试。':'Could not save the image. Leave full screen and try again.',
 '老清华':'Historic campus','紫荆片区':'Zijing','西区':'West campus','西北区':'Northwest campus','南区':'South campus','东区':'East campus',
 '校园中部':'Central campus','校门与出入口':'Gates & entrances','近春园':'Jinchun Garden','校园地点':'On campus',
 '园林水系':'Gardens & ponds','公共场地':'Open spaces','主楼南侧':'South of the Main Building','学生活动':'Student life','校园周边':'Around campus'
}
export function t(s){
 if(!en||typeof s!=='string')return s
 if(Object.hasOwn(words,s))return words[s]
 const image=s.match(/^已生成 (.+) 无界面壁纸$/)
 return image?'Saved a '+image[1]+' image without controls.':s
}

Object.assign(words,{'语言':'Language','天气与空气质量数据来自':'Weather and air quality from',
 '键位':'Keys','手势':'Gestures','键位说明':'Keyboard and mouse','拖动':'Drag','滚轮':'Scroll','旋转':'Rotate','回正':'Reset',
 '点击建筑':'Click a building','介绍':'Details','隐藏界面':'Hide UI','单指拖动':'Drag','双指捏合':'Pinch','双击':'Double-tap',
 '底部按钮':'Buttons below','点建筑':'Tap a building','全屏  (F)':'Full screen  (F)','退出全屏  (F)':'Exit full screen  (F)',
 '退出全屏':'Exit full screen','关于与来源':'About & credits',
 '标注':'Labels','地图标注  (L)':'Place labels  (L)'})
// Remember the source of each static node once. This leaves SVGs, live
// controls, the search value and any externally supplied wallpaper UI intact.
export function localizeControls(){
 const bindings=[]
 const bind=(target,name,value)=>{
   const str=value.trim()
   if(!str||!Object.hasOwn(words,str))return
   bindings.push(()=>{target[name]=value.replace(str,t(str))})
 }
 bind(document.querySelector('meta[name="description"]'),'content',document.querySelector('meta[name="description"]').content)
 for(const root of document.querySelectorAll('#hud,#info')){
   const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
   while(walk.nextNode())bind(walk.currentNode,'nodeValue',walk.currentNode.nodeValue)
 }
 for(const node of document.querySelectorAll('#atlas,#atlas *,#info,#info *')){
   for(const attribute of node.attributes)if(['aria-label','placeholder','title'].includes(attribute.name))bind(attribute,'value',attribute.value)
 }
 const set=()=>{
   html.lang=en?'en':'zh-Hans'
   document.title=t('THU Live Map · 清华园')
   for(const apply of bindings)apply()
   const change=document.querySelector('#language')
   change.textContent=en?'中文':'EN'
   change.lang=en?'zh-Hans':'en'
   change.title=en?'切换到中文':'Switch to English'
   change.setAttribute('aria-label',change.title)
   for(const b of document.querySelectorAll('#languages button')){
     const selected=b.dataset.language===(en?'en':'zh')
     b.classList.toggle('chosen',selected)
     b.setAttribute('aria-pressed',String(selected))
   }
   const audio=document.getElementById('ambient')
   if(audio?.disabled&&audio.labels?.[0])audio.labels[0].textContent=t('环境声 · 浏览器不支持')
 }
 document.querySelector('#language').onclick=()=>setLanguage(en?'zh':'en')
 for(const b of document.querySelectorAll('#languages button'))b.onclick=()=>setLanguage(b.dataset.language)
 for(const el of document.querySelectorAll('#onlineCredit,.weatherCredits'))el.hidden=!publicMode
 const local=document.querySelector('#localCredit')
 if(local)local.hidden=publicMode
 if(publicMode)document.querySelector('#info a[href="diary/index.html"]')?.remove()
 set()
 onLanguageChange(set)
 // The audio module determines support after controls have been mounted.
 queueMicrotask(()=>{
   const input=document.getElementById('ambient')
   if(input?.disabled&&input.labels?.[0])input.labels[0].textContent=t('环境声 · 浏览器不支持')
 })
}
