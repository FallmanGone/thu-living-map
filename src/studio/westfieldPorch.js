// The 1919 portico, seen from the centre line of the West Field.
// In this file +x points north, +z east. The face is 30.10 m wide.
import {
  B,F,PI,Q,TAU,BOTH,IRON,WOOD,STONE,GLASS,DARK,brick,ebony,sin,cos,abs,max,min,row,list,vary,level,
  box,turn,face,bead,band,rect,arch,bow,reveal,dot,studs,line,segment,flights,plumbing,flecks,
  opening,wall,joinery,post,lamp,candle,plaque,slope,ridge,casement
} from './westfieldKit.js'

const rust=0xbf6e50,russet=0xa35a42,brickRed=0xb5674e
const tea=0xc78a61,lintel=0xb07b53
const grey=0x897b6a,leadGrey=0x605958,slate=0x786c5e
const zinc=0x575054,bronze=0x574536,ironGreen=0x39524d,green=0x5d776d
const butter=0xe6d0ae,grain=0xcdb697,washed=0xbca787
const radius=2.49,spring=6.36,span=9.471,side=15.052
export const peak=13.524,deck=4.879

function shaft(g){
 // Shallow taper, three separate rings beneath the abacus. Smooth normals
 // run up the shaft, not over the edge of the square head.
 level(g,184,()=>{
    B(g,0,0,0,.497,.144,.497,washed,.017)
    turn(g,0,0,0,[
       [.143,.245,grain,true],[.181,.24],[.209,.224],[.257,.224],[.29,.205],
       [1.03,.195,butter],[3.27,.163],[3.302,.181],[3.347,.18],
       [3.361,.156],[3.397,.188],[3.452,.217],[3.478,.243],[3.524,.24]
    ],12,butter,STONE)
    B(g,0,3.50,0,.51,.115,.51,0xe9d5b9,.016)
 })
 level(g,-184,()=>g.cyl(0,0,0,.217,.184,3.603,butter,6,STONE))
}
function juliet(g){
 // A panel of the terrace grille. Keep the badge in the middle of each
 // cross separated from its folded wrought-iron frame.
 for(const y of [.065,.827])box(g,0,y,0,2.165,.066,.074,ironGreen,IRON)
 level(g,184,()=>{
    for(const s of BOTH)post(g,1.061*s,.06,0,.064,.836,.073,ironGreen)
    line(g,-1.052,.096,1.052,.859,.013,.048,.052,ironGreen,IRON)
    line(g,1.052,.096,-1.052,.859,.022,.046,.054,ironGreen,IRON)
    row(11,.175,u=>F(g,u,.123,.003,.027,.705,ironGreen,IRON))
 })
 level(g,84,()=>{
    arch(g,0,.468,.062,.179,.182,.041,.034,0x36473e,IRON,14,0,TAU)
    for(const s of BOTH){
       const xx=.399*s
       line(g,xx,.295,xx+.265*s,.447,.049,.038,.034,green,IRON)
       line(g,xx,.639,xx+.265*s,.447,.049,.038,.034,green,IRON)
       dot(g,.851*s,.462,.043,.048,washed,8)
    }
    dot(g,0,.469,.073,.071,0xb99761)
 })
}
function landings(ctx,g){
 // Bottom edges meet a very shallow pavement apron; the three treads
 // are wider than the square end piers they carry.
 const floor=.595
 box(g,0,.024,38.783,30.275,.561,4.622,0xaf9b82)
 box(g,0,.469,38.863,30.451,.124,4.553,0xd0bb9e)
 flights(g,0,41.078,30.599,.133,.597,3,.919,0xcaba9e)
 row(12,2.541,(x,i)=>{
    ctx.repeat('Doric',shaft,g,x,floor,40.533)
    level(g,105,()=>{
       if(i===2||i===9)box(g,x,1.207,40.753,.221,.333,.044,ironGreen,IRON)
    })
 })
 for(const s of BOTH){
    const x=s*14.789
    box(g,x,.528,38.82,.436,3.709,.583,washed)
    ctx.repeat('Doric',shaft,g,x,floor,40.529)
    ctx.repeat('Doric',shaft,g,x,floor,37.243)
    B(g,x,3.924,38.82,.612,.274,.779,grain,.034)
 }
 // Outer edge, middle landing and stair returns have separate outlines.
 // The stairs pass through openings in the floor, not a solid soffit.
 box(g,0,4.163,39.833,30.06,.57,2.085,0xaf9982)
 box(g,0,4.721,39.941,30.416,.163,2.462,butter)
 box(g,0,4.199,37.752,16.897,.672,2.038,washed)
 for(const s of BOTH)box(g,14.657*s,4.189,37.752,1.019,.68,2.053,grain)
 band(g,0,40.909,30.44,[[4.163,-.271],[4.162,.041],[4.311,.036],[4.387,.134,washed],[4.611,.126],[4.685,.237,washed],[4.737,.237]],butter)
 level(g,146,()=>{
    row(12,2.541,x=>box(g,x,4.103,39.819,.346,.135,2.073,washed))
    row(13,2.33,x=>F(g,x,4.392,41.047,.017,.226,0xac977d,STONE))
    row(2,1.357,z=>box(g,0,4.103,39.884+z,29.92,.105,.164,0xab9578))
    box(g,0,4.141,39.891,29.66,.099,1.894,0x82725d)
    row(3,6.653,(x,i)=>{
        box(g,x,4.024,39.08,.404,.11,.389,bronze,IRON)
        box(g,x,3.919,39.08,.32,.114,.308,0xffe1a9,6)
        lamp(ctx,g,x,3.868,39.057,.628)
    })
 })
 // The diagonal stairs were visible even before the major renovation.
 for(const s of BOTH){
    g.frame(11.084*s,37.735,s>0?PI:0,()=>{
       const start=2.817,end=-2.734,T=24,p=(start-end)/T
       const rise=(deck-floor)/T
       level(g,146,()=>row(T,p,(u,i)=>{
          const x=u+(end+start)*.5
          box(g,x,floor+i*rise,0,p+.009,rise,1.89,0xa58a71)
          box(g,x-.025,floor+(i+1)*rise-.031,0,p+.058,.054,1.936,0xd2bda1)
       }))
       line(g,end,floor-.123,start,deck-.265,0,.381,1.806,0x8b7863)
       // A sloping stringer carries the guard. The half-landing stops
       // just inside the opening so the last riser cannot cut through it.
       box(g,start,deck-.181,0,.279,.194,1.919,grain)
       for(const v of BOTH){
          const z=v*.981
          line(g,end,floor,start,deck,z,.164,.127,ironGreen,IRON)
          line(g,end,floor+.865,start,deck+.855,z,.079,.109,ironGreen,IRON)
          level(g,146,()=>row(21,(start-end)/21,(x,i)=>{
            post(g,x+(start+end)/2,floor+(i+.5)*(deck-floor)/21,z,.044,.861,.045,ironGreen)
          }))
       }
    })
 }
 // Two holes in the roof of the portico take the descending flights.
 g.flat(0,deck+.019,37.775,16.972,2.121,0xb8ac91,0,13)
 g.flat(0,deck+.022,39.872,30.153,2.285,0xb4a58d,0,13)
 row(12,2.535,(u,i)=>{
    const x=i===0?-14.44:i===11?14.44:u
    box(g,x,deck,40.792,.337,.818,.425,grain)
    level(g,184,()=>B(g,x,deck+.808,40.792,.413,.084,.49,butter,.017))
 })
 for(const s of BOTH){
    box(g,s*14.792,deck,40.797,.695,.879,.512,washed)
    box(g,s*14.785,deck+.845,40.797,.825,.113,.639,butter)
    box(g,s*14.832,deck,38.384,.445,.834,3.778,washed)
    box(g,s*14.832,deck+.817,38.384,.497,.137,3.862,butter)
 }
 row(11,2.535,x=>ctx.repeat('Portico grille',juliet,g,x,deck+.036,40.801,0,1.03))
 box(g,0,deck+.925,40.792,29.956,.072,.136,ironGreen,IRON)
}
function duskWindow(g,x,i){
 const ys=spring,d=.229
 const opening=bow(x,ys,radius,radius,24)
 reveal(g,opening,.003,d,0x8c4938,brick)
 face(g,opening,[],-d,[0x4b6064,0x506779,0x57696b][i],GLASS)
 level(g,267,()=>{
    arch(g,x,ys,.052,radius,radius,.288,.084,russet,brick,24)
    arch(g,x,ys,-.118,radius-.145,radius-.145,.138,.127,0x4a3937,IRON,24)
 })
 level(g,-267,()=>arch(g,x,ys,.052,radius,radius,.288,0,russet,brick,12))
 bead(g,x,ys-.213,.093,5.49,.207,.316,0xae704f,brick)
 level(g,267,()=>{
    // Steel sashes are square at the bottom. Their last pane is trimmed by
    // the circular reveal instead of stretching an entire arch texture.
    row(7,radius/4,(dx,j)=>{
       const h=Math.sqrt(radius*radius-dx*dx)
       bead(g,x+dx,ys,-.087,j%2?.082:.046,h-.039,.125,0x493f39,IRON)
    })
    for(const h of [.118,.778,1.461,2.116]){
       const u=Math.sqrt(radius*radius-h*h)
       bead(g,x,ys+h,-.07,u*1.98,.068,.143,0x473c35,IRON)
    }
 })
 level(g,105,()=>{
    // Alternating flat ends in the brick arch.
    const n=35
    for(let j=0;j<n;j++){
       const a=(j+.049)*PI/n,b=(j+.942)*PI/n
       const p=(u,r,z=.061)=>[x+r*cos(u),ys+r*sin(u),z]
       g.quad(p(a,radius),p(a,radius+.28),p(b,radius+.28),p(b,radius),vary(g,brickRed,.093),STONE)
       g.quad(p(a,radius),p(b,radius),p(b,radius,-.046),p(a,radius,-.046),0x854432,STONE)
    }
    for(const s of BOTH)for(const k of [1,2]){
       const u=x+s*.622*(k-.5)
       for(const y of [.156,.804])F(g,u,ys+y,-.155,.487,.159,0x75928f,DARK)
    }
    line(g,x-2.67,ys-.053,x+2.67,ys-.053,.067,.058,.187,0xce8962,brick)
 })
}
function crestWall(ctx,g){
 const eave=8.934
 const outline=[[-side,.475],[side,.475],[side,eave]]
 for(const x of [span,0,-span])outline.push([x+4.29,eave],[x,11.042],[x-4.29,eave])
 outline.push([-side,eave])
 const fan=list(3,i=>bow((i-1)*span,spring,radius,radius,24))
 const entry=rect(0,.559,2.085,3.051)
 face(g,outline,[...fan,entry],0,rust,brick)
 flecks(g,0,.491,.0,2*side,8.38,rust,[...fan,entry],.049)
 reveal(g,entry,.01,.347,0x83422f,brick)
 joinery(g,0,.562,-.309,2.088,3.068,bronze)
 level(g,146,()=>{
    for(const s of BOTH)B(g,s*1.157,.552,.038,.248,3.181,.238,washed,.027)
    B(g,0,3.654,.019,2.714,.211,.327,grain,.024)
    plaque(g,'体育馆',0,3.263,-.142,1.266,.31,0xd7bf8c,0x483e32)
    for(const s of BOTH){
       candle(ctx,g,s*1.562,2.679,.026,.913)
       box(g,s*4.406,1.232,.084,2.16,1.627,.189,0x5b4d40,WOOD)
       F(g,s*4.406,1.303,.184,1.963,1.456,0x9c9583,STONE)
       row(3,.572,x=>F(g,s*4.406+x,1.519,.208,.508,1.083,vary(g,0xe4d6b8),STONE))
    }
 })
 row(3,span,(x,i)=>{
    duskWindow(g,x,i)
    for(const s of BOTH){
       const u=x+s*4.321
       line(g,u,eave-.018,x,11.042,.057,.156,.302,0xa35a44,brick)
       line(g,u,eave+.056,x,11.145,.065,.095,.373,0xd09e80,STONE)
       level(g,146,()=>{
          for(let j=0;j<12;j++){
             const a=(j+.023)/12,b=(j+.961)/12
             line(g,x+4.32*s*a,11.168-2.11*a,x+4.32*s*b,11.168-2.11*b,
                    .086,.092,.385,vary(g,0xd6ac91,.066),STONE)
          }
       })
       const p=[x,11.138,.026],q=[x,11.146,-4.536],v=[u,eave+.081,.032]
       const A=s>0?v:q,D=s>0?q:v
       slope(g,A,D,p,[p[0]+.001*s,p[1],p[2]],0x887766,{warm:false,rolls:false})
       level(g,146,()=>segment(g,v,p,.083,0xcba37b))
       level(g,146,()=>segment(g,v,q,.11,0x6b5f54))
    }
    level(g,184,()=>{
        box(g,x,11.068,-2.146,.138,.133,4.677,leadGrey,IRON)
        box(g,x,11.114,.107,.318,.105,.365,grain)
    })
 })
 // The four metal rosettes under the stone stops provide the return for
 // the diagonal iron ties. A narrow shadow line runs behind all three.
 for(const x of [-13.688,-3.988,3.988,13.688]){
    level(g,267,()=>g.frame(x,0,0,()=>{
       g.beam([0,7.192,.077],[0,8.278,.883],.066,bronze,6,IRON)
       g.beam([0,8.278,.883],[0,8.413,.083],.059,ironGreen,5,IRON)
       tileDot(g,0,7.156)
       level(g,146,()=>g.beam([0,7.516,.026],[0,7.842,.564],.045,bronze,5,IRON))
    }))
 }
 for(const x of [-2*span*.77,-span*.5,span*.5,2*span*.77]){
    box(g,x,8.03,.074,.789,.938,.268,rust,brick)
    box(g,x,8.932,.089,.846,.109,.337,grain)
 }
 for(const x of [-span*.5,span*.5])box(g,x,8.032,.072,4.283,.188,.252,russet,brick)
 for(const s of BOTH){
    box(g,s*13.426,8.047,.073,3.261,.193,.282,russet,brick)
    box(g,s*14.694,.416,.018,.726,7.821,.183,brickRed,brick)
    plumbing(g,s*14.216,.451,.224,8.273,0x6e5241)
 }
}
function tileDot(g,x,y){
 dot(g,x,y,.119,.24,bronze,12)
 level(g,146,()=>{
   arch(g,x,y,.154,.159,.159,.063,.067,0x876343,IRON,16,0,TAU)
   for(let i=0;i<6;i++)line(g,x,y,x+.164*sin(i*PI/3),y+.164*cos(i*PI/3),.162,.028,.026,0xb6855a,IRON)
 })
}
function spine(g){
 const z=27.738,D=9.056,eave=8.853
 // The rear slope and the slightly steeper, shallow monitor meet along a
 // dark folded ridge. The lower apron has neither vents nor false dormers.
 for(const s of BOTH){
    g.frame(0,z,s<0?PI:0,()=>{
       const lip=s>0?8.829:D
       slope(g,[-side,eave,lip],[side,eave,lip],[side,peak,0],[-side,peak,0],s>0?grey:0x8c7863,{warm:false})
       if(s<0){
         band(g,0,D-.384,30.188,[[8.383,-.08],[8.425,.37,0x684332],[8.621,.314,russet],[8.765,.452,slate],[8.907,.442,grey]],tea,brick)
         level(g,146,()=>studs(g,0,8.391,D+.021,29.742,.732,.158,.738,.223,grain))
         box(g,0,8.742,D+.042,30.187,.139,.173,zinc,IRON)
         box(g,0,8.842,D+.139,30.23,.069,.091,0xb49c78,IRON)
         level(g,146,()=>row(19,1.576,x=>box(g,x,8.691,D+.083,.062,.198,.159,leadGrey,IRON)))
       }
    })
 }
 const light=(x,t,y=0)=>[x,peak+.345-5.266*t/D+y,z+t]
 const X=12.469
 // Split panes avoid an unbroken mirror and give the clerestory a copper
 // lining on the shaded edge. The two end cheeks close the raised strip.
 for(let j=0;j<19;j++){
    const x=X*(j/9.5-1),v=x+X/9.5
    g.quad(light(x,3.411),light(v,3.411),light(v,.186),light(x,.186),vary(g,0x577777,.123),DARK)
 }
 for(const s of BOTH){
   g.quad(light(X*s,.128),light(X*s,.128,-.354),light(X*s,3.41,-.14),light(X*s,3.41),zinc,IRON)
   segment(g,light(X*s,.106,.047),light(X*s,3.443,.048),.174,zinc)
 }
 level(g,184,()=>{
   row(39,X/19,x=>segment(g,light(x,.162,.038),light(x,3.409,.032),.067,zinc))
   for(const t of [.91,1.704,2.527]){
      const [,y,Z]=light(0,t,.073)
      box(g,0,y-.031,Z,X*2,.063,.079,ironGreen,IRON)
   }
 })
 for(const t of [.091,3.441]){
    const [,y,Z]=light(0,t)
    box(g,0,y-.139,Z,25.137,.239,.207,zinc,IRON)
    level(g,146,()=>box(g,0,y+.077,Z+.059,25.108,.053,.126,0x9e9684,IRON))
 }
 box(g,0,peak-.062,z-.026,25.08,.484,.386,zinc,IRON)
 box(g,0,peak+.337,z-.04,25.33,.134,.644,0x6d6b60,IRON)
 level(g,146,()=>{
    row(23,1.082,x=>B(g,x,peak+.316,z-.044,1.063,.143,.671,vary(g,0x867f70),.021,IRON))
    row(71,.354,x=>bead(g,x,peak-.026,z-.236,.055,.328,.071,leadGrey,IRON))
 })
 for(const s of BOTH){
   box(g,13.685*s,peak-.053,z,2.435,.227,.269,0xa6937f)
   g.frame(side*s,z,-s*Q,()=>{
      const X=9.007,base=8.235,y=9.24,Y=14.004
      const shape=[[-X,base],[X,base],[X,y],[.291,Y],[-.291,Y],[-X,y]]
      face(g,shape,[],.209,rust,brick)
      face(g,shape,[],-.232,russet,brick)
      reveal(g,shape,.209,.441,russet,brick)
      for(const p of BOTH){
         const a=X*p
         line(g,a,y-.319,.107*p,Y-.441,.231,.303,.261,rust,brick)
         line(g,a,y+.042,.107*p,Y+.036,0,.191,.624,0xd4c0a7,STONE)
         level(g,146,()=>{
           for(let j=0;j<11;j++){
             const lo=(j+.012)/11,hi=(j+.989)/11
             line(g,a*lo,Y+.064-(Y-y)*lo,a*hi,Y+.064-(Y-y)*hi,
                      .03,.223,.621,vary(g,0xd7c6ad,.064),STONE)
           }
         })
      }
      box(g,0,Y-.203,0,.575,.416,.503,0xc6ae90)
      B(g,0,Y+.121,0,.653,.194,.661,0xe1d2bc,.027)
      // A single brick spine is visible in the triangular side wall above
      // the adjoining roof. Keep it back from the terrace stairs.
      box(g,0,11.418,.236,.43,2.411,.218,0x9f5944,brick)
      level(g,105,()=>{
        for(let j=0;j<13;j++)F(g,0,11.436+j*.18,.359,.429,.159,vary(g,0xbd775b),STONE)
      })
   })
 }
}
function balcony(ctx,g){
 const w=2.158
 B(g,0,3.482,.266,w+.37,.187,.897,grain,.032)
 row(2,1.914,x=>B(g,x,3.127,.139,.184,.377,.378,washed,.022))
 level(g,146,()=>{
    for(const y of [3.723,4.582])box(g,0,y,.654,w,.062,.071,bronze,IRON)
    for(const s of BOTH)box(g,s*1.032,4.581,.331,.067,.064,.708,bronze,IRON)
    row(11,.204,(x,i)=>{
       if(abs(x)<.26)return
       post(g,x,3.724,.65,.038,.866,.042,bronze)
       if(i%2===0)dot(g,x,4.484,.702,.051,grain,7)
    })
    arch(g,0,4.133,.709,.25,.327,.039,.036,bronze,IRON,18,0,TAU)
    dot(g,0,4.132,.715,.068,grain,8)
 })
 for(const s of BOTH){
    box(g,s*.903,.543,.054,.216,2.964,.228,grain)
    B(g,s*.9,3.139,.062,.331,.174,.284,butter,.029)
    candle(ctx,g,s*1.364,2.75,.147,.964)
 }
 B(g,0,3.278,.081,2.24,.233,.344,butter,.034)
 box(g,0,.091,.581,2.911,.463,1.156,washed)
 B(g,0,.473,.571,3.067,.131,1.311,0xd9c6aa,.025)
 flights(g,0,1.209,3.121,.137,.602,3,1.164,grain)
 g.threshold(0,2.41,2.935,2.391,0,2.881,2)
}
function wingFront(ctx,g,w,s){
 const pitch=(w-1.173)/5,windows=[]
 const opts={wood:0x503934,t:.084,high:.639,bars:2,extra:true,sill:.261,col:0xb18367}
 row(5,pitch,(x,i)=>{
    if(i!==2)windows.push([x,1.283,1.632,1.532,{...opts,high:.523}])
    windows.push([x,i===2?3.671:4.571,1.543,i===2?3.012:2.114,{...opts,high:.694}])
    if(i!==2){
       level(g,184,()=>{
          bead(g,x,3.751,.038,1.534,.734,.045,vary(g,0xdbb797,.038))
          bead(g,x,3.704,.066,1.717,.087,.086,washed)
          F(g,x,6.733,.047,1.712,.238,lintel,brick)
          row(9,.183,X=>F(g,x+X,6.753,.061,.167,.199,vary(g,0xbf8862),STONE))
       })
    }
 })
 const door=opening(0,.572,1.616,2.727)
 wall(g,w,.411,7.725,tea,windows,[door],{depth:.181,relief:.055})
 reveal(g,door,.009,.271,0x865339,brick)
 joinery(g,0,.571,-.238,1.618,2.736,ebony)
 balcony(ctx,g)
 box(g,0,.012,.023,w+.096,.468,.102,0xb39b86)
 band(g,0,.0,w,[[.436,-.012],[.471,.164,0xc2ac91],[.537,.166,grain],[.599,0,butter]])
 band(g,0,0,w,[[3.235,-.01],[3.283,.101,russet],[3.361,.119,0xa4674d],[3.39,.01,lintel]],lintel,brick)
 for(const x of [-w*.5+.29,w*.5-.349])plumbing(g,x,.156,.184,7.611,0x694d40)
 const skip=[...[[-.02,.51,2.676,3.296]],...windows]
 // The vine on the northern bay reaches the eaves, leaving the side door
 // in a pocket of shade. The other is only a few long strands.
 ctx.ivy.cover(g,w-.448,.684,7.739,skip,{
    name:3+s,depth:.195,grade:1.128,edge:-.244,
    amount:(x,y)=>s>0?min(1.39,.287+.163*y+.092*cos(.5*x)):max(0,.228-.101*x+.042*y)
 })
 if(s<0)casement(g,windows[2],-1,.903,1)
}
function wingEnd(ctx,g,w,s){
 const windows=[]
 row(5,(w-1.036)/5,(x,j)=>{
    const wide=j===2
    windows.push([x,1.244,wide?1.811:1.497,1.577,{bars:2,high:.484,t:.086,extra:true,sill:.325,col:grain}])
    windows.push([x,4.342,wide?1.812:1.441,2.359,{bars:2,high:.724,t:.088,extra:true,sill:.331,col:grain}])
    level(g,184,()=>bead(g,x,3.607,.04,wide?1.81:1.441,.628,.062,0xdebf9d))
    level(g,105,()=>{
       for(const Y of [2.852,6.721])row(11,.166,u=>F(g,x+u,Y,.044,.147,.224,vary(g,lintel,.15),STONE))
    })
 })
 wall(g,w,.412,7.795,tea,windows,[],{relief:.058,depth:.217})
 box(g,0,.037,.022,w+.097,.452,.236,washed)
 bead(g,0,.464,.191,w+.211,.123,.26,grain)
 bead(g,0,3.312,.079,w+.19,.134,.122,0xa16346,brick)
 for(const q of BOTH){
    const u=q*(w/2-.449)
    plumbing(g,u,.22,.164,7.528,0x695448)
    if(s<0){
       const X=q*(w/2-2.426)
       ctx.ivy.cover(g,4.242,.634,7.64,windows,{name:14+q,grade:.989,depth:.187,x:X,amount:q>0?.745:.662})
    }
 }
 if(s<0)casement(g,windows[5],1,1.165,2)
}
function wings(ctx,g){
 for(const s of BOTH){
   const w=s>0?18.837:21.367,d=s>0?17.748:17.441
   const x=s*(side+w*.5),z=s>0?27.942:27.621
   const eave=8.128,rise=3.774,E=d*.5+.811
   g.frame(x,z,0,()=>{
     g.frame(0,d/2,0,()=>wingFront(ctx,g,w,s))
     g.frame(s*w/2,0,-s*Q,()=>wingEnd(ctx,g,d,s))
     const clear=s>0?11.025:14.42
     g.frame(s*(w-clear)/2,-d/2,PI,()=>wingEnd(ctx,g,clear,1))
     box(g,0,eave-.371,0,w+.321,.253,d+.476,0x8d5b43,brick)
     box(g,s*.328,eave-.185,0,w+.846,.212,d+1.56,0x62483b,WOOD)
     // Only the outboard end is hipped. The high shoulder goes straight
     // into the central gable, so the inside edge does not form a valley.
     const L=-s*w/2,R=s*(w/2+.832),T=R-s*(E-.36)
     for(const t of BOTH){
        const [A,D]=s*t>0?[L,R]:[R,L],P=A===L?L:T,U=D===L?L:T
        slope(g,[A,eave,E*t],[D,eave,E*t],[U,eave+rise,0],[P,eave+rise,0],grey,{warm:false})
        g.frame(s*.399,t*E,t>0?0:PI,()=>{
           band(g,0,0,w+.873,[[7.834,-.828],[7.961,-.034,0x615144],[8.067,.054,zinc],[8.123,.025,grey]])
           level(g,146,()=>studs(g,0,7.545,-.195,w+.593,.728,.154,.718,.302,0x824c31,WOOD))
        })
        ridge(g,[R,eave,E*t],[T,eave+rise,0],0x806e59,.19,.463)
     }
     g.frame(R,0,-s*Q,()=>{
        slope(g,[-E,eave,0],[E,eave,0],[.001,eave+rise,-abs(T-R)],[-.001,eave+rise,-abs(T-R)],grey,{warm:false})
        band(g,0,0,E*2,[[7.747,-.841],[7.944,.028,0x574838],[8.047,.08,zinc],[8.132,.074,slate]])
        level(g,184,()=>studs(g,0,7.517,-.147,E*2-.352,.744,.127,.778,.33,0x86563a,WOOD))
     })
     ridge(g,[L,eave+rise,0],[T,eave+rise,0],0x84715b,.227,.492)
   })
 }
}
export function loggia(ctx,g){
 g.frame(0,-1.26,-Q,()=>{
    g.frame(0,36.733,0,()=>crestWall(ctx,g))
    landings(ctx,g)
    spine(g)
    wings(ctx,g)
    g.threshold(0,41.99,3.181,5.273,0,3.206,2)
    // Brick stack seen above the north junction on the winter elevation.
    box(g,15.966,8.752,24.918,1.182,5.072,.944,tea,brick)
    for(const [y,w,d,c] of [[13.481,1.29,1.05,lintel],[13.797,1.381,1.186,leadGrey],[13.927,1.194,1.018,leadGrey]])
      box(g,15.966,y,24.918,w,.143,d,c,brick)
    g.flat(15.966,14.084,24.918,.94,.714,0x302e2c,0,IRON)
 })
}
