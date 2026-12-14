// Flower shop • public footway to the south, planted side terrace and
// a seam of small grey roofs in the old print works to the north.
import {
  atelier,k,PI,Q,BOTH,row,round,M,box,slab,top,bead,post,segment,area,coping,roof,roofHatch,
  condensers,gable,kerbstones,pathStones,gutter,bed,rack,tuft,trees,gravel,sand
} from './sceneEastKit.js'
import {elevation,porch,air} from './sceneEastPanels.js'
import {table,railing,patio,sconce} from './sceneEastCoffeeKit.js'
const tile=0xb19f82,panel=0xc4b59e,honey=0x8b6747,creamStone=0xd7c1a4,
 postRed=0x92523d,brick=0x995f46,clay=0xad7459,ironwood=0x634031,
 timber=0x80543c,shingle=0x77726a,clad=0x8b8578,green=0x55695b,
 glass=0x638085,brassWire=0xb79558
function kerb(ctx,g){
 const t=ctx.garden
 ctx.walk(g,-.017,19.488,38.37,2.646,.139,sand,-.022)
 ctx.walk(g,-17.956,-.511,3.756,40.496,.128,tile)
 ctx.walk(g,-17.075,4.638,2.927,25.558,.141,gravel)
 ctx.sight(g,-.061,30.377,19.175,10.746)
 ctx.clear(g,.318,18.853,36.529,4.464,true,true)
 kerbstones(g,[-19.367,21.365],[18.848,20.319],.144,.177,panel)
 gutter(g,.773,19.479,4,0,.172)
 M(g,()=>row(26,1.332,x=>top(g,x,.155,19.416-x*.022,.028,2.543,0x907a63)))
 for(const [x,z,h] of [[-16.896,16.092,7.812],[-17.719,-5.429,8.286]]){
    bed(ctx,g,x,z,4.892,1.351,Q,4,.896,.23)
    t.grove(g,x,z,'apple',h,0,.234)
 }
 t.pole(g,-17.384,19.636,.146,.977)
 t.pot(g,-17.831,18.732,.076,.146)
 t.pole(g,16.474,19.146,.151,.943)
 t.bank(g,[-15.691,19.879],[-5.317,19.669],.166,.068,1,.746)
 t.bank(g,[5.971,19.591],[16.181,19.413],.173,.096,0,.763)
 t.fence(g,-17.492,-14.962,5.783,Q,1.047,.137)
 t.driftShrubs(g,-14.463,30.966,10.629,-.038,1.254,.03,1)
 t.driftShrubs(g,8.112,30.456,6.883,.268,1.141,.031,0)
}
function dining(ctx,g){
 const t=ctx.garden
 ctx.clear(g,21.372,-.371,11.569,42.516,true,true)
 ctx.walk(g,21.298,.117,10.853,39.828,.138,tile)
 ctx.walk(g,33.022,14.131,13.496,2.992,.129,sand)
 ctx.walk(g,31.247,-7.381,13.822,2.927,.135,sand)
 ctx.walk(g,25.416,1.122,3.014,39.74,.141,0xbea58b)
 ctx.walk(g,20.391,14.195,9.711,3.644,.156,sand)
 ctx.walk(g,20.452,-7.276,9.843,3.792,.158,sand)
 pathStones(g,20.083,5.417,7.328,13.239,.156,0xb1987d,true)
 bed(ctx,g,17.663,4.594,12.173,1.807,Q,1,.956)
 bed(ctx,g,23.592,4.179,11.819,1.501,Q,6,.946)
 bed(ctx,g,17.631,-13.968,7.897,2.223,Q,4,1.163)
 bed(ctx,g,23.421,-13.557,6.841,1.92,Q,0,.871)
 bed(ctx,g,21.218,18.182,6.359,2.711,0,1,1.251)
 bed(ctx,g,27.635,.914,6.112,2.119,Q,3,1.153)
 bed(ctx,g,29.437,18.125,7.483,2.091,0,6,1.161)
 railing(ctx,g,23.148,3.794,11.918,-Q,.172)
 railing(ctx,g,20.701,11.732,3.646,0,.162)
 for(const [x,z,a,m] of [[20.813,.29,.113,0],[20.596,3.132,.104,1],[20.849,6.432,-.187,0],[20.629,9.389,.011,1]]){
   table(ctx,g,x,z,a,.175,m,1.027)
 }
 t.bowl(g,22.431,10.723,'violet',1.052,.181)
 t.bowl(g,22.537,-.847,'daisy',.873,.186)
 t.bowl(g,18.761,-2.027,'blue',.891,.149)
 t.pot(g,23.818,11.162,-Q,.159)
 t.pole(g,24.065,16.315,.148,1.162)
 t.pole(g,25.188,-4.228,.159,1.188)
 t.pole(g,24.349,-17.159,.143,1.087)
 t.pole(g,32.863,12.423,.088,1.174)
 t.pot(g,24.241,-10.447,Q,.151)
 t.seat(g,20.084,16.446,PI,.157)
 t.seat(g,28.884,16.591,PI,.071)
 patio(ctx,g,18.093,11.394,-Q,.165)
 rack(ctx,g,21.069,-13.486,11,-Q,.659,.159)
 rack(ctx,g,20.593,-3.214,4,-Q,.684,.168)
 rack(ctx,g,30.489,8.983,9,Q,.656,.152)
 t.bank(g,[24.493,7.612],[24.447,13.231],.176,.088,1,.518)
 for(const [x,z,h,kind,j,r,y] of [[23.539,3.677,10.889,'ginkgo',1,.852,.281],
   [21.176,18.318,9.683,'apple',0,.952,.282],[17.623,-15.699,10.068,'scholar',1,.964,.281],
   [28.751,18.247,12.269,'plane',0,1.167,.29],[27.735,1.634,8.566,'apple',0,.879,.282]
 ])t.grove(g,x,z,kind,h,j,y)
 t.driftShrubs(g,31.338,-10.676,6.371,-.114,1.518,.031,2)
 t.driftShrubs(g,34.064,8.121,7.532,1.387,1.122,.052,0)
 tuft(ctx,g,31.432,2.769,1.157,.123,3)
 tuft(ctx,g,35.335,-5.004,1.416,-.371,2)
}
function roofedLane(ctx,g,x,z,w,d,y){
  // Keep the open lane under the roofs. The winter orthophoto shows
  // two long metal strips across this court. They carry no new names.
  const r=round(w/5.46),p=w/r
  g.frame(x,z,0,()=>{
     ctx.walk(g,0,0,w+.35,d+.311,.124,0xa18c75)
     gable(g,0,y,0,w+.419,d+.449,.588,shingle,{facing:ironwood,metal:true,trim:.171,top:false})
     slab(g,0,y+.547,0,w+.484,.136,.187,0x918779,k.metal)
     for(const s of BOTH){
        const v=s*(d*.5-.149)
        box(g,0,y-.268,v,w,.233,.173,timber,k.wood)
        row(r+1,p,u=>{
           post(g,u,.126,v,.176,y-.233,.184,ironwood,k.wood)
           slab(g,u,.064,v,.298,.398,.301,sillStone)
           M(g,()=>{
              for(const i of BOTH)if(Math.abs(u+p*i*.518)<w*.5+.01)
                 segment(g,[u,y-.953,v],[u+i*.918,y-.183,v],.112,timber,k.wood)
           })
        })
        M(g,()=>row(3,.773,u=>bead(g,0,y-.013,(u+1.223)*s,w,.097,.122,timber,k.wood)))
     }
     row(r+1,p,u=>box(g,u,y-.437,0,.157,.193,d-.127,timber,k.wood))
     for(const u of [-1,1])sconce(ctx,g,u*(w*.5-p),y-.797,d*.5+.023,.742,.128)
     for(const u of [-1,1])M(g,()=>segment(g,[u*w*.5,.154,-d*.5+.141],[u*w*.5,y-.423,d*.5-.153],.118,timber,k.wood))
  })
}
const sillStone=0xc0aa89
function printers(ctx,g){
 const t=ctx.garden
 ctx.walk(g,-1.233,-35.019,34.636,31.293,.114,0xa18e76)
 ctx.walk(g,18.373,-36.749,4.872,37.451,.134,sand)
 ctx.walk(g,-10.391,-21.685,17.141,4.858,.128,gravel)
 ctx.walk(g,1.681,-21.766,11.731,5.431,.139,panel)
 ctx.walk(g,13.113,-22.538,12.549,5.74,.129,sand)
 ctx.walk(g,-7.734,-56.702,20.594,5.488,.126,sand)
 ctx.walk(g,7.419,-56.384,11.359,5.167,.132,tile)
 ctx.clear(g,-1.533,-38.621,35.177,38.757,true,true)
 roofedLane(ctx,g,-.783,-52.128,29.815,5.872,3.062)
 roofedLane(ctx,g,-1.732,-27.681,27.668,5.377,3.379)
 // A pale square roof, dark return and three light caps in the middle.
 const x=-8.479,z=-37.184,w=12.824,d=9.857,H=4.137
 const outline=area(x,z,w,d)
 for(const s of BOTH){
    g.frame(x,z+s*d*.5,s===1?0:PI,()=>{
       elevation(g,w,.048,H-.048,1,{c:s===1?clay:brick,kind:'brick',glass,trim:green,n:4,ww:.717,wh:.556})
       if(s>0)for(const u of [-4.831,4.298])air(ctx,g,u,3.256,.078,0,.773)
    })
    g.frame(x+s*w*.5,z,s===1?-Q:Q,()=>{
       elevation(g,d,.072,H-.076,1,{c:clay,kind:'brick',glass,trim:green,n:3,ww:.544,wh:.593})
       if(s>0)porch(ctx,g,0,.329,.821,2.898,2.637,2,green,glass,{depth:1.198,shade:clad,doorColor:0})
    })
 }
 roof(g,outline,H,0x968a7b)
 coping(g,outline,H,.211,honey)
 roofHatch(g,-11.069,H,z,5.617,6.738,.412,panel,panel)
 condensers(ctx,g,-4.517,H,-39.346,2,0,.868)
 for(const [x,z,n,a] of [[-10.723,-53.182,12,0],[7.083,-53.114,13,0],[-8.291,-27.917,13,0],[7.029,-27.919,11,0],[-12.316,-21.549,9,0]]){
   rack(ctx,g,x,z,n,a,.669,.137)
 }
 bed(ctx,g,7.965,-40.123,10.737,5.641,0,4,1.653)
 bed(ctx,g,6.231,-33.891,6.865,1.997,0,1,1.117)
 bed(ctx,g,-12.991,-45.712,4.657,2.291,0,0,1.217)
 bed(ctx,g,-2.288,-47.282,9.419,2.374,0,4,1.161)
 t.pot(g,1.488,-35.182,-Q,.142)
 t.pole(g,.181,-43.164,.13,1.237)
 t.pole(g,14.924,-25.279,.13,1.014)
 t.pole(g,11.626,-49.043,.133,1.013)
 t.seat(g,8.129,-36.726,0,.135)
 t.seat(g,4.882,-36.731,0,.13)
 t.seat(g,6.189,-43.729,PI,.131)
 t.bank(g,[2.452,-36.849],[11.121,-36.877],.159,.069,2,.566)
 trees(ctx,g,[[-12.977,-45.414,8.142,'apple',1,.798,.266],[-2.841,-47.143,9.684,'ginkgo',0,.966,.278],
    [4.455,-40.499,9.881,'scholar',0,1.323,.283],[10.418,-39.354,11.768,'plane',1,1.282,.286]])
 for(const [z,w] of [[-50.047,13.544],[-36.377,6.814],[-24.572,9.183]]){
   t.driftShrubs(g,23.26,z,w,Q,1.422,.053,1)
 }
}
export function flowerCourt(ctx){
 const g=atelier(ctx,171,'171-court')
 kerb(ctx,g)
 dining(ctx,g)
 g.emit()
 const yard=atelier(ctx,171,'171-print')
 printers(ctx,yard)
 yard.emit()
}
