// Mong Man Wai Concert Hall. The west projection is the auditorium box.
// The south front bows in towards its centre, leaving a single long piazza.
import {
  workshop,ribbon,area,port,ring,M,L,k,Q,BOTH,row,top,slab,box,post,skin,bead,roof,
  parapet,coping,steps,red,russet,rust,terra,coal,steel,deck,clay,courses,ceramic,
  panelet,join,mix3,opening,door,downlight,glyphs,list,level
} from './artsKit.js'

const x0=2.466,half=16.89,pitch=1.904,slot=1.342,eave=17.561,high=15.365,low=5.892,head=5.264
const south=u=>[x0+u,17.118+1.067*(u/half)**2]

function wedge(g,id){
  // The slot is 2 m deep vertically. It pulls 90 cm back behind the
  // otherwise flat tile line. One long crease reaches down to the lintel.
  const h=high-2.066,t=.699
  const a=[-t,high,0],b=[t,high,0],c=[0,h,-.914],d=[t,low,0]
  const e=[-t,low,0],f=[.079,low,0]
  panelet(g,[c,b,a],id?0x4c7485:0x3e5765,id===1)
  ceramic(g,[e,f,c,a],id?0xd57b52:0xcc704e,.331)
  ceramic(g,[c,f,d,b],terra,.331)
  M(g,()=>{
    join(g,c,f,rust,.023,.009)
    join(g,mix3(a,c,.456),mix3(b,c,.456),coal,.045)
    join(g,c,mix3(a,b,.5),coal,.036)
  })
  L(g,()=>join(g,mix3(a,c,.511),mix3(b,c,.511),steel,.022))
}

function face(ctx,g,t){
  const points=[south(-half),...list(16,i=>south((i-7.5)*pitch)),south(half)]
  for(let i=0;i+1<points.length;i++){
    port(g,points[i],points[i+1],w=>{
      if(i===0||i===16){
        clay(g,0,0,0,w,eave,i?red:terra,.331,1.153)
        if(i===0){
          glyphs(g,'蒙民伟音乐厅',.361,9.873,.085,1.029,5.613,goldFace,true)
          M(g,()=>glyphs(g,'蒙民伟音乐厅',.399,9.823,.031,1.042,5.605,0x77462e,true))
          t.pot(g,.113,1.037,Q,deck,1.107)
        }
      }else{
        const id=i%4,lit=+(i%3!==0)
        const width=(w-1.398)*.5
        for(const s of BOTH)clay(g,s*(.699+width*.5),low,0,width,high-low,terra,.331)
        ctx.series.put('519:flute'+lit,b=>wedge(b,lit),g,0,0,0)
        clay(g,0,high,0,w,eave-high,terra,.331)
        clay(g,0,head,0,w,low-head,red,.331)
        if(!id)clay(g,0,0,0,w,head,red,.331)
        else{
          const dx=(w-slot)*.5
          for(const s of BOTH)clay(g,s*(slot+dx)*.5,0,0,dx,head,red,.331)
          skin(g,0,0,0,slot,deck+.029,russet,k.wall)
          opening(g,0,deck+.026,0,slot,head-deck-.026,.721,terra)
          door(g,0,deck+.045,-.684,slot,head-deck-.11,{n:1,trim:coal,
            glass:0x3d525e,sash:0x875634,light:id!==1})
          if(id===2){
            downlight(ctx,g,0,head-.037,-.369,.144,.113)
            M(g,()=>top(g,0,deck+.028,.249,5.203,.729,0x6c5145,k.wood))
          }
        }
      }
      parapet(g,w,eave,.391,terra,{cap:0xd2a184,over:.022})
    })
  }
  return points
}
const goldFace=0xf8d084
function sides(ctx,g,t,points){
  const ringPlan=[...points,[19.35,-18.218],[-14.133,-18.207],[-14.205,-7.592],
    [-19.354,-7.572],[-19.344,10.735],[-14.451,10.742]]
  roof(g,ringPlan,eave-.014,0xb2a491)
  const northY=.009
  ring(g,[points.at(-1),...ringPlan.slice(points.length),points[0]],(w,j)=>{
    if(j===0){
      // A service door on the east wall is visible below the history
      // museum. The remainder is a party wall, with only its head exposed.
      skin(g,0,0,0,w,eave,red,k.wall)
      courses(g,-w*.201,0,0,w*.598,eave,red)
      ribbon(g,-6.956,6.113,.051,1.035,8.877,1,{rows:3,opening:0})
      door(g,-9.012,deck,.054,2.379,2.816,{trim:coal,sash:0x874e40})
      box(g,-9.012,deck+2.81,.517,2.946,.166,1.078,0x75655e,k.metal)
      downlight(ctx,g,-9.012,deck+2.796,.713,.196,.115)
    }else if(j===1){
      clay(g,0,.025,0,w,eave,russet)
      ribbon(g,5.287,2.307,.067,6.089,2.256,3,{glass:0x56696e})
      door(g,-4.231,.467,.048,2.439,2.917,{sash:0x7a4a3a,trim:coal})
      steps(g,-4.231,.158,3.376,.477,2,.351,.839,.144)
      box(g,-4.231,3.389,.879,3.599,.259,1.816,terra,k.wall)
      downlight(ctx,g,-4.231,3.387,1.098,.347)
      for(const s of BOTH){
        ribbon(g,s*13.686,2.291,.064,1.056,10.788,1,{rows:3,opening:0})
        M(g,()=>post(g,s*14.349,.114,.156,.099,16.003,.238,0x91604b,k.metal))
      }
    }else if(j===4){
      clay(g,0,.017,0,w,eave,red)
      // Two sparse groups of dark ventilation slots in the otherwise
      // blind wall on the avenue. The roof continues up here.
      M(g,()=>row(2,5.127,u=>{
        skin(g,u,.643,.071,2.776,.471,coal,k.metal)
        row(5,.081,v=>skin(g,u,.872+v,.109,2.776,.034,rust,k.metal))
      }))
    }else{
      clay(g,0,.032,0,w,eave,terra)
      if(j===6){
        ribbon(g,1.526,2.247,.054,.804,10.629,1,{rows:3,opening:0})
        ribbon(g,-2.721,.439,.051,1.177,2.296,1,{opening:0})
        bead(g,-2.693,2.863,.46,1.472,.092,.929,coal,k.metal)
      }
      if(j===2){
        door(g,-.42,.261,.077,2.367,2.809,{sash:0x804b37,trim:coal})
        steps(g,-.42,.124,2.896,.276,1,.361,.553,.136)
        downlight(ctx,g,-.42,3.141,.386,.245,.119)
        bead(g,-.42,3.178,.373,2.887,.148,.882,coal,k.metal)
      }
    }
    bead(g,0,northY,.057,w,.483,.157,0x966048,k.stone)
    parapet(g,w,eave,.388,red,{cap:0xd4ac8a})
  },false)
}
function lid(g){
  // No false eaves across the projecting west end of the hall.
  const ends=area(-2.379,1.586,33.842,18.064),y=20.577
  ring(g,ends,w=>{
    clay(g,0,eave-.017,0,w,y-eave+.017,red,.344,2.13)
    M(g,()=>bead(g,0,eave+.057,.035,w,.141,.223,rust,k.metal))
  })
  roof(g,ends,y,0xaaa091)
  coping(g,ends,y-.018,.428,red,{cap:0xdcb99b,d:.248})
  level(g,267,()=>{
    for(const s of BOTH){
      bead(g,-2.339,y+.011,1.586+s*8.197,32.091,.049,.221,0x938976,k.roof)
      slab(g,-2.379+16.107*s,y+.017,1.586,.201,.052,16.638,0x958775,k.metal)
      row(4,8.544,u=>{
        const x=u-2.359,z=1.586+8.283*s
        slab(g,x,y+.011,z,.397,.142,.421,0x6d6b64,k.metal)
        top(g,x,y+.156,z,.311,.306,coal,k.metal)
      })
    }
  })
  for(const s of BOTH){
    const z=1.629+10.162*s
    level(g,146,()=>{
      slab(g,.26,eave-.011,z,21.543,.068,.379,0x968a78,k.roof)
      row(4,6.395,u=>slab(g,.183+u,eave-.017,z,.47,.218,.471,0x897e6c,k.metal))
    })
  }
}
export function music(ctx,t){
  const g=workshop(ctx,519)
  const front=face(ctx,g,t)
  sides(ctx,g,t,front)
  lid(g)
  g.emit()
}
