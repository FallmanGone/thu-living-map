// Cast metal and timber by the walks. Seats and bicycles are instanced across
// the two courts and both banks. Positive Z faces the front of the seat.
import {shop,block,level,world,ORIGIN,origin,sin,cos,PI,TAU,BOTH,IRON,WOOD,STONE,iron,bronze,
  granite} from './gateKit.js'

const oxide=0x474341,brass=0xb48d50,oak=0x995634,cork=0xbf7b46
function chair(g){
  const paints=[0xb3723f,0xae653c,0xa5653c,0xb77a49,0x975940]
  level(g,-133,()=>{
    g.box(0,.419,0,1.877,.085,.507,oak,0,WOOD)
    g.box(0,.576,-.282,1.864,.349,.072,cork,0,WOOD)
    for(let s of BOTH)g.box(s*.679,.09,0,.092,.357,.35,iron,0,IRON)
  })
  level(g,133,()=>{
    for(let j=0;j<5;j++){
      const z=.123*(j-2)
      block(g,0,.469+.022*(j-2)**2/4,z,1.996,.049,.106,paints[j],.011,WOOD)
    }
    for(let j=0;j<3;j++){
      const z=-.287-j*.032
      block(g,0,.629+.126*j,z,1.961,.103,.057,paints[j+1],.011,WOOD)
    }
    for(let s of BOTH){
      const x=s*.736
      block(g,x,.418,0,.084,.058,.566,oxide,.015,IRON)
      for(let t of BOTH){
        g.beam([x,.435,.128*t],[x,.095,.228*t],.047,oxide,6,IRON)
        g.cyl(x,.043,t*.218,.076,.058,.061,iron,8,IRON)
      }
      g.beam([x,.414,-.296],[x,.961,-.405],.034,oxide,6,IRON)
      g.beam([x,.359,.228],[x,.676,.196],.037,iron,7,IRON)
      g.beam([x,.676,.196],[x,.701,-.272],.041,iron,6,IRON)
      g.beam([x,.678,.204],[x,.707,-.203],.037,brass,6,IRON)
      g.beam([x,.216,.174],[x,.216,-.166],.026,iron,5,IRON)
    }
    g.box(0,.721,-.298,.244,.083,.027,bronze,0,IRON)
  })
  level(g,44,()=>{
    for(const s of BOTH){
      const x=s*.736
      for(let j=0;j<5;j++){
         const z=.123*(j-2)
         g.cyl(x,.514+.022*(j-2)**2/4,z,.017,.014,.009,brass,7,IRON)
      }
      for(let j=0;j<3;j++){
         const z=-.255-j*.032
         g.beam([x,.679+.126*j,z],[x,.679+.126*j,z+.019],.012,brass,7,IRON)
      }
    }
  })
}
function cycle(g,azure){
  const frame=azure?0x5099a2:0xe8a938, rim=0xbaa684,tyre=0x373536
  // Keep the oblique tube, the curved fork, carrier and the slotted front
  // basket readable at walking distance. Fine spokes only at close range.
  const r=.329,h=.363,eye=.571
  const point=(x,a,R=r,z=0)=>[x+R*cos(a),h+R*sin(a),z]
  const path=(array,r,c,n=6)=>{
     for(let j=1;j<array.length;j++)g.beam(array[j-1],array[j],r,c,n,IRON)
  }
  level(g,158,()=>{
    for(let x of [-eye,eye]){
       for(let j=0;j<16;j++){
          const a=TAU*j/16,d=TAU*(j+1)/16
          path([point(x,a),point(x,d)],.033,tyre,5)
       }
       g.beam([x,h,-.083],[x,h,.083],.043,oxide,7,IRON)
    }
    for(let s of BOTH){
       path([[-eye,h,.056*s],[-.06,.364,.048*s],[-.211,.868,0],[-eye,h,.056*s]],.018,frame)
       path([[eye,h,.058*s],[.381,.816,.022*s],[.345,1.021,0]],.024,frame)
    }
    path([[-.087,.365,0],[.182,.512,0],[.379,.782,0]],.037,frame)
    path([[-.202,.791,0],[.314,.748,0]],.023,frame)
    path([[-.201,.811,0],[-.23,.941,0]],.021,iron)
    block(g,-.229,.928,0,.231,.067,.153,tyre,.025,IRON)
    path([[.348,1.043,0],[.276,1.059,-.227]],.023,oxide)
    path([[.352,1.043,0],[.276,1.059,.227]],.023,oxide)
    g.box(.598,.798,0,.318,.039,.34,oxide,0,IRON)
    g.box(.597,1.008,0,.329,.035,.362,oxide,0,IRON)
    for(let side of BOTH){
       g.box(.759,.822,.121*side,.018,.206,.03,iron,0,IRON)
       g.box(.444,.822,.121*side,.018,.206,.03,iron,0,IRON)
    }
    g.box(-.619,.731,0,.498,.049,.156,oxide,0,IRON)
    g.box(-.846,.749,0,.048,.055,.098,0xaf493a,0,IRON)
    path([[-.113,.361,0],[-.153,.014,.161]],.017,iron)
    path([[-.605,.381,0],[-.806,.733,0]],.016,iron)
    g.beam([-.069,.353,-.061],[-.069,.353,.061],.101,bronze,10,IRON)
  })
  level(g,57,()=>{
    for(let x of [-eye,eye]){
       for(let j=0;j<18;j++){
          const a=TAU*j/18,t=TAU*(j+1)/18
          path([point(x,a,.294),point(x,t,.294)],.013,rim,4)
          path([point(x,a,.291),point(x,a+.416,.039,j%2?.025:-.025)],.006,0xaa9b85,3)
       }
       for(let j=0;j<7;j++){
          const a=PI*(j/10+.151),t=a+PI*.1
          const c=x>0?frame:0x5d625c
          g.quad(point(x,a,.373,.05),point(x,a,.373,-.05),point(x,t,.373,-.05),point(x,t,.373,.05),c,IRON)
       }
    }
    for(let side of BOTH){
       for(let i=-2;i<=2;i++){
          path([[.59+.065*i,.81,side*.159],[.59+.074*i,1.023,side*.181]],.01,oxide,4)
          path([[.741,.809,i*.069],[.766,1.023,i*.082]],.011,oxide,4)
       }
       const x=-.072+.12*side,y=.36-.065*side
       path([[-.07,.362,.081*side],[x,y,side*.081]],.015,bronze,5)
       g.box(x,y,side*.144,.093,.036,.127,iron,0,IRON)
    }
    g.box(.758,.871,0,.048,.072,.113,0xe2ceb1,0,IRON)
  })
}
function posted(g){
  const colour=0x423944,brass=0xaa895f
  g.box(0,.014,0,.618,.098,.339,granite,0,STONE)
  g.box(0,.087,0,.118,.787,.134,colour,0,IRON)
  block(g,0,.705,.066,.998,.592,.102,colour,.019,IRON)
  g.box(0,.736,.119,.934,.513,.047,0x755680,0,IRON)
  level(g,85,()=>{
    for(let q of BOTH)g.box(0,1.008+.239*q,.14,.886,.022,.031,brass,0,IRON)
    g.box(-.283,.875,.142,.202,.196,.028,0xb39681,0,IRON)
    for(let j=0;j<4;j++){
       const w=[.492,.501,.372,.447][j]
       g.box(.168-w*.066,.832+j*.079,.149,w,.026,.018,0xd3ba94,0,IRON)
    }
  })
}
export function seating(ctx){
 const sets=new Map()
 function put(name,x,z,a,y=.061,s=1,site=ORIGIN){
    const [u,v]=world(x,z,site)
    if(!sets.has(name))sets.set(name,[])
    sets.get(name).push([u,v,a+site.a,s,y])
 }
 function emit(){
    for(let [name,sites] of sets){
       const g=shop(ctx,origin)
       if(name==='bench')chair(g)
       else if(name==='post')posted(g)
       else cycle(g,name==='blue')
       g.emit(sites)
    }
    sets.clear()
 }
 return {put,emit}
}
