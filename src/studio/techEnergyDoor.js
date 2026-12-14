// Energy Sciences • three separate white tablets, radial to the stone
// voussoirs. The rear portico is much lower than the double-height
// arched window at A. The glass entry behind C is recessed in shade.
import {
 k,BOTH,PI,Q,M,L,N,middle,face,bow,arch,box,skin,post,slab,bead,top,row,
 title,lamp,door,ribbon,foyer,steps,tint,vary,brass,granite,cos,sin
} from './techKit.js'
const stone=0xd6ad79,cream=0xe8d9bf,frame=0x5e4640,sage=0x526d72,oak=0x72583d
function tablet(g,letter,a,y,z,r,size){
 const u=sin(a),v=cos(a)
 const p=(X,Y,Z)=>[u*(Y+r)+X*v,y+v*(Y+r)-X*u,z+Z]
 const w=size*.338,h=size*.504
 const face=(w,h,d)=>[p(-w,-h,d),p(w,-h,d),p(w,h,d),p(-w,h,d)]
 const f=face(w,h,.106),q=face(w,h,-.011)
 g.quad(...f,0xf9f2da,k.stone)
 for(let i=0;i<4;i++){
   const j=(i+1)%4
   g.quad(q[i],q[j],f[j],f[i],0xb9a77d,k.stone)
 }
 M(g,()=>{
    for(const s of BOTH)for(const t of BOTH){
       const [x,Y,Z]=p((w-.064)*s,(h-.063)*t,.114)
       skin(g,x,Y-.016,Z,.048,.049,0x755539,k.metal)
    }
 })
 if(g.buf.signs){
   const uv=g.buf.signs.add(letter)
   if(uv?.length){
      const group=g.buf.get('sign',g.useDetail)
      for(const d of [0,.032])group.face(...face(w*.941,h*.697,.128+d).map(([x,y,z])=>g.p([x,y+d,z])),d?0xd8a351:0x705027,'plain',uv)
   }
 }
}
function triad(g,y,z,r,s,gap){
 for(const [i,c] of [...'能科楼'].entries())tablet(g,c,(i-1)*gap,y,z,r,s)
}
function plaque(g,s,x,y,z){
 const c=s>0?0xb28b47:0xd7b567
 bead(g,s*x,y,z,.977,1.484,.098,c,k.gold)
 M(g,()=>{
    skin(g,s*x,y+1.201,z+.053,.699,.078,0x715134,k.metal)
    skin(g,s*x,y+.677,z+.056,.878,.039,0x72523b,k.metal)
    row(3,.121,v=>skin(g,s*x,y+v+.396,z+.058,.649,.041,oak,k.metal))
    for(const q of BOTH)skin(g,s*x+q*.438,y+.031,z+.054,.026,1.421,0xf9ca70,k.gold)
 })
}
export function doorwayA(ctx,g){
 const width=8.293,h=4.181,platform=.694,r=2.704,Y=5.056,F=1.022
 // The stone hood is an inverted U. The spandrel and the whole
 // fanlight behind it remain visible when looking up from the gate.
 const outline=[[-width*.5,h],[-r,h],...bow(0,Y,r,r,22,PI,0),[r,h],[width*.5,h],[width*.5,9.514],[-width*.5,9.514]]
 face(g,outline,[],F,stone,k.stone)
 arch(g,0,Y,F+.032,r,r,.124,F+.285,0xc49b69,k.stone,22)
 top(g,0,9.522,F*.38,width,F+.263,0xe1c5a0)
 for(const s of BOTH){
    const x=s*width*.5,u=s*r
    g.quad([x,h,-.168],[x,h,F],[x,9.514,F],[x,9.514,-.168],tint(stone,.92),k.stone)
    g.quad([u,h,-.223],[u,h,F],[u,Y,F],[u,Y,-.223],tint(stone,.847),k.stone)
    top(g,s*(r+width*.5)*.5,h,F*.355,width*.5-r,F+.283,oak)
    const w=width*.5-r
    slab(g,s*(r+w*.5),.021,-.266,w,h-.013,.534,0xddd0b9)
    bead(g,s*(r+w*.5),h-.127,.084,w+.06,.154,.323,cream)
    plaque(g,s,3.278,1.844,.071)
    slab(g,s*3.942,2.687,.054,.166,.763,.174,0xffdea4,k.glow)
    lamp(ctx,g,s*3.942,3.002,.433,.284)
    M(g,()=>row(5,.697,v=>skin(g,s*(r+w*.5),v+2.251,.018,w,.022,0xc2b09b)))
 }
 M(g,()=>{
   for(const a of [-1.459,-.964,-.289,.289,.964,1.459]){
     const c=cos(a),s=sin(a),d=Math.min(width*.5/Math.abs(s),4.447/c)
     g.quad([s*(r+.152),Y+c*(r+.152),F+.016],[s*d,Y+c*d,F+.016],
       [s*d+.033,Y+c*d+.024,F+.016],[s*(r+.152)+.033,Y+c*(r+.152)+.024,F+.016],0xb89062,k.stone)
   }
   skin(g,0,9.453,F+.018,width,.056,0xdfc4a2)
 })
 triad(g,Y,F,3.718,1.239,.67)
 steps(g,0,-.58,8.653,platform,3,.332,1.537,.147,0xc1b5a7)
 foyer(ctx,g,0,platform,-.087,r*2,h-platform-.209,4,frame,sage,0x7b4e40)
 bead(g,0,3.914,-.141,r*2,.911,.398,0xd9c4a3)
 ribbon(g,0,4.679,-.288,width,4.751,4,{casework:frame,glass:sage,division:.49,opening:.334})
 slab(g,0,4.647,-.164,r*2,.124,.416,cream)
}
export function doorwayBC(ctx,g){
 const Y=2.981,F=2.164,r=2.069,rise=1.029,platform=.693
 const edge=[[-4.171,.142],[-2.461,.142],[-2.461,Y],...bow(0,Y,2.461,1.451,12,PI,0),[2.461,.142],[4.171,.142],[4.171,5.503],[-4.171,5.503]]
 face(g,edge,[],F,cream,k.stone)
 top(g,0,5.508,.971,8.356,2.432,0xcac0ad)
 for(const s of BOTH){
    const x=s*4.169
    g.quad([x,.137,-.274],[x,.137,F],[x,5.509,F],[x,5.509,-.274],0xdac9b0,k.stone)
    slab(g,s*3.309,.143,F*.428,1.744,Y-.091,F+.376,cream)
    g.cyl(s*2.511,platform,F+.089,.437,.424,Y-platform+.019,stone,12,k.stone)
    slab(g,s*2.51,Y-.092,F+.041,.951,.143,.941,0xb89869)
    M(g,()=>{
       row(4,.781,v=>skin(g,s*3.619,v+2.918,F+.016,1.074,.027,0xbfad90,k.stone))
       row(3,.548,v=>skin(g,s*2.274,v+1.766,F+.512,.409,.034,0xd6b582,k.stone))
    })
 }
 arch(g,0,Y,2.648,r,rise,.937,2.826,stone,k.stone,16)
 arch(g,0,Y,2.672,r-.048,rise-.056,.112,.273,0xd0aa76,k.stone,16)
 M(g,()=>{
    for(let i=0;i<=12;i++){
       const a=i*PI/12,s=sin(a),c=cos(a)
       g.quad([c*(r+.061),Y+s*(rise+.061),2.658],[c*3.009,Y+s*1.966,2.658],
         [c*3.009+.028,Y+s*1.966+.012,2.658],[c*(r+.061)+.028,Y+s*(rise+.061)+.012,2.658],0xb18e64,k.stone)
    }
 })
 // The spring of the smaller opening is elliptical. Set each word
 // tangent to its own part of the shorter arc, above eye level.
 tablet(g,'能',-.414,Y-.207,2.671,1.688,.833)
 tablet(g,'科',0,Y,2.671,1.504,.833)
 tablet(g,'楼',.414,Y-.207,2.671,1.688,.833)
 slab(g,0,.059,-.476,8.341,5.514,.526,0xe4d6c4)
 door(g,0,platform,.016,3.043,2.336,{n:2,trim:frame,glass:sage,sash:0xa07656})
 slab(g,0,2.987,.072,3.197,.537,.146,oak,k.wood)
 title(g,'核能技术设计研究院',0,3.265,.164,3.131,.441,0xe7bb72)
 steps(g,0,-.481,8.518,platform,3,.369,3.242,.152,0xbfb6a9)
 for(const s of BOTH)down(ctx,g,s*1.323)
}
function down(ctx,g,x){
 M(g,()=>g.cyl(x,3.581,1.284,.136,.124,.131,0xffdfa2,10,k.glow))
 lamp(ctx,g,x,3.271,1.316,.343)
}
