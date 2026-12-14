// Old Hydraulics Laboratory. Keep the 1930s cornice below the newer
// third floor, the high lab windows and its exposed stair on the north.
import {
 buildings,casement,crafts,B,F,box,bead,wall,opening,reveal,area,band,joinery,plaque,pane,trim,
 dot,turn,orb,flights,candle,studs,line,segment,plumbing,gable,level,vary,tint,row,mix,random,
 lamp,local,sin,cos,round,min,max,abs,PI,TAU,Q,BOTH,IRON,WOOD,STONE,DARK,brick,wheat,ash
} from './schoolCraft.js'
import {bench,pathStones,paved,ribbonBed} from './schoolBeds.js'
import {mountainPeach} from './schoolPeach.js'
import {jacket} from './schoolJournal.js'

const building=buildings[474]
const X=26.416,Z=10.671,E=16.189,H=20.167,R=11.942
const grey=0xa19889,base=0xc6ae8c,pillar=0x968b7f,
      edgeCol=0xcec2aa,rim=0xf4e7cb,lip=0xb6aa99,white=0xe9dac3,
      eave=0xc2b69f,iron=0x5e5950,mulberry=0x613a37,plate=0xd8b16b,
      granite=0xdac1a1,slate=0x6a6761,glaze=0x766e63,joint=0x685a50

// Fired header bricks above openings and dressed granite plinth courses.
// The massive upper cornice and the short dentils below it have different
// draw cutoffs. Shadows keep their solid backing on the moving map.
export function graniteBase(g,x,w,y=1.376,c=base,z=0){
 if(w<.139)return
 box(g,x,.024,z-.053,w,y-.047,.236,tint(c,.823))
 level(g,-105,()=>F(g,x,.019,z+.072,w,y-.041,c))
 level(g,105,()=>{
   const n=max(1,round(w/1.562)),d=w/n,half=y*.493
   for(let j=0;j<2;j++){
      const y0=.026+j*half,offset=j?(d*.526):0
      for(let i=0;i<(j?n+1:n);i++){
         const a=max(0,i*d-offset),b=min(w,(i+1)*d-offset)
         const X=x+(a+b-w)*.5
         const k=vary(g,c,.071)
         F(g,X,y0,z+.079,b-a-.017,half-.016,k)
         if(b<w-.033)F(g,X+(b-a)*.5-.018,y0,z+.08,.018,half-.016,tint(k,1.093))
      }
   }
 })
 bead(g,x,y-.077,z+.133,w,.077,.148,tint(c,1.103))
}
export function headers(g,bays,c=0x88776b,foot=0xbfaf95){
 level(g,105,()=>{
   for(const [x,y,w,h,options] of bays){
      if(!options?.r){
         const n=max(4,round(w/.167))
         row(n,w/n,u=>F(g,x+u,y+h+.006,.014,w/n-.009,.226,vary(g,c,.081)))
      }
      if(foot&&options?.sill!==true)bead(g,x,y-.101,.094,w+.144,.103,.197,foot)
   }
 })
}
export function dentils(g,w,y,c=rim,reach=.711,ends=false){
 const shadow=tint(c,.776)
 band(g,0,0,w,[[y-.745,.005],[y-.692,.102,shadow],[y-.574,.147,c],[y-.446,.149,shadow],
    [y-.292,reach-.099,shadow],[y-.264,reach-.086,c],[y-.208,reach,white],[y-.082,reach,c],
    [y-.021,reach+.067,lip],[y+.012,reach+.069,eave],[y+.032,-.054,tint(c,.914)]],c,STONE,ends?.082:0)
 level(g,146,()=>studs(g,0,y-.537,reach-.127,w-.144,.721,.183,reach-.137,.174,tint(c,.986)))
 level(g,65,()=>studs(g,0,y-.564,reach-.226,w-.144,.721,.148,reach-.272,.047,shadow))
}
export function tablets(g,x,y,columns,colour=plate){
 let col=0
 for(const names of columns){
   let row=0
   for(const label of names){
      const k=(col*7+row*3)
      const u=x+col*.759,v=y+row*.574
      const tinting=k%5===2?0x50514a:k%5===3?0x99744d:k%5===4?0x74634f:vary(g,colour,.071)
      B(g,u,v,.137,.712,.534,.096,tinting,.022,IRON)
      if(label){
         const [main,under]=label.split('|'),c=k%5===2?0xffdf98:0x462e27
         g.sign(main,u,v+.341,.192,.603,.116,c)
         if(under)g.sign(under,u,v+.159,.192,.541,.101,c)
         else F(g,u,v+.194,.195,.439,.024,tinting===0x50514a?0xcfb98c:0x705239,IRON)
      }else{
         for(const j of [0,1])F(g,u,v+.194+.118*j,.193,.456+.03*col-.071*j,.039,tint(tinting,.745),IRON)
      }
      level(g,65,()=>{for(const s of BOTH)for(const t of BOTH)dot(g,u+s*.301,v+.269+t*.201,.198,.016,0x574739,5)})
      row++
   }
   col++
 }
}
export function lintel(g,w,y,title,{dentil=false,skin=granite,accent=0xf0d7af,depth=.312}={}){
 const width=w+.639
 band(g,0,0,width,[[y-.044,-.153],[y-.027,depth-.019,skin],[y+.019,depth,accent],[y+.137,depth,skin],
     [y+.214,depth+.031,accent],[y+.762,depth+.022,skin],[y+.812,depth+.046,accent],[y+.88,depth+.062,skin]],skin,STONE,.212)
 box(g,0,y+.435,-.046,width,.694,.473,skin)
 level(g,84,()=>{
    F(g,0,y+.186,depth+.04,.018,.612,tint(skin,.693))
    for(const s of BOTH)F(g,s*(width*.5-.082),y+.233,depth+.044,.027,.529,accent)
 })
 // The engraving is ordered from the physical left end in wall space.
 // North and west inscriptions both read from right to left.
 plaque(g,title,0,y+.501,depth+.056,2.113,.373,0x403533)
 if(dentil)studs(g,0,y+.893,depth+.204,width+.11,.119,.084,.137,.136,skin)
 B(g,0,y+.869,.199,width+.168,.152,.536,tint(skin,.962),.024)
 B(g,0,y+1.004,.223,width+.292,.097,.631,accent,.024)
 B(g,0,y+1.086,.246,width+.532,.132,.739,tint(skin,.791),.021)
 B(g,0,y+1.181,.289,width+.689,.077,.786,skin,.019)
 B(g,0,y+1.253,.294,width+.648,.127,.762,tint(skin,.962),.034)
 B(g,0,y+1.346,.319,width+.786,.066,.821,accent,.016)
}
export function jambs(g,w,base,h,c=granite,t=.318){
 for(const s of BOTH){
    const x=s*(w*.5+t*.5)
    const n=3
    box(g,x,base-.045,.033,t-.031,h,.428,tint(c,.776))
    for(let j=0;j<n;j++)B(g,x,base+(h*j)/n,.071,t,h/n-.005,.468,vary(g,c,.039),.012)
    level(g,105,()=>{
       bead(g,x+s*(t*.5-.033),base+.011,.322,.056,h-.021,.053,tint(c,1.093))
       bead(g,x-s*(t*.5-.043),base+.023,.321,.071,h-.034,.063,tint(c,.96))
    })
 }
}
function brownDoor(g,base,w,top){
 // Tall, three-part transom, dark glazed leaves and the squared recessed
 // panels of the western door. In reality the two leaves close flush.
 const c=mulberry,split=top-1.252
 B(g,0,base,-.309,w,top-base,.114,0x422e2d,.023,WOOD)
 for(const s of BOTH){
   const x=s*w*.25
   box(g,x,base+.041,-.176,w*.5-.012,split-base-.057,.127,c,WOOD)
   pane(g,x,base+1.162,-.095,w*.5-.217,split-base-1.299,{bars:0,high:0,wood:c,dim:.215,t:.05})
   trim(g,x,base+.33,-.081,w*.5-.229,.644,.069,tint(c,1.179),.052,WOOD)
   B(g,x,base+.381,-.09,w*.5-.331,.519,.046,tint(c,.945),.019,WOOD)
   g.cyl(s*.116,base+1.227,-.026,.025,.025,.303,0xc29161,7,IRON)
   F(g,s*.128,base+1.089,-.072,.104,.562,0x483332,IRON)
 }
 pane(g,0,split,-.179,w,.642,{bars:2,t:.072,high:0,wood:c,dim:.622})
 pane(g,0,top-.614,-.184,w,.614,{bars:1,t:.074,high:0,wood:c,dim:.132})
 trim(g,0,base,-.054,w,top-base,.144,c,.071,WOOD)
 B(g,0,split-.091,-.143,w,.134,.179,c,.019,WOOD)
}
function hydLamp(ctx,g,x,y){
 // A hexagonal pale-glass lantern on a red painted bracket.
 const colour=0x8e4534
 B(g,x,y-.497,.137,.196,.421,.217,0x723f35,.027,IRON)
 g.beam([x,y-.273,.098],[x,y-.441,.363],.061,colour,6,IRON)
 turn(g,x,y,.371,[[-.479,.017],[-.316,.078],[-.251,.161],[-.178,.163],[.252,.196],[.315,.227],[.389,.121],[.462,.04]],6,colour,IRON)
 turn(g,x,y,.371,[[-.194,.184],[.239,.207]],6,0xf0e5c8,6)
 level(g,84,()=>{
    for(let j=0;j<6;j++){
       const dx=sin(j*TAU/6),dz=cos(j*TAU/6)
       g.beam([x+.161*dx,y-.235,.371+.165*dz],[x+.225*dx,y+.363,.371+.22*dz],.019,colour,4,IRON)
    }
    orb(g,x,y+.463,.371,.046,plate,IRON,7)
 })
 lamp(ctx,g,x,y,.609,.396)
}
function waterEntrance(ctx,g){
 const w=2.285,base=.641,top=4.786
 jambs(g,w,base-.031,top-base+.032)
 brownDoor(g,base,w,top)
 lintel(g,w,top,'館驗實力水')
 B(g,0,base-.071,.135,w+.271,.074,.677,baseStone,.021)
 flights(g,0,.414,3.039,.139,base,3,1.213,0xcfb290)
 for(const s of BOTH)hydLamp(ctx,g,s*1.781,4.359)
 tablets(g,2.138,1.713,[
   ['清华大学|旧水利馆','清华大学海洋工程研究院','水沙科学与水利水电工程|国家重点实验室'],
   ['清华大学|重点实验室','']
 ])
 tablets(g,-2.591,2.058,[['',''],['','']],0x92734c)
 g.threshold(0,.551,w,1.516,0,4.369)
 lamp(ctx,g,0,3.442,.089,.183)
}
const baseStone=0xcfb99d
const timber=0x4b3b37
function waterWindow(x,j,width){
 const y=j===0?1.829:j===1?8.219:12.943
 const h=j===0?4.028:j===1?2.137:2.464
 return [x,y,width,h,{
    wood:timber,bars:2,t:j?.073:.082,high:j?.552:.653,
    dim:j===0?.631:j===1?.382:.622,
    extra:!j
 }]
}
function vertical(g,bays){
 headers(g,bays,0x8a7868,0x938372)
 level(g,105,()=>{
   for(const [x,y,w,h] of bays){
     if(h<3.47)continue
     F(g,x,y+h*.796,-.103,w,.075,timber,WOOD)
     F(g,x,y+h*.466,-.097,w,.062,timber,WOOD)
   }
 })
}
function gableFace(ctx,g,ivy,west){
 const bays=[]
 row(5,4.132,(x,i)=>{
    for(let j=0;j<3;j++)if(i!==2||j>0||!west)bays.push(waterWindow(x,j,j?2.079:1.78))
 })
 const door=opening(0,.561,2.336,4.299)
 wall(g,Z*2,.168,E-.058,grey,bays,west?[door]:[],{relief:.068})
 vertical(g,bays)
 if(west){
    casement(g,bays[5],1,.857)
    casement(g,bays[9],-1,1.128,0)
    reveal(g,door,0,.297,0x8e7963,STONE)
    for(const s of BOTH)graniteBase(g,s*(Z+1.31)/2,Z-1.31)
    waterEntrance(ctx,g)
 }else graniteBase(g,0,2*Z)
 // A thin belt separates the high laboratory from the offices. Above
 // this, the 1930s tooth course still projects under the 1952 addition.
 bead(g,0,7.041,.04,2*Z,.123,.076,tint(grey,.861))
 dentils(g,Z*2+1.329,R,white,.746)
 for(const s of BOTH){
    if(!west||s>0)jacket(g,s*8.521,R+.055,.359)
    plumbing(g,s*(Z-.277),.045,.143,R-.612,0xcfc3b1)
 }
 // Deep slats in the gable vent with the ends of the cast purlins
 // visible just below the sloping timber fascia.
 B(g,0,18.195,.056,.811,.907,.123,0x726453,.024,WOOD)
 F(g,0,18.253,.128,.692,.806,0x443a33,DARK)
 level(g,105,()=>{for(let j=0;j<7;j++)bead(g,0,18.295+j*.106,.186,.643,.041,.118,j%2?0x726052:0x927b67,WOOD)})
 for(let i=-3;i<=3;i++){
    const X=3.26*i,y=H-(H-E)*abs(X)/(Z+.848)
    B(g,X,y-.577,.403,.317,.471,.918,eave,.034)
    bead(g,X,y-.558,.888,.279,.272,.065,white)
 }
 if(!west)for(const s of BOTH)ivy.cover(g,4.227,1.261,11.332,bays,{x:s*8.297,name:45*s,amount:.592,grade:1.016})
}
function stair(ctx,g,x){
 const h=7.315
 // The external northern stairs run west to east. A narrow landing
 // halfway along breaks its unusually long, straight flight.
 const hand=0xdcd7c5,concrete=0xb0a590
 g.frame(x,0,0,()=>{
    B(g,0,h-.297,1.208,3.611,.304,2.425,concrete,.023)
    for(const s of BOTH)B(g,s*1.513,.042,2.037,.261,h-.278,.271,0x917f71,.018)
    B(g,1.131,.029,.161,.159,h-.257,.247,0x817467,.019)
    joinery(g,0,h,-.13,1.989,3.147,0x6d5448,0,2)
    trim(g,0,h,.037,2.19,3.347,.206,baseStone,.197)
    candle(ctx,g,-1.456,h+2.621,.059,.883)
    const flights=[[1.684,h,18,5.432],[8.187,3.91,20,6.079]]
    const bars=[]
    for(let i=0;i<2;i++){
       const [X,y,n,run]=flights[i]
       const low=i===0?3.91:.149
       const dx=run/n,dy=(y-low)/n
       for(let j=0;j<n;j++){
          B(g,X+dx*(j+.5),y-dy*(j+1)-.111,1.22,dx+.012,dy+.11,2.173,vary(g,concrete,.027),.011)
          level(g,84,()=>bead(g,X+dx*(j+.5),y-dy*j-.203,2.314,dx,.054,.133,0x85786c))
          if(j%4===0||j===n-1)bars.push([X+j*dx,y-j*dy])
       }
       line(g,X-.096,y-.284,X+run+.079,low-.288,1.208,.262,2.153,0x847c70)
       if(i===0){
          B(g,7.653,3.644,1.209,1.197,.262,2.188,concrete,.025)
          for(const z of [.301,2.131])B(g,7.606,.051,z,.224,3.616,.222,0x938474,.021)
          bars.push([7.133,3.911])
       }
    }
    B(g,14.714,.043,1.228,.951,.105,2.268,0xb3a188,.024)
    for(const s of BOTH){
       const z=1.217+s*1.034
       const pts=s>0?[[-1.762,h],[-.697,h],[.449,h],...bars]:bars
       for(const [x,y] of pts)box(g,x,y,z,.045,1.062,.048,hand,IRON)
       for(let j=1;j<pts.length;j++)for(const d of [.523,1.013]){
           const [a,b]=pts[j-1],[c,e]=pts[j]
           line(g,a,b+d,c,e+d,z,.047,.051,hand,IRON)
       }
    }
    for(const y of [h+.516,h+1.015])box(g,-1.771,y,1.126,.051,.048,2.23,hand,IRON)
 })
}
function laboratories(ctx,g,ivy,south){
 const bays=[],W=X*2,spacing=4.003
 const stairX=12.009
 row(13,spacing,(x,i)=>{
    for(let j=0;j<3;j++){
       if(!south&&j===1&&i===9)continue
       bays.push(waterWindow(x,j,j===0?2.144:2.452))
    }
 })
 const door=opening(stairX,7.292,2.039,3.2)
 wall(g,W,.171,E-.035,grey,bays,south?[]:[door],{relief:south?.073:.043})
 vertical(g,bays)
 for(const j of south?[2,13,26,34]:[4,20,33]){
    if(!bays[j])continue
    casement(g,bays[j],j%2?1:-1,.725+.274*sin(j*.876),bays[j][3]>3?2:0)
 }
 graniteBase(g,0,W)
 bead(g,0,7.028,.051,W,.169,.111,0x887b6c)
 dentils(g,W+1.418,R,white,.721)
 if(south)row(12,spacing,(x,i)=>{
    // Upper portion of the pilaster dies into the original cornice.
    box(g,x,.138,.088,.717,R-.749,.259,pillar,brick)
    box(g,x,.015,.154,.781,1.271,.347,baseStone)
    B(g,x,1.255,.171,.817,.138,.371,base,.023)
    bead(g,x,6.993,.296,.822,.213,.23,0x897868)
    B(g,x,R-.911,.189,.844,.184,.422,edgeCol,.019)
    if(i%3===0)plumbing(g,x-.274,.052,.339,R-.764,0xc9baaf)
 })
 else{
    reveal(g,door,0,.15,0x867a6b,brick)
    stair(ctx,g,stairX)
    const openings=[...bays,[stairX,7.106,3.419,3.68]]
    ivy.cover(g,W,.315,R-.734,openings,{grade:1.156,name:68,depth:.147,amount:(x,y)=>.602+.243*cos(x*.346+sin(y*.59))})
 }
 for(const i of south?[0,2,5,6,9,11]:[0,4,7,11]){
    const x=(i-6)*spacing
    jacket(g,x+.488,R+.059,.336)
    level(g,84,()=>line(g,x-.065,R+.428,x-.596,R+.847,.157,.035,.036,0x8e867a,IRON))
 }
 for(const s of BOTH)plumbing(g,s*(X-.309),.016,.199,E-.461,0x9c9384)
 // Original wooden eaves and a gutter running the length of the roof.
 band(g,0,-.018,W+1.676,[[E-.363,0],[E-.307,.214,lip],[E-.219,.749,edgeCol],[E-.101,.856,white],[E+.016,.831,iron]])
 level(g,105,()=>studs(g,0,E-.378,.65,W+.621,.823,.162,.717,.184,lip,WOOD))
}
function waterHall(ctx,ivy){
 const g=crafts(ctx,building),roof=crafts(ctx,building)
 for(const s of BOTH){
    g.frame(s*X,0,-s*Q,()=>gableFace(ctx,g,ivy,s<0))
    g.frame(0,s*Z,s>0?0:PI,()=>laboratories(ctx,g,ivy,s>0))
 }
 g.flat(0,.178,0,2*X,2*Z,ash,0,STONE)
 g.emit()
 gable(roof,0,E,0,2*X+1.696,2*Z+1.696,H-E,slate,{warm:false,header:grey,over:.848,trim:.23,facing:edgeCol})
 for(const s of BOTH)roof.frame(s*X,0,-s*Q,()=>{
    bead(roof,0,E-.061,.169,Z*2+.113,.088,.191,iron,IRON)
    bead(roof,0,E+.018,.199,Z*2+.148,.032,.165,lip,IRON)
    for(const t of BOTH){
      segment(roof,[0,H-.371,.782],[t*(Z+.799),E-.352,.782],.136,wheat,WOOD)
      segment(roof,[0,H-.187,.834],[t*(Z+.803),E-.166,.834],.217,eave,WOOD)
      segment(roof,[0,H-.027,.914],[t*(Z+.968),E-.053,.914],.081,lip,IRON)
      segment(roof,[0,H-.401,.211],[t*Z,E-.119,.211],.184,tint(white,.829),WOOD)
    }
 })
 roof.emit()
}

function bamboo(g,x,z,s=1,seed=1){
 const r=random(78931+seed*83123)
 g.frame(x,z,.631*seed,()=>{
    for(let j=0;j<10;j++){
       const theta=j*2.39996,radius=s*(.098+.417*r())
       const h=s*(1.945+r()*1.637),dx=radius*sin(theta),dz=radius*cos(theta)
       const a=[dx,.113,dz],b=[1.665*dx,h,1.788*dz]
       g.beam(a,b,.031*s,0x79823e,6,WOOD)
       for(let i=0;i<5;i++){
          const t=.382+.154*i
          const axis=theta+i*2.417
          const spread=s*(.764+.32*r())*(1.147-.613*t)
          const first=mix(a,b,t),v=[first[0]+spread*sin(axis),first[1]+.237*s,first[2]+spread*cos(axis)]
          level(g,105,()=>g.beam(first,v,.023*s,0x72813b,4,WOOD))
          for(let k=0;k<6;k++){
             const root=mix(first,v,.313+.136*k),len=s*(.363+.281*r())
             const A=axis+(k%2?-1:1)*(.386+1.216*r()),drop=len*(.471-.648*max(0,t-.434))
             const U=len*sin(A),V=len*cos(A)
             const mid=[root[0]+U*.458,root[1]+.06*s,root[2]+V*.471]
             const tip=[root[0]+U,root[1]-drop,root[2]+V]
             const left=[mid[0]-V*.161,mid[1]-.026*s,mid[2]+U*.16]
             const right=[mid[0]+V*.171,mid[1]-.053*s,mid[2]-U*.17]
             const leaf=vary(g,t<.57?0x3d613e:t<.817?0x61843d:0x9faf4e,.138)
             g.tri(root,left,tip,leaf,WOOD)
             g.tri(root,tip,right,tint(leaf,1.126),WOOD)
          }
       }
    }
 })
}
function waterGardens(ctx,t){
 const g=crafts(ctx,building)
 const {tree,hedge,bowl,flowering,cycle,park,trail,stone,post}=t
 const occupied=(x,z,r=0)=>{
    if(x<-75-r||x>4+r||z<95-r||z>144+r)return false
    const [u,v]=local(x,z,building)
    return u>-32.469&&u<33.861&&v>-18.514&&v<15.58
 }
 ctx.skipTree.push(occupied)
 ctx.skipGrass.push(occupied)
 ctx.skipLamp.push((x,z)=>x>-71.4&&x<-69.5&&z>117.2&&z<119.3)
 g.frame(-X,0,Q,()=>{
    paved(g,[[-10.782,-.04],[10.77,-.04],[10.83,5.757],[8.961,6.543],[-8.36,6.161],[-10.784,5.452]],.144,0xbaa98f,true)
    const outline=[[-10.353,.037],[-3.927,.037],[-3.487,.642],[-3.721,1.986],[-4.927,2.544],[-8.863,2.229],[-10.36,1.816]]
    ribbonBed(g,outline,.164,.132,0xc8b690)
    bamboo(g,-4.557,1.049,1.13,1)
    bamboo(g,-7.853,.937,1.212,4)
    t.bank(g,[-9.74,3.077],[-2.911,3.162],.161,0,0,1.058)
    t.bank(g,[-8.41,4.864],[-1.016,4.513],.162,0,0,1.084)
    t.drift(g,-2.311,1.738,.163,.104,.89)
    t.drift(g,-1.561,2.347,.163,-.18,.981,2)
    t.bank(g,[3.462,4.441],[9.864,4.766],.161,0,0,.724)
    post(g,-9.411,3.518,0,1.092,.16,.622)
    mountainPeach(ctx,g,-5.771,1.649)
    hedge(g,'privet',-7.451,1.856,1.669,.091,.182)
    flowering(g,-6.911,1.619,4.77,1.177,.192,1,.919)
    hedge(g,'sedge',-4.349,2.062,1.408,.331,.181)
    stone(g,-4.162,1.876,.841,1.524,.198,2)
    ribbonBed(g,area(7.318,1.076,5.912,2.213),.176,.131)
    tree(g,'cedar',8.821,1.287,9.364,1.311,0,.16)
    flowering(g,7.429,1.214,5.478,1.713,.203,0,1.182)
    hedge(g,'yew',8.722,1.698,1.945,1.63,.204)
    hedge(g,'hosta',5.597,2.113,1.482,.36,.181)
    park(g,-5.625,3.957,7,-.077,.159,.742,1)
    park(g,7.314,3.627,6,.118,.165,.769,0)
    cycle(g,4.051,1.339,-1.412,2,.156)
    bowl(g,-2.262,.911,'blue',1.163,.163)
    bowl(g,2.473,.817,'rose',1.047,.156)
    for(const s of BOTH){
       B(g,s*2.072,.154,1.549,.117,.67,.117,0x98774f,.022,WOOD)
       B(g,s*2.072,.762,1.549,.151,.113,.153,0xc7995c,.017,WOOD)
    }
    pathStones(g,-12.031,1.836,2.435,3.837,.135,0xbca98f)
    pathStones(g,-12.062,4.815,2.264,2.403,.132)
    trail(g,-13.462,3.177,3.43,Q,.053)
 })
 g.frame(0,Z,0,()=>{
    // The carriageway widens into the green verge toward the east.
    pathStones(g,0,.831,52.773,1.747,.131,0xbcae9a,true)
    for(let i=0;i<7;i++){
       const x=-22.671+i*7.666,k=i%4,z=2.677+i*.396
       if(i!==1&&i!==4)tree(g,['plane','ginkgo','cedar','scholar'][k],x+.494,z,7.271+1.928*cos(2.277*i),i*1.037,i%2)
       if(i!==3){
          flowering(g,x,z-.176,5.777,1.372+.129*i,.029,i%4,.986)
          hedge(g,k===1?'privet':'box',x+1.083,z+.247,1.692,1.24*i)
          if(k===0||k===2)stone(g,x+.761,z+.939,1.418,.543,.035,i%3)
          trail(g,x,z+.941,5.327,.034,.03,i%2?'salvia':'marigold')
       }else{
          pathStones(g,x,z+.077,5.838,4.673,.137,0xc1b198)
          park(g,x-.063,z-.616,6,-.026,.155,.73,2)
       }
       if(i===2||i===5)post(g,x-2.945,z+.837,0,.897,.21,.659)
    }
    cycle(g,-17.452,.818,.112,1,.149)
    bench(g,9.696,1.08,.06,.153,2.467)
 })
 g.frame(0,-Z,PI,()=>{
    pathStones(g,0,.716,52.877,1.428,.133,0xb3a894,true)
    for(let i=0;i<8;i++){
       const x=-23+i*6.543
       if(i!==2)tree(g,i%2?'cypress':'ginkgo',x,5.079+.63*cos(i*2.53),8.151+1.898*sin(i*3.927),i*4.562,i%2)
       if(i<5&&i!==3)flowering(g,x,2.601,4.376,1.793,.04,0,1.062)
       hedge(g,i%2?'box':'spiraea',x+1.526,4.307,1.927,.922*i)
       if(i===4||i===6||i===0)stone(g,x-.499,4.606,2.211,.373,.031,1)
       trail(g,x,3.022,6.038,.079,.049,'blue',1.333)
       trail(g,x,6.156,5.374,-.219,.06,'daisy',1.226)
    }
    bench(g,-3.676,2.644,.092,.081)
    pathStones(g,-3.831,2.208,3.182,1.831,.126)
    post(g,9.572,3.119,0,1.041,.083,.712)
    post(g,-9.426,1.928,1,.984,.056,.739)
 })
 g.frame(X,0,-Q,()=>{
    pathStones(g,0,1.122,21.642,2.378,.139,0xb9ab95,true)
    for(const s of BOTH){
       tree(g,s<0?'scholar':'cedar',s*6.628,3.264,s<0?9.266:7.71,s*.539,1)
       flowering(g,s*6.42,3.778,6.394,1.916,.052,s<0?1:0,1.214)
       stone(g,s*7.239,4.331,1.632,1.862,.03,1)
       hedge(g,'hosta',s*7.331,4.972,1.713,.821)
    }
    cycle(g,.381,.828,.337,2,.153)
    park(g,-6.996,1.485,6,.028,.149,.683,2)
    trail(g,0,3.097,20.037)
 })
 g.emit()
}
export function water(ctx,t,ivy){
 waterHall(ctx,ivy)
 waterGardens(ctx,t)
}
