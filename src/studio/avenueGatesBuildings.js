// Shuangqing Road. Preserve the first survey in the north wing and the
// second survey's two semicircular shop ends. See research/avenueGates.md
// for the height estimate at 88 and the photographed curve at Ziguang.
import {
  k,Q,BOTH,row,round,max,slab,post,skin,top,bead,box,ring,roof,
  middle,M,L,stone,tin,cream,iron,slate,grit,glass,glazing,terrace,
  doorleaf,awning,fanbank
} from './cityCraftKit.js'

// Folded spandrels. Carry the horizontal shadow through every short
// chord, even at the coarsest distance. Only the seams are close detail.
function band(g,w,y,h,d,c){
  skin(g,0,y,d,w+.039,h,c,k.metal)
  top(g,0,y+h,d*.492,w+.09,d*1.054,c,k.metal)
  middle(g,()=>{
    skin(g,0,y-.081,d-.021,w+.042,.086,slate,k.metal)
    top(g,0,y-.075,d*.487,w+.068,d*1.034,iron,k.metal)
  })
}
function machine(g,x,y,z,w,d,h){
  slab(g,x,y,z,w,h,d,stone,k.metal)
  bead(g,x,y+h-.08,z,w+.31,.168,d+.31,cream,k.metal)
  top(g,x,y+h+.106,z,w-.426,d-.44,tin,k.roof)
  skin(g,x,y+.217,z+d*.5+.029,w-.398,h-.421,grit,k.metal)
  M(g,()=>row(5,(h-.4)/5,v=>skin(g,x,y+h*.5+v,z+d*.5+.057,w-.331,.061,stone,k.metal)))
}

// The mapped corner has three broad facets. Eight shorter elliptical
// chords meet the long west wall tangentially, keeping its southernmost
// point and the two straight returns at the east lobby.
export function ziguangOutline([A,B,C,,,F,G,H]){
  const arc=[]
  for(let i=1;i<=8;i++){
    const a=i*Q/8
    arc.push([C[0]+31.02*Math.sin(a),C[1]-27.91*(1-Math.cos(a))])
  }
  return [A,B,C,...arc,F,G,H]
}

function eastLobby(g,w){
  const depth=4.296
  doorleaf(g,0,.233,w-.311,3.792,.568,6)
  terrace(g,0,.191,w+1.038,.57,2.721,false)
  box(g,0,4.112,depth*.5,w+.64,.387,depth+.066,slate,k.metal)
  bead(g,0,4.481,depth*.5,w+.84,.078,depth+.247,cream,k.metal)
  for(const s of BOTH)post(g,s*(w*.5-.521),.487,depth-.693,.393,3.64,.415,stone)
  middle(g,()=>row(8,w/8,u=>top(g,u,4.583,depth*.5,w/8-.101,depth-.481,glass,k.glass)))
  L(g,()=>row(4,w/5,u=>g.beam([u,4.578,depth-.208],[u,5.987,-.021],.049,iron,5,k.metal)))
}

function ziguang(ctx,g,{rings,h}){
  const loop=ziguangOutline(rings[0]),lower=5.033,p=(h-lower)/8
  ring(g,loop,(w,i)=>{
    const curve=i>=2&&i<10,windowCount=max(2,round(w/1.755))
    const rear=i===1||i===0,frame=i>=12
    g.facade(0,.243,0,w,lower-.238,1,windowCount,iron,0,glazing)
    bead(g,0,.043,.081,w+.055,.536,.394,slate)
    const n=max(1,round(w/4.376))
    row(n,w/n,u=>post(g,u-w/(2*n)+.117,.423,.079,.241,lower-.432,.313,stone,k.metal))
    if(i===11)eastLobby(g,13.478)
    if(i===13){
      doorleaf(g,0,.252,7.872,3.581,.421)
      awning(g,0,3.993,.189,9.287,3.025)
      terrace(g,0,.141,9.884,.411,1.534,false)
    }
    if(i===0)doorleaf(g,5.61,.248,4.891,3.611,.196)
    if(i===1)doorleaf(g,21.16,.247,4.67,3.348,.186)
    g.facade(0,lower,0,w,h-lower,8,windowCount,tin,0,{...glazing,trim:tin})
    for(let j=0;j<8;j++){
      const y=lower+j*p-.319
      band(g,w,y,frame?1.261:1.417,frame?.331:.492,cream)
      if(curve||!rear)M(g,()=>{
        const m=round(w/1.28)
        row(m,w/m,u=>skin(g,u,y+.032,.503,.041,1.317,tin,k.metal))
      })
    }
    if(frame||rear){
      const m=max(2,round(w/5.444))
      row(m,w/m,u=>post(g,u,.432,.181,.382,h-.617,frame?1.103:.864,stone))
    }
    band(g,w,h-.444,1.109,.519,cream)
    skin(g,0,h,-.139,w,.637,stone)
    top(g,0,h+.676,.174,w+.218,.726,cream,k.metal)
    if(curve){
      // A louvred crown returns behind the parapet, as in the street
      // photographs. The narrow slots read in silhouette against the sky.
      const y=h+.622
      skin(g,0,y,-.347,w+.214,2.583,slate,k.metal)
      top(g,0,y+2.584,-.35,w+.114,.31,tin,k.metal)
      row(2,w/2,u=>post(g,u,y,-.312,.116,2.569,.187,iron,k.metal))
      middle(g,()=>row(9,.279,v=>skin(g,0,y+1.276+v,-.181,w+.254,.183,tin,k.metal)))
      if(i===4)M(g,()=>{
        const letters='紫光大厦'
        for(let j=0;j<4;j++)g.sign(letters[j],0,h-3.43-j*p,.543,2.284,2.47,cream)
      })
    }
  })
  roof(g,loop,h,stone)
  // Three aligned north plant rooms and the deeper service well visible
  // from the university axis. The convex tip has no roof pavilion.
  for(const [x,w,d,H] of [[-16.938,9.313,12.07,2.292],[-7.339,8.997,13.624,3.027],
    [2.541,9.757,13.424,2.803],[13.749,11.557,14.516,2.392]]){
    machine(g,x,h+.023,-31.281,w,d,H)
  }
  slab(g,-5.204,h+.02,-13.518,21.513,.613,13.435,grit)
  top(g,-5.204,h+.645,-13.518,20.833,12.707,slate,k.metal)
  row(4,4.49,u=>machine(g,-5.233+u,h+.651,-13.268,4.093,10.136,1.056))
  slab(g,-13.489,h+.03,6.873,15.72,.319,15.154,grit,k.roof)
  for(const v of [2.666,6.864,11.022])fanbank(g,-13.279,h+.341,v,4,0,3.397,1.157)
  machine(g,-12.342,h+.026,20.731,17.952,6.643,1.273)
  slab(g,-20.96,h+.021,-12.366,1.186,.519,22.981,tin,k.metal)
  slab(g,-8.511,h+.039,-1.511,23.477,.493,1.128,tin,k.metal)
}

function raisedShops(g,w){
  const n=max(2,round(w/6.727)),p=w/n
  slab(g,0,.083,1.375,w+.172,.601,2.912,stone)
  for(let i=0;i<4;i++)slab(g,0,.113,3.005+i*.366,w+.086,.461-i*.119,.383,cream)
  row(n,p,(u,i)=>{
    const sign=i%3===0?slate:i%3===1?tin:grit
    post(g,u-.5*p+.14,.67,.257,.277,4.294,.565,cream)
    if(i%3!==1)doorleaf(g,u,.339,p-.629,3.156,.688)
    else g.facade(u,.769,.278,p-.431,3.066,1,4,iron,0,glazing)
    bead(g,u,3.793,.377,p-.153,.997,.684,sign,k.metal)
    M(g,()=>row(3,p/3,v=>top(g,u+v,.699,1.395,.037,2.741,slate)))
  })
}
function huayuan(ctx,g,{rings}){
  const loop=rings[0],h=14.92
  ring(g,loop,(w,i)=>{
    const back=i===16||i===17,front=i===7||i===8
    const n=max(2,round(w/1.869)),m=max(1,round(w/4.267))
    g.facade(0,.112,0,w,4.936,1,n,stone,0,glazing)
    bead(g,0,.082,.072,w,.641,.323,slate)
    g.facade(0,5.037,0,w,h-5.037,2,n,stone,0,
      {style:back?'grid':'curtain',ww:back?.729:.926,wh:.716,trim:cream,glass})
    for(const y of [4.892,9.472,14.061])band(g,w,y,1.026,.257,stone)
    row(m,w/m,u=>post(g,u-w/(2*m)+.144,.626,.172,.271,13.786,.444,cream))
    if(front)raisedShops(g,w-.599)
    else if(back){
      doorleaf(g,0,.419,4.885,3.381,.291)
      awning(g,0,3.838,.247,6.161,1.439)
      row(round(w/10.79),10.39,u=>bead(g,u,3.662,.272,8.83,.957,.409,tin,k.metal))
    }else{
      bead(g,0,3.753,.333,w,.991,.59,slate,k.metal)
      if(i===12||i===3)doorleaf(g,0,.447,w-.37,3.117,.252)
    }
    // The L-shaped retail roof follows both small semicircular returns.
    skin(g,0,h+.163,.144,w+.026,.653,stone)
    skin(g,0,h,-.163,w+.024,.786,grit)
    top(g,0,h+.832,0,w+.115,.486,cream,k.metal)
  })
  roof(g,loop,h,stone)
  machine(g,-6.126,h+.031,23.534,9.288,17.425,2.618)
  machine(g,4.861,h+.027,26.378,11.328,11.798,1.64)
  machine(g,24.716,h+.029,11.948,11.384,8.401,2.434)
  // Roof plant is concentrated at the two ends, leaving the elbow clear.
  for(const v of [18.243,22.984])fanbank(g,-19.921,h+.038,v,4,0,2.714,.988)
  fanbank(g,25.344,h+.04,-16.782,5,Q,2.647,1.005)
  for(const x of [-23.677,-17.213])machine(g,x,h+.032,28.593,5.741,4.672,1.761)
  slab(g,21.621,h+.047,-7.379,1.536,.697,32.217,tin,k.metal)
  slab(g,26.967,h+.045,-22.994,9.379,.639,1.162,tin,k.metal)
  slab(g,-9.793,h+.041,16.453,24.441,.467,1.144,tin,k.metal)
}

export const avenueBuildings=[[1808,huayuan],[1836,ziguang]]
