// Fourth Classroom. Six seventy-seat rooms share a straight passage,
// the uppermost seminars fill only the L over the eastern scissors stair.
// Three elevations, three different rhythms of precast and brown brick.
import {
  shop,level,L,M,N,k,BOTH,PI,Q,min,max,round,along,port,ring,row,tint,vary,bead,post,slab,box,
  skin,top,steps,parapet,roof,area,ribbon,label,board,seams,rails,panel,glyphs,door,
  downlight,condensers,roofHatch,alum,grey,slate,grout,ivory,limestone,ash,blue,steel,chrome,
  night,brass,putty,zinc
} from './civilKit.js'
import {gutter} from './civilGarden.js'
const blockY=15.982,highY=19.903,base=.682,mid=4.462
const brown=0x995947,clay=0xa36d58,sand=0xe1c39c,buff=0xecd7b5,casework=0x433638,
  tan=0xc5ae91,toe=0x9d8874,apron=0xb8a798,ochre=0xaa724b,pearl=0xe4dcc6
const wing=[[-25.983,3.89],[9.75,3.89],[9.75,-2.56],[21.41,-2.56],[21.41,-11.53],[9.75,-11.53],
 [9.75,-13.25],[-25.92,-13.25],[-27.41,-11.76],[-27.41,-7.068],[-26.038,-5.696],
 [-26.038,-3.244],[-27.41,-1.872],[-27.41,2.463]]
const east=[[9.75,9.44],[25.96,9.44],[27.397,7.964],[27.397,-1.191],[26.004,-2.56],[9.75,-2.56]]
const porch=[[11.212,13.25],[19.926,13.25],[21.416,11.76],[21.416,9.433],[9.75,9.433],[9.75,11.788]]
function foot(g,w,x=0,z=.076){
 slab(g,x,.01,z-.087,w+.018,.611,.174,toe)
 M(g,()=>{
   bead(g,x,.553,z-.028,w+.015,.086,.144,tan)
   row(max(1,round(w/2.168))-1,w/max(1,round(w/2.168)),u=>panel(g,x+u,.073,z+.012,.029,.501,grout,k.stone))
 })
}
function corner(g,w,y=0,h=blockY,c=brown){
 panel(g,0,y,0,w+.034,h,c,k.brick)
 M(g,()=>bead(g,0,y+h-.094,.009,w,.114,.139,tint(c,1.199),k.brick))
 L(g,()=>{
   for(const s of BOTH)post(g,s*(w*.5-.118),y,.026,.107,h,.114,tint(c,.906),k.brick)
 })
 if(y===0)foot(g,w)
}
function drip(g,x,y,z,w,h,c=buff){
 slab(g,x,y,z-.119,w,h,.238,c,k.wall)
 M(g,()=>bead(g,x,y-.013,z-.118,w,.112,.311,tint(c,.768)))
 L(g,()=>{
   row(max(1,round(w/2.476))-1,w/max(1,round(w/2.476)),u=>skin(g,x+u,y,z+.012,.022,h,tint(c,.807),k.wall))
   bead(g,x,y+h-.05,z-.084,w,.071,.216,tint(c,1.062))
 })
}
function slits(g,x,y,z,w,h,n=5,c=clay,opts={}){
 const {ratio=.618,window=0x637b85}=opts
 const p=w/n,bay=p*ratio
 row(n,p,u=>{
    const a=x+u
    ribbon(g,a,y,z+.021,bay,h,1,{glass:window,division:.67,jambs:0,opening:.074,casework})
    level(g,146,()=>{
       for(const s of BOTH)post(g,a+s*(bay*.5+.013),y,z+.108,.104,h,.234,c,k.brick)
       bead(g,a,y-.071,z+.094,bay+.159,.113,.263,tint(brown,.79))
    })
 })
}
function classrooms(g,w,south){
 const p=(w-.901)/3
 panel(g,0,0,0,w,blockY,brown,k.brick)
 foot(g,w)
 for(let j=0;j<4;j++){
   const a=base+3.78*j,v=a+.926
   row(3,p,(x,i)=>{
     if(!south||j===0)slits(g,x,v,.003,p,2.171,5,brown,{ratio:.593})
     else{
       const bay=p*.5
       row(2,bay,u=>ribbon(g,x+u,v,.046,bay-.48,2.179,5,
         {glass:[0x506c77,0x6e848a,0x5d7480][(j+i)%3],casework,division:.632,opening:.062,jambs:0}))
       drip(g,x,a-.769,.331,p-.061,1.713)
       if(j===3)drip(g,x,v+2.106,.357,p-.068,blockY-v-2.093)
     }
   })
 }
 if(south){
    row(7,p*.5,(x,i)=>{
       const t=i===0||i===6?.816:.464
       slab(g,x,3.759,.153,t,blockY-3.743,.434,buff,k.wall)
       seams(g,x,3.76,.377,t,blockY-3.76,buff,{step:1.937,width:13,fade:.097})
    })
    M(g,()=>row(3,p,x=>row(2,p*.5,u=>{
       for(let j=1;j<4;j++){
          const y=base+j*3.78+1.432
          row(4,(p*.5-.48)*.2,v=>post(g,x+u+v,y-.499,.076,.072,2.147,.123,casework,k.metal))
       }
    })))
 }else{
    for(let j=1;j<4;j++)drip(g,0,base+3.78*j-.131,.141,w,.243,clay)
    row(4,p,x=>slab(g,x,.49,.097,.369,blockY-.478,.28,clay,k.brick))
    drip(g,0,blockY-.758,.221,w+.058,.762,buff)
 }
}
function westerly(ctx,g){
 ring(g,wing,(w,i)=>{
    const exposed=![1,2].includes(i)
    if(exposed)parapet(g,w,blockY,.567,i===0||i===6?buff:brown,{cap:putty})
    if(i===0||i===6)return classrooms(g,w,i===0)
    if(i===3||i===4){
      panel(g,0,0,0,w,blockY,brown,k.brick)
      foot(g,w)
      for(let j=0;j<4;j++){
        const a=base+j*3.78
        if(i===4)slits(g,0,a+1.691,0,w-1.173,1.514,5,brown,{ratio:.617,window:0x5f7376})
        if(i===3){
          if(j===0){
             door(g,-2.475,base,.031,1.959,2.841,{glass:0x43616b,trim:casework})
             steps(g,-2.475,0,2.279,base,3,.398,.962)
             drip(g,-2.475,3.819,1.35,2.942,.397)
             slab(g,-2.475,3.853,.58,2.827,.31,1.342,sand)
             downlight(ctx,g,-2.475,3.82,.78,.326)
          }else ribbon(g,-2.475,a+.842,.024,2.193,2.328,2,{casework,glass:blue})
          slits(g,1.431,a+1.556,0,4.823,1.528,2,brown,{ratio:.638})
        }
        drip(g,0,a+3.14,.158,w,.438,sand)
      }
      return
    }
    if(i===10){
      panel(g,0,0,0,w,blockY,brown,k.brick)
      for(let j=0;j<4;j++){
        const y=base+j*3.78
        door(g,0,y,.046,w-.227,2.604,{glass:0x395761,trim:casework,sash:j<2?0x73456e:0})
        ribbon(g,0,y+2.589,.034,w-.21,.592,2,{casework,division:0,opening:0})
      }
      return
    }
    if(exposed)corner(g,w)
 })
 roof(g,wing,blockY+.013,0x858179)
 // Long paired rows on the satellite view with a U-shaped supply duct.
 for(const s of BOTH)condensers(ctx,g,-1.294,blockY,-5.535+s*1.178,9,0,1.093)
 level(g,267,()=>{
    slab(g,-1.319,blockY+.018,-5.582,15.078,.709,.688,zinc,k.metal)
    slab(g,6.192,blockY+.016,-5.081,.735,.681,1.701,zinc,k.metal)
 })
 M(g,()=>row(16,.941,u=>bead(g,u-1.319,blockY+.707,-5.582,.094,.042,.714,alum,k.metal)))
 roofHatch(g,18.67,blockY,-9.032,3.49,3.072,1.299,tan,ash,-Q)
}
function seminars(ctx,g){
 ring(g,east,(w,i)=>{
   parapet(g,w,highY,.638,sand,{cap:putty})
   switch(i){
    case 0:{
       // Only the fifth-floor seminar looks over the south portico.
       panel(g,0,blockY-.08,0,w,highY-blockY+.081,buff)
       board(g,5.823,.008,0,4.619,highY-.01,buff,{step:1.866,width:18})
       foot(g,4.602,5.821)
       slits(g,-1.789,17.311,.041,9.979,1.947,3,buff,{ratio:.682})
       drip(g,0,19.276,.163,w,.628)
       break
    }
    case 2:{
       panel(g,0,0,0,w,highY,brown,k.brick)
       foot(g,w)
       for(let j=0;j<5;j++){
          const y=base+j*3.78
          slits(g,0,y+.946,.039,w-.371,2.423,4,brown,{window:0x587782,ratio:.684})
          if(j<4)drip(g,0,y+3.271,.227,w,.544,clay)
       }
       drip(g,0,19.093,.232,w+.069,.821)
       break
    }
    case 4:{
       board(g,0,blockY-.047,0,w,highY-blockY+.05,sand,{step:1.581,width:3.171})
       board(g,-5.874,0,.006,4.628,blockY-.037,buff,{step:1.886,width:11.1})
       foot(g,4.628,-5.874)
       slits(g,.983,17.29,.048,11.672,2.07,4,sand,{ratio:.616})
       drip(g,0,19.298,.134,w,.618)
       break
    }
    case 5:{
       // Narrow slits along the west return admit borrowed light to the stair.
       board(g,0,.01,0,w,highY-.01,sand,{step:1.871,width:3.23})
       foot(g,w)
       const a=2.853
       for(let j=0;j<4;j++){
          const y=base+j*3.78+.369
          panel(g,a,y-.096,.034,1.381,1.423,casework)
          panel(g,a,y+1.872,.034,1.381,.747,casework)
          panel(g,a,y,.051,1.251,1.236,0xa96351,k.glass)
          panel(g,a,y+1.972,.051,1.251,.563,j===3?0xdc8337:0xa32f24,k.glass)
          M(g,()=>{
             for(const d of [0,1.941])bead(g,a,y-.078+d,.111,1.367,.089,.209,putty)
             g.quad([a-.621,y+.972,.068],[a+.624,y+.218,.068],
               [a+.624,y+.049,.068],[a-.621,y+.795,.068],0x98241d,k.metal)
             skin(g,a,y+1.173,.074,1.204,.055,pearl,k.glow)
          })
       }
       ribbon(g,.087,17.206,.025,w-2.317,1.969,6,{casework,division:.668})
       break
    }
    default:{
       corner(g,w,0,highY)
       drip(g,0,19.093,.237,w+.117,.821)
    }
   }
 })
 roof(g,east,highY+.023,0x8d887e)
 roofHatch(g,22.132,highY,3.989,5.035,4.827,1.833,sand,ash,PI)
 condensers(ctx,g,19.057,highY,4.879,2,Q,.842)
 M(g,()=>{
    row(3,1.687,u=>g.cyl(13.778+u,highY-.037,1.411,.136,.133,.976,steel,8,k.metal))
    row(3,1.687,u=>g.cyl(13.778+u,highY+.937,1.411,.318,.191,.184,alum,8,k.metal))
 })
}
function vestibule(ctx,g){
 // The outer edge of the reading room is chamfered. Its three bands of
 // dark aluminium casements project over the recessed, fully glazed lobby.
 ring(g,porch,(w,i)=>{
   if(i===3)return
   parapet(g,w,blockY+.008,.593,i===0||i===2?sand:brown,{cap:putty})
   if(i===0){
     panel(g,0,mid,0,w,blockY-mid,brown,k.brick)
     for(let j=1;j<4;j++){
       const y=base+3.78*j+1.057
       const lo=j===1?mid:y-1.732
       drip(g,0,lo,.157,w+.052,y-lo,sand)
       const total=w-.362,p=total/3
       row(3,p,u=>{
          // One dark narrow opening sash at the left of every larger pane.
          ribbon(g,u+p*.162,y,.024,p*.676-.043,2.046,1,{casework,division:0,glass:0x617883})
          ribbon(g,u-p*.343,y,.027,p*.318,2.046,1,{casework,division:.801,glass:0x445762,opening:.139})
       })
       if(j===3)drip(g,0,y+2.019,.233,w+.214,blockY-y-2.019,buff)
     }
     for(const s of BOTH)post(g,s*(w*.5-.086),mid,.086,.223,blockY-mid,.236,brown,k.brick)
   }else if(i===2)board(g,0,mid,0,w,blockY-mid+.01,sand,{step:1.922,width:3.5})
   else if(i===1){
     corner(g,w,mid,blockY-mid)
     M(g,()=>{
       glyphs(g,'第四教室楼',.021,6.314,.019,.547,2.618,0x59301a,true)
       glyphs(g,'第四教室楼',0,6.353,.056,.535,2.607,0xffdf96,true)
     })
   }else corner(g,w)
 })
 roof(g,porch,blockY+.01,0x908981)
 // Soffit seen between the hinged doors and the brick pier.
 g.cap([porch],mid-.011,apron,k.stone)
 slab(g,12.408,.01,11.482,4.122,mid-.015,3.431,brown,k.brick)
 board(g,12.668,0,13.231,3.311,mid,brown,{kind:k.brick,width:4,step:5,fade:0})
 const x=17.383,z=12.603
 panel(g,x,.03,z-.083,5.897,mid,night,k.metal)
 door(g,x,base,z,3.367,2.59,{trim:0xa99780,glass:0x48676e,sash:0x80557d})
 for(const s of BOTH){
   ribbon(g,x+s*2.294,base,z,1.281,2.627,1,{casework,division:0,glass:0x485d62})
   post(g,x+s*1.714,base,z+.102,.133,3.714,.194,alum,k.metal)
 }
 ribbon(g,x,base+2.594,z,5.897,1.114,4,{casework,division:0,glass:0x384c53})
 // A narrow folded head and two pale jambs outline the recessed glazing.
 // The warm projecting lip follows the chamfer of the overhanging room.
 bead(g,x,base+2.563,z+.107,5.864,.142,.229,alum,k.metal)
 for(const s of BOTH)post(g,x+s*2.876,base,z+.105,.156,3.705,.215,alum,k.metal)
 ring(g,porch,(w,i)=>{
   if(i===3)return
   bead(g,0,mid-.068,.019,w+.074,.152,.287,limestone)
   M(g,()=>bead(g,0,mid-.029,.171,w+.036,.051,.063,0xad835f,k.metal))
 })
 post(g,20.624,base,12.086,.659,mid-base,.643,clay,k.brick)
 port(g,[20.624,12.31],[20.624,9.414],w=>{
    ribbon(g,0,base,0,w,mid-base,2,{casework,division:.701,glass:0x405a61})
 })
 row(3,1.993,u=>downlight(ctx,g,u+x,mid-.015,z+.39,.237,.182))
 label(g,'第四教室楼',12.593,2.584,13.288,1.921,1.047)
 slab(g,15.519,.04,11.716,11.648,base-.046,4.586,0xaa9682)
 top(g,17.473,base+.009,13.161,5.34,1.062,0x544946)
 // Each tread wraps the corner in one piece. Two separate straight
 // flights left a triangular hole where the longer lower steps met.
 const run=.423,left=11.867,rear=9.416
 for(let j=0;j<3;j++){
    const a=21.343+j*run,b=14.009+j*run,h=base-j*(base-.157)/3
    const X=a+run,Z=b+run
    const p=[[left,b],[left,Z],[X,Z],[X,rear],[a,rear],[a,b]]
    g.extrude([p],.033,h-.033,toe,k.stone,limestone,k.stone)
    M(g,()=>{
      for(const [u,v] of [[p[1],p[2]],[p[2],p[3]]])port(g,u,v,w=>{
         bead(g,0,h-.053,.007,w+.016,.051,.057,limestone)
      })
      // A fine diagonal joint meets the straight joints in both runs.
      g.quad([a-.012,h+.006,b],[a+.012,h+.006,b],[X,h+.006,Z-.012],[X-.012,h+.006,Z],apron,k.stone)
      row(5,1.579,u=>top(g,u+16.605,h+.006,b+run/2,.019,run,apron))
      row(2,1.524,v=>top(g,a+run/2,h+.006,v+11.713,run,.019,apron))
    })
 }
 // Shallow west-side ramp and raised edge strips.
 for(const s of BOTH){
   const q=13.097+.861*s
   g.quad([4.493,.1,q],[10.336,.1,q],[10.336,base,q],[4.493,.143,q],toe,k.stone)
   rails(g,4.493,.136,q,10.336,base,q,4,alum,.856,.031,1)
 }
 g.quad([4.493,.148,12.224],[4.493,.148,13.964],[10.336,base,13.964],[10.336,base,12.224],apron,k.stone)
 gutter(g,16.891,15.624,10.513,0,.182)
}
function fireStair(g){
 // Landings alternate sides of the west door, as in the architect's plans.
 const x=-28.816,z=-4.47
 g.frame(x,z,0,()=>{
   for(let j=0;j<4;j++){
      const y=base+3.78*j
      box(g,.647,y-.36,0,4.341,.36,2.918,putty,k.stone)
      if(j>0){
         for(const s of BOTH)rails(g,1.13,y,s*1.453,2.777,y,s*1.453,2,steel,1.097,.055,2)
         if(j!==1)rails(g,-1.481,y,-1.386,-1.481,y,1.386,3,steel,1.124,.059,2)
      }
      for(const s of BOTH){
         const high=s===1?j%2===0:j%2===1
         if(j===3&&high)continue
         if(j===0&&!high)continue
         const v=1.459*s,V=6.023*s,H=y+(high?1:-1)*1.89
         if(high){
            box(g,0,H-.314,6.843*s,2.979,.318,1.727,putty)
            rails(g,-1.448,H,7.646*s,1.452,H,7.646*s,3,steel,1.08,.058,2)
         }
         const offset=high?-.73:.73
         for(const p of BOTH){
            const u=offset+p*.693
            g.quad([u,y-.476,v],[u,H-.476,V],[u,H,V],[u,y,v],tan,k.stone)
            M(g,()=>g.beam([u,y-.443,v],[u,H-.443,V],.116,putty,4,k.stone))
            rails(g,u,y,v,u,H,V,4,steel,1.10,.051,3)
            if(high)rails(g,p*1.423,H,V,p*1.423,H,7.646*s,2,steel,1.10,.05,2)
         }
         g.quad([offset-.696,y-.042,v],[offset+.696,y-.042,v],[offset+.696,H-.042,V],[offset-.696,H-.042,V],apron,k.stone)
         L(g,()=>row(11,1/11,t=>{
            const u=t+.5,v0=v+(V-v)*u,Y=y+(H-y)*u+.104
            slab(g,offset,Y-.317,v0,1.396,.318,.436,putty)
            bead(g,offset,Y-.06,v0,1.426,.061,.445,limestone)
         }))
      }
   }
   for(const s of BOTH)for(const p of BOTH){
      const y=s===1?10.131:6.36
      post(g,p*1.213,.01,7.463*s,.328,y,.326,tan)
   }
   for(const s of BOTH)post(g,-1.27,0,s*1.229,.376,11.925,.376,buff)
   g.frame(-1.493,0,Q,()=>steps(g,0,0,2.713,base,3,.431,.01,.137,putty))
 })
}
export function fourth(ctx){
 const g=shop(ctx,423)
 westerly(ctx,g)
 seminars(ctx,g)
 vestibule(ctx,g)
 fireStair(g)
 g.emit()
}



