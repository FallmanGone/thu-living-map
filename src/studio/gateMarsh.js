// The restored reach is a meandering, shallow stream, not another lotus
// pond. Colonies follow the slope from iris and purple flowers down through
// sword leaves, cattails and isolated tiny rafts of duckweed. Older concrete
// edges keep a greater proportion of the open water.
import {origin,pick,random,sat,TAU,abs,max,sin,cos,round,floor} from './gateKit.js'
import {closeToPath,track} from './gateTrail.js'
import {spanClearance} from './gateBridges.js'
import {nearMouth} from './gateStone.js'
const leaves=['ground','lawn','lawn','meadow','ground','lawn','meadow']
const bank=['meadow','ground','ground','lawn']
const blossoms=['lilac','white','lilac','lilac','white','rose']
const shrubs=['privet','shrub','privet']
const ripple=(x,z)=>.463*sin(1.339*x+.719*z)+.381*cos(.512*x-.461*z)+.219*sin(.986*x-1.217*z)
const blush=(x,z)=>sin(.175*x+.199*z)+.736*cos(.417*x-.12*z)+.363*sin(1.34*x+.602*z)
const reeds=(x,z)=>cos(.739*x-.519*z)+.542*sin(.312*z+.217*x)+.151*cos(1.645*x-.914*z)
const rockFields=(x,z)=>.784*sin(.429*x-.391*z)+.543*cos(.984*x+.547*z)+.367*sin(.17*x+.211*z)
const flowerFields=(x,z)=>sin(.391*x+.714*z)+.701*cos(.192*x-.372*z)+.317*sin(1.324*x-.67*z)
function loosen(rd){return rd()-.5}

export function margins(ctx,shore,garden,plants){
 const rd=random(182913),rockRD=random(57293)
 for(let k of shore.sections){
   const {x,z,u,v,walk,angle,index,stream,old,nose,near}=k
   if(near<.048||nearMouth(x,z,-1.241))continue
   const fresh=1-old,hill=walk?1:0
   const approach=1-sat((near-.367)/4.079)
   const heat=max(approach,stream,1-sat((abs(u)-36)/32))
   const open=near>.225
   const scale=.576+.409*heat+.181*fresh
   const marsh=.597+.383*heat-.259*old
   const footprint=.581+.496*(1-heat)
   const scatter=(off,ds=0)=>{
      const f=index+ds
      const [X,Y,Z]=shore.at(f,off)
      if(k.near<4&&spanClearance(X,Z)<.104||off<0&&shore.gap(X,Z)<.102)return null
      if(walk&&closeToPath(shore.section(round(f)),off,.062))return null
      return [X,Y,Z]
   }
   const plant=(key,off,ds,growth,lift=0)=>{
      const p=scatter(off,ds)
      if(!p)return
      const [x,y,z]=p
      plants.at(key,x,max(-.029,y+lift),z,growth,rd()*TAU,origin)
   }
   const stone=(off,ds,growth,seat=.062,direction=angle+.683*loosen(rockRD))=>{
      const p=scatter(off,ds)
      if(!p)return
      const [x,y,z]=p
      garden.stone(rockRD,x,z,max(-.21,y-seat),growth,undefined,direction)
   }
   const wet=ripple(x,z),spike=reeds(x,z),rock=rockFields(x,z),colour=flowerFields(x,z)
   const flowers=blush(x,z)
   // Taper the ends of stone courses. Larger stones break the skyline at
   // bridge abutments. A related, lower group sits half in the water.
   const reef=rock+.89*approach+.266*stream
   if(reef>.247&&rockRD()<.247+.513*heat+.145*fresh){
      const s=.393+.284*rockRD()+.268*sat(reef)+.39*approach
      const shoreD=old>.69?-.63:nose-.211+.422*loosen(rockRD)
      stone(shoreD,.207*loosen(rockRD),s,.14+.033*rockRD())
      if(rockRD()<.77)stone(nose+.219+.316*rockRD(),.671*loosen(rockRD),s*(.362+.409*rockRD()),.041+.084*rockRD())
      if(rockRD()<.43+.335*approach)stone(shoreD-.524,.841*loosen(rockRD),s*(.734+.275*rockRD()),.093+.061*rockRD())
   }else if(rockRD()<.15+.125*approach){
      const s=.23+.53*rockRD()
      stone(nose+.475*rockRD(),-.233+rockRD()*.727,s,.035+.144*rockRD())
   }
   if(!open)continue
   // Leave small, changing windows for the water. At low angles these
   // windows let the bridge and the straight ginkgo trunks be reflected.
   const flowering=colour>.197
   const pass=spike+.522*wet+.234*heat-.173*rock
   if(pass>-.006&&rd()<marsh){
      const bunch=1+floor(rd()*(1.27+.994*heat))
      for(let i=0;i<bunch;i++){
         const j=rd(),d=i?nose+.155+rd()*.414:nose+.123*loosen(rd)
         let key='reed'
         if(pass>1.23&&j<.176)key='rush'
         else if(flowering&&fresh>.23&&j<.261&&i===0)key=wet<.068?'iris':'plume'
         plant(key,d,.917*loosen(rd),(.599+.539*rd())*scale,-.022)
      }
      if(rd()<.222+.13*marsh){
         const [X,,Z]=shore.at(index,nose+.771+rd()*.469)
         plants.at('duckweed',X,.036,Z,.472+.636*rd(),angle+.353*loosen(rd),origin)
      }
   }else if(pass<-.772&&rd()<.135){
      plant('reed',nose+.312+.274*rd(),.173*loosen(rd),.497+.293*rd(),-.035)
   }
   if(rd()<.151+.147*heat){
      const [X,,Z]=shore.at(index,nose+.319+rd()*.964)
      plants.at('cast',X,.039,Z,.391+rd()*.661,angle+.416*loosen(rd),origin)
   }
   // The strip above the waterline has shorter cool plants in the shade,
   // then small groups of the same flower, then long, quiet patches of turf.
   const lower=old>.69?-.497:nose-.383
   if(rd()<.512+.444*heat){
      const n=1+floor(rd()*(.797+.869*heat))
      for(let i=0;i<n;i++){
         const key=pick(rd,bank)
         const d=lower-.527*rd()
         plant(key,d,footprint*loosen(rd),.772+rd()*.579,-.038)
      }
   }
   if(rd()<.27+.437*heat)plant('lawn',lower+rd()*.188,.949*loosen(rd),.577+rd()*.614,-.021)
   if(colour>.371&&rd()<.371+.478*heat){
      const d=lower-.46-rd()*.436
      const key=flowers>.33?(u>-36&&u<7&&!walk?'iris':flowers>.948?'plume':'lilac'):pick(rd,blossoms)
      const n=rd()<.608?1:2
      for(let j=0;j<n;j++)plant(key,d+loosen(rd)*.476,.898*loosen(rd),scale*(.642+rd()*.571),-.024)
   }
   if(rd()<.213+.273*heat){
      const d=walk?-.832-rd()*.381:-1.079-rd()*1.236
      plant(pick(rd,leaves),d,.824*loosen(rd),.612+.859*rd(),-.031)
   }
   if((flowers>.265||wet<-.683)&&rd()<.141+.27*heat){
      const d=walk?-.869-rd()*.433:-.98-rd()*1.246
      plant(pick(rd,shrubs),d,.843*loosen(rd),(.779+.771*rd())*(.68+.376*fresh),-.134)
   }
   if(!walk)continue
   // Inner support at the top of the hill, cut back at each entrance.
   if(rd()<.81){
      const d=track(index)-1.42-.533*rd()
      const key=colour>.309&&rd()<.331?pick(rd,blossoms):pick(rd,bank)
      plant(key,d,loosen(rd),.736+.72*rd(),-.041)
   }
   if(flowers<.519&&rd()<.817){
      const d=track(index)-1.83-.763*rd()
      const s=.892+rd()*.866
      plant(pick(rd,shrubs),d,loosen(rd),s,-.136)
      if(rd()<.451)plant(pick(rd,leaves),d-.389,loosen(rd),.826+.579*rd(),-.022)
   }
   if(wet<-.491)stone(track(index)-1.987-rd()*.429,.546*loosen(rd),.839+rd()*.912,.111)
 }
}
