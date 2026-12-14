// Guan Zhaoye's eight-sided lantern rises 8 m above a 12 m eaves
// limit. The metal folds turn up again around a shallow central well.
import {
 PI,BOTH,row,middle,M,k,slab,box,bead,top,skin,post,segment,steps,rails,ribbon,foyer,
 downlight,lamp,title,vary,glassBlue,inkstone,steel,lime,trim,chalk
} from './lifeKit.js'
export const portX=3.382,portZ=3.821,pivot=-PI/4
const brick=0xb26144,terra=0x9d4c38,joint=0xd5b58f,basalt=0xaa9985,
  cyan=0xaac5b3,cap=0x73877c,rib=0x58716a,web=0x353534
const tangent=Math.tan(PI/8)
const centreX=-6.181,centreZ=-5.742
function crown(g){
 // Each of the eight faces has thirteen panels in the lower skirt and
 // seven on top. The dark beads run down the slope to the outer gutter.
 const edge=(s,y,r)=>[r*tangent*s,y,r]
 const sector=(a,b,c,d,paint,m=k.metal)=>g.quad(edge(-1,a,b),edge(1,a,b),edge(1,c,d),edge(-1,c,d),paint,m)
 const raised=(s,y,r,h=.051)=>[s*r*tangent,y+h,r+h*.71]
 const panel=(y,r,Y,R,count,c)=>{
    for(let j=0;j<count;j++){
       const u=j*2/count-1,v=(j+1)*2/count-1
       g.quad(edge(u,y,r),edge(v,y,r),edge(v,Y,R),edge(u,Y,R),vary(g,c,.054),k.metal)
       const thickness=j===0?.013:.009
       g.quad(raised(u-thickness,y,r),raised(u+thickness,y,r),raised(u+thickness,Y,R),raised(u-thickness,Y,R),rib,k.metal)
       M(g,()=>{
         const p=raised(u+.014,y,r),q=raised(u+.014,Y,R)
         g.quad(raised(u,y,r,.032),p,q,raised(u,Y,R,.032),0xd5dfca,k.metal)
       })
    }
 }
 row(8,PI/4,(_,i)=>g.frame(0,0,i*PI/4,()=>{
    const R=11.607,W=2*tangent*R
    sector(11.312,R,15.358,R,brick,k.brick)
    for(const s of BOTH){
       const X=s*(W*.5-.326)
       post(g,X,12.075,R+.075,.459,3.327,.272,terra,k.brick)
       skin(g,X+s*.218,12.183,R+.242,.157,3.118,inkstone,k.metal)
       middle(g,()=>skin(g,X-s*.196,12.181,R+.226,.083,3.123,0xcf8462,k.brick))
    }
    sector(15.298,R,15.406,12.493,0x73594b)
    sector(15.406,12.493,15.531,12.527,0xa89c8b)
    sector(15.531,12.527,15.571,12.642,inkstone)
    sector(15.571,12.642,15.694,12.642,0xe0d8c3)
    const lip=12.631
    panel(15.694,lip,16.343,lip,14,0xbbafa1)
    sector(16.343,lip,16.374,12.112,0xe6dfc7)
    panel(16.374,12.112,17.212,12.112,13,cyan)
    panel(17.212,12.112,19.039,7.789,13,0xb6ceaf)
    sector(18.118,9.972,18.159,9.901,0x88ab97)
    panel(19.039,7.789,19.902,7.789,7,0x8fae9e)
    sector(19.893,7.783,19.932,7.939,rib)
    sector(19.932,7.939,20.031,7.931,0xd1c9b9)
    sector(20.031,7.931,20.042,7.302,0xd8dac6)
    sector(20.042,7.302,19.783,7.302,cap)
    // Folded flashing and drainage cleats where the dormer meets the
    // slightly lower deck. These run along the horizontal, not the pitch.
    middle(g,()=>{
       sector(17.181,12.176,17.263,12.153,cap)
       sector(19.014,7.907,19.093,7.847,0x6e917f)
       row(6,.916,u=>bead(g,u,19.981,7.754,.087,.111,.582,0x928f88,k.metal))
    })
    for(const y of [15.511,15.636])M(g,()=>bead(g,0,y,12.672,10.418,.037,.086,0x645957,k.metal))
    // The soft central roof stays below the bright perimeter.
    g.quad(edge(-1,19.772,7.37),edge(1,19.772,7.37),edge(1,19.941,.643),edge(-1,19.941,.643),0xa7b7a7,k.metal)
    M(g,()=>row(6,.302,u=>{
       g.quad(raised(u,19.772,7.301,.021),raised(u+.012,19.772,7.301,.021),
        raised(u+.012,19.941,.643,.023),raised(u,19.941,.643,.023),0x829a8c,k.metal)
    }))
 }))
 g.cyl(0,19.901,0,.811,.683,.132,cap,8,k.metal)
}
function canopy(ctx,g){
 // Cranked glass and steel canopy over the steps. Each plane has a
 // visible lower flange and its own transverse bars in the shadow.
 const z=.133,D=6.424,h=5.727
 const pts=[[-4.939,4.201],[-3.557,h],[3.557,h],[4.939,4.201]]
 for(let j=1;j<pts.length;j++){
   const [x,y]=pts[j-1],[X,Y]=pts[j],n=j===2?3:1
   g.quad([x,y,D],[X,Y,D],[X,Y,z],[x,y,z],0x5d8184,k.glass)
   const point=(t,v,offset=0)=>[x+(X-x)*t,y+(Y-y)*t+offset,v]
   for(let m=0;m<n;m++){
      const u=m/n
      segment(g,point(u,z,-.138),point(u,D+.04,-.138),.203,web,k.metal)
      middle(g,()=>{
         segment(g,point(u,z,.051),point(u,D,.051),.082,0x626262,k.metal)
         row(6,.991,v=>segment(g,point(u,D*.5+v,.036),point(u+1/n,D*.5+v,.036),.069,web,k.metal))
      })
   }
   if(j===3)segment(g,point(1,z,-.133),point(1,D+.04,-.133),.204,web,k.metal)
   for(const v of [.515,4.009,D]){
      segment(g,point(0,v,-.049),point(1,v,-.049),.179,web,k.metal)
      M(g,()=>segment(g,point(0,v,.087),point(1,v,.087),.051,steel,k.metal))
   }
 }
 for(const s of BOTH){
    const X=s*4.849
    slab(g,X,.031,3.995,.667,4.146,.679,brick,k.brick)
    slab(g,X,.024,3.995,.724,.961,.741,basalt)
    slab(g,X,3.996,3.995,.782,.106,.758,web,k.metal)
    M(g,()=>{
       segment(g,[X,3.867,4.073],[X,4.13,5.897],.127,web,k.metal)
       row(4,.833,v=>skin(g,X,2.463+v,4.344,.647,.031,terra,k.brick))
    })
    downlight(ctx,g,s*3.376,h-.189,3.394,.484,.146)
 }
}
function frontage(ctx,g){
 const width=11.472,bay=2.239,path=width-2*bay
 slab(g,0,.013,-3.771,11.481,12.064,1.869,brick,k.brick)
 slab(g,0,3.772,-1.364,path,7.598,2.727,brick,k.brick)
 slab(g,0,3.77,-.152,width,.361,.446,brick,k.brick)
 slab(g,0,11.08,-.264,width,.339,.525,brick,k.brick)
 for(const s of BOTH){
    const X=s*(path+bay)*.5
    for(const [y,h] of [[4.118,2.883],[7.821,.699],[8.91,2.165]])
       ribbon(g,X,y,-1.574,bay,h,2,{casework:web,glass:0x33495a,opening:0,division:0})
    for(const y of [7,8.543])bead(g,X,y,-.833,bay,.423,1.787,brick,k.brick)
    for(const u of [width*.5-.147,path*.5-.059]){
       const x=s*u
       post(g,x,.027,-.911,.344,11.337,1.939,brick,k.brick)
       for(const y of [3.747,7.012,8.541,11.12])
          bead(g,x,y,.053,.291,.262,.077,joint)
    }
    const u=s*(width*.5-.571)
    post(g,u,.069,-1.421,1.193,3.793,2.884,brick,k.brick)
    slab(g,u,0,-1.393,1.294,.997,2.945,basalt)
    post(g,s*4.174,.557,-2.261,1.514,3.316,1.608,0xa7583f,k.brick)
 }
 // Name panel set into the shallow pediment.
 const W=3.619
 slab(g,0,11.348,-.224,width,.714,.671,lime)
 box(g,0,11.363,-.189,W*2,.996,.784,0xe2d3bc)
 g.tri([-W,12.342,.208],[W,12.342,.208],[0,12.956,.208],0xe1d1bb,k.stone)
 for(const s of BOTH){
    g.quad([0,12.956,-.585],[0,12.956,.209],[s*W,12.342,.209],[s*W,12.342,-.585],lime,k.stone)
    segment(g,[0,12.914,.243],[s*W,12.303,.243],.086,0xb5a990,k.stone)
    M(g,()=>row(3,.614,u=>skin(g,s*4.69+u,11.391,.123,.029,.642,0x8d806e,k.stone)))
 }
 slab(g,0,11.551,.246,3.936,.805,.126,chalk)
 title(g,'医学科学楼',0,11.949,.316,3.328,.624,0x4e453c,false,0xe1d7c8)
 top(g,0,3.817,-1.123,width-1.204,4.316,0x74503e,k.wood)
 foyer(ctx,g,0,.607,-1.881,6.885,3.176,4,inkstone,glassBlue)
 slab(g,-3.878,1.632,-1.352,1.667,1.206,.159,0xdac49f)
 title(g,'清华—裕元',-3.878,2.434,-1.226,1.377,.308,0x494139)
 title(g,'医学研究中心',-3.878,1.994,-1.226,1.434,.319,0x494139)
 steps(g,0,-2.842,8.716,.608,3,.418,7.291,.151,0xb5aca0)
 for(const s of BOTH){
    rails(g,s*3.837,.604,-.706,s*3.837,.604,4.421,4,trim,.844,.038,2)
    rails(g,s*3.837,.598,4.418,s*3.837,.139,5.716,1,trim,.844,.038,2)
    slab(g,s*3.131,.614,3.881,.612,.792,.593,0x625f59,k.metal)
    slab(g,s*3.131,1.394,3.881,.663,.109,.635,lime)
    skin(g,s*3.131,1.116,4.185,.462,.152,0xf0c97a,k.glow)
    lamp(ctx,g,s*3.131,1.473,4.721,.371)
 }
 canopy(ctx,g)
}
export function rotunda(ctx,g){
 g.frame(centreX,centreZ,0,()=>crown(g))
 g.frame(portX,portZ,pivot,()=>frontage(ctx,g))
}
