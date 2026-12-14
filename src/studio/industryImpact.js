// Four successive survey setbacks across the 100 m long collision lab.
// The high volume has a very shallow east-west ridge. The lower blocks
// carry the complex roofline visible between the two service lanes.
import {
 PI,Q,BOTH,k,row,M,area,top,skin,post,slab,box,bead,roof,
 bays,foyer,entrance,downlight,air,condensers,roofHatch,
 title,square,flagsLane,paving,gutter,kerbstones
} from './techKit.js'
import {cowls,trunkMain} from './techMechanical.js'
import {parking,margin} from './techGround.js'
import {stopped} from './residencesCars.js'
import {
 facility,vehicleDoor,clerestory,trusses,roofline,rainwater,smoke,teal,ivory
} from './industryKit.js'

const clay=0x9b5745,faded=0xaa6851,cap=0xb2aca1,stone=0xc0b6a4,
      grey=0x797f77,frame=0x525a55,cream=0xd9ceb5,edge=0x918e82,
      steel=0x5a635f,red=0x8f4d3d,iron=0x53686b,doorBlue=0x69818a
const high=9.584,second=8.382,third=7.181,eastern=7.913,link=5.163
const glazing={c:faded,glass:teal,metal:frame,ww:.626,wh:.496,seam:0,kind:k.brick,depth:.237}
const plaster={...glazing,c:stone,kind:k.wall}
const lights={wall:clay,trim:frame,height:1.94,above:1.982,piers:.19,lights:4,pane:.684,cap}

// Low bollards keep the opening clear. The high rolls and separate upper
// windows follow the end wall in the campus visit photograph.
function stops(g,w){
 M(g,()=>{
    for(const s of BOTH){
       const x=s*(w*.5-.039)
       g.cyl(x,.151,.457,.133,.121,.831,0x575856,8,k.metal)
       for(const y of [.448,.758])g.cyl(x,y,.457,.134,.136,.138,0xd5af59,8,k.metal)
    }
 })
}
function loading(ctx,g,w,h,colour=clay){
 const n=5,p=w/n
 const gate=p+.484,run=(w-gate)*.5,u=(w+gate)*.25
 for(const s of BOTH)g.frame(s*u,0,0,()=>{
    clerestory(g,run,h,2,{...lights,wall:colour})
    rainwater(g,s*run*.386,h,.229)
 })
 vehicleDoor(ctx,g,gate,4.762,{hue:0x8d938d,lintel:0,over:.481})
 clerestory(g,gate,h,1,{...lights,base:4.773,wall:colour,plinth:0,pane:.741})
 for(const s of BOTH){
    const x=s*(gate*.5+.17)
    slab(g,x,.042,.033,.532,h-.117,.379,colour,k.brick)
    slab(g,x,.063,.124,.554,.726,.263,edge)
 }
 stops(g,gate)
 box(g,0,h-.413,.076,w+.171,.16,.344,stone)
 M(g,()=>{
    skin(g,0,h-.506,.041,w,.068,red,k.brick)
    for(const s of BOTH)bead(g,s*run*.5,h-1.963,.046,run-.267,.124,.231,cap)
 })
}
function first(ctx,g){
 const x=-36.573,w=26.854,d=25.98
 g.frame(x,12.99,0,()=>loading(ctx,g,w,high))
 g.frame(-50,0,Q,()=>loading(ctx,g,d,high,faded))
 g.frame(x,-12.99,PI,()=>{
    clerestory(g,w,high,5,{...lights,pane:.593})
    bead(g,0,high-.381,.053,w,.18,.37,stone)
    for(const x of [-10.411,10.411])rainwater(g,x,high,.154)
 })
 g.frame(-23.145,0,-Q,()=>{
    skin(g,0,second-.032,0,d,high-second+.044,clay,k.brick)
    bays(g,4.718,.033,second-.027,2,1,{...glazing,x:-10.631,c:clay,ww:.438})
    bead(g,0,high-.391,.041,d,.128,.274,stone)
 })
 trusses(g,x,0,w,d,high,1.259,0x606e74,{wall:clay,edge:0x9c9f91,wide:1.368,side:.371,end:.297})
 // Just two visible caps near the eastern verge.
 for(const z of [1.825,3.663]){
    const y=high+1.259*(1-z/13.361)
    slab(g,-25.189,y-.175,z,1.163,.197,1.146,edge,k.metal)
    cowls(ctx,g,-25.189,y+.019,z,1,0,.846)
 }
}
function middle(ctx,g){
 const x=-10.68,w=24.93,d=21.268,h=second
 g.frame(x,8.276,0,()=>{
    const p=w/6
    row(6,p,(u,i)=>g.frame(u,0,0,()=>{
       const door=i===2
       if(door){
          entrance(ctx,g,0,.021,p,3.612,{risers:2,doorCount:2,metal:frame,glass:smoke,
             wing:.431,depth:2.478,blade:cream,base:.152})
          skin(g,0,3.619,0,p,.539,faded,k.brick)
       }else bays(g,p,.024,h*.5-.024,1,1,{...glazing,wh:.456})
    }))
    bays(g,w,h*.5,h*.5,1,6,{...glazing,ww:.687})
    bead(g,0,h*.5-.074,.039,w,.184,.234,stone)
    roofline(g,w,h,faded,{edge:cap,up:.341})
    // The name is on a small timber tablet, separated from the doors.
    bead(g,-2.082,3.479,2.668,4.479,.611,.158,0x634b43,k.wood)
    title(g,'汽车碰撞实验室',-2.082,3.77,2.783,3.536,.439,ivory)
    for(const v of [-8.327,4.16,11.937])rainwater(g,v,h,.19)
    for(const v of [-10.081,9.327])air(ctx,g,v,4.639,.113)
 })
 g.frame(1.785,-2.358,-Q,()=>{
    skin(g,7.229,link-.021,0,6.806,h-link+.044,faded,k.brick)
    skin(g,-1.442,third-.01,0,10.536,h-third+.034,faded,k.brick)
    skin(g,-8.672,.016,0,3.927,h-.013,faded,k.brick)
    roofline(g,d,h,faded,{up:.34})
 })
 g.frame(x,-12.99,PI,()=>{
   clerestory(g,w,h,5,{...lights,wall:faded,lower:.376,above:.987,height:1.826})
   roofline(g,w,h,faded,{up:.356})
   for(const v of [-7.464,7.464])rainwater(g,v,h,.284)
 })
 roof(g,area(x,-2.358,w,d),h,0x908e82)
 M(g,()=>{
   row(7,2.591,v=>top(g,x,h+.016,v-2.392,w-.618,.065,0x77756d,k.roof))
   row(2,11.746,u=>top(g,x+u,h+.022,-2.21,.093,d-.695,0xadaba1,k.roof))
 })
 trunkMain(g,[[-21.734,-4.437],[-21.734,-11.579],[-16.228,-11.579]],h,.598,.314,0x989a8d)
 cowls(ctx,g,-18.879,h,-10.026,2)
 cowls(ctx,g,.477,h,-5.592,2,Q,.884)
}
function porch(ctx,g){
 // The bright projecting ledge at the third step stays open on three
 // sides. Its two inner posts are kept clear of the loading doors.
 const span=14.409,depth=3.649,x=9.029,h=4.409
 g.frame(x,4.352,0,()=>{
    box(g,0,h,depth*.5,span,.217,depth+.183,0xdedbd0,k.metal)
    bead(g,0,h-.143,depth-.021,span+.071,.232,.278,0xc4c2b5,k.metal)
    row(4,(span-.544)/3,(u,i)=>{
       post(g,u,.146,depth-.345,.179,h-.047,.181,cap,k.metal)
       slab(g,u,.111,depth-.345,.363,.534,.393,0x9d998b)
       M(g,()=>{
          g.beam([u,h-.812,depth-.347],[u,h-.131,depth-1.178],.067,cap,5,k.metal)
          bead(g,u,h-.164,depth*.5,.16,.164,depth-.193,cap,k.metal)
       })
       if(i>0)downlight(ctx,g,u-2.283,h,depth*.641,.292,.112)
    })
    M(g,()=>row(16,.881,u=>top(g,u,h+.229,depth*.5,.046,depth+.161,0xb4b3ab,k.metal)))
 })
}
function centre(ctx,g){
 const w=22.982,x=13.275,h=third,d=10.537
 g.frame(x,4.352,0,()=>{
    const p=w/5
    row(5,p,(u,i)=>g.frame(u,0,0,()=>{
       if(i===1||i===4)vehicleDoor(ctx,g,p,4.007,{hue:doorBlue,
           over:i===1?0:.569,lit:i===4,lintel:.732,panes:4})
       else bays(g,p,.022,3.992,1,1,{...plaster,ww:.677})
    }))
    clerestory(g,w,h,5,{wall:stone,kind:k.wall,above:.771,base:4.005,
       height:1.578,pane:.74,piers:.083,trim:frame})
    roofline(g,w,h,stone,{up:.244,edge:edge,depth:.19})
    rainwater(g,6.832,h,.219)
 })
 porch(ctx,g)
 g.frame(x,-6.184,PI,()=>{
    skin(g,0,link-.031,0,w,h-link+.052,stone)
    roofline(g,w,h,stone,{up:.226})
 })
 roof(g,area(x,-.916,w,d),h,0x898b80)
 M(g,()=>row(10,2.092,u=>top(g,x+u,h+.01,-.932,.052,d-.306,0x747771,k.roof)))
 cowls(ctx,g,3.087,h,-3.174,2,Q,.816)
 // The rear strip is split at the small silver roof.
 g.frame(x,-12.99,PI,()=>{
    bays(g,w,.017,link-.011,1,6,{...glazing,ww:.582,wh:.377})
    roofline(g,w,link,faded,{up:.232})
    rainwater(g,-7.832,link,.218)
 })
 roof(g,area(x,-9.586,w,6.809),link,0x807c6e)
 roofHatch(g,5.823,link,-9.489,6.563,5.226,1.263,0x939894,0xb5c5cc)
 trunkMain(g,[[10.023,-11.292],[16.819,-11.292],[16.819,-7.576],[22.595,-7.576]],link,.916,.662)
 condensers(ctx,g,12.113,link,-7.875,3,0,.812)
 cowls(ctx,g,22.247,link,-10.412,1)
}
function rear(ctx,g){
 const short=3.877,back=5.938
 for(const [a,b,h,west] of [[24.765,40.79,short,true],[40.79,50,back,false]]){
    const x=(a+b)*.5,w=b-a
    g.frame(x,-12.99,PI,()=>{
       if(west){
          for(const s of BOTH)bays(g,(w-2.683)*.5,.033,h-.011,1,2,{...plaster,x:s*(w+2.683)*.25})
          foyer(ctx,g,0,.143,.014,2.699,h-.144,2,steel,teal)
       }else bays(g,w,.019,h-.016,1,2,{...glazing,wh:.388})
       roofline(g,w,h,west?stone:clay,{edge,up:.259})
    })
    roof(g,area(x,-9.593,w,6.794),h,west?0x6d6d64:0x898473)
    g.frame(x,-6.196,PI,()=>{
       clerestory(g,w,eastern,west?3:2,{...lights,above:.924,height:west?1.82:.655,
            base:h,plinth:0,piers:0})
       roofline(g,w,eastern,clay,{up:.237})
    })
 }
 g.frame(24.765,-9.591,-Q,()=>{
    skin(g,0,short-.04,0,6.807,link-short+.041,faded,k.brick)
    roofline(g,6.807,link,faded,{up:.233})
 })
 g.frame(40.79,-9.591,Q,()=>{
    skin(g,0,short-.04,0,6.807,back-short+.051,faded,k.brick)
    roofline(g,6.807,back,faded,{up:.253})
 })
 g.frame(50,-9.591,-Q,()=>{
    bays(g,6.807,.038,back-.021,1,2,{...glazing,wh:.381})
    roofline(g,6.807,back,faded,{up:.25})
 })
 cowls(ctx,g,48.366,back,-11.312,2)
}
function east(ctx,g){
 const w=25.235,d=15.586,x=37.3825,h=eastern
 g.frame(x,9.389,0,()=>{
    const p=w/5
    row(5,p,(u,i)=>g.frame(u,0,0,()=>{
       if(i===3)vehicleDoor(ctx,g,p,4.32,{hue:iron,hinged:true,over:.872,lintel:.884})
       else bays(g,p,.021,4.316,1,1,{...glazing,c:clay,ww:.53})
    }))
    clerestory(g,w,h,5,{...lights,base:4.321,plinth:0,height:1.716,above:1.016,piers:0,pane:.633})
    bead(g,0,4.341,.037,w,.19,.237,cap)
    roofline(g,w,h,clay,{edge,up:.243})
    for(const v of [-7.628,2.388])rainwater(g,v,h,.197)
 })
 g.frame(24.765,1.597,Q,()=>{
    skin(g,-2.531,third-.053,0,10.544,h-third+.064,clay,k.brick)
    bays(g,5.047,.026,h-.021,2,1,{...glazing,x:5.275,c:clay})
    roofline(g,d,h,clay,{up:.241})
 })
 g.frame(50,1.597,-Q,()=>{
    clerestory(g,d,h,3,{...lights,lower:.401,height:1.711,above:.994})
    roofline(g,d,h,clay,{up:.245})
    rainwater(g,-6.571,h,.241)
 })
 roof(g,area(x,1.597,w,d),h,grey)
 M(g,()=>row(5,2.579,v=>top(g,x,h+.017,1.586+v,w-.57,.054,0x6a6b62,k.roof)))
 trunkMain(g,[[47.64,-3.684],[47.64,7.628],[44.334,7.628]],h,.663,.448)
 cowls(ctx,g,46.638,h,2.493,2,Q,.865)
 rear(ctx,g)
}
function forecourt(ctx){
 const g=facility(ctx,667,'apron'),t=ctx.garden
 // The roadway runs diagonally across all four setbacks. Use one
 // continuous polygon, leaving its southern edge on the existing kerb.
 const loop=[[-53.951,20.218],[48.832,16.175],[54.279,13.552],[54.279,-15.992],
    [50,-15.992],[50,9.388],[24.765,9.388],[24.765,4.352],[1.785,4.352],
    [1.785,8.276],[-23.145,8.276],[-23.145,12.99],[-50,12.99],[-50,-14.767],[-53.951,-14.767]]
 paving(g,loop,.117,0xb1a492)
 ctx.clear(g,-.492,11.972,108.919,16.358,true,false)
 ctx.clear(g,-51.928,-.011,4.146,29.667,true,false)
 ctx.clear(g,52.248,-.911,4.317,30.756,true,false)
 square(ctx,g,-.268,-13.856,100.515,1.768,.129,0xb2a696)
 square(ctx,g,39.549,-16.316,29.464,3.374,.134,0xb7aa9c)
 // Door pads, bike rails and two silver cars against the west wall.
 const cars={parts:{repeat:ctx.stock.put}}
 for(const [z,a,model] of [[-8.614,Q,0],[5.851,-Q,1],[11.559,Q,0]]){
    stopped(cars,g,-51.72,z,a+.032,.992,model,.14)
    M(g,()=>top(g,-53.039,.142,z,.091,5.317,0xe2d7c1,k.paint))
 }
 square(ctx,g,-36.551,16.321,7.661,6.782,.146,0xc3b6a1,0,2.338)
 gutter(g,-36.577,14.294,9,0,.168)
 for(const s of BOTH){
    const x=-36.572+s*3.103
    top(g,x,.167,16.312,.098,5.497,0xe5d7b4,k.paint)
 }
 top(g,-36.531,.165,18.897,6.312,.133,0xe5d7b4,k.paint)
 kerbstones(g,[-49.643,19.926],[-40.725,19.573],.187,.16,stone)
 margin(ctx,g,-46.489,15.753,6.084,2.694,0,.978,6,{fence:true})
 t.drift(g,-45.723,17.444,.132,.012,.887,1)
 t.pole(g,-41.043,14.203,.135,.876)
 parking(ctx,g,-27.765,14.986,9,0,{space:.677,miss:.26,y:.155})
 flagsLane(ctx,g,-12.778,13.313,5.768,10.084,0,.153,0xc5b49e)
 gutter(g,-12.694,11.168,6,0,.175)
 for(const [x,z,w] of [[-19.487,11.18,6.062],[-4.979,11.217,8.463],[19.051,11.178,4.384]]){
    margin(ctx,g,x,z,w,3.814,0,1.032,x>0?5:1,{rocks:false})
    t.grove(g,x+.324,z,x<-15?'apple':'scholar',x>0?9.651:x<-15?6.117:7.918,0,.229)
 }
 t.bowl(g,-15.375,9.346,'coral',.921,.17)
 t.bowl(g,-10.182,9.315,'coral',.908,.176)
 t.seat(g,-5.407,13.846,0,.137)
 t.pot(g,-3.737,13.907,.028,.139)
 square(ctx,g,9.022,6.423,14.555,4.289,.147,0xcbbfa9,0,1.325)
 gutter(g,8.799,8.67,14,0,.164)
 for(const x of [6.553,11.164])top(g,x,.155,12.052,.094,5.581,0xe0cfab,k.paint)
 margin(ctx,g,31.362,12.031,11.857,3.419,0,.942,6,{fence:true})
 t.trail(g,32.278,13.391,8.217,0,.257,'violet',.874)
 square(ctx,g,42.507,12.831,6.676,6.982,.138,0xbcae99,0,2.225)
 gutter(g,42.517,11.003,7,0,.162)
 t.pole(g,47.174,11.519,.132,.855)
 parking(ctx,g,51.846,-3.277,13,Q,{miss:.269,space:.658})
 t.driftShrubs(g,55.518,-1.826,22.146,Q,1.068,.042,0)
 t.driftShrubs(g,38.247,-19.783,17.808,0,1.105,.028,1)
 // Narrow pale awning on the east edge of the orthophoto.
 box(g,51.387,2.664,-3.441,2.987,.187,12.757,0xd0cebd,k.metal)
 row(5,3.056,v=>{
    post(g,52.571,.133,-3.443+v,.103,2.557,.099,steel,k.metal)
    M(g,()=>bead(g,51.396,2.573,-3.439+v,2.897,.127,.109,steel,k.metal))
 })
 g.emit()
}
export function impact(ctx){
 const g=facility(ctx,667)
 first(ctx,g)
 middle(ctx,g)
 centre(ctx,g)
 east(ctx,g)
 g.emit()
 forecourt(ctx)
}
