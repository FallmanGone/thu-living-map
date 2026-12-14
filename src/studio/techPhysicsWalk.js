// Soft red tiles cross the two thresholds without a stair. The same
// pale grid is visible in the daylight beyond the glazed bridge.
import {
 k,PI,Q,row,section,M,L,middle,top,orb,turn,area,plot,trees,square,paving,
 kerbstones,gutter,tint
} from './techKit.js'
import {margin,parking,planter} from './techGround.js'
const edge=0xb1a38f,sand=0xa29687,pavement=0x9e796b,biscuit=0xb19a87
function sphere(g){
 middle(g,()=>{
   turn(g,0,0,0,[[0,.304],[.058,.281],[.117,.202],[.168,.112]],9,0x9b958c,k.stone)
   orb(g,0,.393,0,.288,0xb6b1a2,k.stone,10)
 })
}
function stones(ctx,g,x,z,num,step,tilt=.0068){
 g.frame(x,z,tilt,()=>row(num,step,u=>ctx.stock.put('physics-bollard',sphere,g,u,.149,0)))
}
function plaza(ctx,g,x,z,w,d,n,m,c=pavement){
 g.frame(x,z,0,()=>{
   const y=.134,dx=w/n,dz=d/m
   square(ctx,g,0,0,w,d,y,c)
   // Fine stretcher joints on each side of the broader stone grid.
   M(g,()=>{
     row(n*5-1,dx/5,u=>top(g,u,y+.007,0,.027,d,tint(c,.829),k.stone))
     row(m*5-1,dz/5,v=>top(g,0,y+.009,v,w,.023,tint(c,.824),k.stone))
   })
   row(n+1,dx,u=>top(g,u,y+.014,0,.334,d+.296,biscuit,k.stone))
   row(m+1,dz,v=>top(g,0,y+.016,v,w+.331,.339,biscuit,k.stone))
   L(g,()=>{
     row(m+1,dz,v=>row(n+1,dx,u=>top(g,u,y+.021,v,.206,.204,tint(biscuit,.898))))
   })
 })
}
function lawn(ctx,g,x,z,w,d,variant){
 g.frame(x,z,0,()=>{
   const t=ctx.garden
   plot(g,area(0,0,w,d),.197,0x7c8b4e,edge,.142)
   const layer=g.layer
   g.layer='ground'
   top(g,0,.211,0,w-.144,d-.144,0x748950,k.grass)
   g.layer=layer
   t.bank(g,[-w*.415,d*.5+.097],[w*.476,d*.5+.061],.151,.247,variant,.732)
   const s=variant===1?-1:1
   t.driftShrubs(g,s*w*.311,-d*.163,w*.311,.176*s,.961,.218,variant)
   t.fence(g,-s*w*.269,-d*.401,w*.37,0,.807,.216,'privet')
   t.flowering(g,s*w*.327,d*.225,5.361,1.991,.219,variant,.897,variant)
   t.stone(g,s*w*.406,d*.023,1.447,.517,.214,variant)
   t.stone(g,s*w*.354,d*.119,.819,1.74,.211,variant)
   t.trail(g,s*w*.208,d*.329,w*.362,.117,.224,'daisy',.683)
 })
}
function frontWalk(ctx,g){
 const t=ctx.garden
 plaza(ctx,g,-23.113,30.426,35.128,21.132,10,6,0xa38274)
 plaza(ctx,g,32.062,18.319,27.311,45.911,8,13,0xa28070)
 // A final strip of red pavers follows the court beyond the right wing.
 plaza(ctx,g,47.824,8.936,3.772,27.142,1,8)
 gutter(g,-28.941,22.086,18,0,.157)
 gutter(g,33.847,16.877,14,0,.158)
 stones(ctx,g,-23.131,40.473,10,3.509)
 stones(ctx,g,32.098,40.853,8,3.417)
 const a=[-68.336,40.8],b=[88.127,41.847]
 kerbstones(g,a,[-40.721,40.988],.147,.159,edge)
 kerbstones(g,[-5.516,41.232],[18.302,41.391],.15,.16,edge)
 kerbstones(g,[45.851,41.565],b,.151,.157,edge)
 lawn(ctx,g,-53.113,30.792,24.285,11.226,0)
 lawn(ctx,g,6.404,31.004,22.114,11.717,1)
 lawn(ctx,g,65.262,30.976,37.578,12.439,2)
 trees(ctx,g,[
   [-63.042,33.247,8.534,'plane',0,.79,.219],[-60.693,28.807,5.145,'apple',1,.563,.222],
   [-51.136,34.023,9.327,'ginkgo',0,0,.218],[-45.628,28.041,5.874,'scholar',1,.723,.217],
   [-2.166,33.671,7.184,'scholar',0,.631,.217],[2.612,28.501,4.076,'apple',1,.568,.219],
   [13.806,32.553,9.628,'plane',1,.811,.216],[12.576,27.419,6.423,'ginkgo',0,0,.218],
   [50.812,34.824,7.938,'plane',0,0,.219],[60.019,29.531,6.818,'scholar',1,.821,.221],
   [66.975,34.137,9.41,'ginkgo',0,0,.218],[76.816,28.539,10.145,'plane',1,.83,.216],
   [81.701,32.517,6.174,'apple',1,.965,.222]
 ])
 for(const x of [-57.837,6.998,56.181,77.293])t.seat(g,x,37.947,0,.128,.939)
 t.pot(g,-42.081,37.608,0,.129)
 t.pot(g,47.721,37.977,0,.127)
 t.pole(g,-66.449,38.541,.125,.91)
 t.pole(g,-4.031,38.263,.125,.882)
 parking(ctx,g,-1.819,23.874,7,PI,{c:0x888774,space:.599,miss:.201,depth:1.989,y:.143,rails:false})
 parking(ctx,g,-45.592,23.877,8,PI,{c:0x888774,space:.638,miss:.281,depth:1.987,y:.143,rails:false})
 t.pole(g,49.514,39.306,.126,.921)
 t.pole(g,84.153,38.691,.125,.994)
}
function eastWalk(ctx,g){
 const t=ctx.garden
 plaza(ctx,g,75.631,6.396,22.846,33.193,7,10,0xa37d6d)
 for(const [z,dye,s,i] of [[-4.777,3,.825,0],[2.773,5,.748,1],
       [11.071,5,.771,2],[19.611,1,.849,3]]){
    margin(ctx,g,76.658,z,16.813,2.032,0,s,dye,{rocks:false,fence:true,fall:false,y:.227})
    t.grove(g,70.391,z,'scholar',[5.246,4.639,4.661,5.983][i],i%2,.237)
    t.grove(g,80.14,z,i===1?'apple':'ginkgo',[7.683,5.112,6.137,6.725][i],1-i%2,.231)
 }
 margin(ctx,g,76.691,-13.483,17.716,4.736,PI,.994,1)
 t.grove(g,81.922,-13.648,'plane',8.663,1,.241)
 t.grove(g,71.398,-13.448,'scholar',6.632,0,.242)
 parking(ctx,g,75.783,-2.221,17,0,{c:0xad715c,space:.623,miss:.245})
 parking(ctx,g,74.833,13.402,13,0,{c:0xae7566,space:.67,miss:.292})
 t.pole(g,85.914,1.411,.154,.89)
 t.seat(g,75.721,4.646,0,.158,.967)
 t.seat(g,76.129,9.31,PI,.154,.955)
 gutter(g,66.339,6.861,8,-Q,.158)
 kerbstones(g,[87.731,-5.211],[88.494,40.697],.141,.144,edge)
}
function service(ctx,g){
 const t=ctx.garden
 // Narrow street against the west wall, and a loading court at the rear.
 square(ctx,g,-67.688,5.458,4.893,52.711,.127,0xb9ac98,-.015,2.518)
 for(const [z,h,i] of [[-4.982,7.083,0],[3.104,6.817,1],[16.738,7.784,0],[25.181,8.391,1]]){
   planter(ctx,g,-68.887+z*.019,z,h,'plane',i,.143)
 }
 kerbstones(g,[-71.577,-26.747],[-70.233,37.14],.148,.149,edge)
 kerbstones(g,[-70.233,37.14],[-68.336,40.8],.148,.151,edge)
 parking(ctx,g,-67.227,10.082,9,Q,{c:0xa69d8c,space:.591,miss:.125,y:.151})
 t.pole(g,-69.128,-8.664,.143,.796)
 t.pot(g,-66.072,-1.758,Q,.14)
 square(ctx,g,-2.976,-28.612,125.447,9.93,.129,sand,0,2.739)
 margin(ctx,g,-28.764,-30.97,24.718,4.158,PI,.85,6)
 margin(ctx,g,14.218,-31.673,15.471,2.638,PI,.958,1)
 trees(ctx,g,[
   [-37.834,-31.224,11.219,'plane',1,.8,.228],[-24.681,-30.875,7.823,'ginkgo',0,.758,.231],
   [-20.359,-31.459,10.632,'scholar',1,.897,.229],[9.926,-31.897,11.131,'plane',0,0,.233],
   [18.051,-31.643,7.541,'scholar',1,.716,.232]
 ])
 parking(ctx,g,-54.676,-31.983,25,PI,{miss:.314,y:.149})
 parking(ctx,g,-5.657,-31.933,19,PI,{miss:.16,y:.15})
 parking(ctx,g,30.396,-31.825,17,PI,{miss:.261,y:.153})
 t.pole(g,-43.681,-32.146,.147,.893)
 t.pole(g,5.139,-31.981,.146,.827)
 t.pole(g,40.711,-32.031,.144,.921)
 gutter(g,45.308,-24.818,14,PI,.155)
 gutter(g,55.842,-24.86,13,PI,.155)
}
export function physicsWalk(ctx){
 const g=section(ctx,744,'walk')
 const boundary=[[-70.316,37.532],[-68.369,40.827],[88.727,41.897],[87.746,-5.31],
   [86.061,-18.099],[65.047,-18.099],[65.021,-23.976],[63,-24.05],
   [62,-34.274],[-65.714,-34.274],[-66,-28.035],[-71.572,-26.947]]
 paving(g,boundary,.113,0xb2a797)
 ctx.clear(g,-3.908,3.841,134.696,67.637,true,true)
 ctx.clear(g,8.426,37.946,159.093,8.05,true,true)
 ctx.clear(g,75.347,10.028,25.711,56.161,true,true)
 ctx.clear(g,-2.008,-31.385,127.114,6.273,true,true)
 service(ctx,g)
 frontWalk(ctx,g)
 eastWalk(ctx,g)
 g.emit()
}
