// The north side of the old school court. The tall western sash and
// clipped gable survive immediately beside the 2025 alumni building.
import {
 buildings,crafts,B,F,box,bead,wall,opening,face,reveal,rect,area,flatRoof,band,joinery,plaque,
 arch,pane,trim,ribbon,dot,turn,orb,flights,candle,studs,line,plenum,segment,plumbing,hip,ridge,
 slope,level,vary,tint,row,list,lamp,sin,cos,round,floor,min,max,abs,PI,TAU,Q,BOTH,IRON,WOOD,
 STONE,GLASS,DARK,brick,porcelain,ivory,buff,ash,lead,steel,gild
} from './schoolCraft.js'
import {bench,edge,pathStones,paved,ribbonBed} from './schoolBeds.js'

const tf=buildings[509],alumni=buildings[636]
const field=0x978776,brickLight=0x9d907c,grout=0x847563,oldTile=0xbb6447,rafters=0x655446,
 enamel=0x7c8d93, milk=0xf7f2e4, brass=0xad8759, slate=0x49545c,
 granite=0xb4aa99, dove=0x85807b, steelBlue=0x486275,glassGrey=0x5b717a
const X=13.81,Z=7.91, sill=.78, H=7.418

function foundation(g,w){
 // Irregular quartz and sandstone below the continuous white plinth.
 box(g,0,.016,-.097,w,.591,.353,0x958571)
 box(g,0,.523,-.022,w+.017,.257,.277,milk)
 level(g,84,()=>{
   const n=round(w/.439),length=w/n
   row(n,length,(x,i)=>{
      const h=.241+.088*g.rand(),j=(g.rand()-.5)*.067
      B(g,x,.193+j,.048,length-.018,h,.176,vary(g,i%4===2?0xb49775:0x978373,.143),.065,STONE,j*1.98,true)
      if(i%2)B(g,x+.161,.128,.081,.197,.123,.144,0xb49e83,.047,STONE,-.13,true)
   })
 })
}
function quoin(g,x,w,h=H-sill-.422,z=0){
 box(g,x,sill,z-.044,w,h,.311,tint(field,.81),brick)
 const n=round(h/.487)
 row(n,h/n,Y=>{
    const y=sill+Y+h/2
    bead(g,x,y+.01,z+.177,w,h/n-.041,.105,vary(g,field,.049),brick)
    level(g,105,()=>bead(g,x,y+h/n-.067,z+.202,w+.01,.039,.062,vary(g,brickLight,.034),STONE))
 })
}
function flatArch(g,x,y,z,w,h=.449){
 // A shallow fan of vertical soldier bricks instead of a horizontal
 // texture. Header joints radiate by a few degrees toward the jamb.
 const n=round(w/.171)
 level(g,105,()=>row(n,w/n,u=>{
   const dx=u/w*.372,k=w/n-.011
   const c=vary(g,brickLight,.078)
   g.quad([x+u-k/2,y,z],[x+u+k/2,y,z],[x+u+dx+k*.548,y+h,z],[x+u+dx-k*.548,y+h,z],c,STONE)
 }))
}
function leaded(g,x,y,z,w,h,rows,body=true){
 const head=body?1.151:0,frame=0x839399
 trim(g,x,y,z+.025,w,h,.095,frame,.111,WOOD)
 const lower=h-head
 if(head)bead(g,x,y+lower,z+.115,w,.119,.176,enamel,WOOD)
 for(const s of BOTH)bead(g,x+s*w/6,y,z+.099,.089,h,.152,frame,WOOD)
 level(g,105,()=>{
    // Long dark rectangles inside the blue sash. The intersections
    // are narrow stepped brass came, not large bars on the glass.
    const ww=w/3
    const light=(X,Y,H)=>{
       const width=ww*.318,height=H*.54
       const zeta=z+.058
       F(g,X,Y,zeta,.027,H*.238,slate,IRON)
       F(g,X,Y+H*.759,zeta,.027,H*.242,slate,IRON)
       for(const s of BOTH){
          F(g,X+s*width*.5,Y+H*.23,zeta,.032,height,slate,IRON)
          F(g,X,Y+H*(s>0?.762:.221),zeta,width,.027,slate,IRON)
       }
    }
    row(3,ww,X=>{
       for(let j=0;j<rows;j++)light(x+X,y+j*lower/rows,lower/rows)
       if(head)light(x+X,y+lower,head)
    })
    for(let j=1;j<rows;j++)bead(g,x,y+j*lower/rows,z+.082,w,.06,.091,tint(frame,1.142),WOOD)
 })
}
function alumniWest(ctx,g,west){
 const d=2.152,height=5.824,top=sill+height,transom=top-1.185
 const apertures=[-4.172,4.172].map(x=>[x,1.907,2.159,top-1.907,{
    t:.106,bars:0,high:0,wood:enamel,glass:west?0x677985:0x788b95,sill:true,dim:.185
 }])
 if(!west)apertures.push([0,1.901,2.117,top-1.901,{bars:0,high:0,sill:true,wood:enamel}])
 wall(g,2*Z,.57,H-.56,field,apertures,west?[rect(0,sill,d,height)]:[],{depth:.236,relief:.092})
 foundation(g,2*Z)
 for(const x of [-7.243,-2.195,2.195,7.243])quoin(g,x,abs(x)>4?1.291:1.014)
 for(const [x,y,w,h] of apertures)leaded(g,x,y,-.203,w,h,3)
 for(const x of [-4.172,0,4.172])flatArch(g,x,top,.023,d+.039,.523)
 band(g,0,0,Z*2,[[H-.535,0],[H-.462,.116,grout],[H-.389,.129,brickLight],[H-.282,.064,field],[H-.237,.001,field]],field,brick)
 if(!west)return
 reveal(g,rect(0,sill,d,height),0,.234,tint(field,.806),brick)
 for(const s of BOTH){
    const x=s*.541
    B(g,x,sill,-.203,1.073,3.502,.117,tint(enamel,.793),.02,WOOD)
    pane(g,x,sill+1.009,-.138,.821,2.326,{t:.051,wood:enamel,bars:0,high:.519,glass:0x465b68,dim:.16})
    B(g,x,sill+.135,-.134,.806,.696,.057,tint(enamel,.902),.016,WOOD)
    trim(g,x,sill+.179,-.102,.733,.61,.033,tint(enamel,1.022),.042,WOOD)
    g.cyl(s*.116,1.986,-.067,.024,.024,.342,brass,6,IRON)
    candle(ctx,g,s*1.449,4.532,.051,.951)
    B(g,x*4.296,.088,.896,.53,.498,1.734,granite,.044)
    B(g,x*4.296,.549,.903,.638,.193,1.856,0xd4bea2,.035,STONE,.001,true)
 }
 for(const x of [-.551,.551])B(g,x,4.026,-.113,1.08,.294,.148,enamel,.021,WOOD)
 pane(g,0,transom,-.206,d,1.181,{wood:enamel,bars:0,high:0,t:.071})
 leaded(g,0,transom,-.167,d,1.181,1,false)
 B(g,0,4.262,-.128,d,transom-4.269,.173,milk,.022)
 trim(g,0,4.222,-.043,d,transom-4.188,.119,enamel,.087,WOOD)
 plaque(g,'部方同',0,4.816,-.022,1.768,.789,0x392e2e)
 B(g,-2.197,3.203,.186,1.083,.759,.123,0x4c4542,.036,IRON)
 trim(g,-2.197,3.262,.252,1.019,.656,.047,0x7f674d,.032,IRON)
 g.sign('清华校友总会',-2.197,3.658,.271,.901,.189,0xffde9c)
 F(g,-2.199,3.438,.284,.633,.026,brass,IRON)
 flights(g,0,.153,4.109,.155,sill,4,1.621,0xc1aa90)
 g.threshold(0,.653,2.548,1.349,0,3.223)
}
function clippedGable(g,x,z,w,d,y,h,colour,wallColour,sawn=.962,over=.562){
 const u=w/2,v=d/2,Y=y+h,drop=h*sawn/v,cut=sawn*1.138,b=y+h-drop
 for(const s of BOTH)g.frame(x,z,s===1?0:PI,()=>{
   slope(g,[-u,y,v],[u,y,v],[u,b,sawn],[-u,b,sawn],colour)
   slope(g,[-u,b,sawn],[u,b,sawn],[u-cut,Y,0],[-u+cut,Y,0],colour,{nose:false})
   B(g,0,y-.162,v-.107,w+.044,.191,.197,rafters,.026,WOOD)
   box(g,0,y-.069,v+.008,w+.081,.089,.129,0x756759,IRON)
   level(g,105,()=>studs(g,0,y-.287,v-.142,w-.196,.494,.107,v*.084,.167,rafters,WOOD))
   g.frame(u,0,-Q,()=>{
      const ends=[[-v+over,y-.276],[v-over,y-.276],[v-over,y+h*over/v],[sawn,b],[-sawn,b],[-v+over,y+h*over/v]]
      face(g,ends,[],-over,wallColour,brick)
      slope(g,[-sawn,b,0],[sawn,b,0],[0,Y,-cut],[0,Y,-cut],tint(colour,1.035),{rolls:false})
      for(const j of BOTH){
         line(g,j*v,y-.074,j*sawn,b-.087,0,.194,.198,rafters,WOOD,.023)
         line(g,j*v,y-.002,j*sawn,b+.015,.046,.076,.17,tint(rafters,1.411),WOOD)
         ridge(g,[j*sawn,b,0],[0,Y,-cut],tint(colour,1.082),.084,.38)
         level(g,105,()=>{
           const n=max(3,round((v-sawn)/1.118))
           for(let i=0;i<n;i++){
              const q=sawn+(v-sawn)*(i+.368)/n
              box(g,q*j,Y-h*q/v-.248,-over*.5,.17,.176,over+.078,rafters,WOOD)
           }
         })
      }
      const cy=y+h*.517,r=min(.403,h*.139)
      dot(g,0,cy,-over+.031,r,0x393031,16,DARK)
      arch(g,0,cy,-over+.092,r,r,.149,.109,0x826d5c,STONE,20,0,TAU)
      level(g,84,()=>{
        for(let i=0;i<16;i++){
           const a=TAU*i/16
           line(g,r*cos(a)+.012,r*sin(a)+cy,(r+.143)*cos(a),(r+.143)*sin(a)+cy,-over+.097,.022,.016,0xd9bfa5,STONE)
        }
        for(const a of [-.23,-.098,.043,.169])F(g,0,cy+a,-over+.052,r*1.496,.044,0x64564b,WOOD)
      })
   })
 })
 ridge(g,[x-u+cut,Y,z],[x+u-cut,Y,z],tint(colour,1.122),.157,.544)
}
function flank(ctx,g,north){
 const windows=[]
 if(north){
   for(let j=0;j<6;j++){
      const x=-5.713+3.537*j
      windows.push([x,2.413,1.673,1.916,{sill:true,wood:0x80705b,high:.638,t:.09,bars:1}])
   }
 }else row(6,4.284,x=>{
    windows.push([x,1.916,2.078,3.967,{wood:slate,high:.712,t:.073,bars:2,sill:true,extra:true}])
 })
 foundation(g,2*X)
 wall(g,2*X,sill,H-sill,brickLight,windows,[],{relief:.084})
 for(const [x,y,w,h] of windows)flatArch(g,x,y+h,.012,w,.319)
 const n=north?7:6
 row(n+1,(X*2-.562)/n,x=>quoin(g,x,.513,H-sill-.119,.004))
 for(const s of BOTH)plumbing(g,s*12.768,.071,.194,7.179,0x635c59)
 if(!north)return
 // The smaller return under the north roof has its own clipped ridge
 // and light. The green rain shelter projects beyond its tall door.
 g.frame(-10.725,1.034,0,()=>{
    const w=4.62,Y=6.647
    box(g,0,.069,-.611,w,Y-.089,1.112,field,brick)
    const door=opening(0,.536,2.374,4.322,.243)
    face(g,rect(0,.047,w,Y),[door],.102,field,brick)
    joinery(g,0,.538,-.033,2.374,4.322,enamel,.243,2)
    arch(g,0,4.622,.192,1.181,.226,.186,.081,grout,STONE)
    for(const s of BOTH){
       quoin(g,s*1.973,.612,5.851,.101)
       candle(ctx,g,s*1.488,3.228,.156,.723)
    }
    flights(g,0,.156,3.041,.133,.53,2,.844,ash)
    g.frame(0,-2.376,Q,()=>clippedGable(g,0,0,5.853,5.251,Y,2.038,oldTile,field,.467,.433))
 })
}
function shade(g){
 // Curving teal canopy on the north. A translucent appearance is
 // suggested by alternating stripes of the pale ribs and smoked glass.
 const w=4.292
 for(let j=0;j<7;j++){
    const a=j*PI/16,d=(j+1)*PI/16
    const A=[2.392+.451*cos(a),.198+.826*sin(a)],D=[2.392+.451*cos(d),.198+.826*sin(d)]
    g.quad([-w*.5,...A],[w*.5,...A],[w*.5,...D],[-w*.5,...D],0x447c77,IRON)
    row(6,w/5,x=>g.beam([x,A[0]+.019,A[1]],[x,D[0]+.019,D[1]],.019,0x889b8b,4,IRON))
 }
 box(g,0,.319,.741,w-.043,1.739,.124,0x9a9783,STONE)
 for(const x of [-1.436,-.092,1.278])F(g,x,.483,.822,1.139,1.4,0xe5d7b4,STONE)
 for(const s of BOTH)box(g,s*w*.491,.128,.713,.094,2.459,.122,0x576d69,IRON)
 box(g,0,2.026,.708,w,.121,.171,0x60716e,IRON)
}
function original(ctx){
 const g=crafts(ctx,tf)
 g.flat(0,H-.022,0,2*X,2*Z,rafters,0,WOOD)
 for(const s of BOTH){
    g.frame(s*X,0,-s*Q,()=>alumniWest(ctx,g,s<0))
    g.frame(0,s*Z,s<0?PI:0,()=>flank(ctx,g,s<0))
 }
 clippedGable(g,0,0,2*X+.962,2*Z+1.164,H,4.187,oldTile,field,.99,.481)
 g.frame(5.746,-Z-.057,PI,()=>shade(g))
 g.emit()
}

// White belvedere at the back of the new entry. Handrails and the
// little central arch are legible against the recessed dark glazing.
function belvedere(g){
 const w=6.96,y=1.236,lintel=4.669,rail=5.731
 for(const s of BOTH)for(const i of [0,1]){
    const x=s*(i?3.216:1.077)
    B(g,x,y,0,.451,.374,.471,ivory,.027)
    turn(g,x,y+.349,0,[
        [0,.225],[.105,.211],[.145,.158],[.214,.171],[.264,.134],[2.793,.112],
        [2.826,.148],[2.908,.141],[2.969,.196],[3.012,.207]
    ],12,milk)
    B(g,x,4.567,0,.461,.105,.446,milk,.016)
 }
 B(g,0,lintel,-.113,w,.273,1.086,milk,.042)
 B(g,0,lintel+.241,-.109,w+.326,.112,1.216,porcelain,.024)
 B(g,0,lintel+.334,-.157,w+.537,.103,1.289,ivory,.017)
 level(g,84,()=>studs(g,0,4.738,.493,w-.081,.157,.088,.101,.093,ivory))
 for(const s of BOTH){
    B(g,0,5.131,s*.174,w,.081,.119,ivory,.016)
    B(g,0,rail,s*.174,w+.091,.117,.144,porcelain,.017)
    for(const x of [s*3.236,s*1.321]){
       B(g,x,5.179,.129,.349,.741,.39,milk,.027)
       B(g,x,5.88,.129,.431,.08,.442,ivory,.013)
       orb(g,x,6.086,.129,.129,porcelain,STONE,9)
    }
 }
 level(g,105,()=>row(30,.217,u=>box(g,u,5.196,.143,.057,.54,.069,milk)))
 const stone=0xf5efe1
 for(const x of [-1.958,0,1.958]){
    const core=x===0,W=core?2.347:1.566,H=core?1.983:1.356
    const h=core?1.47:1.11,t=core?.414:.224
    const hole=opening(x,5.187,2*t,h,t*1.019)
    face(g,rect(x,5.133,W,H),[hole],-.172,stone,STONE)
    reveal(g,hole,-.172,.618,stone,STONE)
    B(g,x,5.131+H,-.519,W+.233,.117,1.02,ivory,.029)
    B(g,x,5.247+H,-.502,W+.146,.071,.951,porcelain,.014)
    arch(g,x,5.185+h-t,-.122,t,t,.112,.071,porcelain)
    if(core){
       const base=5.307+H
       const profile=list(13,i=>[1.039*sin(i*Q/12),1.218*cos(i*Q/12)])
       turn(g,0,base,-.751,profile,24,0xfcf6e6,STONE,.613)
       orb(g,0,base+1.065,-.751,.064,porcelain,STONE,8)
    }else for(const s of BOTH)orb(g,x+s*.474,6.776,-.272,.088,porcelain,STONE,6)
 }
 for(const s of BOTH){
    const x=s*1.041
    bead(g,x,5.133,-.044,.121,1.999,.18,ivory)
    B(g,x,6.976,-.057,.203,.096,.213,porcelain,.021)
    B(g,x,7.066,-.097,.231,.064,.256,porcelain,.015)
    orb(g,2.624*s,6.747,-.289,.111,ivory,STONE,8)
 }
 level(g,105,()=>{
    row(27,.234,x=>turn(g,x,5.191,.142,[[0,.066],[.073,.073],[.22,.042],[.391,.069],[.509,.063]],6,milk))
    for(const s of BOTH){
       const u=3.231*s
       B(g,u,5.907,.146,.377,.087,.398,milk,.016)
       turn(g,u,5.997,.146,[[0,.152],[.041,.161],[.127,.096],[.166,.084]],7,milk)
    }
 })
}
function clubLights(ctx,g,x){
 g.frame(x,1.216,0,()=>{
    B(g,0,1.148,0,.707,.258,.741,0xe3d9ca,.046)
    row(3,.243,(u,i)=>{
       const H=i===1?4.938:4.426
       turn(g,u,1.39,0,[[0,.102],[.387,.079],[.468,.088],[.561,.054],[H-1.52,.038]],7,0x373333,IRON)
       const v=u*1.897
       g.beam([u,H-.219,0],[v,H-.219,0],.038,lead,6,IRON)
       g.cyl(v,H-.227,0,.079,.108,.14,steel,8,IRON)
       orb(g,v,H+.038,0,.181,milk,19,10)
    })
    for(const s of BOTH){
       segment(g,[0,4.252,0],[0,4.252,s*.326],.052,lead)
       orb(g,0,4.459,s*.312,.158,milk,19,8)
    }
    lamp(ctx,g,0,4.461,.074,.778)
 })
}
function clubWindows(g,w,count,height,pigment,door=false,tall=false){
 const spacing=(w-1.937)/count,windows=[]
 const boundary=count%2?floor(count/2):-1
 row(count,spacing,(x,i)=>{
   if(!door||i!==boundary)windows.push([x,1.939,tall?1.374:1.496,height-3.013,{
      bars:1,wood:slate,glass:glassGrey,high:.666,t:.081,dim:.45
   }])
 })
 const d=rect(0,1.145,1.994,4.451)
 wall(g,w,1.113,height-1.064,pigment,windows,door?[d]:[],{depth:.247,relief:.033})
 box(g,0,.01,-.101,w,1.123,.281,granite)
 for(const [x,y,W,H] of windows){
    B(g,x,y-.067,-.055,W+.102,.063,.429,dove,.019,IRON)
    bead(g,x,4.337,-.126,W,.116,.116,slate,IRON)
    level(g,105,()=>{
       bead(g,x,y+H*.861,-.148,W,.089,.087,slate,IRON)
       F(g,x,y+H*.348,-.154,W,.083,0x938b80,IRON)
       for(const s of BOTH)F(g,x+s*W*.429,y,-.144,.056,H,0x9c9b97,IRON)
    })
 }
 if(door){
    reveal(g,d,0,.233,dove,brick)
    joinery(g,0,1.145,-.21,1.994,4.451,slate)
    B(g,0,5.477,.453,3.486,.164,1.464,0x888688,.026,IRON)
    flights(g,0,.1,3.131,.17,1.145,6,2.21,buff)
 }
}
function cladding(g,w,y,h,d,panel=1.382){
 const n=round(w/panel)
 box(g,0,y,-d*.437,w,h,d*.854,0x898578,IRON)
 row(n,w/n,x=>{
   const Y=y+h*.264
   bead(g,x,y,.041,w/n-.012,h*.264-.012,.099,0xb6ad9d,STONE)
   bead(g,x,Y,.045,w/n-.013,h*.736,.103,vary(g,0xd1cabb,.024),STONE)
 })
}
function vitrine(g,w,h,y=1.237){
 F(g,0,y,-.126,w,h,0x3b4e59,DARK)
 const cols=max(2,round(w/1.411))
 row(cols,w/cols,(x,j)=>{
    const H=h/3
    for(let i=0;i<3;i++){
       F(g,x,y+i*H+.032,-.043,w/cols-.067,H-.059,vary(g,i===0?0x627a83:0x445863,.156),w<8&&j%2===1&&i===0?GLASS:DARK)
    }
 })
 row(cols+1,w/cols,x=>box(g,x,y,.004,.076,h,.094,slate,IRON))
 for(let j=1;j<3;j++)bead(g,0,y+h*j/3,.044,w,.078,.109,slate,IRON)
}
function entry(ctx,g){
 const W=18.433,D=21.742,H=10.272,h=1.203,R=4.647
 const shadow=0x70675e,cool=0x807a72
 // Road side: two grooved sandstone returns, side lights, deep reveal,
 // upper aluminium frame, and an open ceremonial forecourt beneath.
 for(const s of BOTH){
    const x=s*(W/2+6.019)*.5
    B(g,x,h,-2.62,W/2-6.014,H-h+.216,5.223,0x8b8379,.039,brick)
    box(g,s*4.892,h,-2.751,.51,H-h,5.449,cool,brick)
    box(g,s*5.576,h,-4.853,1.1,H-h,.623,cool,brick)
    g.frame(s*5.581,-.36,0,()=>vitrine(g,.952,H-h,h))
    box(g,x,h,.024,2.156,H-h,.192,0x6b655d,brick)
    row(15,(H-h)/15,Y=>bead(g,x,Y+(h+H)*.5,.211,2.139,(H-h)/15-.041,.124,vary(g,0x857f77),brick),(H-h)/30)
 }
 B(g,0,.033,-2.576,W,h-.018,5.61,granite,.052)
 B(g,0,h-.166,.762,W+.092,.167,2.134,0xd1c6b6,.033)
 B(g,0,10.254,-2.286,W+.037,.846,5.076,0xb5ac99,.042)
 g.frame(0,.309,0,()=>cladding(g,W+.152,H-.094,1.644,.81,1.421))
 for(const s of BOTH){
   g.frame(s*(W/2+.019),-1.736,-s*Q,()=>cladding(g,4.102,H-.094,1.644,.71,1.399))
 }
 // Render the model against its actual glass background. The warmer
 // light is deliberately low so the narrow balusters retain their shape.
 g.frame(0,-5.002,0,()=>{
   vitrine(g,R*2+.312,9.096,h)
   // The outer office glass is green-grey, relieved by a black metal
   // frame, a transom and a low, worn kick plate on each door.
   for(const s of BOTH){
      const x=s*3.111
      B(g,x,1.228,.102,2.652,.179,.158,slate,.018,IRON)
      bead(g,x,8.993,.104,2.813,.138,.108,0x323c40,IRON)
      bead(g,s*3.248,h,.089,.081,8.987,.09,0x343f43,IRON)
      bead(g,s*1.761,h,.161,.123,3.617,.161,0x384148,IRON)
   }
   B(g,0,h,.138,3.498,3.487,.189,slate,.037,IRON)
   for(const s of BOTH){
      pane(g,s*.819,h+.124,.273,1.547,3.267,{wood:0x354547,bars:0,high:.79,dim:.6})
      B(g,s*.829,h+.112,.312,1.573,.244,.117,0x9a9080,.016,IRON)
      F(g,s*.823,2.81,.343,1.524,.058,0xa5997d,IRON)
      F(g,s*.823,4.041,.307,1.236,.291,0x6a7b79,GLASS)
      for(const v of [2.079,2.874])B(g,s*.117,v,.375,.097,.084,.163,0x93765a,.014,IRON)
      g.cyl(s*.119,2.031,.426,.024,.024,.887,buff,6,IRON)
   }
   B(g,0,4.722,.282,3.814,.141,.641,slate,.017,IRON)
 })
 for(const s of BOTH){
    B(g,s*4.5,h,-2.754,.101,9.062,4.548,0x82786d,.024,brick)
    lamp(ctx,g,s*2.215,6.527,-.086,.344)
    lamp(ctx,g,s*1.637,3.748,-3.819,.177)
 }
 g.frame(0,-1.336,0,()=>belvedere(g))
 // Frosted limestone pavers sit just above the poured landing.
 pathStones(g,0,-1.71,8.838,6.476,h+.012,0xb6ac9c,true)
 for(const s of BOTH){
    const x=s*2.188
    box(g,x,10.082,-1.643,.342,.052,.344,0x676764,IRON)
    box(g,x,10.035,-1.643,.214,.053,.212,0xf9e3ba,6)
 }
 row(7,1.291,x=>box(g,x,10.163,-2.355,.041,.083,5.024,0x938370,IRON))
 B(g,7.631,3.331,.234,1.792,1.279,.125,0x7d5a3c,.028,IRON)
 trim(g,7.631,3.415,.316,1.653,1.115,.043,gild,.027,IRON)
 g.sign('张剑辉楼',7.631,4.124,.327,1.44,.422,0xffe3b2)
 F(g,7.631,3.788,.346,.867,.034,0xc9976e,IRON)
 // Landing height, brass-free stainless-steel handrail and east ramp.
 flights(g,0,.878,8.919,.155,h,6,2.123,0xcabca8)
 for(const s of BOTH){
   const x=s*6.877
   B(g,x,.068,1.212,4.754,h-.078,2.537,0xb3a798,.036)
   B(g,x,h-.086,1.319,4.765,.116,2.493,0xd2c6b1,.022)
   clubLights(ctx,g,x-s*1.072)
 }
 const x1=-9.137,x2=-21.869
 const ramp=[[x2,.136],[x1,.136],[x1,h],[x2,.189]]
 ribbon(g,ramp,2.309,1.862,0xb9ad9c)
 for(const z of [.482,2.253]){
   line(g,x2,.217,x1,h+.024,z,.082,.19,0xe1d9c9)
   for(const offset of [.264,.639,.999])segment(g,[x2,.193+offset,z],[x1,h+offset,z],.048,0xaca9a2,IRON)
   row(12,(x1-x2)/11,x=>box(g,x,.192+(x-x2)/(x1-x2)*(h-.192),z,.059,1.041,.058,0xa5a7a4,IRON),(x1+x2)/2)
 }
 g.threshold(0,2.41,7.268,1.361,0,4.033)
 // The side walls of the central volume remain distinct behind the
 // colonnade. Their western connector is lower than the main roof.
 for(const s of BOTH){
    g.frame(s*W*.5,-(D+5.128)*.5,-s*Q,()=>{
       clubWindows(g,D-5.128,5,10.851,cool)
       cladding(g,D-5.078,10.806,.844,.29)
    })
 }
 g.frame(0,-D,PI,()=>{
   clubWindows(g,W,7,10.886,0x8d857b,true)
   cladding(g,W+.042,10.842,.822,.28)
 })
 B(g,0,10.831,-D*.5,W,.614,D,0xa59c8c,.044)
 flatRoof(g,0,11.466,-D*.5,W-.113,D-.191,0xb4ab9d)
 // The folded red clerestory has a glass grid recessed into the top.
 // Unlike the rolled terracotta tiles across the courtyard, these are
 // long metal folds in horizontal courses.
 const x=0,z=-8.762,w=13.263,d=15.741,rise=2.612
 hip(g,x,11.493,z,w,d,w-2.731,d-2.827,rise,0x9e5143,{metal:true,rolls:false,skipRidge:true,deck:0x473d38})
 for(let j=0;j<5;j++){
    const t=(j+.017)/5,Y=11.493+rise*t
    for(const s of BOTH){
       B(g,x,Y,z+s*(d-2.827*t)*.5,w-2.732*t,.083,.134,0xb66851,.017,IRON)
       B(g,x+s*(w-2.732*t)*.5,Y,z,.132,.083,d-2.827*t,0xad5f4d,.017,IRON)
    }
 }
 const W1=w-2.83,D1=d-2.92,Y1=11.509+rise
 for(const s of BOTH){
    B(g,x,Y1-.014,z+s*D1*.5,W1+.502,.597,.258,0x935043,.021,IRON)
    B(g,x+s*W1*.5,Y1-.014,z,.27,.598,D1+.211,0x935043,.024,IRON)
 }
 row(3,(W1-.34)/3,u=>row(4,(D1-.476)/4,v=>{
    B(g,x+u,Y1+.022,z+v,(W1-.34)/3-.151,.142,(D1-.476)/4-.156,vary(g,0x4a6778,.16),.022,DARK)
 }))
 row(4,(W1-.34)/3,u=>B(g,u,Y1+.017,z,.136,.261,D1,0x55413d,.017,IRON))
 row(5,(D1-.476)/4,v=>B(g,0,Y1+.017,z+v,W1,.261,.147,0x4a4240,.018,IRON))
 for(const s of BOTH){
    box(g,s*(W*.5-.983),11.478,-16.481,.157,.114,8.038,0x8b867f,IRON)
    if(s<0)continue
    box(g,3.836*s,11.474,-19.193,2.074,.787,1.023,0x98958d,IRON)
    plenum(g,3.836*s,11.621,-18.676,1.928,.596)
 }
}
function wing(g){
 const w=18.916,d=17.688,h=8.634
 for(const s of BOTH)g.frame(0,s*d*.5,s>0?0:PI,()=>{
   clubWindows(g,w,6,h,0x938a7e,false,true)
   cladding(g,w+.124,h-.022,1.21,.497)
   for(const x of [-w/2+.823,w/2-.823])box(g,x,1.1,.037,.062,h-1.049,.089,0x615c55,IRON)
 })
 g.frame(w*.5,0,-Q,()=>{
    clubWindows(g,d,5,h,0x8c847c,true,true)
    cladding(g,d+.138,h-.017,1.211,.499)
 })
 box(g,0,8.547,0,w,1.076,d,0xb6aca0)
 flatRoof(g,0,9.653,0,w-.123,d-.133,0xaa9f92)
 for(const s of BOTH){
    B(g,0,9.784,s*d*.5,w+.12,.104,.312,0xe0d7c6,.022)
    if(s>0)B(g,w*.5,9.777,0,.293,.113,d+.097,0xd5ccba,.027)
    B(g,-w*.5+.239,9.761,s*4.764,.224,.414,7.853,0x8e8274,.022)
 }
}
function club(ctx){
 const g=crafts(ctx,alumni)
 g.frame(-9.47,-10.91,PI,()=>entry(ctx,g))
 g.frame(9.236,-.083,0,()=>wing(g))
 // The former gap to Tongfangbu is spanned by a low glazed link.
 g.frame(-20.512,-.169,0,()=>{
    box(g,0,.014,0,4.428,1.063,9.636,0x99917f)
    for(const s of BOTH)g.frame(0,s*4.783,s<0?PI:0,()=>vitrine(g,4.136,4.935,1.011))
    B(g,0,5.923,0,4.556,.519,10.025,0xb4a999,.047)
    row(4,2.338,z=>box(g,0,6.437,z,4.326,.106,2.261,0x66808e,DARK))
    row(5,2.338,z=>box(g,0,6.459,z,4.387,.129,.09,slate,IRON))
 })
 g.emit()
}

function noticeBoard(g){
 // The little outdoor noticeboard stands to the left of the west door.
 const post=0x574636
 for(const s of BOTH){
    B(g,s*1.384,.037,0,.121,2.796,.12,post,.019,WOOD)
    B(g,s*1.384,.027,0,.24,.213,.251,ash,.023)
 }
 B(g,0,1.063,.023,3.08,1.526,.166,0x805842,.029,WOOD)
 B(g,0,1.183,.11,2.862,1.278,.087,0xe4d7b4,.026)
 B(g,0,2.609,0,3.332,.138,.522,0x806044,.042,WOOD)
 B(g,0,2.746,0,3.491,.071,.634,0xb89968,.026,IRON)
 F(g,0,2.297,.164,2.641,.064,0xa34d3c,STONE)
 F(g,-.661,1.36,.166,1.262,.836,0xf2dfad,STONE)
 for(let j=0;j<3;j++)for(let k=0;k<2;k++){
    const x=.241+.423*j,y=1.393+k*.394
    F(g,x,y,.163,.356,.263,j===k?0xc1bf9f:0xe6c998,STONE)
    F(g,x,y+.287,.165,.344,.032,0x82654f,STONE)
 }
 for(const [x,y,l] of [[-.751,1.776,1.022],[-.891,1.961,.622],[-.425,1.488,.457],[-.978,1.644,.319]])
    F(g,x,y,.169,l,.057,0x899666,STONE)
}
function frontGarden(ctx,t){
 const {tree,flowering,trail,hedge,post,bowl,park,cycle}=t
 const g=crafts(ctx,tf)
 ctx.skipTree.push((x,z,r)=>x> -106&&x< -16&&z> -5&&z<20.496)
 ctx.skipGrass.push((x,z)=>x> -106&&x< -17&&z>9.394&&z<36.397)
 // Approach from the main lawn. Leave room on the right for the older
 // wing's turn and on the left for the public noticeboard in the lawn.
 g.frame(-X,0,Q,()=>{
   paved(g,[[-2.842,.04],[3.573,.04],[3.622,15.297],[-4.086,15.307],[-2.891,13.289]],.151,0xbaac96)
   pathStones(g,-4.312,14.991,8.561,1.721,.141,0xa79783)
   pathStones(g,-5.524,3.973,5.379,1.889,.139,0xb4a693)
   edge(g,[-2.938,.198],[-2.938,13.264],.209,.146,0xbdb097,.872,.201)
   edge(g,[3.548,3.411],[3.633,15.036],.182,.143,0xb7ac94)
   g.frame(-5.817,3.19,-.127,()=>noticeBoard(g))
   flowering(g,-5.378,.844,4.691,1.426,.089,0,1.077,2)
   flowering(g,-5.373,2.624,3.886,.812,.074,3,.716,4)
   flowering(g,2.638,.493,1.283,.714,.15,2,.704)
   hedge(g,'box',-6.939,1.311,1.534,.732)
   hedge(g,'yew',-3.811,1.893,1.031,1.479)
   for(const s of BOTH)bowl(g,s*2.426,.578,s<0?'blush':'rose',.738,.761)
   t.bank(g,[-2.454,2.234],[-2.497,13.195],.168,0,1,1.297)
   t.bank(g,[3.128,2.024],[3.237,14.91],.168,0,0,.849)
   t.drift(g,-1.713,3.217,.168,.854,.901,2)
   t.drift(g,.774,4.437,.168,2.639,.842,2)
   cycle(g,2.611,2.786,-.271,1,.157,.941)
   cycle(g,2.967,5.772,1.117,0,.163,.898)
   tree(g,'cedar',-7.738,2.581,6.871,.382,1)
   tree(g,'ginkgo',-9.566,11.334,8.482,2.315,0)
   hedge(g,'yew',-4.649,9.548,1.981,.188)
   t.stone(g,-4.162,8.493,1.35,2.156,.026,1)
   t.stone(g,-4.263,8.877,1.08,.673,.024,0)
   t.stone(g,-3.567,8.743,.861,.277,.022,2)
   tree(g,'cypress',-8.964,7.627,5.31,.123,1)
   for(const x of [-7.719,-5.776,-4.318])hedge(g,'box',x,7.799+sin(x)*1.36,1.437,x*.793)
   trail(g,-3.147,8.403,6.873,Q,.047,'salvia',1.327)
   flowering(g,-4.268,11.945,3.238,1.438,.057,2,1.059)
   post(g,-3.471,5.428,0,.859,.071,.683)
   bench(g,-6.064,6.156,-1.78,.029,2.533)
 })
 g.frame(0,-Z,PI,()=>{
   pathStones(g,-10.762,2.791,5.726,2.373,.134,0xb5a58b)
   pathStones(g,-5.776,2.113,4.647,2.031,.151,0xbbae96)
   for(const s of BOTH)bowl(g,-10.711+s*1.746,2.134,s<0?'marigold':'blue',.872,.177)
   for(let i=0;i<3;i++){
      const x=-1.719+i*5.463
      if(i!==2)tree(g,i===1?'apple':'scholar',x,1.651,5.844+1.384*cos(i*1.386),i*2.119,i%2)
      flowering(g,x,1.279,4.912,1.844,.047,1+i,1.032,i)
      if(i!==2)trail(g,x,2.961,5.124,0,.037,'violet')
      if(i!==1)hedge(g,'privet',x+.497,1.843,1.54,.172*i)
   }
   flowering(g,-8.051,.892,.931,.768,.059,0,.632)
   cycle(g,-7.366,2.138,1.633,1,.142)
 })
 // A continuous apron joins the rear of the early auditorium to the
 // two old-school paths. Break the long south elevation with low beds.
 g.frame(0,Z,0,()=>{
    pathStones(g,0,1.579,27.991,3.189,.152,0xbaad9b,true)
    for(let j=0;j<3;j++){
       const x=-9.734+j*8.949
       flowering(g,x,.526,6.582,.776,.166,j,.923,2)
       if(j===1)bench(g,x,1.174,.12,.168)
    }
    park(g,9.383,1.824,5,.19,.157,.656)
 })
 g.emit()
}
function newGarden(ctx,t){
 const {tree,flowering,trail,hedge,post,bowl,park,cycle}=t
 const g=crafts(ctx,alumni)
 g.frame(-9.47,-10.91,PI,()=>{
   paved(g,[[-9.726,.061],[9.761,.079],[10.669,2.667],[9.744,3.186],[-9.612,3.021]],.143,0xbcb4a6)
   pathStones(g,-15.755,2.844,13.472,.535,.129,0xb8aa91,true)
   t.bank(g,[-9.262,2.219],[-3.113,2.451],.161,0,0,1.089)
   t.bank(g,[5.923,2.44],[9.191,2.296],.162,0,1,1.36)
   for(const s of BOTH){
      bowl(g,s*5.234,2.016,s<0?'salvia':'daisy',1.111,1.237)
      bowl(g,s*5.972,1.959,'coral',.849,1.238)
   }
   ribbonBed(g,area(10.792,1.303,2.167,2.578),.221,.137)
   flowering(g,10.716,1.209,1.997,1.894,.224,1,1.087)
   hedge(g,'box',10.953,1.055,1.854,.211,.226)
   tree(g,'cypress',10.988,.084,6.389,2.042,1)
   for(let i=0;i<4;i++){
      const x=-11.41-i*4.239
      if(i>0&&i!==2)tree(g,i===3?'ginkgo':'apple',x,-.619,5.782+sin(i)*.741,1.126*i,i%2)
      flowering(g,x,-.824,3.666,1.332,.037,i,.958,i)
      hedge(g,i%2?'privet':'box',x+.528,-.456,1.258,.23)
   }
   flowering(g,-24.896,.917,3.976,1.772,.069,0,1.112)
   hedge(g,'yew',-27.329,1.221,1.641,.612)
   trail(g,-25.393,2.727,4.123)
 })
 g.frame(18.726,-.19,-Q,()=>{
    pathStones(g,0,1.061,17.865,2.268,.148,0xb7aa97,true)
    for(const s of BOTH)flowering(g,s*5.771,.831,4.553,1.175,.169,s<0?1:2,.919)
 })
 g.frame(-9.47,10.867,0,()=>{
   pathStones(g,0,1.478,18.493,3.093,.16,0xb6aa99,true)
   for(const s of BOTH){
      flowering(g,s*5.268,.719,4.739,.961,.173,s<0?0:2,.893)
      bowl(g,s*2.16,1.12,s<0?'coral':'rose',.973,.184)
   }
   park(g,6.416,2.387,5,.531,.17,.711,3)
 })
 pathStones(g,9.721,9.756,18.463,1.959,.151,0xb7ad91,true)
 for(const x of [4.8,13.324])flowering(g,x,9.297,5.419,.839,.165,2,.813)
 g.emit()
}

export function north(ctx,team){
 original(ctx)
 club(ctx)
 frontGarden(ctx,team)
 newGarden(ctx,team)
}
