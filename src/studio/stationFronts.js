// Shopfronts along Chengfu Lu. Keep the pedestrian cut between 27 and
// 29 open down to the ground, including at the turn behind the west row.
import {
 k,M,BOTH,Q,middle,row,min,max,round,ring,roof,rim,roofRoom,duct,
 slab,bead,skin,top,post,tint,bone,cream,stone,iron,tin,ink,glass,slate,
 glazing,lightscreen,awning,fanbank,terrace
} from './cityCraftKit.js'
import {lamp} from './civilKit.js'

const tile=0xbfb09e,terracotta=0xa4705e,alloy=0x89939a
const shops=[iron,terracotta,slate,cream,ink,alloy,0x856449]

function soffit(ctx,g,x,y,z,w){
 middle(g,()=>bead(g,x,y,z,w,.089,.127,bone,k.lamp))
 lamp(ctx,g,x,y-.083,z,.773,0)
}

// One wall for the ground floor, with shop mullions, individual fascias,
// awnings and occasional projecting blades picked out in relief.
export function shopwalk(g,w,y=0,h=4.61,count=round(w/6.5),overhang=1.045){
 const n=max(1,count),dx=w/n,rise=h-.985
 skin(g,0,y,0,w,.232,stone)
 g.facade(0,y+.232,0,w,rise-.232,1,n*4,iron,0,glazing)
 skin(g,0,y+rise,0,w,h-rise,tile)
 slab(g,0,y+h-.185,.166,w,.187,.616,bone)
 const shift=Math.floor(g.rand()*shops.length)
 row(n,dx,(u,i)=>{
   const j=(i+shift)%shops.length,c=shops[j]
   slab(g,u,y+rise-.303,.161,dx-.148,1.048,.357,c,k.metal)
   if(overhang&&j%2===0){
     const z=overhang*(j?.854:1.204)
     slab(g,u,y+rise-.501,z*.5,dx-.106,.161,z,tint(c,1.18),k.metal)
     middle(g,()=>skin(g,u,y+rise-.581,z+.016,dx-.109,.134,bone,k.metal))
   }
   middle(g,()=>{
     post(g,u-dx*.5+.113,y,.136,.231,rise,.355,cream)
     skin(g,u,y+rise-.057,.352,dx*(j===1?.426:.646),.329,j===3?iron:cream,k.metal)
     bead(g,u,y+.138,.223,dx-.243,.112,.467,tin)
   })
   M(g,()=>{
     const a=u+(j%2?1:-1)*dx*.219
     skin(g,a,y+.267,.042,dx*.44,rise-.731,ink,k.dark)
     for(const s of BOTH){
        skin(g,a+s*dx*.102,y+.311,.075,dx*.194,rise-.922,glass,k.dark)
        post(g,a+s*.097,y+1.044,.111,.038,.662,.087,bone,k.metal)
     }
     bead(g,u,y+rise-.639,.079,dx-.046,.067,.208,bone,k.metal)
     if(j%3===1){
        slab(g,u-dx*.5+.132,y+rise-.316,.764,.173,1.483,1.076,iron,k.metal)
        slab(g,u-dx*.5+.132,y+rise-.206,.764,.188,1.262,.849,tile,k.metal)
     }
   })
 })
}

function flat(g,w,y,h,n,c=cream,pitch=3.206,style='normal'){
 if(w<2.2)return skin(g,0,y,0,w,h,c)
 const m=max(1,round(w/pitch))
 g.facade(0,y,0,w,h,n,m,c,0,{kind:'wall',glass,trim:iron,style,ww:.704,wh:.612})
 middle(g,()=>{
    row(n,h/n,v=>bead(g,0,y+h*.5+v-h/n*.311,.098,w,.129,.235,bone))
    if(w>17)row(max(1,round(m/4)),w/max(1,round(m/4)),u=>post(g,u,y,.111,.204,h,.24,stone))
 })
}

function crown(g,b,h,r=.69,c=cream){
 const loop=b.rings[0]
 roof(g,loop,h,0xb5afa3)
 rim(g,loop,h,r,c)
}

// The main facade occupies the chamfer, not the south wall. Four tiers
// over two retail levels, two ad pylons and a glazed slot under the visor.
function dongyuan(ctx,g,b){
 const h=26.08,base=8.62,silver=0xc8cbc5
 ring(g,b.rings[0],(w,j)=>{
   if(j===3){
      const glassW=w*.413,p=(w-glassW)*.5
      shopwalk(g,w,0,4.43,4,.487)
      g.facade(0,4.43,0,w,base-4.43,1,12,iron,0,glazing)
      lightscreen(g,0,base,0,glassW,h-base,4,8,{c:alloy,d:.194,r:.088,t:.105})
      for(const s of BOTH){
         const u=(w-p)*.5*s
         slab(g,u,base,-.167,p,h-base,.887,silver,k.metal)
         const x=s*(glassW*.5+p*.331)
         row(4,(h-base)/4,(v,i)=>{
            const y=base+(h-base)*.5+v
            slab(g,x,y-1.36,.338,2.316,2.72,.208,i===3?tin:glass,k.metal)
            slab(g,s*(w*.5-1.628),y-1.839,.323,2.808,3.677,.203,shops[(i+(s<0?2:4))%7],k.metal)
            middle(g,()=>{
              for(const q of BOTH)for(const d of BOTH)
                 g.beam([x+q*1.065,y,.482],[x,y+d*1.251,.482],.045,cream,4,k.metal)
              skin(g,s*(w*.5-1.628),y-.221,.457,2.211,.574,cream,k.metal)
            })
         })
         slab(g,s*(glassW*.5+.112),base,.462,.331,h-base,.451,bone,k.metal)
         slab(g,s*(w*.5-.169),4.4,.236,.337,h-4.4,.499,bone)
      }
      slab(g,0,base-.256,.169,w,.332,.841,bone)
      slab(g,0,4.313,1.337,13.426,.563,3.013,cream,k.metal)
      for(const s of BOTH)for(const x of [3.79,6.137])
         g.cyl(s*x,.159,2.176,.243,.243,4.166,alloy,9,k.metal)
      terrace(g,0,.124,12.808,.512,2.289,false,.096)
      skin(g,0,.501,.468,7.115,3.783,ink,k.dark)
      g.facade(0,.511,.497,6.926,3.621,1,6,iron,0,glazing)
      for(const x of [-4.713,0,4.713])soffit(ctx,g,x,4.195,2.628,2.758)
      slab(g,0,h-1.698,.071,glassW,1.843,.274,iron,k.metal)
      slab(g,0,h+.016,.126,glassW+2.08,.403,3.731,silver,k.metal)
      slab(g,0,h+.367,.05,10.082,1.963,.187,slate,k.metal)
      g.sign('东源大厦',0,h+1.368,.161,8.6,1.653,bone)
      M(g,()=>row(9,1.396,u=>bead(g,u,h-.164,.969,.099,.218,1.917,tin,k.metal)))
   }else if(j===2||j===4){
      shopwalk(g,w,0,4.423,3,.974)
      g.facade(0,4.423,0,w,base-4.423,1,7,terracotta,0,{...glazing,ww:.895,wh:.716})
      slab(g,0,base-.255,.221,w,.358,.77,bone)
      const signX=j===2?w*.5-1.37:-w*.5+1.37
      g.facade(0,base,0,w,h-base,4,7,tile,0,{...glazing,ww:.971,wh:.754})
      for(const s of BOTH)slab(g,s*(w*.5-.52),base,.179,1.037,h-base,.382,cream,k.wall)
      row(4,(h-base)*.25,(v,i)=>{
        const y=(h+base)*.5+v
        bead(g,0,y-2.212,.088,w,.34,.297,cream,k.metal)
        slab(g,signX,y-1.888,.352,2.261,3.913,.289,shops[(i+j)%7],k.metal)
        middle(g,()=>skin(g,0,y-.295,.218,w*(i%2?.482:.367),.752,bone,k.metal))
      })
   }else{
      flat(g,w,0,h,6,stone,3.112,'ribbon')
      if(j===5)middle(g,()=>row(3,w*.251,u=>post(g,u,0,.291,.759,h,.599,tin,k.metal)))
   }
 })
 crown(g,b,h,.97,silver)
 roofRoom(g,-4.9,h,-6.1,16.118,8.42,3.691,stone,tin,5)
 roofRoom(g,5.936,h,-8.738,5.06,4.375,2.327,cream,stone)
 fanbank(g,-10.7,h,2.323,3)
 duct(g,-1.434,h,1.729,11.436,1.459,1.188,tin)
 fanbank(g,10.983,h,-7.073,4,Q)
 middle(g,()=>row(3,3.113,v=>duct(g,-5.906,h,6.773+v,11.472,.697,.695,alloy)))
}

// A narrow through lane separates the two food courts. The rear return
// and the north leg carry grouped exhaust stacks rather than a penthouse.
function food(ctx,g,b){
 const west=b.i===858,h=west?13.81:14.143,base=4.78
 ring(g,b.rings[0],(w,j)=>{
   const south=j===(west?1:4),lane=west?j===2:j===2||j===3
   const street=south||lane||west&&j===0||!west&&j===1
   if(!street){
     flat(g,w,0,h,3,tile,3.58,'ribbon')
     if(w>20)middle(g,()=>row(3,w*.287,u=>slab(g,u,.231,.184,.661,h,.412,tin,k.metal)))
     return
   }
   shopwalk(g,w,0,base,round(w/(lane?4.608:6.112)),lane?.777:1.08)
   g.facade(0,base,0,w,h-base,2,round(w/2.381),tile,0,
     {kind:'wall',style:'ribbon',glass,trim:iron,ww:.855,wh:.723})
   const n=max(1,round(w/(south?7.214:8.662)))
   row(n,w/n,(u,i)=>{
     const d=w/n,q=(i+j)%4
     slab(g,u-d*.5+.279,base,.143,.553,h-base,.339,cream,k.wall)
     if(south||i%2===1){
        const x=u+(q%2?-1:1)*d*.26
        slab(g,x,base+.065,.233,d*.339,h-base-.538,.246,shops[(q+3)%7],k.metal)
        middle(g,()=>row(4,1.926,v=>skin(g,x,(h+base)*.5+v-.642,.376,d*.28,1.023,q===0?iron:cream,k.metal)))
     }
     middle(g,()=>slab(g,u,base+(h-base)*.5-.692,.16,d-.431,1.127,.401,shops[(i+j)%7],k.metal))
   })
   for(const y of [(base+h)*.5,h-.169])bead(g,0,y-.148,.138,w,.197,.521,bone,k.metal)
   if(south){
      slab(g,0,h-.236,.178,w+.288,.553,.992,stone,k.metal)
      row(3,8.347,u=>soffit(ctx,g,u,base-1.817,.29,3.786))
      if(west){
        slab(g,0,h+.201,.008,14.665,1.855,.252,iron,k.metal)
        g.sign('国际食尚苑',0,h+1.125,.156,12.264,1.35,bone)
      }
   }
 })
 crown(g,b,h,.861,tile)
 if(west){
   roofRoom(g,-4.26,h,-21.07,11.21,8.275,2.19,cream,tin,4)
   roofRoom(g,4.143,h,16.37,10.968,8.49,1.742,tile,stone)
   fanbank(g,-9.79,h,14.926,5,Q)
   fanbank(g,7.823,h,-20.327,4,Q)
   duct(g,-6.882,h,-.453,30.122,1.227,1.041,tin,Q)
   duct(g,.667,h,-12.716,14.912,1.586,1.089,stone)
   middle(g,()=>row(4,4.652,v=>duct(g,.739,h,-.626+v,14.784,.725,.515,tin)))
 }else{
   roofRoom(g,17.879,h,-28.717,15.61,10.579,3.241,tile,stone,4)
   roofRoom(g,9.04,h,-12.144,9.127,12.26,2.134,cream,tin)
   fanbank(g,-9.31,h,-31.962,8)
   fanbank(g,24.205,h,-10.118,6,Q)
   duct(g,17.814,h,-8.289,22.497,1.684,1.217,tin,Q)
   duct(g,16.457,h,1.779,17.225,1.61,1.198,tin)
   // Raised flat roof over the street-side dining hall, with a stepped
   // north-facing roof monitor and edge drains.
   slab(g,15.739,h,19.138,23.854,.61,29.519,alloy,k.roof)
   const y=h+.61
   row(4,6.81,z=>{
      const v=z+18.946
      slab(g,15.646,y,v,22.665,.241,5.963,tin,k.metal)
      middle(g,()=>row(4,5.536,u=>top(g,15.625+u,y+.249,v,5.411,5.778,stone,k.metal)))
   })
   middle(g,()=>row(4,4.101,v=>{
     const y0=h+2.537
     g.cyl(6.12,h,6.325+v,.599,.607,y0-h,tin,9,k.metal)
     g.cyl(6.12,y0,6.325+v,.781,.724,.261,slate,9,k.metal)
   }))
 }
}

// Preserve the stepped survey footprints of the low side buildings.
function side(ctx,g,b){
 const {i,w,d}=b,n=({671:5,672:5,679:6,719:2,964:3})[i],h=n*3.529+1.271
 const y=4.42,face=i===719||i===964
 ring(g,b.rings[0],(len,j)=>{
   const shop=face?j<=3:i===671?j===2:i===672?j===0||j===3:j===3
   if(len<3.6||!shop){
      flat(g,len,0,h,n,face?tile:cream,3.244,i===672?'normal':'grid')
      return
   }
   shopwalk(g,len,0,y,round(len/6.385),.824)
   flat(g,len,y,h-y,n-1,face?tile:stone,face?2.559:3.225,face?'ribbon':'grid')
   slab(g,0,h-.383,.158,len,.354,.61,bone)
   if(i===671||i===672){
     const slot=len*.212
     slab(g,0,y,.411,slot,h-y+.558,1.171,cream,k.wall)
     g.facade(0,y,1.008,slot-.584,h-y,4,4,iron,0,glazing)
     awning(g,0,3.46,.088,slot+.483,1.491)
   }
 })
 crown(g,b,h,.653)
 if(i===672){
   roofRoom(g,17.101,h,-1.227,12.119,9.612,3.021,tile,stone,3)
   duct(g,-5.736,h,7.445,25.739,1.225,.976,tin)
   fanbank(g,-18.643,h,9.39,4)
 }else if(i===679){
   roofRoom(g,-24.143,h,-9.785,12.511,9.824,2.477,cream,stone)
   roofRoom(g,19.647,h,-13.162,14.836,6.131,2.184,tile,tin,4)
   fanbank(g,-25.743,h,7.923,5,Q)
 }else if(i===964){
   roofRoom(g,11.855,h,-1.18,4.217,7.539,1.841,cream,stone)
   fanbank(g,-5.19,h,5.524,4)
 }else{
   roofRoom(g,-w*.167,h,-d*.079,w*.321,d*.401,2.557,cream,stone,4)
   fanbank(g,w*.229,h,d*.148,4)
   duct(g,w*.115,h,-d*.255,w*.364,1.049,.821,tin)
 }
}

// Small street pavilions and the existing angled car-wash bay. Separate
// roof fascia, louvres, deep eaves and counters stay readable from above.
function kiosk(ctx,g,b){
 const {i,w,d}=b,tall=i===721,garage=i===722,h=tall?9.921:3.664
 ring(g,b.rings[0],(len,j)=>{
   if(tall){
     if(j===3||j===4)shopwalk(g,len,0,3.835,round(len/6.229),.811)
     else skin(g,0,0,0,len,3.835,stone)
     flat(g,len,3.835,h-3.835,2,cream,3.049)
   }else{
     const open=garage?j%2===1:w>d?j%2===1:j%2===0
     skin(g,0,0,0,len,h,open?slate:stone)
     if(open){
       g.facade(0,garage?.146:.707,.029,len-.293,garage?h-.488:h-1.459,1,max(2,round(len/1.676)),ink,0,
         {...glazing,style:garage?'slit':'ribbon',ww:.923,wh:.91})
       if(!garage)slab(g,0,.584,.186,len-.26,.135,.43,cream)
       if(j===0||j===1)soffit(ctx,g,0,h-.536,.193,len*.658)
     }
   }
   slab(g,0,h-.403,.151,len+.235,.414,.523,iron,k.metal)
   middle(g,()=>post(g,-len*.5+.081,0,.075,.179,h,.162,bone,k.metal))
 })
 crown(g,b,h,.287,tin)
 if(tall){
   roofRoom(g,1.497,h,8.187,4.212,5.693,1.952,cream,stone)
   fanbank(g,1.224,h,-8.068,2,Q)
 }else if(w*d>36){
   const n=round(d/2.46)
   middle(g,()=>row(n,d/n,v=>bead(g,0,h+.01,v,w-.321,.109,.133,bone,k.metal)))
   slab(g,0,h,-d*.223,min(2.772,w*.389),.823,1.736,slate,k.metal)
 }
}

export const stationFronts=[
 [563,dongyuan],[858,food],[962,food],
 ...[671,672,679,719,964].map(i=>[i,side]),
 ...[667,668,699,721,722,1043,1045].map(i=>[i,kiosk])
]
