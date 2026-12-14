// 735 • The laboratory court at the east, its second pass-through, and
// the smaller flat-roofed mass and octagonal lecture room at the west.
import {
  PI,Q,TAU,BOTH,row,list,k,sin,cos,max,round,vary,M,N,middle,box,bead,skin,slab,post,top,area,ring,
  port,segment,roof,coping,parapet,ribbon,door,downlight,condensers,roofHatch,alum,chrome,zinc,ash,
  duct,slope,plumbing
} from './sceneEastKit.js'
import {elevation,lite,porch} from './sceneEastPanels.js'
import {
  terra,clay,coral,ironGrey,stone,basalt,pearlGrey,glass,glassDark,green,verdigris,capGreen,copper,
  eave,left,right,offices,arcadeHead
} from './sceneEastScienceGallery.js'
const y=.135,westH=14.242,eastH=14.677,road=0xb29d86,metal=0x58545a,
  northWest=-33.916,northEast=-32.732,westEdge=-73.638,eastEdge=72.438
function exterior(ctx,g,w,b,h,n,opts={}){
 const {count=3,posture=true,aircons=0,c=terra,door=0,vent=false}=opts
 if(w<2.497){
   skin(g,0,b,0,w,h-b,c,k.brick)
   bead(g,0,h-.841,0,w+.08,.877,.271,stone)
   return
 }
 offices(ctx,g,w,n,b,h-b,count,{aircons,brick:c,decor:posture,fins:posture})
 if(b<.45)bead(g,0,.039,.067,w,.779,.218,stone)
 if(door)porch(ctx,g,door,.562,.937,4.831,3.154,4,ironGrey,glass,{depth:2.35,shade:pearlGrey})
 if(w>7)for(const s of BOTH)plumbing(g,s*(w*.5-.272),b+.172,.153,h-b-.496)
 if(vent)row(n,w/n,u=>{
    M(g,()=>{
       skin(g,u,h-1.771,.027,1.052,.443,basalt,k.metal)
       row(4,.107,v=>bead(g,u,h-1.563+v,.073,1.041,.06,.129,stone))
    })
 })
}
function copperReturn(ctx,g,a,b){
 port(g,a,b,w=>{
    offices(ctx,g,w,3,.114,eave-.114,4,{fins:true,decor:false,brick:clay})
    bead(g,0,.064,.049,w,.732,.167,stone)
    for(const s of BOTH)post(g,s*(w*.5-.156),.117,-.052,.357,eave-.283,.337,terra,k.brick)
 })
}
function west(ctx,g){
 const X=-48.651,Z=-.104
 const pl=area((westEdge+X)*.5,(northWest+Z)*.5,X-westEdge,Z-northWest)
 ring(g,pl,(w,i)=>{
    if(i!==1)exterior(ctx,g,w,.103,westH,i%2?9:7,{aircons:i===3?3:2,vent:i===2,door:i===3?6.273:0})
 })
 copperReturn(ctx,g,[left,northWest],[X,northWest])
 port(g,[X,northWest],[X,Z],w=>{
    elevation(g,w,westH,eave-westH,1,{n:8,c:clay,kind:'brick',glass,trim:metal,stone})
    bead(g,0,eave-.853,-.044,w,.851,.294,pearlGrey)
 })
 roof(g,pl,westH,0xa39c87)
 coping(g,pl,westH,.424,stone,{cap:pearlGrey})
 // A checker of blue and pearl roof lights set in a single raised frame.
 const x=-60.692,z=-13.147,H=westH+.724,w=16.207,d=16.621
 slab(g,x,westH,z,w+.214,.654,d+.214,basalt,k.metal)
 top(g,x,H,z,w,d,glass,k.dark)
 middle(g,()=>{
    row(10,w/10,(u,i)=>row(10,d/10,(v,j)=>{
       const light=(i+j)%2
       top(g,x+u,H+.027,z+v,w/10-.094,d/10-.097,vary(g,light?0x91a9ad:0x79929b,.074),k.dark)
    }))
    row(11,w/10,u=>bead(g,x+u,H+.029,z,.083,.053,d,alum,k.metal))
    row(11,d/10,u=>bead(g,x,H+.021,z+u,w,.069,.084,chrome,k.metal))
 })
 roofHatch(g,-52.547,westH,-29.181,4.758,5.752,2.361,0xc0b5a0,ash)
 condensers(ctx,g,-70.634,westH,-13.487,9,Q,1.044)
 for(const x of [-57.756,-61.649,-65.393]){
    slab(g,x,westH,-2.918,3.019,1.463,2.779,0xb8afa1,k.metal)
    g.cyl(x,westH+1.442,-2.918,.966,.967,.124,metal,14,k.metal)
    M(g,()=>row(6,TAU/6,u=>g.beam([x,westH+1.59,-2.918],[x+.741*cos(u),westH+1.592,-2.918+.741*sin(u)],.101,zinc,4,k.metal)))
 }
 duct(g,-60.281,westH,-24.398,16.717,.636,.738)
}
function east(ctx,g){
 const X=45.611,N=northEast,E=72.436,S=14.034
 const edge=area((E+X)*.5,(S+N)*.5,E-X,S-N)
 const court=area(54.161,-14.076,16.471,17.393).reverse()
 ring(g,edge,(w,i)=>{
    if(i===3)return
    if(i===0){
       const left=50.239,X=(left+E)*.5
       g.frame(X-(E+45.611)*.5,0,0,()=>exterior(ctx,g,E-left,.056,eastH,6,{aircons:3,door:-3.532}))
    }else exterior(ctx,g,w,.112,eastH,i===1?13:7,{aircons:i===1?4:2,door:i===1?10.243:0})
 })
 ring(g,court,(w,i)=>exterior(ctx,g,w,.112,i===3?eave:eastH,5,{aircons:3,posture:false,c:clay}))
 copperReturn(ctx,g,[X,N],[right,N])
 g.frame(X,(N+S)*.5,-Q,()=>{
    skin(g,0,eastH-.212,0,S-N,eave-eastH+.212,terra,k.brick)
    bead(g,0,eave-.865,-.037,S-N,.896,.367,pearlGrey)
 })
 // A tall return at the change of roof height. Most of it sits
 // behind the lower lab roofs and only the parapet remains visible.
 port(g,[50.239,13.984],[45.637,-5.727],w=>{
    skin(g,0,eastH-.177,0,w,eave-eastH+.209,clay,k.brick)
    bead(g,0,eave-.864,0,w,.899,.306,stone)
    row(4,w/4,u=>lite(g,u,eastH+.369,.08,1.261,2.138,2,{d:-.02,c:metal,glass:glassDark}))
 })
 roof(g,edge,eastH,0x9c9383,[court])
 for(const p of [edge,court])ring(g,p,(w,i)=>{
    // The western wall continues a storey above the low roof.
    if(i!==3)parapet(g,w,eastH,.419,stone,{cap:pearlGrey})
 })
 roofHatch(g,66.813,eastH,.489,6.219,7.481,2.658,ash,0x948978,-Q)
 condensers(ctx,g,70.457,eastH,-21.832,7,-Q,1.07)
 condensers(ctx,g,67.287,eastH,10.913,5,0,.956)
 duct(g,68.771,eastH,-12.821,17.333,.693,.586,0xb7ab95,-Q)
 for(const x of [54.418,58.743])slab(g,x,eastH,-28.808,1.582,.693,1.732,stone,k.metal)
}
function secondaryGate(ctx,g){
 const W=37.779,E=47.622,V=73.661,N=16.787,B=38.983,S=53.602,
   z=25.766,C=(E+W)*.5,w=E-W,U=3.685,H=13.912
 const outer=[[W,N],[W,S],[V,S],[V,B],[E,B],[E,N]]
 const ends=[[[W,S],[V,S],10],[[V,S],[V,B],4],[[V,B],[E,B],7]]
 for(const [p,q,n] of ends)port(g,p,q,width=>exterior(ctx,g,width,.122,H,n,
   {aircons:3,door:n===4?.017:0,vent:n===10,posture:n!==4}))
 const h=4.814
 for(const s of BOTH){
    const a=s>0?-Q:Q,x=s>0?E:W,r=s>0?B:S
    g.frame(x,z,a,()=>{
       arcadeHead(g,U*2,2.985,1.087,.959,h,terra,.351)
       offices(ctx,g,U*2,2,h-.021,H-h+.011,2,{fins:false,brick:clay})
       for(const t of BOTH){
          const x=(U+.568)*t
          slab(g,x,.013,-.518,1.138,H,1.078,clay,k.brick)
          slab(g,x,.061,-.488,1.203,.893,1.159,pearlGrey)
          bead(g,x,2.635,.037,1.183,.417,.192,stone)
          post(g,x,h,.092,.169,H-h-.577,.224,coral,k.brick)
       }
    })
    const wall=(l,r)=>g.frame(x,(l+r)*.5,a,()=>exterior(ctx,g,r-l,.094,H,max(1,round((r-l)/3.711)),
        {aircons:4,posture:false}))
    wall(N,z-U-1.099)
    wall(z+U+1.113,r)
    g.frame(C,z+s*U,s>0?PI:0,()=>{
       elevation(g,w,.078,h,1,{kind:'brick',c:clay,n:3,glass:glassDark,trim:metal,ww:.491,wh:.515})
       row(4,w/4,u=>bead(g,u,3.647,.043,1.168,.145,.294,stone))
    })
 }
 box(g,C,h,z,w,.428,U*2,pearlGrey)
 ctx.walk(g,C,z,w+.142,U*2,.149,brickCourt)
 row(3,2.887,v=>{
    downlight(ctx,g,C+v,h,z,.381,.154)
    M(g,()=>top(g,C+v,.169,z,.085,U*2,pearlGrey))
 })
 roof(g,outer,H+.016,0x9e978c)
 coping(g,outer,H+.039,.539,stone,{cap:pearlGrey})
 roofHatch(g,43.507,H+.032,42.045,6.022,4.321,1.911,stone,0x968f83)
 condensers(ctx,g,61.047,H+.027,40.818,6,PI,1.083)
 condensers(ctx,g,70.61,H+.027,48.46,3,-Q,.933)
 duct(g,58.162,H+.023,42.924,19.051,.627,.618)
}
const brickCourt=0xb38267
function lectureHall(ctx,g){
 const x=-60.113,z=25.633,h=11.512,R=9.47,Y=14.346
 const base=list(8,i=>[x+R*cos(PI*.119-i*PI*.25),z+R*sin(PI*.119-i*PI*.25)])
 // A low copper octagon and clerestory distinguish the lecture room
 // from the much taller octagonal entrance to the life sciences building.
 ring(g,base,(w,i)=>{
    const doors=i===7
    skin(g,0,0,-.044,w+.134,h+.037,clay,k.brick)
    ribbon(g,0,h,-.193,w,1.167,6,{casework:ironGrey,glass:glassDark,division:0,opening:0})
    slab(g,0,h+1.133,-.124,w+.173,.671,.544,pearlGrey)
    bead(g,0,h-.216,.116,w+.066,.299,.481,stone)
    bead(g,0,.048,.031,w+.057,.865,.293,stone)
    for(const s of BOTH)post(g,s*(w*.5-.313),.818,.047,.504,h-.821,.247,terra,k.brick)
    if(i!==1){
       row(4,1.253,u=>{
          const r=doors?5.072:3.574
          ribbon(g,u,r,.061,.691,4.526,1,{rows:2,casework:ironGrey,glass,division:.645})
          bead(g,u,r-.162,.154,.858,.149,.313,stone)
          M(g,()=>bead(g,u,r+4.514,.144,.896,.176,.257,coral,k.brick))
       })
    }
    if(doors)porch(ctx,g,0,.537,.887,4.112,3.343,4,ironGrey,glass,{depth:1.788,shade:stone})
    if(i%2===0)plumbing(g,-w*.5+.201,.132,.217,h-.223)
 })
 const low=h+1.831,high=Y+2.611,crown=[]
 const vertex=([u,v],t,y)=>[x+(u-x)*t,y,z+(v-z)*t]
 for(let i=0;i<8;i++){
    const a=base[i],b=base[(i+1)%8]
    const p=vertex(a,1.043,low),q=vertex(b,1.043,low),
      P=vertex(a,.609,high),Q=vertex(b,.609,high)
    slope(g,p,q,Q,P,green,{metal:true,wide:.914})
    segment(g,p,P,.154,copper)
    segment(g,P,Q,.184,capGreen)
    crown.push([P[0],P[2]])
 }
 roof(g,crown,high,verdigris)
 M(g,()=>ring(g,crown,w=>bead(g,0,high+.058,0,w,.092,.146,copper,k.metal)))
 // Covered link from the back of the auditorium to the teaching wing.
 port(g,[-54.437,20.739],[-46.382,12.956],w=>{
    slab(g,0,.027,0,w,9.816,5.719,terra,k.brick)
    for(const s of BOTH)g.frame(0,s*2.877,s>0?0:PI,()=>{
       ribbon(g,0,.978,.033,w-.067,6.949,5,{casework:metal,glass,rows:2,division:.722})
       bead(g,0,4.157,.075,w,.891,.262,clay,k.brick)
       bead(g,0,9.472,.031,w,.462,.537,stone)
    })
    roof(g,area(0,0,w,5.744),9.983,basalt)
 })
}
export function laboratories(ctx,g){
 east(ctx,g)
 west(ctx,g)
 secondaryGate(ctx,g)
 lectureHall(ctx,g)
}
