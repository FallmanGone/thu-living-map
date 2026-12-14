import {machine} from './device.js'
import {home,ground} from './places.js'
import {clamp,mix} from './environment.js'
import {cameraRules,bearing,spanLimit,spanHome,constrain,finish} from './camera.js'
const circle=Math.PI*2
const delta=(x)=>x-circle*Math.round(x/circle)
const reduced=()=>window.matchMedia('(prefers-reduced-motion:reduce)').matches
const inputKey='qinghua.scrollInput.1'
const inputModes=['auto','mouse','trackpad']
const turns={arrowleft:-1,arrowright:1,arrowup:-2,arrowdown:2}
export class Navigator {
 constructor(map,v,action,onPick){
   this.node=map;this.v={...v};this.action=action
   this.points=new Map()
   this.easing=null;this.inertia=null;this.rotation=null
   finish(this.v)
   this.keys=new Set()
   this.axis={x:0,y:0}
   this.scrollInput='auto'
   try{
     const input=localStorage.getItem(inputKey)
     if(inputModes.includes(input))this.scrollInput=input
   }catch{}
   // A place label is part of the map. Keep the settings, weather and
   // result panes outside this listener so they can scroll independently.
   const labels=globalThis.document?.getElementById?.('labels')
   const surface=(type,fn,options)=>{
     map.addEventListener(type,fn,options)
     labels?.addEventListener(type,fn,options)
   }
   surface('contextmenu',e=>e.preventDefault())
   const mac=this.mac=machine().mac
   let pinch=0,blockedUntil=0
   if(mac){
     // WebKit reports an absolute scale for a gesture. Apply only the
     // increment since the previous event. Ignore the rotation component.
     const begin=e=>{
       e.preventDefault()
       pinch=1;this.interrupt(true)
     }
     const change=e=>{
       e.preventDefault()
       if(!Number.isFinite(e.scale)||e.scale<=0||this.points.size>1)return
       const factor=(pinch||1)/e.scale
       pinch=e.scale
       if(Math.abs(factor-1)<1e-6)return
       this.zoom(factor,e.clientX??innerWidth/2,e.clientY??innerHeight/2,true)
     }
     const end=e=>{e.preventDefault();pinch=0;blockedUntil=performance.now()+54}
     for(const [name,fn] of [['gesturestart',begin],['gesturechange',change],['gestureend',end]])
       surface(name,fn,{passive:false})
     window.addEventListener('blur',()=>{pinch=0})
   }
   const moveWheel=(e,pan)=>{
    const unit=e.deltaMode===1?17:e.deltaMode===2?innerHeight:1
    let dy=e.deltaY*unit
    if(pan){
      const v=this.origin('wheel')
      const [x,z]=ground(v,innerWidth/2+(e.deltaX||0)*unit,innerHeight/2+dy,v.y)
      this.to({...v,x,z},83,true,'wheel')
      return
    }
    if(!dy)return
    if(e.ctrlKey)dy*=mac?4.64:3.8
    this.zoom(Math.exp(clamp(dy,-215,215)*.00215),e.clientX,e.clientY,true)
   }
   surface('wheel',e=>{
    e.preventDefault()
    const now=performance.now()
    if(pinch||now<blockedUntil||!e.deltaY&&!e.deltaX)return
    const prev=this.firstWheel
    if(prev)this.clearFirstWheel()
    const pan=this.scrollPans(e,now)
    if(prev)moveWheel(prev,pan===true)
    if(pan!=null)moveWheel(e,pan)
    else{
      // A small isolated wheel click can have exactly the same values
      // as the first sample of a two-finger swipe. Wait at most two
      // display ticks for a second sample in that one ambiguous case.
      this.firstWheel=e
      this.wheelTimer=setTimeout(()=>{
        this.firstWheel=null
        this.panStream=false
        moveWheel(e,false)
      },32)
    }
   },{passive:false})
   const points=this.points
   const pair=()=>{
    const [a,b]=[...points.values()]
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,len:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
   }
   surface('pointerdown',e=>{
    const place=e.target?.closest?.('[data-place]')?.dataset.place
    this.interrupt(true)
    if(place)e.preventDefault()
    map.focus({preventScroll:true})
    map.setPointerCapture(e.pointerId)
    map.classList.add('drag')
    points.set(e.pointerId,{x:e.clientX,y:e.clientY})
    this.dragging=true
    this.action('down')
    this.start={x:e.clientX,y:e.clientY,ts:performance.now(),spin:e.button===2,place}
    this.velocity={x:0,z:0,time:performance.now()}
    this.moved=points.size>1
    if(points.size===2)this.prevPair=pair()
   })
   map.addEventListener('pointermove',e=>{
     const a=points.get(e.pointerId)
     if(!a)return
     const x=e.clientX,y=e.clientY,t=performance.now(),v=this.v
     if(Math.hypot(x-this.start.x,y-this.start.y)>4)this.moved=true
     if(points.size===1){
       if(this.start.spin){
          if(Math.abs(this.start.x-x)>45){this.turn(x>this.start.x?1:-1);this.start.x=x}
       }else if(this.moved){
         const [x0,z0]=ground(v,a.x,a.y),[x1,z1]=ground(v,x,y)
         this.shift(x0-x1,z0-z1)
         const d=Math.max(7,t-this.velocity.time)
         this.velocity={x:mix(this.velocity.x,(x0-x1)/d,.53),z:mix(this.velocity.z,(z0-z1)/d,.53),time:t}
       }
     }
     a.x=x;a.y=y
     if(points.size===2){
       const b=pair(),p=this.prevPair
       const [X,Z]=ground(v,p.x,p.y,v.y)
       v.scale=clamp(v.scale*p.len/b.len,cameraRules.nearest,this.maximum())
       const [xx,zz]=ground(v,b.x,b.y,v.y)
       v.x+=X-xx;v.z+=Z-zz
       this.prevPair=b
     }
     this.limit(v);this.action('move')
   })
   const up=e=>{
     if(!points.has(e.pointerId))return
     points.delete(e.pointerId)
     if(points.size===2)this.prevPair=pair()
     if(points.size)return
     this.dragging=false;map.classList.remove('drag')
     const speed=this.velocity,time=performance.now()
     if(!this.moved&&e.type==='pointerup'&&!this.start.spin){
      const x=e.clientX,y=e.clientY
      if(this.tap&&time-this.tap.time<295&&Math.hypot(x-this.tap.x,y-this.tap.y)<18){this.zoom(.54,x,y);this.tap=null}
      else {onPick(x,y,this.start.place);this.tap={x,y,time}}
     }else if(!this.start.spin&&speed&&time-speed.time<58&&!reduced()&&e.type==='pointerup'){
      this.inertia={...speed,time}
     }
     this.action('up')
   }
   map.addEventListener('pointerup',up)
   map.addEventListener('pointercancel',up)
   map.addEventListener('lostpointercapture',up)
 }
 clearFirstWheel(){
    if(!this.firstWheel)return
    this.firstWheel=null
    clearTimeout(this.wheelTimer)
 }
 setScrollInput(mode){
    if(!inputModes.includes(mode))return
    this.clearFirstWheel()
    this.scrollInput=mode
    this.scrollAt=undefined
    try{localStorage.setItem(inputKey,mode)}catch{}
 }
 scrollPans(e,now){
    // WheelEvent has no reliable device ID. Both Safari and Chromium can
    // report a physical wheel in pixels on a Mac. Prefer explicit input
    // settings, then conventional detents, then continuous gesture clues.
    if(e.ctrlKey||e.altKey){this.scrollAt=undefined;return false}
    if(this.scrollInput!=='auto')return this.scrollInput==='trackpad'
    if(e.deltaMode){this.scrollAt=undefined;return false}
    const y=Math.abs(e.deltaY),ticks=Math.abs(e.wheelDeltaY||0)
    const detent=ticks>0&&ticks%120===0
    const stream=now-this.scrollAt<150
    this.scrollAt=now
    // Keep a two-finger swipe continuous even if an accelerated sample
    // happens to land on a multiple of 40 or 100. A fresh wheel event
    // on the vertical axis defaults to zoom, anchored at the pointer.
    if(e.deltaX)this.panStream=true
    else if(!stream){
      this.panStream=!detent&&(y<18||y%1!==0||ticks===3*y)
      if(this.panStream)return null
    }
    return this.panStream
 }
 // A pan translates the origin AND destination of a running lens
 // move. Otherwise the next animation sample cancels the drag, and the
 // viewport jumps backwards when the last inertial sample finishes.
 shift(dx,dz){
    const v=this.v,x=v.x,z=v.z
    v.x+=dx;v.z+=dz
    this.limit(v)
    if(this.easing?.command){
      for(const q of [this.easing.a,this.easing.b]){
         q.x+=v.x-x;q.z+=v.z-z
      }
    }
 }
 interrupt(settle=false){
    this.clearFirstWheel()
    this.inertia=null
    this.easing=null
    if(!settle)this.rotation=null
    else if(!this.rotation&&Math.abs(delta(this.v.angle-bearing(this.v.angle)))>1e-6){
      this.rotateTo(bearing(this.v.angle),202)
    }
 }
 rotateTo(angle,ms){
    const a=this.v.angle,b=a+delta(angle-a)
    if(reduced()||Math.abs(a-b)<1e-7){
       this.v.angle=delta(b)
       this.rotation=null
    }else this.rotation={a,b,ms,time:performance.now()}
 }
 maximum(){return spanLimit()}
 limit(v){return constrain(v)}
 // Only accumulate a new input against another input of the same kind.
 // Breaking off a long flight must start at the actual visible camera.
 origin(command){
   return this.easing?.command===command?this.easing.b:this.v
 }
 to(target,ms=640,pan=false,command=''){
    const track=command&&this.easing?.command===command?this.easing:null
    const v=this.v,b=this.limit({...v,...target})
    this.interrupt(!!command)
    b.angle=command?v.angle:bearing(b.angle)
    const distance=Math.hypot(b.x-v.x,b.z-v.z)
    const bump=pan?0:Math.min(this.maximum()-Math.max(v.scale,b.scale),Math.max(0,Math.min(475,distance*.37)-Math.max(b.scale,v.scale)*.55))
    if(bump>2)ms=Math.min(1610,ms+distance*.48)
    b.angle=v.angle+delta(b.angle-v.angle)
    if(ms>0&&!reduced()){
      // Input events often arrive after the timestamp of the animation
      // frame that will consume them. Preserve the last presented sample
      // on a retarget, or a wheel burst will postpone all its motion.
      const time=track?(track.sample??track.time):performance.now()
      this.easing={a:{...v},b,time,ms,bump,command}
    }else Object.assign(v,b)
    this.action('to')
 }
 heading(){return this.rotation?.b??bearing(this.v.angle)}
 turn(direction){
    const a=this.heading()
    const target=direction===0?cameraRules.start:bearing(a)+direction*cameraRules.increment
    this.interrupt()
    this.rotateTo(target,425)
    this.action('to')
 }
 zoom(factor,x=innerWidth/2,y=innerHeight/2,wheel=false){
   const command=wheel?'wheel':'zoom'
   const v=this.origin(command)
   const [x0,z0]=ground(v,x,y,v.y)
   const b=this.limit({...v,scale:v.scale*factor})
   b.y=v.y
   const [x1,z1]=ground(b,x,y,b.y)
   b.x+=x0-x1;b.z+=z0-z1
   this.to(b,wheel?(this.mac?90:150):295,true,command)
 }
 pan(dx,dz){
   const b=this.origin('pan')
   const [x,z]=ground(b,innerWidth*(.5+dx),innerHeight*(.5+dz),b.y)
   this.to({x,z},195,true,'pan')
 }
 overview(){
   this.to({x:0,z:0,y:2,scale:this.maximum(),angle:this.heading()},915)
 }
 home(){
   this.to({...home,scale:spanHome(),angle:this.heading()},790)
 }
 key(k,down){
   if(Object.hasOwn(turns,k)){
     if(down)this.turn(turns[k])
     return
   }
   if(!['w','a','s','d'].includes(k))return
   if(down&&!this.keys.has(k)){
     if(!this.easing?.command)this.interrupt(true)
     this.keys.add(k)
     // A quick tap can be shorter than one animation frame.
     const axis=k==='a'||k==='d'?'x':'y'
     const dir=k==='a'||k==='w'?-1:1
     this.axis[axis]=dir*Math.max(.61,dir*this.axis[axis])
     this.lastKeyFrame=performance.now()
     this.action('key')
   }else if(!down&&this.keys.delete(k))this.action('key')
 }
 advance(t){
   const v=this.v
   let step=false
   if(this.rotation){
     const {a,b,time,ms}=this.rotation,k=clamp((t-time)/ms)
     v.angle=mix(a,b,k*k*(3-2*k))
     if(k>=1){v.angle=delta(b);this.rotation=null}
     step=true
   }
   if(this.keys.size||this.axis.x||this.axis.y){
     const keys=this.keys
     const l=+keys.has('a'),r=+keys.has('d')
     const u=+keys.has('w'),d=+keys.has('s')
     const dt=clamp(t-this.lastKeyFrame,1,51)*.001,blend=1-Math.exp(-dt*17)
     this.lastKeyFrame=t
     const norm=1/Math.max(Math.hypot(r-l,d-u),1)
     this.axis.x=mix(this.axis.x,(r-l)*norm,blend);this.axis.y=mix(this.axis.y,(d-u)*norm,blend)
     if(!keys.size&&Math.hypot(this.axis.x,this.axis.y)<.006)this.axis.x=this.axis.y=0
     const [x,z]=ground(v,innerWidth/2+this.axis.x*innerHeight*.55*dt,innerHeight*(.5+this.axis.y*.55*dt),v.y)
     this.shift(x-v.x,z-v.z);step=true
   }
   if(this.inertia){
     const f=this.inertia,dt=clamp(t-f.time,0,45),decay=Math.exp(-Math.max(1,dt)/134)
     f.time=t;f.x*=decay;f.z*=decay
     this.shift(f.x*dt,f.z*dt);step=true
     if(Math.hypot(f.x,f.z)*innerHeight/v.scale<.023)this.inertia=null
   }
   if(!this.easing)return step
   const {a,b,time,ms,bump}=this.easing,k=clamp((t-time)/ms)
   const ease=bump?k*k*(3-2*k):1-Math.pow(1-k,3)
   this.easing.sample=Math.max(time,t)
   {
     v.scale=Math.exp(mix(Math.log(a.scale),Math.log(b.scale),ease))+bump*4*ease*(1-ease)
     // Interpolate the centre in scale space when zooming about a pointer.
     // A logarithmic lens with ordinary centre easing lets the target slip.
     const follow=(this.easing.command==='wheel'||this.easing.command==='zoom')&&Math.abs(b.scale-a.scale)>.00001
     const progress=follow?clamp((v.scale-a.scale)/(b.scale-a.scale)):ease
     for(const field of ['x','y','z'])v[field]=mix(a[field],b[field],progress)
     this.limit(v)
   }
   if(!this.easing.command)v.angle=mix(a.angle,b.angle,ease)
   if(k>=1){
     const angle=this.easing.command?v.angle:b.angle
     Object.assign(v,b,{angle});this.easing=null
     if(this.rotation)this.limit(v)
     else finish(v)
   }
   return true
 }
 get moving(){return !!(this.axis.x||this.axis.y||this.keys.size||this.inertia||this.rotation||this.easing||this.dragging&&this.moved)}
}
export function saveState(v,s,extra={}){
 const params=new URLSearchParams()
 params.set('v',[v.x,v.z,v.y,v.angle,v.tilt,v.scale].map((x,i)=>+x.toFixed(i===3||i===4?4:2)).join(','))
 if(s){
   if(s.minute!=null)params.set('t',Math.floor(s.minute))
   if(s.weather)params.set('w',s.weather)
   if(s.month)params.set('d',[s.month,s.day].join('.'))
   params.set('q',s.quality)
   // Place labels are off by default since the first view became the overview.
   if(s.labels)params.set('names','1')
   if(!s.economy)params.set('idle','0')
   if(s.fps)params.set('fps','1')
   if(s.drift)params.set('drift','1')
   if(s.scene)params.set('scene',s.scene)
 }
 for(const [k,v] of Object.entries(extra))params.set(k,v)
 return params.toString()
}
// .3: the first view became the summer overview. Older saved views would
// otherwise keep returning visitors at the Auditorium.
export const savedKey='qinghua.experience.3'
// A first visit (no link, nothing saved) starts on the whole campus as a
// model, on the summer afternoon preset of the time panel ('盛夏午后').
const firstView=()=>({x:0,z:0,y:2,angle:cameraRules.start,tilt:cameraRules.tilt,scale:spanLimit()})
const firstSky={scene:'summer',month:6,day:17,minute:930,weather:'sun'}
export function readState(hash){
 if(hash===undefined){
   hash=location.hash.slice(1)
   const requested=new URLSearchParams(hash)
   if(!hash||requested.get('from')==='walks'){
     const launch=window.__LAUNCH__
     let prior=''
     if(launch)prior=launch.saved||''
     else try{prior=localStorage.getItem(savedKey)||''}catch{}
     if(!hash)hash=prior
     else{
       // A photograph specifies its time, weather and camera, but never
       // the viewer's rendering preference or their idle power policy.
       const saved=new URLSearchParams(prior)
       for(const k of ['q','idle','drift','fps'])if(!requested.has(k)&&saved.has(k))requested.set(k,saved.get(k))
       hash=requested.toString()
     }
   }
 }
 const fresh=!hash
 const p=new URLSearchParams(hash)
 const v=(p.get('v')||'').split(',').map(Number)
 const [x,z,y,angle,tilt,scale]=v
 const camera=v.length===6&&v.every(Number.isFinite)?{x,z,y,angle:delta(angle),tilt,scale}:firstView()
 const [month,day]=(p.get('d')||'').split('.').map(Number)
 const t=Number(p.get('t'))
 const state={month:null,day:null,minute:p.has('t')&&Number.isFinite(t)?clamp(t,0,1439):null,weather:['sun','cloud','overcast','rain','snow','powder','fog','storm'].includes(p.get('w'))?p.get('w'):null,quality:['eco','ultra'].includes(p.get('q'))?p.get('q'):'auto',labels:p.get('names')==='1',economy:p.get('idle')!=='0',fps:p.get('fps')==='1',drift:p.get('drift')==='1',scene:p.get('scene')||'',plain:p.get('wall')==='1'||p.get('clean')==='1',wall:p.get('wall')==='1'}
 if(Number.isInteger(month)&&month>0&&month<=12&&Number.isInteger(day)&&day>0&&day<=new Date(Date.UTC(new Date(Date.now()+28800000).getUTCFullYear(),month,0)).getUTCDate()){state.month=month;state.day=day}
 if(fresh)Object.assign(state,firstSky)
 return {camera:finish(camera),state,p}
}

