// A single 20 MB inline script makes the WebKit HTML tokenizer repeatedly
// copy one ever growing string. Small inert script blocks can be released
// as soon as the browser accepts the local script. No server is required.
export function embedded(source){
 const parts=[]
 const step=28*1024
 for(let end=0;end<source.length;){
   let next=Math.min(source.length,end+step)
   if(next<source.length&&source.charCodeAt(next-1)>=0xd800&&source.charCodeAt(next-1)<=0xdbff)++next
   parts.push('<script type="text/x-ink">'+source.slice(end,next)+'</script>')
   end=next
 }
 return '<script>performance.mark("start-reading")</script>\n'+parts.join('\n')+`
<script>(()=>{const reader=document.getElementById("status"),ink=document.querySelectorAll('script[type="text/x-ink"]')
 performance.mark("read-blocks")
 const js=new Blob(Array.from(ink,el=>el.textContent),{type:"application/javascript"})
 for(const el of ink)el.remove()
 reader.textContent=document.documentElement.lang==='en'?'Preparing the campus　3%':'准备绘制校园　3%'
 const src=URL.createObjectURL(js),script=document.createElement('script')
 script.onload=()=>{URL.revokeObjectURL(src);performance.mark('ready-code')}
 script.onerror=()=>{URL.revokeObjectURL(src);reader.textContent=document.documentElement.lang==='en'?'Please extract the whole folder and try Safari, Chrome or Edge.':'本地文件未能载入。请完整解压后在 Safari、Chrome 或 Edge 打开。'}
 script.src=src
 performance.mark("assembled-code")
 document.head.append(script)
})()</script>`
}
