// Six stepped residence halls along Heqing Road. The two sharp ends really
// are different: the northwest gallery opens to the north and the southeast
// one to the south. A pair of triangular returns cuts the measured outline.
import {craft,buildings,level,skin,top,slab,post,panel,lip,bridge,duct,lamp,stair,grille,housing,plate,
  drop,row,rule,point,duo,PI,Q,abs,min,max,round,sin,pick,tint,concrete,curtain,roof,stone,brick,wall,
  tin,shade,lead,steel,ink,light,paving} from './dormsKit.js'
import {glassCanopy,glassDoor,doorLamp,towel} from './dormsJoinery.js'
const ivory=0xf1eddf,silver=0xd1d1c7,smoke=0x3d5260,iron=0x626f77,zinc=0x929c9c,pale=0xb0afa6,
   sand=0xb8ac97,blue=0x3e607b,moss=0x506959,silverGrey=0x9ca19e
const H=39,base=2.758,lipHeight=.933,ceiling=H-lipHeight,rise=(ceiling-base)/11
const palette=[0x536168,0x466174,0x54626d,0x425766,0x475a64,0x4b5b63]
export const residences=[[420,18],[639,19],[640,20],[641,21],[642,22],[643,23]]
export function orient(id){
 const ring=buildings[id].rings[0]
 const order=(id===639||id===640)?[ring[3],ring[0],ring[1],ring[2]]:ring
 const [NW,SW,SE,NE]=order
 // Stop the long elevation where the triangular balcony begins.
 const F=point(NW,SW,.339),J=point(SE,NE,.33)
 const U=point(NW,NE,(F[0]-NW[0])/(NE[0]-NW[0]))
 const V=point(SW,SE,(J[0]-SW[0])/(SE[0]-SW[0]))
 return {order,NW,SW,SE,NE,F,J,U,V}
}

function rail(g){
 // Long woven grilles in front of the sills. Opaque bands hold their
 // value across the whole compound when individual wires are sub-pixel.
 level(g,184,()=>{
    skin(g,0,.156,.074,2.992,.091,0x606971,tin)
    skin(g,0,.776,.071,2.991,.092,0x707e86,tin)
    lip(g,0,1.078,.079,3.044,.059,.116,0xb6bebe,tin)
    row(4,.739,x=>skin(g,x,.016,.067,.045,1.055,0xa8aeaf,tin))
 })
 level(g,84,()=>{
    for(const y of [.344,.514,.614,.935])skin(g,0,y,.071,2.99,.031,0x68777e,tin)
    row(13,.224,x=>skin(g,x,.017,.057,.023,1.044,0xa1abac,tin))
    for(const s of duo)skin(g,s*1.433,.023,.091,.057,1.024,pale,tin)
 })
}
function alternating(g){
 level(g,184,()=>{
    skin(g,0,.08,.073,2.971,.092,0x57646d,tin)
    skin(g,0,.679,.063,2.966,.093,0x62707a,tin)
    lip(g,0,1.089,.089,3.089,.056,.116,0xc1c6bd,tin)
    for(const s of duo)skin(g,.659*s,.015,.087,.071,1.136,0xb5b8b8,tin)
 })
 level(g,84,()=>{
    row(12,.243,x=>skin(g,x,.083,.049,.044,.982,0x69767b,tin))
    for(const h of [.244,.413,.584,.871])skin(g,0,h,.071,2.955,.041,0xbbc0be,tin)
 })
}
function smallWindow(g){
 level(g,146,()=>{
    skin(g,0,.039,.019,.062,1.658,steel,tin)
    skin(g,0,1.292,.02,1.427,.071,steel,tin)
    lip(g,0,.021,.133,1.538,.073,.151,0xd7d8cd,tin)
 })
 level(g,84,()=>{
    for(const v of duo){
      skin(g,v*.71,.029,.022,.054,1.573,0x858b89,tin)
      skin(g,v*.598, .49,.033,.038,.19,0xbeb6a7,tin)
    }
 })
}
function bedroomBank(ctx,g,breadth,f,n,theme){
 const w=breadth/n
 const c=theme.col,screen=theme.screen
 const tall=theme.n===23||theme.n===18
 const levelOne=f?theme.brick:0x9a6354
 const glass=pick(g.rand,palette)
 const windows={...concrete,style:'normal',ww:f?.416:.494,wh:f?.544:.529,
      glass,trim:f?0x898e8b:0x93958c}
 g.facade(0,base,.322,breadth,rise,1,n,levelOne,0,windows)
 g.facade(0,base+rise,.322,breadth,rise*10,10,n,c,0,windows)
 // The bands wrap just short of the stair and have independent fastenings.
 for(let j=0;j<11;j++){
    const y=base+j*rise,h=f?1.181:1.082
    const metal=tint(screen,.978+.034*sin(j*4.064+.361*theme.n))
    const Z=f?.556:.522
    lip(g,0,y-.222,Z,breadth+.055,h,.706,j===0&&!f?0x8e6355:metal,tin)
    skin(g,0,y-.391,.336,breadth,.194,j<2?0x7c5148:0x9ba09e,shade)
    lip(g,0,y+h-.265,Z+.083,breadth+.052,.137,.154,0xadb3b3,tin)
    level(g,267,()=>{
       lip(g,0,y-.229,Z+.034,breadth+.013,.084,.119,iron,tin)
       skin(g,0,y+.411,Z+.018,breadth,.061,iron,tin)
    })
    row(n,w,(u,i)=>{
       const alternate=((i+theme.n*3+j*7)%7)<2
       ctx.modules.repeat(alternate?'i-grate-split':'i-grate',alternate?alternating:rail,g,u,y-.196,Z,0,min(w/3.001,1.086))
       ctx.modules.repeat('i-window',smallWindow,g,u,y+.771,.351)
       if(f&&g.rand()<(tall?.067:.034))towel(ctx,g,u+.33*(g.rand()-.5),y+.983,Z+.095)
    })
 }
 row(n+1,w,(x,i)=>{
    const boundary=i===0||i===n
    const colour=boundary?ivory:0xc9cbbe
    panel(g,x,base-.104,.683,boundary?.258:.077,ceiling-base+.122,boundary?.774:.714,colour,boundary?wall:tin)
    if(!boundary&&i%5===3){
       level(g,184,()=>{
          panel(g,x+.116,base+.062,.661,.139,ceiling-base-.049,.291,0x898f8a,tin)
          skin(g,x+.106,base+.049,.67,.048,ceiling-base,0xb8b8aa,tin)
       })
    }
 })
 for(const s of duo)panel(g,s*(breadth*.5-.016),base,.395,.181,ceiling-base,.481,ivory,wall)
 lip(g,0,ceiling-.271,.843,breadth+.461,1.167,1.021,ivory,stone)
 lip(g,0,H-.199,.943,breadth+.522,.23,1.38,silver,tin)
}

function lounge(ctx,g,L,theme,front){
 const main=theme.n===23
 const {n}=theme
 const shortCanopy=front&&(n===18||n===21)
 const metal=front?0x536775:0x626e72
 g.facade(0,.119,.894,L, H-.647,12,4,0x384b5b,0,{...curtain,glass:0x384e61,trim:0x577486})
 for(const s of duo){
    panel(g,s*(L*.5-.171),.114,1.093,.387,H-.276,1.293,0xe1e0d7,wall)
    lip(g,s*(L*.5-.307),1.713,1.161,.137,H-2.05,.212,silver,tin)
 }
 for(let j=0;j<12;j++){
    const y=base+j*rise
    lip(g,0,y-.208,1.075,L-.281,.267,.478,0x53656f,tin)
    level(g,184,()=>skin(g,0,y+.652,.939,L-.263,.073,0x89959a,tin))
 }
 row(7,(L-.51)/8,(x,j)=>{
    const centre=j===3
    panel(g,x,2.424,centre?1.107:1.034,centre?.14:.084,H-2.619,.154,metal,tin)
    level(g,146,()=>skin(g,x+.036,2.512,centre?1.116:1.049,.029,H-2.728,0x95a3a5,tin))
 })
 lip(g,0,H-.574,1.146,L+.281,.585,1.436,silver)
 const canopy=shortCanopy?1.541:main&&front?4.168:2.263
 const W=main&&front?11.619:8.666
 // Short canopies face the two dining halls in the narrowest slots.
 const z=1.163
 slab(g,0,.038,z+.342,W-.879,.313,1.447,sand)
 stair(g,0,.143,z+1.039,W-.734,.204,.489,2)
 glassDoor(ctx,g,0,.344,z,6.046,2.646,0x435769,6,main?0:1)
 glassCanopy(g,0,3.083,z-.11,W,canopy,7)
 if(main&&front){
   for(const s of duo)g.frame(s*5.233,z+canopy-.551,0,()=>{
      g.cyl(0,.124,0,.176,.155,2.894,0xacb0a8,9,tin)
      g.cyl(0,.091,0,.252,.228,.434,0x8e9088,9,stone)
   })
   lip(g,0,2.931,z+canopy+.11,W+.331,.453,.588,ivory)
   plate(g,'国际学生公寓总服务台',0,3.184,z+canopy+.15,8.437,.863,blue,0xffe9bf)
   plate(g,'Reception',4.448,1.681,z+.037,2.047,.441,moss,0xece5d0)
 }else if(front){
    plate(g,'紫荆公寓 '+n+' 号楼',0,3.056,z+canopy+.051,5.317,.796,blue,0xffefc8)
 }
 for(const v of duo)doorLamp(ctx,g,v*3.593,2.299,z+.185,.736,front?0:1)
}

function ports(ctx,g,W,f,n,theme){
 // The basement edge is dark; brick windscreens, a side lobby and a
 // colonnade of bicycles are visible through the separate column lines.
 const {bikes}=ctx.garden
 const N=max(3,round(W/6.371)),L=W-.841
 const d=L/N
 top(g,0,.133,-2.047,W,5.584,0x877e72,paving)
 ctx.garden.clear(g,0,-2.047,W,5.584,false)
 skin(g,0,.109,-3.698,W,.764,0x765145,brick)
 skin(g,0,.82,-3.699,W,1.853,0x514644,shade)
 lip(g,0,2.338,.574,W,.367,1.031,theme.brick,brick)
 for(let i=0;i<=N;i++){
    const X=(i-.5*N)*d
    post(g,X,.072,.047,.472,2.46,.592,theme.brick,brick)
    level(g,184,()=>{
       panel(g,X,.123,.403,.542,.49,.722,0xb19984,stone)
       panel(g,X,2.061,.497,.586,.223,.829,0xab937e,stone)
    })
    if(i===N)continue
    const u=X+d*.5
    if(i===0||i===N-1){
       g.facade(u,.211,-.619,d,2.117,1,3,0x97624d,0,
          {...concrete,glass:0x485862,trim:0xbbb3a6,ww:.68,wh:.614})
       lip(g,u,1.837,.153,d-.317,.187,.843,0xbb9a7f)
       level(g,184,()=>grille(g,u,.371,-.562,d*.723,.339,0x635f56,2))
    }else if(i%4!==3){
       bikes(g,u,-1.345,5,0,.166,f?1:-1,false)
    }else{
       g.facade(u,.147,-1.491,d,2.126,1,3,0x605b55,0,{...curtain,glass:0x47565d})
    }
    if(i%2===0){
       skin(g,u,2.352,.581,1.192,.073,0xffe6b8,light)
       lamp(ctx,g,u,2.27,.571,.612,1)
    }
 }
}
function longFace(ctx,g,P,Q0,front,theme){
 const X=.439,width=8.37
 rule(g,P,Q0,L=>{
    const tx=(X-(P[0]+Q0[0])*.5)*L/(Q0[0]-P[0])
    for(const side of duo){
       const inner=tx+side*width*.5
       const outside=side*L*.5
       const W=abs(outside-inner)
       const n=round(W/(front?3.182:3.26))
       g.frame(.5*(inner+outside),0,0,()=>{
          bedroomBank(ctx,g,W,front,n,theme)
          ports(ctx,g,W,front,n,theme)
       })
    }
    g.frame(tx,0,0,()=>lounge(ctx,g,width,theme,front))
 })
}

function gable(ctx,g,P,Q0,western,theme){
 const {n}=theme
 rule(g,P,Q0,L=>{
    const h=ceiling-base
    const count=2
    const W=L*.57
    const x=L*.13
    const style={...concrete,ww:.318,wh:.493,glass:0x465465,trim:0x837872}
    g.facade(x,base,.018,W,rise,1,count,theme.brick,0,style)
    g.facade(x,base+rise,.018,W,h-rise,10,count,ivory,0,style)
    skin(g,0,base,.01,L,rise,theme.brick,brick)
    for(const s of duo)panel(g,s*(L*.5-.137),.121,.246,.33,H-.218,.472,ivory,wall)
    lip(g,0,ceiling-.265,.333,L+.313,1.064,.562,ivory)
    lip(g,0,H-.209,.412,L+.481,.221,.737,silver,tin)
    level(g,184,()=>{
       for(let j=0;j<11;j++){
          const y=base+rise*j
          skin(g,0,y-.054,.017,L,.05,j?0xd7d5c8:0x8f5645,wall)
          for(const u of [x-W*.25,x+W*.25])lip(g,u,y+rise*.223,.151,W*.181,.111,.173,j?0xc1c2b7:0x8e5e53)
       }
    })
    panel(g,0,.118,.084,L,base-.115,.548,theme.brick,brick)
    lip(g,0,.111,.171,L,.663,.469,0xb59e88)
    if(western){
       glassDoor(ctx,g,0,.332,.146,3.408,2.495,0x553d39,4)
       glassCanopy(g,0,2.853,.032,5.057,1.635,4,0x9a9688)
       slab(g,0,.091,.629,4.634,.241,1.261,sand)
       stair(g,0,.095,1.253,4.77,.233,.559,2)
       plate(g,String(n),2.954,4.491,.164,1.492,1.217,blue)
       doorLamp(ctx,g,-2.3,2.109,.275)
       ctx.garden.pad(g,0,2.231,6.492,4.694,0xbcaa96,.103)
    }else{
       grille(g,0,.827,.143,3.621,1.319,0x6f6b61,6)
       drop(g,L*.5-.551,.202,H-.871,silverGrey)
    }
 })
}
function openCorner(ctx,g,P,F,U,north,theme){
 const h=ceiling-base
 // Leave actual gaps all the way through both open edges of every balcony.
 rule(g,U,F,W=>{
    g.facade(0,base,.132,W,h,11,2,silver,0,{...concrete,ww:.824,wh:.702,glass:smoke,trim:0x6d7680})
    panel(g,0,.141,.163,W,base+.133,.289,theme.brick,brick)
    grille(g,0,.75,.228,W*.711,1.386,0x807568,5)
 })
 const triangle=[P,F,U]
 for(let j=0;j<=11;j++){
    const y=base+j*rise
    const k=j===11
    const c=j===0?theme.brick:ivory
    const h=k?.949:j===0?.977:1.008
    g.cap([triangle],y-.249,0xaaa997,stone)
    g.cap([triangle],y+h-.263,k?0xa1a098:0xb5b3a8,k?roof:stone)
    for(const [A,B] of [[P,F],[U,P]]){
       rule(g,A,B,L=>{
          lip(g,0,y-.249,.067,L+.065,h,.159,c,wall)
          lip(g,0,y+h-.271,.138,L+.147,.096,.389,k?silverGrey:silver,tin)
          level(g,184,()=>{
             if(k)return
             lip(g,0,y+h-.079,.046,L,.061,.163,zinc,tin)
             for(const v of duo)skin(g,L*.433*v,y+h-.252,.077,.044,.229,lead,tin)
          })
       })
    }
 }
 g.extrude([triangle],.113,base-.255,theme.brick,brick)
}

function sunshade(g,x,y,z,w,d){
 // Wide projecting white comb against the sky of each lift head.
 g.frame(x,z,0,()=>{
    for(const side of duo){
       slab(g,side*(w-.273)*.5,y-.063,d*.5,.29,.302,d+.104,silver,tin)
       g.frame(side*w*.372,0,0,()=>{
          post(g,0,y-1.643,1.426,.213,1.641,.211,pale,tin)
          bridge(g,[0,y-1.678,.041],[0,y-.073,d*.642],.198,.181,0x9ba29f,tin)
       })
    }
    for(const Z of [.078,d-.087])slab(g,0,y-.239,Z,w+.118,.451,.364,ivory)
    row(11,(w-.547)/11,u=>slab(g,u,y,d*.5,.216,.217,d-.324,0xe7e7de,tin))
    level(g,146,()=>{
       for(const Z of [d*.334,d*.677]){
          slab(g,0,y-.122,Z,w-.324,.184,.142,lead,tin)
       }
       row(6,w/6,x=>skin(g,x,y-.112,d+.078,.047,.212,pale,tin))
    })
 })
}
function lift(g,theme){
 const D=g.b.d,W=8.575,z=-1.659,Y=H+3.775
 const x=2.906
 slab(g,x,H-.862,z,W,4.663,8.773,ivory,wall)
 slab(g,x,Y,z,W+.312,.171,9.113,silver,wall)
 top(g,x,Y+.173,z,W-.398,8.284,0x86877f,roof)
 for(const s of duo){
    g.frame(x,z+4.39*s,s>0?0:PI,()=>{
       const y=H+.167
       row(3,2.038,u=>grille(g,u,y+.891,.039,1.299,1.086,0x727d7c,4))
       lip(g,0,Y-.554,.122,W+.093,.146,.318,silver)
       if(s===1){
          g.facade(0,H-.267,.223,W-.644,2.774,1,3,0xdddaca,0,{...concrete,glass:smoke,wh:.719,ww:.371})
          sunshade(g,0,Y-.539,.043,W+.612,D*.5+1.891)
       }
    })
    g.frame(x+W*.5*s,z,-Q*s,()=>{
       panel(g,0,H-.692,.148,2.941,2.788,.249,0xb9b6a7,stone)
       panel(g,0,H-.681,.263,2.237,2.628,.194,0x84827a,tin)
       level(g,146,()=>{
          skin(g,0,H-.501,.277,.084,2.422,steel,tin)
          skin(g,0,H+.407,.288,.442,.111,silver,tin)
       })
    })
 }
 // The darker pocket to the west contains a second shaft and paired ducts.
 slab(g,-4.716,H-.769,-.618,6.183,1.317,8.361,0x9b9d93,tin)
 slab(g,-4.689,H+.539,-.629,6.341,.153,8.483,silver,tin)
 top(g,-4.711,H+.704,-.601,5.932,8.117,0x788480,roof)
 housing(g,-4.632,H+.725,-1.349,3.531,4.291,1.284,0xb9b9ac,0x777c7a)
 level(g,184,()=>{
    for(const s of duo){
       duct(g,-4.723+s*.981,H+.782,.739,-4.723+s*.981,2.444,.782,.723,0x838986)
       g.cyl(-4.688,H+2.121,-1.334+s*1.025,.784,.764,.139,zinc,11,tin)
       g.cyl(-4.699,H+2.252,-1.313+s*1.033,.622,.592,.057,ink,11,shade)
    }
    row(4,.499,x=>g.cyl(x+5.312,Y+.141,-3.666,.094,.101,.839,silverGrey,6,tin))
 })
}
function endShaft(g,x,z){
 slab(g,x,H-.78,z,3.686,2.164,5.637,ivory)
 slab(g,x,H+1.369,z,3.872,.238,5.853,silver)
 top(g,x,H+1.611,z,3.169,5.186,0x696e6c,roof)
 for(const s of duo)g.frame(x,z+2.842*s,s<0?PI:0,()=>{
    grille(g,0,H+.233,.032,2.516,.883,0x7c7972,4)
 })
 level(g,184,()=>{
    for(const s of duo)slab(g,x+s*1.489,H+1.604,z,.128,.174,5.328,0xb8b4a6,tin)
    slab(g,x,H+1.593,z,3.151,.212,.124,0xa9a395,tin)
 })
}
function crown(g,o,t){
 const {NW,SW,SE,NE}=o
 const {n}=t,deck=H-.736
 const fresh=n===20,chain=n>18&&n<23
 g.cap([o.order],deck,t.roof,roof)
 for(const [A,B] of [[NW,SW],[SW,SE],[SE,NE],[NE,NW]])rule(g,A,B,L=>{
    slab(g,0,deck-.118,-.092,L+.211,.842,.308,0xbfbeb3)
    slab(g,0,H-.073,-.107,L+.371,.125,.499,silver,tin)
    level(g,184,()=>{
       const n=round(L/2.353)
       row(n,L/n,u=>top(g,u,H+.058,-.113,.027,.508,0x94958c,tin))
    })
 })
 lift(g,t)
 endShaft(g,SW[0]-.692,-2.286)
 endShaft(g,NE[0]-.861,-2.179)
 for(const s of duo){
    if(chain){
       const L=s===-1?29.273:27.545
       const x=s*(9.139+L*.5)
       const shade=fresh?0xc1c1b8:0xbcbba8
       for(const z of [-3.537,3.516]){
          if(!fresh&&z<0)continue
          duct(g,s*9.162,deck+.128,z,s*(9.097+L),z,1.243,fresh?.844:.498,shade,2.396)
       }
       if(fresh){
          const w=3.571
          row(7,w,(u,j)=>{
             const X=x+u
             slab(g,X,deck+.047,0,w-.173,.793,3.957,0x9da9a5,tin)
             slab(g,X,deck+.842,0,w-.082,.135,4.014,0xc1c8c3,tin)
             top(g,X,deck+.992,0,w-.226,3.663,0x8b9c9f,tin)
             level(g,184,()=>{
                row(5,.623,q=>top(g,X+q,deck+1.011,0,.049,3.648,0xc2cac7,tin))
             })
          })
       }else{
          for(const j of [1,3,7]){
             const X=s*(9.628+3.291*j)
             housing(g,X,deck+.037,-4.342,3.217,1.261,.807,0xaeaea3,0x807f77)
          }
          duct(g,s*11.240,deck+.151,-4.494,s*35.397,-4.494,.893,.464,0xacb1ad)
       }
    }else{
       const m=s<0?2:4
       for(let j=0;j<m;j++){
          const u=s*(12.273+j*5.557)
          for(let k=0;k<3;k++){
             if(s===-1&&k===0)continue
             const z=2.683*k-3.779
             slab(g,u,deck,z,1.123,.533,1.157,0xadaca2,tin)
             slab(g,u,deck+.536,z,1.304,.16,1.276,0xc4c0b4,tin)
             level(g,184,()=>top(g,u,deck+.706,z,.867,.922,0x707976,tin))
          }
       }
    }
 }
}
export function international(ctx){
 for(const [id,n] of residences){
    const g=craft(ctx,id,'residence-'+id)
    const o=orient(id),{F,J,U,V,NW,SW,SE,NE}=o
    const t={n,col:[0xeee9de,0xede9dd,0xe6e4d9,0xe9e5da,0xf1eddd,0xf0ebde][n-18],
       screen:[0x91989c,0xaab1b1,0xb6b9b5,0xa1a9ae,0xa9aeb0,0x9ca4a9][n-18],
       brick:[0xb46756,0xb36955,0xad6351,0xb76450,0xb35b4a,0xac5947][n-18],
       roof:n===20?0xadb5ad:n===18?0x9b9c8b:n===23?0x81867c:0x848a7f}
    // The wedge balcony fronts stop and turn. Keep a full cap only on
    // the roof, above the open piloti and the actual corner terraces.
    g.extrude([[U,F,SW,V,J,NE]],base-.183,H-base-.642,t.col,wall,t.roof,roof)
    openCorner(ctx,g,NW,F,U,true,t)
    openCorner(ctx,g,SE,J,V,false,t)
    gable(ctx,g,F,SW,true,t)
    gable(ctx,g,J,NE,false,t)
    longFace(ctx,g,SW,V,true,t)
    longFace(ctx,g,NE,U,false,t)
    crown(g,o,t)
    g.emit()
 }
}
