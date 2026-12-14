// The centre island, the linked stone posts and the movable planting at
// the Old Gate. The ashlar is laid out in the gate frame, including the
// last sloping course beside Qinghua Road.
import {block,line,flat,tint,blend,level,random,TAU,Q,PI,sin,cos,sqrt,min,max,abs,floor,round,
  ceil,BOTH,row,shop,turn,orb,crest,lerp,vary,world,pick,scarp,lamp,lime,white,chalk,biscuit,
  bronze,iron,STONE,IRON,ORIGIN,origin} from './gateKit.js'
import {swirls,drifts} from './gateWeather.js'

const shoulder=-2.894,top=-16.704
const band=0x998d7e, apricot=0xc9b29b, rose=0xc5aa97, quartz=0xe3d6c1
const brim=6.531,corner=.727
const end=x=>6.429-.026*x-corner+sqrt(max(0,corner*corner-max(0,abs(x)-brim+corner)**2))
const flanks=[5.804,6.111,6.341,6.479,brim]
const lipCut=[...flanks.map(x=>-x).reverse(),-5.17,-4.458,-3.619,-2.747,-1.74,-.622,.213,1.087,2.16,3.264,4.023,4.929,...flanks]
const fore=x=>3.268-.0159*x*x
const edge=(z,s=1)=>{
 const elbow=-7.146,waist=s===1?4.654:5.798
 return z>elbow?lerp(waist,brim,(z-elbow)/(shoulder-elbow)):waist*max(0,(z-top)/(elbow-top))
}
const sandstoneTones=[0xbcaa94,0xbca595,0xb2aba4,0xada89b,0xc0b8ac,0xd1b695,0xb69c85,0xc8bda8]
function slab(g,corners,base,y=scarp,side=.017,lip=.019,k=13){
 const rd=g.rand
 const centre=corners.reduce((a,p)=>[a[0]+p[0]*.25,a[1]+p[1]*.25],[0,0])
 const [x,z]=centre
 const tone=.921+.156*rd()+.029*cos(x*1.4+z*1.062)+.027*sin(z*3.131-x)
 const col=tint(blend(base,pick(rd,sandstoneTones),.133+.376*rd()),tone)
 const lower=corners.map(([u,v])=>[u,y-side,v])
 const tips=corners.map(([u,v])=>{
   const dis=lip*(.76+.433*rd())
   return [u+Math.sign(x-u)*dis,y+.0039*rd(),v+Math.sign(z-v)*dis]
 })
 const chip=rd()<.22&&lip>.012
 if(chip){
    // A slightly damaged corner catches a fleck of light above the
    // mortar. Only broad stones take the extra facet.
    const trim=(i,t)=>tips[0].map((v,j)=>lerp(v,tips[i][j],t))
    const left=trim(1,.059+.121*rd()),right=trim(3,.051+.088*rd())
    g.quad(left,tips[1],tips[2],right,col,k)
    g.tri(right,tips[2],tips[3],tint(col,.979),k)
    g.tri(lower[0],left,right,tint(col,.764+.149*rd()),k)
    g.quad(lower[0],lower[1],tips[1],left,tint(col,.847),k)
    g.quad(lower[3],lower[0],right,tips[3],tint(col,.938),k)
 }else g.quad(...tips,col,k)
 for(let j=chip?1:0;j<(chip?3:4);j++){
   const i=(j+1)%4
   g.quad(lower[j],lower[i],tips[i],tips[j],tint(col,.83+.098*rd()),k)
 }
}
function rowBetween(g,a,b,left,right,n,col,off,y=scarp,cut=.021){
 let f=0
 for(let i=0;i<n+(off?1:0);i++){
    const u=i===n-1+(off?1:0)?1:(i+1-off+g.rand()*.069-.034)/n
    const point=(s,t)=>{
      const x=lerp(left,right,s),z=typeof t==='function'?t(x):t
      return [x,z]
    }
    slab(g,[point(f,a),point(f,b),point(u,b),point(u,a)],col,y,.014,cut)
    f=u
 }
}
function paved(ctx,g){
 const floor=shop(ctx,ORIGIN,'cobble'),p=shop(ctx,ORIGIN,'ground')
 const outline=[[[-brim,shoulder],[-edge(-7.146,-1),-7.146],[0,top],[edge(-7.146),-7.146],[brim,shoulder],
    ...lipCut.map(x=>[x,end(x)]).reverse()]]
 p.cap(outline,.134,0xa19283,13)
 floor.useDetail=209
 const arr=[[-brim,-6.247,band],[-6.247,-5.928,quartz],[-5.928,-3.917,apricot],[-3.917,-3.674,band],[-3.674,-1.734,rose],[-1.734,-1.603,band],
           [-1.603,1.603,0xd1c2ae],[1.603,1.734,band],[1.734,3.674,rose],[3.674,3.917,band],[3.917,5.928,apricot],[5.928,6.247,quartz],[6.247,brim,band]]
 for(let [l,r,col] of arr){
    const count=max(1,round((r-l)/.896))
    let z0=shoulder
    for(let j=0;j<11;j++){
       const z1=j===10?5.099:(j+1)*.72+shoulder+floor.rand()*.082
       rowBetween(floor,z0,z1,l,r,count,col,count>1&&j%2?.521:0,scarp,count===1?.013:.021)
       z0=z1
    }
 }
 rowBetween(floor,5.099,5.299,-brim,brim,15,band,.28)
 for(let j=1;j<lipCut.length;j++){
    const x=lipCut[j-1],u=lipCut[j],a=end(x),b=end(u)
    const y=.163+.006*floor.rand()
    const cut=min(.015,.117*(u-x))
    slab(floor,[[x,5.299],[x,a-.185],[u,b-.185],[u,5.299]],apricot,scarp,.014,cut)
    slab(floor,[[x,a-.185],[x,a],[u,b],[u,b-.185]],0xc3b8a6,y,.025,cut)
    floor.quad([x,.078,a],[u,.078,b],[u,y-.019,b],[x,y-.02,a],vary(floor,band,.097),8)
 }
 const trailY=j=>j<=6?lerp(shoulder,-7.146,j/6):lerp(-7.146,top,(j-6)/12)
 for(let j=0;j<17;j++){
    const a=trailY(j),b=trailY(j+1),n=max(2,round(2*edge(a)/1.149))
    for(let i=0;i<n;i++){
       const at=(u,z)=>[lerp(-edge(z,-1),edge(z),u/n),z]
       slab(floor,[at(i,b),at(i,a),at(i+1,a),at(i+1,b)],i===0||i===n-1?band:0xc2b19d,scarp)
    }
 }
 floor.flat(0,.149,top+.731,.201,.176,band,0,13)
 for(const side of BOTH){
    const x=side*brim
    floor.quad([x,.133,shoulder],[x,.151,shoulder],[x,.151,end(x)],[x,.133,end(x)],0x93877b,8)
    for(let [a,b] of [[shoulder,-7.146],[-7.146,top]]){
       const u=side*edge(a,side),v=side*edge(b,side)
       floor.quad([u,.133,a],[v,.133,b],[v,.067,b],[u,.067,a],0xa59986,8)
    }
    floor.quad([x,.133,shoulder],[x,.133,end(x)],[x,.071,end(x)],[x,.071,shoulder],0xa59986,8)
 }
 // Slightly darker collars under masonry and chains, with narrow drainage
 // slots where the edge meets the gutters of the motor road.
 for(const side of BOTH){
    for(const [x,w,d] of [[side*2.547,1.773,3.311],[side*5.412,1.029,1.547]]){
       floor.flat(x,.161,.063,w,d,0x9a8b77,0,8)
    }
    const x=side*5.461,z=end(x)-.435
    channel(floor,x,z,1.093,-.026)
 }
 p.emit()
 floor.emit()
}
function channel(g,x,z,w,a=0,y=.163){
 g.frame(x,z,a,()=>{
    g.box(0,y-.059,0,w+.142,.059,.398,0x84796e,0,IRON)
    g.flat(0,y+.004,0,w,.277,0x443e39,0,IRON)
    row(12,w/12,X=>g.box(X,y-.011,0,.052,.025,.279,0x736f66,0,IRON))
    g.box(0,y-.011,0,w,.026,.044,0x81786c,0,IRON)
 })
}
function yellowBox(ctx){
 const g=shop(ctx,ORIGIN,'cobble'),yellow=0xb59153
 // A faded box junction, broken by the occasional missing flake. Preserve
 // the open width of Qinghua Road. The crosswalk sits east of the urns.
 g.useDetail=182
 g.frame(.436,9.997,-.027,()=>{
    for(let sign of BOTH){
       g.flat(0,.091,sign*3.362,14.16,.114,yellow,0,'paint')
       g.flat(sign*7.033,.091,0,.107,6.766,yellow,0,'paint')
       for(let j=-3;j<=3;j++){
          // x = sign*z + c. Clip both ends to the painted rectangle.
          const c=j*2.742,a=max(-3.335,-7.006-c),b=min(3.335,7.006-c)
          if(b<a+.126)continue
          const length=(b-a)*Math.SQRT2
          const x=(a+b)*.5+c,z=(a+b)*.5*sign,l=ceil(length)
          for(let i=0;i<l;i++){
             const s=(i+.5)/l-.5
             const len=i===0||i===l-1?1.:.936+.062*g.rand()
             const c1=blend(yellow,0x868073,.151+.171*g.rand())
             g.flat(x+s*(b-a),.09+sign*.001,z+s*(b-a)*sign,length/l*len,.075*g.rand()*.18+.059,c1,sign*PI*.25,18)
          }
       }
    }
 })
 g.frame(11.71,9.62,-.046,()=>{
    row(8,.81,z=>g.flat(0,.093,z,2.996,.371,0xd9cfb8,0,18))
 })
 // Quiet dots down the centre line read as worn paint, not a UI overlay.
 for(let j=0;j<4;j++)g.flat(16.621+6.132*j,.091,9.41-j*.31,2.783,.084,0xbdb299,-.05,18)
 for(let j=0;j<3;j++)g.flat(-12.647-6.431*j,.091,11.61+j*1.832,2.996,.073,0xbdb299,-.276,18)
 g.emit()
}
function posts(g){
 const stone=0xb6a897, fleck=0xc7baaa
 for(let sign of BOTH){
    for(let x of [1.389,3.661,4.986,6.086]){
       const w=x===6.086?.576:.49,z=-1.849
       g.box(x*sign,.128,z,w+.162,.127,w+.149,stone,0,STONE)
       crest(g,x*sign,.246,z,w+.045,.636,w+.054,w-.143,w-.127,fleck)
       crest(g,x*sign,.878,z,w-.134,.138,w-.124,.046,.068,chalk)
    }
 }
 // The bronze chain dips as a catenary between the masonry posts. At
 // middle distance a thin dark stroke takes the place of the open links.
 function chain(left,right,z){
    const width=right-left,N=round(width/.088)
    const pos=t=>[lerp(left,right,t),.751-.373*4*t*(1-t),z]
    const colour=0x4e4741
    level(g,-65,()=>{
       for(let j=0;j<12;j++)g.beam(pos(j/12),pos((j+1)/12),.025,colour,4,IRON)
    })
    level(g,65,()=>{
       for(let i=0;i<N;i++){
          const [x,y,zc]=pos((i+.5)/N),factor=(i%2?-.787:.75)
          const pt=(j,r)=>{
             const theta=j*TAU/8,d=cos(theta)*r*.079,t=sin(theta)*r*.044
             return [x+d,y+t*factor+d*(2.984*((i+.5)/N)-1.492)/width,zc+t]
          }
          for(let j=0;j<8;j++)g.quad(pt(j,1),pt(j+1,1),pt(j+1,.51),pt(j,.51),colour,IRON)
       }
    })
 }
 chain(-1.312,1.312,-1.847)
 chain(-4.91,-3.692,-1.847)
 chain(3.692,4.91,-1.847)
}
function bowl(ctx,sites){
 const g=shop(ctx,origin)
 const sand=0xcdbca3,white=0xf4e9d6
 level(g,-108,()=>{
    turn(g,0,0,0,[[0,.403],[.127,.379],[.45,.228],[.622,.391],[.862,.644],[.975,.678],[1.006,.021]],10,white)
 })
 level(g,108,()=>{
    // Shallow flutes and quatrefoil lip on a short, splayed pedestal.
    turn(g,0,0,0,[
       [0,.385,sand],[.036,.419,white],[.113,.409,white],[.167,.326,chalk,true],[.178,.333,lime],
       [.193,.341,milk()],[.227,.321,white],[.263,.267,chalk],
       [.316,.236,sand],[.384,.207,biscuit],[.427,.211,white,true],
       [.452,.272,biscuit],[.484,.282,white],[.543,.253,milk()],[.544,.196,biscuit,true],
       [.598,.276,white],[.687,.429,chalk],[.758,.566,white],[.851,.634,white],
       [.932,.656,milk()],[.948,.678,lime],[.987,.68,lime],[1.017,.651,milk()],
       [1.019,.591,white,true],[.891,.556,sand]
    ],24,white)
    g.cyl(0,.902,0,.596,.596,.081,0x6c4934,18,'plain')
    for(let j=0;j<23;j++){
       g.frame(0,0,TAU*j/23,()=>{
          const p=(u,v,h)=>[u,h,v]
          const a=p(-.047,.403,.081),b=p(.047,.403,.081),c=p(.033,.319,.185),d=p(-.033,.319,.185)
          g.quad(a,b,c,d,lime,STONE)
          const e=p(0,.429,.112)
          g.tri(a,d,e,white,STONE);g.tri(c,b,e,chalk,STONE)
          g.tri(c,d,e,lime,STONE)
          g.beam([0,.197,.334],[0,.38,.209],.016,milk(),4,STONE)
       })
    }
    for(let i=0;i<8;i++){
       g.frame(0,0,i*TAU/8,()=>{
          const z=.632,y=.855
          for(let s of BOTH){
             const a=[0,y,z],b=[s*.082,y+.064,z+.027],c=[s*.16,y+.036,z+.011]
             line(g,a[0],a[1],b[0],b[1],z+.019,.037,.053,white,8,.005)
             line(g,b[0],b[1],c[0],c[1],z+.023,.042,.057,lime,8,.005)
          }
          orb(g,0,y,z+.037,.051,lime,STONE,7,.661)
       })
    }
 })
 function milk(){return 0xfff1d9}
 g.emit(sites)
}
function bed(ctx,g,nursery){
 const rd=random(266711),sites=[],palms=[],small=[],urns=[]
 for(let i=-2;i<=2;i++){
    const x=i*2.546,z=fore(x)
    const scale=[1.021,1.058,1.109,.994,1.027][i+2]
    const [u,v]=world(x,z)
    sites.push([u,v,ORIGIN.a+.32*rd(),scale,.153])
    urns.push([x,z,scale])
    const key=['sunset','dawn','basket','scarlet','honey'][i+2]
    const azimuth=[.236,-.599,.89,2.174,-.28][i+2]
    nursery.at(key,x,.15+.966*scale,z,scale*[1.067,.953,1.064,.977,1.038][i+2],azimuth)
 }
 for(let s of BOTH){
    // A few short runs of clay pots, with room to reach the bowls.
    // gateCoat.js uses these same two waves to place their contact marks.
    for(let j=0;j<12;j++){
       if(j===(s<0?7:3))continue
       const t=s*(j+.5)
       const x=t*.451+.037*sin(t*2.443)
       const z=4.434-.0237*x*x+.103*sin(1.783*t)+.068*cos(t*.802)
       const scale=.937+.179*sin(t*2.146)+.149*cos(t*1.619)
       const [u,v]=world(x,z)
       small.push([u,v,rd()*TAU,scale,.153])
       const left=['apricot','apricot','white','rose','rose','rose','lilac','','rose','apricot','apricot','white']
       const right=['apricot','rose','apricot','','white','rose','rose','rose','apricot','apricot','lilac','lilac']
       const key=(s<0?left:right)[j]
       const lean=.052*sin(.961*t),reach=.949+.236*rd()
       nursery.at(key,x+lean,.164+scale*.169,z-.011,scale*reach,rd()*TAU)
       if(j%3===2)nursery.at('ground',x,.153,z-.237,scale*.641,rd()*TAU)
    }
    for(let [u,h] of [[1.245,s<0?1.201:.926],[3.812,s<0?.904:1.146]]){
       const x=s*u,z=fore(x)-.595,scale=h*(.973+.09*rd())
       const [xx,zz]=world(x,z)
       palms.push([xx,zz,ORIGIN.a+rd()*.208,scale,.153])
       nursery.at('palm',x,.127,z,scale,rd()*TAU)
    }
 }
 // The leaf mass behind the pots comes in waves. A low opening beside
 // each tall planting shows the turned stem and the shadow below the bowl.
 for(const [x,off,w,kind] of [
   [-4.44,.21,.672,'shrub'],[-3.633,.46,.532,'privet'],
   [-1.863,.07,.763,'shrub'],[-1.263,.334,.978,'privet'],[-.701,.212,.439,'privet'],
   [.769,.139,.711,'privet'],[1.742,.351,.48,'shrub'],
   [3.177,.361,.849,'shrub'],[3.784,.178,.643,'privet'],[4.177,-.086,.757,'privet']
 ]){
    const z=fore(x)+off
    nursery.at(kind,x,.154,z,w,rd()*TAU)
    if(w>.63&&x<3.36)nursery.at(x<0?'rose':'apricot',x-.064,.182+.41*w,z+.114,.669+.413*rd(),rd()*TAU)
 }
 for(let [x,off,w] of [
    [-5.683,.219,.922],[-4.846,.45,.612],[-3.096,.061,.993],
    [-2.117,.443,.624],[-1.328,.642,.806],[.45,.321,.637],[1.47,.143,.838],
    [2.96,.311,.776],[4.407,.442,.74],[5.702,.062,1.011]
 ]){
    nursery.at(abs(x)>5.521?'meadow':'ground',x,.141,fore(x)+off,w,rd()*TAU)
 }
 bowl(ctx,sites)
 swirls(ctx,end)
 drifts(ctx,end,urns)
 const p=shop(ctx,origin)
 turn(p,0,0,0,[
    [0,.259,0x633d31],[.043,.272,0x865138],[.052,.261],[.336,.329],
    [.36,.347,0xc6875a],[.368,.333,0x76432e],[.396,.353,0xc58052],
    [.413,.378],[.471,.368,0xba794e],[.469,.334,0xab6643,true],
    [.434,.319,0x70341f,true],[.437,.023,0x553725]
 ],13,0x975a38,0)
 p.cyl(0,.452,0,.084,.091,.392,0x826443,7,'bark')
 p.emit(palms)
 const v=shop(ctx,origin)
 turn(v,0,0,0,[
    [0,.148,0x5a382a],[.025,.161,0x926143],[.031,.152],[.188,.188],
    [.19,.208,0xc78a57],[.244,.214],[.251,.204,0xc68556],[.251,.169]
 ],9,0xa0603d,0)
 v.emit(small)
}
// Recessed fittings survive close inspection. Their long slits have a lip
// above the lens so the bright pane is only fully visible from one side.
function fitting(g,x,y,z,w,tilt=.08){
 const gunmetal=0x484547,rim=0x756653
 block(g,x,y,z,w+.042,.061,.159,gunmetal,.011,IRON)
 const a=w*.5,b=.047
 const u=[x-a,y+.072+tilt,z-b],v=[x+a,y+.072+tilt,z-b]
 const p=[x-a,y+.073,z+b],q=[x+a,y+.073,z+b]
 g.quad(u,v,q,p,0xffe5ac,19)
 level(g,134,()=>{
    g.box(x,y+.056,z-b-.017,w+.026,.027+tilt,.027,rim,0,IRON)
    g.box(x,y+.057,z+b+.013,w+.022,.038,.031,rim,0,IRON)
    for(let s of BOTH)g.box(x+s*(a+.009),y+.038,z,.025,.036+tilt,.117,gunmetal,0,IRON)
 })
}
// A milk-glass globe with the top partly under a weather cap. The foot
// sits in a worn oval of stone at the end of each low wall. Both lights
// are combined with the gate pass and share the street's lighting grid.
function standard(ctx,g,x,z,west){
 const h=4.553
 const body=west?0x3e413c:0x3f4846,trim=0x947443,shadow=0x555044
 g.frame(x,z,0,()=>{
    turn(g,0,.086,0,[[0,.269],[.126,.258],[.147,.197],[.214,.162],[.598,.139],
      [.79,.091],[h-.526,.065],[h-.418,.128],[h-.317,.174]],9,body,IRON)
    turn(g,0,h,0,[[0,.029],[.127,.225],[.209,.245],[.265,.147],[.314,.032]],12,body,IRON)
    // Frosted glass carries the warm light to the upper and lower edges.
    // A sliver of clear glass around its waist catches the strongest glow.
    const globe=west?0xffebbe:0xfff5e2
    turn(g,0,h,0,[[-.249,.119],[-.218,.164],[-.121,.229],[0,.257],
       [.109,.236],[.173,.183]],14,globe,4)
    turn(g,0,h,0,[[-.031,.254],[-.009,.258]],14,globe,6)
    level(g,112,()=>turn(g,0,h,0,[[-.188,.187],[-.165,.211],[-.142,.218]],14,trim,IRON))
    // Cast foot, anchored to an oval kerbstone. Leave the corners of the
    // foot clear for the four old bolts and the little inspection cover.
    level(g,-112,()=>g.cyl(0,.078,0,.324,.354,.116,0x756e60,9,STONE))
    level(g,112,()=>{
       turn(g,0,.063,0,[[0,.384,0x584f49],[.064,.381,0x827769],[.097,.367,0x8d806f,true],
          [.12,.333,0xab9d87],[.12,.312,0x9f9482],[.123,.247,0x5e5649]],13,0x94897d,STONE,.938,.17)
       turn(g,0,h,0,[[.127,.259,shadow],[.159,.257],[.169,.211],[.216,.168],
          [.241,.163],[.283,.084],[.288,.066],[.356,.029]],13,body,IRON)
       turn(g,0,h,0,[[-.497,.106],[-.429,.091],[-.385,.125],[-.364,.129,trim],
          [-.352,.112,shadow],[-.289,.133],[-.235,.181],[-.204,.18,trim]],12,body,IRON)
       turn(g,0,.131,0,[[0,.268,shadow],[.089,.276],[.177,.251],[.19,.225,trim],
          [.236,.217],[.289,.179],[.341,.171],[.59,.169],[.613,.178,trim],
          [.657,.182],[.678,.146],[.732,.124],[.804,.089]],12,body,IRON)
       for(let i=0;i<8;i++){
          const a=i*TAU/8,b=sin(a),c=cos(a)
          g.beam([.172*b,.486,.172*c],[.161*b,.678,.161*c],.016,shadow,4,IRON)
       }
       for(let i=0;i<4;i++){
          const a=i*Q+.741,X=.289*cos(a),Z=.289*sin(a)
          g.cyl(X,.178,Z,.039,.044,.017,0x5b554d,7,IRON)
          g.cyl(X,.192,Z,.028,.033,.037,0x887453,6,IRON)
          g.cyl(X,.223,Z,.021,.021,.014,0x464439,6,IRON)
       }
       g.frame(0,0,west?-.304:.516,()=>{
          block(g,0,.402,.157,.123,.235,.031,0x353833,.008,IRON)
          block(g,0,.414,.172,.104,.212,.019,0x575444,.007,IRON)
          g.box(0,.587,.188,.037,.013,.012,0x837358,0,IRON)
          for(let j=0;j<3;j++)g.box(0,.438+j*.027,.187,.072,.011,.008,0x383633,0,IRON)
       })
    })
    lamp(ctx,g,0,h,0,west?1.119:1.133,west?0:1)
 })
}
function illumination(ctx,g){
 for(let d of BOTH){
    const west=d<0,x=2.547*d
    // Warm wall washers sit at ground level. Two narrower lights are
    // let into the top of the plinth, close to the bases of the shafts.
    fitting(g,x+.034,2.05,1.478,.436,.017)
    lamp(ctx,g,x-(west?.189:.079),2.347,2.201,west?.611:.352,west?0:1)
    standard(ctx,g,west?-10.128:10.842,west?6.519:5.846,west)
 }
 // The little window under the crown borrows a narrow line of light from
 // its own cornice. Keep a band of cool shade along the main entablature.
 level(g,126,()=>{
    g.box(0,6.562,.761,1.687,.054,.149,bronze,0,IRON)
    g.box(0,6.541,.817,1.736,.052,.041,iron,0,IRON)
    g.box(0,6.549,.744,1.346,.022,.078,0xffedd0,0,19)
 })
 lamp(ctx,g,-.162,6.603,1.716,.346,1)
 // A broad cool fill comes over the back of the parapet. At this
 // elevation its range ends above the paving and all five urns.
 lamp(ctx,g,-2.682,14.61,-6.433,1.367,1)
 // Softer bounce returned by the sandstone reveal. Keep it behind the
 // aperture so it catches the chain and the paving beyond, not the roses.
 lamp(ctx,g,-.812,3.472,-1.872,.363)
 // Warm the underside of the arch and break the shadow of the chain with
 // one low side lamp, set into the east return under the springing.
 g.frame(1.34,-.193,Q,()=>{
    g.box(0,.516,0,.318,.298,.147,bronze,0,IRON)
    g.box(0,.553,.069,.253,.191,.046,0xffe0a2,0,19)
    g.box(0,.744,.036,.357,.066,.236,iron,0,IRON)
    g.box(0,.623,.101,.272,.026,.031,bronze,0,IRON)
    lamp(ctx,g,0,1.149,.767,.633)
 })
}
export function square(ctx,nursery){
 const g=shop(ctx)
 paved(ctx,g)
 yellowBox(ctx)
 posts(g)
 bed(ctx,g,nursery)

 illumination(ctx,g)
 for(let d of BOTH){
    for(let j=0;j<6;j++){
       const u=d*(.714+g.rand()*4.969)
       nursery.at('cast',u,.155,fore(u)+g.rand()*.619,1.067+g.rand()*.431,.4*g.rand())
       nursery.at('cast',d*(5.4+g.rand()*.792),.155,-1.831+g.rand()*5.87,.759+g.rand()*.587,g.rand()*TAU)
    }
 }

 g.emit()
}
