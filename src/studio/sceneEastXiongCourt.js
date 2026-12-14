// 80 • The two stone cheeks outside the sociology department point
// towards a pale tapering inlay. The flower strip faces the north road.
import {
  atelier,PI,Q,BOTH,row,k,tint,M,box,slab,top,area,face,reveal,segment,downlight,ash,ivory,kerbstones,
  pathStones,plot,gutter,tuft,rack,bed,trees
} from './sceneEastKit.js'
const sky=0x9ba7af,flint=0x797674,ashStone=0xafa59b,biscuit=0xd6c5ad,
   rose=0xa97764,shade=0x87796c,plaza=0xbfad99,pale=0xc8b69e,bronze=0x714d3c
function tablet(ctx,g){
 const t=ctx.garden
 g.frame(27.273,-27.837,PI,()=>{
    const tablet=(outline,depth,c,z=0)=>{
       face(g,outline,[],z+depth*.5,c,k.stone)
       reveal(g,[...outline].reverse(),z+depth*.5,depth,tint(c,.843),k.stone)
       g.frame(0,z,PI,()=>face(g,outline.map(([x,y])=>[-x,y]),[],depth*.5,c,k.stone))
    }
    slab(g,0,.158,0,6.021,.141,1.713,flint)
    box(g,0,.291,0,5.49,.12,1.193,shade)
    for(const s of BOTH){
       const p=[[.12,3.08],[.37,3.276],[2.468,3.29],[2.756,.39],[2.413,.362],
          [1.767,.722],[.929,1.451],[.428,2.264]]
       tablet(p.map(([x,y])=>[x*s,y]),.609,s<0?0x986e59:0xb4866e)
       M(g,()=>segment(g,[s*.397,3.284,.261],[s*2.424,3.281,.261],.048,0xd3a880,k.stone))
       downlight(ctx,g,s*1.831,.509,.661,.222,.074)
    }
    tablet([[-.331,.414],[.324,.414],[.329,2.404],[.429,2.404],
       [0,3.139],[-.43,2.411],[-.33,2.411]],.247,ivory,.007)
    tablet([[-2.47,.367],[2.416,.368],[1.584,.965],[-1.709,.969]],.843,ashStone)
    g.sign('清华大学老年学研究中心',0,.734,.441,3.517,.293,0x514036)
    // Flowers should sit below the lettering on the stone.
    plot(g,area(0,1.076,5.931,.834),.217,0x707339,0x93856f,.149)
    row(19,.291,(x,i)=>{
       t.hedge(g,i%5===0?'hosta':i%3?'blush':'daisy',x,1.118+.089*g.rand(),.555+g.rand()*.203,g.rand()*6,.223)
       if(i%2===0)t.hedge(g,'blush',x+.115,.952,.587,g.rand()*6,.241)
    })
    t.bank(g,[-2.749,1.825],[2.928,1.796],.167,-.128,0,.494)
 })
}
function approach(ctx,g){
 const t=ctx.garden
 ctx.clear(g,-.661,-26.539,74.727,16.148,true)
 ctx.sight(g,18.988,-42.389,17.784,5.137)
 // A separate entry walk runs along the north side. The main public
 // street is more than a building bay away, behind the row of planes.
 ctx.walk(g,-1.426,-25.156,68.872,5.136,.129,plaza)
 ctx.walk(g,-14.432,-21.229,39.037,3.632,.131,pale)
 ctx.walk(g,18.994,-26.904,31.201,9.628,.149,plaza)
 ctx.walk(g,19.617,-32.519,15.583,5.272,.141,plaza)
 ctx.walk(g,32.27,-25.379,6.907,7.914,.137,pale)
 ctx.walk(g,31.636,-22.078,6.136,2.614,.142,plaza)
 ctx.walk(g,-30.279,-30.585,3.971,9.279,.124,plaza)
 pathStones(g,18.511,-27.832,18.417,9.517,.158,pale,true)
 pathStones(g,28.184,-28.029,5.261,6.812,.161,ash,true)
 gutter(g,17.927,-26.233,7,0,.187)
 gutter(g,29.514,-23.04,3,Q,.164)
 // Pairs of joints in the concrete show where a separate landing was cast.
 for(const [a,b] of [[[-33.716,-27.728],[-32.291,-27.728]],[[4.197,-27.728],[-28.214,-27.728]],
    [[-32.279,-34.571],[-32.279,-27.728]],[[-28.184,-27.728],[-28.211,-34.626]],
    [[3.444,-31.724],[11.803,-31.724]],[[11.795,-31.724],[11.795,-34.511]],
    [[27.429,-34.751],[27.429,-31.628]],[[27.439,-31.62],[34.649,-31.62]]]){
    kerbstones(g,a,b,.177,.207,biscuit)
 }
 for(const [x,z,r] of [[-8.692,-24.475,1.017],[9.919,-30.804,.938],[32.734,-27.878,1.074],
     [-31.372,-26.988,.917],[-21.998,-23.268,.977]]){
    t.pole(g,x,z,.146,r,.522)
 }
 for(const s of BOTH)t.stops(g,19.64+s*5.541,-33.279,2,0,1.742,.148)
 t.pot(g,11.427,-29.074,PI,.153)
 t.pot(g,-30.295,-23.141,Q,.146)
 t.seat(g,-19.44,-23.165,0,.153)
 t.seat(g,-11.733,-23.146,0,.153)
 t.seat(g,-24.33,-23.214,0,.153)
 // Thin bands of paving and leaves continue underneath the benches.
 M(g,()=>{
   row(13,3.06,v=>top(g,-14.929+v,.153,-25.295,.031,4.763,0x8b7968,k.stone))
   row(18,2.092,v=>top(g,-14.853+v,.149,-21.418,.037,3.143,0xa8957c,k.stone))
   for(const z of [-26.994,-23.654])top(g,-14.844,.151,z,38.747,.069,0x968775,k.stone)
 })
 t.bank(g,[-27.276,-24.109],[-11.362,-24.188],.161,.271,1,.659)
 t.bank(g,[-3.176,-27.056],[2.68,-27.077],.161,.021,2,.583)
 t.bank(g,[12.261,-33.427],[27.063,-33.496],.166,.16,1,.484)
 rack(ctx,g,-3.251,-21.452,13,PI,.678,.174)
 rack(ctx,g,-1.822,-26.111,12,0,.707,.178)
 // Screening along the tree line stops short of the text and ramp.
 for(const [x,z,w,d,a,theme,r] of [
   [-20.353,-20.681,14.177,1.681,0,4,1.169],[1.831,-32.324,9.643,2.514,0,6,1.431],
   [-15.698,-29.576,16.721,2.866,0,1,1.587],[32.854,-30.611,3.782,1.793,0,0,.855],
   [30.897,-23.154,2.182,1.767,0,1,.898],[-10.693,-21.142,4.657,1.969,0,0,1.063]
 ])bed(ctx,g,x,z,w,d,a,theme,r)
 for(const [x,z,j,r] of [[12.704,-25.337,'marigold',1.203],[23.968,-25.132,'rose',1.044],
     [24.162,-24.438,'blush',.738],[11.422,-25.228,'violet',.718]]){
    t.bowl(g,x,z,j,r,.197)
 }
 trees(ctx,g,[
    [-15.581,-29.736,13.762,'plane',1,1.647,.273],[-20.647,-29.75,10.967,'plane',0,1.188,.268],
    [-23.344,-29.965,7.494,'apple',1,.938,.271],[-6.739,-31.984,12.817,'ginkgo',0,1.56],
    [-3.572,-31.359,9.246,'scholar',0,1.203],[1.069,-32.689,13.253,'plane',1,1.41,.274],
    [5.434,-32.721,7.824,'apple',0,1.129,.277],[-33.476,-31.096,8.17,'scholar',1,1.118],
    [33.862,-30.783,7.346,'plane',1,.647,.274],[-34.776,-29.924,12.947,'cedar',1,1.278],
    [35.262,-24.537,9.181,'ginkgo',0,1.079]
 ])
 tuft(ctx,g,8.135,-32.526,1.487,-.321,2)
 tuft(ctx,g,-26.516,-30.617,1.567,.138,0)
 t.driftShrubs(g,-17.976,-32.567,14.334,-.066,1.844,.044,0)
 t.driftShrubs(g,9.913,-33.419,3.161,.08,1.157,.077,2)
}
function behind(ctx,g){
 const t=ctx.garden
 // Keep the basketball fence and its service paths to the west clear.
 ctx.walk(g,-16.358,4.965,39.819,3.429,.132,plaza)
 ctx.walk(g,-35.121,-8.713,3.229,27.66,.134,plaza)
 ctx.walk(g,-2.217,17.903,4.101,25.489,.137,plaza)
 ctx.walk(g,18.988,27.236,42.341,4.137,.131,plaza)
 ctx.walk(g,19.064,24.376,9.228,3.452,.154,pale)
 ctx.walk(g,35.403,-1.447,3.732,52.563,.127,pale)
 ctx.walk(g,36.692,24.641,6.439,3.339,.129,pale)
 pathStones(g,19.343,26.581,8.532,5.079,.163,pale,false)
 gutter(g,19.153,26.917,4,0,.184)
 gutter(g,-1.822,6.89,3,0,.154)
 for(const [p,q] of [[[-4.219,7.355],[-4.219,29.68]],[[.017,24.991],[14.569,25.223]],
    [[24.374,25.163],[33.738,25.191]],[[1.766,29.363],[31.676,29.391]],
    [[37.198,-9.127],[37.198,20.139]]])kerbstones(g,p,q,.169,.169,biscuit)
 ctx.clear(g,15.667,32.577,35.476,5.408,true)
 bed(ctx,g,9.293,23.999,9.066,1.679,0,5,1.268)
 bed(ctx,g,2.173,12.614,11.567,2.843,Q,1,1.477)
 bed(ctx,g,25.548,31.193,15.96,2.735,0,0,1.388)
 bed(ctx,g,38.959,9.636,9.213,2.032,Q,4,1.152)
 t.seat(g,32.06,26.119,0,.159)
 t.seat(g,-1.085,14.411,Q,.161,.956)
 t.pot(g,16.092,26.693,0,.158,.931)
 t.stops(g,37.464,27.371,3,-Q,1.474,.146)
 rack(ctx,g,28.286,24.221,12,0,.671,.156)
 rack(ctx,g,9.318,30.747,17,PI,.636,.155)
 t.bank(g,[24.398,28.621],[34.687,28.711],.148,.15,0,.689)
 t.bank(g,[-.32,8.324],[-.28,22.526],.147,.217,2,.744)
 for(const [x,z] of [[35.021,17.041],[35.228,-11.468],[-31.436,5.837],[-1.827,24.167],[24.979,26.544]]){
    t.pole(g,x,z,.15,.984,.483)
 }
 trees(ctx,g,[
   [-6.934,11.341,9.228,'plane',0,1.372],[-6.882,19.392,11.137,'scholar',1,1.063],
   [-6.476,24.542,7.283,'apple',1,1.369],[-6.384,28.706,12.914,'plane',1,1.53],
   [2.232,14.597,7.743,'ginkgo',1,1.113,.279],[2.117,9.781,5.54,'apple',0,.819,.273],
   [22.746,31.392,11.493,'plane',1,1.167,.271],[28.746,31.327,7.47,'apple',0,.811,.263],
   [32.559,32.997,14.397,'scholar',0,1.491],[39.243,8.919,8.223,'scholar',0,.93,.27],
   [38.774,2.833,11.213,'ginkgo',1,1.059],[38.184,-4.072,9.39,'plane',0,.749]
 ])
 tuft(ctx,g,3.364,32.959,1.324,.672,3)
 tuft(ctx,g,1.686,20.945,1.105,-.497,0)
 t.driftShrubs(g,13.516,33.412,14.115,.071,1.276,.065,2)
}
export function xiongCourt(ctx){
 const g=atelier(ctx,80,'80-garden')
 approach(ctx,g)
 tablet(ctx,g)
 behind(ctx,g)
 g.emit()
}
