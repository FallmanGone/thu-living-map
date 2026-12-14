// Original field sounds. Run on the Web Audio mixer, never on a render
// loop or a microphone. The map already has a clock even when parked.
import {smooth,clamp} from './environment.js'
const PI2=2*Math.PI,{sin,cos,exp,pow}=Math
const rate=24000
export function mixFor(e,v){
 const ground=1-smooth(58,270,v.scale)
 const water=1-smooth(65,269,Math.hypot(v.x+550,v.z-102))
 const air=smooth(.1,8.4,e.wind)
 const clear=(1-smooth(.013,.63,e.rain))*(1-.74*e.fall)
 const daylight=smooth(-5,8,e.sun.alt)
 const bloom=Math.max(e.bloom,.62*e.leaves)
 const highSun=smooth(13,42,e.sun.alt)
 return {
   wind:(.067+.153*air+.035*(1-ground))*(1-.25*e.snow)*(.72+.28*e.daylight),
   rush:ground*e.leaves*(.012+.051*air)*(1-.53*e.rain),
   pan:sin(e.windAngle-v.angle)*.255,
   rain:ground*Math.sqrt(e.rain)*.077,
   drops:ground*pow(e.rain,.67)*(.35+.114*water),
   cicadas:ground*highSun*clear*smooth(.8,1,e.lotus)*(.5+.5*e.diurnal)*(1-.6*e.clouds)*.066,
   birds:ground*clear*daylight*(.32+.68*bloom)*(.86+.14*water)*(1-.46*air)*.089
 }
}
function samples(ctx,seconds,channels,paint){
 const out=ctx.createBuffer(channels,Math.round(rate*seconds),rate)
 for(let c=0;c<channels;c++)paint(out.getChannelData(c),c)
 return out
}
// Close and distant impacts, each a tick and a short resonant tail.
// The underlying air contains a separate, diffuse curtain of rain.
function spatter(ctx,r){
 // Store a few dozen different strokes and distribute them asynchronously
 // in the left and right channels. No live per-droplet audio nodes.
 const tones=Array.from({length:41},(_,j)=>{
    const step=PI2*(j<8?460+r()*570:932+r()*3490)/rate
    const d=1/(rate*(.0023+.013*pow(r(),3)))
    const bend=-.13+.45*r()
    return Float32Array.from({length:Math.ceil(6/d)},(_,i)=>{
      const x=i*d
      return exp(-x)*Math.min(1,i*.55)*(.77*sin(i*step*(1+bend/(.61+x)))+.73*(2*r()-1))
    })
 })
 return samples(ctx,6.73,2,(a,c)=>{
   for(let j=0;j<619;j++){
     const at=Math.floor(r()*a.length)
     const sample=tones[Math.floor(r()*tones.length)]
     const gain=(.022+.289*pow(r(),8))*(.48+.52*r())
     for(let i=0;i<sample.length;i++)a[(at+i)%a.length]+=gain*sample[i]
   }
 })
}
// Pulse trains with two distinct rates and a slow rise, like the two
// sides of a summer path. Seamless fades keep the rests free of clicks.
function cicada(ctx,r,base,pulse){
 return samples(ctx,5.9+r()*1.83,1,a=>{
   let phi=0,phase=0
   for(let i=0;i<a.length;i++){
     const t=i/rate,q=i/a.length
     const swell=smooth(0,.16,q)*(1-smooth(.41,.78,q))
     if(q>.78)break
     phase+=PI2*pulse*(.83+.215*swell+.04*sin(9*t))/rate
     phi+=PI2*base*(.948+.061*swell+.006*sin(t*19)+.004*sin(t*39)+.106*(r()-.5))/rate
     const tremor=(.18+.82*pow(.5+.5*sin(phase),2))*(.691+.29*sin(t*6.31+sin(t*2)))
     a[i]=swell*tremor*(.228*sin(phi)+.139*sin(phi*.878)+.122*sin(phi*1.266)+.31*(r()-.5))
   }
 })
}
// Each row is onset, duration, first/middle/last frequency and weight.
// Pitch is continuous inside each note. The short shadow that follows it
// is a single reflection from a facade, delayed less than a tenth second.
const phrases=[
 [[0,.148,2510,3590,3240,.72],[.207,.143,2860,3840,3010,.75],[.449,.23,3020,2640,1980,.64]],
 [[0,.123,3260,2460,2180,.62],[.156,.084,2740,3750,3530,.51],[.279,.148,2760,3730,3300,.64],[.486,.119,2480,2860,3110,.56]],
 [[0,.271,1650,2140,1910,.88],[.354,.226,2030,2380,2190,.74],[.67,.15,1870,1860,1570,.48]],
 [[0,.142,2430,1990,2710,.68],[.162,.068,2920,3440,3040,.51],[.247,.085,2770,3300,2810,.61],[.362,.096,2590,3190,2840,.49],[.546,.131,3410,3170,2470,.44]]
]
function whistle(ctx,notes,r){
 return samples(ctx,1.01,1,a=>{
   let phase=0
   for(const [t,d,f0,f1,f2,k] of notes){
     const start=Math.floor(t*rate),flutter=14+r()*27
     for(let j=0;j<d*rate;j++){
        const z=j/(d*rate),s=1-z
        const hz=s*s*f0+2*s*z*(2*f1-(f0+f2)/2)+z*z*f2+flutter*sin(41*z+sin(j*.012))
        phase+=PI2*hz/rate
        const v=k*pow(Math.max(0,sin(Math.PI*z)),.94)*(.3*sin(phase)+.037*sin(2*phase+.13)+.009*(2*r()-1))
        a[start+j]+=v
        a[start+j+1457]+=.115*v
     }
   }
 })
}


export function fieldRecording(ctx,r=Math.random){
 const master=ctx.createGain()
 master.gain.value=0
 master.connect(ctx.destination)
 const buses={}
 for(const name of ['wind','rush','rain','drops','birds','cicadas']){
   const bus=buses[name]=ctx.createGain()
   bus.gain.value=0
   bus.connect(master)
 }
 const pan=(to,x)=>{
   if(!ctx.createStereoPanner)return to
   const p=ctx.createStereoPanner()
   p.pan.value=x
   p.connect(to)
   return p
 }
 const filter=(to,type,hz,Q=.61)=>{
   const f=ctx.createBiquadFilter()
   f.type=type;f.frequency.value=hz;f.Q.value=Q;f.connect(to)
   return f
 }
 const swell=(to,hz,w)=>{
    const depth=ctx.createGain(),gain=ctx.createGain(),osc=ctx.createOscillator()
    depth.gain.value=w;gain.gain.value=1-w
    osc.frequency.value=hz
    osc.connect(depth);depth.connect(gain.gain);gain.connect(to);osc.start()
    return gain
 }
 const source=(to,buffer,loop=true,speed=1,t=0)=>{
    const src=ctx.createBufferSource()
    src.buffer=buffer;src.loop=loop;src.playbackRate.value=speed;src.connect(to)
    src.start(t,loop?r()*buffer.duration:0)
    return src
 }
 const noise=samples(ctx,5.153,2,a=>{for(let j=0;j<a.length;j++)a[j]=2*r()-1})
 const moving=pan(buses.wind,0)
 source(filter(filter(swell(swell(moving,.134,.31),.047,.26),'highpass',68),'lowpass',344),noise)
 source(filter(swell(buses.rush,.213,.369),'bandpass',1453,.89),noise,true,.913)
 source(filter(filter(swell(buses.rain,.164,.119),'highpass',311),'lowpass',4060),noise,true,.81)
 // Prepare the expensive voices one at a time, only if the local
 // weather will use them. Let the browser present a frame in between.
 const later=ctx.startRendering?fn=>fn():fn=>setTimeout(()=>{if(ctx.state!=='closed')fn()},34)
 const pending={
   drops:()=>source(buses.drops,spatter(ctx,r)),
   cicadas:()=>{
     source(pan(buses.cicadas,-.56),cicada(ctx,r,3859,85))
     later(()=>source(pan(buses.cicadas,.61),cicada(ctx,r,3311,113),true,.924))
   }
 }
 const voices=[]
 let next=ctx.currentTime+.71,running=false,last=-1,old=-1
 function aim(parameter,v,t,smoothing){
   parameter.setTargetAtTime(v,t,smoothing)
 }
 function masterOn(on){
   if(on===running)return
   running=on
   aim(master.gain,on?1:0,ctx.currentTime,on?.18:.031)
   last=-1
 }
 function update(e,v,t=ctx.currentTime){
   if(t-last<.145||!running)return
   last=t
   const level=mixFor(e,v)
   for(const [id,node]of Object.entries(buses)){
     if(pending[id]&&level[id]>.0001){
       const load=pending[id]
       delete pending[id]
       later(()=>{load();aim(node.gain,level[id],Math.max(ctx.currentTime,t),.291)})
       continue
     }
     aim(node.gain,level[id],t,.291)
   }
   if(moving.pan)aim(moving.pan,level.pan,t,.54)
   if(t>=next){
     if(level.birds>.003){
       const which=(old+1+Math.floor(r()*(old<0?4:3)))%4
       old=which
       voices[which]??=whistle(ctx,phrases[which],r)
       const x=(r()-.5)*1.57,tempo=.86+r()*.252
       source(pan(buses.birds,x),voices[which],false,tempo,t+.054)
       if(r()>.78)source(pan(buses.birds,x*.947),voices[which],false,tempo*1.027,t+1.142)
       next=t+2.7+3.73*r()+3.4*e.diurnal+5.27*(1-clamp(level.birds/.07))
     }else next=t+.48
   }
 }
 return {masterOn,update}
}
// A fresh document is always quiet. Starting and resuming happen in the
// gesture handler. Muting frees the device after a short fade. If the user
// changes their mind during that fade the old graph is re-used.
export function soundscape(app,input,notify){
 let ctx=null,mixer=null,release=0,request=0
 input.checked=false
 if(!window.AudioContext&&!window.webkitAudioContext){
   input.disabled=true
   if(input.labels?.[0])input.labels[0].textContent='环境声 · 浏览器不支持'
 }
 const dispose=()=>{
   clearTimeout(release)
   const c=ctx;ctx=null;mixer=null
   if(c&&c.state!=='closed')void c.close().catch(()=>{})
 }
 function off(immediate=false){
    request++
    input.checked=false
    mixer?.masterOn(false)
    clearTimeout(release)
    if(immediate||!mixer)dispose()
    else release=setTimeout(dispose,211)
 }
 const update=()=>{if(mixer&&input.checked&&!document.hidden)mixer.update(app.env,app.nav.v)}
 async function start(){
   clearTimeout(release)
   const id=++request
   try{
     if(!ctx||ctx.state==='closed'){
       const Ctx=window.AudioContext||window.webkitAudioContext
       ctx=new Ctx({latencyHint:'playback'})
       mixer=null
     }
     await ctx.resume()
     if(id!==request||!input.checked||document.hidden)return
     mixer??=fieldRecording(ctx)
     mixer.masterOn(true)
     update()
   }catch{
     if(id!==request)return
     off(true)
     notify('暂时无法播放环境声，请检查浏览器的声音权限。')
   }
 }
 input.onchange=()=>input.checked?start():off()
 function visibility(){
   if(!input.checked||!ctx)return
   if(document.hidden){
     request++
     void ctx.suspend().catch(()=>off(true))
   }else void start()
 }
 document.addEventListener('visibilitychange',visibility)
 window.addEventListener('pagehide',e=>{if(!e.persisted)off(true)})
 return {update,stop:()=>off(true)}
}

