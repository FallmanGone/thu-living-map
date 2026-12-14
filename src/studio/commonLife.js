import {district} from './commonKit.js'
import {yu,bake} from './commonYu.js'
import {nan,home} from './commonSouth.js'
import {lan} from './commonLan.js'
import {arcade,bank} from './commonArcade.js'
import {postOffice,hotel} from './commonPost.js'
import {motor} from './commonMotor.js'
import {media} from './commonMedia.js'
import {jibei} from './commonNorth.js'

export const heights={183:11.63,623:5.389,446:14.569,609:9.317,477:9.389,71:11.213,64:16.553,2:6.932,174:7.349,79:11.173,175:6.021,61:16.514,62:10.431,60:13.832}
export function landmark(scene){
 const ctx=district(scene)
 yu(ctx)
 bake(ctx)
 nan(ctx)
 home(ctx)
 lan(ctx)
 arcade(ctx)
 bank(ctx)
 postOffice(ctx)
 hotel(ctx)
 motor(ctx)
 media(ctx)
 jibei(ctx)
 ctx.finish()
}
