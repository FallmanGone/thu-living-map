// Biomedical Building. Two offset pairs of labs are connected by
// glazed lobbies spanning the two sheltered service courts. Each wing
// has its own plant platform, extract banks and stair heads.
import {
 Q,PI,BOTH,k,lab,row,ring,skin,top,slab,middle,M,roof,steps,downlight,towers,plantRoom,
 trunkMain,cowls,condensers,blades,alum,steel
} from './lifeKit.js'
import {brickFace,flutes,glassLink,whiteCap,H,ledge} from './lifeBiomedicalFaces.js'
import {biomedicalYard} from './lifeBiomedicalYard.js'

const outline=[
 [-37.95,-35.38],[-37.95,-9.49],[-16.96,-9.49],[-16.96,8.06],
 [-32.16,8.06],[-32.16,43.84],[-5.25,43.84],[-5.25,34.04],
 [37.77,34.04],[37.77,7.84],[16.27,7.84],[16.27,-8.84],
 [31.64,-8.84],[31.64,-43.55],[2.608,-43.55],[2.608,-35.38]]
const door=12.1444
function link(ctx,g,w){
 const d=3.246
 for(const s of BOTH)g.frame(s*(w-d)*.5,0,0,()=>flutes(g,d,2))
 glassLink(g,w-2*d,true)
 steps(g,0,-.387,5.871,.258,1,.432,2.053,.131,ledge)
 slab(g,0,3.476,.736,5.937,.141,2.281,alum,k.metal)
 for(const s of BOTH){
    g.beam([s*2.583,3.584,1.767],[s*2.583,4.683,.049],.036,steel,5,k.metal)
    downlight(ctx,g,s*1.778,3.469,1.311,.319)
 }
}
function elevation(ctx,g,w,i){
 if(i===7||i===15){
    const W=i===7?6.412:5.814
    g.frame((W-w)*.5,0,0,()=>glassLink(g,W))
    g.frame(W*.5,0,0,()=>brickFace(ctx,g,w-W,i===7?5:4,
       {bay:i===7?1:-1,screened:true,service:i===7?-1:2}))
 }else if(i===6||i===14)flutes(g,w,i===6?4:3)
 else if(i===2||i===10)link(ctx,g,w)
 else if(i===1||i===9)brickFace(ctx,g,w,3,{service:1})
 else if(i===3||i===11)brickFace(ctx,g,w,2)
 else if(i===4||i===12){
    const end=5.627
    g.frame(-(w-end)*.5,0,0,()=>flutes(g,end,3))
    g.frame(end*.5,0,0,()=>brickFace(ctx,g,w-end,4,{screened:true,service:2}))
 }else brickFace(ctx,g,w,3,{screened:true})
 slab(g,0,.012,-.164,w+.014,.157,.353,ledge)
 whiteCap(g,w)
}
const zinc=0xbebfb7,metal=0xdedbcf
function silencer(ctx,g,x,z,w,d,a=0,h=2.314){
 const y=H+.076
 g.frame(x,z,a,()=>{
    slab(g,0,H+.011,0,w+.38,.173,d+.383,0x969187)
    slab(g,0,y+.097,0,w,h,d,zinc,k.metal)
    top(g,0,y+h+.114,0,w-.141,d-.152,metal,k.metal)
    for(const s of BOTH){
       g.frame(0,d*.5*s,s<0?PI:0,()=>{
          skin(g,0,y+.483,.038,w-.46,h-.696,0x6b6e6e,k.metal)
          middle(g,()=>blades(g,0,y+.482,.069,w-.347,h-.702,.158,8,alum))
       })
       slab(g,w*.496*s,y+.094,0,.191,h+.092,d+.052,0xd4d2c7,k.metal)
    }
    M(g,()=>row(5,w/6,u=>top(g,u,y+h+.131,0,.054,d-.113,0xaaaca9,k.metal)))
 })
}
function plant(ctx,g){
 const y=H+.036
 // North-west bank. The two very long lips along the court and the
 // short middle run have separate expansion bands.
 plantRoom(g,-19.585,y,-31.363,28.783,3.681,2.467,9,.003,metal)
 silencer(ctx,g,-20.318,-14.791,27.364,3.892,0,1.918)
 for(const x of [-29.511,-19.901,-10.221]){
    trunkMain(g,[[x,-29.613],[x,-25.883],[x+1.754,-25.883],[x+1.754,-17.011]],y,1.169,.849,zinc)
    towers(ctx,g,x+4.988,y+.013,-22.813,2,2,0,.885)
 }
 cowls(ctx,g,-18.719,y+.084,-11.412,13,0,.914,2.319)
 trunkMain(g,[[-35.706,-23.856],[-32.731,-23.856],[-32.731,-18.149],[-6.409,-18.149]],y,1.217,.907,alum)
 // The larger bank on the NE wing alternates round and square hoods.
 towers(ctx,g,17.24,y,-35.042,7,3,0,1.145)
 for(const x of [5.721,12.558,19.312,26.113]){
    trunkMain(g,[[x,-30.021],[x,-26.243],[x+1.834,-26.243],[x+1.834,-23.052]],y,1.126,1.236,zinc)
 }
 plantRoom(g,18.094,y,-19.881,20.913,6.011,2.964,7,0,0xbeb6a8)
 condensers(ctx,g,13.838,y+.114,-14.551,8,0,.949)
 silencer(ctx,g,26.484,-13.687,6.651,3.627,0,2.156)
 // A pale service walk runs north-south beside two short risers.
 slab(g,-8.683,y,-1.911,10.798,.179,19.926,0xb7aa99)
 M(g,()=>row(11,1.667,v=>top(g,-8.685,y+.191,-1.911+v,10.669,.033,0x9c8c7b)))
 towers(ctx,g,6.436,y,.211,3,3,Q,.964)
 for(const x of [-.635,13.168]){
    trunkMain(g,[[x,-15.562],[x,12.661]],y,1.176,.884,zinc)
    cowls(ctx,g,x-1.556,y,-2.541,6,Q,.839)
 }
 // South-east wing. Three ventilation boxes with independent return
 // lines rise over the south entrance and leave the cornice clear.
 plantRoom(g,8.747,y,12.531,14.049,3.611,2.213,4,0,0xd4cabb)
 for(const x of [8.011,17.644,27.315]){
   silencer(ctx,g,x,23.704,8.373,5.394,Q,2.36)
   trunkMain(g,[[x-2.23,19.539],[x-2.23,17.14],[x+4.714,17.14],[x+4.714,28.917]],y,1.024,1.179,metal)
   cowls(ctx,g,x+.592,y,30.136,3,0,.885)
 }
 towers(ctx,g,26.976,y,12.383,4,2,0,.929)
 plantRoom(g,34.847,y,15.547,10.164,3.162,2.419,3,Q,zinc)
 // The masonry service head projects above the southernmost roof.
 plantRoom(g,-16.183,y,31.522,12.871,12.352,3.187,5,0,0xccc0af)
 for(const s of BOTH)trunkMain(g,[[-16.107+s*3.866,24.997],[-16.107+s*3.866,20.006],[-6.947,20.006]],y,1.137,.972,zinc)
 towers(ctx,g,-21.918,y,13.992,5,2,0,.98)
 condensers(ctx,g,-27.022,y+.079,29.837,9,Q,.997)
 cowls(ctx,g,-18.982,y,40.366,8)
 trunkMain(g,[[-29.531,18.443],[-29.531,38.346],[-23.472,38.346]],y,.864,.793,zinc)
}
export function biomedical(ctx){
 const g=lab(ctx,580),upper=lab(ctx,580,'plant')
 ring(g,outline,(w,i)=>elevation(ctx,g,w,i))
 roof(g,outline,H+.009,0xb2ab9e)
 g.emit()
 plant(ctx,upper)
 upper.emit()
 biomedicalYard(ctx,door)
}
