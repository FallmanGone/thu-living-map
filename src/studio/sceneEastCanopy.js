// 734 • North entrance. An ellipse at each mast interrupts the glass
// roof. Both the transverse ribs and the sheet stop at these openings.
import {
  PI,Q,TAU,BOTH,row,k,abs,sin,cos,max,min,round,vary,M,L,box,bead,skin,slab,post,top,arc,face,rect,
  ring,ribbon,door,downlight,steel,alum,lead
} from './sceneEastKit.js'
import {courses,lite} from './sceneEastPanels.js'
const shield=0x484b4b,steelDark=0x343c40,blueGlass=0x71949a,greenGrey=0x78989c,
 stone=0xd7b195,amber=0xc2997f,edge=0xa28370,grey=0x9b9183,putty=0xcbaf98
const y=6.443,r=4.858,rimLength=25.823
const holes=[[-22.924,0,2.191],[-7.531,0,2.263],[14.897,0,2.09],[24.513,0,1.984]]
function rim(g){
 const outline=[...arc(-rimLength,0,r,Q,Q+PI,15),...arc(rimLength,0,r,-Q,Q,15)]
 const recesses=holes.map(([x,z,a])=>arc(x,z,a,0,TAU,24).slice(0,-1).reverse())
 g.cap([outline,...recesses],y+.134,0x6d8589,k.dark)
 ring(g,outline,w=>{
    bead(g,0,y-.181,-.021,w+.068,.36,.168,steelDark,k.metal)
    M(g,()=>bead(g,0,y+.129,-.018,w+.042,.079,.214,0x727c7d,k.metal))
 })
 for(const ring0 of recesses)ring(g,ring0,w=>{
   skin(g,0,y-.17,0,w+.044,.342,steelDark,k.metal)
   top(g,0,y+.174,-.064,w+.059,.164,shiny,k.metal)
 })
 // Clip the ribs at the circular holes without a set of diagonal faces
 // across the void. At close range the front flange is folded back.
 const chord=(x,R)=>Math.sqrt(max(0,R*R-x*x))
 row(48,1.257,x=>{
   const outer=abs(x)<rimLength?r:chord(abs(x)-rimLength,r)
   const inner=holes.reduce((last,[u,,R])=>max(last,chord(x-u,R)),0)
   for(const [a,b] of inner?[[-outer,-inner],[inner,outer]]:[[-outer,outer]]){
      const D=b-a,Z=(b+a)*.5
      box(g,x,y-.151,Z,.117,.321,D+.043,shield,k.metal)
      L(g,()=>{
        top(g,x,y+.181,Z,.157,D+.021,shiny,k.metal)
        top(g,x,y-.172,Z,.173,D+.052,steelDark,k.metal)
      })
   }
 })
 M(g,()=>row(4,2.073,v=>{
   const limit=rimLength+chord(v,r)
   let u=-limit
   for(const [x,,R] of [...holes,[limit,0,0]]){
      const h=chord(v,R),d=x-h-u
      if(d>.1)bead(g,u+d*.5,y+.118,v,d,.052,.056,0x8f9695,k.metal)
      u=x+h
   }
 }))
}
const shiny=0x969da0
function mast(ctx,g,x,z,r,i){
 const h=8.736,topZ=-1.126
 for(const s of BOTH){
   const X=x+s*.115
   g.beam([X,.18,z+.799],[X,h,topZ],.177,steelDark,5,k.metal)
   M(g,()=>g.beam([X,.181,z+.841],[X,h,topZ+.031],.117,shield,5,k.metal))
 }
 g.cyl(x,.105,z+.796,.371,.293,.338,shield,11,k.metal)
 g.cyl(x,h-.213,topZ,.292,.268,.276,shield,11,k.metal)
 // Cables transfer to the canopy's edge instead of passing through
 // the centre of the opening. There is room for the cycleway below.
 for(const u of [-1,1])for(const v of [-1,1]){
   const a=min(rimLength-.29,max(-rimLength+.29,x+u*(i===2&&u<0?8.484:5.898)))
   g.beam([x,h-.196,topZ],[a,y+.153,r*v],.044,0x55595a,4,k.metal)
   M(g,()=>g.beam([x,h-.261,topZ],[x+.343*u,y+.137,z+r*v],.042,steel,4,k.metal))
 }
 for(const v of BOTH)downlight(ctx,g,x,y-.028,z+v*(r+.413),.619,.22)
}
export function canopy(ctx,g){
 g.frame(-37.431,-47.336,-.241,()=>{
   rim(g)
   for(const [i,d] of holes.entries())mast(ctx,g,...d,i)
 })
}

function academySeal(g,x,y,z){
 const dark=0x423b36,bright=0xf2dfbe
 // Thin lettering throws a second, darker silhouette down the wall.
 for(const s of [0,1]){
   g.sign('清华大学美术学院',x+(1-s)*.089,y-(1-s)*.129,z+.047*s,13.31,1.917,s?bright:dark)
 }
 g.sign('ACADEMY OF ARTS & DESIGN, TSINGHUA UNIVERSITY',x,y-1.274,z+.042,13.025,.443,dark)
 const u=x-7.876
 g.beam([u,y-.191,z-.11],[u,y-.191,z+.047],1.081,0x5d5347,19,k.metal)
 for(let j=0;j<18;j++){
    const point=a=>[u+.918*cos(a),y-.196+.918*sin(a),z+.076]
    g.beam(point(j*TAU/18),point((j+1)*TAU/18),.047,bright,4,k.metal)
 }
 for(const i of [-1,0,1])post(g,u+.286*i,y-.671,z+.084,.079,.918,.071,bright,k.metal)
 for(const q of [-.386,.314])bead(g,u,y+q-.11,z+.091,1.014,.092,.077,bright,k.metal)
}

function lantern(g,x,w,y,h,n){
 // End panes lean forward into the plaza.
 const D=V=>V*1.086/h+1.039
 const p=(u,v)=>[x+u,y+v,D(v)]
 row(n,w/n,u=>{
   const a=u-w/n*.5,b=u+w/n*.5
   g.quad(p(a,0),p(b,0),p(b,h),p(a,h),vary(g,blueGlass,.119),k.dark)
 })
 row(n+1,w/n,u=>g.beam(p(u,0),p(u,h),.067,shield,4,k.metal))
 for(const v of [.129,3.621,6.685,h-.203])g.beam(p(-w*.5,v),p(w*.5,v),.068,shield,4,k.metal)
 for(const s of BOTH){
   const u=s*w*.5
   g.quad(p(u,0),p(u,h),[x+u,y+h,-.056],[x+u,y,-.056],0x627e82,k.dark)
   g.beam([x+u,y,-.056],[x+u,y+h,-.056],.096,steelDark,4,k.metal)
   for(const v of [3.621,6.685,h-.203])g.beam(p(u,v),[x+u,y+v,-.019],.083,shield,4,k.metal)
 }
 top(g,x,y+h+.074,1.042,w+.132,2.259,steel,k.metal)
}
export function inscription(ctx,g,w,h){
 const x=w*.5-1.926
 // At the northwest corner the stone cladding turns a sharp corner.
 // A raised glass slit separates the last pier of the stonework.
 face(g,rect(0,.047,w,h-.047),[rect(x,8.612,1.213,h-8.858)],0,stone,k.wall)
 courses(g,-1.303,.087,0,w-2.632,h-.101,stone,1.194,2.263,.049)
 lite(g,x,8.612,0,1.213,h-8.858,1,{rows:4,d:.221,c:shield,glass:blueGlass,division:0})
 bead(g,0,.069,.073,w,.587,.253,0xb9a188,k.stone)
 // Horizontal pairs of darker joints over a fine, irregular grid.
 row(9,2.384,v=>{
    const H=11.982+v
    const W=H>8.592?w-2.578:w
    skin(g,(W-w)*.5,H-.035,.021,W,.079,0xa18270)
    M(g,()=>skin(g,(W-w)*.5,H+.132,.034,W,.029,0xb5947c))
 })
 academySeal(g,13.846,19.746,.178)
 // Door A sits between a dark two-storey window and a single sloping
 // pane. The narrow glass strip turns down at the far end of the wall.
 const b=8.227
 const v=-12.437
 slab(g,v,.066,1.466,13.327,b-.074,2.917,putty,k.stone)
 courses(g,v,.122,2.925,13.327,b-.148,putty,1.106,2.228,.036)
 for(const s of BOTH)slab(g,v+s*3.071,.048,3.013,.241,3.662,.468,amber)
 skin(g,v,.132,3.054,6.011,3.669,shield,k.metal)
 door(g,v,.182,3.103,5.829,3.428,{trim:steelDark,glass:0x456875,n:6,light:true,sash:0})
 box(g,v,3.608,3.282,6.539,.291,1.093,grey,k.metal)
 g.sign('A',v+3.981,3.052,3.012,.912,1.211,0x382c27)
 row(2,3.229,u=>downlight(ctx,g,v+u,3.591,3.47,.58))
 lantern(g,-3.469,4.549,.514,9.888,4)
 slab(g,-3.469,.079,.823,4.583,.468,1.862,clad)
 const nx=-24.891,nw=11.561
 ribbon(g,nx,.166,.091,nw,10.181,7,{casework:shield,glass:greenGrey,rows:3,bar:.124,division:.724})
 row(8,nw/7,u=>g.beam([nx+u,.169,1.441],[nx+u,10.378,2.134],.087,shield,5,k.metal))
 for(const Y of [3.579,6.837,10.232])bead(g,nx,Y,1.018+Y*.054,nw,.181,1.104,shield,k.metal)
 g.frame(-30.522,1.047,Q,()=>ribbon(g,0,.168,0,2.16,10.179,2,{rows:3,casework:shield,glass:greenGrey}))
 ribbon(g,v,b,2.078,13.467,2.116,9,{casework:steelDark,glass:blueGlass,division:.609})
 top(g,-15.968,10.472,1.087,29.459,2.33,steel,k.metal)
 M(g,()=>row(6,2.007,u=>skin(g,v+u,8.219,2.136,.064,2.15,shield,k.metal)))
}
const clad=0xb7a38e

export function gallery(ctx,g,w,h,section){
 // The glass face steps out in front of the stone at the east end of
 // the passage. The lower sill follows the curve of the survey line.
 const w1=w+.023
 ribbon(g,0,.111,-.213,w1,h-.142,round(w/1.517),
    {casework:steelDark,glass:section===2?0x6b8d97:0x648694,rows:5,bar:.124,division:.738,jambs:1,opening:.029})
 for(let j=0;j<=5;j++){
    const y=.025+j*(h-.191)/5
    bead(g,0,y,-.124,w1,.157,.328,shield,k.metal)
    if(j>0&&j<5)M(g,()=>skin(g,0,y+.162,.019,w1,.349,0x60777f,k.dark))
 }
 if(section===0){
   door(g,0,.178,.016,w-.481,3.255,{n:5,trim:alum,glass:greenGrey,sash:0,light:true})
   downlight(ctx,g,0,3.673,.184,.573)
 }else{
   const pad=section===1?13.026:0
   const U=w-pad,T=section===1?7.133:6.832
   if(U>0){
     const x=-pad*.5
     slab(g,x,.057,.381,U,T-.057,1.576,putty)
     courses(g,x,.104,1.172,U,T-.126,putty,1.149,2.223,.039)
     bead(g,x,T-.123,.496,U+.192,.203,1.686,stone)
     for(const s of BOTH)post(g,x+s*(U*.5-.053),.046,.846,.169,T-.044,.752,0xb2967a)
   }
   if(pad){
     const x=w*.5-5.41
     door(g,x,.164,.047,8.011,3.187,{n:8,trim:shield,glass:greenGrey,sash:0,light:true})
     box(g,x,3.287,.287,8.211,.174,1.073,lead,k.metal)
     row(3,3.018,u=>downlight(ctx,g,x+u,3.337,.593,.403))
   }
 }
}
