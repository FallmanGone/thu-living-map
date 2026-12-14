import {main,dais,buildings,c,k,duo,row,level,bench,slab,bead,post,skin,block,top,turn,line,PI,Q,
        TAU,blend,sin,cos,from,lamp,vary,rail,ellipse} from './forumKit.js'
import {lowerWing,curvedDoor} from './forumRear.js'
import {shell,crown,schoolwall,hvac,antenna,stacks,motorhouse,trunkline} from './forumTiers.js'

// The mid-century curtain of pale stone is kept upright. Stone variations
// follow the cuts and the individual bronze window reveals, while planted
// balconies, vents, cedar trees and the entrances provide the shorter beats.
const story=4.109,head=43.53,sill=head-8*story,portico=9.46
const rhythm=3.818,face=39.53,width=50.92,back=12.491
const wall=c.sand,quoin=0xe7d4b9,wall2=0xd5bfa7,wall3=0xc4ae96,eaves=c.linen

function middle(ctx){
 const g=bench(ctx,main,'centre',146)
 const h=head-sill
 const z=(face+back)/2,d=face-back
 post(g,0,portico,z,width-.176,head-portico,d-.187,wall,k.wall)
 const front=(s,Y,B,deep)=>{
   const Z=s>0?face:back
   const W=13*rhythm
   schoolwall(g,0,Z,s>0?0:PI,W,Y,head-Y,13,B,s>0?wall:wall2,
     {ww:s>0?.557:.539,wh:.648,glass:s>0?0x344451:0x425469,trim:0x827b66,socket:false,depth:.166})
   g.frame(0,Z,s>0?0:PI,()=>{
     // Three narrow limestone slips face each pier. In the survey photo
     // these project just a little beyond the upper row of windows.
     for(const t of duo){
        const X=t*(W/2+.34)
        skin(g,X,portico,-.011,.716,head-portico,quoin,k.wall)
        post(g,X,portico,-.102,.73,head-portico,.247,quoin,k.wall)
     }
     level(g,267,()=>{
        row(14,rhythm,(X,i)=>{
           const end=i===0||i===13
           const w=end?.942:deep?1.48:1.351
           const at=end?X+(i===0?.173:-.173):X
           const d=deep?.196:.131
           post(g,at,sill-.051,d*.419,w,h+.078,d,vary(g,quoin,.023),k.wall)
           level(g,146,()=>{
              for(const t of duo)skin(g,at+t*(w/2-.061),sill,d*.919+.017,.046,h-.118,0xc7aa94,k.wall)
              for(let j=0;j<=8;j++){
                 const y=sill+story*j
                 skin(g,at,y,d*.919+.019,w,.037,blend(c.ochre,c.sand,g.rand()*.624),k.wall)
              }
           })
        })
     })
   })
 }
 front(-1,sill,8,false)
 front(1,sill,8,true)
 for(const s of duo){
    const X=s*width/2
    schoolwall(g,X,z,-s*Q,d,sill,head-sill,7,8,wall2,{ww:.445,wh:.584,shallow:true,socket:false})
    post(g,s*(width/2-.188),sill,z,.344,head-sill,d+.028,wall2,k.wall)
 }
 // Only the single narrow nose course breaks the vertical wall below
 // the recessed glazed reception rooms. Same horizontal line on all wings.
 slab(g,0,head-.098,z,width+.285,.54,d+.347,quoin,k.wall)
 level(g,186,()=>{
   for(const s of duo){
      const Z=s>0?face:back
      g.frame(0,Z,s>0?0:PI,()=>{
        bead(g,0,head-.122,.128,width+.417,.109,.284,c.clay,k.wall)
        bead(g,0,head+.361,.142,width+.376,.089,.195,eaves,k.wall)
      })
   }
 })
 highHall(ctx,g,z,d)
 g.emit()
}
function highHall(ctx,g,z,d){
 const y=head+.427,high=7.334,topY=y+high
 const r=3.811,gap=4.2,stone=c.linen
 post(g,0,y,z,width-.36,high,d-2*gap,c.graphite,k.metal)
 for(const s of duo){
   const Z=s>0?face:back
   g.frame(0,Z,s>0?0:PI,()=>{
     // 3 reflective + 7 recessed + 3 reflective. Their different depths
     // carry the rhythm of the top even after lights and clouds change.
     row(13,r,(x,j)=>{
        const flat=j<3||j>9,depth=flat?.326:s>0?2.77:1.43
        const w=r+.078
        g.frame(x,-depth,0,()=>{
          const atCentre=j===6
          if(flat){
             const color=chooseShade(j,s)
             skin(g,0,y,0,w,high,color,k.shade)
             level(g,186,()=>{
               for(let i=1;i<4;i++){
                 const Y=y+i*high/4
                 bead(g,0,Y-.033,.068,w,.058,.078,c.iron,k.metal)
                 skin(g,0,Y+.033,.057,w,.044,c.zinc,k.metal)
               }
               for(const t of duo){
                 post(g,t*(r/2-.511),y,.026,.076,high,.073,c.graphite,k.metal)
                 skin(g,t*(r/2-.468),y,.067,.018,high,c.zinc,k.metal)
               }
               // A strip of pale blue blinds down every other glass slit.
               if((j+s+3)%3===1)skin(g,-.049,y+.04,.018,1.524,high-.152,0xafc3be,k.shade)
             })
          }else{
             const dye=atCentre?0x77979e:j%2?0x697e86:0x617d8b
             skin(g,0,y,0,w,high,dye,(j===4||j===8||s<0&&j===5)?k.shade:k.glass)
             post(g,-r/2,y,.052,.151,high,.148,c.iron,k.metal)
             level(g,184,()=>{
               for(const t of [-.951,0,.951])post(g,t,y,.027,.049,high,.073,c.graphite,k.metal)
               for(const Y of [y+1.42,y+5.24])bead(g,0,Y,.031,r,.079,.086,c.iron,k.metal)
               skin(g,0,y+high-.584,.041,r,.551,c.grout,k.metal)
               skin(g,0,y+.039,.041,r,.301,c.graphite,k.metal)
               for(let i=0;i<5;i++)skin(g,0,y+.093+i*.048,.072,r,.018,c.quartz,k.metal)
             })
          }
        })
        if(!flat){
           const rz=-.481
           level(g,267,()=>{
             for(let t=0;t<8;t++){
               const X=x+(t-3.5)*.368
               post(g,X,y,rz,.051,1.051,.051,0xb9bcb5,k.metal)
             }
             bead(g,x,y+1.039,rz,3.197,.102,.107,0xe0e1da,k.metal)
             bead(g,x,y+.134,rz,3.078,.056,.069,c.zinc,k.metal)
             if(j===3||j===9)g.box(x+(j===3?-1:1)*r/2,y,-1.563,1.063,high,2.712,stone,0,k.wall)
           })
        }
     })
     row(14,r,(x,j)=>{
       const w=(j===0||j===13)?1.167:.779
       post(g,x,y,-.406,w,high+.113,1.052,stone,k.wall)
       level(g,184,()=>{
          for(const t of duo)post(g,x+t*(w/2-.035),y,-.099,.094,high,.504,0xf7ead0,k.wall)
          block(g,x,y+high-.402,-.349,w+.124,.512,1.161,c.bone,.037,k.wall)
       })
     })
     top(g,0,y+.009,-2.119,width,4.473,c.clay,k.stone)
     if(s>0){
       for(const x of [-2,0,2])lamp(ctx,g,r*x,y+5.878,-1.519,.448,x===0?1:0)
       level(g,149,()=>{
         for(let j=0;j<7;j++){
            const x=(j-3)*r
            const shade=j%3===0?c.bone:0xffeda8
            g.cyl(x,y+high-.151,-1.416,.176,.19,.146,shade,9,k.glow)
         }
       })
     }
   })
 }
 for(const s of duo){
   g.frame(s*(width/2-.015),z,-s*Q,()=>{
     skin(g,0,y,-.137,d,high,0x6990a0,k.shade)
     row(8,(d-1.124)/7,(X,j)=>{
       post(g,X,y,-.097,.803,high,.407,stone,k.wall)
       if(j===0||j===7)return
       level(g,146,()=>post(g,X+1.738,y,-.083,.078,high,.105,c.steel,k.metal))
     })
     level(g,184,()=>row(3,high/4,Y=>skin(g,0,Y,-.105,d-.691,.061,c.iron,k.metal),y+high/2))
   })
 }
 crown(g,0,topY,z,width,d,{e:1.033,h:.849,dye:c.linen,rim:.276,skin:0x969797})
 const H=topY+.866
 const at=25.143
 motorhouse(ctx,g,-.833,H,at,40.115,55.22-H-.05,12.389,0,0xb7afa0)
 for(const [x,Z,q] of [[-8.161,26.21,.928],[9.36,24.238,1.397]]){
   turn(g,x,55.24,Z,[[0,q*.97,c.zinc],[.146,q,c.bone,true],[q*.36,q*.966,c.china],[q*.681,q*.839],[q*.83,q*.686],[q*.96,q*.393],[q,0]],16,c.china,k.wall)
 }
 level(g,267,()=>{
    // The stepped roof screen is much taller than the plant it conceals.
    for(const X of [-17.17,14.6]){
      g.cyl(X,H,22.1,.061,.042,4.318,c.iron,5,k.metal)
      for(const s of duo)g.beam([X,H+2.123,22.1],[X+s*1.46,H,22.1],.019,c.steel,4,k.metal)
    }
    for(const x of [-13.3,-7.7,4.61])slab(g,x,55.229,22.99,2.28,.123,2.341,c.slate,k.metal)
 })
 hvac(ctx,g,-14.61,H,35.948,5,1.632)
 hvac(ctx,g,9.642,H,16.845,4,1.487,PI,.911)
 stacks(ctx,g,21.933,H,33.807,4,1.726,-Q,1.29)
 trunkline(g,[[-18.39,35.66],[-18.39,33.414],[-14,33.414],[-14,29.16]],H,.45)
 trunkline(g,[[6.06,16.52],[6.06,19.34]],H,.36)
}
function chooseShade(j,s){return [0x728994,0x5e899b,0x84a6b0,0x87a2a2,0x6e8b96,0x7299ae][(j+(s>0?0:1))%6]}

function flanks(ctx,s){
 const g=bench(ctx,main,s<0?'leftTower':'rightTower',125)
 const north=s<0?2.467:3.058,south=37.522
 const w=18.724,x=s*44.892,z=(south+north)*.5,d=south-north
 const y=.387,high=42.172
 const Y=portico-4.293
 shell(g,x,z,w,d,0,high,{dye:wall2,base:.765})
 function front(sign){
   const a=sign>0?0:PI,Z=sign>0?south:north
   schoolwall(g,x,Z+.029*sign,a,15.61,Y,high-Y,4,9,quoin,{ww:.514,wh:.632,glass:0x3f5056,trim:0x978878,socket:false})
   schoolwall(g,x,Z+.039*sign,a,15.61,.731,Y-.731,4,1,wall2,{ww:.502,wh:.467,glass:0x3d545a,socket:false})
   level(g,235,()=>{
      g.frame(x,Z,a,()=>{
        row(5,15.61/4,(X,i)=>{
          const at=i===0||i===4
          const w0=at?2.222:1.331
          const shift=at?(i===0?-.409:.409):0
          bead(g,X+shift,.741,.073,w0,high-.782,.124,vary(g,quoin,.022),k.wall)
          if(at)bead(g,X+shift,.743,.134,w0-.21,high-.784,.071,vary(g,wall,.041),k.wall)
        })
        bead(g,0,Y-.157,.042,w,.181,.41,c.clay,k.wall)
        bead(g,0,Y+.01,.091,w,.131,.386,c.biscuit,k.wall)
        bead(g,0,high-.562,.078,w,.064,.136,c.clay,k.wall)
      })
   })
 }
 front(-1);front(1)
 for(const sign of duo){
    const X=x+(w/2+.031)*sign
    schoolwall(g,X,z,-sign*Q,d-1.03,Y,high-Y,8,9,wall,{ww:.521,wh:.632,glass:0x476166,socket:false,shallow:sign!==s})
    schoolwall(g,X,z,-sign*Q,d-1.032,.797,Y-.797,8,1,wall2,{ww:.479,wh:.54,socket:false})
    level(g,226,()=>g.frame(X,z,-sign*Q,()=>{
       bead(g,0,Y-.183,.071,d,.243,.248,c.sand,k.wall)
       for(const t of duo)post(g,t*(d/2-.739),.774,.052,1.423,high-.804,.186,vary(g,quoin,.031),k.wall)
    }))
 }
 crown(g,x,high,z,w,d,{e:.718,h:.738,dye:eaves,skin:0x919391,rim:.268})
 const roof=high+.754
 motorhouse(ctx,g,x-s*1.069,roof,z-.874,7.667,2.016,9.317,0,0xc4b8a4)
 antenna(ctx,g,x+s*.768,roof+2.073,z-1.727,s<0?.746:-.545,1.663)
 antenna(ctx,g,x-s*2.876,roof+2.075,z+1.734,-s*.548,1.135)
 hvac(ctx,g,x+s*5.391,roof,z+.549,3,1.627,Q)
 stacks(ctx,g,x-s*6.622,roof,z-12.059,2,2.648,Q,1.466)
 for(const Z of [z-12.417,z+12.642]){
    level(g,267,()=>{
       slab(g,x-s*1.059,roof,Z,4.968,.354,1.751,c.quartz,k.wall)
       row(3,1.541,X=>slab(g,X,roof+.349,Z,1.451,.098,1.649,c.bone,k.metal),x-s*1.059)
    })
 }
 trunkline(g,[[x-s*2.531,z-4.32],[x-s*2.531,z-9.173],[x+s*2.17,z-9.173],[x+s*2.17,z-12.04]],roof,.444)
 level(g,187,()=>{
    const X=x+s*3.41,Z=z-3.814
    g.cyl(X,roof,Z,.092,.033,s>0?7.512:5.885,c.steel,6,k.metal)
    for(const q of duo)g.beam([X,roof+3.84,Z],[X+q*1.029,roof,Z+.196],.037,c.steel,4,k.metal)
    for(const t of duo)g.frame(x+t*7.694,south+.23,0,()=>{
       g.cyl(0,.63,0,.077,.077,high-.747,0x967e65,6,k.metal)
       for(let i=0;i<10;i++)g.box(0,1.314+i*4.056,0,.214,.073,.204,c.clay,0,k.metal)
    })
 })
 // The three inset bays are visibly narrower and sit behind the wings.
 const X=s*30.42,W=10.44,Z=33.166,depth=Z-12.548,H=40.569
 shell(g,X,Z-depth/2,W,depth,0,H,{dye:wall3})
 for(const sign of duo){
    const z=sign>0?Z+.029:Z-depth-.026
    schoolwall(g,X,z,sign>0?0:PI,W-1.077,Y,H-Y-.361,3,9,wall2,{ww:.49,wh:.662,glass:0x43535a,trim:0x8e826c,socket:false})
    schoolwall(g,X,z,sign>0?0:PI,W-.938,.615,Y-.621,3,1,wall2,{ww:.48,wh:.644,socket:false})
 }
 crown(g,X,H,Z-depth/2,W,depth,{e:.54,h:.628,dye:c.bone,rim:.246})
 hvac(ctx,g,X,H+.654,17.271,2,1.742,0,.897)
 g.emit()
}


// Rear: the lecture hall and semicircular reception sit below the
// tower. The curved edge follows the survey's outer polygon.
function rear(ctx){
 const g=bench(ctx,main,'rear',151)
 const p=(t,r)=>[.241+(19.482+r)*sin(t),-25.422-(14.119+r)*cos(t)]
 const N=15,h=14.986
 const ring=(r=0)=>[[...Array.from({length:N+1},(_,i)=>p((i/N-.5)*PI,r)),
   [19.723+r,12.738],[-19.241-r,12.738]]]
 g.slab(ring(.113),0,.846,c.quartz,k.stone)
 g.slab(ring(.198),.832,.219,c.sand,k.stone)
 g.slab(ring(.411),h-.291,.652,c.bone,k.wall)
 g.cap(ring(.191),h+.379,0x919692,k.roof)
 for(let i=0;i<N;i++){
   const A=p((i/N-.5)*PI,0),B=p(((i+1)/N-.5)*PI,0)
   const x=(A[0]+B[0])*.5,z=(A[1]+B[1])*.5
   const w=Math.hypot(A[0]-B[0],A[1]-B[1]),a=Math.atan2(A[1]-B[1],A[0]-B[0])
   const door=i===7
   schoolwall(g,x,z,a,w,1.028,h-1.141,1,3,wall,{ww:.503,wh:.617,style:'grid',socket:false,glass:0x6c8390,shallow:true})
   g.frame(x,z,a,()=>{
     level(g,268,()=>{
       bead(g,w/2,.988,.012,.416,h-1.173,.482,c.biscuit,k.wall)
       for(const Y of [5.582,10.283])bead(g,0,Y,.031,w,.187,.298,c.bone,k.wall)
       bead(g,0,h+.37,.171,w+.136,.222,.286,c.bone,k.wall)
     })
     if(door){
       slab(g,0,4.234,1.017,w+.541,.368,2.513,c.biscuit,k.stone)
       skin(g,0,.432,.172,2.736,3.908,c.iron,k.metal)
       curvedDoor(ctx,g,w)
       for(let j=0;j<3;j++)slab(g,0,j*.212,.971+j*-.262,w-j*.014,.221,2.741-.524*j,c.bone,k.stone)
       lamp(ctx,g,0,4.174,1.311,.979,1)
     }
   })
 }
 for(const sign of duo){
    const x=.241+sign*19.482
    schoolwall(g,x,-6.342,-sign*Q,38.162,1.025,h-1.141,9,3,wall,{ww:.53,wh:.578,socket:false,shallow:true})
    level(g,268,()=>{
       for(const Y of [5.582,10.283])g.box(x,Y,-6.336,.311,.174,38.182,c.bone,0,k.wall)
       g.box(x+sign*.111,h+.371,-6.33,.341,.211,38.144,c.bone,0,k.wall)
    })
    hvac(ctx,g,sign*15.114,h+.39,-8.374,4,1.429,Q,.817)
    stacks(ctx,g,sign*16.85,h+.39,-20.286,3,1.16,Q)
 }
 slab(g,.248,h+.373,-17.724,22.801,.709,29.087,0xb8b4a5,k.wall)
 top(g,.248,h+1.109,-17.724,22.489,28.796,0x858889,k.roof)
 // Three lanterns over the atrium. The visible bead runs around the cut,
 // continuing over the rear room below the separate semicircular canopy.
 row(3,6.344,(z,i)=>{
   slab(g,.251,h+1.072,z,13.207,.702,4.943,c.bone,k.stone)
   g.roof(.251,h+1.717,z,12.871,.716,4.447,0x759792,'gable',0,k.shade)
   level(g,184,()=>{
      row(9,1.583,X=>{
         for(const s of duo)g.beam([X,h+2.442,z],[X,h+1.722,z+s*2.238],.063,c.bone,5,k.metal)
      },.251)
      g.box(.251,h+2.434,z,12.96,.073,.128,c.bone,0,k.metal)
   })
 },-15.016)
 // The two lower polygons occupying the notches of the rear footprint.
 for(const i of [696,697]){
    const b=buildings[i],H=i===696?8.766:8.481
    const j=bench(ctx,b,'links')
    lowerWing(ctx,j,b,H)
    j.slab(b.rings,H,.441,c.bone,k.wall)
    j.cap(b.rings,H+.454,0x90928d,k.roof)
    for(let q=0;q<b.rings[0].length;q++){
       const [x1,z1]=b.rings[0][q],[x2,z2]=b.rings[0][(q+1)%b.rings[0].length]
       const X=(x1+x2)/2,Z=(z1+z2)/2,W=Math.hypot(x1-x2,z1-z2)
       j.box(X,H+.433,Z,W+.226,.373,.341,c.bone,Math.atan2(z2-z1,x2-x1),k.wall)
    }
    motorhouse(ctx,j,0,H+.453,-3.29,7.446,1.818,4.226)
    stacks(ctx,j,i===696?-7.188:6.788,H+.478,-.916,3,1.786,Q)
    hvac(ctx,j,-2.416,H+.471,-10.647,3)
    if(i===696)trunkline(j,[[-7.14,-4.212],[-7.14,-9.771],[-1.114,-9.771]],H+.458,.291)
    j.emit()
 }
 g.emit()
}

// A row of freestanding lamp drums in the 2026 doorway photograph. Their
// segmented opalescent sleeves are much brighter than the stones above.
function drum(g){
 const dark=0x353039,pearl=0xefddbb
 level(g,183,()=>{
    block(g,0,0,0,.801,.104,.617,c.bone,.023)
    turn(g,0,0,0,[[.092,.37,dark],[.252,.37,c.graphite,true],[.289,.323,c.bone],[.786,.326,c.sand],
         [.819,.438,c.iron,true],[.866,.449,dark],[1.391,.435,c.graphite],[1.437,.449,dark,true],
         [1.497,.326,c.sand],[1.806,.346,c.linen],[1.862,.308,c.bone],[1.953,0,c.linen]],10,c.quartz,k.stone)
    for(let i=0;i<10;i++){
       const t=i*TAU/10,r=.413,x=cos(t)*r,z=sin(t)*r
       g.cyl(x,.899,z,.061,.061,.481,pearl,6,k.glow)
       g.cyl(.33*cos(t),1.553,.33*sin(t),.026,.026,.047,c.iron,5,k.metal)
    }
 })
}
function pillar(g){
 turn(g,0,0,0,[[0,.616,c.bone],[.152,.619,c.linen,true],[.217,.551,c.china],[.268,.528,c.china,true],
    [portico-dais-.263,.514,0xfff9ed,true],[portico-dais-.177,.569,c.bone],
    [portico-dais-.098,.641,c.linen],[portico-dais+.034,.65,c.china]],14,c.linen,k.wall)
 level(g,146,()=>{
    for(let i=1;i<6;i++)g.cyl(0,i*.914,0,.539-i*.002,.539-i*.002,.019,0xc8baac,14,k.stone)
    turn(g,0,0,0,[[portico-dais-.216,.558],[portico-dais-.183,.597],[portico-dais-.151,.583]],14,c.linen,k.stone)
 })
}
function entrance(ctx,g){
 const Z=34.962,D=dais,Y=portico-.637
 post(g,0,D-.018,(back+Z)/2,width,portico-D,Z-back,c.ochre,k.wall)
 schoolwall(g,0,back-.039,PI,width,D,portico-D,13,1,c.clay,{ww:.582,wh:.727,style:'grid',socket:false})
 for(const s of duo){
    schoolwall(g,width*s/2+s*.021,(back+Z)/2,-s*Q,Z-back,D,portico-D,5,1,c.clay,
       {ww:.519,wh:.703,style:'grid',socket:false})
    // Narrow recessed flanking steps disappear into the two corner bays.
    const P=s*18.47
    skin(g,s*14.676,D,Z+.063,16.635,portico-D,0xb69c85)
    row(4,3.836,(x,i)=>{
       const glass=i===0||i===2
       skin(g,x,D+.179,Z+.089,2.385,4.298,c.iron,k.metal)
       skin(g,x,D+.288,Z+.108,2.241,4.076,c.dark,glass?k.glass:k.shade)
       post(g,x,D+.228,Z+.144,.087,4.169,.118,c.graphite,k.metal)
       bead(g,x,D+2.288,Z+.134,2.29,.078,.116,c.slate,k.metal)
       bead(g,x,D+.109,Z+.128,2.375,.172,.155,c.bone,k.wall)
    },s*14.889)
    g.frame(P,37.247,0,()=>{
       const N=13,dx=.371,h=.188
       for(let j=0;j<N;j++)slab(g,s*j*dx,D,0,dx+.004,(j+1)*h,2.903,c.bone,k.stone)
       for(const q of duo){
          const z=q*1.381
          line(g,-s*.213,D+.071,s*(dx*N-.11),D+N*h+.105,z,.266,.218,c.linen,k.wall,.036)
          rail(g,-s*.111,D+.108,z,s*(dx*N-.11),D+N*h+.103,z,k.metal,c.bone,.05,7,.891)
       }
       slab(g,s*(dx*N+1.019),D,0,2.495,N*h,2.969,c.bone,k.stone)
    })
 }
 row(3,3.815,(X,i)=>{
    const frame=0x5a5353
    skin(g,X,D,Z+.107,3.241,Y-D,frame,k.metal)
    skin(g,X,D+.119,Z+.127,2.96,Y-D-.194,i===1?0x71a0ab:0x729495,k.shade)
    skin(g,X,D+.126,Z+.152,1.715,1.937,i===1?0x688183:0x7a9098,k.glass)
    skin(g,X,D+2.104,Z+.165,3.166,.242,c.steel,k.metal)
    for(const t of duo){
       post(g,X+t*1.465,D,Z+.171,.093,Y-D,.13,frame,k.metal)
       post(g,X+t*.873,D,Z+.228,.089,2.055,.138,frame,k.metal)
       level(g,105,()=>{
          block(g,X+t*.132,D+.704,Z+.354,.051,.659,.067,c.brass,.01,k.metal)
          g.box(X+t*.132,D+.713,Z+.284,.038,.069,.142,c.iron,0,k.metal)
          top(g,X+t*.433,D+.019,Z+.67,.778,.793,0x71615b,k.timber)
          skin(g,X+t*.466,D+.244,Z+.228,.717,.114,c.brass,k.metal)
          for(const x of [.263,.431,.612,1.056,1.291])ellipse(g,X+t*x,D+1.004,Z+.213,.032,.035,c.bone,k.wall,6)
       })
    }
    post(g,X,D,Z+.209,.084,2.154,.082,frame,k.metal)
 })
 row(4,3.815,X=>bead(g,X,D,Z+.17,.764,4.518,.467,0xcbbb9e,k.stone))
 bead(g,0,Y-.061,Z+.053,15.287,.536,.42,c.clay,k.wall)
 for(const s of duo){
    ctx.modules.repeat('lampDrum',drum,g,s*5.866,D,35.883)
    lamp(ctx,g,s*5.866,D+1.182,35.908,.449)
 }
 // The canopy hangs from the two storeys behind and finishes in a
 // long white roll. A stepped fascia remains visible from the lawn.
 const W=62.843
 g.box(0,portico-.059,36.735,W,sill-portico+.101,9.266,c.linen,0,k.wall)
 top(g,0,sill+.061,36.735,W-.459,8.946,0x9c938a,k.roof)
 for(const s of duo){
    const X=s*26.836
    for(const Z0 of [32.671,36.428,40.434])ctx.modules.repeat('pillar',pillar,g,X,D,Z0)
    for(const X0 of [5.726,9.543,13.361,17.179,20.997,24.815,30.701]){
       const x=s*X0
       ctx.modules.repeat('pillar',pillar,g,x,D,40.434)
       level(g,146,()=>{
          g.box(x,portico-.308,37.31,.62,.362,5.96,0xd7c6b5,0,k.wall)
          bead(g,x,portico-.147,41.249,1.067,.198,.247,c.linen,k.wall)
       })
    }
 }
 // Walls at ground level in the side openings behind the stair landing.
 for(const s of duo){
   post(g,s*25.876,.013,27.043,1.571,portico-.05,13.791,c.ochre,k.wall)
   slab(g,26.248*s,.003,37.229,11.058,D-.064,12.746,0xbfa488,k.stone)
   slab(g,30.647*s,.001,39.026,4.729,D-.181,14.383,c.ochre,k.stone)
   top(g,26.344*s,D-.016,37.914,12.677,15.124,0xcfb99f,k.paving)
   block(g,s*32.764,D-.023,38.982,.468,.371,13.737,c.sand,.047)
   block(g,s*32.761,D+.342,38.983,.514,.116,13.841,c.biscuit,.046)
   skin(g,s*28.996,.166,32.712,7.609,portico-.194,c.clay,k.wall)
 }
 level(g,267,()=>{
    for(const s of duo){
      for(const [y,d,b] of [[portico-.018,.092,.249],[portico+.207,.071,.162],[sill-.129,.121,.278]]){
         if(s>0)bead(g,0,y,41.36,W+.237,d,b,c.china,k.wall)
         g.box(s*(W/2-.017),y,36.742,b,d,9.238,c.china,0,k.wall)
      }
    }
    top(g,0,sill+.072,41.031,W-.296,.339,0x9b9485,k.metal)
    for(const X of [-21.02,-13.34,-5.727,5.727,13.34,21.02]){
       block(g,X,sill+.071,40.543,.168,.562,.193,c.iron,.021,k.metal)
       block(g,X,sill+.426,40.119,.119,.096,.772,c.steel,.019,k.metal)
       block(g,X,sill+.544,40.522,.277,.961,.244,c.grout,.024,k.metal)
       skin(g,X,sill+.586,40.661,.205,.868,c.graphite,k.metal)
    }
 })
 row(15,rhythm,(X,j)=>{
   if(j===5||j===7||j===9)lamp(ctx,g,X,D+1.217,39.959,.549)
   g.cyl(X,portico-.237,38.516,.207,.224,.181,j%4===1?0xffe69b:0xffedcd,9,k.glow)
   if(j%2===1)lamp(ctx,g,X,portico-.391,38.572,j===7?1.137:j<3||j>11?.84:.995,j===1||j===13?1:0)
 })
}
export function principal(ctx){
 middle(ctx);flanks(ctx,-1);flanks(ctx,1);rear(ctx)
 const g=bench(ctx,main,'portico',106)
 entrance(ctx,g)
 g.emit()
}
