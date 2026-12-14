// The glass passage has no floor at grade. A thin black soffit spans
// the entire forecourt; the open light court lies directly behind it.
import {
 section,PI,Q,k,BOTH,row,middle,M,skin,post,slab,bead,top,box,ribbon,door,downlight,
 wall,alum,steel,slate,rails,socle
} from './techKit.js'
import {
 west,east,north,short,front,LX,RX,bridgeBack,bridge,archN,lid,ground,H,levels,
 brick,terrace,shade,glass,casework,iron,lace,undercroft
} from './techPhysicsFront.js'

const width=RX-LX,center=(RX+LX)/2,glassH=17.142
function curtain(g,w,y,Y,m,rows=3,depth=.023,even=false){
 const h=Y-y,p=w/m
 ribbon(g,0,y,-depth,w,h,m,{
   rows,casework,glass:even?0x486270:0x527688,opening:0,
   division:0,style:'curtain',bar:.074,depth:.092,jambs:1
 })
 const speed=h/rows
 for(let i=0;i<rows;i++){
   const a=y+i*speed+.024
   skin(g,0,a,-depth+.076,w,.091,casework,k.metal)
   middle(g,()=>{
      skin(g,0,a+.731,-depth+.078,w,.057,casework,k.metal)
      skin(g,0,a+speed*.756,-depth+.073,w,.057,casework,k.metal)
   })
   M(g,()=>{
     row(m,p,(u,j)=>{
       if((j+3*i)%7===3&&!even)skin(g,u,a+.094,-depth+.057,p-.144,speed-.228,0x627d84,k.dark)
       if((j+i)%2!==1)return
       skin(g,u,a+.117,-depth+.089,p-.101,.431,0x567386,k.dark)
     })
   })
 }
}
function gallery(ctx,g){
 const d=bridge-bridgeBack
 g.frame(center,(bridgeBack+bridge)/2,0,()=>{
   for(const s of BOTH)g.frame(0,s*d*.5,s===1?0:PI,()=>{
     curtain(g,width+.119,lid,glassH,28,3)
     bead(g,0,lid-.136,-.058,width+.146,.264,.236,iron,k.metal)
     bead(g,0,glassH-.216,-.118,width+.081,.314,.311,steel,k.metal)
   })
   top(g,0,lid-.158,0,width+.159,d+.056,0x6f655c,k.metal)
   top(g,0,glassH+.053,0,width+.206,d+.12,0x747e7e,k.metal)
   middle(g,()=>{
      row(15,width/15,x=>bead(g,x,glassH+.033,0,.081,.092,d+.133,0x939892,k.metal))
      row(7,d/7,z=>bead(g,0,glassH+.051,z,width+.087,.037,.047,0x696e6d,k.metal))
   })
   M(g,()=>{
     row(7,width/7,x=>bead(g,x,lid-.197,0,.12,.062,d-.121,casework,k.metal))
     for(const s of BOTH)bead(g,0,lid-.229,s*(d*.5-.168),width+.067,.085,.131,alum,k.metal)
   })
   row(5,width/5,x=>downlight(ctx,g,x,lid-.176,1.184,.294,.102))
 })
}
function innerWall(ctx,g){
 const p=width/9
 g.frame(center,archN,0,()=>{
   undercroft(g,-width/2,width/2,1.706,18)
   for(let j=0;j<3;j++){
      const [y,Y]=levels[j]
      ribbon(g,0,y,-.189,width,Y-y+.021,18,{casework,glass,division:.807,opening:.123,bar:.067})
      row(10,p,x=>post(g,x,y,-.019,.316,Y-y,.541,brick,k.brick))
      if(j<2)bead(g,0,Y-.017,-.092,width+.027,.41,.672,brick,k.brick)
      M(g,()=>row(9,p,(x,i)=>{
         skin(g,x,y+.047,-.041,p-.379,.701,0x556775,k.metal)
         if((i+j)%3===0)skin(g,x+.418,y+.037,-.018,.816,Y-y-.019,0x99604c,k.brick)
      }))
   }
   box(g,0,lid-.067,.082,width+.194,1.367,1.413,brick,k.brick)
   bead(g,0,17.215,.038,width+.177,H-17.201,.817,brick,k.brick)
   row(7,width/6,u=>{
      slab(g,u,.078,-.164,.65,lid-.084,1.272,brick,k.brick)
      slab(g,u,.061,.051,.747,.227,.926,0x966452,k.stone)
   })
   door(g,6.374,ground,-1.576,2.413,2.683,{trim:casework,sash:0})
   row(4,7.322,u=>downlight(ctx,g,u,lid-.081,-.278,.33,.121))
 })
}
function insideEnds(ctx,g){
 for(const s of BOTH){
   const axis=s<0?LX:RX,theta=-Q*(s<0?1:-1)
   // East and west glazed walls of the court continue beneath the bridge.
   const d=bridge-archN
   g.frame(axis,(bridge+archN)*.5,theta,()=>{
      curtain(g,d,.043,H,16,4,.04,true)
      bead(g,0,.105,.016,d,.188,.143,slate,k.metal)
      M(g,()=>row(3,d/3,u=>post(g,u,ground,.059,.379,lid-ground,.145,0x615f59,k.metal)))
      const x=s>0?2.112:-1.555
      door(g,x,ground+.027,.085,3.103,2.624,{n:3,trim:casework,sash:0})
      downlight(ctx,g,x,lid-.205,.204,.325,.134)
   })
   const end=s<0?front:short,sw=end-bridge
   g.frame(axis,(end+bridge)*.5,theta,()=>{
     const a=s<0?1:-1
     if(s<0){
        undercroft(g,-sw*.5,sw*.5,.987,6)
        skin(g,a*.563,lid,0,sw-1.093,H-lid,brick,k.brick)
        for(const [y,Y] of levels)lace(g,a*1.337,y,.112,3.916,Y-y-.081,12,14)
        for(const y of [4.37,8.375,12.456,17.226])bead(g,0,y-.046,-.132,sw,.084,.398,brick,k.brick)
        skin(g,-sw*.5+.589,lid,-1.213,1.269,H-lid,shade,k.brick)
        post(g,-sw*.5+1.195,lid,-.618,.237,H-lid,1.297,brick,k.brick)
        bead(g,0,lid,.052,sw,1.181,.281,brick,k.brick)
     }else{
        skin(g,0,.032,0,sw,H-.031,brick,k.brick)
        middle(g,()=>row(3,4.053,v=>skin(g,0,8.451+v,.017,sw,.066,terrace,k.wall)))
        M(g,()=>row(8,.883,u=>post(g,u,.352,.013,.051,15.82,.084,0xc06b4a,k.brick)))
     }
   })
 }
}
function shutter(g,x,w){
 const y=.168,h=2.927
 slab(g,x,.089,-.019,w,h+.119,.132,0x68676a,k.metal)
 skin(g,x,y,.059,w-.181,h,0x9e9c96,k.metal)
 M(g,()=>{
   row(18,.151,v=>skin(g,x,1.677+v,.079,w-.221,.041,0x777875,k.metal))
   for(const s of BOTH)post(g,x+s*(w*.5-.086),y,.092,.142,h,.199,0xb1ada0,k.metal)
   bead(g,x,2.967,.091,w+.049,.193,.299,0xb7b4ac,k.metal)
 })
}
function fenestration(g,a,b,holes,dye=brick,y=.023,h=H-.02){
 const opts={bars:0,wood:casework,high:.771,sill:false,dim:.547,t:.065}
 const windows=holes.map(([x,Y,w,height])=>[x,Y,w,height,opts])
 wall(g,b-a,y,h,dye,windows,[],{x:(a+b)*.5,z:0,depth:.229,kind:k.brick,relief:.029})
 middle(g,()=>{
   for(const [x,Y,w,h] of windows){
     bead(g,x,Y-.087,-.052,w+.068,.097,.366,0x93634e,k.brick)
     skin(g,x,Y+.421,-.179,w-.051,.046,iron,k.metal)
   }
 })
}
function northShell(ctx,g){
 // Alternating single and paired slits flank an upper-storey setback.
 // Positive u here runs west, because this is a north-facing frame.
 const westEdge=-east,eastEdge=-west
 g.frame(0,north,PI,()=>{
   const group=(x,count,p,y=4.466,Y=3,shift=0)=>{
      const spots=[]
      row(count,p,(u,i)=>{
         for(let j=0;j<Y;j++)if((i+3*j+shift)%11!==5)spots.push([x+u,y+j*4.031,.857,2.935])
      })
      return spots
   }
   const lowerDoors=(...values)=>values.map(x=>[x,.546,.846,2.373])
   let openings=[
     ...group(-58.846,4,1.462),...group(-50.563,5,1.466),
     ...group(-42.874,4,1.483),...group(-34.758,4,1.486),...group(-27.279,3,1.526),
     ...group(-18.764,4,1.479),...group(-13.648,2,1.431),
     ...lowerDoors(-38.365,-27.269,-25.773,-17.921,-14.327)
   ]
   for(const y of [2.421,6.478,10.539])openings.push([-22.073,y,.821,2.943])
   fenestration(g,westEdge,-10.569,openings)
   shutter(g,-55.347,8.087)
   shutter(g,-45.353,8.029)
   downlight(ctx,g,-45.411,3.336,.145,.32,.116)
   const h=12.434
   openings=[...group(-7.883,3,1.533,4.486,2),...group(-1.038,5,1.422,4.486,2),...group(5.759,3,1.472,4.486,2),
     ...group(13.784,5,1.421,4.486,2),...group(22.112,4,1.442,4.486,2),
     ...group(29.641,4,1.491,4.486,2),...group(35.989,3,1.407,4.486,2),...group(41.581,2,1.542,4.486,2),
     ...lowerDoors(-6.918,-5.627,-.799,1.066,5.231,8.457,27.516,33.422,41.526)]
   fenestration(g,-10.569,43.211,openings,brick,.018,h)
   for(const u of [-9.807,13.848,31.417]){
      door(g,u,ground+.016,.076,1.326,2.335,{sash:0,n:1,glass:0x4e5d67})
      downlight(ctx,g,u,2.836,.181,.301,.087)
   }
   const start=4.397,end=43.221
   bead(g,(-10.569+start)*.5,h-.032,-.191,start+10.569,.579,.39,brick,k.brick)
   for(const [a,b] of [[-10.569,-9.236],[-6.281,-5.411],[3.388,start]])
      post(g,(a+b)*.5,h+.509,-.197,b-a,3.136,.41,brick,k.brick)
   box(g,(-10.569+start)*.5,16.068,-.244,start+10.582,H-16.05,.503,brick,k.brick)
   skin(g,-3.061,h+.007,-5.368,15.026,H-h-.022,shade,k.brick)
   top(g,-3.041,h+.086,-2.629,15.098,5.448,0x827567,k.metal)
   for(const [a,s] of [[-10.497,-1],[4.389,1]])g.frame(a,-2.829,-s*Q,()=>{
      skin(g,0,h,.059,5.687,H-h,shade,k.brick)
   })
   rails(g,-9.781,h+.215,-.452,3.749,h+.215,-.452,10,steel,.929,.039,2)
   M(g,()=>row(7,.334,v=>skin(g,-2.884,h+1.927+v,-5.321,13.803,.131,0x826355,k.metal)))
   const mid=(start+end)*.5,d=end-start
   g.frame(mid,0,0,()=>{
     curtain(g,d,h+.014,16.745,27,1,3.953,true)
     top(g,0,h+.048,-2.016,d+.074,4.523,0x918474,k.stone)
     row(4,d/3,x=>post(g,x,h,-.29,.841,4.781,1.12,0x665f5a,k.metal))
     box(g,0,16.433,-.316,d+.029,.373,1.011,iron,k.metal)
     for(const s of BOTH)g.frame(s*d*.5,-2.249,-s*Q,()=>{
        skin(g,0,h,.06,4.577,4.521,concrete,k.brick)
     })
     rails(g,-d*.5,h+.045,-.354,d*.5,h+.045,-.354,21,steel,.896,.042,2)
   })
   openings=[...group(45.743,2,1.551),...group(50.531,2,1.473),...group(56.374,2,1.513),...group(62.209,3,1.511),
        ...lowerDoors(45.152,46.632,55.571,60.554)]
   for(const y of [2.251,6.294,10.338])openings.push([52.965,y,.907,2.825])
   fenestration(g,43.211,eastEdge,openings)
   door(g,51.091,ground+.013,.107,1.759,2.433,{sash:0})
   M(g,()=>{
     for(const u of [-64.331,-40.073,-10.308,44.917,63.221]){
        post(g,u,.238,.117,.114,H-.252,.149,0x93674e,k.metal)
        g.cyl(u,.209,.188,.064,.063,H-.212,0x795244,6,k.metal)
     }
   })
   socle(g,eastEdge-westEdge,.211,0x845740)
 })
}
const concrete=0xab795f
function corner(g,h=H){
 // A vertical strip of glass marks the narrow transition from the
 // northern brick wall to the fins at either corner.
 curtain(g,2.728,.048,h-.043,2,4,.477)
 for(const s of BOTH)post(g,s*1.363,.099,-.209,.115,h-.225,.559,0x684b3a,k.metal)
}
function bayProjection(g){
 // Each triangular bay has a flat glass cheek, a translucent face
 // towards the south-east, a pointed sill and a three-part top rail.
 const d=.594,w=.556,h=2.718
 for(const s of BOTH){
    const p=[s*w,0,0],q=[0,0,d],P=[s*w,h,0],Q=[0,h,d]
    g.quad(p,q,Q,P,s<0?0x64879e:0x8cb0c7,k.dark)
    middle(g,()=>{
      g.beam(p,P,.044,casework,4,k.metal)
      for(const y of [.026,.815,2.117,h-.04])g.beam([p[0],y,.019],[0,y,d+.034],.037,casework,4,k.metal)
    })
 }
 for(const y of [0,h])g.tri([-w,y,0],[w,y,0],[0,y,d],casework,k.metal)
 middle(g,()=>post(g,0,0,d,.071,h,.068,casework,k.metal))
}
function westWall(ctx,g){
 g.frame(west,0,Q,()=>{
   // In this frame the southern corner is the right-hand end.
   const holes=[]
   for(const y of [5.323,9.023,13.23]){
      for(const x of [-22.106,-20.679,-19.251])holes.push([x,y,.864,2.581])
      holes.push([-11.273,y,2.424,2.659])
   }
   fenestration(g,north,-9.396,holes)
   shutter(g,-17.958,9.13)
   for(const [y,Y] of levels)lace(g,-15.927,y,.062,3.338,Y-y-.097,10,13)
   const left=-9.396,right=10.277,w=right-left
   const face=(left+right)*.5
   undercroft(g,left,right,.316,14)
   skin(g,face,lid-.084,0,w,H-lid+.093,brick,k.brick)
   bead(g,face,lid-.097,.049,w,.183,.139,terrace,k.brick)
   for(let j=0;j<3;j++)row(12,1.582,(u,i)=>{
      const x=face+u,Y=4.603+4.152*j
      if(j===2){
         skin(g,x,Y+2.61,.038,1.091,1.973,0x8c462d,k.brick)
         M(g,()=>skin(g,x,Y+2.749,.066,.873,1.769,terrace,k.brick))
      }
      ctx.stock.put('physics-glass-bay',bayProjection,g,x,Y,.027)
   })
   skin(g,12.373,.043,0,4.223,H-.043,brick,k.brick)
   for(const [y,Y] of levels)lace(g,12.364,y,.066,3.183,Y-y-.061,10,15)
   g.frame(15.802,0,0,()=>corner(g))
   const S=front-17.167
   skin(g,(front+17.161)*.5,lid,0,S,H-lid,brick,k.brick)
   undercroft(g,17.156,front-1.097,1.246,4)
   skin(g,front-.715,lid+.751,.021,.62,H-lid-1.495,0x87432e,k.brick)
   for(const [y,Y] of levels)lace(g,20.139,y,.048,4.416,Y-y-.152,13,12)
   middle(g,()=>bead(g,0,H-.081,.043,front-north,.098,.154,iron,k.metal))
   door(g,-11.549,ground+.013,.065,2.248,2.491,{trim:casework,sash:0})
 })
}
function eastWall(ctx,g){
 const d=-10.095-north
 g.frame(east,(north-10.095)*.5,-Q,()=>{
   const edge=-d*.5+2.722
   g.frame(edge-1.352,0,0,()=>corner(g))
   const w=d*.5-edge
   const x=d*.5-w*.5
   skin(g,x,.061,0,w,H-.053,brick,k.brick)
   for(const [y,Y] of levels)lace(g,x+.82,y,.077,6.831,Y-y-.111,18,14)
   shutter(g,x+.911,6.448)
   door(g,edge+1.217,ground+.019,.116,1.478,2.481,{n:1,trim:casework,sash:0})
   downlight(ctx,g,edge+1.217,2.887,.225,.284,.088)
   M(g,()=>bead(g,x,H-.083,.054,w,.088,.154,iron,k.metal))
 })
}
export function physicsShell(ctx){
 const g=section(ctx,744,'courtyard')
 gallery(ctx,g)
 innerWall(ctx,g)
 insideEnds(ctx,g)
 g.emit()
 const rear=section(ctx,744,'north')
 northShell(ctx,rear)
 westWall(ctx,rear)
 eastWall(ctx,rear)
 rear.emit()
}
