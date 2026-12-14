// A small carved bixi. Its missing tablet leaves a dark mortise in the
// saddle. The quatrefoils and shield edges are individual stone ridges.
import {k,level,sides,vary,slab,bead,turn,orb,top,sin,cos,PI,plantingRock,workshop} from './westlabsKit.js'
import {wenSite} from './westlabsWen.js'

const ash=0xbebaa7,buff=0xcdc6b2,shade=0x98937f,deep=0x706856,stone=k.granite
function carved(g){
 // Local neck points towards +z. Elliptical rings leave room for four feet.
 turn(g,0,0,0,[[.054,.301],[.133,.475],[.274,.483],[.355,.478],[.424,.537],
    [.474,.55],[.516,.524],[.629,.425],[.72,.246],[.749,.001]],16,ash,stone,1.437)
 turn(g,0,0,0,[[.346,.498],[.392,.528],[.441,.548],[.459,.534]],16,shade,stone,1.449)
 for(const s of sides){
    for(const [z,t] of [[.377,1],[-.418,-1]]){
       g.frame(.387*s,z,-s*t*.608,()=>{
          turn(g,0,0,.054*t,[[.083,.021],[.106,.158],[.213,.17],[.323,.111],[.365,.031]],8,buff,stone,1.363)
          for(let j=0;j<3;j++)orb(g,(j-1)*.086,.144,t*(.246-.029*(j-1)**2),.063,ash,stone,6,1.391)
       })
    }
    g.beam([0,.206,-.558],[s*.015,.121,-.812],.071,ash,7,stone)
 }
 // Arched neck and thick, worn muzzle. Two shorter arcs leave the eye dark.
 g.beam([0,.323,.433],[0,.552,.848],.209,ash,9,stone)
 orb(g,0,.588,.84,.206,buff,stone,9,1.17)
 orb(g,0,.535,1.014,.152,ash,stone,8,.992)
 slab(g,0,.427,1.023,.249,.147,.164,ash,stone)
 for(const s of sides){
    orb(g,.163*s,.629,.932,.048,deep,stone,7)
    orb(g,.176*s,.64,.939,.023,buff,stone,6)
    orb(g,.069*s,.605,1.128,.025,deep,stone,6,1.33)
    g.beam([.152*s,.742,.873],[.213*s,.675,.974],.041,ash,6,stone)
    g.beam([.121*s,.716,.814],[.18*s,.782,.696],.043,ash,7,stone)
    g.beam([.119*s,.487,1.096],[.161*s,.477,.953],.018,shade,5,stone)
 }
 g.beam([-.119,.489,1.118],[.119,.486,1.118],.016,shade,6,stone)
 // Shallow rectangular socket, three scored face bands.
 slab(g,0,.647,-.019,.647,.102,.549,ash,stone)
 slab(g,0,.748,-.019,.576,.062,.445,buff,stone)
 top(g,0,.812,-.016,.373,.163,deep,stone)
 for(const s of sides){
    bead(g,.226*s,.81,-.017,.062,.041,.254,vary(g,ash),stone)
    bead(g,0,.809,.109*s-.019,.488,.046,.059,ash,stone)
 }
 level(g,84,()=>{
    const curve=(a,q,h)=>[q*cos(a),h,1.439*q*sin(a)]
    for(let i=0;i<16;i++){
       const a=i*PI*.125,b=a+PI*.125
       g.beam(curve(a,.534,.492),curve(b,.534,.492),.019,buff,4,stone)
       g.beam(curve(a,.547,.451),curve(a,.42,.637),.014,shade,4,stone)
       g.beam(curve(a,.42,.638),curve(b,.42,.638),.014,shade,4,stone)
       if(i%2)g.beam(curve(a,.421,.634),curve(a,.25,.722),.011,shade,4,stone)
    }
    for(const s of sides){
       g.beam([.134*s,.346,.708],[.15*s,.472,.888],.017,shade,5,stone)
       g.beam([.157*s,.353,.704],[.184*s,.481,.869],.017,buff,5,stone)
       const spiral=t=>[s*(.184+.026*t),.559+(.075-.009*t)*cos(t),.824+(.069-.008*t)*sin(t)]
       for(let j=0;j<11;j++)g.beam(spiral(.481*j),spiral(.481*(j+1)),.014,shade,4,stone)
    }
 })
}

export function bixi(ctx,x,z,a){
 const g=workshop(ctx,'Tortoise outside the teaching rooms',wenSite)
 g.frame(x,z,a,()=>{
    g.cyl(0,.087,0,1.926,1.886,.051,0xa69379,15,stone)
    g.cyl(0,.136,0,1.879,1.877,.025,0xc1ab8f,15,stone)
    level(g,105,()=>{
       for(let i=0;i<236;i++){
          const r=.25+Math.sqrt(g.rand())*1.541,U=i*2.411,V=.149+g.rand()*.019,d=.034+g.rand()*.076
          const X=r*sin(U),Z=r*cos(U),c=vary(g,i%3?0xcab997:0xa8997e,.281)
          g.tri([X-d,V,Z],[X+d,V,Z-.034],[X,V+d*.27,Z+d*.587],c,stone)
          g.tri([X+d,V,Z-.034],[X-d,V,Z],[X,V+.014,Z-d*.729],c,stone)
       }
    })
    ctx.put(g,'Carved turtle',b=>level(b,146,()=>carved(b)),0,.07,0,0,1.283)
    const {clump,posy,at,trail}=ctx.beds
    trail(g,['box','yew','privet'],.756,[[-2.029,.739,.731],[-2.024,-1.24,1.179],
       [-.437,-2.019,.913],[.324,-1.907,.69],[1.793,-1.194,.797],[2.208,.294,.747]],.257)
    clump(g,['lawn','hosta','ground'],1.771,-.389,.661,.898,9,.771,.096)
    clump(g,['hosta','ground','lawn'],-1.676,.491,.554,.843,8,.738,.117)
    at(g,'white',-1.384,.758,.697,.127)
    at(g,'iris',1.494,.302,.644,.128)
    plantingRock(g,1.592,.737,.316,.125)
    plantingRock(g,-1.714,-.651,.484,.112)
 })
 g.emit()
}
