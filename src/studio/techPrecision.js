// 9003 • survey coordinates differ from the true facade direction by
// 0.05073 rad. Resolve every jog before placing the entrance columns.
import {
 section,buildings,Q,PI,BOTH,k,round,row,max,M,L,middle,ring,area,post,skin,slab,bead,
 top,box,air,bays,socle,roof,deck,parapet,steps,entrance,band,tint,vary,duct,condensers
} from './techKit.js'
import {precisionHall} from './techPrecisionHall.js'
import {precisionCourt} from './techPrecisionCourt.js'
import {plantRoom,cowls,trunkMain,towers} from './techMechanical.js'
const limestone=0xd2b088,base=0xa58e73,architrave=0xe0ceb1,white=0xeedfc9,
      glass=0x436473,iron=0x504742,drain=0x7c766d,ash=0xa9a497
const H=20.883,cap=21.281,high=22.603
const outer=[[23.71,22.98],[23.71,20.55],[59.66,20.55],[59.65,13.26],[80.18,13.27],
 [80.16,-2.73],[76.76,-2.74],[76.73,-27.14],[58.30,-27.15],[58.32,2.13],
 [-58.21,2.09],[-58.22,-20.29],[-76.83,-20.29],[-76.81,.19],[-79.56,.17],[-79.54,14.95],
 [-59.24,14.95],[-59.23,19.97],[-22.57,19.97],[-22.56,22.97]]
const facade={c:limestone,metal:iron,glass,wh:.648,ww:.563,depth:.294,base:.86,seam:0,style:'normal'}
function eave(g,w){
 band(g,0,0,w+.101,[[H-.869,.008],[H-.599,.013,architrave],[H-.577,.173,base],
    [H-.464,.191,architrave],[H-.462,.229,0x726151],[H-.357,.26,0x856c50],
    [H-.208,.469,architrave],[H+.063,.479,white],[H+.083,-.032,white]],architrave,k.stone,.351)
 M(g,()=>{
    bead(g,0,H-.185,.259,w+.506,.095,.487,white)
    skin(g,0,H-.513,.214,w,.036,0xaa855e)
    skin(g,0,H-.824,.027,w,.038,0xb0997d)
 })
}
function frames(ctx,g,w,n,units,id){
 const p=w/n,h=H-.806,dy=h/5
 // Tall outer sashes have a short opening light above a lower row of
 // panes. Narrow inset pipe stacks run down to the joint in the plinth.
 bays(g,w,.004,h,5,n,facade)
 socle(g,w,.631,base)
 const southern=id===1||id===17
 if(id===4||id===14||id===7||id===11){
   for(const s of BOTH)bead(g,s*(w*.5-.489),.064,-.067,.981,h,.241,limestone)
 }
 for(const j of (southern?[2,7]:n>5?[n-1]:n>2?[1]:[])){
    const x=(j-n*.5)*p
    middle(g,()=>post(g,x,.511,.166,.154,H-.976,.146,drain,k.metal))
    M(g,()=>{
       row(9,2.224,v=>bead(g,x,v+10.191,.097,.229,.073,.352,iron,k.metal))
       g.beam([x,.561,.171],[x,.247,.432],.083,drain,7,k.metal)
       skin(g,x-.084,.403,.016,.313,H-1.183,0xae916e)
    })
 }
 M(g,()=>row(n,p,(u,i)=>{
    const a=u-p*.361
    if(i>0)skin(g,u-p*.5,.68,.016,.026,h-.669,0xb89a78)
    row(5,dy,(v,j)=>{
       const y=v+h*.5
       skin(g,u,y+.707,-.241,p*.573,.071,iron,k.metal)
       if(southern||id===4||id===15){
          for(const s of BOTH)skin(g,u+s*p*.135,y-1.312,-.224,.062,2.644,iron,k.metal)
          bead(g,u,y-1.374,-.117,p*.62,.135,.487,0xe0c295)
          if(j<2)L(g,()=>row(5,p*.095,t=>skin(g,u+t,y-1.239,-.009,.04,2.515,drain,k.metal)))
       }
       if(g.rand()<units&&j>0)air(ctx,g,a+.171,y-1.968,.031,0,1.016)
    })
 }))
}
function side(ctx,g,w,id){
 if(id===0||id===18){
   slab(g,0,.013,-.204,w,H-.006,.427,architrave)
   return
 }
 const back=id===9,short=w<3.911
 if(back){
    const inner=7.863,d=.5*(w-inner)
    for(const s of BOTH)g.frame(s*(d+inner)*.5,0,0,()=>frames(ctx,g,d,14,.259,id))
    entrance(ctx,g,0,0,inner,3.472,{metal:iron,risers:2,depth:2.533,doorCount:4,stone:architrave})
    bays(g,inner,3.708,H-4.481,4,2,{...facade,ww:.73})
 }else if(short){
    bays(g,w,.005,H,0,0,{c:limestone,seam:0})
    socle(g,w,.677,base)
 }else{
    const n=id===1||id===17?10:max(1,round(w/3.799))
    frames(ctx,g,w,n,id===1||id===17?.098:.194,id)
 }
 eave(g,w)
}
function roofscape(ctx,g){
 // The deep north slot remains open to the service court. A low raised
 // strip with vents rises just behind the stone temple front.
 roof(g,outer,H,ash)
 ring(g,outer,(w,i)=>{if(i>0&&i<18)parapet(g,w,H-.011,.371,architrave,{cap:white})},false)
 const middle=area(.579,16.029,46.287,13.902)
 ring(g,middle,(w,i)=>{
    if(i===0)return
    bead(g,0,H-.29,-.236,w+.063,high-H+.313,.609,limestone,k.wall)
    bead(g,0,high-.271,-.008,w+.471,.474,.919,architrave,k.stone)
    M(g,()=>skin(g,0,high-.411,.124,w,.079,base))
 })
 deck(g,middle,high,.318,architrave,{edge:i=>i>0,cap:0xc9c1af,clay:0xb2a99b})
 plantRoom(g,-8.678,high,11.786,27.073,3.879,1.881,6,0,0xb9ad9a)
 towers(ctx,g,10.769,high,12.626,3,2,0,1.001)
 trunkMain(g,[[-22.649,7.546],[17.776,7.546],[17.776,12.178]],H,.976,.751)
 for(const [x,z,n,dir] of [[-53.231,15.377,4,0],[-60.224,6.274,4,Q],[48.583,6.036,5,0],[68.347,10.179,3,0]]){
   g.frame(x,z,dir,()=>{
     row(n,3.195,u=>{
       slab(g,u,H,.119,1.361,.353,4.914,0xa19685)
       slab(g,u,H+.343,1.933,.962,1.193,.916,0xc1b6a4)
       slab(g,u,H+1.474,1.937,1.221,.16,1.234,0xd3c6ae)
       M(g,()=>{
          post(g,u,H+.519,-.987,.634,.697,.647,0x858682,k.metal)
          top(g,u,H+1.648,1.918,.689,.621,0x645f59,k.metal)
          row(3,.913,v=>top(g,u,H+.362,-.662+v,1.219,.052,0x7a7769,k.metal))
       })
     })
   })
 }
 cowls(ctx,g,-35.164,H,4.96,4,0,1.019,2.726)
 condensers(ctx,g,26.574,H,7.296,4,Q)
 M(g,()=>{
   row(4,4.571,u=>top(g,67.497+u,H+.027,-7.289,.053,36.792,0x948e82,k.metal))
   row(4,4.353,u=>top(g,-67.717+u,H+.023,-2.865,.053,32.051,0x908778,k.metal))
   for(const s of BOTH)top(g,41.641*s,H+.031,12.738,34.916,.071,0x8e8475,k.metal)
 })
}
export function precision(ctx){
 const data={...buildings[59],a:-.051}
 const main=section(ctx,data),entry=section(ctx,data,'hall')
 ring(main,outer,(w,i)=>side(ctx,main,w,i),false)
 roofscape(ctx,main)
 main.emit()
 precisionHall(ctx,entry)
 entry.emit()
 precisionCourt(ctx,section(ctx,data,'court'))
}
