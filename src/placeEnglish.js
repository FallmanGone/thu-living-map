// English display names and concise field notes keyed by stable local
// feature IDs. A numeric note reuses the same account across a row of buildings.
import english from './placeEnglish.json'

export function placeName(id,small=false){
 const e=english[id]
 return (small&&e?.[1])||e?.[0]||'Campus landmark'
}
const route={
 578:'Shuimu Tsinghua',607:'Gongzi Gate',608:'Jinchun Pond',3001:'Marble Bridge',
 1213:'Moonlight Pavilion',645:'Main Plaza',418:'Student Services',415:'Zijing Halls',520:'Kaifeng Library'
}
export const tourLabel=id=>route[id]||placeName(id,true)
export function placeNote(q){
 const ref=english[q.id]?.[3]
 if(ref)return typeof ref==='number'?english[ref][3]:ref
 if(q.kind==='lake')return 'Follow the shoreline as the seasons change. After sunset, look for the lights reflected in the water.'
 if(q.kind==='field')return 'Zoom out to see the nearby playing fields and paths.'
 return 'This location appears on the campus base map.'
}
export function queries(id){
 const e=english[id]
 if(!e)return []
 const category=e[0].includes('Dining Hall')?['canteen','cafeteria','dining']:[]
 return [e[0],e[1],route[id],...(e[2]||'').split(','),...category].filter(Boolean)
}
