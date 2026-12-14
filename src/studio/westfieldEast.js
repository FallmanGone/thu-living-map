// The east ground is measured from the red track survey. The blue apron,
// the two wedges and both stands retain their own surveyed outlines.
import {
  tile,base,fields,buildings,plate,cut,spot,arc,mark,paving,tartan,carpet,B,F,PI,Q,TAU,BOTH,box,
  post,orb,level,row,bead,IRON,WOOD,STONE,vary,sin,cos,abs,gardenAt,bikeStop,boundary,tree,settee,
  local
} from './westfieldKit.js'
import {hedge,waste} from './westfieldYard.js'
import {kiosk,fence,flood} from './westfieldFence.js'
import {goals,hurdles,training,cones,jumps} from './westfieldPitch.js'
import {scoreboard} from './westfieldClock.js'
import {boulder} from './westfieldClimb.js'
import {eastStands,rails} from './westfieldStands.js'
const red=0xb75f54,clay=0xb6654f,white=0xf0e6d1,grey=0x737d7c
const pale=0xb8a994,old=0x988771,cream=0xe7dac1
const pine=0x3e5c51,slate=0x465059

function fieldLines(ctx,b,g,f){
   // Low grass triangles seen either side of the central red runway.
   for(const i of [250,251]){
      const r=fields[i].rings.map(t=>t.map(([x,z])=>local(x,z,b)))
      f.cap(r,.142,0x508046,carpet)
      const edge=r[0]
      for(let j=0;j<edge.length;j++){
         const p=edge[j],q=edge[(j+1)%edge.length]
         cut(f,...p,...q,.181,0x835e43,tartan,.147)
      }
   }
   for(const s of BOTH){
      for(const t of BOTH){
         const z=t*57.41,x=s*3.826
         cut(f,x,z,x,z+t*16.663,.101,white,mark,.141)
      }
      // Separate sand pits, takeoff boards and paired approaches.
      const x=s*55.301
      plate(f,x,.342,2.858,116.64,clay,tartan,.135)
      for(const t of BOTH){
         const z=56.638*t
         const X=x+s*.047
         plate(f,X,z,3.597,9.759,0x883f36,tartan,.14)
         plate(f,X,z,3.346,9.437,0xe1c490,22,.15)
         plate(f,X+.02,z,2.711,8.812,0xc4a57d,22,.157)
         plate(f,x,z-6.101*t,2.722,.304,white,mark,.149)
         plate(f,x,z-5.763*t,2.722,.202,red,tartan,.15)
         level(f,84,()=>{
            for(let j=0;j<24;j++){
               const x0=X+(f.rand()-.5)*2.489,z0=z+(f.rand()-.5)*8.217
               plate(f,x0,z0,.076+.276*f.rand(),.089,vary(f,0xa88c64,.19),22,.166,PI*f.rand())
            }
         })
      }
      for(const j of [-1,0,1])plate(f,x+j*1.334,.34,.116,102.91,white,mark,.146)
   }
   // The narrow north pair of transverse practice lanes turn back on
   // themselves. Poles and a short blue entry pad work around them.
   const v=-91.073
   plate(f,.512,v,113.974,2.806,0x515b73,tartan,.133)
   for(const s of BOTH){
      plate(f,.512,v+s*1.275,113.924,.11,white,mark,.139)
      arc(f,56.968*s+.512,v,1.273,s>0?-Q:Q,s>0?Q:3*Q,white,.138,.113,14)
   }
   plate(f,-.241,v,113.174,.086,white,mark,.141)
   for(const x of [-5.77,-4.393,4.393,5.77])plate(f,x,-62.526,.111,13.318,white,mark,.137)
   for(const z of [-20,20]){
      plate(f,-61.827,z,3.946,13.19,0x55677e,tartan,.147)
      plate(f,59.205,z,2.771,13.203,0x53677c,tartan,.147)
   }
   for(const s of BOTH){
      const x=s*62.66
      plate(f,x,-.308,5.184,177.194,0x56586d,tartan,.124)
      for(const z of [-81.433,-55.58,-34.991,29.073,59.161,83.262]){
         plate(f,x-s*1.527,z,.359,2.289,0x68695e,IRON,.152)
         level(f,84,()=>row(19,.113,t=>plate(f,x-s*1.527,z+t,.352,.038,0x999b8f,IRON,.163)))
      }
   }
}
function display(ctx,g){
   scoreboard(ctx,g)
   // Dark electronic board sits above a short fan of spectator steps.
   const grey=0x475257
   for(let i=0;i<6;i++){
      const w=32.968-i*.297,z=3.121-i*.454
      box(g,0,.102+i*.19,(z-3.475)*.5,w,.194,3.47+z,pale)
      box(g,0,.249+i*.19,z,w,.073,.078,cream)
   }
   row(5,5.727,x=>{
      box(g,x,.322,-2.171,.583,12.694,.595,grey,IRON)
      box(g,x,.27,-2.064,1.361,1.162,1.478,old)
      level(g,146,()=>{
         for(const s of BOTH)if(abs(x+s*2.121)<12.5)g.beam([x,.719,-2.146],[x+s*2.121,4.319,-1.724],.107,grey,5,IRON)
      })
   })
   B(g,0,3.417,-1.762,25.039,10.474,1.421,0x8f9897,.089,IRON)
   box(g,0,3.663,-1.037,24.423,9.931,.131,grey,IRON)
   F(g,0,3.92,-.961,24.086,9.474,0x32393f,WOOD)
   level(g,146,()=>{
      row(7,3.444,(u,i)=>{
         row(4,2.355,v=>F(g,u,8.661+v-1.174,-.953,3.391,2.307,vary(g,0x353b40,.062),WOOD))
         post(g,u,3.513,-2.527,.127,10.269,.139,grey)
      })
      row(4,2.029,y=>bead(g,0,8.596+y,-2.543,24.817,.15,.14,grey,IRON))
   })
   rails(g,0,3.277,-3.215,24.273,.816,grey,1.871,true)
   box(g,0,3.194,-2.911,24.831,.164,1.166,grey,IRON)
}
function cover(g){
   // Dugout for substitutes. There is a noticeable gap above the seat
   // where the three ribs turn into a rolled corrugated awning.
   const col=0x46827c
   box(g,0,.337,-.278,7.694,.144,.541,col,17)
   for(const x of [-3.767,-1.228,1.228,3.767]){
      post(g,x,.03,-.689,.119,1.827,.112,grey)
      box(g,x,.0,0,.124,.147,1.456,grey,IRON)
      post(g,x,0,-.296,.078,.496,.081,grey)
      g.beam([x,1.756,-.697],[x,2.272,.781],.054,grey,4,IRON)
   }
   row(5,.333,(z,i)=>{
      const t=i*.268,q=(i+1)*.268
      const knot=(x,t)=>[x,1.28+1.147*sin(t+.241),.873-1.649*cos(t+.241)]
      g.quad(knot(-3.858,t),knot(3.858,t),knot(3.858,q),knot(-3.858,q),i===4?0x6c9b8e:0x4c7972,IRON)
   })
   level(g,105,()=>row(12,.611,x=>B(g,x,.417,-.446,.536,.458,.137,col,.028,17)))
}
function throwing(g,f){
   // Netted throwing circle on the northern semicircle, open to the field.
   const x=18.656,z=-63.474
   const R=4.782
   spot(f,x,z,1.688,0x99514d,.153,25,tartan)
   arc(f,x,z,1.372,0,TAU,white,.157,.116,28)
   spot(f,x,z,1.299,0xaaa18a,.159,21,STONE)
   const n=7
   let prev
   for(let j=0;j<=n;j++){
      const a=PI*(.777+j*1.445/n),u=x+cos(a)*R,v=z+sin(a)*R,H=6.091+1.114*abs(j/n-.5)
      const p=[u,H,v]
      g.cyl(u,.123,v,.099,.061,H-.102,slate,7,IRON)
      box(g,u,.113,v,.384,.336,.389,grey,IRON)
      if(prev){
         g.beam(prev,p,.046,slate,4,IRON)
         const [x0,y0,z0]=prev
         const knot=(s,t)=>[x0+(u-x0)*s,.194+(y0+(H-y0)*s-.193-.36*sin(s*PI))*t,z0+(v-z0)*s]
         level(g,105,()=>{
            row(12,1,(q,i)=>{
               const k=(i+1)/13
               g.quad(knot(k,0),knot(k+.01,0),knot(k+.01,1),knot(k,1),pine,IRON)
            })
            row(12,1,(q,i)=>{
               const k=(i+1)/13
               for(let l=0;l<2;l++)g.quad(knot(l/2,k),knot((l+1)/2,k),knot((l+1)/2,k+.004),knot(l/2,k+.004),pine,IRON)
            })
         })
      }
      prev=p
   }
}
function rest(ctx,g,f){
   for(const s of BOTH){
      for(const t of BOTH){
         ctx.repeat('dugout',cover,g,s*59.181,.142,23.166*t,s*Q)
         flood(ctx,g,s*53.527,t*81.139,(t>0?PI:0)+(s*t>0?-.666:.666),true)
      }
      hurdles(ctx,g,-58.962,s*36.741,Q,6)
      cones(ctx,g,-58.842,s*41.031,Q,5,.648)
      cones(ctx,g,s*47.652,74.264,0,4,.696)
      training(ctx,g,58.217,s*22.328,.772,.148)
      waste(ctx,g,s*61.431,53.417,s*Q,.136)
   }
   for(const z of [-79.221,-14.067,10.524,52.439]){
      const x=-62.47-z*.0085
      const sign=z>20?-1:1
      g.frame(x,z,sign*PI,()=>{
         rails(g,0,.139,2.914,2.718,.794,pine,1.488)
      })
      plate(f,x+1.716,z+sign*1.412,5.384,5.861,0x717686,tartan,.22)
      box(g,x+.943,.139,z,2.221,.14,3.062,pale)
   }
   jumps(ctx,g,-1.212,-60.767,0,2,.125)
   throwing(g,f)
   for(const x of [-48.634,46.355]){
      plate(f,x,73.163,7.657,3.226,0x617080,tartan,.151)
      training(ctx,g,x,71.696,.459,.163)
   }
   g.frame(2.63,93.879,PI,()=>display(ctx,g))
   box(g,-.922,.128,-88.637,9.014,.377,2.013,pale)
   box(g,-.922,.486,-88.637,8.679,.188,1.572,cream)
   for(const s of [-1,0,1]){
      const x=-.922+2.644*s
      g.cyl(x,.617,-88.64,.146,.068,16.981-abs(s)*1.852,0xb6ae96,9,IRON)
      orb(g,x,17.627-abs(s)*1.852,-88.64,.136,0xd1af66,IRON,7)
   }
}
function littleWall(ctx){
   const b={...fields[218],i:218},g=tile(ctx,b,'q218 bouldering'),f=base(ctx,b,'q218 mats')
   plate(f,0,0,20.872,6.706,0x777473,paving,.155)
   g.frame(0,0,PI,()=>boulder(ctx,g))
   g.emit()
   f.emit()
}
function ends(ctx,b,g,f){
   boundary(ctx,b,-67.634,-93.448,66.373,95.549,'skipGrass')
   boundary(ctx,b,-65.643,-92.618,66.767,94.841)
   for(const [a,u] of [[-62.54,-33.326],[-25.82,27.878],[36.139,63.437]])fence(ctx,g,a,-93.323,u,-93.323)
   for(const [a,u] of [[-63.737,-53.129],[-47.04,-12.63],[17.431,47.353],[54.83,62.044]])fence(ctx,g,a,89.126,u,89.126)
   for(const s of BOTH){
      const n=s>0?36.516:-35.913
      plate(f,n,-96.92,30.817,6.731,0xad9a7c,paving,.127)
      bikeStop(ctx,g,n,-96.362,13,0,.148)
      bikeStop(ctx,g,n+s*9.606,-96.274,8,0,.142)
      kiosk(g,n+s*5.862,-94.013,PI,'东大操场')
      settee(ctx,g,s*22.927,-94.584,PI)
      waste(ctx,g,s*29.122,-94.483,PI)
      tree(ctx,g,s*15.397,-96.441,8.936,'plane')
      tree(ctx,g,s*9.263,-98.734,7.528,'ginkgo')
      tree(ctx,g,s*58.681,-97.426,8.516,'scholar')
      hedge(ctx,g,3.664*s,-95.3,18.721*s,-95.326,.946)
      hedge(ctx,g,21.832*s,94.266,41.652*s,94.509,1.136)
      gardenAt(ctx,g,2.448*s,-96.632,1.371,3)
      gardenAt(ctx,g,17.717*s,-95.272,1.417,5)
      gardenAt(ctx,g,43.626*s,94.538,1.591,3)
   }
   plate(f,-.211,96.343,96.497,3.326,0xa79e8a,paving,.117)
}
function access(ctx){
   const b=buildings[652],g=tile(ctx,b,'b652 promenade'),f=base(ctx,b,'b652 frontage')
   boundary(ctx,b,-13.655,-88.943,-9.845,88.914,'skipGrass')
   plate(f,-11.784,.293,2.749,177.271,0xb0a18a,paving,.132)
   plate(f,-11.673,-.432,3.571,26.368,0xc2af93,paving,.137)
   for(const s of BOTH){
      for(const k of [19.819,35.689,50.516,78.395]){
         const z=k*s
         hedge(ctx,g,-11.193,z-4.05,-11.194,z+3.677,.766,.652,.142)
         if(k<40)gardenAt(ctx,g,-11.604,z+2.971,.867,4,.135)
      }
      for(const v of [26.192,62.248]){
         const z=v*s
         plate(f,-16.62,z,2.384,13.171,0xb2a790,paving,.127)
         bikeStop(ctx,g,-16.671,z,13,Q,.139)
         tree(ctx,g,-16.641,z+s*7.233,6.48,'ginkgo')
      }
   }
   kiosk(g,-12.167,-14.727,Q,'东区体育馆')
   waste(ctx,g,-11.425,13.097,Q,.143)
   g.emit();f.emit()
}
export function easternGround(ctx,b){
   eastStands(ctx)
   access(ctx)
   littleWall(ctx)
   const g=tile(ctx,b,'q265 sports equipment'),f=base(ctx,b,'q265 surround')
   ends(ctx,b,g,f)
   fieldLines(ctx,b,g,f)
   goals(ctx,g,b,{small:false})
   rest(ctx,g,f)
   g.emit();f.emit()
}
