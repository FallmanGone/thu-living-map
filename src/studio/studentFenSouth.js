// The narrow southern office windows, their deep reveals and little
// projecting shades are legible even from the dormitories to the south.
import {duo,row,Q,segment,skin,top,slab,bead,lip,bridge,glassDoor,lamp,steps,M,W,brick,tin,shade,
  stone,light} from './studentKit.js'
import {face,lightRed,black,alum,steel,sill,screen,reflective,inset,Y,east,under,panelRoof
} from './studentFenDetail.js'
export const south=1.023
function slit(g){
 const w=.697,h=4.244
 reflective(g,0,.417,.013,w,h-.425,1,1,0x405a6a)
 W(g,()=>{
    slab(g,0,3.28,.665,w+.162,.106,1.194,black,tin)
    under(g,0,3.276,.665,w+.166,1.19)
    for(const t of duo)bridge(g,[t*.327,3.332,1.141],[t*.327,3.782,.102],.047,.071,steel,tin)
    top(g,0,.517,.314,w,.276,0xc68964,brick)
    skin(g,0,2.257,.12,w,.054,alum,tin)
 })
 M(g,()=>{
    for(let i=0;i<4;i++){
       row(2,.327,u=>skin(g,u+.047*(i%2?1:-1),i*.127+.033,.515,.142,.094,0x653227,shade))
    }
    lip(g,0,.003,.566,w+.096,.071,.443,lightRed,brick)
    for(const t of duo){
       bead(g,t*.36,.087,.225,.041,h-.068,.448,0x97543c,brick)
       skin(g,t*.368,.006,.502,.025,h,0xd28b6a,brick)
    }
 })
}
function portal(ctx,g,w){
 const p=(w-1.141)/12,H=6.513
 // The entry is a room cut out of the ground storey, with staggered brick
 // piers in front of the glazed wall, not a row of applied black windows.
 skin(g,0,.036,-2.623,w,H,black,shade)
 reflective(g,.397,south,-2.531,w-.914,H-south,10,1,0x34444c)
 glassDoor(ctx,g,4.104,south,-2.368,4.67,3.381,black,4)
 slab(g,0,.053,-1.359,w,south-.031,3.477,0xb3a38a,stone)
 under(g,0,H+.033,-1.156,w,3.313,0x574839)
 for(const [x,b,y,h] of [
   [-8.054,1.16,0,H],[-6.018,.841,.013,H],[-5.884,2.703,H-1.114,1.115],
   [-4.286,.931,.018,H],[-5.108,1.503,3.148,1.344],[-2.326,1.384,.026,H],
   [-.688,1.922,3.073,1.224],[.664,.983,.044,H],[1.694,1.256,.056,1.931],
   [1.688,1.174,4.754,1.759],[8.091,1.097,0,H]
 ])slab(g,x,y,-.158,b,h,1.297,face,brick)
 for(const [x,b] of [[-w*.5+.224,.449],[w*.5-.224,.449]]){
    slab(g,x,.04,-1.223,b,H,2.807,face,brick)
 }
 lamp(ctx,g,3.682,4.482,-1.197,.655)
 lamp(ctx,g,6.023,4.816,-1.263,.535)
 M(g,()=>{
    row(6,2.342,x=>bead(g,x,6.456,-.556,.182,.091,.226,0xffdb87,light))
    for(const y of [1.743,2.394])skin(g,4.153,y,-2.049,4.376,.078,steel,tin)
 })
 skin(g,0,H,.011,w,Y-H,face,brick)
 for(const y of [6.392,11.752,16.998]){
    const h=y<7?1.146:y<12?1.007:Y-16.998
    lip(g,0,y,.498,w,h,.594,face,brick)
 }
 for(const y of [7.523,12.763]){
    row(12,p,u=>ctx.modules.repeat('fen-slit',slit,g,u,y,0))
    row(11,p,u=>slab(g,u,y-.044,.232,p-.701,4.329,.527,face,brick))
    for(const t of duo)bead(g,t*(w*.5-.464),y-.026,.233,.957,4.319,.527,face,brick)
 }
 lip(g,0,Y-.108,.577,w+.159,.124,.856,alum,tin)
}
function cafe(ctx,g,w){
 // The south-east corner turns back to spare the line of plane trees.
 sill(g,w)
 screen(ctx,g,1.834,14.542,.044,8.198,1.924,false)
 reflective(g,.252,east,.071,w-.784,5.323,8,1,0x4e6265)
 glassDoor(ctx,g,2.443,east,.158,3.616,3.592,black,4)
 const k=4.439
 slab(g,-3.228,7.461,.936,k,5.032,2.091,steel,tin)
 reflective(g,-3.22,7.583,2.008,k-.165,4.782,3,2,0x567587)
 for(const s of duo){
    g.frame(-3.228+s*k*.5,1.153,-s*Q,()=>reflective(g,0,7.583,.012,1.832,4.788,1,2,0x547385))
    bead(g,s*(w*.5-.321),.073,.129,.621,7.524,.365,face,brick)
 }
 panelRoof(g,-3.231,12.461,.873,k+.172,2.424,alum)
 under(g,-3.22,7.456,1.169,k,1.978,0x514339)
 for(const s of duo)lamp(ctx,g,2.438+s*1.882,5.151,.632,.441)
 M(g,()=>row(3,1.142,x=>bead(g,x-3.221,7.401,1.626,.19,.092,.219,0xffe3a4,light)))
}
export function southWall(ctx,g){
 const r=g.b.rings[0]
 segment(g,r[8],r[7],w=>cafe(ctx,g,w))
 segment(g,r[9],r[8],w=>{
   sill(g,w)
   screen(ctx,g,.617,12.139,.019,2.931,3.171)
   inset(g,.492,7.231,.016,2.817,3.244,1,.291)
   reflective(g,.279,east,.038,4.311,4.037,3,1,steel)
 })
 segment(g,r[10],r[9],w=>portal(ctx,g,w))
 segment(g,r[11],r[10],w=>{
    sill(g,w)
    inset(g,-.233,1.506,.057,2.187,3.812,1)
    panelRoof(g,-.114,5.342,.736,3.229,1.474,steel)
 })
 segment(g,r[12],r[11],w=>{
    sill(g,w)
    for(const y of [4.31,9.262])screen(ctx,g,-2.944,y,.026,5.619,3.134)
    inset(g,3.711,.494,.029,2.437,3.647)
    glassDoor(ctx,g,3.711,.331,.273,2.217,3.236,black,2)
    steps(g,3.728,.218,2.673,.331,2,.824)
    lamp(ctx,g,3.626,3.142,.627,.409)
    panelRoof(g,3.668,3.813,.747,3.172,1.644)
 })
}
