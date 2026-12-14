// 69 • Two different arrivals, a courtyard between the lecture rooms,
// and a walk to the classroom quarter through the south wing.
import {
  atelier,PI,Q,BOTH,row,k,sin,cos,blend,M,box,skin,slab,top,arc,rails,iron,pearl,ivory,soil,paving,
  kerbstones,plot,gutter,tuft,rack,bed,trees,signpost,courtPine
} from './sceneEastKit.js'
const flag=0xc0ad95,sandstone=0xc3b7a3,stone=0xafa08d,marble=0xd7c8b2,
 pewter=0x897f72,shadow=0x554c44,rail=0x736257,basalt=0x72685f
function northSteps(ctx,g){
 const t=ctx.garden,x=-39.354
 ctx.clear(g,-39.21,-41.981,73.112,15.987,true,true)
 ctx.walk(g,-39.511,-37.324,71.865,3.413,.136,sandstone)
 ctx.walk(g,x,-41.179,20.341,4.985,.155,0xae9f8c)
 ctx.walk(g,x,-46.713,19.911,6.624,.164,sandstone)
 for(const s of BOTH){
   const u=x+s*5.941,v=-38.674+s*.045
   courtPine(ctx,g,u,v,s>0?.868:1.117,s>0?2.978:.211,.178)
   top(g,u,.181,v,1.158,.961,soil,k.stone)
   for(const a of BOTH)top(g,u+.614*a,.184,v,.077,.985,pewter)
   top(g,x+7.214*s,.184,-44.092,.172,10.928,basalt)
   const W=15.532*s+x
   bed(ctx,g,W,-37.968,11.533,1.633,0,s>0?1:0,1.047,.233)
   t.fence(g,W,-38.614,11.419,0,.668,.251,'box')
   t.bowl(g,x+9.373*s,-37.899,'blush',1.047,.16)
   t.pole(g,x+11.448*s,-44.789,.163,1.219)
 }
 M(g,()=>{
   row(8,2.142,u=>top(g,x+u,.177,-44.068,.075,10.648,pewter))
   row(6,1.834,v=>top(g,x,.179,-44.13+v,19.839,.073,pewter))
   gutter(g,x,-39.059,12,0,.186)
 })
 ctx.walk(g,-38.869,-51.317,52.237,3.47,.148,flag)
 // The two paved cycle bays occupy the ends of the landing. Continue
 // their sill paving to the inner kerb of the service road.
 ctx.walk(g,-68.831,-46.898,11.784,6.547,.129,stone)
 ctx.walk(g,-9.284,-46.383,11.838,7.071,.131,stone)
 ctx.walk(g,-4.362,-37.072,8.611,3.626,.122,sandstone)
 ctx.walk(g,-78.456,43.128,7.216,15.773,.119,stone)
 bed(ctx,g,-21.216,-46.919,13.337,4.351,0,6,1.464)
 bed(ctx,g,-57.718,-47.048,13.124,4.062,0,1,1.218)
 rack(ctx,g,-69.42,-46.452,11,0,.667,.173)
 rack(ctx,g,-9.199,-45.953,11,.02,.711,.168)
 t.seat(g,-60.763,-49.678,PI,.151)
 t.seat(g,-22.243,-49.78,PI,.161)
 t.pot(g,-52.169,-49.559,PI,.155)
 t.bank(g,[-29.722,-44.917],[-5.941,-43.891],.181,.23,2,.438)
 t.bank(g,[-49.679,-49.641],[-63.073,-49.813],.173,.336,1,.643)
 trees(ctx,g,[[-60.282,-47.381,9.583,'apple',1,1.02,.271],[-22.387,-47.537,10.098,'ginkgo',0,1.087,.277],
    [-14.239,-50.587,9.218,'apple',0,.821,.138],[-72.161,-52.312,10.716,'ginkgo',1,1.412]])
 // The west service alley is crossed above head height by the glass link.
 ctx.walk(g,-78.729,.441,7.406,73.29,.132,stone)
 ctx.clear(g,-79.114,1.386,7.757,75.48,true,true)
 for(const z of [-20.787,-2.716,18.362,29.236])bed(ctx,g,-76.419,z,7.513,1.631,Q,z>0?1:4,1.057)
 rack(ctx,g,-80.314,-13.462,13,Q,.668,.159)
 rack(ctx,g,-80.292,9.731,16,Q,.662,.157)
 t.pole(g,-80.438,-25.871,.164,1.103)
 t.pole(g,-80.226,.936,.155,1.044)
 t.pole(g,-80.157,26.736,.157,1.067)
 trees(ctx,g,[[-77.049,-20.941,9.411,'ginkgo',0,.868,.264],[-76.671,17.857,7.018,'apple',0,.823,.278]])
}
function plaza(ctx,g){
 const t=ctx.garden
 ctx.clear(g,78.806,-2.173,40.652,54.706,true,true)
 ctx.walk(g,73.466,-1.706,31.994,29.985,.153,sandstone)
 ctx.walk(g,80.436,-25.056,10.502,17.573,.133,stone)
 ctx.walk(g,80.626,24.591,10.833,22.893,.139,stone)
 ctx.walk(g,86.607,1.931,4.076,74.165,.149,0xbaa995)
 ctx.walk(g,46.137,-34.591,58.991,4.594,.147,0xb6a695)
 ctx.walk(g,13.915,-24.418,5.633,15.752,.145,stone)
 // Large old ivory and red squares survive between the two magnolias.
 M(g,()=>{
   row(11,2.37,u=>top(g,75.766+u,.166,-1.781,.087,24.138,0x9b8871,k.stone))
   row(9,2.642,z=>top(g,75.673,.168,-1.774+z,25.648,.096,0x9d8977,k.stone))
   for(const s of BOTH){
      top(g,76.811,.169,-1.761+s*4.853,26.412,.151,0x827462)
      row(10,2.374,u=>top(g,76.833+u,.177,-1.761+s*5.131,2.181,.273,0xa66b4e))
   }
   row(5,1.327,u=>top(g,84.457+u,.177,-1.829,.361,8.113,0xb88b73))
 })
 for(const [s,d] of [[-1,5.438],[1,4.274]]){
    const z=-2.187+s*8.424
    const x=s>0?67.346:67.731
    bed(ctx,g,x,z,d,4.132,0,s>0?3:2,1.183,.331)
    t.grove(g,x,z,'apple',s>0?8.378:7.247,s>0?1:0,.356)
    tuft(ctx,g,x+.57,z+.41,.936,1.576,s>0?1:2,.345)
    t.seat(g,x,z-s*2.858,s>0?PI:0,.177)
    t.bowl(g,62.89,-1.81+s*6.413,'rose',1.137,.167)
    t.pot(g,71.057,z,Q,.191)
 }
 // Step down the height of the planting towards the granite letters.
 bed(ctx,g,76.892,-24.187,15.712,2.531,Q,5,1.096)
 bed(ctx,g,77.489,24.738,19.339,3.743,Q,4,1.244)
 bed(ctx,g,80.621,9.768,7.327,3.051,.059,6,1.14)
 bed(ctx,g,81.749,-12.981,9.868,3.178,-.034,0,1.107)
 t.flowering(g,81.848,10.556,5.612,1.245,.287,2,1.126,1)
 bed(ctx,g,36.627,-33.932,12.203,1.674,0,5,1.16)
 bed(ctx,g,63.693,-33.841,14.674,1.417,0,6,1.061)
 rack(ctx,g,23.05,-34.719,13,0,.688,.175)
 rack(ctx,g,51.283,-34.651,12,0,.693,.174)
 rack(ctx,g,84.693,25.339,14,Q,.695,.162)
 rack(ctx,g,84.37,-23.947,13,Q,.71,.161)
 t.pole(g,86.111,13.163,.158,1.064)
 t.pole(g,85.78,-7.803,.161,1.23)
 t.pole(g,80.384,-32.851,.146,1.254)
 t.pole(g,83.582,34.633,.145,1.17)
 t.pole(g,71.482,-13.584,.172,1.157)
 t.pole(g,72.172,10.496,.172,1.146)
 t.seat(g,80.332,7.624,PI,.172)
 t.seat(g,80.037,-10.811,0,.173)
 t.seat(g,80.313,27.133,-Q,.17)
 t.bank(g,[80.349,8.426],[87.784,8.413],.185,.209,0,.574)
 t.bank(g,[69.417,-8.843],[86.531,-10.371],.181,.083,2,.683)
 t.stops(g,87.598,-2.219,5,Q,1.934,.179)
 signpost(g,85.441,-15.472,-Q,['伟伦楼','舜德楼','明理楼'],1.111,.162)
 trees(ctx,g,[[79.277,-12.734,11.667,'ginkgo',1,1.026,.286],[84.943,-13.312,8.78,'apple',1,.83,.284],
    [81.469,9.698,12.881,'ginkgo',0,1.023,.282],[77.985,18.138,11.274,'ginkgo',1,1.11,.283],
    [77.47,29.016,10.057,'scholar',1,.919,.283],[75.571,-33.972,9.962,'apple',1,1.175,.161]])
}
function inner(ctx,g){
 const t=ctx.garden
 // A continuous field below the cross-walks fills the narrow triangular
 // gaps at the round auditorium. The true planting beds stand above it.
 ctx.walk(g,-5.287,-1.065,98.512,38.769,.116,0xab9d8c)
 ctx.walk(g,6.328,-27.137,20.873,17.814,.123,stone)
 ctx.walk(g,11.332,-17.238,6.864,41.876,.157,stone)
 ctx.walk(g,12.173,3.736,62.979,5.271,.162,flag)
 ctx.walk(g,-14.631,26.512,6.541,49.724,.167,sandstone)
 ctx.walk(g,-27.443,4.619,27.844,7.096,.157,flag)
 ctx.walk(g,-28.211,14.869,37.693,6.658,.14,stone)
 ctx.walk(g,-36.558,-7.815,5.637,24.315,.144,sandstone)
 ctx.walk(g,-16.341,-3.372,31.653,3.574,.149,sandstone)
 ctx.walk(g,6.788,-5.016,13.582,4.723,.152,sandstone)
 ctx.walk(g,29.516,-13.761,27.869,6.319,.147,sandstone)
 ctx.walk(g,39.386,.877,8.53,29.037,.148,sandstone)
 ctx.walk(g,17.446,14.963,52.221,6.739,.145,sandstone)
 ctx.walk(g,22.846,9.361,8.827,7.588,.15,stone)
 ctx.walk(g,-43.224,9.338,9.348,6.149,.133,sandstone)
 ctx.walk(g,-5.931,9.421,8.766,6.652,.151,flag)
 ctx.clear(g,7.316,-20.326,12.281,35.419,true,true)
 ctx.clear(g,-15.338,7.871,68.717,22.481,true,true)
 ctx.clear(g,29.416,2.93,27.726,30.902,true,true)
 // The curve of the lecture room leads round a mature clump of trees.
 // Seats pick up the radius of that turn, set back behind a low kerb.
 const arc1=arc(-13.299,-17.517,14.948,.15,PI-.133,22)
 const arc2=arc(-13.299,-17.517,17.316,.138,PI-.103,22)
 paving(g,[...arc1,...arc2.slice().reverse()],.151,0xb5a999)
 for(let i=0;i<arc1.length-1;i++){
    const p=arc1[i],q=arc1[i+1]
    kerbstones(g,p,q,.176,.174)
 }
 for(const a of [.811,1.041,2.149,2.363]){
    const x=-13.299+18.153*cos(a),z=-17.517+18.153*sin(a)
    t.seat(g,x,z,a-Q,.175)
    t.hedge(g,'yew',x+1.057*cos(a),z+1.157*sin(a),1.121,a,.034)
 }
 const island=[[14.871,-10.427],[32.701,-10.343],[34.683,-8.845],[34.864,-2.716],[33.774,.147],[28.812,.716],[17.252,.812],[14.927,-.453]]
 plot(g,island,.214,0x717347,0xc4b597,.193)
 ctx.clear(g,24.76,-4.738,19.864,11.281,true)
 t.driftShrubs(g,24.771,-7.91,18.239,.072,1.853,.242,1)
 t.driftShrubs(g,26.719,-1.745,11.499,-.173,1.536,.233,0)
 t.flowering(g,20.918,-.724,9.946,1.513,.246,1,1.066,3)
 t.flowering(g,29.721,-9.427,7.043,1.352,.241,3,1.286,0)
 t.stone(g,31.891,-2.739,2.173,.337,.215,0)
 t.stone(g,32.766,-2.337,1.497,.146,.214,1)
 bed(ctx,g,-31.513,-15.181,8.877,3.021,Q,4,1.291)
 bed(ctx,g,-43.441,-1.282,7.097,4.519,-.883,4,1.448)
 bed(ctx,g,-30.911,9.976,15.214,2.447,.028,2,1.185)
 bed(ctx,g,7.178,9.268,13.997,3.622,-.048,0,1.299)
 bed(ctx,g,31.943,9.944,9.47,4.32,0,6,1.347)
 bed(ctx,g,3.121,-27.635,12.028,5.944,Q,4,1.344)
 plot(g,[[.951,-19.846],[5.171,-19.846],[5.117,-9.022],[2.094,-8.167],[.657,-8.807]],.164,0x696540,stone,.142)
 plot(g,[[-35.333,-6.932],[-28.662,-6.923],[-26.317,-4.291],[-26.143,-1.431],[-35.365,-1.559]],.169,0x716a48,stone,.143)
 t.driftShrubs(g,2.284,-14.262,8.697,Q,1.412,.166,0)
 t.driftShrubs(g,-30.412,-4.316,6.883,-.074,1.248,.171,2)
 t.seat(g,18.721,1.524,0,.179)
 t.seat(g,31.552,1.644,0,.182)
 t.seat(g,30.482,12.689,0,.163)
 t.seat(g,-33.399,8.157,PI,.166)
 t.seat(g,-30.381,8.074,PI,.178)
 t.pot(g,16.643,1.181,0,.17)
 t.pot(g,-27.434,8.114,PI,.166)
 t.pot(g,-8.183,14.412,0,.166)
 t.pole(g,-33.427,.141,.173,1.174)
 t.pole(g,-19.833,9.638,.139,1.142)
 t.pole(g,3.219,-6.658,.172,1.129)
 t.pole(g,27.747,1.056,.166,1.203)
 t.pole(g,34.476,-11.861,.157,1.082)
 t.pole(g,23.883,6.197,.177,1.135)
 t.pole(g,-8.89,8.582,.165,1.112)
 t.pole(g,6.137,-25.314,.134,1.223)
 t.bank(g,[37.481,-8.811],[37.113,10.518],.174,-.547,1,.662)
 t.bank(g,[-34.247,1.995],[-19.421,2.369],.184,.352,2,.581)
 t.bank(g,[19.73,5.58],[34.643,5.338],.183,.123,0,.649)
 trees(ctx,g,[[18.136,-5.84,11.557,'apple',1,1.186,.249],[24.287,-5.515,15.663,'plane',0,1.46,.242],
    [31.182,-4.213,13.353,'scholar',1,1.191,.226],[5.017,9.173,11.196,'ginkgo',0,1.113,.286],
    [30.459,9.536,10.258,'apple',0,.963,.287],[-32.31,9.717,9.471,'apple',1,.951,.286],
    [-42.239,-1.842,13.784,'scholar',1,1.453,.279],[-31.597,-15.381,10.219,'ginkgo',0,1.144,.282],
    [-30.229,-4.283,12.347,'scholar',0,1.216,.174],[2.917,-30.133,11.113,'plane',1,1.263,.281],
    [2.913,-11.319,8.578,'apple',0,.941,.172]])
}
function parking(ctx,g){
 const t=ctx.garden
 // Facing the southern lane are the two ends of the underground car
 // park. Graded concrete, a dark floor and white railings give the
 // impression of a descending ramp without breaking the world plane.
 ctx.walk(g,-48.872,43.741,53.143,15.737,.132,0xaa9c8d)
 ctx.walk(g,-12.624,43.261,19.917,15.317,.143,flag)
 ctx.walk(g,33.031,38.339,83.496,5.451,.135,stone)
 ctx.clear(g,-42.18,42.234,68.216,18.398,true,true)
 ctx.walk(g,-50.694,35.227,49.17,2.344,.139,stone)
 for(const s of BOTH)g.frame(-49.867+11.214*s,44.625,s>0?-Q:Q,()=>{
   const d=16.12,w=4.61
   row(10,d/10,(z,j)=>{
      const c=blend(0x58534e,0x9c9181,j/9)
      top(g,0,.143,z,w,d/10+.015,c,k.metal)
   })
   for(const s of BOTH){
      slab(g,s*w*.5,.066,0,.34,1.006,d,0x90877d)
      top(g,s*w*.5,1.079,0,.417,d,0xb5a99a)
      rails(g,s*w*.5,1.114,-d*.5,s*w*.5,1.106,d*.5,12,0xe6dfd2,.741,.05,3)
   }
   slab(g,0,.046,-d*.5,w,.976,.312,0x575350)
   slab(g,0,.939,-d*.5,w,.159,.692,0x877e71)
   slab(g,2.269,.171,7.381,.472,1.321,.373,0xc78e44,k.metal)
   slab(g,-2.344,.159,7.267,.158,2.645,.167,iron,k.metal)
   box(g,-2.364,2.181,7.281,.861,.782,.141,0x306485,k.metal)
   M(g,()=>{
      if(s<0)g.sign('P',-2.367,2.54,7.381,.474,.56,pearl)
      else{
         skin(g,-2.367,2.277,7.373,.571,.533,0xa62e1e,k.wall)
         skin(g,-2.367,2.481,7.387,.49,.118,ivory)
      }
   })
 })
 bed(ctx,g,-49.765,44.674,5.378,4.153,0,4,1.158)
 bed(ctx,g,-7.549,44.084,9.477,3.334,Q,1,1.13)
 bed(ctx,g,43.288,37.227,13.132,1.798,0,4,1.091)
 rack(ctx,g,-35.773,49.329,24,0,.679,.17)
 rack(ctx,g,-65.874,49.452,17,0,.671,.168)
 rack(ctx,g,-66.963,39.712,16,0,.717,.166)
 rack(ctx,g,7.311,38.621,22,0,.664,.177)
 rack(ctx,g,57.421,38.532,16,0,.658,.167)
 t.pole(g,-74.983,42.173,.149,1.137)
 t.pole(g,-51.821,48.646,.153,1.151)
 t.pole(g,-22.083,48.962,.144,1.281)
 t.pole(g,-1.396,39.684,.157,1.115)
 t.pole(g,61.612,40.716,.143,1.132)
 t.pot(g,-20.081,38.182,0,.17)
 t.seat(g,-9.876,44.247,Q,.163)
 t.driftShrubs(g,11.377,43.411,18.473,.027,1.483,.034,2)
 t.flowering(g,43.383,41.046,12.891,2.066,.052,1,1.221,1)
 tuft(ctx,g,49.757,47.642,1.668,.14,1)
 tuft(ctx,g,59.877,44.119,1.427,-.784,0)
 trees(ctx,g,[[-7.587,45.574,9.742,'ginkgo',1,.961,.288],[42.441,44.511,12.148,'scholar',1,1.371],
    [56.032,46.989,10.361,'ginkgo',1,1.204],[65.484,43.187,8.928,'apple',0,1.023]])
}
export function semCourt(ctx){
 const g=atelier(ctx,69,'69-court')
 northSteps(ctx,g)
 plaza(ctx,g)
 inner(ctx,g)
 parking(ctx,g)
 g.emit()
}
