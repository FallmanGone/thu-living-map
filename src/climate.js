import {clamp,environment,illuminate,mix,smooth,sunAt} from './environment.js'

const wrap=(x,period)=>x-period*Math.floor(x/period)
const shortest=(x,period)=>x-period*Math.round(x/period)
const yearFields=['vacation','weekend','solarDay','leaves','autumn','winter','bloom','lotus','hatch','fieldWest','fieldEast','fieldDorm']
const weatherFields=['aerosol','clouds','fog','rain','fall','storm','dense','wind','windAngle','wet','puddles','snow']
const fields=yearFields.concat(weatherFields)

// Seconds in the viewer. First the sky closes in, then the drops arrive.
// Paving stays dark after standing water has drained, and melting snow
// briefly wets otherwise dry stone. Reversals start from the current frame.
// Each row is [rise delay, rise duration, fall delay, fall duration].
const timings={
 clouds:[0,1.83,.31,2.48],fog:[.12,2.51,.19,2.81],
 rain:[.38,1.86,0,1.51],fall:[.39,2.09,0,1.67],storm:[.96,2.12,0,1.42],
 wet:[.68,2.97,.78,4.68],puddles:[1.32,3.47,.42,3.61],
 snow:[.83,5.08,.21,5.52]
}
function transition(field,start,goal,thaw,speed){
 const end=goal[field]
 const delta=field==='windAngle'?shortest(end-start,2*Math.PI):
    field==='solarDay'?shortest(end-start,goal.days):end-start
 const ground=field==='wet'||field==='puddles'
 const water=ground?thaw*(field==='wet' ? .366 : .196)*clamp(1-2*end):0
 if(delta===0&&!water)return
 if(yearFields.includes(field))return {start,delta,duration:2.86,delay:0,elapsed:0}
 const row=timings[field]||[0,2.29,0,2.29],index=delta>0?0:2
 const delay=water ? .27 : row[index]
 const duration=water?(field==='wet'?7.48:6.13):row[index+1]
 return {start,delta,water,duration:duration*speed,delay:delay*speed,elapsed:0}
}

// Allocate more of a preset change to dawn and dusk. This is only a time
// reparameterisation. The solar direction is still evaluated on its orbit.
function timePath(from,goal,delta){
 const annual=shortest(goal.solarDay-from.solarDay,goal.days)
 const count=Math.max(4,Math.ceil(Math.abs(delta)/5))
 const path=new Float32Array(count+1)
 for(let i=0;i<count;i++){
   const f=(i+.5)/count
   const {alt}=sunAt(from.solarDay+annual*f,wrap(from.minute+delta*f,1440),goal.days)
   path[i+1]=path[i]+1+4.35*(1-smooth(0,15,Math.abs(alt)))
 }
 const duration=clamp(.39+Math.abs(delta)/202,annual?2.86:.54,4.17)
 return {start:from.minute,delta,elapsed:0,shift:0,path,duration}
}
function alongPath(clock,progress){
 const {path,start,delta,shift}=clock
 const n=path.length-1,length=smooth(0,1,progress)*path[n]
 let i=1
 while(i<n&&path[i]<length)i++
 clock.progress=(i-1+(length-path[i-1])/(path[i]-path[i-1]))/n
 return wrap(start+delta*clock.progress+shift,1440)
}

// Input and output are complete environment() samples. target() can be
// called every frame during playback without restarting the slower tracks.
// update() takes seconds. Once settled it returns the exact target object.
export class Climate{
 constructor(initial=environment()){this.reset(initial)}
 reset(initial){
   this.goal=this.env=initial
   this.tracks=new Map()
   this.clock=null
   return initial
 }
 get moving(){return !!this.clock||this.tracks.size>0}
 target(next,mode='preset'){
   const {env,goal,tracks}=this
   const thaw=Math.max(0,env.snow-next.snow)
   const oldClock=this.clock
   const dateChanged=goal.days!==next.days||goal.solarDay!==next.solarDay
   // Manual winter → warm season: clear roofs as the leaves change.
   // Keep a short meltwater tail. Live and in-season thaws remain slower.
   const skipWinter=mode==='preset'&&dateChanged&&next.season!==0&&thaw>0&&!next.snow
   const yearStart=env.days===next.days?env.solarDay:1+(env.solarDay-1)*next.days/env.days
   for(const field of fields){
     const water=field==='wet'||field==='puddles'
     const melt=water&&goal.snow!==next.snow&&(thaw||tracks.get(field)?.water)
     const calendar=field==='solarDay'&&goal.days!==next.days
     if(goal[field]===next[field]&&!melt&&!calendar)continue
     const start=calendar?yearStart:env[field]
     const track=transition(field,start,next,thaw,mode==='live'?1.8:skipWinter&&['snow','fall','wet','puddles'].includes(field)?.48:1)
     if(track)tracks.set(field,track)
     else tracks.delete(field)
   }
   if(next.minute!==goal.minute){
     const tick=shortest(next.minute-goal.minute,1440)
     const delta=shortest(next.minute-env.minute,1440)
     if(mode==='scrub'){
       // Sliders run along a line. A drag between the two ends goes
       // through noon even though the handles represent adjacent times.
       this.clock=next.minute===env.minute?null:{scrub:true}
     }else if(mode==='play'||mode==='live'&&Math.abs(tick)<1){
       // A clock can keep running during a preset fade. Transport the
       // entire path with it, including a wrap at Beijing midnight.
       if(this.clock?.path)this.clock.shift+=tick
       else this.clock=this.clock?.scrub&&Math.abs(delta)>1?timePath(env,next,delta):null
     }else this.clock=delta===0?null:timePath(env,next,delta)
   }
   // When changing both season and hour, keep the annual and daily orbits
   // in step. Otherwise a faster winter sunset can overtake a time change
   // and carry the sun below the horizon twice.
   if(dateChanged&&this.clock?.path&&this.clock===oldClock){
     const delta=shortest(next.minute-env.minute,1440)
     this.clock=delta===0?null:timePath(env,next,delta)
   }
   // Starting playback cancels a preset clock. Retarget its season from
   // the displayed frame, even if the clock was stopped before target().
   const orbit=this.clock?.path?this.clock:undefined
   for(const field of yearFields){
     const current=tracks.get(field)
     if(!current||current.clock===orbit)continue
     const track=transition(field,field==='solarDay'?yearStart:env[field],next,0,1)
     if(!track){tracks.delete(field);continue}
     if(orbit)track.clock=orbit
     tracks.set(field,track)
   }
   this.goal=next
   if(!this.moving)this.env=next
   return this.env
 }
 update(dt){
   if(!this.moving)return this.env
   const seconds=Number.isFinite(dt)?Math.max(0,dt):0
   const e={...this.goal}
   const clock=this.clock
   if(clock?.scrub){
     const delta=e.minute-this.env.minute
     const velocity=mix(204,1680,smooth(0,22,Math.abs(this.env.sun.alt)))
     const step=Math.min(Math.abs(delta)*-Math.expm1(-seconds/.057),seconds*velocity)
     if(Math.abs(delta)-step<.012)this.clock=null
     else e.minute=this.env.minute+Math.sign(delta)*step
   }else if(clock){
     clock.elapsed+=seconds
     if(clock.elapsed>=clock.duration){clock.progress=1;this.clock=null}
     else e.minute=alongPath(clock,clock.elapsed/clock.duration)
   }
   for(const [field,t] of this.tracks){
     t.elapsed+=seconds
     const u=t.clock?t.clock.progress:smooth(0,1,(t.elapsed-t.delay)/t.duration)
     if(u>=1){this.tracks.delete(field);continue}
     e[field]=t.start+t.delta*u
     if(t.water)e[field]=clamp(e[field]+4*t.water*u*(1-u))
     if(field==='solarDay')e[field]=1+wrap(e[field]-1,e.days)
   }
   e.puddles=Math.min(e.wet,e.puddles)
   this.env=this.moving?illuminate(e):this.goal
   return this.env
 }
}
