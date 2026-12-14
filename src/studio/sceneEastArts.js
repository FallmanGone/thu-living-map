// 734 • 美术学院. The Academy sits astride the old north-to-south
// passage. The passage crosses the western light well, emerging between
// a short silver vault and the longer arm of the teaching studios.
import {
  atelier,PI,Q,BOTH,row,k,max,round,M,middle,box,bead,skin,slab,post,top,area,face,rect,ring,port,
  buildings,roof,coping,ribbon,door,downlight,steel,alum,ash,ivory,steelBlue
} from './sceneEastKit.js'
import {skylight,blades} from './sceneEastLanterns.js'
import {courses,elevation,lite,air,porch} from './sceneEastPanels.js'
import {canopy,inscription,gallery} from './sceneEastCanopy.js'
import {barrel,westernField,easternField,floor,westTop,eastTop} from './sceneEastArtsRoof.js'

const northStone=0xd6b399,umbra=0xb48d73,dry=0xc7a991,cement=0xb9a490,cap=0xd3bca5,
 plum=0x74415b,edge=0x605858,metal=0x4a5054,ashlar=0xcaae95,silicate=0x7b9093,
 sea=0x5f818a,greyBlue=0x64717a,inkBlue=0x40505a,clay=0xb9876e
const glazing={c:dry,trim:metal,glass:sea,n:5,wh:.728,ww:.724,sill:.14,band:.347,cap:cap}
const west=-99.804,airway=-37.709,back=-18.783,north=-36.217,south=12.531
const low=21.417,pass=6.818
const frontPass=-30.779,rearPass=-11.586
const E=81.632,S=35.712
const eastPlan=[[back,-49.711],[back,frontPass],[-13.691,-30.614],[-13.878,-11.534],[back,rearPass],
  [back,S],[E,S],[E,-53.388],[69.651,-54.875],[30.941,-54.89],[-11.881,-51.089]]
const courts=buildings[734].rings.slice(1).filter((r,i)=>i!==2)
const westPlan=[[west,-4.118],[airway,-4.118],[airway,north],[west,north]]

// A silver vault caps a row of tall studios. Pilasters, deep shadow
// boxes and opening leaves bring the workshops down to the pavement.
function studio(ctx,g,w,n,side,entrance=-1){
 const p=w/n,y=.157
 row(n,p,(u,i)=>g.frame(u,0,0,()=>{
   const doorHere=entrance===i||side===1&&i===2
   const stack=i%5===3&&side!==2
   if(stack){
      skin(g,0,.022,-.018,p,floor,ashlar)
      courses(g,0,.105,-.017,p,floor-.133,ashlar,.982,1.681,.029)
      ribbon(g,0,1.162,.029,p*.475,17.726,3,{rows:5,casework:metal,glass:silicate,division:.571})
      for(const s of BOTH)slab(g,s*p*.246,.764,.197,.208,18.656,.409,cap)
   }else{
     const b=doorHere?4.764:.104
     ribbon(g,0,b,-.206,p,floor-b,round(p/1.617),
        {rows:doorHere?3:4,division:.678,glass:side===0?sea:0x70858e,casework:edge,jambs:2,opening:.053})
     for(const h of [0,4.771,9.917,14.997,19.647]){
       if(doorHere&&!h)continue
       bead(g,0,h+.042,.019,p+.075,.529,.531,side===0?dry:greyBlue,k.wall)
       M(g,()=>skin(g,0,h+.077,.298,p-.038,.067,0x736867))
     }
     if(doorHere){
       porch(ctx,g,0,.319,.181,p-.578,4.438,6,0x4e4d4c,blueGlass,{shade:ash,depth:1.724,side:.126})
       for(const q of BOTH)post(g,q*(p*.5-.209),.081,.012,.418,4.837,.83,ashlar)
     }
     if(side===2&&i%3===0){
       for(const h of [4.417,9.586,14.711]){
         blades(g,0,h-.352,.224,p-.503,1.025,.904,4,alum)
       }
     }
   }
   const b=side===2?.511:.693
   slab(g,-p*.5+.019,.072,.095,b,floor-.074,.691,side===2?0xc4b6a9:northStone,k.wall)
   M(g,()=>{
     skin(g,-p*.5+.012,.083,.449,b*.162,floor-.23,0x9b806f,k.wall)
     if(stack){
       for(let j=1;j<4;j++)air(ctx,g,p*.392,4.397*j,.13)
     }
   })
 }))
 bead(g,0,floor-.718,.087,w+.132,.284,.649,alum,k.metal)
}
const blueGlass=0x536675
function bookend(ctx,g,w){
 // The northwest stair has slit windows at the top and a blue lantern
 // breaking out of the continuous pale wall at street level.
 const h=westTop
 const holes=[]
 row(6,3.849,u=>holes.push([u+1.397,9.145,1.251,11.492]))
 face(g,rect(0,.021,w,h-.021),holes.map(p=>rect(...p)),0,northStone,k.wall)
 for(const p of holes){
   const [x,y,a,b]=p
   lite(g,x,y,0,a,b,1,{rows:3,c:metal,glass:sea,division:.651,d:.484,cap:dry})
   for(const s of BOTH)bead(g,x+s*.74,y-.131,.081,.219,b+.281,.368,northStone)
 }
 courses(g,0,20.662,0,w,h-20.673,stone,1.021,2.197)
 courses(g,0,.044,0,w,9.042,stone,1.13,2.183)
 for(const [x,b] of [[-12.422,6.761],[13.796,4.526]])courses(g,x,9.091,0,b,11.551,stone,1.147,2.12)
 const X=-12.841
 ribbon(g,X,.173,1.192,4.47,8.769,3,{casework:metal,glass:sea,rows:3,division:.623})
 for(const s of BOTH)g.frame(X+s*2.234,.538,-Q*s,()=>ribbon(g,0,.173,0,1.362,8.762,1,{rows:3,casework:edge}))
 top(g,X,8.949,.548,4.656,1.546,steel,k.metal)
 slab(g,1.12,.091,.583,23.628,7.441,1.491,dry)
 courses(g,1.121,.153,1.337,23.604,7.379,dry,1.12,2.325)
 bead(g,1.112,7.489,.577,23.861,.162,1.679,cap)
 door(g,2.546,.19,1.372,4.719,3.028,{n:4,glass:blueGlass,trim:metal})
 box(g,2.556,3.321,2.041,6.118,.219,2.047,steel,k.metal)
 for(const x of [.846,4.232])downlight(ctx,g,x,3.32,2.182,.384)
}
const stone=northStone
function westBlock(ctx,g){
 const h=westTop
 roof(g,westPlan,h,0xb3a493)
 coping(g,westPlan,h,.447,northStone,{cap:cap})
 ring(g,westPlan,(w,j)=>{
   if(j===0){
     skin(g,0,floor,-.032,w,h-floor,dry)
     return
   }
   if(j===1){
     const here=(frontPass+rearPass)*.5
     const center=(-4.118+north)*.5
     const a=-4.118-rearPass,b=frontPass-north
     for(const [U,W,y] of [[(-4.118+rearPass)*.5,a,pass],[here,rearPass-frontPass,.112],[(frontPass+north)*.5,b,pass]])
       g.frame(center-U,0,0,()=>elevation(g,W,y,h-y,y===pass?4:5,{...glazing,n:round(W/3.757)}))
     return
   }
   if(j===2)inscription(ctx,g,w,h)
   if(j===3)bookend(ctx,g,w)
 })
 const w=airway-west,d=south+4.118,v=(south-4.118)*.5
 g.frame((west+airway)*.5,south,0,()=>studio(ctx,g,w,7,0,5))
 g.frame(west,v,Q,()=>studio(ctx,g,d,2,2,1))
 g.frame(airway,v,-Q,()=>skin(g,0,pass,0,d,floor-pass,ashlar))
 barrel(g,(west+airway)*.5,v,w,d,3.691)
 westernField(ctx,g)
}

function passage(ctx,g){
 const width=back-airway,middle=(back+airway)*.5
 const northZone=(north+frontPass)*.5,southZone=(south+rearPass)*.5
 for(const [z,d] of [[northZone,frontPass-north],[southZone,south-rearPass]]){
   top(g,middle,pass,z,width,d,0x71645b,k.stone)
   g.frame(airway,z,-Q,()=>{
      ribbon(g,0,.121,-.143,d,pass-.123,round(d/1.652),{casework:edge,glass:blueGlass,rows:2})
      if(d>10){
         door(g,-1.788,.167,.041,5.556,3.013,{n:6,trim:metal,glass:silicate,sash:0})
         M(g,()=>g.sign('A',1.615,2.973,.137,1.314,1.506,ivory))
      }
   })
   if(d>10){
     // Smaller teaching rooms on the eastern side of the street.
     const x=-26.761,a=back-x
     g.frame(x,z,Q,()=>{
       ribbon(g,0,.147,-.093,d,pass-.141,13,{casework:metal,glass:silicate,rows:2})
       row(5,d/5,u=>slab(g,u,.041,.026,.696,pass,.648,dry))
       door(g,1.916,.147,.059,4.217,3.188,{n:4,glass:blueGlass,trim:alum})
     })
     port(g,[x,south],[back,south],w=>elevation(g,w,.058,pass-.057,1,{...glazing,n:2,ww:.808}))
     port(g,[back,rearPass],[x,rearPass],w=>ribbon(g,0,.141,0,w,pass-.143,4,{casework:metal,glass:silicate,rows:2}))
   }else{
     g.frame(-25.077,z,Q,()=>ribbon(g,0,.129,-.018,d,pass-.125,4,{casework:edge,glass:sea,rows:2}))
     port(g,[-25.077,frontPass],[back,frontPass],w=>ribbon(g,0,.119,0,w,pass-.118,4,{casework:edge,glass:sea,rows:2}))
   }
   for(const x of [-35.651,-29.517])row(max(1,round(d/6)),5.877,t=>downlight(ctx,g,x,pass,z+t,.714,.266))
   M(g,()=>row(round(d/1.421),1.374,v=>bead(g,middle,pass-.128,z+v,width,.123,.165,edge,k.metal)))
 }
 // A narrow upper walkway bounds the west edge of the open well.
 const catwalk=area(-35.919,-21.17,3.598,19.25)
 roof(g,catwalk,low,0xaba08e)
 top(g,-35.921,pass,-21.179,3.598,19.314,ash)
 g.frame(-34.127,-21.168,-Q,()=>ribbon(g,0,pass,.011,19.231,low-pass,11,{casework:metal,glass:sea,rows:3}))
 const Y=low-pass
 for(const [v,t] of [[north,PI],[frontPass,0],[rearPass,PI],[south,0]]){
   g.frame(middle,v,t,()=>{
     if(v===north){
       skin(g,0,pass,0,width,Y,northStone)
       courses(g,0,pass,0,width,Y,northStone,1.141,2.247,.043)
       ribbon(g,-3.614,pass,.067,2.414,Y,2,{casework:metal,glass:sea,rows:4})
     }else{
       ribbon(g,0,pass,-.052,width,Y,10,{rows:3,casework:edge,glass:sea})
       for(const y of [pass,pass+4.845,pass+9.712,low-.417])bead(g,0,y,.102,width+.124,.393,.581,cap)
       row(4,width/3,u=>slab(g,u,pass,.093,.342,Y,.621,dry))
     }
     bead(g,0,pass-.277,.162,width+.115,.517,.642,edge,k.metal)
   })
 }
 // Three short bollards line each curb inside, never crossing the road.
 for(const s of BOTH)for(const z of [-32.226,-7.894,7.741])slab(g,-32.19+s*4.731,.181,z,.579,.673,.581,cap)
}
function glassCorner(ctx,g){
 // The upright glass return is thinner than the oblique curtain in
 // front of it. Both are recessed at the clear central passage.
 const w=back+25.077,h=23.659
 g.frame((back-25.077)*.5,-43.676,PI,()=>{
   ribbon(g,0,.169,-.045,w,h,4,{rows:5,casework:edge,glass:greenGlass,division:.592})
   for(const q of BOTH)post(g,q*(w*.5-.13),.148,.019,.233,h,.319,0x8e9895,k.metal)
 })
 g.frame(-25.077,-39.956,Q,()=>ribbon(g,0,.097,.011,7.553,h,5,{rows:5,casework:metal,glass:greenGlass}))
 top(g,(back-25.077)*.5,h+.172,-39.983,w,7.476,alum,k.metal)
 skinBack(g,w,back,h)
}
const greenGlass=0x7d9c9b
function skinBack(g,w,x,h){
 g.frame(x-w*.5,north,0,()=>skin(g,0,low,0,w,h+.168-low,dry))
}
export function artWest(ctx){
 const g=atelier(ctx,734)
 westBlock(ctx,g)
 passage(ctx,g)
 glassCorner(ctx,g)
 canopy(ctx,g)
 g.emit()
}

function eastBlock(ctx,g){
 const h=eastTop
 const holes=courts.map(r=>[...r].reverse())
 roof(g,eastPlan,h,0xac9d8b,holes)
 coping(g,eastPlan,h,.446,ashlar,{cap:cap})
 ring(g,eastPlan,(w,j)=>{
   switch(j){
    case 0:
      skin(g,0,.07,0,w,h,dry)
      courses(g,0,.151,0,w,h-.177,dry,1.172,2.189)
      ribbon(g,-5.043,.069,.221,4.228,23.727,3,{rows:5,casework:metal,glass:sea})
      break
    case 1:case 2:case 3:
      elevation(g,w,.076,h-.072,5,{...glazing,n:max(1,round(w/3.718)),ww:.738,wh:.716})
      if(j===2){
        door(g,1.426,.161,.12,4.271,3.038,{n:4,glass:silicate,trim:alum})
        box(g,1.463,3.438,.587,6.546,.246,1.516,alum,k.metal)
        downlight(ctx,g,1.412,3.414,.896,.431)
      }
      break
    case 4:{
      const d=south-rearPass
      g.frame((d-w)*.5,0,0,()=>skin(g,0,low,-.046,d,h-low,dry))
      g.frame(d*.5,0,0,()=>{
        const b=w-d
        ribbon(g,0,.068,0,b,h,13,{rows:5,casework:edge,glass:silicate,jambs:1})
        for(const s of BOTH)slab(g,s*(b*.5-1.384),.076,.047,2.654,h,.761,northStone)
        for(let j=0;j<6;j++)bead(g,0,j*h/5,.216,b,.266,.437,cement)
        door(g,-2.067,.158,.098,6.478,3.367,{n:6,trim:metal,glass:blueGlass})
        box(g,-2.066,3.838,1.497,10.519,.244,3.441,alum,k.metal)
        row(3,3.726,u=>downlight(ctx,g,u-2.066,3.824,2.489,.576))
        M(g,()=>g.sign('B',2.164,2.844,.117,1.067,1.251,dry))
      })
      break
    }
    case 5:case 6:
      skin(g,0,floor-.441,0,w,h-floor+.441,dry)
      M(g,()=>courses(g,0,floor,0,w,h-floor,dry,1.143,2.222))
      break
    case 7:
      elevation(g,w,.024,h-.024,5,{...glazing,n:3,ww:.542,wh:.578,joints:true})
      break
    default:
      gallery(ctx,g,w,h,10-j)
   }
 })
 holes.forEach((loop,i)=>{
   coping(g,loop,h,.442,ashlar,{cap:alum})
   ring(g,loop,(w,j)=>{
     const glass=(j===2&&i!==1)||(j===0&&i===2)
     const doors=i===0?j===0:i===1?j===2:j===1
     if(glass){
       ribbon(g,0,.059,-.122,w,h-.076,round(w/1.847),{rows:5,casework:metal,glass:sea,division:.719,jambs:2})
       const n=round(w/5.492)
       row(n+1,w/n,u=>post(g,u,0,.054,.36,h,.558,ashlar))
       for(let j=1;j<5;j++)bead(g,0,j*h/5,.112,w+.174,.438,.597,ashlar)
     }else{
       const n=round(w/3.953)
       elevation(g,w,.023,h-.023,5,{...glazing,n,ww:i===2?.592:.667,c:i===1?0xdac8b0:dry,band:.344})
       if(i===0&&j===0){
         for(const x of [-16.511,1.617,18.546]){
           g.frame(x,0,0,()=>{
             ribbon(g,0,.141,1.538,7.614,h-.314,4,{rows:5,casework:edge,glass:silicate})
             for(const s of BOTH){
               g.frame(s*3.837,.726,-Q*s,()=>ribbon(g,0,.097,0,1.601,h-.136,1,{rows:5,casework:edge,glass:sea}))
             }
             slab(g,0,h-.169,.754,7.872,.194,1.859,cap)
           })
         }
       }
       if(j===1&&w>15){
         for(let j=1;j<=4;j++)for(const s of BOTH)air(ctx,g,s*w*.384,j*h/5-.162,.168)
       }
     }
     if(doors&&w>6){
       const x=i===0?-7.357:0
       door(g,x,.174,.115,4.833,3.244,{n:4,trim:steel,glass:steelBlue})
       box(g,x,3.538,.699,5.594,.218,1.78,alum,k.metal)
       downlight(ctx,g,x,3.547,1.186,.521)
     }
   })
 })
}
function vaults(ctx,g){
 const U=66.114,x=99.779,z=54.857,n=-51.167,d=z-S
 const w=U-back
 g.frame((back+U)*.5,z,0,()=>studio(ctx,g,w,10,2,6))
 g.frame(back,(z+S)*.5,Q,()=>studio(ctx,g,d,2,1,-1))
 barrel(g,(back+U)*.5,(z+S)*.5,w,d,4.033)
 g.frame((x+E)*.5,n,PI,()=>studio(ctx,g,x-E,2,2,0))
 g.frame(x,(z+n)*.5,-Q,()=>studio(ctx,g,z-n,12,1,8))
 g.frame((x+E)*.5,z,0,()=>studio(ctx,g,x-E,2,2,-1))
 barrel(g,(x+E)*.5,(n+z)*.5,z-n,x-E,4.117,Q)
 // From the north the end wall is almost square to the pavement.
 // Close the small triangular return at the change in bearing.
 g.frame(E,(-53.388+n)*.5,-Q,()=>skin(g,0,.011,0,2.239,floor,cap))
 const l=E-U,b=(E+U)*.5,m=(z+S)*.5
 g.frame(b,z,0,()=>ribbon(g,0,.19,-.131,l,19.934,8,{casework:edge,glass:inkBlue,rows:4}))
 for(const h of [0,5,10,15,19.55])bead(g,b,h+.171,z,l,.273,.563,greyBlue,k.metal)
 for(const s of BOTH){
    slab(g,b+s*(l*.5-.218),.054,z-.089,.441,floor,.644,dry)
 }
 skylight(g,b,floor-.082,m,l,d,.408,0,0x4d6066,{n:5,lift:.123,panes:4})
 row(6,l/5,u=>bead(g,b+u,floor+.524,m,.233,.206,d+.119,alum,k.metal))
}
export function artEast(ctx){
 const g=atelier(ctx,734)
 eastBlock(ctx,g)
 vaults(ctx,g)
 easternField(ctx,g)
 g.emit()
}
