// The bend opposite the west gate. The two sides of Qinghua West Road
// belong to different neighbourhoods and have quite different roof lines.
import {
  k,PI,BOTH,row,max,round,box,slab,skin,top,post,bead,area,ring,roof,skylight,
  middle,M,stone,iron,tin,ink,cream,bone,glass,slate,grit,glazing,doorleaf,terrace,paving
} from './cityCraftKit.js'
import {ribbon} from './cityCraftGreen.js'

const base=7.564,upper=17.9,limewood=0x897359

// Two elevations of spaced vertical screens. The fins extend past the
// intermediate transoms and disappear into the continuous top flashing.
function blades(g,w,y,h,n,d=.381){
  const count=max(2,round(w/1.577)),p=w/count
  g.facade(0,y,0,w,h,n,count,iron,0,glazing)
  for(let i=1;i<n;i++){
    const v=y+h*i/n
    skin(g,0,v-.21,.082,w,.417,tin,k.metal)
    middle(g,()=>top(g,0,v+.207,.067,w,.197,cream,k.metal))
  }
  row(count,p,(u,i)=>{
    const z=d+(i%3===1?.095:0)
    skin(g,u,y,z,.151,h,cream,k.metal)
    for(const s of BOTH){
      const x=u+s*.0755
      g.quad([x,y,0],[x,y,z],[x,y+h,z],[x,y+h,0],s>0?tin:stone,k.metal)
    }
    M(g,()=>row(n,h/n,t=>skin(g,u,y+h*.5+t-.097,z+.014,.158,.179,slate,k.metal)))
  })
  bead(g,0,y+h-.196,d*.434,w+.264,.233,d+.318,cream,k.metal)
}

// The tapered entry cuts into the northeast corner. Construct the curved
// return as well as the face, keeping the glazed lobby four metres behind.
function portal(g,w){
  const a=-w/2,b=w/2,depth=4.04
  const lip=[[a,.055],[-1.63,.055],[1.81,4.598],[2.257,5.098],[2.891,5.487],
     [3.49,5.641],[4.27,5.696],[b,5.696]]
  for(let j=1;j<lip.length;j++){
    const [x,y]=lip[j-1],[X,Y]=lip[j]
    g.quad([x,y,0],[X,Y,0],[X,base,0],[x,base,0],bone,k.wall)
    if(j>1)g.quad([x,y,-depth],[X,Y,-depth],[X,Y,0],[x,y,0],stone,k.stone)
  }
  const left=-2.321
  for(const u of [left,b])g.quad([u,.05,0],[u,.05,-depth],[u,base,-depth],[u,base,0],cream,k.stone)
  g.frame((b+left)*.5,-depth,0,()=>{
    g.facade(0,.056,0,b-left,5.921,2,11,iron,0,glazing)
    skin(g,0,5.97,0,b-left,base-5.97,stone)
    doorleaf(g,1.92,.024,6.419,3.145,.377)
    terrace(g,1.92,-.062,8.729,.379,3.712,false)
  })
  // Alternating wide and narrow vertical joints continue over the rake.
  M(g,()=>{
    row(9,(w*.5-3.28)/9,u=>skin(g,u-w*.25-1.63,.117,.028,.035,base-.117,stone))
    row(3,base/4,v=>skin(g,(a-2)*.5,v+base*.5,.031,b-2,.033,stone))
    row(10,(b-.533)/10,u=>skin(g,u+b*.5,5.763,.029,.037,base-5.764,stone))
  })
  paving(g,6.91,2.662,20.5,13.3,.14,stone,0,1.813)
  // Bend towards the surveyed cycleway at (-1030, 360.9), stopping at
  // its south kerb. Leave the lane by the canal at its original level.
  ribbon(g,[[7.51,8.76],[8.805,14.49],[9.23,19.46],[10.41,23.52],[12.86,28.04]],6.848,.144,cream)
  slab(g,-8.611,.035,1.415,11.933,.383,2.562,stone)
  top(g,-8.611,.438,1.415,11.562,2.189,grit,k.grass)
  row(8,1.388,x=>g.cyl(x-8.611,.441,1.368,.739,.578,.747,slate,7,k.leaf))
  middle(g,()=>row(5,2.18,u=>{
    const x=7.881+u
    g.cyl(x,.141,8.49,.141,.114,.694,iron,7,k.metal)
    g.cyl(x,.824,8.49,.117,.115,.127,cream,7,k.metal)
  }))
}

function plinth(g,w,i){
  if(i===8){portal(g,w);return}
  if(w<10.35||i===9){
    skin(g,0,.043,0,w,base-.043,cream)
    if(w>5)row(max(2,round(w/2.197)),2.022,x=>skin(g,x,2.29,.031,.431,4.932,iron,k.dark))
  }else{
    const n=max(4,round(w/2.321))
    g.facade(0,.049,0,w,base-.049,2,n,stone,0,{style:'ribbon',ww:.959,wh:.717,trim:cream,glass})
    row(n,w/n,(u,j)=>{
      if(j%5===3)post(g,u,.06,.211,.519,base-.06,.603,cream)
      else if(i===7||i===0)post(g,u,3.258,.111,.181,base-3.258,.364,stone,k.metal)
    })
    bead(g,0,3.37,.125,w+.161,.483,.487,cream)
  }
  bead(g,0,.066,.082,w+.056,.372,.276,grit)
  bead(g,0,base-.37,.131,w+.111,.429,.556,cream)
}

export function corner(ctx,g,b){
  const [foot,well]=b.rings
  ring(g,foot,(w,i)=>plinth(g,w,i))
  // A long low return by the hotel, then three glazed floors set in from
  // the street. A single lantern caps the old 20 m atrium at level five.
  const block=[[-12.79,-34.775],[-12.79,20.74],[22.39,20.74],[22.39,-12.625],
    [19.53,-16.916],[-3.68,-34.775]]
  const flank=[[-27.81,-36.555],[-27.81,21.893],[-41.25,22.549],[-41.527,36.931],
    [40.534,36.931],[41.272,18.368],[32.53,17.994],[31.83,3.392],
    [24.191,-11.728],[24.191,22.42],[-14.343,22.42],[-14.343,-36.555]]
  const step=10.944
  roof(g,foot,base,stone,[block,flank])
  ring(g,flank,(w,i)=>{
    if(w>7.3&&i!==9&&i!==10)blades(g,w,base,step-base,1,.296)
    else skin(g,0,base,0,w,step-base,tin,k.metal)
  })
  roof(g,flank,step,grit)
  ring(g,flank,w=>bead(g,0,step-.03,-.11,w+.128,.338,.358,cream,k.metal))
  ring(g,block,w=>blades(g,w,base,upper-base,3))
  roof(g,block,upper,stone,[well])
  ring(g,block,w=>bead(g,0,upper-.039,-.117,w+.179,.321,.319,cream,k.metal))
  // The survey retained a hole left by the earlier, lower glass roof.
  // The replacement sits on a kerb that covers all four skew corners.
  skylight(g,5.213,upper-.059,4.82,19.58,23.981,.722,.015,glass,{n:13,lift:.306,panes:5})
  row(12,19.58/13,x=>{
    const a=[5.213+x,upper+1.042,4.82]
    for(const s of BOTH)g.beam(a,[5.213+x-s*.179,upper+.321,4.82+s*11.93],.084,cream,4,k.metal)
  })
  for(const [x,z,w,d] of [[-35.2,29.861,6.981,11.304],[-20.6,30.313,12.74,9.45],
     [18.19,30.726,10.32,9.88],[-20.62,-23.411,7.51,13.99]]){
    slab(g,x,step,z,w,1.376,d,tin,k.metal)
    top(g,x,step+1.393,z,w-.552,d-.478,slate,k.metal)
    row(4,d/5,v=>top(g,x,step+1.413,z+v,w-.297,.181,cream,k.metal))
  }
  for(const x of [-8.52,-2.63,3.277]){
    slab(g,x,upper,-18.36,4.56,.593,5.812,grit,k.metal)
    row(2,2.772,z=>{
      g.cyl(x,upper+.591,z-18.36,1.188,1.281,.761,tin,10,k.metal)
      g.cyl(x,upper+1.344,z-18.36,.912,.907,.096,iron,10,k.metal)
    })
  }
}

// South of the car park the two unlabelled roofs adjoin the low buildings
// already in the original kit. Their short shadows rule out a tower here.
export function arcade(ctx,g,{w,d}){
  const h=4.897
  ring(g,area(0,0,w,d),(width,i)=>{
    const n=round(width/4.383),p=width/n
    g.facade(0,.134,0,width,h-.134,1,n*2,stone,0,{style:'grid',ww:.831,wh:.722,glass,trim:iron})
    row(n,p,x=>{
      post(g,x-p*.5+.181,.143,.193,.365,h-.132,.603,stone,k.stone)
      middle(g,()=>skin(g,x,3.884,.146,p-.489,.687,limewood,k.wood))
    })
    bead(g,0,.094,.116,width,.487,.464,grit)
    bead(g,0,h-.358,.258,width+.382,.376,.736,slate,k.metal)
    if(i===0){
      doorleaf(g,0,.35,6.81,3.197,.325)
      terrace(g,0,.263,11.023,.324,1.337,false)
      box(g,0,3.841,1.812,11.625,.364,3.675,grit,k.metal)
      top(g,0,4.23,1.792,11.272,3.411,stone,k.metal)
      for(const s of BOTH)post(g,s*4.75,.14,3.364,.289,3.71,.293,stone)
      paving(g,0,1.82,width+.45,3.781,.139,stone,0,1.856)
    }
  })
  const W=w+1.067,D=d+1.748,peak=2.98
  g.roof(0,h,0,W,peak,D,slate,'gable',0,'tile')
  for(const s of BOTH)bead(g,0,h-.179,s*D*.5,W+.281,.233,.356,grit,k.wood)
  bead(g,0,h+peak-.114,0,W+.504,.289,.389,stone,k.stone)
  middle(g,()=>row(16,W/16,x=>{
    for(const s of BOTH)g.beam([x,h+peak+.025,0],[x,h+.03,D*s*.5],.067,tin,4,k.metal)
  }))
}

// Small parked silhouettes give scale to the broad paved strip behind
// the two roofs. Folded windows keep their sloped profile from above.
function vehicle(g,estate){
  const h=estate?1.726:1.491,z=estate?-1.819:-1.58,t=estate?-1.603:-.941
  const colour=g.rand()<.463?stone:g.rand()<.627?slate:cream
  top(g,0,.096,0,1.718,4.193,iron,k.road)
  slab(g,0,.207,0,1.781,.652,4.381,colour,k.metal)
  top(g,0,h,(t+.692)*.5,1.431,.692-t,colour,k.metal)
  for(const s of BOTH){
    g.quad([s*.872,.853,z],[s*.872,.853,1.427],[s*.716,h,.692],[s*.716,h,t],glass,k.dark)
    const v=s<0?z:1.427,u=s<0?t:.692
    g.quad([-.872,.853,v],[.872,.853,v],[.716,h,u],[-.716,h,u],ink,k.dark)
  }
  M(g,()=>{
    for(const s of BOTH){
      slab(g,0,.047,s*1.369,1.796,.473,.56,iron,k.metal)
      skin(g,s*.532,.459,2.207,.429,.174,cream,k.metal)
      skin(g,s*.54,.469,-2.207,.432,.172,grit,k.metal)
      g.beam([s*.88,.846,.017],[s*.714,h,.017],.054,colour,4,k.metal)
    }
    skin(g,0,.328,2.207,.654,.183,iron,k.metal)
    if(estate)top(g,0,h+.023,-.371,1.07,.912,glass,k.dark)
  })
}
function parking(g){
  // A four-metre gap between both runs is the pedestrian approach.
  const p=2.842
  for(const [z,n,back] of [[-23.72,12,1],[-38.823,13,-1],[-44.971,13,1],[-60.17,11,-1]]){
    for(const s of BOTH){
      const centre=21.68+s*(n*p*.5+2.219)
      top(g,centre,.076,z,n*p,5.448,grit,k.road)
      top(g,centre,.09,z+back*2.613,n*p,.097,cream,k.paint)
      row(n+1,p,u=>top(g,centre+u,.092,z,.098,5.433,cream,k.paint))
      row(n,p,u=>{
        if(g.rand()>.374)return
        const x=centre+u+(g.rand()-.5)*.229
        g.frame(x,z+(g.rand()-.5)*.36,(g.rand()<.631?0:PI)+(g.rand()-.5)*.108,()=>vehicle(g,g.rand()<.34))
      })
    }
  }
  for(const z of [-31.324,-52.446]){
    row(6,1.095,v=>top(g,21.68,.086,z+v,3.626,.489,cream,k.paint))
  }
  for(const s of BOTH){
    const x=21.68+s*2.15
    for(const [z,d] of [[-23.72,6.575],[-41.897,12.284],[-60.17,6.575]]){
      slab(g,x,.046,z,.292,.158,d,stone)
    }
    for(const z of [-26.326,-57.544]){
      slab(g,x,.052,z,.518,.411,.518,grit)
      post(g,x,.432,z,.116,5.387,.116,iron,k.metal)
      slab(g,x,5.733,z,1.792,.19,.467,iron,k.metal)
    }
  }
}

export function returnWing(ctx,g,{w,d}){
  const h=7.82,loop=area(0,0,w,d)
  ring(g,loop,(width,i)=>{
    const n=round(width/3.412)
    g.facade(0,.127,0,width,h-.127,2,n,stone,0,{ww:.682,wh:.62,glass,trim:cream})
    row(n-1,width/n,u=>post(g,u,.129,.089,.228,h-.129,.218,cream))
    bead(g,0,.123,.096,width+.16,.623,.337,grit)
    bead(g,0,3.93,.091,width+.317,.212,.443,cream)
    bead(g,0,h-.119,.081,width+.319,.312,.474,tin)
    if(i===2){
      doorleaf(g,2.162,.145,4.744,2.81,.243)
      terrace(g,2.162,.106,6.132,.243,1.161,false)
      box(g,2.162,3.219,1.023,6.199,.227,2.131,slate,k.metal)
    }
  })
  roof(g,loop,h,stone)
  top(g,-6.517,h+.026,0,11.582,d-.57,cream,k.metal)
  middle(g,()=>row(12,w/12,x=>top(g,x,h+.047,0,.076,d-.446,tin,k.metal)))
  parking(g)
}
