// Small objects at the edge of the public squares. Some props make the
// map easier to judge in metres. Their locations are visual estimates.
import {col as F,tau,H,sides,tone,glaze,raise,lerp,band,line,stroke,bevel,turned,plaque,light,unroll} from './lotusCraft.js'
const {sin,cos,abs,round,PI,min,max,hypot}=Math
export function rubbish(g,x,y,z,a=0){
   g.detail(()=>g.frame(x,z,a,()=>{
     const metallic=0x526062,outer=0x5d655f,shade=0x242921
     bevel(g,0,y,0,.893,.104,.532,0x363c37,.016,'metal')
     for(const s of sides){
       const X=.214*s
       bevel(g,X,y+.071,0,.419,.762,.461,metallic,.026,'metal')
       bevel(g,X,y+.907,0,.437,.115,.501,outer,.038,'metal')
       g.box(X,y+.802,0,.386,.128,.411,shade,0,'metal')
       for(const t of sides){
          g.box(X+t*.18,y+.741,.032,.043,.231,.401,outer,0,'metal')
          g.frame(X,0,t===1?0:PI,()=>{
             const color=s>0?0x27638a:0x407251
             band(g,0,y+.383,.239,.264,.241,F.marble)
             band(g,0,y+.406,.246,.219,.197,color)
             g.fine(()=>{
                stroke(g,-.058,y+.442,0,y+.565,.249,.026,F.light)
                stroke(g,0,y+.565,.06,y+.442,.249,.026,F.light)
                band(g,0,y+.441,.25,.117,.022,F.light)
             })
          })
       }
     }
   }))
}
export function bench(g,x,y,z,a=0,w=2.37,dye=0x9d633e,leg=F.shadow){
   g.frame(x,z,a,()=>{
      for(const s of sides){
        bevel(g,s*w*.349,y,.044,.12,.431,.428,leg,.025,'metal')
        g.beam([s*w*.349,y+.142,-.051],[s*w*.349,y+.92,-.333],.047,leg,5,'metal')
      }
      for(let i=-1;i<=1;i++)bevel(g,0,y+.418,.163*i,w,.071,.152,tone(dye,1.013+.028*i),.014,'wood')
      for(let i=0;i<2;i++)bevel(g,0,y+.612+i*.137,-.261-.039*i,w,.119,.069,tone(dye,.97+.046*i),.011,'wood')
      g.detail(()=>{
         for(const s of sides){
            g.beam([s*w*.35,y+.418,.145],[s*w*.35,y+.651,.145],.031,leg,5,'metal')
            g.beam([s*w*.35,y+.651,.145],[s*w*.35,y+.653,-.225],.033,leg,5,'metal')
            for(const u of sides)for(let k=0;k<2;k++){
              g.cyl(s*(w*.35+u*.032),y+.484,.164*(k-.5),.012,.012,.013,F.gilt,6,'metal')
            }
         }
      })
   })
}
export function book(g,x,y,z,a,color=0x773649){
   g.fine(()=>g.frame(x,z,a,()=>{
      bevel(g,0,y,0,.495,.048,.345,color,.009,'wood')
      const p=(i,j,h)=>[i*.237,y+.047+h,j*.161]
      for(const s of sides){
        g.quad(p(0,1,.008),p(s,1,.027),p(s,-1,.027),p(0,-1,.008),F.light,'plain')
        g.quad(p(s,-1,.027),p(s,1,.027),p(s,1,0),p(s,-1,0),F.soap,'plain')
        for(let k=0;k<4;k++)g.flat(s*.116,y+.028+.046,(k-1.5)*.05,.157,.011,0xae9478)
      }
      g.flat(.014,y+.063,-.083,.018,.28,F.red)
   }))
}
export function flask(g,x,y,z,tint=0x428080){
   g.detail(()=>{
      turned(g,x,y,z,[[0,.076],[.043,.081],[.289,.077],[.331,.059],[.341,0]],tint,9,'metal')
      g.cyl(x,y+.339,z,.07,.065,.06,F.shadow,9,'metal')
      g.cyl(x,y+.287,z,.078,.077,.022,F.light,9,'metal')
   })
}
export function bag(g,x,y,z,a){
  g.detail(()=>g.frame(x,z,a,()=>{
     const color=0xb87a33
     bevel(g,0,y,0,.445,.476,.257,color,.072,'plain')
     bevel(g,0,y+.056,.136,.35,.235,.101,tone(color,.87),.032,'plain')
     bevel(g,0,y+.283,.134,.354,.029,.114,F.mahogany,.013,'wood')
     for(const s of sides)g.box(s*.127,y+.195,.194,.037,.117,.018,F.lacquer)
     g.fine(()=>{
       unroll(9,(a,b)=>{
          const p=t=>[.121*cos(PI*t),y+.441+.127*sin(PI*t),.018]
          g.beam(p(a),p(b),.016,0x674238,4,'wood')
       })
     })
  }))
}
export function pillarLight(g,lights,x,y,z,h=3.186,power=1.13,white=0){
   const brass=0xa17646,iron=0x314844
   g.frame(x,z,0,()=>{
      turned(g,0,y,0,[[0,.241],[.132,.234],[.193,.152],[.531,.136],[.715,.088],[h-.326,.073]],iron,8,'metal')
      g.cyl(0,y+h-.356,0,.16,.219,.122,iron,8,'metal')
      g.cyl(0,y+h-.248,0,.189,.244,.473,0xffe8b4,8,'lamp')
      g.detail(()=>{
         for(let i=0;i<4;i++){
           const v=PI*i*.5+.772
           g.beam([.182*cos(v),y+h-.271,.182*sin(v)],[.238*cos(v),y+h+.246,.238*sin(v)],.021,iron,4,'metal')
         }
         g.cyl(0,y+h-.279,0,.19,.214,.056,brass,8,'metal')
         g.cyl(0,y+.638,0,.119,.112,.06,brass,8,'metal')
      })
      turned(g,0,y+h+.221,0,[[0,.333],[.071,.293],[.177,.105],[.259,.064],[.376,0]],iron,8,'metal')
      light(g,lights,0,y+h,0,power,white)
   })
}
export function cartouche(g,w,y,z,h=.516,decor=0){
  // Blue reserves and pale borders recall the mineral pigments of the
  // painted tie beams. Open geometric fretwork sits below the painted part.
  g.detail(()=>{
    const c=0x24548e,a=.133,q=z+.153
    const m=y+.422*h
    band(g,0,m-h*.332,q,w-.296,h*.656,c)
    band(g,0,m+h*.261,q+.004,w-.295,.029,F.washed)
    band(g,0,m+h*.281,q+.006,w-.294,.105,F.venetian)
    for(const s of sides){
      const x=s*(w*.5-.168)
      band(g,x,y-.036,q+.009,.116,h+.012,F.indigo)
      band(g,x-.049*s,y-.019,q+.014,.018,h,F.gilt)
      band(g,x-.154*s,y,q+.016,.021,h,.0+F.mint)
      band(g,x-s*.216,y+.014,q+.017,.046,h*.91,F.red)
      const D=x-.284*s
      const u=x-s*.472
      stroke(g,D,m+.08,D-s*.096,m+.085,q+.021,.025,F.gilt)
      stroke(g,D,m+.069,D,m-.086,q+.021,.023,F.gilt)
      stroke(g,D,m-.083,u,m-.083,q+.021,.027,F.gilt)
      stroke(g,u,m-.083,u,m+.054,q+.021,.024,F.gilt)
      g.fine(()=>{
         for(let j=0;j<3;j++){
            const h=y+.103+.143*j
            band(g,x,h,q+.021,.053,.043,j===1?F.gilt:F.mint)
         }
      })
    }
    const half=Math.min(.872,w*.316),cy=m+.142
    const disc=(t,k,u)=>{
      const v=t*PI,r=.937+.089*cos(8*v)
      return [k*half*cos(v)*r,cy-k*h*.776*sin(v)*r,q+u]
    }
    for(const [k,u,bg] of [[1,.022,F.gilt],[.914,.03,F.washed],[.812,.036,decor===1?F.teal:0x467e80]]){
       unroll(12,(a,b)=>g.tri([0,cy,q+u],disc(a,k,u),disc(b,k,u),bg))
    }
    g.fine(()=>{
       const p=q+.045
       for(const s of sides){
         const X=s*.36*half,C=.446*half
         g.tri([X-C*.7,cy-.158,p],[X+C*.786,cy-.139,p],[X,cy-.013,p],F.washed)
         g.tri([X-C*.266,cy-.179,p+.004],[X+C*.62,cy-.172,p+.004],[X,cy-.063,p+.004],F.pine)
         const x=(half*.79+w*.187)*s
         if(abs(x)>w*.5-.451)continue
         band(g,x,m-.081,p,.406,.158,F.washed)
         g.tri([x-.176,m-.063,p+.004],[x+.156,m-.059,p+.004],[x+.032,m+.062,p+.004],F.teal)
       }
    })
  })
}
