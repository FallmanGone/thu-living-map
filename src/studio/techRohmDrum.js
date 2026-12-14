// Ten storeys of curved glass above the covered entry. The two round
// piers stand ahead of the wall. There is daylight under the swept soffit.
import {
 k,BOTH,PI,Q,TAU,M,L,N,middle,row,list,ring,area,post,slab,box,bead,top,
 skin,turn,orb,cos,sin,segment,ribbon,roof,door,foyer,downlight,steps,
 lamp,tint,vary,rails,parapet,deck
} from './techKit.js'
const X=16.446,Z=16.811,R=17.646,base=5.614,threshold=1.087
const frame=0x4b555c,boxwork=0x697782,glass=0x699098,shadow=0x415560,
      chalk=0xddd2c1,silver=0xb7b9af,concrete=0xbfb9ac,slate=0x56606a
const ray=(r,a)=>[X+r*sin(a),Z+r*cos(a)]
const circ=(n,r)=>list(n,i=>ray(r,i*TAU/n))
function skinCell(g,w,i,H,back){
 const dy=(H-base)/10,mid=(base+H)*.5
 const filled=i===4||i===13
 // All the outward-facing daylight panes have a common frame rhythm.
 // The slight difference between vertical strips catches the turn even
 // if the sky is overcast or the lights inside are off.
 g.facade(0,base,-.046,w+.04,H-base,10,1,frame,0,{kind:'metal',
    trim:frame,ww:1,wh:1,glass:vary(g,back?0x53788a:glass,.086),style:'curtain'})
 skin(g,-w*.5,base,.032,.089,H-base,frame,k.metal)
 skin(g,0,base-.053,.028,w+.026,1.038,shadow,k.dark)
 row(10,dy,(v,j)=>{
    const y=v+mid-dy*.5
    skin(g,0,y+.104,.028,w+.039,.442,boxwork,k.metal)
    skin(g,0,y+.551,.038,w+.032,.087,0x9a9b90,k.metal)
    M(g,()=>{
      skin(g,0,y+.69,.043,w+.023,.061,frame,k.metal)
      skin(g,0,y+dy-.073,.027,w+.024,.073,frame,k.metal)
      if(!back){
        if(j===0||j===1||(j===4&&i>12)){
           row(4,w*.197,u=>skin(g,u,y+1.074,.017,.059,dy-1.281,j>0?0x9ca6a1:0x7c918e,k.metal))
        }
        if(filled)skin(g,0,y+.898,.031,.384,dy-1.202,0x93a6a7,k.metal)
        // The low metal guard is visible through some of the panes.
        if(j>1)L(g,()=>{
           skin(g,0,y+1.167,.059,w,.045,0x949d9c,k.metal)
           row(4,w*.25,u=>skin(g,u,y+.713,.066,.026,.493,0x9aa3a2,k.metal))
        })
      }
    })
 })
 middle(g,()=>post(g,-w*.5,base,.026,.084,H-base,.159,frame,k.metal))
 M(g,()=>skin(g,-w*.5-.027,base,.112,.031,H-base,0xb7b4a7,k.metal))
}
function curtain(ctx,g,H,back=false){
 const m=back?16:18,r=back?15.379:R,pad=back?.136:.069
 const u=back?PI:0,a=u-pad,da=(Q+2*pad)/m
 const pts=list(m+1,i=>ray(r,a+i*da))
 // The inner wall receives the shallower glass strip above the rear entrance.
 ring(g,pts,(w,i)=>{
    skinCell(g,w,i,H,back)
    if(back)g.facade(0,.041,-.063,w+.016,base,1,1,shadow,0,{kind:'metal',style:'curtain',glass:0x486573,ww:1,wh:1,trim:slate})
    bead(g,0,H-.314,-.016,w+.09,.327,.246,boxwork,k.metal)
    if(!back){
       // Front edge of the porch, flashed in dark grey and warm brass.
       bead(g,0,base-.171,-.317,w+.141,.217,.761,0x3f4d54,k.metal)
       middle(g,()=>skin(g,0,base+.887,.046,w+.024,.087,0xb39572,k.metal))
       if(i%2===1)downlight(ctx,g,0,base-.222,-1.473,.244,.123)
    }
 },false)
 // Curved coping rises above the top floor in a slim band of open sky.
 const point=(i,depth,y)=>{const [x,z]=ray(r+depth,a+i*da);return [x,y,z]}
 for(let j=0;j<m;j++){
    const f=(t,h)=>point(j+t,.024,H+h)
    const t=(u,y)=>point(j+u,-.201,H+y)
    const y=1.267
    g.quad(f(0,y),f(1,y),f(1,y+.117),f(0,y+.117),boxwork,k.metal)
    g.quad(f(0,y+.117),f(1,y+.117),t(1,y+.117),t(0,y+.117),silver,k.metal)
    segment(g,f(0,-.207),f(0,y+.046),.091,slate,k.metal)
    M(g,()=>segment(g,t(0,.539),t(1,.539),.049,silver,k.metal))
 }
}
function portico(ctx,g){
 const n=16,r=12.983
 const pts=list(n+1,i=>ray(r,-.082+(Q+.164)*i/n))
 ring(g,pts,(w,i)=>{
    if(i<5||i>10){
      ribbon(g,0,threshold,-.058,w+.072,4.318,1,{glass:shadow,casework:frame,style:'curtain',opening:0,division:.677})
      post(g,-w*.5,threshold,.016,.116,4.527,.194,frame,k.metal)
    }
    if(i<4||i>11)bead(g,0,.041,-.031,w+.321,threshold,.192,concrete)
 },false)
 const atrium=list(13,i=>ray(R-.02,-.04+(Q+.08)*i/12))
 g.cap([[[X,Z],...atrium]],base-.179,0x53626a,k.metal)
 // The stone platform follows the sweep of the facade, with the
 // straight landing open in the middle of the fan.
 g.cap([[[X,Z],...atrium]],threshold+.009,0xc4bcaf,k.stone)
 ring(g,atrium,(w,i)=>{
    if(i<3||i>=9)bead(g,0,.014,-.036,w+.081,threshold,.293,concrete)
    M(g,()=>top(g,0,threshold+.029,-.046,w+.109,.223,0xd8cbb4))
 },false)
 g.frame(X,Z,-PI/4,()=>{
    foyer(ctx,g,0,threshold,12.337,8.446,4.342,8,0x44494b,0x435e69,0x9c8c77)
    for(const s of BOTH){
       // Two broad pale circular piers. A slim shadow at the neck and
       // cap keeps their base distinct from the light granite landing.
       const x=s*4.816,z=15.212
       turn(g,x,threshold,z,[[.002,.827],[.127,.864],[.232,.743],[4.138,.741],[4.228,.832],[4.414,.839]],16,chalk,k.stone)
       M(g,()=>{
          turn(g,x,threshold,z,[[.143,.876],[.186,.873],[.219,.799]],16,0xb5ab9b,k.stone)
          turn(g,x,threshold,z,[[4.134,.758],[4.196,.754]],16,0x978d7a,k.stone)
       })
       g.frame(s*4.581,12.231,-s*.199,()=>ribbon(g,0,threshold,.018,1.229,4.312,1,{casework:frame,glass:shadow,division:.631,opening:0}))
       downlight(ctx,g,s*2.626,base-.195,14.351,.653,.166)
    }
    steps(g,0,11.651,14.716,threshold,6,.426,5.611,.138,0xc7bcab)
    for(const s of BOTH){
       steps(g,s*9.137,10.816,3.624,threshold,6,.422,4.548,.138,0xc5baa8)
       for(const j of [0,1])top(g,s*(6.871-.166*j),threshold+.022,14.989,.074,4.261,0x8c8675)
    }
    M(g,()=>{
       row(12,1.13,u=>top(g,u,threshold+.027,14.747,.029,4.291,0xaaa192))
       row(6,1.998,u=>bead(g,u,base-.204,14.847,.059,.061,4.661,0x3c4753,k.metal))
    })
 })

}
function innerDoor(ctx,g){
 const X0=X,Z0=Z
 g.frame(X0,Z0,PI*.75,()=>{
   slab(g,0,.079,16.268,11.991,1.661,4.363,concrete)
   foyer(ctx,g,0,1.744,16.358,7.063,3.797,6,frame,shadow,0x897457)
   steps(g,0,17.657,8.719,1.744,10,.331,.819,.139,0xc1b59e)
   for(const s of BOTH)rails(g,s*4.338,1.726,18.452,s*4.338,.163,21.726,4,0x6d7778)
   box(g,0,5.512,16.532,9.742,.183,3.486,0x70888a,k.dark)
   for(const s of BOTH)downlight(ctx,g,2.935*s,5.493,17.176,.423)
 })

}
function cap(g,H){
 // Flat annulus. The inner quadrant in the garden turns on a slightly
 // smaller radius than the public corner, as in the footprint.
 const outline=list(68,i=>{
   const a=i*TAU/68
   return ray(a>=PI&&a<=1.5*PI?15.361:R,a)
 })
 roof(g,outline,H+.019,0x938c80)
 const r=8.97,y=H+.976
 turn(g,X,H+.023,Z,[[0,r+.347],[.521,r+.377],[.735,r+.189],[.914,r+.067]],42,0xb2b3a6,k.metal)
 g.cyl(X,y-.104,Z,r+.091,r,.122,0x75969e,42,k.dark)
 g.frame(X,Z,-PI/4,()=>{
   for(const a of [0,Q])g.frame(0,0,a,()=>{
      row(13,1.221,u=>{
         const w=Math.sqrt(r*r-u*u)*2
         bead(g,0,y-.003,u,w,.104,.113,0xa7b3af,k.metal)
         M(g,()=>top(g,0,y+.122,u,w,.078,0xc8d1c6,k.metal))
      })
   })
 })
 for(const [start,side] of [[1.61,.492],[4.716,.461]]){
   const pts=list(7,i=>ray(R-.628,start+(i/6)*side))
   ring(g,pts,w=>parapet(g,w,H+.03,.766,0xa09a90,{cap:0xb6b4a6,over:.161}),false)
 }
 // Parallel plants occupy only the western sector of the annulus.
 for(let j=0;j<6;j++){
    const z=Z-5.791+j*2.238
    slab(g,X-11.966,H+.041,z,4.431,.624,1.186,0xb3ab9b,k.metal)
    top(g,X-11.91,H+.673,z,4.327,1.038,0xc2bdae,k.metal)
 }
}
export function rohmDrum(ctx,g,H){
 curtain(ctx,g,H)
 curtain(ctx,g,H,true)
 portico(ctx,g)
 innerDoor(ctx,g)
 cap(g,H)
}
