// 宏盟楼 / 文西楼. News and Communication on the west, historic
// Electrical Engineering door on the east. The original entrance's
// fanlight and the new door's scalloped pediment are unrelated forms.
import {
 buildings,casement,lattice,crafts,B,F,box,wall,opening,face,reveal,rect,band,path,joinery,arch,
 bow,pane,trim,ribbon,dot,turn,orb,flights,candle,studs,line,plumbing,hip,ridge,slope,level,tint,
 row,random,lamp,sin,cos,sqrt,round,abs,sat,PI,TAU,Q,BOTH,IRON,WOOD,STONE,GLASS,DARK,elm,brick,
 ivory,wheat,buff,ash,lead,steel,gild
} from './schoolCraft.js'
import {bench,edge,pathStones,paved} from './schoolBeds.js'

const building=buildings[494]
const X=30.075,Z=9.874,Y=13.952,H=17.832,M=4.325
const red=0xc57554,russet=0xb56245,madder=0x9f543d,malt=0xdba678,
      deep=0x633d34,rail=0x6a4138,wood=0x7f4c3a,handle=0xe0b46f,
      mortar=0xbeb198,teal=0x445150,zinc=0x797a73,clay=0x746f69

function hingedDoors(g){
 // The open pair stands in front of a dim entrance hall. Fixed lights
 // either side stay behind the hinges as on the west-facing photograph.
 const w=3.604
 F(g,0,.246,-3.619,w,3.378,0x55463e,WOOD)
 F(g,0,.246,-3.588,2.143,3.134,0x513e33,DARK)
 B(g,0,.169,-2.159,w,.082,3.629,0x937f71,.017,14)
 for(const s of BOTH)B(g,s*1.212,.231,-2.007,.42,3.307,3.154,0xb7ac97,.024)
 pane(g,.041,1.638,-3.576,1.512,1.433,{bars:2,high:.668,wood:0x625945,t:.053,k:GLASS})
 row(5,.219,(_,j)=>box(g,0,.234+j*.117,-3.29+.231*(4-j),1.994,.129,.234,0x625950,14))
 for(const s of BOTH){
    const pivot=s*.975,X=s*1.438
    B(g,X,.213,-.153,.831,3.262,.174,wood,.023,WOOD)
    pane(g,X,1.494,-.051,.694,1.841,{bars:0,t:.046,high:.568,wood:elm})
    B(g,X,.373,-.071,.586,.971,.092,0x654137,.016,WOOD)
    trim(g,X,.397,-.018,.573,.927,.062,0x90604c,.042,WOOD)
    g.frame(pivot,-.122,s===1?-1.801:1.361,()=>{
       const u=-s*.491
       B(g,u,.241,0,.978,3.178,.151,wood,.023,WOOD)
       for(const j of BOTH){
          pane(g,u,1.543,j*.091,.774,1.758,{bars:0,high:.607,t:.051,wood:elm,k:DARK,glass:0x555858})
          B(g,u,.425,j*.086,.734,.96,.06,0x714536,.019,WOOD)
          trim(g,u,.419,j*.13,.757,.978,.061,0x91573d,.049,WOOD)
       }
       g.cyl(-s*.831,1.301,.144,.027,.027,.279,handle,7,IRON)
    })
 }
 pane(g,0,3.421,-.131,w,.551,{wood:rail,t:.074,bars:7,high:0})
 trim(g,0,.19,.016,w+.176,3.833,.262,elm,.118,WOOD)
 B(g,0,.143,-.369,w+.269,.135,1.496,buff,.031)
 g.threshold(0,.367,2.406,1.213,0,3.574)
}
function journalist(ctx,g){
 hingedDoors(g)
 B(g,0,3.966,.014,4.134,.143,.498,rail,.021,WOOD)
 B(g,0,4.097,-.016,4.176,.572,.531,0x663d35,.023,WOOD)
 B(g,0,4.636,.047,4.357,.128,.583,rail,.032,WOOD)
 g.sign('新闻与传播学院',0,4.367,.271,3.168,.401,0xefd08f)
 g.sign('SCHOOL OF JOURNALISM AND COMMUNICATION',0,4.022,.291,3.228,.122,0xf3d69e)
 // Split segmental pediment: the little notch in its centre is the
 // signature silhouette of this doorway. No other gate uses that motif.
 const profile=[[-2.17,4.728],[-1.672,4.728],[-1.46,4.958],[-1.161,5.149],[-.814,5.293],[-.421,5.389],
    ...bow(0,5.411,.406,.359,11,PI,2*PI),[.421,5.389],[.814,5.293],[1.161,5.149],[1.46,4.958],[1.672,4.728],[2.17,4.728]]
 ribbon(g,[[-1.684,4.682],[1.684,4.682],...profile.slice(1,-1).reverse()],.209,.417,0x7b4939,WOOD)
 path(g,profile,.244,.089,.481,0x995c42,WOOD)
 path(g,profile,.261,.044,.538,0x995d48,WOOD)
 dot(g,0,5.061,.292,.134,gild,9)
 for(const s of BOTH){
    B(g,s*2.092,3.542,.053,.18,.412,.358,elm,.025,WOOD)
    for(let i=0;i<3;i++)B(g,s*(2.026+.073*i),3.784,.076,.041,.198,.435,wood,.013,WOOD)
    candle(ctx,g,s*2.45,3.516,.065,.937)
 }
 B(g,-3.358,1.958,.057,.886,2.03,.103,0x454645,.018,IRON)
 for(let j=0;j<3;j++)g.sign('宏盟楼'[j],-3.361,3.588-.541*j,.119,.482,.561,ivory)
 g.sign('Omnicom Building',-3.354,2.142,.115,.691,.116,wheat)
 lamp(ctx,g,0,3.376,-.293,.249)
 lamp(ctx,g,-.12,2.37,-1.347,.241)
}
function electrical(ctx,g){
 const w=4.286,base=.384,spring=5.098,r=w*.5
 // A single semicircle rises over the original darkened bronze door.
 face(g,opening(0,base,w,spring+r-base,r,22),[],-.376,0x45646a,DARK)
 B(g,0,base,-.197,w-.074,3.817,.243,0x423632,.039,WOOD)
 joinery(g,0,base+.041,-.053,2.481,3.204,0x5f4439,0,0)
 for(const s of BOTH){
    const X=s*1.688
    B(g,s*1.268,base,.018,.143,3.289,.173,0x644b3b,.031,WOOD)
    pane(g,X,.562,-.039,.647,2.681,{high:.578,t:.069,wood:teal,bars:2,dim:.677})
    B(g,s*.619,.582,.061,.916,2.377,.081,0x5e493e,.014,WOOD)
    trim(g,s*.619,.617,.112,.853,2.297,.043,0x805947,.061,WOOD)
    g.cyl(s*.163,1.464,.163,.038,.038,.374,gild,7,IRON)
 }
 const bronze=0x526055
 B(g,0,3.199,-.051,4.221,1.479,.298,teal,.034,IRON)
 B(g,0,4.022,.093,4.146,.569,.123,bronze,.019,IRON)
 trim(g,0,4.006,.163,4.139,.606,.05,0x363b35,.049,IRON)
 row(5,.584,(x,i)=>g.sign([...'館程工機電'][i],x,4.311,.197,.348,.401,0xe2c895))
 ribbon(g,[[-1.557,3.481],[1.557,3.481],[0,4.136]],.178,.121,0x684c3b,WOOD)
 path(g,[[-1.733,3.449],[0,4.142],[1.733,3.449]],.204,.121,.24,0x273c37,IRON)
 for(const y of [3.226,3.392,4.676])B(g,0,y,.114,4.193,.091,.241,teal,.017,IRON)
 for(const s of BOTH){
    candle(ctx,g,s*2.548,3.204,.032,.919)
    B(g,s*1.757,3.568,.156,.317,.378,.073,bronze,.023,IRON)
 }
 arch(g,0,spring,.081,r,r,.347,.111,russet,brick,22)
 arch(g,0,spring,-.127,r-.089,r-.089,.097,.213,teal,IRON,22)
 level(g,105,()=>{
   for(let j=1;j<23;j++){
      const a=j*PI/23
      line(g,r*cos(a),spring+r*sin(a),(r+.348)*cos(a),spring+(r+.348)*sin(a),.088,.028,.015,0xdeb89b)
   }
   studs(g,0,4.588,.201,3.982,.082,.047,.033,.091,0x35433d,IRON)
 })
 for(let i=-5;i<=5;i++){
   const x=i*.367
   B(g,x,4.698,-.227,abs(i)===3?.134:.031,spring+sqrt(r*r-x*x)-4.712,.061,teal,.011,IRON)
 }
 for(let i=0;i<5;i++){
    const y=.478*i
    B(g,0,spring+y,-.209,2*sqrt(r*r-y*y),.038,.061,teal,.009,IRON)
 }
 B(g,3.416,2.006,.091,1.073,.759,.15,0x515247,.013,IRON)
 g.sign('電機工程館',3.417,2.445,.185,.896,.203,0xedca84)
 flights(g,0,.116,4.391,.154,base,2,.669,0xb9a894)
}
function pediment(ctx,g,ivy,west){
 const bays=[]
 const d=west?rect(0,.211,3.612,3.815):opening(0,.359,4.286,6.882,2.143,22)
 if(west){
   for(const y of [5.919,10.229])row(3,1.671,x=>bays.push([x,y,1.329,2.57,{
      t:.069,wood:rail,high:.662,bars:1,sill:.236,col:russet,extra:true,dim:.489
   }]))
 }else{
   row(3,1.814,x=>bays.push([x,9.628,1.457,2.957,{bars:1,t:.092,sill:true,extra:true,wood:rail}]))
 }
 wall(g,M*2,.038,14.476,red,bays,[d],{relief:.076})
 reveal(g,d,0,west?1.163:.38,madder,brick)
 const top=14.495,cap=16.276
 const outline=[[-M,top-.061],[M,top-.061],[M,top+.316],[M-.332,top+.316],[0,cap],[-M+.332,top+.316],[-M,top+.316]]
 ribbon(g,outline,.022,.528,red,brick)
 path(g,outline.slice(2),-.141,.161,.573,malt,STONE)
 const stone=0xe4c7ab
 dot(g,0,14.356,.014,.839,0xa86246,26,brick)
 dot(g,0,14.356,.051,.677,stone,26,STONE)
 arch(g,0,14.356,.106,.686,.689,.101,.123,0xe0a178,STONE,24,0,TAU)
 for(const s of BOTH){
    const width=west?2.479:2.156
    B(g,s*(M-width*.5),.014,.034,width,.995,.156,tint(mortar,1.051),.021)
    box(g,s*(M-.169),1.002,-.137,.328,13.416,.395,russet,brick)
    box(g,s*(M-.151),.023,-.627,.357,14.37,1.127,red,brick)
 }
 if(west){
    for(const j of [0,1,2])lattice(g,bays[j])
    casement(g,bays[4],1,1.111,2)
    casement(g,bays[5],1,1.236,2)
    journalist(ctx,g)
 }
 else electrical(ctx,g)
 if(west)level(g,105,()=>{
    // An old conduit describes a loop below the narrow brick course
    // before diving behind the ivy, just above the brass lettering.
    const cable=[[2.255,8.411],[2.568,8.55],[2.958,8.539],[2.971,5.475],[3.003,4.882],
       [3.139,4.511],[3.375,4.467],[3.518,4.643],[3.558,4.994],[3.687,5.077],[4.26,5.019]]
    path(g,cable,.119,.048,.052,steel,IRON)
    for(const y of [6.746,7.974])B(g,2.996,y,.123,.117,.083,.112,deep,.014,WOOD)
    for(const s of BOTH){
       const d=s*3.131
       B(g,d,5.794,.132,.136,.246,.254,0xd3c5ab,.011,IRON)
       orb(g,d,5.771,.257,.083,0x686762,IRON)
    }
 })
 const mask=[...bays,[0,0,west?4.333:5.031,west?5.54:7.636],[-3.235,1.62,1.661,2.713],[3.362,1.721,1.436,1.692],[0,13.259,2.974,1.614]]
 for(const s of BOTH){
    ivy.cover(g,1.579,.932,14.687,mask,{x:s*3.546,name:s*29,grade:.696,amount:west?.819:.603,depth:.192})
    if(!west&&s<0){
       for(let j=0;j<6;j++){
          ivy.tuft(g,-3.587+.226*j,13.322+.174*j+.123*sin(j),.17,.553+.137*sin(j*1.381),j%4,.099*cos(j))
       }
    }
    if(west){
       ivy.cover(g,2.793,13.144,14.727,mask,{x:s*2.64,name:s*19,grade:.746,amount:.933,branches:false})
       // The crown climbs a short way up the left of the pediment.
       if(s<0)for(let n=0;n<11;n++){
          const u=-3.825+n*.367,v=14.906+.101*n+.186*sin(n*.834)
          ivy.tuft(g,u,v,.186,.748+.145*sin(n*1.891),n%5,.047*cos(n))
       }
    }
 }
}
export function jacket(g,x,y,z){
 const ivory=0xe2dcc7
 B(g,x,y,z,1.022,.697,.484,ivory,.033,IRON)
 level(g,146,()=>{
    dot(g,x-.134,y+.339,z+.253,.264,0x736f65,12)
    arch(g,x-.134,y+.339,z+.267,.227,.227,.025,.035,0xaaa596,IRON,14,0,TAU)
    dot(g,x-.134,y+.339,z+.271,.078,0xbdb5a3,10)
    for(const a of [-.716,0,.716])line(g,x-.134+.225*sin(a),y+.339+.225*cos(a),x-.134-.225*sin(a),y+.339-.225*cos(a),z+.277,.023,.019,0xbfb69e,IRON)
    for(let i=0;i<6;i++)F(g,x+.294,y+.171+i*.062,z+.253,.147,.023,0x867d6c,IRON)
    for(const s of BOTH)box(g,x+s*.303,y-.048,z-.126,.065,.087,.583,0x86735f,IRON)
 })
}
function ranges(g,w,ivy,west,direction){
 const n=9,step=(w-1.134)/n
 const windows=[]
 row(n,step,(x,i)=>{
   for(const [y,h] of [[1.293,2.824],[5.804,2.664],[10.061,2.662]]){
      windows.push([x,y,1.657,h,{sill:true,wood:deep,high:.725,bars:1,extra:true,t:.071,col:malt,dim:west?.714:.612}])
   }
 })
 wall(g,w,1.011,Y-1.011,red,windows,[],{depth:.181,relief:west?.023:.051})
 casement(g,windows[direction<0?7:22],-1,.983)
 casement(g,windows[direction>0?5:17],1,.742,2)
 if(west)for(let j=1;j<windows.length;j+=6)lattice(g,windows[j])
 box(g,0,.025,-.062,w,.988,.331,mortar)
 band(g,0,.094,w,[[.933,.017],[.996,.091,0xd9c7b1],[1.053,.081,wheat],[1.123,0,malt]])
 band(g,0,0,w,[[4.536,.011],[4.546,.053,russet],[4.876,.061,madder],[4.923,.131,malt],[4.968,-.003,red]])
 band(g,0,0,w+.051,[[13.471,.025],[13.57,.162,madder],[13.683,.317,deep],[13.781,.476,rail],[13.873,.691,steel],[Y,.693,lead]])
 level(g,105,()=>studs(g,0,13.494,.446,w-.04,.416,.173,.531,.161,deep,WOOD))
 const mask=windows.slice()
 for(let i=0;i<n;i++){
    const x=step*(i-(n-1)*.5)
    if((i+2*direction)%3!==0&&i!==4)continue
    const y=(i*3+direction)%2===0?4.863:8.719
    jacket(g,x+.447,y,.539)
    mask.push([x+.447,y,1.067,.781])
 }
 const end=direction*(w*.5-.453)
 plumbing(g,end,.162,.259,13.534,0x785f4b)
 for(let j=0;j<5;j++){
    const u=direction*(w*(j*.189-.382))
    const y=2.787+3.154*(j%3)
    B(g,u,y,.279,.201,.174,.274,0xd5cbb4,.034,IRON)
    orb(g,u,y,.373,.118,0xf0dbb7,IRON,7)
 }
 // Older stems bunch at either side of the bay and run under the
 // parapet. Allow the leaf mantle to hide some window edges in summer.
 ivy.cover(g,w,.412,Y-.746,mask,{
    name:direction*313,depth:.149,grade:west?1.044:.963,edge:west?.019:.071,
    amount:(x,y)=>{
      const high=sat(y/Y)
      const slit=sin(x*.51+1.413*direction+.288*y)
      return (west?1.197:.792)+.073*high+.264*slit
    }
 })
}
function ends(g,ivy,north){
 const w=Z*2
 const bays=[]
 row(6,(w-1.871)/6,x=>{
   for(const y of [1.32,5.867,10.123])bays.push([x,y,1.649,2.664,{wood:deep,sill:true,extra:true,high:.739,dim:.527}])
 })
 wall(g,w,1.031,Y-1.018,russet,bays)
 box(g,0,.037,-.081,w,1.003,.332,mortar)
 band(g,0,0,w+.102,[[13.335,.003],[13.477,.227,madder],[13.681,.349,rail],[13.852,.654,steel],[Y,.673,lead]])
 for(const s of BOTH)plumbing(g,s*(Z-.567),.033,.224,Y-.472,steel)
 ivy.cover(g,w,.493,Y-.746,bays,{name:north?21:41,amount:north?.497:.724,grade:1.112})
}
function roof(g){
 // Four shallow slopes, a low, long spine and the little rows of square
 // monitors that sit on it. The central triangular brick faces break the
 // front eave; keep the end hips visible behind their parapets.
 const w=2*X+1.301,d=2*Z+1.248
 hip(g,0,Y,0,w,d,w-d+.913,0,H-Y,clay,{warm:false,round:.128})
 B(g,0,Y-.211,0,w,.217,d,0x665948,.032,WOOD)
 box(g,0,H-.092,.51,.047,3.48,.047,lead,IRON)
 orb(g,0,H+3.394,.513,.071,gild,IRON,7)
 for(const s of BOTH)g.frame(0,s*Z,s>0?0:PI,()=>{
    const W=M*2-.154,baseY=14.476,rise=1.648
    // The cross ridge runs directly back into the grey roof, leaving a
    // low triangular join instead of a flat cap on the projecting bay.
    g.frame(0,-2.261,Q,()=>{
       for(const side of BOTH)g.frame(0,0,side>0?0:PI,()=>{
          slope(g,[-3.058,baseY,W*.5],[3.058,baseY,W*.5],[3.058,baseY+rise,0],[-3.058,baseY+rise,0],0x817568,{warm:false})
       })
       ridge(g,[-3.072,baseY+rise,0],[3.076,baseY+rise,0],0x93806e,.124,.434)
    })
    for(const j of BOTH)for(const x of [7.374,14.673,21.271]){
       const X=x*j,z=x>19?-3.884:-3.394,w=x>19?2.963:3.358
       const y=Y+.377*(.621-z)
       box(g,X,y-.061,z-.832,w,.994,1.75,0x6a5347,WOOD)
       row(3,(w-.237)/3,u=>pane(g,X+u,y+.071,z+.063,(w-.253)/3-.044,.731,{bars:0,high:0,wood:0x523d36,dim:.878,t:.048}))
       B(g,X,y+.911,z-.953,w+.339,.163,2.419,0x5b514c,.037,IRON)
       B(g,X,y+1.049,z-.945,w+.422,.082,2.452,0x86786b,.029,IRON)
       level(g,105,()=>row(5,w*.217,u=>box(g,X+u,y+1.126,z-.963,.04,.04,2.304,0x938879,IRON)))
    }
 })
}
function masonry(ctx,ivy){
 const g=crafts(ctx,building)
 const cap=crafts(ctx,building)
 g.frame(0,0,Q,()=>{
   for(const s of BOTH){
      const west=s>0
      g.frame(0,s*Z,west?0:PI,()=>{
         g.frame(0,.817,0,()=>pediment(ctx,g,ivy,west))
         for(const j of BOTH)g.frame(j*(X+M)*.5,0,0,()=>ranges(g,X-M,ivy,west,j))
      })
      g.frame(s*X,0,-s*Q,()=>ends(g,ivy,s<0))
   }
   g.flat(0,.163,0,X*2,Z*2,ash,0,STONE)
 })
 cap.frame(0,0,Q,()=>roof(cap))
 g.emit()
 cap.emit()
}

function whiteUrn(g,t,x,z,s){
 const y=.154
 g.frame(x,z,0,()=>{
    turn(g,0,y,0,[
       [0,.438],[.066,.447],[.11,.414],[.129,.303],[.195,.292],
       [.466,.193],[.547,.222],[.633,.424],[.697,.483],[.746,.484],[.759,.407]
    ],14,0xe5e2d3,STONE)
    level(g,105,()=>{
       for(let j=0;j<17;j++){
          const a=j*TAU/17
          orb(g,.453*cos(a),y+.706,.453*sin(a),.072,ivory,STONE,6)
       }
    })
    g.cyl(0,y+.701,0,.398,.398,.05,0x685137,12,STONE)
    t.hedge(g,'hosta',-.154,-.116,.777,.716,y+.714)
    t.hedge(g,'rose',.032,.024,1.012,s*.548,y+.724)
    t.hedge(g,'marigold',s*.181,.171,.817,1.145,y+.716)
    t.hedge(g,'daisy',-.207*s,.146,.763,2.031,y+.696)
 })
}
function ivyLane(ctx,t){
 const {tree,hedge,flowering,post,stone,trail,bowl,park,cycle}=t
 const g=crafts(ctx,building)
 ctx.skipTree.push((x,z)=>x>-20&&x<9&&z>-36&&z<22||x>-106&&x<=-20&&z<9&&z>-10)
 ctx.skipGrass.push((x,z)=>x>-21&&x<9&&z>-36&&z<22)
 // Keep the paving out of the carriageways around the long ivy wall.
 g.frame(0,0,Q,()=>{
   g.frame(0,Z,0,()=>{
     pathStones(g,0,1.056,2*X+.341,2.209,.143,0xb6ab9b,true)
     pathStones(g,0,2.193,5.537,.18,.158,0xbcb1a1)
     for(const s of BOTH){
        whiteUrn(g,t,s*2.942,1.455,s)
        t.drift(g,s*2.653,1.871,.162,s*.163,.853,2)
        t.bank(g,[2.852*s,1.632],[22.713*s,1.751],.161,0,0,.776)
        for(const [u,l] of [[7.214,4.076],[13.433,4.448],[22.618,6.213],[28.247,1.78]]){
           const x=u*s
           flowering(g,x,.774,l,.743,.159,u<12?1:u<16?3:0,.758)
        }
        park(g,s*17.457,1.333,4,-.134*s,.154,.683,s+2)
     }
     cycle(g,10.023,1.536,-.174,0)
     bench(g,-9.659,1.039,.027,.154,2.267)
   })
   g.frame(0,-Z,PI,()=>{
      paved(g,[[-4.872,0],[4.884,0],[4.873,3.985],[6.988,6.081],[-6.417,6.046],[-4.862,4.712]],.144,0xbcae97)
      pathStones(g,-15.507,5.171,18.902,1.714,.129,0xae9f87,true)
      pathStones(g,16.302,5.171,20.446,1.707,.129,0xae9f87,true)
      for(const s of BOTH){
         t.drift(g,s*3.614,2.439,.167,s*.249,1.072,0)
         t.drift(g,s*4.284,3.546,.163,s*1.463,.933,0)
         t.bank(g,[6.722*s,4.886],[22.891*s,4.807],.148,0,s<0?1:0,.884)
         bowl(g,s*2.944,1.651,s>0?'salvia':'rose',1.298,.158)
         bowl(g,s*3.637,1.872,'daisy',.916,.158)
         // An irregular skirt of hydrangeas breaks around each tree.
         for(let j=0;j<4;j++){
            const x=s*(7.476+j*5.923)
            if(j===0||j===2||s<0&&j===3){
               const name=j===0?s>0?'apple':'ginkgo':j===2?'scholar':'cypress'
               tree(g,name,x,2.827,j===0?5.427+s*.349:j===2?9.14+s*.328:7.463,s*1.661+j,j%2)
            }
            flowering(g,x,1.524,5.623,1.967,.048,(j+s+1)%4,j===0?.929:1.097)
            hedge(g,j%3===1?'box':'privet',x+.547,2.589,1.613,.849*j)
            if(j!==1)hedge(g,'yew',x-.814,2.614,1.525,.58*j)
            if(j===0||j===2){
               stone(g,x+.276,3.153,j?.984:1.572,s+2*j,.048,j)
               stone(g,x+.918,3.066,.818,.418,.051,1)
               hedge(g,'fern',x-.38,3.38,1.353,-.548)
            }
            trail(g,x,4.074,4.813,s*.074,.029,j%2?'daisy':'rose',1.292)
         }
         post(g,s*5.108,3.39,s>0?1:0,.957,.064,.551)
      }
      park(g,11.287,4.976,5,.077,.14,.709,2)
      park(g,-13.118,5.198,9,.091,.139,.683)
      for(const x of [-22.448,-8.871,17.592,23.271])bench(g,x,4.38,.028,.143,2.122)
   })
   g.frame(X,0,-Q,()=>{
      pathStones(g,0,1.319,19.722,2.67,.131,0xb1a18d,true)
      for(const x of [-6.461,.278,7.106])flowering(g,x,.841,4.078,.978,.151,2,.88)
      park(g,-3.561,1.57,3,0,.156,.69)
   })
   // Two paths frame a long island. Break up its canopy with three
   // openings onto the west portal, Alumni Club and the new museum.
   g.frame(8.071,57.646,Q,()=>{
      const r=random(1082)
      const clusters=[
         [-37.64,-2.718,'scholar',9.518,1],[-35.59,1.583,'cedar',7.557,0],
         [-30.88,3.363,'apple',5.672,0],[-26.92,-2.979,'plane',8.941,1],
         [-19.85,1.146,'ginkgo',6.927,0],[-16.26,-2.901,'cypress',6.284,1],
         [-3.781,1.977,'cedar',7.489,1],[.52,3.061,'plane',9.192,0],
         [2.24,-1.619,'apple',6.047,1],[9.544,-2.467,'scholar',8.124,0],
         [13.261,3.142,'ginkgo',7.771,1],[19.628,-.466,'apple',5.581,0],
         [23.554,3.92,'cypress',6.483,1],[28.821,-3.161,'plane',10.552,0],
         [30.93,1.897,'cedar',7.991,0],[36.26,-1.874,'ginkgo',8.075,1],
         [38.307,3.381,'scholar',7.566,1]
      ]
      for(const [x,z,name,h,i] of clusters){
         tree(g,name,x,z,h,r()*TAU,i)
         if(r()>.421){
            hedge(g,i?'box':'spiraea',x+.761,z+.272,1.852,r()*TAU)
            hedge(g,i?'privet':'box',x+1.659,z+.631,1.468,r()*TAU)
         }
         if(r()>.512)flowering(g,x,z-.148,3.25,1.613,.057,round(3*r()),1.099)
         trail(g,x,z,4.166,r()*TAU,.046,'marigold',1.031)
      }
      for(const [x,z] of [[-34.382,-4.182],[-20.927,3.225],[5.107,.273],[15.697,2.126],[26.914,-2.966],[35.261,3.244]]){
         stone(g,x,z,2.074,r()*TAU,.047,1)
         stone(g,x-.855,z+.329,1.328,r()*TAU,.034,2)
         hedge(g,'sedge',x-.276,z+.637,1.854,r()*TAU)
         hedge(g,'hosta',x+.928,z+.467,1.936,r()*TAU)
         hedge(g,'blue',x-.409,z-.679,1.682,r()*TAU)
      }
      for(const s of BOTH){
         for(let j=0;j<7;j++){
            const x=-34.613+11.311*j
            trail(g,x,5.26*s,8.233,.105*r(),.047,j%2?'daisy':'violet',1.173)
            if((s<0&&j===2)||(s>0&&j===5)){
               g.frame(x,4.943*s,s<0?PI:0,()=>{
                  pathStones(g,0,.24,3.393,1.737,.122,0xbaab90)
                  bench(g,0,0,0,.137,2.347)
                  flowering(g,0,-1.062,3.224,1.213,.047,0,.958)
               })
            }
         }
      }
   })
 })
 g.emit()
}
export function journal(ctx,t,ivy){
 masonry(ctx,ivy)
 ivyLane(ctx,t)
}
