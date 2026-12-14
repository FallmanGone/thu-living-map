// The old welding laboratory, 1955. A high workroom under two floors
// of offices and classrooms. The brick box has a flat bituminous roof.
import {
  workshop,k,BOTH,sin,cos,row,round,abs,max,tint,L,M,N,level,skin,top,slab,bead,post,
  box,rect,face,reveal,ring,roof,steps,rails,opening,downlight,coping,orb,steel,ash,
  brass,bronze,coal,slate,ivory,zinc,buildings
} from './artsKit.js'
import {flecks,casement,joinery,plenum,band,pane,trim} from './schoolCraft.js'
import {gutter} from './civilGarden.js'

const brick=0x9e5342,dark=0x7f4538,glaze=0xb6674a,stone=0xbea88c,plinth=0x95887a
const timber=0x553a34,flashing=0x776d63,dust=0xa78f77
const rise=13.287,gap=3.638,threshold=.719
export const front=-gap*2
const bays=[[1.517,2.564,2.892],[5.776,2.057,2.699],[9.878,2.057,2.698]]

// Daylight comes through a large transom, with two opening lights below.
// The deep burgundy curtains and plastered reveals are visible in 2014
// photographs of the meeting room. The lower lab has an extra mullion.
function sash(g,large,open){
  const [,w,h]=bays[large?0:1],d=.278,z=-d,head=large?.729:.705
  const c=large?0x6a4937:timber
  const casing=(x,y,u,v,b,r=c)=>skin(g,x,y,z+b,u,v,r,k.wood)
  const wood=0x785142
  level(g,267,()=>{
    casing(0,0,w,.094,.068)
    casing(0,h-.091,w,.091,.067)
    for(const s of BOTH)casing(s*(w-.094)*.5,0,.094,h,.066)
    casing(0,h*head-.067,w,.124,.089)
    if(large)for(const s of BOTH)casing(s*w/6,0,.088,h,.081)
    else casing(0,0,.111,h*head,.09)
  })
  M(g,()=>{
    const top=h*head
    for(const s of BOTH){
      casing(s*(w*.5-.094),.084,.024,h-.168,.094,wood)
      post(g,s*(w*.5+.063),.016,.012,.053,h,.054,glaze,k.brick)
    }
    bead(g,0,top-.065,z+.061,w-.089,.116,.098,timber,k.wood)
    if(large)bead(g,0,top*.49,z+.074,w-.089,.081,.074,timber,k.wood)
    else post(g,0,.081,z+.054,.107,top-.108,.083,c,k.wood)
    bead(g,0,-.12,-.015,w+.286,.14,.539,stone)
    bead(g,0,h-.012,.026,w+.352,.172,.131,large?dust:0xb47152,large?k.stone:k.brick)
    skin(g,0,h+.137,.098,w+.401,.035,0xd1946d,k.brick)
  })
  L(g,()=>{
    bead(g,0,-.076,.241,w+.329,.063,.091,tint(stone,1.117))
    for(const s of BOTH){
      casing(s*(w*.5-.112),.073,.032,h-.151,.102,0x87604a)
      post(g,s*w*.417,-.222,.071,.153,.11,.194,dust,k.stone)
      if(!large&&!open){
        const b=s<0?.144:.227,x=s*(w*.5-.097-b*.5)
        skin(g,x,.093,z+.021,b,h-.197,0x663c3e,k.wood)
        skin(g,x+s*.031,.096,z+.025,.051,h-.219,0x824641,k.wood)
      }
    }
    if(!large)casing(0,h*head+.028,.029,h*(1-head)-.117,.095,wood)
    row(11,(w+.331)/11,u=>skin(g,u,h,.094,.026,.148,0x8b6956,k.brick))
  })
  N(g,()=>{
    const y=h*head*.483
    if(!large)for(const s of BOTH)post(g,s*.071,y,z+.108,.024,.187,.049,bronze,k.metal)
    if(large)row(7,(w-.086)/8,u=>post(g,u,.027,-.041,.026,h-.051,.026,steel,k.metal))
  })
  if(open)casement(g,[0,0,w,h,{t:.105,wood:timber,bars:1,high:head}],open,.637,0)
}
function footing(g,x,w){
  if(w<.009)return
  slab(g,x,.019,-.016,w,.726,.286,plinth,k.stone)
  bead(g,x,.749,.046,w,.118,.247,stone,k.stone)
  M(g,()=>{
    bead(g,x,.131,.119,w,.192,.121,0x877968,k.stone)
    const n=max(1,round(w/1.08))
    row(n-1,w/n,u=>skin(g,x+u,.217,.132,.021,.517,0x655b54,k.stone))
  })
  N(g,()=>{
    row(2,.212,y=>skin(g,x,.439+y,.136,w,.022,0x766c60,k.stone))
    const n=max(1,round(w/.587))
    row(n-1,w/n,u=>skin(g,x+u,.443,.139,.017,.214,0x73675c,k.stone))
  })
}
function gutterPipe(g){
  level(g,267,()=>{
    post(g,0,.657,.162,.144,12.385,.144,0x807871,k.metal)
    slab(g,0,12.762,.189,.397,.541,.433,flashing,k.metal)
  })
  M(g,()=>{
    for(const s of BOTH)skin(g,.06*s,.738,.237,.023,11.99,s<0?0xb0a798:steel,k.metal)
    row(6,2.151,v=>slab(g,0,6.842+v,.179,.223,.083,.213,coal,k.metal))
    g.beam([0,.696,.158],[0,.406,.553],.105,slate,7,k.metal)
    slab(g,0,13.157,.201,.443,.092,.471,dust,k.stone)
    slab(g,0,.117,.739,.662,.078,.907,plinth)
    top(g,0,.206,.738,.391,.641,steel,k.metal)
  })
  N(g,()=>row(6,.088,v=>top(g,0,.213,.748+v,.371,.02,zinc,k.metal)))
}
function trimWall(ctx,g,w,doors,long){
  let edge=-w/2
  for(const [x,width] of doors){
    const lo=x-width*.5,hi=x+width*.5
    footing(g,(lo+edge)*.5,lo-edge)
    edge=hi
  }
  footing(g,(edge+w*.5)*.5,w*.5-edge)
  const cornice=[[12.812,.01],[12.954,.033,dark],[12.959,.096,brick],[13.084,.096,glaze],
    [13.137,.248,stone],[13.22,.271,0xe0c7a3],[13.253,.066,0xb1a08a]]
  band(g,0,0,w+.094,cornice)
  M(g,()=>{
    for(const h of [4.809,8.906]){
      bead(g,0,h,.03,w+.099,.092,.139,glaze,k.brick)
      skin(g,0,h-.036,.047,w+.069,.042,dark,k.brick)
    }
    for(const s of BOTH){
      const u=s*(w*.5-.398)
      post(g,u,.833,.03,.696,12.112,.114,brick,k.brick)
      flecks(g,u,.887,.089,.688,12.067,brick,[],.092)
      bead(g,u,12.881,.063,.809,.109,.153,glaze,k.brick)
    }
  })
  if(long)for(const n of [-12,-7,-3,4,9,12]){
    ctx.series.put('66:drain',gutterPipe,g,(n+.5)*gap,0,0)
  }
}
function screen(g,x,w,y,h){
  // Perforated iron laboratory vent under the first-floor sills.
  M(g,()=>{
    skin(g,x,y,.143,w,h,0x413b3b,k.metal)
    row(4,h/4,v=>bead(g,x,y+h*.5+v,.154,w,.029,.063,slate,k.metal))
  })
  N(g,()=>row(6,w/6,u=>skin(g,x+u,y,.196,.014,h,steel,k.metal)))
}
function sillBox(g){
  L(g,()=>{
    slab(g,0,0,-.047,.821,.236,.286,0x995140,k.stone)
    bead(g,0,.176,-.053,.873,.061,.316,0xc58258)
    top(g,0,.246,-.065,.737,.22,0x514438,k.bark)
    for(let j=0;j<14;j++){
      const q=j*.725,u=.322*cos(q),r=.29+.061*sin(q*2)
      g.beam([u*.74,.223,-.082],[u,r+.191,-.064+.142*sin(q)],.049,0x577133,4,k.leaf)
      orb(g,u,r+.162,-.064+.142*sin(q),.093,j%3?0x65772e:0x385129,k.leaf,5)
    }
  })
}
function stack(ctx,g,w,columns,doors,long){
  const holes=[],glass=[0x526572,0x456167,0x62747a,0x48555e,0x556166,0x496369]
  row(columns,gap,(x,j)=>{
    for(const [l,[y,a,h]] of bays.entries()){
      if(!l&&doors.some(([u,b])=>abs(x-u)<(a+b)*.5+.021))continue
      const r=rect(x,y,a,h)
      holes.push(r)
      reveal(g,r,0,.279,0x9d694f,k.brick)
      const open=l>0&&(g.rand()<.104||long&&(l===1&&j===13||l===2&&j===18))?(g.rand()>.473?1:-1):0
      const kind=open>0?'left':open?'right':l===0?'lab':'office'
      const c=glass[(j+round(g.rand()*11)+l)%glass.length]
      const lit=g.rand()<(l===0?.157:l===1?.396:.351)
      skin(g,x,y,-.278,a,h,c,lit?k.glass:k.dark)
      ctx.series.put('66:'+kind,b=>sash(b,l===0,open),g,x,y,0)
      if(l&&!open&&(j+6*l+(long?0:4))%9===0)
        ctx.series.put('66:plants',sillBox,g,x+.374,y+.025,.08)
      if(l&&!open&&(j+7*l)%5===0)M(g,()=>{
        const direction=(j+l)%2?1:-1,u=x+direction*.54
        skin(g,u,y+.106,-.233,.823,h*.705-.166,0x714348,k.wood)
        row(5,.149,v=>skin(g,u+v,y+.126,-.227,.056,h*.705-.189,0x633e40,k.wood))
      })
      if(!l&&(j%4===1||j%7===3))screen(g,x,1.111,.356,.341)
    }
  })
  for(const [u,b,y,h] of doors){
    holes.push(rect(u,y,b,h))
    opening(g,u,y,0,b,h,.442,brick)
  }
  face(g,rect(0,.016,w,rise-.012),holes,0,brick,k.brick)
  flecks(g,0,.833,.002,w,rise-.852,brick,holes,.073)
  trimWall(ctx,g,w,doors,long)
}

function entry(ctx,g,t){
  const y=threshold
  // The name is cut into a dark plaque inside the doorway. Neither the
  // door itself nor the sign is stretched across the brickwork.
  joinery(g,-.437,y,-.393,2.834,3.387,0x663a30,0,2)
  slab(g,1.443,y,-.343,.995,3.393,.176,0x8d493b,k.brick)
  slab(g,1.326,y+.446,-.226,.729,1.838,.146,0x383138,k.stone)
  row(3,.508,(v,j)=>g.sign('焊接馆'[j],1.331,y+1.363-v,-.146,.456,.443,0xd6b170))
  for(const s of BOTH){
    post(g,s*1.889,y,-.05,.183,3.462,.82,timber,k.wood)
    post(g,s*2.119,.166,.084,.431,4.098,.503,stone,k.stone)
    bead(g,s*2.123,4.073,.18,.522,.136,.44,0xd4c3ae)
    t.bowl(g,3.139*s,1.336,s<0?'daisy':'violet',1.41,.169)
    downlight(ctx,g,1.411*s,4.181,1.337,.381,.119)
    rails(g,s*2.316,y,1.817,s*2.316,.249,3.277,2,steel,.826,.04,1)
    rails(g,s*2.316,y,.193,s*2.316,y,1.817,1,steel,.826,.04,1)
    M(g,()=>{
      row(9,.395,v=>skin(g,s*2.119,2.161+v,.34,.414,.019,0x8d7a6e,k.stone))
      skin(g,s*1.918,1.122,.37,.131,.846,brass,k.metal)
      g.beam([s*2.206,3.076,.229],[s*2.206,4.251,1.775],.072,steel,6,k.metal)
    })
  }
  box(g,0,4.179,.837,5.296,.245,2.269,stone,k.stone)
  slab(g,0,4.411,.851,5.415,.104,2.359,0x806b56,k.metal)
  top(g,0,4.524,.847,5.208,2.005,0x796f67,k.roof)
  steps(g,0,-.546,4.797,y,4,.372,2.355,.149,0xb7a996)
  M(g,()=>{
    bead(g,0,4.192,1.969,5.317,.058,.114,ivory)
    top(g,-.392,y+.029,.544,2.879,1.283,0x64413a,k.wood)
    row(19,.135,u=>top(g,-.392+u,y+.037,.541,.032,1.172,0x8f6250,k.wood))
    for(const x of [-1.212,1.26])slab(g,x,4.457,.314,.066,.081,1.063,0xb0a89d,k.metal)
  })
  gutter(g,-.117,3.716,7,0,.191)
}

function labDoor(ctx,g,w,y,h){
  const r=w*.5
  for(const s of BOTH){
    const x=s*r*.5
    slab(g,x,y,-.349,r-.019,h,.181,0x70513e,k.wood)
    pane(g,x,y+h*.446,-.232,r-.218,h*.49,{wood:timber,bars:2,high:.656,t:.064,dim:.87})
    M(g,()=>{
      trim(g,x,y+.123,-.252,r-.216,h*.446-.209,.105,timber,.083,k.wood)
      row(9,(r-.379)/9,u=>skin(g,x+u,y+.217,-.243,.022,h*.446-.409,timber,k.wood))
      post(g,s*.108,y+.843,-.141,.053,.46,.047,brass,k.metal)
      for(const v of [.662,2.885])bead(g,s*(r-.207),y+v,-.166,.434,.123,.091,coal,k.metal)
    })
  }
  box(g,0,y+h+.099,.599,w+.627,.167,1.657,0x84776b,k.metal)
  slab(g,0,.112,.302,w+.159,y-.112,1.702,ash)
  downlight(ctx,g,0,y+h+.059,1.062,.452,.167)
  for(const s of BOTH)M(g,()=>{
    g.beam([s*(r+.207),y+h-.647,.02],[s*(r+.207),y+h+.132,1.042],.064,steel,5,k.metal)
  })
}
function east(ctx,g,t,w){
  const openings=[[-front,3.891,threshold,3.416]]
  stack(ctx,g,w,27,openings,true)
  g.frame(-front,0,0,()=>entry(ctx,g,t))
  // A modest moulded portal marks the main stair, within the original
  // wall line. Slightly deeper brick jambs bracket the central windows.
  for(const s of BOTH){
    const u=-front+s*gap*1.5
    post(g,u,.886,.064,.493,12.177,.241,brick,k.brick)
    M(g,()=>{
      flecks(g,u,.916,.185,.489,12.032,brick,[],.156)
      bead(g,u,12.731,.121,.721,.11,.279,0xb8755e,k.brick)
    })
  }
}
function west(ctx,g,w){
  const openings=[[-gap*7,2.937,.252,3.921],[gap*8,2.963,.254,3.919]]
  stack(ctx,g,w,27,openings,true)
  for(const [x,b,y,h] of openings)g.frame(x,0,0,()=>labDoor(ctx,g,b,y,h))
  M(g,()=>{
    for(const [slot,y] of [[-11,5.021],[-10,5.035],[-5,9.128],[2,5.011],[10,5.018],[11,9.106]]){
      const x=gap*slot
      plenum(g,x,y,.337,1.105,.59)
      for(const s of BOTH)slab(g,x+s*.409,y-.042,.241,.064,.054,.512,steel,k.metal)
    }
    for(const u of [-10.5,4.5,11.5]){
      const x=gap*u
      post(g,x,.928,.157,.047,8.32,.072,ash,k.metal)
    }
  })
}
function end(ctx,g,w,north){
  if(north){
    const openings=[[0,2.967,.254,3.911]]
    stack(ctx,g,w,5,openings,false)
    labDoor(ctx,g,...openings[0].slice(1))
  }else stack(ctx,g,w,5,[],false)
}

function roofDetails(ctx,g,plan){
  roof(g,plan,rise-.018,0x686865)
  coping(g,plan,rise-.044,.471,brick,{cap:0xbbb09d,d:.326,joint:1.686})
  // A small bright cluster near the short north edge and a single
  // dark patch farther down are the clearest features on the orthophoto.
  slab(g,2.514,rise-.05,-43.761,6.078,.283,6.359,0x88847d,k.roof)
  for(const [x,z,w,d] of [[1.493,-43.762,2.772,4.633],[4.137,-43.818,1.797,4.575]]){
    slab(g,x,rise+.231,z,w,.919,d,0xb0ada3,k.metal)
    for(const s of BOTH){
      const u=x,v=z+1.15*s
      g.cyl(u,rise+1.127,v,.68,.678,.184,0x484c4d,12,k.metal)
      M(g,()=>{
        g.cyl(u,rise+1.319,v,.189,.192,.07,0x979891,8,k.metal)
        row(7,.141,m=>bead(g,u+m,rise+1.333,v,.038,.022,.928,ash,k.metal))
      })
    }
    M(g,()=>row(11,d/11,t=>post(g,x+w*.5+.029,rise+.329,t+z,.044,.729,.084,steel,k.metal)))
  }
  slab(g,-5.041,rise-.041,-13.185,2.476,.411,3.118,0x6b5b54,k.metal)
  slab(g,-5.041,rise+.369,-13.185,2.599,.078,3.21,coal,k.metal)
  level(g,267,()=>{
    for(const s of BOTH)slab(g,7.995*s,rise-.017,0,.441,.093,98.438,0x5e5854,k.roof)
    const pitch=98.161/44
    level(g,146,()=>{
      row(43,pitch,z=>top(g,0,rise+.013,z,17.49,.052,0x565755,k.roof))
      row(4,3.855,x=>top(g,x,rise+.009,.037,.04,98.618,0x797874,k.roof))
    })
    const ducts=[[-5.321,-42.475,11.23,.616],[-5.345,-27.98,.524,29.721]]
    for(const [x,z,w,d] of ducts)slab(g,w>.9?x+5:x,rise+.027,z,w,.241,d,0x84786c,k.metal)
    for(const [x,z,h] of [[4.448,-32.84,.69],[-3.573,-8.713,.793],[-1.427,6.569,.618],[-6.879,26.316,.547],[4.336,33.168,.666]]){
      slab(g,x,rise-.037,z,.821,.132,.814,0x585758,k.roof)
      g.cyl(x,rise+.064,z,.208,.198,h,slate,8,k.metal)
      g.cyl(x,rise+.031+h,z,.334,.245,.11,0x908c81,8,k.metal)
    }
  })
}
export function laboratory(ctx,t){
  const g=workshop(ctx,66)
  const plan=[...buildings[66].rings[0]].reverse()
  ring(g,plan,(w,j)=>{
    if(j===0)west(ctx,g,w)
    if(j===1)end(ctx,g,w,false)
    if(j===2)east(ctx,g,t,w)
    if(j===3)end(ctx,g,w,true)
  })
  roofDetails(ctx,g,plan)
  g.emit()
}
