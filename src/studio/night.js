// Window schedules use Beijing time even on laptops in other time zones.
// The mix is a visual simulation, never live observation of an occupant.
import * as T from 'three'
import buildings from '../data/buildings.json'
import {boundary as border} from '../data/geo.json'
import entries from '../data/catalogue.json'
import {smooth} from '../environment.js'
const opened=(a,b,h)=>smooth(a-.34,a+.12,h)*(1-smooth(b-.35,b+.19,h))
export function timetable(e){
 const wk=e.weekend||0,breakTime=e.vacation||0
 const activity=(1-.58*breakTime)*(1-.301*wk),homes=(1-.587*breakTime)*(1-.109*wk)
 const h=e.minute/60
 const study=(.005+.081*opened(6.7,21.85,h)+.156*opened(6.96,18.27,h))*activity
 const office=(.003+.016*opened(6.56,22.42,h)+.016*opened(7,19.61,h)+.226*opened(7.92,17.99,h))*activity
 const stacks=(.004+.378*opened(7.55,22.36,h))*(1-.44*breakTime)*(1-.125*wk)
 const dorm=(.004+.411*(1-smooth(23.18,25.49,h<6?h+24:h))*smooth(14.49,18.2,h<6?h+24:h)
       +.142*opened(6.17,15.4,h)+.041*opened(13.96,22.93,h))*homes
 const family=(.005+.257*opened(5.9,22.15,h)+.057*opened(6.1,23.6,h))*(1-.06*wk)
 const cafe=(.005+.239*opened(5.2,19.91,h)+.058*opened(5.35,21.58,h))*activity
 const labs=(.011+.11*opened(6.33,22.31,h)+.102*opened(7.9,18,h))*activity
 const street=.406+.594*opened(5.03,24.67,h<4?h+24:h)+.045*opened(4.12,5.22,h)
 return [study,office,stacks,dorm,family,cafe,labs,street]
}

export function useOf(b){
 const title=b.name+' '+(entries[b.i]?.title||'')
 if([520,581,742,743,170,612].includes(b.i)||/图书馆|藏书|阅览/.test(title))return 2
 if([2,61,79,174,175].includes(b.i)||/餐厅|食堂|餐饮|餐馆/.test(title))return 5
 // The old dormitory and hotel names survive in search. Occupancy
 // should follow today's research and teaching use of these sites.
 if(b.i===377)return 6
 if(b.i===371)return 0
 if(b.type==='dormitory'||/紫荆学生|紫荆公寓|南区.*宿舍|学生宿舍|留学生/.test(title))return 3
 if(/家属|住宅|公寓|宿舍|旧居/.test(title)||['residential','apartments','hotel','bungalow'].includes(b.type))return 4
 if([57,169,355,578,645,646,647,651,168,350].includes(b.i)||/机关|行政|财务|主楼|工字厅/.test(title))return 1
 if(/实验|科研|研究|能源|化学|机械|工程|科学|重点|生物|医学|医院/.test(title))return 6
 return 0
}

// A two-metre cell under the wall carries the building use to the actual
// pane, the wall's projected bounce and the floor under the window. Expand
// each footprint slightly for recessed doors, bay windows and loggias.
export function addresses(){
 const n=1280
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=n
 const c=canvas.getContext('2d',{willReadFrequently:true})
 c.setTransform(.5,0,0,.5,n/2,n/2)
 c.lineWidth=8;c.lineJoin='round'
 for(const b of buildings){
    const k=useOf(b)
    const cs=Math.cos(b.a),sn=Math.sin(b.a)
    c.strokeStyle=c.fillStyle='rgb('+k*32+',0,0)'
    c.beginPath()
    for(const ring of b.rings){
       for(const [x,z] of ring)c.lineTo(b.x+cs*x-sn*z,b.z+cs*z+sn*x)
       c.closePath()
    }
    c.fill('evenodd');c.stroke()
 }
 // Mark the surrounding city as unoccupied, including partial walls that
 // predate the extended survey. Preserve a narrow threshold for gates.
 c.save()
 c.beginPath()
 c.rect(-1281,-1281,2562,2562)
 c.moveTo(...border[0][0])
 for(const [x,z] of border[0])c.lineTo(x,z)
 c.closePath()
 c.fillStyle='rgb(224,0,0)';c.fill('evenodd')
 c.restore()
 const pixels=c.getImageData(0,0,n,n).data,table=new Uint8Array(n*n)
 for(let i=0;i<table.length;i++)table[i]=Math.round(pixels[i*4]/32)
 canvas.width=canvas.height=1
 const t=new T.DataTexture(table,n,n,T.RedFormat)
 t.needsUpdate=true
 t.name='Campus uses'
 return t
}

// Glass on bespoke facades often consists of a coloured quad without room
// numbers. Pack a stable per-pane key in the least significant paint bits.
// This costs no additional per-vertex texture or attribute on the buildings.
const keyed=new WeakSet()
export function numberPanes(g){
 const {paint,position}=g.attributes
 if(!g.index||!paint||paint.itemSize!==4||!(paint.array instanceof Uint8Array)||keyed.has(g)||g.userData.bands)return
 keyed.add(g)
 const c=paint.array,p=position.array,id=g.index.array
 let key=-1,last=-1,corner=-1
 for(let t=0;t<id.length;t+=3){
    const j=id[t]
    if(c[j*4+3]!==4)continue
    if(j!==last||id[t+1]!==corner){
       const a=j*3,b=id[t+1]*3,q=id[t+2]*3
       const x=Math.round((p[a]+p[b]+p[q])*9),z=Math.round((p[a+2]+p[b+2]+p[q+2])*9)
       let h=Math.imul(x,0x9e3779b9)^Math.imul(z,0x5bd1e995)^Math.imul(Math.round(p[a+1]*4),0x36335)
       h=Math.imul(h^h>>>16,0x45d9f3b)
       key=(h^h>>>16)&255
       last=j;corner=id[t+2]
    }else last=-1
    for(let v=0;v<3;v++){
       const k=id[t+v]*4
       c[k]=(c[k]&248)|(key&7);c[k+1]=(c[k+1]&252)|((key>>3)&3);c[k+2]=(c[k+2]&248)|(key>>5)
    }
 }
}
export const reading=/*glsl*/`
uniform sampler2D campusUses;
uniform vec4 closing,staying;
float expectedLight(vec2 pos){
  if(max(abs(pos.x),abs(pos.y))>1243.)return 0.;
  float key=floor(textureLod(campusUses,pos/2560.+.5,0.).r*255.+.5);
  return key<.5?closing.x:key<1.5?closing.y:key<2.5?closing.z:key<3.5?closing.w:
         key<4.5?staying.x:key<5.5?staying.y:key<6.5?staying.z:0.;
}
float paneKey(vec3 c){
   vec3 low=mod(floor(c*255.+.5),vec3(8.,4.,8.));
   return (dot(low,vec3(1.,8.,32.))+.5)/256.;
}
float lampsOn(float chance,float key){
   // At low occupancy the two exposures (curtains and glass) used
   // to cancel out even the last occupied room during a vacation.
   float spread=.005+.016*smoothstep(.004,.086,chance);
   return smoothstep(key-spread,key+spread,chance)*smoothstep(.001,.008,chance);
}
float glassCode(float level){
   return level>.994?62.:level<.006?63.:65.+floor(level*63.+.5);
}
vec3 lampColour(float seed){
   float color=fract(seed*11.32);
   vec3 hue=mix(vec3(.954,.678,.421),vec3(.959,.858,.693),color);
   hue=mix(hue,vec3(.798,.868,.957),smoothstep(.923,.999,color)*.57);
   return hue*(.716+.283*fract(seed*35.94));
}
`

