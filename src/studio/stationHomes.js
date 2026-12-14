// Huaqing Jiayuan. The north wing spans the shops, the narrower south
// wing has three projecting stacks and a pediment over the central bay.
import {
 k,PI,Q,BOTH,M,middle,ring,row,roof,rim,roofRoom,fanbank,
 slab,skin,bead,top,post,cream,bone,tin,glass,stone,slate,
 doorleaf,awning,terrace,glazing
} from './cityCraftKit.js'
import {shopwalk} from './stationFronts.js'

const red=0xb37968,head=0xd7cdbb,stonework=0xbaa796
const windows={kind:'wall',glass,trim:cream,style:'normal',ww:.622,wh:.603}

function projection(g,x,z,w,y,n,p,d=1.436){
 const h=p*n
 slab(g,x,y,z+d*.5,w,h,d,cream,k.wall)
 g.facade(x,y,z+d+.021,w-.179,h,n,3,tin,0,{...windows,style:'balcony',ww:.934,wh:.729})
 for(const s of BOTH){
   g.frame(x+s*w*.5,z+d*.5,-s*Q,()=>{
     g.facade(0,y,.018,d-.094,h,n,1,tin,0,{...windows,ww:.841,wh:.729})
   })
   middle(g,()=>post(g,x+s*(w*.5-.073),y,z+d+.045,.165,h,.136,bone))
 }
 slab(g,x,y+h-.128,z+d*.5,w+.247,.252,d+.26,bone)
 middle(g,()=>row(n,p,v=>bead(g,x,y+h*.5+v-p*.5,z+d+.043,w+.091,.115,.205,bone)))
}

function pediment(g,x,y,z,w){
 const r=w*.5,h=1.722
 g.tri([x-r,y,z],[x+r,y,z],[x,y+h,z],bone,k.stone)
 for(const s of BOTH){
   g.quad([x+s*r,y,z],[x,y+h,z],[x,y+h,z-1.412],[x+s*r,y,z-1.412],stonework,k.stone)
   g.beam([x+s*(r+.212),y-.036,z+.01],[x,y+h+.068,z+.01],.149,cream,4,k.stone)
 }
 g.tri([x+r,y,z-1.412],[x-r,y,z-1.412],[x,y+h,z-1.412],stonework,k.stone)
 middle(g,()=>skin(g,x,y+.113,z+.036,1.291,.667,slate,k.metal))
}

function home(ctx,g,b){
 const {n,h}=b,street=b.i>=691,base=street?7.68:3.976
 const count=n-(street?2:1),p=(h-base)/count,topStorey=h-3*p
 ring(g,b.rings[0],(w,j)=>{
    if(street&&(j===9||j===8||j===0)){
       shopwalk(g,w,0,4.121,Math.round(w/6.292),1.103)
       g.facade(0,4.121,0,w,base-4.121,1,Math.round(w/2.079),stonework,0,
          {...glazing,ww:.906,wh:.736})
    }else{
       const m=Math.round(w/3.179)
       if(m<1||w<3.223)skin(g,0,0,0,w,base,stonework)
       else g.facade(0,0,0,w,base,street?2:1,m,stonework,0,{...windows,ww:.569,wh:.442})
       if(j===5){
         doorleaf(g,0,.069,4.147,3.11,.525)
         awning(g,0,3.463,.06,5.63,2.014)
         terrace(g,0,.166,5.228,.566,1.159,false,.106)
       }
    }
    bead(g,0,base-.148,.119,w,.207,.388,cream)
    if(w<4.3){
       skin(g,0,base,0,w,h-base,red)
    }else{
       const m=j===5?7:j===9?10:Math.max(2,Math.round(w/3.357))
       for(const [y,H,N,c] of [[base,topStorey-base,count-3,red],[topStorey,h-topStorey,3,head]])
         g.facade(0,y,0,w,H,N,m,c,0,windows)
       if(j===4||j===6||j===9){
         const x=w*(j===6?-.296:.279)
         projection(g,x,0,j===9?4.93:4.024,base,count,p,1.306)
         if(j===9)projection(g,-x,0,4.165,base,count,p,1.238)
         middle(g,()=>{
           row(count,p,v=>bead(g,0,(base+h)*.5+v+p*.5-.12,.073,w,.117,.187,bone))
           slab(g,0,base,.331,1.845,h-base+.323,.69,cream,k.wall)
           g.facade(0,base,.689,1.681,h-base,count,1,stonework,0,{...windows,style:'slit',ww:.546})
         })
       }
       if(j===5){
          for(const s of BOTH)projection(g,s*8.871,0,4.195,base,count,p,1.277)
          projection(g,0,0,6.463,base,count,p,1.864)
          pediment(g,0,h+.732,1.905,7.918)
          slab(g,0,h,.896,7.419,.827,2.216,head)
          for(const s of BOTH)M(g,()=>row(count-3,p,v=>{
             const y=(base+topStorey)*.5+v-.888
             slab(g,s*5.61,y,.288,.918,.586,.621,tin,k.metal)
             skin(g,s*5.61,y+.067,.618,.68,.426,slate,k.metal)
          }))
       }
       if(j===8&&b.i===691){
          slab(g,-w*.285,h-24.6,.12,2.367,14.94,.292,red,k.wall)
          for(const [i,t] of Array.from('华清嘉园').entries())
             g.sign(t,-w*.285,h-11.347-i*3.424,.291,1.835,2.164,bone)
       }
       for(const y of [topStorey-.175,topStorey+.08,h-.318])
          bead(g,0,y,.112,w+.139,.191,.433,bone)
    }
 })
 const loop=b.rings[0]
 roof(g,loop,h,stone)
 rim(g,loop,h,.777,head)
 roofRoom(g,-3.227,h,-3.397,9.382,10.786,4.394,head,cream,4)
 roofRoom(g,-3.297,h+4.532,-3.883,6.431,7.319,1.123,stonework,tin)
 roofRoom(g,-3.12,h,9.883,4.446,5.136,2.547,stonework,cream)
 fanbank(g,8.547,h,-12.279,3)
 middle(g,()=>{
    for(const s of BOTH){
       slab(g,-3.161+s*8.93,h,7.741,2.436,.196,11.735,bone,k.metal)
       row(3,3.533,v=>top(g,-3.161+s*8.93,h+.211,7.741+v,2.063,3.382,tin,k.metal))
    }
 })
}

// The shops turn from the tower into a lower connecting row on the
// northern frontage. Recess the doors and break its long run of eaves.
export const podiums=[
 [801.513,1151.316,828.589,1150.285,9.891],
 [862.084,1150.231,879.511,1156.769,8.906]
]

export function shopLinks(ctx,g){
 for(const [x,z,u,v,d] of podiums){
   const w=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x)
   g.frame((x+u)*.5,(z+v)*.5,PI+a,()=>{
     const h=7.535
     shopwalk(g,w,0,4.08,Math.round(w/5.022),1.177)
     g.facade(0,4.08,0,w,h-4.08,1,Math.round(w/2.03),cream,0,{...glazing,ww:.825,wh:.712})
     for(const s of BOTH)g.frame(s*w*.5,-d*.5,-s*Q,()=>{
        g.facade(0,0,0,d,h,2,3,stonework,0,windows)
     })
     g.frame(0,-d,PI,()=>g.facade(0,0,0,w,h,2,Math.round(w/3.115),stone,0,windows))
     slab(g,0,h-.22,-d*.497,w+.322,.341,d+.536,cream)
     top(g,0,h+.138,-d*.5,w-.555,d-.473,tin,k.roof)
     roofRoom(g,-w*.197,h+.122,-d*.49,w*.363,d*.516,1.684,stone,cream,2)
     fanbank(g,w*.228,h+.123,-d*.56,3)
   })
 }
}

export const stationHomes=[688,689,691,692,693,694].map(i=>[i,home])
