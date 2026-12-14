// 170 • 廖凯原楼. The pair of long windows folds around the four sides,
// stepping down across the open reading room. The public doors in the
// west wall face the avenue, the student entrance in the east faces SEM.
import {
  atelier,Q,TAU,BOTH,row,k,abs,sin,cos,max,round,tint,vary,M,L,middle,box,bead,skin,slab,post,top,
  area,ring,roof,coping,ribbon,foyer,steps,downlight,condensers,roofHatch,alum,chrome,zinc,ash,ivory,
  steelBlue,nightBlue,duct,ink
} from './sceneEastKit.js'
import {roofRoom,fenceRail} from './sceneEastLanterns.js'
import {courses} from './sceneEastPanels.js'

const edge=0x41464a,frame=0x50575d,beadMetal=0x767a80,sea=0x60849c,white=0xe8e4dc,
 silver=0xabaeae,lining=0xbcb6b3,back=0x61798a,deck=0xb6a698,grey=0x7a7169
const h=29.517,platform=.458
const envelope=area(0,0,53.143,47.413),court=area(1.184,.269,15.822,15.576).reverse()

// Normalised module positions, read in order from the frontal photograph.
// One face is wider in plan. Keep the step between stones independent of
// the metal jambs and of each storey's window spacing.
const west=[
 [[0,26],[43,74],[95,125],[136,154],[164,196],[214,230],[250,290],[306,347],[365,385],[405,441],
  [458,486],[504,540],[560,594],[608,629],[659,683],[701,726],[740,763],[782,816]],
 [[0,43],[58,86],[103,125],[136,153],[164,178],[195,231],[249,296],[315,356],[372,396],[413,436],
  [452,497],[514,560],[580,628],[659,676],[693,731],[744,775],[788,816]],
 [[0,34],[51,78],[93,118],[135,152],[180,204],[221,247],[265,290],[308,334],[351,377],[395,421],
  [439,464],[482,509],[527,553],[571,596],[614,628],[659,684],[701,727],[744,769],[786,816]],
 [[0,22],[40,65],[83,107],[125,148],[180,194],[209,233],[251,277],[296,322],[340,364],[382,408],
  [425,451],[469,495],[512,538],[556,581],[601,627],[658,681],[695,718],[732,759],[780,816]]
]
function stone(g,x,y,w,H,c,alt=false){
 if(H<.032||w<.046)return
 const d=.538
 slab(g,x,y,-.242,w,H,d,c,k.wall)
 top(g,x,y,-.236,w,d,0xaea59e,k.wall)
 // Grooved white panels cast deep shadows along one return. The
 // vertical seams continue to the top while the cross joints stagger.
 middle(g,()=>skin(g,x,y,.049,w,.064,alt?0xc0b9ae:0xb7b1ae,k.wall))
 M(g,()=>{
    const n=max(1,round(w/.692)),m=max(1,round(H/1.269))
    row(n-1,w/n,u=>skin(g,x+u,y,.045,.022,H,tint(c,.809)))
    row(m-1,H/m,v=>skin(g,x,y+H*.5+v,.047,w,.026,tint(c,.831)))
    if(alt&&w>.761)L(g,()=>{
       for(const X of BOTH)row(4,.089,u=>skin(g,x+X*w*.282+u,y,.053,.021,H,0xbdbab9))
    })
 })
}
function curtain(g,w,y,H,n,rows,glass=sea){
 ribbon(g,0,y,-.469,w,H,n,{rows,casework:edge,glass,division:.658,jambs:3,bar:.086,opening:.044})
 for(let j=0;j<=rows;j++){
   const v=y+H*j/rows
   bead(g,0,v-.036,-.416,w,.072,.119,edge,k.metal)
 }
}
function screens(g,w,j){
 const primary=j===3,east=j===1
 const n=primary||east?18:19
 const low=primary?16.872:east?12.583:j===0?12.59:16.871
 const high=low+2.737
 const first=primary?4.581:4.39,mid=primary?8.984:8.806
 const topJoin=primary?24.571:24.361
 const fourth=east?20.715:20.643
 // A continuous glass wall backs this deep stone screen.
 curtain(g,w,.046,h-.064,round(w/.974),7,j===0?0x557c95:sea)
 row(3,1.018,t=>bead(g,0,low+1.324+t,-.29,w,.089,.218,frame,k.metal))
 M(g,()=>{
   row(n,w/n,u=>{
      if(g.rand()>.692)bead(g,u,low+.724,-.287,w/n*.851,.069,.263,beadMetal,k.metal)
   })
 })
 if(primary){
   const p=w/816
   west.forEach((set,i)=>{
     for(const [a,b] of set){
       const x=(a+b-816)*p*.5,width=(b-a)*p
       const corner=a>=658
       const t=corner?3.855:0
       const u=i===3&&a>147&&b<654?first:.197
       const range=i===0?[topJoin,h+.216]:i===1?[high-t,topJoin-.033]:
         i===2?[mid,low-t]:[u,mid-.029]
       stone(g,x,range[0],width,range[1]-range[0],vary(g,white,.036),i%2===0)
     }
   })
   const x0=(644-408)*p
   for(const z of [-.231,-.174])post(g,x0-.747,.083,z,.072,h+.017,.117,edge,k.metal)
   for(let i=0;i<3;i++)bead(g,(733-408)*p,low-3.119+1.01*i,-.266,164*p,.103,.287,frame,k.metal)
 }else{
   const reversed=j===2
   const pitch=w/n
   row(n,pitch,(u,i)=>{
     const dir=reversed?-1:1
     const gap=j===0?(i===3||i===15):j===1?(i===13):i===15
     const o=u*dir
     const a=pitch*.601
     const offset=(i%4===0?.161:-.219)*dir
     const shade=i%2===0
     const bottom=east&&abs(u)<8.4?4.37:.083
     if(i!==3||east){
       stone(g,o-offset,bottom,a,mid-bottom,vary(g,white,.046),shade)
       stone(g,o+offset,mid+.031,a,low-mid-.031,vary(g,white,.031))
     }
     if(gap) return
     const b=high
     const c=pitch*(.517+.284*g.rand())
     if(high<17){
       stone(g,o-.149,high,c,fourth-high+.049,vary(g,white,.06),shade)
     }
     stone(g,o+.122,max(b,fourth)-.033,a,topJoin-max(b,fourth)+.019,vary(g,white,.042))
     stone(g,o-.171,topJoin,c,h+.201-topJoin,vary(g,white,.042),shade)
   })
   for(const s of BOTH)post(g,s*(w*.5-.111),.086,-.284,.248,h+.144,.546,0xdad8ce,k.wall)
 }
}
function colophon(g,w){
 // Raised metal name and its shadow. The English line is a thin
 // silhouette from a distance and becomes readable up close.
 const x=-w*.414,y=28.981
 for(const v of [y-1.322,y-.861,y+.364])bead(g,x,v,.107,5.519,.062,.183,beadMetal,k.metal)
 for(const s of [0,1]){
    g.sign('廖 凯 原 楼',x+.034*(1-s),y-.077*(1-s),.246+.061*s,5.541,.971,s?0xcbc8b9:0x2c2d30)
    g.sign('Leo KoGuan Law Building',x+.038*(1-s),y-1.157-.061*(1-s),.249+.059*s,5.495,.463,s?0xddd8c8:0x33363d)
 }
 M(g,()=>row(4,1.697,u=>{
    post(g,x+u,y-1.337,.128,.056,1.963,.142,edge,k.metal)
    g.beam([x+u,h+.151,-.386],[x+u,h+.284,.832],.043,beadMetal,5,k.metal)
 }))
}
function entry(ctx,g){
 const x=-.226
 slab(g,x,.026,.861,19.491,platform-.026,3.671,deck)
 for(const s of BOTH){
   const u=x+s*6.421
   slab(g,u,platform,1.19,5.441,3.719,3.451,white,k.wall)
   courses(g,u,platform+.076,2.921,5.416,3.604,white,1.797,.906,.019)
   g.frame(u+s*2.689,1.183,-Q*s,()=>courses(g,0,platform,.061,3.387,3.61,white,1.793,1.131,.022))
   bead(g,u,platform,2.962,5.561,.257,.202,edge,k.metal)
 }
 foyer(ctx,g,x,platform,.589,7.469,3.637,6,ink,0x44565a,0)
 box(g,x,4.033,1.841,14.726,.496,4.499,edge,k.metal)
 bead(g,x,4.064,4.092,14.814,.478,.067,0x38383a,k.metal)
 row(4,2.263,u=>downlight(ctx,g,x+u,4.026,2.11,.611,.181))
 M(g,()=>row(10,1.444,u=>bead(g,x+u,4.471,1.727,.062,.081,4.362,0x716968,k.metal)))
 steps(g,x,2.627,19.324,platform,2,.386,.479,.162,0xa89989)
 // Tall glass guard sections at the edge of the narrow light wells.
 for(const s of BOTH){
   const x=s*16.274,w=11.896
   slab(g,x,.019,1.267,w,.097,2.667,0x3e4246)
   slab(g,x,.091,2.654,w,.268,.208,lining)
   fenceRail(g,x,.333,2.667,w,frame,.967,8)
   for(const a of BOTH)g.frame(x+a*(w*.5-.036),1.348,Q*a,()=>fenceRail(g,0,.304,0,2.622,frame,.979,2))
   M(g,()=>row(8,w/8,u=>skin(g,x+u,.386,2.646,w/8-.064,.541,0x7a9194,k.dark)))
 }
}
function basement(ctx,g){
 // The surrounding campus is one plane. Preserve the fall with raised
 // flanking ledges and a drop into a dark, sheltered entrance hall.
 const w=12.641
 foyer(ctx,g,0,.139,.381,w,3.686,6,frame,nightBlue,0)
 box(g,0,3.761,.932,w+.873,.31,2.712,lining,k.metal)
 for(const u of BOTH){
   slab(g,u*(w*.5+.19),.062,.598,.448,3.794,2.463,white,k.wall)
   downlight(ctx,g,u*4.481,3.782,1.577,.481)
 }
 M(g,()=>g.sign('法律图书馆',0,3.358,.439,3.865,.647,ivory))
 for(const s of BOTH){
    slab(g,s*13.382,.026,.09,12.184,.814,1.02,grey)
 }
}
function lightWell(g){
 const base=16.518
 // Timber deck and a tilted oval of glass over the circular reading
 // room below, visible from above between the staggered white fins.
 top(g,1.184,base,.269,15.847,15.629,0xb17c5e,k.wood)
 M(g,()=>row(57,.268,v=>top(g,1.184,base+.016,.269+v,15.781,.021,0x845c49,k.wood)))
 ring(g,court,w=>{
   ribbon(g,0,base,-.028,w,h-base,8,{rows:3,casework:frame,glass:sea,division:.664})
   row(7,w/7,(u,i)=>{
     const a=w/7*(.514+.242*g.rand())
     stone(g,u+.155,18.786,a,5.781,vary(g,white,.057),i%2===0)
     stone(g,u-.179,24.613,a,h-24.39,vary(g,white,.042),i%2===1)
   })
 })
 const x=1.132,z=.463,r=3.247
 const p=(i,t=1,y=0)=>[x+r*cos(TAU*i/26)*t,base+.741+.531*cos(TAU*i/26)*t+y,z+r*sin(TAU*i/26)*t]
 for(let i=0;i<26;i++){
    const A=p(i),B=p(i+1)
    g.quad([A[0],base,A[2]],[B[0],base,B[2]],B,A,0xd0c3ae,k.wall)
    g.tri(p(0,0),A,B,vary(g,steelBlue,.046),k.dark)
    g.beam(A,B,.079,edge,5,k.metal)
    M(g,()=>{if(i%2===0)g.beam(p(0,0,.017),p(i,1,.017),.036,frame,4,k.metal)})
 }
}
function roofscape(ctx,g){
 roof(g,envelope,h,0xd5cbb9,[court])
 coping(g,envelope,h,.301,white,{cap:alum})
 coping(g,court,h,.227,white,{cap:chrome})
 for(const z of [-17.371,17.211])M(g,()=>{
   row(32,1.549,x=>top(g,x,h+.026,z,.043,10.92,0xb1a998,k.metal))
 })
 for(const x of [-17.154,17.576])M(g,()=>{
   row(15,1.489,z=>top(g,x,h+.028,z,14.798,.047,0xada99f,k.metal))
 })
 // Orthophoto places most duct runs around the east side of the well.
 for(const v of [-1,1]){
    duct(g,13.916+v*2.946,h+.016,-1.117,22.273,.761,.613,alum,Q)
    duct(g,2.546,h+.019,13.987+v*1.537,16.559,.691,.523,zinc)
 }
 roofRoom(g,12.581,h,-14.811,7.721,6.484,1.986,0xc8c3b8,alum,4)
 roofRoom(g,13.972,h,13.991,6.353,5.883,1.483,lining,ash,4)
 roofRoom(g,-11.927,h,-12.598,4.812,4.349,1.112,0xcbc2b0,ash,2)
 duct(g,-3.484,h+.021,-14.826,14.598,.729,.599,zinc)
 duct(g,-10.327,h+.034,10.867,8.187,.684,.421,alum,Q)
 condensers(ctx,g,-4.918,h,-17.871,5)
 condensers(ctx,g,13.81,h,-1.741,8,Q,.936)
 condensers(ctx,g,1.688,h,14.133,5,0,.984)
 for(const x of [19.139,21.482]){
    roofHatch(g,x,h,-18.693,1.708,3.391,.927,lining,alum)
 }
}
export function law(ctx){
 const g=atelier(ctx,170)
 ring(g,envelope,(w,j)=>{
   screens(g,w,j)
   if(j===3){colophon(g,w);entry(ctx,g)}
   else if(j===1)basement(ctx,g)
 })
 lightWell(g)
 roofscape(ctx,g)
 g.emit()
}
