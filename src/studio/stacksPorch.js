// The 1931 hall. Its two thin shoulders, turned stairs and the pair of
// candelabra are easier to read from above than the characters on the stone.
import {c,k,sides,porch,workshop,level,row,rect,sin,cos,Q,PI,abs,skin,slab,bead,block,line,turn,orb,
        face,reveal,dress,disk,masonry,stairs,wallPanels,pane,square,casement,octagon,sidesOf,vary,
        tint,lintel,lamp,rainpipe} from './stacksKit.js'
import {hip} from './stacksSlate.js'
import {opening,ring,archPane,foliate} from './stacksArches.js'

const half=11.471,depth=20.554,topY=17.821,centre=depth/2,brick=0xc27755
const dais=4.03,landing=2.516,head=7.714,sill=9.479,spring=10.743,bay=3.967

export function bronzeDoor(g,y,z,w,h,lit=false){
 const d=0x594439,l=0xb39b70
 skin(g,0,y,z-.027,w+.021,h,0x27282a,0)
 const trans=h*.795
 casement(g,0,y+trans,z+.011,w,h-trans,5,1,lit,0x4e453e,184,105,0x526263)
 level(g,267,()=>bead(g,0,y+trans-.075,z+.032,w+.119,.118,.084,d,k.bronze))
 for(const s of sides){
   const X=w*.248*s,r=w*.379,grille=y+trans*.652
   g.box(X,y+.012,z,w*.491,trans-.021,.102,d,0,k.bronze)
   level(g,184,()=>{
     skin(g,X,y+.259,z+.062,r,trans*.497,0x3e332f,k.wood)
     skin(g,X,y+.317,z+.073,r-.093,trans*.497-.116,0x6b5242,k.wood)
     pane(g,X,grille,z+.061,r,r*.929,lit,0x3c4b4e)
     for(const i of sides)bead(g,X+i*r*.5,grille-.019,z+.075,.052,r*.933,.069,0x856d55,k.bronze)
     for(const Y of [grille-.026,grille+r*.917])bead(g,X,Y,z+.076,r+.053,.058,.071,0xa08970,k.bronze)
     g.box(s*.103,y+trans*.404,z+.082,.103,.388,.061,l,0,k.metal)
     g.beam([s*.103,y+trans*.438,z+.142],[s*.103,y+trans*.493,z+.142],.034,0xecd29e,6,k.bronze)
   })
   level(g,84,()=>{
      for(let j=0;j<4;j++){
        const A=X-r*.5+j*r/4
        const B=grille+j*r*.929/4
        skin(g,A,B-.002-j*r*.929/4,z+.097,.021,r*.933,0xa39176,k.metal)
        skin(g,X,B,z+.098,r,.019,0x92836e,k.metal)
      }
      for(const t of sides)for(const u of sides){
        const x0=X+(t-1)*r/4,y0=grille+(u+1)*r*.929/4
        line(g,x0,y0,x0+r/2,y0+r*.929/2,z+.115,.029,.019,l,k.bronze)
        line(g,x0+r/2,y0,x0,y0+r*.929/2,z+.115,.029,.019,l,k.bronze)
      }
      block(g,X,y+.068,z+.059,w*.468,.086,.054,0xa18458,.011,k.bronze)
      block(g,X,y+trans*.595,z+.072,w*.446,.059,.061,0x987556,.011,k.bronze)
   })
 }
}

function panel(g,x,i){
 const w=3.053,r=1.281
 const apron=0xccb395
 g.frame(x,0,0,()=>{
   slab(g,0,head,-.01,w+.033,sill-head,.333,apron)
   block(g,0,head+.409,.171,w-.427,.936,.128,0xd8bfa0,.036)
   if(!i){
      level(g,267,()=>{
         g.sign('圖書館',.016,head+.869,.252,2.128,.748,0x92765a)
         g.sign('圖書館',0,head+.903,.273,2.128,.748,0x493b31)
      })
   }
   level(g,184,()=>{
      bead(g,0,sill-.117,.17,w+.009,.113,.243,c.honey)
      bead(g,0,sill-.171,.154,w-.041,.051,.213,0xae987a)
   })
   for(const s of sides)slab(g,s*(w*.5-.107),dais,-.004,.236,head-dais,.319,apron)
   if(i){
      slab(g,0,dais,.028,w,.82,.261,apron)
      for(const s of sides)level(g,146,()=>{
         const X=s*(w*.5-.186)
         g.tri([X,head,.156],[X-s*.224,head,.156],[X,head-.278,.156],c.sand,k.stone)
         disk(g,X-s*.088,head-.097,.16,.131,c.sand)
      })
      level(g,146,()=>bead(g,0,dais+.766,.171,w,.118,.226,c.sand))
   }
   if(!i)level(g,146,()=>{
     for(const s of sides)bead(g,s*1.241,dais,-.031,.162,head-dais,.333,c.sand)
   })
   // Three concentric archivolts, two straight jambs and a narrow inner
   // fillet. The outside courses almost meet, leaving a pointed spandrel.
   ring(g,0,spring,.028,r,.489,.304,0xb4684b,17)
   level(g,184,()=>{
      ring(g,0,spring,.111,r+.439,.229,.153,0xc47350,24)
      ring(g,0,spring,.078,r+.208,.231,.122,0xb96547,21)
      ring(g,0,spring,.043,r+.033,.132,.08,0xcf805d,20)
      for(const s of sides)bead(g,s*(r+.118),sill,.018,.186,spring-sill,.115,c.marl,0)
   })
   level(g,105,()=>{
      ring(g,0,spring,.139,r+.454,.205,.038,0xcf7955,34,true)
      ring(g,0,spring,.091,r+.231,.175,.022,0xbf6844,32,true)
      ring(g,0,spring,.068,r+.048,.114,.041,0xc37953,27,true)
      ring(g,0,spring,.041,r-.019,.051,.121,0x834e3b,24)
      ring(g,0,spring,.156,r+.671,.063,.176,0xda885a,29)
   })
 })
}

function entry(ctx,g){
 const windows=[]
 row(3,bay,(x,j)=>{
   const i=j-1,r=1.281
   windows.push({outline:opening(x,sill,spring,r,17),depth:.284,draw(){
      archPane(g,x,sill,-.284,spring,r,0x383939,j!==0,{n:17,rows:2,bars:6,opened:j===2})
   }})
   if(i===0){
     windows.push({outline:rect(0,dais,2.367,head-dais),depth:.316,draw(){
        bronzeDoor(g,dais,-.309,2.369,head-dais,true)
     }})
   }else{
     windows.push(square(g,x,dais+.807,2.66,head-dais-.789,7,4,j===0,c.iron,null,.286,null))
     windows.push(square(g,x,1.114,1.862,1.63,3,2,false,c.iron,c.clay,.183))
   }
   windows.push(square(g,x,13.485,1.676,2.648,4,4,j===1,0x534c43,null,.237))
 })
 for(const s of sides)windows.push(square(g,s*9.162,13.478,1.619,2.689,4,4,false,c.iron,null))
 wallPanels(g,2*half,topY-.136,windows,brick,.779)
 for(const x of [-bay,0,bay])panel(g,x,Math.sign(x))
 row(4,bay,x=>{
    masonry(g,x,dais,.053,.812,spring-dais-.804,c.red)
    ctx.put(g,'scroll blocks',foliate,x,spring,0)
    level(g,146,()=>{
       for(const s of sides)g.box(x+.404*s,dais,.048,.062,spring-dais-.836,.103,0xc9704a,0,0)
       g.box(x,dais-.89,.028,.858,.891,.086,0xb86b4c,0,k.brick)
       g.box(x,dais,.069,.841,.841,.169,0xcab191,0,k.stone)
    })
 })
 g.box(0,13.313,.036,14.338,.173,.167,c.sand,0,k.stone)
 level(g,184,()=>{
    g.box(0,3.661,.028,16.217,.303,.069,0xc7754c,0,k.brick)
    for(const s of sides){
       const X=s*bay*.5
       masonry(g,X,13.802,.019,1.799,1.953,0xbe7152)
       for(const t of sides)bead(g,X+t*.937,13.61,.028,.101,2.389,.076,c.red,0)
       for(const t of sides)bead(g,X,14.736+t*1.053,.031,1.971,.118,.086,c.marl,0)
    }
 })
 for(const s of sides)rainpipe(g,s*6.03,.186,.79,17.011,s*.28,0x5f4841)
 lamp(ctx,g,0,6.144,.483,.423)
}

function turret(g,x,left){
 const z=.063,r=2.686
 const plan=octagon(x,z,r)
 sidesOf(g,plan,(w,j)=>{
    if(j===0){
       const windows=[]
       for(const [i,y] of [2.91,7.154,11.578].entries()){
          windows.push(square(g,0,y,1.401,2.633,4,4,i===1&&!left,c.iron,c.clay,.212,0xb56748))
       }
       wallPanels(g,w,16.239,windows,0xc77852,.79)
       level(g,267,()=>{
          for(const t of sides)block(g,.911*t,3.78,.014,.397,.171,.054,0xb56a4f,.012,k.brick)
          const Y=15.851
          g.quad([-.347,Y,.024],[0,Y-.334,.024],[.347,Y,.024],[0,Y+.334,.024],0x477662,k.stone)
          g.quad([-.176,Y,.044],[0,Y-.204,.044],[.176,Y,.044],[0,Y+.204,.044],0xeacb85,k.stone)
          g.tri([-.116,Y-.011,.056],[.106,Y-.011,.056],[0,Y+.193,.056],0x396d5c,k.stone)
       })
    }else{
       masonry(g,0,.79,0,w,15.449,j===1||j===7?0xc17351:0xc47855)
       if(j<3||j>5)level(g,184,()=>{
          lintel(g,0,3.751,.017,w,.224,c.red,84)
          if(j===1||j===7){
             const q=left?j===1:j===7
             if(q)casement(g,0,1.209,.028,1.371,1.236,3,2,false,c.iron)
          }
       })
    }
 })
 g.slab([octagon(x,z,r+.091)],.067,.735,0xb09981,k.stone)
 g.slab([octagon(x,z,r+.086)],16.216,.361,0xd8c4a7,k.stone)
 g.cap([octagon(x,z,r-.175)],16.59,0x888073,k.slate)
 level(g,146,()=>{
   sidesOf(g,octagon(x,z,r+.011),(w,j)=>{
      g.box(0,16.521,0,w+.061,.086,.192,vary(g,c.lime),0,k.stone)
      if(!(j%2))g.box(0,16.561,-.116,w*.971,.101,.337,c.sand,0,k.stone)
   })
 })
}

// Five milk-glass globes sit on upturned cast-iron arms. Bases take the
// weather and must cast a convincing silhouette even against bright stone.
export function candelabrum(g){
 const iron=0x43413d,edge=0x6b6253
 level(g,267,()=>{
    g.box(0,0,0,.726,.141,.726,iron,0,k.metal)
    turn(g,0,.111,0,[[0,.361],[.182,.293],[.239,.176],[.372,.125],[1.251,.121],[1.398,.205],[1.478,.176],[1.766,.088]],9,iron,k.metal)
    for(let i=0;i<4;i++){
      const x=.279*cos(i*Q+.407),z=.279*sin(i*Q+.407)
      g.beam([0,1.25,0],[x,1.524,z],.071,iron,5,k.metal)
      orb(g,x,1.649,z,.171,0xffedd6,k.lamp,7)
    }
    orb(g,0,1.97,0,.239,0xffedd6,k.lamp,9)
 })
 level(g,84,()=>{
    for(const [y,r] of [[.123,.363],[.308,.336],[.5,.164],[1.181,.153],[1.277,.194],[1.496,.193],[1.756,.153]]){
       turn(g,0,y,0,[[-.039,.81*r],[.004,r],[.057,r*.837]],11,edge,k.metal)
    }
    for(let i=0;i<4;i++){
       g.frame(0,0,i*Q+.407,()=>{
         g.cyl(0,1.352,.279,.086,.122,.194,edge,7,k.metal)
         g.cyl(0,1.203,.279,.026,.084,.164,iron,6,k.metal)
         g.beam([0,1.093,.137],[0,1.317,.289],.046,edge,6,k.metal)
         g.beam([0,.442,.138],[0,1.166,.127],.027,edge,4,k.metal)
       })
    }
 })
}
const base=.186
function parapet(g,outline,d,colour){
 face(g,outline,[],d*.5,colour,k.stone)
 face(g,outline,[],-d*.5,colour,k.stone)
 reveal(g,outline,d*.5,d,tint(colour,.949),k.stone)
 for(let j=2;j<outline.length;j++){
   const [x,y]=outline[j],[u,v]=outline[(j+1)%outline.length]
   if(Math.abs(x-u)<.012)continue
   line(g,x,y,u,v,0,.149,d+.072,tint(colour,1.091),k.stone,.016,true)
 }
}
function staircase(ctx,g){
 const w=3.445,F=6.847,B=3.673
 const granite=0xccb99d
 slab(g,0,.112,F*.5,w*2,landing-.112,F,granite)
 slab(g,0,landing-.026,.611,3.756,dais-landing+.026,1.294,0xd4bfa2)
 stairs(g,0,landing,1.258,3.432,8,(dais-landing)/8,(B-1.258)/8,c.sand)
 for(const s of sides){
   g.frame(s*1.946,0,s*Q,()=>{
      const pts=[[.024*-s,landing-.026],[s*B,landing-.026],[s*B,landing+.329],[s*1.176,dais+.301],[s*1.176,dais+.613],[-s*.022,dais+.613]]
      parapet(g,pts,.431,c.sand)
   })
   g.frame(s*w,(F+B)/2,-s*Q,()=>{
       stairs(g,0,base,0,F-B,13,(landing-base)/13,4.461/13,granite)
   })
   for(const z of [B-.149,F+.117])g.frame(0,z,0,()=>{
      const outline=[[s*(w-.212),.127],[s*(w+4.693),.127],[s*(w+4.693),1.198],[s*(w+4.173),1.198],[s*(w+.034),landing+.932],[s*(w-.212),landing+.932]]
      parapet(g,outline,.284,granite)
      level(g,105,()=>{
        for(let i=0;i<5;i++){
           const X=s*(w+.272+i*.911)
           const Y=3.184-i*.501
           skin(g,X,base,.147,.012,Y-base,0xa99780,0)
        }
        for(let i=0;i<3;i++){
           const y=.937+i*.768,width=4.461-i*1.301
           skin(g,s*(w-.171+width*.5),y,.146,width,.014,0xb09d84,0)
        }
      })
   })
   ctx.put(g,'reading lamps',candelabrum,s*2.675,landing+1.012,F+.065)
   lamp(ctx,g,s*2.675,landing+2.761,F+.074,.808)
 }
 // The solid forward wall is a parapet, not a staircase pointed at the lawn.
 slab(g,0,.119,F+.118,2*w-.403,landing+.807,.289,0xb19d87)
 dress(g,0,landing+.857,F+.38,2*w-.228,.151,.496,c.sand,5,105)
 level(g,105,()=>{
    for(let i=0;i<4;i++){
       const n=i%2?5:6
       row(n,(2*w-.424)/n,X=>{
         skin(g,X,.148+i*.788,F+.273,(2*w-.424)/n-.028,.773,vary(g,granite,.069),k.stone)
       })
    }
 })
}

export function hall(ctx){
 const g=workshop(ctx,'1931 stair hall',porch,102)
 slab(g,0,.047,-centre,half*2+.167,.739,depth+.169,0xb09981)
 entry(ctx,g)
 for(const s of sides){
   g.frame(s*half,-centre,-s*Q,()=>{
      const windows=[]
      row(5,3.707,(x,i)=>{
        windows.push(square(g,x,13.499,1.617,2.638,3,4,i===2||i===3,c.iron))
        if(s*x<1.516)for(let j=0;j<3;j++){
          windows.push(square(g,x,1.118+4.162*j,1.624,2.593,3,4,(i+2*j)%3===0,c.iron,c.sand,.238))
        }
      })
      wallPanels(g,depth,topY-.149,windows,brick,.751)
      slab(g,0,13.339,-.012,depth,.162,.209,c.sand)
      if(s>0)rainpipe(g,-8.917,.131,1.34,17.021)
   })
 }
 g.frame(0,-depth,PI,()=>{
    const windows=[]
    row(6,3.581,(x,i)=>{
       for(let j=0;j<4;j++){
          if((i===0||i===5)&&j===1)continue
          windows.push(square(g,x,1.054+4.139*j,1.736,2.719,3,4,(i===1||i===2)&&j!==2,c.iron,c.sand))
       }
    })
    wallPanels(g,half*2,topY-.15,windows,brick,.769)
    for(const s of sides)rainpipe(g,s*8.077,.162,.691,17.001)
 })
 for(const s of sides)turret(g,s*8.876,s<0)
 hip(ctx,g,0,-centre,2*half,depth,topY,4.09,0,{dye:0x867f7e,e:1.342,spacing:1.262,tile:.499})
 level(g,146,()=>{
   // A thin, dark lightning conductor stands just clear of the ridge.
   for(const s of sides){
      g.beam([s*1.197,22.341,-centre],[s*12.78,18.071,1.23],.022,0x776e62,4,k.metal)
      g.beam([s*1.197,22.341,-centre],[s*12.78,18.071,-depth-1.23],.022,0x776e62,4,k.metal)
      g.cyl(s*1.197,22.032,-centre,.039,.031,.424,c.zinc,6,k.metal)
   }
 })
 staircase(ctx,g)
 g.threshold(0,2.357,3.471,4.689,0,4.04)
 g.emit()
}
