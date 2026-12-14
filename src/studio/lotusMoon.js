// The six-sided pavilion on East Hill. The opposite openings follow the
// shore, with the plaque hung inside the beam and a second rise beyond it.
import {random} from '../geometry.js'
import {tau,H,col as F,pick,mix,lerp,raise,tone,glaze,sat,xy,pt,sides,group,along,unroll,line,strip,band,stroke,
   bevel,turned,baluster,pavers,course,ridge,plaque,light,lantern,avoid} from './lotusCraft.js'
import {tiles} from './lotusTile.js'
import {terrace} from './lotusShade.js'
import {crag} from './lotusKarst.js'
import {groundMesh,elevatedPlants,flagTiles} from './lotusTerrain.js'
import {bench,pillarLight} from './lotusProps.js'
import {canGrow} from './lotusBanks.js'
const {min,max,round,floor,abs,sin,cos,tan,PI,hypot,pow,atan2}=Math
const b={x:-511.24,z:64.57,a:-.947,i:152016}
const y0=2.846,E=y0+3.722,six=PI/3,S=tan(PI/6),W=1.914,D=3.071
const ash=0xa69e90,pale=0xccc4b4,stone=0xb7afa1,red=0xbb4131,wine=0x882925,jade=0x3d7a69,teak=0x613727
const N=2.342,high=3.794,low=1.826
const smooth=t=>t*t*(3-2*t)
const distanceTo=(x,z,a,c)=>{
   const dx=c[0]-a[0],dz=c[1]-a[1],t=sat(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz))
   return [hypot(x-a[0]-t*dx,z-a[1]-t*dz),t]
}
const lowerWalk=[[.388,-8.312],[3.073,-12.676],[7.736,-16.236]]
const sideWalk=[[.061,9.102],[-4.512,9.332],[-8.214,7.914]]
function hill(x,z){
   const west=max(5.268,8.714+.37*(8.-z)+max(0,z-8)*.674)-1.075
   const east=min(10.579,9.927+.728*(z+10.21))
   const span=x<0?west:east
   const width=abs(x)
   const flat=min(span*.613,3.152+.904*sat((-z-2.65)*.62))
   const t=sat((width-flat)/max(.295,span-flat))
   const edge=sat((22.923-abs(z))/10.372)
   const path=smooth(sat((z-4.517)/4.047))
   const valley=smooth(sat((-z-2.164)/1.573))
   const face=mix(mix(N,low-.171,valley),high-.218,path)
   const shake=.327*sin(.729*x-z*.563)+.193*sin(.819*z+x*.63)+.117*cos(1.723*z+.313*x)
   let y=(face+shake*t*1.441)*edge*(1-smooth(t))-.067
   if(z< -6.926&&x> -3.189){
      for(let i=0;i<2;i++){
         const [d,t]=distanceTo(x,z,lowerWalk[i],lowerWalk[i+1]),u=(t+i)*.5
         y=mix(y,low*(1.-u)-.213,smooth(sat((2.619-d)/1.744)))
      }
   }
   if(z>6.012&&x<3.417){
      for(let i=0;i<2;i++){
         const [d,t]=distanceTo(x,z,sideWalk[i],sideWalk[i+1])
         const h=mix(high,.102,.5*(i+t))-.376
         y=mix(y,h,smooth(sat((2.513-d)/1.798)))
      }
   }
   return y
}
function hex(R){
   return Array.from({length:6},(_,j)=>{
      const a=j*six
      return [R*S*cos(a)-R*sin(a),R*cos(a)+R*S*sin(a)]
   })
}
function screen(g,w,h,y,z,k){
   const n=max(1,round(w/.77)),d=w/n
   g.box(0,y,z,w,.076,.062,k,0,'wood')
   g.box(0,y+h-.078,z,w,.077,.067,k,0,'wood')
   if(!n)return
   g.detail(()=>{
      for(let j=0;j<n;j++){
         const x=(j+.5-n*.5)*d
         g.box(x-d*.463,y+.035,z,.036,h-.078,.045,k,0,'wood')
         g.box(x+d*.462,y+.036,z,.034,h-.076,.044,k,0,'wood')
         g.box(x,y+h*.461,z,d*.928,.032,.056,k,0,'wood')
         for(const s of sides){
            const u=x+s*d*.241
            g.box(u,y+(s<0?.518:.115)*h,z,.034,h*.371,.047,k,0,'wood')
            g.fine(()=>{
               for(const a of sides){
                  const q=u-a*s*.113,dz=z+a*.026
                  band(g,q,y+(s<0?.316:.638)*h,dz,d*.316,.024,jade,'wood')
               }
            })
         }
      }
   })
}
function lowRail(g,w,y,z){
   const n=max(1,round(w/.667)),d=w/n
   bevel(g,0,y+.548,z,w,.077,.167,red,.014,'wood')
   g.box(0,y+.081,z,w,.078,.132,wine,0,'wood')
   for(let j=0;j<=n;j++)g.box((j-n*.5)*d,y,z,.067,.611,.119,red,0,'wood')
   screen(g,w-.077,.416,y+.143,z,jade)
}
function bracket(g,w,y,z){
   g.box(0,y-.604,z,w,.585,.201,wine,0,'wood')
   g.box(0,y-.669,z,w,.079,.217,red,0,'wood')
   g.box(0,y-.055,z,w+.127,.127,.329,0x7d3b31,0,'wood')
   screen(g,w-.119,.461,y-1.091,z,jade)
   for(const s of sides){
      const x=s*(w*.5-.047)
      g.box(x,y-.527,z,.329,.139,.429,jade,0,'wood')
      g.box(x,y-.398,z,.462,.147,.652,0x30756e,0,'wood')
      g.box(x,y-.277,z,.566,.157,.832,F.pine,0,'wood')
      g.box(x,y-.158,z,.337,.156,1.094,jade,0,'wood')
      g.detail(()=>{
         for(const a of sides){
            const q=z+a*.144
            band(g,x-.153*s,y-.566,q,.154,.511,0x295476)
            band(g,x-.153*s,y-.527,q+.009*a,.071,.424,0x467765)
            band(g,x-.249*s,y-.564,q+.012*a,.018,.541,F.gilt)
            g.tri([x,y-1.391,q],[x,y-1.042,q],[x-s*.363,y-1.042,q],F.teal,'wood')
            stroke(g,x,y-1.322,x-s*.329,y-1.049,q+.008*a,.037,F.gilt)
            const d=z+a*.425
            band(g,x,y-.249,d,.241,.11,0x32886d)
            band(g,x,y-.237,d+a*.015,.181,.027,F.gilt)
            const p=z+a*.561
            g.quad([x-s*.024,y-.469,p],[x+s*.071,y-.469,p],
                   [x+.237*s,y-.251,p],[x-.146*s,y-.251,p],0x267862,'wood')
            band(g,x+.029*s,y-.279,p+a*.006,.367,.039,F.washed)
            band(g,x+.029*s,y-.466,p+a*.006,.139,.023,F.washed)
            stroke(g,x-.069*s,y-.452,x-.151*s,y-.251,p+a*.01,.019,F.gilt)
            stroke(g,x+.099*s,y-.452,x+.215*s,y-.251,p+a*.01,.018,F.gilt)
            g.fine(()=>{
               const u=x-s*.239
               for(let j=0;j<7;j++){
                  const h=y-.564+.071*j
                  band(g,u,h,q+a*.016,.026,.021,F.gilt)
                  band(g,u+s*.057,h,q+a*.013,.019,.018,F.gilt)
               }
               for(let j=0;j<3;j++){
                  const U=x-s*(.147+.221*j),d=y-1.174+.104*j
                  band(g,U,d,z+a*.047,.089,.038,F.washed)
               }
            })
         }
         for(let j=0;j<4;j++){
            const X=x-s*(.267+.041*j),h=y-.511+j*.106
            band(g,X,h,z+.126,.019,.049,F.washed)
            band(g,X,h,z-.144,.019,.049,F.washed)
         }
      })
   }
}
function peak(g,ctx){
   const height=1.313,c=0x888886,crest=0xa5a095
   for(let j=0;j<6;j++)g.frame(0,0,j*six,()=>{
      const w=2*W*S
      baluster(g,W*S,y0,W,E-y0+.063,.147,red,stone)
      if(j%3===0){
         const d=(w-.863)*.5
         for(const s of sides)g.frame(s*(w*.5-.5*d),0,0,()=>lowRail(g,d,y0,W))
      }else lowRail(g,w,y0,W)
      bracket(g,w,E,W)
      if(j===0)g.frame(0,W-.198,PI,()=>{
         plaque(g,0,E-.365,0,'色月塘荷',1.453,.664,0xffdf8f,0x222b39)
         for(const s of sides){
            const x=s*.423
            g.cyl(x,E-.606,.112,.045,.069,.069,F.gilt,7,'metal')
            g.cyl(x,E-.669,.111,.012,.012,.087,F.gilt,5,'metal')
         }
      })
      const roof=(u,v)=>{
         const x=2*u-1
         const radius=mix(D,.116,v)
         const crown=.462*x**4*(1-v)**2.411
         const y=E+.074+height*(.377*v+.623*v*v)+crown
         return [radius*x*S,y,radius]
      }
      course(g,roof,2*D*S,3.116,c,{step:.221,hip:true,flare:.567})
      ridge(g,t=>raise(roof(0,t),.067),11,.117,crest)
      const r=t=>raise(roof(0,t),.257-.153*t)
      line(g,r,8,.069,0x908d80,'roof',5)
      g.detail(()=>{
         const t=t=>raise(roof(.5,t),-.238)
         line(g,t,5,.098,F.pine,'wood',6)
         for(const s of sides)line(g,a=>addX(t(a),.062*s,-.071),4,.016,F.gilt,'wood',5)
         // The hexagonal inner frame preserves the view of the sky well.
         g.box(0,E+.097,W*.627,w*.657,.203,.152,0x286152,0,'wood')
         g.beam([-w*.36,E+.104,W*.56],[w*.467,E+.161,-.093],.062,0x286357,6,'wood')
         unroll(8,(a,b)=>{
            const u=(a+b)*.5
            g.beam(raise(roof(u,0),-.207),raise(roof(u,.456),-.252),.041,jade,6,'wood')
            const p=raise(roof(u,0),-.221)
            g.box(p[0],p[1],p[2],.059,.054,.048,F.gilt,0,'wood')
         })
      })
      if(j===1||j===4)lantern(g,ctx.lights,0,E-1.138,W-.718,j===1?.416:.26,.153,.604)
   })
   const y=E+height+.062
   turned(g,0,y,0,[[0,.231],[.068,.259],[.102,.243],[.153,.175],[.324,.136],[.367,.196],[.463,.177],[.471,.13],
      [.656,.154],[.731,.124],[.771,.067],[.791,0]],0xa3967f,12)
   g.detail(()=>{
      g.cyl(0,y+.118,0,.242,.216,.037,F.ash,12,'stone')
      g.cyl(0,y+.673,0,.161,.171,.075,0x8d897d,12,'stone')
      g.cyl(0,y+.471,0,.143,.198,.256,0xa19b8e,12,'stone')
      g.cyl(0,y+.699,0,.193,.202,.056,0x827969,12,'stone')
      g.cyl(0,y+.751,0,.204,.197,.177,0xa69f91,12,'stone')
      g.cyl(0,y+.93,0,.211,.197,.038,0xc0b9ac,12,'stone')
   })
}
const addX=(p,x,y)=>[p[0]+x,p[1]+y,p[2]]

function stepPath(g,P,h,w){
   for(let i=0;i<P.length-1;i++){
      const dh=h[i+1]-h[i]
      along(g,P[i],P[i+1],L=>{
         const n=max(2,round(abs(dh)/.199)),d=L/n
         for(let k=0;k<n;k++){
            const t=(k+.5)/n,X=(t-.5)*L
            const Y=h[i]+dh*t
            const wide=w*(.946+.119*g.rand())+.061*sin(k*2.467)
            const z=.077*sin(.941*k)+.047*g.rand()
            bevel(g,X,Y-.657,z,d+.103,.659,wide,tone(0xb2aa9c,.914+.156*g.rand()),.031)
            g.detail(()=>{
               const pale=.939+.121*g.rand()
               g.flat(X,Y+.008,z,d-.018,wide-.088,tone(stone,pale),0,'stone')
               if(d>.667){
                  g.flat(X,Y+.013,z+.276*sin(k*1.246),d-.036,.018,0x817665,0,'stone')
                  g.flat(X+.173*d,Y+.013,z,d*.032,wide-.083,0x918578,0,'stone')
               }
            })
         }
      })
   }
}
function platform(g,ctx){
   const L=2.223
   g.extrude([hex(L-.041)],1.793,.899,ash,'stone')
   g.extrude([hex(L+.068)],y0-.202,.143,pale,'stone')
   g.extrude([hex(L+.057)],y0-.061,.041,stone,'stone')
   flagTiles(g,hex(L+.046),y0-.023,.726,0xc3b9ac,212743)
   for(let i=0;i<6;i++)g.frame(0,0,i*six,()=>{
      g.detail(()=>{
         for(let j=-2;j<=2;j++){
            const X=(L-.073)*S*j*.368
            band(g,X,2.152,L-.034,.014,.473,0x8c8475)
         }
      })
   })
   const Z=L+.131
   for(let j=0;j<4;j++){
      const Y=mix(y0,low,(j+1)/5),z=-Z-.359*j,w=1.436+j*.154
      bevel(g,0,Y-.971,z,w,.971,.397,tone(pale,.968+.071*g.rand()),.021)
      g.detail(()=>{
         g.flat(0,Y+.003,z-.134,w-.119,.026,F.marble)
         g.flat(.438*sin(5*j),Y+.005,z,.013,.341,0x7a7469)
      })
   }
   for(let j=0;j<2;j++){
      const Y=.159*(1-j)+2.476
      bevel(g,0,Y-.443,Z+.378*j,1.383+.531*j,.452,.483,F.soap,.031)
   }
   const court=[[-2.54,-3.733],[-3.298,-5.915],[-2.654,-7.891],[-.587,-8.628],[2.167,-8.238],[3.146,-7.338],
      [3.497,-5.041],[2.341,-3.729],[1.361,-3.641],[-1.338,-3.636]]
   g.extrude([court],.898,low-.915,F.ash,'stone',ash,'stone')
   flagTiles(g,court,low-.018,.716,0xb9b2a4,14476)
   const east=[[-2.136,2.701],[-2.114,3.719],[-1.137,5.033],[1.243,5.047],[2.188,4.307],[2.298,2.727]]
   g.extrude([east],1.732,.681,F.ash,'stone')
   flagTiles(g,east,2.409,.768,0xb6ac9c,17348)
   stepPath(g,[[0,4.832],[-.353,6.852],[.061,9.102]],[2.431,3.231,high],1.663)
   stepPath(g,lowerWalk,[low,low*.5,.096],1.873)
   stepPath(g,sideWalk,[high,(high+.121)*.5,.116],1.581)
   g.cyl(0,high-.831,10.5,2.424,2.318,.797,F.ash,10,'stone')
   const ring=Array.from({length:10},(_,i)=>[2.317*cos(tau*i/10),10.5+2.317*sin(tau*i/10)])
   flagTiles(g,ring,high-.034,.864,0xb5afa1,28184)
   // Stone table visible beyond the interior tablet.
   g.detail(()=>{
      for(let j=0;j<9;j++){
         if(j===3||j===7)continue
         const a=tau*j/9
         crag(g,2.141*cos(a),high-.931,10.48+2.147*sin(a),1.324,.847,.841+.221*g.rand(),a+H,0,.04,.433)
      }
   })
   const x=.481,z=10.792
   turned(g,x,high-.031,z,[[0,.326],[.129,.302],[.184,.197],[.498,.165],[.591,.208],[.613,.573],[.741,.554],[.746,0]],stone,10)
   for(let i=0;i<3;i++){
      const a=2.094*i+.29,X=x+1.066*cos(a),Z=z+1.066*sin(a)
      turned(g,X,high-.013,Z,[[0,.188],[.097,.205],[.334,.142],[.361,.231],[.493,.217],[.501,0]],F.soap,8)
   }
   g.detail(()=>{
      // The west shoulder is a long horizontal shelf, the opposite
      // end splits into upright shards. The five ascent treads stay open.
      g.weathered=true
      crag(g,1.71,1.612,-2.811,1.493,1.121,1.021,.059,0,.056,.397)
      crag(g,2.062,1.646,-2.01,1.596,1.031,1.124,.071,0,.091,.31)
      crag(g,1.174,1.721,-3.503,.538,.747,.522,.418,2,.037,.217)
      crag(g,2.319,1.483,-3.381,.651,.864,.721,.516,3,.061,.27)
      crag(g,-1.279,1.741,-2.81,.777,1.178,.77,.155,2,.047,.304)
      crag(g,-1.834,1.678,-2.873,.747,.614,1.031,-.159,2,.073,.263)
      crag(g,-2.319,1.548,-2.712,1.217,1.031,.833,-.394,0,.056,.269)
      crag(g,-1.461,1.719,-3.361,.493,.426,.381,.136,3,.094,.413)
      crag(g,-1.988,1.736,-3.409,.484,.636,.571,.171,1,.039,.478)
      crag(g,-2.443,1.61,-1.812,1.013,1.817,.914,-.104,0,.031,.379)
      g.weathered=false
      // Low stone seat in the open forecourt seen through the opposite
      // arch. The taller table and round stools stand behind the pavilion.
      g.frame(-1.326,-7.153,.322,()=>{
         bevel(g,0,low+.362,0,1.553,.146,.469,0xe0dacf,.029)
         for(const s of sides)bevel(g,s*.489,low,0,.19,.386,.317,pale,.019)
      })
   })
   for(const s of sides)bench(g,s*(s===1?2.616:2.271),low+.012,-5.692,s*1.432,1.963,0xad744c)
   // Small steel garden standard beside the slope. No visible lamp in the
   // old photograph, so the warm pool originates under the shade.
   const a=2.898,Y=hill(a,2.33)
   g.cyl(a,Y-.149,2.333,.076,.054,3.439,0xa4aaa9,9,'metal')
   g.cyl(a,Y+3.273,2.333,.089,.091,.078,0xbcc3bc,9,'metal')
   g.box(a+.124,Y+2.642,2.333,.216,.347,.173,0xc1c0b0,0,'metal')
   g.box(a+.124,Y+2.959,2.333,.224,.041,.188,0xdcd1bd,0,'metal')
   g.beam([a,Y+2.643,2.333],[a-.318,Y+2.962,2.332],.024,0x999c8e,5,'metal')
   g.beam([a,Y+2.917,2.333],[a-.446,Y+2.986,2.332],.032,0x71766b,7,'metal')
   g.box(a-.477,Y+2.879,2.333,.214,.089,.164,0x797360,0,'metal')
   g.box(a-.477,Y+2.837,2.333,.181,.057,.141,0xffe6ae,0,'lamp')
   light(g,ctx.lights,a-.437,Y+2.793,2.341,.262,1)
   pillarLight(g,ctx.lights,.347,hill(.34,-12.77)-.079,-12.774,2.148,.497,1)
   pillarLight(g,ctx.lights,-4.776,hill(-4.78,10.76)-.051,10.76,1.76,.417)
}
function gardenWalk(x,z,r){
   if(hypot(x,z)<2.963+.19*r||x>-3.099-r&&x<3.413+r&&z< -2.333&&z> -8.492-r)return true
   if(hypot(x,z-10.5)<2.443+.519*r||abs(x)<1.694+r&&z>=1.864&&z<9.137)return true
   for(const p of [lowerWalk,sideWalk])for(let j=0;j<2;j++)
       if(distanceTo(x,z,p[j],p[j+1])[0]<.971+r)return true
   return false
}
function trees(ctx,garden){
   const tree=[
      [-6.369,2.577,9.873,'cedar'],[7.951,8.136,5.249,'scholar'],
      [-7.239,-3.417,8.572,'cedar'],[8.924,-7.17,4.833,'apple'],
      [-7.573,12.516,11.317,'ginkgo'],[-6.141,16.272,10.192,'plane'],
      [7.364,17.574,9.117,'cedar'],[-9.974,-14.797,9.334,'plane'],
      [-8.769,-8.637,9.653,'scholar'],[-9.752,-4.818,10.179,'cedar'],
      [-5.743,-15.963,4.711,'apple'],[9.917,10.31,6.246,'apple'],
      [-6.704,-19.946,9.231,'ginkgo'],[-4.271,20.162,8.917,'scholar']
   ]
   const rd=random(916021)
   const spots=(u,v,w,d,n,jitter)=>{
      for(let i=0;i<n;i++){
         const x=u+w*(rd()-.5),z=v+d*(rd()-.5)
         if(gardenWalk(x,z,.373))continue
         const y=hill(x,z),[X,Z]=xy(b,x,z)
         if(y<.042||!canGrow(X,Z,.273))continue
         garden.bamboo(rd,X,Z,y-.111,jitter*(.647+.432*rd()))
      }
   }
   elevatedPlants(ctx,b,garden,hill,tree,{seed:36311,radius:21.154,minLength:2.327,count:481,rate:1.318,avoid:gardenWalk})
   spots(-4.621,2.714,3.362,4.237,13,1.192)
   spots(-3.969,.111,1.128,2.962,7,1.271)
   spots(5.837,-.757,2.311,4.738,6,.938)
   spots(-5.048,-4.783,2.256,5.316,9,1.273)
   spots(3.854,9.312,3.691,5.487,9,1.248)
   spots(-8.527,-10.367,5.171,5.617,12,.949)
   spots(-6.072,11.653,2.714,3.701,7,.907)
   for(let i=0;i<39;i++){
      const j=i%2===0?1:-1
      const x=j*(1.273+rd()*1.561),z=-2.216-rd()*1.867
      if(hypot(x,z)<2.719)continue
      const [X,Z]=xy(b,x,z),size=.689+.844*rd()
      const y=hill(x,z)
      if(i%3===0)garden.stone(rd,X,Z,y-.218,.587*size,4+floor(4*rd()))
      if(i%5===0)garden.herb(rd,X,Z,y+.122,size,rd()<.774?3:7)
   }
   for(const [x,y,z,dye,h]of [[-1.737,2.126,-3.41,7,1.114],[-1.898,2.278,-3.251,3,.992],
      [-1.437,1.946,-3.593,3,.673],[1.572,1.919,-3.721,3,.796],
      [2.049,2.047,-3.409,3,.537],[2.341,2.239,-3.17,6,.897]]){
      const [X,Z]=xy(b,x,z)
      garden.herb(rd,X,Z,y,h,dye)
   }
   for(let i=0;i<17;i++){
      const x=(rd()-.5)*4.813,z=-4.366-rd()*2.853
      const [X,Z]=xy(b,x,z)
      garden.leaf(rd,X,Z,low+.018,.581+.374*rd())
   }
}
export function moon(ctx,garden){
   avoid(ctx.skipTree,b,.433,-2.478,13.527,33.647,.714)
   avoid(ctx.skipTree,b,.112,15.025,8.526,14.33,.784)
   avoid(ctx.skipLamp,b,.441,.521,14.224,25.733,.173)
   groundMesh(ctx,b,[-17.661,-23.647,11.623,23.918],hill,.674)
   const atelier=tiles(b.i,1,true)
   const shade=terrace(ctx,b,[6,y0,99,D-.245]),start=ctx.lights.length
   group({...ctx,add:shade.add},b,g=>{
      g.atelier=atelier
      g.post=shade.post
      platform(g,ctx)
      peak(g,ctx)
      shade.finish(ctx.lights.slice(start))
   },137)
   atelier.emit(ctx)
   trees(ctx,garden)
}

