// Warm brick piers frame a second, recessed layer of window mullions,
// polished terra-cotta panels and limestone. The first storey has a
// separate open brick screen. The pattern changes across each floor.
import {
 k,BOTH,skin,top,bead,post,box,slab,row,round,max,min,vary,tint,abs,middle,M,ribbon,foyer,
 steps,copingLip,door,downlight,title,grille,steel,alum,ash
} from './lifeKit.js'

export const faceBrick=0xbe7051,redTile=0xc5805c,returnBrick=0x95503e,slateBlue=0x57778a,
 ivory=0xebe1cd,black=0x3a4047,H=16.738,ledge=0xb4ab9f
const pitch=4.145,base=.158,lintel=.721,deep=.394
function screen(g){
 grille(g,0,0,.024,3.479,3.074,10,9,0xc77b58)
}
function ceramic(g,x,y,w,h,z=-.159){
 // The inset panels lean into the wall. A small wedge of light remains
 // along the sill next to the short end of each face.
 const r=w*.5,hue=vary(g,redTile,.068)
 const pair=(s,b,u=0)=>[x+r*s,y+b,z-s*.077+u]
 g.quad(pair(-1,0),pair(1,0),pair(1,h),pair(-1,h),hue,k.brick)
 for(const t of BOTH){
    g.quad(pair(t,0),pair(t,h),[x+t*r,y+h,-deep],[x+t*r,y,-deep],returnBrick,k.brick)
 }
 M(g,()=>{
    const cells=max(2,round(w/.365))
    row(cells-1,2/cells,u=>g.quad(pair(u-.007,.025,.011),pair(u+.007,.025,.011),
        pair(u+.007,h-.023,.011),pair(u-.007,h-.023,.011),tint(hue,.825),k.brick))
    row(4,h/5,u=>g.quad(pair(-1,h*.5+u,.017),pair(1,h*.5+u,.017),
       pair(1,h*.5+u+.017,.017),pair(-1,h*.5+u+.017,.017),tint(hue,.73),k.brick))
 })
}
function window(g,x,y,w,h,ground,off=.133){
 const d=ground?.434:.871,Y=y+d,Z=-deep+.032
 ribbon(g,x,Y,Z,w,h-d,1,{glass:slateBlue,casework:black,division:ground?.829:.721,opening:.23})
 bead(g,x,y,-deep+.142,w,d,.334,ivory)
 middle(g,()=>{
    for(const s of BOTH)post(g,x+s*(w-.064)*.5,Y,-deep+.101,.076,h-d,.149,black,k.metal)
    bead(g,x,Y-.018,-deep+.193,w+.029,.089,.419,0xbeb6ac,k.stone)
 })
 M(g,()=>{
    skin(g,x+w*off,Y+.039,Z+.075,.052,(h-d)*(ground?.812:.708),black,k.metal)
    skin(g,x,Y-.051,Z+.351,w-.081,.023,0x8d8174,k.stone)
 })
}
function infill(ctx,g,w,j,i,screened){
 const y=base+j*pitch,h=pitch-lintel,ground=!j
 const pair=(X,W)=>window(g,X,y,W,h,ground,i%2?.15:-.158)
 if(ground&&screened){
    const s=min(1.079,(w-1.658)/3.51),W=s*3.479,A=(w-W)*.5
    for(const sign of BOTH)pair(sign*(w-A)*.5,A+.016)
    bead(g,0,y,-.114,W,.371,.458,ivory)
    ctx.stock.put('bio-clay-screen',screen,g,0,y+.321,.044,0,s)
    if(s<.983)bead(g,0,y+h-.273,-.131,W,.278,.418,faceBrick,k.brick)
 }else{
    const extra=!ground&&j>=2&&i%3!==1
    if(extra){
       const side=(j+i)%2===1?-1:1,W=w*.303,K=w*.077,D=(w-W-K)/3
       let u=-w*.5
       for(let index=0;index<5;index++){
          const a=index===1?K:index===3?W:D
          if(index===3)ceramic(g,side*(u+a*.5),y,a+.016,h)
          else if(index===1)post(g,side*(u+a*.5),y,-.223,a,h,.348,faceBrick,k.brick)
          else pair(side*(u+a*.5),a+.014)
          u+=a
       }
    }else{
       const W=min(w*.53,3.821),D=(w-W)*.5
       ceramic(g,0,y,W+.019,h)
       for(const s of BOTH)pair(s*(w-D)*.5,D+.014)
    }
 }
}
function lobby(ctx,g,w){
 const W=w-.637,X=(W-.499)*.5,C=W-.937,h=6.965
 const y=.531
 // Glazing continues behind the projecting double-height brick gate.
 ribbon(g,0,.208,-.879,w,7.646,5,{glass:0x476573,casework:black,division:.823,rows:2,opening:0})
 for(const s of BOTH){
    const x=s*X
    post(g,x,.16,-.172,.535,h-.118,1.215,faceBrick,k.brick)
    slab(g,x,.139,-.162,.583,.987,1.292,ivory)
    post(g,s*(w*.5-.092),.121,-.601,.199,7.917,.635,black,k.metal)
    M(g,()=>post(g,s*(W*.5-.051),1.119,.426,.074,5.74,.115,0xcd8a5f,k.brick))
 }
 box(g,0,h-1.159,-.127,W,1.251,1.128,faceBrick,k.brick)
 slab(g,0,h+.069,-.127,W+.057,.123,1.161,0xd78b64,k.brick)
 const nameW=W*.594
 slab(g,0,6.031,.502,nameW,.737,.168,ivory)
 for(const s of BOTH)bead(g,0,6.374+s*.386,.528,nameW+.144,.074,.137,0xb89b80)
 title(g,'生物医学馆',0,6.384,.618,nameW*.901,.558,0x383439)
 foyer(ctx,g,0,y,-.046,C-.009,2.988,4,black,slateBlue,0)
 // Four tapered brackets stand out from the blue glass canopy.
 top(g,0,3.792,.572,C+.508,2.567,0x63828d,k.glass)
 bead(g,0,3.618,1.86,C+.589,.188,.169,0x646d73,k.metal)
 row(5,(C+.41)/4,u=>{
    g.quad([u,3.336,-.276],[u,3.661,1.888],[u,3.79,1.888],[u,3.79,-.276],steel,k.metal)
    slab(g,u,3.771,.617,.081,.094,2.554,black,k.metal)
    M(g,()=>g.beam([u,3.847,1.396],[u,4.983,-.223],.026,alum,5,k.metal))
 })
 for(const s of BOTH)downlight(ctx,g,s*1.436,3.668,.784,.448,.165)
 steps(g,0,-.766,w+1.534,y,3,.448,3.549,.137,0xc4b9aa)
 for(const s of BOTH){
    for(const [x,z,l,H] of [[w*.5+.694,1.791,2.803,.884],[w*.5+1.739,3.492,2.307,.67]]){
       slab(g,s*x,.037,z,.827,H,l,faceBrick,k.brick)
       slab(g,s*x,H+.023,z,.911,.136,l+.083,ivory)
       M(g,()=>skin(g,s*x,H-.069,z+l*.5+.019,.821,.069,returnBrick,k.brick))
    }
 }
}
// The end walls use tightly spaced full-height brick piers. The stone
// spandrels sit a little behind the piers, as on the glass return.
export function flutes(g,w,n){
 const d=w/n
 ribbon(g,0,.153,-deep,w,H-.15,n,{glass:slateBlue,casework:black,rows:4,division:.682,opening:0})
 row(n,d,(u,i)=>{
    const W=d*.526
    for(let j=0;j<4;j++){
       const Y=base+j*pitch
       bead(g,u,Y-.088,-.117,W,1.339,.261,ivory)
       if(j%3)skin(g,u,Y+1.209,.037,W,.073,0xa09084,k.metal)
    }
 })
 row(n+1,d,(u,i)=>{
    const W=i===0||i===n?d*.235:d*.479,X=u+(i===0?.5:i===n?-.5:0)*W
    post(g,X,0,-.138,W,H,.715,faceBrick,k.brick)
    bead(g,X,.009,-.106,W+.027,1.132,.722,0xbeb5a8)
 })
}
export function glassLink(g,w,entry=false){
 const glass={casework:black,glass:0x4d7586,rows:3,division:.688,opening:0}
 const n=max(3,round(w/1.266))
 ribbon(g,0,4.128,-.129,w,H-4.116,n,glass)
 for(let i=0;i<3;i++)bead(g,0,4.199+i*pitch,-.047,w,.623,.136,0x65838b,k.dark)
 ribbon(g,0,.17,-.448,w,4.034,n,{casework:black,glass:0x3b5766,opening:0})
 row(n+1,w/n,(u,i)=>{
    const W=i===0||i===n?.146:.267
    post(g,u,4.123,-.012,.091,H-4.113,.291,black,k.metal)
    if(!entry||abs(u)>1.468)post(g,u,.061,-.081,W,4.116,.693,faceBrick,k.brick)
 })
 if(entry)door(g,0,.244,-.293,2.678,2.914,{trim:black,glass:slateBlue,sash:0x5a373a,light:true})
 M(g,()=>row(3,pitch,u=>bead(g,0,9.071+u,-.077,w,.078,.178,black,k.metal)))
}
export function brickFace(ctx,g,w,n,{bay=-1,screened=false,service=-1}={}){
 const p=w/n,W=p*.816
 row(n+1,p,(u,i)=>{
    const edge=i===0||i===n,P=(p-W)*(edge?.5:1),X=u+(i===0?.5:i===n?-.5:0)*P
    post(g,X,.109,-.196,P,H-.083,.473,vary(g,faceBrick,.031),k.brick)
    slab(g,X,0,-.119,P+.029,1.157,.369,0xcac2b7)
    M(g,()=>{
       for(const y of [4.178,8.198,12.468])
          skin(g,X,y,.061,P,.053,0xb56449,k.brick)
       if(!edge)skin(g,X,.011,.088,.021,1.096,0x978e7f)
    })
 })
 row(n,p,(x,i)=>g.frame(x,0,0,()=>{
    const start=i===bay?2:0
    if(start)lobby(ctx,g,W)
    for(let j=start;j<4;j++){
       if(j===0&&i===service){
          ribbon(g,0,.012,-.407,W,3.711,4,{glass:slateBlue,casework:black})
          door(g,0,.292,-.069,3.076,2.975,{trim:black,glass:slateBlue,sash:0,light:true})
          steps(g,0,-.077,4.299,.302,1,.382,1.373,.149,ash)
          slab(g,0,3.21,.817,4.673,.154,2.072,alum,k.metal)
          downlight(ctx,g,0,3.207,1.26,.322)
       }else infill(ctx,g,W,j,i,screened)
       const y=base+(j+1)*pitch-lintel
       bead(g,0,y,-.186,W+.028,lintel,.418,vary(g,faceBrick,.032),k.brick)
       middle(g,()=>top(g,0,y-.012,-.188,W+.017,.421,returnBrick,k.brick))
       M(g,()=>{
          skin(g,0,y+.14,.035,W,.026,0xd48f6d,k.brick)
          skin(g,0,y+.428,.036,W,.033,0xab634b,k.brick)
       })
    }
    if(i===bay){
       box(g,0,base+pitch*2-lintel,-.253,W+.011,lintel,.641,ivory)
       M(g,()=>row(8,W/9,u=>skin(g,u,base+pitch*2-lintel+.012,.081,.017,lintel-.037,0xaa998b)))
    }
 }))
}
export function whiteCap(g,w){
 copingLip(g,w,H,.748,ivory)
 M(g,()=>{
   const n=max(1,round(w/1.388))
   row(n-1,w/n,u=>skin(g,u,H+.031,.129,.022,.621,0xaea591))
 })
}
