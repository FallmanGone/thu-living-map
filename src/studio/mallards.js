import * as T from 'three'
import {smooth} from '../environment.js'
const {sin,cos,abs,PI,atan2}=Math
const drake=0x205649,buff=0xb68a56,ink=0x342e31,flax=0xf7edd2,egg=0xe7a927
// A small displacement hull, narrower at the stern. The folded wing and the
// speculum sit on the side, just above the waterline.
export function model(g,bird){
 if(bird.mandarin)return mandarin(g,bird)
 const {set,ball,profile,band,rings,tube}=g
 const chick=bird.down,hen=bird.hen
 const dark=chick?0x815630:hen?0x66402e:ink
 const wing=chick?0xce8632:hen?0xb07843:0x9e9183
 const head=chick?0xf7c047:hen?0xc59768:drake
 const bill=chick?0xbd6720:hen?0xb76324:egg
 set(0)
 profile([[-.017,.086,.26,-.025],[.027,.162,.369,-.042,.826],
     [.119,.184,.398,-.023],[.21,.148,.323,.012],[.266,.103,.195,.095],[.28,0,0,.099]],chick?0xf3b345:hen?buff:0xcebeab,14)
 if(!chick){
    ball([0,.131,.22],.153,.138,.17,hen?0xae773f:0x8c442c,11)
    for(const s of [-1,1]){
       ball([s*.143,.173,-.058],.065,.101,.255,wing,10,5)
       ball([s*.175,.187,-.141],.032,.052,.136,dark,9,4)
       ball([s*.192,.194,-.128],.025,.032,.124,0x465398,9,4)
       if(!g.light){
          for(let j=0;j<5;j++){
             const z=-.072+.046*j,y=.153+.018*sin(j*1.231)
             const u=s*(.212-.004*j)
             tube([u,y,z],[u,y+.043,z-.023],.008,hen?0xf0c581:flax,4)
          }
          tube([s*.187,.204,-.245],[s*.186,.16,-.254],.009,flax,5)
       }
    }
 }
 for(let i=-1;i<=1;i++){
    const x=i*.051
    tube([x,.168,-.217],[x*1.31,.232-abs(x)*.635,-.478+abs(x)],.063,dark,6,.014)
 }
 set(2)
 profile([[-.164,.088,.087,0,.826],[-.051,.089,.091],[.033,.138,.134,.022],[.11,.116,.111,.008],[.159,.058,.071],[.173,0,0]],head,13)
 if(!hen&&!chick)profile([[-.098,.094,.098],[-.074,.094,.097]],flax)
 if(hen||chick)ball([0,.129,-.014],.106,.051,.108,dark)
 const dz=chick?.069:.097
 ball([0,-.01,.165],.073,.031,dz,bill,10,4)
 ball([0,-.002,.166+dz*.849],.033,.012,.022,dark,7,3)
 for(const s of [-1,1]){
   if(hen||chick)tube([s*.081,.043,-.091],[s*.12,.045,.09],.024,dark,5)
   ball([s*.122,.057,.073],.021,.022,.019,0x201610,8,4)
   if(!g.light)ball([s*.137,.069,.078],.007,.007,.007,flax,6,3)
 }
}
// Mandarin ducks: the drake's orange sails stand up off the back, a broad
// white brow sweeps into the crest, and the bill is red. The hen is grey
// brown with a white spectacle. Seen from above the sails and the brow are
// what read at map scale, so they are slightly generous.
function mandarin(g,bird){
 const {set,ball,profile,tube}=g
 const hen=bird.hen
 const flank=hen?0x8c8277:0xd69a58,breast=hen?0x7a6f66:0x5b2b45,back=hen?0x6c6259:0x3d3a2b
 set(0)
 profile([[-.017,.086,.26,-.025],[.027,.162,.369,-.042,.826],
     [.119,.184,.398,-.023],[.21,.148,.323,.012],[.266,.103,.195,.095],[.28,0,0,.099]],flank,14)
 ball([0,.131,.22],.15,.136,.16,breast,11)
 ball([0,.2,-.04],.1,.05,.2,back,10,5)
 for(const s of [-1,1]){
    ball([s*.143,.173,-.058],.065,.101,.255,back,10,5)
    if(!hen){
       ball([s*.084,.275,-.085],.016,.095,.085,0xe5782a,9,5)
       ball([s*.084,.33,-.1],.012,.03,.05,0xf0a050,7,4)
       if(!g.light){
          ball([s*.162,.185,.15],.012,.07,.018,0xf4efe4,6,3)
          ball([s*.168,.18,.12],.01,.066,.014,0x1e1a1c,6,3)
       }
    }else if(!g.light){
       for(let j=0;j<4;j++)ball([s*.195,.16-.01*j,.09-.055*j],.012,.014,.018,0xe8dcc4,5,3)
    }
 }
 for(let i=-1;i<=1;i++){
    const x=i*.051
    tube([x,.168,-.217],[x*1.31,.232-abs(x)*.635,-.478+abs(x)],.06,hen?0x5e554d:0x2e2b2a,6,.014)
 }
 set(2)
 profile([[-.164,.088,.087,0,.826],[-.051,.089,.091],[.033,.138,.134,.022],[.11,.116,.111,.008],[.159,.058,.071],[.173,0,0]],hen?0x7d7871:0x2f4640,13)
 if(!hen){
    ball([0,.1,-.15],.07,.075,.13,0x6b3a2a,10,5)
    for(const s of [-1,1]){
       ball([s*.112,.082,-.03],.032,.03,.12,0xf6f1e6,9,4)
       ball([s*.1,-.035,-.01],.05,.065,.075,0xea7f35,9,4)
    }
 }else for(const s of [-1,1])ball([s*.125,.06,.03],.014,.02,.07,0xf3ede0,8,3)
 ball([0,-.01,.165],.06,.028,.085,hen?0x9a8a84:0xc8323a,10,4)
 ball([0,-.002,.24],.026,.011,.018,hen?0x5d524f:0xf2d9b8,7,3)
 for(const s of [-1,1])ball([s*.122,.057,.073],.021,.022,.019,0x201610,8,4)
}
export function pose(bones,d,q,t){
 const [,,,a]=q.pose
 const drift=t+d.seed
 const scale=d.scale
 const bow=.019*sin(3.3*drift)
 // Dabbling: the bird tips forward until only the tail and feet show.
 const dive=q.dive||0
 const hull=bones[0].makeRotationFromEuler(new T.Euler(bow+1.45*dive,-a,.029*sin(2.74*drift),'YXZ'))
 hull.scale(new T.Vector3(scale,scale,scale))
 hull.setPosition(0,.008+.009*sin(drift*3.12)-.07*dive,0)
 const peck=smooth(.88,.991,cos(drift*.379))
 const nod=.125+.166*sin(2.941*drift)+1.148*peck
 bones[2].makeRotationFromEuler(new T.Euler(nod,.417*cos(.889*drift),0,'YXZ'))
 bones[2].setPosition(0,.36-.204*peck+.021*sin(drift*2.19),.241+.106*peck)
 bones[2].premultiply(hull)
}
// Passages left open between pads (and two straight reaches of the brook).
// A family loops at a steady pace; pairs and small flocks travel, rest near
// the edge, turn about and dabble. Each figure is a closed-form function of
// the clock, so stills and exports agree. Birds leave as the first ice appears.
const BROOK=-1.42+.048
const passages={
 lotusSouth:[-577.47,40.433,7.58,.997,2.916],
 lotus:[-597.34,142.846,4.31,.867,1.497],
 shuimu:[-269.176,-45.572,6.61,1.296,-.069],
 lotusNorth:[-535,162.5,14,3,0],
 lotusEast:[-520,32.5,12,2.5,0],
 shuimuWest:[-336,-60.5,9,2,.08],
 brookWest:[-273,-120.1,27,1.6,-.0914,BROOK],
 brookAuditorium:[-177,-128,26,1.5,-.076,BROOK]
}
function loop([x,z,r,s,a,y=.048]){
 const straight=2*(r-s),bend=PI*s,L=2*(straight+bend)
 function at(d,side){
    d=((d+.5*bend)%L+L)%L
    const sign=d>=L*.5?-1:1
    if(sign<0)d-=L*.5
    const lane=s+side
    const h=(d<bend?straight*.5+lane*sin(d/s):straight*.5-(d-bend))*sign
    const q=(d<bend?-lane*cos(d/s):lane)*sign
    return [x+h*cos(a)-q*sin(a),z+h*sin(a)+q*cos(a)]
 }
 return {at,L,x,z,y}
}
// Travel with rests: move for most of each period, ease to a stop, wait.
function travel(t,period,share){
 const n=Math.floor(t/period),f=t/period-n
 return period*share*(n+smooth(0,share,f))
}
export function swim(u,t,span){
 const f=u.focus.value,wet=u.weather.value.x,m=u.space.value.z
 const daylight=smooth(317,399,m)*(1-smooth(1143,1291,m))
 const activity=(1.-smooth(.129,.598,u.weather.value.y+.71*u.season.value.z))*(1-smooth(.673,1,wet))*daylight
 if(activity<.002)return []
 const near=p=>abs(p[0]-f.x)<=span*3.13+14&&abs(p[1]-f.z)<=span*3.13+14
 const out=[]
 const family=[
    [passages.lotusSouth,.031,2.431],
    [passages.lotus,.047,-.432],
    [passages.shuimu,.036,.44]
 ]
 for(const [g,speed,p] of family){
    if(!near(g))continue
    const {at,L,y}=loop(g)
    const count=u.hatch.value>0?4:2
    const progress=L*(speed*t+p)/(2*PI)+.096*sin(1.13*t+p)
    for(let j=0;j<count;j++){
       const phase=progress-[0,1.58,2.78,3.6][j]+.057*sin(t*.737+j)
       const side=[.118,-.08,.132,-.112][j]+.048*cos(j+phase*1.431)
       const [X,Z]=at(phase,side)
       const [x1,z1]=at(phase+.027,side)
       const alpha=activity*(j<2?1:u.hatch.value)
       out.push({uid:910+j,role:'swim',pose:[X,y,Z,atan2(X-x1,z1-Z),0],alpha,rank:Math.hypot(X-f.x,Z-f.z),pace:speed*t,wake:1,dive:0})
    }
 }
 // Mandarin pairs keep close, side by side; mallard trios string out.
 const parties=[
    {uid:914,size:2,where:passages.lotusNorth,pace:.22,period:61,share:.62,p:9.3,gap:[0,-.32],lane:[.34,-.3]},
    {uid:914,size:2,where:passages.shuimuWest,pace:.2,period:73,share:.58,p:21.7,gap:[0,-.3],lane:[-.3,.36]},
    {uid:914,size:2,where:passages.brookAuditorium,pace:.24,period:67,share:.66,p:4.1,gap:[0,-.34],lane:[.36,-.28]},
    {uid:916,size:3,where:passages.brookWest,pace:.3,period:83,share:.7,p:13.2,gap:[0,-.95,-1.8],lane:[.05,-.25,.22]},
    {uid:916,size:3,where:passages.lotusEast,pace:.27,period:71,share:.64,p:2.6,gap:[0,-.9,-1.7],lane:[-.06,.22,-.2]}
 ]
 for(const o of parties){
    if(!near(o.where))continue
    const {at,L,y}=loop(o.where)
    const T0=t+o.p*7
    const moved=o.pace*travel(T0,o.period,o.share)
    // 0 while travelling, 1 at rest; used for the wake, the drift to the edge and dabbling.
    const f0=T0/o.period-Math.floor(T0/o.period)
    const rest=smooth(o.share-.02,o.share+.08,f0)*(1-smooth(.96,1,f0))
    const go=1-smooth(o.share-.12,o.share,f0)
    for(let j=0;j<o.size;j++){
       const wander=.05*sin(t*.61+j*2.3+o.p)
       const along=moved+o.gap[j]+wander+(j?.18*sin(t*.23+j):0)*rest
       const side=o.lane[j]+.55*rest*Math.sign(o.lane[j]||1)+.04*cos(t*.37+j)
       const [X,Z]=at(along,side)
       const [x1,z1]=at(along+.03,side)
       const turn=rest*(.9*sin(t*.21+j*1.7+o.p)+.3*sin(t*.53+j))
       // A short upend now and then while resting, never by both at once.
       const cycle=17+5*j+o.p%5,c=(t+o.p*3+j*7.7)/cycle,k=c-Math.floor(c)
       const dive=rest*smooth(0,.05,k)*(1-smooth(.14,.19,k))*(j===0&&o.size===2?0:1)
       out.push({uid:o.uid+j,role:'swim',pose:[X,y,Z,atan2(X-x1,z1-Z)+turn,0],alpha:activity,
          rank:Math.hypot(X-f.x,Z-f.z),pace:o.pace*t,wake:go*(1-dive),dive})
    }
 }
 return out
}
