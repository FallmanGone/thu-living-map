// Small monuments with independent point locations, rather than building polygons.
// Field notes, dating and photographic sources are documented in research/memory.md.
import {Builder,Collection} from './geometry.js'

const P=Math.PI,H=P/2,T=P*2,S=[-1,1],cos=Math.cos,sin=Math.sin
const pale=0xe2dbcc, stone=0xbdb5a8, granite=0xa79d91, warm=0xc8bca7, white=0xe9e3d7
const charcoal=0x46474a,dark=0x363d40,bronze=0x585340,gold=0xe3bd73
const red=0x9d4434,green=0x286059,teal=0x447969,ink=0x394859,tile=0x606367
const yAxis=-.0716
// Keep the tall canopy to either side of the subject. Remove trees sampled inside
// the monument, on its steps or across the principal short view from a footpath.
export const clearings=[
 [-511.24,64.57,3.82],[-537.1,64.5,1.57],[-76.44,112.19,2.08],
 [-197.96,-100.48,7.52],[-198.36,-93,6.24],[-199.2,-86,6.35],[-198.3,-78.26,5.38],
 [-229.12,-58.87,5.33],[-230.85,-53.3,5.41],[-232,-47.39,4.05],[-221.6,-59,5.35],
 [-202.96,-69.37,5.91],[-203,-61.94,5.4],[-202.6,-56.19,3.36],
 [-323.53,-68.89,3.25],[-285.77,-99.98,6.31],[-285.21,-106.5,7.37],
 [-183.39,118.39,4.91],[-175.3,119.2,5.41],
 [-255.53,228.55,4.75],[-255.4,234.7,5.73],[-256.5,241.5,5.29],
 [84.21,-258.48,5.22],[-479,113.86,5.14],[-481,121.3,6.53],[-483.72,127.56,5.44],
 [-583.07,89.55,4.26],[-581.85,99.29,6.55],
 [-395.7,-190.02,4.3],[-77.6,127.04,3.8],[-72.38,-32.99,5.7],[-78.89,95.59,4.8],
 [-72.42,-24.74,5.7],[-73.68,-17,4.4],[-80.13,102.51,5.36],[-81.61,110.02,3.96],
 [-582.3,108.05,4.67],[-582.63,115.41,3.36]
]

function block(g,y,w,h,d,c=stone,z=0,x=0,k='stone'){g.box(x,y,z,w,h,d,c,0,k)}
function plate(g,x,y,z,w,h,c,k='stone'){
 g.quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],c,k)
}
function disc(g,x,y,z,r,c,n=24,k='paving'){
 for(let j=0;j<n;j++){
   const a=T*j/n,b=T*(j+1)/n
   g.tri([x,y,z],[x+r*cos(b),y,z+r*sin(b)],[x+r*cos(a),y,z+r*sin(a)],c,k)
 }
}
function vertical(g,str,x,y,z,h,c){
 // Store a whole inscription in one atlas slot. A row of equal-width Chinese
 // glyphs can be addressed columnwise, keeping texture headroom for buildings.
 if(!g.buf.signs)return
 const n=[...str].length,w=h/n
 const [l,b,r,,,t]=g.buf.signs.add(str),buf=g.buf.get('sign',true)
 for(let i=0;i<n;i++){
   const x1=x-.53*w,x2=x+.53*w,y1=y+h/2-(i+1)*w,zz=z+.016
   const u=l+(r-l)*(.023+.954*i/n),v=l+(r-l)*(.023+.954*(i+1)/n)
   buf.face(g.p([x1,y1,zz]),g.p([x2,y1,zz]),g.p([x2,y1+w,zz]),g.p([x1,y1+w,zz]),c,'plain',[u,b,v,b,v,t,u,t])
 }
}
function line(g,v,r,c,n=5,k='stone'){
 for(let i=1;i<v.length;i++)g.beam(v[i-1],v[i],r,c,n,k)
}
// A tapered rectangular stone. Each row gives y, full width and full depth.
function mould(g,rows,c=stone,k='stone'){
 let last
 for(const [y,w,d=w] of rows){
   const p=[[-w/2,y,d/2],[w/2,y,d/2],[w/2,y,-d/2],[-w/2,y,-d/2]]
   if(last)for(let i=0;i<4;i++)g.quad(last[i],last[(i+1)%4],p[(i+1)%4],p[i],c,k)
   last=p
 }
 g.quad(...last,c,k)
}
// Horizontal sections of an intentionally faceted, static stone carving.
function carve(g,rows,c,n=8,k='stone',cut=0){
 let prev
 for(let i=0;i<rows.length;i++){
   const [y,w,d,x=0,z=0]=rows[i]
   const next=Array.from({length:n},(_,j)=>{
     const a=T*(j+.5)/n,r=1+cut*(.57*sin(j*1.46+i*.6)+.4*cos(j*3.4-i))
     return [x+w*cos(a)*r,y,z+d*sin(a)*r]
   })
   for(let j=0;j<n;j++){
     const l=(j+1)%n
     if(!prev)g.tri([x,y,z],next[j],next[l],c,k)
     else g.quad(prev[j],next[j],next[l],prev[l],c,k)
     if(i===rows.length-1)g.tri([x,y,z],next[l],next[j],c,k)
   }
   prev=next
 }
}
function rock(g,x,y,z,w,h,d,c,k='rock'){
 carve(g,[[y-h*.13,w*.74,d*.67,x,z],[y+h*.4,w,d,x,z],[y+h,.62*w,d*.6,x+w*.09,z+d*.09]],c,6,k,.24)
}
function bush(g,x,y,z,r,h,j){
 if(g.garden){
   g.garden.hedge(g,['spiraea','box','yew','privet'][j%4],x,z,r*.54+h*.36,.658*j,y-.083)
   return
 }
 rock(g,x,y,z,r,h,r*.81,[0x617942,0x6a854e,0x50694a,0x8e9c4a,0x758847][j%5],'bush')
}
function smallBoulders(g,sites){
 sites.forEach(([x,z,y,r,h],i)=>rock(g,x,y,z,r,h,r*.81,[0x958f80,0xb3a897,0xafa394,0x867e75][i%4]))
}
function engraved(g,x,y,z,w,h,n,c){
 // At map resolution hint at the lines of text without inventing an inscription.
 for(let q=0;q<n;q++){
   const t=(q+.5)*w/n-w/2
   const cut=q===0?.19:q%7===3?.08:.02
   plate(g,x+t,y+h*cut,z,w/n*.36,h*(1-cut),c)
 }
}
// The sundial is one object. Both nearby OSM pins refer to the same memorial.
function sundial(g){
 g.frame(0,0,yAxis,()=>{
   block(g,.04,5.55,.138,2.89,granite,.05)
   block(g,.166,5.52,.072,2.86,warm,.05,0,'paving')
   g.detail(()=>{
     for(const x of [-2.1,-1.35,-.68,.68,1.35,2.1])g.flat(x,.247,.05,.017,2.83,granite)
     for(const z of [-.66,.06,.75])g.flat(0,.247,z,5.5,.019,granite)
   })
 })
 // The slab follows the path. The astronomical instrument itself faces true north.
 block(g,.235,1.24,.062,1.24,stone)
 mould(g,[[.296,1.22],[.36,1.22],[.41,1.13],[.48,1.13],[.52,1.22],[.61,1.22],[.64,1.13]],pale)
 mould(g,[[.639,.98],[.796,.98],[.89,.83],[1.019,.911],[1.27,.72],[1.62,.566],[1.95,.493]],0xd5c9b5)
 block(g,1.934,.584,.093,.584,pale)
 g.cyl(0,2.023,0,.193,.117,.134,stone,10,'stone')
 const phi=40*Math.PI/180,s=sin(phi),c=cos(phi),R=.246
 const uv=(x,t,b)=>[x,2.203+t*c+b*s,t*s-b*c]
 const rim=(r,a,h)=>uv(cos(a)*r,sin(a)*r,h)
 for(let j=0;j<24;j++){
   let a=j*T/24,b=(j+1)*T/24
   for(let q of S)g.tri(uv(0,0,.028*q),rim(R,a,.028*q),rim(R,b,.028*q),q>0?0xd8d0bf:0xb8af9c,'stone')
   g.quad(rim(R,a,-.028),rim(R,a,.028),rim(R,b,.028),rim(R,b,-.028),pale,'stone')
 }
 g.beam(uv(0,0,-.31),uv(0,0,.34),.018,bronze,7,'metal')
 g.detail(()=>{
   for(let j=0;j<48;j++){
     const a=j*T/48
     for(const n of S)g.quad(rim(j%4?.19:.132,a-.027,.033*n),rim(.232,a-.023,.033*n),rim(.232,a+.023,.033*n),rim(j%4?.19:.132,a+.027,.033*n),bronze)
   }
   for(let j=0;j<4;j++)g.frame(0,0,j*H,()=>{
     for(const q of S){
       line(g,[[q*.197,1.919,.274],[q*.234,1.788,.29],[q*.251,1.601,.326],[q*.312,1.33,.371],[q*.413,1.073,.449],[q*.389,.984,.485],[q*.328,.953,.49],[q*.267,1.014,.49],[q*.318,1.058,.49]],.049,pale)
       line(g,[[q*.023,1.795,.327],[q*.088,1.886,.3],[q*.158,1.887,.29],[q*.181,1.801,.305],[q*.117,1.771,.315]],.024,pale)
     }
     let edge=[]
     for(let i=0;i<=22;i++){
       const a=i*T/22,y=1.376+.241*sin(a)
       edge.push([.222*cos(a),y,.382-(y-1.376)*.222])
       if(i)g.tri([0,1.376,.382],edge[i-1],edge[i],0xe7ddc9,'stone')
     }
     line(g,edge,.023,pale,5)
     if(j===0||j===1){
       const str=j===0?'行勝於言':'庚申級立'
       for(let i=0;i<4;i++){
         const y=1.376+(i%2?-.073:.073)
         g.sign(str[i],i<2?.073:-.073,y,.405-(y-1.376)*.222,.137,.146,0x705a42)
       }
     }else{
       const str=j===2?['FACTA','NON VERBA']:['CLASS OF','1920']
       g.sign(str[0],0,1.433,.397,.291,.086,0x745e45)
       g.sign(str[1],0,1.322,.421,.301,.088,0x735e45)
     }
   })
 })
}

// One ruled sector for each side. Both rise along the ridge and reflex at
// the corners are built into the surface, so all four views read correctly.
function canopy(g,sides,over,base,rise,ceramic){
 const m=sides,a=P/m
 const profile=[[1,0],[.8,.075],[.57,.24],[.36,.463],[.178,.76],[.052,1]]
 const shade=ceramic?0x415a54:0x50575c,cap=ceramic?0x547363:0x85837c
 const vertex=(k,t,off=0,depth=0)=>{
   const [r,h]=profile[k],lift=(.5+.075*(sides===4))*r*r*t*t
   return [(over*r+depth)*sin(a)*t,base+h*rise+lift+off,(over*r+depth)*cos(a)]
 }
 for(let i=0;i<m;i++)g.frame(0,0,i*T/m,()=>{
   for(let j=-3;j<3;j++){
     const s=j/3,t=(j+1)/3
     for(let k=0;k<profile.length-1;k++){
       g.quad(vertex(k,s),vertex(k,t),vertex(k+1,t),vertex(k+1,s),ceramic?0x4a635b:tile,'tile')
     }
     g.quad(vertex(0,s),vertex(0,t),vertex(0,t,-.117),vertex(0,s,-.117),cap,'tile')
     g.quad(vertex(0,s,-.117),vertex(0,t,-.117),vertex(0,t,-.201,-.048),vertex(0,s,-.201,-.048),red,'wood')
     g.quad(vertex(0,s,-.198,-.039),vertex(0,t,-.198,-.039),vertex(2,t,-.234),vertex(2,s,-.234),green,'wood')
     g.tri(vertex(2,s,-.232),vertex(2,t,-.232),[0,base-.105,0],0x674036,'wood')
   }
   const ridge=profile.map((_,k)=>vertex(k,1,.053))
   ridge.unshift(vertex(0,1,.127,.153))
   line(g,ridge,.101,cap,5,'tile')
   g.detail(()=>{
     const n=sides===4?29:19
     for(let j=1;j<n;j++){
       const v=-1+2*j/n,l=1.06/n
       // Tile rolls and painted rafter ends are planes; no hidden cylinders.
       for(let k=0;k<3;k++)g.quad(vertex(k,v-.014,.017),vertex(k,v+.012,.017),vertex(k+1,v+.012,.017),vertex(k+1,v-.014,.017),shade,'tile')
       g.quad(vertex(0,v-l*.5,-.039,.013),vertex(0,v+l*.5,-.039,.013),vertex(0,v+l*.5,-.095,.013),vertex(0,v-l*.5,-.095,.013),0xafa89a)
       g.quad(vertex(0,v-l*.56,-.222,-.116),vertex(0,v+l*.56,-.222,-.116),vertex(2,v+l*.56,-.26),vertex(2,v-l*.56,-.26),teal)
     }
     const [x,y,z]=vertex(0,1,.18)
     g.cyl(x,y,z,.125,.075,.154,cap,6,'tile')
     g.beam([x,y+.082,z],[x*1.047,y+.301,z*1.047],.052,cap,5,'tile')
   })
 })
 const y=base+rise-.03
 g.cyl(0,y,0,.29,.225,.176,cap,m,'tile')
 if(m===6){
   g.cyl(0,y+.139,0,.157,.212,.189,cap,8,'tile')
   g.cyl(0,y+.325,0,.215,.144,.113,cap,8,'tile')
   g.cyl(0,y+.438,0,.14,.045,.158,cap,8,'tile')
 }else{
   block(g,y+.158,.375,.162,.375,cap)
   block(g,y+.319,.418,.072,.418,shade)
 }
}
function structure(g,sides,r,y,height,paint,board){
 const a=P/sides,d=r*cos(a),w=2*r*sin(a),z0=y+height
 for(let i=0;i<sides;i++)g.frame(0,0,i*T/sides,()=>{
   const p=w*.5
   g.cyl(p,y,d,.206,.192,.156,stone,8,'stone')
   g.cyl(p,y+.151,d,.158,.142,height-.164,paint,8,'wood')
   block(g,z0-.527,w+.12,.416,.207,green,d,0,'wood')
   block(g,z0-.524,w+.16,.094,.258,red,d,0,'wood')
   block(g,z0-.189,w+.055,.107,.284,teal,d,0,'wood')
   block(g,z0-.463,w-.609,.233,.226,ink,d,0,'wood')
   g.detail(()=>{
     // Polychrome beam paintings, bracket arms and the open fret below.
     for(const q of S){
       plate(g,q*(w*.5-.365),z0-.424,d+.125,.29,.166,0xb48f5a)
       const v=.401*w
       g.quad([q*v,z0-.4,d+.133],[q*v*.86,z0-.346,d+.133],[q*.13*w,z0-.366,d+.133],[q*.26*w,z0-.412,d+.133],0xb9814e)
       block(g,z0-.34,.39,.108,.52,teal,d+.012,q*p,'wood')
       g.beam([q*p,z0-.593,d],[q*(p-.302),z0-.164,d+.276],.082,green,4,'wood')
       block(g,z0-.234,.329,.079,.508,red,d+.027,q*(p-.12),'wood')
     }
     plate(g,0,z0-.417,d+.136,w*.27,.144,0xd1a16a)
     if(sides===6||paint===red){
       for(let j=0;j<3;j++)block(g,z0-.822+j*.121,w,.04,.087,red,d,0,'wood')
       for(let j=0;j<=10;j+=2){
         const x=(j-5)*w/12
         block(g,z0-.807,.037,.282,.06,paint,d,x,'wood')
         block(g,z0-.745,.16,.038,.059,teal,d,x+.089,'wood')
       }
     }
   })
   if(i===0||i===Math.floor(sides/2)){
     const width=board.length===3?1.33:1.369
     const bz=d+.189,by=z0-.706
     block(g,by-.282,width+.061,.563,.09,0xb49258,bz,0,'wood')
     block(g,by-.25,width,.5,.106,0x302f32,bz,0,'wood')
     g.detail(()=>g.sign(board,0,by,bz+.06,width*.748,.384,0xf5cf87))
   }
 })
}
function bell(g,y){
 // The lip has six shallow scallops. The open underside and concentric bands
 // distinguish this suspended bronze bell from a covered lamp.
 const rows=[[.596,0],[.562,.113],[.473,.331],[.441,.968],[.416,1.208],[.35,1.29],[.157,1.364]]
 const pt=(j,a,dt=0)=>[cos(a)*(rows[j][0]+dt),y+rows[j][1]+(j<2?.063*cos(6*a):0),sin(a)*(rows[j][0]+dt)]
 for(let i=0;i<24;i++){
   const a=T*i/24,b=T*(i+1)/24
   for(let j=0;j<rows.length-1;j++)g.quad(pt(j,a),pt(j,b),pt(j+1,b),pt(j+1,a),j===0?0xb19551:0x847040,'metal')
   g.quad(pt(0,a),pt(0,b),pt(0,b,-.059),pt(0,a,-.059),0x856f42,'metal')
   g.quad(pt(0,a,-.059),pt(0,b,-.059),pt(3,b,-.07),pt(3,a,-.07),0x3a3933)
 }
 g.cyl(0,y+1.311,0,.158,.073,.418,bronze,8,'metal')
 g.detail(()=>{
   for(const [h,r] of [[.32,.487],[.389,.482],[.845,.46],[.92,.455],[1.017,.446]])g.cyl(0,y+h,0,r,r-.002,.025,0x8d774c,16,'metal')
   for(let i=0;i<8;i++)g.frame(0,0,T*i/8,()=>line(g,[[0,y+.394,.487],[0,y+.827,.463]],.015,0xa09065,4,'metal'))
 })
}
// A broad irregular cone with a flat crown. Height is varied by sector only
// where it cannot break through the central stone flight.
function terrace(g,rX,rZ,y,shelf,base,stairWidth,n,plants){
 let ring=0
 const sectors=21,stepRise=(y-.105)/n,deep=(rZ-shelf)/n
 let prev
 for(const f of [0,.23,.65,1]){
   const pts=[]
   for(let i=0;i<sectors;i++){
     let a=i*T/sectors
     const wobble=f*(.096*sin(a*5+.3)+.067*cos(a*3.5-.2))
     const x=cos(a)*(shelf+(rX-shelf)*f)*(1+wobble),z=sin(a)*(shelf+(rZ-shelf)*f)*(1+wobble)
     const h=(y-base)*(1-f)+.006
     const Y=f===1?-.046:h+(Math.abs(x)>stairWidth&&f!==0?.23*sin(a*8)*f:0)
     pts.push([x,Y,z])
   }
   for(let j=0;j<sectors;j++){
     let k=(j+1)%sectors
     if(prev)g.quad(prev[j],prev[k],pts[k],pts[j],plants?0x71814b:0xa09981,plants?'bush':'rock')
     else g.tri([0,y-base,0],pts[j],pts[k],plants?0x737f4f:0xa49e89,plants?'bush':'rock')
   }
   if(plants&&prev&&g.garden)hillside(g,prev,pts,ring++)
   prev=pts
 }
 for(let j=0;j<n;j++){
   const h=y-j*stepRise,z=shelf+(j+.5)*deep
   block(g,h-stepRise-.31,stairWidth,stepRise+.306,deep+.021,j%3===0?0xbbb2a1:0xc5bdad,z)
 }
 for(const q of S){
   const X=q*(stairWidth*.5+.076)
   g.beam([X,y+.042,shelf-.09],[X,.188,rZ-.002],.145,granite,4,'stone')
   g.detail(()=>{
     for(let j=0;j<6;j++){
       const f=(j+.413)/6,z=shelf+(rZ-shelf)*f,x=q*(stairWidth/2+.55+g.rand()*.44)
       const Y=(y-base)*(1-f)-.21,r=.36+g.rand()*.44
       rock(g,x,Y,z,r,.35+g.rand()*.34,r*.88,j%2?granite:0x968b7b)
       if(plants&&j%3!==2)bush(g,x+q*.37,Y+.22,z+.078,.76+g.rand()*.29,.745+g.rand()*.51,j)
     }
   })
 }
}
// Populate the actual triangular faces of the hill. The world space
// positions must still fit the steps when seen from the back in winter.
function hillside(g,inner,outer,ring){
 const garden=g.garden
 let seed=93265+ring
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const group=['hosta','grass','sedge','fern','salvia','daisy']
 const n=inner.length
 const mix=(p,q,r,u,v)=>p.map((x,i)=>x*(1-u-v)+q[i]*u+r[i]*v)
 for(let j=0;j<n;j++){
   const k=(j+1)%n
   for(let i=0;i<[4,7,10][ring];i++){
     const u=rand(),v=rand()
     const [x,y,z]=u+v<1 ? mix(inner[j],inner[k],outer[k],u,v) :
       mix(outer[k],inner[j],outer[j],1-v,u+v-1)
     if((z>0&&Math.abs(x)<1.69)||Math.hypot(x,z)<2.964)continue
     const hollow=cos(.89*x+.516*z)+.49*sin(z*1.879-.59*x)
     const h=rand(),turn=rand()*T
     if(hollow<-.662&&i%2){
       if(h<.482)garden.stone(g,x,z,.46+.753*rand(),turn,y-.19,j%3)
       else garden.hedge(g,'spiraea',x,z,.819+.664*rand(),turn,y-.227)
     }else if(hollow>.67&&h>.799)
        garden.hedge(g,group[4+j%2],x,z,1.2+.74*rand(),turn,y-.111)
     else if(h>.122)
        garden.hedge(g,group[(hollow>.479?i:i%3+1)%4],x,z,1.01+rand()*.803,turn,y-.12)
   }
 }
}
function wen(g){
 const h=3.978
 terrace(g,9.94,12.76,h,2.719,.53,2.13,22,true)
 g.cyl(0,h-.744,0,2.812,2.791,.62,0x988d7f,6,'stone')
 g.cyl(0,h-.159,0,2.895,2.895,.159,warm,6,'stone')
 block(g,h-.129,2.31,.129,.5,warm,2.49)
 g.detail(()=>{
   // The dressed capstones come slightly forward of the rough foot.
   for(let j=0;j<6;j++)g.frame(0,0,(j+.5)*T/6,()=>{
     for(let i=-1;i<=1;i++)block(g,h-.251,.953,.109,.108,0x887868,2.417,i*.961)
     block(g,h-.477,2.813,.067,.097,0xae9a85,2.402)
   })
 })
 // The plinth is unchanged. The six hips, opening under the eave and
 // bronze mouth need to read separately at the map's 30 degree pitch.
 structure(g,6,2.346,h,4.203,0xb14830,'亭聞')
 canopy(g,6,3.847,h+4.231,2.061,false)
 bell(g,h+1.846)
 // An iron suspension, visible beneath the rafters from both approaches.
 block(g,h+3.478,4.081,.185,.142,0x723c32,0,0,'wood')
 g.detail(()=>{
   for(const i of [1,2,4,5])g.frame(0,0,i*T/6,()=>{
     block(g,h+.392,2.164,.096,.38,0x84432e,1.959,0,'wood')
     for(const q of S)block(g,h,.131,.413,.281,0x713427,1.961,.603*q,'wood')
   })
   // A few branching sprays in the undergrowth, low enough to leave the bell visible.
   for(const q of S)for(let j=0;j<7;j++){
     const x=q*(1.91+g.rand()*1.51),z=4.72+g.rand()*4.59,y=(h-.7)*(1-(z-2.72)/10.04)-.1
     let tip=[x+q*.41,y+.91,z-.191]
     g.beam([x,y-.56,z],tip,.026,0x705a46,4,'bark')
     for(let i=-1;i<=1;i++){
       let X=tip[0]+i*.17,Y=tip[1]-i*i*.095
       g.tri([X-.103,Y-.128,tip[2]],[X+.11,Y-.066,tip[2]+.08],[X,Y+.113,tip[2]],0xe7c655,'bush')
     }
   }
 })
}
function ziqing(g){
 const h=.805
 terrace(g,3.423,4.236,h,2.193,.34,1.12,5,false)
 block(g,.01,4.62,h-.087,4.62,granite)
 block(g,h-.084,4.713,.084,4.713,warm)
 structure(g,4,2.677,h,3.056,green,'亭清自')
 canopy(g,4,4.22,h+3.11,1.828,false)
 for(let j=0;j<4;j++)g.frame(0,0,H*j,()=>{
   let open=j===0||j===2
   for(let q of (open?S:[0])){
     const w=open?1.65:4.512,x=q*1.417
     block(g,h,w,.668,.351,0xbeb6a7,2.116,x)
     block(g,h+.629,w+.039,.105,.405,0xcfc7b7,2.116,x)
     g.detail(()=>{
       plate(g,x,h+.111,2.3,w*.769,.441,granite)
       plate(g,x,h+.135,2.314,w*.74,.392,0xc7bda9)
       for(const s of S)g.quad([x,h+.243,2.326],[x+s*.132,h+.346,2.326],[x,h+.462,2.326],[x+s*.037,h+.346,2.326],granite)
     })
   }
 })
 smallBoulders(g,[[-2.19,2.36,.014,.835,.716],[1.62,2.773,0,.782,.449],[-1.08,3.02,0,.559,.39],[2.54,1.51,0,.561,.695]])
 // The standing marker is a separate thin, rough, asymmetrical rock.
 g.frame(2.794,2.95,-.059,()=>{
   carve(g,[[.02,.469,.321],[.327,.46,.25],[1.184,.367,.173,.054],[1.787,.216,.141,.124],[2.097,.052,.078,.144]],0x989789,7,'stone',.153)
   g.detail(()=>engraved(g,0,.306,.272,.602,.831,10,0x6a695c))
 })
}
// Batch nearby objects together. Each area is frustum-culled as a whole and
// adds its inscription layer only at scales where a visitor can read it.
export function memory(add,signs,{island=true,garden}={}){
 const groups=[
   [[-197.96,-100.48,.107,wen],[-229.12,-58.87,.097,ziqing],
    [-202.96,-69.37,-.063,wenRelief],[-323.53,-68.89,-.653,zhu],[-285.77,-99.98,P-.071,heroes]],
   [[-135.04,90.6,0,sundial],[-183.39,118.39,-H-.049,wang],[-255.53,228.55,-.087,redTablet],
    [-77.6,127.04,P-.06,ding],[-72.38,-32.99,.13,mountain],[-78.89,95.59,.218,insight]],
   [[-479,113.86,-.159,confucius],[-583.07,89.55,-.763,wu],[-582.33,100.846,.134,hange]],
   [[-395.7,-190.02,-.067,sport]],
   [[84.21,-258.48,.773,whiteTablet]]
 ]
 for(const [i,sites] of groups.entries()){
   if(!island&&i===2)continue
   const buf=new Collection(signs),g=new Builder(buf)
   g.garden=garden
   for(const [x,z,a,fn] of sites)g.frame(x,z,a,()=>fn(g))
   links(g,i)
   buf.emit((geo,kind,close)=>add(geo,kind,close?(kind==='sign'?166:225):false))
 }
}

// Static, unarticulated silhouettes. Read each sculpture from its stone, supporting
// form, drapery, outline, pose and group setting. There are no faces or skin.
function head(g,x,y,z,s,c){
 carve(g,[[y-.177*s,.093*s,.109*s,x,z],[y-.069*s,.143*s,.152*s,x,z+.018*s],[y+.104*s,.146*s,.152*s,x,z],[y+.179*s,.086*s,.085*s,x,z-.018*s]],c,7,'stone',.051)
}
function angular(g,pts,r,c){
 for(let i=1;i<pts.length;i++)g.beam(pts[i-1],pts[i],Array.isArray(r)?r[i-1]:r,c,7,'stone')
}
// The red marble figure and the long, offset, black screen form one composition.
function wenRelief(g){
 const c=0xb87c64
 g.flat(.83,.054,1.34,9.01,5.41,0xb1a696,0,'paving')
 block(g,.036,9.4,.611,.419,0x918678,-.847,.825)
 block(g,.633,9.54,.116,.476,stone,-.847,.825)
 block(g,.055,3.57,.354,.262,charcoal,-.529,.487)
 block(g,.37,4.354,2.835,.295,0x454749,-.506,.904)
 block(g,.047,1.98,.286,1.82,0x4d4e4d,.249)
 carve(g,[[.329,.843,.72,0,.221],[.793,.754,.604,.003,.205],[1.336,.648,.53,.052,.144],[1.554,.531,.42,.032,.013],[1.938,.459,.371,-.018,-.012],[2.412,.531,.336,-.032,.045],[2.589,.281,.25,-.04,.089]],c,8,'stone',.142)
 angular(g,[[-.328,2.341,.104],[-.495,1.898,.396],[-.363,2.318,.56]],[.189,.155],c)
 angular(g,[[.35,2.36,.071],[.475,1.958,.145],[.198,1.574,.543]],[.191,.155],c)
 head(g,-.054,2.823,.116,1.64,0xbf846b)
 g.detail(()=>{
   angular(g,[[.289,1.67,.416],[.081,1.523,.678]],.104,0xc08a70)
   angular(g,[[-.397,2.25,.555],[-.284,2.442,.532]],.111,c)
   g.beam([-.351,2.324,.551],[-.167,2.706,.356],.036,0x97654f,5,'stone')
   for(let j=0;j<4;j++)plate(g,.904,.371+j*.712,-.348,4.34,.016,0x3f4141)
   for(let j=0;j<6;j++)plate(g,-.55+j*.725,.392,-.346,.014,2.778,0x333b3c)
   g.sign('闻一多先生',0,.194,1.16,1.049,.15,gold)
   for(const [j,t] of ['诗人主要的天赋是爱','爱他的祖国爱他的人民','闻一多'].entries())vertical(g,t,2.523-j*.505,2.791-t.length*.083,-.353,t.length*.164,0xd3b179)
   for(let q of S)for(let i=0;i<3;i++)bush(g,q*(2.75+i*.57)+.93,.11,-1.36,.56,.75+i*.11,i)
 })
}
function zhu(g){
 const c=0xdbd6c7
 disc(g,0,.071,0,1.287,0xa79b88,10)
 rock(g,0,.065,-.192,.55,.671,.531,0x938676)
 carve(g,[[.151,.425,.339,0,.474],[.244,.407,.335,0,.47],[.786,.353,.453,.014,.197],[.872,.327,.52,.009,.188],[.999,.301,.246,.021,-.11],[1.467,.327,.219,.038,-.114],[1.596,.189,.128,.037,-.089]],c,10,'stone',.07)
 angular(g,[[-.18,1.461,-.026],[-.312,1.194,.098],[-.349,.936,.473]],[.104,.083],c)
 angular(g,[[.246,1.459,-.085],[.323,1.094,-.058],[.405,.752,.087]],[.119,.109],c)
 head(g,.033,1.758,-.027,1.042,c)
 g.detail(()=>{
   for(let q of S){
     angular(g,[[q*.154,.208,.615],[q*.14,.164,.914]],.098,c)
     line(g,[[q*.284,.751,.541],[q*.271,.545,.671],[q*.289,.239,.693]],.029,0xc6bcaa)
   }
   rock(g,-.774,.04,-.19,.39,.351,.346,granite)
   rock(g,.611,.03,-.376,.35,.394,.287,stone)
 })
}
function confucius(g){
 const c=0xe2dbca
 g.flat(0,.055,.45,4.23,4.39,granite,0,'paving')
 block(g,.033,2.073,.296,1.691,charcoal)
 block(g,.321,1.918,.111,1.588,0x67645e)
 carve(g,[[.432,.754,.643],[.693,.65,.49],[1.092,.503,.394],[2.326,.437,.342],[2.733,.57,.323],[2.904,.237,.21]],c,9,'stone',.117)
 for(const q of S){
   carve(g,[[1.383,.091,.219,q*.423,.177],[1.623,.173,.265,q*.412,.18],[2.22,.242,.328,q*.449,.208],[2.673,.189,.243,q*.352,.121],[2.778,.108,.124,q*.342,.079]],0xd6cebb,7,'stone',.07)
   angular(g,[[q*.494,2.214,.245],[q*.229,2.501,.514],[q*.047,2.524,.511]],.168,c)
 }
 head(g,0,3.083,.046,1.401,c)
 g.cyl(0,3.241,-.033,.154,.09,.131,0xd1c7b2,7,'stone')
 g.detail(()=>{
   for(let q of S)line(g,[[q*.194,2.871,.138],[q*.217,2.44,.303],[q*.223,1.292,.361],[q*.362,.75,.364]],.04,pale)
   carve(g,[[2.548,.028,.056,.014,.509],[2.895,.126,.11,0,.255],[2.99,.166,.091,0,.19]],0xc7bda9,7)
   for(let q of S)for(let j=0;j<3;j++)bush(g,q*(1.595+j*.456),.02,-.998+j*.134,.693,.72+j*.145,j)
 })
}
function wu(g){
 const c=0xbd8265
 disc(g,0,.056,0,1.748,0xaba191,16)
 carve(g,[[.041,.813,.558],[.201,.777,.59],[.608,.719,.496],[1.374,.596,.436],[1.89,.53,.33],[2.366,.477,.295],[2.492,.249,.213]],c,8,'stone',.128)
 angular(g,[[-.359,2.226,.119],[-.447,1.842,.201],[-.244,1.766,.497]],[.152,.133],c)
 angular(g,[[.365,2.245,.088],[.511,1.742,.146],[.47,1.379,.272]],[.168,.138],c)
 head(g,.041,2.704,.044,1.299,c)
 g.detail(()=>{
   line(g,[[-.432,1.926,.514],[.037,2.217,.461]],.122,0xc99678,6)
   line(g,[[-.412,1.896,.523],[.048,2.193,.477]],.09,0xd4a68b,6)
   for(let q of S)bush(g,1.08*q,.02,-.737,.597,.629,q+1)
 })
}
function sport(g){
 const c=0xc7967e
 g.flat(0,.047,.84,5.04,5.31,stone,0,'paving')
 block(g,.048,1.831,.192,1.413,0x525154)
 carve(g,[[.24,.531,.438,0,.026],[.71,.496,.409,0,-.015],[1.074,.389,.372,0,-.048]],0x9a6f59,8,'stone',.157)
 carve(g,[[.993,.371,.307,0,-.044],[1.343,.283,.246,0,-.068],[1.829,.393,.242,0,-.062],[1.966,.186,.172]],c,8,'stone',.084)
 angular(g,[[-.283,1.794,-.028],[-.559,1.572,.031],[-.376,1.294,.22]],[.125,.106],c)
 angular(g,[[.337,1.77,-.065],[.405,1.408,.121],[.174,1.159,.426]],[.122,.087],c)
 for(let q of S)angular(g,[[q*.19,1.093,.002],[q*.266,1.018,.409],[q*.152,.446,.436],[q*.096,.356,.572]],[.159,.112,.094],c)
 head(g,0,2.106,.013,1.106,c)
 g.detail(()=>{
   g.sign('马约翰先生',0,.152,.708,.769,.125,gold)
   for(let q of S)for(let i=0;i<4;i++)bush(g,q*(1.444+i*.546),.036,-1.28,.541,.62+g.rand()*.24,i)
 })
}
// The memorial seen from the north bank has the names on a separate, low wall.
// Keep the shape of the original unquarried slab. Never synthesize personal names.
function heroes(g){
 g.flat(0,.071,2.964,10.97,6.81,stone,0,'paving')
 block(g,.037,8.589,1.203,4.376,0x9d9586,-.475)
 block(g,1.225,8.757,.183,4.491,0xbdb5a6,-.475)
 block(g,1.391,7.872,.086,3.821,0x756e42,-.492,0,'bush')
 block(g,.262,6.512,.793,.042,0x414144,1.784)
 carve(g,[[1.456,.84,.408],[2.377,.954,.448,-.03],[3.425,.809,.378,-.162],[3.58,.495,.297,-.396]],0x7a7162,8,'rock',.179)
 g.detail(()=>{
   vertical(g,'祖国儿女',.093,2.488,.422,1.236,gold)
   vertical(g,'清华英烈',-.313,2.488,.422,1.236,gold)
   engraved(g,0,.39,1.812,5.991,.435,65,0x807365)
   plate(g,0,.91,1.812,3.755,.039,0x948971)
   for(let i=-5;i<=5;i++)bush(g,i*.67,1.47,.937,.457,.316+g.rand()*.31,i+6)
   for(let q of S)for(let j=0;j<3;j++)bush(g,q*3.419,1.47,-.069-j*.711,.628,.484+g.rand()*.32,j)
 })
}
function wang(g){
 g.flat(.288,.064,.387,4.524,4.42,0x9a9388,0,'paving')
 mould(g,[[.059,1.532,.994],[.128,1.532,.994],[.162,1.491,.933],[.218,1.468,.927],[.31,1.263,.717],[.558,1.263,.717],[.645,1.482,.862],[.731,1.53,.906]],stone)
 block(g,.73,1.176,.291,.436,0xccc3b4)
 block(g,1.006,1.076,2.422,.307,0xb4b2a9)
 g.detail(()=>{
   for(let j=0;j<6;j++)block(g,.094+.024*j,1.542-j*.009,.014,.998-j*.009,granite)
   for(let i=-5;i<=5;i++)plate(g,i*.119,.223,.448,.02,.06,granite)
   vertical(g,'海寧王靜安先生紀念碑',0,2.304,.16,1.965,0x504c46)
   g.frame(0,0,P,()=>{
     vertical(g,'海寧王先',.075,3.035,.16,.63,0x505251)
     vertical(g,'生碑銘',-.075,3.035,.16,.536,0x505251)
     engraved(g,0,1.217,.16,.875,1.401,17,0x837e74)
   })
   for(let q of S){
     block(g,.409,.435,.113,1.609,stone,.032,q*1.604)
     for(let k of S)block(g,.072,.295,.342,.183,granite,.032+k*.488,q*1.604)
     bush(g,q*2.451,.022,-1.411,.75,.602,q+2)
   }
 })
}
function redTablet(g){
 block(g,.033,5.531,.263,2.968,0x85786a)
 block(g,.299,5.592,.081,2.991,0xbab09f)
 block(g,.375,5.395,.086,2.811,0x777d4d,0,0,'bush')
 block(g,.421,3.175,1.999,.445,0xb9816d)
 g.flat(0,.047,2.896,5.52,3.32,stone,0,'paving')
 g.detail(()=>{
   for(let i=0;i<4;i++)vertical(g,['西山苍苍','南国荡荡','联合隽彦','大学泱泱'][i],.93-.62*i,1.477,.227,1.422,0x354943)
   g.frame(0,0,P,()=>{
     vertical(g,'西南联合大学',1.03,1.508,.231,1.398,0x465047)
     vertical(g,'纪念碑',.762,1.816,.231,.72,0x465047)
     engraved(g,-.332,.679,.229,1.859,1.402,13,0x806356)
   })
   for(let i=0;i<18;i++){
     const x=(i<9?i-4:i-13)*.56,z=(i<9?1:-1)*(.675+g.rand()*.246)
     rock(g,x,.45,z,.307+g.rand()*.244,.166+g.rand()*.341,.357,i%3===1?granite:stone)
   }
   for(let q of S)bush(g,2.17*q,.398,-.441,.551,.89,3)
 })
}
function whiteTablet(g){
 // Three fan-shaped platforms with broken edges lead southwest towards Kunming.
 for(let i=0;i<4;i++){
   let r=5.456-i*.652,t=6.98-i*1.294
   let ring=[[-3.207,-2.381],[2.933,-2.436],[r,t*.67],[r*.678,t*.926],[.801,t-.393],[-r*.265,t],[-r,t*.728]]
   g.slab([ring],-.023,.196+.156*i,[0xa79884,0xbbad9e,0xcbc5b8,0xbfb9a9][i],'stone')
 }
 disc(g,0,.649,0,2.356,0x998878,32)
 block(g,.645,2.44,.323,1.31,0xe3dcce)
 block(g,.965,2.421,4.26,.611,white)
 for(let q of S){
   block(g,.971,.196,4.279,1.356,white,0,1.11*q)
   block(g,4.729,2.045,.51,.391,white,q*.49)
   block(g,4.738,1.576,.322,.494,white,q*.658)
   block(g,4.849,1.433,.228,.303,pale,q*.864)
   g.frame(0,0,q===1?0:P,()=>{
     block(g,1.184,.779,2.868,.031,0x313434,.317)
     for(let j=0;j<15;j++){
       const a=P*j/15,b=P*(j+1)/15
       g.tri([0,4.052,.334],[.557*cos(a),4.052+.51*sin(a),.334],[.557*cos(b),4.052+.51*sin(b),.334],0x323639,'stone')
     }
     g.detail(()=>{
       engraved(g,0,1.31,.341,.684,2.642,19,0x71634e)
       g.sign('西南聯大',0,4.257,.338,.553,.196,gold)
     })
   })
   g.frame(0,0,q*H,()=>plate(g,0,1.32,1.218,.698,3.189,0x424445))
 }
 g.detail(()=>{
   for(let i=0;i<4;i++)bush(g,3.924-i*.497,.013,-1.913-i*.297,.617,.94+.118*i,i+1)
 })
}

// A pair of loop handles, four round legs and eleven pale posts. The latter
// count is intentional: the university had eleven departments in 1964.
function ding(g){
 const c=0x454a43,light=0x686853
 disc(g,0,.151,0,3.288,0xaba699,36,'stone')
 disc(g,0,.158,0,3.077,0xc7c4b9,36)
 block(g,.122,2.251,.255,1.65,white)
 mould(g,[[.371,1.755,1.27],[.469,1.755,1.27],[.473,2.053,1.41],[1.118,1.667,1.106]],0xe9e2d3)
 for(let q of S)for(let j of S){
   g.cyl(q*.534,1.111,j*.337,.126,.144,.792,c,8,'metal')
   block(g,1.6,.267,.244,.263,c,.344*j,.536*q,'metal')
 }
 mould(g,[[1.824,1.353,.949],[1.951,1.411,.999],[2.527,1.57,1.085],[2.631,1.578,1.102]],c,'metal')
 block(g,2.611,1.684,.062,1.176,0x616150,0,0,'metal')
 g.flat(0,2.681,0,1.509,1.008,0x2c3334)
 for(let s of S){
   let x=s*.64,pts=[]
   for(let i=0;i<=9;i++)pts.push([x,2.686+.321*sin(P*i/9),.253*cos(P*i/9)])
   line(g,pts,.073,c,6,'metal')
 }
 for(let j=0;j<11;j++)g.frame(0,0,T*j/11,()=>{
   g.cyl(0,.158,2.565,.188,.188,.404,pale,8,'stone')
   g.flat(0,.162,2.118,.071,1.914,0x9c9686)
 })
 g.detail(()=>{
   for(let q of S)g.frame(0,0,q===1?0:P,()=>{
     plate(g,0,2.393,.557,1.468,.159,light,'metal')
     g.sign(q===1?'清華世紀鼎':'自強不息厚德載物',0,2.282,.559,.851,.121,0xd0be8f)
     for(let j=-6;j<=6;j++){
       for(let i=0;i<(Math.abs(j)>4?5:2);i++){
         const x=j*.104,y=1.976+i*.087,z=.507+.008*i
         g.quad([x-.034,y,z],[x,y-.036,z+.032],[x+.034,y,z],[x,y+.035,z+.032],0x65695d,'metal')
       }
     }
     for(let s of S){
       g.cyl(s*.534,1.488,.337,.151,.151,.041,light,8,'metal')
       g.cyl(s*.534,1.56,.337,.151,.151,.031,light,8,'metal')
     }
   })
 })
}
function mountain(g){
 // A coarse pink granite fold and a fluid, triple stainless-steel stroke.
 disc(g,0,.065,0,1.757,0x766e5d,16,'stone')
 const p=[[-1.46,.057],[-.538,.057],[-.078,.69],[-.257,1.04],[.054,1.724],[.054,3.032],[-.555,2.106],[-.555,1.741],[-1.117,1.143],[-.906,.882]]
 for(let i=0;i<p.length;i++){
   const [x,y]=p[i],[u,v]=p[(i+1)%p.length]
   g.quad([x,y,.332],[u,v,.332],[u,v,-.341],[x,y,-.341],i%2?0xb98e7b:0xc49e88,'stone')
 }
 const poly=[[0,1,9],[1,2,9],[2,3,9],[9,3,7],[9,7,8],[7,3,4],[7,4,6],[6,4,5]]
 for(let q of S)for(let [i,j,k] of poly)g.tri([...p[i],q*.334],[...p[j],q*.334],[...p[k],q*.334],[0xac8070,0xbc8d7d,0xc19785][i%3],'stone')
 let pts=[[.018,2.32],[.249,2.29],[.436,2.204],[.555,2.031],[.595,1.859],[.575,1.613],[.59,1.413],[.693,1.283],[.891,1.131],[1.049,1.004],[1.104,.837],[1.113,.456],[1.187,.234],[1.318,.058]]
 for(let k=-1;k<=1;k++)line(g,pts.map(([x,y])=>[x,y,k*.145]),.083,k===0?0xadaea6:0x8a9899,6,'metal')
 g.detail(()=>{
   for(let i=0;i<16;i++)bush(g,1.677*cos(i*T/16),.013,1.417*sin(i*T/16),.437,.268+g.rand()*.319,i)
 })
}
function insight(g){
 // A low cast book tilted toward the path; an anonymous, raised mask on the cover.
 const pt=(x,y,z)=>[x,.598+y-.375*z,z]
 for(let i=0;i<4;i++){
   let corners=[[-.675,.95],[.675,.95],[.675,-.95],[-.675,-.95]]
   let [x,z]=corners[i],[u,v]=corners[(i+1)%4]
   g.quad(pt(x,0,z),pt(x,-.169,z),pt(u,-.169,v),pt(u,0,v),bronze,'metal')
 }
 g.quad(pt(-.691,.01,.96),pt(.691,.01,.96),pt(.691,.01,-.96),pt(-.691,.01,-.96),0x786e58,'metal')
 for(let i=-1;i<=1;i++)block(g,.03,.872,.404-.21*i,.178,0x5f5546,i*.573,0,'metal')
 const mask=(k,i)=>{
   const a=T*i/12,r=[1,.818,.45][k],z=.642*r*sin(a)
   return pt(.378*r*cos(a)*(1-.328*z),[.015,.163,.197][k],z-.039)
 }
 for(let i=0;i<12;i++){
   for(let k=1;k<=2;k++)g.quad(mask(k-1,i),mask(k,i),mask(k,i+1),mask(k-1,i+1),0x8f795b,'metal')
   g.tri(mask(2,i),mask(2,i+1),pt(0,.271,.056),0x95805f,'metal')
 }
 g.detail(()=>{
   for(let i=-7;i<=7;i++)for(let s of S){
     const z=i*.104,x=s*.466
     g.quad(pt(x,.019,z),pt(x+s*.138,.019,z),pt(x+s*.138,.019,z+.038),pt(x,.019,z+.038),0xb1987a,'metal')
   }
 })
}
function hange(g){
 const y=.379
 // The western island pavilion is on the lower path south of the sculpture.
 disc(g,0,.156,0,3.94,0xaea492,24)
 g.cyl(0,.038,0,2.761,2.712,.23,granite,6,'stone')
 g.cyl(0,.25,0,2.568,2.579,.129,stone,6,'stone')
 structure(g,6,1.942,y,3.55,red,'亭晗')
 canopy(g,6,3.12,y+3.55,1.689,true)
 for(let i of [1,2,4,5])g.frame(0,0,T*i/6,()=>{
    block(g,y+.448,1.836,.104,.357,red,1.594,0,'wood')
    block(g,y+.919,1.879,.071,.093,red,1.638,0,'wood')
    g.detail(()=>{
      for(let j=-4;j<=4;j++)block(g,y+.465,.048,.494,.056,red,1.641,j*.192,'wood')
      for(let s of S)block(g,y,.136,.46,.163,0x694632,1.644,s*.628,'wood')
    })
 })
 g.detail(()=>{
   for(let s of S)for(let i=0;i<4;i++)bush(g,s*(3.626+.357*g.rand()),.059,-2.521+i*1.367,.783,.82+.385*g.rand(),i)
 })
}

// Short, visually subordinate garden walks connect isolated paved pads to the
// mapped paths. Intermediate turns are inferred, not a surveyed walking network.
function links(g,i){
 const trail=(r,w=1.41,y=.043,c=0xb8ad99)=>{
   for(let j=1;j<r.length;j++){
     const [x,z]=r[j-1],[X,Z]=r[j],d=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x)
     g.flat((x+X)/2,y,(z+Z)/2,d+.18,w,c,a,'paving')
     g.detail(()=>{
       const n=Math.max(2,Math.round(d/.879))
       for(let k=1;k<n;k++)g.flat(x+(X-x)*k/n,y+.006,z+(Z-z)*k/n,.021,w,0x978b7d,a)
     })
   }
 }
 if(i===0){
   trail([[-199.28,-87.79],[-199.71,-83.36],[-198.25,-78.93],[-197.5,-68.72],[-200.06,-66.166]],1.55)
   trail([[-202.9,-65.63],[-202.63,-52.44]],2.184)
   trail([[-229.55,-55.379],[-230.104,-46.53]],1.426)
   trail([[-327.13,-73.61],[-324.22,-70.636],[-323.34,-69.831]],1.082,.046,0x9b8c79)
   trail([[-285.22,-105.09],[-285.342,-108.739]],3.17,.049)
 }else if(i===1){
   trail([[-181.3,118.39],[-174.49,120.31],[-168.41,126.61]],1.569)
   trail([[-255.07,232.85],[-261.31,233.67],[-261.07,211.63]],1.447)
 }else if(i===2){
   trail([[-479.22,115.731],[-479.91,121.847],[-477.59,128.25]],1.657)
   trail([[-582.81,91.08],[-581.782,97.15]],1.25)
 }else if(i===3){
   trail([[-395.556,-186.839],[-394.766,-177.899]],1.682)
 }
}
