import {k,c,PI,max,sqrt,cos,sin,tint,vary,level,skin,block,slab,bead,line,face,disk,pick,sides} from './stacksKit.js'

export function bow(x,spring,r,steps=14){
 const a=[]
 for(let j=0;j<=steps;j++){
   const t=PI*j/steps
   a.push([x+r*cos(t),spring+r*sin(t)])
 }
 return a
}
export function opening(x,y,spring,r,n=14){
 return [[x-r,y],[x+r,y],...bow(x,spring,r,n)]
}
// Intrados, raised edge and radiating masonry are independent. The slivers
// of red between the warm stone capitals run down to the basement.
export function ring(g,x,y,z,r,breadth,depth,tone,n=16,joint=false,kind=0){
 const outer=r+breadth
 const p=(i,R,D=z)=>[x+R*cos(i*PI/n),y+R*sin(i*PI/n),D]
 for(let i=0;i<n;i++){
   const A=p(i,r),B=p(i,outer),C=p(i+1,outer),D=p(i+1,r)
   g.quad(A,B,C,D,vary(g,tone,.078),kind)
   if(depth>.001){
      g.quad(A,D,p(i+1,r,z-depth),p(i,r,z-depth),tint(tone,.774),kind)
      g.quad(C,B,p(i,outer,z-depth),p(i+1,outer,z-depth),tint(tone,1.047),kind)
   }
   if(joint&&i>0)level(g,84,()=>{
      const t=.014*n/(PI*r)
      g.quad(p(i-t,r,z+.004),p(i-t,outer,z+.004),p(i+t,outer,z+.004),p(i+t,r,z+.004),0xbc9277,0)
   })
 }
}

const blues=[0x527080,0x527485,0x4a5f6b,0x5b7379,0x617682,0x4a636c,0x526773]
export function archPane(g,x,y,z,spring,r,col=c.iron,lit=false,options={}){
 const {n=14,bars=6,rows=4,iron=.057,dye=null,opened=false}=options
 const pane=dye||pick(g.rand,blues)
 const h=spring-y
 face(g,opening(x,y,spring,r,n),[],z,pane,lit?k.lit:k.dim)
 level(g,184,()=>{
    ring(g,x,spring,z+.039,r-.064,.065,0,col,n)
    for(const s of sides)skin(g,x+s*(r-.036),y,z+.031,.076,h,tint(col,1.1),k.metal)
    skin(g,x,y,z+.047,2*r,.091,col,0)
    skin(g,x,spring-.037,z+.036,2*r,.078,col,0)
    for(let j=2;j<bars;j+=2){
      const u=r*(2*j/bars-1),Y=spring+sqrt(max(0,r*r-u*u))
      skin(g,x+u,y,z+.044,iron,Y-y,col,0)
    }
    if(rows>1)skin(g,x,y+h*(rows-1)/rows-.039,z+.047,r*2,.078,col,0)
 })
 level(g,105,()=>{
    const glaze=tint(col,1.275)
    for(let j=1;j<bars;j+=2){
      const u=r*(2*j/bars-1)
      const Y=spring+sqrt(max(0,r*r-u*u))
      skin(g,x+u,y,z+.046,iron*.648,Y-y,glaze,k.metal)
    }
    const half=r*.548
    line(g,x-.83*r,spring+half,x+.83*r,spring+half,z+.048,.044,0,glaze,k.metal)
    for(let j=1;j<rows-1;j++){
      const p=y+j*h/rows
      skin(g,x,p-.022,z+.054,2*r,.049,glaze,k.metal)
    }
    if(opened){
       const y0=spring-h/rows
       for(const s of [-1,0,1]){
         const centre=x+s*r*.653,w=r*.636,high=spring-.036,low=y0+.079
         const z0=z+.064,z1=z+.361
         const L=centre-w*.5,R=centre+w*.5
         g.quad([L,low,z1],[R,low,z1],[R,high,z0],[L,high,z0],0x77919c,k.dim)
         for(const X of [L,R])g.beam([X,low,z1],[X,high,z0],.032,col,4,k.metal)
         bead(g,centre,low-.041,z1,w,.055,.057,0x756f60,k.metal)
       }
    }
 })
}
export function archWindow(g,x,y,spring,w,lit=false,options={}){
 const {r=w/2,n=12,depth=.244,frame=c.iron,breadth=.243,band=c.marl,raised=true,
        sill=c.sand,ornate=false,shoulders=true}=options
 return {outline:opening(x,y,spring,r,n),depth,draw(){
    archPane(g,x,y,-depth,spring,r,frame,lit,{n,...options})
    level(g,267,()=>{
       if(sill)slab(g,x,y-.125,-.044,w+.31,.133,.551,sill)
       ring(g,x,spring,.034,r,breadth,raised?.088:0,band,n)
       if(shoulders)for(const s of sides){
          const p=x+s*(r+.151)
          skin(g,p,spring-.123,.042,.32,.247,0xd5ac83,k.stone)
       }
    })
    level(g,105,()=>{
       if(sill)bead(g,x,y-.151,.117,w+.217,.078,.172,tint(sill,.887),k.stone)
       ring(g,x,spring,.051,r+.003,breadth-.006,.017,band,n*2,true)
       if(ornate){
          ring(g,x,spring,.088,r+breadth,.089,.119,tint(band,1.19),n*2,true)
          ring(g,x,spring,.043,r-.043,.063,.142,c.rust,n*2)
       }
       for(const s of sides){
         if(raised)skin(g,x+s*(r+.055),y,.032,.101,spring-y,c.marl,0)
         if(shoulders)block(g,x+s*(r+.173),spring-.153,.022,.366,.309,.138,c.lime,.018)
       }
    })
 }}
}

// A 1931 limestone capital in relief. Paired scrolls grow into the broad
// ring of the adjacent arch. These small shapes cast their own afternoon
// shadows and can be omitted below the scale of individual window frames.
export function foliate(g){
 level(g,184,()=>{
   g.box(0,-.873,.068,.895,.821,.184,0xceb79c,0,k.stone)
   g.box(0,-.916,.084,.945,.073,.229,0xe1cba9,0,k.stone)
   g.box(0,-.124,.095,.991,.118,.277,0xf0d4a9,0,k.stone)
 })
 level(g,105,()=>{
   for(const s of sides){
     const X=.296*s
     disk(g,X,-.257,.189,.169,0x9b836a)
     disk(g,X,-.257,.205,.145,0xf0ddbb)
     for(let i=0;i<11;i++){
       const p=j=>{
         const t=(j/11)*PI*2.26
         return [X+s*(.125-.0088*j)*cos(t),-.254+(.125-.0088*j)*sin(t)]
       }
       line(g,...p(i),...p(i+1),.214,.031,.023,c.clay)
     }
     for(let i=0;i<3;i++){
       const A=[s*(.068+i*.074),-.829,.181],B=[s*(.171+i*.131),-.476-i*.071,.188]
       const P=[s*(.183+i*.101),-.676,.268]
       g.tri(A,B,P,c.honey,k.stone)
       g.tri(A,[s*(.123+i*.106),-.624,.175],P,tint(c.honey,.862),k.stone)
       disk(g,A[0],A[1]+.032,.222,.063,0xe4cda3)
     }
     g.tri([0,-.16,.176],[s*.172,-.376,.201],[0,-.647,.288],s===1?0xe5d1a9:0xffebc4,k.stone)
     g.tri([0,-.647,.288],[s*.172,-.376,.201],[s*.06,-.668,.179],0xc0a685,k.stone)
   }
   block(g,0,-.07,.181,1.058,.065,.184,c.honey,.012)
   disk(g,0,-.678,.245,.078,c.pearl)
 })
}
