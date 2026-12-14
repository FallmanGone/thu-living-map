// Each landing has a recessed drying balcony and a pair of windows set
// obliquely to one another. A low deck extends the first residential floor.
// The gallery is stepped to give the terminal towers their extra half level.
import {level,skin,top,post,slab,lamp,line,tint,row,duo,mix,Q,abs,min,sin,wood,shade,light,tin,stone,
  wall,putty,lead,ink,graphite,steel,concrete,curtain,lip,panel,drop,plate,rule,
  pick} from './dormsKit.js'
import {glassDoor,doorLamp,cooler,towel} from './dormsJoinery.js'
export const ground=2.942,ivory=0xeee8d8,white=0xf4efdf,cement=0xb4ac9e
const dark=0x384044,railGrey=0x6d7476
const balcony=2.715
const spec={...concrete,glass:0x394e57,trim:0x534942,ww:.675,wh:.596}
const spice=[0x526974,0x445760,0x3d535e,0x4e5255,0x50595f]
const amber=[0xd79552,0xe2b878,0xdcab5f,0xca8952]
const rust=[0xc56952,0xcd7353,0xd27862,0xbd6656]
const fronts=[0xf0eadd,0xe0d8c7,0xf6efdd,0xf1e8d4]
const sandBands=[0xb9a995,0xaba9a0,0xaea794,0xa9a298]
const berry=0x734158
// The folded rows on either side of Taoli read as two families. Keep
// the warmer oxide on Six, and a quieter, weathered red along the road.
const collegeRoofs=[
  0x586c7c,0x82939c,0x687e90,
  0x7e4c43,0x995043,0xae5743,0x8a473c,
  0x5f7486,0x84949d,0x74899a,
  0x718598,0x5c7180,0x80919a
]

export function collegeColour(number){
 const family=number<=3?0:number<=7?1:number<=10?2:3
 const red=family===1
 const accent=family%2?amber[(number+2)%4]:rust[(number+1)%4]
 const cap=collegeRoofs[number-1]
 const eave=(number<4?21.64:21.92)-1.427
 return {number,family,red,cap,eave,high:eave+2.854,accent,top:fronts[family],
       belt:sandBands[family],fold:red?1.714:1.631,rise:(eave-ground-.136)/6}
}

// One bracket, balcony and loggia rail are reused across all storeys.
function railing(g){
 level(g,267,()=>skin(g,0,.895,.213,balcony+.074,.079,0x778082,tin))
 level(g,146,()=>{
    top(g,0,.974,.168,balcony+.074,.09,0x778082,tin)
    for(const s of duo)skin(g,s*(balcony*.5-.063),0,.193,.064,.923,railGrey,tin)
    for(const y of [.104,.38,.657])skin(g,0,y,.211,balcony+.027,.033,railGrey,tin)
 })
 level(g,84,()=>{
    for(const s of duo)skin(g,s*.479,.111,.219,.04,.821,0x97998d,tin)
    lip(g,0,.976,.221,balcony+.062,.026,.068,0xb7b7a7,tin)
 })
 level(g,65,()=>{
    for(let j=-4;j<=4;j++)skin(g,j*.276,.078,.197,.026,.797,0xa39c91,tin)
 })
}
function ledge(g){
 level(g,267,()=>{
    lip(g,0,-.168,.277,1.661,.209,.299,0xb1a392,stone)
    skin(g,0,-.284,.053,1.609,.123,0x8a7b6d,shade)
 })
 level(g,105,()=>{
    lip(g,0,.012,.314,1.746,.071,.226,0xe2d4bf,tin)
    for(const s of duo)skin(g,s*.818,-.168,.28,.079,.234,0xcbbdae,stone)
 })
}
function handle(g){
 level(g,146,()=>{
    skin(g,0,.027,.039,.062,1.573,dark,tin)
    skin(g,0,1.233,.049,1.544,.087,dark,tin)
 })
 level(g,84,()=>{
    for(const s of duo)skin(g,s*.755,.014,.054,.055,1.629,0x656966,tin)
    lip(g,0,1.596,.131,1.576,.074,.169,0x8d8f8c,tin)
 })
}
function airwell(g){
 level(g,184,()=>{
    lip(g,0,0,0,.527,.551,.069,0x948b80)
    skin(g,0,.077,.012,.413,.399,0x384141,shade)
 })
 level(g,84,()=>{
    for(let j=0;j<3;j++)lip(g,0,.123+.142*j,.044,.393,.022,.057,lead,tin)
 })
}
function flowers(ctx,g,w,y){
 const x=(g.rand()-.5)*1.21
 slab(g,x,y+.107,.129,.836,.182,.244,0x99654a,wood)
 const f=pick(g.rand,['apricot','lilac','white','rose'])
 for(const s of duo)ctx.garden.plant(g,f,x+.188*s,.166,.45+g.rand()*.172,y+.142)
}
function straightWindow(ctx,g,w,p,j,kind){
 const {rise,accent,top:col,belt}=p
 const narrow=kind===2,deep=kind===1,angle=kind===0
 const glass=pick(g.rand,spice)
 const ww=deep?.889:narrow?.498:min(.764,1.626/w)
 const opts={...spec,glass,ww,wh:deep?.826:narrow?.576:.587}
 // The split at two courses is visible even at the far cutoff.
 if(!deep){
    g.facade(0,ground,0,w,2*rise,2,1,accent,0,opts)
    g.facade(0,ground+2*rise,0,w,4*rise+.146,4,1,col,0,opts)
 }else{
    g.facade(0,ground,0,w,6*rise+.116,6,1,0x776d65,0,{...curtain,glass:0x344650,trim:0x7f796d})
 }
 for(let f=0;f<6;f++){
    const y=ground+rise*f
    const band=tint(belt,.974+.036*sin(j*31+f*7))
    if(!deep){
       skin(g,0,y-.178,.012,w+.015,.516,band,wall)
       level(g,146,()=>lip(g,0,y+.294,.054,w,.055,.081,tint(band,1.108),wall))
       if(angle){
          if(f>=2&&j%3!==2)ctx.modules.repeat('college-sill',ledge,g,0,y+.613,.008)
          ctx.modules.repeat('college-sash',handle,g,0,y+.631,.007)
       }else if(narrow&&f<3){
          level(g,105,()=>skin(g,w*.332,y+2.179,.032,.211,.209,0x6d6860,shade))
       }
    }else{
       for(const s of duo)level(g,146,()=>{
         panel(g,s*w*.438,y+.169,.091,.117,rise-.205,.184,0x867760,tin)
       })
    }
 }
}
function windowTower(ctx,g,w,p,j,big){
 const {rise,eave}=p,H=eave+(big?1.097:.239),W=w*.768
 // Vertical windows and the paired white fins at the ends of each block.
 g.facade(0,.318,-.012,w,H-.296,7,2,0x58636a,0,{...curtain,glass:0x3c5462,trim:0x526069})
 for(const s of duo){
    panel(g,s*(w*.439),.149,.486,w*.221,H-.109,.597,white,wall)
    panel(g,s*(W*.525),.681,.049,.077,H-.668,.126,0x655f59,tin)
    slab(g,s*w*.451,.086,.026,w*.211,.403,.636,0xb4b09f)
 }
 for(let f=0;f<6;f++){
    const y=ground+f*rise
    skin(g,0,y-.224,.016,W+.283,.418,p.belt,stone)
    level(g,184,()=>{
       skin(g,0,y+.288,.021,.079,rise-.402,0x4a5253,tin)
       skin(g,0,y+1.839,.026,w*.866,.107,0x4a5253,tin)
       lip(g,0,y-.243,.129,w*.886,.121,.161,lead,tin)
    })
 }
 lip(g,0,H-.241,.314,w+.148,.194,.522,white)
}

function recess(ctx,g,p,j,high,back=false){
 const {rise,accent,top:col,eave,belt}=p
 const W=balcony,d=1.284
 g.frame(0,-d,0,()=>straightWindow(ctx,g,W,p,j,1))
 for(const s of duo)g.frame(s*W*.5,-d*.5,s*Q,()=>{
    skin(g,0,ground,0,d,2*rise,tint(accent,.798),wall)
    skin(g,0,ground+rise*2,0,d,4*rise+.316,tint(col,.811),wall)
 })
 for(let f=0;f<6;f++){
    const y=ground+f*rise
    const color=tint(belt,.997+.045*sin(j*7.62+f*4.23))
    lip(g,0,y-.261,.232,W+.106,.419,d+.253,color,wall)
    if(!high&&(j+f)%4!==1){
       // Small ceramic panels cover part of the railing on the lower levels.
       skin(g,0,y+.137,.239,W+.073,.376,color,wall)
    }
    ctx.modules.repeat('college-rail',railing,g,0,y+.068,.086)
    let r=g.rand()
    if(r<.476){
       towel(ctx,g,(g.rand()-.5)*1.274,y+1.077,.367)
       if(r<.095)towel(ctx,g,-.923,y+1.071,.364)
    }else if(!back&&r>.865)flowers(ctx,g,W,y)
    if((f+j)%3!==1)cooler(ctx,g,(j%2?-1:1)*.759,y+2.121,-1.187,.702)
    if(f===5){
       level(g,184,()=>{
          slab(g,0,y+rise-.203,.149,W+.118,.167,.477,ivory)
          top(g,0,eave-.229,-.512,W+.117,1.451,putty)
       })
    }
 }
}

function portal(ctx,g,p,i){
 const W=4.274,K=2.571,z=-.612
 slab(g,0,.081,-.931,5.342,.128,3.275,putty)
 ctx.garden.clear(g,0,-.931,5.342,3.275,false)
 panel(g,0,.12,z-.139,5.171,K,.828,0x8a7468)
 glassDoor(ctx,g,0,.213,z,W,2.332,ink,4)
 lip(g,0,2.477,.813,5.326,.257,1.791,ivory)
 lip(g,0,2.742,.764,5.252,.084,1.638,0x847b74,tin)
 plate(g,'紫荆 '+p.number,0,2.783,.824,3.457,.819,berry,0xffe7ba)
 for(const s of duo)doorLamp(ctx,g,s*2.478,2.057,.049,.724)
 if(i%2===0)ctx.garden.display(g,-4.116,1.174)
}
function piloti(ctx,g,w,p,high,front,enter,j){
 const z=front?-4.161:-3.017
 skin(g,0,.077,z,w,ground-.018,0x544b47,shade)
 top(g,0,.104,z*.5,w,-z+.212,0x8a7f71,stone)
 ctx.garden.clear(g,0,z*.5,w,-z+.212,false)
 top(g,0,ground-.184,z*.5,w,-z+.32,tint(putty,.657),stone)
 // One bright, broad pier beneath each tooth. The deck between them steps
 // away from the face, leaving enough room for a cycle to turn.
 const X=-w*.5+.48
 post(g,X,.111,-.446,.772,ground-.137,.962,high?ivory:p.accent,wall)
 slab(g,X,.106,-.446,.864,.209,1.08,putty)
 for(const t of [-.17,.397]){
    post(g,t*w,.103,-1.898,.398,ground-.232,.504,ivory,stone)
    level(g,146,()=>slab(g,t*w,ground-.522,-1.899,.566,.321,.707,0xd2c5ae))
 }
 lip(g,0,ground-.319,.311,w+.014,.529,2.349,ivory)
 level(g,184,()=>{
    lip(g,0,ground+.199,.341,w,.096,.184,0xd6cfc0,tin)
    lip(g,0,ground+.775,.291,w,.058,.068,steel,tin)
    for(let i=0;i<5;i++)skin(g,(i-2)*w/5,ground+.217,.294,.047,.569,steel,tin)
    skin(g,0,.788,z+.016,w-.28,.527,0x303738,shade)
    skin(g,0,2.281,z+.024,w*.486,.057,0xffcc84,light)
 })
 if(enter)portal(ctx,g,p,j)
 else if((front&&g.rand()<.801||!front&&g.rand()<.52)&&w>6){
    ctx.garden.bikes(g,.155,z+.997,front?5:4,0,.134,1,false)
    if(j%3===1)lamp(ctx,g,0,2.16,z+1.463,.468)
 }
}
export function south(ctx,g,w,p,j,high,entry,flip){
 const {eave}=p
 const A=min(2.029,w*.243),F=p.fold
 const offset=flip?-1:1
 const narrow=w-A*2-balcony
 const recessX=(w*.5-A-balcony*.5)*offset
 rule(g,[-w*.5,0],[-w*.5+A,-F],L=>{
    if(high&&!flip)windowTower(ctx,g,L,p,j,true)
    else straightWindow(ctx,g,L,p,j,0)
 })
 rule(g,[w*.5-A,-F],[w*.5,0],L=>{
    if(high&&flip)windowTower(ctx,g,L,p,j,true)
    else straightWindow(ctx,g,L,p,j,0)
 })
 g.frame(recessX,-F,0,()=>recess(ctx,g,p,j,high))
 g.frame(-offset*(w*.5-A-narrow*.5),-F,0,()=>straightWindow(ctx,g,narrow,p,j,2))
 piloti(ctx,g,w,p,high,true,entry,j)
 if(high){
    const x=flip?w*.5:-w*.5
    panel(g,x,.156,.517,.612,eave+.902,.804,white,wall)
    panel(g,x,.311,.537,.744,1.074,.882,0xc9c0a9)
    lip(g,x,eave+.421,.661,.842,.151,.968,white)
 }
 return A
}

export function northFace(ctx,g,w,p,j,high,entry,tilt){
 const Z=.077
 const {eave}=p
 const fold=tilt?.749:.216
 for(const s of duo){
    const A=[s*w*.5,-fold],B=[s*balcony*.5,Z]
    rule(g,s<0?A:B,s<0?B:A,L=>{
       if(high&&s===1)windowTower(ctx,g,L,p,j,false)
       else straightWindow(ctx,g,L,p,j,s===1?2:0)
    })
 }
 g.frame(0,Z,0,()=>recess(ctx,g,p,j,high,true))
 piloti(ctx,g,w,p,high,false,entry,j)
 if(j%3===0)drop(g,w*.5-.143,-fold+.14,eave-.281,0xb3aa96)
}

// In the south-west light the gable is often all one sees of the house.
// The staircase window broadens under the slopes into a black trapezoid.
// Its two cheeks have only three small square openings on alternate floors.
export function gable(ctx,g,w,p,end){
 const {eave,high,accent,rise,number,belt,top:col}=p
 const extra=1.086,h=eave+extra,H=high+extra
 const T=h-1.849,B=ground+2*rise+.281,cap=H-.457
 const X=w*.5,V=1.223,A=2.798
 skin(g,0,.031,-.035,w,h-.023,col,wall)
 // The white stucco is slightly warmer just below the coping.
 for(const s of duo){
    const W=X-V-.911
    const u=s*(V+.423+W*.5)
    level(g,282,()=>{
      for(let k=0;k<3;k++){
        const Y=B+k*3.562+1.91
        lip(g,u,Y-.089,.083,3.463,.139,.191,0xc1af95,stone)
        lip(g,u,Y+.839,.146,3.71,.14,.297,0xf0e5cc,stone)
        for(const v of duo)skin(g,u+v*1.754,Y+.113,.057,.102,.738,0xcaba9f,stone)
      }
      lip(g,u,B+.019,.154,W-.065,.181,.29,white,stone)
    })
 }
 skin(g,0,.214,.002,w,B-.166,accent,wall)
 skin(g,0,.028,.036,w,.647,0x999083,stone)
 skin(g,0,B-.384,.009,w,.593,belt,wall)
 level(g,146,()=>{
    for(let j=0;j<11;j++)skin(g,0,.763+j*.714,.007,w-.567,.029,tint(accent,.842),wall)
    for(const s of duo){
       const x=s*(X-.823)
       skin(g,x,.531,.036,.072,h-.567,tint(col,.87),wall)
       lip(g,x,.438,.184,.306,.22,.239,putty)
    }
 })
 lip(g,0,B-.487,.069,w,.099,.19,0x988b7d)
 g.tri([-X,h-.018,-.026],[X,h-.018,-.026],[0,H+.014,-.026],col,wall)
 g.facade(0,.366,.096,V*2,T-.351,7,2,steel,0,{...curtain,glass:0x384e5a,trim:0x51585b})
 const Y=H-.84,A1=[-V,T,.092],A2=[V,T,.092],C1=[-A,Y,.092],C2=[A,Y,.092],C=[0,cap+.256,.092]
 g.quad(A1,A2,C2,C1,0x384f5b,shade)
 g.tri(C1,C2,C,0x3e5967,shade)
 for(const s of duo){
    const x=s*(X-.286)
    panel(g,x,.476,.279,.622,h-.613,.424,belt,wall)
    panel(g,x,.037,.354,.847,.737,.493,0xa09a8d)
    panel(g,s*(V+.176),B-.374,.296,.417,T-B+.481,.498,0xbbb6a9)
    panel(g,s*(V+.166),.129,.291,.414,B-.393,.346,0x9a876d)
    line(g,s*(V+.141),T-.025,s*(A+.197),Y+.167,.089,.382,.441,cement,wall)
    line(g,0,H-.042,X*s,h-.017,.124,.288,.627,white,stone)
    line(g,0,H+.083,X*s,h+.064,.19,.123,.697,belt,tin)
    line(g,s*V,T-.129,s*A,Y,.219,.126,.133,graphite,tin)
    const K=X*.526
    for(let i=0;i<3;i++){
       const y=B+2.114+3.562*i
       row(3,min(.997,w*.061),u=>{
          const x0=s*K+u
          skin(g,x0,y,.033,.565,.519,0x414442,shade)
          ctx.modules.repeat('college-vent',airwell,g,x0,y-.022,.08)
       })
    }
    // Downpipes and the pale stone shoulder turn the corner into the first
    // deep balcony, where the higher roofline rests on a plain white pier.
    if(s*end<0)drop(g,s*(X-.789),.217,h-.228,0xb7ab98)
    level(g,184,()=>{
       lip(g,s*K,.176,.128,X-V-.463,.566,.142,putty)
       for(const y of [ground-.073,ground+rise-.128])skin(g,s*K,y,.031,X-V-.974,.109,tint(accent,.869),wall)
       for(let j=0;j<4;j++)skin(g,s*K,B+.138+(j+.533)*rise,.02,X-V-.81,.026,0xd2cabe,wall)
       skin(g,s*V*.545,.349,.154,.05,T-.397,0x748182,tin)
    })
 }
 for(let i=1;i<=7;i++){
    const y=.351+(T-.367)*i/7
    lip(g,0,y-.147,.219,V*2+.111,i===7?.314:.246,.16,belt,wall)
    level(g,146,()=>skin(g,0,y-1.171,.143,V*2,.098,0x3b4246,tin))
 }
 panel(g,0,.318,.19,.107,T-.197,.126,dark,tin)
 for(let j=1;j<=4;j++)lip(g,0,mix(T,Y,j/4)-.058,.203,mix(V,A,j/4)*2,.115,.143,graphite,tin)
 for(const s of [-1,0,1])panel(g,s*.951,T,.207,.102,cap+.119-T-abs(s)*.273,.141,graphite,tin)
 lip(g,0,.029,.721,3.086,.21,.743,putty)
 ctx.garden.clear(g,0,.477,3.291,1.066,true,true)
 glassDoor(ctx,g,0,.233,.323,2.271,2.437,dark,2)
 lip(g,0,2.745,1.171,3.266,.162,1.217,ivory)
 const x0=number===7?-.219*w*end:.273*w*end
 panel(g,x0,2.971,.249,1.643,1.674,.296,berry,tin)
 const text=String(number)
 level(g,267,()=>g.sign(text,x0,3.791,.258,number<10?.714:1.231,1.61,0xffedc9))
 doorLamp(ctx,g,1.936,1.989,.026,.72)
 level(g,146,()=>{
   g.sign('紫荆',x0,4.892,.135,1.191,.529,0xffefcc)
   for(const s of duo){
      lip(g,x0+s*.772,3.019,.266,.047,1.577,.16,0xd8b692,tin)
      lip(g,x0,3.781+.743*s,.265,1.574,.052,.117,0xd8b692,tin)
   }
 })
}
