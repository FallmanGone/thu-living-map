// West gate. The tagged building:part denotes the centre. The piers of
// the side doors complete a 17 m facade as documented by the archives.
// Local positive Z faces the avenue, with north on the left.
import {
 Q,PI,BOTH,row,vary,level,tint,cos,sin,box,B,F,bead,trim,band,lamp,orb,crest,
 STONE,IRON,WOOD
} from './schoolCraft.js'
import {wash} from './gateMasonry.js'
import {carve} from './shuimu-core.js'
import {gateLetters} from './memorialScript.js'
import {westGarden} from './memorialWestWalk.js'

const ivory=0xede1c9,warm=0xd6c5aa,cool=0xcdbfae,shadow=0x998d80,dark=0x685f54,
      bronze=0xb88b49,iron=0x355455,teal=0x417071,lead=0x38464a
const jamb=2.492,wallEnd=4.592,outer=6.562,end=8.539

// The large ashlar panels have different joints on each course. The
// narrow shadow behind each lip stays visible in the printed-map view.
function panels(g,x,y,z,w,h,n,counts,c=warm,weather=0){
 const dh=h/n
 level(g,184,()=>{
   for(let i=0;i<n;i++){
      const v=y+i*dh,m=Array.isArray(counts)?counts[i%counts.length]:counts
      row(m,w/m,(u,j)=>{
         const p=vary(g,c,.049),Z=z+.022+g.rand()*.013
         const W=w/m-.019,H=dh-.023,X=x+u
         bead(g,X,v+.012,Z,W,H,Z-z+.008,p)
         if(weather&&(i===0||i===n-1)){
            const seed=Math.round(g.x*39213+g.z*631+X*2831+v*911+j*247)
            wash(g,X,v+.017,Z,W-.014,H-.011,p,seed,i===0&&weather===1?'base':'soffit')
         }
         level(g,84,()=>F(g,X,v+H-.021,Z+.009,W,.016,tint(p,1.063),STONE))
      })
   }
 })
}
function pier(g,s,inner){
 const a=inner?jamb:outer,b=inner?wallEnd:end
 const x=(a+b)*.5*s,w=b-a,z=inner?1.569:1.381
 const y=7.302
 box(g,x,.001,0,w,y,2*z,cool)
 box(g,x,.001,0,w+.081,1.423,2*z+.213,shadow)
 box(g,x,1.418,0,w+.043,.122,2*z+.191,warm)
 for(const side of BOTH)g.frame(0,0,side>0?0:PI,()=>{
    const X=x*side
    panels(g,X,.143,z+.108,w+.061,1.262,1,2,cool,1)
    const t=X+(inner?.148:.091)*side*s,u=w-(inner?.538:.332)
    box(g,t,1.487,z+.157,u,5.543,.374,0xc8b9a0)
    box(g,t,1.431,z+.216,u+.113,2.604,.352,warm)
    panels(g,t,1.508,z+.392,u+.101,2.497,3,[2,2,3],ivory)
    panels(g,t,4.047,z+.344,u,2.972,4,[2,3,3,3],0xe6d8bf,2)
    B(g,t,7.015,z+.097,u-.075,.209,.428,ivory,.032)
    if(inner){
       // The inner strips carry up past the capitals to the shoulders.
       const k=s*side
       box(g,X-k*.742,1.487,z+.108,.203,6.124,.247,ivory)
       box(g,X-k*.428,7.13,z-.079,1.483,.668,.316,cool)
       panels(g,X-k*.428,7.135,z+.079,1.475,.639,1,2,warm,2)
       B(g,X-k*.443,7.738,z-.048,1.361,.154,.424,0xe2d0b5,.023)
       bead(g,X-k*.971,4.024,z+.014,.142,3.621,.06,0xcdb998)
    }
    level(g,146,()=>{
       for(const e of BOTH){
          const u=z*e*.481
          for(const q of BOTH)g.frame(X+q*w*.5,0,-q*Q,()=>{
             if(e===side)panels(g,u,1.551,.002,z-.013,5.514,7,2,0xd1c2ab)
          })
       }
    })
 })
 crest(g,x,y-.015,0,w, .138,2*z,w-.137,2*z-.144,0xe2d2b9)
 B(g,x,y+.095,0,w-.112,.089,2*z-.106,cool,.021)
 if(inner){
    const u=(jamb+.638)*s
    box(g,u,7.291,0,1.381,.508,3.203,0xd6c5a9)
    B(g,u,7.795,0,1.235,.14,3.083,ivory,.039)
 }
}
function soffit(ctx,g,x,y,w,d,main){
 // Square rebates, three per corner, in place of a curved arch.
 const step=main?.316:.142,pitch=main?.493:.287
 for(const s of BOTH){
    for(let j=0;j<3;j++){
       const u=x+s*(w*.5-step*(.5+.161*j)),v=y-3*pitch+j*pitch
       const b=step*(1.063+.34*j)
       box(g,u,v,0,b,pitch+.005,d-.058,cool)
       level(g,184,()=>{
          for(const k of BOTH)g.frame(u,0,k<0?PI:0,()=>{
             F(g,0,v+.011,d*.5-.023,b-.014,pitch-.025,vary(g,warm,.047),STONE)
             bead(g,0,v-.011,d*.5-.018,b+.031,.051,.079,ivory)
          })
          B(g,u,v-.018,0,b+.016,.073,d-.109,0xd2bea2,.014)
       })
    }
 }
 const n=main?3:1
 row(n,(w-.666)/n,u=>level(g,184,()=>{
   B(g,x+u,y-.049,0,.281,.064,.841,lead,.015,IRON)
   g.flat(x+u,y-.056,0,.216,.724,0xffe8ae,0,19)
 }))
 for(const s of BOTH)lamp(ctx,g,x,y-.228,s*d*.431,main?.571:.364)
}
function crown(ctx,g){
 const y=5.98,d=3.182
 box(g,0,y,0,5.192,2.376,d,warm)
 box(g,0,7.12,0,7.551,.769,2.978,cool)
 box(g,0,7.867,0,6.243,.914,2.943,0xdcc9aa)
 box(g,0,8.736,0,5.938,.314,2.824,warm)
 crest(g,0,9.031,0,5.986,.093,2.836,5.837,2.712,ivory)
 for(const s of BOTH)g.frame(0,0,s===1?0:PI,()=>{
   panels(g,0,y,d*.5,5.12,.783,1,7,warm,2)
   box(g,0,6.763,1.621,5.328,1.949,.181,0xcabaa0)
   panels(g,0,6.773,1.715,5.311,1.942,3,7,0xe3d2b3,2)
   B(g,0,8.699,1.467,5.578,.131,.516,ivory,.018)
   B(g,0,8.83,1.424,5.752,.184,.252,0xd8c9ad,.024)
   for(const side of BOTH){
     const u=side*2.874
     box(g,u,6.747,1.43,.423,1.919,.32,0xcdbba1)
     B(g,u,8.553,1.408,.458,.211,.299,warm,.021)
     level(g,105,()=>panels(g,u,6.797,1.594,.406,1.741,2,1,warm))
   }
   if(s>0){
      gateLetters(g,7.485,1.764)
      for(const a of BOTH){
         level(g,146,()=>{
            B(g,a*1.551,8.837,1.599,.394,.128,.244,lead,.017,IRON)
            g.flat(a*1.551,8.822,1.667,.328,.091,0xffe0a2,0,19)
         })
         lamp(ctx,g,a*1.496,8.537,2.119,.337)
      }
   }else{
      // Shallow mouldings survive on the campus side, without lettering.
      for(const a of BOTH)for(const u of [1.191,1.707])bead(g,a*u,6.827,1.844,.164,1.885,.156,ivory)
   }
 })
 soffit(ctx,g,0,y,jamb*2,d,true)
 for(const s of BOTH){
    const x=s*(outer+wallEnd)*.5,w=outer-wallEnd+.03
    box(g,x,3.213,0,w,2.728,2.572,warm)
    box(g,x,4.023,0,w,1.857,2.873,cool)
    B(g,x,5.866,0,w+.015,.159,2.92,ivory,.018)
    crest(g,x,6.012,0,w+.015,.121,2.916,w-.143,2.807,0xddd0b6)
    for(const s0 of BOTH)g.frame(x,0,s0>0?0:PI,()=>{
        panels(g,0,3.222,1.292,w-.028,.781,1,2,0xe6d6bc)
        panels(g,0,4.041,1.449,w-.028,1.811,2,2,0xd8c7ac,2)
    })
    soffit(ctx,g,x,3.213,w,2.592,false)
 }
}
function leaves(g){
 // Hinges attach to the stone returns. Gate leaves fold inward, revealing
 // the full depth of the jambs when looking in from the intersection.
 for(const s of BOTH)g.frame(s*(jamb-.132),.242,-s*.067-Q,()=>{
    const h=3.406
    level(g,267,()=>{
       for(const u of [-.011,2.353])box(g,u,.143,0,.089,h,.156,iron,IRON)
       for(const v of [.324,2.479,2.892,3.319])box(g,1.177,v,0,2.303,.084,.096,iron,IRON)
       row(14,.159,u=>box(g,1.177+u,.314,.011,.034,h-.229,.038,teal,IRON))
    })
    level(g,105,()=>{
       row(14,.159,u=>{
          const x=1.177+u
          g.cyl(x,3.438,0,.048,.008,.122,bronze,4,IRON)
          g.cyl(x,2.584,0,.04,.041,.071,teal,5,IRON)
       })
       for(const y of [.389,1.567,2.691])box(g,0,y,-s*.015,.139,.11,.286,lead,IRON)
       for(const v of [.411,2.422,2.995,3.277])box(g,1.185,v,0,2.321,.024,.074,0x689185,IRON)
    })
 })
}
function guardians(g){
 for(const s of BOTH)g.frame(10.024*s,2.094,.118*s,()=>{
   B(g,0,.073,0,1.801,.219,1.942,shadow,.036)
   B(g,0,.292,0,1.656,.428,1.821,warm,.046)
   B(g,0,.713,0,1.763,.094,1.951,ivory,.024)
   B(g,0,.802,0,1.671,.137,1.828,cool,.027)
   level(g,146,()=>{
      carve(g,'guardian',0,.922,0,-s*1.208,1.11,1.22)
      carve(g,s>0?'pearl':'cub',0,.923,0,-s*1.208,1.11,1.22)
      carve(g,'wovenPlinth',0,.313,0,1.252,1.245,1.259)
      trim(g,0,.367,.914,1.326,.291,.061,ivory,.037)
   })
   level(g,-146,()=>{
      g.cyl(0,.919,-.146,.511,.342,.993,0xc8b798,7,STONE)
      g.cyl(0,1.901,.033,.47,.446,.537,0xd8cca9,8,STONE)
      g.cyl(0,2.438,.078,.46,.314,.231,ivory,8,STONE)
   })
 })
}
function wings(g,ivy){
 for(const s of BOTH)g.frame(end*s,0,0,()=>{
    const W=s>0?13.81:16.23
    const wall=s*W*.5
    box(g,wall,.019,0,W,2.543,.457,0xcbbaa0)
    box(g,wall,.143,0,W,.481,.587,shadow)
    B(g,wall,2.547,0,W,.164,.631,ivory,.031)
    for(const v of BOTH)g.frame(0,0,v===1?0:PI,()=>{
       panels(g,s*v*3.531,.664,.235,7.054,1.826,3,[6,7],cool)
       for(let i=0;i<2;i++){
          const u=(i*3.201+1.62)*v*s
          if(v===1){
            box(g,u,.116,0,3.231,3.998-i*.661,.729,cool)
            B(g,u,4.071-i*.661,0,3.299,.172,.864,0xe6d9bf,.028)
          }
          panels(g,u,.184,.369,3.19,3.887-i*.661,5,[3,4],0xd9cbb3,1)
       }
    })
    if(s>0){
      ivy.cover(g,3.027,.53,3.989,[],{x:1.559,depth:.468,grade:.864,amount:.533})
      g.frame(0,1.403,0,()=>ivy.cover(g,1.84,.257,6.269,[],{x:-1.031,depth:.449,grade:.682,amount:.597}))
    }
    row(4,(W-6.459)/3,u=>{
       const X=wall+3.23*s+u
       box(g,X,.065,0,.529,2.799,.59,0xb4a389)
       B(g,X,2.851,0,.663,.172,.711,ivory,.033)
    })
 })
}
export function westGate(ctx,g,bed,ivy){
 g.frame(0,0,Q,()=>{
    for(const s of BOTH){
       pier(g,s,true)
       pier(g,s,false)
    }
    crown(ctx,g)
    leaves(g)
    guardians(g)
    wings(g,ivy)
    level(g,184,()=>{
      const x=-3.687
      B(g,x,1.829,1.987,.939,.604,.071,0xe7b047,.022,27)
      g.sign('清 华 园',x,2.242,2.032,.748,.183,dark)
      g.sign('QINGHUAYUAN',x,2.109,2.032,.493,.102,dark)
      g.sign('西 门',x,1.966,2.032,.502,.193,lead)
      for(const s of BOTH)for(const v of BOTH)orb(g,x+s*.403,2.128+v*.253,2.026,.021,shadow,IRON,5)
    })
    westGarden(ctx,g,bed)
 })
}
