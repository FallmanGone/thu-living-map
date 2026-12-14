// The small public park across the avenue is 荷清园. Its south side has
// a blue-grey enclosure, a plum-coloured exercise yard and a much wider
// open lawn. The water pavilion of the north park is outside this tile.
import {PI,Q,TAU,duo,level,max,min,cos,sin,rule,rowOf,row,skin,slab,lip,post,top,stone,tin,path,
   road,mark,pad,ribbon,thicket,verge,trees,rocks,pot,furnish,surface,layout} from './northKit.js'
import {copses,trail,sweep,stones,plot,border,grass} from './northPaths.js'
import {tiled} from './northSchoolWalks.js'
import {bikeRoof} from './northLanes.js'
const paint=0xe5dec9,net=0x4b4959,grape=0x725280,rust=0xb25839,blue=0x365b82
const oval=(x,z,w,d,n=27)=>Array.from({length:n},(_,i)=>[x+w*cos(i*TAU/n),z+d*sin(i*TAU/n)])

// The road atlas stops at z=-1200, just before one roof. Continue only
// the affected portion of the existing park paths, using the survey's
// own vertices, as far as the next turn in the trees.
export function tail(ctx,g,i,start,end){
 const [q,w]=layout.roads[i],wide=w>3,c=wide?0x867f76:0xc6b692,k=wide?road:path
 const h=wide?.074:.071
 for(let j=start;j<min(q.length-1,end);j++){
    let p=q[j],u=q[j+1]
    const z=-1199.953
    if(min(p[1],u[1])>z)continue
    if(max(p[1],u[1])>z){
       const x=p[0]+(u[0]-p[0])*(z-p[1])/(u[1]-p[1])
       if(p[1]>z)p=[x,z]
       else u=[x,z]
    }
    rule(g,p,u,L=>{
       const H=h+j%2*.0046
       surface(g,()=>{
          top(g,0,H,0,L,w,c,k)
          g.cap([oval(L/2,0,w/2,w/2,14)],h-.006,c,k)
          g.cap([oval(-L/2,0,w/2,w/2,14)],h-.007,c,k)
          for(const s of duo){
             slab(g,0,0,s*w/2,L,.094,.135,0x9a8c78,stone)
             level(g,146,()=>top(g,0,.102,s*w/2,L,.167,0xb7a895,stone))
          }
       })
       ctx.clear(g,0,0,L,w+.16)
    })
 }
}
function table(g){
 const w=2.74,d=1.523
 slab(g,0,.682,0,w,.079,d,blue,tin)
 for(const s of duo){
    top(g,s*(w/2-.03),.767,0,.042,d,paint,tin)
    top(g,0,.768,s*(d/2-.03),w,.039,paint,tin)
    slab(g,0,.719,.844*s,.053,.247,.048,rust,tin)
    for(const t of duo){
       slab(g,.951*s,.034,.554*t,.194,.062,.193,0x5c5347,tin)
       g.beam([s*.97,.055,t*.546],[s*.753,.356,t*.546],.064,rust,5,tin)
       g.beam([s*.753,.356,t*.546],[s*.246,.649,t*.546],.066,rust,5,tin)
       g.beam([s*.753,.356,t*.546],[s*1.256,.699,t*.546],.042,rust,5,tin)
    }
    slab(g,0,.509,s*.545,1.034,.103,.063,rust,tin)
    slab(g,s*.754,.309,0,.063,.117,1.15,rust,tin)
 }
 top(g,0,.766,0,w,.031,paint,tin)
 slab(g,0,.768,0,.021,.172,1.688,net,tin)
 lip(g,0,.921,.859,.059,.043,1.723,paint,tin)
 level(g,84,()=>{
    row(28,.058,z=>slab(g,0,.789,z,.026,.121,.012,0x847e83,tin))
    for(const h of [.796,.874])slab(g,0,h,0,.029,.015,1.644,0xb39c95,tin)
 })
}
function wire(g){
 const L=2.654
 post(g,-L/2,.022,0,.084,2.22,.084,grape,tin)
 for(const y of [.033,1.082,2.182])lip(g,0,y,.043,L,.073,.082,grape,tin)
 level(g,146,()=>{
    for(const y of [.571,1.651])skin(g,0,y,.008,L,.019,net,tin)
    row(9,L/9,u=>skin(g,u,.082,.028,.022,2.121,net,tin))
 })
 level(g,65,()=>{
    row(10,L/10,u=>skin(g,u,.082,.027,.014,2.107,net,tin))
    row(12,.168,v=>skin(g,0,v+1.109,.021,L,.013,net,tin))
 })
}
function ballCourt(ctx,g){
 g.frame(-293.026,-1184.661,-.446,()=>{
    const W=10.616,D=13.27
    pad(ctx,g,0,0,W+.474,D+.458,0x898aa2,.125,stone)
    ctx.clear(g,0,0,W+.392,D+.402,true,true,true)
    row(3,4.197,(z,j)=>{
       ctx.repeat('park table',table,g,0,.129,z,0,1,184)
       level(g,184,()=>{
          for(const s of duo){
             top(g,0,.136,z+s*2.09,9.676,.064,paint,mark)
             top(g,s*4.836,.14,z,.059,4.2,paint,mark)
             top(g,s*1.921,.138,z,.052,4.154,0xc5bec7,mark)
          }
       })
    })
    for(const s of duo){
       g.frame(s*W/2,0,-s*Q,()=>{
          rowOf(5,D,x=>ctx.repeat('park enclosure',wire,g,x,.123,0,0,1,235))
       })
       g.frame(0,s*D/2,s>0?0:PI,()=>{
          rowOf(4,W,(x,j)=>{
             if(s>0&&j===3)return
             ctx.repeat('park enclosure',wire,g,x,.123,0,0,1,235)
          })
          if(s>0)post(g,W/4,.155,0,.075,2.206,.075,grape,tin)
       })
    }
    trail(ctx,g,[[3.958,6.648],[3.966,9.116]],2.141,0x94919d,.105,stone)
    thicket(ctx,g,[[-6.522,5.919,.892],[-6.102,-.432,1.145],[-6.569,-7.232,.931]],1)
    ctx.spray(g,['lilac','hosta','sedge'],-5.171,-8.547,2.878,.766,11,1.03)
    trail(ctx,g,[[-8.832,9.041],[-8.713,-3.457]],1.867)
    furnish(ctx,g,'bench',-10.137,1.921,-Q,.104,0,true)
    furnish(ctx,g,'bench',-10.261,-1.369,-Q,.104,0,true)
    trail(ctx,g,[[-10.154,4.033],[-10.208,-3.513]],1.278)
    furnish(ctx,g,'lamp',-7.243,-6.646,0,.044,.868)
    furnish(ctx,g,'bin',-7.486,6.341,0,.023)
    furnish(ctx,g,'lamp',5.984,6.427,0,.04,.788)
    copses(ctx,g,[-14.343,.826,11.382,.125,3],[-8.873,-11.872,14.313,1.369,2],
      [1.742,-11.769,11.662,.588,0],[-9.264,13.756,10.894,.611,2])
    sweep(ctx,g,-1.826,-.514,17.616,17.49,.04,true,true)
 })
}
function ring(ctx,g,x,z,w,d,c,h=.141){
 surface(g,()=>{
    g.cap([oval(x,z,w,d)],h,paint,mark)
    g.cap([oval(x,z,w-.093,d-.092)],h+.009,c,stone)
 })
}
function exercise(ctx,g){
 g.frame(-267.994,-1191.687,-.412,()=>{
    surface(g,()=>g.cap([oval(0,.163,10.23,8.424,37)],.117,0x8b9096,stone))
    ctx.clear(g,0,.163,20.44,16.919,true,true,true)
    ring(ctx,g,1.342,-1.239,6.794,4.988,0xa184a7)
    ring(ctx,g,-3.847,2.623,4.248,3.742,0x977da5,.158)
    ring(ctx,g,3.673,3.607,2.577,2.592,0xa785a2,.17)
    for(const [i,x,z,a] of [['disc',.461,-2.884,0],['run',4.413,-2.068,.51],['wheel',5.466,.741,1.24],
       ['wheel',3.768,3.703,PI],['run',-3.738,3.422,-.39],['wheel',-5.473,.332,.64]]){
       furnish(ctx,g,i,x,z,a,.166,0,true)
    }
    furnish(ctx,g,'lamp',-8.964,4.033,.342,.036,.867)
    furnish(ctx,g,'bench',-7.243,-4.166,-.894,.117)
    furnish(ctx,g,'bench',8.272,2.583,Q+.313,.119)
    trail(ctx,g,[[-13.683,-5.145],[-7.519,-3.298]],2.136,0xa79d88)
    trail(ctx,g,[[.533,7.162],[1.561,12.437],[5.487,18.736]],2.035,0xb2a086,.107,path,true)
    verge(ctx,g,-3.425,8.781,-.464,1.231,5)
    verge(ctx,g,9.965,3.742,-.486,1.06,2)
    thicket(ctx,g,[[5.976,8.537,.918],[9.768,5.827,1.297],[11.36,1.84,.797]],1)
    ribbon(ctx,g,[[8.162,6.632,.958],[12.133,2.83,1.241],[11.844,-1.309,.864]],3)
    trees(ctx,g,[-8.866,6.807,8.164,'apple',2],[4.431,8.693,11.256,'scholar',1],[-1.528,-9.839,8.852,'ginkgo',2])
    copses(ctx,g,[-12.894,1.348,12.738,.316,0],[-8.947,12.173,11.741,.12,3],
       [12.652,4.934,11.331,-.71,4],[11.652,-6.227,9.941,.97,2])
    sweep(ctx,g,.166,.42,20.14,17.34,0,false,true)
 })
}
function westPark(ctx,g){
 tail(ctx,g,1141,0,9)
 tail(ctx,g,1138,32,36)
 ballCourt(ctx,g)
 exercise(ctx,g)
 border(ctx,g,1136,1,3,5,-3)
 border(ctx,g,1136,-1,9,10,2)
 border(ctx,g,1140,1,1,1,-2)
 // The two paths converge by the old oval lawn. Let the middle read
 // as grass from the flats and shelter only the stone seats.
 stones(ctx,g,[-231.186,-1173.274],[-228.662,-1179.127],1.655,1.038)
 thicket(ctx,g,[[-253.611,-1179.892,.961],[-249.338,-1179.376,1.089],[-243.216,-1178.928,.871]],4)
 thicket(ctx,g,[[-238.415,-1189.931,.849],[-233.682,-1186.563,1.214],[-229.546,-1185.528,.618]],1)
 furnish(ctx,g,'bench',-249.182,-1178.429,.027,.063,0,true)
 furnish(ctx,g,'bench',-230.849,-1177.756,-.342,.046,0,true)
 furnish(ctx,g,'lamp',-279.892,-1165.656,0,.025,.883,true)
 furnish(ctx,g,'lamp',-242.941,-1173.357,0,.026,.981,true)
 furnish(ctx,g,'lamp',-217.272,-1176.252,0,.036,.858,true)
 verge(ctx,g,-236.419,-1168.951,-.836,1.293,2)
 verge(ctx,g,-217.341,-1173.338,.159,.881,5)
 rocks(ctx,g,-237.651,-1167.48,.821,1.639,.027,true)
 copses(ctx,g,[-288.462,-1168.274,10.156,.345,2],[-305.626,-1175.341,12.18,.127,1],
    [-248.772,-1184.09,11.923,.217,2],[-238.271,-1187.738,9.118,.171,1],
    [-246.424,-1166.917,8.976,.391,3],[-268.294,-1164.455,12.497,.156,4],
    [-228.646,-1163.648,9.022,-.618,5],[-205.084,-1166.689,12.684,.933,0],
    [-213.793,-1188.72,11.626,.133,2],[-226.872,-1216.581,10.536,.677,3],
    [-241.579,-1207.723,8.074,.86,5],[-266.982,-1214.423,13.695,.762,2],
    [-245.697,-1219.462,13.454,-.816,1],[-232.871,-1221.754,10.36,.185,0])
 sweep(ctx,g,-250.064,-1183.314,126.483,43.227,-.05,false,true)
}
function houseCourt(ctx,g){
 // Preserve the gap between 727 and 728. The old footpath comes right
 // up to its south side. A low bike roof tucks into the planted west end.
 tiled(ctx,g,-140.212,-1200.641,36.41,3.617,-.026,.129,0xb3a68f,3.61,0x98836e)
 pad(ctx,g,-145.14,-1196.565,19.808,4.926,0xab9c84,.118)
 pad(ctx,g,-138.378,-1193.775,4.183,2.893,0xa99b8b,.124)
 bikeRoof(ctx,g,-149.428,-1196.571,.018,6)
 furnish(ctx,g,'notice',-141.71,-1197.144,.024,.119,0,true)
 furnish(ctx,g,'lamp',-144.233,-1198.631,0,.128,.842)
 furnish(ctx,g,'bin',-124.287,-1199.318,-.059,.129)
 thicket(ctx,g,[[-154.825,-1193.187,.776],[-151.583,-1193.383,1.162],[-145.427,-1192.743,.865]],2)
 ribbon(ctx,g,[[-151.278,-1191.953,.948],[-149.161,-1191.988,1.241],[-143.517,-1192.465,.843]],3)
 thicket(ctx,g,[[-134.532,-1192.736,.846],[-129.053,-1192.639,1.21],[-122.084,-1192.537,.942]],4)
 verge(ctx,g,-133.355,-1191.136,-.122,1.046,3)
 verge(ctx,g,-154.691,-1190.915,-.331,1.193,1)
 stones(ctx,g,[-121.76,-1201.094],[-117.104,-1200.607],1.23,.827)
 trail(ctx,g,[[-118.162,-1200.311],[-118.602,-1190.594],[-123.913,-1184.398],[-137.73,-1184.578]],1.857)
 furnish(ctx,g,'bench',-116.927,-1193.116,-Q,.037,0,true)
 furnish(ctx,g,'lamp',-120.258,-1185.782,0,.037,.889,true)
 furnish(ctx,g,'lamp',-135.495,-1172.563,0,.02,.969,true)
 pots(ctx,g)
 copses(ctx,g,[-162.816,-1195.911,11.841,.032,2],[-154.352,-1186.643,9.715,.291,5],
    [-142.873,-1183.145,10.538,.313,3],[-129.881,-1189.572,12.579,.284,2],
    [-108.246,-1196.321,12.472,.854,1],[-116.982,-1205.541,12.244,-.29,0],
    [-119.638,-1211.87,12.076,.483,1],[-132.214,-1212.873,14.864,.449,2],
    [-143.345,-1213.963,11.956,.337,4],[-154.528,-1212.226,14.748,-.294,2],
    [-164.254,-1209.667,12.418,.327,3],[-113.259,-1188.416,9.323,.615,0])
 sweep(ctx,g,-140.158,-1198.623,49.114,19.183,-.031,false,true)
}
function pots(ctx,g){
 for(const x of [-154.21,-146.431,-142.029,-130.769,-125.441])pot(ctx,g,x,-1201.656-.029*(x+141),.129,.732)
}
function parkLawn(ctx,g){
 tail(ctx,g,1136,18,29)
 houseCourt(ctx,g)
 // Keep the broad grass near Heqing Road free of paths. A low strip
 // of purple flowers continues around the outside of the big bend.
 border(ctx,g,1136,-1,15,17,-3)
 border(ctx,g,1136,1,20,21,2)
 border(ctx,g,1136,-1,29,30,-2)
 border(ctx,g,1139,-1,1,2,3)
 border(ctx,g,1148,-1,1,1,-3)
 stones(ctx,g,[-176.673,-1186.862],[-167.454,-1181.589],1.36,1.048)
 verge(ctx,g,-167.726,-1179.427,1.231,1.026,4)
 verge(ctx,g,-211.372,-1178.814,1.29,1.289,0)
 rocks(ctx,g,-181.746,-1190.672,.284,1.214,.04,true)
 furnish(ctx,g,'lamp',-181.131,-1182.138,0,.031,.836,true)
 furnish(ctx,g,'bench',-178.731,-1189.841,-2.524,.024,0,true)
 furnish(ctx,g,'bench',-189.414,-1178.459,-.459,.039,0,true)
 furnish(ctx,g,'lamp',-150.943,-1224.092,0,.04,.855,true)
 furnish(ctx,g,'lamp',-102.617,-1217.127,0,.029,.921,true)
 copses(ctx,g,[-186.535,-1186.829,12.314,-.386,3],[-173.359,-1177.378,11.777,.461,5],
    [-166.852,-1169.442,13.947,-.748,4],[-197.297,-1166.686,10.772,.247,2],
    [-192.552,-1170.432,8.686,.116,5],[-207.372,-1206.041,10.309,.888,0],
    [-184.814,-1211.538,13.961,.133,2],[-167.481,-1221.931,12.37,.483,4],
    [-139.423,-1232.58,11.418,.394,0],[-118.666,-1227.882,10.337,.822,3],
    [-125.435,-1177.273,11.577,.832,1],[-109.071,-1170.041,10.647,.434,5],
    [-99.184,-1184.313,12.87,.746,2],[-99.183,-1199.435,10.056,.136,4])
 trees(ctx,g,[-203.236,-1199.722,9.878,'apple'],[-191.522,-1204.527,11.134,'ginkgo',2],[-178.454,-1198.815,9.321,'scholar',2])
 sweep(ctx,g,-192.711,-1185.633,40.689,42.724,.361,false,true)
}
function eastPark(ctx,g){
 tail(ctx,g,1136,36,40)
 tail(ctx,g,1138,1,7)
 tail(ctx,g,1142,0,1)
 tail(ctx,g,1143,0,4)
 tail(ctx,g,1144,0,5)
 border(ctx,g,1136,1,31,33,2)
 border(ctx,g,1137,-1,2,3,-3)
 border(ctx,g,1138,-1,1,2,4)
 // Pale banded threshold on the path that descends to the avenue.
 tiled(ctx,g,-17.383,-1170.205,21.63,6.461,-.044,.113,0xbab094,2.791,0x937e70)
 tiled(ctx,g,-21.972,-1165.817,9.346,4.29,-.034,.117,0xbba987,2.284,0x8e7a67)
 trail(ctx,g,[[-20.214,-1172.941],[-20.77,-1182.392],[-15.896,-1187.774]],2.027,0xb7a788,.108,path,true)
 const gray=0xb7ad9e
 g.frame(-25.622,-1174.618,-.051,()=>{
    ctx.clear(g,0,0,6.34,3.146)
    rocks(ctx,g,-2.742,.267,.416,1.649,.028,true)
    rocks(ctx,g,1.784,.297,.153,1.179,.033,true)
    slab(g,0,.117,0,1.525,2.308,1.043,gray,stone)
    slab(g,-.093,2.367,.023,1.127,.272,.918,0xb6ad9e,stone)
    slab(g,.566,.091,-.147,.621,1.647,.994,0xac9f8c,stone)
    for(const [j,letter] of [...'荷清园'].entries())g.sign(letter,-.063,1.969-.608*j,.544,.586,.586,0x903b33)
    for(const s of duo)ctx.spray(g,['sedge','lilac','hosta'],s*1.313,.292,.742,.947,8,.85)
 })
 verge(ctx,g,-18.468,-1176.439,-.507,.826,3)
 verge(ctx,g,-30.674,-1170.371,-.048,1.143,2)
 verge(ctx,g,-64.368,-1180.062,.062,1.264,5)
 thicket(ctx,g,[[-32.119,-1175.367,.881],[-35.471,-1179.726,1.278],[-40.347,-1181.696,.751]],1)
 ribbon(ctx,g,[[-29.784,-1173.472,1.156],[-33.755,-1178.974,.956],[-36.338,-1179.991,1.119]],3)
 furnish(ctx,g,'bench',-11.077,-1168.316,PI,.113,0,true)
 furnish(ctx,g,'bench',-25.147,-1168.214,PI,.113,0,true)
 furnish(ctx,g,'bench',-65.422,-1185.083,.032,.03,0,true)
 furnish(ctx,g,'bench',-31.083,-1193.821,PI,.038,0,true)
 furnish(ctx,g,'lamp',-29.046,-1171.791,0,.03,.917,true)
 furnish(ctx,g,'lamp',-3.743,-1173.689,0,.025,.867,true)
 furnish(ctx,g,'lamp',-78.168,-1185.798,0,.037,.858,true)
 furnish(ctx,g,'lamp',8.581,-1196.294,0,.04,.967,true)
 copses(ctx,g,[-82.267,-1174.376,12.948,.465,2],[-67.175,-1187.526,11.872,.314,3],
    [-51.726,-1173.761,10.861,-.257,5],[-42.672,-1188.131,12.778,.916,2],
    [-32.918,-1176.162,12.367,-.327,4],[-25.714,-1181.214,8.859,1.062,5],
    [-9.061,-1180.692,10.244,.648,3],[2.072,-1174.273,13.528,-.164,0],
    [16.933,-1183.049,12.698,1.587,1],[24.465,-1190.511,10.515,.243,2],
    [-72.907,-1207.931,9.714,.21,0],[-89.749,-1212.257,11.663,.827,1],
    [-55.166,-1211.057,10.441,.414,5],[-34.155,-1219.691,11.896,-.438,3],
    [-9.619,-1208.768,13.891,.293,0],[29.357,-1207.511,12.436,1.398,4])
 sweep(ctx,g,-17.613,-1171.422,36.722,14.061,-.056,false,true)
}
export function heqingPark(ctx){
 plot(ctx,-269,-1181,19815,westPark)
 plot(ctx,-155,-1197,19816,parkLawn)
 plot(ctx,-23,-1186,19817,eastPark)
}
