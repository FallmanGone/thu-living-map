// The third civil engineering building. Its four-storey west side and
// white entrance frame face Kaifeng. The five-storey office looks south
// across the green. A single high hall and two bands of skylights to north.
import {
 shop,k,level,M,L,N,PI,Q,TAU,BOTH,sin,cos,min,max,abs,round,ceil,floor,hypot,port,row,ring,area,
 arc,along,list,pick,put,block,turn,orb,rect,face,reveal,panel,box,slab,skin,top,bead,post,ribbon,
 roof,board,door,parapet,coping,downlight,label,glyphs,seams,rails,steps,condensers,roofHatch,lamp,
 ash,grey,sand,grout,steel,slate,ivory,alum,ink,bronze,chrome,putty,brass,limestone,tint,vary,zinc,blend
} from './civilKit.js'
import {strip,gutter} from './civilGarden.js'
const clay=0xc48b6e,tile=0xd69a75,brick=0x9f5539,copper=0x955535,sienna=0x93563e,
 shell=0xe6dfcc,white=0xf1eada,soffit=0xbdb3a5,concrete=0xb5aea0,chalk=0xdcd7c9,
 charcoal=0x3d3d42,iron=0x464950,dark=0x414042,frost=0x4d6b79,bay=0x587586,
 skylight=0x6d939c,blue=0x698892,beam=0x656870,flange=0x43484f,bronzeLeaf=0xb3934e
const low=.274,pitch=3.508,west=-22.38,front=58.694,rear=27.872,hallN=-58.688,hallS=11.312,
 hallW=-11.504,hallE=27.29,bayH=17.5,officeH=18,plinth=7.134,officeRoof=17.329,annexRoof=14.024
// Rotating solar blades. Only the near mesh needs the perforations
// and silver edge. The long brass strips retain their profile from afar.
function vane(g,j,c){
 const h=pitch-.269,w=1.486
 const frame=0x4a5052
 skin(g,0,.028,0,w,h,c,k.metal)
 level(g,-184,()=>skin(g,w*.5,.024,.021,.109,h,dark,k.metal))
 M(g,()=>{
   for(const a of BOTH){
      post(g,a*(w-.059)*.5,.003,0,.091,h+.083,.097,frame,k.metal)
      bead(g,0,a>0?h-.009:.011,0,w+.014,.088,.107,frame,k.metal)
   }
   skin(g,0,.088,-.011,w-.119,h-.102,tint(c,.887),k.metal)
   skin(g,w*.433,.067,.034,.032,h-.088,brass,k.metal)
   row(4,.296,(x,i)=>{
      const shade=tint(c,j===1?.857+.053*i:.921+.048*((i+j)%3))
      skin(g,x,.148,.016,.279,h-.245,shade,k.metal)
   })
 })
 L(g,()=>{
    row(7,.179,(x,i)=>{
       row(11,.258,(y,q)=>{
          const high=h*.5+y+.027+(i%2?.067:0)
          if((i+j+q)%5===1||q===2&&i===2)return
          for(const a of BOTH)skin(g,x,high,a*.025,.067,.061,(q+i)%4===1?brass:tint(c,.717),k.metal)
       })
    })
 })
}
function louvre(ctx,g,x,z,y,i,a){
 const j=abs((i*11+round(x*3))%4),c=[0xe2b455,0xecc572,0xdcb561,0xf5d181][j]
 ctx.stock.put('solar-'+j,G=>vane(G,j,c),g,x,y,z,a,1)
}
function tieHoles(g,x,y,z,w,h){
 board(g,x,y,z,w,h,white,{step:1.399,width:2.186,salt:.063,fade:.119})
 L(g,()=>{
    const n=round(w/.684),m=round(h/.717)
    row(n,w/n,u=>row(m,h/m,(v,i)=>{
       const Y=y+h*.5+v
       skin(g,x+u,Y,z+.022,.062,.063,0x938a80,k.stone)
       skin(g,x+u,Y+.033,z+.024,.044,.019,0x77736e,k.stone)
    }))
 })
}
function gate(ctx,g){
 const W=17.837,H=8.148,B=11.854,h=6.747,z=2.527,D=3.938
 const width=(W-B)*.5
 // Cast concrete gate with a dark recessed steel lintel and door closer.
 for(const a of BOTH){
    const x=a*(W-width)*.5
    slab(g,x,.116,z-D*.5,width,h-.101,D,shell)
    tieHoles(g,x,.119,z+.013,width,h-.11)
    L(g,()=>skin(g,a*(B*.5+.021),.181,z+.046,.046,h-.194,0xbfb8aa,k.stone))
 }
 box(g,0,h,z-D*.5,W,H-h,D,shell)
 tieHoles(g,0,h,z+.022,W,H-h)
 M(g,()=>{
    const c=0x985338
    glyphs(g,'新土木馆',-7.485,4.231,z+.063,1.198,4.53,0x6b3f33,true)
    glyphs(g,'新土木馆',-7.519,4.268,z+.101,1.213,4.562,c,true)
    top(g,0,H+.018,.507,17.398,3.698,soffit,k.metal)
    for(const q of BOTH)bead(g,0,H+.018,.474+q*1.878,17.448,.073,.103,alum,k.metal)
 })
 box(g,0,6.091,.681,B+.056,.604,3.942,0x756f69,k.metal)
 box(g,0,5.936,1.021,B+.061,.181,4.031,charcoal,k.metal)
 top(g,0,6.127,2.792,B-.056,.468,iron,k.metal)
 ribbon(g,0,low,-.992,B,5.867,10,{rows:2,division:.556,casework:charcoal,glass:frost,jambs:1,opening:0})
 for(const s of BOTH){
    door(g,3.332*s,low,-.869,2.632,2.538,{n:2,sash:0,trim:iron,glass:frost})
    downlight(ctx,g,3.648*s,5.918,1.091,.294,.138)
 }
 // The glazed revolving leaf has two open sides. The narrow middle
 // segment and the rail are the only opaque parts of this semicircle.
 const P=arc(0,-.683,1.478,.047,PI-.047,11)
 ring(g,P,(w,i)=>{
    if(i!==2&&i!==8)skin(g,0,low,.01,w+.019,2.459,i%4===0?0x536b70:0x30464d,k.dark)
    M(g,()=>{
      post(g,-w*.5,low,.021,.053,2.503,.062,alum,k.metal)
      bead(g,0,low+.033,.023,w+.012,.046,.071,alum,k.metal)
    })
 },false)
 g.cyl(0,low+2.467,-.627,1.543,1.541,.298,iron,16,k.metal)
 g.cyl(0,low+2.442,-.627,1.557,1.557,.053,alum,16,k.metal)
 downlight(ctx,g,0,5.935,2.172,.661,.181)
 strip(g,0,.737,B+.252,4.595,low,0xc6b8a3,0,true)
 gutter(g,0,2.847,15,0,low+.03)
}
function lattice(ctx,g,x,z,w,n,rows=3,angled=true,plain=false){
 // Shared module, upper three stories of the west-facing galleries.
 ribbon(g,x,3.523,z-1.452,w,pitch*rows,n,{rows,casework:iron,glass:bay,division:.279,opening:.035,jambs:2})
 for(let i=0;i<=rows;i++){
    const y=3.502+pitch*i
    box(g,x,y-.147,z-.951,w+.041,.223,1.768,iron,k.metal)
    M(g,()=>bead(g,x,y-.029,z-.149,w-.041,.086,.197,i===rows?alum:beam,k.metal))
 }
 row(n,w/n,(u,i)=>{
    const seed=x+u
    const a=angled?.962:1.495
    M(g,()=>post(g,seed,3.409,z-.012,.088,pitch*rows+.234,.112,charcoal,k.metal))
    for(let r=0;r<rows;r++){
       const y=3.613+pitch*r
       let angle=a
       if(plain&&r>0&&abs(u)<w*.28)angle=1.536
       else if(angled&&i%8===6)angle=1.427
       louvre(ctx,g,seed-.143,z-.592,y,i+r,angle)
    }
 })
}
// North end of the side office. A diagonal I-beam crosses the full height
// of its three glazed stories above a long flight of steps.
function crossBrace(g,w){
 const p=[-w*.48,13.487,.511],q=[w*.311,3.871,.511]
 const dx=q[0]-p[0],dy=q[1]-p[1],d=hypot(dx,dy)
 const P=(v,t,z)=>[p[0]+dx*v+dy*t/d,p[1]+dy*v-dx*t/d,z]
 g.quad(P(0,-.225,.481),P(0,.225,.481),P(1,.225,.481),P(1,-.225,.481),beam,k.metal)
 for(const s of BOTH){
    g.quad(P(0,.241*s,.174),P(1,.241*s,.174),P(1,.241*s,.708),P(0,.241*s,.708),iron,k.metal)
    M(g,()=>g.beam(P(0,.228*s,.695),P(1,.228*s,.695),.041,flange,4,k.metal))
 }
 M(g,()=>row(7,1/8,v=>g.beam(P(.5+v,.225,.549),P(.5+v,-.225,.549),.026,iron,4,k.metal)))
}
function northGable(ctx,g){
 const w=abs(west-hallW),x=(west+hallW)*.5
 g.frame(x,-49.074,PI,()=>{
    ribbon(g,0,3.733,-.432,w,10.063,11,{rows:3,casework:iron,division:.288,glass:bay})
    ribbon(g,0,.103,-3.038,w,3.516,8,{rows:1,glass:frost,casework:dark})
    box(g,0,3.216,-1.536,w,.559,3.341,flange,k.metal)
    for(const s of BOTH)post(g,s*w*.463,3.387,.133,.49,10.876,.613,iron,k.metal)
    for(let j=0;j<4;j++){
       const y=3.331+pitch*j
       slab(g,0,y,0,w,.537,.449,beam,k.metal)
       for(const t of [0,.529])bead(g,0,y+t,.023,w+.064,.064,1.124,flange,k.metal)
       M(g,()=>row(3,3.219,u=>post(g,u,y,.224,.081,.546,.437,iron,k.metal)))
    }
    crossBrace(g,w)
    // Staircase rises to a plinth outside the gable. It doubles back under
    // the glass span, leaving the cycle track level at the eastern end.
    steps(g,-1.557,.041,6.862,2.925,18,.342,1.562,.114,concrete)
    slab(g,-1.585,.011,-1.454,6.893,2.899,3.064,concrete)
    for(const s of BOTH){
       const x=-1.55+s*3.415
       rails(g,x,2.967,1.701,x,.141,7.717,8,iron,.913,.042,1)
       rails(g,x,2.945,.061,x,2.956,1.726,2,iron,.914,.041,1)
    }
    slab(g,3.597,.037,1.481,3.241,2.936,4.838,clay,k.wall)
    board(g,3.58,.091,3.912,3.224,2.874,tile,{step:.408,width:1.166})
    label(g,'新土木馆',3.517,1.636,3.947,1.133,.583)
    lamp(ctx,g,-1.562,2.942,.693,.317)
 })
}
function westWall(ctx,g){
 g.frame(west,0,Q,()=>{
   const l=-49.055,r=rear,w=r-l
   // The top row lasts only over the entrance and its projecting return.
   const x=10.86,h=18.075
   const doorW=17.837,left=x-doorW*.5,right=x+doorW*.5
   for(const [a,b] of [[l,left-.058],[right+.024,r]]){
      const c=(a+b)*.5,d=b-a
      if(c<0){
         board(g,c,.084,-1.212,d,3.424,brick,{kind:k.brick,step:.392,width:1.793})
         row(6,d/6,(u,i)=>{
            const X=c+u
            if(i===0||i===3)ribbon(g,X,.464,-1.161,2.018,2.715,2,{glass:frost,casework:dark})
            else{
              skin(g,X,1.283,-1.17,4.946,1.182,0x523e35,k.dark)
              M(g,()=>row(8,.127,v=>bead(g,X,1.871+v,-1.117,4.882,.051,.118,0x735b46,k.wood)))
            }
            post(g,X+d/12-.167,.107,-1.022,.437,3.326,.429,i===0?iron:brick,k.brick)
         })
      }else ribbon(g,c,.179,-1.664,d,3.454,6,{glass:frost,casework:dark})
   }
   const capStart=1.41,capEnd=20.291
   lattice(ctx,g,(l+capStart)*.5,-.011,capStart-l,45,3,true)
   lattice(ctx,g,(r+capEnd)*.5,-.018,r-capEnd,7,3,true)
   // Clear opening and raised glass parapet over the white door. A tall
   // set of gold vanes wraps the raised row and the deck below it.
   const mid=(capStart+capEnd)*.5,side=capEnd-capStart
   ribbon(g,mid,7.633,-1.664,side,9.878,18,{rows:3,casework:dark,glass:blue,division:.337,jambs:2})
   for(const a of BOTH){
      post(g,mid+a*(side*.5-.181),3.123,-1.341,.347,14.627,.527,shell)
      board(g,mid+a*(side*.5-.177),8.112,-1.044,.361,9.612,shell)
   }
   for(let j=0;j<3;j++){
      const y=7.046+j*pitch
      box(g,mid,y,-1.013,side,.328,1.881,j===2?chrome:beam,k.metal)
      rails(g,mid-side*.47,y+.127,-.247,mid+side*.47,y+.127,-.247,17,iron,1.007,.028,1)
       row(18,side/18,(u,i)=>louvre(ctx,g,mid+u-.061,-.497,y+.349,i+j,abs(u)<4.735?1.545:1.004))
   }
   slab(g,mid,h-.686,-.951,side,.698,1.819,chalk)
   g.frame(x,0,0,()=>gate(ctx,g))
 })
 // Rear roof return, open air apartment rising above the longer annex.
 const cap=area(-16.922,10.874,10.911,18.894)
 for(const s of BOTH){
   g.frame(-16.92,10.872+9.441*s,s>0?0:PI,()=>{
      ribbon(g,0,14.09,-.18,10.843,3.693,8,{casework:iron,glass:blue,division:.319})
      for(const a of BOTH)post(g,a*5.172,14.065,.006,.563,3.693,.461,white)
      bead(g,0,17.557,0,10.949,.441,.396,white)
   })
 }
 roof(g,cap,17.648,0xb4aea1)
 coping(g,cap,17.647,.413,white,{cap:alum})
 condensers(ctx,g,-14.486,17.648,6.086,4,Q,.937)
 roofHatch(g,-16.241,17.648,15.988,5.193,4.219,.918,putty,alum)
 const wing=area(-16.96,-23.845,10.883,50.458)
 roof(g,wing,annexRoof,0xb9ae9f)
 coping(g,wing,annexRoof,.454,alum,{cap:steel})
 roof(g,area(-16.949,24.028,10.921,7.711),annexRoof,0xaba291)
 for(const x of [-20.838,-14.936])slab(g,x,annexRoof+.017,-23.742,.127,.032,49.234,0x948b7f,k.metal)
 northGable(ctx,g)
}

// Shallow facets of laminated glass along the two long sides of the hall.
// The clear span reads as one broad, quiet plane from the district camera.
function lights(g,x,y,z,w,d,s){
 const n=round(d/1.221),p=d/n,b=.608
 g.frame(x,z,s<0?0:PI,()=>{
   const P=(r,v,off=0)=>[r*w*.5,y+b*(1+r)*.5+off,v]
   const A=P(-1,-d*.5),B=P(1,-d*.5),C=P(1,d*.5),D=P(-1,d*.5)
   g.quad(A,B,C,D,skylight,k.dark)
   g.quad([B[0],y,B[2]],[C[0],y,C[2]],C,B,slate,k.metal)
   g.tri(A,B,[B[0],y,B[2]],iron,k.metal)
   g.tri(D,C,[C[0],y,C[2]],iron,k.metal)
   for(const t of BOTH)slab(g,w*.5*t,y-.049,0,.149,t>0?.739:.172,d+.091,0x858989,k.metal)
   M(g,()=>row(n,p,(v,i)=>{
      const l=v-p*.5,r=v+p*.5
      const c=vary(g,skylight,.144)
      g.quad(P(-1,l,.023),P(1,l,.023),P(1,r,.023),P(-1,r,.023),c,k.dark)
      g.beam(P(-1,l,.056),P(1,l,.056),i%5===0?.097:.053,i%5===0?alum:iron,4,k.metal)
   }))
   M(g,()=>post(g,0,y,0,.072,.363,d,steel,k.metal))
 })
}
function freight(ctx,g,x,y,z,w,h){
 ribbon(g,x,y,z,w,h,5,{rows:4,division:.34,opening:0,casework:iron,glass:0x446271})
 for(const t of BOTH){
   const X=x+t*w*.5
   slab(g,X,.079,z+.134,.25,h,.36,soffit)
   post(g,X-t*.081,.1,z+.141,.086,h,.213,zinc,k.metal)
 }
 for(const y0 of [.163,1.046,2.615,4.162])skin(g,x,y+y0,z+.106,w-.343,.091,iron,k.metal)
 for(const t of BOTH)M(g,()=>{
   const X=x+t*(w*.5+.38)
   g.cyl(X,.128,z+.397,.084,.084,.833,0xdab764,8,k.metal)
   g.cyl(X,.662,z+.397,.089,.089,.162,charcoal,8,k.metal)
 })
 downlight(ctx,g,x,y+h-.424,z+.344,.328,.18)
}
function hall(ctx,g){
 const x=(hallW+hallE)*.5,w=hallE-hallW,d=hallS-hallN,z=(hallN+hallS)*.5,base=16.968
 const outline=area(x,z,w,d)
 roof(g,outline,base,0xbab1a2,[],0,1.625)
 coping(g,outline,base,bayH-base,chalk,{cap:alum,d:.335,joint:1.322})
 roof(g,area(x,-44.741,w-6.231,22.662),base+.037,0xe0d2b8,[],0,1.591)
 for(const s of BOTH){
    lights(g,x+s*(.5*w-1.873),base+.022,z-.933,2.051,61.958,s)
    M(g,()=>{
       post(g,x+s*(.5*w-3.031),base,z,.169,.088,d-2.197,steel,k.metal)
       slab(g,x+s*15.89,base+.045,z,.112,.043,d-2.314,0x948778,k.metal)
    })
 }
 M(g,()=>{
    row(13,4.674,v=>bead(g,x,base+.047,z+v,w-6.596,.021,.042,0x9c968b,k.metal))
    for(const a of BOTH)for(const b of BOTH)slab(g,x+a*16.115,base+.032,z+b*33.127,.778,.24,1.091,0x847c72,k.stone)
 })
 g.frame(x,hallN,PI,()=>{
    // Service elevation. The angled band above the loading bay continues
    // across the smooth expanse of the concrete wall.
    board(g,0,.061,-.474,w,base-.052,chalk,{step:1.434,width:2.136,fade:.13})
    slab(g,0,.058,-.163,w,.607,.667,0x91877d)
    slab(g,0,15.92,-.264,w,1.093,.558,shell)
    ribbon(g,-.184,13.581,-.389,w-2.813,2.344,35,{glass:blue,division:0,casework:iron,opening:0})
    for(const a of BOTH)slab(g,a*(w*.5-.371),.053,-.309,.749,base,.658,shell)
    const X=9.675
    ribbon(g,X,6.574,-.242,5.484,7.026,4,{rows:2,division:.318,casework:iron,glass:frost})
    freight(ctx,g,X,.126,-.083,5.817,6.488)
    M(g,()=>{
       glyphs(g,'清华大学土木工程系',5.208,8.159,-.362,.853,8.337,ink,true)
       row(28,1.03,u=>post(g,-.2+u,13.49,-.158,.116,2.501,.509,alum,k.metal))
    })
    for(const a of [-14.433,-10.893,-7.313]){
       skin(g,a,1.891,-.431,2.431,1.163,slate,k.dark)
       L(g,()=>row(8,.124,v=>bead(g,a,2.413+v,-.323,2.431,.046,.22,zinc,k.metal)))
    }
 })
 for(const s of BOTH){
    g.frame(s>0?hallE:hallW,z,-s*Q,()=>{
       const count=10,c0=0
       board(g,c0,.021,-.384,d,base-.018,0xd2cdc1,{step:1.869,width:3.48,salt:.049,fade:.117})
       for(let j=0;j<count;j++){
          const X=-d*.5+(j+.5)*(d/count),b=d/count
          slab(g,X-b*.5+.189,.07,-.168,.361,base,.493,chalk)
          const y=12.923
          ribbon(g,X,y,-.297,b-.843,2.477,5,{glass:0x496875,division:.768,opening:0,casework:0x697177})
          slab(g,X,y-.179,-.163,b-.629,.186,.622,chalk,k.metal)
          if(s<0||j<1||j===8)continue
          if(j===3||j===9){
             freight(ctx,g,X,.141,-.049,4.753,5.623)
          }else{
             const height=7.174
             ribbon(g,X,3.717,-.296,1.749,height,2,{rows:2,glass:0x627580,division:.816,opening:0,casework:iron})
             M(g,()=>{for(const a of BOTH)post(g,X+a*.934,3.65,-.181,.111,height+.182,.417,0xdcd6c7)})
          }
       }
       slab(g,0,.019,-.234,d,.453,.563,0x8f8578)
       slab(g,0,16.166,-.311,d,.836,.699,shell)
    })
 }
 // South return of the hall. An intermediate room behind the white gate
 // looks into a narrow outside court between the two large roofs.
 g.frame(x,hallS,0,()=>{
   board(g,0,.053,-.082,w,base-.071,concrete,{step:1.472,width:2.381})
   ribbon(g,2.097,13.717,.014,w-6.132,2.326,25,{division:.68,casework:iron,glass:frost})
   for(let i=0;i<7;i++)post(g,2.188+(i-3)*4.681,13.645,.107,.394,2.461,.632,chalk)
   slab(g,0,16.051,-.097,w,.989,.391,chalk)
   const h=13.647,d=8.715
   board(g,0,.043,d,w,h-.032,chalk,{step:1.48,width:2.796})
   ribbon(g,0,.794,d+.037,w-2.266,11.378,20,{rows:3,glass:frost,casework:iron,division:.716})
   for(let j=0;j<3;j++)bead(g,0,.788+j*3.749,d+.151,w-.531,.577,.412,shell)
   for(const s of BOTH){
      g.frame(s*w*.5,d*.5,-Q*s,()=>{
        board(g,0,.086,0,d,h-.071,shell)
        ribbon(g,0,2.11,.037,d-1.125,8.781,5,{rows:3,glass:bay,casework:iron})
      })
   }
   const lid=area(0,d*.5,w,d)
   roof(g,lid,h,0xada293)
   coping(g,lid,h,.437,shell)
   roofHatch(g,-2.931,h,4.721,12.524,6.169,1.029,ash,soffit)
   condensers(ctx,g,4.311,h,4.476,3,Q,.916)
   condensers(ctx,g,12.41,h,2.12,3,0,.784)
   top(g,10.133,h+.054,5.703,9.217,.472,0x807971,k.metal)
 })
}
function offsetBridge(ctx,g){
 // The short north-south connection between the wings edges the light well.
 const w=10.833,d=7.917
 g.frame(-16.983,23.988,0,()=>{
   slab(g,0,.012,0,w,3.431,d,brick,k.brick)
   ribbon(g,0,3.313,0,w,10.522,7,{rows:3,glass:bay,casework:iron})
   g.frame(w*.5,0,-Q,()=>{
     ribbon(g,0,3.186,0,d,10.847,6,{rows:3,glass:bay,casework:iron})
     crossBrace(g,d)
     for(const y of [3.461,6.951,10.443,13.968])bead(g,0,y,.154,d,.381,.392,iron,k.metal)
   })
 })
 strip(g,7.613,24.009,40.993,8.384,.137,0xb3a18f)
}
// The deep, asymmetric south balcony. Three tall bays contain small
// side-lights; the four largest cuts line up with the open meeting loggia.
function balconies(g){
 const W=33.748,x=-27.318+W*.5,h=officeH-plinth,d=3.261
 const bounds=[0,2.101,4.259,6.573,8.578,13.683,15.74,17.948,20.446,24.562,26.812,28.94,31.171,33.748]
 const wide=[4,8,11]
 g.frame(x,0,0,()=>{
    ribbon(g,0,plinth+.072,-d,W,10.351,21,{rows:3,casework:iron,division:.34,glass:frost})
    // Continuous soffit and reflected warm light under the parapet.
    box(g,0,plinth-.446,-d*.5,W,.627,d+.22,clay)
    box(g,0,officeH-.632,-d*.5,W,.659,d+.227,tile)
    top(g,0,plinth+.191,-d*.5,W,d+.118,0xb99279)
    M(g,()=>{
      bead(g,0,plinth+.066,.105,W,.119,.191,tile)
      skin(g,0,officeH-.642,.119,W,.057,copper,k.metal)
    })
    const Y=13.996
    for(const [i,v] of bounds.entries()){
       const X=v-W*.5,b=i===0||i===bounds.length-1?.86:.459
       slab(g,X,plinth+.071,-d*.5,b,h-.28,d+.141,clay)
       board(g,X,plinth+.192,.092,b,h-.235,tile,{step:.987,width:1.283})
       if(i===bounds.length-1)continue
       const a=bounds[i+1]-v,C=X+a*.5
       box(g,C,Y,-d*.5,a+.043,.439,d+.152,clay)
       if(!wide.includes(i)){
          const bottom=i%3===0?10.285:11.264
          post(g,C,bottom,-d*.467,.241,officeH-.539-bottom,d*.932,clay)
          skin(g,C,bottom,-.005,.241,officeH-.555-bottom,tile,k.wall)
          if(i%3===0)box(g,C,bottom,-d*.337,a,.291,d*.721,clay)
       }else{
          top(g,C,10.613,-1.798,a,2.671,sand)
          rails(g,C-a*.43,10.609,-.786,C+a*.43,10.609,-.786,3,steel,.972,.024,2)
       }
    }
    for(const y of [plinth+.195,14.45])rails(g,-W*.488,y,-.718,W*.488,y,-.718,21,iron,.951,.026,1)
 })
}
function copperLattice(g,w,x,n,tint0){
 g.frame(x,0,0,()=>{
   const d=2.291
   ribbon(g,0,.223,-d,w,17.412,n,{rows:5,casework:iron,division:.289,glass:bay,opening:.045,jambs:2})
   for(let j=0;j<4;j++){
      const y=6.934+j*pitch
      box(g,0,y,-1.162,w,.426,2.471,tint0)
      M(g,()=>bead(g,0,y+.367,.069,w,.069,.083,tile,k.metal))
   }
   row(n,w/n,(u,i)=>{
      const a=1.26+.122*((i*3)%4)/4
      g.frame(u,-1.112,a,()=>{
         for(let j=0;j<3;j++){
            slab(g,0,7.294+j*pitch,0,2.407,pitch-.344,.217,i%3===1?sienna:clay)
            M(g,()=>skin(g,0,7.293+j*pitch,.122,2.311,pitch-.366,tint(i%3===1?sienna:tile,.94),k.wall))
         }
      })
   })
   for(const s of BOTH)slab(g,s*(w*.5-.298),plinth,-1.033,.612,officeH-plinth,2.497,tint0)
 })
}
function officeFront(ctx,g){
 const h=plinth-.418
 g.frame(0,front,0,()=>{
    const x=-6.654,w=41.1
    ribbon(g,-.049,.031,-2.337,54.463,h,38,{rows:2,casework:charcoal,division:.274,glass:frost,jambs:2})
    row(32,w/32,(u,i)=>{
       const X=x+u
       if(abs(X+14.028)<2.492)return
       g.frame(X,-1.183,1.159,()=>{
           slab(g,0,.188,0,2.16,h-.174,.179,i%3?0xb87852:0xa46a49)
           M(g,()=>{
              skin(g,0,.246,.104,1.998,h-.388,vary(g,0xbd865d,.104),k.wall)
              post(g,1.143,.174,0,.174,h-.143,.211,0x85523e,k.metal)
           })
       })
    })
    for(const X of [-14.031,21.236])g.frame(X,-1.931,0,()=>{
       const y=X>0?1.181:.289
       ribbon(g,0,y,.124,6.179,6.81-y,5,{casework:dark,glass:blue,division:.749,rows:2})
       door(g,0,y,.189,4.407,2.539,{n:4,trim:dark,glass:frost,sash:0})
       if(X<0){
          box(g,0,3.377,1.295,6.629,.256,2.929,0x8d806f,k.metal)
          steps(g,0,.021,6.373,.251,1,.371,2.416,.135,soffit)
          label(g,'新土木馆',-2.616,2.491,.239,.817,.519)
       }else{
          steps(g,0,.081,10.081,1.181,7,.413,3.067,.14,limestone)
          for(const s of BOTH)rails(g,4.887*s,1.173,3.176,4.887*s,.162,6.041,4,charcoal,.986,.034,1)
       }
       downlight(ctx,g,0,3.398,1.7,.494,.127)
    })
    balconies(g)
    copperLattice(g,19.521,17.556,12,clay)
    for(const y of [3.417,6.504])bead(g,24.19,y,-1.729,5.813,.322,.664,dark,k.metal)
    post(g,6.762,6.701,-1.312,.791,11.386,3.071,copper,k.wall)
    top(g,6.762,18.094,-1.312,.879,3.273,tile)
    strip(g,-.011,.264,54.476,5.472,.126,0xafa190)
 })
}
function sideElevation(ctx,g){
 const w=front-rear,z=(front+rear)*.5
 for(const a of BOTH){
    g.frame(a*27.282,z,-Q*a,()=>{
      if(a<0){
         // Right side of the entrance photo. A red ashlar frame hides
         // the vertical turn between the golden gallery and the south bay.
         board(g,0,.014,-1.659,w,officeRoof,clay)
         ribbon(g,0,.262,-1.608,w-.917,17.432,16,{rows:5,glass:frost,casework:charcoal,division:.311})
         for(let j=0;j<5;j++)bead(g,0,3.489+j*pitch,-.67,w,.476,1.781,tile)
         row(14,w/14,(u,i)=>{
             const r=1.418+(i%3)*.072
             g.frame(u,-.926,r,()=>{
                slab(g,0,3.531,.067,1.847,14.448,.492,clay)
                M(g,()=>post(g,.667,3.657,-.296,.457,13.927,.274,copper,k.wall))
             })
         })
         for(const t of BOTH)slab(g,t*(w*.5-.239),.012,-.921,.657,17.995,2.257,clay)
      }else{
         copperLattice(g,w,0,18,clay)
         for(const j of [0,1])bead(g,0,3.229+j*pitch,-1.301,w,.33,1.894,tile)
         row(11,w/11,u=>post(g,u,.051,-1.858,.375,6.788,.781,brick,k.brick))
      }
      strip(g,0,.474,w,5.444,.133,0xb2a38c)
    })
 }
 // North wall around the small open light well.
 g.frame(0,rear,PI,()=>{
    board(g,0,.035,-.992,54.519,officeRoof,clay,{step:1.024,width:2.118})
    ribbon(g,0,.512,-.917,52.991,16.742,27,{casework:iron,glass:blue,rows:5,division:.32})
    row(14,3.848,u=>post(g,u,.141,-.416,.497,17.447,1.038,clay))
    for(let j=0;j<5;j++)slab(g,0,3.069+j*pitch,-.44,54.608,.529,1.12,tile)
    for(const s of BOTH)slab(g,s*26.752,.03,-.751,1.108,17.931,1.691,tile)
 })
}
function officeLid(ctx,g){
 const lid=area(0,(front+rear)*.5,54.545,front-rear),y=officeRoof
 roof(g,lid,y,0x918c83,[],0,1.174)
 coping(g,lid,y,.738,clay,{cap:0xdbab87,d:.326,joint:1.787})
 // One narrow roof light above the office atrium with top-opening
 // transoms. The crest stands above the plenum but below the ridge vents.
 g.frame(-8.786,43.633,0,()=>{
    const w=14.061,d=10.043,h=1.131
    slab(g,0,y,0,w+.462,.427,d+.546,zinc,k.metal)
    const p=(u,z,t=0)=>[u,y+.436+h*(1-abs(z*2/d))+t,z]
    for(const s of BOTH){
       const X=w*s*.5
       g.tri(p(X,-d*.5),p(X,0),p(X,d*.5),0x59606a,k.metal)
       row(11,w/11,(x,i)=>{
          for(let j=0;j<3;j++){
             const z=d*j*s/6,z1=d*(j+1)*s/6,a=x-w/22,b=x+w/22
             g.quad(p(a,z),p(a,z1),p(b,z1),p(b,z),vary(g,skylight,.127),k.dark)
             M(g,()=>{
                g.beam(p(a,z,.033),p(b,z,.033),.047,alum,4,k.metal)
                g.beam(p(a,z,.048),p(a,z1,.047),.059,steel,4,k.metal)
             })
          }
       })
       g.beam(p(X,0,.038),p(X,d*.5,.038),.088,alum,5,k.metal)
       g.beam(p(X,0,.038),p(X,-d*.5,.038),.088,alum,5,k.metal)
       bead(g,0,y+.392,s*d*.5,w+.263,.134,.169,alum,k.metal)
    }
    bead(g,0,y+h+.382,0,w+.247,.176,.214,chrome,k.metal)
 })
 // Keep the broad grey roof readable between the three plant areas.
 roofHatch(g,-20.336,y,32.563,8.451,6.884,1.257,soffit,alum)
 roofHatch(g,-3.474,y,31.974,20.44,4.823,1.114,concrete,putty,PI)
 roofHatch(g,7.229,y,45.496,4.273,10.293,1.193,ash,chrome,Q)
 roofHatch(g,-14.814,y,51.583,8.611,2.923,1.046,steel,zinc)
 for(const [x,z,n,a,s] of [[-21.092,44.924,7,Q,.92],[-16.452,43.482,6,Q,.925],
   [-10.219,36.623,9,0,.994],[.857,39.173,4,0,.826],[2.67,45.529,5,Q,.866],
   [8.962,52.658,6,0,1.187],[17.967,52.621,4,0,1.172],[-10.995,53.373,5,0,.892]
 ])condensers(ctx,g,x,y,z,n,a,s)
 M(g,()=>{
    for(const [x,z,w,d] of [[2.008,50.049,1.197,13.248],[-5.843,49.584,15.63,.746],[12.648,50.723,18.821,.782],
        [-18.327,43.441,.666,13.372],[10.738,43.348,1.126,14.863]]){
       slab(g,x,y+.06,z,w,.452,d,0xb9b8aa,k.metal)
       top(g,x,y+.519,z,w-.036,d-.053,chrome,k.metal)
    }
    for(const s of BOTH)for(const v of BOTH){
       slab(g,23.663*s,y+.019,43.327+v*11.892,1.213,.242,1.436,0x817468,k.metal)
       g.cyl(23.663*s,y+.262,43.327+v*11.892,.083,.055,1.973,zinc,6,k.metal)
    }
 })
}
function skywalk(ctx,g){
 // Eastward link to the 1998 building above the gap in the forecourt.
 g.frame(33.212,44.986,.0018,()=>{
    const y=7.656,w=14.614,d=3.174
    box(g,0,y,0,w,.511,d,flange,k.metal)
    slab(g,0,y+3.472,0,w,.328,d+.162,flange,k.metal)
    roof(g,area(0,0,w,d),y+3.821,ash)
    for(const s of BOTH)g.frame(0,s*d*.5,s>0?0:PI,()=>{
       ribbon(g,0,y+.521,-.076,w,2.97,10,{casework:charcoal,glass:0x496572,division:.34,opening:0})
       for(const a of BOTH)bead(g,0,a>0?y+3.353:y+.283,.046,w,.275,.217,beam,k.metal)
       for(const a of BOTH)g.beam([0,y+.411,.188],[a*w*.489,y+3.528,.188],.133,iron,4,k.metal)
       post(g,0,y+.406,.152,.187,3.201,.187,flange,k.metal)
    })
    downlight(ctx,g,0,y,.18,.328,.162)
 })
}
export function civilNew(ctx){
 const g=shop(ctx,621)
 hall(ctx,g)
 westWall(ctx,g)
 offsetBridge(ctx,g)
 officeFront(ctx,g)
 sideElevation(ctx,g)
 officeLid(ctx,g)
 skywalk(ctx,g)
 g.emit()
}

