// The stone island, tactile paving and bordering roads are separate mesh
// heights. Fallen leaves cross the joins in the lee of a pot, at a corner
// or by a drain, breaking into shorter runs where people cross the square.
import * as T from 'three'
import {shop,world,vertex,indices,random,pick,sin,cos,sqrt,tint,abs,TAU,BOTH,min} from './gateKit.js'
import {Sprigs} from './gateSprigs.js'

export function swirls(ctx,end){
 const b=new Sprigs(89514,'litter'),rd=b.r
 const ochre=[0xa44822,0xc8662d,0xd18f33,0xe08b24,0xcb6642,0xd6813c,0xb56b2e]
 const threshold=(x,z)=>{
    const sweep=x<0?5.798:4.654
    const edge=6.531+(6.531-sweep)*min(0,z+2.894)/4.252
    if(abs(x)<edge&&z<end(x))return z>end(x)-.185?.177:.161
    return z>6.436-.022*x?.091:.079
 }
 function leaf(x,z,a,r,seed,cue){
    const y=threshold(x,z),long=.043+.049*rd(),wide=long*(.415+rd()*.196)
    const c=pick(rd,ochre),u=cos(a),v=sin(a),f=.348+.612*rd()
    const p=(s,rise,hue,lift)=>{
       const L=s*long*r,W=rise*wide*r
       const [X,Z]=world(x+u*L-v*W,z+v*L+u*W)
       return b.put(X,y+lift*r,Z,.21*u+.167*rise,.911,.201*v-.311*rise,
            tint(c,hue),28,.672,.446*hue,seed,cue)
    }
    const root=p(-.977,.019,.794,.003),knuckle=p(.096,0,1.028,.023),tip=p(.974,.048,1.166,.007)
    for(let s of BOTH){
       const a=p(-.41,s*f,.871,.005),k=p(.436,s,1.026,.001)
       b.ix.push(root,a,knuckle,knuckle,a,k,knuckle,k,tip)
    }
 }
 function wisp(x,z,a,w,d,n,mag,fade){
    for(let i=0;i<n;i++){
       const h=i/n,t=rd()*TAU,s=sqrt(rd()),X=s*cos(t)*w,Z=s*sin(t)*d
       const cue=.118+.523*rd(),seed=(h<fade?.01+.083*rd():.16+.839*rd())
       leaf(x+X*cos(a)-Z*sin(a),z+X*sin(a)+Z*cos(a),a+.83*rd()+t,mag*(.679+.694*rd()),seed,cue)
    }
 }
 // The opening at the centre has a short clean band. Fallen blossoms
 // collect particularly around the grate on the west side.
 for(const s of BOTH){
    wisp(6.352*s,4.413,.74*s,.753,.259,35,1.171,.19)
    wisp(5.762*s,5.966,-.386*s,.774,.29,s<0?43:22,.966,.263)
    wisp(5.884*s,.855,-.734*s,.657,.386,36,.984,.195)
    wisp(5.764*s,-2.136,.374*s,.696,.571,26,.942,.216)
    wisp(3.27*s,1.516,.83*s,.452,.347,31,.868,.136)
    wisp(9.388*s,6.388,-.386*s,.532,.197,27,1.04,.217)
    wisp(6.786*s,-.374,.817*s,.32,.883,26,1.046,.141)
    wisp(1.376*s,-1.562,.016,.437,.321,23,.877,.243)
 }
 wisp(-4.176,5.293,-.262,1.128,.426,17,.854,.259)
 wisp(-1.819,4.768,.051,.766,.313,21,.981,.173)
 wisp(3.59,4.626,-.187,1.096,.472,32,1.089,.239)
 wisp(4.913,6.538,.174,1.396,.44,21,1.067,.172)
 wisp(-6.493,6.334,-.494,1.311,.372,25,1.113,.201)
 wisp(-7.021,-3.683,1.264,.916,.404,16,.978,.146)
 const mesh=b.draw(ctx,null,72)
 if(mesh)mesh.userData.crop=quick=>!quick
}

// Windrows stop at the edges of the tracks in gateCoat. A few smaller
// caps stop short of the high points of the rims so their outline survives.
// The standard powder pass raises these soft mounds as snow accumulates.
export function drifts(ctx,end,urns){
 const g=shop(ctx),b=g.buf.get('powder',false),rd=random(486294),depth=[]
 function place(x,y,z,angle,w,h,d){
    g.frame(x,z,angle,()=>{
       const n=12,phase=rd()*TAU
       const shape=Array.from({length:n},(_,i)=>{
          const a=i*TAU/n
          return [cos(a),sin(a),.91+.09*cos(4*a+phase)+.123*rd(),.916+.174*rd()]
       })
       let prior
       for(let [r,v,slope] of [[1,-.146,.726],[.804,.41,.514],[.568,.791,.281],[.241,.981,.152],[0,1,0]]){
          const offset=b.pos.length/3
          for(let i=0;i<n;i++){
             const [u,q,f,tilt]=shape[i]
             const X=w*f*r*u,D=d*f*r*q
             vertex(g,b,X,y-.009,D,u*h*slope/w*2.131,1,q*h*slope/d*2.131,0xedecf4,42)
             depth.push(h*v*(1+(tilt-1)*r))
             if(prior!==undefined)indices(b.idx,prior+i,prior+(i+1)%n,offset+(i+1)%n,offset+i)
          }
          prior=offset
       }
    })
 }
 // Long asymmetric sweeps, seen mostly from above. Keep a low five-sided
 // transverse section: a scraped face on one side, a softer lee beyond
 // the crest, and a broken toe which disappears into the paving.
 function bank(x,z,a,L,w,h,bend=0){
    const n=Math.max(5,Math.ceil(L/.161)),tau=rd()*TAU
    g.frame(x,z,a,()=>{
       const offsets=[[-1,-.171,-1.51],[-.613,.538,-1.244],[-.227,1,-.128],
            [.074,.923,.479],[.597,.32,.922],[1,-.131,.662]]
       let prior
       for(let i=0;i<=n;i++){
          const u=i/n,X=(u-.5)*L,r=Math.pow(sin(Math.PI*u),.404)
          const wake=sin(2.545*TAU*u+tau),drag=cos(TAU*1.81*u-tau)
          const W=w*(.14+.86*r)*(.978+.112*wake+.138*drag+.127*rd())
          const H=h*r*(.842+.14*drag+.077*sin(tau+u*19)+.098*rd())
          const offset=b.pos.length/3,lean=w*(.069*wake+.117*drag)+bend*r
          for(let j=0;j<offsets.length;j++){
             const [s,t,d]=offsets[j]
             const Z=lean+s*W*(.811+.342*rd())
             const pitch=.17*drag-.163*wake-.139*cos(u*3.57)
             vertex(g,b,X+W*.078*s,.143,Z,pitch,1,d*H/W,0xedecf4,42)
             depth.push(H*t*(1.092-.179*rd()))
             if(i&&j)indices(b.idx,prior+j-1,prior+j,offset+j,offset+j-1)
          }
          prior=offset
       }
    })
 }
 // These persist in the windshadow of the projecting stone piers.
 for(let d of BOTH){
    const east=d>0
    place(5.211*d,.151,.677,.113,.814,east?.233:.134,.387)
    place(5.947*d,.148,.031,.217*d,.284,east?.192:.094,.821)
    place(5.429*d,.153,-.752,.12,.657,east?.057:.165,.381)
    place(3.391*d,.148,.289,.268*d,.316,.127,.871)
    place(2.168*d,.147,1.647,.096,.953,east?.167:.097,.389)
    place(2.693*d,.149,-1.63,.048,.846,east?.132:.239,.504)
    place(1.3*d,.144,-1.91,-.109,.593,.152,.419)
 }
 // Slighter banks sit above the kerb. Gaps preserve the two drains,
 // the crossing and the narrowest cleared strip where visitors stand.
 for(let [x,L,w,h,y,bend] of [
    [-5.901,.449,.176,.141,.226,.023],[-4.657,1.694,.262,.158,.251,-.081],
    [-3.429,.647,.141,.078,.238,.012],[-.132,2.632,.164,.113,.138,-.061],
    [.683,.746,.108,.099,.307,-.073],[2.862,1.972,.23,.108,.179,-.03],
    [4.916,.598,.116,.077,.142,.017],[5.491,.791,.191,.156,.141,-.039]
 ])bank(x,end(x)-y,-.026,L,w,h,bend)
 bank(-6.282,3.627,1.591,1.836,.224,.171,.069)
 bank(-6.342,5.536,1.399,.812,.197,.092,-.124)
 bank(6.213,4.19,1.473,2.783,.307,.213,.064)
 bank(6.147,5.363,1.283,.996,.291,.136,.027)
 bank(6.344,1.296,1.612,.922,.161,.082)
 // Deliberate changes of level around the outermost pots, with the
 // gaps between the shorter rows left swept clear.
 bank(-4.937,4.068,.208,1.513,.263,.143,-.036)
 bank(-4.248,3.786,.402,1.061,.184,.097,.087)
 bank(-2.183,4.497,.151,1.879,.273,.106,-.014)
 bank(-.903,4.689,.011,.527,.16,.063,-.037)
 bank(.291,4.612,.134,1.09,.254,.139,-.103)
 bank(2.239,4.549,-.27,.691,.174,.094)
 bank(3.423,4.103,-.182,2.017,.292,.178,.081)
 bank(4.921,3.926,-.142,1.527,.331,.126,.113)
 bank(5.417,3.702,.427,.913,.218,.176,.107)
 // The green is visible below the broken line of snow. The rim is
 // 1.019 high; settle each patch just into its lip, under the canopy.
 const caps=[
    [[.836,.482,.183,.154,.328],[2.349,.589,.101,.071,.165]],
    [[1.463,.496,.178,.101,.221]],
    [[.029,.452,.168,.119,.283],[2.314,.482,.185,.074,.172]],
    [],
    [[.85,.451,.235,.161,.359],[-.859,.552,.119,.068,.166]]
 ]
 urns.forEach(([x,z,s],i)=>{
    for(const [u,r,w,h,d] of caps[i]){
       place(x+r*s*cos(u),.153+1.012*s,z+r*s*sin(u),u,w*s,h*s,d*s)
    }
 })
 g.emit(null,(mesh,geometry)=>{
    geometry.setAttribute('depthOfSnow',new T.Float32BufferAttribute(depth,1))
    geometry.boundingSphere.radius+=.271
    if(mesh)mesh.userData.crop=(quick,scale)=>!quick&&scale<93
 })
}
