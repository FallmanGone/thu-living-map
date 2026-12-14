// Wen Nan, formerly the main hall of Economics & Management. A wide
// grey-beige entrance canopy and dark paired doors under the projecting
// stair bay. Leave the northwestern corner free for the old lecture hall.
import {
 shop,k,level,M,L,N,PI,Q,TAU,BOTH,sin,cos,min,max,round,port,row,ring,area,put,block,turn,
 panel,box,slab,skin,top,bead,post,ribbon,roof,board,door,parapet,coping,downlight,label,
 rails,steps,condensers,roofHatch,lamp,ash,grey,sand,grout,steel,slate,ivory,alum,ink,bronze,
 chrome,putty,brass,limestone,tint,vary,zinc
} from './civilKit.js'
import {
 strip,plot,gutter,paving,paved,avenue,kerbstones,kerb,warm,walkway,signpost
} from './civilGarden.js'
import {slope} from './schoolCraft.js'

const terracotta=0xa45c46,brick=0x9a5141,umber=0x824339,pale=0xe4d3b1,
   chalk=0xe6dec8,charcoal=0x4c3835,sepia=0x855343,marl=0xbba993,toe=0x9e8772,
   blue=0x627b82,y=14.539,base=.63,bayHeight=3.421
const outline=[[-34.35,9.32],[15.1,9.35],[15.09,11.97],[24.08,11.98],
 [24.07,9.36],[30.21,9.35],[30.21,1.68],[34.36,1.68],[34.35,-4.99],[21.66,-5],
 [21.67,-11.98],[13.4,-11.98],[13.4,-5.45],[-34.36,-5.48]]
function drip(g,x,y,w,h,c=pale,reach=.207){
  slab(g,x,y,(reach-.11)*.5,w,h,reach+.11,c)
  M(g,()=>{
    bead(g,x,y+h-.023,reach-.06,w+.017,.048,.217,tint(c,1.084))
    skin(g,x,y-.079,reach*.21,w,.086,tint(c,.664),k.wall)
  })
}
function ledge(g,w,h,extra=false){
  drip(g,0,h-.354,w+.169,.362,pale,.297)
  parapet(g,w,h,.64,terracotta,{cap:putty,joint:1.821})
  if(extra)drip(g,0,h-.678,w+.063,.159,umber,.173)
  slab(g,0,0,.022,w,.762,.221,toe)
  M(g,()=>bead(g,0,.704,.089,w,.137,.218,limestone))
}
function airUnit(g){
  level(g,267,()=>slab(g,0,0,.257,1.018,.728,.404,0xc5c3b4,k.metal))
  M(g,()=>{
    panel(g,.102,.071,.474,.624,.587,slate,k.metal)
    for(const s of BOTH)slab(g,s*.363,-.088,.257,.074,.099,.542,steel,k.metal)
    skin(g,-.343,.513,.477,.104,.071,0xb37c58,k.paint)
  })
  L(g,()=>{
    row(9,.065,v=>skin(g,.102,.346+v,.49,.589,.029,alum,k.metal))
    skin(g,-.251,.026,.469,.026,.661,grey,k.metal)
    g.beam([-.499,.357,.167],[-.647,.513,.076],.034,putty,5,k.metal)
    g.beam([-.647,.513,.076],[-.642,1.112,.071],.032,putty,5,k.metal)
  })
}
function workrooms(ctx,g,w,n,options={}){
 const {shift=0,run=w,wall=terracotta,first=0,bar=3,south=false,large=false}=options
 const p=(run-.51)/n
 panel(g,0,.014,0,w,y-.015,wall,k.brick)
 ledge(g,w,y,south)
 for(let j=first;j<4;j++){
   const Y=base+j*bayHeight
   row(n,p,(u,i)=>{
      const x=u+shift,b=p*(large?.803:.688),h=large?1.966:1.848
      const c=large?charcoal:0x534139
      ribbon(g,x,Y+.844,.061,b,h,bar,{casework:c,glass:vary(g,blue,.08),division:.677,
         opening:.149,bar:.076,jambs:0})
      M(g,()=>{
         bead(g,x,Y+.763,.111,b+.256,.121,.357,south?pale:tint(umber,1.091),k.stone)
         for(const s of BOTH)post(g,x+s*(b*.5+.037),Y+.784,.093,.127,h+.131,.214,wall,k.brick)
         if(!south)bead(g,x,Y+.846+h,.052,b+.168,.129,.185,tint(wall,.916),k.brick)
      })
      L(g,()=>row(bar-1,b/bar,v=>post(g,x+v,Y+.881,.111,.083,h-.036,.102,c,k.metal)))
      if((south||n>8)&&((i+j*5)%3===1||j===3&&i%4===2)&&j!==0)
         ctx.stock.put('wall-unit',airUnit,g,x+.449,Y-.109,.097,0,.947)
   })
   if(j<3&&south)drip(g,0,Y+2.791,w+.038,.299,pale,.229)
 }
 if(south)row(n+1,p,(x,i)=>{
     if(i%3===0||i===n)post(g,x+shift,.636,.085,.322,y-.952,.275,terracotta,k.brick)
 })
}
function wenEntry(ctx,g){
  port(g,outline[2],outline[3],w=>{
     panel(g,0,.016,0,w,y-.021,brick,k.brick)
     ledge(g,w,y)
     for(let j=1;j<4;j++){
        const Y=base+j*bayHeight
        drip(g,0,Y+.017,w,.308,marl,.238)
        ribbon(g,0,Y+.591,.083,w-2.394,2.291,6,
            {casework:charcoal,glass:0x516570,division:.746,opening:.014,jambs:2})
        M(g,()=>bead(g,0,Y+.49,.123,w-2.14,.128,.317,pale))
     }
     for(const s of BOTH){
        post(g,s*(w*.5-.526),.571,.152,.886,y-1.017,.379,terracotta,k.brick)
        post(g,s*1.938,base,.153,.131,3.271,.202,charcoal,k.metal)
     }
     door(g,0,base,.091,3.747,2.437,{n:4,glass:0x364851,trim:charcoal,sash:0x754969})
     ribbon(g,0,base+2.421,.086,3.851,.716,4,{casework:charcoal,division:0,glass:0x364851})
     slab(g,-2.972,1.983,.143,1.401,.871,.124,0x4b3e37,k.metal)
     M(g,()=>{
        g.sign('清华大学',-2.972,2.592,.217,.731,.191,brass)
        g.sign('外国语言文学系',-2.972,2.236,.214,1.241,.294,brass)
     })
     label(g,'文南楼',2.912,2.464,.129,1.449,.878)
     const span=w+2.074
     box(g,0,3.74,1.104,span,.523,2.512,0xc3b196)
     slab(g,0,4.23,1.115,span+.134,.114,2.647,pale)
     top(g,0,4.35,1.113,span-.212,2.38,slate,k.roof)
     row(7,span/7,v=>post(g,v,3.779,2.388,.136,.519,.153,ash))
     row(5,2.018,u=>downlight(ctx,g,u,3.745,1.971,.187,.107))
     M(g,()=>row(41,.241,v=>bead(g,v,3.695,1.122,.129,.064,2.42,sepia,k.wood)))
     steps(g,0,0,8.948,base,3,.397,1.872,.128,marble)
     top(g,0,base+.006,.867,3.677,1.392,0x53463c,k.metal)
     gutter(g,0,3.439,14,0,.176)
  })
}
const marble=0xb0a394
function wenBack(ctx,g,w){
 panel(g,0,0,0,w,y,terracotta,k.brick)
 ledge(g,w,y)
 door(g,.017,base,.076,2.927,2.548,{trim:charcoal,glass:0x394e56})
 ribbon(g,0,base+2.521,.086,2.94,.665,3,{casework:charcoal,division:0})
 steps(g,0,0,4.682,base,3,.402,1.159,.13,putty)
 box(g,0,3.763,.893,w-.721,.368,2.097,pale)
 downlight(ctx,g,-.862,3.764,1.214,.371,.157)
 downlight(ctx,g,.862,3.764,1.214,.371,.157)
 label(g,'文南楼',2.561,2.358,.073,1.382,.802)
 for(let j=0;j<3;j++){
   const h=base+bayHeight*(j+1)
   ribbon(g,0,h+.382,.019,4.523,2.66,4,{casework:charcoal,division:.611,glass:0x5d7781})
   drip(g,0,h+.1,4.774,.337,marl,.151)
 }
 for(const s of BOTH)slab(g,s*2.334,4.063,.071,.197,y-4.311,.289,buff)
}
const buff=0xe5c8a1
export function wen(ctx){
 const g=shop(ctx,422)
 ring(g,outline,(w,i)=>{
   if(i===2)return
   if(i===10)return wenBack(ctx,g,w)
   if(i===0)return workrooms(ctx,g,w,13,{south:true})
   if(i===12)return workrooms(ctx,g,w,12,{run:w-3.061,shift:-1.536,wall:brick})
   if(i===13)return workrooms(ctx,g,w,3,{run:w-3.451,shift:1.714,wall:brick})
   if(i===8)return workrooms(ctx,g,w,3,{wall:brick})
   if(i===4||i===5||i===7||i===9||i===11)return workrooms(ctx,g,w,2,{large:i===7||i===5,wall:i===9?brick:terracotta,bar:2})
   panel(g,0,.013,0,w,y,terracotta,k.brick)
   ledge(g,w,y)
 })
 wenEntry(ctx,g)
 roof(g,outline,y+.011,0x908d7f)
 roofHatch(g,-11.815,y,-1.384,7.978,4.513,1.618,brick,putty)
 roofHatch(g,19.554,y,1.909,6.24,13.187,.941,buff,ash,PI)
 condensers(ctx,g,25.92,y,-2.392,3,0,.834)
 for(const s of BOTH)condensers(ctx,g,-11.826+s*5.114,y,.568,1,0,1.221)
 M(g,()=>{
    for(const x of [-31.083,-16.732,-1.317,13.436]){
       const z=9.363
       g.cyl(x,.566,z+.174,.086,.086,y-.927,0x8d715f,7,k.metal)
       row(5,2.768,d=>g.cyl(x,7.822+d,z+.169,.102,.108,.09,0x603c35,7,k.metal))
    }
 })
 g.emit()
}
// A low two-storey white office across the cycle sheds. The roof has
// two runs of weathered standing seams between pale party walls.
function whiteGable(g,x,w,h){
 const depth=7.021,rise=1.416
 g.frame(x,0,0,()=>{
    for(const s of BOTH){
       g.frame(0,0,s<0?PI:0,()=>{
          const a=-w*.5-.153,b=w*.5+.153
          const wide=(b-a)/(.804*round((b-a)/.723))
          slope(g,[a,h,depth],[b,h,depth],[b,h+rise,0],[a,h+rise,0],
             x<0?0x878477:0x817f75,{metal:true,wide})
          slab(g,0,h-.284,depth-.178,w+.417,.292,.404,chalk)
          M(g,()=>{
             bead(g,0,h-.082,depth,w+.427,.112,.182,zinc,k.metal)
          })
       })
    }
    for(const s of BOTH){
       const u=s*(w*.5+.098)
       g.tri([u,h-.057,-depth],[u,h-.057,depth],[u,h+rise,.001],chalk,k.wall)
       for(const p of BOTH)g.beam([u,h,p*depth],[u,h+rise,0],.127,0xdacbae,4,k.metal)
    }
    slab(g,0,h+rise-.083,0,w+.584,.178,.276,0xa49d8e,k.metal)
 })
}
function office(ctx){
 const g=shop(ctx,517)
 const h=6.847,white=0xe0d7c6,gray=0x96928c
 const face=(w,n,doorway=false)=>{
   panel(g,0,0,0,w,h-.011,white)
   slab(g,0,.021,.042,w,.682,.148,gray)
   drip(g,0,3.376,w,.218,white,.166)
   for(let j=0;j<2;j++)row(n,w/n,(u,i)=>{
      const v=1.083+j*3.232,f=doorway&&n>6&&i===n-3
      if(j===0&&f){
         door(g,u,.348,.043,2.676,2.51,{trim:steel,glass:blue})
         box(g,u,2.957,.811,4.144,.227,1.873,0xb9aa97)
         top(g,u,3.198,.813,4.128,1.915,0x787d7c,k.metal)
         label(g,'保卫处治安办',u-1.987,2.115,.17,.94,.589)
         steps(g,u,.03,3.233,.348,2,.339,.421,.131,ash)
         downlight(ctx,g,u,2.951,.928,.455,.134)
         treads(g,u)
         return
      }
      const b=(w/n)*.636
      ribbon(g,u,v,.057,b,1.899,3,{casework:alum,glass:vary(g,0x5e7178,.078),division:.741,jambs:0,opening:.091})
      M(g,()=>{
         bead(g,u,v-.07,.131,b+.203,.099,.298,gray)
         bead(g,u,v+1.842,.131,b+.204,.104,.302,chalk)
      })
      if(i%5===3&&j===1)ctx.stock.put('wall-unit',airUnit,g,u+.154,v-1.05,.079,0,.786)
   })
 }
 function treads(g,x){
   for(const s of BOTH)rails(g,x+s*1.624,.334,.422,x+s*1.624,.116,1.173,1,steel,.804,.029)
 }
 ring(g,area(0,0,79.38,13.312),(w,i)=>face(w,i%2?3:21,i%2===0))
 whiteGable(g,-13.962,51.441,h)
 whiteGable(g,25.757,27.409,h-.101)
 for(const x of [-38.741,-17.312,11.744,38.623]){
    for(const s of BOTH)g.cyl(x,0,s*6.912,.093,.088,6.851,0x8e8880,8,k.metal)
 }
 g.emit()
}
function shelter(ctx,g,x,z,w){
 g.frame(x,z,0,()=>{
   const count=round(w/3.329),n=round(w/.704)
   for(const s of BOTH){
      const v=1.571*s,h=2.644
      g.quad([-w*.5,h,v],[w*.5,h,v],[w*.5,3.041,0],[-w*.5,3.041,0],s>0?0xa4b0a9:0x94a5a1,k.metal)
      slab(g,0,h-.166,v,w,.174,.137,zinc)
      M(g,()=>{
         row(n,w/n,u=>g.quad([u-.021,h+.024,v],[u+.027,h+.024,v],
            [u+.027,3.061,0],[u-.021,3.061,0],0x7c8b86,k.metal))
      })
      row(count+1,w/count,(u,i)=>{
         post(g,u,.117,v*.927,.123,2.547,.124,steel,k.metal)
         M(g,()=>{
            g.beam([u,2.135,v*.927],[u,2.799,v*.49],.053,alum,4,k.metal)
            g.beam([u,h-.039,v],[u,2.988,0],.061,steel,4,k.metal)
         })
         if(s>0&&i%3===1&&i<count)downlight(ctx,g,u,2.779,0,.171,.117)
      })
   }
   slab(g,0,2.961,0,w+.098,.136,.186,alum,k.metal)
 })
}
function forecourt(ctx,t){
 const g=shop(ctx,422)
 // Double row behind the old hall, with a second, shorter lean-to.
 const place=[[-35.027,9.201],[-34.091,17.927],[22.35,17.697],[31.987,15.943],[35.368,8.519],
    [35.491,-4.817],[29.81,-4.924],[29.744,8.93]]
 paving(g,place,.142,0xb3a897)
 strip(g,19.332,14.886,13.792,5.354,.161,0xbcb2a1,0,true)
 shelter(ctx,g,-23.749,13.421,20.343)
 shelter(ctx,g,-2.571,13.369,19.759)
 t.park(g,-23.149,13.426,27,-.051,.153,{spacing:.653,turn:1.263})
 t.park(g,-2.537,13.36,26,.017,.149,{spacing:.642,turn:1.289})
 t.pole(g,10.679,13.916,.143,1.077,.484)
 t.pot(g,13.654,13.987,.171,.155)
 t.bowl(g,16.081,12.859,'marigold',1.052,base)
 t.bowl(g,23.114,12.959,'rose',1.041,base)
 t.cycle(g,26.919,10.614,.491,.144,4)
 t.drift(g,14.693,15.008,.174,.173,1.272,2)
 plot(g,area(28.918,12.434,4.189,3.182),.27,0x72583e,kerb,.149)
 t.grove(g,30.03,12.834,'ginkgo',10.116,2,.273)
 t.flowering(g,28.832,12.464,3.518,1.697,.269,2,.914)
 t.hedge(g,'yew',29.611,11.644,1.413,.531,.27)
 strip(g,32.401,4.001,4.493,5.916,.162,0xaa9e8c,0,true)
 t.seat(g,31.101,4.822,-Q,.168)
 t.grove(g,33.064,8.511,'apple',6.379,1,.158)
 t.driftShrubs(g,32.916,8.393,2.805,.018,1.14,.148,2)
 // Garden between the rear stair and the peony walk. Break the sight
 // line twice, leaving the band of narrow north-side windows in view.
 const path=[[34.31,-9.629],[16.129,-14.858],[5.611,-14.857],[2.06,-12.164],
   [-16.721,-12.163],[-28.613,-17.226],[-31.612,-15.373],[-31.494,-8.122],[12.261,-8.044],
   [12.402,-5.047],[27.692,-5.004],[33.513,-6.113]]
 paving(g,path,.115,0xb1a58b)
 strip(g,18.095,-14.279,10.953,6.816,.144,warm,0,true)
 avenue(g,[21.441,-14.341],[17.41,-25.23],3.838,.131,walkway)
 avenue(g,[17.41,-25.21],[12.15,-32.691],3.629,.134,walkway)
 avenue(g,[13.21,-32.617],[3.714,-36.468],3.511,.138,warm)
 avenue(g,[-16.926,-11.141],[-20.564,-24.635],2.451,.117,warm)
 avenue(g,[-20.554,-24.604],[-30.194,-28.864],2.911,.12,warm)
 t.bowl(g,14.011,-13.106,'blush',.956,.156)
 t.bowl(g,20.873,-12.963,'rose',.886,.151)
 t.park(g,28.041,-6.605,13,.004,.139,{spacing:.637})
 t.park(g,-3.624,-9.728,17,.092,.142,{spacing:.644})
 t.pot(g,13.691,-16.519,.12,.151)
 t.pole(g,22.076,-15.812,.143,.962,.447)
 signpost(g,22.314,-13.861,1.446,['文南楼','第四教室楼','第五教室楼'],.956,.147)
 t.drift(g,12.147,-12.232,.135,.348,1.061,1)
 for(const [x,z,n,h] of [[-27.253,-22.471,'plane',10.519],[-27.343,-9.189,'ginkgo',7.517],
   [-19.407,-15.123,'apple',8.413],[-14.498,-19.264,'scholar',12.327],
   [-8.143,-15.984,'apple',7.046],[-.817,-19.874,'plane',13.289],[6.993,-22.182,'apple',8.493],
   [10.639,-16.745,'ginkgo',10.545],[12.378,-28.771,'scholar',5.997],
   [25.682,-16.644,'apple',8.179],[31.377,-29.122,'apple',6.556],
   [23.842,-27.926,'scholar',5.173],[-8.21,-29.627,'apple',7.276],[-16.674,-32.441,'ginkgo',9.474],
   [3.116,-31.861,'apple',6.54],[28.387,-10.198,'ginkgo',11.952]]){
     t.grove(g,x,z,n,h,round(g.rand()*2))
 }
 for(const [x,z,w,a,r,s] of [[-25.157,-20.18,8.472,.191,1.534,2],[-11.995,-15.661,10.332,-.109,1.734,1],
   [3.415,-19.431,13.456,-.093,1.614,1],[25.583,-21.115,10.917,-.184,1.694,0],
   [28.413,-28.462,7.136,-.173,1.456,1],[-24.927,-33.916,7.373,.314,1.484,2],
   [-14.136,-32.146,8.564,-.273,1.123,1],[1.663,-31.895,12.78,.527,1.457,2]]){
    t.driftShrubs(g,x,z,w,a,r,.022,s)
    if(s===1)t.trail(g,x,z+1.164,w,a,.043,'blush',1.651)
 }
 t.fence(g,-15.387,-6.997,25.618,0,.861,.039)
 t.fence(g,3.739,-6.657,12.354,.05,.937,.039)
 t.driftShrubs(g,28.376,-10.482,8.125,.155,1.376,.023)
 t.stone(g,1.503,-17.879,2.437,.265,.027,2)
 t.stone(g,3.029,-17.778,1.316,.288,.032,1)
 for(const [x,z,a] of [[-23.092,-20.113,Q],[-13.149,-13.119,.164],[-9.969,-13.176,.132],
    [13.831,-24.017,-Q],[22.456,-25.941,Q]]){
    strip(g,x,z,3.271,1.691,.132,warm,a,true)
    t.seat(g,x,z,a,.168)
 }
 g.emit()
}
function officeGarden(ctx,t){
 const g=shop(ctx,517)
 strip(g,-.037,7.136,79.21,1.552,.136,0xb5a793)
 strip(g,-.036,-7.581,79.737,2.691,.118,0xb5aa96)
 strip(g,44.621,0,11.211,14.566,.133,0xafa596)
 strip(g,-40.242,0,2.364,12.907,.112,0xafa596)
 signpost(g,45.438,5.564,-Q,['文南楼','第四教室楼','第三教室楼'],.816,.141)
 t.park(g,41.464,-.916,12,-Q,.152,{turn:1.246})
 t.stops(g,45.079,6.116,4,0,2.614,.133)
 t.pot(g,40.591,4.851,-Q,.151)
 t.pole(g,43.853,4.87,.14,.986,.352)
 t.drift(g,42.645,3.211,.149,.521,.981,1)
 plot(g,area(49.643,-.216,2.092,10.834),.197,0x756649,kerb,.154)
 t.grove(g,49.716,-3.254,'scholar',10.687,1,.191)
 t.grove(g,49.362,3.44,'apple',6.823,2,.188)
 t.fence(g,49.976,.071,8.611,Q,.976,.194)
 t.trail(g,48.94,-.637,7.814,Q,.21,'blush',1.691)
 t.driftShrubs(g,-29.789,-10.493,15.622,.029,1.742,.026)
 t.grove(g,-36.311,-9.113,'scholar',11.483,0)
 t.grove(g,-26.693,-9.634,'ginkgo',9.776,1)
 t.grove(g,-39.743,4.912,'ginkgo',10.263,1)
 g.emit()
}
export function language(ctx,t){
 const site=(x,z)=>x>66.741&&x<137.432+.049*z&&z>74.697-.074*x&&z<144-.066*x&&(x>76||z<79.839)||
   x>47.309&&x<=76&&z>117.444&&z<144.116-.066*x
 ctx.skipTree.push(site)
 ctx.skipGrass.push(site)
 ctx.skipBike.push(site)
 ctx.skipLamp.push((x,z)=>x>140&&x<142&&z>116&&z<120)
 wen(ctx)
 office(ctx)
 forecourt(ctx,t)
 officeGarden(ctx,t)
}


