// 老化学馆. Counted from the straight-on chemistry department panorama:
// eight double bays on each side, a single window flanking a high triad,
// and four shallow roof lights interrupting the south slope.
import {
 PI,Q,TAU,BOTH,abs,cos,sin,tint,level,row,box,B,F,port,area,bead,trim,hip,crest,
 eaves,plinth,stringcourse,elevation,rect,reveal,plumbing,studs,flatRoof,wall,dot,
 joinery,flights,line,ribbon,path,candle,lamp,nameplate,turn,orb,far,middle,close,
 brick,red,crimson,slates,brown,taupe,granite,steel,coal,ivory,WOOD,STONE,IRON,GLASS,DARK
} from './memorialBrick.js'
import {chimney,cooling,tablet,cornerPad,framedLettering} from './memorialLab.js'
import {chemistryCourt} from './memorialChemCourt.js'

const width=72.648,depth=20.45,cross=11.88
const buff=0xc07955,dark=0xa16047,clay=0xb76b50,lite=0xcb8c67,rust=0x9f533f
const rock=0xc2ad94,light=0xdacaba,old=0xa88f76,ink=0x56352e,wood=0x54382e
const floor=.011,first=3.051,cornice=15.682,top=15.974,shade=0x827970
const lower=[.676,1.148,1.795],upper=[4.218,7.962,11.714],win=1.066,H=2.113
const kit={wood,sill:0xcd9c74,bars:1,high:.736,strip:2,shade:.191,opening:.066,depth:.099}
const low={...kit,sill:0xa98d72,grille:true,opening:0,strip:1,dim:.714}
function pier(g,x,j,p){
 g.frame(x,0,0,()=>{
   box(g,0,first-.173,.054,.538,12.719,.396,j%4===2?clay:buff,brick)
   box(g,0,first-.126,.192,.294,11.636,.248,dark,brick)
   B(g,0,first-.234,.116,.669,.361,.534,rock,.018)
   B(g,0,14.501,.19,.402,.186,.319,rock,.019)
   B(g,0,15.521,.071,.611,.091,.453,rock,.018)
   middle(g,()=>{
      for(const s of BOTH)F(g,s*.174,3.123,.256,.041,11.328,0x8d523e,brick)
      F(g,0,11.457,.325,.115,2.738,tint(clay,.792),brick)
      B(g,0,14.702,.235,.219,.469,.037,0xbd997d,.012)
   })
   if(j%4===2&&p)plumbing(g,-.349,.181,.316,15.421,0xb5a18e)
 })
}
function labWall(g,w,n,orientation,ivy,bias=1){
 const span=w/n,windows=[],base=[],exterior=orientation==='front'
 const isEnd=orientation==='side'
 row(n,span,(x,j)=>{
    const dy=!!(j%4===1)
    for(const s of BOTH){
       const u=x+s*span*.153
       base.push([u,...lower])
       for(const y of upper)windows.push([u,y,win,H])
       if(!isEnd||abs(x)>3){
          const carried=exterior?(s<0?j%3===1:j%3!==1):j%3===1&&s===1
          if(carried){
             const post=(j+1)*bias,alt=post>2
             cooling(g,u,11.126,.153,1.021)
             if(dy||alt&&j%2===0)cooling(g,u,7.374,.147,1.039)
             if(j%3===1&&orientation!=='side')cooling(g,u,3.626,.119,.993)
          }
       }
    }
    bead(g,x,first+.033,.101,.157,11.787,.134,lite,brick)
    for(const y of [3.263,7.07,10.756]){
       middle(g,()=>{
         F(g,x,y,.017,span*.677,.524,tint(clay,.921),brick)
         trim(g,x,y,.054,span*.656,.542,.059,tint(buff,1.082),.055,brick)
         F(g,x,y+.516,.095,span*.635,.069,dark,brick)
       })
    }
    B(g,x,cornice-.126,.069,span-.391,.271,.276,clay,.018,brick)
    B(g,x,cornice+.142,.081,span-.441,.117,.334,rock,.019)
    tablet(g,x,14.868,.039,.336,.417)
 })
 elevation(g,w,.024,first-.019,0x977763,base,[],{...low,kind:STONE})
 elevation(g,w,first-.033,cornice-first+.191,clay,windows,[],kit)
 row(n+1,span,(x,j)=>pier(g,x,j,orientation!=='side'))
 plinth(g,w,.522,old,.054)
 stringcourse(g,w,first-.178,rock,.197)
 if(ivy){
    const side=orientation==='side'
    const amount=(u,v)=>{
       if(side)return .216+.41*Math.max(0,cos(.383*u+.135*v))
       const p=bias*u
       if(exterior)return .487+.381*cos(.73*p+.941)+.081*sin(v*.874)
       return .251+.242*cos(.632*p-.061*v)
    }
    ivy.cover(g,w-.224,.317,15.713,[...windows,...base],{
       name:n+bias+2,depth:.301,amount,grade:1.098
    })
 }
}

// Separate, slightly broader basement steps and splayed end blocks.
// The red waist-high cheek begins only part of the way up the stair.
function stair(g){
 const y=3.091
 B(g,0,.028,1.218,7.546,2.952,2.986,old,.051)
 B(g,0,2.932,1.24,7.677,.146,3.057,rock,.034)
 flights(g,0,2.729,6.953,1.707,y,8,2.463,0xbeac98)
 B(g,0,.049,5.493,7.532,1.688,.699,rock,.024)
 flights(g,0,5.796,7.546,.147,1.731,9,2.869,0xb4a797)
 for(const s of BOTH){
    g.frame(s*3.671,.111,Q,()=>{
       const side=[[.562,.041],[5.529,.047],[5.528,2.372],[5.167,2.566],[2.699,3.927],[.568,3.938]]
       ribbon(g,side,.246,.487,clay,brick)
       path(g,side.slice(2),.003,.182,.534,0xab624d,brick)
       middle(g,()=>{
         path(g,side.slice(2),.014,.063,.592,lite,brick)
         F(g,1.694,.772,s<0?.249:-.249,2.171,.071,0x824331,brick)
       })
    })
    g.frame(s*4.007,5.241,Q,()=>{
       const side=[[0,.051],[3.753,.051],[3.753,.341],[3.204,.348],[.368,2.099],[0,2.113]]
       ribbon(g,side,.266,.546,granite,STONE)
       path(g,side.slice(2),.014,.19,.672,0xd0bfaa)
       middle(g,()=>line(g,.167,.532,.334,2.076,.019,.057,.588,taupe,STONE))
    })
    B(g,s*4.018,.031,8.751,.766,.417,.744,rock,.058)
    B(g,s*4.018,.407,8.751,.793,.123,.784,light,.027)
    cornerPad(g,s*3.772,5.53,.746,.643,.035,2.392,buff)
    B(g,s*3.767,2.313,5.53,.778,.136,.648,lite,.021,brick)
 }
 middle(g,()=>row(5,1.211,x=>g.flat(x,3.084,1.793,.017,1.843,old,0,STONE)))
 g.threshold(0,1.572,2.394,1.644,0,3.199)
}
function vestibule(ctx,g){
 const door=rect(0,3.038,2.326,3.593)
 faceBack(g,door)
 // Inside, a dark pair of doors with star mullions in the two fanlights.
 joinery(g,0,3.041,.052,2.264,3.581,0x493128,0,2)
 for(const s of BOTH){
    const x=.516*s
    for(const j of BOTH)line(g,x-.415,6.047+j*.321,x+.415,6.047-j*.321,.201,.049,.059,wood,WOOD)
    const k=2.017*s
    cornerPad(g,k,1.079,1.546,1.427,3.056,3.366,buff)
    // Brick lining over a coarse stone base.
    box(g,k,3.995,1.091,1.538,2.213,1.506,buff,brick)
    box(g,s*1.225,3.059,1.728,.219,3.434,.227,rock)
    tablet(g,s*1.223,6.245,1.857,.229,.4,light)
    B(g,s*2.851,3.016,1.186,.576,.975,1.887,rock,.026)
    B(g,s*2.851,3.965,1.208,.543,3.604,1.794,clay,.026,brick)
    tablet(g,s*2.853,7.141,2.116,.477,.379)
    candle(ctx,g,s*2.848,6.026,2.137,1.068)
    const ac=s>0?0x4e4641:0xd1a457
    nameplate(g,k,5.449,1.873,1.223,.649,'',ac)
    if(s>0)g.sign('化學系',k,5.457,1.976,.983,.314,0xe1c38a)
    nameplate(g,k,4.884,1.881,1.212,.427)
    nameplate(g,k,4.36,1.884,1.25,.522,'',s>0?0xbfc0b7:0x496474)
 }
 B(g,0,6.429,1.073,5.235,.458,1.731,rock,.038)
 B(g,0,6.671,1.107,5.281,.927,1.697,0xd0b99d,.031)
 B(g,0,7.544,1.067,5.404,.14,1.864,light,.022)
 framedLettering(g,'化學館',0,7.087,1.926,4.216,.839,0xe9decc)
 lamp(ctx,g,0,6.17,1.233,.57)
 stair(g)
}
function faceBack(g,door){
 elevation(g,5.13,2.782,3.679,0x806653,[],[door],{kind:STONE})
 reveal(g,door,1.678,1.693,0x795b45,STONE)
 F(g,0,3.01,-.059,2.529,3.866,0x3b302d,WOOD)
}

function portal(ctx,g,ivy){
 // The entrance bay projects in shallow steps, never as far as the porch.
 for(const s of BOTH){
    const x=s*4.673
    g.frame(x,.388,0,()=>{
       const slots=upper.map(y=>[0,y,win,H])
       elevation(g,2.534,3.056,13.441,buff,slots,[],kit)
       plinth(g,2.548,3.083,old)
       cooling(g,0,11.133,.197)
       cooling(g,0,7.367,.151,.989)
       for(const a of BOTH)bead(g,a*.754,3.058,.217,.198,11.632,.213,dark,brick)
       B(g,0,14.418,.082,.758,1.941,.306,rock,.026)
       tablet(g,0,14.846,.238,.575,1.336)
       ivy.cover(g,1.865,.416,16.608,slots,{name:s+7,x:.259*s,depth:.344,amount:s>0?.805:.517,grade:.916})
    })
    box(g,s*5.811,.122,.204,.188,15.686,.571,clay,brick)
    // Upper red wings and their folded, stepped facing.
    for(const [u,z,w,h] of [[3.203,.705,1.261,16.078],[2.536,.844,.554,15.713],[2.003,.916,.279,16.61]]){
       box(g,u*s,2.811,z*.5,w,h-2.811,z,buff,brick)
       bead(g,u*s,h-.048,z+.046,w+.047,.189,.197,tint(lite,.891))
    }
    F(g,s*2.217,14.847,.978,1.017,.15,0xa56e4b,brick)
    tablet(g,2.519*s,15.281,.883,.626,.505)
    B(g,s*5.37,16.501,.086,1.168,.129,.881,rock,.018)
 }
 const bays=[]
 row(3,1.17,x=>{for(const y of [7.968,11.711])bays.push([x,y,win,H])})
 g.frame(0,.698,0,()=>elevation(g,3.983,6.291,10.649,buff,bays,[],{...kit,opening:0}))
 for(const s of BOTH){
    box(g,.582*s,7.323,.733,.134,9.309,.437,lite,brick)
    B(g,.582*s,13.933,.848,.182,2.964,.421,rock,.022)
    for(const u of [1.173,0]){
       const x=s*u
       if(!u&&s<0)continue
       trim(g,x,10.51,.729,1.054,.916,.074,lite,.063,brick)
       F(g,x,10.633,.752,.833,.648,0xb06a51,brick)
    }
 }
 // The tall centre tablet ends in a projecting faceted corbel.
 B(g,0,13.902,.742,.971,3.839,.284,0xd5bb9c,.021)
 trim(g,0,14.082,.907,.79,3.018,.142,rock,.117)
 F(g,0,14.238,.989,.518,2.772,0xb79a7a,STONE)
 for(const s of BOTH)bead(g,s*.517,16.194,.971,.19,1.529,.238,light)
 turn(g,0,15.734,.982,[[0,.021],[.169,.242],[.483,.428],[.577,.463],[.614,.424],[.883,.476]],8,old,STONE,.924)
 B(g,0,16.557,1.063,1.195,.946,.478,rock,.031)
 row(3,.314,x=>tablet(g,x,16.683,1.311,.273,.719,light))
 for(const s of BOTH)tablet(g,s*1.553,16.438,.866,.679,.714,rock)
 box(g,0,15.657,-1.391,11.906,.793,3.331,buff,brick)
 box(g,0,16.386,-1.402,10.936,.471,3.986,buff,brick)
 B(g,0,16.84,-1.358,10.978,.124,4.087,0xcbad8d,.031)
 box(g,0,16.856,-1.279,6.103,.946,4.163,buff,brick)
 B(g,0,17.749,-1.234,6.122,.136,4.214,0xc5a889,.013)
 B(g,0,17.859,-1.113,1.051,.151,3.903,lite,.022,brick)
 vestibule(ctx,g)
}
function dormer(g,x,z,a){
 // Glazed slot tucked beneath sheet metal. Depth follows the roof pitch.
 g.frame(x,z,a,()=>{
   box(g,0,15.43,-1.384,3.16,1.132,3.347,shade,IRON)
   box(g,0,16.524,-1.622,3.382,.096,4.044,0x685e54,IRON)
   B(g,0,16.594,-1.666,3.499,.058,4.249,0x776c61,.021,IRON)
   F(g,0,15.948,.319,2.969,.508,0x506673,DARK)
   middle(g,()=>{
      trim(g,0,15.945,.337,3.027,.519,.052,steel,.051,IRON)
      row(5,.495,t=>F(g,t,15.963,.383,.058,.466,0x9e8e77,IRON))
      row(4,.728,t=>g.flat(t,16.668,-1.682,.046,4.243,0x9f917f,0,IRON))
   })
 })
}
function roof(g){
 box(g,0,15.172,0,width,.244,depth,0x817265,IRON)
 hip(g,0,15.385,0,width-.244,depth-.137,49.766,0,1.943,0x7d786e,{warm:false,round:.141})
 for(const s of BOTH){
    for(const u of [11.122,21.517]){
       dormer(g,u*s,7.738,0)
       dormer(g,u*s,-7.127,PI)
    }
    chimney(g,s*21.518,15.94,8.412,1.221,.239,0x94816e)
    chimney(g,s*28.241,16.186,2.273,1.166,.356,0x594c49,false)
    chimney(g,s*9.341,16.252,4.681,.864,.288,0x60524a,false)
    chimney(g,s*17.234,16.568,-2.712,1.118,.156,0x958572,false)
    chimney(g,s*23.347,16.116,-5.279,1.216,.235,0x736e68)
 }
}

export function chemistry(ctx,g,bed,ivy){
 const wing=(width-cross)*.5
 g.frame(0,depth*.5,0,()=>{
    for(const s of BOTH)g.frame(s*(width-wing)*.5,0,0,()=>labWall(g,wing,8,'front',ivy,s))
    portal(ctx,g,ivy)
 })
 g.frame(0,-depth*.5,PI,()=>labWall(g,width,19,'rear',ivy))
 for(const s of BOTH)g.frame(s*width*.5,0,-s*Q,()=>labWall(g,depth,5,'side',s<0?ivy:null,s))
 roof(g)
 chemistryCourt(ctx,g,bed)
}
