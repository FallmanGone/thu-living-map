// 69 east • 伟伦楼. The square links over the entrance are open to
// the sun. Each bay contains four smaller triangles on either diagonal.
import {
  atelier,PI,Q,BOTH,row,list,k,sin,cos,max,round,tint,vary,M,L,level,box,bead,skin,slab,post,top,area,
  arc,face,reveal,rect,ring,port,opening,arch,roof,coping,ribbon,foyer,steps,downlight,condensers,
  roofHatch,alum,cream,brass,duct
} from './sceneEastKit.js'
import {roofRoom} from './sceneEastLanterns.js'
import {elevation,porch,air} from './sceneEastPanels.js'
const sand=0xd3c7b5,lime=0xe7decd,chalk=0xf1e9da,shell=0xdcd3c2,
 russet=0xb59685,walnut=0x72574a,flint=0x908478,rose=0xaa8c7c,
 leadGrey=0x5d5653,frame=0x655c56,warmGrey=0xc6bcae,blueGrey=0x617d84,sea=0x5c7b8c,
 patina=0x93afa0,oldCopper=0x779083,capGrey=0xb1aa9c,whiteMetal=0xd8d5cb,
 hallX=57.713,hallZ=-1.747,hallW=30.083,head=16.581,canopy=20.279,H=21.461
function graniteCourses(g,x,y,z,w,h,c=sand){
 const n=max(1,round(h/1.158)),m=max(1,round(w/1.634))
 M(g,()=>{
   row(n-1,h/n,u=>skin(g,x,y+h*.5+u,z+.011,w,.029,tint(c,.76),k.wall))
   row(m-1,w/m,u=>skin(g,x+u,y,z+.013,.023,h,tint(c,.79),k.wall))
 })
 L(g,()=>{
   for(let i=0;i<n*m*.158;i++){
     const X=x+(Math.floor(m*g.rand())-(m-1)*.5)*w/m,Y=y+Math.floor(n*g.rand())*h/n
     skin(g,X,Y+.017,z+.009,w/m-.033,h/n-.035,vary(g,c,.065),k.wall)
   }
 })
}
function font(g,title,x,y,z,w,h,light=false){
 for(const s of BOTH)g.sign(title,x+(s<0?.039:0),y-(s<0?.046:0),z+.059*s,w,h,s>0?(light?brass:0x413a34):0x827160)
}
function seal(g){
 // The main sign occupies the blank end wall at the northern end of
 // the frame. It is visible from the grass in front of the main hall.
 const w=15.594,h=17.043
 skin(g,0,.058,.029,w,h,sand,k.wall)
 graniteCourses(g,0,.162,.031,w,h-.116,sand)
 bead(g,0,.093,.051,w,.391,.311,flint)
 bead(g,0,h-.147,.038,w,.157,.259,cream,k.wall)
 font(g,'清 华 大 学',0,10.687,.197,6.754,1.417)
 font(g,'经济管理学院',0,8.48,.197,8.67,1.477)
 font(g,'SCHOOL OF ECONOMICS AND MANAGEMENT',0,6.574,.163,12.339,.664)
 font(g,'TSINGHUA UNIVERSITY',0,5.718,.163,6.835,.59)
}
function flanks(ctx,g,w,s){
 const n=3,p=w/3
 const c=0xc7bcac
 skin(g,0,.031,-.403,w,head,c,k.wall)
 for(let j=0;j<4;j++){
    const h=3.81,y=.687+h*j,d=(j===3?1.628:1.998)
    row(n,p,(u,i)=>{
       const y0=y+(j===3?1.018:.863)
       const win=rect(u,y0,p*.557,d)
       face(g,rect(u,y,p,h),[win],0,c,k.wall)
       reveal(g,win,0,.291,flint,k.stone)
       const width=p*.557
       ribbon(g,u,y0,-.289,width,d,2,{casework:trimMetal,glass:blueGrey,division:.683,jambs:1,opening:j===3?.221:.084})
       post(g,u,y0-.011,-.103,.311,d+.016,.381,rose,k.wall)
       M(g,()=>{
         bead(g,u,y0-.067,-.044,width+.091,.085,.497,flint,k.metal)
         skin(g,u,y-.052,.013,p,.047,0x8d7f6e,k.wall)
         skin(g,u-p*.5,y,.016,.029,h,0xab9b8e,k.wall)
         skin(g,u,y0+d-.092,.016,width+.05,.095,0x857767,k.wall)
       })
       if(j===2&&i!==1){
         air(ctx,g,u-.539,y0-.729,.126,0,.923)
         air(ctx,g,u+.494,y0-.75,.111,0,.964)
         if((s<0&&i>0)||(s>0&&i<1)){
           air(ctx,g,u-.524,y0-1.522,.131,0,.865)
           air(ctx,g,u+.477,y0-1.531,.154,0,.888)
         }
       }
    })
 }
 slab(g,0,.091,-.091,w,.743,.487,warmGrey)
 bead(g,0,15.926,-.112,w,.691,.521,c,k.wall)
}
const trimMetal=0xb2ab9c
function archHall(ctx,g){
 const w=8.481,v=5.34
 const r=1.823,spring=7.487
 const openingHead=opening(0,v,2*r,spring-v+r,r,14)
 const centre=[[-w*.5,.082],[w*.5,.082],[w*.5,15.917],[-w*.5,15.917]]
 const slots=[...BOTH.map(s=>rect(s*3.648,4.599,.911,10.614)),
   [[-2.939,12.962],[-2.109,12.962],[-2.109,14.379],[2.108,14.379],[2.108,12.962],
      [2.939,12.962],[2.939,15.199],[-2.939,15.199]],openingHead]
 face(g,centre,slots,.052,warmGrey,k.wall)
 for(const o of slots)reveal(g,o,.052,.36,flint,k.stone)
 for(const s of BOTH){
    ribbon(g,s*3.648,4.598,-.312,.929,10.624,1,{rows:6,casework:frame,glass:sea,division:0,opening:0})
    for(const x of [1.462,2.789])M(g,()=>skin(g,x*s,10.962,.067,.027,2.012,flint))
 }
 ribbon(g,0,12.795,-.318,6.274,2.526,6,{rows:2,casework:frame,glass:sea,division:0,opening:0})
 ribbon(g,0,v,-.315,3.701,4.076,3,{rows:2,casework:frame,glass:sea,division:0,opening:0})
 arch(g,0,spring,.116,r,r,.107,.162,frame,k.metal,16)
 for(const s of BOTH)post(g,s*r,v,.046,.131,2.167,.142,frame,k.metal)
 M(g,()=>{
   for(let j=0;j<=6;j++){
      const a=j*PI/6
      g.beam([0,spring,-.184],[r*cos(a),spring+r*sin(a),-.184],.036,trimMetal,5,k.metal)
   }
 })
 bead(g,0,15.871,.024,w,.723,.267,warmGrey,k.wall)
 skin(g,0,9.901,.069,4.61,2.673,0xb8ad9d)
 font(g,'伟 伦 楼',0,11.486,.184,3.343,.893)
 slab(g,0,.024,1.443,12.243,.642,4.214,granite)
 for(const s of BOTH){
    slab(g,s*4.819,.609,3.577,.743,3.912,.797,0x897e75)
    M(g,()=>slab(g,s*4.82,.602,3.66,.814,.116,.738,flint))
    g.frame(s*3.47,1.217,-Q*s,()=>ribbon(g,0,.659,0,2.361,3.578,3,{casework:frame,glass:0x62757b,division:.766,opening:0}))
 }
 foyer(ctx,g,0,.671,1.937,7.016,3.68,6,frame,0x3c5359,0)
 box(g,0,4.135,2.084,10.461,1.383,4.423,0x8b8076,k.stone)
 graniteCourses(g,0,4.218,4.298,10.438,1.236,0x8b8076)
 bead(g,0,5.394,4.18,10.517,.147,.337,0x9d948b)
 row(4,2.297,x=>downlight(ctx,g,x,4.147,3.004,.448,.133))
 steps(g,0,3.294,11.342,.663,3,.37,.777,.156,warmGrey)
 // The end returns continue at dado height either side of the doors.
 for(const s of BOTH){
   bead(g,9.932*s,3.986,1.892,9.571,.691,3.939,flint,k.stone)
   M(g,()=>skin(g,9.932*s,4.564,3.901,9.571,.109,0xada295,k.stone))
 }
}
const granite=0xb3a69a
function canopyFrame(g){
 const a=hallX,b=75.247,x=(a+b)*.5,z=hallZ,w=hallW,d=b-a
 const y=head,h=canopy-head
 // A deep fascia around the four sides, with the upper truss flanges
 // clearly visible from the top. The light on the ground runs through.
 g.frame(x,z,-Q,()=>{
   for(const s of BOTH){
     slab(g,s*(w*.5-.514),y,-.031,1.033,h,d+.124,shell,k.wall)
     box(g,0,y,s*(d*.5-.438),w,h,.911,shell,k.wall)
     bead(g,0,canopy-.037,s*(d*.5-.432),w+.072,.083,1.03,0xede5d6,k.metal)
   }
   graniteCourses(g,0,y,d*.5+.018,w,h,shell)
   const u=(w-1.837)/4,v=(d-1.562)/2
   const beam=(A,B,W,H,c,t=17.782)=>{
      port(g,A,B,len=>{
         box(g,0,t,0,len+.101,H,W,c,k.wall)
         M(g,()=>bead(g,0,t+H-.074,0,len+.112,.086,W+.059,tint(c,1.082),k.metal))
      })
   }
   row(5,u,X=>beam([X,-v],[X,v],.418,.926,0xd2c9ba,17.562))
   row(3,v,Z=>beam([-u*2,Z],[u*2,Z],.428,.899,0xd9d1c5,17.584))
   row(4,u,X=>row(2,v,Z=>{
      for(const s of BOTH){
          beam([X-u*.5,Z-v*.5*s],[X+u*.5,Z+v*.5*s],.383,.923,0xd0c8ba)
      }
      M(g,()=>g.cyl(X,17.624,Z,.361,.369,1.166,0xb9b0a3,8,k.metal))
   }))
   // The long circle at the left of the entrance is the single free
   // column. The opposite end of the beam bears on a squared wall.
   const u0=-8.899,v0=d*.5-.834
   g.cyl(u0,.128,v0,.922,.893,y-.123,chalk,18,k.wall)
   g.cyl(u0,.123,v0,1.083,1.008,.269,shell,16,k.wall)
   M(g,()=>row(4,3.097,v=>g.cyl(u0,8.243+v,v0,.925,.928,.035,warmGrey,16,k.metal)))
   slab(g,w*.5-.718,.14,d*.5-1.038,1.562,y-.122,2.144,shell,k.wall)
 })
}
function sideBalconies(ctx,g){
 // Looking west into the porch, the left-hand wall has a row of slit
 // windows. Opposite are the semicircular landings seen in the photo.
 g.frame(64.104,13.301,PI,()=>{
   skin(g,0,.082,-.322,12.822,13.186,ceramic,k.wall)
   ribbon(g,0,1.016,-.211,12.783,4.113,5,{casework:trimMetal,glass:blueGrey,division:0,opening:0})
   const cuts=list(7,i=>rect((i-3)*1.61,8.371,.69,2.007))
   face(g,rect(0,5.067,12.811,8.516),cuts,0,shell,k.wall)
   for(const hole of cuts)reveal(g,hole,0,.294,flint,k.wall)
   for(const [i,a] of cuts.entries())skin(g,(i-3)*1.61,8.357,-.309,.723,2.046,blueGrey,k.dark)
   bead(g,0,5.017,-.098,12.861,1.568,.353,0xb6a89a,k.wall)
   bead(g,0,8.117,.016,12.794,.219,.277,lime,k.wall)
 })
 g.frame(66.456,-16.786,0,()=>{
   elevation(g,17.441,.048,16.529,4,{n:5,ww:.522,wh:.502,c:shell,trim:trimMetal,stone:sand,glass:blueGrey,band:.071})
   const x=-1.948
   ribbon(g,x,.153,.057,3.073,15.771,3,{rows:4,casework:frame,glass:blueGrey,division:.616,opening:0})
   for(const y of [3.792,7.762,11.766]){
     const loop=list(13,j=>[x+1.978*cos(PI*j/12),2.054*sin(PI*j/12)])
     g.slab([loop],y,1.243,shell,k.wall)
     g.slab([loop],y+1.244,.146,warmGrey,k.metal)
     downlight(ctx,g,x,y,.959,.421,.132)
   }
   M(g,()=>row(3,4.041,t=>skin(g,0,8.106+t,.078,17.36,.043,leadGrey,k.wall)))
 })
}
const ceramic=0xd6cbb7
function lectureWing(ctx,g){
 const x0=57.713,x1=75.25,z0=13.309,z1=35.627,r=4.71
 const loop=[[x0,z1],[x1,z1],[x1,z0+r],...arc(x1-r,z0+r,r,0,-Q,5).slice(1),[x0,z0]]
 ring(g,loop,(w,i)=>{
   if(i===0){
      skin(g,0,.039,-.352,w,13.397,shell,k.wall)
      const lower=list(5,j=>rect((j-2)*2.618,2.734,2.353,4.109))
      const upper=list(9,j=>rect((j-4)*1.714,8.514,.683,1.993))
      face(g,rect(0,.039,w,13.329),[...lower,...upper],0,ceramic,k.wall)
      for(const h of [...lower,...upper])reveal(g,h,0,.319,granite,k.stone)
      for(let j=0;j<5;j++)ribbon(g,(j-2)*2.618,2.734,-.287,2.357,4.11,2,{casework:trimMetal,glass:blueGrey,division:.717,opening:0})
      for(let j=0;j<9;j++)skin(g,(j-4)*1.714,8.514,-.285,.691,2.03,blueGrey,k.dark)
   }else if(i<7){
      skin(g,0,.031,0,w,13.3,shell,k.wall)
      if(i<2){
         ribbon(g,0,1.434,.098,w*.714,4.982,4,{casework:trimMetal,glass:blueGrey,division:.469,opening:0})
      }
      if(i<4)ribbon(g,0,8.429,.044,w,2.001,max(1,round(w/1.622)),{casework:0x8a7969,glass:0x657481,division:0,opening:0})
   }
   if(i<7){
      bead(g,0,7.264,-.04,w+.071,1.146,.297,0xb3a798,k.wall)
      bead(g,0,.021,.037,w+.038,.814,.21,flint)
      bead(g,0,10.519,-.017,w+.071,.66,.232,0xb8ad9e,k.wall)
      M(g,()=>row(4,2.713,v=>skin(g,0,6.632+v,.099,w,.028,tint(sand,.816))))
   }
 })
 roof(g,loop,13.332,patina)
 coping(g,loop,13.318,.456,shell,{cap:lime})
 for(const z of [18.471,23.842])M(g,()=>bead(g,66.379,13.411,z,15.979,.128,.134,oldCopper,k.metal))
 roofHatch(g,61.262,13.333,17.32,4.883,6.421,1.049,shell,oldCopper)
}
function ends(ctx,g){
 // A lower classroom wing at the northern end, and a deeper wall with
 // the stone name panel. Leave the narrow window beyond it open.
 g.frame(45.901,-32.394,PI,()=>elevation(g,58.716,.048,15.781,4,{c:shell,n:15,trim:frame,stone:warmGrey,band:.112}))
 g.frame(16.564,-24.589,Q,()=>elevation(g,15.658,.042,15.79,4,{c:shell,n:4,trim:frame,stone:warmGrey}))
 g.frame(29.941,-16.788,0,()=>elevation(g,26.811,.148,15.669,4,{c:ceramic,n:7,band:.168,trim:frame,stone:warmGrey}))
 g.frame(75.24,-24.604,-Q,()=>seal(g))
 const north=area(45.882,-24.594,58.68,15.613)
 roof(g,north,15.771,0xcac3ae)
 coping(g,north,15.77,.529,shell)
 roofRoom(g,46.273,15.771,-24.631,6.818,10.142,2.95,shell,patina,4)
 for(const x of [31.278,62.147]){
    duct(g,x,15.782,-25.893,13.373,.752,.581,alum)
    condensers(ctx,g,x,15.803,-28.091,6,0,.972)
 }
 level(g,266,()=>{
   top(g,35.87,15.802,-24.611,4.461,14.751,patina,k.metal)
   top(g,60.163,15.822,-21.763,2.903,9.139,oldCopper,k.metal)
 })
 box(g,72.883,15.794,-24.636,4.898,1.215,15.407,sand,k.wall)
 top(g,72.872,17.041,-24.637,4.989,15.443,0xb7ad9f,k.metal)
 box(g,68.072,head,-17.689,14.331,canopy-head,2.212,ceramic,k.wall)
 g.frame(43.372,.687,Q,()=>elevation(g,34.986,.037,H-.034,6,{c:ceramic,trim:trimMetal,glass:blueGrey,n:9,ww:.644,wh:.554,band:.101}))
 g.frame(43.357,1.636,Q,()=>porch(ctx,g,0,.593,.382,7.84,3.749,6,frame,sea,{base:.145}))
 g.frame(57.687,-.214,-Q,()=>skin(g,0,head,-.154,33.232,H-head,ceramic))
 g.frame(50.522,-16.777,PI,()=>skin(g,0,15.791,0,14.329,H-15.787,ceramic))
 g.frame(57.706,24.392,-Q,()=>elevation(g,22.576,.11,H-.105,6,{n:5,c:ceramic,glass:blueGrey,trim:trimMetal}))
 g.frame(50.54,35.614,0,()=>elevation(g,14.448,.091,H-.091,6,{n:4,c:ceramic,trim:trimMetal}))
 const topWing=area(50.516,9.412,14.342,52.431)
 roof(g,topWing,H,patina)
 coping(g,topWing,H,.513,shell)
 roofRoom(g,47.613,H,-6.427,4.788,17.376,1.273,shell,capGrey,3)
 roofRoom(g,47.633,H,10.31,6.477,7.131,1.714,shell,capGrey,3)
 condensers(ctx,g,53.268,H,-.751,13,Q,1.117)
 condensers(ctx,g,55.497,H,1.427,15,Q,1.041)
 duct(g,51.121,H+.037,.363,29.344,.495,.431,0xb7bab1,Q)
 roofHatch(g,50.609,H,22.83,9.776,9.341,1.296,shell,0xc0c0b5)
}
export function weilun(ctx){
 const g=atelier(ctx,69)
 g.frame(hallX,hallZ,-Q,()=>{
    const x=(hallW+8.476)*.25,w=(hallW-8.476)*.5
    for(const s of BOTH)g.frame(s*x,0,0,()=>flanks(ctx,g,w,s))
    archHall(ctx,g)
 })
 sideBalconies(ctx,g)
 canopyFrame(g)
 lectureWing(ctx,g)
 ends(ctx,g)
 g.emit()
}
