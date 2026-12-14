// The line outside the old number ten dining hall is a parking line,
// interrupted at each door. A service strip and a second, much quieter,
// paved entrance turn towards the willows along the stream.
import {buildings,patch,duo,row,PI,Q,W,M,top,slab,post,bead,turn,tin,mark,paving,path} from './studentKit.js'
import {guard} from './studentPublic.js'
import {delivery} from './studentWorks.js'
const sand=0xb8ad99,tile=0xb1a48d,white=0xe5d7bb,postRed=0xb94a34
function cone(g){
 W(g,()=>{
    slab(g,0,0,0,.43,.094,.43,0x424342,tin)
    turn(g,0,.078,0,[[0,.207],[.165,.169],[.29,.149,0xf8bf52],
       [.437,.107],[.547,.081,0xf8bf52],[.691,.047],[.701,.005]],8,0x333739,tin)
 })
}
function fence(g){
 M(g,()=>{
    post(g,-.934,0,0,.074,.836,.073,white,tin)
    slab(g,-.934,.004,0,.214,.113,.343,0x66655d,tin)
    for(const y of [.269,.716]){
        slab(g,0,y,0,1.897,.064,.065,white,tin)
        row(3,.624,x=>bead(g,x,y-.007,0,.302,.078,.079,postRed,tin))
    }
 })
}
function railing(ctx,g,x,z,n,a){
 g.frame(x,z,a,()=>{
   row(n,1.868,u=>ctx.modules.repeat('tao-fence',fence,g,u,.086,0))
   M(g,()=>post(g,.934*n,.082,0,.084,.869,.082,white,tin))
 })
}
function barriers(ctx,g,x,z,a,n,p){
 g.frame(x,z,a,()=>row(n,p,u=>ctx.modules.repeat('tao-cone',cone,g,u,.093,0)))
}
// White floor lettering in the University's 2017 account. The two
// exact locations are inferred from the clear strips against each door.
function crossing(g,x,z,a){
 if(!g.buf.signs)return
 g.frame(x,z,a,()=>M(g,()=>{
    const uv=g.buf.signs.add('通道'),buf=g.buf.get('sign',g.useDetail)
    const u=1.055,v=.773,pt=(i,j)=>g.p([u*i,.112,v*j])
    buf.face(pt(-1,1),pt(1,1),pt(1,-1),pt(-1,-1),0xf2e7cb,'plain',uv)
    for(const t of duo)top(g,t*2.422,.103,0,1.992,.142,white,mark)
 }))
}
function road(ctx,g){
 const A=ctx.yard
 A.clear(g,1.563,35.06,55.965,9.163,true,true,false)
 A.clear(g,35.442,.141,14.725,63.36,true,true,false)
 // Continue the apron into the recessed entrance behind the survey line.
 // The road bends by almost a metre across this frontage. Tuck the
 // last paving course under the higher curb, including the eastern end.
 A.pad(g,1.64,35.722,42.873,9.82,sand,.079,paving)
 A.pad(g,-.335,29.22,21.631,3.618,0xada18d,.074,path)
 A.pad(g,31.628,.044,9.636,60.449,0xb6a88f,.071,paving)
 A.pad(g,38.689,-.377,7.709,34.468,sand,.073,paving)
 A.pad(g,38.325,.187,8.296,8.01,0xc2b69e,.08,path)
 A.lane(g,[31.521,28.389],[31.686,36.373],4.245,tile,.067,path,true)
 A.lane(g,[20.881,35.861],[33.608,35.93],4.28,tile,.069,path)
 A.lane(g,[29.334,-28.567],[31.469,-39.939],3.713,tile,.074,path)
 A.lane(g,[31.686,36.082],[31.716,41.047],4.121,tile,.072,path)
 A.bikes(g,30.326,-17.676,19,Q,.114,1,false)
 A.bikes(g,33.097,-17.621,18,Q,.114,1,false)
 A.bikes(g,30.484,17.256,20,-Q,.113,1,false)
 A.bikes(g,33.168,17.739,19,-Q,.114,1,false)
 A.bikes(g,-16.179,35.944,7)
 A.bikes(g,17.546,35.813,9)
 A.bikes(g,6.387,31.836,5)
 A.bikes(g,-6.595,31.915,4,PI)
 for(const t of duo){
    guard(ctx,g,31.722,t*6.912,0,3)
    railing(ctx,g,34.815,16.92*t,10,Q)
    railing(ctx,g,12.241*t,35.188,3,Q)
    M(g,()=>{
       top(g,t*9.57,.097,35.523,.114,7.741,white,mark)
       top(g,33.174,.097,t*4.811,11.746,.129,white,mark)
    })
 }
 crossing(g,.034,36.551,0)
 crossing(g,36.128,.09,-Q)
 barriers(ctx,g,.034,39.113,.001,5,5.184)
 barriers(ctx,g,40.299,-10.751,Q,3,4.638)
 barriers(ctx,g,39.42,10.749,Q,3,4.844)
 A.lamp(g,40.126,-16.798)
 A.lamp(g,38.603,17.126)
 A.lamp(g,29.375,31.445)
 A.lamp(g,13.913,38.522)
 A.lamp(g,-17.524,38.139)
 A.lamp(g,-20.681,32.242)
 A.bin(g,27.684,6.202,-Q)
 A.bin(g,10.222,33.981)
 A.display(g,28.385,-5.911,-Q)
 A.display(g,-15.029,32.453)
 A.hedge(g,17.633,38.314,7.358,.883)
 A.hedge(g,-16.742,38.564,6.032,.866)
 A.stand(g,[
    [-26.567,37.635,11.814,'ginkgo'],[-21.772,37.532,7.162,'apple'],
    [23.735,32.241,9.229,'scholar'],[27.241,32.361,13.113,'plane'],
    [37.214,36.454,11.706,'ginkgo'],[40.773,30.844,14.237,'plane'],[37.268,23.721,9.544,'scholar'],
    [39.125,20.098,7.781,'apple'],[38.671,-20.883,12.758,'plane'],[37.761,-28.388,8.319,'apple'],
    [40.288,-33.736,13.886,'poplar']
 ])
 A.drifts(g,[[-22.145,31.931,1.247,3],[25.672,32.669,1.272,0],[38.516,34.876,1.489,3],
   [38.396,22.435,1.626,1],[38.568,-20.148,1.432,3],[38.022,-30.775,1.223,1]])
 g.emit()
}
function water(ctx,g){
 const A=ctx.yard
 A.clear(g,-30.193,8.741,12.351,48.484,true,true,false)
 A.clear(g,-32.108,-24.627,15.471,25.933,true,true,false)
 A.clear(g,-.742,-34.594,63.549,7.487,true,true,false)
 A.lane(g,[-22.588,-1.386],[-36.453,-1.637],3.822,sand,.079,path,true)
 A.lane(g,[-24.864,28.995],[-24.498,2.69],2.387,sand,.071,path)
 A.lane(g,[-30.978,34.219],[-18.408,34.874],2.723,tile,.074,path)
 A.lane(g,[-25.422,28.764],[-24.236,35.563],2.492,tile,.075,path)
 A.lane(g,[-25.218,3.649],[-24.257,-.291],2.299,sand,.077,path)
 A.lane(g,[-25.386,-18.759],[-32.695,-11.189],5.767,sand,.079,paving)
 A.lane(g,[-32.547,-11.756],[-40.907,-9.598],3.693,tile,.077,path)
 A.lane(g,[-31.832,-11.178],[-35.66,-1.711],2.693,tile,.078,path)
 A.pad(g,-32.768,-25.024,9.272,18.142,tile,.067,paving)
 A.lane(g,[-31.81,-18.651],[-30.972,-11.006],4.916,tile,.069,path)
 A.lane(g,[-32.43,-33.721],[-31.891,-41.2],3.451,sand,.064,path)
 A.lane(g,[-31.663,-33.944],[30.813,-33.925],3.532,tile,.075,path)
 A.lane(g,[1.572,-33.911],[1.569,-40.892],4.251,tile,.077,path)
 A.pad(g,1.622,-32.178,9.815,3.066,sand,.078,path)
 A.bikes(g,-34.723,-23.671,12,Q)
 A.bikes(g,-31.483,-23.921,9,Q)
 A.pad(g,-28.654,-8.854,9.011,7.279,0xac9e86,.062,paving)
 A.pad(g,-9.064,-37.12,11.846,5.873,tile,.063,paving)
 A.pad(g,16.779,-36.923,12.171,5.568,tile,.063,paving)
 A.bikes(g,-25.297,-8.521,7,Q)
 A.bikes(g,-9.681,-37.973,10)
 A.bikes(g,16.435,-37.445,11)
 A.lamp(g,-29.59,-16.581)
 A.lamp(g,-31.31,-29.553)
 A.lamp(g,-33.786,2.067)
 A.lamp(g,-26.662,21.96)
 A.lamp(g,-13.517,-31.811)
 A.lamp(g,5.291,-31.907)
 A.lamp(g,25.796,-36.471)
 A.bin(g,-28.946,-7.91)
 A.display(g,-34.814,-15.398,PI)
 A.seat(g,-29.871,5.183,Q)
 A.seat(g,-29.376,18.611,Q)
 A.seat(g,-28.337,27.433,Q)
 delivery(ctx,g,6.755,-32.387,0)
 delivery(ctx,g,9.341,-32.187,.029)
 g.frame(-28.346,12.422,-Q,()=>A.strip(g,0,0,12.529,-1,3,.926))
 A.strip(g,-17.567,-37.79,4.197,-1,0,.927)
 A.stand(g,[
    [-34.447,32.318,12.849,'willow'],[-28.489,31.175,8.972,'ginkgo'],
    [-28.369,21.317,12.224,'plane'],[-34.917,18.747,10.927,'willow'],
    [-28.233,12.671,7.958,'apple'],[-28.446,4.228,11.674,'ginkgo'],
    [-40.636,-4.461,11.718,'willow'],[-29.141,-5.193,7.849,'apple'],
    [-44.951,-12.966,9.632,'willow'],[-39.771,-17.723,7.178,'apple'],
    [-39.247,-23.281,12.761,'ginkgo'],[-41.061,-28.887,15.197,'plane'],
    [-36.183,-37.48,10.039,'scholar'],[-28.491,-37.176,9.963,'ginkgo'],
    [-20.451,-37.234,12.145,'plane'],[-1.784,-37.134,7.384,'apple'],
    [7.128,-37.456,9.631,'ginkgo'],[25.459,-37.862,10.639,'plane']
 ])
 A.drifts(g,[[-34.17,31.943,.871,0],[-28.112,22.961,1.106,3],
   [-28.377,4.218,1.118,3],[-39.155,-4.658,1.043,0],[-29.091,-5.547,1.16,3],
   [-37.829,-17.579,1.201,2],[-40.02,-23.628,1.614,3],[-39.628,-33.151,1.483,1],
   [-27.943,-37.221,1.11,3],[-2.386,-37.467,.993,2],[25.192,-37.45,1.146,3]])
 g.emit()
}
export function waveGarden(ctx){
 const b=buildings[439]
 // The recess in the front is part of the building footprint. Its paving
 // is the only ground in this hall that overlaps the original footprint.
 road(ctx,patch(ctx,'forecourt-439',b.x,b.z,b.a))
 water(ctx,patch(ctx,'stream-439',b.x,b.z,b.a))
}
