// Tsinghua university history museum. South side of the gallery opens to
// the raised court. Along the northern street the ground floor is exposed.
import {
  workshop,PI,Q,BOTH,sin,cos,max,round,row,tint,k,L,M,top,skin,slab,box,post,bead,
  area,roof,coping,door,ribbon,frame,clay,opening,downlight,lamp,steps,rails,glyphs,
  deck,red,terra,peach,russet,rust,gilt,gold,honey,coal,steel,zinc,kerb,level
} from './artsKit.js'
import {arch} from './schoolCraft.js'
import {gutter} from './civilGarden.js'
const west=-54.412,east=54.428,south=10.666,north=-10.665
// Allow for the 1.935 m rooftop lanterns within the 18 m design height.
// The crown of the entry arch is about four fifths up the glass opening.
const eave=16.065,rise=3.317,beam=14.691,panel=8.16,apron=-44.464
const plaster=0xac573f

function blinds(g,x,z,w,y,h,n,back=false){
  const col=back?plaster:terra
  const jambs=max(2,round(w/1.276))
  ribbon(g,x,y,z-.527,w,h,jambs,{casework:0x65463e,glass:back?0x3f545a:0x425862,
    rows:2,jambs:0,opening:0,division:0,bar:.064})
  // The visible returns are just as important as the screen. Terrace
  // photographs look along the horizontal louvres at a steep angle.
  M(g,()=>row(jambs+1,w/jambs,u=>{
    post(g,x+u,y,z-.246,.067,h,.592,0x73534a,k.metal)
  }))
  row(n,h/n,(v,i)=>{
    const Y=y+h*.5+v
    const leading=[x-w/2,Y-.074,z+.091],right=[x+w/2,Y-.074,z+.091]
    const topR=[x+w/2,Y+.054,z+.091],topL=[x-w/2,Y+.054,z+.091]
    g.quad(leading,right,topR,topL,i%4===2?tint(col,.932):col,k.wall)
    g.quad(topL,topR,[x+w/2,Y+.12,z-.301],[x-w/2,Y+.12,z-.301],peach,k.wall)
    M(g,()=>{
      for(const s of BOTH){
        const u=x+s*w*.5
        g.quad([u,Y-.074,z+.091],[u,Y-.028,z-.288],[u,Y+.12,z-.301],[u,Y+.054,z+.091],russet,k.wall)
      }
      skin(g,x,Y+.037,z+.101,w,.021,0xdb875f,k.wall)
    })
    L(g,()=>row(max(0,round(w/2.515)-1),2.515,u=>skin(g,x+u,Y-.074,z+.105,.026,.128,rust,k.wall)))
  })
}

function portal(ctx,g,t){
  const height=beam-rise,rx=1.852,tube=.462,w=6.948,lo=rise+6.689
  g.frame(apron,south,0,()=>{
    ribbon(g,0,rise,-1.006,w,height,4,{rows:6,opening:0,division:0,casework:coal,bar:.082,glass:0x476775})
    // Two nested brass edges. The return of the arch is almost a metre deep.
    const band=(r,d,z,j,c)=>{
      arch(g,0,lo,z,r,r,j,d,c,k.gold,28)
      for(const s of BOTH)post(g,s*(r+j*.5),rise,z-d*.5,j,lo-rise,d,c,k.gold)
    }
    band(rx,1.346,.386,tube,gilt)
    M(g,()=>{
      band(rx-.041,.184,.422,.081,honey)
      band(rx+tube-.032,.197,.421,.071,gold)
      band(rx+.071,.069,.42,.037,0xbb863d)
      band(rx-.106,.31,.095,.117,0x7a573b)
    })
    L(g,()=>{
      for(const s of BOTH)row(4,1.351,v=>skin(g,s*(rx+tube/2),rise+3.276+v,.405,tube-.069,.027,0x916134,k.gold))
      row(9,PI/10,v=>{
        const p=r=>[r*cos(v+Q),lo+r*sin(v+Q),.405]
        g.beam(p(rx+.04),p(rx+tube-.043),.014,0x987143,4,k.gold)
      })
    })
    door(g,0,rise+.013,-.878,3.021,2.746,{n:4,trim:0x83745d,sash:0x775045,glass:0x436570,light:true})
    box(g,0,beam-.044,-.447,w+.181,.116,1.205,russet,k.wall)
    for(const s of BOTH){
      downlight(ctx,g,s*1.181,lo-.127,.011,.441,.107)
      lamp(ctx,g,s*2.023,rise+2.126,.771,.326)
    }
    glyphs(g,'清华大学校史馆',0,beam+.992,.099,6.081,.899,gold)
    M(g,()=>{
      glyphs(g,'清华大学校史馆',.051,beam+.932,.044,6.088,.919,rust)
      row(4,.303,u=>skin(g,u+2.473,beam+.383,.099,.186,.201,gilt,k.gold))
    })
    steps(g,0,-1.053,9.661,rise,7,.381,1.681,deck+.009,kerb)
    for(const s of BOTH){
      for(const u of [4.702,3.516]){
        const x=u*s
        rails(g,x,rise,.569,x,deck+.126,3.283,3,zinc,.873,.039,2)
        rails(g,x,rise,-.212,x,rise,.569,1,zinc,.873,.039,2)
      }
      t.bowl(g,5.183*s,2.242,s<0?'salvia':'rose',1.291,deck+.021)
    }
    gutter(g,0,3.678,15,0,deck+.021)
    // Event photographs show portable flagpoles at the outer rail.
    // Keep the sockets only, as in the quiet daytime photographs.
    for(const s of BOTH){
      const x=s*4.702
      M(g,()=>{
        g.cyl(x,rise-.021,.789,.097,.091,.217,0xa49279,7,k.metal)
        g.cyl(x,rise+.196,.789,.091,.065,.045,steel,7,k.metal)
      })
    }
  })
}
function southFace(ctx,g,t){
  const w=63.219,cx=west+w/2
  g.frame(0,south,0,()=>{
    const r=apron+3.473,l=apron-3.473
    clay(g,cx,beam,0,w,eave-beam+.46,terra,.329,2.13)
    clay(g,cx,.013,-.411,w,deck-.063,plaster)
    for(const [a,b] of [[west,l],[r,8.803]]){
      const x=(a+b)/2,width=b-a
      blinds(g,x,0,width,panel,beam-panel,21)
      slab(g,x,panel-.225,-.195,width,.226,.54,red,k.wall)
    }
    clay(g,(l+west)*.5,deck-.12,0,l-west,panel-deck-.102,red,.329,2.107)
    const bays=7,pitch=(8.803-r)/bays
    row(bays,pitch,(u,j)=>{
      const x=(8.803+r)*.5+u,ww=pitch-1.021
      clay(g,x,.013,-.122,pitch,3.574,red,.337)
      for(const s of BOTH)clay(g,x+s*(ww+.511)*.5,3.579,0,.516,4.46,red)
      clay(g,x,7.018,0,ww,.929,red,.329)
      opening(g,x,3.59,0,ww,3.433,.497)
      ribbon(g,x,3.601,-.479,ww,3.429,5,{opening:0,division:.68,glass:0x476369,casework:coal})
      M(g,()=>bead(g,x,3.448,.022,ww+.279,.157,.264,0xbb8164,k.stone))
    })
    box(g,(r+8.82)*.5,deck-.152,-.234,8.819-r,1.534,.505,red,k.wall)
    for(const s of BOTH)box(g,apron+s*3.493,rise-.037,-.492,.077,beam-rise+.041,1.088,russet,k.wall)
  })
  portal(ctx,g,t)
}

function northFace(ctx,g,t){
  const x=40.321,w=8.265
  // The two entrances share a single gallery, but the approach from Third
  // Building comes up from the street. A ramp runs along the north wall.
  g.frame(0,north,PI,()=>{
    clay(g,0,beam,0,108.861,eave+.441-beam,red)
    for(const [a,b,n] of [[-54.412,x-w/2,11],[x+w/2,54.424,1]]){
      const mid=(a+b)/2,width=b-a
      blinds(g,mid,0,width,8.341,beam-8.341,17,true)
      const pitch=width/n
      row(n,pitch,(u,j)=>{
        const X=mid+u
        clay(g,X,.058,-.328,pitch,8.299,plaster,.374,2.183)
        post(g,X-pitch*.5+.256,.05,-.046,.516,8.331,.651,red,k.wall)
        bead(g,X,.098,-.177,pitch,.553,.502,0x945c49,k.stone)
        if((j===1||j===7)&&n>1){
          ribbon(g,X,3.831,-.271,pitch-1.336,2.371,4,{opening:0})
          door(g,X,.243,-.24,2.337,2.527,{trim:coal,sash:0x7c4d3e})
          steps(g,X,.005,2.763,.269,1,.364,.542,.119)
          box(g,X,2.844,.493,3.088,.188,1.571,0xbd785b,k.metal)
          downlight(ctx,g,X,2.822,1.007,.37,.146)
        }else{
          ribbon(g,X,3.893,-.258,pitch-1.437,2.623,4,{glass:0x506978,division:.721})
          ribbon(g,X,1.003,-.264,pitch-1.437,1.652,4,{opening:0,glass:0x425a69})
          M(g,()=>{
            bead(g,X,3.923,-.099,pitch-1.235,.154,.426,peach,k.stone)
            bead(g,X,2.634,-.081,pitch-1.29,.137,.456,rust,k.stone)
          })
        }
      })
      slab(g,mid,8.058,-.218,width,.284,.664,red,k.wall)
    }
    g.frame(x,0,0,()=>{
      ribbon(g,0,.194,-.562,w,beam-.191,5,{rows:5,division:0,opening:0})
      frame(g,0,.467,.181,5.17,6.431,.691,.231,gilt)
      door(g,0,.462,-.428,3.351,2.763,{n:4,trim:oak,sash:0x836034,glass:0x48626e})
      box(g,0,3.389,.511,6.469,.241,2.095,steel,k.metal)
      bead(g,0,3.378,1.513,6.572,.277,.153,0xc58c4e,k.gold)
      g.sign('清华大学校史馆',0,5.873,.072,4.086,.721,honey)
      steps(g,0,-.357,7.069,.465,2,.392,.801,.152)
      for(const s of BOTH){
        downlight(ctx,g,1.678*s,3.373,1.151,.397,.118)
        t.bowl(g,3.917*s,.617,'blush',1.422,.138)
        post(g,4.113*s,.074,-.163,.325,beam,.739,red,k.wall)
      }
    })
  })
  for(const s of BOTH){
    const x=s<0?west:east
    g.frame(x,0,-s*Q,()=>{
      clay(g,0,.026,-.033,21.342,eave+.034,red)
      if(s>0){
        ribbon(g,-.777,1.918,.042,11.719,2.477,6,{glass:0x456471})
        ribbon(g,-.777,6.465,.047,11.719,1.582,6,{glass:0x476367})
        blinds(g,-.777,.554,11.72,10.243,3.726,10,true)
      }
    })
  }
}

const oak=0x594437
function lantern(g){
  // Each square has a round light well beneath the steel glazing grid.
  slab(g,0,0,0,8.813,1.126,9.038,0x8c8276,k.metal)
  slab(g,0,1.101,0,8.946,.149,9.192,0xc3b5a2,k.metal)
  slab(g,0,1.247,0,8.113,.454,8.273,0x8a9292,k.metal)
  top(g,0,1.721,0,7.901,8.087,0x566e74,k.dark)
  g.cyl(0,1.717,0,2.931,2.723,.071,0x8eabae,20,k.dark)
  // The bars turn five dark wells into the pale squares visible on the
  // survey. Keep them a little longer than the fine edge of the roof.
  level(g,267,()=>{
    for(const s of BOTH){
      slab(g,s*4.043,1.419,0,.176,.433,8.367,0xbab5a7,k.metal)
      bead(g,0,1.416,s*4.051,8.132,.441,.208,0xc4bbae,k.metal)
      level(g,146,()=>row(4,1.876,u=>post(g,u,.017,4.529*s,.141,1.132,.123,0xccbfb2,k.metal)))
    }
    row(7,1.003,x=>bead(g,x,1.793,0,.086,.118,8.23,0xb6b3a4,k.metal))
    row(3,2.015,z=>bead(g,0,1.838,z,8.176,.097,.133,0xa49c8f,k.metal))
  })
  L(g,()=>{
    row(8,.986,x=>row(5,1.546,z=>top(g,x,1.818,z,.925,.063,0x839398,k.metal)))
    for(const s of BOTH)bead(g,0,.116,s*4.547,8.573,.176,.147,0x575453,k.metal)
  })
}
function galleryRoof(ctx,g){
  const roofPlan=area(.001,0,108.798,21.312)
  roof(g,roofPlan,eave-.017,0xb2a394)
  coping(g,roofPlan,eave-.034,.521,0xba7051,{d:.313,cap:0xd4bc9f})
  row(5,16.014,x=>{
    const u=x-.967,v=-.234
    ctx.series.put('518:light-well',lantern,g,u,eave,v)
    level(g,267,()=>{
      for(const s of BOTH)slab(g,u+4.975*s,eave,-.367,.219,.158,10.233,0x958772,k.metal)
      for(const s of BOTH)slab(g,u,eave+.013,v+s*5.201,9.952,.154,.217,0x958772,k.metal)
    })
  })
  level(g,146,()=>{
    for(const s of BOTH){
      row(9,11.413,u=>slab(g,u,eave+.038,s*9.71,.466,.18,.463,0x776c60,k.metal))
      slab(g,0,eave-.018,s*8.243,106.111,.098,.157,0x8e8478,k.metal)
    }
  })
}
export function history(ctx,t){
  const g=workshop(ctx,518)
  galleryRoof(ctx,g)
  southFace(ctx,g,t)
  northFace(ctx,g,t)
  g.emit()
}
