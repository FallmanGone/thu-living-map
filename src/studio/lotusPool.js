// Teacher Garden — the low fish pool sits north of the café. A few
// remnant bluffs continue into the water, breaking up the concrete edge.
// The opening above the middle course is real air through the rock garden.
import {random} from '../geometry.js'
import {fish,bowl,extraPools} from './lotusWater.js'
import {crag,archRock} from './lotusKarst.js'
import {flagTiles} from './lotusTerrain.js'
import {canGrow} from './lotusBanks.js'
import {tau,sides,H,col as F,xy,sat,mix,tone,glaze,pick,along,bevel,group,avoid,trunk,light,unroll} from './lotusCraft.js'
import {bench,pillarLight} from './lotusProps.js'
import {Paint} from './shuimu-core.js'
import {flow} from './shuimu-rill.js'
const {cos,sin,min,max,PI,abs,hypot,round,floor,ceil,atan2}=Math
const base={x:0,z:0,a:0,i:962110}
function ribbons(ctx){
   for(let i=0;i<extraPools.length;i++){
      const site={...base,i:base.i+i}
      const y=[.039,.034,.041][i]
      group(ctx,site,g=>g.cap(extraPools[i],y,0x5b9b99,'water'),244,false,'water')
   }
}
function spray(g,p,segments,phase){
   // The transparent holes are cut from a single continuous stream. Length
   // is in flight time here so each strand accelerates on its falling edge.
   const n=17,thick=.062
   for(let k=1;k<segments.length;k++){
      const [x,y,z,w]=segments[k-1],[X,Y,Z,W]=segments[k]
      const arc=max(.02,hypot(X-x,Z-z))
      
      const low=Y<=.062
      for(let j=0;j<=n;j++){
         const t=j/n,edge=1.-t
         const c=cos(2.179*phase+5.61*t),s=sin(phase+4.731*t)
         const u=mix(x,X,t)+.046*c,v=mix(z,Z,t)+.026*s+.179*sin(t*PI)
         const path=mix(y,Y,.049*t+.951*t*t)
         const width=(1.-.794*t*edge)*mix(w,W,t)*(.926+.107*sin(5.318*phase+7.743*t))
         const dz=(y-Y)*(.077+1.846*t)
         for(let i=0;i<=8;i++){
            const a=i/8-.5,b=sin(19*a+8.04*phase+t*4.081),d=.471-1.269*abs(a)
            const M=u+width*a+.037*cos(11.*a+phase+5*t)
            const N=path+.116*d*edge+.039*b
            const L=v+thick*b+.182*d
            const id=p.vertex(g,M,N,L,.187*b,dz*.061+arc*.519,dz,0xacc3bf,24,.932+.126*c)
            p.flow.push(width*a+phase,k-1+t,a,phase)
            if(i&&j)p.grid(id,9)
         }
      }
      if(!low)continue
      // Impact fans can only be seen within a few metres. Curl the outer
      // tips below the water to produce short and long splash streaks.
      for(let j=0;j<5;j++)for(let i=0;i<=12;i++){
         const s=i/12,t=j*.25,q=(s-.5)*2.51
         const r=.761+.183*cos(s*26+phase)
         const x=X+r*W*(.411+.514*t)*sin(q),z=Z+r*(.01+t*.976)*cos(q)
         const y=.086+.041*sin(PI*t)+.026*cos(s*7.41+t*9)-.071*t
         const id=p.vertex(g,x,y,z,.136*sin(q),1.,.147*cos(q),0x99c0b6,24)
         p.flow.push((s-.5)*W+phase,k+t*.413,s-.5,phase)
         if(i&&j)p.grid(id,13)
      }
   }
}
function ledge(g,plan){
   const rd=random(531737)
   // The two main tusks, one stepped and one fluted, frame the cascades.
   // Their thickness, head height and the pool radius are estimated.
   const bed=(x,y,z,w,d,h,a,f=0,moss=.28)=>crag(g,x,y,z,w,d,h,a,f,.076,moss)
   for(let i=-6;i<=6;i++){
      const u=i*1.081,X=u+rd()*.318,Z=-2.88+.239*sin(i*1.162)+.49*(abs(u)/7)**3
      const h=.53+.63*rd()+1.691*(1.-(abs(i)/7.16)**1.624)
      if(abs(i)<=1)continue
      bed(X,-.066,Z-.076,1.464+rd()*.351,1.31+.083*cos(i),h,rd()*.24,2,.623)
      bed(X+.279,.016,Z+.65,1.308,1.245,h*(.479+rd()*.327),rd()*.447,1,.738)
      if(i%2)bed(X-.227,h*.693,Z-.103,1.377,1.063,.724+.42*rd(),-.219,1,.344)
   }
   bed(-3.891,1.831,-2.999,1.316,1.423,.664,.217,0)
   bed(-4.688,1.693,-2.766,.698,.915,.842,-.269,2)
   bed(-2.647,1.439,-2.471,1.122,1.246,2.933,.069,2)
   bed(-2.04,1.597,-2.813,.874,.987,1.97,.143,1)
   bed(-2.916,2.628,-2.116,.438,.717,1.153,-.031,1)
   bed(-2.307,1.317,-2.112,.468,.679,1.271,.046,2)
   bed(-2.551,1.867,-1.883,1.174,.412,.341,.017,0)
   bed(-1.964,.675,-1.392,.771,.715,.647,-.136,1)
   bed(-1.411,-.017,-2.687,1.063,1.626,2.448,.141,1)
   bed(-1.754,.72,-2.034,.975,1.111,1.142,.993,2)
   bed(1.389,-.029,-2.531,.991,1.724,2.511,-.337,2)
   bed(.029,2.17,-2.599,2.985,1.522,.518,-.038,0)
   bed(-.877,.019,-3.011,.772,1.267,2.482,.142,2,.55)
   bed(.907,.006,-2.581,.627,1.248,2.493,.129,1,.471)
   bed(.838,1.931,-2.327,.816,.983,.616,-.134,0,.324)
   bed(-.542,2.058,-2.179,.938,.714,.438,.081,1,.623)
   bed(-.899,1.206,-2.361,.727,.851,.582,.133,1,.486)
   bed(-.753,2.57,-2.754,1.241,1.116,.811,.198,1)
   bed(1.146,2.319,-2.924,.983,1.342,.887,-.132,2)
   bed(1.691,2.656,-2.638,.831,1.038,.958,.865,1)
   bed(.282,-.049,-1.416,2.102,1.277,.872,-.027,0,.867)
   bed(.696,.69,-1.491,1.479,1.133,.551,-.013,3,.512)
   bed(-.611,.053,-1.485,.673,1.042,.882,-.239,1,.782)
   bed(2.93,.22,-1.577,1.307,1.31,.953,.177,1,.643)
   bed(3.136,1.042,-1.692,1.676,.828,.501,-.013,3,.612)
   for(const spec of [
       [-6.491,-.121,-.616,1.695,1.861,1.031,.061,0],[-5.567,-.072,-.119,1.846,.831,.436,.242,3],
       [-5.714,.847,-.628,1.131,.786,.591,.368,1],[-3.913,.002,-1.441,.542,.921,.531,.422,1],
       [-2.018,-.132,1.731,1.051,1.184,.719,.113,2],[-1.477,.061,1.461,1.173,.741,.567,.059,0],
       [-1.662,.199,.916,1.421,.739,.467,.583,3],[-.991,.094,2.344,1.217,.911,.722,.434,0],
       [-1.15,.601,1.941,.718,.681,.363,.361,1],[1.729,-.115,2.748,1.15,.937,.617,.941,2],
       [1.982,.057,2.08,.741,.789,.492,.268,3],[5.554,-.127,-.744,.861,1.482,.702,.174,0],
       [6.321,-.137,1.181,1.231,1.286,.534,-.467,3],[6.875,-.053,1.488,.886,.711,.711,.353,1]
   ])bed(...spec)
   for(const x of [-6.391,-5.177,-3.879,-1.879,.388,2.442,4.87,6.167]){
      const count=3+round(rd()*5)
      for(let j=0;j<count;j++){
         const v=x+.745*rd(),w=-1.783+.424*rd()
         const [X,Z]=xy(fish,v,w),h=.413+rd()*.768
         plan.stone(rd,X,Z,-.067,.782*h)
         plan.herb(rd,X+.137,Z,.028,.979*h,j%2?1:3)
      }
   }
   for(const [u,v,y,c]of [[-6.371,-.421,.92,3],[-5.067,-.331,.437,7],[-4.946,-2.74,2.187,3],
            [-3.97,-2.768,2.351,3],[-1.748,-1.927,1.693,3],[1.927,-1.761,1.127,4],[3.419,-1.671,1.439,3],
            [5.112,-2.647,1.852,3],[6.331,-2.419,1.111,3],[6.297,1.159,.374,0],[-1.441,1.851,.637,1]]){
      for(let k=0;k<4;k++){
         const [x,z]=xy(fish,u+(rd()-.5)*.391,v+(rd()-.5)*.231)
         plan.herb(rd,x,z,y-.122,.561+.437*rd(),k<3?3:c)
      }
   }
}
function bank(g,plan){
   const rd=random(791544),M=bowl.length
   for(let j=0;j<M;j++){
      const a=bowl[j],b=bowl[(j+1)%M]
      along(g,a,b,w=>{
         // +z points into the basin. The outer edge runs under the paving.
         const h=j<6?.494:.233
         g.box(0,-.041,-.117,w+.132,h,.349,0x899086,0,'stone')
         g.box(0,-.041,.048,w+.113,.149,.039,0x616d61,0,'stone')
         const N=max(1,round(w/1.118))
         unroll(N,(s,t,i)=>{
            const x=w*(.5*(s+t)-.5)
            bevel(g,x,h-.052,-.123,w/N-.012,.091,.449,tone(F.putty,.881+.134*rd()),.019)
            if(j<7||j===20||j===12||j===13)return
            g.detail(()=>{
               const W=w/N
               g.box(x,.021,-.843,W+.076,.057,1.082,F.putty,0,'stone')
               for(let k=0;k<4;k++){
                  const z=-.506-.277*k,X=x+W*(rd()-.5)
                  const [X0,,Z0]=g.p([X,0,z])
                  if(k===0&&rd()<.16)plan.herb(rd,X0,Z0,.083,.404+.196*rd(),3)
                  if(k===1&&rd()<.6)plan.leaf(rd,X0,Z0,.097,.572+.312*rd())
               }
            })
         })
      })
      if(j<7||j===12||j===13)continue
      const [X,Z]=a
      const s=.312+.661*rd()
      crag(g,X,.015,Z,.986*s,.792*s,.488*s,.163*rd(),j%2?3:0,.043,.273)
   }
   // Dress the pointed ends and the shallow grass margins, keeping the
   // paved path clear where it meets the north walk.
   for(let s of sides)for(let k=0;k<42;k++){
       const r=rd(),u=.521+rd()*.621
       let a=s*(9.991+.391*rd()+r*2.096),b=2.311+3.174*rd()-2.141*r
       if(k>27){
          a=s*(10.698+rd()*1.727)
          b=.146-2.136*rd()
       }
       const [x,z]=xy(fish,a,b)
       if(!canGrow(x,z,.267))continue
       const h=.583+.57*rd()
       if(k%4===0)plan.shrub(rd,x,z,.008,u)
       if(k%3===1)plan.stone(rd,x-.169,z+.074,-.092,h*.827)
       plan.herb(rd,x+.125,z-.031,.021,h,k%3?3:4+floor(rd()*4))
   }
   // Angle the path around a central projection rather than paving across it.
   for(const ring of [
      [[-9.317,-1.147],[-8.971,-.922],[-8.648,.656],[-7.28,2.142],[-5.172,3.058],[-5.682,4.769],[-9.723,2.966],[-10.376,.311]],
      [[-5.172,3.058],[-2.958,3.302],[-1.336,3.217],[-.493,2.796],[.527,2.836],[.971,4.916],[-5.682,4.769]],
      [[.527,2.836],[2.187,3.341],[4.036,2.721],[5.918,2.691],[7.613,1.849],[8.552,1.193],[10.017,3.301],[7.896,5.042],[.971,4.916]],
      [[8.552,1.193],[9.124,-1.061],[10.76,-.987],[10.017,3.301]]
   ])flagTiles(g,ring,.092,.734,0xafaaa0,floor(rd()*31773))
}
function flanking(ctx,g,plan){
   const rd=random(9343361)
   for(const s of sides){
      for(let i=0;i<51;i++){
         const u=(rd()-.5)*20,v=-4.156-.918*rd()
         const x=i<22?u:s*(9.016+rd()*1.081)
         const z=i<22?v:-1.697-rd()*2.332
         const [X,Z]=xy(fish,x,z)
         if(!canGrow(X,Z,.313))continue
         const h=.784+.739*rd()
         if(i%3)plan.shrub(rd,X,Z,.018,h)
         else plan.stone(rd,X,Z,-.031,h)
         plan.herb(rd,X+.133,Z-.016,.048,h,i%4?3:4+floor(rd()*4))
      }
      bench(g,10.23*s,.043,-.432,s>0?-.969:.987,2.172)
      pillarLight(g,ctx.lights,s*9.775,.032,1.867,s>0?2.732:3.016,s>0?.912:.799,s>0?0:1)
   }
   for(const [x,y,z,P]of [[.457,.626,.237,.421],[-5.921,.577,.312,.576],[3.663,.518,-.368,.529]])light(g,ctx.lights,x,y,z,P,x<2?1:0)
   for(const t of [
      [6.362,-4.764,9.378,'cypress',2.38,1],[8.972,-3.645,13.847,'scholar',1.10,2],
      [-9.389,-3.476,11.583,'cypress',2.97,1],[3.487,-4.791,6.434,'apple',2.47,1]
   ])trunk(ctx.trees,fish,...t)
}
export function pool(ctx,plan){
   ribbons(ctx)
   avoid(ctx.skipTree,fish,0,.211,23.736,15.449,.697)
   if(ctx.skipGrass)avoid(ctx.skipGrass,fish,0,.311,22.712,9.886,.517)
   avoid(ctx.skipLamp,fish,0,.003,21.741,14.137,.191)
   const p=new Paint();p.flow=[]
   group(ctx,fish,g=>{
      g.weathered=true
      bank(g,plan)
      ledge(g,plan)
      flanking(ctx,g,plan)
      spray(g,p,[[.296,2.799,-2.187,.616],[.331,1.313,-.867,.848],[.479,.023,.073,.923]],.073)
      spray(g,p,[[.764,2.736,-2.264,.296],[.897,1.292,-.941,.317],[.938,.037,-.142,.421]],.309)
      spray(g,p,[[-.094,2.821,-2.139,.289],[-.133,1.276,-.883,.341],[-.034,.037,.178,.483]],.433)
      spray(g,p,[[.171,1.346,-1.074,.173],[.189,.038,.358,.219]],.925)
      spray(g,p,[[-.383,2.841,-2.224,.219],[-.506,.834,-.721,.313],[-.693,.044,-.061,.361]],.577)
      spray(g,p,[[3.396,1.576,-1.36,.299],[3.483,.021,-.487,.416]],.896)
      spray(g,p,[[2.992,1.516,-1.431,.261],[2.731,.031,-.364,.316]],.339)
   },118,289)
   const mesh=flow(ctx,p)
   if(mesh)mesh.userData.crop=(quick,span)=>span<238&&ctx.u.season.value.z<.49&&ctx.u.weather.value.y<.18
}
