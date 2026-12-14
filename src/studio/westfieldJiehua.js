// Jiehua kindergarten, north yard. The arched windows and white squares
// are based on the two generations of campus photographs. The narrow
// walk on the east turns into a fan-shaped stair at its northern end.
import {
  tile,base,fields,plate,spot,arc,paving,tartan,grass,box,post,PI,Q,BOTH,F,level,arch,row,bead,
  segment,flatRoof,plumbing,local,lamp,vary,pick,sin,cos,max,floor,round,STONE,WOOD,IRON,GLASS,
  DARK,brick,boundary,gardenAt,tree,settee,face,opening
} from './westfieldKit.js'
import {
  schoolLot,air,classDoor,chrome,slate,granite,ivory,stucco,oxide,blue,grey,cordovan,ventCap,
  perimeter,parapet,hallSteps
} from './westfieldPrimaryKit.js'
import {glassDoor} from './westfieldModern.js'
import {waste,hedge} from './westfieldYard.js'
import {fence} from './westfieldFence.js'
import {notice} from './westfieldPractice.js'

const red=0xa75746,rose=0xbb735d,ironRed=0x853b38,berry=0xb64039,peach=0xcc6550
const merlot=0x663635,cream=0xefdfc9,chalk=0xf4e8d5,cobalt=0x50789e
const dark=0x423e40,opal=0x527178,amber=0xdb9f3e
const turquoise=0x4f948e,leaf=0x5f905b,paver=0xb77960
const shadow=0x703e3d,sill=0xb78272,rope=0xc8b58f
const ground=.293,storey=3.491,Y=10.886,annex=11.976

// A two- or three-storey window group has a white panel at the sill
// and a little spot of red masonry at the centre of the white panel.
function square(g,x,y,z,W,H=.828){
   F(g,x,y,z,W,H,stucco,STONE)
   level(g,184,()=>{
      F(g,x,y+.5*H-.113,z+.023,.231,.227,ironRed,STONE)
      bead(g,x,y-.061,z+.051,W+.078,.064,.123,ivory)
   })
}
function joinery(g,rounded){
   const w=2.267,h=2.268,R=w/2,C=rounded?h-.734:h
   if(rounded)level(g,267,()=>{
      const pts=opening(0,.0,w,h,.739,12)
      face(g,pts,[],.0,blue,DARK)
      arch(g,.0,C,.076,R,.735,.126,.116,shadow,brick,12)
   })
   if(rounded)level(g,-267,()=>{
      // Keep the arched head when the reveal becomes sub-pixel.
      face(g,opening(0,C,w,.739,.739,5),[],.0,blue,DARK)
   })
   level(g,267,()=>{
      for(const e of BOTH)F(g,R*e,.0,.087,.108,C+.046,oxide,IRON)
      F(g,.0,C-.049,.096,w,.093,dark,IRON)
      F(g,.0,1.366,.097,w,.067,merlot,IRON)
      F(g,.0,.0,.082,.076,h,dark,IRON)
      F(g,.0,.0,.081,w,.089,oxide,IRON)
   })
   level(g,146,()=>{
      for(const e of BOTH){
         const x=e*w*.246
         F(g,x,.0,.086,.062,rounded?h-.126:h,dark,IRON)
         post(g,R*e,.0,.101,.101,C,.106,shadow,WOOD)
      }
      if(!rounded)bead(g,.0,h,.114,w+.136,.093,.229,rose)
      bead(g,.0,-.082,.149,w+.214,.087,.218,sill)
   })
   level(g,84,()=>{
      for(const e of BOTH){
         F(g,.106*e,.561,.108,.041,.176,chrome,IRON)
         if(rounded)F(g,e*(R-.213),.0,.104,.042,.704,merlot,IRON)
      }
   })
}
function casings(ctx,g,x,y,z=.0,arch=false,scale=1){
   const color=pick(g.rand,[opal,blue,0x52686e,grey,0x768280])
   const width=2.278*scale,h=(arch?1.583:2.27)*scale
   F(g,x,y,z+.022,width,h,vary(g,color,.093),g.rand()>.4?GLASS:DARK)
   ctx.repeat(arch?'Jiehua round lights':'Jiehua frames',o=>joinery(o,arch),g,x,y,z+.033,.0,scale)
}
function wing(ctx,g){
   const W=51.957,D=12.124,X=-10.478,Z=-25.542
   box(g,X,.078,Z,W,Y-.078,D,red,brick)
   flatRoof(g,X,Y+.024,Z,W-.173,D-.172,0xd0bda6)
   for(const e of BOTH)g.frame(X,Z+e*D/2,e<0?PI:.0,()=>{
      bead(g,.0,.129,.114,W,.463,.269,ivory)
      parapet(g,.0,.0,W,Y,.428)
      if(e>0){
         const n=12,L=(W-.691)/n
         row(n,L,(x,i)=>{
            const broad=i===2||i===8
            for(let j=0;j<3;j++){
               const y=ground+j*storey
               if(j===0&&broad){
                  glassDoor(g,x,ground,.087,2.574,2.774,2,opal)
                  hallSteps(g,x,.0,3.397,ground,.432)
                  box(g,x,3.087,.583,3.141,.163,1.497,ivory)
                  lamp(ctx,g,x,2.822,.577,.397)
               }else{
                  casings(ctx,g,x,y+.578,.029,j===2)
                  if(j>0)square(g,x,y-.423,.044,2.291,.942)
               }
               if(i===4||i===10)air(ctx,g,x+2.072,y+1.097,.163)
            }
            bead(g,x-L/2,.313,.044,.149,10.256,.131,sill)
         })
         for(const t of [-22.093,-.321,24.727])plumbing(g,t,.142,.244,Y-.207)
         notice(ctx,g,-12.507,.243,.0,1.168)
      }else{
         row(13,W/13,(x,i)=>{
            for(let j=0;j<3;j++){
               if(i===6&&j===0){
                  classDoor(ctx,g,x,.364,.091,oxide)
                  hallSteps(g,x,.0,2.979,.364)
               }else casings(ctx,g,x,1.482+storey*j,.0,false,.813)
            }
            if(i%4===2)plumbing(g,x+1.686,.126,.194,Y-.282)
            if(i%3===0)air(ctx,g,x+1.521,5.216,.111)
         })
      }
   })
   g.frame(-36.457,Z,Q,()=>{
      bead(g,.0,.121,.122,D,.493,.257,ivory)
      parapet(g,.0,.0,D,Y,.427)
      for(let j=0;j<3;j++)for(const x of [-3.137,.0,3.137])casings(ctx,g,x,1.373+j*storey,.0,false,.741)
      square(g,.0,9.941,.046,D-.063,.812)
   })
   for(const x of [-21.667,-13.256,-4.819,7.339,12.217])ventCap(ctx,g,x,-28.143,Y+.037)
}
function fan(ctx,g,b){
   // Keep the six original corners of the fan close to the survey.
   const p=[[15.451,-31.589],[15.471,-3.588],[15.651,-1.463],[16.283,1.179],
         [17.417,3.567],[18.729,5.776],[21.198,7.658],[24.456,8.841],
         [27.321,8.789],[30.092,7.829],[33.671,5.382],[33.196,-31.588]]
   g.cap([p],annex-.399,0x8d8e83,STONE)
   perimeter(g,p,(j,W)=>{
      F(g,.0,.127,.0,W,annex-.232,red,brick)
      bead(g,.0,.122,.106,W,.518,.212,ivory)
      box(g,.0,annex-.316,-.091,W+.061,.326,.261,oxide,brick)
      bead(g,.0,annex-.067,.035,W+.175,.088,.344,granite)
      if(j===0){
         // Recessed end of the brick court, concealed by the west wing
         // for its first twelve metres.
         for(const [i,x] of [-6.677,-2.291,2.127,6.361].entries()){
            const X=x+5.983
            for(let k=0;k<3;k++){
               const y=ground+storey*k
               if(i===0&&k===0){
                  classDoor(ctx,g,X,.327,.036,cordovan)
                  hallSteps(g,X,.0,2.664,.327)
                  lamp(ctx,g,X,2.787,.497,.353)
               }else casings(ctx,g,X,y+.892,.026,false,.914)
               if(i>0&&i<3)air(ctx,g,X+1.727,y+1.086,.123)
            }
         }
         plumbing(g,8.148,.173,.188,annex-.541)
      }else if(j===10||j===11){
         const east=j===10,n=east?9:4
         row(n,W/n,(x,i)=>{
            for(let k=0;k<3;k++){
               const y=.576+k*storey
               if(east&&i===3&&k===0){
                  classDoor(ctx,g,x,.392,.042,oxide)
                  hallSteps(g,x,.0,2.938,.392)
               }else casings(ctx,g,x,y+.861,.029,false,.841)
               if(i%4===1)air(ctx,g,x-W/(2*n),y+.847,.192)
            }
            if(i===1||i===7)plumbing(g,x+W/(2*n),.139,.213,annex-.373)
         })
      }else if(j>=2&&j<=7){
         for(let k=0;k<3;k++){
            const y=ground+storey*k+1.648
            if(j===4||j===5||j===6){
               const w=W-.194
               F(g,.0,y,.029,w,.811,shadow,STONE)
               F(g,.0,y+.063,.056,w-.132,.667,opal,DARK)
               if(j===5)square(g,.0,y-.041,.107,W+.093,.884)
               else for(const e of BOTH)F(g,e*W*.228,y,.081,.073,.794,oxide,IRON)
            }else{
               casings(ctx,g,.0,y-.519,.023,false,.527)
            }
         }
      }
   })
   // Darker flat roof and a pair of inset rooftop service runs.
   const y=annex-.367
   box(g,26.314,y,-9.733,8.516,.397,23.066,0x767773)
   flatRoof(g,26.321,y+.411,-9.751,8.644,23.273,0x8a887d)
   box(g,22.272,y+.377,-9.786,.407,.132,22.914,concrete)
   box(g,23.261,y,-26.366,14.222,.381,5.718,shadow,brick)
   flatRoof(g,23.264,y+.391,-26.347,14.279,5.799,0x85847e)
   for(const z of [-11.437,-8.671,-3.743])ventCap(ctx,g,19.338,z,y)
}
const concrete=0xa7a499
function bridge(ctx,g,b){
   const r=[...b.rings[0].slice(7,13),[30.093,6.617]],Y=4.195
   g.cap([r],Y,0x898882,STONE)
   perimeter(g,r,(j,W)=>{
      F(g,0,.109,.0,W,Y-.107,red,brick)
      bead(g,.0,.113,.114,W,.467,.237,ivory)
      box(g,.0,Y-.084,-.031,W+.156,.198,.229,granite)
      if(j===0||j===4){
         row(8,W/8,(x,i)=>{
            if((i===2||i===6)&&j===0){
               classDoor(ctx,g,x,.256,.027,oxide)
               hallSteps(g,x,.0,2.649,.256)
            }else casings(ctx,g,x,1.339,.012,true,.757)
         })
      }
   })
}

function playhouse(g){
   const red=0xc64238,tile=0xb83933,deck=1.461,pine=0x427356
   for(const s of BOTH)for(const t of BOTH){
      post(g,s*.753,.0,t*.726,.133,2.749,.137,ironRed)
      box(g,s*.753,1.006,t*.726,.148,.406,.151,amber,IRON)
   }
   box(g,.0,deck-.126,.0,1.774,.134,1.784,amber,WOOD)
   const corner=(x,z)=>[x*1.322,2.684,z*1.291]
   const P=[0,3.66,0]
   for(const s of BOTH){
      g.tri(corner(s,-1),corner(s,1),P,red,IRON)
      g.tri(corner(-1,s),corner(1,s),P,tile,IRON)
      box(g,.0,2.581,1.291*s,2.651,.179,.111,tile,IRON)
      box(g,1.259*s,2.571,.0,.127,.157,2.487,red,IRON)
      level(g,146,()=>{
         segment(g,corner(s,-1),P,.067,ironRed)
         segment(g,corner(s,1),P,.067,ironRed)
         row(5,.183,x=>post(g,.711*s,1.417,x,.073,.681,.072,pine))
      })
      box(g,.726*s,2.084,.0,.083,.096,1.399,leaf,IRON)
   }
   for(const s of BOTH){
      const z=-2.401,x=s*.518
      segment(g,[x,.0,z],[x,deck,-.798],.126,pine)
      segment(g,[x,.517,z],[x,deck+.521,-.798],.094,pine)
      for(let j=0;j<3;j++)post(g,x,.677*j,z+.796*j,.069,.638,.078,pine)
   }
   row(7,.217,(v,i)=>box(g,.0,.13+i*.188,v-1.563,1.018,.094,.274,amber,IRON))
   // A red slide flattens progressively into the soft landing.
   const slope=(u,x)=>[x,deck-(deck-.138)*(.5-.5*cos(PI*u)),.793+u*3.079]
   for(let j=0;j<8;j++){
      const A=j/8,B=(j+1)/8
      g.quad(slope(A,-.43),slope(A,.43),slope(B,.43),slope(B,-.43),peach,IRON)
      for(const s of BOTH){
         const u=slope(A,.449*s),v=slope(B,.449*s)
         const p=[u[0],u[1]+.211,u[2]],q=[v[0],v[1]+.211,v[2]]
         g.quad(u,p,q,v,red,IRON)
         level(g,146,()=>segment(g,p,q,.061,red))
      }
   }
}
function hoops(g){
   const c=[amber,peach,cream,turquoise,leaf,cobalt]
   for(let j=0;j<6;j++){
      const x=(j-2.5)*.582
      g.frame(x,.0,Q,()=>{
         arch(g,.0,.371,.0,.747,1.086,.082,.083,c[j],IRON,10)
         for(const e of BOTH)post(g,e*.756,.0,.0,.079,.378,.084,c[j])
      })
   }
}
function exercisePath(f,x,z,W,D){
   // A rounded blue play loop set flush with the square red pavers.
   const chalk=0xede0c8,r=3.596,w=W/2-r,d=D/2-r
   const corner=[[-1,-1,PI],[1,-1,PI+Q],[1,1,.0],[-1,1,Q]]
   plate(f,x,z,W,d*2,0x8892a8,tartan,.156)
   plate(f,x,z,2*w,D,0x8797ac,tartan,.154)
   for(const [u,v,a] of corner){
      const X=x+u*w,Z=z+v*d
      const point=a=>[X+r*cos(a),.155,Z+r*sin(a)]
      for(let j=0;j<8;j++)f.tri([X,.155,Z],point(a+Q*j/8),point(a+Q*(j+1)/8),0x8497ac,tartan)
   }
   for(let j=0;j<3;j++){
      const R=r-.226-j*.973
      const y=.172
      for(const e of BOTH){
         plate(f,x,z+e*(R+d),w*2,.114,chalk,mark,y)
         plate(f,x+e*(R+w),z,.114,d*2,chalk,mark,y)
      }
      for(const [u,v,a] of corner)arc(f,x+u*w,z+v*d,R,a,a+Q,chalk,y,.114,9)
   }
   level(f,184,()=>row(10,1.964,(x,i)=>{
      for(const s of BOTH){
         spot(f,x,z+s*2.678,.289,i%2?cream:0xd1734c,.179,10,tartan)
         if(i<9)plate(f,x+.911,z+s*2.678,.476,.102,cream,mark,.178)
      }
   },x))
}
const mark=18
function tiled(f,x,z,W,D){
   const w=.576
   plate(f,x,z,W,D,paver,paving,.127)
   level(f,146,()=>{
      const cols=max(1,round(W/4.339)),rows=max(1,round(D/4.339))
      for(const [n,pitch,vert] of [[cols,W/cols,0],[rows,D/rows,1]]){
         row(n,pitch,u=>{
            const zc=z+u*vert,xc=x+u*(1-vert)
            plate(f,xc,zc,vert?W:.636,vert?.636:D,slate,paving,.136)
            plate(f,xc,zc,vert?W:.386,vert?.386:D,0xd7b38d,paving,.139)
         })
      }
   })
   level(f,84,()=>{
      // Avoid a full grid of individual little tiles on a large yard.
      const n=round(W/w),m=round(D/w)
      row(n,W/n,u=>plate(f,x+u,z,.031,D,0x865949,paving,.144))
      row(m,D/m,u=>plate(f,x,z+u,W,.031,0x865949,paving,.143))
      row(n*2,W/(2*n),(u,i)=>{
         const px=x+(i%n-(n-1)*.5)*W/n+.5*W/n
         const pz=z+(floor(f.rand()*m)-(m-1)*.5)*D/m+.5*D/m
         plate(f,px,pz,W/n-.046,D/m-.036,vary(f,paver,.156),paving,.133)
      })
   })
}
function treeIsland(ctx,g,f,x,z,r,h,t){
   g.cyl(x,.143,z,r+.087,r+.041,.156,0xc6a78c,15,STONE)
   spot(f,x,z,r-.122,0x688645,.314,17,grass)
   tree(ctx,g,x,z,h,t,0,.321)
   gardenAt(ctx,g,x-.362,z+.156,.667*r,5,.314)
}
function garden(ctx,g,f,b){
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-39.226,-33.196,34.311,27.261,what)
   tiled(f,-9.884,3.377,53.981,46.198)
   tiled(f,22.986,17.647,14.059,20.237)
   exercisePath(f,-15.727,3.674,31.483,17.418)
   plate(f,-20.041,-13.611,25.912,5.981,0x64834f,tartan,.157)
   plate(f,-34.721,2.043,3.261,19.892,0x57784d,tartan,.156)
   ctx.repeat('Jiehua play roofs',playhouse,g,-28.192,.163,-13.637,-.013)
   ctx.repeat('Jiehua play roofs',playhouse,g,-20.086,.163,-13.867,.152)
   ctx.repeat('Jiehua hoops',hoops,g,-13.273,.163,-13.922)
   ctx.repeat('Jiehua hoops',hoops,g,-34.751,.169,4.617,Q)
   const windows=[[-32.127,-8.815,1.477,11.766,'plane'],[-.833,-8.733,1.577,9.563,'cedar'],
      [10.872,-4.843,2.246,11.583,'cedar'],[11.497,3.347,1.423,10.364,'plane'],
      [12.943,13.967,2.396,13.388,'plane'],[-26.936,20.243,1.74,12.379,'scholar'],
      [-18.734,22.174,2.18,14.634,'plane'],[-6.231,22.697,1.489,9.953,'apple'],
      [18.878,22.882,1.349,10.117,'cedar']]
   for(const [x,z,r,h,t] of windows)treeIsland(ctx,g,f,x,z,r,h,t)
   // Swinging tires and a pair of low balance boards under the trees.
   for(const [X,Z] of [[-23.476,16.598],[-14.842,17.681]]){
      g.frame(X,Z,.0,()=>{
         for(const e of BOTH){
            for(const s of BOTH)segment(g,[2.941*e,.149,1.226*s],[2.941*e,2.635,.0],.122,red)
            for(const s of BOTH)post(g,1.196*e+.531*s,.711,.0,.041,1.977,.039,rope)
            box(g,1.196*e,.636,.0,1.088,.126,.412,amber,WOOD)
         }
         box(g,.0,2.607,.0,6.283,.124,.127,berry,IRON)
      })
   }
   row(5,1.269,(x,i)=>{
      g.cyl(x,.146,15.983+.331*sin(i*1.73),.373,.353,.22+(i%2)*.11,i%2?amber:peach,9,IRON)
   },-6.020)
   for(const x of [-32.172,-29.147,-24.878])settee(ctx,g,x,24.712,PI,.149)
   g.frame(27.741,16.337,Q,()=>{
      hedge(ctx,g,-5.716,1.173,5.494,1.149,.863,1.136,.16)
      gardenAt(ctx,g,4.037,2.271,1.319,4,.156)
      settee(ctx,g,.0,2.797,.0,.153)
   })
   waste(ctx,g,11.781,-12.872,.0,.146)
   waste(ctx,g,-30.687,23.412,-Q,.146)
   fence(ctx,g,-37.546,-19.393,-37.637,23.314)
   hedge(ctx,g,-38.662,-16.981,-38.231,21.487,.933)
   for(const z of [-12.671,-4.979,9.784,18.972]){
      tree(ctx,g,-39.672,z,11.392+g.rand()*2.947,'plane')
      gardenAt(ctx,g,-39.719,z+1.142,1.422)
   }
   for(const x of [-28.177,-16.728,-2.942,9.126,23.941]){
      gardenAt(ctx,g,x,-32.984,1.373,0)
      if(x<1)tree(ctx,g,x,-33.217,10.773+g.rand()*2.621,x< -15?'scholar':'cedar')
   }
}
function littleRun(ctx){
   const b=fields[45],f=base(ctx,b,'east nursery run'),g=tile(ctx,b,'Jiehua annex toys')
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-18.242,-6.214,18.379,5.662,what)
   const ring=b.rings.map(r=>r.map(([x,z])=>local(x,z,b)))
   f.cap(ring,.121,paver,tartan)
   plate(f,-3.981,-1.127,27.525,6.031,0xb57061,tartan,.134)
   for(let j=0;j<4;j++)plate(f,-3.981,-3.516+j*1.503,27.496,.097,cream,tartan,.141)
   row(5,5.24,x=>plate(f,x,-1.231,.077,4.516,0xdbb388,tartan,.144),-3.977)
   plate(f,13.348,2.016,8.564,5.931,0x618677,tartan,.142)
   ctx.repeat('Jiehua hoops',hoops,g,11.373,.163,1.529,Q,.803)
   ctx.repeat('Jiehua play roofs',playhouse,g,15.463,.167,2.392,Q,.761)
   for(const x of [-14.771,-9.914,3.371])settee(ctx,g,x,-5.177,.0,.131)
   // The neighbouring south range comes forward half a bay at this
   // point. Keep the path to its east open and the trees off both roofs.
   tree(ctx,g,-19.382,-.246,8.724,'cedar')
   tree(ctx,g,22.184,6.779,10.688,'plane')
   hedge(ctx,g,-15.838,4.637,.217,2.513,.846)
   gardenAt(ctx,g,5.657,4.831,1.031)
   gardenAt(ctx,g,16.793,6.914,1.159)
   g.emit();f.emit()
}
export function jiehua(ctx){
   const {b,f,g,emit}=schoolLot(ctx,207,'Jiehua north')
   wing(ctx,g)
   fan(ctx,g,b)
   bridge(ctx,g,b)
   garden(ctx,g,f,b)
   emit()
   littleRun(ctx)
}
