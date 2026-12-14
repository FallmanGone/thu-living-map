// Two saddle roofs, one shorter cross-connection. Dimensions follow the folds
// of way 659826161, including the slight offset of the centre passage.
import {ink,directions,half,tau,tint,mix,light,plant,front,trim,stroke,plinth,stairs,guardian,array,carve,stamp} from './shuimu-core.js'
import {roof,drift} from './shuimu-roof.js'
import {random} from '../geometry.js'
import {weatherEdges} from './shuimu-wear.js'
import {post,frontage,paintedTie,bracket,fret,studyWing} from './shuimu-joinery.js'
const {PI,min,max,round,sin,cos,abs,hypot}=Math
const {lac,red,blood,dark,green,pine,gold,ash,sand,bone,chalk,steel}=ink
function corner(g,x,z,base,h,d,c){
 const s=x<0?-1:1
 g.box(x,base,z,.353,h-base,d,c,0,'brick')
 g.detail(()=>{
   g.box(x,base,z,.409,.288,d+.019,tint(c,.87),0,'brick')
   g.box(x,h-.614,z,.41,.087,d+.091,tint(c,1.049),0,'stone')
   g.box(x,h-.398,z,.436,.163,d+.176,tint(c,.927),0,'brick')
   for(const q of directions){
     const Z=z+q*d*.5
     g.box(x,h-.687,Z,.451,.632,.221,tint(c,1.143),0,'brick')
     for(let i=0;i<3;i++){
       g.box(x,h-.616+i*.151,Z+q*(.144+.103*i),.397+.052*i,.162,.267,tint(c,1.036+.041*i),0,'stone')
     }
   }
 })
}
// Shallow stone platforms are set under *every* bay, including subordinate
// offices. The cross-passage removes the inner back faces at its junctions.
function hall(g,x,z,w,d,a,base,H,style){
 stamp(g,x,z,w,d,a,'hall')
 const moon=style===2
 g.frame(x,z,a,()=>{
   const D=d*.5,back=D-.244
   const c=moon?0x747b80:0x787b7d
   const porch=moon?1.363:1.79
   g.box(0,.006,0,w+.224,base-.127,d+.552,0x9d968c,0,'brick')
   plinth(g,0,base-.154,.032,w+.423,.154,d+.683,0xc8bca6)
   g.box(0,base,-porch*.5,w-.601,H-base-.091,d-porch,c,0,'brick')
   g.box(0,H-.321,-.021,w-.078,.287,d+.179,0x753727,0,'wood')
   for(const s of directions)corner(g,s*(w*.5-.166),0,base,H-.079,d+.191,c)
   frontage(g,w,d,base,H,style)
   for(const s of directions){
      drift(g,s*(w*.5+.285),0,.013,d-.123,.823,.243,half,s)
      if(style!==1){
        drift(g,s*(w*.25+.941),D+.777,.015,w*.5-3.518,1.147,.251,0,-1.)
      }
   }
   g.frame(0,-D,PI,()=>{
     const range=moon?4:6
     array(range,(w-.865)/range,(X,i)=>{
       if(!moon&&abs(X)<4.28)return
       const W=min(1.957,w/range*.645),z=.074
       g.box(X,base+1.082,z,W+.138,1.543,.098,blood,0,'wood')
       front(g,X,base+1.162,z+.066,W,1.381,0x647076,(i+style)%3===0?'glass':'darkglass')
       g.detail(()=>{
         fret(g,X,base+1.166,z+.089,W,1.376,green,2,false)
         g.box(X,base+1.021,z+.063,W+.278,.122,.191,sand,0,'stone')
       })
     })
   })
   roof(g,w+.087,d+1.082,H-.022,moon?2.018:style===1?2.237:2.178,{
     arc:true,large:true,flip:moon?.104:.249,style:moon?'small':'tube',c:moon?0x857c74:0x828381,
     edge:moon?0x9a9992:0x9f9e98,cap:moon?.118:.161
   })
 })
}
function stanchion(g,x,y,z){
 plinth(g,x,y,z,.228,.979,.224,chalk,.032)
 g.detail(()=>{
   plinth(g,x,y+.927,z,.248,.082,.247,bone,.019)
   plinth(g,x,y+1.011,z,.212,.049,.212,chalk,.014)
   g.box(x,y+.902,z,.237,.023,.237,0x948977,0,'stone')
   g.roof(x,y+1.059,z,.204,.071,.212,chalk,'pyramid',0,'stone')
 })
}
function rail(g,x,z,a,y,length,count,bothEnds=true){
 g.frame(x,z,a,()=>{
   const pitch=length/count
   array(count,pitch,X=>{
     g.box(X,y+.064,0,pitch+.014,.137,.224,bone,0,'stone')
     g.box(X,y+.692,0,pitch+.017,.131,.181,chalk,0,'stone')
     g.detail(()=>{
       carve(g,'gardenRail',X,y+.23,.001,(pitch-.093)/1.79,1.107,1.132)
       g.box(X,y+.174,0,pitch,.051,.179,0xc1bba8,0,'stone')
       g.box(X,y+.649,0,pitch,.053,.16,0xd5cbb2,0,'stone')
     })
   })
   array(count+1,pitch,(X,i)=>{
     if(i>0&&i<count||bothEnds||i===0)stanchion(g,X,y,0)
   })
 })
}
// The low stone balustrades to either side of a stair curl toward the water.
function scroll(g,x,y,z,a,r=.364){
 g.frame(x,z,a,()=>{
   const c=0xded6bc
   g.beam([-.14,y,0],[.14,y,0],r,c,12,'stone')
   for(const s of directions){
     const pt=(i,dx=0)=>{
       const t=i/20,k=r*(1.-t*.874),u=t*PI*3.28+PI
       return [s*(.144+dx),y+k*sin(u),k*cos(u)]
     }
     for(let i=1;i<=12;i++){
       const at=(j,d)=>[s*.139,y+r*sin(j*PI/6)*d,r*cos(j*PI/6)*d]
       g.tri(at(0,0),at(i-1,1),at(i,1),c,'stone')
     }
     g.fine(()=>{
       for(let i=1;i<=20;i++)g.beam(pt(i-1,.012),pt(i,.012),r*.082,ink.sand,4,'stone')
     })
   }
 })
}
function edges(g,w,from,to,len){
 for(const s of directions){
   const x=s*(w*.5+.162)
   const q=(dx,y,v)=>[x+dx,from+.072+(1.-v)*(to-from)+y,v*len]
   for(const t of directions){
     const d=.107*t
     g.quad(q(d,.069,.036),q(d,.073,.937),q(d,.646,.937),q(d,.648,.036),0xd5ccbb,'stone')
     g.detail(()=>{
        const v=.128*t
        g.quad(q(v,.217,.171),q(v,.217,.749),q(v,.487,.749),q(v,.487,.171),0xa99e8a,'stone')
        g.beam(q(v,.257,.201),q(v,.461,.71),.036,bone,5,'stone')
        g.beam(q(v,.449,.202),q(v,.248,.71),.036,bone,5,'stone')
     })
   }
   g.beam(q(0,.664,.014),q(0,.664,.976),.118,chalk,7,'stone')
   scroll(g,x,from+.426,len-.021,0)
   g.detail(()=>scroll(g,x,from+.246,len+.297,0,.147))
 }
}
// Local origin at the front lip of the north hall. The platform is about
// 10.5 m deep here. Street 620 is continuous under the stairs, so narrow side
// stairs land on its true centreline. The final six steps touch the pool.
function terrace(g){
 const Y=1.148,W=11.143,D=10.688
 stamp(g,0,5.129,25.492,3.831,0,'terrace')
 stamp(g,0,D+1.296,4.753,3.105,0,'terrace')
 const plinthC=0xb2a89a
 const stone=0xc4bcad
 // Ageing of the faces is stronger beneath the water-line cornice.
 g.box(0,-.145,D*.5,W*2-.19,Y-.085,D-.188,0x837e76,0,'brick')
 g.box(0,.116,D*.5,W*2-.079,.113,D-.097,0x999285,0,'stone')
 plinth(g,0,Y-.274,D*.5,W*2+.062,.19,D+.149,0xc8bda6)
 g.box(0,Y-.107,D*.5,W*2+.018,.106,D,0x958e83,0,'stone')
 g.detail(()=>{
   array(14,2*W/14,(x,i)=>{
     const w=2*W/14-.012
     const c=tint(plinthC,.877+.104*g.rand())
     g.box(x,.239,D-.063,w,.622,.116,c,0,'stone')
     plinth(g,x,.876,D-.052,w+.005,.195,.306,tint(stone,.98+.073*g.rand()),.024)
   })
 })
 // The centre of the terrace is paler where feet sweep away dirt.
 landing(g)
 for(const s of directions){
   const gap=2.053
   rail(g,s*(gap+W)*.5,D-.013,0,Y,W-gap,5)
   rail(g,s*W,D-1.926,half,Y,3.814,2,false)
   // Drifts gather at the feet of stone rails and on the narrow cap.
   drift(g,s*(gap+W)*.5,D-.478,Y+.011,W-gap,1.193,.286,0,1.)
   drift(g,s*(gap+W)*.5,D-.014,Y+.823,W-gap,.287,.123)
   drift(g,s*W,D-1.926,Y+.823,3.78,.311,.11,half)
   drift(g,s*(W-.397),D-1.842,Y+.011,3.961,.957,.294,half,-s)
   drift(g,s*10.749,1.652,Y+.011,3.347,.822,.276,half,s)
   drift(g,s*7.056,.512,Y+.012,9.27,1.381,.246,0,-1.)
   for(let j=0;j<6;j++){
     const h=Y-j*(Y-.074)/6
     drift(g,s*1.731,D+.192+j*.391,h,.536,.381,.129,-.031,s)
   }
   const start=D-3.833
   // Side return and low scroll at the head of the approach from the bank.
   g.frame(s*W,start-1.848,-s*half,()=>{
      stairs(g,0,0,.167,Y,3.17,1.922,5,.321)
      g.frame(0,0,0,()=>edges(g,3.17,.149,Y,1.963))
   })
   plinth(g,s*(W-.079),0,1.834,.332,Y,3.627,ink.ash)
   g.detail(()=>{
      plinth(g,s*(W-.078),Y-.101,1.785,.422,.137,3.6,bone)
   })
 }
 g.frame(0,D-.014,0,()=>{
   for(const s of directions){
      const X=s*2.674
      light(g,X,Y-.156,.809,s===1?.641:.768)
      const outer=s*9.517
      light(g,outer,Y-.127,.613,s===1?.689:.742,s===1?1:0)
      g.detail(()=>{
         // A hooded wash light is recessed under the outer edge of the
         // stone coping, outboard of the stair cheeks and just above water.
         g.box(outer,Y-.281,.176,.174,.144,.153,0x494546,0,'metal')
         g.box(outer,Y-.257,.261,.128,.079,.017,0xffd08e,0,'lamp')
         g.box(outer,Y-.199,.265,.193,.048,.084,0x625448,0,'metal')
         g.box(X,Y-.281,.186,.198,.169,.166,0x494546,0,'metal')
         g.box(X,Y-.259,.272,.144,.08,.014,0xffd08e,0,'lamp')
         g.box(X,Y-.187,.276,.214,.056,.091,0x625448,0,'metal')
      })
   }
   stairs(g,0,0,.074,Y,3.768,2.346,6,.384)
   edges(g,3.768,.074,Y,2.362)
   plinth(g,0,-.084,2.656,4.771,.218,.794,0xd0c8b6)
   g.detail(()=>{
      g.box(0,.017,3.066,4.783,.038,.032,0x938d80,0,'stone')
   })
 })
 plinth(g,0,.069,.141,W*2+.713,Y-.071,.371,ink.ash)
 stairs(g,0,.244,Y,1.412,4.563,.621,2,0)
 weatherEdges(g)
}
// These thick, nearly square stones show irregular running joints in the
// frontal photograph. A walked line of intact slabs crosses the terrace.
// Towards the paving lip the corners spall, exposing darker mortar.
function landing(g){
 const rnd=random(5190357)
 const width=22.243,deep=10.688,Y=1.148
 const nx=25,nz=13,left=-width*.5
 const size=width/nx
 const p=g.paint('stone','cobble',98)
 p.pavers??=[]
 stamp(g,0,deep*.5,width,deep)
 g.flat(0,Y-.004,deep*.5,width,deep,0x786b59,0,'stone')
 const row=i=>i===nz?deep:(i+.048*sin(i*3.837))*deep/nz
 const sat=v=>min(1,max(0,v))
 for(let j=0;j<nz;j++){
    const z0=row(j),z1=row(j+1),z=(z0+z1)*.5
    const offset=j%2===1?.446+.094*rnd():.0
    const edge=k=>k===0?left:k>=nx+offset?-left:left+(k-offset+.112*rowSeed(k,j))*size
    function rowSeed(k,j){return .47*sin(.77*k+3.86*j)+.319*cos(2.87*k-1.36*j)}
    for(let i=0;i<nx+offset;i++){
       const x0=edge(i),x1=edge(i+1),x=(x0+x1)*.5
       const w=x1-x0,d=z1-z0
       const corner=min(i,nx-1-i,j,nz-1-j)
       const worn=sat(1.-.634*corner)
       const axial=abs(x-.314*sin(z*.577))
       const walked=max(sat(1.-axial*.414),sat(1.-abs(z-4.964)*.716))
       const damage=(1.-walked)*(.458+.451*worn+.193*rnd())
       const face=.911+.157*rnd()+.044*walked-.061*worn+.041*rowSeed(i,j)
       const clay=mix(0xb0abad,0xccbda6,.243+.457*rnd())
       const tone=tint(clay,face,(rnd()-.5)*5.113)
       const H=Y+.011+(rnd()-.408)*(.007+.011*damage)
       const lip=.013+.014*rnd()+.026*damage*rnd()
       const sx=(rnd()-.5)*.051,sz=(rnd()-.5)*.041
       const high=[],low=[]
       for(const [a,b] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
          const chip=.016+.022*rnd()+(.016+.086*damage)*(rnd()>.771?1.64:.421)*rnd()
          const l=lip*(.651+.63*rnd())
          const u=x+w*a*.5,v=z+d*b*.5
          const rough=damage*rnd()**5
          const c=mix(tone,0x7e7948,.413*rough)
          const lower=tint(c,.707+.156*rnd()-.179*rough)
          for(let n=0;n<2;n++){
             const along=n===(a===b?0:1)
             const k=along?chip:0,h=along?0:chip
             const soft=H-.014*rough+.005*(rnd()-.5)
             const X=u-a*(l+k),Z=v-b*(l+h)
             high.push(p.vertex(g,X,soft,Z,sx,1,sz,c,13))
             low.push(p.vertex(g,u-a*k*.78,Y-.002,v-b*h*.78,.301*a,1,.302*b,lower,13))
          }
       }
       for(let j=1;j<7;j++)p.tri(high[0],high[j],high[j+1])
       for(let j=0;j<8;j++){
          const until=(j+1)%8
          p.quad(high[j],low[j],low[until],high[until])
       }
       // Reuse the exact slab outline and slab tint while in motion.
       const a=p.vertex(g,x0,Y+.011,z0,0,1,0,tone,13)
       p.vertex(g,x0,Y+.011,z1,0,1,0,tone,13)
       p.vertex(g,x1,Y+.011,z1,0,1,0,tone,13)
       p.vertex(g,x1,Y+.011,z0,0,1,0,tone,13)
       p.pavers.push(a,a+1,a+2,a,a+2,a+3)
    }
 }
}
// Paving batches use shallow edge faces, so that they can catch the low sun
// without punching a saw-tooth edge into the shadow map.
export function pavement(g,x,z,w,d,y,c=0xb8ae9d,width=1.071,depth=.698,stagger=false){
 stamp(g,x,z,w,d)
 if(y<.195)g.box(x,-.035,z,w,y+.031,d,tint(c,.857),0,'paving')
 else g.flat(x,y-.004,z,w,d,tint(c,.881),0,'paving')
 const p=g.paint('stone','cobble',98)
 const nx=max(1,round(w/width)),nz=max(1,round(d/depth))
 const wz=w/nx,dz=d/nz,l=x-w*.5,left=l,right=x+w*.5,top=z-d*.5
 for(let j=0;j<nz;j++){
   const offset=stagger&&j%2&&nx>2?.49:0
   const z0=top+j*dz,z1=top+(j+1)*dz
   for(let i=0;i<nx+offset;i++){
     const x0=max(left,l+(i-offset)*wz),x1=min(right,l+(i+1-offset)*wz)
     const h=y+.011+.003*g.rand(),lip=.016+.008*g.rand()
     const variation=g.rand()-.5
     const tone=tint(c,.983+.151*variation,(g.rand()-.5)*8)
     const raised=p.vertex(g,x0+lip,h,z0+lip,0,1,0,tone,13)
     p.vertex(g,x0+lip,h,z1-lip,0,1,0,tone,13)
     p.vertex(g,x1-lip,h,z1-lip,0,1,0,tone,13)
     p.vertex(g,x1-lip,h,z0+lip,0,1,0,tone,13)
     p.quad(raised,raised+1,raised+2,raised+3)
     p.vertex(g,x0,y-.002,z0,-.36,1,-.36,tone,13,.818)
     p.vertex(g,x0,y-.002,z1,-.36,1,.36,tone,13,.845)
     p.vertex(g,x1,y-.002,z1,.36,1,.36,tone,13,.87)
     p.vertex(g,x1,y-.002,z0,.36,1,-.36,tone,13,.834)
     for(let a=0;a<4;a++){
       const u=raised+a,v=raised+(a+1)%4
       p.quad(u,u+4,v+4,v)
     }
     // At the scale of a pixel the physical bevel makes a dashed line.
     // Fall back to two triangles with a filtered edge in the material.
     if([578,582,607].includes(g.b?.i)){
       p.pavers??=[]
       const a=p.vertex(g,x0,y+.011,z0,0,1,0,tone,13)
       p.vertex(g,x0,y+.011,z1,0,1,0,tone,13)
       p.vertex(g,x1,y+.011,z1,0,1,0,tone,13)
       p.vertex(g,x1,y+.011,z0,0,1,0,tone,13)
       p.pavers.push(a,a+1,a+2,a,a+2,a+3)
     }else{
       // Secondary paths have the original backing beneath the joints.
       // On a moving view, reuse their raised tops and skip the bevels.
       p.pavers??=[]
       p.pavers.push(raised,raised+1,raised+2,raised,raised+2,raised+3)
     }
   }
 }
}
function crossing(g){
 // Longitudinal roof connecting the two main bays. In its own local system,
 // the positive Z face looks east and the negative one faces west.
 stamp(g,.88,.122,9.773,8.059,-half,'crossing')
 g.frame(.88,.122,-half,()=>{
   g.box(0,0,0,10.097,.948,8.148,ink.ash,0,'stone')
   plinth(g,0,.902,0,9.773,.224,8.059,bone)
   g.box(0,1.113,0,10.019,3.607,7.138,0x9e4531,0,'wood')
   for(const s of directions){
      g.frame(0,s*3.587,s===1?0:PI,()=>{
        array(3,2.657,(x,i)=>{
           front(g,x,1.953,0,2.204,1.991,0x5a6d75,i===1?'glass':'darkglass')
           g.detail(()=>fret(g,x,1.969,.037,2.201,1.942,ink.pine,2))
        })
        array(4,2.657,x=>post(g,x,.261,1.12,3.457,.16,ink.dust))
        paintedTie(g,0,4.02,.266,8.441,.486)
      })
   }
   roof(g,10.311,8.426,4.796,1.991,{arc:true,flip:.021,side:false,junction:true,c:0x737777})
 })
}
export function mainHalls(g){
 hall(g,.01,-9.211,27.316,10.511,PI,1.415,6.297,1)
 hall(g,.127,9.237,26.165,10.39,0,.689,5.537,0)
 crossing(g)
 g.frame(.01,-14.466,PI,()=>terrace(g))
 g.frame(.127,14.451,0,()=>{
   plinth(g,0,.001,.478,24.486,.681,.721,0xbab09f)
   stairs(g,0,.598,.106,.694,4.36,1.265,3,.361)
   stamp(g,0,1.166,5.023,1.532)
   for(const s of directions)guardian(g,s*3.146,3.048,s,.641)
 })
}
export function moonHall(g,x){
 hall(g,x,-9.345,18.923,9.098,0,.448,4.509,2)
 stairs(g,x,-4.527,.12,.448,4.118,.752,2,.233)
 // The small tilted brass notice to the left of the main porch.
 g.detail(()=>g.frame(x-5.513,-4.251,-.114,()=>{
    g.cyl(0,.089,0,.151,.105,.066,0x8c8569,8,'metal')
    g.cyl(0,.134,0,.031,.024,.968,0x937955,7,'metal')
    const leaf=(w,z,r,d,c)=>{
       const P=(s,f)=>[s*w,1.112-(z+f*r)*.652+d,z+f*r]
       g.quad(P(-1,-1),P(-1,1),P(1,1),P(1,-1),c,'metal')
    }
    leaf(.358,0,.183,0,0x5f614f)
    leaf(.339,.001,.163,.011,0xd1ae55)
    leaf(.161,-.087,.015,.019,0x776441)
    for(let j=0;j<3;j++)leaf(j===2?.156:.266,-.023+j*.053,.009,.021,0x8e7755)
 }))
}
// The open crossing of the middle hall has scarlet low rails behind the
// columns, and three-colour pierced woodwork over the path. The repeated
// corner returns leave real gaps so the side walls remain visible through it.
function baluster(g,x,y,z,w,h,base,accent){
 const nx=max(2,round(w/.833)),pitch=w/nx
 g.box(x,y,z,w,.058,.059,base,0,'wood')
 g.box(x,y+h-.054,z,w,.069,.085,base,0,'wood')
 g.detail(()=>{
   array(nx,pitch,X=>{
      const tall=h*.855
      front(g,X-pitch*.49,y+.043,z+.002,.052,tall,accent)
      for(const s of directions){
        front(g,X+s*.278*pitch,y+.052,z+.011,.04,tall,accent)
        const low=y+h*(s>0?.674:.287)
        front(g,X-s*.141*pitch,low,z+.009,pitch*.731,.042,accent)
        const p=X+s*.19*pitch
        front(g,p,low-.096,z+.013,.039,.23,accent)
        front(g,X+s*.324*pitch,y+h*(s>0?.443:.487),z+.015,pitch*.369,.036,accent)
      }
   },x)
 })
}
function middleDoors(g,y,z,h,pitch,bays){
 // The passage has the same painted crown on the courtyard and garden
 // sides. The low rails are interrupted exactly where the steps lead in.
 array(bays,pitch,(X,i)=>{
   const dx=abs(X)
   if(dx<.17||abs(dx-pitch)<.171){
      baluster(g,X,h-1.358,z+.046,pitch-.244,.435,0x762e28,i%2?0x5e9b83:0x317897)
      for(const s of directions){
         const q=X+s*(pitch*.5-.198)
         g.detail(()=>{
            const Y=h-1.379,pts=[[0,.263],[.12,.263],[.12,.145],[.276,.144],[.276,.206],[.374,.206],[.374,.116],[.578,.116],[.578,.028],[.772,.026]]
            g.tri([q,Y-.271,z+.019],[q,Y+.031,z+.019],[q-s*.773,Y+.031,z+.019],ink.blue,'wood')
            for(let j=1;j<pts.length;j++)stroke(g,q-s*pts[j-1][0],Y-pts[j-1][1],q-s*pts[j][0],Y-pts[j][1],z+.041,.037,0x7eaf93)
         })
      }
   }
   if(dx>.17){
      baluster(g,X,y+.061,z-.033,pitch-.276,.487,ink.red,0xb12d1c)
      g.detail(()=>g.box(X,y+.519,z-.024,pitch-.247,.073,.125,ink.green,0,'wood'))
   }
 })
}
// A slate sill, two projecting courses and the narrow shadow just under
// a return are easier to read from the map than unscaled brick joints.
function sideWall(g,x,z,a,w,y,h,c,after,decor){
 g.frame(x,z,a,()=>{
   const gray=tint(c,.737)
   const cap=tint(c,1.211)
   front(g,0,y+.047,.008,w-.211,.343,gray,'brick')
   g.detail(()=>{
     g.box(0,y+.384,.043,w-.163,.071,.11,cap,0,'stone')
     g.box(0,h-.716,.035,w-.119,.064,.095,gray,0,'stone')
     g.box(0,h-.594,.039,w-.091,.105,.097,tint(c,1.082),0,'brick')
     if(after){
       // Metal drain leads and rainwater shoes belong to the more recent
       // workrooms only. Keep them off the traditional hall entrances.
       const X=.359*w
       g.cyl(X,.294,.107,.076,.076,h-.743,0x646468,7,'metal')
       g.beam([X,.31,.108],[X,.177,.336],.079,0x777474,7,'metal')
       for(const v of [.59,h-1.012])g.cyl(X,v,.11,.091,.091,.049,0x454343,7,'metal')
       g.box(-X,1.665,.057,.382,.499,.192,0x878784,0,'metal')
       front(g,-X,1.726,.159,.287,.309,0x696e70,'metal')
     }else if(decor&&w>4.1){
       for(const s of directions){
         const X=s*(w*.453-.188)
         g.box(X,y+.459,.037,.135,h-y-1.186,.108,tint(c,1.121),0,'brick')
         front(g,X*.923,h-1.153,.014,.209,.169,gray,'brick')
       }
     }
   })
 })
}
// Each side wing uses its own number of bays, entrance placement, wall and
// roof finish, porch and sill. Service additions are plain cement and tile.
export function wing(g,x,z,w,d,a=0,opt={}){
 const {bays=max(2,round((w-.517)/3.406)),high:H=3.713,rise=min(d*.232,1.977),arc=true,base=.377,
    wall=0x83837f,paint=0x984638,shutters=green,skin=0x757878,door=round((bays-1)*.5),
    passage=false,rearDoor=-1,after=false,closeBack=false,closeFront=false,decor=0,slim=false,links=false,study=false}=opt
 stamp(g,x,z,w,d,a,passage?'crosswalk':'annex')
 const D=d*.5,step=(w-.515)/bays,frontZ=D-(after?.33:decor?1.158:.735),recess=D-(after?.118:.189)
 const frontH=H-base-.522
 const dx=(door-(bays-1)*.5)*step
 g.frame(x,z,a,()=>{
   g.box(0,.003,0,w+.073,base-.013,d+.095,0x91877c,0,'stone')
   plinth(g,0,base-.107,0,w+.18,.111,d+.212,0xb2ab9f,.022)
   if(passage){
     for(const s of directions){
       const v=(w-step)*.5
       g.box(s*(step+v)*.5,base,(frontZ-D)*.5,v,H-base-.062,D+frontZ-.03,wall,0,'brick')
     }
     g.box(0,H-.75,0,w,.657,d-.461,paint,0,'wood')
   }else g.box(0,base,(frontZ-D)*.5,w-.424,H-base-.047,D+frontZ,wall,0,'brick')
   for(const s of directions){
     corner(g,s*(w*.5-.156),0,base,H,d,wall)
     sideWall(g,s*(w*.5+.031),0,-s*half,d,base,H,wall,after,decor)
   }
   g.box(0,H-.343,0,w-.146,.315,d+.088,after?ink.ash:0x6f4237,0,after?'stone':'wood')
   const panel=(X,i,Z,back=false)=>{
     const doorHere=i===(back&&!passage?rearDoor:door)
     if(study&&!back&&(i===0||i===bays-1)){
        const s=i===0?-1:1
        g.box(X,base,D-.621,step,H-base-.091,1.277,wall,0,'brick')
        studyWing(g,X,base,D+.018,step,H-base,s,true)
        stairs(g,X-s*.158*step,D+.078,.119,base,1.587,.633,2,.144)
        return
     }
     if(doorHere&&passage){
       for(const u of directions){
          const x=u*step*.431
          g.box(x,base,Z,.296,frontH,.281,paint,0,'wood')
          front(g,x,base+.16,Z+.161,.216,frontH-.423,tint(paint,.796))
          g.frame(x,Z,u*half,()=>{
             g.box(-u*1.014,base+.017,.091,1.949,frontH-.108,.182,paint,0,'wood')
             g.detail(()=>trim(g,-u*.984,base+.18,.202,1.739,frontH-.423,.048,ink.brass))
          })
       }
       if(!back){
         pavement(g,0,0,step-.328,d-.172,base+.014,0xb4a796,.756,.681,true)
         for(const s of directions){
            g.box(s*(step*.5-.135),base,0,.157,H-base-.511,d-.482,0x7a3326,0,'wood')
            g.detail(()=>g.box(s*(step*.5-.198),base+.133,0,.051,.096,d-.511,ink.brass,0,'metal'))
         }
       }
       return
     }
     if(!doorHere&&(back&&(!decor&&i%3===1||closeBack)||!back&&closeFront))return
     const n=doorHere?2:decor?3:after?2:2
     const width=step*(doorHere?.753:back?.422:decor?.809:after?.553:.691)
     const h=frontH*(doorHere?.566:back?.461:after?.629:.609)
     const sill=base+(frontH-h)*(back?.773:.795)
     const c=back?tint(paint,.72):paint
     const z=Z+.054
     if(doorHere){
       g.box(X,base,Z,width+.081,frontH,.136,c,0,'wood')
       front(g,X,base+.085,z+.033,width-.195,sill-base-.113,tint(c,.749))
       g.detail(()=>{
         for(const s of directions)trim(g,X+s*width*.242,base+.162,z+.068,width*.39,sill-base-.261,.041,tint(c,1.151))
         front(g,X,base+.069,z+.069,.054,sill-base,c)
         if(decor)front(g,X,base+.626,z+.079,.166,.068,gold)
       })
     }
     const shift=doorHere?.102:0
     front(g,X,sill-.091,z+shift,width+.178,h+.182,c)
     if(!back){
       g.detail(()=>{
         for(const s of directions){
           g.box(X+s*(width*.5+.053),sill-.104,z+shift,.111,h+.233,.153,tint(c,1.152),0,'wood')
         }
         g.box(X,sill+h+.055,z+shift,width+.293,.123,.171,tint(c,1.19),0,'wood')
         if(!doorHere){
            g.box(X,sill-.166,z+shift,width+.304,.078,.163,tint(wall,.708),0,'brick')
            if(decor)g.box(X,sill-.108,z+shift+.047,width+.161,.049,.216,tint(c,1.157),0,'wood')
         }
       })
     }
     const on=back?i%3===(g.b.i+1)%3:study?i===door&&x>0||i===1&&x<0:i%4===g.b.i%4||!!decor&&i===door
     front(g,X,sill,z+shift+.033,width,h,glassTone(i),on?'glass':'darkglass')
     g.detail(()=>{
       if(!doorHere)g.box(X,sill-.115,z+shift,width+.247,.113,.213,tint(sand,.936),0,'stone')
       else front(g,X,sill-.115,z+shift+.043,width+.021,.105,tint(c,1.132))
       const step=width/n
       array(n,step,(cx,j)=>{
         const X1=X+cx,v=z+shift+.067
         front(g,X1-step*.5+.023,sill,v,.064,h,c)
         if(decor){
           fret(g,X1,sill,v+.014,step-.061,h,back?tint(shutters,.699):shutters,decor===2?1:decor===3?0:2,!back&&decor===3)
         }else{
           front(g,X1,sill+.762*h,v+.01,step,.067,tint(shutters,.562))
           front(g,X1,sill+.072,v+.016,.047,h-.102,tint(shutters,.542))
           if(!back&&!after)g.fine(()=>{
             for(const s of directions){
               front(g,X1+s*step*.321,sill+.117*h,v+.025,.038,h*.724,shutters)
               front(g,X1+s*step*.191,sill+.256*h,v+.028,.294*step,.04,shutters)
             }
           })
           if(i%3===1||doorHere)front(g,X1,sill+.268*h,v+.017,step,.037,tint(shutters,.735))
         }
       })
     })
   }
   function glassTone(i){return [0x97b1ac,0xdbc5aa,0x95b2b8,0xb5a990][(i+g.b.i)%4]}
   array(bays,step,(X,i)=>{
     panel(X,i,frontZ+.054)
     g.frame(0,0,PI,()=>panel(X,i,D+.01,true))
   })
   if(!closeFront){
     array(bays+1,step,(X,k)=>{
       if(study&&(k===0||k===bays))return
       if(after){
         g.box(X,base,recess,.194,frontH+.092,.255,tint(wall,.883),0,'brick')
         return
       }
       post(g,X,recess,base,frontH+.23,passage?.19:decor?.159:.132,paint)
       g.detail(()=>g.box(X,H-.704,recess,.417,.311,.412,shutters,0,'wood'))
     })
     if(decor){
       array(study?3:bays,step,(X,i)=>paintedTie(g,X,H-(passage?1.017:.902),recess,step-.157,passage?.624:.566,1))
       if(passage){
          middleDoors(g,base,recess,H,step,bays)
          g.frame(0,-D-.022,PI,()=>{
             array(4,step,X=>{
               post(g,X,.012,base,H-base-.392,.19,paint)
               bracket(g,X,H-1.006,.038,.537,.641)
             })
             array(3,step,X=>paintedTie(g,X,H-1.017,.036,step-.168,.624,1))
             middleDoors(g,base,.017,H,step,3)
          })
          light(g,0,H-1.122,.229,.501)
       }
       if(study)light(g,x<0?-step:dx,H-1.199,recess+.123,.597)
       else if(door>=0)light(g,dx,H-.971,recess+.312,.344)
     }else g.box(0,H-.551,recess,w-.395,.238,.231,after?ink.ash:paint,0,'wood')
     if(door>=0)stairs(g,dx,D+.047,.119,base,step*.812,.694,2,0)
   }
   if(passage)g.frame(0,-D-.043,PI,()=>stairs(g,0,0,.076,base,step*.854,.982,3,.247))
   if(rearDoor>=0)g.frame((.5*(bays-1)-rearDoor)*step,-D-.037,PI,()=>{
      stairs(g,0,0,.078,base,step*.789,.721,2,.174)
      light(g,0,H-.948,.579,.361)
      g.cyl(0,H-.653,.212,.147,.164,.157,0xffe3b9,8,'lamp')
      g.cyl(0,H-.505,.211,.188,.111,.106,ink.pitch,8,'metal')
   })
   roof(g,w+.016,d+(after?.38:.857),H,rise,{arc:!after&&arc,flip:after?.034:decor?.161:.09,
      c:skin,large:decor===3,style:after||slim?'small':'tube',sections:study||decor===1,sub:decor?0:1,side:links?.05:true})
 })
}
