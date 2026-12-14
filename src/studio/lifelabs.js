// Highest visible point for each laboratory, including ridge equipment.
import {campusLabs} from './lifeKit.js'
import {weilun} from './lifeWeilun.js'
import {medicine} from './lifeMedicine.js'
import {cheng} from './lifeCheng.js'
import {vanke} from './lifeVanke.js'
import {biomedical} from './lifeBiomedical.js'
import {renhuan} from './lifeRenhuan.js'
import {jinchun} from './lifeJinchun.js'
import {former} from './lifeFormer.js'

export const heights={512:28.695, 375:20.092, 382:17.91, 371:19.67, 580:20.212, 558:18.943, 374:18.324, 377:14.861}

export function landmark(scene){
 const ctx=campusLabs(scene)
 weilun(ctx)
 medicine(ctx)
 cheng(ctx)
 vanke(ctx)
 biomedical(ctx)
 renhuan(ctx)
 jinchun(ctx)
 former(ctx)
 ctx.finish()
}
