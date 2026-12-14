// Two quiet pockets either side of the lecture rooms. 2019 photographs:
// long steps in oiled wood in the east, round individual seats in the
// fallen ginkgo leaves in the west. Both meet the older stonework.
import {buildings,local,from,k,c,row,duo,level,bench,tint,vary,turn,slab,bead,block,tree,lamp,Q,
        TAU,min,max,mix,abs,sin,cos,atan2,round,hypot} from './forumKit.js'
import {bikeRow} from './forumSchool.js'
import {standard} from './forumSquare.js'

const oak=0xa46741,weathered=0x845840,tan=0xc78e57,stone=0xb9ac95
function catmull(points,n=6){
 let path=[points[0]]
 for(let i=1;i<points.length;i++){
    const a=points[max(0,i-2)],b=points[i-1],c=points[i],d=points[min(points.length-1,i+1)]
    for(let j=1;j<=n;j++){
       const t=j/n
       path.push(b.map((v,h)=>v+.5*t*(c[h]-a[h]+t*(2*a[h]-5*v+4*c[h]-d[h]+t*(3*(v-c[h])+d[h]-a[h])))))
    }
 }
 return path
}
function chain(points,curve=false){
 const path=curve?catmull(points):points,steps=[0]
 for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i]
    steps.push(steps[i-1]+hypot(b[0]-a[0],b[1]-a[1]))
 }
 const L=steps.at(-1)
 const vector=(i)=>{
    const a=path[max(0,i-1)],b=path[min(i+1,path.length-1)]
    const l=hypot(b[1]-a[1],b[0]-a[0])
    return [(b[0]-a[0])/l,(b[1]-a[1])/l]
 }
 const tangent=path.map((_,i)=>vector(i))
 const point=(d,s,y)=>{
    let n=1
    while(n<path.length-1&&d>steps[n])n++
    const t=min(1,max(0,(d-steps[n-1])/(steps[n]-steps[n-1])))
    const a=path[n-1],b=path[n],c=tangent[n-1],e=tangent[n]
    const u=mix(c[0],e[0],t),v=mix(c[1],e[1],t)
    return [mix(a[0],b[0],t)-s*v,y,mix(a[1],b[1],t)+s*u]
 }
 return {steps,L,point}
}
function field(g,path,u,y,v,h,dye,kind=k.walk,spacing=0,start=0,end=path.L,irregular=.037,gap=0){
 const L=end-start,n=max(1,round(L/(spacing||1.03))),d=L/n
 const p=path.point
 for(let i=0;i<n;i++){
    const a=start+d*i+gap,b=start+d*(i+1)-gap
    g.quad(p(a,u,y),p(a,v,h),p(b,v,h),p(b,u,y),vary(g,dye,irregular),kind)
 }
}
export function footpath(g,points,width,shade=0xc1ac8a,y=.111,rounded=false){
 const path=chain(points,rounded)
 field(g,path,-width*.5,y,width*.5,y,shade,k.walk,.941,0,path.L,.024)
 for(const s of duo){
    const v=s*width*.5
    field(g,path,v,.02,v,y,0x948477,k.stone,.941)
    field(g,path,v,y+.012,v-s*.131,y+.012,0x938572,k.stone,.941)
    level(g,149,()=>{
       field(g,path,v+s*.005,y+.025,v-s*.126,y+.025,0xb19d86,k.stone,.941,0,path.L,.121,.013)
    })
 }
 return path
}

function roundSeat(g){
 // A low turntable in a barrel of tapered vertical slats. The boards on
 // top are trimmed to chords of the circle; no uncoloured plywood rim.
 turn(g,0,.004,0,[[0,.364],[.074,.397],[.158,.431]],10,c.iron,k.metal)
 turn(g,0,.125,0,[[0,.603],[.466,.692],[.497,.671],[.506,0]],18,weathered,k.timber)
 level(g,182,()=>{
    for(let j=0;j<24;j++){
       const a=j*TAU/24,b=(j+.915)*TAU/24
       const p=(u,r,y)=>[r*cos(u),y,r*sin(u)]
       const tone=vary(g,oak,.168)
       g.quad(p(a,.607,.129),p(b,.607,.129),p(b,.709,.575),p(a,.709,.575),tone,k.timber)
       g.quad(p(a,.71,.578),p(b,.71,.578),p(b,.694,.613),p(a,.694,.613),tint(tone,1.121),k.timber)
    }
    row(11,.119,(x,i)=>{
       const w=.057,span=a=>Math.sqrt(.667*.667-a*a)
       g.quad([x-w,.643,span(x-w)],[x+w,.643,span(x+w)],
                    [x+w,.643,-span(x+w)],[x-w,.643,-span(x-w)],vary(g,i%3?tan:0xa36c43,.12),k.timber)
    })
 })
}
function leaningDeck(ctx,g,stock,b){
 // Two separately cut strips. Their curves turn back on themselves
 // between two mature trunks. Lower slats end on a bed of pale gravel.
 const path=chain([[-3.912,34.01],[2.116,33.837],[6.692,32.395],[9.63,29.839],
    [12.69,29.173],[15.625,29.433],[19.415,31.611],[24.191,32.232],[31.796,31.616]],true)
 const plank=(u,y,v,h,color,spacing=.149,fuzz=.152)=>{
    field(g,path,u,y,v,h,color,k.timber,spacing,0,path.L,fuzz,.011)
 }
 field(g,path,-1.837,.083,2.225,.083,0xbead92,k.paving,.756)
 field(g,path,-1.433,.076,1.519,.076,0x74513b,k.timber,.756)
 function step(u,v,h){
    const base=0x653e28
    field(g,path,u,.075,u,h-.016,base,k.timber,.378)
    field(g,path,v,.075,v,h-.017,base,k.timber,.378)
    field(g,path,u,h-.019,v,h-.019,weathered,k.timber,.321)
    level(g,195,()=>{
       for(const [x,s] of [[u,-1],[v,1]]){
          const a=x+s*.022
          plank(a,.119,a,h-.038,oak)
          plank(a,h-.038,a-s*.012,h+.009,tan)
       }
       plank(u,h,v,h,0xba7c4d,.149,.148)
    })
    for(const t of [0,path.L]){
       const p=path.point
       g.quad(p(t,u,.073),p(t,v,.073),p(t,v,h),p(t,u,h),oak,k.timber)
    }
 }
 step(.336,1.316,.543)
 step(-.823,.338,.907)
 level(g,99,()=>{
   for(const [u,v,h] of [[.316,1.323,.549],[-.822,.354,.915]]){
      for(const X of [u+.06,v-.058])field(g,path,X,h,X+.02,h,tan,k.timber,.327)
      for(let j=0;j<247;j++){
         const d=path.L*g.rand(),s=g.rand()<.26?-1.613:1.439+.651*g.rand()
         const [x,y,z]=path.point(d,s,.077)
         const S=.056+.066*g.rand()
         g.cyl(x,y,z,S,.561*S,.629*S,vary(g,0xc8bda9,.166),5,k.stone)
      }
   }
 })
 for(let j=0;j<5;j++){
    const d=3.132+j*7.202,[x,_,z]=path.point(d,1.363,.2)
    const [a,__,c]=path.point(d+.2,1.362,.2)
    g.frame(x,z,atan2(c-z,a-x),()=>{
      bead(g,0,.224,.031,.294,.092,.029,0xffce76,k.glow)
    })
    lamp(ctx,g,x,.668,z,.286,.093)
 }
 // Shady planting at the back, then an open gravel-and-grass path.
 for(let j=0;j<63;j++){
    const d=path.L*g.rand(),[x,_,z]=path.point(d,-1.968-.616*g.rand(),0)
    stock.plant(j%5===0?'spiraea':j%2?'plume':'hosta',x,z,.91+.549*g.rand(),.017,g.rand()*TAU,b)
 }
 for(let j=0;j<8;j++){
    const [x,_,z]=path.point(1+j*4.419,2.562,0)
    stock.knot('lawn',x,z,1.146,.343,7,1.02,.014,b)
    stock.knot('cast',x,z,1.819,.927,6,1.109,.038,b)
 }
 return path
}
function stones(g,stock,b,points,width=1.459,step=.707){
 const trail=chain(points,true)
 const n=max(1,round(trail.L/step))
 for(let i=0;i<n;i++){
   const d=trail.L*(i+.5)/n,[x,y,z]=trail.point(d,0,.023)
   const [u,_,v]=trail.point(d+.123,0,0)
   const a=atan2(v-z,u-x)+.027*(g.rand()-.5)
   g.frame(x,z,a,()=>{
      const hue=vary(g,0xcebfa9,.082)
      const H=.097+.031*g.rand()
      slab(g,0,0,0,.489,H,width,hue,k.wall)
      level(g,151,()=>{
         block(g,0,H-.016,0,.492,.048,width+.016,tint(hue,1.041),.02)
      })
      for(const s of duo){
         const [xx,zz]=from(g,(s<0?.26:-.26)+.146*(g.rand()-.5),s*(width*.45-.11*g.rand()))
         stock.plant(i%3?'lawn':'carpet',xx,zz,.583+.26*g.rand(),.018,a+.591*TAU,{x:0,z:0,a:0})
      }
   })
   if(i%3===1)stock.plant('cast',x,z,.708+.214*g.rand(),.153,a+Q,b)
 }
}

function courtyard(ctx,g,stock,b,sites){
 for(const [x,z,kind,h,a=1.25,variant=0] of sites){
   tree(ctx,b,x,z,kind,h,a,variant)
   const s=h/12
   const w=1.586*max(.96,s)
   stock.knot(['box','spiraea','privet'],x,z,w,w*.79,3+round(s*2.16),.903+.198*s,.012,b)
   stock.knot('cast',x,z,w*2.107,w*1.949,7+round(s*5),.902+.296*s,.041,b)
   stock.knot(['fern','oats','hosta'],x,z,w*1.4,w*.889,5,1.067,.021,b)
 }
}
function backDoors(ctx,g,stock,b,s){
 const west=s===1
 // Connect the service entrance and the lecturer's door to the two
 // surveyed paths, including the small gap at the east wall of r1091.
 if(west){
   footpath(g,[[-40.496,4.739],[-13.594,4.739]],3.757,0xb9a58d,.125)
   footpath(g,[[-40.413,22.167],[10.051,22.167]],3.238,0xbdac96,.129)
   slab(g,6.244,.01,22.159,7.477,.124,9.85,0xc9b298,k.paving)
   bikeRow(ctx,g,4.628,18.427,0,6,.67,.149,.062,.231)
   bikeRow(ctx,g,4.176,26.236,0,5,.691,.148,.067,.259)
   footpath(g,[[-23.616,-43.13],[-23.106,-29.271],[-20.873,-20.78],[-20.741,-10.996],[-23.17,4.553]],2.547,0xbda891,.114,true)
   standard(ctx,g,-16.585,1.966,.013,.803,.121)
   standard(ctx,g,-29.428,7.286,.025,.863,.191)
   standard(ctx,g,-11.892,19.72,.01,.822,.191)
 }else{
   footpath(g,[[-9.944,26.953],[-7.384,26.648],[-4.524,24.183],[1.716,23.861]],3.792,0xb9a283,.134,true)
   slab(g,-6.684,.012,26.162,7.355,.127,10.556,0xb8a791,k.paving)
   footpath(g,[[12.628,2.775],[19.912,2.94],[25.823,2.924],[31.828,.595],[39.253,.619]],3.637,0xc5b199,.127,true)
   footpath(g,[[26.522,-38.006],[26.196,-19.784],[24.444,-4.915],[25.911,3.008],[29.068,9.123],[33.556,17.948],[33.936,23.344]],
       2.429,0xb9a389,.115,true)
   bikeRow(ctx,g,-4.943,30.387,0,6,.657,.154,.071,.191)
   standard(ctx,g,-1.171,27.228,.013,.766,.127)
   standard(ctx,g,29.912,22.162,.018,.818,.217)
   standard(ctx,g,16.99,-.063,.018,.772,.123)
 }
}

function east(ctx,stock){
 const b=buildings[651],g=bench(ctx,b,'east-terrace',112)
 const {trail,knot}=stock
 backDoors(ctx,g,stock,b,-1)
 leaningDeck(ctx,g,stock,b)
 // A belt of slab steps between the clipped mounds. A narrower turn
 // crosses the second approach through the centre of the east garden.
 stones(g,stock,b,[[-.72,39.602],[5.052,39.347],[9.927,37.344],[12.611,34.007],[12.883,31.418]],1.491,.721)
 stones(g,stock,b,[[13.491,27.833],[13.313,24.911]],1.401,.694)
 stones(g,stock,b,[[25.902,-27.447],[17.481,-26.823],[13.546,-21.964],[13.188,-14.287]],1.434,.779)
 courtyard(ctx,g,stock,b,[
   [5.023,29.38,'scholar',11.31,.261,1],[17.314,27.268,'apple',7.313,1.874,0],
   [23.191,29.134,'plane',13.161,2.435,1],[33.441,35.022,'ginkgo',13.186,3.921,1],
   [28.002,38.616,'apple',6.781,.527,0],[-4.237,37.633,'ginkgo',10.378,4.637,2],
   [16.863,36.412,'apple',5.833,2.737,1],
   [-1.335,19.327,'scholar',8.671,.826,0],[9.849,19.278,'cedar',11.377,4.679,0],
   [18.748,13.921,'ginkgo',11.309,.337,0],[26.632,19.248,'apple',6.219,.162,1],
   [33.871,7.521,'scholar',13.894,3.781,1],[32.336,-8.349,'ginkgo',15.467,.787,0],
   [19.613,-6.546,'apple',7.342,.439,1],[21.136,-15.041,'cedar',12.648,3.319,1],
   [4.462,-18.784,'scholar',10.718,1.168,0],[-4.408,-18.287,'ginkgo',15.572,5.633,1],
   [15.573,-32.315,'plane',15.631,2.379,0],[6.342,-27.076,'apple',6.935,5.521,1],
   [4.451,-36.042,'ginkgo',11.367,1.346,0],[-3.468,-34.697,'cedar',13.221,.297,1],
   [33.173,-24.103,'ginkgo',13.316,.837,1],[32.721,-35.137,'plane',14.723,2.174,0]
 ])
 trail('yew',1.323,[[-7.945,41.972,1.07],[4.176,41.544,1.309],[22.677,41.637,.818]],.137,b)
 trail('hosta',.833,[[-4.917,40.948,1.139],[7.923,40.736,.951],[18.121,40.458,1.087]],.438,b)
 trail('box',1.126,[[22.212,36.964,.884],[27.516,37.677,1.233],[31.329,38.096,1.063]],.235,b)
 trail('plume',.624,[[1.128,35.737,.981],[4.229,35.971,1.291],[8.027,35.439,.772]],.545,b)
 trail('rose',.54,[[4.64,36.031,.771],[6.982,36.866,.905],[9.186,36.093,1.107]],.337,b)
 trail('box',1.23,[[9.389,16.283,1.16],[13.379,11.133,1.181],[15.887,6.413,1.317]],.216,b)
 trail('violet',.547,[[10.271,17.033,.667],[14.24,12.621,1.119],[16.63,7.585,.851]],.388,b)
 for(const [x,z,name] of [[9.044,34.283,'spiraea'],[16.631,37.225,'rose'],[19.242,36.259,'white'],[12.535,38.384,'white'],[12.272,18.874,'salvia']]){
    knot(name,x,z,1.367,1.448,10,1.139,.03,b)
    knot('meadow',x,z-.497,2.164,1.134,9,1.182,.016,b)
 }
 // Wall coves have a parallel run of shade-tolerant hostas at the
 // north wall and compact upright evergreen groups at the service steps.
 trail('spiraea',1.421,[[-7.958,-12.353,.894],[-7.968,-28.338,1.244],[-7.727,-42.668,.906]],.362,b)
 trail(['meadow','ground'],.531,[[-6.859,-12.773,1.236],[-6.808,-27.688,1.517],[-6.584,-43.317,.782]],.363,b)
 trail(['yew','privet'],1.263,[[-5.013,-42.815,1.139],[9.178,-42.864,.946],[24.849,-42.846,1.092]],.181,b)
 trail('box',1.246,[[17.342,-4.338,1.107],[21.543,-3.852,.956],[23.162,-8.187,.686]],.279,b)
 trail('sedge',.413,[[16.647,-1.014,.81],[18.982,-1.678,1.148],[21.83,-1.676,.901]],.334,b)
 g.emit()
}

function west(ctx,stock){
 const b=buildings[57],g=bench(ctx,b,'ginkgo-court',111)
 const {plant,trail,knot}=stock
 backDoors(ctx,g,stock,b,1)
 footpath(g,[[-36.282,-32.515],[-25.883,-32.234],[-17.66,-31.114],[-7.449,-31.234],[5.752,-30.099]],1.894,0xc7ad8b,.121,true)
 stones(g,stock,b,[[-27.116,7.392],[-26.933,17.122],[-28.114,21.287]],1.4,.753)
 stones(g,stock,b,[[-23.811,-20.641],[-26.281,-9.613],[-25.392,2.939]],1.37,.754)
 stones(g,stock,b,[[-10.223,25.294],[-10.839,32.094],[-18.476,36.093]],1.331,.764)
 for(const [z,x] of [[-27.583,-17.867],[-22.84,-17.966],[-18.344,-18.011],[-13.46,-17.698],[-8.329,-18.256]]){
    ctx.modules.repeat('ginkgo-seat',roundSeat,g,x,.062,z,.35+.47*g.rand(),1.111+.137*g.rand())
    g.cyl(x,.043,z,1.191,1.156,.017,0xa38b63,11,k.walk)
    knot('cast',x,z,1.942,1.618,13,1.193,.067,b)
 }
 for(const [x,z] of [[-29.832,9.27],[-30.117,15.114],[-19.119,26.436],[-15.529,25.93]]){
    ctx.modules.repeat('ginkgo-seat',roundSeat,g,x,.036,z,g.rand()*TAU,1.224)
    knot('cast',x,z,2.372,1.483,9,1.084,.048,b)
 }
 courtyard(ctx,g,stock,b,[
    [3.593,-38.941,'cedar',12.313,.87,1],[-8.329,-38.691,'apple',6.718,1.78,0],
    [-18.291,-37.271,'ginkgo',14.862,1.296,0],[-29.334,-38.149,'ginkgo',17.292,3.499,1],
    [-29.018,-26.851,'ginkgo',15.411,.239,0],[-12.933,-26.276,'ginkgo',15.377,3.617,1],
    [3.396,-22.672,'scholar',12.881,2.184,0],[-12.807,-16.443,'ginkgo',16.64,1.359,0],
    [-29.663,-16.723,'ginkgo',16.698,1.687,1],[-13.122,-7.338,'ginkgo',14.927,3.873,1],
    [-29.225,-6.846,'ginkgo',13.377,1.83,0],[3.724,-10.381,'plane',11.872,.372,1],
    [-3.225,-12.922,'apple',6.292,2.479,0],[-21.521,12.608,'scholar',10.644,1.254,0],
    [-11.962,16.087,'apple',6.456,2.331,1],[1.316,16.527,'cedar',9.441,3.876,1],
    [-22.372,31.763,'plane',15.46,3.746,1],[-31.969,29.674,'ginkgo',15.892,4.328,0],
    [-6.692,32.752,'ginkgo',13.434,1.188,1],[3.018,35.48,'apple',6.376,5.523,1],
    [-35.234,11.535,'scholar',12.473,1.262,0],[-34.159,-2.412,'apple',6.534,5.244,1]
 ])
 for(let i=0;i<59;i++){
   const x=-13.88-18.775*g.rand(),z=-31.77+31.843*g.rand()
   plant('cast',x,z,1.261+g.rand()*.83,.032,g.rand()*TAU,b)
   if(i%2===1){
      const d=Math.abs(x+17.921)
      const size=.947+g.rand()*.561,angle=g.rand()*TAU
      if(d>1.577&&z>-29.917&&Math.abs(x+25.865)>1.275)plant('meadow',x,z,size,.018,angle,b)
   }
 }
 trail('yew',1.154,[[-25.718,-42.811,.927],[-4.646,-42.759,1.177],[8.62,-42.918,.79]],.23,b)
 trail('hosta',.681,[[-21.813,-41.724,.777],[-13.799,-41.857,1.262],[-2.136,-41.953,.84]],.399,b)
 trail('box',1.221,[[8.552,-40.771,1.181],[8.365,-20.687,1.263],[8.481,-3.547,.873]],.202,b)
 trail('meadow',.516,[[7.257,-35.16,.718],[7.182,-19.923,1.437],[7.472,-5.525,.633]],.43,b)
 trail('yew',1.113,[[-26.987,41.188,.746],[-13.535,41.167,1.073],[8.557,41.181,.933]],.274,b)
 trail(['white','meadow'],.533,[[-25.047,40.27,.777],[-13.634,40.424,1.213],[6.227,40.38,.814]],.314,b)
 trail(['privet','box'],1.207,[[-12.525,13.579,1.17],[-2.516,13.699,.925],[7.616,13.601,1.171]],.207,b)
 for(const [x,z,name] of [[-16.384,1.361,'white'],[-22.197,9.828,'lilac'],[-21.806,16.493,'oats'],[-12.09,29.73,'daisy'],[4.389,36.729,'spiraea']]){
   knot(name,x,z,1.886,.921,8,1.339,.017,b)
   knot('box',x,z+1.03,2.097,1.122,4,.861,.014,b)
 }
 standard(ctx,g,-29.031,-30.782,.019,.821,.163)
 standard(ctx,g,-18.616,-4.181,.031,.766,.127)
 g.emit()
}

export function yards(ctx,stock){
 west(ctx,stock)
 east(ctx,stock)
 const shaded=(x,z,r=.313)=>{
   if(x<393||x>684||z<66||z>194||x>466&&x<611)return false
   const west=x<501
   const [u,v]=local(x,z,buildings[west?57:651])
   const m=u*(west?1:-1)
   return m>-39.136-r&&m<11.098+r&&v>-44.819-r&&v<44.926+r
 }
 ctx.skipTree.push(shaded)
 ctx.skipGrass.push(shaded)
}
