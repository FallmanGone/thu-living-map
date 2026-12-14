// West elevation, from the street and the present dining-centre photograph.
// The openings are staggered from one storey to the next. The ground floor
// facing Xue Tang Road is the semi-basement on the other side of the site.
import {duo,row,Q,round,skin,slab,bead,post,lip,bridge,glassDoor,doorLamp,steps,M,W,level,brick,tin,
  light} from './studentKit.js'
import {face,lightRed,brown,glass,glint,black,alum,steel,sill,screen,reflective,inset,Y,upper,
  west,under,panelRoof} from './studentFenDetail.js'
import {spaced} from './studentTao.js'
const portal=43.894
// In plan the top ribbon is backed by five triangular fins. Their broad
// west ends are vented brick, with very narrow vertical shades between.
function teeth(ctx,g){
 for(const [a,b,e] of [[0,9.491,11.636],[11.636,21.539,23.747],[23.747,33.634,35.794],
    [35.794,45.963,48.215],[52.53,62.516,64.841]]){
    const x=(a+b)*.5,w=b-a,P=14.456,H=3.612
    const z=-7.246,F=Y+1.216
    reflective(g,x,P,.059,w,H,round(w/1.283),1,0x36505c)
    lip(g,x,P-.119,.502,w,.133,.477,0xcc9066)
    lip(g,x,P+H-.027,.586,w,Y-P-H+.03,.669,face,brick)
    const n=round(w/.419)
    W(g,()=>row(n,w/n,u=>bead(g,x+u,P,.347,.082,H,.771,steel,tin)))
    const A=[a,F,z],B=[b,F,.487],C=[e,F,.487],D=[e,F,z]
    g.quad(A,D,C,B,0x696d65,tin)
    g.tri([a,Y+.009,.487],[a,Y+.009,z],[b,Y+.009,.487],0x506368,tin)
    g.quad([a,Y,z],[b,Y,.487],B,A,face,brick)
    g.quad([a,upper,z],[e,upper,z],D,A,brown,brick)
    g.quad([a,upper,.01],[a,upper,z],[a,Y,z],[a,Y,.01],brown,brick)
    g.quad([e,upper,z],[e,upper,.02],C,D,brown,brick)
    W(g,()=>row(6,1.083,x=>{
       const t=.513+x*.137
       bridge(g,[a+(b-a)*t,F+.013,z+(.487-z)*t],[e,F+.013,z+(.487-z)*t],.038,.041,steel,tin)
    }))
    bead(g,(b+e)*.5,P-.322,.222,e-b,F-P+.321,.497,face,brick)
    screen(ctx,g,(b+e)*.5,P+.036,.493,e-b-.229,F-P-.557,false)
    bridge(g,A,B,.127,.081,alum,tin)
    bridge(g,D,C,.127,.081,alum,tin)
    lip(g,(b+e)*.5,F-.057,.533,e-b+.074,.095,.24,alum,tin)
 }
 // Behind the return the white roof edge continues to the fourth blade.
 lip(g,50.36,14.137,.228,4.649,Y-14.137,.318,lightRed,brick)
 lip(g,50.36,Y-.059,.241,4.686,.082,.436,alum,tin)
}
function blank(ctx,g,w){
 // South-facing quarter of the façade and the low openings on the left.
 for(const [a,b,f] of [[0,9.164,1],[36.094,38.166,1],[0,4.271,0],[6.145,9.034,0],
   [36.223,39.084,0],[39.491,47.299,0],[44.21,46.665,1],[61.298,64.853,1],[60.742,64.854,0]]){
    screen(ctx,g,(a+b)*.5,f?9.337:4.413,.048,b-a,f?3.049:3.003)
 }
 const rows=[
   [[9.351,20.536,5],[21.716,25.23,2],[26.558,34.818,4],[48.914,53.854,2],[54.9,59.073,2]],
   [[9.413,13.505,2],[14.343,22.306,4],[23.213,27.167,2],[28.374,31.206,2],
     [31.967,34.968,2],[39.382,43.619,2],[48.602,53.796,2],[55.138,57.299,1],[57.854,60.135,1]]
 ]
 rows.forEach((list,j)=>{
   const y=j?9.124:4.132,h=j?3.357:3.284
   for(const [a,b,n] of list){
      const x=(a+b)*.5
      inset(g,x,y,.029,b-a,h,n,.357)
      if(n>=4){
         slab(g,x,y,.704,(b-a)*.531,h,1.167,black,tin)
         reflective(g,x,y+.066,1.302,(b-a)*.531-.067,h-.117,3,1,glint)
         for(const t of duo)g.frame(x+t*(b-a)*.268,.829,-t*Q,()=>{
            reflective(g,0,y+.087,0,.987,h-.146,1,1,steel)
         })
         slab(g,x,y+h,1.157,(b-a)*.552,.118,.779,0x4a4c4e,tin)
      }
   }
   lip(g,w*.5,y+h+.006,.425,w+.077,.155,.466,face,brick)
   lip(g,w*.5,y-.219,.343,w+.059,.189,.368,lightRed,brick)
 })
}
function lettering(g){
 const Y=3.792
 for(const t of duo)bead(g,t*1.335,Y,2.773,.041,1.562,.041,black,tin)
 M(g,()=>{
    spaced(g,'清芬园',0,Y+1.581,2.84,1.843,1.132,1.329,0xd2b791)
    g.sign('QING FEN YUAN',0,Y+.542,2.906,5.617,.716,0xd7c3a6)
    for(const y of [.182,.866])bead(g,0,Y+y,2.794,5.424,.069,.065,steel,tin)
    row(5,1.249,x=>bead(g,x,Y+.059,2.704,.046,.858,.051,0x444546,tin))
    for(const s of duo)bead(g,2.464*s,Y+.034,2.791,.046,2.097,.057,alum,tin)
 })
}
function westEntry(ctx,g){
 steps(g,0,.029,7.779,west,2,1.338,.332)
 glassDoor(ctx,g,0,west,.217,6.175,2.859,black,6)
 for(const t of duo){
    bead(g,t*3.519,.084,.245,.734,3.423,.891,face,brick)
    post(g,t*2.053,west,.484,.139,2.95,.217,alum,tin)
    doorLamp(ctx,g,t*3.558,2.792,.671,.347)
    M(g,()=>skin(g,t*3.532,1.432,.711,.552,.981,t<0?0x84305d:0x8e3146,tin))
 }
 slab(g,0,3.264,1.522,9.317,.326,3.119,black,tin)
 panelRoof(g,0,3.527,1.432,9.544,3.32,0x555251)
 under(g,0,3.262,1.618,9.287,2.893,0x514332)
 M(g,()=>{
    row(5,1.658,x=>bead(g,x,3.224,2.844,.097,.047,.154,0xffdb93,light))
    row(6,1.027,x=>skin(g,x,west+1.041,.43,.916,.128,0x692051,tin))
 })
 level(g,75,()=>{
    skin(g,-3.532,1.952,.723,.363,.051,0xdebfa8,tin)
    for(let j=0;j<3;j++)skin(g,-3.572,1.612+j*.091,.722,.287,.023,0xdaa486,tin)
    row(6,1.027,x=>skin(g,x,west+1.081,.439,.265,.031,0xd8ad90,tin))
 })
 lettering(g)
}
export function westWall(ctx,g){
 g.frame(-21.45,-21.4,Q,()=>{
    const w=64.88
    g.frame(w*.5,0,0,()=>sill(g,w))
    for(const s of duo)bead(g,w*.5+s*(w*.5-.128),.04,.143,.312,Y-.093,.388,face,brick)
    lip(g,w*.5,.021,.477,w,.394,.553,0xbaa58a)
    row(14,2.451,(u,j)=>{
       inset(g,u,.512,.031,1.468,2.321,1,.449,j%4?glass:steel)
       if(j===0)screen(ctx,g,u,.516,.091,1.456,2.221,false)
    },20.97)
    lip(g,20.998,2.833,.469,35.536,.311,.484,face,brick)
    for(const u of [49.654,55.922,58.23])inset(g,u,.669,.031,1.69,2.155,1,.429,0x546268)
    screen(ctx,g,62.53,.63,.063,4.604,2.186)
    g.frame(portal,0,0,()=>westEntry(ctx,g))
    blank(ctx,g,w)
    teeth(ctx,g)
 })
}
