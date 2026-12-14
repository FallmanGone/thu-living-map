// The brick and white infill in the 2026 winter photograph of No. 18.
// An enclosed balcony reads as a single, bright rectangular patch from
// across the courtyard. Close up it resolves into several generations of
// sliding window, a mended awning and the cage at the ground-floor window.
import {level,skin,lip,panel,drop,tint,duo,row,round,sin,stone,wall,tin,brick,steel,shade,lattice,
  concrete,pick} from './dormsKit.js'
import {vestibule,cooler,towel} from './dormsJoinery.js'
const plaster=0xe5dac1,snow=0xf1ebd8,nickel=0xbdb9aa,bar=0x756759
const base=.538,rise=3.225,doors=3.359
function copperGrille(g){
 level(g,146,()=>{
    lip(g,0,-.066,.397,1.787,.072,.383,bar,tin)
    lip(g,0,1.654,.398,1.787,.088,.394,bar,tin)
    for(const s of duo)panel(g,s*.851,.007,.396,.083,1.672,.383,bar,tin)
 })
 level(g,84,()=>{
   row(8,.19,x=>{
      skin(g,x,0,.397,.037,1.663,nickel,tin)
      skin(g,x+.033,0,.393,.019,1.664,bar,tin)
   })
   for(const y of [.452,1.244])lip(g,0,y,.406,1.675,.042,.051,nickel,tin)
   for(let j=0;j<4;j++)g.frame((j-1.5)*.392,.406,0,()=>{
      for(const s of duo){
         g.beam([0,.447,.009],[s*.197,.841,.009],.025,nickel,4,tin)
         g.beam([0,1.249,.009],[s*.197,.841,.009],.025,nickel,4,tin)
      }
   })
 })
}
function frame(g){
 level(g,184,()=>{
    for(const s of duo){
       panel(g,s*.734,.016,.053,.082,1.477,.091,plaster,tin)
       panel(g,s*.21,.006,.058,.049,1.503,.082,snow,tin)
    }
    lip(g,0,1.438,.14,1.676,.166,.178,plaster)
    lip(g,0,-.116,.181,1.655,.167,.216,plaster)
    skin(g,0,1.049,.061,1.496,.059,plaster,tin)
 })
 level(g,84,()=>{
   lip(g,0,1.605,.068,1.974,.063,.094,bar,tin)
   lip(g,0,1.671,.267,1.974,.057,.286,nickel,tin)
   for(const s of duo)panel(g,s*.836,1.549,.231,.066,.135,.219,nickel,tin)
 })
}
function timberBay(ctx,g,w,columns,col){
 const pitch=w/columns,H=rise*3
 g.facade(0,base,0,w,H,3,columns,col,0,{...lattice,style:'normal',ww:1.44/pitch,
   wh:1.48/rise,glass:pick(g.rand,[0x3d555c,0x474649,0x3a4b51]),trim:0xdad4c1})
 row(columns,pitch,x=>{
    for(let j=0;j<3;j++){
       const y=base+rise*(j+.5)-.74
       ctx.modules.repeat('putty-frame',frame,g,x,y,0)
       const p=g.rand()
       if(j===0){
          ctx.modules.repeat('window-cage',copperGrille,g,x,y-.135,.024)
          if(p<.48){
             const c=pick(g.rand,[0x626a61,0x796c5e,0x435d5f])
             lip(g,x,y+1.609,.69,2.085,.122,.729,c,tin)
             level(g,84,()=>row(6,.328,u=>lip(g,x+u,y+1.698,.664,.062,.044,.671,tint(c,1.211),tin)))
          }
       }else if(p<.491){
          cooler(ctx,g,x+(g.rand()-.5)*.62,y-.953,.014,.888)
       }else if(p>.764){
          level(g,146,()=>{
             lip(g,x,y+.206,.441,1.734,.052,.067,steel,tin)
             for(const t of duo)lip(g,x+.747*t,y+.204,.446,.041,.043,.457,steel,tin)
          })
          towel(ctx,g,x+(g.rand()-.5)*.841,y+.292,.455)
       }
    }
 })
}

function sunroom(ctx,g,W,number,name,colour,white,outer){
 const H=base+3*rise,p=.719
 const w=W-.184
 const n=round(w/1.48),pitch=w/n
 panel(g,0,.096,.112,W,H-.143,.133,colour,brick)
 vestibule(ctx,g,0,.129,name,number%2?1:-1,number)
 if(W>6.594){
   for(const s of duo){
      const x=s*(W*.5-.948)
      g.facade(x,.617,.166,1.757,2.363,1,1,colour,0,{...lattice,ww:.827,wh:.688})
      ctx.modules.repeat('window-cage',copperGrille,g,x,.959,.132)
   }
 }
 // Roof over the entrance door runs under both rooms.
 const cap=outer?0x805943:0x5d6867
 lip(g,0,3.004,p+.478,W+.133,.172,p+.622,cap,tin)
 panel(g,0,doors-.147,p,W,H-doors+.101,p+.088,white,wall)
 for(const s of duo)panel(g,s*(W*.5-.097),doors-.023,p+.132,.153,H-doors-.021,p*.3,0xd1c5ae)
 for(let j=1;j<3;j++){
    const y=base+j*rise+.647
    const dye=tint(white,j===2?1.027:.964)
    g.facade(0,y,p+.011,w,1.739,1,n,dye,0,{...concrete,ww:.969,wh:.969,
      glass:pick(g.rand,[0x596871,0x566568,0x4a5e62]),trim:plaster})
    lip(g,0,y-.087,p+.211,w+.147,.117,.243,nickel,tin)
    lip(g,0,y+1.723,p+.196,w+.184,.154,.265,plaster)
    lip(g,0,y-.958,p+.061,w,.071,.11,0xab9c85)
    level(g,184,()=>{
      for(let i=0;i<=n;i++){
         const x=(i-n*.5)*pitch
         panel(g,x,y-.018,p+.149,.106,1.749,.177,plaster,tin)
      }
      skin(g,0,y+1.204,p+.155,w,.082,snow,tin)
      row(n,pitch,(u,i)=>{
         panel(g,u,y+.018,p+.081,.052,1.172,.077,plaster,tin)
         if((i+number+j)%4===0)skin(g,u-.223,y+.261,p+.057,.423,.89,0xbeb095,shade)
      })
      if(j===1)for(const s of duo){
         const x=s*(w*.5-.796)
         g.cyl(x,y+1.76,p+.072,.042,.041,1.491,nickel,6,tin)
      }
    })
    let fitted=0
    for(let i=0;i<n;i++){
       const x=(i-(n-1)*.5)*pitch
       const q=g.rand()
       if(q<.467||i===0&&j===1){
          if(fitted<2){
             const X=x+.119*sin(i*2.741+j*5.193)
             const t=.753+.184*g.rand(),v=y-.967+.164*q
             cooler(ctx,g,X,v,p+.055,t)
             level(g,84,()=>{
                const x0=X-t*.603
                g.beam([x0,v+.654*t,p+.107],[x0,v+.396*t,p+.142],.027,nickel,4,tin)
                g.beam([x0,v+.654*t,p+.107],[x0-.067,v+.83*t,p+.064],.026,nickel,4,tin)
                lip(g,X,v-.036,p+.507,.196+t,.057,.475,bar,tin)
             })
             fitted++
          }else{
             level(g,146,()=>{
                lip(g,x,y+.031,p+.392,.938,.218,.301,0x9a5743,brick)
                lip(g,x,y+.234,p+.427,.994,.051,.337,0xd29d74,stone)
             })
             for(const s of duo)ctx.garden.plant(g,s<0?'rose':'white',x+s*.178,p+.279,.519,y+.247,.911*s)
          }
       }else if(q>.813){
          lip(g,x,y+.417,p+.419,pitch,.049,.065,bar,tin)
          for(const v of duo)lip(g,x+.432*v*pitch,y+.415,p+.425,.045,.052,.411,bar,tin)
          towel(ctx,g,x+.085,y+.429,p+.439)
       }
    }
 }
 lip(g,0,H-.312,p+.286,W+.264,.146,1.127,plaster)
 if(number%2)drop(g,W*.5-.17,p+.287,H-.377,0xc9c3b6)
}

export function enclosed(ctx,g,pitch,j,id,W,col,name){
 const side=(pitch-W)*.5
 const white=id===584?j===1?0xf6e9d4:0xe8dec8:j===0?0xefdbbf:0xe2d3b6
 const n=side>8?3:side>4?2:1
 for(const s of duo)g.frame(s*(pitch-side)*.5,0,0,()=>timberBay(ctx,g,side,n,col))
 sunroom(ctx,g,W,j+1,name,col,white,id!==584)
}
