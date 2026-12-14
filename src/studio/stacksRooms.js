// The two public faces are not mirror copies. The 1919 door still opens
// on the lower floor. Its three windows and the paired 1931 reading rooms
// wrap around the two small, very different light courts.
import {c,k,sides,workshop,level,row,rect,sin,cos,Q,tau,round,skin,slab,bead,block,line,orb,dress,
        masonry,stairs,wallPanels,pane,square,casement,lintel,lamp,rainpipe,disk,along} from './stacksKit.js'
import {hip,terrace} from './stacksSlate.js'
import {opening,archWindow,foliate} from './stacksArches.js'
import {bronzeDoor} from './stacksPorch.js'

const stone=0xd5bfa1,red=0xc57a59,low=.756
const slate=0x888180,eastCap=11.625,westCap=11.792
const radius=1.075,base=4.891,spring=8.696
const blue=[0x405665,0x516773,0x5a706f,0x3f5560,0x49606a,0x557984]

// One sash, two stone springers and the pale panel under each high arched
// window. The circle in the brick spandrel occurs between the windows.
function murphyWindow(g,style){
 const pane=archWindow(g,0,base,spring,radius*2,style===1||style===2,{
    bars:6,rows:4,opened:style===3,frame:0x403c39,dye:blue[style],n:12,
    sill:stone,breadth:.209,band:0xb96443
 })
 pane.draw()
 casement(g,0,.939,-.227,1.441,2.241,3,3,style===0||style===1,0x554a40,184,105,blue[5-style])
 skin(g,0,3.977,.027,2.191,.824,0xcdb08f,k.stone)
 level(g,184,()=>{
    slab(g,0,.779,-.028,1.591,.161,.376,stone)
    lintel(g,0,3.193,.022,1.639,.242,0xb8654c)
    bead(g,0,4.022,.023,2.123,.679,.093,0xd9c19e)
 })
 level(g,84,()=>{
   g.box(0,3.998,.043,1.936,.064,.081,0xb49e84,0,k.stone)
   for(const s of sides)g.box(s*.962,4.061,.039,.086,.641,.081,0xb39d84,0,k.stone)
 })
}
function medallion(g){
 level(g,267,()=>disk(g,0,0,.02,.337,0xdcba92,k.stone,12))
 level(g,105,()=>{
   disk(g,0,0,.041,.269,0xe7cc9d,k.stone,12)
   disk(g,0,0,.062,.183,0xd3b284,k.stone,10)
   for(let i=0;i<10;i++){
      const a=i*tau/10
      disk(g,.21*cos(a),.21*sin(a),.058,.041,0xfeefc5,k.stone,5)
   }
 })
}
function reading(ctx,g,w,n,h=westCap,options={}){
 const {ends=false,offset=0,pitch=w/n,pipe=false,bricks=red}=options
 const windows=[]
 const light=floorSeed(g)
 row(n,pitch,(x,i)=>{
    const style=(light+3*i+Math.floor(i*.68))%6
    windows.push({outline:opening(x,base,spring,radius,12),depth:.244})
    windows.push({outline:rect(x,.939,1.441,2.241),depth:.227})
    ctx.put(g,'Murphy '+style,b=>murphyWindow(b,style),x,0,0)
    if(i>0)ctx.put(g,'roundels',medallion,x-pitch*.5,9.441,0)
 },offset)
 if(ends)for(const s of sides)windows.push(square(g,w*s*.261,.956,1.326,2.191,3,3,s===1,c.iron,c.sand))
 wallPanels(g,w,h-.207,windows,bricks,low)
 footing(g,w,h)
 if(pipe)rainpipe(g,(w*.5-.377)*pipe,.159,.729,h-.794)
}
function floorSeed(g){
 return Math.floor(6*g.rand())
}
function footing(g,w,h,door=false){
 slab(g,0,.018,-.137,w+.025,low-.01,.447,0xb49c82)
 if(!door)slab(g,0,3.742,-.027,w+.03,.19,.319,c.sand)
 else for(const s of sides)slab(g,s*(w*.25+.819),3.742,-.027,w*.5-1.601,.19,.319,c.sand)
 level(g,146,()=>{
    if(!door)slab(g,0,3.685,-.037,w+.032,.061,.281,0x946445)
    slab(g,0,low-.042,-.022,w+.051,.111,.318,stone)
    row(Math.max(1,round(w/1.632)),w/Math.max(1,round(w/1.632)),X=>{
       skin(g,X,.125,.098,.019,.568,0x887d69,k.stone)
    })
    const n=Math.max(1,round(w/1.266))
    row(n,w/n,x=>{
       g.quad([x-.143,h-.816,.024],[x,h-.973,.024],[x+.143,h-.816,.024],[x,h-.655,.024],0xb06247,0)
    })
 })
}
function crossFront(ctx,g,w,h,door){
 const windows=[]
 const pitch=4.213
 row(3,pitch,(x,j)=>{
    windows.push(archWindow(g,x,4.821,8.431,2.477,j!==2,{rows:4,n:15,bars:6,breadth:.27,ornate:true,opened:j===0,
       frame:0x494039,depth:.286}))
    if(door&&j===1){
       windows.push({outline:rect(x,1.039,2.763,3.071),depth:.215,draw(){
          bronzeDoor(g,1.039,-.212,2.757,3.079)
       }})
    }else windows.push(square(g,x,1.027,1.69,2.259,3,3,j!==1,c.iron,c.sand))
    if(!(door&&j===1))slab(g,x,3.946,.021,2.574,.779,.106,0xd9bf9d)
 })
 wallPanels(g,w,h-.15,windows,red,low)
 footing(g,w,h,door)
 for(const s of sides){
   rainpipe(g,s*(w/2-.544),.135,.768,h-.768)
   ctx.put(g,'roundels',medallion,s*.5*pitch,9.369,0)
   ctx.put(g,'roundels',medallion,s*6.336,9.369,0)
 }
 if(door){
    g.box(0,4.063,.018,3.435,.607,.558,stone,0,k.stone)
    block(g,0,4.654,.064,3.81,.129,.726,c.honey,.026)
    for(const s of sides){
      block(g,1.545*s,1.039,.041,.357,3.051,.511,c.sand,.021)
      block(g,1.596*s,3.833,.104,.548,.288,.552,c.lime,.032)
      g.box(s*1.542,.789,.057,.527,.628,.559,0xb89f86,0,k.stone)
      level(g,146,()=>{
        const X=s*2.175
        g.beam([X,3.55,.081],[X,3.763,.478],.057,c.iron,5,k.metal)
        g.cyl(X,3.716,.472,.071,.163,.177,c.iron,7,k.metal)
        orb(g,X,4.014,.47,.181,0xffe4ae,k.light,7)
      })
      lamp(ctx,g,s*2.161,4.032,.561,.482)
    }
    slab(g,0,.068,.593,5.162,.965,1.736,0xd4bfa7)
    stairs(g,0,.143,1.461,4.386,5,.178,.37,stone)
    for(const s of sides){
       block(g,s*2.382,.161,2.371,.419,.311,1.882,0xb9a791,.041)
       g.frame(s*2.382,0,Q,()=>line(g,1.437,1.181,3.333,.474,0,.192,.448,stone,k.stone,.027))
       g.box(s*2.366,.136,.781,.456,1.126,1.531,c.sand,0,k.stone)
    }
    g.threshold(0,1.711,4.68,3.39)
 }else{
    for(const s of sides){
       g.box(s*6.458,.74,.044,.672,h-1.289,.224,c.marl,0,k.brick)
       level(g,146,()=>block(g,s*6.458,8.269,.137,.864,.227,.411,c.lime,.022))
    }
 }
}

function range(ctx,g,x,z,X,Z,n,h,opts={}){
 along(g,x,z,X,Z,w=>reading(ctx,g,w,n,h,opts))
}

export function westRoom(ctx){
 const g=workshop(ctx,'1931 western reading room')
 // The brickwork turns twice around the old west hall. Only its east
 // counterpart in the 1919 wing still has a street door.
 range(ctx,g,-46.42,9.195,-24.775,9.551,5,westCap,{pipe:-1})
 range(ctx,g,-6.957,9.648,12.296,9.993,5,westCap)
 range(ctx,g,-24.359,-6.201,-46.429,-6.151,5,westCap,{pipe:1})
 range(ctx,g,24.789,-6.388,-7.164,-6.243,7,westCap)
 range(ctx,g,-46.429,-6.151,-46.42,9.195,1,westCap,{ends:true,pipe:1})
 // At the inner return the wall extends slightly under the diagonal hall.
 g.slab([[[22.74,-5.76],[24.45,-6.674],[28.1,-1.34],[21.1,2.635]]],.039,11.276,red,k.brick)
 along(g,-24.83,13.272,-7.01,13.668,w=>crossFront(ctx,g,w,westCap+.25,false))
 for(const [a,b] of [[[-24.73,9.55],[-24.83,13.272]],[[-7.01,13.668],[-6.955,9.649]]]){
    along(g,...a,...b,w=>{masonry(g,0,low,0,w,westCap-low,c.marl);footing(g,w,westCap)})
 }
 range(ctx,g,-7.164,-6.243,-6.968,-33.16,6,westCap,{pipe:-1})
 westArcade(ctx,g)
 hip(ctx,g,-10.743,1.593,71.398,15.819,westCap,3.582,.004,{end:0,dye:slate,mitre:[17.375,8.088,.911]})
 hip(ctx,g,-15.643,-12.471,51.686,16.347,westCap+.212,3.701,Q+.021,{begin:0,e:1.012,dye:0x8c827b})
 g.emit()
}

function westArcade(ctx,g){
 // Through the windows of the west garden, five large arches and four
 // lower casements above the divided stair. This side faces Yifu's pool.
 along(g,-23.76,-32.889,-24.359,-6.201,w=>{
   const windows=[],pitch=3.651
   row(5,pitch,(x,j)=>{
     windows.push(archWindow(g,x,5.092,8.217,2.731,j%2===0,{rows:3,ornate:true,depth:.367,bars:6,breadth:.317}))
     if(j===2){
        windows.push({outline:rect(0,1.246,2.299,3.016),depth:.182,draw(){bronzeDoor(g,1.247,-.18,2.306,3.014,true)}})
        g.threshold(0,1.063,2.719,2.044)
     }else windows.push(square(g,x,1.105,1.773,2.627,3,3,j===1||j===4,c.iron,c.sand))
   })
   for(const s of sides)windows.push(square(g,s*10.211,1.876,.613,1.367,2,2,false,c.iron,c.sand))
   wallPanels(g,w,westCap,windows,0xc17453,low)
   slab(g,0,.022,-.061,w,.754,.344,0xb7a48c)
   slab(g,0,4.817,.021,w,.227,.424,c.sand)
   row(6,pitch,x=>ctx.put(g,'scroll blocks',foliate,x,8.207,0,0,.858))
   for(const s of sides){
      rainpipe(g,s*12.646,.168,.662,11.23)
      slab(g,s*3.767,.063,.873,2.177,1.206,1.982,0xc0ac92)
   }
   slab(g,0,.088,1.623,5.614,1.163,3.426,c.sand)
   for(const s of sides){
      g.frame(s*2.808,2.486,-s*Q,()=>stairs(g,0,.161,0,1.749,6,.182,.394,c.sand))
      g.frame(0,3.441,0,()=>{
         line(g,s*2.681,1.492,s*5.251,.453,0,.227,.257,stone,k.stone,.02)
         for(let j=0;j<7;j++)slab(g,s*(2.794+j*.361),.137,0,.366,1.242-.169*j,.224,c.clay)
      })
   }
   dress(g,0,.071,3.532,5.456,1.401,.316,c.grey,5,146)
   lamp(ctx,g,0,3.041,1.349,.538)
 })
}

export function eastRoom(ctx){
 const g=workshop(ctx,'1919 eastern reading room')
 // Taller windows face the lawn. A second line of the same lights faces
 // the smaller enclosed court to the east.
 range(ctx,g,27.38,24.847,26.71,43.103,5,eastCap,{pipe:-1})
 range(ctx,g,26.252,60.24,26.198,81.951,5,eastCap,{pipe:1})
 range(ctx,g,39.63,43.112,39.87,23.987,4,eastCap)
 range(ctx,g,41.41,82.459,42.14,60.31,5,eastCap,{pipe:-1})
 range(ctx,g,26.198,81.951,41.41,82.459,1,eastCap,{ends:true})
 along(g,22.782,43.109,22.479,60.039,w=>crossFront(ctx,g,w,eastCap+.273,true))
 for(const [a,b] of [[[26.71,43.103],[22.782,43.109]],[[22.479,60.039],[26.252,60.24]]]){
   along(g,...a,...b,w=>{masonry(g,0,low,0,w,eastCap-low,c.red);footing(g,w,eastCap)})
 }
 range(ctx,g,42.14,60.31,51.093,60.706,2,eastCap)
 range(ctx,g,50.9,43.24,39.63,43.112,2,eastCap)
 // The ridge at the old bronze door crosses the long north-south spine.
 g.slab([[[25.22,25.313],[27.873,25.156],[31.712,15.62],[24.623,20.815]]],.023,11.137,red,k.brick)
 g.slab([[[37.872,24.388],[40.214,24.188],[41.425,10.401],[36.918,8.775]]],.024,11.188,red,k.brick)
 g.cap([[[37.872,24.388],[40.214,24.188],[41.425,10.401],[36.918,8.775]]],11.235,0x90887a,k.slate)
 hip(ctx,g,34.327,46.73,70.682,15.176,eastCap,3.452,-Q+.014,{end:0,dye:slate,mitre:[.961,6.79,13.035]})
 hip(ctx,g,37.25,51.797,29.478,17.216,eastCap+.198,3.76,.018,{dye:0x8d817b})
 g.emit()
 eastBooks(ctx)
}

function bookFacade(g,w,n,brick=0xb36950){
 const wins=[]
 row(n,w/n,(x,j)=>{
    for(let f=0;f<3;f++){
        const lit=(j/3+f*.561)%3<1.15
        wins.push(square(g,x,1.149+3.247*f,1.339,2.169,2,4,lit,0x4d4540,0xcab89a,.218,0xa96047))
    }
 })
 wallPanels(g,w,11.153,wins,brick,.689)
 slab(g,0,.014,-.061,w,.681,.306,0xad967e)
 slab(g,0,10.802,.005,w+.043,.173,.251,0xd4c2a9)
 for(const s of sides)rainpipe(g,s*(w*.5-.337),.201,.632,10.408)
 level(g,184,()=>{
   row(n-1,w/n,(x,j)=>{
      if(j%2===0)return
      g.box(x,.69,.023,.247,9.99,.139,0xb4674e,0,k.brick)
      bead(g,x,10.457,.129,.392,.227,.323,c.sand)
   })
 })
}
function eastBooks(ctx){
 const g=workshop(ctx,'East light well')
 for(const [a,b,n] of [[[66.77,61.42],[67.64,11.91],16],[[67.64,11.91],[41.096,10.493],9],
                        [[51.016,60.698],[66.77,61.42],5],[[51.13,24.13],[50.902,43.24],6],
                        [[39.867,23.99],[51.13,24.13],3]]){
   along(g,...a,...b,w=>bookFacade(g,w,n))
 }
 g.frame(59.223,36.48,.018,()=>terrace(g,0,0,15.843,49.477,11.128,0x93897e,0xc9b59d))
 // Only the north link runs to the corner of the hall. Its lower roof
 // butts into the book stacks, preserving a full view down the well.
 g.frame(43.48,17.552,.035,()=>{
    slab(g,0,10.833,0,15.572,.321,13.44,0x968b7c,k.slate)
    for(const s of sides){
       slab(g,0,11.103,s*6.622,15.597,.367,.266,0xae6549,k.brick)
       slab(g,0,11.447,s*6.622,15.633,.111,.372,c.sand)
    }
 })
 g.flat(45.369,.136,33.615,11.733,19.633,0xb8a68c,0,k.paver)
 g.emit()
}
