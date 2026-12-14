// Tongfang Science Plaza. A and B present a square bay on each broad
// elevation. From Wangzhuang Road the two inboard bays face one another.
import {
 k,BOTH,PI,Q,TAU,M,L,row,cos,sin,max,min,round,abs,box,skin,slab,bead,top,post,area,
 rails,ring,roof,duct,bays,roofRoom,skylight,port,blades,bone,cream,stone,clay,iron,
 tin,glass,slate,grit,ink,middle,glazing,lightscreen,doorleaf,awning,terrace,paving,
 border,saplings,rack,fanbank,rim
} from './cityCraftKit.js'

const base=15.47,n=24,dy=3.591,high=base+n*dy
const cowl=0x626569,blue=0x476783,trim=0xced3cf,dark=0x2f3949

// The metal comb wraps the return of the glazing. Keep the deep reveal at
// a distance, individual sheet-metal slats up close.
function grille(g,x,y,z,w,h,m){
 skin(g,x,y,z,w,h,dark,k.metal)
 row(m,h/m,v=>skin(g,x,y+h*.5+v-h/m*.5,z+.037,w,.198,cowl,k.metal))
 middle(g,()=>row(m*5,h/(m*5),v=>skin(g,x,y+h*.5+v,z+.069,w,.178,tin,k.metal)))
 L(g,()=>blades(g,x,y,z+.123,w,h,.278,m*9,slate,.111))
 for(const s of BOTH)post(g,x+s*(w-.078)*.5,y,z+.056,.079,h,.214,cowl,k.metal)
}

function pane(g,x,y,z,w,floors,side=false){
 const m=max(1,round(w/(side?1.658:1.434))),p=w/m,h=floors*dy
 g.facade(x,y,z,w,h,floors,m,dark,0,{...glazing,trim:ink,glass:blue})
 row(m-1,p,(u,i)=>{
   if(side&&i%4===3)post(g,x+u,y,z+.108,.214,h,.338,tin,k.metal)
   else middle(g,()=>skin(g,x+u,y,z+.042,.064,h,iron,k.metal))
 })
 row(floors,dy,(v,i)=>{
    const t=y+h*.5+v-dy*.5
    skin(g,x,t,z+.054,w,.416,cowl,k.metal)
    if(!side||i%3===0)middle(g,()=>bead(g,x,t+.022,z+.172,w,.187,.431,side?tin:ink,k.metal))
    M(g,()=>skin(g,x,t+dy*.744,z+.067,w,.054,iron,k.metal))
 })
 L(g,()=>row(m,p,u=>row(floors,dy,v=>{
    if(g.rand()>.056)return
    const Y=y+h*.5+v+.144,X=x+u,F=z+.42
    const a=[X-p*.391,Y,F],b=[X+p*.391,Y,F],c=[X+p*.391,Y+.903,z+.074],d=[X-p*.391,Y+.903,z+.074]
    g.quad(a,b,c,d,glass,k.dark)
    g.beam(a,b,.038,tin,4,k.metal)
 })))
}

function squareWindow(g,w){
 const inner=14.168,step=dy*4,b=base+dy*(n-8),t=b+step
 const side=(w-inner)*.5
 for(const s of BOTH)pane(g,s*(inner+side)*.5,base,-.228,side,n)
 pane(g,0,base,-.232,inner,n-8)
 pane(g,0,t,-.232,inner,4)
 const rise=b-base
 post(g,0,base,.074,.849,rise,.739,dark,k.metal)
 M(g,()=>{
    for(const s of BOTH)skin(g,s*.293,base,.458,.094,rise,slate,k.metal)
    row(n-8,dy,v=>bead(g,0,base+rise*.5+v-.087,.44,.946,.083,.203,iron,k.metal))
 })
 // Open recess and deep shadowed head. A second layer of glazing sits
 // several metres behind the main wall, with pale bands across it.
 const d=3.866
 lightscreen(g,0,b,-d,inner,step,4,10,{d:.179,t:.096,r:.183,pane:blue,c:cowl,transom:true})
 row(3,dy,v=>bead(g,0,b+step*.5+v-.459,.138-d,inner,.916,.373,tin,k.metal))
 for(const s of BOTH){
    slab(g,s*(inner-.397)*.5,b,-d*.44,.431,step,d+.981,trim,k.metal)
    const a=s>0?t-.327:b-.143
    box(g,0,a,-d*.428,inner+.21,.458,d+1.012,trim,k.metal)
    M(g,()=>{
       row(8,inner/8,u=>top(g,u,a+.463,-d*.426,.032,d+.807,grit,k.metal))
       row(7,step/7,v=>skin(g,s*(inner-.399)*.5,b+v+step*.5,.739,.407,.021,cowl,k.metal))
    })
 }
}

function sign(g,title,y,w,z){
 const width=min(w*.648,title==='THTF'?12.82:16.75)
 g.sign(title,0,y,z,width,3.51,trim)
 // The shallow backing rail puts a narrow line of shadow under the letters.
 bead(g,0,y-1.877,z-.297,width+.38,.112,.629,cowl,k.metal)
}

function mainSide(g,w,face,long,name){
 const edge=long?3.553:2.804,W=w-2*edge,H=high-base
 if(long){
    squareWindow(g,W)
 }else pane(g,0,base,-.269,W,n,true)
 for(const s of BOTH){
    const u=(W+edge)*.5*s
    grille(g,u,base,-.589,edge,H,n)
    post(g,s*(W-.095)*.5,base,-.609,.221,H,1.48,dark,k.metal)
    // Close the two stepped setbacks without filling their corner.
    post(g,s*(w-.584)*.5,base,-.828,.604,H,.512,iron,k.metal)
 }
 bead(g,0,base-.28,-.521,w,.413,1.896,tin,k.metal)
 // A shallow bow in the louvred strip is particularly visible from above.
 const count=long?10:1
 const p=u=>[u*w,(long?1.54:0)*(1-4*u*u)-1.046]
 const rise=u=>long?5.756+1.504*(1-4*u*u):5.756
 row(count,1/count,u=>{
   const l=u-.5/count,r=u+.5/count
   const [x,z]=p(l),[X,Z]=p(r),a=high+rise(l),b=high+rise(r)
   g.quad([x,high,z],[X,high,Z],[X,b,Z],[x,a,z],cowl,k.metal)
   g.quad([x,a,z],[X,b,Z],[X,b,Z-.275],[x,a,z-.275],tin,k.metal)
   M(g,()=>{
      const m=long?4:round(w/.966)
      for(let j=0;j<m;j++){
         const t=j/m,xx=x+(X-x)*t,zz=z+(Z-z)*t+.015,h=a+(b-a)*t-high
         post(g,xx,high,zz,.089,h,.29,dark,k.metal)
      }
      for(let j=1;j<8;j++){
         const c=j/8,y=high+(a-high)*c,Y=high+(b-high)*c
         g.quad([x,y,z+.049],[X,Y,Z+.049],[X,Y+.05,Z+.049],[x,y+.05,z+.049],iron,k.metal)
      }
   })
 })
 if(face||!long)sign(g,name,high+(long?3.54:2.917),w,long?.707:-.853)
}

function revolving(ctx,g,letter){
 const R=1.766,Y=.596,H=2.943
 for(let i=0;i<16;i++){
    const angle=i*TAU/16,u=angle-PI/16,v=angle+PI/16
    port(g,[R*sin(u),R*cos(u)],[R*sin(v),R*cos(v)],w=>{
       if(i!==0&&i!==15&&i!==1){
          skin(g,0,Y,0,w,H,glass,k.dark)
          skin(g,-w*.5,Y,.056,.06,H,tin,k.metal)
          bead(g,0,Y+.041,.039,w,.127,.094,iron,k.metal)
       }
       bead(g,0,Y+H-.02,.029,w+.034,.398,.191,trim,k.metal)
    })
 }
 g.cyl(0,Y+H,0,R,R+.012,.381,tin,20,k.metal)
 for(const s of BOTH){
    g.frame(0,0,s*.524,()=>{skin(g,0,Y,0,R*1.938,H,blue,k.dark)})
    doorleaf(g,s*5.172,-.591,3.997,3.689,Y,2)
    g.cyl(s*2.598,Y,-.121,.783,.764,5.575,tin,16,k.metal)
    M(g,()=>{
       for(const y of [Y+.044,1.548,2.841,4.145,5.39])g.cyl(s*2.598,y,-.121,.796,.796,.046,slate,16,k.metal)
    })
    g.cyl(s*4.839,Y,1.273,.311,.414,.657,slate,9,k.stone)
    ctx.garden.hedge(g,'box',s*4.836,1.267,1.347,.378,Y+.62)
 }
 g.sign(letter,0,Y+H+.21,R+.136,.674,.434,ink)
 top(g,0,Y+.016,2.061,7.124,1.687,clay,k.walk)
 terrace(g,0,-1.057,14.939,Y,4.114,false,.137)
 awning(g,0,5.977,-.948,16.813,4.392,'',tin)
 M(g,()=>row(7,2.544,u=>g.beam([u,6.074,3.003],[u,8.637,-.647],.059,tin,5,k.metal)))
}

function lobby(ctx,g,w,letter,entrance){
 // The lower floors retreat behind the silver columns.
 const m=max(4,round(w/6.959))
 lightscreen(g,0,.076,-2.411,w,base-.083,3,m*4,{c:tin,pane:glass,d:.233,t:.121,r:.324,transom:true})
 for(const s of BOTH)post(g,s*(w-2.466)*.5,.04,-1.212,2.472,base-.049,2.449,slate)
 row(m+1,(w-4.967)/m,(u,j)=>{
    if(entrance&&abs(u)<7.87)return
    g.cyl(u,.094,-.596,.539,.535,base-.094,stone,10,k.metal)
    slab(g,u,.089,-.577,1.19,.574,1.146,slate)
    M(g,()=>row(9,1.519,v=>g.cyl(u,base*.5+v,-.596,.553,.553,.061,grit,10,k.metal)))
 })
 for(const y of [5.22,10.37])bead(g,0,y,-2.014,w,.486,.896,stone,k.metal)
 bead(g,0,base-.652,-.96,w+.081,.687,2.982,cream)
 if(entrance){
    lightscreen(g,0,.351,-.857,14.536,9.712,2,9,{d:.289,t:.1,r:.139,c:tin,pane:blue})
    for(const s of BOTH)post(g,s*7.283,.116,-1.523,.163,10.068,1.765,iron,k.metal)
    revolving(ctx,g,letter)
 }else{
    doorleaf(g,0,-1.346,5.58,3.654,.475)
    terrace(g,0,-1.652,7.17,.478,1.779,false,.111)
 }
}

function roofFrame(g,w,d,letter){
 const x=w-2.69,z=d-2.752,a=high+4.566
 roof(g,area(0,0,w,d),high,slate)
 rim(g,area(0,0,w,d),high,.461,iron)
 // The square grid is open to the lower roof around a raised plant room.
 const cw=x*.473,cd=z*.512
 roofRoom(g,0,high,0,cw,cd,4.754,stone,grit,6)
 const m=6,p=5
 row(m+1,x/m,(u,j)=>{
    box(g,u,a,0,.281,.359,z+.278,tin,k.metal)
    for(const s of BOTH){
       post(g,u,high,s*z*.5,.374,4.714,.375,tin,k.metal)
       if(j%2===1)post(g,u,high,s*cd*.537,.288,4.714,.21,slate,k.metal)
    }
 })
 row(p+1,z/p,(v,j)=>{
    box(g,0,a-.034,v,x+.298,.419,.303,tin,k.metal)
    for(const s of BOTH)post(g,s*x*.5,high,v,.348,4.714,.366,tin,k.metal)
 })
 const y=high+4.91
 for(const s of BOTH){
    slab(g,s*4.428,y,-cd*.303,2.612,1.148,1.77,cream,k.metal)
    top(g,s*4.434,y+1.159,-cd*.311,2.093,1.18,cowl,k.metal)
    duct(g,s*4.429,y,-1.528,4.352,.632,.524,tin,Q)
    fanbank(g,s*5.402,high,z*.373,3,0,2.291,.769)
 }
 if(letter==='A'){
    g.cyl(-5.283,y,3.383,.474,.353,1.254,slate,8,k.metal)
    duct(g,.991,y,4.337,8.67,.872,1.228,stone)
 }else{
    roofRoom(g,2.014,y,3.749,6.28,3.184,1.356,tin,stone,2)
    duct(g,-4.342,y,3.757,3.633,.643,.522,tin,Q)
 }
 M(g,()=>{
    row(m,x/m,u=>row(p,z/p,v=>{
       if(abs(u)<cw*.56&&abs(v)<cd*.53)return
       for(const s of BOTH)bead(g,u,a+.113,v+s*z/p*.172,x/m,.127,.128,grit,k.metal)
    }))
 })
}

export function tongfang(ctx,g,b){
 const A=b.i===1959,w=A?b.w:b.d,d=A?b.d:b.w,letter=A?'A':'B'
 g.frame(0,0,A?0:-Q,()=>{
    for(const s of BOTH){
       g.frame(0,s*d*.5,s<0?PI:0,()=>{
          mainSide(g,w,s===1,true,A?'清华同方':'THTF')
          lobby(ctx,g,w,letter,s===1)
       })
       g.frame(s*w*.5,0,-s*Q,()=>{
          mainSide(g,d,false,false,s===1?'清华同方':'THTF')
          lobby(ctx,g,d,letter,false)
       })
    }
    roofFrame(g,w,d,letter)
 })
}

const circle=(r,n,offset=0)=>Array.from({length:n},(_,i)=>[r*sin(TAU*i/n+offset),r*cos(TAU*i/n+offset)])
const polar=(r,t,y)=>[r*sin(t),y,r*cos(t)]
function segment(g,t,u,r,R,y,Y,c,kind=k.stone){
 g.quad(polar(r,t,y),polar(r,u,y),polar(R,u,Y),polar(R,t,Y),c,kind)
}

export function centre(ctx,g,b){
 const drum=circle(16.22,30),crown=circle(12.47,30),h=18.36
 ring(g,drum,(w,i)=>{
    lightscreen(g,0,.19,-1.221,w,4.133,1,2,{c:tin,t:.144,pane:glass})
    if(i%2===0)g.cyl(0,.088,-.342,.37,.36,4.312,stone,12,k.metal)
    bead(g,0,4.048,-.38,w+.075,.341,1.772,slate,k.metal)
    g.facade(0,4.35,-.147,w,h-4.35,3,3,iron,0,{...glazing,glass:blue})
    middle(g,()=>row(4,w/3,u=>skin(g,u,4.341,-.081,.055,h-4.341,cowl,k.metal)))
    row(4,(h-4.44)/3,v=>bead(g,0,(h+4.26)*.5+v,-.074,w+.083,.178,.388,ink,k.metal))
    row(3,(h-4.436)/3,v=>skin(g,0,(h+4.426)*.5+v+1.269,-.043,w+.033,.169,dark,k.metal))
 })
 roof(g,drum,h,slate)
 rim(g,drum,h,.483,tin)
 ring(g,crown,w=>{
    skin(g,0,h,-.016,w,3.424,stone,k.metal)
    M(g,()=>row(5,.519,v=>skin(g,0,h+v+1.611,.026,w,.063,grit,k.metal)))
    post(g,0,h,.186,.186,3.929,.257,tin,k.metal)
 })
 roof(g,crown,h+3.295,ink)
 g.frame(0,0,-.781,()=>{
    for(const s of BOTH)skylight(g,0,h+3.315,s*3.27,16.73,3.373,.485,0,glass,{n:9,lift:.127})
 })
 // Floating circular ring around the dark roof and the two diagonal lights.
 for(let i=0;i<36;i++){
    const a=i*TAU/36,c=(i+1)*TAU/36,y=h+3.776
    segment(g,a,c,12.093,16.329,y,y+.204,tin,k.metal)
    segment(g,a,c,16.327,16.327,y-.198,y+.204,cowl,k.metal)
    segment(g,a,c,12.093,12.093,y-.223,y,iron,k.metal)
    g.beam(polar(12.56,a,y-1.036),polar(16.28,a,y-.022),.114,tin,4,k.metal)
    M(g,()=>row(4,.765,r=>segment(g,a,c,14.243+r,14.301+r,y+.211,y+.211,slate,k.metal)))
 }
}

function links(g){
 // Behind the rotunda, stone wings reach both office towers. Their rounded
 // southeast joint doubles as the covered entry from the sunken square.
 const wing=[[-52.289,-20.12],[-28.273,-20.12],[-21.16,-26.849],[-20.076,-56.658],
    [-35.77,-57.276],[-51.97,-45.963]]
 const h=16.397
 ring(g,wing,(w,i)=>{
    bays(g,w,.081,h-.081,4,max(2,round(w/4.487)),{c:cream,depth:.176,ww:.283,wh:.528,metal:iron,glass})
    bead(g,0,h-.211,-.052,w+.157,.324,.469,stone)
 })
 roof(g,wing,h,stone)
 g.frame(-27.672,-27.816,-.765,()=>{
    const r=7.706,p=circle(r,18)
    ring(g,p,(w,i)=>{
       if(i>6&&i<13)return
       lightscreen(g,0,.109,-.036,w,16.433,3,2,{d:.185,c:tin,r:.526,pane:blue,t:.129,transom:true})
       for(const y of [4.62,10.77])bead(g,0,y,.012,w+.172,.519,.563,tin,k.metal)
    })
    roof(g,p,16.542,slate)
    rim(g,p,16.541,.689,stone)
    doorleaf(g,0,r+.014,6.276,3.781,.481)
    terrace(g,0,r-.276,7.959,.481,1.914)
    awning(g,0,4.864,r-1.178,9.81,3.317)
    g.sign('C',0,5.093,r+.356,.753,.753,bone)
 })
}

function basin(ctx,g){
 // Grade is a continuous city mesh here. Set the apron above it, stepping
 // inward to the original level. A full bowl, including side walls, stays
 // readable in profile without cutting through the surveyed access lanes.
 const n=48,lower=.164,upper=1.601,bottom=9.867,sill=13.733,edge=15.071
 const r=bottom-.006
 g.cap([circle(r+.026,n)],lower,0xa59889,k.walk)
 for(let i=0;i<n;i++){
    const t=i*TAU/n,u=(i+1)*TAU/n
    const stairs=i%12<3||i%12>=9
    const open=i%12===5||i%12===6
    if(stairs){
       for(let j=0;j<9;j++){
          const R=bottom+(sill-bottom)*j/9,Y=lower+(upper-lower)*j/9
          const A=bottom+(sill-bottom)*(j+1)/9,B=lower+(upper-lower)*(j+1)/9
          segment(g,t,u,R,R,Y,B,grit)
          segment(g,t,u,R,A,B,B,stone)
          M(g,()=>segment(g,t,u,R-.017,R+.032,B+.017,B+.017,bone))
       }
       if(i%12===9||i%12===0){
          const a=polar(bottom,t,lower),b=polar(sill,t,upper)
          rails(g,...a,...b,3,iron,.886,.033,2)
       }
    }else{
       // Short dark doors in the ends of the retaining walls.
       segment(g,t,u,r,r,lower,upper,open?dark:stone,open?k.dark:k.stone)
       segment(g,t,u,r,sill,upper,upper,tin)
       segment(g,t,u,r-.102,r+.187,upper+.063,upper+.063,cream)
       const a=polar(r+.146,t,upper),b=polar(r+.146,u,upper)
       rails(g,...a,...b,1,cowl,.941,.042,3)
       if(i%12===3||i%12===8){
          const angle=i%12===3?t:u
          g.quad(polar(r,angle,lower),polar(sill,angle,lower),polar(sill,angle,upper),polar(r,angle,upper),stone,k.stone)
       }
       if(!open){
          const u0=(t+u)*.5
          ctx.garden.hedge(g,'box',12.561*sin(u0),12.561*cos(u0),1.337,u0,upper)
          ctx.garden.hedge(g,'privet',11.648*sin(u0),11.648*cos(u0),1.13,u0+.817,upper)
       }
    }
    segment(g,t,u,sill,edge,upper,upper,cream)
    segment(g,t,u,edge,edge,.113,upper,grit)
    // Three broad shallow rises and a paved slope at the perimeter.
    if(stairs){
       for(let j=0;j<5;j++){
          const R=edge+j*.412,Y=upper-.284*j
          segment(g,t,u,R,R+.412,Y,Y,stone)
          segment(g,t,u,R+.413,R+.413,Y-.284,Y,grit)
       }
    }else segment(g,t,u,edge,17.123,upper,.166,stone)
    M(g,()=>{
       segment(g,t,t+.002,0.783,bottom,lower+.009,lower+.009,slate)
       segment(g,t,t+.002,sill,edge,upper+.011,upper+.011,grit)
       for(const a of [3.166,6.314,9.473])segment(g,t,u,a,a+.096,lower+.014,lower+.014,cream)
    })
 }
 for(const s of BOTH)for(const p of BOTH){
    const x=s*9.494,z=p*9.763
    ctx.garden.pole(g,x,z,upper,1.051,.461)
    ctx.garden.seat(g,s*9.922,p*10.381,p>0?.749:-.749,upper)
 }
}

export function tongCourt(ctx,g){
 links(g)
 // Keep the curved service lane at the foot of the towers and its zebra
 // crossings visible. The asphalt itself comes from the exterior survey.
 paving(g,1.814,-27.561,38.158,6.941,.134,cream,0,1.791)
 paving(g,-25.266,.708,5.545,35.808,.134,cream,0,1.791)
 paving(g,-41.232,-24.681,51.111,8.295,.126,stone,0,2.618)
 paving(g,-22.788,-39.675,7.743,51.361,.128,stone,0,2.618)
 const apron=[[21.786,19.398],[21.786,-17.429],[5.967,-18.81],[-7.613,-15.961],
    [-11.227,-14.637],[-13.571,-12.113],[-15.811,-7.453],[-16.885,-3.736],[-17.03,19.398]]
 g.cap([apron],.123,stone,k.walk)
 paving(g,3.837,1.458,30.788,30.326,.132,stone,0,2.942)
 g.frame(1.172,.373,0,()=>basin(ctx,g))
 for(const s of BOTH){
    for(const [x,z,a]of [[.599+s*14.352,-26.643,0],[-25.647,.242+s*13.268,Q]]){
       border(ctx,g,x,z,8.841,1.717,a,5,.398,.974)
       ctx.garden.grove(g,x,z,'ginkgo',5.57,0,.367)
       g.frame(x,z,a,()=>{
          ctx.garden.pole(g,4.958,.032,.121,.963,.427)
          ctx.garden.seat(g,-1.612,1.302,0,.145)
       })
    }
    ctx.garden.stops(g,.576+s*6.168,-24.572,4,0,1.249,.153)
    ctx.garden.stops(g,-22.617,.373+s*5.427,4,Q,1.21,.148)
 }
 // The avenue enters from the east through a gap between two lawns.
 paving(g,32.299,-1.411,28.049,4.129,.127,cream,0,2.16)
 paving(g,30.473,-39.445,5.966,54.147,.127,stone)
 paving(g,29.763,34.048,4.238,49.158,.127,stone)
 for(const s of BOTH){
    const x=38.624,z=s<0?-36.167:30.424
    for(let j=-2;j<=2;j++){
       const v=z+8.157*j
       border(ctx,g,x,v,6.313,4.128,.044,4,.384,1.129)
       ctx.garden.grove(g,x-.72+j*.39,v,'scholar',7.503+g.rand(),0,.356)
       if(j%2===0)ctx.garden.pole(g,x-4.908,v,.132,1.254,.405)
    }
 }
 border(ctx,g,19.33,11.773,11.916,1.773,Q,2,.428,1.173)
 saplings(ctx,g,19.338,11.799,3,4.132,Q,5.356,'ginkgo',.431,0)
 paving(g,-67.537,-9.317,6.979,55.826,.13,stone)
 rack(ctx,g,-67.423,2.565,21,Q)
 saplings(ctx,g,-69.447,-3.692,6,8.51,Q,7.723,'poplar')
 ctx.garden.pole(g,-66.562,14.846,.147,1.189,.354)
 // Paved crescent in front of C. Stop at the service road curving round
 // its north side. A small grove sits against the rail-side promenade.
 const verge=[[-74.75,-27.761],[-56.076,-27.54],[-39.27,-47.814],[-38.21,-65.73],
    [-51.348,-65.319],[-56.156,-63.193],[-60.21,-59.184],[-62.732,-54.96],[-65.44,-48.923]]
 g.cap([verge],.121,stone,k.walk)
 border(ctx,g,-59.317,-44.866,10.862,1.921,Q,4,.364,1.135)
 saplings(ctx,g,-59.288,-44.898,2,6.475,Q,5.943,'ginkgo',.374,0)
 for(const [u,v,n,p,a]of [[-72.79,-56.712,7,7.405,Q],[-64.278,-71.825,5,7.603,.357],
    [-39.313,-94.376,8,7.981,-.04],[-88.688,-56.899,8,9.344,Q+.229]]){
    g.frame(u,v,a,()=>row(n,p,t=>{
       const s=g.rand()
       ctx.garden.grove(g,t+2.713*(s-.5),3.436*(g.rand()-.5),s<.6?'scholar':'poplar',5.57+4.83*s)
    }))
 }
}

// Block D is the separate pair south of the first phase. On its main
// elevations the two narrow returns flank a much lower arched joint.
export function tongSouth(ctx,g,b){
 const h=b.h,t=14.354,main=b.i===1982
 const {w,d}=b
 for(const s of BOTH)for(const long of [true,false]){
    const width=long?w:d,edge=width<20?1.317:2.241,W=width-2*edge
    g.frame(long?0:s*w*.5,long?s*d*.5:0,long?(s<0?PI:0):-s*Q,()=>{
       const m=max(2,round(width/5.68))
       lightscreen(g,0,.126,-.538,width,t-.126,3,m*3,{c:tin,d:.23,r:.258,t:.112,pane:blue})
       row(m+1,width/m,(u,i)=>{
          const end=i===0||i===m,x=u+(i===0?.165:i===m?-.165:0)
          post(g,x,.089,-.051,end?.361:.527,t-.079,1.163,stone)
       })
       bead(g,0,t-.39,-.091,width+.296,.419,1.306,cream)
       g.facade(0,t,-.292,W,h-t,16,round(W/1.448),iron,0,{...glazing,glass:blue})
       row(16,(h-t)/16,v=>{
          const Y=t+(h-t)*.5+v
          bead(g,0,Y-1.896,-.014,W,.452,.812,dark,k.metal)
          M(g,()=>skin(g,0,Y+.869,-.198,W,.081,grit,k.metal))
       })
       for(const j of BOTH)grille(g,j*(width-edge)*.5,t,-.141,edge,h-t,16)
       if(main&&long)post(g,0,t,.118,.574,h-t,1.043,ink,k.metal)
       if(long||main||s===-1)return
       doorleaf(g,0,.201,7.8,3.857,.571)
       awning(g,0,4.49,-.048,9.748,2.784)
       terrace(g,0,-.113,9.862,.573,1.685)
    })
 }
 roof(g,area(0,0,w,d),h,grit)
 rim(g,area(0,0,w,d),h,1.345,tin)
 if(main){
    roofRoom(g,0,h,0,17.893,17.589,3.141,stone,bone,4)
    duct(g,-10.611,h,-1.542,16.863,.868,1.21,tin,Q)
    fanbank(g,-13.134,h,-1.538,6,Q,2.418)
    fanbank(g,11.382,h,2.91,4,Q)
    for(const s of BOTH)duct(g,s*15.418,h,-17.433,18.664,.675,.672)
 }else{
    roofRoom(g,-2.662,h,.382,6.131,19.247,2.764,stone,cream,2)
    fanbank(g,3.732,h,5.666,4,Q)
    duct(g,-2.631,h,-12.154,6.952,.89,.546,tin,Q)
 }
}
export function southHall(ctx,g){
 const w=14.601,x=14.11,d=42.928,y=17.121
 g.frame(x,-.022,0,()=>{
    roof(g,area(0,0,w,d),y,tin)
    // Stone arch and curved glass vault directly over the doors.
    for(let i=0;i<18;i++){
       const start=PI*i/18,end=PI*(i+1)/18
       const p=(r,a,z)=>[r*cos(a),y+r*sin(a),z]
       const L=d*.5
       g.quad(p(6.474,start,-L),p(6.474,end,-L),p(6.474,end,L),p(6.474,start,L),cowl,k.metal)
       M(g,()=>g.beam(p(6.526,start,-L),p(6.526,start,L),.07,tin,4,k.metal))
       for(const s of BOTH){
          const a=s*L,b=a+s*1.319
          g.tri([0,y,a],p(5.487,start,a),p(5.487,end,a),glass,k.dark)
          g.quad(p(6.632,start,b),p(6.632,end,b),p(5.436,end,b),p(5.436,start,b),cream,k.stone)
          for(const r of [5.439,6.632])g.quad(p(r,start,a),p(r,end,a),p(r,end,b),p(r,start,b),stone,k.stone)
       }
    }
    for(const s of BOTH)g.frame(0,s*d*.5,s>0?0:PI,()=>{
       lightscreen(g,0,.083,0,w,y-.082,4,9,{r:.217,t:.159,pane:blue,c:cowl})
       for(const j of BOTH)slab(g,j*6.033,.116,.587,1.201,y-.114,1.476,cream)
       doorleaf(g,0,.314,7.762,3.641,.742,6)
       terrace(g,0,.168,10.518,.742,2.358)
       awning(g,0,4.518,-.069,10.589,3.716)
       g.sign('D',0,5.759,.331,1.281,1.6,bone)
       paving(g,-18.176*s,5.021,84.157,10.878,.128,stone,0,3.236)
       for(const [x,n]of [[-30.314,5],[15.685,2]]){
          const u=x*s,w=n*6.528
          border(ctx,g,u,3.036,w,2.38,0,4,.387,1.015)
          saplings(ctx,g,u,3.146,n,6.514,0,5.567,'ginkgo',.372,0)
       }
       ctx.garden.pole(g,-6.656,5.837,.134,.992,.333)
       ctx.garden.seat(g,14.538*s,4.763)
       rack(ctx,g,-24.548*s,8.073,14)
    })
 })
}
