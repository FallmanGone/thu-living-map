// The former international students' residence is made up of three
// westward wings and several later, broader blocks at the east end.
// The fenestration and joinery are inferred from the building type.
import {
 BOTH,row,max,min,round,k,brickwork,bead,skin,post,slab,box,M,L,middle,socle,copingLip,
 ribbon,downlight,foyer,unit,steps,rails,alum,steel,glassBlue,title
} from './lifeKit.js'
export const height=11.853
const c=0xb88d6e,red=0x9b503a,umber=0x7e493d,warmBrick=0xb2664b,
 ochre=0xc18a65,cast=0xe3d2b5,stone=0xb9a795,slate=0x687277,
 frame=0x535152,glass=0x516b79,base=.341,pitch=(height-base)/3
function dorm(ctx,g,w,south=false,side=false){
 const n=max(1,round(w/(side?3.998:3.546))),W=w/n
 const ratio=south?.596:side?.412:.521,D=south?.274:.218
 const wall=side?warmBrick:south?ochre:c
 brickwork(g,w,base,height-base,3,n,wall,{glass,metal:frame,depth:D,ww:ratio,wh:.591,cover:.316})
 socle(g,w,.887,stone)
 for(let j=0;j<3;j++){
    const y=base+j*pitch,p=y+.75
    if(south){
       bead(g,0,y+.203,.029,w,.348,.147,red,k.brick)
       bead(g,0,p-.089,.107,w+.059,.131,.386,cast,k.stone)
       bead(g,0,y+3.415,.032,w,.209,.182,umber,k.brick)
    }else{
       bead(g,0,y+3.355,.027,w,.119,.151,red,k.brick)
    }
    row(n,W,(x,i)=>{
       const a=W*ratio
       if(!south&&w>5.16&&(j*2+i)%5===1)unit(ctx,g,x+W*.418,p-.138,.046,.847)
       middle(g,()=>{
          if(!south)bead(g,x,p-.052,.016,a+.199,.133,.342,cast)
          if(south)bead(g,x,p+2.193,-.047,a+.301,.185,.572,cast)
          else skin(g,x,p+2.246,.037,a+.234,.219,0xac6549,k.brick)
       })
       M(g,()=>{
          for(const t of BOTH){
             const U=x+t*(a*.5+.091)
             if(south)post(g,U,p+.042,.037,.151,2.121,.152,red,k.brick)
             skin(g,x+t*a*.184,p+.078,-D+.058,.044,2.114,0xb0b4af,k.metal)
          }
          skin(g,x,p+1.604,-D+.046,a,.061,0xb6b3a7,k.metal)
       })
       L(g,()=>{
          if(south&&(i+j)%3===1){
             bead(g,x,p+2.101,.312,a+.258,.086,.612,0x996e51,k.metal)
             for(const t of BOTH)g.beam([x+t*a*.41,p+2.139,.608],[x+t*a*.41,p+2.605,-.017],.024,steel,4,k.metal)
          }
       })
    })
 }
 for(const s of BOTH)post(g,s*(w*.5-.221),.837,.029,.424,height-.79,.209,red,k.brick)
 if(n>4){
    const x=w*.5-.377
    middle(g,()=>g.cyl(x,.169,.267,.082,.082,height-.128,0x8c7b69,7,k.metal))
    M(g,()=>row(5,2.248,v=>bead(g,x,6.033+v,.231,.194,.075,.233,steel,k.metal)))
 }
}
function workshop(g,w,n){
 const ratio=.759
 brickwork(g,w,.115,height-.115,3,n,c,{c:0xbca58b,kind:k.wall,ww:ratio,wh:.674,
   glass:0x51686f,metal:0x686564,horizontal:true,pillar:.127,fillet:true,style:'ribbon',depth:.233})
 for(const y of [3.624,7.587,11.547]){
    bead(g,0,y,.021,w,.192,.431,0xe3d9bf)
    M(g,()=>skin(g,0,y-.049,.144,w,.044,0x706156,k.metal))
 }
 row(n-1,w/n,(u,i)=>{
   if(i%3===2)post(g,u,.112,.111,.334,height-.088,.313,0xa95f49,k.brick)
   else M(g,()=>skin(g,u,.142,.145,.097,height-.139,0xd0bda3,k.stone))
 })
 socle(g,w,.627,0x988779,0,0,.133)
}
function blind(g,w){
 skin(g,0,.009,0,w,height,warmBrick,k.brick)
 for(const y of [3.727,7.568,11.348]){
    bead(g,0,y,.012,w,.148,.226,cast)
    if(w>3.24&&y<10){
       const W=min(1.74,w*.31)
       skin(g,0,y-1.553,.054,W,.747,0x656563,k.metal)
       M(g,()=>row(5,.123,u=>bead(g,0,y-1.19+u,.069,W+.053,.057,.122,0xa6917e,k.metal)))
    }
 }
 socle(g,w,.852,stone)
}
function doorBay(ctx,g,w,deep=false){
 const B=deep?1.531:1.122
 ribbon(g,0,.291,-.777,w,height-.278,3,{casework:frame,glass,rows:3,division:.741})
 for(const s of BOTH){
    const X=s*(w*.5-.243)
    post(g,X,.172,-.178,.483,height-.139,1.281,warmBrick,k.brick)
    post(g,X,.098,.439,.49,.776,.19,stone)
 }
 for(const y of [3.589,7.428,11.484])bead(g,0,y,-.343,w-.887,.441,.928,stone)
 const W=w-1.046
 foyer(ctx,g,0,.447,.061,W,2.908,2,frame,glass,0)
 steps(g,0,-.634,w+.109,.448,2,.371,B+.766,.144,0xafa797)
 box(g,0,3.189,B*.41,w+.351,.218,B+.717,cast,k.stone)
 bead(g,0,3.267,B*.91+.368,w+.418,.187,.133,0x776d64,k.metal)
 downlight(ctx,g,0,3.157,.664,.411,.143)
 M(g,()=>{
    post(g,0,4.037,-.413,.097,7.412,.786,0x6c796e,k.metal)
    for(const s of BOTH)g.beam([s*W*.41,3.386,B+.056],[s*W*.41,3.954,-.082],.037,alum,5,k.metal)
 })
}
function divided(ctx,g,w,p=.5,modern=false,deep=false){
 const W=modern?5.224:4.779,x=w*(p-.5)
 for(const s of BOTH){
    const width=(w-W)*.5-x*s
    g.frame(x+s*(W+width)*.5,0,0,()=>{
       if(modern)workshop(g,width,max(2,round(width/3.732)))
       else dorm(ctx,g,width,!deep)
    })
 }
 g.frame(x,0,0,()=>doorBay(ctx,g,W,deep))
}
function main(ctx,g,w){
 const W=6.613,d=(w-W)*.5
 for(const s of BOTH){
    g.frame(s*(W+d)*.5,0,0,()=>dorm(ctx,g,d,false,true))
    const x=s*(W*.5-.422)
    post(g,x,.118,.065,.942,height-.106,1.233,0xb36044,k.brick)
    slab(g,x,.114,.081,1.016,.941,1.308,cast)
    post(g,x,.335,2.618,.368,3.186,.393,warmBrick,k.brick)
    slab(g,x,.35,2.644,.615,.428,.631,stone)
    downlight(ctx,g,s*1.981,3.543,1.787,.493)
 }
 ribbon(g,0,.471,-.819,W,height-.461,5,{casework:frame,glass,rows:3,division:.724})
 row(3,1.411,u=>post(g,u,4.027,-.298,.154,height-4.011,1.057,0xb08d71))
 for(const y of [4.727,7.744,11.376]){
    bead(g,0,y,-.419,W-.999,.467,1.043,0x827968,k.metal)
    M(g,()=>bead(g,0,y+.043,.116,W-.822,.089,.194,0xc6b79e))
 }
 foyer(ctx,g,0,.687,.244,5.61,2.847,4,frame,glass,0x673b47)
 steps(g,0,-.464,w-.466,.693,3,.342,3.499,.139,stone)
 box(g,0,3.464,1.236,W+1.817,.291,3.701,cast,k.stone)
 slab(g,0,3.716,1.172,W+.437,.43,3.292,0x757370,k.metal)
 slab(g,0,3.569,2.988,W+1.237,.937,.356,warmBrick,k.brick)
 bead(g,0,4.42,2.976,W+1.474,.16,.493,cast)
 title(g,'生物技术馆',0,4.046,3.236,4.103,.722,0xf0d8a4)
 for(const s of BOTH){
    const x=s*(w*.5-.544)
    rails(g,x,.706,3.051,x,.149,4.411,2,steel,.903,.043,2)
    rails(g,x,.706,3.051,x,.706,.367,2,steel,.903,.043,2)
 }
}
function corridor(g,w,east){
 // Only three metres wide in plan. The original corridor crosses
 // between two open courts, with opaque aprons below the glazing.
 ribbon(g,0,.417,-.132,w,height-.387,6,{glass:glassBlue,casework:slate,division:.765,rows:3})
 for(let j=0;j<3;j++){
    const y=j*pitch
    bead(g,0,y,.022,w,1.227,.312,east?0xb7a58d:0xb88263,east?k.stone:k.brick)
    bead(g,0,y+1.216,.057,w+.021,.079,.416,cast)
    bead(g,0,y+3.567,.048,w,.337,.214,warmBrick,k.brick)
 }
 row(4,w/4,u=>post(g,u,.023,.107,.181,height-.021,.191,warmBrick,k.brick))
}
export function edge(ctx,g,w,i){
 if(i===15)main(ctx,g,w)
 else if(i===3||i===11||i===21)divided(ctx,g,w)
 else if(i===4||i===29)divided(ctx,g,w,.5,false,true)
 else if(i===17)divided(ctx,g,w,.631,true,true)
 else if(i===18||i===19||i===16)workshop(g,w,round(w/3.775))
 else if(i===20||i===28)corridor(g,w,i===20)
 else if(i===8||i===14||i===24)blind(g,w)
 else if(i===22||i===26||i===10){
    const end=4.372
    for(const s of BOTH)g.frame((w-end)*.5*s,0,0,()=>blind(g,end))
    dorm(ctx,g,w-end*2,false,true)
 }else dorm(ctx,g,w,[1,13,27].includes(i),[0,2,6,12].includes(i))
 copingLip(g,w,height,.463,i===17||i===19?stone:cast,.037)
 if([1,3,11,13,21,27].includes(i)){
    middle(g,()=>bead(g,0,height-.412,.119,w,.224,.341,0xaa5941,k.brick))
 }
}
