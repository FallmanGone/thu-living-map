// Rectangular wings, the scenery dock on the service lane, and the
// ticket counter facing south. These share one shell with the radial front.
import {
  PI,Q,BOTH,row,max,round,L,M,k,skin,post,slab,box,bead,area,roof,ring,coping,
  condensers,door,downlight,ribbon,steps,roofHatch,red,terra,peach,russet,rust,gilt,
  coal,oak,frost,brass,steel,grout,tar,clay,frame,ticket,level
} from './artsKit.js'
import {gutter} from './civilGarden.js'

const wing=[[-3.557,38.634],[31.002,38.634],[31.002,26.164],[41.958,26.243],
 [42.443,-38.573],[-3.184,-38.121]]
const eave=16.478

function wingWindows(g,w,i){
  const h=1.568,pad=i===3?3.986:2.448,n=round((w-pad*2)/1.779)
  const W=w-pad*2
  for(const y of [8.341,12.435]){
    if(i===3){
      // The loading bays interrupt the ribbons with blank brick panels.
      for(const u of [-20.17,-3.66,20.83]){
        const width=u<0?11.873:7.934
        ribbon(g,u,y,.069,width,h,round(width/1.473),{glass:0x536970,casework:coal,jambs:2,division:.644})
        M(g,()=>bead(g,u,y-.092,.143,width+.142,.12,.306,peach,k.wall))
      }
    }else{
      ribbon(g,0,y,.063,W,h,n,{glass:0x4f646b,casework:coal,jambs:2,division:.681})
      M(g,()=>{
        bead(g,0,y-.119,.166,W+.189,.154,.364,peach,k.wall)
        bead(g,0,y+h,.191,W+.147,.099,.339,russet,k.wall)
        row(n-1,W/n,(u,j)=>{
          if(j%5===1)post(g,u,y,.206,.414,h,.31,red,k.wall)
        })
      })
    }
  }
}
function service(ctx,g,x,w,t,scale=1){
  g.frame(x,0,0,()=>{
    const h=5.853*scale
    skin(g,0,.209,.061,w+.342,h,coal,k.metal)
    slab(g,0,.139,.137,w,h-.063,.16,0x8d8278,k.metal)
    M(g,()=>{
      const n=round(h/.178)
      row(n-1,h/n,u=>skin(g,0,h*.5+.121+u,.225,w,.032,0x716862,k.metal))
      slab(g,0,h*.538,.271,w-.263,.451,.146,coal,k.metal)
      row(4,(w-.263)/4,u=>skin(g,u,h*.538+.044,.352,(w-.263)/4-.114,.346,0x536573,k.dark))
      skin(g,0,h+.419,.173,w-.071,.077,gilt,k.gold)
    })
    for(const s of BOTH){
      slab(g,s*(w*.5+.191),.128,.252,.327,h+.352,.567,terra,k.wall)
      M(g,()=>slab(g,s*(w*.5+.191),.126,.455,.361,1.006,.28,grout,k.stone))
    }
    box(g,0,h+.469,.821,w+1.154,.198,1.829,steel,k.metal)
    bead(g,0,h+.419,1.718,w+1.255,.326,.182,0x9b7f6d,k.metal)
    for(const s of BOTH){
      const u=s*(w*.5-.387)
      downlight(ctx,g,u,h+.455,1.302,.63)
      M(g,()=>g.beam([u,h+.606,1.549],[u,h+1.256,.017],.043,0x897862,4,k.metal))
      t.stops(g,s*(w*.5+.592),1.163,1,0,1,.148)
    }
    gutter(g,0,2.112,round(w/.638),0,.155)
  })
}
function serviceDoor(ctx,g,x,h=3.41){
  g.frame(x,0,0,()=>{
    door(g,0,.334,.077,2.461,h-.466,{trim:oak,sash:0x89493d})
    frame(g,0,.327,.453,2.813,h-.232,.461,.176,0x9a6749)
    box(g,0,h+.049,.676,3.132,.19,1.497,0x965940,k.metal)
    downlight(ctx,g,0,h+.047,.936,.532,.138)
    steps(g,0,.111,3.041,.329,2,.342,.629,.124)
    M(g,()=>{
      for(const s of BOTH)bead(g,s*1.492,1.889,.062,.336,.476,.111,brass,k.gold)
    })
  })
}
function roofPlant(ctx,g){
  roof(g,wing,eave,0xb4a48f)
  coping(g,wing,eave-.009,.659,russet,{d:.341,cap:0xe1bea2})
  // The rectangular ends flanking the stage have two different heights.
  for(const s of BOTH){
    const w=s===1?17.963:17.834,d=s===1?16.878:18.432
    const z=s*(17.43+d*.5)-.18,y=s===1?18.215:18.671
    const p=area(15.995,z,w,d)
    ring(g,p,(width,i)=>{
      skin(g,0,eave-.072,0,width,y-eave+.072,0xad6148,k.wall)
      M(g,()=>row(max(1,round(width/2.11)),width/max(1,round(width/2.11)),u=>{
        skin(g,u,eave+.083,.012,.063,y-eave-.141,0x93513e,k.wall)
      }))
    })
    roof(g,p,y,0xb0a28e)
    coping(g,p,y-.021,.408,red,{d:.216,cap:0xd7b591})
    level(g,146,()=>{
      for(const v of BOTH)slab(g,16+v*(w*.5-.793),y+.003,z,.332,.136,d-1.595,0x998f80,k.metal)
      for(const v of BOTH)slab(g,16,y+.023,z+v*(d*.5-.714),w-1.309,.13,.323,0xa39784,k.metal)
    })
  }
  // A short spine between the semicircle and stage is visible over the
  // service roof. The wide flashing follows the inset face of the drum.
  for(const s of BOTH){
    g.frame(1.927,s*17.434-.177,s<0?PI:0,()=>{
      clay(g,0,eave-.027,0,10.161,4.843,russet,.394)
      slab(g,0,21.263,0,10.195,.294,.356,0xbc8161,k.wall)
    })
    g.frame(-3.169,s*24.743-.18,-Q,()=>{
      clay(g,0,eave-.028,0,14.617,4.854,red)
      slab(g,0,21.268,0,14.74,.324,.286,0xb37254,k.wall)
    })
  }
  // A pair of fan cabinets and the low ducts at the NE corner.
  roofHatch(g,36.727,eave,-28.055,5.083,10.579,1.226,0xb5a198,tar)
  condensers(ctx,g,31.148,eave,-28.034,5,Q,1.226)
  condensers(ctx,g,37.144,eave,-15.348,3,Q,1.038)
  level(g,267,()=>{
    slab(g,31.086,eave+.065,-9.173,.616,.449,25.312,0x9b968c,k.metal)
    slab(g,32.301,eave,-15.948,9.579,.461,.64,0x938e85,k.metal)
    slab(g,30.272,eave,3.664,2.391,.511,.692,0xaba8a0,k.metal)
    for(const s of BOTH)bead(g,36.71+s*1.987,eave+1.383,-28.13,.117,.128,9.818,0xc2beb0,k.metal)
    for(const x of [35.578,37.749])row(4,2.187,z=>{
      const v=z-28.059
      g.cyl(x,eave+1.369,v,.827,.827,.169,0x534e4e,12,k.metal)
      g.cyl(x,eave+1.513,v,.657,.658,.063,0x76736e,12,k.metal)
      L(g,()=>row(6,.181,u=>bead(g,x+u,eave+1.582,v,.042,.041,.944,0xa9a99d,k.metal)))
    })
  })
}
export function backstage(ctx,g,t){
  ring(g,wing,(w,i)=>{
    if(i===4)return
    if(i===5){
      // Two short returns, the rest of this edge is inside the foyer.
      clay(g,-w*.5+2.875,0,0,5.762,eave,russet)
      clay(g,w*.5-3.864,0,0,7.732,eave,red)
      return
    }
    clay(g,0,.07,0,w,eave-.042,i===1?russet:red)
    slab(g,0,.018,.044,w,.497,.187,0x9d6c52,k.stone)
    M(g,()=>{
      bead(g,0,.47,.102,w,.105,.232,0xd19269,k.stone)
      skin(g,0,eave-.201,.025,w,.147,rust,k.wall)
    })
    if(i===0||i===3)wingWindows(g,w,i)
    if(i===0){
      // Ticket sales is a counter within the south wall (point layer).
      slab(g,5.401,.024,.966,11.284,.182,2.186,0xbaa489)
      ticket(ctx,g,5.401,.213,.225,8.763,'新清华学堂售票处')
      for(const s of BOTH)downlight(ctx,g,5.401+s*2.778,3.693,1.245,.536,.113)
      M(g,()=>row(4,1.572,u=>{
        const x=5.36+u
        g.cyl(x,.219,1.868,.162,.114,.087,steel,8,k.metal)
        g.cyl(x,.269,1.868,.042,.049,.84,steel,6,k.metal)
      }))
      serviceDoor(ctx,g,14.093)
      ribbon(g,-6.456,1.068,.084,9.666,2.43,7,{division:.768,glass:0x456670})
      slab(g,-6.456,.88,.163,10.038,.214,.373,0xbd8768,k.stone)
      t.bowl(g,-.331,1.799,'rose',1.119,.164)
    }
    if(i===1)ribbon(g,0,2.267,.074,1.729,11.526,1,{rows:4,opening:0})
    if(i===2)serviceDoor(ctx,g,-.502)
    if(i===3){
      service(ctx,g,-16.729,4.516,t,.794)
      service(ctx,g,7.713,6.399,t)
      serviceDoor(ctx,g,19.159)
      for(const [x,width] of [[-5.462,8.16],[26.41,6.34]]){
        ribbon(g,x,1.308,.071,width,2.074,4,{glass:frost})
        bead(g,x,1.169,.123,width+.117,.14,.36,0xba876d,k.wall)
      }
    }
  })
  roofPlant(ctx,g)
}
