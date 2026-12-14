// 351 • 明理楼. Eight free-standing piers frame the high reading-room
// windows. A second, much smaller pair stands either side of the scales.
import {
  atelier,PI,Q,TAU,BOTH,row,k,sin,cos,max,round,tint,M,L,N,box,bead,skin,slab,post,top,area,arc,face,
  reveal,rect,ring,arch,bow,roof,coping,ribbon,foyer,steps,downlight,rails,condensers,roofHatch,alum,
  zinc,ash,brass,duct
} from './sceneEastKit.js'
import {skylight,roofRoom} from './sceneEastLanterns.js'
import {elevation,lite,porch,air} from './sceneEastPanels.js'
const stone=0xdfd9cc,tile=0xe4dece,ashlar=0xd4cbb8,sole=0xb0a290,
 lime=0xefe7d7,creamSilk=0xeae3d5,plaster=0xd3c4b0,coffee=0x67574a,
 bronze=0x6f5741,dark=0x464244,frame=0x55555a,glass=0x6b8894,
 sky=0x7d9cb0,grey=0x908577,roofLight=0xb5aa99
const W=45.984,outer=23.787,wall=19.269,H=23.071,lintel=12.732,base=1.189
const pier=[4.175,10.163,16.216,22.218]
function cylinder(g,x,y,z,h,r){
 const stem=r*1.035
 g.cyl(x,y,z,stem,r*.974,h,tile,18,k.wall)
 for(const [t,d,h0,R] of [[0,.153,1.254,1.251],[.152,.217,1.183,1.081],
   [.37,.094,1.145,1.096],[h-.492,.119,1.068,1.049],[h-.364,.282,1.013,1.126],[h-.086,.093,1.172,1.218]]){
    g.cyl(x,y+t,z,h0*r,R*r,d,lime,18,k.wall)
 }
 M(g,()=>{
    const n=round(h/1.59)
    row(n-1,h/n,t=>{
       const rr=r*(1.009-.076*t/h)
       g.cyl(x,y+h*.5+t,z,rr+.006,rr+.008,.026,0xb5ae9f,16,k.metal)
    })
 })
}
function headMoulding(g,x,y,w,h=.963,steps=false){
 const R=(w*w*.25+h*h)/(2*h),a=Math.acos(w/(2*R)),v=y+h-R
 const arc=bow(x,v,R,R,20,a,PI-a)
 face(g,arc,[],.037,plaster,k.wall)
 arch(g,x,v,.116,R-.044,R-.044,.131,.119,ashlar,k.wall,20,a,PI-a)
 M(g,()=>{
    arch(g,x,v,.167,R+.063,R+.066,.071,.162,tint(plaster,.739),k.wall,20,a,PI-a)
    arch(g,x,v,.19,R+.113,R+.113,.106,.089,creamSilk,k.wall,20,a,PI-a)
 })
 if(steps){
   bead(g,x,y-.127,.072,w+.128,.137,.244,ashlar,k.wall)
   M(g,()=>{
      row(27,w/27,u=>slab(g,x+u,y-.247,.069,.114,.132,.199,plaster,k.wall))
      bead(g,x,y-.334,.077,w+.183,.087,.211,stone,k.wall)
   })
 }
}
function stonework(g,x,y,z,w,h,c){
 const n=max(1,round(h/.374)),m=max(1,round(w/1.151))
 M(g,()=>{
    row(n-1,h/n,v=>skin(g,x,y+h*.5+v,z+.008,w,.019,tint(c,.859)))
    row(m-1,w/m,u=>skin(g,x+u,y,z+.009,.018,h,tint(c,.9)))
 })
 N(g,()=>{
    const step=.112
    row(round(w/step)-1,step,u=>skin(g,x+u,y,z+.016,.014,h,tint(c,.79)))
    row(round(h/step)-1,step,v=>skin(g,x,y+h*.5+v,z+.017,w,.014,tint(c,.81)))
 })
}
function windows(g,x,w){
 const a=2.034,t=7.997,s=10.229,d=lintel-s-.266
 const lower=rect(x,a,w-1.273,t-a)
 const upper=[-1,1].map(v=>rect(x+v*w*.212,s,w*.34,d))
 face(g,rect(x,base-.021,w,lintel-base+.052),[lower,...upper],0,stone,k.wall)
 for(const cut of [lower,...upper])reveal(g,cut,0,.319,0xa39380,k.stone)
 ribbon(g,x,a,-.331,w-1.25,t-a,4,{rows:3,division:0,casework:dark,glass:0x52727b,jambs:2,opening:0})
 for(const v of BOTH)ribbon(g,x+v*w*.212,s,-.327,w*.341,d,2,{rows:1,division:.721,casework:dark,glass,opening:0})
 headMoulding(g,x,t,w-1.232,.679)
 bead(g,x,a-.081,-.096,w-1.173,.094,.451,sole)
 M(g,()=>{
    skin(g,x,3.188,-.167,w-1.217,.141,dark,k.metal)
    stonework(g,x,base,.013,w,a-base-.07,stone)
    stonework(g,x,8.91,.015,w,1.279,stone)
    for(const s of BOTH)stonework(g,x+(w*.5-.311)*s,a,.016,.612,6.784,stone)
 })
}
function publicEntry(ctx,g){
 const w=8.35,d=4.593,H=7.882
 const wing=(w-5.256)*.5
 for(const s of BOTH){
    const x=s*(w-wing)*.5
    ribbon(g,x,base,-.279,wing,H-base,1,{rows:5,casework:dark,glass:0x587581,division:0,opening:0})
    post(g,s*2.584,base,-.058,.267,H-base,.572,tile,k.wall)
    post(g,s*(w*.5-.161),base,-.078,.286,H-base,.527,stone,k.wall)
    M(g,()=>skin(g,x,4.344,-.166,wing,.104,dark,k.metal))
 }
 foyer(ctx,g,0,base,.087,4.949,2.772,6,dark,0x537076,0)
 ribbon(g,0,3.876,-.23,4.964,4.082,4,{rows:3,division:0,casework:dark,glass,jambs:2,opening:0})
 for(const y of [3.922,6.059])bead(g,0,y,-.139,4.996,.131,.287,dark,k.metal)
 for(const u of BOTH){
   M(g,()=>arch(g,u*.406,2.664,.024,.171,.267,.031,.062,alum,k.metal,16,0,TAU))
   downlight(ctx,g,u*2.612,lintel-.161,1.293,.618,.141)
 }
 slab(g,0,H,-.139,w,lintel-H,.349,stone,k.wall)
 slab(g,0,H+.057,.071,5.841,1.17,.176,0xcbbda7,k.wall)
 bead(g,0,H+.037,.149,5.974,.098,.142,sole)
 headMoulding(g,0,9.469,6.291,1.383,true)
 for(const s of [0,1])g.sign('明 理 楼',.043*(1-s),8.62-.039*(1-s),.176+s*.057,3.41,.903,s?0x584332:0xa98f78)
 N(g,()=>{
    row(3,.09,u=>skin(g,1.539+u,8.171,.207,.071,.202,bronze))
    skin(g,1.919,8.153,.209,.137,.148,0x883222)
 })
 skin(g,3.03,2.179,.183,.536,.62,0x91654b,k.metal)
 L(g,()=>row(4,.088,v=>skin(g,3.03,2.47+v,.195,.365,.033,brass,k.metal)))
}
function colonnade(ctx,g){
 const projection=outer-wall
 g.frame(wall,0,-Q,()=>{
   slab(g,0,.02,1.663,W,base-.022,4.892,0xbab2a3)
   M(g,()=>row(32,1.396,u=>top(g,u,base+.012,2.168,.026,3.774,0x837967)))
   // Deep coffers above the staircase, with tiny lamps in alternate bays.
   box(g,0,lintel,projection*.5,W,.458,projection+.136,tile,k.wall)
   M(g,()=>{
      row(32,W/32,u=>bead(g,u,lintel-.134,projection*.494,.088,.153,projection-.041,lime,k.wall))
      row(3,1.131,v=>bead(g,0,lintel-.137,projection*.499+v,W,.116,.084,lime,k.wall))
   })
   for(const s of BOTH){
      for(let i=0;i<3;i++){
         const x=s*(pier[i]+pier[i+1])*.5
         windows(g,x,pier[i+1]-pier[i])
         downlight(ctx,g,x,lintel-.026,2.649,.504,.136)
         L(g,()=>row(3,1.276,u=>downlight(ctx,g,x+u,lintel-.033,.886,0,.087)))
      }
      for(const u of pier){
          const x=s*u,z=3.627
          slab(g,x,.019,z,1.877,1.169,2.207,sole)
          bead(g,x,1.071,z,1.968,.201,2.209,0xb3a793)
          cylinder(g,x,1.239,z,lintel-1.229,.698)
      }
      slab(g,s*22.587,.089,.031,.901,lintel,.683,tile,k.wall)
   }
   publicEntry(ctx,g)
   steps(g,0,3.697,44.557,base,7,.343,.718,.137,0xbfb5a0)
   // Low socles at the bottom of the two middle columns.
   for(const s of BOTH){
      slab(g,4.175*s,.021,5.386,1.756,1.02,2.773,0xaa9b89)
      slab(g,4.175*s,1.008,5.356,1.84,.097,2.824,0xbeb4a5)
      rails(g,20.703*s,base,4.398,20.703*s,.143,6.862,3,0x867869,.918,.039)
   }
 })
}
function scaleWindow(g,y,h){
 const w=11.426,d=1.369
 reveal(g,rect(0,y,w,h),0,d,0xc8bdac,k.wall)
 ribbon(g,0,y,-d,w,h,6,{rows:3,casework:dark,glass:sky,division:0,jambs:3,opening:0})
 for(const s of BOTH){
    cylinder(g,s*4.102,y,-.704,h,.706)
    const Y=y+(s<0?.706:h-.779)
    bead(g,0,Y,-1.211,w-.111,.076,.147,dark,k.metal)
    M(g,()=>row(8,.879,u=>skin(g,u,s<0?y:y+h-.717,-1.062,.062,.727,dark,k.metal)))
 }
 for(const s of BOTH)post(g,s*1.855,y+.052,-1.146,.071,h-.113,.096,dark,k.metal)
}
function crown(g){
 const y=lintel,d=H-y,baseY=y+2.438,topY=H-2.438,h=topY-baseY
 g.frame(outer,0,-Q,()=>{
    const aperture=[rect(0,baseY,11.426,h)]
    for(const s of BOTH){
       // Read from the door outward. Eight narrow lights over five
       // wider ones, with two of the jambs shared by both storeys.
       for(const u of [6.88,8.61,11.217,12.931,14.652,17.314,19.016,20.711])
         aperture.push(rect(u*s,topY-2.061,1.143,2.061))
       for(const u of [7.784,11.787,14.145,17.961,20.283])
         aperture.push(rect(u*s,baseY,2.058,2.097))
    }
    face(g,rect(0,y,W,d),aperture,0,stone,k.wall)
    for(const window of aperture.slice(1)){
       const x=(window[0][0]+window[1][0])*.5,y=window[0][1],w=window[1][0]-window[0][0],h=window[2][1]-y
       lite(g,x,y,0,w,h,w>1.5?2:1,{glass,cap:plaster,c:frame,d:.338,division:.741})
       M(g,()=>{
          bead(g,x,y+h*.663,-.112,w,.187,.481,tile,k.wall)
          skin(g,x,y+h*.663-.034,.133,w,.034,sole,k.wall)
       })
    }
    scaleWindow(g,baseY,h)
    stonework(g,0,y+.123,.031,W,baseY-y-.138,tile)
    stonework(g,0,topY+.062,.028,W,H-topY-.077,tile)
    for(const s of BOTH)stonework(g,s*14.371,baseY+2.129,.029,17.234,h-4.23,tile)
    bead(g,0,y-.037,.036,W+.016,.214,.178,ashlar)
    bead(g,0,H-.087,.059,W+.1,.108,.261,lime,k.wall)
 })
}
function returns(ctx,g){
 // Set back the transverse wings, and return both storeys all the
 // way around the court. The west stair tower has a shallow roof lantern.
 const low=19.421
 for(const s of BOTH){
    const x=s>0?3.028:1.979,width=23.78-x
    const len=39.427-W*.5
    g.frame(22.679,(W*.5+len*.5)*s,-Q,()=>{
       elevation(g,len,.047,low-.044,5,{c:tile,trim:frame,n:4,ww:.491,wh:.543,recess:.29,stone:sole,sill:.157})
    })
    g.frame(23.217,39.423*s,s>0?0:PI,()=>skin(g,0,.025,0,1.189,low,tile))
    g.frame(23.787,37.987*s,-Q,()=>skin(g,0,.033,0,2.937,low,stone))
    g.frame(23.213,36.521*s,s>0?PI:0,()=>skin(g,0,.077,0,1.148,low,ashlar))
    g.frame(23.217,W*.5*s,s>0?0:PI,()=>skin(g,0,lintel,0,1.211,low-lintel,tile))
    const end=39.453*s
    g.frame((x+23.781)*.5,end,s>0?0:PI,()=>elevation(g,width,.051,low-.051,5,{n:5,c:stone,trim:frame,band:.163,stone:ashlar,wh:.572}))
    const deep=(x+outer)*.5
    g.frame(deep,W*.5*s,s>0?0:PI,()=>{
       elevation(g,outer-x,low,H-low,1,{n:5,c:stone,glass,trim:frame,wh:.471,ww:.529,band:.166})
       for(const u of BOTH)post(g,u*((outer-x)*.5-.104),1.124,-.098,.241,H-1.131,.224,tile)
    })
    g.frame((outer+wall)*.5,W*.5*s,s>0?0:PI,()=>{
       const w=outer-wall
       skin(g,0,1.172,-.046,w,lintel-1.149,ashlar)
       ribbon(g,0,1.419,.018,w-.681,9.694,3,{rows:4,casework:frame,glass,division:0,opening:0})
    })
    g.frame(23.243,(W*.5+len*.5)*s,-Q,()=>{
       slab(g,0,low-.264,-.144,len,.289,1.441,tile,k.wall)
       top(g,0,low-.271,-.063,len,1.211,plaster)
    })
    const l=39.449-W*.5
    const box=area(deep,(39.448-l*.5)*s,width,l)
    roof(g,box,low,0xaca492)
    coping(g,box,low,.287,tile,{cap:ashlar})
    if(s>0){
       roofRoom(g,9.975,low,25.553,13.22,3.449,.971,creamSilk,ash,3)
       duct(g,19.183,low+.027,30.574,10.963,.489,.378,grey,Q)
    }else{
       for(const z of [-34.516,-29.791])roofHatch(g,8.349,low,z,2.314,3.127,1.317,tile,ashlar)
       condensers(ctx,g,6.321,low,-32.948,5,Q,.886)
    }
 }
}

function rear(ctx,g){
 const low=19.421
 const corner=[[3.027,39.433],[3.027,12.059],[-6.816,12.059],[-6.816,-12.739],
   [1.981,-12.739],[1.981,-25.163],[-23.807,-25.163],[-23.807,-39.437],[1.982,-39.437]]
 // Traversing from south to north, use outward-facing local frames.
 ring(g,corner.reverse(),(w,j)=>{
    const i=corner.length-2-j
    if(i===2){
       ribbon(g,0,.07,-.114,w,low,15,{rows:5,casework:frame,glass,division:.759,jambs:2,opening:.038})
       row(4,3.888,v=>bead(g,0,9.811+v,.058,w,.256,.374,0xb3a898,k.wall))
       for(const s of BOTH)slab(g,s*(w*.5-.364),0,-.128,.756,low,.677,stone,k.wall)
       porch(ctx,g,-1.614,.377,.911,6.816,3.211,4,frame,glass,{depth:1.282,base:.149})
       return
    }
    const n=round(w/3.623)
    elevation(g,w,.047,low-.047,5,{n,c:stone,trim:frame,glass,wh:.551,ww:.597,sill:.124,band:.13,stone:sole,recess:.241})
    if(i===0||i===5){
       porch(ctx,g,i===0?1.731:1.637,.648,.852,6.287,3.034,4,frame,glass,{depth:1.641,base:.145})
       if(i===5)for(const x of [-8.838,7.221])air(ctx,g,x,8.201,.169,0,.972)
    }
    if(i===7)for(const x of [-9.672,-3.61,4.063])air(ctx,g,x,7.947,.117)
    if(i===6||i===0)for(const x of BOTH){
       M(g,()=>g.cyl(x*(w*.5-.284),.078,.206,.113,.127,low-.219,zinc,6,k.metal))
    }
 },false)
 const reach=area(-10.937,-32.299,25.829,14.252)
 roof(g,reach,low,0xb2a691)
 coping(g,reach,low,.266,tile,{cap:ash})
 roofHatch(g,-5.339,low,-34.455,2.071,4.687,.649,stone,ashlar)
 const stair=area(-2.405,-.326,8.903,24.798)
 roof(g,stair,low,0xb7aa96)
 coping(g,stair,low,.309,ashlar)
 skylight(g,-2.768,low,-.446,21.683,5.751,.52,Q,0x5e8491,{n:13,panes:3,lift:.447})
 for(const [x,z,w] of [[3.023,17.496,10.937],[1.979,-17.787,10.571],[2.014,-.31,24.733]]){
   g.frame(x,z,Q,()=>{
      elevation(g,w,low,H-low,1,{n:round(w/3.571),trim:frame,glass,c:stone,stone:sole,wh:.553})
   })
 }
}
function circlet(g,x,y,z,r,w,h){
 const n=36,p=(i,d=0,t=0)=>[x+(r+d)*cos(i*TAU/n),y+t,z+(r+d)*sin(i*TAU/n)]
 for(let i=0;i<n;i++){
    g.quad(p(i),p(i+1),p(i+1,0,h),p(i,0,h),0x8f9092,k.stone)
    g.quad(p(i,-w),p(i+1,-w),p(i+1,-w,h),p(i,-w,h),0xa79d91,k.stone)
    g.quad(p(i,-w,h),p(i+1,-w,h),p(i+1,0,h),p(i,0,h),lime,k.metal)
    g.quad(p(i,-w),p(i+1,-w),p(i+1),p(i),0xb8aea1,k.metal)
    M(g,()=>{
       g.beam(p(i,.01,h-.023),p(i+1,.01,h-.023),.054,creamSilk,5,k.metal)
       g.beam(p(i,.01,.023),p(i+1,.01,.023),.069,0xa89e92,5,k.metal)
       L(g,()=>row(4,1/4,u=>{
          const j=i+.412+u
          g.beam(p(j,.029,.011),p(j,.029,h-.015),.042,plaster,4,k.metal)
       }))
    })
 }
}
function lantern(g){
 const loop=[[3.023,22.992],[23.787,22.992],[23.787,-22.992],[1.979,-22.992],[1.979,12.059],[3.023,12.059]]
 roof(g,loop,H,0xa69a89)
 coping(g,loop,H,.254,tile,{t:.08,cap:ashlar})
 // An open square, then an open ring. The second of these casts the
 // distinct crescent on the roof visible in the winter orthophoto.
 const x=13.174,z=-.302,u=10.167,h=2.592
 for(const s of BOTH){
    box(g,x+s*u,H+h-.432,z,.643,.567,2*u+.612,stone,k.wall)
    box(g,x,H+h-.439,z+s*u,2*u+.586,.574,.619,ashlar,k.wall)
    for(const t of BOTH){
       post(g,x+s*u,H,z+t*u,.639,h,.643,tile,k.wall)
       post(g,x+s*u,H,z+t*4.277,.641,h,.612,tile,k.wall)
    }
    M(g,()=>{
       bead(g,x,H+h+.094,z+s*u,2*u+.635,.071,.695,lime,k.wall)
       bead(g,x+s*u,H+h+.102,z,.716,.068,2*u+.657,lime,k.wall)
    })
 }
 circlet(g,x,H+2.628,z,9.733,.633,1.194)
 roofRoom(g,8.46,H,-.371,6.117,7.316,2.071,0xc5baab,roofLight)
 g.cyl(12.291,H,.147,.121,.069,6.682,0x838589,7,k.metal)
 for(const s of BOTH){
    const v=z+s*15.711
    duct(g,14.484,H+.029,v,14.764,.46,.341,0xafa797)
    M(g,()=>row(6,1.336,u=>top(g,13.159,H+.028,v+u,20.291,.051,0x807969,k.metal)))
 }
}
export function mingli(ctx){
 const g=atelier(ctx,351)
 colonnade(ctx,g)
 crown(g)
 returns(ctx,g)
 rear(ctx,g)
 lantern(g)
 g.emit()
}
