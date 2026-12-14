// Only parked vehicles in the wedge outside the campus wall. Length is
// local X. No passengers, readable plates, manufacturer marks or lamps.
import {PI,Q,duo,level,skin,slab,bead,tint,blend,cos,sin,segment,zinc,glass} from './residencesKit.js'
const tyre=0x373639,rim=0xb2ab98,trim=0x47494a
const palettes=[0xe9ddc6,0x647886,0x819293,0xd2cabc]
function wheel(g,x,s,r=.337){
   const y=.332,Z=s*.918
   const p=(j,t,z=0)=>[x+t*cos(j*PI/5),y+t*sin(j*PI/5),Z+s*z]
   level(g,184,()=>{
      for(let j=0;j<10;j++){
         g.quad(p(j,r,-.182),p(j,r,.0),p(j+1,r,.0),p(j+1,r,-.182),tyre,zinc)
         g.tri([x,y,Z],p(j,r,.0),p(j+1,r,.0),tyre,zinc)
         g.tri([x,y,Z+s*.022],p(j,r*.632,.018),p(j+1,r*.632,.018),rim,zinc)
      }
   })
   level(g,84,()=>{
      for(let j=0;j<5;j++){
         const a=j*2
         g.tri(p(a-.281,r*.527,.031),p(a+.357,r*.527,.031),p(a,r*.196,.033),trim,zinc)
      }
   })
   level(g,-184,()=>slab(g,x,0,s*.753,.532,.531,.217,tyre,zinc))
}
function shell(g,estate,c){
   const x0=estate?-2.034:-2.227,x1=estate?2.081:2.205
   const h=estate?.964:.881,roof=estate?1.656:1.461
   const d=estate?.907:.872
   const sheet=estate?0x616f78:0x4b6677,sky=blend(sheet,0x89999d,.395)
   const n=estate?-1.856:-1.682,m=estate?1.216:1.197
   const U=estate?-1.596:-.958,V=estate?.533:.432
   const hip=estate?.732:.71
   slab(g,(x0+x1)*.5,.213,0,x1-x0,.283,1.41,0x4f5050,zinc)
   for(const s of duo){
      const at=(x,y,z)=>[x,y,s*z]
      // Sculpt the lower wing between the wheels, tuck it clear of the
      // rubber on both sides, then turn the belt line through the pillars.
      const shoulder=at(x0+.115,h-.027,d*.92),front=at(x1-.141,h-.053,d*.938)
      const wing=at(x0,.517,d-.045),nose=at(x1,.498,d-.071)
      g.quad(wing,nose,front,shoulder,c,zinc)
      g.quad(at(x0+.036,.232,d-.117),at(x1-.048,.242,d-.097),nose,wing,tint(c,.827),zinc)
      g.quad(at(n,h-.046,d*.894),at(m,h-.059,d*.895),at(V,roof-.131,hip),at(U,roof-.121,hip),sheet,glass)
      g.quad(at(U,roof-.121,hip),at(V,roof-.131,hip),at(V-.093,roof,hip*.809),at(U+.144,roof,hip*.809),c,zinc)
      g.quad(shoulder,at(n,h-.046,d*.894),at(U,roof-.121,hip),at(U+.144,roof,hip*.809),tint(c,.941),zinc)
      for(const x of [-1.297,1.316])wheel(g,x,s)
      level(g,184,()=>{
         segment(g,n,h-.071,s*d*.911,U,roof-.112,s*hip,.063,c)
         segment(g,m,h-.071,s*d*.91,V,roof-.119,s*hip,.056,c)
         segment(g,estate?-.257:-.119,h-.053,s*d*.904,estate?-.384:-.221,roof-.133,s*hip,.057,trim)
         if(estate)segment(g,-1.198,h-.044,s*d*.891,-1.263,roof-.125,s*hip,.044,trim)
         segment(g,n,h-.071,s*d*.929,m,h-.089,s*d*.929,.026,trim)
         slab(g,.892,h-.103,s*(d+.075),.217,.151,.243,c,zinc)
         for(const x of [-.914,.107])segment(g,x,.749,s*(d-.012),x+.197,.752,s*(d-.012),.018,trim)
         if(estate)segment(g,U+.24,roof+.084,s*.531,V-.149,roof+.085,s*.531,.046,trim)
      })
      level(g,84,()=>{
         for(const x of [-1.213,-.033,.862])skin(g,x,.322,s*(d-.012),.015,.476,tint(c,.646),zinc)
         segment(g,-.911,.256,s*.805,.972,.256,s*.811,.026,trim)
         for(const x of [-1.297,1.316]){
            const pt=j=>[x+.376*cos(j*PI/6),.327+.37*sin(j*PI/6),s*(d-.009)]
            for(let j=0;j<6;j++)g.beam(pt(j),pt(j+1),.031,tint(c,1.09),4,zinc)
         }
      })
   }
   const ribbon=(x,y,w,X,Y,W,dye,k=zinc)=>g.quad([x,y,w],[X,Y,W],[X,Y,-W],[x,y,-w],dye,k)
   ribbon(x0,.496,d-.041,x0+.115,h-.027,d*.92,c)
   ribbon(x0+.115,h-.027,d*.92,n,h-.046,d*.896,tint(c,1.07))
   ribbon(n,h-.046,d*.895,U,roof-.121,hip,sheet,glass)
   ribbon(U,roof-.121,hip,U+.144,roof,hip*.809,c)
   ribbon(U+.144,roof,hip*.809,V-.093,roof,hip*.809,c)
   ribbon(V-.093,roof,hip*.809,V,roof-.131,hip,c)
   ribbon(V,roof-.131,hip,m,h-.059,d*.895,sky,glass)
   ribbon(m,h-.059,d*.895,x1-.141,h-.053,d*.938,tint(c,1.041))
   ribbon(x1-.141,h-.053,d*.938,x1,.498,d-.071,c)
   for(const [x,s] of [[x0,-1],[x1,1]])g.frame(x,0,-s*Q,()=>{
      slab(g,0,.20,-.063,1.48,.306,.21,tint(c,.922),zinc)
      level(g,184,()=>{
         skin(g,0,.394,.059,.446,.127,0x3f5f7b,zinc)
         for(const v of duo)skin(g,v*.586,.577,.014,.338,.188,s>0?0xffe6ab:0xb54837,zinc)
         skin(g,0,.53,.031,.733,.151,s>0?0x3d4544:tint(c,.856),zinc)
         bead(g,0,.223,.037,1.388,.056,.125,0x56504b,zinc)
      })
   })
}
export function stopped(ctx,g,x,z,a=PI,s=1,model=0,y=.124){
   ctx.parts.repeat('parked-'+model,G=>shell(G,model%2===0,palettes[model]),g,x,y,z,a,s)
}
