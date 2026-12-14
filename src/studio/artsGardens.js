// Garden furniture in small groups. Grates, edges, lanterns and sign
// stands have a continuous base at their real level on each landing.
import {
  k,level,M,L,PI,TAU,row,round,abs,max,min,BOTH,tint,vary,random,slab,post,bead,top,
  skin,box,area,arc,port,join,deck,coal,honey,steel,ivory,kerb
} from './artsKit.js'
import {plot} from './civilGarden.js'

export function terrace(g,x,z,w,d,y=.166,c=0xb6a48e,a=0){
  g.frame(x,z,a,()=>{
    slab(g,0,.013,0,w,y-.013,d,tint(c,.847),k.stone)
    top(g,0,y+.005,0,w,d,c,k.stone)
    M(g,()=>{
      const n=max(1,round(w/1.587)),m=max(1,round(d/.927))
      row(m-1,d/m,u=>top(g,0,y+.017,u,w,.026,tint(c,.784),k.stone))
      row(n-1,w/n,u=>top(g,u,y+.018,0,.025,d,tint(c,.793),k.stone))
      row(n,w/n,u=>row(m,d/m,v=>{
        if(g.rand()>.242)return
        top(g,u,y+.012,v,w/n-.033,d/m-.029,vary(g,c,.068),k.stone)
      }))
    })
  })
}
export function treeBox(g,t,x,z,h,kind='scholar',variant=0,y=.142,size=2.344,grass=false){
  const w=size
  slab(g,x,y-.014,z,w,.113,w,grass?0x77664a:0x625b4c,k.stone)
  for(const s of BOTH){
    slab(g,x+s*w*.5,y,z,.167,.163,w+.158,kerb)
    bead(g,x,y,z+s*w*.5,w-.169,.163,.167,kerb)
  }
  t.grove(g,x,z,kind,h,variant,y+.086)
  if(!grass)M(g,()=>{
    const n=max(4,round(w/.214))
    for(const s of BOTH){
      bead(g,x,y+.11,z+s*.352,.916,.02,.078,steel,k.metal)
      bead(g,x+.42*s,y+.108,z,.076,.022,.775,steel,k.metal)
    }
    row(n,w/n,u=>{
      if(abs(u)<.413){
        for(const s of BOTH)slab(g,x+u,y+.097,z+s*(w*.25+.178),.055,.029,w*.499-.402,steel,k.metal)
      }else slab(g,x+u,y+.096,z,.053,.036,w-.138,steel,k.metal)
    })
  })
  if(grass){
    t.fence(g,x,z-w*.226,w*.734,0,.642,y+.093,'box')
    t.trail(g,x,z+w*.227,w*.79,0,y+.085,'daisy',2)
  }else t.drift(g,x+w*.37,z+w*.366,y+.031,.529,.714,1)
}
// A loose grotto of larger shrubs, hostas, flecks of colour and angular
// stones at each end of a clipped hedge. Keep the planting asymmetric.
export function pocket(g,t,x,z,scale=1,a=0,y=.041,scheme=0){
  g.frame(x,z,a,()=>{
    const rng=random(round(g.x*12183+g.z*17239)),av=()=>rng()*TAU
    const bush=(name,u,v,s)=>t.hedge(g,name,u*scale,v*scale,s*scale,av(),y)
    const theme=[['yew','privet','daisy','violet'],['spiraea','box','rose','salvia'],
      ['box','yew','marigold','coral'],['privet','box','blush','blue']][scheme%4]
    bush(theme[0],-.676,-.319,1.764)
    bush(theme[1],.624,.047,1.521)
    if(rng()>.289)bush(theme[0],-1.321,.231,.972)
    bush('hosta',-.587,.677,1.483)
    bush('sedge',1.279,.156,1.223)
    bush('grass',-1.427,.781,1.532)
    bush('fern',.17,.841,1.299)
    bush(theme[2],.672,.943,1.276)
    bush(theme[3],-.884,.947,.974)
    for(const [u,v,s,i] of [[1.358,.817,.984,0],[1.745,1.065,.55,1],[-1.896,.462,.627,2]])
      t.stone(g,u*scale,v*scale,s*scale,av(),y-.071,i)
  })
}
export function bed(g,t,x,z,length,width,theta=0,y=.369,size=1,scheme=1){
  g.frame(x,z,theta,()=>{
    plot(g,area(0,0,length,width),y,0x74674a,0xcab9a0,.186)
    t.driftShrubs(g,-length*.157,-width*.132,length*.614,0,size,y+.018,scheme%3)
    t.flowering(g,.03,width*.072,length*.941,width*.799,y+.023,scheme,.947*size)
    if(length>6)pocket(g,t,length*.315,-width*.011,min(size,width*.359),.134,y+.017,scheme)
  })
}
export function guard(g,a,b,y=deck,mode=0){
  port(g,a,b,w=>{
    const h=.951,c=mode?0x8d7e70:0x818888
    const n=max(1,round(w/1.431))
    slab(g,0,y-.044,0,w,.139,.192,0xb5a695)
    bead(g,0,y+h,0,w+.033,.083,.099,c,k.metal)
    row(n+1,w/n,u=>post(g,u,y+.081,0,.057,h-.059,.086,steel,k.metal))
    M(g,()=>{
      row(n,w/n,u=>{
        const dx=w/n
        if(mode){
          const X=u-.5*dx+.07
          g.beam([X,y+.146,0],[X+dx-.14,y+h-.052,0],.029,c,5,k.metal)
        }else{
          for(const v of [.244,.451,.681])skin(g,u,y+v,.011,dx-.033,.039,c,k.metal)
        }
      })
      bead(g,0,y+.151,0,w,.056,.059,c,k.metal)
    })
    L(g,()=>bead(g,0,y+h+.067,0,w,.037,.061,0xd1cabb,k.metal))
  })
}
function easel(g){
  level(g,184,()=>{
    for(const s of BOTH){
      slab(g,s*.674,0,0,.273,.131,.746,steel,k.metal)
      post(g,s*.674,.111,0,.087,1.923,.084,coal,k.metal)
    }
    slab(g,0,.469,0,1.527,1.293,.105,0x804333,k.metal)
    slab(g,0,1.742,0,1.647,.16,.171,0x63372b,k.metal)
    skin(g,0,.525,.061,1.442,1.19,0xeacda8,k.stone)
    skin(g,-.327,.752,.078,.594,.828,0xbe7252,k.wall)
    skin(g,.309,1.503,.081,.575,.055,0xae6944,k.metal)
  })
  L(g,()=>{
    row(8,.067,v=>skin(g,.297,1.108+v,.079,.31+g.rand()*.289,.021,0x916654,k.wall))
    row(3,.137,u=>skin(g,.284+u,.648,.081,.116,.108,0xab815f,k.metal))
    row(5,.071,v=>skin(g,-.467,1.177+v,.082,.026,.034,honey,k.metal))
    // A minimal arch vignette on each exhibition panel.
    const points=arc(-.317,1.219,.191,0,PI,10)
    for(let j=1;j<points.length;j++)join(g,[...points[j-1],.072],[...points[j],.072],ivory,.019,.019)
    for(const s of BOTH)skin(g,-.318+.19*s,.877,.084,.028,.345,ivory,k.wall)
  })
}
export function show(ctx,g,x,z,a,n,y=deck){
  g.frame(x,z,a,()=>{
    row(n,1.64,u=>ctx.series.put('court:exhibit',easel,g,u,y+.009,0))
  })
}
function table(g){
  level(g,184,()=>{
    g.cyl(0,0,0,.301,.282,.068,steel,10,k.metal)
    g.cyl(0,.064,0,.067,.042,.642,coal,7,k.metal)
    g.cyl(0,.698,0,.539,.549,.084,0xab6f46,16,k.wood)
    g.cyl(0,.782,0,.538,.526,.031,0xe6c18d,16,k.wood)
  })
  for(const θ of [-1.317,1.432])g.frame(0,0,θ,()=>{
    M(g,()=>{
      for(const s of BOTH)for(const q of BOTH)
        g.beam([s*.208,.0,.874+.204*q],[s*.172,.431,.875+.18*q],.027,steel,5,k.metal)
      g.cyl(0,.414,.866,.291,.286,.084,0x7d4634,10,k.wood)
      for(const s of BOTH)post(g,s*.164,.462,1.027,.041,.451,.047,0x714834,k.wood)
      slab(g,0,.707,1.078,.443,.232,.079,0xd5ae73,k.wood)
    })
    L(g,()=>{
      g.cyl(.171,.818,.274,.057,.082,.149,ivory,7,k.stone)
      g.cyl(.171,.96,.274,.096,.091,.037,coal,7,k.wood)
    })
  })
}
export function tables(ctx,g,spots,y=.149){
  for(const [x,z,a] of spots)ctx.series.put('court:table',table,g,x,y,z,a)
}
