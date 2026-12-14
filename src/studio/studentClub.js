// Student Cultural Activity Centre, just south of the old gymnasium.
// The arts centre's photograph shows a long dark lintel, two different
// rhythms of brick openings, and a glazed corner under the white fascia.
import {site,duo,row,PI,Q,edges,skin,top,slab,bead,post,lip,rail,steps,bridge,glassDoor,doorLamp,
  lamp,housing,duct,grille,drop,condensers,M,W,stone,brick,wall,tin,roof,paving,path} from './studentKit.js'
import {panes,windows,kerbStone,eaves,lantern,broadEntry,guard,bounds,bronze,midnight,blue,sill,
  alloy} from './studentPublic.js'
const a=-.061,colour=0xb2654e,iron=0x404648,linen=0xe7ddc8,steel=0x667173,
      C=.683,F=9.484,T=10.87
const plan=[[24.95,-21.76],[24.81,-9.89],[22.63,-6.82],[22.95,9.45],[30.78,17.94],
   [-11.41,17.94],[-11.33,24.74],[-24.52,24.73],[-24.75,-14.09],[-19.43,-19.88],[-6.78,-19.93],[-6.91,-22.06]]
function edge(g,w){
 eaves(g,w,F,T-F,linen,.47)
 M(g,()=>skin(g,0,F+.421,.481,w,.034,0xd4c8b6,wall))
}
function redWing(g,w,front){
 const n=front?4:2,right=front?1.524:0,d=w-right
 kerbStone(g,w,C,linen,.494)
 windows(g,-right*.5,C,0,d,4.134,n,1.967,2.08,colour,bronze,.308)
 windows(g,-right*.5,C+4.134,0,d,F-C-4.134,n*2,1.33,2.861,colour,bronze,.308)
 if(front){
    const x=w*.5-right*.5
    panes(g,x,C,.142,right,3.737,1,1,iron,0x405359)
    lip(g,x,4.293,.543,right+.066,.862,.674,linen)
    skin(g,x,5.155,.287,right,1.047,colour,brick)
    panes(g,x,6.202,.142,right,3.363,1,1,iron,0x405359)
 }else{
    // Glazing turns around the cut in the brick wall.
    panes(g,-w*.5+1.061,C,.334,2.058,3.736,2,1,iron,0x405359)
    lip(g,-w*.5+1.058,4.297,.545,2.219,.874,.772,linen)
    skin(g,-w*.5+1.064,5.17,.328,2.089,1.045,colour,brick)
    panes(g,-w*.5+1.051,6.215,.346,2.117,3.357,2,1,iron,0x405359)
 }
 M(g,()=>{
    const n=front?8:5
    row(n,w/n,u=>skin(g,u,.719,.314,.041,.558,0x985640,brick))
 })
}
function street(ctx,g,w){
 // Work in a common frame for the paving, glazing and the brick end wall.
 const d=20.08,D=w-d,H=4.635
 g.frame(D*.5,0,0,()=>redWing(g,d,true))
 g.frame(-d*.5,0,0,()=>{
   kerbStone(g,D,C,0xbba68d,.298)
   const p=D/13
   const x=p*1.5
   panes(g,0,H,.063,D,F-H,13,1,midnight,0x425c62,.124)
   panes(g,-D*.5+2.5*p,C,.063,p*5,H-C,5,1,midnight,0x30484b)
   panes(g,D*.5-p,C,.063,p*2,H-C,2,1,midnight,0x34494d)
   g.frame(x,0,0,()=>{
     broadEntry(ctx,g,6*p,3,H-C,'学生文化活动中心',midnight,C)
     steps(g,0,.215,6*p+1.579,C,4,2.236,.366,.086,0xc2af91)
     for(const t of duo){
        const X=t*(p*3+.674)
        slab(g,X,.097,1.137,.219,.784,2.141,linen)
        rail(g,X,.878,2.138,X,.329,4.038,3,0x616661,.048,1,.663)
        ctx.yard.pot(g,t*(p*3+.391),1.967,C+.01,.851,t<0?'white':'rose')
        doorLamp(ctx,g,t*(3*p+.251),3.272,.286,.423)
     }
   })
   W(g,()=>{
     for(let i=0;i<14;i++){
        const u=p*(i-6.5)
        bead(g,u,H,.19,.137,F-H,.319,midnight,tin)
        if(i<=5||i>=11)bead(g,u,C,.188,.184,H-C,.352,midnight,tin)
     }
     lip(g,0,6.667,.354,D,.148,.373,iron,tin)
     lip(g,0,H-.221,.312,D,.209,.343,iron,tin)
     for(const t of duo)slab(g,t*(D*.5-.061),.137,.184,.406,F-.074,.628,linen,stone)
   })
   M(g,()=>{
      // Dark cut-out dots on the glass safety stripe.
      row(13,p,u=>{
         skin(g,u,2.126,.173,p-.147,.063,0xbebaa5,tin)
         for(const t of duo)skin(g,u+t*.358,2.318,.179,.101,.101,0xd3bea0,tin)
      })
      for(const t of duo)lamp(ctx,g,t*7.456,6.516,.767,.343)
   })
 })
}
function tallWing(ctx,g,w){
 kerbStone(g,w,.541,sill)
 const strip=3.119,x=-w*.5+strip*.5
 panes(g,x,.521,.031,strip,11.921,2,3,midnight,0x354b59)
 skin(g,strip*.5,.433,.046,w-strip,11.907,colour,brick)
 for(const t of duo){
    const u=x+t*strip*.5
    bead(g,u,.21,.137,.879,11.94,.583,0x9d503f,brick)
    if(t===-1)doorLamp(ctx,g,u,3.075,.449,.369)
 }
 lip(g,x,5.58,.489,strip+.397,.633,.59,linen)
 M(g,()=>{
    g.sign('蒙民伟楼',1.911,3.314,.156,5.372,1.277,0x3a3531)
    for(const t of duo)skin(g,1.91+t*2.917,3.071,.099,.079,.462,0x854834,tin)
    for(const t of duo)lamp(ctx,g,1.91+t*2.439,4.147,.573,.172)
 })
}
function back(ctx,g,w,i){
 kerbStone(g,w,C,0xc7ae90)
 const blind=i===1||i===8||i===10
 if(blind)skin(g,0,C,0,w,F-C,colour,brick)
 else{
    const a=i===7?8:i===11?6:i===2?4:3
    if(i===11||i===7){
       skin(g,0,C,.006,w,F-C,colour,brick)
       const p=w/a
       for(const t of duo){
          const x=t*(w*.5-p*1.026)
          windows(g,x,C,.034,1.931*p,F-C,3,1.369,4.584,colour,iron,.295,blue)
          if(i===11)drop(g,x+t*p*.888,.187,F-.17,steel)
       }
       if(i===11){
          glassDoor(ctx,g,0,.121,.055,3.117,3.162,bronze)
          slab(g,0,3.222,.885,3.828,.206,1.791,linen)
          for(const s of duo)doorLamp(ctx,g,1.849*s,2.237,.053,.346)
          // Lower dark vents are separate from the tall rehearsal-room windows.
          for(const t of duo)grille(g,4.766*t,1.732,.102,2.489,1.401,iron,8)
       }else{
          windows(g,0,5.296,.023,10.513,4.161,4,1.353,2.378,colour,iron)
          grille(g,1.29,2.033,.113,3.695,1.295,iron,7)
       }
    }else{
       windows(g,0,C,0,w,4.152,a,1.897,2.09,colour,bronze)
       windows(g,0,C+4.152,0,w,F-C-4.152,a+1,1.479,2.534,colour,bronze)
       if(i===2){
          glassDoor(ctx,g,-2.77,.098,.421,2.567,2.717,iron,2)
          lip(g,-2.761,2.833,1.66,3.306,.233,1.701,linen)
          doorLamp(ctx,g,-1.046,2.431,.303,.312)
       }
    }
 }
 edge(g,w)
}
function topWorks(ctx,g){
 // The dark square at the north and the ribbed roof over the entrance
 // appear separately in the orthophoto. The precise glazing is inferred.
 const y=T-.268
 g.cap([plan],y,0x848278,roof)
 const tower=[[-24.521,24.736],[-11.328,24.74],[-11.469,6.852],[-24.641,6.851]]
 const h=12.312
 edges(g,tower,(w,i)=>{
    if(i!==0)skin(g,0,T-.376,.042,w,2.124,colour,brick)
    eaves(g,w,h,.985,linen,.389)
 })
 g.cap([tower],13.079,0x79776f,roof)
 // Narrow vertical louvres rise above the dark stair window.
 g.frame(-22.56,24.76,0,()=>{
    row(8,.387,(x,i)=>{
       const H=13.456+i*.138
       post(g,x,6.154,.341,.108,H-6.154,.203,0x5c504d,tin)
    })
    for(let j=0;j<5;j++){
       const H=12.129+j*.311
       bridge(g,[-1.391,H,.346],[1.394,H+.961,.346],.148,.083,0x544641,tin)
    }
    M(g,()=>row(7,.373,u=>skin(g,u,8.372,.477,.213,.107,0x635651,tin)))
 })
 slab(g,-8.553,y,14.691,11.453,1.296,6.238,0x916853,brick)
 top(g,-8.553,y+1.307,14.691,11.617,6.413,0xbe7953,roof)
 M(g,()=>row(13,.836,x=>bead(g,x-8.553,y+1.309,14.697,.028,.037,6.349,0x915d47,tin)))
 lantern(g,5.875,y,-10.519,12.027,10.171,.351,6,5,0x46575d,0x60605a,.149)
 lantern(g,5.778,y,10.886,16.623,12.393,1.456,6,4,0x5a7276,0xd1c8b2,.347)
 lantern(g,6.524,y,2.094,11.082,2.086,.307,5,2,0x526b71,alloy,.121)
 housing(g,-6.591,y,4.994,5.74,2.673,1.736,0xb4a287)
 condensers(ctx,g,-5.959,y,1.711,3)
 duct(g,-10.09,y+.089,4.438,-10.09,-2.275,.681,.507)
 duct(g,-10.211,y+.089,-2.103,-.778,-2.103,.739,.539)
 M(g,()=>{
    for(const u of [-16.618,-13.271])slab(g,u,y,-5.361,.44,.446,.598,0xa59882,stone)
    for(let j=0;j<3;j++)slab(g,18.071,y,-11.532+j*2.158,.33,.337,.589,alloy,tin)
 })
}
function garden(ctx,g){
 const A=ctx.yard
 A.clear(g,1.121,26.886,51.83,16.033,true,true,false)
 A.clear(g,26.358,-1.09,10.876,36.06,true,true,false)
 A.pad(g,-.324,24.279,21.819,12.854,0xbbae97,.078,paving)
 A.pad(g,16.353,26.96,12.051,7.488,0xbbae97,.079,paving)
 A.pad(g,16.928,18.89,13.292,2.04,0xafa088,.068,paving)
 A.pad(g,24.618,22.601,4.796,9.057,0xb4a086,.073,paving)
 A.lane(g,[-3.521,28.544],[-2.273,36.174],6.134,0xc1b29b,.077,path)
 A.lane(g,[18.658,25.454],[30.446,27.153],3.729,0xb5a793,.075,path)
 A.lane(g,[-17.281,24.985],[-17.248,30.577],3.152,0xbba38b,.073,path)
 A.lane(g,[-27.454,30.723],[-10.595,30.684],2.686,0xb7a48b,.071,path,true)
 A.lane(g,[-27.056,31.688],[-30.582,-15.998],2.414,0xb3a68e,.072,path,true)
 A.lane(g,[-29.965,-14.994],[-22.159,-29.986],2.793,0xb9ad95,.073,path)
 A.lane(g,[8.914,-21.787],[8.767,-30.769],3.273,0xad9c86,.079,path,true)
 A.lane(g,[23.086,3.963],[34.048,4.08],3.737,0xb7ac95,.071,path)
 A.pad(g,-15.778,27.916,15.214,5.293,0xbbae97,.061,paving)
 A.pad(g,30.667,-9.053,7.088,10.138,0xbbae97,.067,paving)
 A.bikes(g,13.448,26.671,14,.003)
 A.bikes(g,11.656,29.316,10,.003)
 A.bikes(g,-15.732,27.414,12)
 A.bikes(g,28.264,-9.348,9,Q)
 guard(ctx,g,13.118,24.973,.004,5)
 guard(ctx,g,20.522,27.762,Q,2)
 guard(ctx,g,-16.137,28.992,0,5)
 bounds(ctx,g,3.64,26.318,0,3,1.814)
 bounds(ctx,g,-7.667,26.582,0,2)
 A.strip(g,16.775,21.996,12.234,1,1,.839)
 A.strip(g,-19.832,34.272,11.274,-1,0,1.126)
 A.hedge(g,6.871,32.337,10.546,.837)
 A.display(g,-9.102,22.446,.171)
 A.lamp(g,-7.418,31.391)
 A.lamp(g,23.46,24.672)
 A.lamp(g,-25.439,28.625)
 A.lamp(g,-27.119,-1.126)
 A.lamp(g,27.514,7.314)
 A.bin(g,-8.227,25.738)
 A.bin(g,21.992,24.623)
 A.seat(g,-19.994,32.786,PI)
 A.seat(g,7.612,31.298,PI)
 A.stand(g,[
    [-26.273,20.611,13.831,'plane'],[-30.834,23.886,8.017,'apple'],[-33.937,16.853,16.22,'plane'],
    [-31.441,5.836,11.174,'ginkgo'],[-26.709,-8.684,12.684,'scholar'],[-31.467,-18.552,14.663,'plane'],
    [-28.394,-23.34,9.71,'apple'],[-18.345,-25.669,13.896,'ginkgo'],[-8.915,-24.293,14.24,'plane'],
    [2.131,-26.042,8.345,'apple'],[19.987,-25.339,11.468,'ginkgo'],[27.371,-20.547,12.539,'plane'],
    [27.425,-.398,9.325,'ginkgo'],[28.497,9.442,9.687,'plane'],[27.624,21.997,7.637,'ginkgo'],
    [19.16,21.279,8.107,'scholar'],[12.574,21.614,4.827,'apple'],
    [-24.139,36.071,10.823,'willow'],[-28.466,34.536,8.384,'ginkgo'],[-31.316,34.917,13.779,'plane']
 ])
 A.drifts(g,[[-31.166,22.628,1.436,3],[-32.707,5.751,1.339,1],[-26.782,-6.993,.958,3],
    [-29.813,-18.79,1.314,0],[-16.428,-24.334,1.481,1],[-8.377,-25.472,1.487,3],
    [19.192,-25.669,1.287,0],[27.751,-18.591,1.353,1],[27.774,.551,1.234,3],
    [27.351,9.851,1.176,2],[27.683,21.736,1.207,3],[-12.327,33.818,1.304,2],
    [-25.062,34.718,1.321,1],[-32.496,34.491,1.711,0]])
}
export function club(ctx){
 const g=site(ctx,436)
 g.frame(0,0,a-g.b.a,()=>{
    edges(g,plan,(w,i)=>{
       if(i===3){redWing(g,w,false);edge(g,w)}
       else if(i===4){street(ctx,g,w);edge(g,w)}
       else if(i===5){skin(g,0,.03,0,w,T,colour,brick);kerbStone(g,w,C,linen)}
       else if(i===6)tallWing(ctx,g,w)
       else back(ctx,g,w,i)
    })
    topWorks(ctx,g)
    garden(ctx,g)
 })
 g.emit()
}
