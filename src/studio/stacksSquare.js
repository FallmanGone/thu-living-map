// Reading tables on the east of the lawn. A square of ash trees is set in
// square dirt wells, leaving patches of dappled light on the basket paving.
import {axes,workshop,k,level,slab,bead,top,row,sides,Q,PI,tau,turn,orb,tree,pick,sin,cos,tint,vary,
        random,lamp,clipped} from './stacksKit.js'
import {flags,edge,plantingRock} from './stacksGarden.js'
import {screens,pergola} from './stacksTrellis.js'
import {creeper} from './stacksIvy.js'

const sepia=0xb39476,iron=0x403d35,wood=0xb38e63
const X=82.701,Z=-65.189,Y=.121,tile=2.88,W=tile*8
function basket(g,cool=false){
 const r=random(cool?405171:842665)
 level(g,105,()=>{
    for(let i=0;i<6;i++)for(let j=0;j<6;j++){
       g.frame(.48*(i-2.5),.48*(j-2.5),((i+j)%2)*Q,()=>{
          for(const s of sides){
             const col=pick(r,cool?[0xbda687,0xb09b80,0xb6a487,0xc2a888]:[0xb89e7c,0xb49778,0xc1a276,0xac8d72,0xb1a186])
             top(g,0,.006+.009*r(),s*.12,.473,.233,tint(col,.942+.117*r()),k.stone)
          }
       })
    }
 })
}
function paving(ctx,g){
 const main=clipped(X+W*.5,Z+W*.5,W+.072,W+.094,.024)
 g.slab([main],.005,Y-.005,tint(sepia,.927),k.stone)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    const x=X+tile*(i+.5),z=Z+tile*(j+.5),cool=(i*31+j*7)%17<6
    ctx.put(g,cool?'Cool little bricks':'Warm little bricks',p=>basket(p,cool),x,Y,z,(i+3*j)%4*Q)
 }
 // Meet the four different edges. Two of the narrow walks break through
 // the old screen walls; the others open towards the office and the lawn.
 const ochre=0xb4a083
 flags(g,105.733,107.817,Z,-42.277,.114,ochre,.889,.664,105.733,106.898)
 flags(g,80.396,X+.004,-61.586,-45.399,.108,0xb49f82,.821,.612,80.326,X+.004)
 flags(g,79.003,X+.003,-45.394,-42.249,.109,0xb9a181,.821,.593,80.328,X+.003)
 flags(g,90.022,92.463,-70.326,-65.208,.105,0xbbab91,.793,.681,89.786,92.291)
 flags(g,96.857,99.527,-69.784,-65.213,.107,0xbdaa90,.819,.654,96.795,99.473)
 flags(g,84.636,88.14,-42.15,-31.687,.108,0xb6a187,.847,.618,84.789,88.339)
 flags(g,98.558,101.754,-42.168,-39.668,.109,0xbba68b,.848,.619,99.19,102.316)
 // Taper the last strip where the southern walk meets the diagonal.
 g.quad([99.29,.108,-37.178],[102.443,.108,-39.455],[102.315,.108,-39.682],[99.186,.108,-39.682],0xb4a082,k.stone)
 level(g,184,()=>{
    const darker=0x91816c
    for(const x of [X+.337,X+W-.337,85.391])bead(g,x,Y+.016,Z+W*.5,.168,.029,W,darker,k.stone)
    for(const z of [Z+.431,Z+W-.421])bead(g,X+W*.5,Y+.012,z,W,.031,.143,darker,k.stone)
    row(9,2.531,z=>{
       top(g,X+.197,Y+.035,Z+W*.5+z,.039,2.411,0xdbc59c,k.stone)
       top(g,X+W-.202,Y+.035,Z+W*.5+z,.043,2.411,0xd3ba94,k.stone)
    })
 })
}

function seats(g){
 // Black iron uprights, warm timber, six independent short stools.
 level(g,267,()=>{
    slab(g,0,.689,0,1.693,.068,.956,wood,k.wood)
    for(const s of sides)for(const t of sides){
       slab(g,s*.691,0,t*.349,.063,.702,.063,iron,k.metal)
    }
 })
 level(g,105,()=>{
    for(const s of sides){
       g.box(s*.687,.621,0,.059,.082,.744,iron,0,k.metal)
       g.box(0,.621,s*.347,1.396,.082,.057,iron,0,k.metal)
       g.box(0,.753,s*.48,1.738,.029,.043,0x7e5b40,0,k.wood)
    }
    row(5,.188,z=>top(g,0,.762,z,1.697,.178,vary(g,0xbc9a72,.073),k.wood))
 })
 const stool=(x,z,a)=>g.frame(x,z,a,()=>{
    level(g,184,()=>{
       slab(g,0,.383,0,.61,.068,.37,wood,k.wood)
       for(const s of sides)slab(g,s*.193,0,0,.053,.395,.125,iron,k.metal)
    })
    level(g,105,()=>{
       g.box(0,.104,0,.412,.037,.043,iron,0,k.metal)
       row(3,.12,z=>top(g,0,.456,z,.618,.108,vary(g,0xbb9465,.047),k.wood))
    })
 })
 for(const s of sides){
    stool(1.178*s,0,Q)
    for(const t of sides)stool(.457*s,.824*t,0)
 }
}

function book(g){
 // Two low fans of paper meet at the crease. A narrow bookmark is
 // trapped between the lower pages on one side.
 level(g,84,()=>{
    slab(g,0,.003,0,.487,.021,.328,0x754336,k.wood)
    slab(g,0,.021,0,.468,.043,.319,0xd8c7a0,k.stone)
    for(const s of sides){
       const p=(x,y,z)=>[s*x,y,z]
       g.quad(p(0,.063,.156),p(.061,.091,.156),p(.061,.091,-.157),p(0,.063,-.157),0xffebc3,k.stone)
       g.quad(p(.061,.091,.156),p(.23,.069,.156),p(.23,.069,-.158),p(.061,.091,-.157),0xf5e7c8,k.stone)
       for(const t of sides)g.tri(p(0,.063,t*.157),p(.061,.091,t*.157),p(.234,.066,t*.157),0xe8d8b6,k.stone)
       row(7,.033,z=>{
          const A=.082+.026*g.rand()
          g.quad(p(A,.093,z-.003),p(.192,.08,z-.003),p(.192,.08,z+.003),p(A,.093,z+.003),0xa59a7f,k.stone)
       })
    }
    g.box(-.138,.052,.192,.028,.007,.129,0xaa3f33,0,k.wood)
 })
}
function readingLight(g){
 const dark=0x3d3935
 level(g,267,()=>{
    turn(g,0,0,0,[[0,.177],[.086,.191],[.184,.123],[.348,.086],[.479,.052],[3.799,.049],[3.948,.071]],7,dark,k.metal)
    g.box(.299,3.721,0,.63,.059,.069,dark,0,k.metal)
    g.beam([0,3.473,0],[.316,3.732,0],.036,dark,5,k.metal)
    orb(g,.679,3.707,.008,.238,0xffe7b3,k.lamp,9)
    g.cyl(0,3.932,0,.076,.061,.073,0x7e644b,7,k.metal)
 })
 level(g,105,()=>{
    for(const y of [.223,.447,3.657,3.826])g.cyl(0,y,0,.078,.079,.048,tint(dark,1.567),7,k.metal)
    g.frame(.451,0,0,()=>g.beam([-.093,3.725,0],[.059,3.725,0],.119,0x6d6257,8,k.metal))
 })
}
function grate(g){
 const sand=0xc3b39d
 level(g,267,()=>{
    g.flat(0,.014,0,1.875,1.842,0x635549,0,k.stone)
    for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>slab(g,0,-.059,.881,1.875,.13,.126,sand,k.stone))
 })
 level(g,105,()=>{
    for(let j=0;j<4;j++)g.frame(0,0,j*Q,()=>{
       row(3,.581,x=>top(g,x,.075,.881,.563,.133,vary(g,sand,.052),k.stone))
       row(7,.205,x=>top(g,x,.029,.689,.149,.189,vary(g,0x7c6752,.186),k.stone))
    })
 })
}
function canopy(ctx,g){
 const groups=[
    [86.565,-60.481,10.347,'scholar'],[95.424,-60.993,12.386,'plane'],[102.787,-61.353,10.969,'plane'],
    [87.314,-54.127,11.229,'plane'],[102.792,-54.092,11.318,'plane'],
    [88.264,-46.647,9.248,'scholar'],[102.759,-46.7,9.127,'scholar']
 ]
 for(let j=0;j<groups.length;j++){
    const [x,z,h,kind]=groups[j]
    ctx.put(g,'Square tree wells',grate,x,.132,z)
    tree(ctx,g,x,z,h,kind,tau*g.rand(),j%2,.087)
    ctx.leaves.scatter(g,x-.867,z+.973,x+1.093,z+.893,.723,46,.178)
    for(let l=0;l<4;l++){
       const a=l*Q+g.rand()*.419
       ctx.beds.at(g,l%3?'lawn':'ground',x+.713*cos(a),z+.693*sin(a),.638,.148)
    }
 }
 for(const [x,z,a,b] of [[91.833,-61.436,.011],[99.227,-61.382,-Q],
    [88.373,-57.888,Q],[102.411,-57.843,-.028],[91.717,-54.104,.019,1],
    [99.286,-50.783,-Q-.014],[88.316,-50.213,.03],[95.606,-46.588,-.01,1],
    [102.684,-43.861,.04],[91.655,-43.812,Q+.028]]){
    ctx.put(g,'Reading tables',seats,x,.138,z,a)
    if(b){
       ctx.put(g,'An open book',book,x+.147,.9,z+.161,a-.07)
       g.frame(x-.371,z+.04,a+.244,()=>{
          slab(g,0,.904,0,.249,.064,.322,0x596576,k.wood)
          slab(g,0,.911,.009,.226,.049,.323,0xe4d9ba,k.stone)
          level(g,84,()=>{
             g.box(.279,.907,0,.019,.017,.202,0xb56138)
             g.cyl(-.284,.904,-.149,.057,.069,.226,0xbb8761,8,k.metal)
             g.cyl(-.284,1.128,-.149,.068,.068,.029,0x704137,8,k.metal)
          })
       })
    }
 }
 for(const [x,z,a] of [[89.601,-61.159,PI],[96.995,-55.081,.03],[101.179,-47.771,-PI+.015],
     [89.857,-46.767,-.044],[93.977,-62.517,.021],[105.047,-56.57,PI]]){
    ctx.put(g,'Milk glass reading light',readingLight,x,.162,z,a)
    lamp(ctx,g,x+.627*cos(a),3.905,z+.627*sin(a),.718)
 }
}
function edges(ctx,g){
 const {posy,trail,clump}=ctx.beds
 const low=(points,n=.821)=>trail(g,['box','privet','yew','spiraea'],n,points,.274)
 low([[79.331,-62.388,.713],[80.232,-57.756,1.117],[79.677,-53.991,.944],[80.088,-50.916,.774]])
 low([[83.391,-68.969,.859],[87.167,-69.139,1.155],[89.511,-68.559,.621]])
 low([[92.921,-68.858,.644],[94.897,-68.974,1.131],[96.452,-68.347,.826]])
 low([[99.953,-67.123,.542],[103.288,-67.377,1.198],[106.872,-66.724,.811]])
 low([[80.789,-39.397,1.013],[83.59,-39.556,1.208],[83.874,-33.326,.473]])
 low([[89.394,-41.471,.777],[94.074,-41.377,1.116],[97.735,-41.279,.745]])
 low([[89.08,-39.917,.824],[89.183,-34.908,1.212],[90.281,-33.624,.676]])
 for(const [x,z,r] of [[83.412,-66.147,.817],[89.37,-66.041,.766],[92.851,-66.815,.718],[100.087,-66.254,.73],
    [80.631,-53.984,.872],[83.387,-40.551,.731],[89.494,-39.082,.859],[96.976,-40.688,1.067]]){
    posy(g,x,z,r,x>89)
    plantingRock(g,x-.341,z+.01,r*.838)
 }
 for(const [x,z,h,kind] of [[85.387,-67.921,6.036,'apple'],[94.369,-68.201,7.143,'ginkgo'],[101.417,-67.127,7.137,'apple'],
    [83.237,-36.289,10.647,'plane'],[90.846,-35.38,7.019,'apple'],[96.289,-38.112,6.61,'scholar']]){
    tree(ctx,g,x,z,h,kind,g.rand()*tau)
    clump(g,['ground','lawn','hosta','meadow'],x,z,1.174,.794,8,.92)
 }
 edge(g,[[80.581,-40.371],[84.583,-40.404],[84.69,-31.994]],.031,.142,.186)
 edge(g,[[88.382,-31.922],[88.293,-41.988],[98.386,-41.929]],.023,.151,.175)
 ctx.leaves.scatter(g,89.427,-42.653,102.101,-42.609,.782,154,.191)
 ctx.leaves.scatter(g,82.469,-62.211,82.949,-45.721,.934,129,.158)
}
export function squareGarden(ctx){
 const g=workshop(ctx,'Beiyuan reading square',axes)
 const ivy=creeper(ctx,'Creepers on the garden wall',axes,47567)
 paving(ctx,g)
 canopy(ctx,g)
 screens(ctx,g,ivy)
 pergola(ctx,g,ivy)
 edges(ctx,g)
 ivy.emit()
 g.emit()
}
