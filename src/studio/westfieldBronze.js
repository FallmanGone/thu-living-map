// Four stationary landmarks identified by the map's POIs. These are
// silhouettes built up from tapering chiselled sections. There are no
// moving figures on the athletics fields.
import {
  buildings,tile,base,plate,spot,arc,cut,paving,grass,B,F,Q,TAU,BOTH,orb,level,row,pick,turn,IRON,
  STONE,xz,tint,vary,lamp,sin,cos,min,max,abs,hypot,gardenAt,boundary,tree,settee
} from './westfieldKit.js'
import {edging,hedge} from './westfieldYard.js'
const bronze=0x78644d,shadow=0x3f4137,wet=0x4a5548,green=0x63755f,verdigris=0x748674,brass=0xa69167
const stone=0xc2b59f,quartz=0xe2d4b8,lichen=0x83785f

export {cast,head,foot,stamp}
function normal(x,y,z){
 const f=1/(hypot(x,y,z)||1)
 return [x*f,y*f,z*f]
}
// Keep adjacent rings aligned at elbows and at the knees. Uneven
// highlights are cast into the surface, especially in the folds of gowns.
function cast(g,c,rings,n=7,ripple=0){
   let U,prior
   for(let i=0;i<rings.length;i++){
      const [x,y,z,r,d=r]=rings[i],A=rings[max(0,i-1)],C=rings[min(rings.length-1,i+1)]
      const [dx,dy,dz]=normal(C[0]-A[0],C[1]-A[1],C[2]-A[2])
      if(!U)U=abs(dx)>.866?[0,1,0]:[1,0,0]
      const V=normal(U[1]*dz-U[2]*dy,U[2]*dx-U[0]*dz,U[0]*dy-U[1]*dx)
      U=normal(dy*V[2]-dz*V[1],dz*V[0]-dx*V[2],dx*V[1]-dy*V[0])
      const ring=Array.from({length:n},(_,j)=>{
         const a=j*TAU/n,ramp=1+ripple*(j%2?1:-1)
         const cx=cos(a)*r*ramp,cz=sin(a)*d*ramp
         return [x+cx*U[0]+cz*V[0],y+cx*U[1]+cz*V[1]-(i?0:ripple*1.367*sin(2*a)),z+cx*U[2]+cz*V[2]]
      })
      for(let j=0;j<n;j++){
         const k=(j+1)%n
         if(prior)g.quad(prior[j],prior[k],ring[k],ring[j],vary(g,c,.112),IRON)
         if(i===0||i===rings.length-1)g.tri([x,y,z],ring[j],ring[k],i?tint(c,1.117):shadow,IRON)
      }
      prior=ring
   }
}
function head(g,x,y,z,h,c=green,yaw=0,hair=wet){
   g.frame(x,z,yaw,()=>{
      cast(g,c,[[0,y-.056*h,.017*h,.071*h],[0,y+.113*h,.03*h,.136*h,.139*h],
         [0,y+.269*h,-.009*h,.166*h,.188*h],[0,y+.361*h,-.017*h,.063*h]],8)
      cast(g,hair,[[0,y+.246*h,-.048*h,.158*h,.187*h],[0,y+.337*h,-.061*h,.153*h,.181*h],
         [0,y+.396*h,-.07*h,.074*h]],8)
      level(g,84,()=>{
         g.tri([-.079*h,y+.182*h,.135*h],[.009*h,y+.129*h,.201*h],[.059*h,y+.21*h,.147*h],tint(c,1.257),IRON)
         g.tri([-.051*h,y+.217*h,.138*h],[.016*h,y+.194*h,.197*h],[-.036*h,y+.31*h,.159*h],tint(c,1.137),IRON)
      })
   })
}
function foot(g,x,y,z,a,c=green,r=1){
   g.frame(x,z,a,()=>{
      cast(g,c,[[0,y+.081*r,-.071*r,.103*r,.098*r],[0,y+.092*r,.122*r,.136*r,.11*r],[0,y+.067*r,.349*r,.097*r,.073*r]],6)
   })
}
function runner(g){
   const leg=green
   cast(g,leg,[[-.136,3.98,.084,.088],[-.126,4.389,.026,.132],[-.123,4.816,.07,.121],[-.164,5.236,-.002,.211],[-.109,5.74,-.181,.239]])
   foot(g,-.143,3.943,.097,.087,wet)
   cast(g,leg,[[.152,5.647,-.09,.203],[.24,5.361,.318,.233],[.237,5.189,.56,.141],[.182,4.941,.259,.154],[.153,4.84,-.239,.092]])
   cast(g,wet,[[.134,4.863,-.236,.123],[.15,4.718,-.224,.104],[.16,4.498,-.171,.089]])
   cast(g,wet,[[.019,5.485,-.024,.404,.235],[0,5.751,-.117,.355,.235],[-.029,5.941,-.068,.321,.244]],8,.038)
   cast(g,green,[[0,5.747,-.097,.291,.218],[.021,6.085,.06,.288,.213],[.054,6.421,.141,.435,.251],[.03,6.593,.232,.333,.199],[.041,6.661,.249,.097]],8)
   cast(g,verdigris,[[.037,6.489,.197,.14],[.043,6.825,.299,.112]])
   head(g,.055,6.717,.317,1.208,verdigris,.179,wet)
   cast(g,green,[[-.271,6.493,.216,.172],[-.423,6.261,.431,.129],[-.439,6.118,.666,.099],[-.354,6.272,.843,.122],[-.249,6.532,.984,.076],[-.226,6.611,.987,.117],[-.209,6.702,.982,.072]])
   cast(g,green,[[.359,6.424,.19,.164],[.563,6.118,-.139,.138],[.587,5.946,-.354,.112],[.662,5.678,-.127,.114],[.67,5.508,-.014,.079],[.635,5.373,.117,.097],[.609,5.337,.178,.067]])
}
function stamp(g,x,y,z,text){
   level(g,105,()=>{
      B(g,x,y,z,.834,.533,.461,lichen,.032,STONE)
      F(g,x,y+.148,z+.24,.769,.324,0x7e5271,IRON)
      g.sign(text,x,y+.353,z+.254,.553,.101,0xf1ddbb)
      for(let i=0;i<2;i++)F(g,x,y+.201+i*.037,z+.246,.351+.232*i,.016,0xd5c3a2,IRON)
   })
}
// A small set of open cups is repeated among the rose bushes.
function bloom(g,c){
   level(g,105,()=>{
      for(let j=0;j<6;j++){
         const p=(i,r,y)=>[r*cos(TAU*i/6),y,r*sin(TAU*i/6)]
         const A=p(j,.108,.116),B=p(j+1,.108,.116)
         g.quad(p(j,.041,.0),A,B,p(j+1,.041,.0),c,30)
         g.tri(A,B,[.0,.139,.0],tint(c,1.28),30)
      }
   })
}
function roseBed(ctx,g,x,z,s){
   const r=g.rand
   for(let i=0;i<8;i++){
      const u=x+(r()-.5)*2.713*s,v=z+(r()-.5)*1.646*s
      ctx.patch.shrub(r,...xz(g,u,v),.146,(.493+.223*r())*s,i%3)
      const h=(.653+.227*r())*s
      ctx.patch.herb(r,...xz(g,u,v),.229,h,i%3===2?6:5)
      level(g,105,()=>{
         const y=.339+h*.691
         for(let j=0;j<4;j++){
            const c=pick(r,[0xd7596c,0xba4053,0xf28177,0xe7a193])
            const d=j*1.612,X=u+.183*s*cos(d),Z=v+.214*s*sin(d),Y=y+.142*s*sin(i+j)
            ctx.repeat('runner roses '+c,o=>bloom(o,c),g,X,Y,Z,d,s)
         }
      })
   }
}
// 行健. The path lines up with the plaque on the back of the west stand.
export function medalGarden(ctx){
   const b=buildings[652],g=tile(ctx,b,'行健'),f=base(ctx,b,'rose walk')
   boundary(ctx,b,-72.732,-15.668,-15.653,12.296)
   boundary(ctx,b,-72.741,-15.659,-15.654,12.194,'skipGrass')
   function garden(j){
      j.frame(-46.8,-1.6,Q,()=>{
         if(j===f){
            plate(f,0,-2.633,26.766,56.916,0xb29f82,paving,.121)
            plate(f,0,-2.476,25.963,56.541,0xb9a68b,paving,.126)
            for(const t of BOTH){
               for(const s of BOTH){
                  const L=s>0?18.572:22.428,X=t*7.591,Z=s*(4.43+L/2)
                  plate(f,X,Z,8.611,L,0x64833d,grass,.14)
               }
               plate(f,t*10.126,-.115,3.967,7.109,0x81904d,grass,.144)
               cut(f,2.179*t,-30.767,2.179*t,25.653,.241,0x947d68,paving,.152)
            }
            spot(f,0,0,5.113,0xa6977f,.152,38,paving)
            arc(f,0,0,4.883,0,TAU,0xe2cda6,.161,.133,42,paving)
            return
         }
         g.cyl(0,.148,0,3.13,3.071,.182,stone,18,STONE)
         g.cyl(0,.321,0,2.689,2.611,.212,quartz,18,STONE)
         g.cyl(0,.533,0,2.183,2.179,.117,stone,18,STONE)
         turn(g,0,.61,0,[[0,1.139],[.144,1.139,stone],[.206,1.021,quartz],[3.024,1.019,stone],
            [3.096,.968,quartz],[3.113,.763,lichen],[3.328,.761,wet],[3.344,0,green]],22,stone,STONE)
         level(g,105,()=>row(7,.378,y=>g.cyl(0,y,0,1.024,1.024,.019,lichen,22,IRON),2.199))
         level(g,267,()=>runner(g))
         stamp(g,-1.766,.173,3.167,'行健')
         for(const t of BOTH){
            for(const s of BOTH){
               const L=s>0?18.572:22.428,X=t*7.591,Z=s*(4.43+L/2)
               edging(g,t*3.348,Z-L/2,t*3.348,Z+L/2,.249,.214,.162,stone)
               edging(g,t*11.85,Z-L/2,t*11.85,Z+L/2,.249,.214,.162,stone)
               edging(g,t*3.35,Z-L/2,t*11.85,Z-L/2,.249,.214,.162,stone)
               edging(g,t*3.35,Z+L/2,t*11.85,Z+L/2,.249,.214,.162,stone)
               hedge(ctx,g,t*10.761,Z-L*.437,t*10.768,Z+L*.437,1.624,2.092,.154)
               hedge(ctx,g,t*4.377,Z-L*.427,t*4.377,Z+L*.427,.726,1.146,.154)
               roseBed(ctx,g,6.077*t,s*5.818,1.256)
               roseBed(ctx,g,5.779*t,s*8.554,1.139)
               roseBed(ctx,g,5.923*t,s*11.257,1.091)
               gardenAt(ctx,g,X,s*15.674,1.646,4,.148)
               gardenAt(ctx,g,t*6.123,s*19.327,1.264,5,.148)
               settee(ctx,g,t*12.494,Z,t*Q,.139)
            }
            gardenAt(ctx,g,t*9.466,-.119,1.772,5,.14)
            for(let i=0;i<3;i++)tree(ctx,g,t*(8.18+g.rand()),-24.661+i*5.18+g.rand(),5.155+g.rand()*3.763,i?'ginkgo':'cedar')
            tree(ctx,g,t*9.818,19.126,7.949,'scholar')
            lamp(ctx,g,t*2.362,.441,1.772,.426)
         }
      })
   }
   garden(g);garden(f);g.emit();f.emit()
}

// 毕业时刻. Five academic gowns fan out from a single patinated slab.
function graduates(g){
   B(g,0,.143,0,4.388,.477,2.394,0x78543e,.049,IRON)
   B(g,0,.579,0,4.173,.164,2.186,wet,.041,IRON)
   row(5,.647,(x,i)=>{
      const side=i<2?-1:1,y=i===2?2.989:2.722+(i%2)*.111,u=.178*x
      g.frame(x,.317*abs(x)-.274,.08-.269*x,()=>{
         const c=i%2?wet:0x595649
         for(const s of BOTH){
            const a=.167*s+.053*sin(4*i)
            const toe=(s===side&&abs(x)>1)?.555:.154
            const h=toe>.2?.239:0
            cast(g,c,[[a*1.242,.759+h,-toe,.064],[a*1.389,1.176,-toe*.546,.104],[a*1.016,1.739,-.029,.126]],5)
            foot(g,a*1.244,.718+h,-toe,.205,c,.658)
         }
         cast(g,c,[[u*.617,1.584,.071,.376,.25],[u*.522,1.958,.075,.316,.183],
            [u*.63,2.257,.029,.274,.194],[u*.917,y-.206,0,.34,.183],[u,y-.099,.034,.169,.141]],12,.161)
         cast(g,green,[[u,y-.231,.011,.093],[u,y+.03,.117,.081]],6)
         head(g,u,y-.053,.128,.998,0x87735b,side*.274,shadow)
         for(const s of BOTH){
            const v=[u+.289*s,y-.276,.043],high=side===s||i===2
            const wrist=[u+s*(high?.711:.49),y+(high?.673:.449)+.137*sin(i*3.667),.314+s*.184]
            cast(g,c,[[...v,.234],[u+s*.566,y+.064,.123,.181],[wrist[0],wrist[1]-.196,wrist[2],.128]],7,.11)
            cast(g,bronze,[[wrist[0],wrist[1]-.317,wrist[2],.082],[...wrist,.071],[wrist[0]+s*.093,wrist[1]+.113,wrist[2],.054]],5)
            if(high&&i!==2||i===2&&s<0){
               const [X,Y,Z]=wrist
               g.frame(X,Z,i*.487,()=>{
                  g.cyl(0,Y+.009,0,.122,.208,.15,shadow,7,IRON)
                  const p=(x,z,y=0)=>[x,Y+.189+x*s*.234+z*.259+y,z]
                  const C=[p(-.279,-.279),p(-.279,.279),p(.279,.279),p(.279,-.279)]
                  g.quad(...C,c,IRON)
                  for(let i=0;i<4;i++){
                     const A=C[i],D=C[(i+1)%4]
                     g.quad(A,D,[D[0],D[1]-.051,D[2]],[A[0],A[1]-.051,A[2]],shadow,IRON)
                  }
                  level(g,84,()=>g.beam(C[2],[.34,Y-.059,.36],.021,brass,4,IRON))
               })
            }
            level(g,105,()=>g.beam([u+s*.179,y-.09,.169],[u*.868,y-.44,.251],.036,brass,5,IRON))
         }
      })
   })
   stamp(g,-2.694,.14,.793,'毕业时刻')
}
// 奋进. One foot is the only bearing point, the ball has just left
// the raised boot. Its diagonal silhouette faces the southern square.
function kick(g){
   B(g,0,.143,0,2.403,1.017,2.086,0x716d56,.046,IRON)
   g.cyl(0,1.14,0,1.034,.986,.181,green,16,IRON)
   cast(g,green,[[-.55,1.288,.149,.111],[-.545,1.52,.138,.157],[-.551,1.804,.117,.138],[-.673,2.271,.138,.213],[-.632,2.492,.157,.198]])
   cast(g,green,[[-.647,2.394,.111,.205],[-.195,2.509,.081,.285],[.351,2.711,.157,.271]])
   cast(g,verdigris,[[.116,2.679,-.197,.274],[-.123,3.101,-.243,.244],[-.447,3.658,-.292,.196],
      [-.607,3.689,-.294,.189],[-.909,3.367,-.211,.199],[-1.187,3.121,-.166,.119]])
   cast(g,green,[[-1.027,3.224,-.198,.097],[-1.217,3.095,-.146,.146],[-1.434,2.856,-.079,.065]])
   orb(g,-1.425,3.301,-.098,.226,verdigris,IRON,10)
   cast(g,wet,[[-.032,2.662,.021,.274,.428],[.216,2.876,.015,.297,.461],[.394,2.974,.029,.261,.358]],10,.099)
   cast(g,green,[[.179,2.774,.03,.264,.386],[.667,3.201,.017,.241,.306],[1.197,3.566,.034,.274,.421],[1.593,3.829,.005,.174,.369]],9)
   cast(g,green,[[1.294,3.668,.07,.197],[1.354,4.029,.047,.137]],6)
   head(g,1.286,3.888,.074,1.217,verdigris,1.396,green)
   cast(g,verdigris,[[1.429,3.826,.273,.202],[1.778,4.023,.356,.21],[2.025,4.31,.457,.174],[2.013,4.682,.491,.133],[1.918,4.926,.478,.099],[1.768,4.914,.51,.102],[1.679,4.801,.527,.072]])
   cast(g,green,[[1.338,3.612,-.264,.183],[1.869,3.34,-.559,.166],[2.141,3.102,-.884,.098],[2.299,2.976,-.957,.066]])
   stamp(g,-1.67,.14,.662,'奋进')
}
function discus(g){
   B(g,0,.143,0,2.91,.22,2.184,stone,.042)
   B(g,0,.351,0,2.597,1.438,1.887,0x61544b,.042)
   g.cyl(0,1.76,0,.946,.973,.159,wet,15,IRON)
   for(const s of BOTH){
      const x=s*.17
      cast(g,bronze,[[x+.334,1.957,.119,.105],[x+.21,2.348,.181,.142],[x+.089,2.598,.228,.179],
         [x+.014,2.932,-.131,.214],[x-.071,3.191,-.261,.222]])
      foot(g,x+.335,1.884,.193,.669,shadow)
   }
   cast(g,shadow,[[.061,2.929,-.191,.446,.297],[-.063,3.197,-.239,.461,.312],[-.092,3.277,-.167,.371,.231]],9,.066)
   cast(g,bronze,[[-.067,3.155,-.17,.327,.211],[-.165,3.448,-.024,.271,.206],[-.113,3.755,.106,.417,.265],[-.066,3.891,.206,.382,.211],[.073,3.937,.239,.149,.151]],8)
   cast(g,bronze,[[.059,3.868,.21,.156],[.136,4.117,.337,.116]],6)
   head(g,.104,4.019,.341,1.133,brass,-.914,shadow)
   cast(g,bronze,[[-.343,3.826,.027,.173],[-.744,3.842,-.151,.151],[-1.039,3.826,-.331,.112],[-1.51,3.584,-.299,.097],[-1.777,3.438,-.227,.074]])
   cast(g,bronze,[[.211,3.844,.209,.176],[.743,3.983,.35,.152],[1.143,4.091,.183,.123],[1.689,4.304,.176,.117],[1.963,4.272,.245,.071]])
   g.cyl(-1.833,3.326,-.304,.243,.222,.156,bronze,13,IRON)
   stamp(g,-1.879,.14,.784,'掷铁饼者')
}
export function arenaBronzes(ctx,g,f){
   level(g,267,()=>{
      g.frame(-40.3,60,-.219,()=>graduates(g))
      g.frame(33.7,58.9,.37,()=>kick(g))
      g.frame(-80.5,30.5,-.71,()=>discus(g))
   })
   spot(f,-80.5,30.5,4.441,0xb6a886,.14,32,paving)
   arc(f,-80.5,30.5,4.327,0,TAU,0x97836b,.156,.149,32,paving)
}
