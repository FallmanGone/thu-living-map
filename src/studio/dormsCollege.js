// Measured polylines form both eaves of the undergraduate houses.
// Interpolate the ridge between these lines so a bent house has a single
// mitre, including the inner corner of the two unequal arms.
import {craft,buildings,level,row,mix,sin,cos,skin,tint,shade,stone,tin,wall,zinc,lip,len,mid,dir,point,
  rule,bridge} from './dormsKit.js'
import {south,northFace,gable,ivory,white,collegeColour} from './dormsLoggias.js'
import {blend} from './forumKit.js'
const plans=[
  // id, printed number, south bays by wing, entrance bay on each arm
  [415,1,[12,8],[6,4]], [416,2,[10,7],[4,3]], [417,3,[9],[3]],
  [408,4,[11,5],[4,2]], [409,5,[14,4],[7,1]], [410,6,[14,4],[5,1]],
  [411,7,[7],[3]], [412,8,[12],[6]], [403,9,[9],[4]], [404,10,[7],[2]],
  [405,11,[12],[5]], [406,12,[9],[4]], [407,13,[5],[2]]
]
function outline(b,n){
 const r=b.rings[0]
 if(r.length===6)return [r.slice(0,3),r.slice(3).reverse()]
 if(n===7)return [[r[0],r[1]],[r[3],r[2]]]
 const [p,q,w,t]=[...r].sort((a,b)=>a[1]-b[1])
 return [[w,t].sort((a,b)=>a[0]-b[0]),[p,q].sort((a,b)=>a[0]-b[0])]
}
export function undergraduatePlan(b,n){
 const [low,high]=outline(b,n)
 const [,,bays,doors]=plans[n-1]
 const sections=[]
 for(let i=0;i<low.length-1;i++){
    const A=low[i],B=low[i+1],C=high[i],D=high[i+1]
    sections.push({A,B,C,D,N:bays[i],entry:doors[i],u:mid(A,C),v:mid(B,D),i,
        first:i===0,last:i===low.length-2})
 }
 return sections
}
const lifted=(a,y)=>[a[0],y,a[1]]
const up=(v,h)=>[v[0],v[1]+h,v[2]]
const tween=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
const span=(a,b,f)=>point(a,b,f/len(a,b))
const extra=1.086
const raised=({first,last,N},j)=>first&&j<2||last&&j>=N-2
const position=(a,b,c,d,t,y,out)=>{
 const P=point(a,b,t),R=point(c,d,t)
 return lifted(span(P,R,-out),y)
}

function fascia(g,a,b,c){
 const l=up(a,-.347),r=up(b,-.347)
 g.quad(l,r,b,a,ivory,stone)
 g.quad(up(l,-.112),up(r,-.112),r,l,0xbcb2a4,stone)
 level(g,184,()=>{
    bridge(g,a,b,.094,.109,c,tin)
    bridge(g,up(l,-.042),up(r,-.042),.063,.09,0xb5a287,tin)
 })
}
// A pair of maintenance hatches appears on the back slope of each end
// wing. They are recessed into the standing seams, not dormer rooms.
function hatch(g,L,R,A,B,right,room,cap){
 const a=up(tween(L,A,.371),.087),b=up(tween(R,B,.371),.087)
 const c=up(tween(R,B,.798),.087),d=up(tween(L,A,.798),.087)
 const s=right?.233:.767,o=.118+.009*sin(room*5.51)
 const points=[tween(a,b,s-o),tween(a,b,s+o),tween(d,c,s+o),tween(d,c,s-o)]
 const metal=[0x948677,0xab9c86,0xb5a996,0x8c7566][room%4]
 g.quad(...points,blend(metal,cap,.29+.21*cos(room*1.55)),tin)
 level(g,267,()=>{
    for(let j=0;j<4;j++)bridge(g,points[j],points[(j+1)%4],.131,.137,0x907f6d,tin)
    for(const t of [.3,.632])bridge(g,tween(points[0],points[3],t),tween(points[1],points[2],t),.074,.091,0xada998,tin)
    bridge(g,tween(points[0],points[1],.5),tween(points[3],points[2],.5),.069,.098,0xb9b09e,tin)
 })
}

// Broad changes of finish follow the runs of standing seams. Carry each
// finish through the ridge and eave, with a quiet return beside the halls.
function sheetColour(p,S,j){
 const {cap,number}=p
 const end=(j+.5)/S.N
 if(number===6)return blend(cap,0x80473e,S.first?end*end:.94)
 if(number===5)return blend(cap,0xa66f5e,S.first?.75*sin(end*3.42)**2:.16)
 if(number===4)return blend(cap,0x9b4a38,S.first?.76*(1-end)**2:.05)
 if(number===2)return blend(cap,0x53697d,S.first?.19:.21+.72*end)
 if(number===8)return blend(cap,0x8d9eaa,.78*end*end)
 return cap
}
function foldedRoof(g,S,p,j,dx){
 const {A,B,C,D,N,u,v,first,last}=S
 const high=raised(S,j)
 const y=p.eave+(high?extra:0),h=y+2.854
 const t=j/N,T=(j+1)/N
 const near=(t,o=.514,y0=y)=>position(A,B,C,D,t,y0,o)
 const far=(t,o=.463,y0=y)=>position(C,D,A,B,t,y0,o)
 const ridge=t=>lifted(point(u,v,t),h)
 const L=ridge(t),R=ridge(T),l=near(t),r=near(T),a=far(t),b=far(T)
 const f=dx/len(A,B)
 const q=near(t+f,.532-p.fold,y+.082),w=near(T-f,.532-p.fold,y+.082)
 const p0=tween(l,L,.362),p1=tween(r,R,.362)
 const ox=p.number*2.017+j*.879
 const patina=p.red?.096*sin(p.number*2.49+j*.53+S.i*1.837):.058*sin(p.number*1.82+j*.76)
 const stain=.048*sin(ox)+.044*cos(ox*2.407)-(high?.065:0)+patina
 const cap=sheetColour(p,S,j)
 const roofA=tint(cap,1+.021*sin(j*1.731)+stain),roofB=tint(cap,.941+.029*cos(j*.832)+stain*.971)
 // Hip returns end in the plane of the forward pitch; the other pitch
 // continues through to the wall of the service gallery.
 g.tri(l,q,p0,tint(roofA,1.048),zinc)
 g.quad(q,w,p1,p0,roofA,zinc)
 g.tri(w,r,p1,tint(roofA,.913),zinc)
 g.quad(p0,p1,R,L,roofA,zinc)
 g.quad(b,a,L,R,roofB,zinc)
 fascia(g,l,q,cap)
 fascia(g,q,w,cap)
 fascia(g,w,r,cap)
 fascia(g,b,a,cap)
 if(high)hatch(g,L,R,a,b,j===1||j===N-1,p.number*2+j,cap)
 const ridgeCol=tint(cap,.81)
 bridge(g,L,R,.216,.254,ridgeCol,tin)
 // Close the little step between the eight-storey ends and lower main span.
 // Both polygons use the same outline vertices; there is no floating gable.
 if(high){
   for(const [index,tip,P,crest] of [[j-1,l,a,L],[j+1,r,b,R]]){
      if(index<0||index>=N||raised(S,index))continue
      g.quad(up(tip,-extra),up(crest,-extra),crest,tip,0xd1c7af,wall)
      g.quad(up(P,-extra),up(crest,-extra),crest,P,0xd1c7af,wall)
      bridge(g,tip,crest,.107,.117,ridgeCol,tin)
      bridge(g,P,crest,.107,.117,ridgeCol,tin)
   }
 }
 if(j===0&&first||j===N-1&&last){
    const tip=first&&j===0?l:r,root=first&&j===0?a:b,m=first&&j===0?L:R
    bridge(g,tip,m,.213,.337,ivory,stone)
    bridge(g,root,m,.211,.337,ivory,stone)
    bridge(g,up(tip,.153),up(m,.151),.093,.362,cap,tin)
    bridge(g,up(root,.153),up(m,.151),.093,.362,cap,tin)
 }
 level(g,184,()=>{
    // One cap per shared rib. Lift the folded strip clear of the sheet,
    // especially where the near-vertical sightline grazes the north pitch.
    bridge(g,up(l,.032),up(p0,.032),.081,.089,ridgeCol,tin)
    if(j===N-1||raised(S,j+1)!==high)bridge(g,up(r,.032),up(p1,.032),.081,.089,ridgeCol,tin)
    bridge(g,up(p0,.031),up(L,.031),.077,.083,ridgeCol,tin)
    bridge(g,up(b,.036),up(R,.036),.089,.097,ridgeCol,tin)
    for(const f of [.208,.476,.76]){
       const a=tween(q,w,f),b=tween(p0,p1,f)
       bridge(g,up(a,.017),up(b,.017),.066,.053,tint(roofA,1.072),tin)
    }
 })
 level(g,146,()=>{
    // Give seams a readable lip when the individual corrugations
    // disappear at court distance. Cool laps alternate with warm metal.
    for(const f of [.249,.5,.751]){
       bridge(g,up(tween(a,b,f),.044),up(tween(L,R,f),.044),.106,.12,tint(roofB,1.127),tin)
       bridge(g,up(tween(p0,p1,f),.044),up(tween(L,R,f),.044),.11,.111,tint(roofA,1.143),tin)
    }
    const D=tween(l,L,.754),F=tween(r,R,.754)
    const J=tween(a,L,.146),K=tween(b,R,.146)
    bridge(g,up(D,.036),up(F,.036),.135,.067,tint(roofA,.79),tin)
    bridge(g,up(J,.026),up(K,.026),.149,.073,tint(roofB,.82),tin)
 })
 level(g,84,()=>{
    for(const f of [.219,.53,.772]){
       bridge(g,up(tween(p0,p1,f),.037),up(tween(L,R,f),.037),.05,.067,tint(roofA,1.067),tin)
       if(!high)bridge(g,up(tween(a,b,f),.04),up(tween(L,R,f),.04),.056,.072,tint(roofB,1.076),tin)
    }
    const U=tween(L,R,.634),V=tween(L,R,.681)
    bridge(g,up(U,.047),up(V,.046),.172,.232,tint(roofA,.952),tin)
 })
}

function finishGable(g,w,p,ext,D,dx=0){
 const H=p.eave+(ext?extra:0),Y=p.eave-.269
 const r=H-Y+.035,X=w*.5
 const band=L=>{
    skin(g,0,Y,-.015,L,r,0xdfd8c7,wall)
    if(ext)lip(g,0,Y,.074,L+.046,.097,.179,0xbeb09d)
 }
 if(dx){
    rule(g,[-X,0],[-X+dx,-D],band)
    rule(g,[-X+dx,-D],[X-dx,-D],band)
    rule(g,[X-dx,-D],[X,0],band)
 }else{
    const points=[[-X,-D],[-1.357,.077],[1.357,.077],[X,-D]]
    for(let i=0;i<3;i++)rule(g,points[i],points[i+1],band)
    if(ext)grilleSlot(g,w,H)
 }
}
function grilleSlot(g,w,H){
 level(g,184,()=>{
   row(3,.654,x=>{
      skin(g,x,H-.788,.164,.374,.326,0x696963,shade)
      lip(g,x,H-.844,.243,.427,.066,.196,white)
   })
 })
}

export function colleges(ctx){
 for(const [id,n] of plans){
   const g=craft(ctx,id,'college-'+id),p=collegeColour(n)
   const b=buildings[id],arms=undergraduatePlan(b,n)
   for(const S of arms){
      const {A,B,C,D,N,entry,first,last}=S
      const pitch=len(A,B)/N,bPitch=len(C,D)/N
      for(let j=0;j<N;j++){
         const high=raised(S,j)
         const f=(j+.5)/N
         let dx
         g.frame(...point(A,B,f),dir(A,B),()=>{
            dx=south(ctx,g,pitch,p,j,high,j===entry,j<N*.5)
            finishGable(g,pitch,p,high,p.fold,dx)
         })
         g.frame(...point(C,D,f),dir(D,C),()=>{
            northFace(ctx,g,bPitch,p,j,high,j===entry,n>7)
            finishGable(g,bPitch,p,high,n>7?.749:.216)
         })
         foldedRoof(g,S,p,j,dx)
      }
      if(first)rule(g,C,A,w=>gable(ctx,g,w,p,-1))
      if(last)rule(g,B,D,w=>gable(ctx,g,w,p,1))
   }
   g.emit()
 }
}
