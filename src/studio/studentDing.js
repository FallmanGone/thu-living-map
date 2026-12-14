// Dingxiang Yuan. A 2015 exterior has the same low gable as the campus
// dining map of April 2026. The north-west entry and the smaller south-east
// projection sit across the circular room. Only the near side is photographed.
import {site,duo,row,PI,Q,TAU,cos,sin,round,tiler,turn,edges,bay,slab,skin,post,bead,top,lip,
  bridge,drop,steps,glassDoor,lamp,doorLamp,grille,housing,duct,condensers,terrace,W,M,L,pane,
  shade,wall,tin,stone,light,paving,roof,zinc} from './studentKit.js'
import {panes,kerbStone,lantern,bronze,bright,sill,alloy} from './studentPublic.js'
import {collectors,silverCap} from './studentSolar.js'
import {shutter} from './studentWorks.js'
const cx=11.77,cz=-6.818,R=17.206,angle=2.325,second=-.467
const warm=0xc4b599,milk=0xd6cbb2,chalk=0xe3d7bf,grey=0x887f70,mullion=0x454b49,
  brass=0xba8d49,red=0xad382d,night=0x343635,metal=0x627273
const height=[[1.163,7.962],[2.556,7.863],[7.289,7.247],[11.161,6.597],[14.586,5.926],[17.2,5.17]]
function dome(ctx,g){
 // Each wedge has its own seam direction. Keep the paper grain radial
 // all the way round, including both sides of the cut at north.
 const tiles=tiler(ctx,g.b),n=48,a0=.089
 const P=(i,r,h)=>[r*cos(a0+TAU*i/n),h,r*sin(a0+TAU*i/n)]
 for(let j=1;j<height.length;j++){
    const [r,y]=height[j-1],[R,Y]=height[j],s=TAU/n*.5
    for(let i=0;i<n;i++){
       const p=P(i,r,y),q=P(i+1,r,y),u=P(i+1,R,Y),v=P(i,R,Y)
       const a=r*s,b=R*s
       tiles.tile(g,[p,q,u,v],[[-a,r],[a,r],[b,R],[-b,R]],i%2?0x72736a:0x707069,zinc)
       if(i%4===0)W(g,()=>bridge(g,p,v,.083,.074,0x999584,tin))
       else L(g,()=>bridge(g,p,v,.023,.026,0x939084,tin))
       if(j===height.length-1)M(g,()=>bridge(g,u,v,.091,.083,0xb3aa91,tin))
    }
 }
 tiles.emit()
 turn(g,0,4.207,0,[[0,17.146],[.145,17.442],[.634,17.526],[.722,17.647],[.823,17.647],
   [.842,17.369],[.968,17.347],[.985,17.13]],48,milk,wall)
 turn(g,0,4.189,0,[[0,17.145],[.113,17.415],[.174,17.48],[.211,17.482]],48,grey,tin)
 turn(g,0,7.85,0,[[0,1.189],[.15,1.262],[.255,.981],[.321,.003]],18,0x988f77,tin)
 for(let j=0;j<6;j++){
   g.frame(0,0,.065+j*PI/3,()=>{
     // Six dark flared segments can be made out in the aerial view.
     const a=[-.208,7.926,2.841],b=[.208,7.926,2.841]
     const A=[-1.181,7.43,6.689],B=[1.181,7.43,6.689]
     g.quad(a,b,B,A,0x32464b,shade)
     for(const [p,q] of [[a,A],[b,B],[A,B],[a,b]])bridge(g,p,q,.106,.128,0x777367,tin)
     M(g,()=>{
        g.beam([0,7.964,2.838],[0,7.481,6.669],.043,grey,4,tin)
        bridge(g,[-.768,7.713,4.918],[.768,7.713,4.918],.062,.096,0x858377,tin)
        g.quad([-.874,7.412,6.624],[.871,7.412,6.624],[.871,7.245,6.624],[-.874,7.245,6.624],metal,tin)
     })
   })
 }
}
function roundWall(g,w,i){
 kerbStone(g,w,.732,0xaba18d,.186)
 bay(g,0,.696,0,w,3.594,1,2,warm,mullion,.785,.586,wall,'ribbon',0x455863)
 lip(g,0,1.285,.249,w+.061,.175,.316,0xb6a588)
 for(const t of duo){
    const x=.5*w*t
    bead(g,x,.102,.044,.322,4.207,.312,0xb7a88f,wall)
    M(g,()=>{
       skin(g,x,.681,.267,.051,3.53,0x9f8e72,wall)
       skin(g,x*.5,1.487,.085,.058,1.943,mullion,tin)
    })
 }
 bead(g,0,1.266,.116,.194,2.416,.212,0xc8ba9d,wall)
 lip(g,0,3.585,.283,w+.126,.616,.323,milk,wall)
 M(g,()=>{
    skin(g,0,2.992,.117,w-.276,.098,0x676b5d,tin)
    if(i%3===2)drop(g,-w*.5+.176,.176,4.31,grey)
    if(i===6||i===14)grille(g,w*.265,3.756,.289,.711,.282,grey,3)
 })
}
function awning(g){
 const x=2.139,y=3.816,d=1.647,n=10
 const pos=(i,z,a=0)=>{
    const v=2*i/n-1
    return [x*v,y+.353*(1-v*v)+a,z]
 }
 for(let i=0;i<n;i++){
    g.quad(pos(i,d),pos(i+1,d),pos(i+1,0),pos(i,0),0xd9bf89,tin)
    bridge(g,pos(i,d),pos(i+1,d),.096,.109,0x9a753f,tin)
    M(g,()=>{
       bridge(g,pos(i,d*.486),pos(i+1,d*.486),.053,.066,brass,tin)
       bridge(g,pos(i,d,.074),pos(i+1,d,.074),.032,.031,bright,tin)
    })
 }
 for(let i=0;i<=n;i+=2){
    bridge(g,pos(i,d),pos(i,0),.083,.138,0x835936,tin)
    M(g,()=>bridge(g,pos(i,d,.047),pos(i,0,.047),.053,.047,brass,tin))
 }
 for(const s of duo)g.beam([1.624*s,3.502,.114],[1.624*s,3.87,1.307],.049,bronze,5,tin)
}
function curtain(g){
 // Padded strips only hang outside the door in winter. The inspection
 // window sits a little higher than the handles of the glass doors.
 M(g,()=>{
    const c=0xcfcab9
    bead(g,0,0,0,.763,2.296,.08,c,wall)
    skin(g,0,1.313,.056,.329,.515,night,tin)
    skin(g,0,1.356,.068,.252,.428,0x596163,pane)
    for(const t of duo)skin(g,t*.322,.051,.043,.023,2.173,0xaca699,wall)
    lip(g,0,2.223,.081,.809,.089,.179,0xa29d8c,tin)
 })
 L(g,()=>{
    for(let i=0;i<6;i++){
       const y=.178*i+.083
       for(const t of duo)g.beam([-.321*t,y+.179,.061],[0,y,.068],.009,0xb7af9b,4,tin)
    }
 })
}
function porch(ctx,g,a,r,main){
 g.frame(0,0,a,()=>g.frame(0,r,0,()=>{
    const w=main?7.581:6.85,d=r-16.214,Y=4.168,H=.407
    for(const t of duo){
       const x=t*w*.5
       g.frame(x,-d*.5,-Q*t,()=>{
          skin(g,0,.012,0,d,Y-.011,warm,wall)
          lip(g,0,Y-.118,.082,d+.076,.116,.129,sill)
          M(g,()=>grille(g,0,2.581,.049,d*.526,.38,grey,3))
       })
       const D=w*.5-1.637
       skin(g,t*(1.635+.5*D),.009,.011,D,Y,milk,wall)
       const X=t*(1.655+D*.5)
       panes(g,X,1.176,.072,D*.719,2.114,1,1,mullion,0x415355,.084)
       for(const s of duo)bead(g,X+s*.362*D,1.121,.135,.103,2.27,.158,night,tin)
       lip(g,X,1.091,.227,D*.762,.099,.146,night,tin)
       lip(g,X,3.308,.183,D*.751,.099,.163,night,tin)
       if(t===1){
          skin(g,X,.448,.036,.844,.404,0x5e513e,tin)
          M(g,()=>row(4,.052,v=>skin(g,X,.649+v,.049,.613,.014,0xc8aa7a)))
       }
    }
    top(g,0,Y,-d*.5,w+.056,d,milk,roof)
    const P=2.017,B=4.528,H2=5.194
    skin(g,0,Y-.086,.071,P*2,B-Y+.087,milk,wall)
    g.tri([-P,B,.071],[P,B,.071],[0,H2,.071],milk,wall)
    for(const t of duo){
       const z=-d-.341
       g.quad([t*P,Y,.074],[t*P,B,.074],[t*P,B,z],[t*P,Y,z],warm,wall)
       g.quad([t*P,B,.091],[0,H2,.091],[0,H2,z],[t*P,B,z],0x9e9e8e,zinc)
       bridge(g,[t*P,B,.085],[0,H2,.085],.108,.084,grey,tin)
    }
    steps(g,0,.063,6.093,H,2,.912,.323,.088,0xcfbfa1)
    glassDoor(ctx,g,0,H,.009,3.213,2.968,0x9d9986,4)
    lip(g,0,3.401,.091,3.611,.719,.186,0x887052,wall)
    awning(g)
    M(g,()=>{
       skin(g,0,2.752,.169,1.941,.544,night,tin)
       g.sign('丁香园',0,3.014,.192,1.463,.491,0xe4563c)
       g.sign('丁香园',0,3.623,.112,1.313,.371,0xf5be67)
       bead(g,0,3.257,.25,.237,.209,.186,night,tin)
       skin(g,0,3.282,.357,.157,.143,0xffeab1,light)
       for(const t of duo)bead(g,1.859*t,3.182,.156,.104,.172,.181,0xffdda1,light)
    })
    row(4,.792,u=>ctx.modules.repeat('winter-door',curtain,g,u,.408,.398,0,1,
         u=>u.season.value.z>.396||u.weather.value.y>.082))
    lamp(ctx,g,0,3.277,.938,.847)
    ctx.yard.clear(g,0,-1.277,w+.298,d+4.487,true,true)
    ctx.yard.pad(g,0,1.877,main?5.932:7.248,3.937,0xb9ac96,.082,paving)
 }))
}
function annex(ctx,g){
 const y=4.132,r=g.b.rings[0]
 edges(g,r,(w,i)=>{
   if(i>=4&&i<=16){roundWall(g,w,i);return}
   if(i!==0&&i!==1&&i!==2&&i!==18){
      skin(g,0,.013,0,w,4.269,warm,wall)
      return
   }
   kerbStone(g,w,.561,grey)
   const n=round(w/4.111)
   bay(g,0,.48,.011,w,y-.477,1,n,milk,0x665b4f,.684,.548,wall,'grid',0x425763)
   W(g,()=>{
      row(n-1,w/n,u=>bead(g,u,.334,.087,.35,y-.278,.262,warm,wall))
      row(n,w/n,u=>lip(g,u,1.161,.276,w/n*.732,.158,.318,0xc3b297))
   })
   if(i===1){
      shutter(ctx,g,-7.486,.13,.191,3.667,3.248)
      glassDoor(ctx,g,3.359,.136,.127,2.537,2.992,mullion)
      doorLamp(ctx,g,1.679,2.63,.287,.272)
      slab(g,-1.728,3.786,1.084,21.352,.171,2.435,0xc2b396,tin)
      M(g,()=>row(5,4.592,u=>post(g,u-1.73,.149,2.166,.081,3.659,.118,metal,tin)))
   }
   if(i===0){
      glassDoor(ctx,g,-4.272,.126,.182,2.59,2.847,mullion)
      slab(g,-4.271,3.077,.798,3.551,.177,1.682,grey,tin)
      doorLamp(ctx,g,-2.448,2.617,.149,.253)
   }
   lip(g,0,y-.284,.278,w+.097,.356,.363,warm,stone)
   terrace(g,w,y,0xae9c81,0xbaa589,.329)
   for(const t of duo)drop(g,t*(w*.5-.279),.189,y+.057,grey)
 })
 const plan=[r[0],r[1],r[2],r[3],r[18]]
 g.cap([plan],y,0x858376,roof)
 slab(g,-22.429,y,3.927,10.746,1.288,19.151,0xa5947a,wall)
 top(g,-22.429,y+1.302,3.927,10.851,19.227,0x817e76,roof)
 lantern(g,-22.495,y+1.281,8.292,9.618,8.609,.81,5,4,0x9baca9,0xc8c0a8)
 condensers(ctx,g,-22.51,y+1.299,-3.126,5)
 condensers(ctx,g,-22.449,y+1.299,-.655,4)
 housing(g,-11.643,y,9.283,8.716,10.261,.978,0xab9377)
 duct(g,-21.229,y+.156,15.136,-3.012,15.137,.937,.748,alloy)
 duct(g,-3.12,y+.221,15.187,-3.121,8.909,.639,.712,alloy)
 collectors(ctx,g,-10.809,y,18.427,22.682,5.335,9,2,0x63787c)
 for(const x of [-14.023,-11.327,-8.743])silverCap(g,x,y,-6.74,1.821,1.66)
}
export function lilac(ctx){
 const g=site(ctx,440)
 annex(ctx,g)
 g.frame(cx,cz,0,()=>{
    dome(ctx,g)
    porch(ctx,g,angle,19.621,true)
    porch(ctx,g,second,18.778,false)
 })
 g.emit()
}
