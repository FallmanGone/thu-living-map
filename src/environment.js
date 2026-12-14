// All displayed times are campus time. Use UTC getters after a fixed offset so client DST never leaks in.
export const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x))
export const mix=(a,b,t)=>a+(b-a)*t
export const smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const Beijing=28800000,rad=Math.PI/180
export const digits=n=>String(Math.floor(n)).padStart(2,'0')
export const hhmm=m=>digits(m/60)+':'+digits(m%60)
export const asBJ=(date=Date.now())=>{
 const d=new Date(+date+Beijing)
 return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate(),minute:d.getUTCHours()*60+d.getUTCMinutes()+(d.getUTCSeconds()+d.getUTCMilliseconds()*.001)/60}
}
const yearLength=year=>(Date.UTC(year+1,0,1)-Date.UTC(year,0,1))/86400000
const ordinal=(year,month,day)=>1+(Date.UTC(year,month-1,day)-Date.UTC(year,0,1))/86400000
export function sunVector(year,month,day,minute){
 return sunAt(ordinal(year,month,day),minute,yearLength(year))
}
// Fractional year, equation of time and declination, using the NOAA approximation.
// A fractional day is useful when the viewer changes the season. Always
// evaluate the orbit at the displayed time, even in the middle of a fade.
export function sunAt(n,minute,days){
 const g=2*Math.PI/days*(n-1+(minute-720)/1440)
 const c=Math.cos,s=Math.sin
 const e=229.18*(.000075+.001868*c(g)-.032077*s(g)-.014615*c(2*g)-.040849*s(2*g))
 const d=.006918-.399912*c(g)+.070257*s(g)-.006758*c(2*g)+.000907*s(2*g)-.002697*c(3*g)+.00148*s(3*g)
 const lat=40.0025*rad,h=(minute+e+4*116.32043-480-720)*rad*.25
 const x=-c(d)*s(h),y=s(lat)*s(d)+c(lat)*c(d)*c(h),z=s(lat)*c(d)*c(h)-c(lat)*s(d)
 // hour: solar hour angle in radians (0 at solar noon); dec: declination.
 return {x,y,z,n,alt:Math.asin(y)/rad,hour:h,dec:d}
}
export const weatherNames={sun:'晴',cloud:'多云',overcast:'阴',rain:'雨',snow:'落雪',powder:'雪霁',fog:'雾',storm:'雷雨'}
export const months={spring:4,summer:7,autumn:10,winter:1}
export const seasonNames=['冬','春','夏','秋']
const seas=(n)=>n<67||n>=331?0:n<146?1:n<249?2:3
export const seasonAt=(year,month,day)=>seas(ordinal(year,month,day))
const skies={
 sun:{clouds:.06},cloud:{clouds:.49},overcast:{clouds:.88},fog:{clouds:.85,fog:.83},
 rain:{clouds:.94,rain:.64,fog:.28,wind:4},storm:{clouds:1,rain:1,fog:.28,wind:4,storm:1},
 snow:{clouds:.87,fall:1,snow:.89,fog:.35,wind:2.3},powder:{clouds:.194,snow:.912}
}
const finite=(x,fallback)=>Number.isFinite(x)?x:fallback

// The moon is a painted fill source, separate from the true solar vector
// returned to the clock. Let the direct beam die before rotating the shadow
// camera under the horizon. It never looks upwards through the ground.
const moon=[-.61,.748,.284]
const moonLength=Math.hypot(...moon)
function keyDirection(sun){
 const {x,y,z,alt}=sun
 const dusk=1-smooth(-6,-1.25,alt)
 const up=Math.max(.059,y),size=Math.hypot(x,up,z)
 const v=[mix(x/size,moon[0]/moonLength,dusk),mix(up/size,moon[1]/moonLength,dusk),mix(z/size,moon[2]/moonLength,dusk)]
 const length=Math.hypot(...v)
 return v.map(s=>s/length)
}

// Called both for an instantaneous observation and for each in-between
// frame. Only independent quantities are interpolated by Climate.
export function illuminate(e){
 const {minute,solarDay,days,clouds,snow,rain}=e
 const sun=sunAt(solarDay,minute,days)
 const {alt}=sun
 const daylight=smooth(-7,5,alt),twilight=smooth(-12,-1,alt)*(1-smooth(1,18,alt)),warm=1-smooth(1,29,alt)
 const sunStrength=(1-smooth(.22,.96,clouds))*smooth(-.8,4,alt)
 const icy=smooth(.4,1,snow),rainLight=clamp(rain*1.6),wash=smooth(.17,.92,clouds)
 const lights=Math.max(1-smooth(-.72,9.417,alt),icy*.268,rainLight*(.343+.093*rain),wash*(1-smooth(6,29,alt))*.387)
 const occupancy=1-.722*(1-smooth(214,357,Math.min(minute,1440-minute+122)))
 const diurnal=.5+.5*Math.cos((minute-850)*Math.PI/720)
 return {...e,sun,sunStrength,lightDir:keyDirection(sun),daylight,warm,twilight,lights,occupancy,windows:lights*occupancy,diurnal}
}
export function environment(state={},time=Date.now(),obs){
 const now=asBJ(time)
 const {year}=now,month=state.month||now.month,day=state.month?state.day||16:now.day
 const minute=finite(state.minute,now.minute)
 const n=ordinal(year,month,day),days=yearLength(year)
 const live=!state.weather&&obs
 const key=state.weather||obs?.weather,weather=Object.hasOwn(skies,key)?key:'sun'
 const sky=skies[weather]
 const over=state.climate||{}
 const level=(name,fallback)=>clamp(finite(over[name],fallback))
 const cloud=live?finite(obs.cloud,sky.clouds):sky.clouds
 const cloudFloor=sky.rain||sky.fall ? .82 : sky.fog ? .65 : 0
 const clouds=level('clouds',Math.max(cloudFloor,cloud))
 const precipitation=live?Math.max(0,finite(obs.rain,0)):0
 const depth=live?Math.max(0,finite(obs.snowDepth,0)):0
 const rain=level('rain',sky.rain&&live?clamp((precipitation||.5)/4+.23,.18,1):sky.rain||0)
 const fall=level('fall',sky.fall&&live ? .37+Math.max(0,finite(obs.rain,.68))*.31 : sky.fall||0)
 const snow=level('snow',live?(sky.fall?depth*40+.38:depth*36):sky.snow||0)
 const aerosol=level('aerosol',live&&recentAir(obs.airTime)?smooth(27,176,finite(obs.aqi,0)):0)
 const haze=live?clamp((14500-finite(obs.visibility,17500))/16500,0,.56):0
 const fog=level('fog',Math.max(sky.fog||0,haze))
 const wet=level('wet',rain),puddles=Math.min(wet,level('puddles',wet))
 const storm=level('storm',sky.storm||0)
 const heavy=!!(sky.fall&&live&&clouds>.78)
 const dense=level('dense',live&&sky.fall?smooth(.72,.82,clouds):0)
 const wind=clamp(finite(over.wind,live?finite(obs.wind,1):sky.wind||1.5),0,15)
 const windAngle=finite(over.windAngle,(live?finite(obs.direction,0):300)*rad)
 const leaves=smooth(71,121,n)*(1-smooth(293,339,n))
 const autumn=smooth(243,305,n)*(1-smooth(325,363,n))
 const bloom=smooth(69,90,n)*(1-smooth(104,132,n))
 const winter=1-smooth(59,117,n)*(1-smooth(307,347,n))
 const lotus=smooth(103,163,n)*(1-smooth(251,311,n))
 const hatch=smooth(83,102,n)*(1-smooth(201,220,n))
 // Existing miniature stadium programme. Interpolate the individual
 // venues directly when moving between dates, without racing through
 // months of weekday schedules during a short seasonal transition.
 const match=offset=>Number((day+month*2+offset)%7>=2)
 const week=new Date(Date.UTC(year,month-1,day)).getUTCDay()
 const weekend=+(week===0||week===6)
 const vacation=+(month===1&&day>=18||month===2&&day<=21||month===7&&day>=4||month===8&&day<30||month===10&&day<8)
 return illuminate({minute,year,month,day,weekend,vacation,solarDay:n,days,season:seas(n),lotus,hatch,leaves,autumn,winter,bloom,
   fieldWest:match(0),fieldEast:match(1),fieldDorm:match(3),
   weather,clouds,fog,aerosol,rain,wet,puddles,fall,snow,heavy,dense,storm,wind,windAngle})
}
const NMC='https://www.nmc.cn/rest/'
const METEO='https://api.open-meteo.com/v1/forecast?latitude=40.0025&longitude=116.3204&current=temperature_2m,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,precipitation,visibility,snow_depth&wind_speed_unit=ms&timezone=Asia%2FShanghai'
async function getJSON(url,timeout=13000){
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),timeout)
 try{
  const res=await fetch(url,{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer'})
  if(!res.ok)throw Error('weather '+res.status)
  return await res.json()
 }finally{clearTimeout(timer)}
}
const timestamp=s=>Date.parse(s.replace(' ','T')+'+08:00')
const recent=ts=>Number.isFinite(ts)&&ts<=Date.now()+15*60000&&ts>Date.now()-105*60000
const recentAir=t=>Number.isFinite(t)&&t<=Date.now()+15*60000&&t>Date.now()-182*60000
let currentCode='',cityCode='',lastAir
async function cityAir(){
 if(recentAir(lastAir?.airTime)&&Date.now()-lastAir.airTime<3500000)return lastAir
 const v=await getJSON(NMC+'aqi/'+encodeURIComponent(cityCode||currentCode),5400)
 const airTime=timestamp(v.forecasttime),aqi=Number(v.aqi)
 if(!recentAir(airTime)||!Number.isFinite(aqi)||aqi<1||aqi>500)throw Error('Air bulletin unavailable')
 return lastAir={aqi,airTime}
}
async function station(){
 if(!currentCode){
  const a=await getJSON(NMC+'province/ABJ',7500)
  cityCode=a.find(p=>p.city==='北京')?.code
  currentCode=a.find(p=>p.city==='海淀')?.code
 }
 if(!currentCode)throw Error('Missing station')
 const [r,aq]=await Promise.all([getJSON(NMC+'real/'+encodeURIComponent(currentCode)),cityAir().catch(()=>recentAir(lastAir?.airTime)?lastAir:null)])
 const w=r.weather,ts=timestamp(r.publish_time)
 if(r.station.city!=='海淀'||!recent(ts)||!Number.isFinite(w.temperature)||Math.abs(w.temperature)>65){currentCode='';throw Error('Invalid observation')}
 const info=w.info||''
 let weather=/雪/.test(info)?'snow':/雷/.test(info)?'storm':/雨/.test(info)?'rain':/[雾霾]/.test(info)?'fog':/阴/.test(info)?'overcast':/云/.test(info)?'cloud':/晴/.test(info)?'sun':null
 const rain=Number.isFinite(w.rain)&&w.rain>=0&&w.rain<500?w.rain:null
 if(!weather&&rain>0)weather=w.temperature<1?'snow':'rain'
 return {...aq,station:true,time:ts,temp:w.temperature,humidity:w.humidity,rain,weather,wind:r.wind.speed<60?r.wind.speed:null,direction:r.wind.degree<=360?r.wind.degree:null}
}
async function grid(){
 const r=await getJSON(METEO),c=r.current,code=c.weather_code,ts=timestamp(c.time)
 if(!recent(ts)||!Number.isFinite(c.temperature_2m)||Math.abs(c.temperature_2m)>70||!Number.isInteger(code)||code<0||code>99)throw Error('Invalid current')
 const weather=code>=95?'storm':code>=85||(code>=71&&code<=77)?'snow':code>=51?'rain':code>=45?'fog':code>=3?'overcast':code>=1?'cloud':'sun'
 return {grid:true,time:ts,gridTime:ts,temp:c.temperature_2m,humidity:c.relative_humidity_2m,rain:c.precipitation,weather,cloud:Number.isFinite(c.cloud_cover)?clamp(c.cloud_cover/100):null,wind:c.wind_speed_10m,direction:c.wind_direction_10m,visibility:c.visibility,snowDepth:c.snow_depth}
}
export function combine(st,gr){
 if(!st)return gr
 const weather=st.weather||gr?.weather||'sun'
 const out={...gr,...st,weather,estimate:!st.weather&&!gr,viaGrid:!st.weather&&!!gr}
 for(const k of ['wind','direction','rain'])out[k]=st[k]??gr?.[k]??0
 if(st.weather&&st.weather!==gr?.weather)out.cloud=undefined
 return out
}
// The last combined bulletin is more informative than an old forecast
// alone. Reusing just the grid on a failed poll can turn observed rain
// into a dry sky or clear the air reading on a network dropout.
export function chooseReport(station,grid,spare,previous){
 const retained=previous&&recent(previous.time)&&(!previous.grid||recent(previous.gridTime))?previous:null
 const fallback=!grid&&recent(spare?.time)?spare:null
 let next=combine(station,grid||(station?fallback:null))
 if(!grid&&!station?.weather&&retained&&!retained.estimate)return [retained,true]
 if(station&&fallback)next.cachedGrid=true
 if(retained&&!retained.estimate&&(!next||next.estimate))return [retained,true]
 if(!next)return retained?[retained,true]:fallback?[fallback,true]:[null,false]
 if(!recentAir(next.airTime)&&recentAir(previous?.airTime)){
   next={...next,aqi:previous.aqi,airTime:previous.airTime}
 }
 return [next,false]
}
export function watchWeather(callback){
 let timer,obs=null,busy=false,last=0,incomplete=0,lastGrid=null
 try{obs=globalThis.__LAUNCH__?.conditions??JSON.parse(localStorage.getItem('qinghua.observation.1'))}catch{}
 if(obs&&recent(obs.time)&&(!obs.grid||recent(obs.gridTime)))callback(obs,true)
 else obs=null
 async function update(){
   if(busy)return
   clearTimeout(timer)
   if(document.hidden){timer=setTimeout(update,90000);return}
   busy=true;last=Date.now()
   const [st,gr]=await Promise.all([station().catch(()=>null),grid().catch(()=>null)])
   if(gr)lastGrid=gr
   const [next,cached]=chooseReport(st,gr,lastGrid,obs)
   if(gr&&st)incomplete=0
   else incomplete++
   obs=next
   if(next&&!cached){
     try{localStorage.setItem('qinghua.observation.1',JSON.stringify(obs))}catch{}
   }
   busy=false
   callback(obs,cached)
   // A browser may be busy compiling the first large WebGL programme.
   // Retry an incomplete station or model response promptly; never poll
   // the public endpoints on the rendering clock.
   const wait=gr&&st?600000:incomplete===1?12500:incomplete===2?74000:!next||next.estimate?192000:540000
   timer=setTimeout(update,wait)
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-last>(obs&&!obs.estimate?600000:66000))update()})
 update()
 return update
}

