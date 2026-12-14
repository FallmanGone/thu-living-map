import {en} from './i18n.js'
import {queries,placeName} from './placeEnglish.js'
import {approach,anchor,walks} from './approaches.js'
import {alongTheWall} from './along.js'
import geo from './data/geo.json'
import {icon} from './icons.js'
import {clamp} from './environment.js'
export const stops=[
 [402,'大礼堂',-146.6,-80.87,50.4,-.412,9.38,.524],
 [187,'二校门',-147.73,209.51,18.87,-.333,3.95,.457],
 [458,'清华学堂',-92.2,69.19,37.26,-.922,7.17,.487],
 [578,'水木清华',-268.97,-33.74,24.7,2.897,2.88,.48],
 [607,'工字厅宫门',-263.44,57.08,25.7,.268,2.83,.481],
 [608,'近春园荷塘',-581.431,145.278,29.58,-1.228,2.42,.522],
 [3001,'白石拱桥',-577.26,40.4,22,1.743,2.593,.466],
 [212,'零零阁',-565.63,202.61,24.73,-3.041,13.924,.457],
 [1213,'荷塘月色亭',-508.32,63.15,22.14,-2.688,3.913,.529],
 [637,'1911 咖啡',-526.643,132.944,20.3,.311,2.53,.458],
 [743,'图书馆老馆',-89,-208,34.7,-.824,7,.522],
 [506,'西体育馆',-406,-232,99,1.3,5,.59],
 [385,'清华天文台',-600,-172,71,-.66,10,.56],
 [645,'主楼广场',545,170,227,-.337,16,.586],
 [76,'新清华学堂',239,143,124,-1.07,8,.56],
 [520,'文科图书馆',202,-133,93,-.72,8.13,.544],
 [657,'艺术博物馆',821,118,134,.764,10,.578],
 [426,'第六教学楼',319,1,142,.43,5,.72],
 [415,'紫荆公寓',125,-791,247,-.39,6,.74],
 [418,'学生服务中心',187,-776,107,.31,6,.81],
 [401,'观畴园',-307,-444,124,-.65,3,.64],
 [35,'西校门',-913,330,35,-1.38,2,.51],
 [582,'古月堂',-345.992,45.229,31.977,.071,2.615,.602],
 [729,'李兆基楼',298,665,143,-1.197398,15,.524],
 [730,'FIT 楼',476,674,108,.373398,10,.524],
 [4102,'清华科技园',400,1024,216,-.412,43,.524],
 [4101,'五道口站',1002,1104,143,-.412,10,.524]
]
// Smaller points use a close, individually framed view from search
// without adding a separate tour stop for every plaque and seat.
const frontDoors={
  1009:[-146,467,4.251,2.729593,.524,52],1010:[-147,445,4.729,-1.197398,.524,47],
  60:[-148,491,5.171,-.412,.524,62],64:[-114,373,6.004,.373398,.524,62],174:[-565,497,2.401,-1.982796,.524,48],

  497:[-485.587,-345.474,8.267,1.158796,.524,48.6],386:[-537,-372,8,.373398,.524,48.6],
  180:[-277.83,272.39,2.933,1.158796,.524,45],
  365:[563.86,718.24,2.86,.373398,.524,53.2],
  3004:[551.46,439.24,2.35,-.412,.524,49.66],
  369:[847.41,201.425,9.52,-1.197398,.524,94.651],
  444:[-1.6,-189.588,4.75,.63576,.659,49.6],511:[86.424,-215.03,4.286,.59803,.598,34.2],
  493:[57.35,-110.043,6.342,-.73874,.715,42.163],542:[26.531,-47.344,3,-.33978,.891,22],
  543:[34.616,-20.029,5,-.45778,.62,34],613:[64.363,-40.968,2,.43234,.661,19],611:[67.056,93.833,3.448,-2.48264,.783,29],
  58:[-167,155,4.6,1.403,.423,23.7],429:[-179,72,4.6,1.387,.423,24.6],
  742:[-181.615,-238.76,5.861,1.456738,.671,37],581:[-189.42,-315.803,7.8,2.836738,.615,53],
  447:[-86.546,-267.287,4.23,1.699738,.476,23],469:[9.906,-282.951,2.652,-1.249296,.585,20.89]
}
const details={
  1153:[13.8,-.234,1.19,.488,'日晷立在大草坪南端。绕到石座南面看“行胜于言”，西面还有“庚申级立”。'],
  1176:[14.65,1.372,1.81,.684,'在一教和二教之间的树下找这块石碑。碑正面刻着王静安先生纪念碑。'],
  1178:[19,.684,1.652,.468,'朱自清的白石坐像在池西北岸，隔水能望见工字厅。'],
  1192:[21,-.39,2.541,.44,'这座方亭原叫迤东亭，亭边有矮石栏。和闻亭相比，柱子是绿色的。'],
  1193:[22,2.847,2.19,.467,'天然石碑前有两列字。背后的矮墙沿台地折过去。'],
  1195:[24,.413,5.781,.468,'从大礼堂往西走，土山顶上的红柱六角亭里悬着一口钟。'],
  1206:[19,-2.866,2.242,.466,'过拱桥向南，沿林中石路走，能见到双龙纹的近春园遗址碑。'],
  1211:[19,.321,1.521,.466,'透雕石窗与残存的石座摆在草丛和树影之间。'],
  1213:[19,-2.359,4.32,.529,'上东山要走一小段石阶。亭子有六根红柱，抬头才能看见内檐的题额。'],
  1214:[19,.31,1.72,.523,'白石的孔子像双手合在胸前，立在岛东的路口。'],
  1215:[19,.988,1.622,.456,'沿岛西的步道找吴晗像。花岗岩雕像下方能看见书卷。'],
  3002:[28,-1.56,1.816,.562],
  3003:[23,1.83,1.7,.538]
}
export const home={x:-146.6,z:-80.87,y:9.38,angle:-.412,tilt:.524,scale:50.4}
export const shotView=s=>({x:s[2],z:s[3],scale:s[4],angle:s[5],y:s[6],tilt:s[7]})
const sin=Math.sin,cos=Math.cos
export function screen(v,x,z,y=0,w=innerWidth,h=innerHeight){
 const dx=x-v.x,dz=z-v.z,s=h/v.scale,c=cos(v.angle),a=sin(v.angle)
 return [w/2+s*(dx*c-dz*a),h/2+s*((dx*a+dz*c)*sin(v.tilt)-(y-v.y)*cos(v.tilt))]
}
export function ground(v,px,py,y=0){
 const dx=(px-innerWidth/2)*v.scale/innerHeight,dz=((py-innerHeight/2)*v.scale/innerHeight+(y-v.y)*cos(v.tilt))/sin(v.tilt)
 const c=cos(v.angle),a=sin(v.angle)
 return [v.x+c*dx+a*dz,v.z+c*dz-a*dx]
}
const itinerary=new Map([anchor,...walks.flatMap(g=>g.slice(1))].map(([id,name])=>[id,name]))
const alias={
  183:'动力机械 动力所',446:'老环境楼 机北',609:'报账 财务',477:'新媒体实验室',517:'保卫处 治安办',
  650:'汽研所',667:'汽车碰撞',672:'八角厅',656:'高压馆 高电压',661:'编教中心',377:'老留学生楼 生物技术馆',374:'丘成桐数学科学中心 近春园西楼',
  61:'澜园 购物中心 照澜院超市 澜园教工餐厅 便民果蔬超市',62:'照澜院商场 照澜院商业街',1010:'建行',60:'商业楼',64:'服务楼招待所 照澜院服务楼',71:'邮电局 中国邮政 邮局',
  2:'寓园 西区 二员工 第二教工食堂',174:'面包房 面包坊',79:'南楼餐厅 南园 南园教工餐厅',175:'家园食堂',

 2099:'西操 西区操场 运动场 西区体育场',2100:'紫操 紫荆体育场',2209:'东操 东区运动场 东区体育场',2215:'东棒球场 棒球场 垒球场',
 512:'生科 生命科学馆 伟伦生命科学馆',375:'医学科学楼 医科楼 医学院 医学楼',382:'郑裕彤楼 医学楼 医学院',
 365:'东门 东南门 主校门 校名石',386:'国强楼 化学馆北楼 新化学馆',497:'何添楼 化学馆东楼',
 369:'新科博 科学博物馆 科博 新馆 永久馆舍 TSM',
 69:'经管老楼 伟伦楼 舜德楼 工业工程系',170:'明法楼 廖凯原楼 胡宝星',171:'拾年花房',176:'建华楼 李华楼 经管学院 经管新楼',80:'社会学系 离退休处 熊知行楼',735:'理科楼 物理系',730:'FIT楼 信息技术研究院',413:'紫荆园 紫荆食堂',414:'桃李园 桃李食堂',654:'芝兰园',655:'玉树园',440:'丁香园',
 469:'北院16号 北院十六号 朱自清旧居 建筑管理中心 北院学生活动中心',493:'松山金炯珠楼 文北楼',172:'西市场 西区小市场',315:'清华园社区服务中心 清华园老龄大学',613:'地质之角 岩土工程研究所 地质室',581:'北图 北馆 图书馆 邺架轩 李文正馆',
 35:'西门 西校门',58:'一教',76:'新学堂 新清',187:'清华园 二门 老校门 大门',402:'礼堂 大草坪 大礼堂前草坪 auditorium',423:'四教',424:'三教',425:'五教',426:'六教 六教a',427:'六教c',428:'三教',429:'二教',456:'六教b',458:'老学堂 学堂',506:'西体 老体育馆 老体 西区体育馆',520:'文图 凯风楼 人文图书馆',578:'工字厅 水木清华 清华园',607:'工字厅南门 宫门',608:'近春园 荷塘月色 荷花池 荷塘 临漪榭 晗亭 荷花 荒岛',637:'1911 咖啡 近春园咖啡厅 咖啡 百年咖啡',212:'00阁 〇〇阁 零零阁',636:'张剑辉楼',645:'主楼广场 主楼前广场 主楼 中央主楼 东大楼',649:'东体',657:'艺博 艺术博物馆',682:'北体',729:'李兆基楼 李兆基大楼 李兆基科技楼 李楼',734:'美院 美术学院',742:'图书馆西馆',743:'清华大学图书馆 图书馆老馆 老图书馆 图书馆 古籍馆',418:'C楼 学生服务中心',401:'万人 万人食堂 闻馨园',371:'万科公共卫生 卫健学院',167:'拾年咖啡 咖啡馆',577:'清芬园',435:'清西'
}
const short={
 369:'科学博物馆（在建）',
 35:'西校门',371:'万科卫健学院',401:'观畴园',418:'学生服务中心',426:'六教 A 区',427:'六教 C 区',428:'三教',424:'三教三段',456:'六教 B 区',520:'凯风楼',607:'工字厅宫门',636:'张剑辉楼',645:'主楼',657:'艺术博物馆',729:'李兆基科技楼',742:'图书馆西馆',743:'图书馆老馆'
}
const groupName=b=>{
 if(b.zone==='heritage')return '老清华'
 if(b.z<-573&&b.x>0)return '紫荆片区'
 if(b.x<-469)return '西区'
 if(b.z<-567)return '西北区'
 if(b.z>371)return '南区'
 return b.x>331?'东区':'校园中部'
}
const words=['零','一','二','三','四','五','六','七','八','九']
const numeral=n=>n<10?words[n]:(n<20?'':words[Math.floor(n/10)])+'十'+(n%10?words[n%10]:'')
export function normalize(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s，,。/·\-_（）()’'.–&]/g,'').replace(/学生公寓|号楼|号|宿舍/g,'')}
function buildingName(b){
 let n=b.label
 if(b.i===62)return '照澜院商场'
 if(b.i===60)return '照澜院商业楼'
 if(b.i===71)return '中国邮政'
 if(b.i===167)return '拾年咖啡'
 if(b.i===730)return 'FIT 楼'
 if(b.i===469)return '北院学生活动中心'
 if(b.i===491)return '原十一食堂一带'
 if(b.i===636)return '张剑辉楼'
 if(b.i===607)return '工字厅宫门'
 return n||b.name
}
function clean(n){return (n||'').replace(/（.*?）/g,'').replace(/清华大学(?!医院)/g,'').replace(/紫荆学生公寓(\d+)号楼/,'紫荆 $1 号楼').replace(/餐厅$/,'').trim()}
function contains(point,r){
 const [x,z]=point
 let hit=false
 for(let j=r.length-1,i=0;i<r.length;j=i++){
  const [x1,z1]=r[j],[x2,z2]=r[i]
  if((z2>z)!==(z1>z)&&x<(x1-x2)*(z-z2)/(z1-z2)+x2)hit=!hit
 }
 return hit
}
const prime=new Set([365,402,645,187,578,458,608,743,657,76,735,741,418,581,385,35,506,464,401,417,649,682,371,734,729,520,730,582,385,421])
export class Places{
 constructor(buildings){
   this.buildings=buildings
   this.list=[];this.byId=new Map();this.pool=[]
   this.container=document.querySelector('#labels')
   this.container.addEventListener('click',e=>{
     if(e.detail)return // Physical taps were already handled by Navigator.
     const el=e.target.closest('[data-place]');if(el&&this.onPick)this.onPick(this.byId.get(+el.dataset.place))
   })
   const push=q=>{
     q.key=normalize(q.name)
     q.route=normalize(itinerary.get(q.id)||'')
     q.names=[q.small,...(alias[q.id]||'').split(' ')].filter(Boolean).map(normalize)
     q.full=normalize([q.name,q.small,q.route,q.extra,alias[q.id]||''].join(' '))
     q.english=queries(q.id).map(normalize)
     q.enChars=placeName(q.id,true).length*.559
     q.chars=[...q.small].reduce((n,c)=>n+(c.charCodeAt(0)>127?1:.57),0)
     this.list.push(q);this.byId.set(q.id,q)
   }
   for(const b of buildings){
     const {i:id,x,z,w,d}=b
     if(b.info.confidence==='part')continue
     const name=buildingName(b)
     if(!name)continue
     const small=short[id]||clean(name)
     const zz=b.name.match(/紫荆学生公寓(\d+)/)
     const extra=[b.name,alias[id]||'',b['name:en']||'',zz?'紫荆'+numeral(Number(zz[1]))+' 紫'+zz[1]:'',b.info.title||''].join(' ')
     let priority=prime.has(id)?id===645||id===402?100:90:stops.some(a=>a[0]===id)?82:Math.min(71,Math.sqrt(b.area)*.57+30)
     if(!b.inside)priority*=.19
     if(id===491)priority=1
     const [markX,markZ]=id===365?[563.34,704.79]:id===458?[-88.8,65.2]:id===743?[-89,-211]:[x,z]
     push({id,x:markX,z:markZ,h:Math.min(61,b.height),b,name,small,extra,priority,kind:prime.has(id)?'landmark':'building',group:groupName(b),size:Math.max(w,d)})
   }
   geo.points.forEach(([x,z,name,kind,en],i)=>{
    if(i===158)return // Already indexed at the cafe entrance.
    if(i===213)name='荷塘月色亭'
    if(i===175){name='水木清华池畔';en='水木清华池北岸 荷塘月色'}
    if(this.list.find(q=>q.name===name&&Math.hypot(x-q.x,z-q.z)<46))return
    if(['二校门','西门','闻馨园餐厅','清华大学图书馆','天文台','水木清华','零零阁','Hundred Years Cafe'].includes(name))return
    const priority=kind==='gate'?57:['自清亭','闻亭','日晷','王国维纪念碑','朱自清雕像'].includes(name)?44:kind==='memorial'||kind==='statue'?29:19
    const close=details[1000+i]
    push({id:1000+i,name,small:clean(name),x,z,h:close?close[2]*1.56:1.7,priority:close?Math.max(priority,43):priority,group:kind==='gate'?'校门与出入口':(i===206||i===211||i>=213&&i<=215)?'近春园':'校园地点',kind:'point',extra:en,size:35,note:close?.[4]})
   })
   for(const q of geo.ground){
    if(!q.name||!['pitch','water','plaza'].includes(q.kind)||!q.x&&q.kind!=='water')continue
    let x=q.x,z=q.z,name=q.name
    if(q.i===127){x=-303;z=-54;name='水木清华池'}
    else if(q.i===258){x=-528;z=210;name='近春园荷塘'}
    else if(!x)continue
    push({id:2000+q.i,name,small:name,x,z,h:.1,group:q.kind==='water'?'园林水系':'公共场地',kind:q.kind==='water'?'lake':'field',extra:q.name,size:Math.max(q.w||94,q.d||90),priority:q.kind==='water'?73:q.kind==='plaza'?29:q.w>82?72:32})
   }
   for(const [id,name,x,z,h,extra,note] of [
      [3001,'汉白玉拱桥',-577.26,40.405,5.71,'近春园 北桥 荒岛 白石拱桥 荷塘','石拱的倒影落进荷塘。过桥往南，顺着林间小路可以到临漪榭和零零阁。'],
      [3002,'望桥',-629.6,177.37,1.52,'近春园 曲桥 荒岛','荷塘西南，桥面折了几道弯，几乎贴到水面。'],
      [3003,'莲桥',-461.2,144.78,1.94,'近春园 荒岛','从荷塘东边上岛的短桥。']
   ]){
      if(!this.list.some(q=>q.name===name))push({id,name,small:name,x,z,h,extra,note,priority:id===3001?61:47,kind:'point',group:'近春园',size:16})
   }
   push({id:3004,x:551.46,z:439.24,h:1.1,name:'主楼喷泉',small:'镜面水池',extra:'东区中轴 银杏大道 水景',
      note:'黑花岗岩上铺一层薄水。春夏秋的八点、十二点、十六点各喷一小时，冬天露出石台。这里按学校公布过的方案演示。',
      priority:64,kind:'point',group:'主楼南侧',size:25})
   push({id:3005,x:464,z:-626,h:2.8,name:'北操 · 学生活动中心（在建）',small:'北操工地',
      extra:'北操足球场 北区操场 学生活动中心项目 北操工地 游泳馆北侧',
      note:'陈明游泳馆以北，原北操一带是学生活动中心的工地。按学校公示的施工范围绘制，场内布置为示意。',
      priority:57,kind:'point',group:'学生活动',size:118,
      sight:{x:464,z:-617,y:3.25,angle:-.412,tilt:.524,scale:136}})
   this.city=[]
   alongTheWall(push,this.city)
   this.list.sort((a,b)=>b.priority-a.priority)
   this.picked=null
 }
 search(query){
   if(!query.trim())return [402,187,578,645,608,743,458,415,657].map(i=>this.byId.get(i)).filter(Boolean)
   const w=normalize(query)
   if(!w)return this.list.filter(q=>q.name.includes(query)).slice(0,32)
   const roman=/^[a-z]/.test(w)
   const matches=[]
   for(const q of this.list){
     let rank=q.route===w?800:q.key===w?560:q.names.includes(w)?489:q.key.startsWith(w)?320:q.key.includes(w)?223:q.full.includes(w)?120:0
     for(const key of q.english)rank=Math.max(rank,key===w?655:key.startsWith(w)?385:key.includes(w)?212:0)
     if(rank)matches.push([q,rank+q.priority-(roman?q.english[0]?.length||0:q.key.length)*.65])
   }
   return matches.sort((a,b)=>b[1]-a[1]).slice(0,46).map(v=>v[0])
 }
 view(q){
   const stop=stops.find(a=>a[0]===q.id)
   const d=details[q.id]
   const [x,z,y,angle,tilt,scale]=frontDoors[q.id]||[]
   const target=approach(q.id)??(q.sight?{...q.sight}:stop?shotView(stop):scale?{x,z,y,angle,tilt,scale}:d?{x:q.x,z:q.z,scale:d[0],angle:d[1],y:d[2],tilt:d[3]}:{x:q.x,z:q.z,angle:q.b?q.b.a-.32:-.32,scale:clamp(q.size*1.15+q.h*.57,47,321),tilt:.69,y:q.h*.35})
   target.scale*=clamp(1.28*innerHeight/innerWidth,1,2.64)
   return target
 }
 hit(v,px,py){
   const [x,z]=ground(v,px,py)
   let best,dist=-Infinity
   for(const b of this.buildings){
    if(!b.height||Math.hypot(x-b.x,z-b.z)>Math.hypot(b.w,b.d)*.55+b.height/Math.tan(v.tilt)+3)continue
    const c=cos(b.a),s=sin(b.a)
    for(let step=8;step>=0;step--){
     const y=b.height*step/8
     if(y<dist)break
     const X=x-b.x+y*sin(v.angle)/Math.tan(v.tilt),Z=z-b.z+y*cos(v.angle)/Math.tan(v.tilt)
     const p=[c*X+s*Z,c*Z-s*X]
     if(contains(p,b.rings[0])&&!b.rings.slice(1).some(r=>contains(p,r))){
       const q=this.byId.get(b.info.parent??b.i)
       if(q){best=q;dist=y}break
     }
    }
   }
   // Small surveyed features off a building's footprint.
   if(!best){
      if(Math.abs(x-464)<47&&Math.abs(z+626)<39)return this.byId.get(3005)
      if(Math.abs(x-551.46)<7.9&&Math.abs(z-439.24)<7.9)return this.byId.get(3004)
      if(Math.hypot(x-564.56,z-732.61)<9)return this.byId.get(365)
   }
   // The station canopy and the larger plaster landmarks own hit regions,
   // just like their labels. Intersect the whole height of the projection.
   for(const q of this.city){
     const {x:cx,z:cz,h,w,d,a}=q.block,c=cos(a),s=sin(a)
     for(let j=8;j>=0;j--){
       const y=h*j/8
       if(y<=dist)break
       const X=x-cx+y*sin(v.angle)/Math.tan(v.tilt),Z=z-cz+y*cos(v.angle)/Math.tan(v.tilt)
       if(Math.abs(c*X+s*Z)<w*.5&&Math.abs(c*Z-s*X)<d*.5){best=q;dist=y;break}
     }
   }
   return best
 }
 labels(v,enabled){
   const w=innerWidth,h=innerHeight,thin=w<620,rects=[],limit=thin?9:Math.min(31,Math.round(w*h/65000)+4)
   let n=0
   if(enabled){
    const focus=this.byId.get(this.picked)
    const candidates=focus?[focus,...this.list]:this.list
    for(const q of candidates){
      if(n>=limit)break
      const on=q===focus,chars=en?q.enChars:q.chars
      if(!on){
        if(q.priority<6||q.priority<24&&v.scale>79||q.priority<42&&v.scale>244||q.priority<57&&v.scale>514||q.priority<69&&v.scale>900||q.priority<81&&v.scale>1520)continue
        if(chars>11||chars>8&&v.scale>700)continue
      }else if(n!==0)continue
      const [u,p]=screen(v,q.x,q.z,q.h*(q.kind==='landmark'?.97:.82))
      const x=Math.round(u),y=Math.round(p-(q.kind==='lake'?0:14))
      const wide=Math.min(146,Math.ceil(13+chars*7.05))
      if(x-wide<8||x+wide>w-9||y<29||y>h-41||x<395&&y<108||x>w-246&&y<109||x>w-107&&Math.abs(y-h*.51)<238||x<Math.min(w,470)&&y>h-100||x>w-480&&y>h-72)continue
      if(!on&&rects.some(([X,Y,W])=>Math.abs(X-x)<wide+W+(thin?8:15)&&Math.abs(Y-y)<(v.scale>414?44:35)))continue
      rects.push([x,y,wide])
      let el=this.pool[n]
      if(!el){el=document.createElement('button');el.tabIndex=-1;this.container.append(el);this.pool.push(el)}
      if(el.dataset.place!==String(q.id)){
       el.replaceChildren(document.createElement('i'),document.createTextNode(en?placeName(q.id,true):q.small))
       el.dataset.place=q.id;el.setAttribute('aria-label',en?placeName(q.id):q.name)
      }
      el.className='tag '+q.kind+(on?' on':'')
      el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)'
      el.hidden=false;n++
    }
   }
   for(;n<this.pool.length;n++)this.pool[n].hidden=true
 }
}

