// The two points in the east lawn are actual works in stone. Vertex
// fields below are drawn from the forms in the campus sculpture catalogue.
import {group} from './forumStone.js'
import {layout,bench,level,block,turn,top,slab,k,c,duo,vertex,indices,abs,max,min,mix,sin,cos,PI,
        TAU,sqrt,hypot,clamp,tint,vary,tree,lamp,local} from './forumKit.js'

function place(name,a,i){
 const [x,z]=layout.points.find(q=>q[2]===name)
 return {x,z,a,i}
}
const star=place('星光旅行者',1.023,767531),crowd=place('凝聚的风景',1.313,767532)

function carving(g,U,V,point,shade=0xf6edda,kind=k.stone){
 const b=g.buf.get(g.layer,g.useDetail)
 let offset=b.pos.length/3
 const h=.0011
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
    const u=i/U,v=j/V,p=point(u,v)
    const a=point(max(0,u-h),v),b0=point(min(1,u+h),v)
    const q=point(u,max(0,v-h)),r=point(u,min(1,v+h))
    const x=b0[0]-a[0],y=b0[1]-a[1],z=b0[2]-a[2]
    const X=r[0]-q[0],Y=r[1]-q[1],Z=r[2]-q[2]
    const A=y*Z-z*Y,B=z*X-x*Z,C=x*Y-y*X
    const drop=hypot(A,B,C)<1e-14
    vertex(g,b,p[0],p[1],p[2],drop?0:A,drop?1:B,drop?0:C,typeof shade==='number'?shade:shade(u,v),kind)
    if(i&&j){
       const l=offset+j*(U+1)+i
       indices(b.idx,l-U-2,l-U-1,l,l-1)
    }
 }
}

// Seven rising fins. A scoop at each joint changes *both* side profiles.
// Opposing laminae can therefore be seen right through the carved circles
// when looking east from the lawn. The ridges continue across the joints.
function wave(g,close){
 const x=[-3.678,-2.58,-1.623,-.638,.433,1.531,2.604,3.67]
 const h=[.134,.923,1.842,2.693,4.531,2.428,1.238,.081]
 const dropAtTip=[0,.091,.122,.296,.896,.523,.191,0]
 const holes=[[],[],[[.515,.176,.172]],[[1.191,.204,.236],[1.913,.181,.162]],
    [[.341,.216,.227],[1.267,.147,.163],[1.829,.182,.197],[2.459,.286,.284]],
    [[.958,.272,.261]],[],[]]
 function gouge(i,y){
   let d=.023
   for(const [z,rx,ry] of holes[i]){
      const t=abs(y-z)/ry
      if(t<1)d+=rx*sqrt(1-t*t)
   }
   return d
 }
 for(let i=0;i<7;i++){
    const a=x[i],b=x[i+1],hi=h[i]-(i>=4?dropAtTip[i]:0),hj=h[i+1]+(i>=4?dropAtTip[i+1]:0),tone=i%3===0?0xf3ead7:0xf8f0df
    const H=max(hi,hj),M=max(5,roundV(H*(close?18:2.768)))
    function cut(u,v,s){
       const Y=v*H
       const low=a+gouge(i,Y),high=b-gouge(i+1,Y)
       const t=clamp((Y-min(hi,hj))/abs(hj-hi))
       // Bias the tallest tip towards the taller of the two ridges.
       const r=t*((i>=3?.639:.897)+(i>=3?.361:.103)*t)
       const xx=hi<hj?mix(low,high,r+(1-r)*u):mix(low,high,u*(1-r))
       const crest=.143*max(0,1-v)
       const phase=(xx*.876-Y)*5.813+.22*sin(xx*2.284)
       const ripple=sin(phase)*.759+.23*sin(2*phase+.641)
       const wind=sin(v*1.973+2.417*i)*.064
       const rim=.027*(1-abs(2*u-1)**5)
       const loose=clamp(1.548-abs(xx-.03)*.606)
       const z=s*(.141+crest+.093*loose*ripple+rim+.051*sin(u*PI))+wind
       return [xx,Y+.191,z]
    }
    for(const s of duo){
       const color=(u,v)=>tint(tone,.939+.053*sin(u*PI)+.023*v)
       carving(g,close?8:2,M,(u,v)=>cut(u,v,s),color)
    }
    for(const u of [0,1]){
       carving(g,1,M,(t,v)=>{
          const p=cut(u,v,-1),q=cut(u,v,1)
          return [p[0],p[1],mix(p[2],q[2],t)]
       },0xd4cebf)
    }
 }
}
const roundV=n=>Math.round(n)

function traveller(ctx,g,b,stock){
 level(g,93,()=>wave(g,true))
 level(g,-93,()=>wave(g,false))
 block(g,0,.017,0,7.912,.174,1.148,0xd7cdb9,.057,k.stone)
 level(g,136,()=>{
    for(const s of duo){
       top(g,0,.191,s*.456,7.634,.046,0xa49c8c,k.metal)
       for(let i=1;i<7;i++)top(g,-3.751+i*1.088,.192,s*.416,.023,.189,c.grout,k.stone)
    }
 })
 // Grass threads between six pale slabs that lead to the nearest lane.
 for(let i=0;i<6;i++){
    const z=1.147+i*.824,x=.525*sin(.721*i)
    block(g,x,.016,z,1.369,.087,.58,vary(g,0xb3a992,.041),.027,k.stone,.044*sin(i*.77))
    for(const s of duo){
       stock.plant('lawn',x+s*.611,z+.279,.736,.04,g.rand()*TAU,b)
       if(i%2===0)stock.plant('meadow',x+s*.781,z,1.138,.042,g.rand()*TAU,b)
    }
 }
 for(const s of duo){
    const x=s*2.831
    turn(g,x,.008,1.061,[[0,.163],[.143,.143],[.173,.131]],8,c.iron,k.metal)
    g.cyl(x,.177,1.061,.102,.109,.026,0xffebcd,8,k.lamp)
    lamp(ctx,g,x,.834,.923,.434,s===1?.318:.108)
    stock.knot('meadow',x,-.926,1.683,.648,8,1.171,.038,b)
    stock.knot('cast',x,.012,2.193,1.237,7,.834,.049,b)
 }
}

// Chen Hui gives 220 x 150 x 300 cm. The first end is a small viewfinder;
// towards the back the rows swell into repeated shoulders and heads.
function camera(g,close){
 const L=3,W=1.506,H=2.208,t0=.036
 const shape=(u,v)=>{
    const t=TAU*u
    let x=sin(t),y=cos(t)
    const center=.717+v*.356
    // A softly cut rectangular section. The silhouette opens from the
    // little square eyepiece towards a dense group of rows at the back.
    const w=W*(.384+.116*v),h=center-.041
    const r=1/(abs(x)**15+abs(y)**15)**(1/15)
    const sx=x*r,sy=y*r
    const shoulder=sin(TAU*(v*7+.038*sy+.122*sin(sy*6.877)))
    const head=(.5+.5*cos(sx*5*PI+.121))**.813
    const gain=clamp((v-.153)*2.672)*(.53+.47*v)
    const rise=Math.pow(max(.001,(sy+1)*.5),.695)
    const bumps=(.078*shoulder+.037*sin(16.353*sy+v*4.547)+.029*sin(sy*24.79))*gain
    const x1=sx*(w+.029*sin(v*TAU*.773)+bumps*(.821+.281*rise))
    const y1=center+sy*h+gain*(head*.106+.064*shoulder-.032)*max(0,sy)**2
    return [x1,y1+t0,(.5-v)*L]
 }
 const inner=(u,v,r=.148)=>{
    const a=u*TAU
    const x=sin(a),y=cos(a)
    const w=r/max(abs(x),abs(y))
    return [x*w,.806+y*w+t0,(.5-v)*L]
 }
 const U=close?124:20,V=close?49:9
 carving(g,U,V,shape,(u,v)=>tint(0xe7d2ac,.981+.037*sin(20*u)+v*.024))
 for(const j of [0,1]){
    const rc=j===0?.253:.277,step=j===0?1:-1
    carving(g,U,3,(a,t)=>{
       const p=shape(a,j),q=inner(a,j,rc)
       return [mix(p[0],q[0],t),mix(p[1],q[1],t),p[2]]
    },0xe6d1af)
    carving(g,U,2,(a,t)=>inner(a,j+step*.031*t,mix(rc,.147,t)),0xd2b793)
 }
 carving(g,16,2,(a,t)=>inner(a,.028+t*.944,.151),0x937d68)
}
function landscape(ctx,g,b,stock){
 level(g,83,()=>camera(g,true))
 level(g,-83,()=>camera(g,false))
 slab(g,0,.013,0,1.519,.076,2.983,0xaa937a,k.stone)
 for(const s of duo){
    stock.trail(['meadow','lawn'],.247,[[s*.933,-1.417,.744],[s*.891,-.033,.86],[s*.809,1.397,.571]],.166,b)
    stock.knot('cast',s*.819,.429,.634,1.89,7,.817,.051,b)
 }
 lamp(ctx,g,1.119,.911,1.816,.741,.178)
 lamp(ctx,g,-1.393,.868,.073,.649,.109)
}

function garden(ctx,g,b,stock,large){
 const {trail,knot,plant}=stock
 const x=large?3.981:1.612
 group(ctx,g,-x-.343,1.247,-.153,large?1.08:.854)
 group(ctx,g,x+.644,.986,.765,large?.926:.831)
 // Keep the sight-line from the main axis open and give each pale work
 // its own dark backdrop. Groundcover takes an irregular path across it.
 for(const s of duo){
    const a=s*(x+1.322),d=s<0?-2.787:-3.677
    tree(ctx,b,a,d,s===1?'apple':'ginkgo',s===1?6.927:11.139,g.rand()*TAU,s>0?1:0)
    knot(['box','privet'],a,d,2.279,2.112,6,1.454,.013,b)
    knot('sedge',a,-1.278,1.42,.833,5,1.396,.015,b)
    knot('blue',a+.453,-.655,.785,.591,6,1.523,.013,b)
    knot('hosta',a-.135,-.493,.832,.512,4,1.539,.021,b)
    knot('cast',a,d,3.111,2.479,12,1.123,.044,b)
    knot('meadow',s*x,1.563,.986,.623,8,.864,.044,b)
    knot(s<0?'white':'lilac',s*x,-1.173,.987,.572,5,1.521,.052,b)
    knot(s<0?'rose':'salvia',s*(x+.783),-.071,.962,.735,7,1.358,.047,b)
    knot('carpet',s*(x+.091),.927,.786,.518,6,1.528,.037,b)
 }
 trail('spiraea',1.371,[[-x,-2.64,.834],[-x*.317,-3.487,1.386],[x*.644,-3.613,1.073],[x,-2.761,.848]],.514,b)
 trail('oats',.689,[[-x,-1.616,.836],[x*.413,-2.275,1.182],[x,-1.717,.84]],.387,b)
 tray(ctx,g,x,large?'星光旅行者':'凝聚的风景')
}
function tray(ctx,g,x,label){
 g.frame(x+.621,1.913,-.125,()=>{
   block(g,0,.033,0,1.028,.679,.396,0x988774,.051,k.stone)
   block(g,0,.275,.221,.919,.388,.048,0x50443b,.013,k.metal)
   level(g,70,()=>g.sign(label,0,.482,.251,.789,.137,0xd0bc92))
 })
}

export function art(ctx,stock){
 for(const b of [star,crowd]){
    const g=bench(ctx,b,b===star?'wave':'sculpture',105)
    if(b===star)traveller(ctx,g,b,stock)
    else landscape(ctx,g,b,stock)
    garden(ctx,g,b,stock,b===star)
    g.emit()
 }
 const clear=(x,z,r=.159)=>{
   if(x<558||x>630||z<216||z>333)return false
   const b=z<260?star:crowd,dist=b===star?10.255:9.722
   if(b===crowd&&x<crowd.x&&abs(x-crowd.x)<21.037&&abs(z-crowd.z+1.204)<8.047+r*.881)return true
   return (x-b.x)**2+(z-b.z)**2<(dist+r*.678)**2
 }
 ctx.skipTree.push(clear)
 ctx.skipGrass.push((x,z,r=.197)=>{
   if(x<575||x>622||z<225||z>315)return false
   const b=z<260?star:crowd,[u,v]=local(x,z,b)
   return b===star?abs(u)<4.123+r&&abs(v)<.593+r||abs(u-.326)<.537+r&&v>0&&v<5.283:abs(u)<.817+r&&abs(v)<1.677+r
 })
}
