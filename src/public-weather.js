// Browser and public host share the same two campus grid points. Never
// forward a visitor's URL, coordinates, headers or location to a provider.
// Data: Open-Meteo + CAMS, CC BY 4.0. See 网站部署.md.
const campus='latitude=40.0025&longitude=116.3204'
const grid='https://api.open-meteo.com/v1/forecast?'+campus+
  '&current=temperature_2m,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,precipitation,visibility,snow_depth&wind_speed_unit=ms&timeformat=unixtime'
const air='https://air-quality-api.open-meteo.com/v1/air-quality?'+campus+'&current=us_aqi&timeformat=unixtime'
const minute=60000
const stampOK=(time,age,now)=>Number.isFinite(time)&&time>now-age*minute&&time<now+15*minute
const between=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max
const weather=['sun','cloud','overcast','rain','snow','fog','storm']
const storage='qinghua.meteo.1'

async function request(url,timeout){
  const control=new AbortController()
  const cancel=setTimeout(()=>control.abort(),timeout)
  try{
    const result=await fetch(url,{signal:control.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'})
    if(!result.ok||!result.headers.get('content-type')?.includes('application/json')){
      await result.body?.cancel()
      return null
    }
    return await result.json()
  }catch{return null}
  finally{clearTimeout(cancel)}
}

function parseGrid(report){
  const v=report?.current,code=v?.weather_code
  if(!Number.isSafeInteger(v?.time)||!Number.isInteger(code)||code<0||code>99)return null
  const time=v.time*1000
  return {time,weather:code>=95?'storm':code>=85||code>=71&&code<=77?'snow':code>=51?'rain':code>=45?'fog':code>=3?'overcast':code>=1?'cloud':'sun',
    temp:v.temperature_2m,humidity:v.relative_humidity_2m,cloud:between(v.cloud_cover,0,100)?v.cloud_cover/100:null,
    rain:v.precipitation,wind:v.wind_speed_10m,direction:v.wind_direction_10m,visibility:v.visibility,snowDepth:v.snow_depth}
}
function parseAir(report){
  const v=report?.current
  return Number.isSafeInteger(v?.time)?{airTime:v.time*1000,aqi:v.us_aqi}:null
}
function currentAir(v,now){
  return stampOK(v?.airTime,182,now)&&between(v.aqi,0,500)?
    {airSource:'cams',airTime:v.airTime,aqi:Math.round(v.aqi)}:null
}

// Only accepted fields cross the HTTP or localStorage boundary. Strip
// stale air independently, even when weather is still usable.
export function freshReport(v,now=Date.now()){
  if(!stampOK(v?.time,105,now)||!between(v.temp,-70,70)||!weather.includes(v.weather))return null
  const out={grid:true,time:v.time,gridTime:v.time,weather:v.weather,temp:v.temp}
  for(const [key,max] of Object.entries({humidity:100,cloud:1,rain:500,wind:100,direction:360,visibility:200000,snowDepth:20})){
    if(between(v[key],0,max))out[key]=v[key]
  }
  return Object.assign(out,currentAir(v,now))
}

export async function readCampusWeather(previous){
  const now=Date.now(),priorAir=currentAir(previous,now)
  const [gridData,airData]=await Promise.all([
    request(grid,9500),
    priorAir&&now-priorAir.airTime<60*minute?null:request(air,6200)
  ])
  const old=freshReport(previous)
  const next=freshReport(parseGrid(gridData))
  if(!next||old&&old.time>next.time)return {obs:old,cached:!!old}
  const a=currentAir(parseAir(airData),Date.now())
  const b=currentAir(previous,Date.now())
  return {obs:Object.assign(next,!a||b&&b.airTime>a.airTime?b:a),cached:false}
}

export function watchPublicWeather(callback){
  // Several desktop hosts expose files on virtual HTTP origins. Only
  // the published page opts in to the same-origin service explicitly.
  const site=document.documentElement.dataset.site==='public'&&['http:','https:'].includes(location.protocol)
  const delay=site?10*minute:20*minute
  let obs=null,timer,busy=false,first=true,last=0,retry=0
  try{obs=freshReport(JSON.parse(localStorage.getItem(storage)))}catch{}
  if(obs)callback(obs,true)
  async function update(){
    if(busy)return
    clearTimeout(timer)
    if(document.hidden){timer=setTimeout(update,90000);return}
    // Debounce the manual "Live" button. Reopening panels must not
    // generate a burst of requests from every copy of a wallpaper.
    if(!first&&Date.now()-last>=0&&Date.now()-last<minute){
      timer=setTimeout(update,Math.max(1000,retry-(Date.now()-last)))
      callback(freshReport(obs),true)
      return
    }
    first=false
    last=Date.now()
    busy=true
    let result=null
    try{
      result=site?await request('/api/weather',12500):await readCampusWeather(obs)
    }finally{
      const previous=freshReport(obs),fresh=freshReport(result?.obs)
      const use=!!fresh&&(!previous||fresh.time>=previous.time)
      obs=use?fresh:previous
      if(obs)try{localStorage.setItem(storage,JSON.stringify(obs))}catch{}
      retry=use&&!result.cached?delay:site?2*minute:5*minute
      busy=false
      timer=setTimeout(update,retry)
      callback(obs,!!obs&&(!use||!!result?.cached))
    }
  }
  const resume=()=>{
    if(!document.hidden&&(Date.now()-last>=retry||Date.now()<last))void update()
  }
  document.addEventListener('visibilitychange',resume)
  window.addEventListener('online',resume)
  void update()
  return update
}
