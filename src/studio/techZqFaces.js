// Stone and metalwork of Ziqiang. Both the ordinary storeys and the
// double-height head use a recessed room face. Only the latter groups
// the lights in a broader, uneven rhythm.
import {
 k,Q,PI,BOTH,row,list,ring,M,L,N,middle,post,bead,slab,skin,box,top,wall,
 board,area,ribbon,tint,vary,socle,bays,segment,downlight,steps,foyer,door,
 rails,title,kerbstones,seams,plaque
} from './techKit.js'
export const base=8.924,crown=50.32,H=59.391
export const stone=0xe5d9c7,cap=0xf2e6cf,joint=0xa89c8f,plinth=0xc0b4a2,
 glass=0x426a7b,metal=0x4b494a,pipe=0x655f59,dark=0x393a3e,alum=0xa3a49d
const pitch=(crown-base)/10
function reveal(g){
 // The folded sill catches the sky below a shaded casement. An
 // asymmetric jamb changes the apparent width when viewed in reverse.
 M(g,()=>{
   const a=-.951,b=.951
   g.quad([a,-.117,.042],[b,-.117,.042],[b,.253,-.457],[a,.253,-.457],0x858481,k.metal)
   skin(g,0,-.153,.046,1.927,.074,0x565154,k.metal)
   skin(g,0,2.698,-.097,1.943,.131,0x655e57,k.metal)
   skin(g,-.868,.068,-.186,.139,2.666,0x585452,k.metal)
   skin(g,.853,.129,-.361,.083,2.632,0x635f5b,k.metal)
   L(g,()=>{
      skin(g,.423,.266,-.394,.057,2.26,0x3b3a3f,k.metal)
      top(g,0,2.841,-.157,1.861,.441,0x988d79,k.metal)
      skin(g,0,2.403,-.371,1.889,.078,0x3d3d42,k.metal)
      skin(g,0,2.814,.031,1.963,.044,0xb2a996,k.stone)
   })
 })
}
export function stoneGrid(ctx,g,w,start,end,n,m,opts={}){
 const h=end-start,p=w/m,dh=h/n,off=(start+end)/2
 const {width=.701,height=.778,depth=.443,stock=true,seam=true,c=stone,style='normal'}=opts
 bays(g,w,start,h,n,m,{c,ww:width,wh:height,depth,metal,glass,seam:0,fillet:false,grain:.031,style})
 middle(g,()=>{
   row(n,dh,(v,i)=>{
     const y=off+v-dh*.5
     skin(g,0,y+.197,.02,w,.038,joint,k.stone)
     skin(g,0,y+dh*.5*(1-height)-.032,.027,w,.058,cap,k.stone)
     if(seam)M(g,()=>row(m,p,u=>skin(g,u,y-.221,.023,.028,.613,0xbeb29e,k.stone)))
   })
 })
 if(stock){
    const scale=Math.min(p*width/1.831,dh*height/2.934)
    row(m,p,x=>row(n,dh,v=>{
       ctx.stock.put('zq-sill',reveal,g,x,off+v-1.313*scale,0,0,scale)
    }))
 }
 if(seam)L(g,()=>{
   const count=Math.round(h/.989)
   row(m-1,p,u=>row(count-1,h/count,v=>skin(g,u,off+v,.026,p*(1-width),.025,0xb8ac9c,k.stone)))
 })
}
function doubleLights(g,w,count,tall=false){
 const n=count,dy=H-crown,p=w/n,b=crown+.098
 const c=tall?0xded1bf:stone
 bays(g,w,b,H-b,1,n,{c,ww:.823,wh:.823,metal,glass:0x426575,style:'curtain',depth:tall?1.156:.783,seam:0,pillar:tall?.193:.041})
 const z=tall?-.928:-.612
 row(n,p,(x,i)=>{
    const span=p*.826
    bead(g,x,b+dy*.49,z,span,.226,.217,metal,k.metal)
    M(g,()=>{
       for(const dir of BOTH){
          post(g,x+dir*p*.144,b+.734,z+.022,.086,dy-1.607,.171,metal,k.metal)
          skin(g,x,b+dy*.49+dir*2.171,z+.099,span,.081,0x615e58,k.metal)
       }
       skin(g,x,b+.779,z+.031,span,.289,0x585458,k.metal)
       skin(g,x,b+dy-1.017,z+.022,span,.119,dark,k.metal)
    })
    if(tall&&i>0){
       // Split fins rise just past the frame on the inner pair.
       const X=x-p*.5
       post(g,X,b+.167,.271,.621,dy+.211,.518,c,k.wall)
       top(g,X,H+.542,.196,.676,.672,cap,k.stone)
       M(g,()=>skin(g,X,b+.249,.539,.049,dy-.08,0xc4b7a5,k.wall))
    }
 })
 bead(g,0,crown-.179,-.239,w+.059,.427,.589,c,k.wall)
 skin(g,0,crown-.125,.087,w,.052,joint,k.stone)
 bead(g,0,H-.232,-.282,w+.039,.271,.714,cap,k.stone)
 M(g,()=>{
    row(n-1,p,u=>skin(g,u,H-.774,.101,.034,.737,joint,k.stone))
    skin(g,0,H-.311,.094,w,.053,0x9c9285,k.stone)
 })
}
function ground(ctx,g,w,n,small,entry){
 const p=w/n
 if(small){
    stoneGrid(ctx,g,w,.124,base,2,n,{stock:false,height:.706,width:.681})
    socle(g,w,.689,plinth)
 }else{
    bays(g,w,.051,base-.15,1,n,{c:stone,metal,glass,ww:.673,wh:.841,depth:.539,style:'curtain',seam:0})
    socle(g,w,.649,plinth)
    M(g,()=>{
       for(const y of [2.961,4.247,6.649])skin(g,0,y,-.383,w,y===4.247?.216:.077,metal,k.metal)
       row(n,p,u=>{
          for(const s of BOTH)skin(g,u+s*p*.303,.729,-.391,.091,7.487,pipe,k.metal)
          skin(g,u,7.924,-.071,p*.715,.106,0x857c6d,k.stone)
       })
    })
 }
 bead(g,0,base-.354,-.086,w+.031,.121,.333,0x92887a,k.stone)
 skin(g,0,base-.222,.083,w,.115,metal,k.metal)
 bead(g,0,base-.113,-.114,w+.041,.192,.421,cap,k.stone)
 if(!entry)return
 g.frame(entry.x??0,0,0,()=>portal(ctx,g,entry.width||8.803,entry.depth||3.036,entry.h||5.442,entry.level??.493))
}
export function wallField(ctx,g,w,n,m,opts={}){
 const {small=false,tall=false,entry=false,width=.697,height=.765}=opts
 stoneGrid(ctx,g,w,base,crown,10,n,{width,height})
 doubleLights(g,w,m,tall)
 if(opts.foot!==false)ground(ctx,g,w,n,small,entry)
}
// A low, level canopy is held on cables from stone cheeks. Two leaves
// swing on either side of the central glazed entrance bay.
export function portal(ctx,g,w,d,h,y=.495){
 const canopy=w+.826
 const stepsN=Math.max(1,Math.round((y-.143)/.164))
 steps(g,0,-.479,w+.913,y,stepsN,.38,d*.782+.68,.151,0xb2aa9a)
 const z=.691
 box(g,0,y,.123,w,base-y-.705,.396,0x37393e,k.metal)
 ribbon(g,0,y,.344,w-.387,base-y-.966,6,{rows:2,opening:0,division:.735,casework:metal,glass:0x3a5c66,style:'curtain'})
 foyer(ctx,g,0,y,z+.567,w*.776,h-y-.283,6,0x41454a,0x4d6c70,0x957659)
 box(g,0,h-.246,d*.5,canopy,.231,d+.291,0x414144,k.metal)
 bead(g,0,h-.217,d+.084,canopy+.06,.244,.207,0x575a5b,k.metal)
 for(const s of BOTH){
   post(g,s*(w*.5+.052),y,.228,.278,base-y-.39,.664,metal,k.metal)
   segment(g,[s*w*.391,h+.012,d-.241],[s*w*.413,base-.567,.279],.072,metal,k.metal)
   M(g,()=>{
      post(g,s*(w*.5+.051),h-.036,.467,.187,.414,.294,alum,k.metal)
      for(const x of [.242,.378])top(g,s*w*x,h+.025,d*.5,.083,d,alum,k.metal)
      skin(g,s*w*.454,1.461,.591,.371,.647,0xc09e61,k.metal)
      skin(g,s*w*.454,1.771,.599,.307,.059,0x745b44,k.metal)
   })
   downlight(ctx,g,s*w*.322,h-.249,d*.667,.462,.143)
 }
 M(g,()=>{
    top(g,0,y+.021,1.431,w*.588,1.269,0x774d4b,k.pave)
    row(7,w/7,x=>bead(g,x,h+.011,d*.518,.069,.067,d-.124,0x797875,k.metal))
 })
}
export function blank(g,w,y=0,h=H,c=stone){
 board(g,0,y,.011,w,h,c,{step:1.226,width:2.128,vertical:true,fade:.111,salt:.042})
 if(y<.071){
   socle(g,w,.684,plinth)
   bead(g,0,base-.307,.026,w+.021,.103,.141,joint,k.stone)
 }
 skin(g,0,y+h-1.631,.044,w,.087,joint,k.stone)
 bead(g,0,y+h-.253,.029,w+.078,.247,.189,cap,k.stone)
}
export function louvers(g,x,y,z,w,h,n=1){
 const step=h/n
 row(n,step,v=>{
   const Y=y+.5*h+v-.5*step
   skin(g,x,Y,z,w,step-.089,dark,k.metal)
   middle(g,()=>row(4,step*.222,u=>skin(g,x,Y+step*.499+u,z+.013,w,.102,pipe,k.metal)))
   M(g,()=>{
      const m=Math.round(w/1.142),k0=Math.round(step/.147)
      row(m-1,w/m,u=>post(g,x+u,Y,z+.054,.064,step-.102,.091,0x5c5751,k.metal))
      row(k0,step/k0,u=>skin(g,x,Y+step*.5+u,z+.038,w,.039,0x857e73,k.metal))
   })
 })
}
