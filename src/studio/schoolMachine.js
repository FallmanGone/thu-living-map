// Mechanical Engineering Hall. Align the tall entrance with the centre
// of the western teaching block, leaving the narrower roof link and the
// long northbound laboratory to its east. Qinghua Road runs along +Z.
import {
 buildings,casement,crafts,B,F,box,bead,wall,opening,reveal,area,flatRoof,band,path,joinery,
 plaque,arch,pane,trim,ribbon,dot,turn,orb,flights,candle,studs,line,segment,plumbing,level,vary,
 tint,row,lamp,local,sin,cos,hypot,round,min,max,abs,PI,TAU,Q,BOTH,IRON,WOOD,STONE,GLASS,DARK,
 brick,ivory,wheat,steel,scroll
} from './schoolCraft.js'
import {bench,edge,pathStones,paved,ribbonBed} from './schoolBeds.js'
import {jacket} from './schoolJournal.js'

import {graniteBase,headers,dentils,tablets} from './schoolEngineering.js'

const hall=buildings[67]
const L=-46.781,C=-14.716,R=17.349,N=9.558,S=26.327,X=4.245,
      zGate=S+1.047,top=13.469,rise=15.168,mid=5.817
const granite=0xd6b397,plaster=0xe9e1c8,light=0xf7eacc,
      fire=0xb45437,sienna=0x923d2d,ochre=0xd87d55,
      kiln=0x999389,cement=0xcac1ab,pier=0x918b80,
      mould=0xaea390,corn=0xebe4d2,
      gate=0x527780,sill=0x989181,blue=0x41636e,steelwork=0x513c37,
      old=0x7a5039,bar=0x935e44,rail=0x68473d,
      slate=0x635447,key=0xd0ae6a,capstone=0xbcb49d,
      copperIn=0x783e2e,sheet=0xc9c5b7,stone=0xc0ad95

function recessed(g,x,z,y,w,h){
 // Each blue leaf is a framed panel. Leaving the space below the
 // diamond lights open keeps a real view of the dark interior stair.
 B(g,x,y,z,w,h,.107,gate,.016,WOOD)
 for(const s of BOTH){
    for(const [u,v,W,H] of [[0,.192,w-.226,.584],[-.249,.899,.434,1.354],[.249,.899,.434,1.354],[0,2.369,w-.239,.52]]){
       const p=x+u
       box(g,p,y+v,z+s*.061,W,H,.044,blue,WOOD)
       trim(g,p,y+v,z+s*.081,W,H,.062,0x628592,.052,WOOD)
    }
    g.cyl(x+Math.sign(x)*.423,y+1.231,z+s*.112,.026,.026,.565,0xe4c489,6,IRON)
    for(const v of [1.234,1.783])box(g,x+Math.sign(x)*.423,y+v,z+s*.083,.076,.055,.098,0xbfa26a,IRON)
 }
}
function blueDoor(ctx,g){
 const y=1.34,w=2.379,spring=y+3.022,h=4.218
 const floor=0x64534e
 F(g,0,y,-5.417,3.642,h+.428,0x413735,WOOD)
 F(g,0,y+1.737,-5.399,1.646,2.126,0x4a4651,DARK)
 for(const s of BOTH){
    box(g,s*1.274,y,-2.729,.194,h,5.249,0x775c4d)
    box(g,s*1.138,y,-.212,.107,h,.248,gate,WOOD)
    g.frame(s*1.091,-.131,s>0?-1.894:1.792,()=>recessed(g,-s*.551,0,y,1.094,3.009))
 }
 B(g,0,y- .081,-.564,2.359,.092,1.145,0x807369,.013,14)
 for(let j=0;j<15;j++){
    const dz=-1.216-.27*j,Y=y+.161*j
    box(g,0,Y,dz,2.359,.171,.278,floor,14)
    bead(g,0,Y+.118,dz+.154,2.35,.033,.149,0x847066,WOOD)
 }
 B(g,0,spring,-.161,w,.124,.159,gate,.016,WOOD)
 B(g,0,y+h-.128,-.169,w,.133,.178,gate,.018,WOOD)
 B(g,0,spring+.093,-.121,.157,h-3.172,.147,gate,.018,WOOD)
 for(const s of BOTH){
    const cx=s*.577,Y=spring+.600
    pane(g,cx,spring+.104,-.217,.971,.988,{bars:1,high:.486,t:.057,wood:gate,k:GLASS,glass:0x52665b})
    for(const j of BOTH)line(g,cx+j*.474,Y-.476,cx-j*.471,Y+.462,-.142,.049,.041,0x7c9791,WOOD)
    dot(g,cx,Y,-.095,.076,0xbdab7c,10,IRON)
 }
 orb(g,0,y+h+.013,.474,.132,0xffe1a7,6,11)
 turn(g,0,y+h+.106,.474,[[0,.09],[.024,.146],[.079,.161],[.126,.063]],10,0x5d5148,IRON)
 lamp(ctx,g,0,5.196,.619,.344)
 lamp(ctx,g,0,3.11,-1.116,.236)
 g.threshold(0,.839,2.336,2.049,0,4.417)
}
function portico(ctx,g){
 const footprint=3.816,depth=.973
 const tread=1.34
 blueDoor(ctx,g)
 B(g,0,.093,.671,footprint,1.137,1.543,0xbbae9a,.061)
 B(g,0,1.181,.749,footprint+.024,.166,1.447,0xd1bd9f,.036)
 // The outermost treads run under the stone blocks of the two columns.
 flights(g,0,1.387,3.059,.152,tread,7,2.512,0xc6b6a1)
 for(let i=0;i<3;i++){
    const w=4.828-i*.342
    for(const s of BOTH)B(g,s*(w+3.017)*.25,.15+i*.169,3.719-.359*i,(w-3.037)/2,.168,.366,0xd2bca3,.021)
 }
 for(const s of BOTH){
    const x=s*1.681
    B(g,x,.463,1.211,.919,1.026,1.884,plaster,.041)
    B(g,x,1.456,1.204,.986,.117,1.917,light,.019)
    B(g,x,.121,1.509,1.008,.332,2.591,granite,.024)
    B(g,x,.383,1.733,.932,.137,2.094,stone,.021)
    turn(g,x,1.557,depth,[
       [0,.388],[.041,.427],[.088,.437],[.159,.402],[.188,.324],
       [.219,.303],[.254,.307],[.286,.271],[3.916,.231],
       [3.961,.251],[4.011,.249],[4.057,.293],[4.121,.322],[4.164,.347],[4.186,.367]
    ],16,plaster,STONE)
    B(g,x,5.723,depth,.792,.143,.803,light,.031)
    B(g,x,5.837,depth,.866,.098,.874,plaster,.028)
    candle(ctx,g,s*2.965,3.957,.316,1.022)
    level(g,84,()=>{
       for(const j of BOTH)scroll(g,s*2.966+j*.074,3.644,.437,j*.131,.118,.026,.051,0x443b36,IRON,9,j*.718)
    })
 }
 B(g,0,5.869,.65,4.314,.167,1.786,plaster,.036)
 B(g,0,5.993,.707,4.402,.096,1.831,light,.024)
 B(g,0,6.071,.678,4.128,.691,1.781,plaster,.031)
 bead(g,0,6.069,1.603,2.702,.667,.142,0xe2dac7)
 plaque(g,'館程工械機',0,6.381,1.622,2.136,.385,0x463b33)
 level(g,105,()=>studs(g,0,6.586,1.741,4.148,.118,.069,.196,.117,0xd3cab1))
 B(g,0,6.699,.759,4.287,.081,1.876,light,.021)
 B(g,0,6.766,.764,4.446,.141,1.913,0xdfd5be,.022)
 B(g,0,6.889,.829,4.721,.082,2.069,0xf7efd7,.025)
 B(g,0,6.969,.766,4.226,.132,1.748,0xe0d3b9,.022)
 B(g,0,7.054,.756,3.998,.476,1.529,plaster,.036)
 B(g,0,7.482,.786,3.862,.138,1.339,light,.031)
 dot(g,0,7.413,1.541,.44,0xe4dac3,24,STONE)
 arch(g,0,7.413,1.598,.438,.428,.074,.232,0xf6ebd1,STONE,24,0,TAU)
 arch(g,0,7.413,1.629,.341,.344,.027,.081,0xd3c7b4,STONE,24,0,TAU)
 level(g,84,()=>{
    for(let i=0;i<8;i++){
       const a=i*TAU/8
       line(g,.091*cos(a),7.413+.09*sin(a),.268*cos(a+.387),7.413+.269*sin(a+.387),1.606,.036,.063,0xd3c2a7)
    }
 })
 B(g,-2.977,2.386,.336,1.476,.919,.163,0x393f3f,.029,IRON)
 g.sign('能源与动力工程系',-2.981,2.923,.436,1.299,.219,0xffdfa1)
 g.sign('Department of Energy and Power Engineering',-2.988,2.653,.437,1.319,.113,0xdcc58e)
 g.frame(0,.269,0,()=>tablets(g,2.914,1.276,[['','','','']],0xbba26c))
}
// Vermilion inserts cut into the projecting pale parapet above the gate.
// The photograph shows a small pair of scrolls at the ends and a longer
// interwoven pair in the middle, echoed by the fluted strips below.
function folio(g,x,y,z,w,h){
 B(g,x,y,z,w,h,.132,fire,.019)
 trim(g,x,y,z+.068,w,h,.046,0xc46543,.041)
 level(g,146,()=>{
    for(const s of BOTH){
       const u=s*.293*w
       scroll(g,x+u,y+.577*h,z+.119,w*.132*s,h*.287,.037,.047,ochre,STONE,12,.672)
       scroll(g,x+u*.801,y+.398*h,z+.114,-w*.087*s,h*.192,.029,.039,sienna,STONE,9,1.267)
       const stem=[[x,y+.294*h],[x+.144*s*w,y+.798*h],[x+.223*s*w,y+.718*h]]
       path(g,stem,z+.107,.034,.048,ochre)
    }
    dot(g,x,y+.423*h,z+.117,min(w*.078,h*.157),0xe19160,10,STONE)
 })
}
function crown(g){
 // A nearly flat stepped crest with a shallow curved shoulder either side.
 const y=rise,upper=y+1.177
 const shape=[[-X+.249,y-.078],[X-.249,y-.078],[X-.298,y+.934],[1.89,y+.934],[1.754,y+.968],
   [1.602,upper],[-1.622,upper],[-1.769,y+.979],[-1.907,y+.934],[-X+.294,y+.934]]
 ribbon(g,shape,.247,.641,plaster,STONE)
 path(g,shape.slice(2),.071,.067,.674,light,STONE)
 folio(g,0,y+.345,.308,2.197,.503)
 for(const s of BOTH){
    folio(g,s*3.231,y+.266,.321,.679,.372)
    arch(g,s*1.491,upper-.159,.293,.057,.058,.028,.068,light,STONE,10,0,TAU)
    const x=s*(X-.798)
    // The original terracotta ornament hangs from a small white block.
    B(g,x,13.923,.191,1.494,.981,.684,plaster,.039)
    B(g,x,13.917,.23,1.472,.097,.704,light,.021)
    B(g,x,13.867,.291,.471,.203,.571,plaster,.027)
    folio(g,x,14.208,.577,1.125,.344)
    box(g,x,11.872,.423,.399,1.981,.168,sienna)
    row(3,.104,u=>g.cyl(x+u,11.894,.519,.042,.041,1.976,fire,7,STONE))
    B(g,x,11.839,.454,.386,.092,.189,0xac4c37,.017)
 }
 g.cyl(0,y+.564,-.066,.046,.033,4.695,0x746556,8,IRON)
 orb(g,0,y+5.267,-.066,.091,key,IRON,8)
 for(const s of BOTH)segment(g,[0,y+2.509,-.076],[s*1.51,y+.357,-1.397],.014,0x978472)
}
function ironlight(g,windows,shadows=true){
 headers(g,windows,0x776b61,0x9d8c7c)
 level(g,146,()=>{
   for(const [x,y,w,h,opts] of windows){
      const z=-.072,stile=opts.old?old:steelwork
      const n=h>3.661?6:h>2.635?4:3
      for(let j=1;j<n;j++){
          const Y=y+h*j/n
          F(g,x,Y,z,w,j%2?.034:.048,stile,IRON)
      }
      row(3,w*.25,u=>F(g,x+u,y+.014,z+.006,.031,h-.07,stile,IRON))
      F(g,x,y+.476*h,z+.019,w,.067,stile,IRON)
      if(shadows&&h>3){
         const y0=y+h*.524
         trim(g,x,y0,z+.041,w*.625,h*.311,.047,0x483932,.081,IRON)
      }
   }
 })
}
function mainGate(ctx,g){
 const windows=[]
 for(const s of BOTH){
    const x=s*.918
    windows.push([x,8.008,1.189,2.473,{t:.067,high:.816,bars:0,wood:steelwork,old:true,sill:true,col:plaster,dim:.287}])
    windows.push([x,11.074,1.176,2.499,{t:.067,high:.752,bars:0,wood:steelwork,dim:.616}])
 }
 const portal=opening(0,1.217,2.377,4.364)
 wall(g,2*X,.213,rise-.167,kiln,windows,[portal],{depth:.162,relief:.072})
 reveal(g,portal,0,.259,0x67584c,brick)
 ironlight(g,windows,false)
 // Two timber outer frames survive in the centre of the iron glazing.
 for(const x of [-.918,.918]){
    trim(g,x,8.047,-.016,1.127,1.867,.084,bar,.072,WOOD)
    const sash=[x,8.031,1.188,2.397,{t:.066,bars:1,high:.797,wood:bar}]
    casement(g,sash,-1,x>0?.953:.759,2)
    F(g,x,8.069,.026,.061,1.812,bar,WOOD)
    F(g,x,9.916,.023,1.164,.078,old,WOOD)
 }
 for(const s of BOTH){
    const x=s*(X-.737)
    graniteBase(g,s*(X+1.427)*.5,X-1.427,1.137,granite)
    // Paired brick pilasters run the full height of the three-storey bay.
    box(g,x,1.031,.136,1.367,13.114,.291,pier,brick)
    graniteBase(g,x,1.431,1.156,0xd0af91,.224)
    box(g,s*(X-.169),.019,-.565,.352,rise-.229,1.268,pier,brick)
    g.frame(s*X,-.546,-s*Q,()=>{
       B(g,0,rise-.516,.037,1.684,.51,.568,plaster,.029)
    })
 }
 level(g,105,()=>{
    row(37,.146,u=>F(g,u,13.721,.036,.128,.575,vary(g,0x88796b,.079)))
 })
 dentils(g,2*X+1.337,rise,plaster,.851,true)
 portico(ctx,g)
 crown(g)
}
function ironWindow(x,y,w,h,p,bars=0){
 return [x,y,w,h,{wood:steelwork,bars,t:.068,high:h>3.214?.819:.751,old:true,sill:y>7,col:0xd9c49f,dim:p}]
}
function sideWing(ctx,g,w,s){
 const n=9,opening=w/n,windows=[]
 row(n,opening,(x,j)=>{
    const width=1.138+.143*(j%3===1)
    windows.push(ironWindow(x,1.297,width,4.821,j%3===1?.38:.631))
    windows.push(ironWindow(x,9.163,width+.054,2.841,j%3===0?.735:.298))
 })
 wall(g,w,.197,top-.179,kiln,windows,[],{relief:.061,depth:.187})
 ironlight(g,windows)
 const selected=s>0?[1,7,13]:[3,9,15]
 for(const j of selected){
    const [x,y,w,h,o]=windows[j]
    trim(g,x,y+.041,-.016,w-.041,h*.693,.071,bar,.067,WOOD)
    casement(g,[x,y,w,h,{...o,wood:bar,bars:1,high:.689}],j===7||j===15?1:-1,.693+.164*cos(j),2)
 }
 graniteBase(g,0,w,1.209,granite)
 dentils(g,w+.769,top,plaster,.871,true)
 // Small paired variations in the depth of the vertical bays retain
 // the severe shape and let a raking sun show their spacing at a glance.
 row(n-1,opening,(x,j)=>{
    const outer=j===0||j===n-2
    const W=outer?.684:j%2?.472:.371
    const d=outer?.329:j%2?.211:.131
    box(g,x,1.071,d*.49,W,11.872,d,pier,brick)
    graniteBase(g,x,W+.073,1.217,granite,d-.035)
    B(g,x,12.69,d*.641,W+.113,.187,d+.112,0xc1b59d,.019)
    if((j===1&&s<0)||(j===6&&s>0))plumbing(g,x-.104,.121,d+.16,12.648,0x988977)
 })
 B(g,0,12.354,.062,w,.376,.267,cement,.019)
 box(g,s*(w*.5-.298),1.064,.046,.562,11.997,.249,0x8c8276,brick)
 if(s>0)tablets(g,-w*.5+2.272,1.394,[['','','','','']],0x89745b)
 if(s<0)tablets(g,w*.5-2.297,1.874,[['']],0xbd9343)
 if(s<0)candle(ctx,g,-w*.5+2.296,2.674,.152,.865)
 else candle(ctx,g,w*.5-2.394,2.628,.147,.893)
}

function broadWindow(x,y,w,h,dim){
 return [x,y,w,h,{wood:0x5b493d,bars:3,t:.073,high:h>3?.612:.633,extra:true,sill:true,col:0xd2c4ac,dim}]
}
function workshopDoor(ctx,g,x,w,h){
 const colour=0x5b6963
 B(g,x,.149,-.242,w+.036,h-.094,.166,0x464643,.027,IRON)
 pane(g,x,h*.764,-.137,w-.104,h*.234,{bars:5,high:0,wood:colour,t:.077,dim:.536})
 for(const s of BOTH){
    const u=x+s*w*.247
    B(g,u,.164,-.079,w*.493,h*.714,.151,colour,.012,IRON)
    pane(g,u,1.657,.059,w*.412,h*.691-1.675,{bars:2,high:.446,wood:colour,t:.059,dim:.521})
    trim(g,u,.394,.048,w*.414,1.027,.043,0x46564e,.072,IRON)
    box(g,x+s*.157,.958,.078,.043,.464,.041,0xb7a27a,IRON)
 }
 trim(g,x,.061,.026,w+.298,h+.227,.272,0x8b8471,.164)
 B(g,x,h+.193,.55,w+1.42,.149,1.641,0x555b55,.027,IRON)
 B(g,x,h+.317,.553,w+1.57,.062,1.712,0x827966,.019,IRON)
 for(const s of BOTH){
    const u=x+s*(w*.5+.173)
    B(g,u,h-.549,.082,.117,.692,.223,steel,.017,IRON)
    g.beam([u,h-.414,.151],[u,h+.234,1.221],.046,steel,5,IRON)
 }
 box(g,x,h+.077,.57,1.234,.117,.242,0xf2ce8d,6)
 lamp(ctx,g,x,h+.026,.699,.335)
}
function rear(ctx,g,w){
 const windows=[],n=19,step=(w-1.153)/n
 const entries=[-6*step,5*step]
 row(n,step,(x,j)=>{
    if(j!==3&&j!==14)windows.push(broadWindow(x,1.389,1.863,4.76,j%3===1?.421:.639))
    windows.push(broadWindow(x,8.94,1.934,2.862,j%3===1?.467:.611))
 })
 const mask=entries.map(x=>opening(x,.204,2.741,4.772))
 wall(g,w,.161,top-.112,kiln,windows,mask,{relief:.051})
 headers(g,windows)
 let prev=-w*.5
 for(const x of entries){
    const cut=x-1.497
    graniteBase(g,(prev+cut)*.5,cut-prev,1.127,granite)
    prev=x+1.497
    workshopDoor(ctx,g,x,2.753,4.981)
 }
 graniteBase(g,(prev+w*.5)*.5,w*.5-prev,1.132,granite)
 dentils(g,w+1.37,top,plaster,.787)
 for(let j=0;j<n-1;j++){
    const x=step*(j-(n-2)*.5)
    if(j%3===1){
       box(g,x,1.078,.091,.604,11.944,.276,pier,brick)
       B(g,x,12.596,.169,.701,.268,.383,mould,.012)
       plumbing(g,x+.045,.023,.379,12.536,0x847a6a)
    }
    if(j%3===0)jacket(g,x-.431,7.527,.291)
 }
 B(g,0,12.396,.052,w+.13,.347,.179,cement,.012)
}
function endWall(ctx,g,w,west){
 const windows=[]
 row(5,3.031,(x,j)=>{
    if(!west||j!==2)windows.push(ironWindow(x,1.328,1.327,4.637,.533))
    windows.push(ironWindow(x,8.984,1.422,2.982,.611))
 })
 const entry=opening(0,.209,2.637,4.069)
 wall(g,w,.157,top-.14,kiln,windows,west?[entry]:[],{relief:.051})
 ironlight(g,windows,false)
 if(west){
    workshopDoor(ctx,g,0,2.652,4.311)
    for(const s of BOTH)graniteBase(g,s*(w+2.949)*.25,w*.5-1.486,1.161,granite)
 }else graniteBase(g,0,w,1.172,granite)
 row(4,3.028,(x,j)=>{
   box(g,x,1.163,.074,.494,11.482,.253,pier,brick)
   if(j===0||j===3)plumbing(g,x+.034,.136,.361,12.627,0x978879)
 })
 B(g,0,12.396,.052,w+.13,.347,.179,cement,.012)
 dentils(g,w+1.461,top,plaster,.824)
}
function link(ctx,g){
 // A recessed lower link behind the foliage. The short white roof on
 // the east workshop remains visible behind its warmer brown decking.
 const a=R-.033,b=30.288,w=b-a,H=8.023
 const bay=(front,width)=>{
    const windows=[]
    row(5,(width-.411)/5,(x,j)=>{
       if(!front||j!==3)windows.push([x,1.011,1.815,2.25,{bars:1,high:.679,t:.069,wood:0x655243,sill:true,col:stone}])
       windows.push([x,4.604,1.824,2.326,{bars:1,high:.726,t:.072,wood:0x5c5042,sill:true,col:stone}])
    })
    const entry=opening((width-.411)/5,.135,2.096,3.136)
    wall(g,width,.21,H-.187,0xa69178,windows,front?[entry]:[])
    headers(g,windows)
    if(front){
       const x=(width-.411)/5
       graniteBase(g,-w*.25+(x-1.039)*.5,w*.5+x-1.039,.84,0xb49073)
       graniteBase(g,w*.25+(x+1.039)*.5,w*.5-x-1.039,.841,0xb49073)
       joinery(g,x,.241,-.096,2.094,3.057,0x53594d,0,2)
       trim(g,x,.174,.024,2.342,3.331,.247,0x90795d,.168)
       candle(ctx,g,x+1.359,2.622,.052,.936)
       candle(ctx,g,x-1.358,2.618,.047,.938)
       B(g,x,3.584,.591,3.149,.161,1.391,0x69634f,.039,IRON)
    }else graniteBase(g,0,w,.816,0xbf9e82)
    band(g,0,0,width,[[3.68,.015],[3.794,.117,0xbda588],[4.092,.189,0xdac2a3],[4.167,.013,0x95785f]])
    band(g,0,0,width,[[7.296,.023],[7.379,.176,0xbca588],[7.764,.293,0xd8c7a7],[7.841,.396,0xf2e1c3],[H,.413,0xd5bf9b]])
    for(const s of BOTH)plumbing(g,s*(width*.5-.373),.073,.13,7.631,0x786b57)
 }
 g.frame((a+b)/2,S-.088,0,()=>bay(true,w))
 g.frame((a+b)/2,N+.013,PI,()=>bay(false,w))
 g.frame(b,(S+15.061)/2,-Q,()=>{
    const width=S-15.123,bays=[]
    row(3,3.029,x=>{for(const y of [1.19,4.794])bays.push([x,y,1.878,2.216,{wood:0x504638,bars:2,high:.688,sill:true,col:0xd4bc92}])})
    wall(g,width,.137,H-.106,0x9a836d,bays)
    graniteBase(g,0,width,.867,0xb39c85)
    band(g,0,0,width,[[7.372,.037],[7.634,.276,0xd8c3a2],[7.886,.437,0xecdec3],[H,.441,0xd5bf9b]])
    for(const x of [-1.29,1.733])jacket(g,x,3.492,.286)
 })
 const v=(N+S)/2
 B(g,(a+b)/2,H-.287,v,w+.564,.246,S-N+.561,0x856a53,.046)
 flatRoof(g,(a+b)/2,H-.006,v,w+.113,S-N+.192,0xb09a7c)
 for(const s of BOTH){
    box(g,(a+b)/2,H-.037,v+s*(S-N)*.5,w+.066,.442,.286,0xb89f7f,brick)
    B(g,(a+b)/2,H+.387,v+s*(S-N)*.5,w+.116,.087,.383,0xd3ba95,.019)
    box(g,(a+b)/2+s*w*.5,H-.033,v,.264,.453,S-N-.167,0xb99f7f,brick)
    B(g,(a+b)/2+s*w*.5,H+.402,v,.433,.087,S-N-.179,0xdbc1a1,.021)
 }
 B(g,a+1.416,H+.041,v,1.867,.231,4.938,0x8d7661,.032)
 B(g,a+1.416,H+.26,v,1.921,.09,4.989,0xbcb3a2,.026,IRON)
}
function northLab(ctx,g){
 const H=10.362,L=30.132,R=46.786,north=-26.325,south=15.207
 const side=(east,d)=>{
    const rows=[],n=east?11:9,step=(d-1.039)/n
    const dock=east?7:3,doorX=step*(dock-.5*(n-1))
    row(n,step,(x,j)=>{
       if(j!==dock)rows.push(broadWindow(x,1.472,2.374,3.557,j%3?.724:.327))
       rows.push([x,6.272,2.418,2.676,{bars:2,t:.069,high:.469,wood:0x5b5145,sill:true,col:0xcebe9d,dim:j%2?.427:.735}])
    })
    const door=opening(doorX,.21,2.94,4.761)
    wall(g,d,.113,H-.096,0x9d9384,rows,[door],{relief:.061})
    headers(g,rows)
    workshopDoor(ctx,g,doorX,2.96,4.887)
    graniteBase(g,(doorX-1.538-d*.5)*.5,d*.5+doorX-1.538,1.163,0xc2ae96)
    graniteBase(g,(doorX+1.538+d*.5)*.5,d*.5-doorX-1.538,1.163,0xc2ae96)
    dentils(g,d+1.256,H,0xd6ccb4,.682)
    for(let i=1;i<n;i++){
       const x=(i-n/2)*step
       box(g,x,.245,.114,.416,H-.837,.283,0x898174,brick)
       B(g,x,1.016,.153,.531,.122,.342,0xc1ad91,.018)
       if(i%3===2)plumbing(g,x,.072,.388,H-.618,0xb0a08a)
    }
    if(east)for(const x of [-14.877,-12.321,3.286,15.392])jacket(g,x,5.259,.343)
 }
 g.frame(L,(north+N)/2,Q,()=>side(false,N-north))
 g.frame(R,(north+south)/2,-Q,()=>side(true,south-north))
 for(const s of BOTH)g.frame((L+R)*.5,s<0?north:south,s<0?PI:0,()=>{
   const w=R-L,rows=[]
   row(4,3.703,x=>{
     rows.push(broadWindow(x,1.472,2.382,3.553,.632))
     rows.push(broadWindow(x,6.179,2.382,2.587,.423))
   })
   wall(g,w,.059,H-.048,0x9e9483,rows)
   headers(g,rows)
   graniteBase(g,0,w,1.16,0xc2ae96)
   dentils(g,w+1.138,H,0xdbd0be,.686)
   row(3,3.703,x=>box(g,x,1.051,.117,.397,H-1.462,.26,0x888171,brick))
   for(const j of BOTH)plumbing(g,j*(w/2-.471),.057,.18,H-.548,0x8a8175)
 })
 // Close the inner return above the narrow connector's roof.
 box(g,L+.11,7.932,(south+N)/2,.311,H-8.044,south-N+.172,0x968776,brick)
 g.flat((L+R)/2,.143,(south+north)/2,R-L,south-north,0x756c5c,0,STONE)
}
function mechanical(ctx){
 const main=crafts(ctx,hall),east=crafts(ctx,hall)
 main.frame(C,zGate,0,()=>mainGate(ctx,main))
 main.frame(C,N,PI,()=>rear(ctx,main,R-L))
 for(const s of BOTH){
    const half=(R-L)*.5,w=half-X
    main.frame(C+s*(X+w*.5),S,0,()=>sideWing(ctx,main,w,s))
    main.frame(C+s*half,(S+N)*.5,-s*Q,()=>endWall(ctx,main,S-N,s<0))
 }
 main.flat(C,.167,(S+N)/2,R-L,S-N,0xa7907b,0,STONE)
 main.emit()
 link(ctx,east)
 northLab(ctx,east)
 east.emit()
}

function paleRoof(g,x,y,z,w,d){
 B(g,x,y-.279,z,w+.338,.216,d+.432,0xb9b5a4,.028)
 flatRoof(g,x,y-.033,z,w,d,sheet)
 for(const s of BOTH){
    box(g,x,y-.071,z+s*(d/2-.163),w+.014,.543,.37,capstone)
    B(g,x,y+.441,z+s*(d/2-.161),w+.141,.117,.492,0xe0d7c0,.021)
    box(g,x+s*(w/2-.173),y-.074,z,.381,.518,d-.486,capstone)
    B(g,x+s*(w/2-.171),y+.421,z,.469,.119,d-.726,0xd9cdb5,.022)
 }
}
function exhaust(g,x,y,z,a=0,dual=false){
 // White, slightly oxidised fan banks throw a very different shadow
 // from the low brown hatch covers of the old Civil Engineering Hall.
 g.frame(x,z,a,()=>{
   const W=dual?2.569:1.349
   for(const s of BOTH)box(g,s*W*.323,y-.053,0,.159,.149,1.542,0x837968,IRON)
   B(g,0,y+.071,0,W,.746,1.323,0xded7c7,.044,IRON)
   B(g,0,y+.783,0,W+.051,.061,1.367,0xc5c3b7,.023,IRON)
   level(g,146,()=>{
     for(const s of BOTH){
        box(g,0,y+.182,s*.667,W-.154,.464,.038,0x999386,IRON)
        for(let j=0;j<4;j++)bead(g,0,y+.188+j*.121,s*.724,W-.158,.039,.079,0xc6bfab,IRON)
     }
     row(dual?2:1,1.22,u=>{
        g.cyl(u,y+.815,0,.51,.516,.056,0x625f57,14,IRON)
        g.cyl(u,y+.864,0,.167,.157,.08,0xb9b19f,10,IRON)
        level(g,84,()=>{
          g.frame(u,0,0,()=>{
             for(let j=0;j<4;j++)g.frame(0,0,j*PI*.25,()=>box(g,0,y+.907,0,1.059,.021,.028,0xaaa899,IRON))
             for(let j=0;j<7;j++)g.frame(0,0,TAU*j/7,()=>{
                B(g,.31,y+.874,.061,.296,.026,.119,0x948e80,.006,IRON,.183)
             })
          })
        })
     })
   })
 })
}
function access(g,x,y,z,w,d){
 B(g,x,y-.041,z,w,.349,d,0x9f988c,.035)
 B(g,x,y+.283,z,w+.146,.107,d+.114,0xbbb7ad,.021,IRON)
 for(const s of BOTH)box(g,x+s*w*.397,y+.364,z,.053,.066,d+.172,0x8b8674,IRON)
}
function pipe(g,y,path,wide=.151,colour=0x998f80){
 for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[X,Z]=path[i]
    segment(g,[x,y,z],[X,y,Z],wide,colour)
    const n=max(1,round(hypot(x-X,z-Z)/3.374))
    level(g,105,()=>{for(let j=0;j<n;j++){
       const u=j/n
       box(g,x+(X-x)*u,y-.117,z+(Z-z)*u,wide+.137,.099,wide+.183,tint(colour,.866),IRON)
    }})
 }
}
function workshopRoofs(ctx){
 const g=crafts(ctx,hall),east=crafts(ctx,hall)
 paleRoof(g,C,top,(S+N)*.5,R-L,S-N)
 // The raised entry's roof is set into the white roof of the western
 // hall. The projecting central parapet itself belongs to the facade.
 const back=zGate-8.579,Zmid=(back+zGate)*.5
 B(g,C,top-.19,Zmid,X*2-.072,rise-top+.092,zGate-back-.041,pier,.029,brick)
 B(g,C,rise-.287,Zmid,X*2+.62,.212,zGate-back+.695,plaster,.047)
 flatRoof(g,C,rise-.053,Zmid,X*2+.082,zGate-back+.166,0xd4cdbc)
 for(const s of BOTH){
    const x=C+s*(X-.114)
    box(g,x,rise-.069,Zmid,.296,.777,zGate-back-.084,plaster)
    B(g,x,rise+.646,Zmid,.382,.087,zGate-back-.117,light,.018)
    g.frame(x+s*.12,Zmid,-s*Q,()=>dentils(g,zGate-back+.784,rise-.088,plaster,.601))
 }
 box(g,C,rise-.09,back+.13,2*X-.34,.632,.296,plaster)
 B(g,C,rise+.49,back+.138,2*X-.446,.131,.413,0xdcd4bb,.025)
 access(g,C-1.663,rise,back+2.267,1.479,1.681)
 // A little service ladder reaches the taller room from the rear.
 level(g,146,()=>{
    for(const s of BOTH){
       const x=C+2.553+s*.309
       box(g,x,top-.03,back-.213,.039,rise-top+1.297,.033,0x786755,IRON)
       segment(g,[x,rise+1.233,back-.209],[x,rise+1.139,back+.368],.048,0x8b7865)
       box(g,x,rise+.052,back+.393,.044,1.089,.043,0x857462,IRON)
    }
    for(let i=0;i<9;i++)box(g,C+2.553,top+.192+i*.307,back-.209,.661,.034,.044,0xa99073,IRON)
 })
 for(const [x,z,a,dual] of [[-39.278,11.74,.019,true],[-36.283,11.812,.019,true],[-33.564,11.764,.019,false],[-31.494,13.114,Q,true],[.811,17.834,Q,true],[5.633,14.117,Q,true],[8.166,14.078,Q,true],[11.537,11.369,.019,false]]){
    exhaust(g,x,top,z,a,dual)
 }
 for(const [x,z,w,d] of [[-42.313,17.211,1.694,2.486],[-26.814,22.758,1.994,1.416],[2.093,21.318,2.449,1.717],[13.654,20.796,1.741,3.686]])access(g,x,top,z,w,d)
 pipe(g,top+.093,[[-41.251,11.644],[-41.251,15.231],[-29.946,15.231],[-29.946,20.741],[-21.114,20.741]],.187)
 pipe(g,top+.11,[[9.943,12.117],[9.943,16.749],[3.984,16.749],[3.984,19.168],[.445,19.168]],.214,0xa19483)
 pipe(g,top+.057,[[-34.112,24.481],[-34.112,22.691],[-29.178,22.691]],.087)
 for(const x of [-43.776,-24.083,-2.662,13.699]){
    const z=x<0?11.149:13.617
    g.cyl(x,top-.067,z,.159,.15,.523,0x6b645e,8,IRON)
    g.cyl(x,top+.427,z,.21,.17,.094,0x817561,8,IRON)
 }
 const h=10.362
 paleRoof(east,38.461,h,-5.572,16.677,41.541)
 // A shallow panel breaks the line between the long laboratory and
 // the short southern bay, both visible in the aerial study.
 B(east,38.473,h+.019,6.231,16.191,.646,.268,0xc7bca6,.029)
 B(east,38.476,h+.607,6.232,16.216,.141,.377,0xd9d2c5,.021)
 for(const x of [33.784,42.731]){
    for(let j=0;j<3;j++){
       const z=-22.114+j*(x<40?6.286:8.652)
       exhaust(east,x+.379*sin(j*2.786),h,z,-Q,j!==2)
    }
    pipe(east,h+.086,[[x-1.194,-22.932],[x-1.194,1.031],[x+1.231,1.031]],.144)
 }
 access(east,36.187,h,10.633,2.556,4.923)
 access(east,42.679,h,11.117,1.417,3.992)
 access(east,38.297,h,-18.358,1.932,1.817)
 for(let i=0;i<4;i++){
    const x=35.716+i*1.293
    east.cyl(x,h-.039,3.147,.203,.188,.582,steel,9,IRON)
    east.cyl(x,h+.491,3.147,.287,.228,.097,sill,9,IRON)
 }
 g.emit()
 east.emit()
}

function roadSign(g,x,z,a=0){
 g.frame(x,z,a,()=>{
    const metal=0x594737,ground=0x69483a
    g.cyl(0,.052,0,.071,.063,2.381,metal,8,IRON)
    turn(g,0,.093,0,[[0,.141],[.039,.154],[.089,.121],[.438,.111],[.499,.065]],9,metal,IRON)
    B(g,0,2.109,0,2.232,.723,.14,ground,.067,IRON)
    for(const s of BOTH)g.frame(0,0,s>0?0:PI,()=>{
       trim(g,0,2.167,.081,2.064,.609,.028,wheat,.024,IRON)
       g.sign('清 华 路',0,2.572,.106,1.15,.276,ivory)
       g.sign('QINGHUA LU',0,2.303,.107,.873,.107,ivory)
       for(const j of BOTH)g.sign((j>0)===(s>0)?'东':'西',.838*j,2.51,.104,.167,.177,wheat)
    })
 })
}
function shade(g,x,z,w){
 // Very thin translucent-looking iron shelter visible behind the
 // ginkgo trunks in the department's photograph of Qinghua Road.
 const Y=2.528
 for(const s of BOTH){
    const u=x+s*(w*.5-.477)
    box(g,u,.15,z-.69,.079,Y-.161,.111,0x454946,IRON)
    g.beam([u,Y-.049,z-.663],[u,Y-.339,z+.94],.051,0x434643,5,IRON)
    g.beam([u,Y-.719,z-.662],[u,Y-.416,z+.74],.048,0x59563d,5,IRON)
 }
 g.frame(x,z,Q,()=>{
    line(g,-1.114,Y,.993,Y-.172,0,.127,w,0x5f7365,IRON)
    level(g,105,()=>{
       row(6,w/6,u=>line(g,-1.168,Y+.103,1.037,Y-.101,u,.064,.039,0x44524c,IRON))
       line(g,-1.163,Y+.09,-1.137,Y-.069,0,.093,w+.088,0x657366,IRON)
       line(g,1.036,Y-.079,1.056,Y-.254,0,.091,w+.126,0x465a51,IRON)
    })
 })
}
function avenue(ctx,t){
 const {tree,hedge,flowering,stone,bowl,park,cycle,post,trail}=t
 const g=crafts(ctx,hall)
 const occupied=(x,z,r=0)=>{
    if(x<-111-r||x>-5+r||z<142-r||z>210+r)return false
    const [u,v]=local(x,z,hall)
    return u>-48.491&&u<44.711&&v>4.693&&v<34.822||u>22.417&&u<51.118&&v>-28.437&&v<16.796
 }
 ctx.skipTree.push(occupied)
 ctx.skipGrass.push(occupied)
 g.frame(C,S,0,()=>{
    const w=R-L
    pathStones(g,0,1.052,w+.04,2.296,.132,0xb2a08b,true)
    paved(g,[[-4.976,1.964],[4.836,1.964],[5.12,5.213],[4.131,5.792],[-4.713,5.882],[-5.427,5.46]],.143,0xbdad9a)
    for(const s of BOTH){
       const a=s*4.15,b=s*31.896,mid=(a+b)*.5
       pathStones(g,mid,3.946,abs(b-a)+.116,3.964,.124,0xaf9f8b,true)
       edge(g,[a,5.906],[b,5.849],.157,.161,0xb9ad94,1.614,.148)
       t.bank(g,[6.833*s,4.041],[31.636*s,4.031],.142,0,1,1.593)
       t.bank(g,[6.247*s,6.274],[31.816*s,6.382],.089,0,1,1.612)
       t.bank(g,[4.926*s,2.624],[29.376*s,2.662],.142,0,1,.916)
       t.drift(g,4.121*s,4.392,.162,.347*s,1.259,1)
       t.drift(g,2.491*s,3.673,.161,-.138*s,.911,1)
       t.drift(g,s*1.941,5.19,.162,.032,.839,2)
       const patches=[[8.118,1.191,5.446,1.344],[17.932,.923,5.247,1.194],[26.47,1.214,4.464,1.182]]
       for(const [x,z,W,D] of patches){
          const u=s*x
          ribbonBed(g,area(u,z,W,D),.196,.123,stoneTrim)
          flowering(g,u,z,W-.261,D-.136,.214,round(x*3)%4,1.063)
       }
       park(g,s*13.048,1.279,7,.027*s,.157,.653,s+1)
       if(s<0){
          park(g,s*23.152,3.425,5,-.079,.146,.691)
          bench(g,s*19.468,2.121,.128,.165)
          cycle(g,s*5.331,1.616,-1.582,1,.138)
       }else{
          shade(g,s*22.931,2.483,7.368)
          park(g,s*22.882,2.486,10,.054,.151,.637,2)
          bench(g,s*9.437,2.636,-.116,.156,2.317)
       }
       bowl(g,s*3.102,2.851,s<0?'rose':'salvia',1.302,.167)
       bowl(g,s*3.694,2.694,s>0?'blue':'daisy',.977,.174)
       // Each hedge stops short of the stone landing. Let pale flowers
       // and a pair of erratics open the ends of this formal line.
       const centre=s*18.571
       ribbonBed(g,area(centre,5.087,23.251,1.461),.217,.119,0xb9aa8f)
       for(let i=0;i<19;i++){
          const x=s*(7.338+i*1.221)
          if((i===8&&s<0)||(i===6&&s>0))continue
          hedge(g,i%5===1?'privet':'box',x,4.857,1.412+.146*cos(1.673*i),i*.041,.221)
          if(i%3===0)hedge(g,i%2?'hosta':'fern',x+.241,5.239,1.253,2.432*i,.234)
       }
       for(const j of [0,1,2]){
          const x=s*(7.998+j*8.874)
          flowering(g,x,5.038,j===0?2.599:1.86,.726,.217,(j+s+1)%4,.781)
       }
       stone(g,s*6.697,4.828,1.189,1.32*s,.178,2)
       hedge(g,'sedge',s*6.314,5.159,1.291,.57,.176)
    }
    for(const [x,z,h] of [[-29.567,4.868,12.683],[-21.214,5.153,11.166],[-13.982,4.521,13.123],
       [-7.378,4.628,9.442],[7.437,5.156,11.297],[15.226,4.541,9.918],[23.664,4.936,12.864],
       [29.647,4.813,10.583],[37.826,4.883,11.717],[47.536,4.917,11.938],[54.486,4.891,10.286]]){
       tree(g,'ginkgo',x,z,h,x*.403+sin(x*.978)*1.784,0,.197)
    }
    post(g,-16.369,4.249,0,1.156,.17,.614)
    post(g,12.646,4.152,0,1.109,.166,.684)
    post(g,38.091,3.113,1,1.198,.068,.757)
 })
 g.frame(23.899,S,0,()=>{
    pathStones(g,0,1.377,12.894,2.826,.148,0xb7ac91,true)
    pathStones(g,2.237,4.246,4.121,3.236,.134,0xb8a88e,true)
    for(const [x,z] of [[-4.342,3.612],[5.74,3.922]]){
       flowering(g,x,z,3.067,1.728,.078,x<0?1:3,1.117)
       hedge(g,x<0?'privet':'box',x+.246,z-.278,1.448,.851)
       stone(g,x-.593,z+.497,1.331,.183,.049,1)
    }
    park(g,-1.673,1.408,4,.101,.161,.74)
    bowl(g,4.417,.917,'daisy',1.047,.167)
    trail(g,-2.736,5.488,5.962)
 })
 g.frame(38.336,15.183,0,()=>{
    pathStones(g,-.617,1.34,14.567,2.901,.146,0xb5ab93,true)
    park(g,-1.623,1.398,8,.055,.15,.695)
    for(const [x,z,h,k] of [[-4.992,5.17,7.174,'apple'],[3.423,7.036,8.724,'plane'],[-3.232,12.728,8.097,'cypress']]){
       tree(g,k,x,z,h,x*.653,0)
       flowering(g,x,z,4.438,1.894,.037,x<0?1:0,1.09)
       hedge(g,'box',x+.381,z+.327,1.739,1.062)
       stone(g,x-.516,z+.842,1.693,.122,.053,1)
       trail(g,x,z+1.318,5.018)
    }
    roadSign(g,3.734,15.264,-.038)
    trail(g,3.119,13.619,4.612,.269,.033,'salvia')
    post(g,5.398,9.132,0,1.137,.064,.762)
    hedge(g,'hosta',3.934,15.157,1.476,.023)
 })
 g.emit()
}
const stoneTrim=0xb6a182
function worksLane(ctx,t){
 const {tree,hedge,flowering,stone,park,post,trail}=t
 const g=crafts(ctx,hall)
 g.frame(C,N,PI,()=>{
    const w=R-L
    pathStones(g,0,1.107,w,2.328,.144,0xb5ab96,true)
    for(const s of BOTH){
       const x=s<0?-6*(w-1.153)/19:5*(w-1.153)/19
       pathStones(g,x,3.744,4.617,3.337,.129,0xb1a18c,true)
    }
    for(const [j,x] of [-28.562,-23.847,-12.282,-3.29,6.788,11.583,23.918,29.644].entries()){
       const z=3.176+.211*(j%2)
       if(j===0||j===3||j===4||j===6)tree(g,j===3?'ginkgo':j%2?'cedar':'scholar',x,z,7.937+1.418*sin(j*1.523),x*.861,j%2)
       flowering(g,x,z,4.428,1.678,.044,j%4,1.032)
       hedge(g,j%2?'yew':'privet',x-.246,z-.184,1.396,1.698*j)
       if(j===2||j===7)stone(g,x+.316,z+.863,1.377,1.293,.042,2)
       trail(g,x,z+.926,4.683)
    }
    park(g,-7.771,1.148,6,.021,.153,.639)
    park(g,11.296,1.231,4,.038,.154,.668)
    post(g,.41,3.829,1,.974,.061,.651)
 })
 g.frame(L,(N+S)/2,Q,()=>{
    pathStones(g,0,.879,S-N,1.973,.134,0xb5a995,true)
    for(const s of BOTH)flowering(g,s*5.431,.671,4.172,.851,.146,s<0?3:1,.711)
 })
 g.frame(46.773,-5.568,-Q,()=>{
    pathStones(g,0,1.026,41.737,2.178,.144,0xb2a591,true)
    for(const [j,x] of [-14.761,-6.816,1.976,15.378].entries()){
       tree(g,j===0?'scholar':j===2?'ginkgo':'cypress',x,3.112,7.768+j*.475,1.694*j,j%2)
       flowering(g,x,3.173,5.816,1.647,.047,j,1.171)
       stone(g,x+.116,3.824,1.392,.936,.041,j%3)
       trail(g,x,4.069,5.631)
    }
    park(g,-7.526,1.241,6,.079,.157,.683)
    pathStones(g,7.336,5.229,3.96,6.474,.137,0xb9a88e,true)
    post(g,12.29,2.762,1,.913,.057,.636)
 })
 g.frame(38.454,-26.316,PI,()=>{
    pathStones(g,0,.921,16.751,1.791,.136,0xb3a484,true)
    for(const x of [-5.37,3.651])flowering(g,x,.717,3.539,.832,.157,3,.783)
 })
 g.frame(30.103,-8.384,Q,()=>{
    pathStones(g,0,1.227,35.974,2.559,.139,0xad9f8a,true)
    for(const [i,x] of [-13.98,-10.117,2.773,10.763,14.141].entries()){
       flowering(g,x,2.977,2.618,1.371,.054,i%4,.981)
       if(i===1||i===3)tree(g,'cypress',x,3.117,6.754,1.743*i,1)
    }
    park(g,11.234,1.153,5,.15,.159,.721)
    pathStones(g,-3.832,4.737,3.731,4.779,.141)
    post(g,.782,2.966,0,1.074,.067,.611)
 })
 pathStones(g,23.774,8.461,12.969,2.361,.145,0xb2a58a,true)
 g.emit()
}
export function machine(ctx,t){
 mechanical(ctx)
 workshopRoofs(ctx)
 avenue(ctx,t)
 worksLane(ctx,t)
}
