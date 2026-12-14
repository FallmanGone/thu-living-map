// 清华学堂. The 1911 west door looks diagonally towards the sundial.
// Keep the offset of the two later eastern wings in both the court and
// the skyline. Do not mirror the inscription on the second door.
import {
 buildings,crafts,port,B,F,box,bead,wall,opening,face,reveal,rect,flatRoof,band,joinery,arch,bow,
 trim,ribbon,dot,scroll,turn,orb,flights,candle,studs,segment,plumbing,hip,ridge,slope,level,
 vary,tint,row,list,mix,lamp,sin,cos,sqrt,hypot,round,min,max,abs,atan2,PI,Q,BOTH,IRON,WOOD,
 STONE,GLASS,DARK,ebony,elm,copper,plum,brick,porcelain,ivory,wheat,buff,ash,flint,flintShadow,
 lead,gild
} from './schoolCraft.js'

const grey=0x858180,shadow=0x656161,brickwork=0x898481,stone=0xeee5d5,
      brickRed=0xb5593e,clay=0xc16342,glaze=0xa94734,white=0xfdf8eb,
      granite=0x9a938c, sill=0xf2e8d5
const base=1.122, ledge=10.191, eave=10.947, apex=14.839
const O=[[-54.44,-22.39],[-54.44,12.26],[-42.31,22.39],[45.84,22.39],[54.43,12.45],[54.43,-20.91]]
const I=[[-42.4,-22.39],[-42.4,9.55-12.89*10.13/12.13],[-29.51,9.55],[31.98,9.55],[41.6,9.55-9.62*9.94/8.59],[41.6,-20.91]]
export const hall=buildings[458], outer=O, inner=I
export const diagonal=(i=1)=>({x:(O[i][0]+O[i+1][0])*.5,z:(O[i][1]+O[i+1][1])*.5,a:atan2(O[i+1][1]-O[i][1],O[i+1][0]-O[i][0])})

function parallel(points,q){
 const slopes=[]
 for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[X,Y]=points[i]
   const m=hypot(X-x,Y-y)
   slopes.push([(y-Y)/m,(X-x)/m])
 }
 return points.map(([x,y],i)=>{
   const [a,b]=slopes[max(0,i-1)],[u,v]=slopes[min(slopes.length-1,i)]
   const t=q/(1+a*u+b*v)
   return [x+(a+u)*t,y+(b+v)*t]
 })
}
function plinth(g,w){
 box(g,0,.024,-.134,w+.009,base-.061,.413,granite)
 band(g,0,0,w+.028,[[.134,.083],[.393,.083,flint],[.459,.034,ash],[.989,.034,granite],[.993,.122,buff],[1.096,.122,stone],[base,.015,white]])
 level(g,84,()=>{
   const n=max(2,round(w/1.87))
   row(n-1,w/n,u=>F(g,u,.46,.042,.02,.526,0x685e53,STONE))
   row(n-1,w/n,u=>F(g,u,.167,.089,.018,.214,0x6f6458,STONE),w/n*.446)
 })
}
function cornice(g,w,back=false){
 box(g,0,ledge-.061,-.121,w+.029,eave-ledge+.065,.367,stone)
 band(g,0,0,w+.183,[
   [ledge-.163,.006],[ledge-.143,.132,wheat],[ledge-.093,.143,white],[ledge-.064,.08,porcelain],
   [ledge+.109,.079,wheat],[ledge+.134,.232,buff],[ledge+.203,.232,white],
   [ledge+.259,.156,wheat],[ledge+.384,.16,stone],[ledge+.46,.432,ash],[ledge+.578,.475,stone],
   [ledge+.614,.532,wheat],[ledge+.704,.567,white],[eave,.486,buff]
 ])
 level(g,back?65:105,()=>{
    studs(g,0,ledge+.273,.391,w-.251,.291,.154,.224,.156,ivory)
    bead(g,0,ledge+.472,.504,w+.1,.043,.064,tint(stone,.892))
 })
}
function rusticated(g,x,y,z,w,h,col=grey){
 box(g,x,y,z-.042,w,h,.238,tint(col,.804),brick)
 const n=round(h/.44),dy=h/n
 level(g,184,()=>{
   for(let i=0;i<n;i++)bead(g,x,y+i*dy+.023,z+.121,w-.025,dy-.032,.062,vary(g,col,.04),brick)
 })
 level(g,-184,()=>F(g,x,y,z+.08,w,h,col,brick))
}
function pier(g,x,w=.944){
 rusticated(g,x,base,-.031,w,ledge-base)
 band(g,x,.09,w+.08,[[9.48,0],[9.49,.051,buff],[9.581,.062,white],[9.622,.133,ivory],[9.758,.133,stone],[9.812,.224,wheat],[9.885,.231,porcelain],[10.038,.099,ivory]],stone,STONE,.108)
 level(g,84,()=>{
    B(g,x,9.352,.128,w*.451,.371,.272,stone,.021)
    B(g,x,9.533,.205,w*.645,.139,.213,ivory,.017)
 })
}
function rail(g,x,y,z,w){
 const metal=0x513b35,top=0x6c4634
 box(g,x,y,z,w,.065,.086,metal,IRON)
 box(g,x,y+.442,z,w,.048,.058,top,IRON)
 level(g,105,()=>{
   const n=round(w/.525)
   row(n+1,w/n,(u,i)=>{
     const X=x+u,fat=i%4===0||i===n, h=fat?.643:.556
     box(g,X,y,z,fat?.047:.032,h,fat?.051:.033,metal,IRON)
     if(fat){
       g.cyl(X,y+h-.041,z,.039,.008,.162,metal,6,IRON)
       orb(g,X,y+h-.093,z,.051,top,IRON,6)
     }
   })
 })
}
function balcony(g){
 const Y=5.021,Z=1.326
 band(g,0,Z,5.851,[[Y-.213,-.763],[Y-.202,-.237,buff],[Y-.127,-.174,stone],[Y-.119,-.061,wheat],[Y-.06,-.006,white],[Y+.065,.005,stone],[Y+.101,-.096,ivory],[Y+.173,-.094,porcelain],[Y+.181,-.862,ash]],stone,STONE,.803)
 B(g,0,Y+.166,Z-.242,5.377,.122,.609,ivory,.034)
 B(g,0,Y+.834,Z-.173,5.131,.136,.416,ivory,.039)
 for(const x of [-1.776,0,1.776]){
    B(g,x,Y+.283,Z-.18,.259,.557,.315,white,.024)
    B(g,x,Y+.745,Z-.164,.326,.105,.389,ivory,.023)
 }
 for(const s of BOTH){
   const x=s*.886
   level(g,105,()=>{
     row(3,.426,X=>{
        const u=x+X
        for(const i of BOTH){
          const a=u+i*.087
          const pts=list(9,j=>[a+i*.081*sin(j*PI/8),Y+.279+j*.071])
          for(let j=1;j<pts.length;j++){
            const p=pts[j-1],q=pts[j]
            segment(g,[p[0],p[1],Z-.161],[q[0],q[1],Z-.161],.069,ivory,STONE)
          }
          scroll(g,a,Y+.721,Z-.142,.102,.101,.043,.097,white,STONE,8,i*Q)
          scroll(g,a,Y+.392,Z-.143,.098,.096,.044,.097,stone,STONE,8,-i*Q)
        }
        B(g,u,Y+.548,Z-.136,.117,.116,.167,ivory,.018,STONE,PI*.25)
     })
   })
   level(g,-105,()=>row(5,.295,u=>box(g,x+u,Y+.275,Z-.176,.116,.562,.198,stone)))
 }
}
function entryColumn(g,x){
 const Z=.935
 B(g,x,4.947,Z,.917,.311,.826,porcelain,.036)
 B(g,x,5.218,Z,.795,.491,.687,stone,.039)
 B(g,x,5.661,Z,.916,.127,.787,ivory,.023)
 turn(g,x,5.777,Z,[
    [0,.374],[.058,.382],[.114,.331],[.128,.294,white],[.192,.312,ivory],[.221,.276,white],
    [.936,.282],[2.982,.238],[3.024,.272,stone],[3.059,.27,white],
    [3.097,.246,wheat],[3.197,.321,white],[3.226,.358,porcelain],[3.276,.361],[3.307,.312]
 ],18,ivory)
 B(g,x,9.071,Z,.873,.127,.801,porcelain,.025)
 B(g,x,9.187,Z,.932,.097,.84,ivory,.014)
}
function portal(ctx,g,name){
 const mouth=5.432, Y=.837,Z=.441
 box(g,0,.01,-.317,mouth+.1,10.3,.596,shadow)
 // The double doors, bronze panels and keystone share the same stone frame.
 const door=opening(0,Y,2.231,3.414,.419)
 face(g,rect(0,.135,mouth,4.968),[door],.799,stone,STONE)
 reveal(g,door,.799,.353,wheat,STONE)
 joinery(g,0,Y,Z+.012,2.231,3.414,0x593631,.419)
 arch(g,0,3.832,.901,1.111,.427,.18,.126,white)
 for(const s of BOTH){
    B(g,s*1.179,Y,.829,.157,3.006,.184,ivory,.022)
    B(g,s*1.196,3.748,.841,.235,.163,.206,white,.017)
    for(const [h,w,d,c] of [[1.149,1.047,.092,wheat],[1.217,.892,.136,ivory],[3.677,.923,.089,porcelain]])
       B(g,s*2.026,h,.8,w,.123,d*2,c,.012)
    B(g,s*2.026,1.441,.782,.906,2.149,.115,buff,.026)
    B(g,s*2.026,1.532,.826,.787,1.936,.086,0x604d41,.029,IRON)
    trim(g,s*2.026,1.566,.872,.744,1.864,.033,0x8c6949,.041,IRON)
    candle(ctx,g,s*2.026,4.086,.825,.99)
    B(g,s*2.617,.37,.486,.282,4.421,.686,ivory,.018)
    level(g,65,()=>{
       F(g,s*2.026,3.006,.895,.438,.041,gild,IRON)
       for(let j=0;j<8;j++)F(g,s*2.026,2.711-j*.117,.892,.359+.209*g.rand(),.012,0xad845c,IRON)
       scroll(g,s*.437,4.555,.913,.197,.161,.081,.112,white,STONE,9,Q*s)
       scroll(g,s*.886,4.543,.925,.236,.211,.069,.109,ivory,STONE,10,-Q*s)
       scroll(g,s*1.231,4.517,.917,.119,.164,.057,.125,porcelain,STONE,8,Q*s)
       for(let l=0;l<5;l++){
          const t=l*.482+1.91,u=s*(1.438+cos(t)*.112),v=4.364+sin(t)*.142
          B(g,u,v,.884,.113,.12,.136,white,.024,STONE,-s*t)
       }
    })
 }
 ribbon(g,[[-.1,4.049],[.1,4.049],[.219,4.722],[-.219,4.722]],.992,.209,ivory)
 for(const h of [4.673,4.761])B(g,0,h,.931,5.303,.072,.347,stone,.018)
 box(g,0,.056,.655,2.735,Y-.068,1.114,granite)
 flights(g,0,1.004,3.294,.159,Y,4,1.293,ash)
 // The two upper openings differ in height. A narrow balcony door
 // reaches down behind the stone lace, its partner has a raised sill.
 const wins=[[-.956,5.251,1.72,3.644,{r:.32,bars:1,high:.754,sill:0,k:GLASS,wood:elm,glass:0x856460}],
   [.955,6.115,1.681,2.775,{r:.294,bars:1,high:.68,sill:true,k:DARK,wood:elm,glass:0x6b6864}]]
 wall(g,mouth,5.014,4.642,0xe4daca,wins,[],{z:.406,depth:.251,kind:STONE})
 for(const [x,y,w,h,opt] of wins){
   arch(g,x,y+h-opt.r,.473,w*.5,opt.r,.096,.081,ivory,STONE,9)
   B(g,x,y+h-.057,.44,.158,.211,.112,white,.021)
   for(const s of BOTH)bead(g,x+s*(w*.5+.034),y,.472,.072,h-opt.r,.071,ivory)
 }
 level(g,105,()=>{
   // The French window opens at the balcony floor. The taller lower
   // lights are backed by two panelled leaves.
   for(const s of BOTH){
      const x=-.956+s*.398
      B(g,x,5.318,.237,.764,.819,.096,0x704537,.017,WOOD)
      trim(g,x,5.39,.292,.642,.631,.031,0x8f5f46,.044,WOOD)
      segment(g,[x-s*.287,5.48,.312],[x+s*.287,5.932,.312],.047,0x925c41,WOOD)
      B(g,.951+s*.442,6.165,.226,.051,1.864,.052,0x734939,.014,WOOD)
      for(const u of [-.96,.952])F(g,u+s*.396,8.028,.218,.052,.693,elm,WOOD)
   }
   bead(g,-.957,6.098,.295,1.65,.081,.139,elm,WOOD)
   for(const u of [-.963,.955])bead(g,u,8.018,.291,1.627,.088,.137,elm,WOOD)
   bead(g,.941,7.058,.255,1.607,.051,.077,elm,WOOD)
 })
 balcony(g)
 for(const s of BOTH){
    box(g,s*2.657,5,.454,.205,4.544,1.37,wheat)
    entryColumn(g,s*2.196)
 }
 // An actual framed recess for the lintel lettering, shadowed only
 // slightly by the cornice. One inscription, on the west entrance.
 B(g,0,9.192,.642,5.651,1.204,1.363,ivory,.049)
 B(g,0,9.227,1.291,5.563,.096,.334,white,.031)
 B(g,0,9.334,1.328,5.203,.903,.092,stone,.043)
 trim(g,0,9.356,1.383,5.148,.857,.087,porcelain,.064)
 if(name){
    row(4,1.126,(x,i)=>{
      g.sign([...'堂學華清'][i],x,9.782,1.396,.748,.821,0x352729)
      if(i<3)dot(g,x+.563,9.746,1.403,.023,gild,6)
    })
 }else for(const s of BOTH)scroll(g,s*.47,9.766,1.397,.354,.286,.067,.083,ivory)
 for(const x of [-2.247,2.247])dot(g,x,9.825,1.409,.039,0x977763,6)
 g.threshold(0,1.134,2.782,1.433,0,3.089)
 lamp(ctx,g,0,4.632,1.645,.24,0)
}
function stoneReturn(g,s,w,portico){
 const u=(w-portico)/2,X=s*(portico*.5+u*.5)
 box(g,X,.003,-.173,u+.09,10.518,.438,grey,brick)
 rusticated(g,X,base,.026,u-.005,ledge-base,grey)
 const d=max(.763,u*.392)
 B(g,X,1.432,.168,d+.162,7.902,.192,buff,.034)
 B(g,X,1.566,.226,d,7.64,.136,stone,.046)
 trim(g,X,1.567,.293,d+.041,7.69,.077,ivory,.079)
 level(g,84,()=>{
    for(let j=0;j<9;j++)F(g,X,2.11+j*.826,.296,d-.089,.013,0xb8afa2,STONE)
    dot(g,X,8.765,.311,.127,tint(white,.934),9,STONE)
 })
 band(g,X,.103,u+.445,[
   [9.998,0],[10.088,.237,wheat],[10.198,.233,stone],[10.238,.369,ivory],
   [10.369,.408,white],[10.417,.225,buff],[10.568,.221,stone],[10.716,.531,ash],
   [10.829,.533,white],[11.01,.414,wheat],[11.06,.445,porcelain]
 ],stone,STONE,.204)
 B(g,X,11.025,-.124,u+.231,.646,.919,stone,.046)
 B(g,X,11.631,-.085,u+.286,.089,.974,porcelain,.033)
 for(const j of BOTH)B(g,X+j*u*.366,11.041,-.154,.526,.77,1.014,white,.046)
 level(g,84,()=>{
   studs(g,X,10.421,.579,u+.125,.302,.127,.248,.169,stone)
   for(const j of BOTH){
      const V=X+j*u*.358
      arch(g,V,11.723,.347,.183,.173,.079,.56,ivory)
      dot(g,V,11.691,.366,.121,stone,10,STONE)
   }
 })
}
function fullCornice(g,w){
 band(g,0,1.014,w+.114,[
   [10.086,-.327],[10.163,.321,wheat],[10.241,.466,ivory],[10.308,.468,white],
   [10.359,.288,wheat],[10.685,.294,stone],[10.706,.426,buff],[10.758,.429,porcelain],
   [10.778,.64,ash],[10.875,.677,stone],[10.941,.704,white],[11.056,.806,porcelain],
   [11.161,.802,stone],[11.234,.458,wheat]
 ],stone,STONE,1.673)
 B(g,0,11.133,.721,w+.023,1.021,1.337,stone,.061)
 B(g,0,12.092,.777,w+.071,.135,1.348,porcelain,.043)
 B(g,0,11.377,1.404,w-1.212,.69,.096,wheat,.031)
 trim(g,0,11.366,1.467,w-1.206,.701,.061,white,.083)
 for(const s of BOTH){
    B(g,s*(w*.5-.619),11.253,.762,1.317,1.164,1.434,white,.061)
    B(g,s*(w*.5-.609),12.311,.77,1.32,.152,1.465,porcelain,.048)
    for(const j of BOTH){
       const x=s*(w*.5-.725+j*.279)
       B(g,x,9.593,1.196,.204,1.08,.462,ivory,.026)
       B(g,x,9.373,1.186,.146,.308,.398,stone,.022)
       level(g,84,()=>{
          B(g,x,10.127,1.317,.314,.194,.428,white,.021)
          B(g,x,10.362,1.454,.223,.441,.319,ivory,.019)
          B(g,x,9.547,1.358,.231,.129,.182,porcelain,.022)
       })
    }
 }
 level(g,105,()=>{
    studs(g,0,10.763,1.607,w-.884,.254,.125,.179,.113,white)
    studs(g,0,10.248,1.489,w-2.248,.193,.092,.111,.081,porcelain)
 })
}
function cornerDoor(ctx,g,w,west){
 const portico=west?8.227:7.976
 plinth(g,w)
 for(const s of BOTH){
    stoneReturn(g,s,w,portico)
    const a=(portico-5.377)*.5
    box(g,s*(2.678+a*.5),0,.354,a,.951,1.567,granite)
    box(g,s*(2.678+a*.5),.911,.357,a,.198,1.618,porcelain)
    box(g,s*(2.678+a*.5),1.051,.351,a,9.234,1.466,shadow,brick)
    rusticated(g,s*(2.678+a*.5),1.087,1.042,a,9.115,0x858184)
    for(let j=0;j<21;j++)F(g,s*(2.678+a*.5),1.094+j*.434,1.178,a-.039,.022,tint(grey,.794),STONE)
 }
 portal(ctx,g,west)
 fullCornice(g,portico)
}

function elbow(ctx,g,x,y,z,r,run,rise,paint=glaze){
 g.frame(x,z,0,()=>{
   // Rounded zinc eyebrow with a brick reveal, dark louvers and
   // segmented flashing. The back of the barrel dies into the slope.
   const arc=bow(0,y+r*.15,r,r*.846,14),s=.277*r
   const ring=[[-r,y-.124],[r,y-.124],...arc]
   const slot=[[-r*.645,y+.017],[r*.645,y+.017],...bow(0,y+r*.15,r*.645,r*.567,12)]
   face(g,ring,[slot],0,paint,IRON)
   reveal(g,slot,0,.177,copper,IRON)
   face(g,slot,[],-.177,0x3d3432,DARK)
   const end=(p,t)=>[p[0],p[1]+.051*t,-(run+(p[1]-y)/rise)*t]
   for(let j=1;j<arc.length;j++){
     const a=arc[j-1],b=arc[j]
     g.quad(end(a,0),end(b,0),end(b,1),end(a,1),tint(0x8f604f,.981+.126*sin(j*.42)),IRON)
   }
   for(const u of [-r,r])g.quad([u,y,0],[u,y+r*.15,0],[u,y+r*.234,-run],[u,y,-run],paint,IRON)
   arch(g,0,y+r*.15,.039,r,r*.841,.071,.126,tint(paint,1.073),IRON,14)
   B(g,0,y-.083,.011,r*2.271,.138,.382,paint,.034,IRON)
   level(g,105,()=>{
     for(let i=0;i<4;i++){
        const w=r*1.247*sqrt(1-(i*.25)**2)
        bead(g,0,y+.105+i*r*.152,-.052,w,.045,.054,0x826157,IRON)
     }
     for(const s of BOTH)segment(g,[s*r*1.124,y-.097,.099],[s*r*1.124,y+.321,-.416/rise],.081,0xad8d78)
     B(g,0,y+r*.94,.028,.194,.167,.174,0xba6951,.034,IRON)
   })
 })
}
function roofAccess(g,z,w,d,y){
 // Folded seams and a low maintenance hatch interrupt the flat lead.
 const left=-w*.5+.177,X=left+1.937,Z=z-d*.5+2.146
 for(const s of BOTH){
    box(g,0,y,z+s*(d*.5-.184),w-.327,.048,.113,0x876455,IRON)
    box(g,s*(w*.5-.181),y,z,.124,.048,d-.329,0x876455,IRON)
 }
 level(g,105,()=>{
    const n=round((w-.359)/1.184)
    row(n-1,(w-.359)/n,x=>box(g,x,y,z,.029,.026,d-.553,0x98826d,IRON))
    B(g,X,y-.02,Z,1.758,.161,1.549,buff,.024)
    B(g,X,y+.132,Z,1.86,.083,1.622,0x8b7568,.025,IRON)
    B(g,X,y+.203,Z,1.671,.047,1.386,0xa69485,.021,IRON)
    for(const j of [-1,1])box(g,X+j*.387,y+.245,Z,.083,.062,1.369,0x807469,IRON)
    for(const j of [-.372,.267]){
       const U=-X+j,V=Z+.467+j*.226
       g.cyl(U,y,V,.228,.209,.151,lead,8,IRON)
       g.cyl(U,y+.134,V,.125,.125,.231,0xac9685,8,IRON)
       g.cyl(U,y+.338,V,.163,.187,.127,0x675547,8,IRON)
       g.cyl(U,y+.464,V,.237,.117,.084,0xa29685,8,IRON)
    }
 })
}
function cornerRoof(ctx,g,west,w){
 const top=15.114,d=15.783,v=-7.724,tw=w-3.689,td=d-3.712
 hip(g,0,eave-.019,v,w-.088,d,tw,td,top-eave+.019,brickRed,{metalEdge:glaze,deck:0xa2816e})
 B(g,0,top-.059,v,tw+.113,.183,td+.13,copper,.022,IRON)
 B(g,0,top+.107,v,tw-.212,.079,td-.195,0x968677,.024)
 flatRoof(g,0,top+.218,v,tw-.291,td-.264,0xa1917f)
 roofAccess(g,v,tw,td,top+.239)
 for(const s of BOTH){
   g.frame(s*(tw*.5-.096),v,-Q*s,()=>rail(g,0,top+.129,0,td-.237))
   g.frame(0,v+s*(td*.5-.148),s<0?PI:0,()=>{
     if(s<0)rail(g,0,top+.174,0,tw-.16)
     else for(const q of BOTH)rail(g,q*(tw*.251+1.489),top+.154,0,tw*.5-3.102)
   })
 }
 const width=west?8.091:7.572,W=width-3.381,D=5.871,Y=15.932
 const h=4.957,centre=-3.893,front=centre+(D+3.792)/2
 hip(g,0,Y-h,centre,width,D+3.792,W,D,h,clay,{metalEdge:glaze,deck:plum,wide:.904,length:.881})
 B(g,0,Y-.076,centre,W+.223,.168,D+.19,copper,.041,IRON)
 B(g,0,Y+.069,centre,W+.158,.1,D+.136,0xb54739,.028,IRON)
 hip(g,0,Y+.117,centre,W+.093,D+.102,.019,.531,.876,brickRed,{wide:.76,length:.734,round:.087})
 elbow(ctx,g,0,12.534,front-.355,.852,.248,h/1.896,0xbb5442)
 level(g,105,()=>{
    for(const s of BOTH){
       const y1=11.434,y2=Y-.188
       segment(g,[s*(width*.5-.251),y1,front-.09],[s*(W*.5-.031),y2,centre+D/2+.066],.089,0xcf624a)
       B(g,s*(W*.5-.017),Y-.017,centre+D*.5,.217,.271,.206,0xb25038,.038,IRON)
    }
 })
}
function projection(g,w,depth,h,roof=true){
 const W=w+.224,D=depth+.118,entry=11.076
 band(g,0,0,w+.565,[[9.813,.096],[9.861,.373,wheat],[9.948,.368,porcelain],[10.041,.274,stone],
    [10.146,.492,porcelain],[10.289,.498,wheat],[10.546,.403,ivory],[10.631,.621,buff],
    [10.786,.691,porcelain],[10.924,.741,stone],[entry,.599,white]],stone,STONE,.209)
 B(g,0,10.941,-.262,w+.571,.501,1.453,stone,.034)
 B(g,0,11.352,-.215,w+.689,.132,1.43,white,.024)
 for(const s of BOTH){
   B(g,s*(w*.5-.602),11.049,-.166,.956,.537,1.361,ivory,.033)
   arch(g,s*(w*.5-.608),11.499,.53,.322,.243,.119,1.336,porcelain)
   dot(g,s*(w*.5-.608),11.485,.509,.226,stone,10,STONE)
 }
 level(g,105,()=>studs(g,0,10.383,.639,w+.197,.292,.156,.201,.209,stone))
 if(!roof)return
 hip(g,0,entry-.126,-D*.5+.036,W,D,W-3.324,D-3.332,h-entry+.126,clay,{metalEdge:0x974a38})
 B(g,0,h-.104,-D*.5+.036,W-3.157,.233,D-3.18,copper,.036,IRON)
 flatRoof(g,0,h+.157,-D*.5+.036,W-3.393,D-3.455,0xafa192)
 for(const s of BOTH){
   g.frame(0,-D*.5+.036+s*(D-3.469)*.5,0,()=>rail(g,0,h+.176,0,W-3.383))
   g.frame(s*(W-3.383)*.5,-D*.5+.036,Q,()=>rail(g,0,h+.176,0,D-3.454))
 }
}
function top(ctx,g){
 const oa=parallel(O,.516),ia=parallel(I,-.514)
 const oaMid=oa.map((p,i)=>mix(p,ia[i],.5))
 // A single continuous ridge. Cutting off the north ends just within
 // the raised pavilions keeps the crossing line off their front slopes.
 for(const end of [0,5]){
    for(const path of [oa,ia,oaMid])path[end][1]+=5.1
 }
 const lift=(p,y)=>[p[0],y,p[1]]
 for(let i=0;i<=4;i++){
    const a=lift(oaMid[i],apex),b=lift(oaMid[i+1],apex)
    slope(g,lift(oa[i],eave),lift(oa[i+1],eave),b,a,tint(clay,.982+.027*sin(i*2.47)))
    slope(g,lift(ia[i+1],eave),lift(ia[i],eave),a,b,tint(brickRed,1.052))
    ridge(g,a,b,0xbf5b3f,.136,.526)
 }
 for(const k of [1,3]){
    port(g,O[k],O[k+1],w=>cornerRoof(ctx,g,k===1,w))
 }
 // Two high, flat crowns at the open ends, one over the stairs on
 // the long south elevation. The iron rail traces their three profiles.
 for(const i of [0,5]){
   const a=i===0?I[i]:O[i],b=i===0?O[i]:I[i]
   port(g,a,b,w=>{
     projection(g,w,10.341,15.481)
     elbow(ctx,g,0,12.041,-.315,.527,.121,2.712)
   })
 }
 g.frame(.16,23.003,0,()=>{
    projection(g,9.661,13.759,15.628)
    elbow(ctx,g,0,12.258,-.274,.657,.268,2.731)
 })
 // Small half-round vents sit low on the tiles. They are not triangular
 // dormer rooms. Leave more space between them on the later east side.
 for(const s of BOTH){
    g.frame(s<0?-54.44:54.43,-4.62,-s*Q,()=>{
      const dz=s<0?6.543:6.916
      for(const x of [-6.12,5.132]){
         const u=s<0?x:-x
         elbow(ctx,g,u,11.618,-.211,.581,.531,(apex-eave)/dz,0xb74c3b)
      }
    })
 }
 g.frame(0,22.39,0,()=>{
    for(const x of [-33.272,-22.542,-11.479,11.143,21.629,33.857])
      elbow(ctx,g,x,11.641,-.217,.608,.543,.559,0xb34c3a)
 })
}
function bays(g,w,count,units=4,c=brickwork,court=false){
 const windows=[],side=.357,step=(w-2*side)/count
 const offstep=(i)=>units===4?(i%4===0?-.104:i%4===1?.104:0):0
 const margin=units===4&&count%4===2
 row(count,step,(x,i)=>{
    const X=x+(margin?offstep(i):0)
    const W=min(court?1.541:1.462,step*.597)
    for(const [y,h] of [[1.902,2.776],[6.418,2.797]])
       windows.push([X,y,W,h,{sill:true,extra:true,col:sill,bars:1,wood:ebony,t:.091,dim:court?.459:.326}])
 })
 wall(g,w,base,ledge-base,c,windows,[],{depth:.226,relief:court?.025:.064})
 plinth(g,w)
 cornice(g,w,court)
 band(g,0,0,w,[[5.221,.005],[5.268,.076,flintShadow],[5.441,.106,0x9a918a],[5.536,.104,ash],[5.598,.139,buff],[5.631,.065,sill],[5.751,.067,flint],[5.813,.127,ash],[5.856,.031,buff]])
 if(court){
   for(const s of BOTH)box(g,s*(w*.5-.198),base,-.039,.397,ledge-base,.264,grey,brick)
   if(w>13)plumbing(g,w*.5-.311,.097,.266,ledge-.167,granite)
   return
 }
 for(const x of [-1,1])pier(g,x*(w*.5-.298),.579)
 const pierX=[]
 for(let j=margin?1:units;j<count;j+=units){
   const X=side+j*step-w*.5
   if(w*.5-abs(X)>.946){
      pier(g,X,j===1||j===count-1?.798:.863)
      pierX.push(X)
   }
 }
 if(pierX.length){
   plumbing(g,pierX[0]-.316,.149,.276,10.224,0xa19b96)
   if(pierX.length>2)plumbing(g,pierX.at(-1)+.316,.149,.273,10.131,granite)
 }
 // One basement vent every few windows punctuates the high plinth.
 level(g,146,()=>{
    const n=max(1,round(w/8.423))
    row(n,w/n,x=>{
      bead(g,x,.473,.072,.461,.276,.099,shadow)
      F(g,x,.503,.077,.404,.21,0x464044,DARK)
      for(const d of [-.116,0,.116])F(g,x+d,.487,.082,.019,.242,0x89817c,IRON)
    })
 })
}
function ends(g,w){
 bays(g,w,4,4)
 for(const s of BOTH){
    rusticated(g,s*(w*.5-.435),base,.119,.873,9.192,grey)
    plumbing(g,s*(w*.5-1.032),.144,.256,10.059,0xa29684)
 }
}
function stair(g,w,door=false){
 const holes=[],mask=[],d=opening(0,.908,2.286,3.577,.35)
 if(door)mask.push(d)
 for(const s of BOTH)for(const y of [1.896,6.336])holes.push([s*2.643,y,1.289,2.771,{r:.191,extra:true,sill:true,t:.092}])
 if(!door)holes.push([0,1.638,2.129,3.141,{r:.321,bars:2,high:.74,sill:true,extra:true}])
 holes.push([0,6.061,2.269,3.356,{r:.369,bars:2,high:.74,sill:true,extra:true}])
 plinth(g,w)
 wall(g,w,door?.23:base,ledge+.16-(door?.23:base),0x807a78,holes,mask,{depth:.214})
 if(door){
   reveal(g,d,0,.233,wheat,STONE)
   joinery(g,0,.908,-.218,2.286,3.577,elm,.35)
   arch(g,0,4.135,.172,1.154,.373,.17,.23,stone)
   flights(g,0,.117,3.618,.161,.905,5,1.528)
   for(const s of BOTH)B(g,s*1.232,.897,.063,.19,3.322,.236,stone,.02)
 }
 band(g,0,0,w+.349,[[5.219,.021],[5.356,.146,granite],[5.574,.216,buff],[5.648,.119,stone],[5.821,.133,ash]])
 cornice(g,w)
 for(const s of BOTH)pier(g,s*(w*.5-.474),.95)
}
function wings(g){
 for(const i of [0,4]){
    port(g,O[i],O[i+1],w=>bays(g,w,14))
    port(g,I[i+1],I[i],w=>bays(g,w,7,4,0x8c8784,true))
 }
 for(const i of [1,3])port(g,I[i+1],I[i],w=>bays(g,w,5,4,0x8c8784,true))
 port(g,I[0],O[0],w=>ends(g,w))
 port(g,O[5],I[5],w=>ends(g,w))
 const wing=(l,r,count,inward=false)=>{
    g.frame((l+r)*.5,inward?9.55:22.39,inward?PI:0,()=>bays(g,r-l,count,4,brickwork,inward))
 }
 wing(-42.31,-4.65,14)
 wing(4.97,45.84,16)
 wing(-29.51,-4.43,8,true)
 wing(4.77,31.98,9,true)
 g.frame(.16,23.003,0,()=>{
   for(const s of BOTH)box(g,s*4.752,0,-.379,.128,10.834,.711,grey,brick)
   stair(g,9.62)
 })
 g.frame(.17,9.173,PI,()=>{
   for(const s of BOTH)box(g,s*4.526,.005,-.26,.145,10.742,.56,grey,brick)
   stair(g,9.222,true)
 })
}
export function academy(ctx){
 const g=crafts(ctx,hall)
 const plan=[...O,...I.slice().reverse()]
 g.cap([plan],.195,granite,STONE)
 g.cap([plan],5.013,0x675950,STONE)
 g.cap([plan],ledge,flintShadow,STONE)
 wings(g)
 const apron=[...parallel(O,.516),...parallel(I,-.517).reverse()]
 g.slab([apron],eave-.123,.123,stone)
 g.emit()
 // Separate the largest roof faces from the masonry. Only this batch
 // needs slope coordinates, and only the diagonal doors need volutes.
 const roof=crafts(ctx,hall)
 top(ctx,roof)
 roof.emit()
 for(const i of [1,3]){
   const corner=crafts(ctx,hall)
   port(corner,O[i],O[i+1],w=>cornerDoor(ctx,corner,w,i===1))
   corner.emit()
 }
}
