// Guan Zhaoye's 5 m structural bay. At reading level the three lights
// share a shallow, pale, scalloped hood. The upper windows have two
// opening leaves under one fixed transom. The old hall's heavy corbels
// and semicircular red arches stop on the other side of the court.
import {k,c,sides,Q,ceil,floor,max,vary,tint,row,level,along,slab,bead,skin,wallPanels,pane,rect,
        pick,masonry,lamp,rainpipe} from './stacksKit.js'
import {ring} from './stacksArches.js'

export const red=0xc57958, sienna=0xb86a4e, pale=0xddd1be,ash=0xb6ab9b,iron=0x383b3b,sky=0x596f7a
export const cap=[0,0,10.765,12.042,17.032]
const low=.688
const shades=[0x3d5361,0x507481,0x4e6471,0x4a6169,0x425867,0x557782]

function hood(g,x,spring,w){
 const h=.719,p=w*.5+.154
 // Keep the same arc on the wall, the outer arris and the intrados.
 const A=(u,d)=>[x+u*p,spring+.242*(1-u*u),d]
 const B=(u,d)=>[x+u*p,spring+h,d]
 const length=.183
 level(g,184,()=>{
    for(let j=0;j<6;j++){
       const a=j/3-1,b=(j+1)/3-1
       g.quad(A(a,length),A(b,length),B(b,length),B(a,length),pale,k.stone)
       g.quad(A(a,length),A(a,-.204),A(b,-.204),A(b,length),0xb6a792,k.stone)
    }
    for(const s of sides)g.quad(A(s,-.012),A(s,length),B(s,length),B(s,-.012),0xc8b89f,k.stone)
    g.quad(B(1,length),B(-1,length),B(-1,-.062),B(1,-.062),0xe7daca,k.stone)
 })
 level(g,-184,()=>skin(g,x,spring+.039,.018,p*1.986,h-.039,pale,k.stone))
}
function sash(g,x,y,w,h,style,lit,open=false){
 const d=style===1?.264:.194,spring=y+h-.328
 const shade=pick(g.rand,shades)
 return {outline:rect(x,y,w,h),depth:d,draw(){
    skin(g,x,y,-d,w,h,shade,lit?k.lit:k.dim)
    level(g,184,()=>{
       for(const s of sides){
          skin(g,x+s*(w*.5-.031),y,-d+.026,.068,h,iron,k.metal)
          skin(g,x,y+(s<0?0:h-.077),-d+.029,w,.079,iron,k.metal)
       }
       const a=y+h*(style===1?.781:.69)
       skin(g,x,a,-d+.032,w,.073,iron,k.metal)
       if(style!==1)skin(g,x,y,-d+.029,.059,a-y,iron,k.metal)
       if(style===1)skin(g,x,y+h*.342,-d+.031,w,.061,iron,k.metal)
    })
    level(g,84,()=>{
       bead(g,x,y-.072,-.059,w+.083,.079,.299,style===1?pale:0xad9e88)
       if(style===1){
          skin(g,x,y+h*.574,-d+.036,w,.035,0x444948,k.metal)
          skin(g,x,y+h*.348,-d+.042,w,.035,0x50514f,k.metal)
       }
       if(open)g.frame(x+w*.5-.064,-d+.081,-.647,()=>{
          skin(g,-w*.23,y+.04,0,.48*w,.664*h,0x678389,k.dim)
          for(const s of sides)slab(g,-w*.23+s*.224*w,y+.029,.002,.041,.687*h,.052,iron,k.metal)
          for(const Y of [y+.024,y+h*.662])bead(g,-w*.23,Y,.01,w*.48,.041,.049,iron,k.metal)
       })
    })
    if(style===1)hood(g,x,spring,w)
 }}
}
const typeName=['','','Periodical','Link','Reading']
const width=4.769
function bay(g,storeys,turn){
 const h=cap[storeys],wins=[],mock=[]
 const add=(x,y,w,h,style,lit,open=false)=>{
    wins.push(sash(g,x,y,w,h,style,lit,open))
    mock.push([x,y,w,h,style,lit])
 }
 row(2,1.946,(x,i)=>add(x,.964,1.237,2.226,0,i===turn))
 row(3,1.474,(x,i)=>{
    add(x,4.252,1.128,4.343,1,(i!==2||turn===2)&&turn!==0)
    if(storeys>=3)add(x,9.505,1.138,1.965,2,i+turn===3||turn===0,i===1&&turn===2)
    if(storeys===4)add(x,13.112,1.138,2.116,2,i===0||turn===1)
 })
 level(g,267,()=>wallPanels(g,width,h,wins,red,low))
 level(g,-267,()=>{
    masonry(g,0,low,0,width,h-low,red)
    for(const [x,y,w,H,style,lit] of mock)pane(g,x,y,.022,w,H,lit,sky)
 })
 if(turn===1||turn===2){
    const s=turn===1?1:-1
    level(g,184,()=>{
       slab(g,s*1.474,3.419,.053,1.295,.811,.258,0xc9b8a4)
       bead(g,s*1.474,4.179,.111,1.32,.109,.183,pale)
    })
 }
 if(storeys===4)level(g,184,()=>{
    row(3,1.474,x=>skin(g,x,15.389,.018,1.21,.162,sienna,k.brick))
 })
}

export function plinth(g,w,h,n=3,floor=.025,trim=true){
 slab(g,0,floor,-.053,w,low-floor,.319,0xb29f88)
 if(n===4)slab(g,0,h-.711,-.008,w,.742,.194,0xcabfae)
 level(g,184,()=>{
    for(const y of [3.437,...(n>=3?[9.031,11.567]:[]),...(n===4?[15.541]:[])]){
        bead(g,0,y,.01,w,.101,.103,tint(red,.931),k.brick)
    }
    if(n===4)bead(g,0,h-.861,.027,w,.131,.16,0x9e5d44,k.brick)
    if(trim)bead(g,0,h-.347,.026,w,.169,.151,0xb0694e,k.brick)
    bead(g,0,low-.093,.061,w,.104,.197,0xc1b29e)
 })
}
export function series(ctx,g,w,n,opts={}){
 const {count=max(1,floor(w/4.894)),pipe=true,brick=red}=opts
 const pitch=(w-.116)/count
 const h=cap[n]
 plinth(g,w,h,n,.017,n!==4)
 row(count,pitch,(x,i)=>{
    const turn=(i+floor(g.rand()*2)+1)%3
    ctx.put(g,typeName[n]+' '+turn,b=>bay(b,n,turn),x,0,0)
    const d=(pitch-width)*.5+.022
    for(const s of sides)if(d>0)masonry(g,x+s*(pitch*.5-d*.5),low,-.007,d+.005,h-low,brick)
 })
 for(const s of sides){
    masonry(g,s*(w*.5-.039),low,-.008,.08,h-low,brick)
    if(pipe&&w>9)rainpipe(g,s*(w/2-.356),.151,.873,h-.71,0,0xaea392)
 }
}
export function range(ctx,g,a,b,n,opt){
 along(g,...a,...b,w=>series(ctx,g,w,n,opt))
}

// A glazed entry has an independent brick arch. Its sides and the back of
// its soffit are exposed, so the warm red return is visible in silhouette.
export function arch(g,x,y,z,w,h,breadth=.264,d=.436){
 const r=w*.5,t=y+h-r,colour=0xbd684f
 ring(g,x,t,z,r,breadth,d,colour,16)
 ring(g,x,t,z-d,r,breadth,0,0xb35e4a,16)
 for(const s of sides){
    const u=x+s*(r+breadth*.5)
    g.box(u,y,z-d*.5,breadth,t-y,d,colour,0,k.brick)
    slab(g,u,y,z-d*.5,breadth+.058,.129,d+.078,ash)
    level(g,105,()=>{
       bead(g,u,t-.137,z-d*.5,breadth+.044,.093,d+.05,0xce805d,k.brick)
       skin(g,u-s*(breadth*.5-.032),y+.126,z+.009,.041,t-y-.139,0xd88463,0)
    })
 }
 level(g,105,()=>{
    ring(g,x,t,z+.019,r+.017,breadth-.026,.019,0xc77454,32,true)
    ring(g,x,t,z+.022,r-.009,.044,.047,0x985342,21)
 })
}

export function curtain(g,width,y,h,z,n,m,shade=iron,style=0){
 const step=width/n,rise=h/m
 const bars=c=>tint(shade,c)
 for(let j=0;j<m;j++){
   row(n,step,(x,i)=>{
      const light=style===2?false:style===3?(i+j+3)%4===1:style?((i+2*j+1)%5<3):j===0&&i%2===0||j===m-1&&i===2
      const tone=pick(g.rand,shades)
      pane(g,x,y+j*rise,z,step+.004,rise+.002,light,tone)
      level(g,105,()=>{
         if(i%4===1&&j>0){
            skin(g,x-step*.364,y+j*rise+.093,z+.007,.065,rise-.156,tint(tone,1.427),k.dim)
         }
      })
   })
 }
 level(g,267,()=>{
    row(n+1,step,x=>bead(g,x,y,z+.05,.086,h,.131,bars(1.17),k.metal))
    for(let j=0;j<=m;j++)bead(g,0,y+j*rise-.058,z+.058,width+.078,.117,.154,shade,k.metal)
 })
 level(g,84,()=>row(n+1,step,x=>skin(g,x+.027,y,z+.128,.02,h,bars(1.541),k.metal)))
}

export function doors(g,width,y,z,n=4,shade=iron){
 const h=2.626,pitch=width/n
 slab(g,0,y-.109,z-.079,width+.549,.123,.572,ash)
 curtain(g,width,y,h,z,n,1,shade,1)
 level(g,184,()=>{
    row(n,pitch,x=>{
      for(const s of sides)bead(g,x+s*.147,y+.812,z+.088,.034,.873,.058,0xd4a878,k.metal)
      bead(g,x,y+.041,z+.127,pitch-.031,.168,.05,shade,k.metal)
    })
    g.box(0,y+h,z-.014,width+.234,.231,.412,tint(shade,1.12),0,k.metal)
    skin(g,0,y+h-.054,z+.194,width,.052,0xe5c581,k.lamp)
 })
}
export function gardenWall(g,x,z,w,d,base,top){
 slab(g,x,base,z,w,top-base-.178,d,0xb9a48b)
 slab(g,x,top-.178,z,w+.103,.177,d+.094,0xd9cbb7)
 level(g,146,()=>{
   const n=ceil(w/.849)
   row(n,w/n,X=>skin(g,X,base+.058,z+d*.5+.012,w/n-.013,top-base-.252,vary(g,0xcab8a3,.077),k.stone),x)
   if(d>1.74)for(const s of sides){
      const m=ceil(d/1.281)
      row(m,d/m,Z=>g.frame(x+w*.5*s,Z,-Q*s,()=>{
         skin(g,0,base+.048,.017,d/m-.019,top-base-.246,vary(g,0xc8b8a7,.067),k.stone)
      }),z)
   }
 })
}
