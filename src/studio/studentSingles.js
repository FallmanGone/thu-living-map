// Small atrium houses and the later bent plans. The 2014 account describes
// enclosed balconies at 19 and 20, open ones at their two neighbours.
import {site,row,duo,round,max,tint,skin,slab,bead,lip,ledge,apron,drop,glassDoor,cooler,steps,
  plate,doorLamp,edges,perimeter,bay,terrace,housing,condensers,brick,tin,shade,roof,wall,stone,
  iron,cream,lead,M} from './studentKit.js'
import {collectors,tanks,silverCap} from './studentSolar.js'
import {galleries,windowCourse} from './studentBalconies.js'
const frame=0x514839,clay=0x985943,shell=0xdec3a1,plinth=0x947962
function bayLight(ctx,g,w,sign,closed){
 const {E,H,F,P,red:b}=g
 const base=.551,D=w*.5
 skin(g,0,.04,.037,w,E-.04,b,brick)
 const k=closed?0xdac2a2:0xe3cdb1
 bay(g,0,P+H,.143,w*.674,E-P-H,F-1,2,0xb9a384,frame,.753,.798,wall,'normal',0x345361)
 for(const t of duo){
    const u=t*(D-.371)
    bead(g,u,.035,.334,.731,E+.686,.763,k,wall)
    bead(g,u,.087,.392,.757,.598,.897,plinth,stone)
    M(g,()=>skin(g,u+t*.254,.695,.73,.077,E-.111,0xab8f6d,stone))
    if(sign)doorLamp(ctx,g,u,2.418,.776,.385)
 }
 for(let j=1;j<F;j++){
    const y=P+j*H+.196
    lip(g,0,y,.663,w-.946,.214,.58,tint(k,.946))
    M(g,()=>{
       skin(g,0,y+.203,.161,w*.583,.146,0x886856,wall)
       bead(g,0,y+.237,.19,.147,H-.255,.206,0xd8bf9f,tin)
       lip(g,0,y+1.758,.286,w-.913,.062,.184,0x785946,tin)
    })
 }
 if(sign){
    glassDoor(ctx,g,0,base,.268,w*.631,2.505,0x3a504f,4)
    steps(g,0,.18,w+.566,base,3,1.325)
    slab(g,0,3.038,1.062,w+.462,.254,2.268,k,stone)
    ledge(g,0,3.16,2.174,w+.675,.124,.153,iron,tin)
    plate(g,g.b.name,0,3.079,2.345,2.221,.556,0x755238)
    for(const t of duo){
       const x=t*(D-.481)
       M(g,()=>g.beam([x,3.292,2.069],[x,4.011,.71],.04,iron,5,tin))
       ctx.yard.pot(g,t*(D+.908),1.187,.086,.969,t>0?'blue':'apricot')
    }
    ctx.yard.clear(g,0,1.686,w+1.671,4.053,true,true)
 }else bay(g,0,P,.149,w*.663,H,1,2,k,frame,.67,.6,wall)
 slab(g,0,E+.023,.218,w,.694,.876,b,brick)
 ledge(g,0,E+.585,.791,w+.266,.137,.163,shell)
}
function shortWall(ctx,g,w,type){
 const {E,H,F,P,red:b}=g
 if(type==='side'){
    windowCourse(g,w,H,F,b,3,{y:P,ww:.372,wh:.546,frame})
    for(const s of duo){
       drop(g,s*(w*.5-.47),.181,E-.211,0x96765d)
       for(let j=0;j<F;j++)if(g.rand()<.43)cooler(ctx,g,s*(w*.334),P+H*j-.057,.054,.878)
    }
    return
 }
 if(type==='rear'){
    const W=4.142
    bay(g,0,P,.017,W,E-P,F,1,shell,frame,.527,.753,wall,'grid')
    row(F,H,y=>lip(g,0,P+y+H*.127,.223,W*.764,.144,.248,cream),H*(F-1)*.5)
    for(const s of duo){
       g.frame(s*(W+w)*.25,0,0,()=>windowCourse(g,(w-W)*.5,H,F,b,2,{y:P,ww:.551,frame}))
       bead(g,s*(w*.5-.195),P,.091,.383,E-P,.201,tint(b,.883),brick)
       for(let j=0;j<F;j++)if(g.rand()<.71)cooler(ctx,g,s*w*.381,P+j*H-.128,.119,.864)
    }
    return
 }
 if(w>=3.452)bay(g,0,P,0,w,E-P,F,1,b,frame,.493,.538)
 else skin(g,0,P,0,w,E-P,tint(b,.921),brick)
}
function deck(ctx,g,w){
 const {E,H,F,P,red:b}=g
 const W=4.584,side=(w-W)*.5
 const closed=g.b.i===498||g.b.i===500
 for(const s of duo)g.frame(s*(w+W)*.25,0,0,()=>{
    const n=max(2,round(side/3.363))
    galleries(ctx,g,side-.765,H,F,b,{y:P,n,d:closed?1.209:1.296,low:1,trim:shell,
        brickFront:closed,closed,pier:true,screen:!closed,main:0x385260})
    for(const t of duo)bead(g,t*(side*.5-.186),P,.082,.388,E-P+.15,.168,b,brick)
    drop(g,s*(side*.5-.167),.229,E-.126,0x8b6956)
    for(let j=0;j<F;j++)if(g.rand()<(closed?.631:.206))cooler(ctx,g,s*(side*.5-1.676),P+j*H-.046,closed?1.309:.082,.777)
 })
 bayLight(ctx,g,W,true,closed)
}
function topLight(g,x,z,w,d){
 const h=g.E
 g.frame(x,z,0,()=>{
    const y=h+.714,D=d*.509,W=w*.511
    perimeter(g,0,0,w,d,(L,t,long)=>{
       skin(g,0,h-.276,.061,L+.115,.812,0x9a836a,stone)
       lip(g,0,h+.463,.193,L+.266,.176,.337,shell)
       M(g,()=>skin(g,0,h-1.693,-.022,L,1.683,0x5a5749,brick))
    })
    for(const s of duo){
       g.quad([-W,y,s*D],[W,y,s*D],[W,y+.619,0],[-W,y+.619,0],0x385666,shade)
       M(g,()=>{
         row(6,w/5,u=>g.beam([u,y,s*D],[u,y+.639,0],.062,lead,5,tin))
         lip(g,0,y+.311,D*.5*s,w,.048,.092,0x8d9895,tin)
       })
       g.tri([W*s,y,D],[W*s,y,-D],[W*s,y+.619,0],0x6c7572,tin)
    }
    slab(g,0,y+.584,0,w+.155,.104,.188,shell,tin)
 })
}
function unit(ctx,id,b){
 const g=site(ctx,id),{w,d,rings:[r]}=g.b
 const P=.469,H=3.037,F=6,E=P+H*F
 Object.assign(g,{P,H,F,E,red:b})
 const X=id===500?1.443:-.095,Z=.076,W=7.227,D=3.567
 const well=[[-W*.5,-D*.5],[-W*.5,D*.5],[W*.5,D*.5],[W*.5,-D*.5]].map(([x,z])=>[x+X,z+Z])
 g.cap([r,well],E,0x827f74,roof)
 edges(g,r,(w,i)=>{
    apron(g,w,P+.037,plinth)
    if(i===1)deck(ctx,g,w)
    else shortWall(ctx,g,w,i===0||i===2?'side':i===5?'rear':'niche')
    terrace(g,w,E,tint(b,.902),shell,.586,.224)
    lip(g,0,E-.234,.299,w+.177,.248,.314,shell)
    if(i!==1)lip(g,0,P+2*H-.19,.145,w+.047,.136,.162,0xc48962,brick)
 })
 topLight(g,X,Z,W,D)
 collectors(ctx,g,.157,E,d*.298,w-5.057,d*.263,6,2,0x546a71)
 collectors(ctx,g,3.246,E,-d*.297,9.722,3.439,4,1)
 tanks(ctx,g,-4.238,E,-d*.276,1,.015,.927)
 if(id===500)housing(g,-6.252,E,.286,3.69,3.224,1.521,0xc3b8aa,0xa29e92)
 else condensers(ctx,g,-6.919,E,.066,2,.786)
 silverCap(g,w*.428,E,-3.614,1.056)
 g.emit()
}
function ellWall(ctx,g,w,id,i){
 const {E,H,F,P,red:b}=g,large=id===451,door=large?i===0:i===3
 const short=w<10.081
 apron(g,w,P+.024,plinth)
 if(short){
    if(w>3.23)windowCourse(g,w,H,F,b,round(w/3.473),{y:P,ww:.482,frame})
    else skin(g,0,P,0,w,E-P,b,brick)
 }else if(door){
    const X=large?11.621:0,D=5.192
    for(const t of duo){
       const W=w*.5-X*t-D*.5
       g.frame(X+t*(W+D)*.5,0,0,()=>{
          if(W>6.557){
             galleries(ctx,g,W-.472,H,F,b,{y:P,low:1,n:round(W/3.667),d:1.132,
              trim:0xd5b18f,brickFront:false,pier:false,screen:false})
             for(const s of duo)skin(g,s*(W*.5-.107),P,.012,.243,E-P,b,brick)
          }else windowCourse(g,W,H,F,b,max(1,round(W/3.381)),{y:P,frame})
       })
    }
    g.frame(X,0,0,()=>bayLight(ctx,g,D,true,false))
 }else if((large&&i===1)||(!large&&i===4)){
    const W=4.108
    bay(g,0,P,.043,W,E-P,F,1,0xcdac8b,frame,.586,.749,wall,'grid')
    for(const s of duo){
       const plen=(w-W)*.5
       g.frame(s*(w+W)*.25,0,0,()=>{
          windowCourse(g,plen,H,F,b,round(plen/3.456),{y:P,ww:.579,frame})
          for(let j=0;j<F;j++)if(g.rand()<.652)cooler(ctx,g,1.64*s,P+H*j-.106,.054,.939)
       })
       bead(g,s*W*.494,P,.137,.288,E-P,.278,0xb28d70,stone)
    }
    for(let j=1;j<F;j++)lip(g,0,j*H+P-.194,.252,w,.228,.276,0xd6a580)
 }else{
    const n=round(w/3.411)
    windowCourse(g,w,H,F,b,n,{y:P,ww:.459,frame})
    row(n,w/n,x=>{for(let j=0;j<F;j++)if(g.rand()<.561)cooler(ctx,g,x+.268,P+H*j-.132,.026,.89)})
 }
 if(w>9.7)for(const t of duo)drop(g,t*(w*.5-.394),.19,E-.09,0x916e53)
 lip(g,0,E-.198,.334,w+.21,.247,.351,0xdfc19b)
 terrace(g,w,E,tint(b,.933),shell,.634,.267)
}
function bent(ctx,id,b){
 const g=site(ctx,id),r=g.b.rings[0],large=id===451
 const H=large?3.116:3.066,F=6,P=.494,E=P+F*H
 Object.assign(g,{P,H,F,E,red:b})
 g.cap([r],E,0x847c71,roof)
 edges(g,r,(w,i)=>ellWall(ctx,g,w,id,i))
 if(large){
   collectors(ctx,g,-6.412,E,15.567,22.578,10.047,7,3,0x556971)
   for(const z of [-15.677,-4.103,7.786])collectors(ctx,g,13.133,E,z,10.149,9.685,3,3,0x516673)
   housing(g,10.711,E,16.682,6.364,4.883,1.947,0xd9c3a3,0x8b8275)
   condensers(ctx,g,16.997,E,16.833,2,.965)
   silverCap(g,-18.724,E,17.971,1.417)
 }else{
   collectors(ctx,g,.717,E,-3.977,18.862,4.255,7,2,0x646e6a)
   collectors(ctx,g,6.617,E,3.914,7.247,4.604,3,2,0x606b69)
   housing(g,-4.833,E,-10.455,5.982,3.846,1.638,0xb9a482,0x6b625a)
   tanks(ctx,g,4.538,E,-9.172,2,-.024,.951)
   silverCap(g,3.377,E,11.846,1.184)
 }
 g.emit()
}
export function singles(ctx){
 unit(ctx,498,0xb77353)
 unit(ctx,500,0xb86e50)
 unit(ctx,502,0xb27956)
 unit(ctx,501,0xb97556)
 bent(ctx,499,0xb46b50)
 bent(ctx,451,0xb57454)
}
