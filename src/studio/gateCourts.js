// Scale details around the two offices. The wall goes behind the row of
// junipers and ends at the two pedestrian gates. A real opening is left
// between the street, porch and inner court.
import {block,line,tint,level,TAU,Q,PI,cos,min,max,abs,hypot,floor,round,ceil,atan2,BOTH,row,
  shop,crest,vary,pick,lamp,buildings,white,iron,STONE,IRON} from './gateKit.js'
import {west,east,beacon} from './gateWalls.js'

const stone=0xb3a496,pebble=0x968c80,warm=0xc5b39d,pate=0xdbceba,bronze2=0x554c43
const iron2=0x424843
const ash=0xb6a899

// Offset paving with darkened haunches. Only the lip rises above the common
// paving layer, so the eye still reads a continuous approach from a distance.
export function courses(g,x,z,a,w,d,y,c=warm,step=.734,width=.718,straight=false){
 g.frame(x,z,a,()=>{
    const rd=g.rand
    const count=max(1,round(w/width)),pitch=w/count,n=max(1,round(d/step))
    const Z=d*.5
    for(let j=0;j<n;j++){
      const stagger=!straight&&count>1&&j%2?.5:0
      const z1=j*d/n-Z+.003,z2=z1+d/n-.007
      const tint0=.969+.036*cos(j*.811)
      for(let i=0;i<count+stagger;i++){
        const x1=max(0,i-stagger)*pitch-w*.5+.004
        const x2=min(count,i+1-stagger)*pitch-w*.5-.004
        const lip=.012+.011*rd()
        const h=y+.006*rd(),b=y-.016
        const top=tint(c,tint0+.087*rd())
        const A=[x1+lip,h,z2-lip],B=[x2-lip,h,z2-lip],C=[x2-lip,h,z1+lip],D=[x1+lip,h,z1+lip]
        const a=[x1,b,z2],e=[x2,b,z2],f=[x2,b,z1],k=[x1,b,z1]
        g.quad(A,B,C,D,top,13)
        g.quad(a,e,B,A,tint(top,.839),13)
        g.quad(e,f,C,B,tint(top,.919),13)
        g.quad(f,k,D,C,tint(top,.942),13)
        g.quad(k,a,A,D,tint(top,.841),13)
      }
    }
 })
}
function strip(g,x,z,w,d,y=.154,c=warm,a=0,step=.734,width=.718){
 g.box(x,.016,z,w,y-.031,d,tint(c,.884),a,13)
 level(g,168,()=>courses(g,x,z,a,w,d,y,c,step,width))
}
function fence(g,t,x,z,u,v,h=1.171,posts=true){
 const a=atan2(v-z,u-x),w=hypot(v-z,u-x)
 const n=max(1,ceil(w/3.824)),pitch=w/n
 const c=t.cool?0xd3c4b0:0xddd2be
 const pillar=t.cool?0x756963:0x8c695b
 g.frame((x+u)*.5,(z+v)*.5,a,()=>{
    g.box(0,.018,0,w,.27,.364,pebble,0,STONE)
    g.box(0,.283,0,w,h-.281,.234,c,0,STONE)
    g.box(0,h-.017,0,w+.096,.089,.327,ash,0,STONE)
    const cap=h+(posts?1.197:.141)
    row(n+1,pitch,(X,i)=>{
       g.box(X,.115,0,.321,cap-.111,.339,pillar,0,1)
       g.box(X,cap-.014,0,.427,.118,.452,t.course,0,STONE)
       level(g,163,()=>{
         block(g,X,.068,0,.417,.319,.444,t.basis,.021)
         block(g,X,.361,0,.402,.084,.415,stone,.014)
         g.box(X,cap-.071,0,.386,.079,.401,t.brow,0,1)
         crest(g,X,cap+.098,0,.40,.077,.411,.163,.167,warm)
       })
    })
    if(posts){
       for(let b of [.239,1.002]){
          g.box(0,h+b,0,w,.056,.094,iron2,0,IRON)
       }
       level(g,166,()=>{
          const m=max(2,round((pitch-.328)/.153)),a=(pitch-.298)/m
          row(n,pitch,X=>row(m,a,(x,j)=>{
             g.box(x,h+.072,0,.028,1.034,.041,iron2,0,IRON)
             if(j%3===1)g.box(x,h+1.061,0,.053,.065,.066,bronze2,0,IRON)
          },X))
       })
    }
    level(g,94,()=>{
       for(let s of BOTH)g.box(0,.289,.124*s,w,.078,.084,stone,0,STONE)
       const m=max(1,round(w/.997)),step=w/m
       row(m,step,X=>block(g,X,h+.044,0,step-.017,.079,.346,vary(g,ash,.064),.021,STONE,0,true))
    })
 })
}
function wicket(ctx,g,w,t,sign=false){
 // Stone posts with shallow capstones, hand blow-forged verticals and a
 // narrow gate leaf pushed open against the yard wall.
 for(let s of BOTH){
    const x=s*w*.5
    g.box(x,.054,0,.408,2.21,.417,t.cool?0x786560:0x896858,0,1)
    block(g,x,.057,0,.526,.332,.55,t.basis,.023)
    block(g,x,.36,0,.462,.117,.491,stone,.023)
    g.box(x,2.162,0,.46,.117,.487,t.lintel,0,STONE)
    block(g,x,2.252,0,.548,.114,.578,warm,.018)
    crest(g,x,2.348,0,.516,.169,.513,.139,.137,pate)
    if(s<0&&sign){
       // Small directional plate on the jamb. The street-facing door itself
       // has the longer name above its timber posts.
       block(g,x,.941,.222,.289,.831,.074,0x5d4051,.014,IRON)
       for(let j=0;j<3;j++)g.sign('研招办'[j],x,1.593-j*.223,.259,.224,.19,0xf3e4c4)
    }else beacon(ctx,g,x,1.912,.213,.173,s<0?0:1)
    level(g,128,()=>{
       g.frame(s*(w*.5-.243),0,-PI*.5+s*.104,()=>{
          const len=w*.5-.25
          for(let b of [.253,.501,1.62])g.box(len*.5,b,0,len,.054,.061,iron2,0,IRON)
          row(7,len/7,(X,j)=>{
             const lift=1.614-.281*X/len
             g.box(X,.233,0,.032,lift,.047,iron,0,IRON)
             if(j%2===0)g.cyl(X,.233+lift,0,.049,.004,.107,bronze2,6,IRON)
          },len*.5)
          line(g,.037,1.885,len-.033,1.621,0,.062,.061,iron,IRON,.006)
       })
    })
 }
 g.box(0,.071,0,w-.344,.117,.412,stone,0,STONE)
}
// Flowers and tea roses run together along a low ashlar edging. Fallen
// leaves are confined to the edges of the walk, and thin out in summer.
function island(g,plants,x,z,w,d,large=false){
 const y=.271,rd=g.rand
 g.box(x,.022,z,w,.212,d,0x998672,0,STONE)
 g.box(x,.226,z,w-.143,.03,d-.143,0x64503a,0,0)
 const perimeter=(u,v,W,D,a)=>{
    g.frame(x+u,z+v,a,()=>{
       const n=max(1,round(W/.89)),pitch=W/n
       row(n,pitch,X=>{
          block(g,X,.179,0,pitch-.012,.13,D,vary(g,stone,.068),.023,STONE,0,true)
          if(rd()<.56)plants.at('cast',X,.152,D*.741,.738+rd()*.732,rd()*.765-.344,g)
       })
    })
 }
 for(let s of BOTH){
    perimeter(0,(d*.5-.087)*s,w,.177,s>0?0:PI)
    perimeter((w*.5-.086)*s,0,d-.343,.171,-s*Q)
 }
 const n0=round((w-.33)/.468),n1=round((d-.33)/.485)
 const palette=['lilac','white','rose','apricot','white','lilac']
 for(let i=0;i<n0;i++)for(let j=0;j<n1;j++){
    const tx=(i+.4+rd()*.238)/n0-.5,tz=(j+.385+rd()*.226)/n1-.5
    const u=x+tx*(w-.317),v=z+tz*(d-.321)
    if(large&&abs(tx)<.263&&abs(tz)<.213)continue
    const tall=abs(tx)<.185||abs(tz)<.109
    const key=tall?pick(rd,['shrub','privet','ground']):pick(rd,['ground','ground','meadow'])
    const s=(tall?.761:.461)+rd()*.429
    plants.at(key,u,.228,v,s,rd()*TAU,g)
    if(!tall&&rd()>.219){
      plants.at(palette[(i+floor(j*.577))%palette.length],u-.079,.399,v+.071,.753+rd()*.341,rd()*TAU,g)
    }
 }
}
function stands(g,plants,seats){
 const y=.184
 seats.put('bench',-5.943,3.194,-Q,y,1.032,g)
 seats.put('bench',3.761,7.833,PI,y,.968,g)
 seats.put('blue',-6.571,6.961,Q+.134,y,.975,g)
 seats.put('gold',-5.784,6.827,Q+.101,y,.935,g)
 for(let i=0;i<4;i++){
    const x=-6.739+i*.513
    g.box(x,y,7.292,.042,.763,.063,iron,0,IRON)
    g.box(x,y,7.812,.043,.763,.063,iron,0,IRON)
    g.box(x,.925,7.538,.053,.063,.596,iron,0,IRON)
 }
}
function gutters(g,x,z,a,len,y=.164){
 g.frame(x,z,a,()=>{
    g.box(0,y-.026,0,len,.026,.241,0x4e4b49,0,IRON)
    const n=max(2,round(len/.097))
    row(n,len/n,X=>g.box(X,y-.003,0,.061,.017,.208,0x847e74,0,IRON))
    for(let sign of BOTH)g.box(0,y+.001,.102*sign,len,.017,.027,0x88827d,0,IRON)
 })
}
function westCourt(ctx,plants,seats){
 const site=buildings[181],g=shop(ctx,site),c=shop(ctx,site,'cobble')
 const w=16.111,d=10.73
 strip(c,.625,3.438,w,d,.148,0xb29e88,0,.677,.942)
 strip(c,-2.88,5.757,2.47,13.892,.177,0xc5b29b,0,.742,.818)
 strip(c,1.406,1.964,6.137,3.406,.164,0xbca891,0,.668,.892)
 strip(c,-12.484,16.347,3.872,2.073,.147,0xb9a792,0,.705,.787)

 level(c,88,()=>{
   gutters(c,4.725,3.923,Q,5.375,.153)
   gutters(c,-2.856,10.169,.022,2.502,.182)
   for(let s of BOTH)gutters(c,-12.45+s*1.683,16.453,Q,1.29,.154)
 })
 island(g,plants,5.987,4.121,2.433,5.065,true)
 island(g,plants,-5.718,.053,2.26,1.267)
 island(g,plants,.129,6.699,2.685,1.633)
 stands(g,plants,seats)
 fence(g,west,-7.473,8.901,-4.369,8.901)
 fence(g,west,-1.36,8.901,8.696,8.901)
 fence(g,west,8.696,8.901,17.627,8.888,1.652,false)
 fence(g,west,17.639,8.861,17.683,-10.382,1.162,true)
 g.frame(-2.864,8.911,0,()=>wicket(ctx,g,3.047,west))
 lamp(ctx,g,6.96,3.438,.371,.392,1,1)
 lamp(ctx,g,-6.366,3.398,4.493,.437,0,1)
 const rd=g.rand
 for(let j=0;j<26;j++){
    const x=j%2?-.911+9.333*rd():-7.016+15.319*rd()
    const z=j%2?8.282+rd()*.631:-1.354+rd()*.721
    plants.at('cast',x,.154,z,.675+.734*rd(),rd()*.918-.321,g)
 }
 for(let j=0;j<35;j++){
    const x=-9.981+j*.431
    if(x> -4.587&&x< -1.281)continue
    const far=x< -7.678
    const z=(far?14.085:9.307)+rd()*.419
    const key=pick(rd,['ground','shrub','privet','meadow'])
    const s=.62+.637*rd()
    plants.at(key,x,.064,z,s,TAU*rd(),g)
    plants.at(j%3?'meadow':'lawn',x,.041,z+.412,.928+rd()*.522,TAU*rd(),g)
    if(j%2||rd()<.454)plants.at(j%3?'white':'lilac',x+.099,.153,z+.241,.813+rd()*.264,rd()*TAU,g)
 }
 for(let j=0;j<10;j++){
    const x=-11.253-j*.63
    if(x> -14.613&&x< -10.341)continue
    plants.at('ground',x,.021,13.864+rd()*.516,.795+rd()*.342,rd()*TAU,g)
    plants.at('meadow',x,.029,14.292+rd()*.497,.901+rd()*.619,rd()*TAU,g)
 }
 for(let i=0;i<10;i++)plants.at(i%3?'ground':'lawn',-6.901,.153,-.77+i*.683,1.06*rd()+.448,rd()*TAU,g)
 for(let i=0;i<6;i++)plants.at(i%3?'ground':'lawn',8.219,.153,-.48+i*.588,1.048*rd()+.415,rd()*TAU,g)
 g.emit()
 c.emit()
}
function eastCourt(ctx,plants,seats){
 const site=buildings[182],g=shop(ctx,site),c=shop(ctx,site,'cobble')
 const x=-13.62
 fence(g,east,x,-7.354,x,3.66,1.103)
 fence(g,east,x,6.943,x,12.533,1.089)
 fence(g,east,x,12.533,9.513,12.361,1.163)
 fence(g,east,x,3.66,-14.679,3.66,1.117)
 fence(g,east,x,6.943,-14.679,6.94,1.119)
 g.frame(-14.679,5.309,Q,()=>wicket(ctx,g,3.329,east,true))
 strip(c,-14.877,5.314,3.477,3.018,.137,0xbda993,Q,.461,.746)
 strip(c,12.749,9.092,1.989,2.617,.13,0xc4b197)
 level(c,93,()=>gutters(c,-15.101,5.286,Q,3.415,.144))
 for(let s of BOTH){
    // Ferns just under the sill. Keep both sides away from the steps and
    // leave a passage from the service lane to the porch.
    for(let j=0;j<11;j++){
       const z=5.366+s*(2.036+j*.432)
       plants.at(j%4?'ground':'privet',-12.664,.041,z,.57+.637*g.rand(),g.rand()*TAU,g)
       if(j%3===1)plants.at('rose',-12.933,.22,z-.096,.686+g.rand()*.54,g.rand()*3,g)
    }
 }
 for(let j=0;j<7;j++){
    const x=-13.953-j*.384,z=5.261+(j%2?1:-1)*(1.715+g.rand()*.291)
    plants.at('meadow',x,.044,z,.797+g.rand()*.286,g.rand()*TAU,g)
 }
 g.emit()
 c.emit()
}
export function courts(ctx,plants,seats){
 westCourt(ctx,plants,seats)
 eastCourt(ctx,plants,seats)
}
