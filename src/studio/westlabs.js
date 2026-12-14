import {lectureYard} from './westlabsLectureYard.js'
import {lecture} from './westlabsLecture.js'
import {geology} from './westlabsGeology.js'
import {hydroBanks} from './westlabsHydroBanks.js'
import {hydro} from './westlabsHydro.js'
import {switchYard} from './westlabsSwitchYard.js'
import {exchange} from './westlabsSwitch.js'
import {office,records} from './westlabsOffice.js'
import {study} from './westlabsStudy.js'
import {precinct} from './westlabsKit.js'
import {wenCourt} from './westlabsWenCourt.js'
import {wen} from './westlabsWen.js'
import {broadcast} from './westlabsBroadcast.js'
import {radio} from './westlabsRadio.js'
import {envYard} from './westlabsYard.js'
import {sheds} from './westlabsOutbuildings.js'
import {environment} from './westlabsEnv.js'
import {home} from './westlabsHome.js'

// Includes the highest ridge cap, ventilator or skylight at each site.
export const heights={
 444:10.89,618:5.232,619:4.278,469:6.447,511:11.319,493:16.233,
 542:8.802,543:13.438,587:7.47,613:5.799,611:7.223
}
export function landmark(ctx){
 precinct(ctx,'Beiyuan',area=>{home(area);study(area);environment(area);sheds(area);envYard(area);radio(area);broadcast(area)})
 precinct(ctx,'Wenbei',area=>{wen(area);wenCourt(area);office(area);records(area);exchange(area);switchYard(area);hydro(area);hydroBanks(area);geology(area)})
 precinct(ctx,'Wennan',area=>{lecture(area);lectureYard(area)})
}
