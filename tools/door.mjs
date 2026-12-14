// Runs inline in the two web shells. The map bundle is intentionally
// absent from the HTML preload scanner, including in desktop app WebViews.
function enter(program){
 const root=document.documentElement
 const ua=navigator.userAgent||''
 const embedded=/MicroMessenger|WeChat|Weixin|QQ\/|QQBrowser|Qzone|DingTalk|Weibo|AlipayClient|BytedanceWebview|musical_ly|aweme|FBAN|FBAV|Instagram|Line\/|XiaoHongShu|RedApp|Lark\/|Feishu|WebView|;\s*wv\b/i.test(ua)
 const tablet=/Android|iPhone|iPad|iPod|Tablet|HarmonyOS|OpenHarmony|Windows Phone|Mobile\/|Kindle|Silk\//i.test(ua)||navigator.maxTouchPoints>1&&/Mac/i.test(navigator.platform)
 const small=tablet||navigator.userAgentData?.mobile||matchMedia('(pointer:coarse) and (max-width: 700px)').matches
 const card=document.querySelector('#welcome'),atlas=document.getElementById('atlas')
 const launch=()=>{
   card.remove();root.removeAttribute('data-postcard');atlas.hidden=false
   const entry=document.createElement('script')
   entry.onerror=()=>document.querySelector('#status').textContent=root.lang==='en'?'Unable to load the map. Please refresh.':'地图载入中断，请刷新重试。'
   entry.src=program
   document.head.appendChild(entry)
 }
 if(!small&&!embedded){launch();return}
 atlas.hidden=true
 root.dataset.postcard=''
 card.hidden=false
 const $=id=>document.getElementById(id)
 const target=new URL(location.href)
 const copy=$('copyMap')
 let english=root.lang==='en',reset
 const caption=()=>copy.querySelector('b').textContent=english?'Copy link':'复制链接'
 const paint=()=>{
   root.lang=english?'en':'zh-Hans'
   document.title=$('doorTitle').textContent=english?'Tsinghua':'清华园'
   $('doorLine').textContent=english?'A living map of campus, from first light to snowfall.':'一张跟随晨昏与四季变化的清华园地图。'
   $('doorHelp').textContent=small?(english?'Open on a computer for the full experience.':'请用电脑浏览器打开，体验完整版'):(english?'For the best experience, open in your default browser.':'建议在默认浏览器打开')
   $('doorTry').textContent=english?'Try the 3D map anyway':'仍要尝试打开'
   $('doorLang').textContent=english?'中文':'EN'
   $('doorLang').lang=english?'zh-Hans':'en'
   $('doorLegal').textContent=english?'An unofficial project':'非官方作品'
   $('doorURL').setAttribute('aria-label',english?'Map link':'地图链接')
   $('doorURL').value=target.href
   caption()
 }
 $('doorLang').onclick=()=>{
    english=!english
    const lang=english?'en':'zh'
    target.searchParams.set('lang',lang)
    try{history.replaceState(null,'',target.href);localStorage.setItem('qinghua.language.1',lang)}catch{}
    paint()
 }
 copy.onclick=async()=>{
    const field=$('doorURL')
    clearTimeout(reset)
    let done=false
    try{await navigator.clipboard.writeText(target.href);done=true}catch{
      field.hidden=false
      field.focus();field.select();field.setSelectionRange(0,field.value.length)
      try{done=document.execCommand('copy')}catch{}
    }
    field.hidden=done
    copy.querySelector('b').textContent=done?(english?'Link copied':'链接已复制'):(english?'Hold the link to copy':'长按下方链接复制')
    reset=setTimeout(caption,3000)
 }
 $('doorTry').onclick=()=>{clearTimeout(reset);window.scrollTo(0,0);launch()}
 paint()
}
export function door(program){
 return `<section id="welcome" hidden aria-labelledby="doorTitle">
  <div class="picture">
   <button id="doorLang" lang="en">EN</button>
   <div class="imprint"><h1 id="doorTitle">清华园</h1><small>TSINGHUA　/　BEIJING</small></div>
  </div>
  <div class="invitation">
    <div class="letter"><p id="doorLine"></p><p id="doorHelp"></p>
     <button id="copyMap"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><path d="M10 13.8a4.4 4.4 0 0 0 6.2 0l3.7-3.7a4.4 4.4 0 0 0-6.2-6.2l-2.2 2.2M14 10.2a4.4 4.4 0 0 0-6.2 0l-3.7 3.7a4.4 4.4 0 0 0 6.2 6.2l2.2-2.2"/></svg><b>复制链接</b></button>
     <input id="doorURL" readonly hidden>
     <button id="doorTry"></button>
    </div>
    <footer><div id="doorLegal">非官方作品</div>
    <a href="https://theogong.com/" rel="noopener noreferrer">by Theodore Gong</a> &nbsp;·&nbsp; <a href="https://github.com/FallmanGone/thu-living-map" rel="noopener noreferrer">GitHub ↗</a>
    <div class="sources"><a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> &nbsp;·&nbsp; <a href="https://creativecommons.org/licenses/by/4.0/">Canopy height: Meta &amp; WRI (CC BY 4.0)</a></div></footer>
  </div>
 </section>
 <script>(${enter.toString()})(${JSON.stringify(program)})</script>`
}
