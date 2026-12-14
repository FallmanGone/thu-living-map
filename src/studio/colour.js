import * as T from 'three'
import {timetable} from './night.js'
import {clamp,mix,smooth} from '../environment.js'
import {mood,row,rowPower} from './mood.js'
export const vector=c=>new T.Vector3((c>>16)/255,((c>>8)&255)/255,(c&255)/255)
// Paint the underside, the skylight, direct key, the far colour and the reflected sky
// separately. A low sun can light a few high faces while the valley is already cool.
// The rows themselves live in mood.js: one table for the morning side of the
// sky and one for the evening side, blended by the sun's hour angle.
export function setting(env,v,u){
 const {sun,leaves,autumn,winter,bloom,fog,rain,snow,clouds}=env
 const z=clamp(sun.alt,-18,80),m=mood(env)
 const c=k=>row(z,m.ev,k,new T.Vector3())
 // Night shading completes near the end of nautical twilight, so the
 // half hour after sunset is a blue hour rather than the middle of the night.
 const night=1-smooth(-9.5,.9,z),low=m.low
 const moon=1-smooth(-7,-1,z)
 const wash=smooth(.17,.92,clouds)
 const icy=smooth(.4,1,snow)
 const thin=1-smooth(18,72,v.scale)
 const winterLight=snow*(1-rain),rainLight=clamp(rain*1.6)
 const teal=clamp(.198+.337*thin+.226*rainLight-.124*icy)
 // The teal night grade waits for real darkness; the blue hour keeps its violet.
 const nightTeal=night*teal*(.4+.6*(1-smooth(-12,-6.5,z)))
 let dark=c(1).lerp(vector(0x001c31),nightTeal)
 let sky=c(2).lerp(vector(0x066877),nightTeal)
 let key=c(3).lerp(vector(0x93dbfc),moon*teal*.928)
 let veil=c(4).lerp(vector(0x055289),nightTeal)
 let dome=c(5).lerp(vector(0x2c88a9),nightTeal)
 let power=rowPower(z,m.ev)
 const over=vector(0xc4d1e2).lerp(vector(0x95a3c6),rainLight).lerp(vector(0xc6d2ec),winterLight)
 const grey=wash*clamp(1.-night)*(1-.82*icy)
 sky.lerp(over,grey*.929)
 dark.lerp(vector(0x444963),grey*.67)
 veil.lerp(vector(0xc4cddd).lerp(vector(0x738cb6),rainLight),grey*.927)
 dome.lerp(over,grey*.776)
 dark.lerp(vector(0x15263a),icy*(1-night)*.76)
 sky.lerp(vector(0x5c77a9),icy*(1.-night)*.86)
 key.lerp(vector(0xffd6a4),icy*(1-night))
 // Cool sky leaking through a rain cloud keeps the roof ridges legible.
 key.lerp(vector(0xb0d9ff),rainLight*(1.-night)*.903)
 sky.lerp(vector(0x859fc4),rainLight*(1-night)*.527)
 dark.lerp(vector(0x132541),rainLight*(1-night)*.52)
 // Bare winter wood keeps the ochre of its surroundings but no longer
 // casts orange into the sky. The sky cools first. Direct light on the
 // limestone ribs still reads as late sunshine even on a very short day.
 const dry=winter*(1-.952*leaves)*(1-icy)
 let russet=autumn*env.daylight*(1-.75*wash)*(1-dry)
 sky.lerp(vector(0xaf8780),russet*.35)
 veil.lerp(vector(0xda996e),russet*.593)
 key.lerp(vector(0xffbd65),russet*.538)
 const clear=dry*(1.-night)*(1.-.818*low)*(1.-.59*rainLight)*(1.-.55*m.mist)
 sky.lerp(vector(0x749cda),clear*(.5-.22*wash))
 dark.lerp(vector(0x1d2d53),clear*.48)
 key.lerp(vector(0xffdfab),clear*.3)
 veil.lerp(vector(0xacc2dd),clear*.5)
 dome.lerp(vector(0x8ebdeb),clear*.6)
 // A low winter sun stays golden and raking all day; a June noon is white.
 key.lerp(vector(0xffcd8a),m.winterGold*.4)
 key.lerp(vector(0xfff8f0),m.summerWhite*.5)
 // Solar midnight is quieter and darker than ten in the evening.
 const hush=1-.2*m.deep
 dark.multiplyScalar(hush);sky.multiplyScalar(hush);dome.multiplyScalar(hush);veil.multiplyScalar(1-.14*m.deep)
 power*=1.-wash*mix(.937,.477,moon)
 const flurry=env.fall||0
 // Accumulation and precipitation feed separate knobs. Snow lying in clear
 // sunlight should keep its shadows; fresh snow under cloud scatters the key.
 power+=rainLight*(1-night)*(.252-.139*rain)
 const scatter=mix(mix(.772,.483,smooth(0,.8,flurry)),.112,env.dense)
 power+=winterLight*(1.-night)*wash*scatter*(1.-smooth(.89,1,clouds)*.682)
 // The sky stays luminous after the disc has set. With no direct beam
 // on the ground, the softly lit moon can take over from another angle.
 const direct=smooth(-1.25,.63,z)+1-smooth(-7,-2.85,z)
 const beam=key.multiplyScalar(power*direct)
 const dir=u.sun.value.fromArray(env.lightDir)
 const weatherHaze=clamp(fog*.784+rain*.39+snow*.29)
 const flare=clamp((1.-wash)*(.72+.28*m.ev)*Math.pow(Math.max(0,-Math.sin(v.angle)*dir.x-Math.cos(v.angle)*dir.z),2)*smooth(-3.,.54,z)*(1-smooth(2.,7.,z)))
 u.wind.value.set(-Math.sin(env.windAngle||0),Math.cos(env.windAngle||0))
 u.ink.value.copy(dark);u.sky.value.copy(sky);u.beam.value.copy(beam)
 u.veil.value.copy(veil);u.dome.value.copy(dome)
 // The first lamps come on as the streets enter shade. Reading rooms and
 // occupied hallways last longer than the main teaching areas at late hours.
 const routine=timetable(env)
 u.closing.value.fromArray(routine,0);u.staying.value.fromArray(routine,4)
 // Morning haze follows the sun, not the clock: it burns off as it climbs.
 const dawn=m.mist
 const after=Math.max(0,env.wet-rain)*(1.-snow)
 u.distanceAir.value.set(env.aerosol||0,dawn,after,1-smooth(72,663,v.scale))
 u.time.value.set(night,low,env.lights,env.occupancy)
 u.weather.value.set(rain,snow,fog,clouds)
 u.climate.value.set(env.wet,env.puddles,flurry,env.storm)
 u.fieldLights.value.set(env.fieldWest,env.fieldEast,env.fieldDorm)
 u.season.value.set(leaves,autumn*(1-.918*dry),winter,bloom)
 u.air.value.set(weatherHaze,flare,env.lotus,env.wind)
 u.hatch.value=env.hatch
 u.campus.value.set(v.x,v.z,v.scale,v.y||0)
 u.space.value.set(env.month,env.day,env.minute,z)
 u.mood.value.set(m.ev,m.mist,m.low,m.deep)
 u.toneLo.value.fromArray(m.tone,0);u.toneHi.value.fromArray(m.tone,4)
}

