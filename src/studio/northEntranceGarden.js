// Four related courts around the west door. Keep the view through to
// the pale rock, the small fanlight over the name and the tall white pier.
import {PI,Q,duo,tint,level,stone,wall,lamp,pad,path,pot,furnish,patch,ribbon,thicket,trees,
   verge,cos,sin,TAU,from} from './northKit.js'
import {atSchool,hard,tiled} from './northSchoolWalks.js'
import {bikeRoof} from './northLanes.js'
import {trail,grass,copses,corner,beds,sweep,stones} from './northPaths.js'
const clay=0xa06f55,pale=0xb8a384,stoneWhite=0xcaba9f,dust=0xaf9881,old=0x997755
function wornStone(g){
 // This rough granite shoulder appears in both the school and THIS views.
 // Unequal vertical cuts, clipped haunches, then a much flatter crown.
 const sections=[[.189,3.651,1.269,.0],[.648,3.484,1.241,-.014],[1.534,3.189,1.014,.171],
    [2.354,2.523,.841,.353],[2.821,2.033,.643,.379],[2.978,1.437,.417,.386]]
 const n=21,v=Array.from({length:n},(_,j)=>g.rand()*.158-.066)
 const rings=sections.map(([y,x,z,o],i)=>v.map((r,j)=>{
    const t=TAU*j/n,k=r+g.rand()*.058
    return [o+x*cos(t)*(1+k),y+(i?g.rand()*.233:0),z*sin(t)*(1+k)]
 }))
 for(let i=1;i<rings.length;i++)for(let j=0;j<n;j++){
    const k=(j+1)%n,a=rings[i-1][j],b=rings[i-1][k],c=rings[i][k],d=rings[i][j]
    const color=tint(0xa9a499,1.021-v[j]+g.rand()*.062)
    g.tri(a,d,c,color,stone)
    g.tri(a,c,b,tint(color,.916+.084*g.rand()),stone)
    if(i===rings.length-1)g.tri(c,d,[.492,3.068,.013],color,stone)
    if(i<4&&j%2===1)level(g,105,()=>{
       const line=p=>[p[0]*1.008,p[1],p[2]*1.012]
       g.beam(line(a),line(d),.017,0x888276,4,stone)
    })
 }
}
function granite(ctx,g){
 g.frame(-48.062,92.478,1.031,()=>{
    patch(ctx,g,0,0,8.773,3.622,.318,0x9f7655)
    wornStone(g)
    for(const s of duo){
       thicket(ctx,g,[[-3.76,s*1.291,.786],[-.382,s*1.318,1.083],[3.693,s*1.358,.783]],3,.871,.344)
       ribbon(ctx,g,[[-3.998,s*1.517,.766],[.753,s*1.497,1.017],[4.134,s*1.427,.847]],2,.423,.407)
       thicket(ctx,g,[[s*3.825,-1.168,.894],[s*3.648,.774,.941],[s*3.662,1.524,.794]],0,.693,.359)
       lamp(ctx,g,s*2.661,.762,1.337,.277)
    }
 })
}
function shoulder(ctx,g){
 // The gate street is narrow. A break in the crowns keeps both the
 // inscribed wall and the crosswalk leading to it in the open.
 trees(ctx,g,[-86.438,14.121,11.196,'plane',1],[-84.536,20.338,9.484,'cedar',2],
    [-78.169,25.221,11.739,'scholar',0],[-83.167,30.43,8.268,'apple',1],
    [-87.67,42.762,12.372,'poplar',2],[-87.304,47.429,13.358,'poplar',3],
    [-86.694,56.409,8.292,'ginkgo',1],[-86.473,66.719,10.773,'ginkgo',0],
    [-84.557,102.137,9.578,'ginkgo',3],[-84.476,110.385,13.927,'poplar',0],
    [-84.221,119.411,11.351,'ginkgo',1],[-83.794,126.639,12.075,'poplar',2])
 thicket(ctx,g,[[-86.949,14.271,.92],[-86.273,26.946,1.316],[-83.562,32.629,.991],[-76.376,32.924,.828]],2)
 thicket(ctx,g,[[-78.979,16.363,.787],[-78.834,22.947,1.663],[-76.278,27.772,.876]],1)
 ribbon(ctx,g,[[-85.056,15.887,.667],[-81.376,18.329,1.143],[-78.239,18.178,.884]],4)
 verge(ctx,g,-82.767,27.713,-.168,1.297,2)
 trail(ctx,g,[[-89.962,38.778],[-89.348,26.251],[-90.886,13.626]],1.779,0xad9c83,.106)
 for(const [x,z,w,k]of [[-86.369,44.483,15.267,0],[-85.862,61.643,16.996,2],[-83.543,104.217,11.241,1],[-82.865,121.106,17.772,4]]){
    g.frame(x,z,Q-.042,()=>{
       thicket(ctx,g,[[-w*.473,.212,1.017],[w*.148,.0,1.141],[w*.461,.226,.939]],k,.982)
       ribbon(ctx,g,[[-w*.419,1.287,.765],[w*.113,.876,.944],[w*.431,.938,.673]],k,.425)
    })
 }
 for(const [x,z]of [[-87.422,36.413],[-86.682,60.399],[-84.438,114.073],[-83.307,130.324]])
    furnish(ctx,g,'lamp',x,z,0,.081,.99,true)
 sweep(ctx,g,-85.244,52.686,12.217,40.776,-.046,false,true)
 sweep(ctx,g,-82.89,115.038,10.943,37.614,-.046,false,true)
}
function wings(ctx,g){
 // At the north end road 980 loops through this verge. Preserve the
 // measured path under a pair of old plane trees, with a single bend
 // across to the rear classroom gate.
 trail(ctx,g,[[-71.537,41.71],[-54.928,41.153]],4.825,0xb4997e,.113,path,true)
 trail(ctx,g,[[-65.884,62.298],[-65.438,68.883],[-61.499,74.291]],2.609,0xb39981,.118,path,true)
 trail(ctx,g,[[-74.524,71.383],[-74.624,74.306]],4.017,pale,.115)
 copses(ctx,g,[-61.921,31.022,10.879,.331,1],[-60.857,55.068,9.62,.774,5])
 trees(ctx,g,[-61.728,36.881,7.774,'apple',1],[-61.016,47.035,8.385,'cedar',1],
    [-59.159,64.677,9.97,'scholar',2],[-68.779,48.883,6.086,'cypress',1],
    [-68.367,61.377,7.874,'apple',0],[-68.841,67.774,9.644,'cedar',2])
 grass(ctx,g,-61.243,51.876,6.74,14.864,-.039,0x778f42)
 beds(ctx,g,-60.914,31.667,11.974,2.434,Q-.03,2)
 beds(ctx,g,-68.614,54.338,16.881,1.965,Q-.046,1)
 thicket(ctx,g,[[-59.476,46.225,1.037],[-59.248,52.114,1.354],[-58.412,65.883,.827]],2,1.03)
 ribbon(ctx,g,[[-62.897,45.151,.887],[-63.29,51.352,1.079],[-62.989,57.379,1.161]],1,.536)
 corner(ctx,g,-61.477,57.008,.31,.899,1)
 stones(ctx,g,[-61.084,59.664],[-64.988,62.735],1.024,.815)
 verge(ctx,g,-59.432,68.384,-.161,1.146,5)
 beds(ctx,g,-67.87,32.734,7.866,1.436,.096,0)
 furnish(ctx,g,'lamp',-63.927,43.741,0,.126,.983,true)
 furnish(ctx,g,'bench',-60.847,44.01,PI-.044,.134,0,true)
 furnish(ctx,g,'bin',-68.892,37.991,.133,.111,0,true)
 furnish(ctx,g,'park',-64.121,48.413,Q,.116,6,true)
 pad(ctx,g,-63.88,48.98,2.052,6.758,0xac8d71,.115)
 // South of the entrance, a thin court behind the screened brickwork.
 trees(ctx,g,[-59.628,95.547,7.574,'apple',1],[-60.481,99.61,8.267,'ginkgo',2],
   [-59.362,117.647,8.237,'ginkgo',0],[-57.341,128.193,9.788,'plane',3])
 trail(ctx,g,[[-62.211,92.363],[-62.069,103.581],[-61.848,122.631],[-60.961,134.813]],3.303,dust,.123,path,true)
 trail(ctx,g,[[-65.113,124.247],[-52.691,124.046]],4.207,0xb49878,.128)
 trail(ctx,g,[[-57.423,93.566],[-57.131,102.887],[-57.013,106.336],[-54.774,108.092]],2.154,0xb1997f,.114)
 beds(ctx,g,-59.318,100.649,9.873,2.289,Q-.023,2)
 beds(ctx,g,-57.601,119.423,5.491,2.047,Q-.053,3)
 thicket(ctx,g,[[-64.956,97.481,.835],[-64.301,108.194,1.114],[-63.774,120.161,.855]],2)
 ribbon(ctx,g,[[-63.894,98.488,.831],[-63.658,114.857,.986],[-63.417,119.963,.764]],4)
 thicket(ctx,g,[[-63.349,127.785,.896],[-59.191,128.911,1.127],[-55.758,129.372,.898]],1)
 bikeRoof(ctx,g,-58.126,111.884,Q-.053,9)
 furnish(ctx,g,'bench',-60.636,105.999,-Q,.132)
 furnish(ctx,g,'lamp',-57.663,104.348,0,.122,.861,true)
 furnish(ctx,g,'lamp',-59.969,121.479,0,.133,.936,true)
 sweep(ctx,g,-63.427,51.081,16.72,44.321,-.032,false,true)
 sweep(ctx,g,-60.56,112.726,13.556,40.121,-.058,false,true)
}
function rotunda(ctx,g){
 // Granite wall on the far end of the approach. The route between its
 // short end and the revolving line of windows stays visible in plan.
 hard(ctx,g,[[-52.593,86.434],[-30.411,86.442],[-24.312,90.116],[-28.228,101.228],
   [-29.328,107.996],[-39.027,109.076],[-39.746,108.212],[-49.339,108.072],
   [-51.336,106.876]],0xb4a187,.118)
 granite(ctx,g)
 trail(ctx,g,[[-52.582,103.781],[-47.619,103.566]],5.764,0xbcac91,.144,path,true)
 trail(ctx,g,[[-51.173,106.539],[-50.323,111.653],[-50.487,125.83]],1.463,0xaf947b,.122)
 trail(ctx,g,[[-50.784,103.872],[-51.069,101.364],[-50.487,94.324],[-52.844,90.417]],1.893,0xae9b7e,.142)
 trail(ctx,g,[[-45.89,87.187],[-27.307,87.539],[.241,87.568],[22.54,87.311]],2.214,pale,.131,path,true)
 // Temporary exhibitions stand clear of the window bays.
 furnish(ctx,g,'notice',-28.826,91.317,PI+.477,.118,0,true)
 furnish(ctx,g,'bench',-28.032,95.528,-Q,.124,0,true)
 furnish(ctx,g,'bin',-32.469,98.819,-Q,.123,0,true)
 for(const [x,z]of [[-46.116,97.917],[-44.843,98.076],[-34.621,87.195]])pot(ctx,g,x,z,.136,.827,'fern')
 trees(ctx,g,[-50.472,97.761,6.992,'apple',0],[-27.451,100.964,8.976,'ginkgo',2],
    [-27.797,105.181,7.542,'apple',1])
 patch(ctx,g,-49.064,98.362,3.34,1.814,.288,0x946246)
 thicket(ctx,g,[[-50.308,98.624,.923],[-49.542,98.274,1.147],[-47.828,98.476,.876]],0,.751,.296)
 ribbon(ctx,g,[[-50.516,97.862,.734],[-47.613,97.627,1.077]],4,.436,.314)
 thicket(ctx,g,[[-47.872,108.189,.816],[-38.129,108.216,1.033],[-33.415,107.749,.781]],1,.939,.127)
 trail(ctx,g,[[-48.149,108.328],[-35.558,108.611],[-32.624,108.389]],2.661,0xab9173,.119)
 furnish(ctx,g,'lamp',-30.713,100.461,0,.12,.869,true)
}
function littleCourt(ctx,g){
 // Between the two low arms of the office and the taller rear block,
 // a garden opens toward the axis of the fountain. A stone path is
 // sheltered by a staggered copse beside narrow patches of white flowers.
 grass(ctx,g,-15.228,100.324,23.775,23.254,.013,0x879947,1)
 copses(ctx,g,[-12.193,104.257,12.416,1.996,1],[-22.779,94.263,9.273,.874,5],
    [-.635,94.184,7.341,.754,3])
 trees(ctx,g,[-24.12,102.649,7.943,'apple',2],[-21.214,106.379,11.237,'scholar',1],
    [-10.579,93.846,8.764,'poplar',0],[-7.829,97.916,13.484,'poplar',2],
    [-29.466,110.181,8.965,'cedar',1],[-15.037,109.718,7.444,'apple',0])
 thicket(ctx,g,[[-26.019,90.218,1.07],[-19.874,90.14,1.483],[-12.639,90.323,.792]],3,.965)
 thicket(ctx,g,[[-8.491,90.558,.948],[-6.272,94.683,1.377],[-5.742,100.786,.717]],1,.946)
 ribbon(ctx,g,[[-22.342,91.31,.879],[-13.819,91.603,1.136]],4,.483)
 verge(ctx,g,-9.468,95.294,-Q,1.337,2)
 corner(ctx,g,-11.043,107.518,-.937,1.126,3)
 verge(ctx,g,-22.786,103.737,-.691,1.171,4)
 thicket(ctx,g,[[-23.196,107.506,.782],[-18.641,110.339,1.341],[-9.932,110.301,.993]],2)
 ribbon(ctx,g,[[-19.032,106.771,.923],[-16.716,108.344,.999],[-11.197,108.781,.921]],0)
 stones(ctx,g,[-26.331,98.659],[-15.755,99.237],1.306,.919)
 stones(ctx,g,[-15.755,99.237],[-10.484,89.161],1.276,.924)
 stones(ctx,g,[-15.755,99.237],[-16.63,108.864],1.096,.806)
 trail(ctx,g,[[-6.212,94.966],[-1.737,95.484],[20.65,95.177],[24.318,88.749]],3.238,0xb99e7d,.124,path,true)
 trail(ctx,g,[[6.642,84.263],[6.457,99.368]],6.021,0xb7a787,.144,path,true)
 tiled(ctx,g,6.421,95.606,8.667,6.492,.005,.146,0xc6b298,2.668,0x926f5f)
 beds(ctx,g,-.168,91.18,6.746,3.879,0,3)
 beds(ctx,g,14.721,91.237,9.811,3.797,.004,1)
 trees(ctx,g,[14.446,90.996,9.987,'cedar',0],[18.681,91.727,7.677,'cypress',2])
 for(const [x,z,a]of [[-3.418,93.597,0],[15.442,93.721,0],[-15.567,93.046,.072],[-22.243,109.639,PI]]){
    pad(ctx,g,x,z,3.241,1.072,dust,.098)
    furnish(ctx,g,'bench',x,z,a,.1,0,true)
 }
 for(const [x,z]of [[-6.198,92.01],[18.543,96.785],[-20.615,96.406]])furnish(ctx,g,'lamp',x,z,.019,.126,.857,true)
 sweep(ctx,g,-4.622,98.31,93.571,26.997,.001,true,true)
}
export function approach(ctx){
 atSchool(ctx,560,3171,shoulder)
}
export function entranceWalks(ctx){
 atSchool(ctx,560,3172,wings)
 atSchool(ctx,560,3173,rotunda)
 atSchool(ctx,560,3174,littleCourt)
}
