// Ho Sin Hang Building, the 1998 civil engineering building. The long
// white rear hall and the low, offset teaching wing leave a deep notch
// on the west. The 2026 centennial album shows a V-braced glazed link.
import {
 shop,k,level,M,L,N,PI,Q,TAU,BOTH,sin,cos,min,max,abs,round,ceil,floor,hypot,port,row,ring,area,
 arc,along,list,pick,block,turn,orb,panel,box,slab,skin,top,bead,post,ribbon,
 roof,board,door,parapet,coping,downlight,label,glyphs,seams,rails,steps,condensers,roofHatch,lamp,
 ash,grey,sand,grout,steel,slate,ivory,alum,ink,bronze,chrome,putty,brass,limestone,tint,vary,zinc,blend
} from './civilKit.js'
import {strip,gutter} from './civilGarden.js'
const shell=0xe3dcc5,lintel=0xd5cab7,haze=0xbbb29f,milk=0xeee4cf,clay=0xa75644,brick=0xa84f3f,
 rosy=0xb7694e,bole=0x85442f,dark=0x433c38,glass=0x516c76,shadow=0x433f3b,steelBlue=0x5a737b,
 charcoal=0x464446,stone=0x928778,flax=0xe5b56f,frame=0x463938,pewter=0x656564
const toe=42.166,elbow=31.54,bay=6.192,back=-42.156,w=15.366,left=-11.93,neck=-.227
const base=.912,lo=4.558,deck=16.487,rise=17.132,edge=19.472
function panels(g,x,z,y,b,h,col=shell){
 board(g,x,y,z,b,h,col,{step:1.057,width:1.687,salt:.061,fade:.13})
}
function casing(g,x,z,y,b,h,split=2,shade=glass,m=1){
 const glassz=z+.034
 // Brown operable transoms with a narrow steel rain bar under the sill.
 panel(g,x,y-.101,z+.012,b+.163,h+.157,shadow)
 ribbon(g,x,y,glassz,b,h,split,{rows:m,casework:frame,glass:shade,division:.698,opening:.089,jambs:1,bar:.073})
 M(g,()=>{
   for(const s of BOTH){
     post(g,x+(b*.5+.051)*s,y-.034,z+.112,.077,h+.107,.192,lintel,k.wall)
     skin(g,x,y+(s>0?h-.023:.004),z+.131,b+.049,.055,frame,k.metal)
   }
   bead(g,x,y-.131,z+.104,b+.228,.112,.243,0xbfb399,k.stone)
 })
}
function column(g,x,z,b=1.091,h=lo){
 slab(g,x,.013,z,b,h-.012,.768,rosy)
 M(g,()=>{
   panels(g,x,z+.391,.085,b,h-.093,0xb36a53)
   slab(g,x,.061,z,b+.18,.54,.919,stone)
   bead(g,x,.617,z+.343,b+.176,.068,.254,0xbaad96,k.stone)
 })
}
function terrace(ctx,g){
 // Canopy, three separate door leaves, glazed tower with 6x4 panes.
 const x=8.328
 g.frame(x,0,0,()=>{
   panels(g,0,-.572,4.365,8.702,12.259,milk)
   casing(g,0,-.479,5.39,6.724,6.258,5,0x425865,3)
   casing(g,0,-.407,13.132,6.716,2.061,5,0x4c6876)
   M(g,()=>{
     const p=(u,v)=>[u,v,-.3]
     for(const a of BOTH)for(let i=0;i<2;i++){
       const X=.061+a*(.656+1.417*i)
       g.quad(p(X-.563,7.105),p(X+.552,7.105),p(X+.552,9.461),p(X-.563,9.462),
         i===0?0x724c49:0x544541,k.dark)
     }
     row(4,1.349,u=>post(g,u,5.334,-.251,.107,6.332,.125,frame,k.metal))
     row(2,2.061,v=>bead(g,0,8.531+v,-.194,6.916,.117,.217,frame,k.metal))
   })
   ribbon(g,0,base,-1.353,8.467,3.427,6,{casework:shadow,glass:steelBlue,division:.677,opening:0})
   door(g,0,base,-1.237,4.733,2.442,{n:4,trim:charcoal,glass:0x30444b,sash:0})
   for(const t of BOTH){
     column(g,t*4.022,-.785,.796,4.362)
     column(g,t*4.018,1.532,.729,4.372)
     const c=t>0?0x764434:0x624531
     slab(g,t*4.001,2.091,1.94,.572,1.146,.053,c,k.wood)
     M(g,()=>row(5,.173,v=>skin(g,t*4.011,2.665+v,1.973,.48,.038,brass,k.metal)))
     downlight(ctx,g,t*2.47,4.222,1.03,.446,.145)
   }
   // Solid granite fascia and a thin bright metal handrail on top.
   box(g,0,4.186,.301,8.987,.366,4.635,stone)
   slab(g,0,4.359,.663,9.014,.849,3.944,0x928478)
   board(g,0,4.222,2.684,9.032,.983,0xaa9f8e,{step:1.05,width:.934,salt:.133})
   top(g,0,5.216,.652,9.044,4.051,0xb7aa94)
   rails(g,-4.511,5.201,2.594,4.502,5.201,2.594,9,0xc5ae80,.237,.028,0)
   downlight(ctx,g,0,4.185,-.091,.68,.158)
   label(g,'何善衡楼',3.928,3.279,1.998,.703,.421)
   steps(g,0,-1.632,8.776,base,5,.39,4.487,.125,haze)
   strip(g,0,.717,8.666,4.487,base+.019,0xb2a18c,0,true)
   top(g,0,base+.059,-.319,4.973,1.345,0x4b4640,k.metal)
   gutter(g,0,5.149,11,0,.167)
 })
}
function south(ctx,g){
 g.frame(0,toe,0,()=>{
   // Warm lower storey laid behind the staggered limestone walls.
   panels(g,-4.123,-.444,.083,15.589,lo,rosy)
   for(const X of [-10.218,-6.913,-3.507,-.138,3.211])casing(g,X,-.414,1.134,2.691,2.837,2)
   for(const X of [-11.602,-8.528,-5.209,-1.818,1.612])column(g,X,-.21,.632)
   slab(g,-3.92,.076,-.263,16.059,.871,.759,stone)
   panels(g,-4.09,-.177,lo,15.773,12.398,shell)
   // Full depth returns between the setback glazing and the corner. Keep
   // the rust-brown marker detached without exposing the ground through it.
   slab(g,1.657,.012,-2.091,27.335,16.738,.293,0x878182)
   slab(g,13.994,.024,-.824,2.806,16.506,1.691,lintel)
   panels(g,13.991,.032,4.114,2.798,12.557,milk)
   slab(g,3.854,.082,-.481,.712,16.528,.774,shell)
   panels(g,3.913,-.054,4.539,.747,12.091,milk)
   slab(g,13.987,.025,-.452,2.774,4.226,1.091,rosy)
   // An asymmetric pair of ribbon windows faces the green. The short lip
   // on the first floor does not extend as far as the longer one above.
   for(const [x,z,y,b,h] of [[-8.056,.263,4.006,7.86,.84],[-6.16,.384,7.626,11.539,.861]]){
      box(g,x,y,z-.541,b,h,2.899,lintel)
      panels(g,x,z+.924,y,b,h,milk)
      M(g,()=>bead(g,x,y+.827,z+.945,b+.051,.084,.184,0xbeb19d))
   }
   row(5,3.111,(u,i)=>{
      const x=-4.072+u,y=5.549
      casing(g,x,-.126,y,i<2?2.643:2.104,1.861,2,i===3?steelBlue:glass)
   })
   casing(g,-7.071,-.117,9.163,9.192,2.134,7,steelBlue)
   casing(g,-.548,-.126,9.167,2.117,2.127,2)
   casing(g,2.617,-.117,9.153,2.114,2.113,2)
   // Twelve deep vertical windows on the upper projection.
   const u=-4.948,W=14.063
   box(g,u,11.581,-.284,W,5.587,2.027,shell)
   panels(g,u,.736,11.626,W,5.524,milk)
   row(12,W/12,(x,i)=>{
      const X=u+x,H=2.182
      casing(g,X,.759,13.025,.883,H,1,i%4===1?steelBlue:glass)
      if(i===1||i===8||i===5){
         M(g,()=>{
            const l=X-.413,r=X+.405
            g.quad([l,13.094,1.139],[r,13.094,1.139],[r,13.574,.829],[l,13.574,.829],0x79929c,k.dark)
            g.beam([l,13.088,1.139],[r,13.088,1.139],.038,iron,4,k.metal)
         })
      }
   })
   casing(g,2.944,-.112,13.082,1.087,2.095,1)
   terrace(ctx,g)
   // A freestanding rust-brown blade marks the southeast corner. The
   // lettering matches the shared south elevation in the anniversary book.
   g.frame(14.793,1.498,0,()=>{
      slab(g,0,.076,0,1.748,17.418,.872,bole)
      panels(g,0,.45,.092,1.759,17.375,0xa05b39)
      slab(g,0,.07,0,2.039,1.229,1.051,0x695948)
      slab(g,0,17.493,0,1.874,.144,.971,bronze,k.metal)
      for(const [name,y] of [['新土木馆',12.633],['何善衡楼',7.14]]){
         glyphs(g,name,.052,y-.041,.513,.947,4.817,0x674127,true)
         glyphs(g,name,0,y,.553,.946,4.817,0xf0ca82,true)
      }
      M(g,()=>post(g,-.774,1.248,.495,.043,16.134,.061,0xc88950,k.metal))
      lamp(ctx,g,.106,1.762,.826,.444)
   })
 })
}
const iron=0x495055
function offices(ctx,g){
 const loop=[[left,toe],[w,toe],[w,bay],[neck,bay],[neck,elbow],[left,elbow]]
 roof(g,loop,deck,0x867b70)
 coping(g,loop,deck,.637,lintel,{cap:stone,d:.272})
 // Blind end over the west alley and slot above the sky bridge.
 const westRoom=(toe-elbow)*.5+elbow
 g.frame(left,westRoom,Q,()=>{
    panels(g,0,.034,.018,toe-elbow,16.633,milk)
    slab(g,0,.046,.113,toe-elbow,.62,.262,stone)
    for(const s of BOTH){
       post(g,3.848*s,.311,.119,.137,15.924,.192,0xb9af9c,k.metal)
       casing(g,s*3.544,.056,13.008,.713,2.092,1)
    }
    casing(g,-.194,.057,8.017,3.055,2.562,3)
    slab(g,0,11.113,.129,4.009,.237,.48,lintel)
 })
 g.frame((neck+left)*.5,elbow,PI,()=>{
    const b=neck-left
    panels(g,0,.019,.026,b,16.697,milk)
    for(const y of [1.145,5.431,9.171,13.112]){
       row(3,b/3,u=>casing(g,u,.064,y,2.431,2.114,2))
    }
    post(g,b*.5-.238,.26,.118,.142,16.143,.178,0x928579,k.metal)
 })
 for(const s of BOTH){
   const a=s>0?toe:elbow,d=a-bay
   g.frame(s>0?w:neck,(a+bay)*.5,-s*Q,()=>{
     panels(g,0,-.05,lo,d,deck-lo+.023,shell)
     board(g,0,.056,-.186,d,lo,brick,{step:.646,width:1.509,kind:k.brick})
     const n=s>0?10:7
     row(n,d/n,(u,j)=>{
        if(j===n-1||s>0&&j===0){
           casing(g,u,.037,5.187,1.787,9.987,2,steelBlue,4)
           if(j===n-1)column(g,u,.036,.67,lo+.114)
        }else{
           for(const y of [5.46,9.194,13.097])casing(g,u,.012,y,2.401,2.057,2,j%4===2?0x5e7377:glass)
        }
        if(j===n-3){
          door(g,u,.427,.119,2.151,2.763,{trim:shadow,glass:0x46616a})
          steps(g,u,.083,3.192,.413,2,.358,.592,.117,stone)
          box(g,u,3.427,.701,3.583,.413,1.906,lintel)
          downlight(ctx,g,u,3.392,1.142,.327,.111)
        }else casing(g,u,-.121,1.18,2.228,2.608,2)
     })
     for(const y of [4.106,11.935])bead(g,0,y,.149,d,.185,.481,milk)
     slab(g,0,.013,.027,d,.591,.269,stone)
     for(const v of [1.237,d*.365,-d*.367]){
        const u=v+.053
        M(g,()=>g.cyl(u,.163,.408,.073,.073,16.471,stone,7,k.metal))
     }
   })
 }
 // Offset brick access box, four dark vents, feed pipes and a narrow
 // raised pad are visible in both pre-construction and recent aerials.
 roofHatch(g,11.776,deck,29.132,7.759,4.846,1.753,0x995140,0x795c4d,-Q)
 for(const x of [9.15,11.661,14.091]){
    slab(g,x,18.389,28.986,2.129,.177,2.968,bole,k.brick)
    top(g,x,18.574,28.986,1.712,2.351,charcoal,k.dark)
 }
 for(const z of [11.327,20.943,36.632]){
    slab(g,5.088,deck,z,1.827,.264,2.149,0xa9a092)
    top(g,5.083,deck+.273,z,1.359,1.677,pewter,k.metal)
 }
 condensers(ctx,g,8.017,deck,36.841,3,Q,.801)
 M(g,()=>{
    for(const u of [.226,.634])bead(g,9.757+u,deck+.119,32.115,.161,.204,8.341,alum,k.metal)
    for(const a of BOTH)g.cyl(4.344,deck,37.622+a*.243,.085,.075,.847,steel,7,k.metal)
    slab(g,2.071,deck+.018,22.711,.483,.145,23.972,0x766d60,k.metal)
    slab(g,-2.572,deck+.119,33.691,9.553,.177,.398,0x9e9d96,k.metal)
 })
}
function oldHall(ctx,g){
 const d=bay-back,W=w*2,z=(back+bay)*.5,h=edge-.61,r=area(0,z,W,d)
 // The high laboratory has only one run of upper lights. The deep blind
 // head returns on the southern end above a short row of square windows.
 roof(g,r,h,0x9d9480,[],0,1.291)
 coping(g,r,h,.653,lintel,{cap:0xc8b99d,joint:2.232})
 M(g,()=>{
    row(13,d/13,v=>top(g,0,h+.035,z+v,W-1.017,.047,0x7d7461,k.metal))
    for(const a of BOTH){
      bead(g,a*(w-.691),h+.032,z,.194,.127,d-.817,0xaba18b)
      for(const t of BOTH)slab(g,a*14.235,h+.08,z+21.667*t,.892,.393,1.146,pewter)
    }
 })
 for(const s of BOTH){
   g.frame(w*s,z,-Q*s,()=>{
     const n=8,p=d/n
     panels(g,0,-.274,.029,d,h-.021,shell)
     row(n,p,(u,j)=>{
       const x=u-p*.5+.172
       slab(g,x,.04,-.153,.365,h,.423,lintel)
       casing(g,u,-.217,15.307,3.873,2.108,3,j%2===0?0x415660:glass)
       if(s<0&&j===2||s>0&&j===7){
          ribbon(g,u,.182,-.184,p-.978,6.149,4,{rows:3,casework:charcoal,glass:0x486474,division:.071})
          bead(g,u,6.237,.033,p-.251,.29,.834,stone)
          downlight(ctx,g,u,6.304,.421,.32,.126)
       }else if(j%3===0){
          for(const y of [1.181,5.283,9.316])casing(g,u,-.159,y,2.243,2.202,2,0x536572)
       }else{
          const b=s>0?2.49:1.948
          casing(g,u,-.153,5.493,b,6.624,2,0x577480,3)
       }
     })
     for(const y of [.064,13.232,17.837])bead(g,0,y,-.048,d,y===.064?.601:.248,.449,stone)
     if(s<0)slab(g,.617,13.316,1.016,29.688,.859,2.471,0xc3b9a6,k.wall)
   })
 }
 g.frame(0,bay,0,()=>{
   panels(g,0,-.016,.053,W,h-.034,shell)
   slab(g,0,16.224,-.078,W,.212,.362,stone)
   for(const x of [-8.853,-6.337,-3.776,-1.357])casing(g,x,.034,14.132,1.873,1.718,1)
   for(const y of [1.122,4.334,7.549,10.776]){
      casing(g,-8.845,.027,y,1.912,1.923,1,0x4e6574)
      casing(g,-6.361,.027,y,1.864,1.929,1,0x4e6574)
   }
   slab(g,-14.871,.031,.082,.914,h,.383,milk)
 })
 g.frame(0,back,PI,()=>{
   panels(g,0,-.146,.037,W,h-.013,shell)
   for(const y of [.113,13.463,17.962])bead(g,0,y,-.067,W,.411,.386,lintel)
   row(5,W/5,(u,i)=>{
      casing(g,u,-.089,15.342,4.184,1.896,4)
      if(i===1){
         ribbon(g,u,.147,.03,4.829,6.059,4,{rows:3,glass:0x44616c,division:.616,casework:dark})
         slab(g,u,6.113,.468,5.661,.294,1.497,haze)
      }else for(const y of [1.283,6.453])casing(g,u,-.094,y,2.926,2.294,2)
      post(g,u-W/10+.248,.073,-.041,.521,h-.103,.392,lintel)
   })
 })
}
export function civilOld(ctx){
 const g=shop(ctx,457)
 oldHall(ctx,g)
 offices(ctx,g)
 south(ctx,g)
 g.emit()
}
