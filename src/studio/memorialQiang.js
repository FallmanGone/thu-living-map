// 强斋 on the east bank. The footprint keeps the slight change in
// direction where the dining room and the old dormitory come together.
import {
 PI,Q,BOTH,row,abs,tint,level,middle,close,box,B,F,bead,band,trim,flights,
 rect,reveal,pane,vertical,line,gable,lamp,plumbing,plenum,elevation,plinth,stringcourse,
 eaves,hip,studs,nameplate,brick,granite,steel,lead,WOOD,IRON,STONE
} from './memorialBrick.js'
import {cooling,cornerPad,chimney} from './memorialLab.js'
import {reserve,taper,grated,plaquePost,stoneRun} from './memorialGround.js'
import {paved,pathStones,edge,bench} from './schoolBeds.js'

const wall=0xc18762,base=0x948470,shadow=0x765743,
      frames=0x473934,stone=0xd1ba9c,ash=0xb6a792,clay=0x897f71,
      dark=0x493f36,white=0xe6ded0,tile=0xb7543c
const eave=7.861,foot=.514,side=6.638,end=12.636,entry=5.171
const gateX=-end+entry*.5,turn=-end+entry
const sash={wood:frames,head:0,sill:0,bars:1,high:.713,d:.216,t:.091,strip:0,opening:.034,shade:.113}
function wiring(g,w,offset=0){
 // Parallel black wires lift slightly at each saddle and dip over
 // the windows, as in the photograph of the south end.
 middle(g,()=>{
    for(const i of [0,1,2,3]){
       let last=null
       const n=Math.ceil(w/.426)
       for(let j=0;j<=n;j++){
          const x=w*(j/n-.5),u=x+offset
          const y=4.134+.025*i+.103*Math.cos(u*.979+.083*i)+.074*Math.sin(u*1.16+i*.247)
          const p=[x,y,.192+.054*Math.sin(x*.416+i*.437)]
          if(last)g.beam(last,p,.013,dark,4,IRON)
          last=p
       }
    }
    row(Math.round(w/3.281),3.284,x=>box(g,x,4.081,.045,.082,.173,.311,shadow,IRON))
 })
}
function facade(g,w,bays,tone=wall,doors=[]){
 elevation(g,w,.03,eave-.091,tone,bays,doors,sash)
 if(!doors.length)plinth(g,w,.591,base,.057)
 bead(g,0,eave-.304,.152,w+.069,.267,.196,0xb68a6a)
 bead(g,0,eave-.169,.479,w+.127,.129,.653,lead,IRON)
 middle(g,()=>{
    row(Math.max(2,Math.round(w/.482)),w/Math.round(w/.482),x=>box(g,x,eave-.312,.26,.081,.148,.449,shadow,WOOD))
    for(const [x,y,b] of bays){
       F(g,x,y-.083,.001,b+.059,.081,tint(tone,.875),brick)
       F(g,x,y-.056,.018,b+.069,.034,tint(tone,1.132),STONE)
    }
 })
}
function door(ctx,g){
 const w=entry,width=1.912,h=2.376,bays=[[0,4.522,2.156,2.342]]
 const cut=rect(0,foot,width,h)
 facade(g,w,bays,0xc88d68,[cut])
 // The white recess is set well behind the red tiled fascia.
 F(g,0,.155,.033,4.311,3.247,white,STONE)
 F(g,0,foot,.062,width+.07,h+.046,0x776f60,IRON)
 pane(g,0,foot,.098,width,h,{wood:0xb6b0a2,high:.772,bars:1,t:.078,glass:0x4b5353,dim:.337})
 close(g,()=>{
   for(const s of BOTH){
      const x=s*.114
      g.cyl(x,1.259,.241,.029,.026,.392,0xddd7be,6,IRON)
      for(const y of [1.271,1.639])g.beam([x,y,.114],[x,y,.264],.026,stone,5,IRON)
   }
   row(6,.261,x=>F(g,x,2.367,.173,.026,.477,0xaeaa9e,IRON))
   for(const y of [2.527,2.694])F(g,0,y,.179,1.863,.021,0xb9ad96,IRON)
   row(8,.048,t=>F(g,-1.191+t,foot,.071,.026,h,0x9c8e72,IRON))
 })
 const p=2.227
 for(const s of BOTH){
    B(g,s*p,.126,.975,.386,3.268,1.997,white,.022)
    B(g,s*p,.149,1.952,.43,3.284,.141,0x785b54,.022)
    g.frame(s*p,1,-s*Q,()=>{
       if(s<0){
          // The outer grille is visible from the dining-room side.
          F(g,0,1.316,.217,1.654,1.742,0x68544a,IRON)
          middle(g,()=>{
             trim(g,0,1.292,.239,1.722,1.786,.062,0xd2c9bc,.09,IRON)
             row(6,.238,x=>F(g,x,1.307,.279,.031,1.731,0xbcb8aa,IRON))
             row(6,.248,y=>F(g,0,2.18+y,.282,1.66,.028,0xc0beb7,IRON))
          })
       }
    })
 }
 B(g,0,3.319,.989,4.828,.206,2.094,white,.02)
 box(g,0,3.489,1.962,4.857,.317,.184,tile,9)
 for(const s of BOTH)box(g,2.363*s,3.479,.996,.144,.289,2.026,tile,9)
 B(g,0,3.723,.943,4.837,.11,2.153,0x756155,.015,IRON)
 middle(g,()=>{
    row(32,.15,x=>F(g,x,3.499,2.061,.015,.285,0x9b6a57,STONE))
    F(g,0,3.634,2.068,4.811,.015,0xd58d6c,STONE)
    g.cyl(0,3.295,1.416,.137,.137,.027,0xffecc0,8,6)
 })
 lamp(ctx,g,0,3.128,1.271,.473)
 B(g,0,.136,.994,4.291,foot-.138,2.106,ash,.023)
 flights(g,0,2.018,4.528,.154,foot,3,.974,0xb5aa99)
 g.threshold(0,2.121,2.331,1.624,0,2.802)
 // The outdoor unit sits high in the deep corner of the return.
 g.frame(2.546,.872,Q,()=>cooling(g,0,4.792,.011,.889))
}
function east(ctx,g){
 const w=2*end-entry
 g.frame(gateX,side-1.547,0,()=>door(ctx,g))
 g.frame(turn,side-.773,Q,()=>facade(g,1.547,[],0xb7795b))
 g.frame(entry*.5,side,0,()=>{
    const bays=[]
    row(6,w/6,(x,j)=>{
       bays.push([x,1.088,1.791,2.251,{grille:true}])
       bays.push([x,4.521,1.791,2.326])
       if(j>0&&j<5&&j%2===1)cooling(g,x-w/12,2.782,.067,.929)
    })
    facade(g,w,bays)
    for(const x of [-6.87,.214,9.477])plumbing(g,x,.142,.172,eave-.284,0xa29b89)
    wiring(g,w,w*.5)
    // A single green-on-black wood board to the right of the canopy.
    B(g,-w*.5+.426,1.992,.084,.591,1.358,.128,0x383535,.023,WOOD)
    vertical(g,-w*.5+.422,2.968,.16,1.085,'強齋',0x3b8977)
    middle(g,()=>{
       const x=-w*.5+.553
       let p=[x-.049,4.097,.161]
       for(let j=0;j<=11;j++){
          const a=j*.58,q=[x+.22*Math.cos(a),4.413+.346*Math.sin(a),.188]
          g.beam(p,q,.024,dark,4,IRON);p=q
       }
    })
 })
}
function building(ctx,g,ivy){
 east(ctx,g)
 for(const s of BOTH){
    const cut=s<0?1.547:0
    g.frame(s*end,-cut*.5,-s*Q,()=>{
       const bays=[]
       row(3,3.27,(x,i)=>{
          bays.push([x,1.088,1.791,2.251,{grille:true}])
          bays.push([x,4.521,1.791,2.326])
       })
       facade(g,side*2-cut,bays,s>0?0xc68c69:0xb47956)
       if(s<0){
          ivy.cover(g,5.977,.263,6.773,bays,{x:1.214,name:192,depth:.092,amount:.537,grade:.901})
          for(const y of [3.329,6.142])cooling(g,-1.639,y,.024,.793)
       }
       for(const u of BOTH)plumbing(g,u*(side-cut*.5-.544),.131,.197,eave-.324,0xb59d83)
    })
 }
 g.frame(0,-side,PI,()=>{
    const bays=[]
    row(8,3.127,(x,i)=>{
       for(const y of [1.288,4.522])bays.push([x,y,1.711,2.136,y<3&&i%3===0?{grille:true}:null])
    })
    facade(g,end*2,bays)
    for(const x of [-12.172,0,12.172])plumbing(g,x,.148,.195,eave-.36,0xb59d83)
    for(const [x,y] of [[-6.28,4.139],[6.22,5.741],[-3.121,2.395],[9.424,1.539]])cooling(g,x,y,.024,.862)
    ivy.cover(g,10.436,.183,7.147,bays,{x:-6.987,name:193,depth:.128,amount:.681,grade:.936})
 })
 // The lower, recessed pair of slopes meets the taller ridge at a
 // brick fire wall. The wide pale verge stays readable above the door.
 const w=2*end-entry,u=.521
 box(g,entry*.5,eave-.167,0,w+2*u,.165,side*2+2*u,0xb89976)
 gable(g,entry*.5,eave,0,w+2*u,side*2+2*u,2.391,clay,{header:wall,over:u,warm:false,facing:0x72594c})
 box(g,gateX,eave-.19,-.773,entry+2*u,.158,side*2-1.547+2*u,0xc4a27f)
 gable(g,gateX,eave-.026,-.773,entry+2*u,side*2-1.547+2*u,2.132,0x857462,{header:0xc38f6f,over:u,warm:false,facing:0x72594c})
 g.frame(turn,0,Q,()=>{
    for(const s of BOTH)line(g,0,10.23,s*(side+.428),7.833,.456,.133,.216,0xbba483,STONE)
 })
}
function yard(ctx,g,bed){
 reserve(ctx,g,37,(x,z)=>x> -13.374&&x<18.349&&z> -22.914&&z<16.631,
  (x,z)=>x> -14.596&&x<17.689&&z> -24.512&&z<16.595,
  (x,z)=>x> -13.356&&x<17.377&&z> -21.856&&z<16.986)
 const sidewalk=[[6.46,-21.606],[6.526,15.347],[18.364,15.319],[17.452,-22.064]]
 paved(g,sidewalk,.151,0xb4a58f,true)
 stoneRun(g,bed,[-9.91,-18.086],[-9.912,15.92],2.847,.144,0xa59e8e)
 paved(g,[[-12.613,-21.057],[-10.611,-12.504],[8.363,-12.438],[10.264,-22.366]],.146,0xaaa290,true)
 paved(g,[[-10.213,12.56],[-10.191,17.187],[6.469,16.439],[9.719,15.164],[8.614,12.493]],.159,0xb1a18b,true)
 edge(g,[17.659,-19.571],[18.271,15.347],.192,.183,0xa59a8b)
// The south-most bay is the only projecting entrance. The front
 // pavement is broad here, with a few trees in individual stone pits.
 for(const [x,z,h,k] of [
   [14.688,-16.523,8.616,'cedar'],[14.381,-10.387,9.427,'cypress'],
   [14.114,-6.572,7.793,'cypress'],[14.588,.279,9.642,'cedar'],
   [14.957,3.682,6.971,'cypress']
 ]){
    B(g,x,.053,z,1.493,.148,1.489,0xb8a790,.034)
    g.flat(x,.211,z,1.209,1.228,0x7f654d,0,STONE)
    bed.tree(g,k,x,z,h,z*.461,0,.213)
    bed.hedge(g,'hosta',x-.243,z+.191,.824,x,.22)
 }
 bed.park(g,8.298,2.137,4,Q,.169,.661,418)
 bed.park(g,-1.861,-14.562,7,.096,.171,.718,424)
 bed.park(g,8.264,-10.828,3,Q,.159,.61,471)
 bench(g,13.527,-13.135,Q,.172)
 bed.post(g,13.947,-17.732,1,.987,.158)
 bed.post(g,14.113,6.683,0,1.036,.155)
 bed.bowl(g,7.737,7.168,'rose',.951,.173)
 grated(g,11.48,7.298,.174,1.051,.446,Q)
 grated(g,11.449,12.479,.176,.818,.333,Q)
 bed.bank(g,[14.103,-9.793],[14.713,2.082],.174,.069,2,.771)
 bed.bank(g,[8.97,7.031],[9.676,7.353],.172,.155,0,.979)
 for(const [x,z,w,p] of [[-7.683,5.583,12.123,0],[-7.669,-6.598,10.461,2],[-12.413,-1.716,22.628,3]]){
    g.frame(x,z,Q,()=>bed.flowering(g,0,0,w,1.669,.069,p,1.153,495))
 }
 for(const [x,z,h,k] of [[-12.727,-11.448,9.446,'scholar'],[-12.184,-5.227,11.224,'cedar'],[-12.347,2.728,6.867,'apple'],[-12.732,9.571,8.945,'plane']]){
    bed.tree(g,k,x,z,h,x*.499+z)
 }
 bed.post(g,-11.436,-10.358,1,.925,.067)
 bed.post(g,-11.48,12.313,0,.98,.054)
}
export function qiang(ctx,g,bed,ivy){
 g.frame(0,0,-Q,()=>building(ctx,g,ivy))
 yard(ctx,g,bed)
}
