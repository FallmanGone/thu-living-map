import {asBJ,seasonAt} from './environment.js'
// Picking a season explicitly leaves today's local surface conditions behind.
// A later deliberate choice of live weather, or snow in summer, still wins.
export function previewChange(state, data, obs){
 if(!data.month||Object.hasOwn(data,'weather'))return data
 const snow = state.weather==='snow'||state.weather==='powder'
 const warm = seasonAt(asBJ().year,data.month,data.day)!==0
 if(warm&&snow)return {...data,weather:'sun'}
 if(!state.weather&&warm){
   // Pin the sky as well. A late winter observation must not restore
   // today's 2 cm of snow after the visitor has chosen August.
   const sky=obs?.weather
   return {...data,weather:['fog','storm','rain','overcast','cloud','sun'].includes(sky)?sky:'sun'}
 }
 return data
}
