// The two different dates can be read from the west. One is a long brick
// playing hall with raised coping. Before it, the old swimming pool keeps
// a strip of glazing. The returning passages have low roofs and two courts.
import {
  tile,west,B,F,PI,Q,TAU,BOTH,IRON,WOOD,STONE,GLASS,DARK,brick,sin,cos,min,round,row,vary,tint,
  level,box,face,bead,band,rect,arch,reveal,dot,studs,line,segment,flights,plumbing,opening,wall,
  joinery,candle,gable,hip,ridge,flatRoof,casement,buildings,plenum,gardenAt,tree,settee,xz
} from './westfieldKit.js'
import {loggia} from './westfieldPorch.js'
const stone=0xb89e89,cap=0xd9c5a7,pale=0xe1ccb4,granite=0xaa9681
const tea=0xc3805a,red=0xb9674d,liner=0x8e4b39,umber=0x7a5142
const pipe=0x694d40,zinc=0x756f69,oil=0x473733,shale=0x837565

function cornice(g,w,y,projection=.317,brown=liner){
 band(g,0,0,w+.1,[
   [y-.433,-.074],[y-.418,.087,brown],[y-.324,.104,tint(brown,1.131)],[y-.223,projection*.94,brown],
   [y-.111,projection,tint(brown,1.253)],[y-.042,projection+.075,brown],[y+.048,projection+.077,stone]
 ])
 level(g,184,()=>studs(g,0,y-.422,.165,w-.126,.557,.179,.179,.139,tint(brown,1.26),brick))
}
function foot(g,w){
 band(g,0,0,w+.163,[[.014,-.013],[.025,.178,granite],[.274,.155,0x988371],[.313,.095,cap],
       [.552,.096,stone],[.596,.139,cap],[.66,.126,cap],[.691,-.054,granite]])
 level(g,105,()=>{
    const n=round(w/1.299)
    row(n-1,w/n,x=>F(g,x,.319,.103,.016,.234,0x8d7361,STONE))
 })
}
function frameDoor(ctx,g,x,w=1.84,name=''){
 const y=.58,h=2.804
 const cut=opening(x,y,w,h)
 level(g,267,()=>{
    reveal(g,cut,.022,.294,umber,brick)
    joinery(g,x,y,-.207,w,h,oil,0,2)
    for(const s of BOTH){
       B(g,x+s*(w*.5+.107),.596,.047,.242,h,.217,stone,.023)
       B(g,x+s*(w*.5+.108),.547,.067,.343,.366,.297,0xb39b82,.021)
    }
    B(g,x,3.317,.126,w+.77,.247,.412,cap,.036)
    B(g,x,3.547,.105,w+.552,.253,.319,tea,.018,brick)
    box(g,x,.176,.351,w+.694,.426,.797,stone)
    flights(g,x,.756,w+.912,.129,.608,3,1.246,pale,.198)
    candle(ctx,g,x+w*.5+.712,2.631,.104,.933)
    if(name){
       B(g,x,2.968,-.014,w-.169,.349,.118,0x514138,.031,WOOD)
       level(g,146,()=>g.sign(name,x,3.124,.049,w-.345,.24,0xe3cb94))
    }
 })
 level(g,-267,()=>{
    // The opening is part of the masonry at all scales.
    F(g,x,y-.022,.031,w+.089,h+.047,oil,WOOD)
    F(g,x,y+1.137,.046,w-.247,1.329,0x536264,GLASS)
    for(const s of BOTH)F(g,x+s*(w*.5+.107),.596,.087,.242,h,stone,STONE)
    F(g,x,3.317,.129,w+.77,.247,cap,STONE)
    g.quad([x-w/2-.469,.138,2.028],[x+w/2+.469,.138,2.028],
           [x+w/2+.469,.637,.003],[x-w/2-.469,.637,.003],pale,STONE)
 })
 g.threshold(x,2.036,w+.696,2.036,0,h,2)
 return cut
}
function longWall(ctx,g,w,y,n,options={}){
 const {bayHeight=2.974,dy=4.291,door=-1,relief=.029,doorName='',screen=false,
        hue=red,depth=.203,trim=stone,high=true,loop=false,ivy=0} = options
 const pitch=(w-1.273)/n
 const windows=[],cuts=[]
 row(n,pitch,(x,i)=>{
    const wide=i===door
    if(wide)cuts.push(frameDoor(ctx,g,x,1.86,doorName))
    else windows.push([x,1.187,pitch*.52,1.981,{t:.083,bars:2,high:.692,wood:oil,sill:depth+.137,col:trim,extra:true}])
    if(high){
      windows.push([x,dy,pitch*.563,bayHeight,{t:.085,bars:2,high:.663,wood:oil,r:loop?.583:0,sill:depth+.204,col:trim,extra:true}])
      if(loop)level(g,267,()=>arch(g,x,dy+bayHeight-.583,.059,pitch*.282,.583,.207,.093,liner,brick,12))
      else level(g,184,()=>bead(g,x,dy+bayHeight,.077,pitch*.619,.196,.103,liner,brick))
    }
    if(!wide)level(g,105,()=>{
      row(9,pitch*.063,X=>F(g,x+X,3.171,.039,pitch*.056,.239,vary(g,tint(hue,.9),.115),STONE))
    })
    if(high&&i!==door&&(i%3===1||i%3===2)){
       level(g,146,()=>{
         const b=pitch*.529
         F(g,x,3.736,.022,b,.397,0x9d573e,brick)
         F(g,x,3.785,.031,b-.122,.306,0xbb6e4e,brick)
       })
    }
 })
 wall(g,w,.14,y-.132,hue,windows,cuts,{depth,relief})
 foot(g,w)
 if(high)bead(g,0,3.51,.096,w+.044,.161,.097,liner,brick)
 if(screen){
    for(const s of BOTH){
       const X=(w/2-.384)*s
       plumbing(g,X,.213,.141,y-.324,pipe)
       box(g,X,.423,.014,.524,y-.771,.114,tint(hue,.897),brick)
    }
    if(n>4)casement(g,windows[2],-1,1.283,1)
 }
 if(ivy)ctx.ivy.cover(g,min(w*.525,8.714),.724,y-.448,[...windows,...cuts.map(p=>[door*pitch-(n-1)*pitch/2,.517,2.473,3.791])],
      {x:w*.216*ivy,amount:(x,h)=>.439+h*.039+.202*sin(x*.61),name:8,grade:1.119,depth:.168})
}
function porticoBack(ctx,g){
 // Close the full west wall of the eastern range. Its window bottoms
 // fall into a different court on either side of the central roof.
 g.frame(18.998,-1.26,Q,()=>{
    const windows=[]
    for(const x of [-12.204,-7.562,7.648,11.902]){
       windows.push([x,4.753,2.644,3.118,{r:1.153,t:.108,bars:2,high:.463,wood:oil,extra:true,sill:.339,col:stone}])
       level(g,184,()=>arch(g,x,6.718,.026,1.322,1.153,.251,.053,liner,brick,13))
    }
    wall(g,30.082,.111,8.717,red,windows,[],{relief:.024})
    foot(g,30.082)
    for(const s of BOTH){
       plumbing(g,s*13.917,.261,.208,8.340,zinc)
       const x=9.696*s
       box(g,x,.609,.061,.397,7.604,.186,0x9c5039,brick)
       B(g,x,7.988,.104,.58,.341,.331,stone,.027)
       level(g,267,()=>candle(ctx,g,6.417*s,3.406,.161,.747))
    }
 })
}
function parapet(g,w,y,h=.493,r=.18,c=red){
 box(g,0,y-.043,-r*.458,w+.067,h+.042,r,tint(c,.931),brick)
 box(g,0,y+h-.094,-r*.458,w+.128,.106,r+.075,0x9f846d)
 box(g,0,y+h+.02,-r*.46,w+.168,.079,r+.134,cap)
 level(g,146,()=>{
    const n=round(w/1.297)
    row(n,w/n,x=>box(g,x,y+h+.092,-r*.456,w/n-.024,.063,r+.139,vary(g,cap,.055)))
 })
}
function sidePassages(ctx,g){
 const a=-6.121,b=18.996,w=b-a,X=(a+b)/2
 for(const s of BOTH){
    const Z=s>0?20.704:-24.117,D=s>0?7.035:8.46
    const x=s>0?2.21:8.816,z=Z-s*D*.5,y=s>0?5.03:5.528
    g.frame(X,Z,s>0?0:PI,()=>{
       // The little door at b506's extra footprint vertex is on the axis
       // of the paved north-south path, off-centre on this elevation.
       if(s>0){
          const cut=frameDoor(ctx,g,x-X,1.878,'')
          const windows=[]
          for(const U of [-10.613,-7.592,-.09,2.814,5.708,8.527,11.102]){
             windows.push([U,1.357,1.631,2.546,{t:.08,wood:oil,extra:true,bars:2,sill:.306,col:stone,high:.728}])
             level(g,184,()=>bead(g,U,3.883,.091,1.992,.249,.114,liner,brick))
          }
          wall(g,w,.133,4.925,red,windows,[cut],{depth:.212,relief:.051})
          foot(g,w)
          casement(g,windows[4],1,1.043,2)
          ctx.ivy.cover(g,7.277,.531,4.766,windows,{x:8.542,name:6,depth:.148,amount:(x,h)=>.144+.083*h+.19*cos(x)})
       }else longWall(ctx,g,w,y,7,{high:false,screen:true,door:1})
       cornice(g,w,y)
       parapet(g,w,y,.586,.243)
       for(const u of [-11.464,4.092,11.935])plumbing(g,u,.117,.211,y-.037,pipe)
    })
    g.frame(X,Z-s*D,s>0?PI:0,()=>{
       longWall(ctx,g,w,y,7,{high:false,relief:.015,door:s>0?2:1})
       parapet(g,w,y,.419,.212)
    })
    flatRoof(g,X,y,z,w,D,0x9b9282)
    // A settling joint and two recessed metal rainwater grates.
    level(g,146,()=>{
       for(const dx of [-10.33,10.71]){
          g.flat(X+dx,y+.021,z+1.574*s,.673,.763,0x685c50,0,IRON)
          row(5,.111,x=>box(g,X+dx+x,y+.023,z+1.574*s,.051,.034,.754,0x918d7f,IRON))
       }
       box(g,X,y+.017,z-2.454,w,.119,.26,0x878075,IRON)
       box(g,10.462,y+.037,z-.298,1.887,.222,1.587,0x756455)
       B(g,10.462,y+.23,z-.298,2.011,.139,1.749,zinc,.035,IRON)
       for(const x of [-3.967,-2.021,16.912]){
          g.cyl(x,y,z+1.172,.21,.174,.457,0x71655c,7,IRON)
          g.cyl(x,y+.457,z+1.172,.268,.226,.107,0xb8aa94,7,IRON)
       }
    })
 }
 // The roof ridge of the former pool is east-west, not an extension of
 // the basketball hall. Its fanlight runs the length of the ridge.
 const z=-1.925,y=5.838,d=9.134
 for(const s of BOTH){
    g.frame(X,z+s*d/2,s>0?0:PI,()=>{
       const windows=[]
       row(7,3.227,x=>{
          windows.push([x,1.214,2.119,3.647,{r:.828,t:.078,bars:2,high:.613,wood:oil,extra:true,sill:.334,col:stone}])
          level(g,267,()=>arch(g,x,4.033,.043,1.061,.828,.193,.077,0x905038,brick,12))
       })
       wall(g,w,.123,y-.117,tea,windows,[],{relief:.018})
       cornice(g,w,y,.368,0x915740)
       foot(g,w)
    })
 }
 gable(g,X,y,z,w+.142,d+.711,2.193,0x81715f,{warm:false,top:false})
 const L=15.537
 box(g,X,7.432,z,L+.206,.616,2.781,0x665f54,IRON)
 for(const s of BOTH){
    g.frame(X,z,s>0?0:PI,()=>{
       row(12,L/12,(x,i)=>{
          g.quad([x-.648,8.067,1.358],[x+.648,8.067,1.358],[x+.648,8.616,0],[x-.648,8.616,0],
                 vary(g,0x7c9998,.102),i%5===4?DARK:GLASS)
          level(g,184,()=>segment(g,[x+.646,8.079,1.373],[x+.646,8.633,0],.083,0x697375))
       })
       box(g,0,7.913,1.365,L+.302,.211,.124,0x9d9686,IRON)
       g.tri([s*L/2,8.038,1.376],[s*L/2,8.625,0],[s*L/2,8.032,-1.368],zinc,IRON)
    })
 }
 box(g,X,8.551,z,L+.239,.148,.155,0xa9a293,IRON)
 // Two planted light courts, different in depth. The side door of each
 // corridor empties onto a stone strip, with irrigation beds in the shade.
 for(const [v,D] of [[8.177,10.842],[-11.028,8.91]]){
    const south=v>0
    const t=south?1:-1
    box(g,X,.032,v,w-.016,.094,D-.039,south?0xb6a084:0xa4967c,13)
    level(g,146,()=>{
       row(13,1.839,x=>g.flat(X+x,.13,v,.038,D-.147,0x918271,0,13))
       row(south?8:7,1.245,z=>g.flat(X,.131,v+z,w-.1,.027,0x9b8c75,0,13))
    })
    const groups=south?[[-1.177,.792,4.972,6.306],[5.076,-1.993,3.739,3.232],[14.748,.448,3.973,7.319]]:
                       [[-3.863,.079,1.917,6.022],[6.848,-.669,7.107,4.811],[15.072,1.268,4.631,3.211]]
    for(const [u,q,a,b] of groups){
       const z=v+q
       box(g,u,.124,z,a,.211,b,0xb2997a)
       g.flat(u,.348,z,a-.334,b-.339,0x7d7947,0,8)
       level(g,267,()=>{for(const s of BOTH){
          box(g,u+s*(a/2-.088),.315,z,.196,.085,b,cap)
          box(g,u,.312,z+s*(b/2-.083),a,.087,.197,cap)
       }})
       const r=g.rand
       for(let i=0;i<a*b*.21;i++){
          const p=xz(g,u+(a-.7)*(r()-.5),z+(b-.55)*(r()-.5))
          ctx.patch.shrub(r,...p,.339,r()*.747+.64,i%4)
       }
       gardenAt(ctx,g,u,z,south?1.387:1.117,5,.35)
    }
    if(south){
       tree(ctx,g,-.293,8.09,7.215,'apple',1,.352)
       tree(ctx,g,14.017,9.697,7.423,'cypress',0,.352)
       tree(ctx,g,15.76,7.633,4.26,'apple',0,.352)
       settee(ctx,g,5.364,9.582,0,.124)
       settee(ctx,g,10.926,5.098,-Q,.124)
    }else{
       tree(ctx,g,5.496,-12.072,6.427,'apple',1,.352)
       tree(ctx,g,8.717,-10.387,4.087,'cypress',0,.352)
       tree(ctx,g,15.348,-9.613,6.933,'ginkgo',0,.352)
       settee(ctx,g,1.029,-7.346,PI,.124)
    }
 }
}
function westernHall(ctx,g){
 const x=-20.632,z=.467,w=28.982,d=40.441,y=9.695,h=4.505
 for(const s of BOTH){
    g.frame(x,z+d*.5*s,s<0?PI:0,()=>{
       const south=s>0
       longWall(ctx,g,w,y,7,{dy:4.651,bayHeight:3.291,loop:true,screen:true,door:south?5:-1,ivy:south?-1:0})
       cornice(g,w,y,.249)
       const Y=y+h,W=w/2+.061
       const r=[[-W,y-.082],[W,y-.082],[W,y+.402],[.281,Y+.409],[-.281,Y+.409],[-W,y+.402]]
       face(g,r,[],.067,red,brick)
       face(g,r,[],-.256,red,brick)
       reveal(g,r,.067,.327,liner,brick)
       for(const t of BOTH){
          line(g,0,Y+.013,t*W,y-.008,.117,.126,.176,liner,brick)
          line(g,0,Y+.438,t*W,y+.415,-.036,.199,.514,cap,STONE)
          level(g,146,()=>row(13,1,(q,i)=>{
              const u=(i+.016)/13,v=(i+.985)/13
              line(g,t*W*u,Y+.471-h*u,t*W*v,Y+.471-h*v,-.027,.197,.554,vary(g,pale,.049),STONE)
          }))
          B(g,t*(W-.188),y+.284,.024,.653,.343,.516,stone,.03)
       }
       // A dark louvred round vent is recessed into the middle brickwork.
       dot(g,0,y+1.843,.091,.79,0x59443a,20,IRON)
       level(g,267,()=>arch(g,0,y+1.843,.147,.729,.729,.194,.091,liner,brick,22,0,TAU))
       level(g,146,()=>{
         row(9,.143,q=>bead(g,0,y+1.816+q,.132,2*Math.sqrt(.728**2-q*q),.046,.026,0x836e5b,WOOD))
         arch(g,0,y+1.843,.171,.678,.678,.068,.096,0xa47855,STONE,22,0,TAU)
       })
       for(let j=0;j<2;j++){
          const u=j?1:-1
          B(g,u*(W-.417),.342,.083,.619,9.054,.234,0xa9573f,.033,brick)
          box(g,u*(W-.417),8.591,.116,.71,.309,.336,cap)
       }
    })
    g.frame(x+s*w/2,z,-s*Q,()=>{
       const windows=[]
       row(10,3.763,(u,i)=>{
          windows.push([u,6.149,2.376,2.287,{high:.637,bars:2,extra:true,t:.076,sill:.319,col:cap}])
          if(s<0)windows.push([u,3.131,2.079,1.781,{high:.611,bars:2,extra:true,t:.072,sill:.267,col:stone}])
          level(g,184,()=>bead(g,u,8.476,.045,2.629,.246,.091,liner,brick))
       })
       wall(g,d,.157,y-.142,red,windows,[],{relief:.018})
       cornice(g,d,y,.31)
       for(const u of [-18.919,-7.601,7.633,18.924])plumbing(g,u,.174,.178,y-.185,pipe)
    })
 }
 g.frame(x,z,Q,()=>{
    gable(g,0,y,0,d-.252,w+.412,h,shale,{warm:false,trim:.131,top:false,rolls:true})
    ridge(g,[-d/2+.18,y+h+.047,0],[d/2-.18,y+h+.047,0],0x806f5e,.284,.601)
    for(const s of BOTH)g.frame(0,s*(w*.5+.204),s>0?0:PI,()=>{
        box(g,0,y-.144,.034,d-.383,.088,.227,zinc,IRON)
        box(g,0,y-.127,.164,d-.347,.122,.064,0xb39b7e,IRON)
        level(g,146,()=>row(26,1.506,u=>box(g,u,y-.208,.084,.083,.282,.236,pipe,IRON)))
    })
 })
 // Low, narrower strip on the west side, with its own flat coping.
 const ax=-38.001,az=-2.14,D=35.239,Y=5.114
 g.frame(-40.827,az,Q,()=>{
    longWall(ctx,g,D,Y,10,{high:false,screen:true,hue:0xbd7151,door:5,ivy:1})
    cornice(g,D,Y,.143)
    parapet(g,D,Y,.312)
 })
 for(const s of BOTH)g.frame(ax,az+s*D/2,s>0?0:PI,()=>{
    longWall(ctx,g,5.763,Y,2,{high:false,hue:0xbb7054})
    cornice(g,5.763,Y,.147)
    parapet(g,5.763,Y,.307)
 })
 flatRoof(g,ax,Y,az,5.846,D,0x928871)
 level(g,146,()=>{
    for(const z0 of [-14.325,-11.282,12.074])plenum(g,-37.349,Y+.019,z0,1.395,.742)
    {
       box(g,-37.388,Y+.104,-1.456,.548,.291,25.408,zinc,IRON)
       row(11,2.285,t=>box(g,-37.388,Y+.091,-1.456+t,.613,.33,.067,0xb0a99c,IRON))
    }
 })
}
function annex(ctx){
 const b=buildings[622],g=tile(ctx,b,'b622')
 const h=3.398
 for(const s of BOTH){
    g.frame(0,s*b.d/2,s>0?0:PI,()=>{
       const windows=[]
       row(4,3.426,(x,i)=>{if(i!==1||s>0)windows.push([x,1.139,1.61,1.294,{bars:2,t:.083,extra:true,sill:.311,col:cap}])})
       const extras=s>0?[]:[rect(-1.713,.426,1.755,2.311)]
       wall(g,b.w,.047,h-.018,tea,windows,extras)
       foot(g,b.w)
       if(s<0){
          reveal(g,extras[0],.02,.223,oil,WOOD)
          joinery(g,-1.713,.425,-.154,1.756,2.321,oil,0,1)
          flights(g,-1.713,0,2.644,.116,.46,2,.806,stone)
          candle(ctx,g,-.303,2.546,.063,.91)
       }
    })
    g.frame(s*b.w/2,0,-s*Q,()=>{
       wall(g,b.d,.046,h,tea,[[-1.691,1.173,1.282,1.312],[1.696,1.173,1.282,1.312]])
       foot(g,b.d)
    })
 }
 box(g,0,h-.17,0,b.w+.78,.222,b.d+.811,oil,WOOD)
 hip(g,0,h,0,b.w+.993,b.d+.933,6.368,0,2.042,0x726b5a,{warm:false})
 g.emit()
}
export function gym(ctx){
 const g=tile(ctx,west,'b506-east')
 loggia(ctx,g)
 porticoBack(ctx,g)
 g.emit()
 const r=tile(ctx,west,'b506-rear')
 sidePassages(ctx,r)
 westernHall(ctx,r)
 r.emit()
 annex(ctx)
}
