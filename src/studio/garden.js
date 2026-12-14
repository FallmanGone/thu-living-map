import {wallSlice} from './wallSlice.js'
import {landmark as streetLab,heights as streetHeights} from './commonLife.js'
import {landmark as industrial,heights as industryHeights} from './industry.js'
import {landmark as lifeLabs,heights as lifeHeights} from './lifelabs.js'
import {eastGate} from './eastGate.js'
import {scienceMuseum} from './scienceMuseum.js'
import {arboretum,cast,railBuilt,viaducts} from './plaster.js'
import {outerWays} from './outerWays.js'
import {railway} from './rail.js'
import buildings from '../data/buildings.json'
import catalogue from '../data/catalogue.json'
import layout from '../data/geo.json'
import census from '../data/garden.bin'
import fringe from '../data/fringe.bin'
const forestData=new Uint8Array(census.length+fringe.length)
forestData.set(census)
forestData.set(fringe,census.length)
import {campus} from '../campus.js'
import {Builder,Collection} from '../geometry.js'
import {bridge} from '../land.js'
import {westBay,westSpans} from './westBay.js'
import {avenues} from './avenues.js'
import {avenueClearing} from './avenueGates.js'
import {districtStands} from './districtStands.js'
import {setWalk} from './walkGarden.js'
import {avenueEdge} from './extend.js'
import {grounds,streetlights} from './grounds.js'
import {forecourt} from './forecourt.js'
import {interior} from './scene.js'
import {physics,physicsLights} from './physics.js'
import {hydraulics,hydroLights} from './hydraulics.js'
import {auditorium} from './auditorium.js'
import {boughs} from './bough.js'
import {canopy} from './canopy.js'
import {memory} from '../memory.js'
import {meadow} from './meadow.js'
import {thresholds} from './threshold.js'
import {understory} from './understory.js'
import {parterre} from './parterre.js'

import {landmark as shuimu} from './shuimu.js'
import {landmark as lotus} from './lotus.js'
import {landmark as gate} from './gate.js'
import {landmark as forum} from './forum.js'
import {landmark as school} from './school.js'
import {landmark as stacks} from './stacks.js'
import {landmark as commons} from './commons.js'
import {landmark as residences} from './residences.js'
import {types as westernHomes,plan as home} from './residencesPlans.js'
import {landmark as dorms} from './dorms.js'
import {landmark as westfield} from './westfield.js'
import {landmark as civil,heights as civilHeights} from './civil.js'
import {landmark as southern,heights as southernHeights} from './southern.js'
import {landmark as westlabs,heights as westlabsHeights} from './westlabs.js'
import {landmark as arts,heights as artsHeights} from './arts.js'
import {landmark as north,heights as northHeights} from './north.js'
import {landmark as sceneEast,heights as sceneEastHeights} from './sceneEast.js'
import {landmark as student,heights as studentHeights} from './student.js'

import {landmark as memorial,heights as memorialHeights} from './memorial.js'
import {landmark as tech,heights as techHeights} from './tech.js'

export const heights={...streetHeights,...industryHeights,...lifeHeights,733:31.495,365:9.471,366:9.471,367:4.976,368:4.976,369:25.021,...memorialHeights,...techHeights,...studentHeights,
 ...sceneEastHeights,
 ...northHeights,
 ...artsHeights,
 ...westlabsHeights,
 ...southernHeights,
 ...civilHeights,
 207:12.48,
 585:18.61,
 58:17.814,429:15.344,
 189:9.82,190:13.51,233:6.9,235:4.77,237:5.15,447:14.426,581:22.752,742:22.904,743:22.456,
 188:12.02,191:12.02,192:10.37,232:7.97,193:8.42,203:10.17,236:4.62,234:3.83,210:8.38,624:17.8,566:11.43,568:12.91,515:13.44,516:13.44,584:11.90,583:8.88,521:13.04,401:16.38,435:10.69,586:9.59,522:7.52,610:7.94,
 654:10.91,655:10.91,473:13.23,420:43.76,639:43.76,640:43.76,641:43.76,642:43.76,643:43.76,489:51.84,419:51.84,488:52.49,487:52.49,413:25.84,414:21.59,418:14.64,441:10.19,541:5.92,614:4.79,649:29.96,421:23.9,682:17.75,648:12.14,652:15.49,506:14.76,622:5.63,458:20.5,509:12.2,636:14.5,494:18.1,474:20.2,475:12.3,67:16.4,
 212:23.832,168:12.46,350:12.46,646:12.46,647:12.46,645:55.22,57:22.7,651:22.7,169:22.7,355:22.7}
const westernIds=Object.keys(westernHomes).map(Number)
for(const i of westernIds){const b=home(i);heights[i]=b.H+([4,6,7].includes(i)?2.618:(b.rise??.946))}
const undergraduate=[415,416,417,408,409,410,411,412,403,404,405,406,407]
for(const i of undergraduate)heights[i]=[415,416,417].includes(i)?24.48:24.76
// Each studio building is responsible for its own final roof height.
// The remaining IDs are annexes that share the silhouette and selection
// of a larger building or monuments handled by the heritage pass.
export const custom=new Set([...railBuilt,...Object.keys(heights).map(Number),666,696,697,698,699,
 402,430,443,495,576,
 181,182,187,212,608,637,578,582,
 ...Array.from({length:16},(_,i)=>592+i)])
const spans=new Set([806,807,694,43,165,687,689,691,49,140,153,157,159,173])
const yieldFrame=()=>new Promise(resolve=>setTimeout(resolve,1))
function crossings(add,signs){
 const bridges=new Map()
 for(let j=0;j<layout.roads.length;j++){
    const [path,w,kind,isBridge]=layout.roads[j]
    if(!isBridge||westSpans.has(j)||spans.has(j)||viaducts.has(j))continue
    const [x,z]=path[0],tile=Math.floor(x/290)+12*Math.floor(z/220)
    if(!bridges.has(tile))bridges.set(tile,new Builder(new Collection(signs)))
    bridge(bridges.get(tile),path,w)
 }
 const west=new Builder(new Collection(signs))
 westBay(west);west.buf.emit(add)
 for(const g of bridges.values())g.buf.emit(add)
}
export async function garden(add,signs,u,progress,painter){
 const pause=painter.buildInBackground?()=>new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0))):yieldFrame
 const beyond=u.distanceToEdge.value.beyond
 const ctx={add,signs,u,painter,skipGround:westfield.ground,lights:[...interior,...physicsLights,...hydroLights],trees:[],clearPaving:[],skipGrass:[(x,z)=>beyond(x,z,3.5)],skipLamp:[(x,z)=>beyond(x,z,3.7)],skipTree:[(x,z,r)=>beyond(x,z,3.74)]}
 const view=painter.wallView?wallSlice(painter):null
 const need=name=>!view||view.includes(name)
 if(view)ctx.wall=view
 progress(13);await pause()
 grounds(add,signs,u,ctx)
 outerWays(ctx)
 if(need('railway'))railway(ctx)
 if(need('forecourt'))forecourt(add,signs,ctx.lights)
 if(need('crossings'))crossings(add,signs)
 painter.prime()
 progress(22);await pause()
 if(need('auditorium'))painter.enableSnow=auditorium(add,signs,u)
 if(need('hydraulics'))hydraulics(add,signs,u)
 painter.prime()
 progress(32);await pause()
 if(need('physics'))physics(add,signs,u)
 if(need('parterre'))parterre(add,signs,u)
 if(need('meadow'))meadow(add,signs,u)
 progress(34)
 await pause()
 if(need('shuimu'))shuimu(ctx)
 if(need('gate'))gate(ctx)
 progress(37)
 painter.prepareArea()
 await pause()
 if(need('lotus'))lotus(ctx)
 progress(40)
 painter.prime()
 await pause()
 if(need('forum'))forum(ctx)
 progress(42)
 await pause()
 if(need('school'))school(ctx)
 progress(44)
 await pause()
 if(need('stacks'))stacks(ctx)
 progress(46)
 await pause()
 if(need('commons'))commons(ctx)
 painter.prepareArea()
 await pause()
 if(need('residences'))residences(ctx)
 progress(48)
 painter.prime()
 await pause()
 if(need('dorms'))dorms(ctx)
 progress(51)
 await pause()
 if(need('westfield'))westfield(ctx)
 progress(53)
 await pause()
 if(need('civil'))civil(ctx)
 progress(55)
 await pause()
 if(need('southern'))southern(ctx)
 progress(58)
 await pause()
 if(need('westlabs'))westlabs(ctx)
 progress(60)
 await pause()
 if(need('arts'))arts(ctx)
 progress(61)
 await pause()
 if(need('north'))north(ctx)
 progress(63)
 await pause()
 if(need('sceneEast'))sceneEast(ctx)
 progress(65)
 await pause()
 if(need('student'))student(ctx)
 if(need('tech'))tech(ctx)
 if(need('scienceMuseum'))scienceMuseum(ctx)
 if(need('eastGate'))eastGate(ctx)
 if(need('streetLab'))streetLab(ctx)
 if(need('industrial'))industrial(ctx)
 if(need('lifeLabs'))lifeLabs(ctx)
 if(need('memorial'))memorial(ctx,garden=>memory(add,signs,{island:!custom.has(608),garden}))
 progress(67)
 await pause()
 thresholds(ctx,custom)
 ctx.skipGrass.push(avenueClearing)
 if(view)ctx.region=(x,z,pad=0)=>view.keep(x,z,pad+95)
 understory(ctx)
 painter.prime()
 progress(72);await pause()
 for(const i of custom){
   const b=buildings[i],info=catalogue[i]
   b.info=info;b.label=info.name||b.name;b.height=heights[i]??info.h
 }
 campus(add,signs,custom)
 cast(ctx)
 painter.prepareArea()
 progress(74);await pause()
 streetlights(add,signs,u,ctx)
 painter.sources=view?ctx.lights.filter(([x,,z])=>view.keep(x,z,90)):ctx.lights
 avenueEdge(ctx)
 let plants=districtStands(setWalk(avenues(forestData,ctx)))
 arboretum(plants,view)
 if(view)plants=plants.filter(t=>view.keep(t.x,t.z,90))
 painter.plants=plants
 painter.prime()
 progress(78);await pause()
 const {forest,templates}=boughs(add,signs,u,plants,view?.headings)
 painter.canopy=canopy(add,signs,u,forest,{start:0,templates,slots:view?.headings})
 progress(81);await pause()
 return buildings
}
