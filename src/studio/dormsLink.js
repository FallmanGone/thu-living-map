// Zhilan and Yushu both have a gallery with a curved, coloured shell.
// The opening sashes cut through the lower part of alternate bays. Keep
// the lit windows separate from the purple and blue-green infill.
import {craft,level,skin,top,slab,post,panel,lip,bridge,duct,lamp,stair,grille,housing,plate,drop,row,
  rowOf,rule,point,dir,duo,PI,Q,max,round,mix,sin,cos,tint,concrete,curtain,roof,stone,brick,wall,tin,
  shade,pane,lead,steel,light,paving} from './dormsKit.js'
import {glassCanopy,glassDoor,doorLamp} from './dormsJoinery.js'
const ivory=0xf5eedc,white=0xeeeada,pale=0xc9c5b4,bronze=0x907653,green=0x386265,fir=0x405557,
   graphiteBlue=0x3d535d,steelBlue=0x707a82,stoneGrey=0xa6a18e,glass=0x719c9f,
   silver=0xbdbeb5,zincGrey=0x96998e,mossGrey=0x546857
const base=.711

function barrel(ctx,g,A,B,p){
 const jade=p.jade
 rule(g,A,B,L=>{
    const count=2*round(L/3.316),r=1.752,h=5.689,w=L/count,arc=PI+1.459,step=arc/14
    const theta=i=>-.729+i*step
    const P=(x,i,v=0)=>[x,h+(r+v)*sin(theta(i)),(r+v)*cos(theta(i))]
    const C=jade?[0x67a9ae,0x6a4ba6,0x668ea9,0x239e93]:[0x639c91,0x87afab,0x4e9f9a,0x8981b7]
    slab(g,0,4.112,0,L+.039,.417,2.679,0x7e817a,tin)
    for(const s of duo)lip(g,0,4.267,1.38*s,L,.154,.176,0x919596,tin)
    rowOf(count,L,(x,j,width)=>{
       const u=x-width*.5,v=x+width*.5
       const solid=j%2===0
       const c=C[(j/2+(jade?1:0))%4]||glass
       for(let k=0;k<14;k++){
          const low=k<4||k>9,inside=k===2||k===11
          const tintPane=solid&&low
          const hue=tintPane?c:low?(jade?0x536f78:0x61777a):k>4&&k<9?0x86a7aa:0x739796
          const col=tint(hue,.908+.091*sin(k*.857+j*.681)+.033*cos(j))
          const material=tintPane?wall:!solid&&inside?pane:shade
          g.quad(P(u,k),P(v,k),P(v,k+1),P(u,k+1),col,material)
       }
       if(!solid){
          // Hinged window under the translucent band.
          for(const k of [1,2.489,3.19])bridge(g,P(u,k,.051),P(v,k,.051),.084,.097,graphiteBlue,tin)
          for(const k of [1.112,1.942,2.882])level(g,105,()=>{
             bridge(g,P(u,k,.056),P(v,k,.056),.063,.042,0x95aaa3,tin)
          })
          level(g,146,()=>bridge(g,P(x,1.031,.078),P(x,2.491,.078),.076,.073,fir,tin))
       }
       level(g,184,()=>{
          if(j%3===1)lamp(ctx,g,x,4.013,.082,.495,1)
          for(const k of [4.3,9.7])bridge(g,P(u,k,.028),P(v,k,.028),.031,.049,0xfff2c9,light)
       })
    })
    for(const k of [0,3.819,10.181,14])bridge(g,P(-L*.5,k,.028),P(L*.5,k,.028),.104,.136,steelBlue,tin)
    for(let i=0;i<=count;i++){
       const x=-L*.5+i*w
       for(let j=0;j<14;j++){
          const W=i%3===0?.134:.084,B=P(x,j,.039),D=P(x,j+1,.039)
          g.quad(P(x-W*.5,j,.041),P(x+W*.5,j,.041),P(x+W*.5,j+1,.041),P(x-W*.5,j+1,.041),i%3===0?pale:steelBlue,tin)
          level(g,146,()=>{
             if(i%3===0)g.beam(B,D,.047,ivory,4,tin)
          })
          if(i===0||i===count)g.tri([x,h,0],B,D,0x6b8790,shade)
       }
    }
    if(L>13)for(const s of duo){
       const x=s*L*.351
       g.cyl(x,.118,0,.163,.14,4.127,0x9eaaa8,8,tin)
       g.cyl(x,.121,0,.252,.217,.373,stoneGrey,8,stone)
       slab(g,x,3.913,.019,.439,.237,2.447,0x888a84,tin)
       level(g,184,()=>{
          g.cyl(x,3.526,0,.174,.187,.114,silver,8,tin)
          slab(g,x,3.977,.716,.367,.093,.378,0xffedae,light)
       })
       lamp(ctx,g,x,3.876,.721,.748,1)
    }
 })
}
function menu(g,x,y,z){
 // Individual dishes are reduced to two-colour bowls on the notice board.
 level(g,146,()=>{
    panel(g,x,y,z,2.537,1.249,.102,0x5c6b64,tin)
    skin(g,x,y+.056,z+.022,2.418,1.132,0xf2e4c2,wall)
    skin(g,x,y+.943,z+.035,2.401,.171,0xb65a37,tin)
    const colours=[0x829548,0xc9673a,0xbf8e59,0xe39656,0x916237]
    row(5,.468,(u,i)=>{
       for(const j of [0,1]){
          skin(g,x+u,y+.123+j*.411,z+.049,.396,.311,0xe0b679,tin)
          level(g,84,()=>{
             const X=x+u,Y=y+.282+j*.41
             g.beam([X,Y,z+.052],[X,Y,z+.059],.141,ivory,8,tin)
             g.beam([X,Y,z+.058],[X,Y,z+.064],.101,colours[(j+i)%5],8,tin)
             skin(g,X,Y-.156,z+.076,.289,.032,0x81543b,tin)
          })
       }
    })
 })
}
function glassDrum(ctx,g,x,z){
 // Cylindrical glazed turn to the stair. The sloping glass top abuts the
 // rectangular canopy, and the centre post stays visible above the landing.
 const a=-.445,b=PI+.458,R=2.393,H=6.633
 const P=(t,q,h)=>[x+q*cos(t),h,z+q*sin(t)]
 g.cyl(x,.129,z,R+.149,R+.131,.674,0xb5a183,19,brick)
 g.cyl(x,.819,z,R-.306,R-.328,H-.104,0x364952,19,shade)
 for(let j=0;j<12;j++){
    const t=mix(a,b,j/12),u=mix(a,b,(j+1)/12)
    for(let k=0;k<4;k++){
       const y=.808+k*1.493
       const c=[0x475f62,0x598081,0x6f9394,0x86a4a2][k]
       g.quad(P(t,R,y),P(u,R,y),P(u,R,y+1.546),P(t,R,y+1.546),c,j%4===1?pane:shade)
       bridge(g,P(t,R+.042,y),P(u,R+.042,y),.093,.104,0x324948,tin)
    }
    bridge(g,P(t,R+.028,6.852),P(u,R+.028,6.852),.137,.172,0x4f605d,tin)
    const T=P(t,R+.061,.699)
    post(g,T[0],T[1],T[2],.085,6.188,.084,0x364a4b,tin)
    const Y=t=>7.442-.519*sin(t)
    g.quad(P(t,R+.041,6.833),P(u,R+.041,6.833),P(u,R+.043,Y(u)),P(t,R+.043,Y(t)),glass,shade)
    g.tri(P(t,R+.087,Y(t)),P(u,R+.087,Y(u)),[x,7.449,z],0x7b918e,shade)
    bridge(g,P(t,R+.071,Y(t)),P(u,R+.071,Y(u)),.15,.193,0x596864,tin)
    level(g,184,()=>bridge(g,P(t,R+.087,Y(t)+.051),[x,7.539,z],.081,.084,silver,tin))
 }
 g.frame(x,z,0,()=>{
    plate(g,'2F',.123,4.571,R+.128,1.632,.924,0x585440,0xffda72)
    lamp(ctx,g,0,3.92,R+.114,.602)
 })
}
function jadeTower(g,x,z){
 // Tall blue inscription reads vertically on the approach. Extra paint
 // courses are close in colour so the bottom deepens gradually at dusk.
 const H=10.644
 post(g,x,base,z,1.259,H-base,.941,0x59709d,tin)
 const blend=(a,b,t)=>{
    const u=k=>round(mix((a>>k)&255,(b>>k)&255,t))
    return (u(16)<<16)|(u(8)<<8)|u(0)
 }
 for(let j=0;j<15;j++){
    const y=base+(H-base)*j/15,c=blend(0x4e4e91,0x88afb5,j/14)
    skin(g,x,y,z+.479,1.27,(H-base)/15+.007,c,tin)
 }
 slab(g,x,H-.136,z,1.324,.211,1.091,white)
 const word='玉树园餐厅'
 for(const s of [0,1]){
    g.frame(x+.63*s,z+.482*(1-s),-s*Q,()=>{
       for(let j=0;j<5;j++){
          const y=9.115-j*1.355,W=s?.726:.982
          g.sign(word[j],.038,y-.042,.039,W,.962,0x384656)
          g.sign(word[j],0,y,.086,W,.955,0xfff5d9)
       }
       for(const [j,t] of ['YU','SHU','YUAN'].entries())g.sign(t,0,2.992-j*.217,.073,.671,.192,0xfff5d9)
    })
 }
}
function entrance(ctx,g,W,p){
 const jade=p.jade
 const {pad}=ctx.garden
 const X=W*.5
 const gate=2.693
 // The left-hand glazed stair turns away from the approach. Separate
 // shafts above and below the walkway lend the porch its depth.
 top(g,0,base,-1.117,W+.068,2.885,0xb9ad96,stone)
 glassDrum(ctx,g,-X+2.872,-1.627)
 g.facade(-2.014,.769,-.185,4.687,6.976,2,2,0x607776,0,{...curtain,glass:0x668786,trim:0x4e5e5d})
 menu(g,-2.071,1.652,.004)
 for(const x of [-4.362,-1.532,.296]){
    post(g,x,.784,-.076,.137,7.873,.091,0x536560,tin)
 }
 for(const y of [3.979,6.763,7.693])slab(g,-2.258,y,-.066,5.724,.142,.154,0x495e60,tin)
 slab(g,.058,base,-.917,2*X-.899,3.498,1.438,jade?0x8c9b93:ivory,wall)
 if(!jade){
    // Gold characters on deep, tapering plaster cheeks.
    const x=gate+.378
    for(const s of duo){
       const A=[x+s*3.542,2.093],B=[x+s*2.317,-.123]
       rule(g,A,B,L=>skin(g,0,base,0,L,3.431,s<0?0xd1c6b5:ivory,wall))
       panel(g,x+s*3.589,base,2.137,.599,3.682,2.417,white)
       lip(g,x+s*3.563,base,2.208,.788,.372,.205,pale)
       level(g,184,()=>row(3,.719,q=>{
          g.frame(x+s*3.021,q+.958,s*1.008,()=>post(g,0,base,0,.044,3.487,.046,0xcfc6af))
       }))
    }
    glassDoor(ctx,g,x,base,-.136,4.738,3.467,steel,4)
    slab(g,x,4.184,.278,8.083,.249,4.616,ivory,wall)
    lip(g,x,4.327,2.668,8.211,.097,.176,0xd3cab8)
    for(let j=0;j<3;j++){
       const u=x+(j-1)*1.716
       post(g,u,4.424,2.331,.061,.674,.068,bronze,tin)
       g.sign('芝兰园'[j],u+.041,4.992,2.539,1.244,1.148,0x764b2c)
       g.sign('芝兰园'[j],u,5.043,2.571,1.241,1.144,0xf7c47e)
    }
    row(3,2.256,x1=>{
       slab(g,x+x1,4.113,1.71,.811,.061,.096,0xffeab7,light)
       lamp(ctx,g,x+x1,3.991,1.718,.764)
    })
 }else{
    const x=gate+1.322
    glassDoor(ctx,g,x,base,.213,4.242,2.964,green,4)
    slab(g,x,3.651,.186,5.135,.463,1.399,0x888c85,tin)
    for(const v of duo){
       panel(g,x+v*2.286,base,.586,.413,3.046,.822,0x829189,tin)
       g.frame(x+v*1.349,0,0,()=>{
          for(let i=0;i<6;i++){
             const u=(i-2.5)*.249
             skin(g,u,base,.437+.074*(i%2),.251,2.867,i%2?0x306359:0x397369,wall)
          }
       })
       doorLamp(ctx,g,x+v*2.517,3.378,.613)
    }
    jadeTower(g,X-1.678,2.421)
 }
 const x1=-X+5.864,x2=X-1.639
 for(const x of [x1,x2]){
    if(jade&&x===x2)continue
    slab(g,x,.431,1.833,.764,10.106,.734,white)
    slab(g,x,.396,1.833,.892,.544,.866,0xb1a58e)
 }
 const stop=jade?[[-2.423,-8.249],[8.562,-.793]]:[[-2.291,-9.661],[8.276,-1.624]]
 for(const [j,x] of [x1,x2].entries()){
    const A=[x,10.481,1.829],B=[stop[j][0],10.481,stop[j][1]]
    bridge(g,A,B,.423,.474,ivory,stone)
    if(j===0){
       post(g,x,8.087,-4.687,.374,2.318,.397,white)
       bridge(g,[x,10.37,-4.686],[3.02,10.37,jade?-4.52:-5.64],.389,.407,ivory,stone)
    }
 }
 slab(g,(x1+x2)*.5,10.213,1.896,x2-x1+.615,.483,.493,white)
 g.box(gate,.425,1.327,10.571,.293,3.038,0x948c7b,0,stone)
 stair(g,gate,.111,2.834,11.238,.607,1.664,4,0xa29583)
 ctx.garden.clear(g,gate,2.251,11.238,4.503,true,true)
 pad(g,gate,5.544,11.637,3.453,0xbfac94,.102,paving,true,true)
 if(jade){
    for(const x of [gate-4.472,gate+5.238]){
       post(g,x,.17,4.251,.109,.965,.136,lead,tin)
       post(g,x,.652,2.147,.106,.979,.124,lead,tin)
       bridge(g,[x,1.62,2.04],[x,1.117,4.339],.077,.097,steel,tin)
    }
 }
}

function roofGrid(g,p){
 const {H,jade,x,z}=p,W=37.983,D=13.281,Y=10.263
 // An open white frame climbs across the building, with reed-coloured
 // fixed louvres immediately above the glazed daylighting strips.
 g.frame(x,z,0,()=>{
    top(g,0,H+.068,0,W+.139,D+.113,0x98988c,roof)
    for(const s of duo){
       slab(g,0,H-.218,D*.5*s,W+.248,.843,.35,white)
       slab(g,W*.5*s,H-.223,0,.345,.859,D+.293,white)
       slab(g,0,Y,D*.5*s,W+.706,.433,.473,ivory,wall)
       slab(g,W*.5*s,Y,0,.469,.444,D+.757,ivory,wall)
    }
    for(let k=0;k<=6;k++){
       const u=(k/6-.5)*W
       for(const s of duo){
          post(g,u,H+.306,s*D*.498,.421,Y-H-.081,.393,white)
          level(g,184,()=>slab(g,u,H+.471,s*D*.498,.463,.186,.487,pale,stone))
       }
       if(k%2===1)continue
       slab(g,u,Y-.009,0,.347,.447,D,white)
    }
    for(let i=0;i<3;i++){
       const u=(i-1)*W/3,v=3.258
       for(const s of duo){
          const grey=jade?0x91a3a2:0x89968a
          if(i===2&&s===1)continue
          const Z=s*v
          slab(g,u,H+.083,Z,W/3-.577,.176,5.785,grey,tin)
          for(const t of duo)slab(g,u,H+.247,Z+2.865*t,W/3-.241,.185,.186,0xc7c5b5,tin)
          // A few open sections frame the sloping lights under the blades.
          row(6,1.924,x=>slab(g,x+u,H+.214,Z,.11,.176,5.822,0xc4c5b4,tin))
          level(g,184,()=>{
             row(7,.73,q=>slab(g,u,H+.563,Z+q,W/3-.314,.109,.379,0xadae9d,tin))
          })
       }
    }
    // Tallest transom on the west. Broad rib across the other roof lights.
    for(const s of duo)slab(g,0,Y-.157,.318*s*D,W,.239,.157,stoneGrey,tin)
    row(12,W/12,x=>{
       slab(g,x,Y-.251,0,.099,.22,D,silver,tin)
       if(x<W*.148)level(g,184,()=>row(5,.519,t=>slab(g,x+t,Y-.108,0,.107,.142,D,0xb6b5a3,tin)))
    })
    slab(g,10.383,H+.175,3.144,9.817,.684,5.689,white)
    slab(g,10.383,H+.824,3.144,10.129,.219,5.979,0x879798,tin)
    level(g,146,()=>row(11,.878,x=>slab(g,x+10.367,H+1.037,3.142,.089,.107,5.931,pale,tin)))
 })
}
function kitchen(g,p){
 const {H,jade}=p
 const X=jade?18.119:17.162
 // Extraction plant follows the broader service bay to the east.
 for(let j=0;j<2;j++){
    const Z=-6.463+j*6.934
    housing(g,X,H-.047,Z,9.173,4.336,1.379,0xafaca2,0x7c817d)
    for(const s of [-1,0,1]){
       const u=X+s*2.785
       g.cyl(u,H+1.465,Z,1.131,1.117,.246,0xa5a798,12,tin)
       g.cyl(u,H+1.719,Z,.962,.982,.047,0x545c5c,12,shade)
       level(g,146,()=>{
          row(7,.209,x=>slab(g,x+u,H+1.773,Z,.052,.053,1.416,silver,tin))
          g.cyl(u,H+1.766,Z,.215,.202,.145,0x93978e,8,tin)
       })
    }
    duct(g,X+4.271,H+.213,Z,X+8.318,Z,.981,.881,0xa5a698)
    duct(g,X-4.326,H+.357,Z,9.778,Z,1.277,.834,0xa3a198)
 }
 duct(g,X+8.044,H+.213,-6.527,X+8.044,4.39,1.137,.858,0x919283)
 housing(g,X+10.716,H-.013,2.863,3.841,3.018,1.886,0xb0aca0)
 level(g,184,()=>{
    for(const side of duo)g.cyl(X+10.734+side*.885,H+1.979,2.938,.524,.539,.821,zincGrey,8,tin)
 })
}
function flank(ctx,g,W,p,key){
 const {H,jade}=p
 const north=key==='north',east=key==='east',under=key==='under'
 const dark=east||under
 const c=dark?0xb4b6ad:north?0xc9c9b8:0xe4ddc8
 const n=max(2,round(W/(dark?3.014:3.523)))
 const y=4.361
 const tintA=jade?0x59676a:0x56696c
 g.facade(0,.671,.039,W,y-.648,1,n,north?0xc08b62:c,0,
    dark?{...concrete,glass:tintA,wh:.579}:{...curtain,glass:tintA,trim:0x87918b})
 g.facade(0,y,.03,W,H-y+.076,1,n,c,0,
    east?{...concrete,glass:0x54615e,wh:.557}:{...curtain,glass:jade?0x63818b:0x5c7272,trim:0x829490})
 lip(g,0,.296,.206,W+.013,.502,.369,0xb6a690)
 lip(g,0,y-.241,.321,W+.122,.407,.391,silver)
 lip(g,0,H-.418,.615,W+.557,.511,.793,north?0xcecabc:white)
 lip(g,0,H+.064,.685,W+.726,.144,.835,silver,tin)
 rowOf(n,W,(u,i,w)=>{
    panel(g,u+w*.468,.461,.321,.214,H-.446,.548,white)
    if(dark||north&&i%3===1){
       const colour=dark?0x8b918e:0x808886
       grille(g,u,2.422,.128,w*.836,1.258,colour,7)
       if(east||under)grille(g,u,y+.519,.129,w*.839,2.445,colour,9)
    }else if(!north){
       level(g,184,()=>{
          for(const Y of [2.961,5.431,7.045])lip(g,u,Y,.211,w,.091,.233,0x637574,tin)
          for(const Y of [3.556,7.312])skin(g,u,Y,.134,w*.709,.067,0xffe1aa,light)
       })
    }
    if(i%4===2)drop(g,u-w*.442,.29,H-.154,0x929283)
 })
 if(east||north&&W>18){
    const x=east?0:W*.284
    panel(g,x,.169,.461,5.793,3.924,.674,0xa69c8d)
    grille(g,x,.317,.577,4.592,3.524,0x8e9492,23)
    glassCanopy(g,x,3.974,.451,6.181,east?2.173:1.381,4)
    ctx.garden.pad(g,x,1.556,6.947,3.313,0xb0a590,.107,paving,true,true)
    for(const s of duo)doorLamp(ctx,g,x+s*2.554,2.523,.553)
 }else if(key==='terrace'){
    glassDoor(ctx,g,0,.622,.271,4.459,3.116,mossGrey,4)
    glassCanopy(g,0,3.729,.227,5.817,1.374,4)
    slab(g,0,.177,.688,5.383,.448,1.389,pale)
    stair(g,0,.116,1.368,5.758,.492,1.183,3)
    for(const s of duo)doorLamp(ctx,g,s*2.573,2.578,.278)
 }
}
function screenWall(ctx,g,A,B,p){
 rule(g,A,B,L=>{
    const H=p.H
    g.facade(0,base,0,L,H-base,2,round(L/2.172),0x607b7b,0,{...curtain,glass:0x5a757a,trim:0x758689})
    lip(g,0,base-.062,.364,L,.143,.411,0x898e83)
    lip(g,0,H-.166,.468,L+.363,.299,.647,ivory)
    row(7,L/7,u=>panel(g,u,.693,.237,.106,H-.773,.337,0x727a7c,tin))
 })
}
function elbow(g,A,B,C){
 const start=dir(A,B),end=dir(B,C)
 const P=(i,j,d=0)=>{
    const a=mix(start,end,j/7),theta=-.729+i*(PI+1.458)/14
    const Z=(1.765+d)*cos(theta),Y=5.689+(1.765+d)*sin(theta)
    return [B[0]-sin(a)*Z,Y,B[1]+cos(a)*Z]
 }
 for(let i=0;i<7;i++){
    for(let j=0;j<7;j++){
       const c=i>3?0x81a2a8:0x568889
       g.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),c,shade)
       if(i===0||i===3)bridge(g,P(i,j,.043),P(i,j+1,.043),.091,.077,steelBlue,tin)
    }
    for(const j of [0,3.5,7])g.beam(P(i,j,.047),P(i+1,j,.047),.069,silver,5,tin)
 }
 g.cyl(B[0],4.118,B[1],1.329,1.319,.309,0x787e7a,11,tin)
}
function build(ctx,g,p){
 const r=g.b.rings[0],jade=p.jade
 const A=r[0],B=r[1],C=r[2],D=r[3]
 const H=p.H
 const under=[B[0],B[1]-2.041],end=[C[0],C[1]-2.182]
 const body=[A,under,end,C,...r.slice(3)]
 g.extrude([r],.051,.656,0xb4a18d,brick,0xb7a58f,stone)
 g.extrude([body],base,H-base-.031,0xdbd6c6,wall,jade?0x928f85:0x93948a,roof)
 screenWall(ctx,g,A,under,p)
 rule(g,under,end,L=>flank(ctx,g,L,p,'under'))
 rule(g,end,C,L=>flank(ctx,g,L,p,'return'))
 // The recessed vented wall sits behind a curved glazed gallery. A short
 // return turns across the entrance at the end of the spiral stair.
 const P=point(A,B,.452),Qb=[B[0]-.211,B[1]+.113]
 barrel(ctx,g,P,Qb,p)
 barrel(ctx,g,Qb,[C[0]+1.544,C[1]+.049],p)
 elbow(g,P,Qb,[C[0]+1.544,C[1]+.049])
 rule(g,A,B,W=>entrance(ctx,g,W,p))
 // Main dining wings: the jade hall has a deeper raised landing.
 for(let i=2;i<r.length;i++){
    const next=r[(i+1)%r.length]
    const which=i===r.length-1?'north':i===r.length-2?'east':
       (jade?i===5:i===3)?'terrace':'flank'
    rule(g,r[i],next,L=>flank(ctx,g,L,p,which))
 }
 // Handrails from the gallery stair along the lower ramp.
 rule(g,B,C,L=>{
    const w=L-.433
    for(const side of duo){
       const z=side*1.027
       row(9,w/9,x=>post(g,x,base,z,.069,.973,.068,0x747c78,tin))
       for(const y of [1.024,1.297,1.624])slab(g,0,y,z,w+.262,.073,.073,silver,tin)
    }
    for(const s of duo)ctx.garden.border(g,s*L*.271,2.137,L*.384,s<0?1:3,1.241)
 })
 roofGrid(g,p)
 kitchen(g,p)
}
export function links(ctx){
 for(const id of [654,655]){
    const g=craft(ctx,id,'link-'+id),jade=id===655
    const p={jade,H:8.112,x:jade?-12.939:-12.796,z:jade?-6.53:-4.566}
    build(ctx,g,p)
    g.emit()
 }
}
