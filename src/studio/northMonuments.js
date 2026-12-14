// The dial and the smaller fountain share a thin rill. All three are
// modelled in metres, so the silver rim still meets the red paving in
// winter, when the separate spray pass is off.
import {PI,Q,TAU,duo,abs,max,sin,cos,round,level,tint,row,rule,top,slab,light,stone,tin,
   thicket,patch,ribbon,lamp,turn,from,lawn,pick,arch,dot,panel,orb} from './northKit.js'
import {marble,snow} from './northAcademy.js'
import {lightStone,ash,mortar} from './northTeaching.js'
const sand=0xdfc9ac,glint=24,fresh=0x466d73,deep=0x35596a,
  white=0xf6f0df,ochre=0xb98846,metal=0x9d6e3a,patina=0x624c32
function disc(g,x,z,h,r,c,k=stone,n=44){
 const pts=Array.from({length:n},(_,j)=>[x+r*cos(TAU*j/n),z+r*sin(TAU*j/n)])
 g.cap([pts],h,c,k)
}
function arc(g,r,y,w,c,a=0,L=TAU,k=tin,n=36){
 const m=max(2,round(n*L/TAU))
 function p(t,i){return [(r+i*w)*cos(t),y,(r+i*w)*sin(t)]}
 for(let j=0;j<m;j++){
    const u=a+L*j/m,v=a+L*(j+1)/m
    g.quad(p(u,-.5),p(u,.5),p(v,.5),p(v,-.5),c,k)
 }
}
function basin(ctx,g,r,fringe=.43,fountain=false){
 ctx.clear(g,0,0,r*1.982,r*1.982,true,true,true)
 const X=r+fringe
 turn(g,0,0,0,[[.133,X+.17],[.225,X+.17],[.225,X+.094],[.239,X+.067],
   [.248,r+.074,marble],[.205,r,white],[.059,r,0x47595b]],46,sand,stone)
 disc(g,0,0,.199,r+.015,deep,tin)
 disc(g,0,0,.204,r*.924,fresh,tin)
 arc(g,r-.091,.204,.115,0x82a09e)
 arc(g,r+.284,.254,.037,0x92836f)
 level(g,146,()=>{
    for(let j=0;j<26;j++){
       const t=TAU*j/26
       g.frame(0,0,t,()=>top(g,(r+X+.079)/2,.253,0,fringe,.03,0x938879,stone))
    }
    for(let j=0;j<26;j++){
       const a=TAU*g.rand(),d=1.16+(r-1.256)*g.rand()
       arc(g,d,.216,.021+.024*g.rand(),pick(g.rand,[0x769191,0x487678,0x668e8c,0x8aa498]),
          a,.181+.812*g.rand(),tin,44)
    }
    if(fountain){
       for(let j=0;j<5;j++)arc(g,.49+j*.18,.218,.056-j*.008,
          tint(0x80aca7,.711+.372*g.rand()),j*1.25,4.174,tin,34)
    }
 })
}
function water(g){
 g.layer='cobble'
 const palette=[0x93b0af,0x84a4ae,0xc4dedd,0xbae2e6,0xdbefe6]
 const jet=(a,y,y0,r0,r1,w,hops=6)=>{
    const tint0=pick(g.rand,palette),wind=(g.rand()-.5)*.272
    function side(t,d){
       const z=a+t*wind,r=r0+(r1-r0)*t,s=w*d*(.771+.554*g.rand())
       return [r*cos(z)-s*sin(z),y+.062*t-(y-y0+.062)*t*t,r*sin(z)+s*cos(z)]
    }
    for(let j=0;j<hops;j++){
       const b=j/hops,t=(j+1)/hops
       if(j>hops*.61&&g.rand()<.181)continue
       g.quad(side(b,-1),side(t,-1),side(t,1),side(b,1),tint(tint0,.879+.21*g.rand()),glint)
    }
 }
 for(const [y,lo,r,n]of [[1.418,.226,1.051,28],[2.311,1.421,.579,17],[3.078,2.267,.391,13]]){
    for(let j=0;j<n;j++){
       const a=j*TAU/n+g.rand()*.105
       jet(a,y,lo,r,r+.079+.217*g.rand(),.007+.016*g.rand(),n>22?6:4)
       if(n>22)arc(g,r+.118+g.rand()*.283,.224,.019+.021*g.rand(),0x93b9b7,a,.419,glint)
    }
 }
 for(let j=0;j<17;j++){
    const a=j*TAU/17,x=.106*cos(a),z=.106*sin(a),h=3.198+g.rand()*.201
    g.tri([0,3.15,0],[x,h,z],[x+.073,3.128,z+.123],pick(g.rand,palette),glint)
 }
}
function fountain(ctx,g){
 basin(ctx,g,2.203,.395,true)
 turn(g,0,.23,0,[[0,.55],[.093,.544],[.154,.387],[.263,.336],[.346,.368],
    [.481,.386],[.537,.303],[.875,.298],[1.038,.167],[1.207,.158],
    [1.321,.184],[1.446,.274],[1.716,.214],[1.912,.123],[2.094,.107],[2.282,.147],
    [2.466,.181],[2.543,.118],[2.931,.069],[2.979,.046]],16,metal,tin)
 for(const [y,r,k,n]of [[1.416,1.053,.727,26],[2.298,.621,.417,18],[3.071,.404,.351,14]]){
    turn(g,0,y,0,[[-k,r*.326,patina],[-k*.586,r*.488],[-k*.301,r*.79],
       [-k*.226,r*.93],[-k*.122,r*.996,ochre],[.013,r*1.019,0xe8b456],
       [.061,r*.954,0xc4984b],[.056,r*.902,0x775934],[.018,r*.798,0x637b76],[.017,.065,fresh]],n,metal,tin)
    level(g,105,()=>{
       for(let j=0;j<n;j++){
          const a=TAU*j/n
          g.frame(0,0,a,()=>{
             g.tri([r*.378,y-k*.711,0],[r*.937,y-.096,-.081],[r*.937,y-.096,.081],0xbf904e,tin)
             g.beam([r*.827,y-.191,0],[r*.972,y-.059,0],.025,0xefcb77,4,tin)
          })
       }
    })
 }
 ctx.repeat('running water',water,g,0,0,0,0,1,146)
 for(const s of duo){
    const u=1.974*s
    g.cyl(u,.226,0,.115,.112,.038,0xeed19b,8,light)
    lamp(ctx,g,u,.278,0,.267,0)
 }
}
function dialFace(g){
 // The plate leans toward the pole. Thin incised hour lines have their
 // own raised tips. The gnomon is an actual needle passing through it.
 const r=.637,y=2.748,s=.765,c=.644
 const p=(a,R,k)=>[R*cos(a),y+s*R*sin(a)+k*c,c*R*sin(a)-s*k]
 for(let j=0;j<32;j++){
    const a=j*TAU/32,b=a+TAU/32,C=p(0,0,.032)
    g.quad(p(a,r,-.059),p(a,r,.031),p(b,r,.031),p(b,r,-.059),marble,stone)
    g.tri(p(a,r,.032),p(b,r,.032),C,white,stone)
    g.tri(p(a,r,-.057),p(b,r,-.057),p(0,0,-.057),0xc6b6a0,stone)
 }
 level(g,105,()=>{
    for(let j=0;j<24;j++){
       const a=j*TAU/24
       g.beam(p(a,j%3?.439:.271,.037),p(a,.571,.037),.007,0x857867,4,tin)
    }
 })
 g.beam(p(0,0,-.292),p(0,0,.842),.019,0x75654e,7,tin)
}
function sundial(ctx,g){
 basin(ctx,g,3.358,.36)
 g.cyl(0,.089,0,1.261,1.241,.241,0x9d876d,18,stone)
 turn(g,0,.29,0,[[0,1.176],[.081,1.178],[.163,.983],[.239,.975],[.298,.861],
    [.526,.884],[.653,.823],[.919,.711],[1.251,.612],[1.586,.537],
    [1.72,.562],[1.817,.496],[1.854,.414],[1.932,.469],[2.047,.491],[2.132,.343],
    [2.254,.191],[2.385,.123]],12,marble,stone,1,PI/12)
 for(let i=0;i<4;i++)g.frame(0,0,Q*i,()=>{
    dot(g,0,1.319,.773,.359,snow,20,stone)
    arch(g,0,1.329,.791,.361,.402,.038,.091,white,stone,20,0,TAU)
    for(const t of duo){
       const x=t*.424
       arch(g,x,.986,.803,.109,.098,.059,.106,white,stone,9,0,PI*1.949)
       arch(g,x*.715,1.987,.464,.096,.088,.047,.08,snow,stone,8,0,TAU)
       g.beam([t*.501,.948,.789],[t*.427,1.43,.665],.051,white,7,stone)
       g.beam([t*.427,1.43,.665],[t*.354,2.047,.455],.049,white,7,stone)
    }
    level(g,105,()=>{
       g.sign('百 年',0,1.52,.817,.376,.156,0xa1947e)
       g.sign('校 庆',0,1.351,.817,.376,.156,0xa1947e)
       g.sign('1915–2015',0,1.159,.817,.503,.086,0x918371)
       row(5,.119,x=>orb(g,x,.913,.821,.054,white,stone,6))
    })
 })
 slab(g,0,2.131,0,1.051,.206,1.046,snow,stone)
 g.frame(0,0,.067,()=>dialFace(g))
 for(const a of [.678,2.792,4.972])lamp(ctx,g,1.523*cos(a),.484,1.523*sin(a),.257,1)
}
export function waterAxis(ctx,g){
 const W=[-42.973,55.801],E=[-22.514,53.866]
 g.frame(...W,0,()=>sundial(ctx,g))
 g.frame(...E,0,()=>fountain(ctx,g))
 rule(g,W,E,L=>{
    const x=.583,w=L-6.397
    top(g,x,.201,0,w,.327,0x436a69,tin)
    for(const s of duo)slab(g,x,.117,.246*s,w,.099,.137,0xb8a88f,stone)
    level(g,146,()=>row(17,w/17,(u,j)=>{
       top(g,u,.208,sin(j*.69)*.047,.285,.058,0x799b96,glint)
       if(j%4===3)top(g,u,.228,0,.532,.641,mortar,stone)
    },x))
 })
}
function pillar(g){
 const c=0xe4d7c1
 slab(g,0,.159,0,2.362,.588,2.374,ash,stone)
 slab(g,0,.721,0,1.863,2.121,1.872,mortar,stone)
 slab(g,0,.813,0,1.371,2.816,1.362,lightStone,stone)
 for(let i=0;i<4;i++)g.frame(0,0,i*Q,()=>{
    for(const s of duo)slab(g,s*.397,2.476,.58,.467,1.572,.311,c,stone)
    slab(g,0,2.457,.681,1.236,.311,.239,marble,stone)
 })
 for(const [y,w,d,h,k]of [[3.989,2.097,1.264,.44,0],[4.372,2.881,2.277,.441,1],
    [4.751,3.539,2.814,.484,0],[5.195,3.291,3.778,.488,1],
    [5.678,3.799,3.358,.483,0]]){
    g.frame(0,0,k*Q,()=>{
       for(const s of duo)slab(g,0,y,s*(d/2-.264),w,h,.523,c,stone)
       slab(g,0,y,0,.546,h,d-.61,lightStone,stone)
    })
 }
 for(const s of duo){
    slab(g,0,6.139,1.221*s,3.314,.31,.484,marble,stone)
    slab(g,1.251*s,6.126,0,.49,.324,3.274,c,stone)
    for(const u of [-1.227,-.446,.446,1.227]){
       slab(g,u,6.419,1.22*s,.227,.397,.267,mortar)
       slab(g,u,6.754,1.22*s,.371,.349,.366,snow)
    }
 }
}
export function standard(ctx,g){
 // The shadow cast by the pierced, notched capital points nearly to
 // the dial. Plant the stepped base in a separate raised flower bed.
 g.frame(-40.859,71.743,-.043,()=>{
    patch(ctx,g,0,0,10.149,7.517,.287,0x957654)
    slab(g,0,.268,0,8.702,.441,6.205,0xad9680,stone)
    slab(g,0,.698,0,8.848,.102,6.339,lightStone,stone)
    top(g,0,.811,0,8.374,5.926,0x707744,lawn)
    pillar(g)
    for(const s of duo){
       thicket(ctx,g,[[s*3.563,-2.046,1.12],[s*2.506,.241,1.822],[s*3.478,2.167,.922]],2,.871,.824)
       ctx.spray(g,['hosta','fern','lilac'],2.361*s,-.192,1.291,1.667,12,1.436,.811)
       ribbon(ctx,g,[[-3.756,s*2.331,.964],[-1.234,s*2.076,1.427],[2.126,s*2.476,1.172],[3.719,s*2.396,.917]],3,.457,.811)
       ribbon(ctx,g,[[-4.619,s*3.449,.931],[.104,s*3.421,1.161],[4.411,s*3.454,.871]],2,.367,.281)
       ribbon(ctx,g,[[s*4.716,-3.465,1.119],[s*4.691,3.322,.915]],4,.461,.286)
       lamp(ctx,g,s*1.257,1.337,-1.693,.424)
    }
    ctx.spray(g,['salvia','violet','rose'],-2.22,-.847,.926,1.074,12,1.226,1.287)
    ctx.spray(g,['marigold','coral','daisy'],2.411,1.281,.94,.693,9,1.397,1.061)
    g.frame(-4.764,-2.443,Q,()=>{
       slab(g,0,.208,0,.971,.328,.648,0xb1a48d,stone)
       panel(g,0,.314,.336,.871,.176,.052,marble,stone)
       level(g,105,()=>g.sign('中国标准',0,.395,.348,.586,.158,0x715b47))
    })
 })
}
export function motto(ctx,g,x,z){
 g.frame(x,z,Q+.003,()=>{
    // The 2025 view looks across the white square at its eastern steps.
    // Heavy letters lean back into triangular stone buttresses.
    slab(g,0,.237,0,14.128,.192,1.351,0x8f8274)
    slab(g,0,.419,0,13.795,.419,1.125,mortar)
    for(const u of [-6.293,-3.003,0,3.005,6.298]){
       for(const s of duo)g.tri([u+s*.121,.816,.207],[u+s*.121,.815,-.908],[u+s*.121,2.29,.075],lightStone,stone)
       g.quad([u-.121,.815,-.908],[u+.121,.815,-.908],[u+.121,2.29,.075],[u-.121,2.29,.075],snow,stone)
    }
    row(8,1.574,(u,j)=>{
       const t='自强不息厚德载物'[j],X=u+.279*(j<4?-1:1)
       for(let i=0;i<3;i++)g.sign(t,X-.086+.039*i,1.548+.043*i,.126+.069*i,1.761,1.758,i===2?snow:i===1?lightStone:0x948572)
    })
    g.sign('TSINGHUA UNIVERSITY HIGH SCHOOL',-.055,.587,.613,13.376,.497,0x645745)
    g.sign('TSINGHUA UNIVERSITY HIGH SCHOOL',0,.642,.632,13.376,.497,white)
    for(const s of duo){
       slab(g,s*5.328,.194,.902,.612,.167,.287,0x5d5952,tin)
       top(g,s*5.328,.373,.904,.462,.175,0xffdfb1,light)
       lamp(ctx,g,s*5.328,.471,.861,.511)
    }
 })
}
export function stoneBook(g,x,z,a){
 g.frame(x,z,a,()=>{
    const c=0xc6b6aa
    slab(g,0,.074,0,1.262,.214,1.217,ash)
    slab(g,0,.237,0,.695,.646,.655,mortar)
    const leaf=(u,v,h=0)=>[u,1.003-v*.531+sin(abs(u)*2.431)*.119+h,v]
    for(const s of duo){
       for(let j=0;j<5;j++){
          const u=j*s*.213,U=(j+1)*s*.213
          g.quad(leaf(u,-.571),leaf(U,-.571),leaf(U,.562),leaf(u,.562),marble,stone)
          g.quad(leaf(u,.562),leaf(U,.562),leaf(U,.562,-.139),leaf(u,.562,-.139),c,stone)
          level(g,105,()=>row(6,.117,v=>g.quad(leaf(u,v,.012),leaf(U,v,.012),leaf(U,v+.022,.012),
              leaf(u,v+.022,.012),0xb4a79b,stone)))
       }
       g.quad(leaf(1.061*s,-.577),leaf(1.061*s,.548),leaf(1.061*s,.548,-.121),leaf(1.061*s,-.577,-.121),c,stone)
    }
 })
}
