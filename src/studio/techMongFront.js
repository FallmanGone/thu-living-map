// At the two south faces the deep limestone grid sits in front of eight
// narrow storeys and stops at the soffit over the double-height entrance.
import {
 k,PI,Q,BOTH,row,list,ring,M,L,N,middle,tint,vary,level,area,slab,post,bead,
 box,skin,top,door,ribbon,foyer,socle,bays,steps,downlight,title,segment,
 rails,plaque,seams,signpost,kerbstones
} from './techKit.js'
const shell=0xe6d6be,pearl=0xecdcc5,sand=0xcab99f,umbra=0x917d66,red=0xb75b3f,
 glass=0x4d6e7d,frame=0x484646,deep=0x443936,patina=0x776957
function panel(g,u,y,z,w,h,c){
 skin(g,u,y,z,w,h,c,k.metal)
}
// A red mullion is set behind every third white bay. It runs without a
// horizontal break behind the projecting grid and bisects two casements.
function grid(ctx,g,w,b,H){
 const width=w-1.259,n=19,p=width/n,span=H-b,h=span/8
 const side=width*.5
 bays(g,width,b,span,8,n,{ww:.868,wh:.849,c:shell,metal:frame,glass,
    style:'curtain',depth:.954,seam:0,pillar:.054,grain:.052,head:true,fillet:false})
 for(const s of BOTH){
   const x=s*(w/2-.364)
   post(g,x,b,-.871,.796,span,1.927,shell,k.stone)
   seams(g,x,b,.089,.771,span,shell,{step:1.167,vertical:false})
 }
 row(n,p,(x,i)=>{
    const split=i%3===1
    const d=p*.825
    const accent=split?.787:.102
    const l=split?0:p*.146
    bead(g,x+l,b+.154,split?-.599:-.786,accent,span-.314,split?.635:.243,split?red:frame,split?k.brick:k.metal)
    M(g,()=>{
       for(const s of BOTH){
          const u=x+s*p*.422
          panel(g,u,b+.203,-.832,.103,span-.427,patina)
       }
       row(8,h,(v,j)=>{
          const y=b+span*.5+v-h*.5
          // Sill of the recessed dark sash. The line of baked clay on
          // the outside is broken by the cream stone uprights.
          skin(g,x,y+.297,-.061,d+.161,.148,red,k.brick)
          top(g,x,y+.445,-.496,d+.157,.865,0xceb89f,k.stone)
          panel(g,x,y+h*.711,-.735,d,.081,deep)
          panel(g,x,y+h-.487,-.789,d,.079,frame)
          const x0=x+(split?1.015:p*.277)
          if(!split)panel(g,x0+.519,y+.528,-.842,.079,h-.932,frame)
          if(g.rand()>.072)return
          L(g,()=>{
            // Recessed side-hung light, visible behind the white depth.
            const a=x0-.407,c=x0+.423,Y=y+.641
            const A=[a,Y,-.389],B=[c,Y,-.389],C=[c,y+h*.684,-.828],D=[a,y+h*.684,-.828]
            g.quad(A,B,C,D,0x688586,k.dark)
            segment(g,A,B,.053,frame,k.metal)
            segment(g,B,C,.044,patina,k.metal)
            segment(g,A,D,.044,patina,k.metal)
          })
       })
    })
 })
 middle(g,()=>{
   row(8,h,v=>{
      const y=b+span*.5+v-h*.5
      skin(g,0,y+.029,.078,width,.049,0xbcac95,k.stone)
      skin(g,0,y+.242,.086,width,.037,0xf2e1c5,k.stone)
   })
   row(n-1,p,u=>{
      const stops=Math.round(span/1.251)
      L(g,()=>row(stops-1,span/stops,v=>skin(g,u,(b+H)*.5+v,.092,.462,.023,0xbfad94,k.stone)))
   })
 })
 bead(g,0,b-.144,-.469,w+.04,.339,1.138,sand,k.stone)
 bead(g,0,H-.219,-.309,w+.284,.251,.896,pearl,k.stone)
 M(g,()=>row(n-1,p,u=>skin(g,u,H-.204,.154,.038,.215,umbra,k.stone)))
}
const turn=1.122,radius=8.296,origin=-7.259
function vestibule(ctx,g,inside,b){
 const walls=list(17,i=>{
    const a=-turn+turn*i/8
    return [radius*Math.sin(a),origin+radius*Math.cos(a)]
 })
 const frame0=0x634336,alloy=0x364451,shadow=0x344855
 const y=.458,h=b-.186
 // Small projecting half-cylinder in front of a recessed colonnade.
 ring(g,walls,(w,i)=>{
   if(i>=6&&i<=9){
      g.facade(0,5.047,-.031,w+.109,h-5.036,1,1,alloy,0,{kind:'metal',style:'curtain',ww:1,wh:1,glass:0x648593,trim:alloy})
   }else{
      g.facade(0,y,-.052,w+.086,h-y,2,1,alloy,0,{kind:'metal',style:'curtain',ww:1,wh:1,glass:vary(g,0x527785,.081),trim:alloy})
      skin(g,0,5.082,.011,w+.083,.229,alloy,k.metal)
      bead(g,0,.127,-.137,w+.093,y,.342,patina,k.stone)
   }
   post(g,-w*.5,i>=6&&i<=10?5.018:y,-.082,.074,i>=6&&i<=10?h-5.012:h-y,.217,alloy,k.metal)
   bead(g,0,h-.115,-.027,w+.075,.162,.205,alloy,k.metal)
   M(g,()=>skin(g,0,6.731,.081,w+.063,.073,0x7f9095,k.metal))
 },false)
 g.cap([walls],h-.039,0x7f928e,k.metal)
 const W=5.194,z=1.87
 steps(g,0,.457,7.417,y,2,.376,1.769,.147,0xbab29e)
 foyer(ctx,g,0,y,z,W,5.006-y,4,alloy,shadow,0x905744)
 for(const s of BOTH){
   const x=s*(W*.5+.123)
   post(g,x,y,1.173,.347,4.771,1.654,frame0,k.metal)
   M(g,()=>{
     row(3,1.269,u=>skin(g,x,2.727+u,2.014,.341,.029,deep,k.metal))
     post(g,s*2.377,y,1.18,.077,4.464,.097,alloy,k.metal)
   })
 }
 box(g,0,4.968,1.364,W+.596,.298,1.344,frame0,k.metal)
 if(inside){
    // Gold lettering on six little metal braces, above the rust surround.
    const n=6,p=.908
    M(g,()=>row(n,p,x=>{
       for(const s of BOTH)segment(g,[x+s*.197,5.244,1.967],[x,5.801,1.933],.041,0x837466,k.metal)
       segment(g,[x,5.236,1.337],[x,5.833,1.943],.047,0x827359,k.metal)
    }))
    title(g,'航天航空学院',0,5.826,2.103,5.596,1.016,0xffd489,false,0x70452f)
 }else{
    // The south block has several tenants. Only the small plaque is
    // retained near this door, without inventing a large college title.
    slab(g,3.314,1.331,.357,.828,.489,.158,0xc0965d,k.metal)
    M(g,()=>skin(g,3.313,1.624,.451,.604,.024,0x5a3f2a,k.metal))
 }
 M(g,()=>{
    row(4,1.165,u=>skin(g,u,2.689,1.181,1.132,.093,alloy,k.metal))
    row(5,1.067,u=>top(g,u,y+.017,2.127,.049,1.267,0x998b7b,k.stone))
    top(g,0,y+.023,1.799,4.546,.822,0x775045,k.pave)
 })
}
function porch(ctx,g,w,b,inside){
 const span=w-1.863,h=b-.147
 const n=9,p=span/n
 const s=span*.5,center=-s+1.556*p
 // Recess the whole lobby face several metres. The end panel runs flush
 // down to the pavement along the western side only.
 box(g,0,h-.129,-2.241,w,.178,4.517,0xb0a08b,k.stone)
 ribbon(g,0,.342,-4.036,w,h-.339,29,{rows:2,division:.647,glass:0x446673,casework:0x505755,style:'curtain',opening:0})
 bead(g,0,.109,-4.023,w,.427,.478,0xa0907a,k.stone)
 bead(g,0,4.348,-3.886,w,.674,.493,0x746756,k.metal)
 row(n+1,p,(x,i)=>{
    if(i===1||i===2)return
    const px=i===0||i===n?1.011:.734
    post(g,x,.012,-1.073,px,h,1.576,shell,k.stone)
    socle(g,px+.082,.473,0x9e8d78,x,0,-.401)
    M(g,()=>row(7,1.106,v=>skin(g,x,h*.5+v,-.263,px,.032,0xbbac96,k.stone)))
 })
 post(g,-w*.5+.471,.01,-2.031,1.013,b+.151,4.378,shell,k.stone)
 // A second, quieter opening at the end nearest the link.
 g.frame(s-1.481*p,-3.887,0,()=>{
   foyer(ctx,g,0,.181,1.024,5.881,3.881,4,frame,0x4a686d,patina)
   box(g,0,4.106,1.472,7.464,.174,2.886,0x686567,k.metal)
   downlight(ctx,g,0,4.118,1.737,.367,.126)
 })
 row(n,p,(u,j)=>{
    M(g,()=>bead(g,u,h-.144,-1.873,.064,.074,3.847,0x887d6b,k.metal))
    if(j>2)downlight(ctx,g,u,h-.145,-1.097,.294,.115)
 })
 g.frame(center,0,0,()=>vestibule(ctx,g,inside,b))
}
export function mongSouth(ctx,g,w,b,H,inside){
 grid(ctx,g,w,b,H)
 porch(ctx,g,w,b,inside)
}
