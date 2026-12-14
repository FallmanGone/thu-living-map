// Observatory. Eight masonry facets below a round neck, a circular
// iron gallery and the retractable cover on a separately seamed shell.
import {
 Q,PI,BOTH,TAU,cos,sin,hypot,list,row,vary,tint,level,turn,wall,box,B,F,pane,face,rect,opening,arch,orb,
 reveal,plumbing,trim,lamp,studs,band,bead,plaque,segment,flights,vertex,indices,
 STONE,IRON,WOOD,DARK,steel
} from './schoolCraft.js'
import {edge,paved,pathStones,bench} from './schoolBeds.js'

const ivory=0xede4d0,cream=0xf8f1dc,sand=0xd1c6b2,limestone=0xe3dac7,
      slate=0x7a7d78,grey=0xbfb6a5,brass=0xc5934f,bronze=0x594336,
      silver=0xa8b7bc,pewter=0x7b8f98,light=0xcdd6d5,edgeInk=0x53636b
const bevel=PI/8,side=Q/2
const oct=(r)=>list(8,j=>[r*sin(side*j-bevel)/cos(bevel),r*cos(side*j-bevel)/cos(bevel)])

function base(ctx,g){
 // Lower door set into the retaining wall. The flanking steps climb to
 // a higher walk past the first tier of windows.
 g.slab([oct(4.76)],.011,.531,grey,STONE)
 g.slab([oct(4.61)],.525,2.947,limestone,STONE)
 g.slab([oct(4.76)],3.45,.166,sand,STONE)
 const shape=opening(0,.224,1.236,2.364,.615,12)
 const run=5.729
 for(const s of BOTH){
   g.frame(s*4.76,3.583,s*.77,()=>{
     level(g,184,()=>flights(g,0,.042,1.31,.155,1.876,10,3.116,grey,.201))
     level(g,-184,()=>box(g,0,.08,1.463,1.52,1.12,2.852,grey))
     B(g,0,.079,-.321,1.714,1.792,.777,grey,.023)
   })
   g.frame(s*5.045,2.952,0,()=>{
     level(g,184,()=>flights(g,0,-3.277,1.274,1.84,3.489,10,3.242,sand,.186))
     level(g,-184,()=>box(g,0,1.801,-1.634,1.603,1.174,3.217,sand))
     box(g,0,.021,-1.423,1.636,1.856,3.937,grey)
     box(g,0,.137,-3.959,1.625,3.338,1.439,sand)
     B(g,0,3.461,-3.932,1.679,.143,1.451,limestone,.026)
     B(g,0,3.591,-4.555,1.621,.767,.181,limestone,.04)
     B(g,s*.735,3.603,-3.923,.192,.813,1.489,ivory,.042)
     F(g,0,.462,-2.029,.897,1.887,slate,DARK)
   })
   B(g,s*1.85,.143,run-.931,.482,3.508,1.85,limestone,.041)
 }
 g.frame(0,run,0,()=>{
    face(g,rect(0,.13,4.014,3.581),[shape],0,limestone,STONE)
    reveal(g,shape,0,.317,grey,STONE)
    face(g,shape,[],-.292,0x44393a,WOOD)
    arch(g,0,1.973,.047,.62,.599,.148,.127,ivory,STONE,13)
    B(g,0,3.684,-.724,4.097,.146,1.653,ivory,.028)
    for(const s of BOTH)bead(g,s*.697,.196,.047,.152,1.782,.099,ivory)
    B(g,0,.129,.016,1.582,.092,.832,sand,.024)
    trim(g,0,2.814,.04,1.721,.713,.129,sand,.077)
    plaque(g,'天文台',0,3.157,.064,1.41,.486,0xd19731)
    B(g,1.284,2.017,.048,.829,.697,.114,0xc7a264,.029,27)
    level(g,105,()=>{
      g.sign('清华大学',1.286,2.24,.114,.723,.168,bronze)
      for(const v of [.864,1.81])for(const s of BOTH)F(g,1.393*s,v,.009,1.227,.018,grey,STONE)
      for(const v of [2.689,3.572])F(g,0,v,.009,4.02,.018,grey,STONE)
      F(g,0,1.733,-.257,.525,.199,steel,IRON)
      g.sign('清华大学',0,1.826,-.244,.448,.093,sand)
      orb(g,.454,1.142,-.232,.067,brass,IRON)
    })
    for(const s of BOTH){
       B(g,s*1.742,.115,.756,.437,.799,1.599,grey,.034)
       B(g,s*1.742,.904,.744,.484,.116,1.619,sand,.027)
    }
    lamp(ctx,g,0,3.942,.492,.416)
    B(g,0,3.826,-.209,.291,.137,.326,steel,.031,IRON)
    F(g,0,3.829,-.041,.228,.104,0xffe5ae,19)
    g.threshold(0,.25,1.24,.96,0,2.36)
 })
}
function balcony(g){
 const y=16.091,r=1.184
 // Bell corbel, slab and a half-round railing. The inner half of each
 // piece disappears into the deep spandrel behind the French window.
 turn(g,0,y,0,[[-.917,.061],[-.841,.253],[-.766,.335],[-.677,.307],[-.583,.363],
   [-.429,.623],[-.291,.955],[-.269,1.131],[-.21,1.201],[-.148,1.205]],20,sand,STONE,.843)
 g.cyl(0,y-.172,0,1.247,1.251,.158,ivory,24,STONE)
 level(g,267,()=>{
   for(const v of [.092,1.029,.767]){
     for(let i=0;i<14;i++){
       const p=j=>[r*cos(PI*j/14),y+v,r*sin(PI*j/14)]
       segment(g,p(i),p(i+1),v>1?.064:.036,bronze)
     }
   }
   for(let i=0;i<19;i++){
     const a=i*PI/18,x=r*cos(a),z=r*sin(a)
     box(g,x,y-.032,z,.033,1.052,.039,bronze,IRON)
     if(i%3===0)level(g,84,()=>orb(g,x,y+.784,z,.069,brass,IRON,6))
   }
 })
}
function shaft(g){
 const R=4.628,T=R*Math.tan(bevel),finish=21.58
 g.slab([oct(4.775)],3.591,.563,sand,STONE)
 g.slab([oct(4.892)],4.091,.252,ivory,STONE)
 g.slab([oct(4.715)],4.339,.154,cream,STONE)
 for(let j=0;j<8;j++)g.frame(0,0,j*side,()=>{
   const open=j%2===0
   g.frame(0,R,0,()=>{
     const bays=[]
     if(open)for(const [y,h] of [[6.472,2.761],[11.746,2.824],[16.061,2.84]]){
        const o={high:.748,wood:0x6c635a,t:.07,sill:y<16,bars:1,extra:true,dim:.64}
        bays.push([0,y,1.261,h,o])
        if(y<16){
          level(g,184,()=>{
            trim(g,0,y-1.76,.031,1.413,1.256,.107,ivory,.102)
            F(g,0,y-1.63,.011,1.191,.991,0xe5d9c4,STONE)
            bead(g,0,y-.389,.092,1.437,.114,.092,sand)
            studs(g,0,y-.311,.116,1.337,.133,.07,.135,.149,cream)
          })
        }
     }
     wall(g,T*2,4.47,finish-4.469,open?limestone:ivory,bays,[],{kind:STONE,depth:.212})
     if(open){
        for(const s of BOTH){
          bead(g,s*1.253,4.441,.192,.99,15.796,.218,ivory)
          level(g,146,()=>bead(g,s*.81,4.473,.127,.073,15.858,.177,cream))
        }
        balcony(g)
     }
     if(j===2||j===6)plumbing(g,-1.134,3.751,.257,17.733,0x807968)
     // Subtle joints on the ashlar piers and the blank diagonal faces.
     level(g,105,()=>{
       row(16,.952,u=>{
         if(open)for(const s of BOTH)F(g,s*1.251,12.04+u,.202,.876,.022,sand,STONE)
         else F(g,0,12.04+u,.007,3.47,.018,0xddd3be,STONE)
       })
     })
     band(g,0,.008,2*T+.053,[[19.58,0],[19.667,.111,sand],[19.788,.113],[19.827,.018],
       [20.038,.012],[20.123,.214,limestone],[20.407,.228],[20.471,.049]],ivory,STONE,.11)
     if(open)trim(g,0,20.718,.05,1.347,.651,.131,limestone,.089)
   })
   g.frame(0,0,bevel,()=>{
     const z=R/cos(bevel)
     // Small bevelled uprights are proud of the brass band, with a
     // top shaped like a truncated mitre.
     box(g,0,4.283,z-.104,.881,17.327,.706,ivory)
     B(g,0,4.178,z-.016,1.007,.336,.779,cream,.043)
     B(g,0,19.558,z-.023,.973,.22,.861,limestone,.029)
     B(g,0,20.073,z-.048,.967,.386,.841,cream,.043)
     B(g,0,21.585,z-.113,.907,.187,.811,cream,.044)
     B(g,0,21.737,z-.159,.708,.174,.672,limestone,.034)
     level(g,105,()=>{
       for(const s of BOTH)bead(g,s*.373,4.503,z+.264,.061,15.079,.071,cream)
     })
   })
 })
 g.slab([oct(4.651)],21.572,.115,sand)
 g.slab([oct(4.71)],21.674,.081,cream)
}
function drum(g){
 const n=24,r=3.891,t=2*r*Math.tan(PI/n)
 for(let i=0;i<n;i++)g.frame(0,0,i*TAU/n,()=>{
   const x=i%6
   if(x===1||x===5)F(g,x===1?.132:-.132,21.62,r,t-.256,2.222,ivory,STONE)
   else if(x)F(g,0,21.621,r,t+.025,2.202,ivory,STONE)
   else{
      box(g,0,21.713,r-.114,1.73,1.918,.198,limestone)
      pane(g,0,21.796,r+.011,1.341,1.489,{bars:1,high:0,wood:slate,k:DARK})
      trim(g,0,21.707,r+.084,1.533,1.683,.193,cream,.103)
   }
 })
 turn(g,0,23.361,0,[[0,3.89],[.143,3.942],[.245,4.388],[.409,4.913],
   [.448,5.008],[.551,5.026],[.629,4.935],[.651,4.006]],48,limestone,STONE)
 const nRail=36
 for(let i=0;i<nRail;i++)g.frame(0,0,i*TAU/nRail,()=>{
    const z=4.794
    box(g,0,23.968,z,.049,.984,.053,edgeInk,IRON)
    const next=(j,y)=>[sin(j*TAU/nRail)*z,y,cos(j*TAU/nRail)*z]
    segment(g,next(0,24.948),next(1,24.948),.067,steel)
    level(g,184,()=>{
      segment(g,next(0,24.183),next(1,24.183),.042,pewter)
      for(const j of [1/3,2/3]){
         const [x,y,d]=next(j,24.163)
         box(g,x,y,d,.028,.806,.031,edgeInk,IRON)
      }
    })
 })
}
function shell(g){
 const r=4.103,y=25.39,n=44,bands=12,dh=Q/bands
 turn(g,0,23.938,0,[[0,3.957],[.103,4.024],[.145,4.073],[.607,4.078],
    [1.356,4.133],[1.468,4.103]],44,slate,IRON)
 const b=g.buf.get('solid',g.useDetail)
 for(let j=0;j<n;j++)g.frame(0,0,TAU*j/n,()=>{
    const col=vary(g,silver,.064)
    const u=TAU/n
    let base=b.pos.length/3
    const point=(a,t,R,shift,c)=>{
       const X=sin(a),Z=cos(a),v=sin(t),k=cos(t)
       vertex(g,b,X*R*k,y+R*v,Z*R*k,X*k+Z*shift,v,Z*k-X*shift,c,IRON)
    }
    // A thin raised rib and a wide blue-silver plate. The facing in
    // each bay is shaded a little differently, like bent sheet metal.
    for(let k=0;k<=bands;k++){
       const v=k*dh
       point(0,v,r,0,col)
       point(u,v,r,0,col)
       if(k){const a=base+(k-1)*2;indices(b.idx,a,a+1,a+3,a+2)}
    }
    const x=r*sin(u),z=r*cos(u)
    g.quad([0,24.079,r],[x,24.079,z],[x,y,z],[0,y,r],tint(col,.926),IRON)
    level(g,184,()=>{
       const b=g.buf.get('solid',g.useDetail),start=b.pos.length/3
       const h=Q/10
       for(let k=0;k<=10;k++){
          const v=k*h
          for(let i=-1;i<=1;i++){
             const a=i*.013,p=i===0?r+.046:r-.004
             vertex(g,b,sin(a)*p*cos(v),y+p*sin(v),cos(a)*p*cos(v),i*.81,sin(v),cos(v),i?pewter:light,IRON)
          }
          if(k){const a=start+3*(k-1);indices(b.idx,a,a+1,a+4,a+3);indices(b.idx,a+1,a+2,a+5,a+4)}
       }
       bead(g,0,24.11,r+.036,.055,1.291,.066,pewter,IRON)
    })
 })
 turn(g,0,24.032,0,[[0,3.912],[.022,4.165],[.126,4.165],[.197,4.076]],48,edgeInk,IRON)
 // Continuous arc, including the end lips, sliding shoe and panel joints.
 g.frame(0,0,.918,()=>{
   const p=(x,t,p)=>[x,y+p*sin(t),p*cos(t)]
   for(let j=0;j<28;j++){
      const a=j*PI/28,d=(j+1)*PI/28
      const face=(x,z,X,Z,c)=>g.quad(p(x,a,z),p(X,a,Z),p(X,d,Z),p(x,d,z),c,IRON)
      face(-1.009,4.48,1.009,4.48,vary(g,light,.042))
      for(const s of BOTH){
         face(s*1.009,4.48,s*1.009,3.887,edgeInk)
         face(s*1.015,4.129,s*1.187,4.066,pewter)
         face(s*1.187,4.066,s*1.187,3.868,edgeInk)
         level(g,146,()=>face(s*.908,4.491,s*.964,4.492,silver))
      }
      if(j%3===0)level(g,105,()=>segment(g,p(-.997,a,4.483),p(.997,a,4.483),.023,pewter))
   }
   for(const s of BOTH)box(g,0,y-.047,s*4.142,2.064,.063,.679,edgeInk,IRON)
 })
}
function clearing(ctx,g,bed){
 // Follow the surveyed eight-sided loop. It is rotated half a bay from
 // the masonry, keeping a walkable strip at each corner.
 const ring=(r,j)=>[-.31+r*sin(side*j),r*cos(side*j)]
 for(let j=0;j<8;j++){
   const A=ring(8.083,j),B=ring(8.083,j+1),C=ring(4.358,j+1),D=ring(4.358,j)
   paved(g,[D,A,B,C],.137,0xb0a38d,true)
   const a=j%4===0?.206:0,b=j%4===3?.794:1
   const mix=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t]
   edge(g,mix(a),mix(b),.196,.168,grey)
   bed.bank(g,mix(a),mix(b),.161,-.186,0,.842)
 }
 for(const s of BOTH){
   const a=s>0?0:PI
   g.frame(-.31,s*7.499,a,()=>{
      pathStones(g,0,1.89,2.086,3.891,.178,0xbaa98d,true)
      for(const m of BOTH)edge(g,[m*1.046,.171],[m*1.047,3.84],.162,.169,grey)
   })
 }
 const {x,z,c,s}=g
 const point=(X,Z)=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s]
 ctx.skipLamp.push((u,v)=>hypot(u-x,v-z)<13.51)
 ctx.skipGrass.push((u,v,r=.23)=>{
   if(hypot(u-x,v-z)<8.35+r)return true
   const [X,Z]=point(u,v)
   return hypot(X+6.438,Z+6.193)<1.696+r||hypot(X-5.739,Z+6.827)<1.728+r
 })
 ctx.skipTree.push((u,v,r)=>{
   const [X,Z]=point(u,v)
   return hypot(X,Z)<11.77+r*.55||Z>0&&Z<25&&Math.abs(X+Z*.33)<.84*r+3.41||
     Z>5&&Z<25&&Math.abs(X-Z*.47)<.84*r+2.91
 })
 bed.post(g,1.581,7.949,0,1,.11,.613)
 bed.post(g,-2.074,-7.901,0,.929,.11,.527)
 for(const [name,X,Z,h,t] of [
   ['cedar',-10.8,-3.7,16.72,1],['cypress',-8.3,-7.44,9.34,0],['scholar',-5.68,-10.6,12.23,1],
   ['plane',5.97,-13.17,18.26,0],['cypress',8.7,-4.27,10.39,0],['cedar',12.171,1.51,14.46,1],
   ['ginkgo',9.872,8.443,12.714,1],['apple',5.91,8.39,3.84,0],
   ['apple',-6.882,6.34,3.414,1],['ginkgo',-11.26,4.84,9.63,0],['cypress',-15.05,11.473,11.56,1],
   ['cedar',15.71,16.7,14.319,0],['plane',-18.43,9.744,19.432,0]
 ])bed.tree(g,name,X,Z,h,g.rand()*TAU,t)
 for(const [a,r,w,col] of [[.51,8.694,4.1,1],[1.53,8.603,6.82,0],[2.071,8.943,2.81,0],[3.478,9.284,2.938,2],[4.89,9.124,3.66,0],[5.691,8.563,5.088,3]]){
    g.frame(sin(a)*r,cos(a)*r,PI-a,()=>{
       bed.flowering(g,0,.051,w,1.5,.071,col,1.168)
       bed.hedge(g,'yew',w*.187,-.97,1.96,.29,.025)
       bed.stone(g,-w*.44,.164,2.021,.284,.012,col%3)
       bed.stone(g,-w*.387,.433,.984,1.67,.052,1)
       bed.trail(g,.325,.236,w*.936,.033,.054,'violet',1.472)
    })
 }
 for(const s of BOTH){
    g.frame(2.46*s,11.892,s*Q,()=>{
       bed.flowering(g,0,0,6.82,1.77,.057,s>0?3:0,1.057)
       bed.hedge(g,'box',.916,-.893,1.987,.34,.041)
       bed.hedge(g,'spiraea',-1.974,-1.433,1.514,2.713,.039)
       bed.stone(g,.08,.054,1.944,.25,.036,1)
    })
 }
 // Recess the bench and the parked cycles outside the 2 m ring path.
 // The small aprons follow the tangent at each northern corner.
 for(const [x,z,a,w,d] of [[-6.438,-6.193,-.772,2.647,1.79],[5.739,-6.827,.816,2.463,2.257]]){
    g.frame(x,z,a,()=>{
       pathStones(g,0,.046,w,d,.154,0xb9aa95,true)
       edge(g,[-w*.5,-d*.5],[w*.5,-d*.5],.177,.114,grey)
       for(const s of BOTH)edge(g,[s*w*.5,-d*.5],[s*w*.5,d*.234],.182,.116,grey)
    })
 }
 bench(g,-6.438,-6.193,-.772,.168,2.01)
 bed.park(g,5.739,-6.827,3,.816,.168,.647)
}
export function observatory(ctx,g,bed){
 base(ctx,g)
 shaft(g)
 drum(g)
 shell(g)
 clearing(ctx,g,bed)
}
