// Two roofed links and a sloping glass room close the back of the old
// stacks. The older ranges remain visible across the narrow reading courts.
import {k,sides,PI,Q,ceil,tint,row,level,along,slab,bead,skin,rect,square,wallPanels,lamp,top,
        workshop,masonry,rainpipe,stairs,turn} from './stacksKit.js'
import {northSite,fired,earth,salt,alloy,frame,screenY,lip,glass,fins,belt,parapet,tiled,entrance} from './stacksScreen.js'
import {hip} from './stacksSlate.js'
import {cap,range,plinth,pale,ash} from './stacksGuan.js'
import {creeper} from './stacksIvy.js'

const cover={dye:0x978b82,e:.788,ornament:false,tile:.597,wood:0xd1bda5}
function westernEnd(ctx,g){
 const y=cap[2]
 range(ctx,g,[-30.358,-54.087],[-30.49,-27.423],2,{count:4})
 range(ctx,g,[-13.616,-27.327],[-13.902,-36.925],2,{count:1})
 along(g,-14.134,-51.232,-14.145,-54.091,w=>{
    masonry(g,0,.102,0,w,y-.103,earth)
    plinth(g,w,y,2)
    rainpipe(g,-w/2+.616,.164,.749,y-.691,0,ash)
 })
 along(g,-14.117,-54.067,-30.354,-54.118,w=>{
    const l=-w*.5,r=w*.5
    const wins=[]
    for(const [x,cols] of [[-5.941,1],[-1.426,3],[3.666,3]]){
       row(cols,1.332,X=>wins.push(square(g,X,4.416,1.098,3.892,2,4,x>0,frame,ash,.221,null)),x)
       level(g,184,()=>bead(g,x,8.263,.058,cols*1.333,.521,.266,pale))
    }
    for(const x of [-5.784,1.484,4.338])wins.push(square(g,x,.911,1.323,2.35,2,3,x>2,frame,null,.216,null))
    wins.push({outline:rect(-1.928,.442,2.633,3.001),depth:.23,draw(){
       g.frame(-1.928,0,0,()=>entrance(ctx,g,2.574,.459,-.181,2,2.846,.336))
       g.threshold(-1.928,.736,2.574,1.582)
    }})
    wallPanels(g,w,y,wins,0xc57d5e,.243)
    bead(g,0,.051,-.034,w,.241,.277,0xa28f7c)
    bead(g,0,3.526,.011,w,.151,.211,0xb5694c,k.brick)
    bead(g,0,y-.507,.011,w,.166,.193,0xbc7354,k.brick)
    stairs(g,-1.934,.063,.331,3.216,2,.2,.411,0xd6c3ab)
    for(const x of [r-.542,l+.492])rainpipe(g,x,.152,.806,10.164,0,0xabab9d)
 })
 slab(g,-21.888,.081,-40.607,15.422,.237,25.751,0x968578)
 // One continuous ridge, its southern end buried in the taller reading tower.
 hip(ctx,g,-22.203,-40.724,26.804,16.346,y,3.168,Q+.003,{...cover,end:0})
}

function monitor(g){
 // Raised frame follows the tiles in section, not a horizontal false light.
 const point=(x,t,h=0)=>[x,(7.951-t)*2.972/7.951+.113+h,t]
 const a=2.168,b=4.771,u=.967
 g.quad(point(-u,b),point(u,b),point(u,a),point(-u,a),0x49616e,k.metal)
 for(const s of sides)g.quad(point(s*u,b,-.126),point(s*u,a,-.139),point(s*u,a),point(s*u,b),0x696762,k.metal)
 level(g,184,()=>{
    for(const s of sides){
       g.beam(point(u*s,b,.017),point(u*s,a,.017),.079,0x70726f,4,k.metal)
       g.beam(point(-u,s<0?a:b,.017),point(u,s<0?a:b,.017),.084,0xc1b8a9,4,k.metal)
    }
    g.beam(point(0,b,.041),point(0,a,.041),.054,0x868981,4,k.metal)
    g.beam(point(-u,3.468,.042),point(u,3.468,.042),.045,0x9da49e,4,k.metal)
 })
 level(g,105,()=>g.quad(point(-.858,4.701,.026),point(-.726,4.701,.026),point(-.606,2.284,.026),point(-.737,2.284,.026),0x7e9fa7,k.metal))
}

function northRange(ctx,g){
 const y=cap[2],left=-14.149
 const wall=(l,r,front)=>{
   const w=r-l
   glass(g,l,r,.169,y,-.469,front?17:19,{m:3,light:6})
   belt(g,l,r,.041,.256,-.028,.584,0xb9a68e)
   belt(g,l,r,3.241,.753)
   belt(g,l,r,6.532,.359)
   belt(g,l,r,9.759,.45)
   fins(g,front?[l+.28,l+2.395,l+4.569,l+6.258,[l+7.482,.738],l+9.481,l+11.371,l+13.04,
      [l+14.842,.731],l+16.738,l+18.314,l+20.501,l+21.76,[r-.222,.454]]:
      [[l+.32,.639],l+2.31,l+4.318,l+6.069,[l+7.618,.738],l+9.421,l+11.395,l+13.257,
       [l+14.792,.711],l+16.618,l+18.529,l+20.152,[l+21.798,.639],l+23.467,l+25.815,[r-.285,.524]],
       .262,10.332,{d:.527,width:.337})
   row(ceil(w/.643),w/ceil(w/.643),x=>{
      level(g,184,()=>bead(g,x,9.832,.33,.072,.117,1.115,0xc9c6b9,k.metal))
   },(l+r)*.5)
   level(g,184,()=>bead(g,(l+r)*.5,9.869,.813,w+.322,.132,.094,salt,k.metal))
 }
 along(g,9.392,-51.196,left,-51.272,w=>wall(-w/2,w/2,true))
 along(g,-13.946,-36.952,14.231,-36.82,w=>wall(-w/2,w/2,false))
 // The top floor sits back behind a shorter screen over the bookshop.
 along(g,9.393,-51.22,9.345,-39.113,w=>{
    glass(g,-w/2,w/2,10.648,14.899,-.249,8,{light:6})
    belt(g,-w/2,w/2,10.413,.471)
    belt(g,-w/2,w/2,14.441,.439)
    parapet(g,-w/2-.134,w/2+.096)
 })
 g.frame(-6.447,-44.059,.0046,()=>{
    hip(ctx,g,0,0,30.282,14.328,y+.004,2.972,0,{...cover,begin:0,end:0,e:.787})
    for(const s of sides){
       row(6,3.658,x=>ctx.put(g,'roof lights over the bookshop',monitor,x,y,-.002,s<0?PI:0),4.13)
    }
 })
 // The east end of the old tiled roof dies against the new brick pier.
 slab(g,11.721,10.409,-39.427,5.008,.333,5.244,0xbdb3a4)
}

function bookshop(ctx,g){
 g.frame(6.767,-51.187,PI+.003,()=>{
    const Y=.199
    belt(g,-2.61,2.568,.066,3.376,.084,.607,0x926854)
    glass(g,-2.241,2.243,Y,3.296,.144,5,{light:4,shadeBand:false})
    entrance(ctx,g,1.956,Y,.201,2,2.425,.532)
    for(const s of sides){
       const x=s*2.357
       slab(g,x,.128,.296,.338,3.189,.482,fired,k.brick)
       turn(g,s*1.513,Y,1.013,[[0,.24],[.052,.281],[.14,.269],[.589,.35],[.627,.367]],9,0x99aead,k.stone)
       ctx.beds.at(g,'hosta',s*1.513,1.012,.924,Y+.511)
       ctx.beds.at(g,'privet',s*1.515,1.017,.793,Y+.461)
       level(g,105,()=>skin(g,s*1.584,1.305,.269,1.057,.129,0x784461,k.metal))
    }
    slab(g,0,2.641,.517,2.288,.731,.177,0xbd7751,k.wood)
    level(g,184,()=>{
       g.sign('邺架轩',0,3.007,.617,1.816,.561,0x391d16)
       for(const s of sides)bead(g,0,2.991+s*.322,.628,2.209,.047,.049,0x73341e,k.wood)
       bead(g,0,3.427,.361,4.667,.119,.567,0x554943,k.metal)
       skin(g,0,3.313,.647,2.181,.053,0xffd582,k.lamp)
    })
    g.threshold(0,1.251,2.867,2.544)
 })
}

function crossLink(ctx,g,x0,x1,z0,z1,h){
 const left=x0<25,half=(z1-z0)*.5,w=x1-x0
 for(const s of sides){
    const start=(!left&&s>0)?-32.832:z0
    g.frame(s<0?x0:x1,(start+z1)*.5,-Q*s,()=>{
       const l=(start-z1)*.5,r=-l,solid=(s===1?left:!left)
       glass(g,l,r,.153,h-.62,-.497,left?6:7,{m:3,light:7})
       if(solid){
          const points=[l+.26,[l+2.07,.513],l+3.484,[l+4.189,.437]]
          fins(g,points,.12,h-.872,{d:.568,width:.329})
          for(const y of [3.379,7.826])belt(g,l,l+4.388,y,.294)
          belt(g,l,l+4.316,h-1.318,.489)
          if(left)belt(g,2.576,half,.144,h-1.212)
       }else{
          fins(g,[[l+.211,.436],[r-.174,.369]],.12,h-.791,{d:.549})
       }
       parapet(g,l-.051,r+.041,h-.986,h,.136,.442)
    })
 }
 if(left)tiled(g,(x0+x1)/2,z0+half,w,z1-z0,h-.366)
 else{
    tiled(g,(x0+x1)/2,-30.426,w,4.844,h-.366)
    tiled(g,(x0+x1-.977)*.5,-35.948,w-.977,6.267,h-.369)
 }
 g.frame((x0+x1)/2,z1,0,()=>{
    // A narrow glazed joint is visible above the neighbouring slate roof.
    glass(g,-w/2,w/2,.152,h-.966,-.182,6,{m:3,light:0})
    parapet(g,-w/2-.065,w/2+.06,h-.97,h,.119,.417)
 })
}
function southCourt(ctx,g){
 crossLink(ctx,g,14.123,23.291,-39.167,-29.169,13.807)
 crossLink(ctx,g,55.556,68.027,-39.171,-28.031,13.767)
 // West return of the tall room and a thin glazed ribbon above the café.
 for(const [a,b] of [[9.347,23.316],[55.529,68.141]]){
    g.frame((a+b)*.5,a<20?-39.132:-32.827,0,()=>{
       glass(g,(a-b)/2,(b-a)/2,a<20?10.364:13.494,14.938,-.139,8,{light:6})
       belt(g,-(b-a)/2,(b-a)/2,14.504,.348)
       parapet(g,-(b-a)/2-.087,(b-a)/2+.048)
    })
 }
 g.frame(39.42,-39.027,0,()=>{
    const w=32.318,h=15.272
    const v=(x,y,o=0)=>[x,.183+y,o-y*.206]
    for(const s of sides){
       const x=w*s*.5
       g.tri(v(x,0),v(x,h),[x,.183,-3.221],earth,k.brick)
       g.quad(v(x,0),v(x,h),[x,15.445,.043],[x,.111,.043],earth,k.brick)
    }
    const tone=[0x455f6c,0x557280,0x536b78,0x47606a,0x465e6d]
    const n=20,m=7
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
       const a=w*(i/n-.5),b=a+w/n,y=h*j/m,t=y+h/m
       const q=(j*9+i)%5
       g.quad(v(a,y),v(b,y),v(b,t),v(a,t),tone[q],i%7===1&&j%3!==1?k.lit:k.dim)
       level(g,105,()=>{
          if((i+j)%4===1)g.quad(v(a+.044,y+.044,.015),v(a+.093,y+.044,.015),v(a+.151,t-.043,.015),
             v(a+.041,t-.043,.015),tint(tone[q],1.389),k.dim)
       })
    }
    for(let i=0;i<=n;i++){
       const x=w*(i/n-.5)
       g.beam(v(x,.023,.036),v(x,h,.034),.074,frame,4,k.metal)
       level(g,105,()=>g.beam(v(x+.017,.022,.099),v(x+.012,h,.102),.019,alloy,4,k.metal))
    }
    for(let j=0;j<=m;j++)g.beam(v(-w/2,h*j/m,.042),v(w/2,h*j/m,.042),.069,frame,4,k.metal)
    for(const s of sides){
       bead(g,s*(w/2+.223),.132,.112,.494,14.581,.831,earth,k.brick)
       g.frame(s*w*.5,-1.533,Q*s,()=>parapet(g,-1.644,1.689,screenY,lip,.056,.349))
    }
    slab(g,0,.093,-.071,w,.261,.414,0x646264,k.metal)
    // Transparent-looking canopy on the terrace corner, with four posts.
    g.frame(11.144,0,0,()=>{
       glass(g,-3.167,3.178,.191,3.348,-.054,6,{light:3})
       entrance(ctx,g,2.672,.184,.036,2,2.928,.366)
       g.threshold(0,.894,2.672,1.693)
       slab(g,0,3.203,.698,6.821,.128,2.793,0x667c80,k.metal)
       level(g,184,()=>{
          row(5,1.657,x=>bead(g,x,3.086,.715,.118,.178,2.902,frame,k.metal))
          row(4,1.654,x=>top(g,x,3.353,.699,1.562,2.709,0x80989a,k.metal))
          for(const s of sides)bead(g,s*2.821,.142,1.763,.149,3.135,.144,frame,k.metal)
       })
    })
 })
}

function trailing(ctx){
 const ivy=creeper(ctx,'Bookshop vine',northSite,32182)
 ivy.frame(-22.213,-54.105,PI+.005,()=>{
    ivy.runner([[-7.459,.213,.214],[-6.911,3.292,.829],[-7.414,5.473,.645],[-7.07,10.143,.875],[-4.562,10.099,.887],[-1.721,10.278,.617],[1.866,10.135,.263]],1.321,.22,.284)
    ivy.runner([[-6.966,3.462,.525],[-5.803,3.778,.532],[-3.223,3.757,.156]],1.187,.217,.292)
    ivy.runner([[-4.961,10.01,.658],[-4.413,7.529,.263],[-4.154,6.398,.119]],1.139,.203,.278)
    ivy.runner([[-1.174,10.135,.566],[-.929,8.616,.331],[-.796,7.218,.088]],1.262,.214,.263)
 })
 ivy.frame(43.393,-28.116,PI,()=>{
    ivy.runner([[-12.032,.296,.311],[-11.452,3.251,.735],[-10.993,7.972,.419],[-11.687,11.569,.667],[-8.193,11.441,.403],[-5.187,11.487,.093]],1.118,.211,.234)
    ivy.runner([[-11.329,4.07,.681],[-7.921,3.746,.532],[-4.484,3.913,.091]],1.297,.24,.272)
    ivy.runner([[5.641,.278,.331],[5.239,5.47,.681],[5.864,11.496,.719],[10.387,11.551,.385],[12.928,11.526,.09]],1.417,.218,.288)
 })
 ivy.emit()
}
export function links(ctx){
 const g=workshop(ctx,'North wing reading corridors',northSite)
 westernEnd(ctx,g)
 northRange(ctx,g)
 bookshop(ctx,g)
 southCourt(ctx,g)
 g.emit()
 trailing(ctx)
}
