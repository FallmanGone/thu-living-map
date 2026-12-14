// C楼. The masonry is one storey lower under the open roof frame.
// Keep the two widths of the curved gallery, including the wider last bay.
import {craft,buildings,from,level,post,skin,top,slab,lip,panel,turn,stair,bridge,duct,housing,concrete,
  curtain,drop,lamp,tint,len,rule,point,edges,row,duo,TAU,Q,PI,sin,cos,mix,max,min,round,stone,
  tin,pane,wall,graphite,steel,lead,shade,roof,light,putty,ink,globe,paving} from './dormsKit.js'
import {doorLamp,glassDoor,glassCanopy} from './dormsJoinery.js'
import {walk,lantern,racks,shadeTree,drift,treeWell} from './dormsPaths.js'
const chalk=0xf4edde,cream=0xe5decb,gray=0xc6c2b5,cold=0x9c9e96,white=0xefeadd,
      dark=0x384146,silver=0xadaea8
const stairH=4.051,rise=3.153,low=stairH+2*rise,tall=stairH+3*rise
const R=buildings[418].rings[0],crown=tall+.88
const xyz=([x,z],h)=>[x,h,z]

function tallWindow(g){
 level(g,184,()=>{
    row(4,.551,x=>skin(g,x,0,.051,.059,1.88,dark,tin))
    lip(g,0,1.218,.099,2.694,.082,.131,ink,tin)
    lip(g,0,-.107,.181,2.786,.114,.224,gray)
 })
 level(g,84,()=>{
    skin(g,0,.488,.094,2.642,.045,lead,tin)
    skin(g,0,1.812,.068,2.676,.068,ink,tin)
    for(const s of duo)skin(g,s*1.273,0,.102,.092,1.886,graphite,tin)
 })
}
function cage(g){
 level(g,267,()=>{
    slab(g,0,.031,.454,3.774,.732,.744,0x99988e,tin)
    lip(g,0,.74,.856,3.877,.077,.833,gray,tin)
    lip(g,0,.031,.866,3.847,.097,.876,cold,tin)
 })
 level(g,146,()=>{
    for(let j=0;j<7;j++)lip(g,0,.172+j*.082,.889,3.689,.039,.063,0xd3cbbc,tin)
    for(const x of [-1.829,0,1.829])panel(g,x,.087,.912,.094,.672,.127,0xbdb6a8,tin)
 })
 level(g,84,()=>{
    for(const s of duo)g.beam([s*1.453,-.203,0],[s*1.453,.071,.649],.029,steel,4,tin)
 })
}
function serviceWindow(ctx,g,L,i,tower,inner){
 const F=tower?3:2,H=stairH+rise*F
 const n=max(2,round(L/(inner?3.621:4.052)))
 const w=L/n
 g.facade(0,stairH,.017,L,H-stairH,F,n,inner?chalk:white,0,
    {...concrete,glass:0x354e59,trim:dark,ww:min(.781,2.445/w),wh:.602})
 for(let f=0;f<F;f++){
    const y=stairH+f*rise
    lip(g,0,y-.221,.39,L+.132,.266,.517,cream)
    lip(g,0,y+.014,.437,L+.164,.089,.331,white)
    row(n,w,(u,j)=>{
       ctx.modules.repeat('centre-window',tallWindow,g,u,y+.612,.037,0,min(1,w*.295))
       if(f<2&&(i+j)%3===1)ctx.modules.repeat('centre-screen',cage,g,u,y-.119,.063)
       level(g,146,()=>{
          skin(g,u,y+.477,.039,w*.647,.092,0xc8bfb2,stone)
          skin(g,u,y+2.689,.043,w*.732,.068,white,wall)
       })
    })
 }
 lip(g,0,H-.12,.387,L+.177,.257,.493,cream)
 if(tower){
    slab(g,0,H+.085,.051,L+.192,.955,.428,cream,stone)
    slab(g,0,H+.987,.044,L+.258,.145,.505,gray,tin)
 }else{
    slab(g,0,H+.069,.057,L+.141,.589,.391,cream,stone)
    slab(g,0,H+.617,.052,L+.189,.13,.431,gray,tin)
 }
 level(g,184,()=>{
    lip(g,0,H-.26,.426,L+.195,.08,.215,cold,tin)
    skin(g,0,H+.449,.282,L+.156,.047,0xc6bead,stone)
    if(inner){
       // The little metal eyebrow curves with the reveals.
       lip(g,0,H-.457,.73,L+.227,.068,.751,0xb5b1a6,tin)
       for(const s of duo)g.beam([s*L*.46,H-.206,.269],[s*L*.46,H-.433,.641],.031,lead,4,tin)
    }else if(i%4===1)drop(g,-L*.5+.233,.156,H-.242,silver)
 })
}

function glazing(ctx,g,L,i,front){
 const pale=i%4?gray:cream
 const n=max(3,round(L/1.657))
 g.facade(0,.324,-.463,L+.481,stairH-.413,1,n,dark,0,
     {...curtain,glass:front?0x384e52:0x41535c,trim:ink})
 lip(g,0,.026,.048,L+.161,.489,.617,cold)
 top(g,0,stairH-.254,-.077,L+.113,.893,gray,stone)
 panel(g,-L*.5,.266,.269,.537,stairH-.286,.813,pale)
 lip(g,0,stairH-.333,.46,L+.189,.306,.997,chalk)
 level(g,184,()=>{
    lip(g,0,2.947,-.238,L+.244,.148,.269,ink,tin)
    for(let j=1;j<n;j++)panel(g,j*L/n-L*.5,.511,-.37,.099,2.479,.117,dark,tin)
    row(n,L/n,(x,j)=>{
       if((i+j)%3===0){
          skin(g,x,1.234,-.334,.67,.913,[0x8e5742,0x7b8e82,0x8f6546][i%3],tin)
          skin(g,x,1.423,-.327,.539,.133,0xefce95,tin)
       }
    })
    for(const s of duo)skin(g,s*.254*L,3.647,-.417,.308*L,.06,0xffdfab,light)
 })
 if(!front&&i%3===1){
    const u=L*.082
    panel(g,u,.293,-.103,3.832,3.216,.447,ink,tin)
    glassDoor(ctx,g,u,.215,.047,3.326,2.821,ink)
    slab(g,u,.066,.547,3.834,.149,.991,putty)
    ctx.garden.pad(g,u,1.485,4.192,3.097,0xb9aa95,.042,paving,true,true)
    lip(g,u,3.048,1.057,4.374,.21,1.191,white)
 }
}
function market(ctx,g,L,inner){
 const W=inner?min(8.041,L-.121):L+.369
 panel(g,0,.088,.456,W,stairH+.16,.633,cream)
 const A=W*.286
 for(const s of duo){
    panel(g,s*W*.421,.181,.889,W*.154,3.827,.516,gray)
    lip(g,s*W*.421,.186,1.248,W*.182,.56,.885,putty)
    doorLamp(ctx,g,s*W*.388,2.727,.889,.616)
 }
 const door=inner?W*.656:W*.625
 glassDoor(ctx,g,0,.224,.59,door,3.161,ink,4)
 slab(g,0,.054,1.076,door+.822,.171,1.436,0xc2b69e)
 if(!inner)ctx.garden.pad(g,0,1.314,door+.971,2.839,0xbcb09a,.051,paving,true,true)
 ctx.garden.clear(g,0,1.076,door+.822,1.436,true,true)
 panel(g,0,3.347,1.476,W*.912,.649,1.384,cream)
 lip(g,0,3.986,1.549,W+.056,.112,1.676,white)
 g.sign(inner?'学生超市':'学生服务中心',0,3.681,1.516,inner?3.207:4.919,.64,0x725237)
 level(g,146,()=>{
    row(6,door/6,u=>top(g,u,3.342,1.124,.309,.138,0xffdfae,globe))
    for(const s of duo)skin(g,s*A,3.363,1.52,.052,.624,0xbbad95,stone)
 })
}
// Broad end piers read as shallow white vestibules from the track. Leave
// the upper and lower inset openings separate, and turn their sloping roofs
// into the row of steelwork on the side terraces.
function vestibule(ctx,g,L,k){
 const x=k===16?-1.194:1.018
 const W=4.828
 skin(g,0,.118,0,L,low+.565,white,wall)
 lip(g,0,.028,.164,L,.752,.196,gray)
 for(let j=0;j<23;j++)level(g,146,()=>skin(g,0,.999+j*.451,.021,L,.029,0xc6c2b9,wall))
 for(const s of duo){
    panel(g,x+s*3.317,.243,.206,1.693,low+.231,.437,cream,wall)
    slab(g,x+s*3.334,.117,.169,1.884,.481,.693,0xbdb29e)
 }
 for(let j=0;j<2;j++){
    const y=4.251+j*rise
    panel(g,x,y,.081,W+.23,2.639,.182,ink)
    g.facade(x,y+.086,.119,W,2.477,1,4,dark,0,{...curtain,glass:0x384d56,trim:ink})
    lip(g,x,y-.18,.866,W+.742,.225,.922,gray)
    for(const t of [.145,.486,.704])lip(g,x,y+t,.806,W+.595,.044,.066,lead,tin)
    row(6,.958,u=>level(g,146,()=>post(g,u+x,y+.028,.799,.049,.721,.048,silver,tin)))
 }
 glassDoor(ctx,g,x,.537,.334,W+.627,3.258,ink,5)
 glassCanopy(g,x,3.753,.159,6.312,1.436)
 slab(g,x,.097,.693,6.094,.438,1.616,putty)
 stair(g,x,.111,1.501,6.274,.423,1.147,3)
 ctx.garden.clear(g,x,1.281,6.274,2.773,true,true)
 for(const s of duo)doorLamp(ctx,g,x+s*3.128,2.646,.289,.638)
 lip(g,0,low-.168,.238,L+.232,.89,.319,cream)
 slab(g,0,low+.676,.064,L+.344,.224,.568,white)
 panel(g,x,low+.586,.103,8.112,.573,.327,gray)
}

function arcPath(points){
 const dist=[0]
 for(let i=1;i<points.length;i++)dist.push(dist[i-1]+len(points[i-1],points[i]))
 const total=dist.at(-1)
 return t=>{
   let i=1
   while(i<points.length-1&&dist[i]<total*t)i++
   return point(points[i-1],points[i],(total*t-dist[i-1])/(dist[i]-dist[i-1]))
 }
}
function terrace(ctx,g,south){
 const outer=south?R.slice(11,17):R.slice(0,6)
 const inner=(south?R.slice(17,20):R.slice(23,28)).reverse()
 const pathA=arcPath(outer),pathB=arcPath(inner)
 g.cap([[...outer,...inner.slice().reverse()]],low,0x84695c,roof)
 const n=south?7:6
 const P=(t,v)=>point(pathA(t),pathB(t),v)
 for(let j=0;j<n;j++){
    const a=j/n,b=(j+1)/n
    const A=(i,y)=>xyz(P(a,i),y),B=(i,y)=>xyz(P(b,i),y)
    const Y=low+.108
    const cap=south?j===n-1:j===0
    g.quad(A(.082,Y),B(.082,Y),B(.96,Y),A(.96,Y),cap?0x788287:tint(0x9e6955,.971+.05*g.rand()),roof)
    g.quad(A(.631,Y+.011),B(.631,Y+.011),B(.907,Y+.011),A(.907,Y+.011),0x53636b,shade)
    if(cap){
       if(south){
          for(const v of [.021,.47,.964]){
             const [x,z]=P(a,v)
             slab(g,x,low+.023,z,.376,crown-low,.364,cream)
             slab(g,x,low+.126,z,.581,.277,.541,cold)
          }
          bridge(g,A(.02,crown-.448),A(.966,crown-.448),.343,.467,chalk)
       }
       const h=low+.822
       g.quad(A(.115,h),B(.115,h),B(.909,h),A(.909,h),0x526c77,shade)
       for(const k of [1,4]){
          const Q=(j,v)=>xyz(P(mix(a,b,j/6),v),h+.014)
          g.quad(Q(k,.111),Q(k+1,.111),Q(k+1,.91),Q(k,.91),0x394849,pane)
       }
       for(const v of [.115,.909]){
          g.quad(A(v,Y),B(v,Y),B(v,h),A(v,h),0x454d52,tin)
          bridge(g,A(v,h),B(v,h),.212,.176,chalk,stone)
       }
       for(let k=0;k<7;k++){
          const t=mix(a,b,k/6)
          bridge(g,xyz(P(t,.112),h),xyz(P(t,.913),h),.103,.13,silver,tin)
       }
       continue
    }
    for(const v of [.021,.47,.964]){
       bridge(g,A(v,crown),B(v,crown),v===.47?.257:.412,v===.47?.357:.641,white,stone)
       bridge(g,A(v,crown+.333),B(v,crown+.333),.432,.084,gray,tin)
       if(v>.1&&v<.79)continue
       const [x,z]=P(a,v)
       slab(g,x,low+.031,z,.373,crown-low,.36,cream)
       slab(g,x,low+.118,z,.596,.314,.598,cold)
    }
    bridge(g,A(.02,crown-.448),A(.966,crown-.448),.348,.469,chalk)
    bridge(g,A(.604,Y+.129),B(.604,Y+.129),.297,.246,gray,tin)
    for(let k=0;k<4;k++){
       const t=mix(a,b,k/4)
       bridge(g,xyz(P(t,.657),Y+.05),xyz(P(t,.911),Y+.05),.11,.096,cold,tin)
    }
    level(g,146,()=>{
       for(let k=0;k<3;k++){
          const u=(k+1)/4
          bridge(g,A(.102+u*.456,Y+.039),B(.102+u*.456,Y+.039),.048,.049,0xb68466,tin)
       }
       for(const v of [.077,.943]){
          bridge(g,A(v,Y+.966),B(v,Y+.966),.062,.073,lead,tin)
          bridge(g,A(v,Y+.611),B(v,Y+.611),.054,.051,lead,tin)
          bridge(g,A(v,Y+.201),A(v,Y+.972),.072,.056,lead,tin)
       }
    })
 }
 const A=south?outer[0]:outer.at(-1),B=south?inner[0]:inner.at(-1)
 rule(g,A,B,L=>{
    skin(g,0,low,0,L,tall-low+1.068,cream,wall)
    lip(g,0,tall+.946,.173,L,.187,.39,gray)
    g.facade(0,low+.676,south?-.121:.1,L*.871,2.328,1,5,cream,south?PI:0,
       {...concrete,glass:0x4e626d,trim:dark,ww:.594,wh:.659})
 })
}
function roofline(ctx,g){
 g.cap([[...R.slice(5,12),...R.slice(19,24)]],tall,0x968c7e,roof)
 for(const s of duo){
    g.frame(-17.276,s*16.575,-s*.511,()=>{
       slab(g,0,tall,0,6.491,.314,6.28,0x756d5f,stone)
       housing(g,0,tall+.311,0,5.972,5.81,1.702,0xc4b8a5,0x9b9284)
       slab(g,0,tall+2.019,0,5.238,.138,4.857,0x7f796b,tin)
       for(const j of duo){
          g.cyl(1.151*j,tall+2.158,0,.969,1.04,.299,silver,12,tin)
          g.cyl(1.151*j,tall+2.458,0,.872,.861,.05,0x424b4e,12,shade)
          row(7,.229,u=>top(g,u+1.151*j,tall+2.522,0,.081,1.486,cold,tin))
       }
    })
    duct(g,-21.915,tall+.097,s*11.334,-24.214,s*6.439,.833,.537,lead)
    duct(g,-24.214,tall+.097,s*6.439,-24.214,s*2.911,.843,.526,lead)
    housing(g,-24.17,tall+.051,s*2.467,2.611,2.191,1.182,0xbdb29f,0x9f968c)
    level(g,146,()=>{
      for(let i=0;i<5;i++){
         const a=.327+i*.171
         slab(g,7.866-33.441*cos(a),tall+.016,s*33.373*sin(a),1.18,.16,.869,0xc6baa7)
      }
    })
 }
 slab(g,-18.717,tall,-.223,4.633,.431,7.391,0x8a7e70,tin)
 top(g,-18.717,tall+.437,-.223,4.276,7.016,0x526d76,pane)
 row(7,1.051,z=>slab(g,-18.717,tall+.436,z-.223,4.385,.118,.106,0xbab7a9,tin))
 terrace(ctx,g,false)
 terrace(ctx,g,true)
}

function basin(ctx,g,x,z,r,h,kind,height){
 const {cluster,plant,clear}=ctx.garden
 clear(g,x,z,r*2,r*2,true,true)
 turn(g,x,0,z,[[.116,r-.129],[.19,r],[h-.124,r],[h-.089,r+.118],[h+.121,r+.171],
   [h+.136,r-.188],[h-.018,r-.188]],16,0xb8aa95,stone)
 g.cyl(x,h-.276,z,r-.205,r-.174,.259,0x88765c,16,stone)
 const [X,Z]=from(g,x,z)
 ctx.trees.push({x:X,z:Z,h:height,kind,a:g.a+g.rand()*TAU,variant:1,y:h-.021})
 cluster(g,['box','privet','ground'],x,z,r*1.167,r*1.241,round(r*3.855),.911,h-.015)
 for(let j=0;j<13;j++){
    const a=j*TAU/13,X=x+(r-.483)*cos(a),Z=z+(r-.483)*sin(a)
    plant(g,j%2?'ground':'meadow',X,Z,.824,h-.016,a)
    if(j%3===1)plant(g,'lilac',X+.116,Z,.728,h+.094,a)
 }
 level(g,146,()=>{
    for(let i=0;i<16;i++)g.frame(x,z,i*TAU/16,()=>{
       top(g,0,h+.143,r,.029,.354,0x8e857e,stone)
    })
 })
}
function pillar(g){
 level(g,184,()=>{
    g.cyl(0,.015,0,.311,.317,.159,gray,8,stone)
    turn(g,0,.381,0,[[-.269,0],[-.207,.189],[-.052,.277],[.08,.258],[.236,.159],[.275,0]],10,0xcac1ae,stone)
 })
}
function flagstones(ctx,g){
 const {pad,clear,stand,hedge,seat,display,border,bin,rock}=ctx.garden
 // An apron in the mouth of the crescent sweeps from the tree island
 // out to the footpath. On the flanks, two mature trees shade the doors.
 clear(g,12.89,0,58.124,46.52,true,true)
 pad(g,22.338,.791,42.528,36.916,0xbfae96,.102,paving,true,true)
 pad(g,6.029,.41,38.688,18.946,0xc8b59f,.115,paving)
 const X=6.397,Z=.496
 g.cyl(X,.042,Z,19.237,19.241,.063,0xc5b5a0,36,paving)
 for(let j=0;j<40;j++){
    const a=j*TAU/40,b=(j+1)*TAU/40
    const P=(r,t,y)=>[X+r*cos(t),y,Z+r*sin(t)]
    for(const [r,w,dye] of [[4.153,.626,0x927d6c],[4.74,.213,cream],[11.27,.361,0x938576],[11.82,.097,cream],[16.311,.371,0x8b7a68]]){
       g.quad(P(r,a,.119),P(r+w,a,.119),P(r+w,b,.119),P(r,b,.119),dye,stone)
    }
    if(j%2===1)level(g,184,()=>{
       g.quad(P(4.951,a,.123),P(16.131,a,.123),P(16.131,a+.006,.123),P(4.951,a+.011,.123),gray,stone)
    })
 }
 for(const s of duo){
    pad(g,24.915,s*21.918+1.128,20.132,11.532,0xbcb1a1,.097,paving)
    pad(g,32.347,s*20.727+1.631,11.427,12.471,0xb3a58c,.099,paving)
    top(g,30.273,.123,s*9.129,22.461,.198,0xcebea7,stone)
    top(g,31.443,.122,s*8.667,20.051,.181,0x897d70,stone)
    const z=15.079*s+.972
    basin(ctx,g,2.977,z,2.498,.526,'apple',6.681)
    basin(ctx,g,14.691,s*12.792+.847,2.208,.594,'apple',7.413)
    basin(ctx,g,29.772,s*12.131+.922,1.826,.249,'plane',15.398+s*.716)
    // Low rounded stones replace the movable lane cones in older photos.
    row(4,3.159,u=>ctx.modules.repeat('centre-post',pillar,g,22.112,.128,s*(u+7.664)+1.323))
    treeWell(ctx,g,8.573,z-.321*s,6.083,1.778,.192)
    hedge(g,8.411,z,5.609,.954,'box',.145)
    border(g,8.624,z-.791*s,6.744,1,1.113,.128)
    if(s>0)display(g,25.633,13.184,PI,.147)
    else bin(g,25.779,-12.055,.189,.128)
    seat(g,13.428,s*9.271+1.042,s<0?0:PI,.123)
    treeWell(ctx,g,-4.507,12.236*s+.71,4.729,2.587,.184)
    shadeTree(ctx,g,-4.849,12.236*s+.71,4.481,'apple',0,.882)
    drift(ctx,g,-4.127,s*12.177+.531,4.193,2.063,1.129,s<0?3:2)
    lantern(ctx,g,31.871,s*7.531+1.021,.119,.918)
    lantern(ctx,g,18.691,11.357*s+.34,.126)
    lantern(ctx,g,-4.146,s*9.452+.926,.117)
    // Two reduced wooden banks, aligned with the loop outside the doors.
    racks(ctx,g,36.214,s*14.737+1.11,17,Q,s>0,s)
    pad(g,41.542,s*21.207+1.071,4.353,12.116,0xb4a992,.046,paving,true,true)
    racks(ctx,g,41.633,s*21.207+1.071,12,Q,false,-s)
    racks(ctx,g,36.271,s*3.961+1.016,4,Q,false,s,.111)
 }
 basin(ctx,g,X,Z,3.061,.546,'scholar',8.018)
 for(const s of duo){
    const z=s*5.532+1.124
    slab(g,22.457,.136,z,1.221,.423,4.491,0xa89e8f,stone)
    g.frame(23.096,z,-Q,()=>{
       for(const u of duo)lip(g,u*1.52,.224,.042,.47,.182,.066,0xffd58b,globe)
       lamp(ctx,g,0,.386,.374,.441)
    })
    slab(g,22.457,.559,z,1.406,.176,4.636,cream,stone)
    top(g,22.457,.738,z,.997,4.224,0x615846,stone)
    ctx.garden.cluster(g,['hosta','white','apricot'],22.436,z,.773,3.695,12,.866,.744)
 }
 walk(ctx,g,[21.629,1.126],[42.792,1.113],5.016,0xcab9a2,.137)
 top(g,29.125,.143,.959,1.677,4.386,0xac9176,stone)
 level(g,146,()=>row(6,.282,u=>top(g,u+29.09,.151,1.003,.067,4.426,0xdcbf98,stone)))
 // A broad mix of tall evergreens and the smaller flowering trees below
 // the curve. Leave the surveyed open path around the west entrance.
 stand(g,[
   [-39.703,2.763,13.36,'plane'],[-35.816,-4.648,8.352,'apple'],
   [-38.111,-12.42,14.463,'ginkgo',1],[-33.642,-16.223,11.643,'cedar'],
   [-27.714,-29.126,13.427,'plane',1],[-18.318,-38.337,11.422,'ginkgo'],
   [-8.773,-44.437,12.841,'scholar',2],[.193,-46.578,8.647,'apple'],
   [13.391,-44.336,12.243,'cedar'],[17.635,-49.244,9.731,'ginkgo'],
   [27.644,-40.017,12.07,'plane',1],[33.681,-36.272,7.211,'apple'],
   [-38.148,12.883,13.25,'ginkgo'],[-34.119,18.521,11.513,'scholar'],
   [-23.237,32.171,10.418,'apple'],[-14.887,42.038,14.584,'cedar'],
   [-11.143,43.319,9.479,'scholar'],[-3.419,46.237,13.128,'plane',1],
   [15.549,45.388,14.179,'scholar'],[24.774,43.771,9.147,'apple'],
   [32.073,37.398,13.371,'ginkgo',2]])
 for(const [x,z,w,d,c] of [[-35.762,7.341,5.838,9.342,2],[-23.377,-33.033,9.577,6.783,1],
    [17.327,-45.078,12.328,7.641,3],[-29.954,29.543,7.467,6.286,2],
    [-13.63,43.343,9.331,5.31,1],[21.042,44.773,13.042,5.312,0]]){
    drift(ctx,g,x,z,w,d,1.661,c)
    rock(g,x+2.541,z-1.194,2.121,.065,c===2)
 }
}

export function studentCentre(ctx){
 const g=craft(ctx,418,'centre-418')
 edges(g,R,(L,i)=>{
    if(i===16||i===27){vestibule(ctx,g,L,i);return}
    const inner=i>16,core=i>=5&&i<11||i>=19&&i<23
    serviceWindow(ctx,g,L,i,core,inner)
    if(i===7||i===21)market(ctx,g,L,inner)
    else glazing(ctx,g,L,i,inner)
 })
 roofline(ctx,g)
 flagstones(ctx,g)
 g.emit()
}
