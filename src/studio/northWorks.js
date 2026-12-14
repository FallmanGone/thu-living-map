// West to east: greengrocer, short spans in pale steel, brick former
// power station, then a taller double shed. The last three roofs turn
// towards the river on three different bearings.
import {PI,Q,duo,level,round,abs,tint,row,rowOf,skin,lip,bead,slab,top,post,wood,stone,tin,wall,
   brick,shade,pane,light,brass,steel,drop,coping,boundary,sheet,pad,turn} from './northKit.js'
import {cross} from './northPaths.js'
import {door,glint,windowAt,condenser,vent} from './northJoinery.js'

const clay=0xaa6449,brickDark=0x8c523d,sill=0xb9a786,ash=0x81776e,patina=0x52706a,
   stoneGray=0x9f9076,slateBlue=0x647d8c,iron=0x565651
export const worksHeights={561:10.632,562:7.921,563:15.413,564:8.964,567:5.924,
   569:5.954,570:5.144,571:5.336}
function grid(g,c,n,h,d,w,pin){
 // Original factory glazing with metal cross bars and one top-hinged
 // opening pane, a denser pattern than a classroom sash.
 const N=d>2.436?4:3,nx=n
 skin(g,0,0,.024,w,h,c,pin?pane:shade)
 for(const s of duo)bead(g,s*w/2,-.042,.047,.096,h+.128,.159,iron,tin)
 lip(g,0,-.132,.218,w+.207,.136,.239,0xc2b59f)
 lip(g,0,h-.019,.148,w+.284,.132,.171,0xb49e86)
 level(g,184,()=>{
    for(let i=1;i<nx;i++)skin(g,w*(i/nx-.5),0,.087,.064,h,iron,tin)
    for(let i=1;i<N;i++)skin(g,0,h*i/N,.093,w,.073,iron,tin)
 })
 level(g,105,()=>{
    for(let i=0;i<nx;i++)skin(g,w*((i+.5)/nx-.5),0,.073,.036,h,0x7b776c,tin)
    if(h>3.7)for(let i=0;i<N;i++)skin(g,0,h*(i+.5)/N,.077,w,.033,0x857b69,tin)
    if(pin&&w>1.617){
       const u=w/nx,X=-w/2+u,Y=h*(1-1/N)
       g.quad([X,Y,.3],[X+u,Y,.3],[X+u,h,.118],[X,h,.118],0x4a5b5f,shade)
       lip(g,X+u*.5,Y,.326,u+.018,.054,.059,iron,tin)
    }
 })
}
function mill(ctx,g,x,y,w,h,k=0){
 const a=k%2,b=w>2.164?3:2,c=[0x566365,0x495960,0x728080,0x576664][k%4]
 ctx.repeat('factory window '+[w,h,k%4].join('/'),G=>grid(G,c,b,h,h,w,a),g,x,y,0)
}
function roll(g,c){
 const w=3.324,h=3.852
 skin(g,0,.116,.054,w,h,c,tin)
 for(const s of duo){
    g.frame(s*.823,0,0,()=>{
       skin(g,0,2.545,.067,1.42,.953,0x4f6669,shade)
       for(const p of [-.272,.272])skin(g,p,2.56,.084,.058,.936,c,tin)
       skin(g,0,2.992,.084,1.476,.053,c,tin)
       skin(g,s*.803,.106,.091,.115,h,0x4c4e47,tin)
    })
    bead(g,s*1.762,.102,.121,.239,h+.117,.258,stoneGray,stone)
 }
 lip(g,0,3.912,.428,3.969,.196,.492,sill,stone)
 level(g,146,()=>{
    for(const s of duo){
       row(6,.208,x=>skin(g,s*.847+x,.164,.087,.025,2.316,tint(c,.776),tin))
       for(let i=0;i<3;i++)skin(g,.829*s,.326+i*.989,.098,1.566,.10,0x464e4c,tin)
       g.beam([s*1.532,.432,.119],[s*.102,2.267,.119],.062,0x51594f,4,tin)
       bead(g,s*.104,1.232,.157,.044,.456,.089,brass,tin)
    }
    skin(g,0,.116,.09,.092,3.86,0x383f37,tin)
    skin(g,1.259,2.021,.126,.341,.363,0xbd985b,wood)
 })
}
function loading(ctx,g,x,c=0){
 pad(ctx,g,x,1.483,3.734,1.326,0xa9947a,.119)
 ctx.repeat('sliding door '+c,G=>roll(G,[0x426256,0x5c695e,0x8b6047][c]),g,x,0,0)
 glint(ctx,g,x,4.146,.719,.411,c===1?1:0)
}
function pipeRack(g,w,v){
 const r=0x82503c
 level(g,184,()=>{
    for(let j=0;j<v;j++){
       const h=2.361+j*.392
       slab(g,0,h,.64,w,.226,.223,j===0?r:0x928675,tin)
       level(g,146,()=>rowOf(4,w,(x,k)=>slab(g,x,h-.036,.647,.079,.307,.306,j%2?0x826041:0x9a806c,tin)))
    }
    rowOf(4,w,x=>{
       post(g,x,1.965,.31,.104,1.478,.119,iron,tin)
       slab(g,x,2.244,.416,.107,.132,.857,iron,tin)
       g.beam([x,1.658,.034],[x,2.245,.804],.071,iron,5,tin)
    })
 })
}
function power(ctx,g,b){
 const h=13.523,w=b.w,d=b.d,c=0xab6848
 sheet(g,b.rings,h,0x998467)
 boundary(g,b.rings[0],(L,j,a,t)=>{
    skin(g,0,.01,0,L,h,c,brick)
    skin(g,0,.024,.077,L,.875,0x7e7566,stone)
    lip(g,0,.866,.138,L+.152,.102,.174,sill)
    lip(g,0,5.223,.176,L+.148,.211,.211,0x9c6c51,brick)
    lip(g,0,h-.371,.308,L+.616,.263,.403,0xb49774)
    coping(g,L,h-.211,0x9d8669,.333,.179,.653)
    const n=3,wide=abs(a)>.8
    rowOf(n,L,(x,k,p)=>{
       if(k===1&&a>.8){
          loading(ctx,g,x)
          lip(g,x,4.503,1.566,4.513,.238,1.721,0x857766)
          for(const s of duo)g.beam([x+s*1.616,5.057,.141],[x+s*1.554,4.635,1.373],.053,iron,5,tin)
       }else if(k===1&&t<-.8){
          door(ctx,g,x,.034,.161,2.229,2.663,0x454f49)
          lip(g,x,3.226,.984,3.468,.238,1.112,ash,tin)
          glint(ctx,g,x,3.04,.384,.271)
       }else mill(ctx,g,x,1.278,3.012,3.14,k+j)
       mill(ctx,g,x,5.963,3.758,5.585,k+j+1)
       for(const s of duo){
          const X=x+s*p*.414
          bead(g,X,.148,.097,.456,h-.596,.342,brickDark,brick)
          lip(g,X,5.11,.361,.652,.222,.412,stoneGray)
          lip(g,X,h-.994,.336,.598,.627,.411,c,brick)
          level(g,105,()=>row(4,.185,u=>skin(g,X,1.986+u,.284,.461,.045,0xb8865b,brick)))
       }
       if(k===0)drop(g,x-p*.329,.161,h-.581,0x9c8771)
    })
    pad(ctx,g,0,.987,L+.257,2.082,0xada088,.107)
    if(a<-.8||t>.8)pipeRack(g,L-.656,3)
    if(t<-.8)ctx.ivy.cover(g,L*.207,.632,6.126,[],{x:-L*.324,grade:1.084,depth:.206,amount:(x,y)=>1.026-y*.124})
    if(a>.8)pad(ctx,g,0,3.186,5.639,4.377,0xafa08b,.123)
 })
 // The upper block has a nearly square tan roof, with a very narrow
 // raised strip. Avoid adding a large stack unsupported by the survey.
 slab(g,-.627,h,.124,2.197,1.588,9.37,brickDark,brick)
 slab(g,-.627,h+1.578,.124,2.644,.268,9.851,0xb4a083,tin)
 top(g,-.627,h+1.89,.124,2.42,9.528,0xa0886d,tin)
 for(const s of duo){
    for(const v of [-5.476,5.707])vent(ctx,g,s*5.367,h,v,.871)
    g.frame(-.627+s*1.113,0,-s*Q,()=>{
       row(5,1.827,x=>skin(g,x,h+.362,.031,1.556,.872,0x483e35,shade))
       level(g,146,()=>row(5,.139,t=>skin(g,0,h+.764+t,.073,9.056,.051,ash,tin)))
    })
 }
}

function pitched(g,x,z,w,d,h,H,c,face,crest=0){
 // Mismatched sheets along a central ridge. Turn each roof in its own
 // frame. The gable does not cut across a neighbouring span.
 const X=w/2+.253,D=d/2+.167
 g.frame(x,z,0,()=>{
    const rise=H-h
    for(const s of duo){
       const color=tint(c,s<0?.914:1.033),y=H-.074
       g.quad([-X,h,D*s],[X,h,D*s],[X,y,crest],[-X,y,crest],color,tin)
       g.tri([s*w/2,h+.01,-d/2],[s*w/2,h+.01,d/2],[s*w/2,y,crest],face,wall)
       skin(g,0,h-.136,D*s,2*X,.149,tint(color,.837),tin)
       g.frame(s*X,0,-s*Q,()=>{
          for(const r of duo)g.beam([-s*r*D,h,0],[-s*crest,y,0],.067,0xb4aa98,4,tin)
       })
       level(g,146,()=>{
          const n=round(w/.917)
          rowOf(n,2*X,(u,i)=>g.beam([u,h+.017,D*s],[u,y+.006,crest],.031,tint(color,i%3?1.083:.879),4,tin))
       })
    }
    slab(g,0,H-.113,crest,w-.633,.113,.178,0x847d71,tin)
 })
}
export {pitched}
function web(ctx,g,x,y,w,h,n,c,trim=0x98846d){
 rowOf(n,w,(t,i,p)=>{
    skin(g,t,y,.036,p-.184,h,c,i%3===1?pane:shade)
    lip(g,t,y-.125,.187,p+.003,.144,.206,0xc3b18f)
    skin(g,t,y+.693*h,.079,p-.117,.091,trim,tin)
    level(g,146,()=>{
       for(const s of duo)skin(g,t+s*p*.214,y,.073,.069,h,trim,tin)
       skin(g,t,y,.087,.086,h,trim,tin)
       lip(g,t,y+h,.119,p,.096,.164,0xb59276)
    })
    level(g,84,()=>row(4,h/4,v=>skin(g,t,y+h*.481+v,.063,p-.113,.039,0x645c50,tin)))
 },x)
}
function loadingWing(ctx,g,b){
 const n=b.i,turn=b.d>b.w&&n!==564,w=turn?b.d:b.w,d=turn?b.w:b.d
 const upper=worksHeights[n],H={561:9.081,562:6.749,564:7.794,567:4.963,570:4.216,571:4.413}[n]
 const c={561:0xa4674c,562:0x986348,564:0xc2b49d,567:0xc0af93,570:0xc6bba7,571:0xabac9a}[n]
 const dark=n<=562,metal=n>=567,wide=n===564,rails=n===561||n===562
 const t=metal||wide?wall:brick
 g.frame(0,0,turn?Q:0,()=>{
    // The taller east hall is split into two very different roof leaves.
    if(n===561)pitched(g,0,0,w,d,H,upper,0x988e7e,c,2.227)
    if(n===562)pitched(g,0,0,w,d,H,upper,0x777061,c)
    if(wide){
       pitched(g,0,-d*.25,w,d*.5,H,upper,0x95a8af,c)
       pitched(g,0,d*.25,w,d*.5,H,upper-.051,0xa9b1aa,c)
    }
    if(n===567){
       const a=w*.348
       pitched(g,-a*.5,0,w-a,d,H,upper,0xa3a79e,c)
       pitched(g,(w-a)*.5,0,a,d,H,upper-.329,0x526d92,c)
    }
    if(n===570||n===571)pitched(g,0,0,w,d,H,upper,n===570?0xa8aba3:0x8396a1,c)
    if(n===561){
       // A light band running almost the whole length of the roof.
       const x=w*.419,a=2.228,b=d/2+.084
       const h=upper-.03
       g.quad([-x,h,a],[x,h,a],[x,H+.031,b],[-x,H+.031,b],0xa2b0aa,tin)
       for(let i=0;i<4;i++)level(g,146,()=>skin(g,-x+.151+1.212*i,H+.016,b,.933,.13,0xe2ded1,tin))
    }
    if(n===562)for(const x of [-19.032,-5.176,14.148]){
       slab(g,x,H-.784,1.354,3.492,1.716,2.571,0x8e7861,brick)
       slab(g,x,upper-.251,1.354,3.716,.218,2.896,0xa79a82,tin)
    }
    for(const s of duo)g.frame(0,d*s*.5,s===1?0:PI,()=>{
       skin(g,0,.01,0,w,H,c,t)
       skin(g,0,.053,.026,w,.559,0x8d7b67,stone)
       lip(g,0,H-.433,.237,w+.373,.218,.316,dark?sill:slateBlue,tin)
       const count=n===561?6:n===562?8:n===564?6:n===571?4:9
       rowOf(count,w,(x,k,p)=>{
          const gate=n===561?(s>0?k===1||k===4:k===3):n===562?(s>0?k===4:k===1||k===6):
            n===564?k===1||k===3&&s>0:n===570?k===1||k===5:k===1||k===4
          if(gate&&H>4.717){
             loading(ctx,g,x,n===562?2:1)
             if(rails)lip(g,x,4.358,1.261,4.09,.169,1.381,0x9f9581,tin)
          }else if(gate){
             door(ctx,g,x,0,.176,2.18,2.753,patina)
             lip(g,x,3.293,.995,3.163,.178,1.155,blueGrey,tin)
             glint(ctx,g,x,3.137,.451,.316)
          }else if(rails){
             if(n===561)mill(ctx,g,x,1.367,3.012,3.14,k)
             else mill(ctx,g,x,1.413,3.758,3.647,k)
          }else windowAt(ctx,g,'wing',x,1.194,0,.296)
          if(wide){
             windowAt(ctx,g,'lab',x,4.362,0,.271)
             if(k===2||k===5)condenser(ctx,g,x,3.597,.316)
          }
          if(n===561)web(ctx,g,x,5.674,4.327,2.131,2,0x627273)
          if(rails){
             bead(g,x-p*.47,.124,.138,.449,H-.739,.438,0x8e5339,brick)
             lip(g,x-p*.47,H-.857,.417,.703,.303,.474,0xbd9873)
          }
          if(k%3===0)drop(g,x+p*.459,.157,H-.37,metal?0xa2a59c:0x796757)
       })
       if(rails&&s<0)pipeRack(g,w*.469,2)
       pad(ctx,g,0,.881,w+.261,1.836,0xb5a58d,.109)
       if(wide)lip(g,0,3.407,.207,w+.27,.263,.371,0x877c72)
    })
    for(const s of duo)g.frame(s*w/2,0,-s*Q,()=>{
       skin(g,0,.011,0,d,H,c,t)
       skin(g,0,.074,.039,d,.632,0x877768,stone)
       lip(g,0,H-.327,.278,d+.443,.226,.388,metal?0xa49884:0xb8ab8c)
       if(n===561||n===562){
          // The opposite corner of 562 leaves barely a metre here.
          // Move the shutter to the bay facing the bend of the drive.
          const eastBay=n===561&&s>0
          if(eastBay){
             loading(ctx,g,5.314,1)
             pad(ctx,g,4.933,2.731,4.383,5.491,0xa99882,.174)
          }else if(s>0)loading(ctx,g,0,1)
          else windowAt(ctx,g,'lab',0,1.687,0,.182)
          for(const q of duo){
             mill(ctx,g,eastBay&&q>0?-.164:q*d*.315,1.246,3.012,3.14,q+1)
             drop(g,q*d*.46,.139,H-.301,0x816e57)
          }
          web(ctx,g,0,H-2.311,d*.68,1.451,5,0x566466,0x715741)
       }else if(wide){
          rowOf(6,d,(x,i)=>{
             if(i===4&&s<0)door(ctx,g,x,0,.177,2.492,2.726,0x4f625f)
             else windowAt(ctx,g,'bronze',x,1.233,.026,.17)
             windowAt(ctx,g,'wing',x,4.665,0,.258)
          })
          lip(g,0,3.411,.206,d+.277,.271,.369,0x8f7864)
       }else{
          for(const q of duo)windowAt(ctx,g,'half',q*d*.316,1.421,0,.136)
          if(s>0){
             door(ctx,g,0,.018,.166,1.98,2.499,steel)
             pad(ctx,g,0,1.416,2.886,1.167,0x998971,.104)
          }
          drop(g,d*.456,.117,H-.264,0x878278)
       }
       pad(ctx,g,0,.712,d+.373,1.503,0xb1a082,.097)
    })
 })
}
const blueGrey=0x617678
function smallBay(ctx,g,b){
 const y=4.965
 sheet(g,b.rings,y,0x898277)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    skin(g,0,.003,0,w,y,0xb79c7d,brick)
    coping(g,w,y-.205,0xb7aa91,.237,.198,.491)
    for(const t of duo){
       if(s<0&&t===1)door(ctx,g,w*.235,0,.167,2.454,2.693,steel)
       else windowAt(ctx,g,'store',t*w*.235,1.277,0,.119)
    }
    pad(ctx,g,0,.669,w+.279,1.438,0xad9a80,.108)
 })
 vent(ctx,g,-2.417,y,-1.568)
}
export function works(ctx){
 ctx.draw(563,power)
 ctx.draw(569,smallBay)
 for(const i of [561,562,564,567,570,571])ctx.draw(i,loadingWing)
}

