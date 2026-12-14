// The old Beiyuan houses are recalled by three separate garden walls.
// The timber salvaged for the flower walk is left dark under the leaves.
import {k,level,slab,bead,skin,row,sides,Q,PI,sin,cos,tint,vary,random,sqrt,min,max,ceil,from,sat,
        blend,floor,round} from './stacksKit.js'
import {Sprigs,floret} from './gateSprigs.js'

const grey=0x8b867b,lead=0x716e68,pale=0xb5a893,oak=0x60402c
function pier(g){
 slab(g,0,.104,0,.745,.204,.741,lead,k.stone)
 slab(g,0,.301,0,.646,2.473,.611,grey,k.brick)
 slab(g,0,2.717,0,.703,.153,.707,0x958977,k.brick)
 level(g,184,()=>{
    slab(g,0,.312,0,.693,.129,.678,pale,k.stone)
    slab(g,0,2.586,0,.657,.131,.653,0x766f62,k.brick)
    slab(g,0,2.855,0,.774,.102,.742,0xaba08c,k.stone)
 })
 level(g,105,()=>{
    for(let i=0;i<4;i++){
       g.frame(0,0,Q*i,()=>{
          for(let j=0;j<15;j++){
             if(g.rand()<.613)continue
             const left=g.rand()>.5
             skin(g,(left?-1:1)*.161,.475+.132*j,.329,.302,.108,vary(g,0x868276,.082),k.brick)
          }
       })
    }
 })
}
function screen(g,width,open,lintel){
 const base=.112,Y=2.547
 slab(g,0,base,0,width+.136,.253,.629,lead,k.brick)
 slab(g,0,.354,0,width+.096,.082,.593,0xa19a8b,k.stone)
 if(!open)slab(g,0,.427,0,width,Y-.427,.475,lintel?grey:0x938b80,k.brick)
 else{
    slab(g,0,.427,0,width,.426,.47,grey,k.brick)
    slab(g,0,2.18,0,width,Y-2.18,.47,grey,k.brick)
    const gap=width-.837,pitch=gap/11
    for(const s of sides)slab(g,s*(width*.5-.219),.841,0,.439,1.352,.47,grey,k.brick)
    level(g,184,()=>{
       row(6,.251,y=>g.box(0,y,0,gap,.137,.418,vary(g,grey),0,k.brick),1.455)
       row(11,pitch,x=>slab(g,x,.848,0,.161,1.344,.379,vary(g,grey),k.brick))
    })
    level(g,-184,()=>slab(g,0,.841,0,gap,1.352,.321,0x5c5c53,k.brick))
 }
 for(const s of sides){
    slab(g,s*(width*.5-.131),.421,0,.309,2.193,.523,0x7e7b72,k.brick)
    level(g,184,()=>{
       const z=s*.262
       for(const y of [.465,2.343,2.523])bead(g,0,y,z,width+.065,.065,.072,0x9c9587,k.stone)
    })
 }
 slab(g,0,Y,0,width+.085,.167,.585,0x7c766b,k.brick)
 slab(g,0,Y+.159,0,width+.213,.103,.662,0x9b907d,k.stone)
 level(g,105,()=>{
    const n=ceil(width/.286),p=width/n
    row(n,p,x=>slab(g,x,Y+.259,0,p-.012,.078,.633,vary(g,0xa1988a,.091),k.brick))
    if(lintel){
       // Occasional recut quoins where a filled-in doorway used to be.
       row(2,1.753,x=>{
          row(14,.131,(y,j)=>skin(g,x,y,.241,j%2===0?.343:.241,.12,vary(g,grey),k.brick),1.467)
       })
    }
 })
}

export function screens(ctx,g,ivy){
 const r=random(86128)
 for(const [x,z,w,i] of [[87.107,-65.861,4.896,0],[94.527,-65.688,4.329,1],[101.973,-65.537,4.749,2]]){
    g.frame(x,z,.014,()=>screen(g,w,i===0,i===1))
    for(const f of sides){
       ivy.frame(x,z,.014+(f<0?PI:0),()=>{
          const q=i===1?-1:1
          const k=w*.5
          ivy.runner([[-k,2.351,.146],[-.746*k,2.718,.273],[-.124*k,2.826,.489],[.722*k,2.777,.337],[k,2.43,.244]],1.207,.142,.274)
          ivy.runner([[k*q,2.736,.359],[(k-.146)*q,1.855,.284],[(k-.059)*q,1.393,.143],[(k-.219)*q,.777,.057]],1.031,.131,.297)
          ivy.runner([[.222*k*q,2.714,.17],[.317*k*q,2.391,.079],[.296*k*q,1.92+r()*.295,.039]],.857,.153,.309)
       })
    }
    for(let j=0;j<6;j++){
       const X=x+((j+.5)/6-.5)*w
       ctx.beds.at(g,j%2?'hosta':'lawn',X,z,.42+r()*.184,2.742)
    }
    ctx.beds.trail(g,['meadow','lawn','hosta','ground'],.578,[[x-w*.5,z-.545,.531],[x,z-.634,.843],[x+w*.5,z-.77,.558]])
    for(const s of sides)ctx.beds.clump(g,['lawn','hosta','iris','meadow'],x+(w*.5-.315)*s,z+.437,.462,.355,5,.774)
 }
}

function longSeat(g){
 level(g,267,()=>{
    g.box(0,.489,0,2.269,.082,.487,0x734b31,0,k.wood)
    for(const s of sides)slab(g,s*.816,.125,0,.087,.374,.271,0x393932,k.metal)
 })
 level(g,105,()=>{
    row(4,.117,z=>slab(g,0,.561,z,2.276,.035,.099,vary(g,0xa9754a),k.wood))
    for(const s of sides){
       g.beam([s*.818,.183,0],[s*.534,.5,0],.031,0x433a31,4,k.metal)
       g.box(s*.829,.428,0,.088,.068,.499,0x513d32,0,k.metal)
    }
 })
}
function stringers(ctx,g){
 const r=random(132331)
 for(const s of sides){
    row(6,3.027,x=>{
       const z=s*1.192
       ctx.put(g,'Old grey brick pier',pier,x,0,z)
       level(g,146,()=>{
          for(const t of sides){
             if(absEdge(x,t))continue
             g.beam([x+.169*t,2.462,z],[x+.747*t,3.015,z],.09,0x604530,4,k.wood)
             g.box(x+.395*t,2.82,z,.241,.229,.219,0x784e32,0,k.wood)
             g.box(x+.591*t,2.899,z,.261,.107,.257,0x926645,0,k.wood)
          }
       })
    })
    g.box(0,2.924,s*1.193,16.118,.308,.297,oak,0,k.wood)
    g.box(0,3.226,s*1.193,16.129,.073,.327,0x875d3c,0,k.wood)
    level(g,184,()=>{
       for(const side of sides){
          const x=side*7.863,z=s*1.192
          g.box(x,2.903,z,.108,.348,.325,0x4a4035,0,k.metal)
          g.box(side*8.065,2.979,z,.028,.241,.209,0xa48055,0,k.wood)
       }
       row(6,3.027,x=>{
          g.box(x,2.884,s*1.192,.397,.086,.43,0x4c3a2f,0,k.wood)
          g.box(x,2.861,s*1.192,.499,.045,.5,0x7e5638,0,k.wood)
       })
    })
 }
 row(6,3.027,x=>{
    g.box(x,3.197,0,.249,.219,3.927,0x6e4931,0,k.wood)
    for(const s of sides)level(g,146,()=>{
       g.box(x,3.224,s*1.697,.273,.211,.078,0x473d35,0,k.metal)
       g.box(x,3.253,s*1.972,.216,.121,.032,0xbd8650,0,k.wood)
    })
 })
 level(g,267,()=>{
    row(5,.619,z=>g.box(0,3.399,z,16.137,.108,.137,vary(g,0x805738,.112),0,k.wood))
    row(5,3.027,(u,i)=>{
       for(let j=1;j<7;j++){
          const x=u+(j-3.5)*.431
          g.box(x,3.277,0,.121,.158,3.644+.223*r(),vary(g,0x885d3b),0,k.wood)
       }
       if(i!==2)ctx.put(g,'Under the vines',longSeat,u,0,1.076)
       if(i===1||i===4)ctx.put(g,'Under the vines',longSeat,u,0,-1.077,PI)
    })
 })
 level(g,105,()=>{
    // A few knots and the old fixing straps show beneath the canopy.
    for(const s of sides)row(16,.954,x=>{
       const y=2.953+.228*r()
       const X=x+.039+.27*r()
       g.beam([x,y,s*1.348],[X,y-.019,s*1.348],.012,0x4d3627,4,k.wood)
       g.beam([X,y-.019,s*1.348],[X+.129,y+.019,s*1.348],.012,0x543c2c,4,k.wood)
    })
 })
}
const absEdge=(x,t)=>x*t>7

// Several twisted leaders pass over the beams and fold back on themselves.
// Their leaves, hanging tendrils and flowers are three independent layers.
function canes(ctx,g,ivy){
 const r=random(26954),boughs=new Sprigs(8367),blooms=new Sprigs(12071)
 const shoots=[],clusters=[]
 for(const [x,z,s] of [[-7.501,1.524,1],[-4.448,1.488,-1],[1.426,1.542,-1],
    [4.511,1.569,1],[7.463,-1.533,-1],[-1.42,-1.57,1],[-7.657,-1.559,1]]){
    let last=[x,.143,z]
    for(let i=1;i<=12;i++){
       const a=i*.57,p=i/12
       const point=[x+.143*sin(a*1.472)+s*.283*p,z>0?3.477*p+.112:3.471*p+.114,z+.092*cos(a)]
       g.beam(last,point,.086-.034*p,0x65503c,6,k.stem)
       if(i>2)level(g,105,()=>g.beam([last[0]+.037,last[1],last[2]-.044],[point[0]+.052,point[1],point[2]-.041],.033,0x87674d,4,k.stem))
       last=point
    }
    let prev=last
    for(let i=0;i<14;i++){
       const t=i/13
       const U=[x+s*(.334+3.468*t),3.611+.063*sin(i*.726)+.033*r(),z*(1-1.309*t)+.228*sin(i*.626)]
       level(g,184,()=>g.beam(prev,U,.046-.023*t,0x694b32,5,k.stem))
       prev=U
    }
 }
 const leaf=(x,y,z,a,R,col,seed,hue)=>{
    const A=cos(a),B=sin(a),C=cos(a+g.a),D=sin(a+g.a)
    const point=(u,v,h,f)=>{
       const [X,Z]=from(g,x+R*(A*u-B*v),z+R*(B*u+A*v))
       return boughs.put(X,y+R*h,Z,.474*C+.213*u,.862+.488*v,.472*D+.183*v,tint(col,f),k.leaf,.559+.294*f,.691,seed,hue*.824)
    }
    const p=point(0,0,.081,.647),v=point(.521,.027,.287,.925)
    const l=point(.278,-.311,.205,.894),L=point(.657,-.264,.117,1.038)
    const t=point(1,0,-.209,1.134),h=point(.631,.237,.074,1.112),H=point(.251,.306,.132,.99)
    boughs.ix.push(p,l,v,l,L,v,L,t,v,t,h,v,h,H,v,H,p,v)
 }
 for(let i=0;i<39;i++){
    const x=(i%13-6)*1.216+.547*r()-.29,z=(floor(i/13)-1)*1.275+.587*r()-.291
    const d=sin(.94*x+.296*z)+.514*cos(1.176*z)
    if(d<-.963||r()<.136)continue
    const y=3.669+.166*r(),col=blend(0x174735,0x67933e,sat(.29+.231*d+r()*.518))
    const count=round(24+12*d+25*r())
    for(let j=0;j<count;j++){
       const t=j*2.4+.686*r(),rad=sqrt((j+.81)/count)
       const X=x+rad*cos(t)*1.013,Z=z+rad*sin(t)*.991
       if(Math.abs(Z)>1.786||Math.abs(X)>7.886)continue
       const Y=y-.231*rad+.141*r()+.135*sin(1.58*X+.813*Z),s=.229+.199*r()
       shoots.push([X,Y,Z,t+.476*r(),s,tint(col,.874+.206*r()),r(),r()])
       if(j%7===0&&Math.abs(Z)>1.363){
          clusters.push([X,3.539,Z,.376+.622*r(),r(),r()])
       }
    }
 }
 for(const shoot of shoots)leaf(...shoot)
 const coarse=boughs.mark()
 for(let j=0;j<shoots.length;j+=2){
    const [x,y,z,a,R,col,seed,hue]=shoots[j]
    leaf(x,y+.11,z,a+2.48,R*.813,tint(col,1.109),seed,hue)
    leaf(x,y+.06,z,a-2.196,R*.937,tint(col,.967),seed,hue)
 }
 // Bunches whose weight pulls them over the outer purlin.
 for(let j=0;j<27;j++){
    const x=-7.545+j*.581+.119*r(),length=.614+.562*r(),z=1.84+.196*r()
    const a=sin(1.139*x+.711)
    if(a<-.872)continue
    const h=3.392+.123*a
    clusters.push([x,h,z,length,.13+.423*r(),r()])
    if(j%3===1)clusters.push([x+.164,h-.043,z-.119,length*.701,.176+.38*r(),r()])
    level(g,105,()=>g.beam([x-.117,h+.153,z-.512],[x,h,z],.023,0x624e38,4,k.stem))
 }
 const cuts=[]
 for(let j=0;j<14;j++){
    for(const [x,y,z,d,hue,F] of clusters){
       const t=j/14,angle=j*2.4+F*5.11,h=.147*(1-t*.631)
       const [X,Z]=from(g,x+.069*cos(angle)+.089*t,z+.069*sin(angle)-.118*t*t)
       const col=blend(0x9882c1,0xffefeb,sat(.086+hue*.573+.285*t+.148*r()))
       floret(blooms,X,y-t*d,Z,h,angle,col,0,.037,hue,.26+.779*r(),0xffc46b)
       if(j===0)level(g,105,()=>g.beam([x,y,z],[x+.081,y-d*.851,z-.086],.012,0x53563e,4,k.stem))
    }
    cuts.push(blooms.mark())
 }
 boughs.draw(ctx,null,201,{far:[106,coarse],mid:[68,coarse],fast:145})
 const mesh=blooms.draw(ctx,null,126)
 if(mesh)mesh.userData.crop=(quick,scale)=>{
    const bloom=ctx.u.season.value.w??0
    if(bloom<.095||ctx.u.weather.value.y>.179)return false
    const amount=max(1,min(13,round(bloom*17)-(quick||scale>75?6:scale>43?3:0)))
    mesh.geometry.setDrawRange(0,cuts[amount])
    return true
 }
 for(const s of sides)ivy.frame(0,0,s>0?0:PI,()=>{
    ivy.runner([[-7.411,1.13,.073],[-7.587,2.484,.211],[-7.29,3.477,.253],[-6.063,3.502,.299],[-4.726,3.46,.083]],.917,.19,1.479)
    ivy.runner([[-1.477,1.483,.082],[-1.318,2.677,.194],[-.812,3.371,.216],[.366,3.41,.347],[2.112,3.464,.189],[2.421,3.053,.048]],.881,.19,1.627)
    ivy.runner([[4.567,1.131,.054],[4.338,2.629,.354],[4.717,3.364,.336],[6.331,3.372,.294],[7.351,3.158,.152]],.904,.19,1.51)
 })
}
export function pergola(ctx,g,ivy){
 const x=82.617,z=-53.471
 g.frame(x,z,Q,()=>{
    stringers(ctx,g)
    ivy.frame(x,z,Q,()=>canes(ctx,g,ivy))
    for(const u of [-7.476,-4.544,1.424,4.591,7.504]){
       ctx.beds.clump(g,['hosta','ground','lawn','iris'],u,1.736,.433,.497,6,.839,.103)
    }
 })
}
