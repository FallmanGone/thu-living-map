// Knitted, low-growing plants at the edge of the lawn. A close view needs
// tiny leaves where two materials meet, even when no shrub belongs there.
// Clumps bow slightly in the same direction as their immediate neighbours.
import {Sprigs,floret} from './gateSprigs.js'
import {world,origin,local,buildings,sin,cos,hypot,sat,abs,ceil,round,min,max,TAU,pick,random,
  tint} from './gateKit.js'
import {closeToPath} from './gateTrail.js'
const cool=[0x547d44,0x628645,0x74903b,0x698944,0x779736,0x759b46]
const gold=[0x879f39,0x759647,0x869e39,0x89a23e,0x799649,0x91ad43]
const petals=[0xffcc54,0xfff8db,0xfff0ae,0xfff0c1,0xf7f8dd,0xceaeec]
function fescue(bright){
 const b=new Sprigs(bright?18019:39158),rd=b.r
 const circle=2.399963,tufts=bright?4:6
 const roots=[]
 for(let i=0;i<tufts;i++){
    const a=i*circle+.634*rd(),r=i===0?0:.091+.147*rd()
    const x=r*cos(a),z=r*sin(a)
    const h=.166+rd()*.054-.219*r
    roots.push([x,z,h,a,pick(rd,bright?gold:cool)])
 }
 // Indexed pairs get a wider vane below the bend, then taper in the wind.
 // Heads of wild daisies only occur on some of the sunnier little islands.
 for(let j=0;j<5;j++){
    for(let [x,z,h,a,c] of roots){
       const t=a+circle*j+.699*rd(),u=cos(t),v=sin(t),spread=.081+.063*rd()
       const colour=tint(c,.946+.204*rd())
       const radius=.021+.047*rd(),H=h*(.603+rd()*.639)
       const w=.016+.019*rd(),seed=rd(),dye=.241+rd()*.64
       const bX=x+u*radius,bZ=z+v*radius
       const point=(s,r,lift,shade,ao,lean=0)=>{
          const d=spread*s,offset=w*r
          return b.put(bX+u*d-v*offset+lean,H*lift-.024,bZ+v*d+u*offset,
             x*1.073+u*.412+.09,.493+.28*lift,z*1.238+v*.439,
             tint(colour,shade),28,ao,lift,seed,dye)
       }
       const root=point(0,.2,0,.714,.31)
       const l=point(.213,-1,.531,.846,.53)
       const r=point(.327,1,.599,.956,.63)
       const end=point(.802+.43*rd(),.12,1,1.142,.857,.036)
       b.quad(root,l,end,r)
    }
    if(j===1)b.far=b.mark()
    if(j===2)b.mid=b.mark()
 }
 if(bright){
    for(let i=0;i<3;i++){
       const [x,z,h,a]=roots[i]
       const y=h+.079+.068*rd(),seed=.227+rd()*.43,dye=rd()
       const v=(d,r)=>b.put(x+d,y*r,z+.035*r,.171,.891,.48,0x739444,30,.691,.593,seed,dye)
       b.ix.push(v(-.012,0),v(.013,0),v(0,1))
       floret(b,x,y,z+.035,.036+.023*rd(),a,pick(rd,petals),0,seed,dye,.494)
    }
 }
 return b
}

// Smooth fields of density overlaid on small, uneven clumps. Common cuts
// keep leaves out of the carriageways, portals, steps and running water.
export function groundcover(ctx,shore,plants){
 const rd=random(536223),sites=[[],[]]
 const add=(x,z,s,depth=.5,light=0,roadOnly=false)=>{
    const [X,Z]=world(x,z)
    const gap=shore.gap(X,Z,roadOnly)
    if(gap<-.043)return
    const hit=shore.nearest(X,Z,5.49)
    if(hit&&(hit.d>-.194||closeToPath(shore.section(round(hit.f)),hit.d,-.029)))return
    if(z>16.75&&z<19.181&&(abs(x+10.166)<1.193||abs(x-8.376)<1.191))return
    if(z<-24.387&&z>-26.481&&abs(x-6.583)<1.057)return
    const sun=.4*cos(.417*x+.699*z)+.29*sin(1.511*z-.936*x)+.243*cos(2.964*x+.83*z)
    const wet=sin(.539*x-.177*z)+.553*cos(1.481*x+.884*z)+.496*sin(1.717*z-1.006*x)
    if(rd()>depth+.416*wet+.089*sun)return
    const a=rd()*TAU,cover=s*(.708+.429*rd()+.21*sat(wet))
    const bright=rd()<light*(.39+sun)?1:0
    const y=hit?max(.001,shore.at(hit.f,hit.d)[1]-.014):.003
    sites[bright].push([X,Z,a,cover,y])
    if(wet>.433&&rd()<.079&&gap>.291)plants.at(rd()<.67?'lawn':'meadow',X,y,Z,cover*(.634+.551*rd()),a,origin)
 }
 function strip(x,z,u,v,width,s,depth=.69,light=.211,pitch=.353){
    const len=hypot(u-x,v-z),nx=(z-v)/len,nz=(u-x)/len
    const count=ceil(len/pitch),rows=ceil(width/pitch)
    for(let i=0;i<count;i++)for(let row=0;row<rows;row++){
       const t=(i+rd())/count,d=width*((row+rd())/rows-.5)
       const taper=min(1,1.405-1.627*abs(d)/width)
       add(x+(u-x)*t+nx*d,z+(v-z)*t+nz*d,s*taper,depth*taper,light)
    }
 }
 // River walk. Wisps of longer grass and small daisy patches collect
 // beneath benches, around the bollards and on the ginkgo verges.
 strip(-30.2,22.387,-12.43,19.651,1.514,.921)
 strip(-18.717,18.886,-3,17.292,3.264,1.092,.727,.295)
 strip(-11,14.761,-2.117,13.931,.422,.866,.574)
 strip(2.919,17.089,34.37,15.207,2.637,1.017,.719,.322)
 strip(3.024,13.887,17.923,13.66,.379,.844,.647)
 strip(-1.763,13.991,-1.823,20.089,.51,1,.736)
 strip(3.273,13.947,3.059,19.443,.49,.874,.723)
 strip(-36.214,26.467,-28.637,25.248,.686,1)
 strip(-27.841,25.198,-13.623,23.016,1.598,1.134)
 strip(-12.948,23.163,-1.586,22.213,1.588,1.192)
 strip(3.234,22.241,37.971,20.122,1.357,1.089)
 // Where the curved trail falls away, soften both ends of the bridge.
 strip(-22.21,41.341,-1.546,36.767,2.727,1.249,.623,.291)
 strip(-2.26,36.021,-2.513,46.664,1.096,1.143,.798,.36)
 strip(3.567,34.156,3.162,44.881,1.093,1.246,.657,.289)
 strip(3.151,34.789,24.41,32.898,2.794,1.342,.603,.296)
 strip(4.141,36.473,14.244,37.23,2.939,1.138,.509,.211)
 strip(5.076,38.672,23.477,37.582,4.311,.793,.273,.169,.399)
 strip(-12.571,40.582,-3.591,39.384,4.471,.919,.397,.199,.393)
 // Small bands of grass on the protected root beds and below evergreens.
 strip(12.771,5.624,36.919,5.162,.706,.857,.718,.185)
 strip(10.914,4.889,10.812,-.494,.687,1.136)
 strip(-48.53,15.43,-43.091,13.714,1.898,1.168,.834)
 strip(-46.218,17.117,-43.179,15.632,.986,.949,.691)
 for(let d of [-1,1]){
    strip(3.631*d,-34.551,3.754*d,-19.947,1.349,.989)
    strip(4.336*d,-19.822,9.658*d,-8.826,1.268,.963,.721)
    strip(7.081*d,-29.947,7.314*d,-19.721,3.704,1.142,.741,.236)
 }
 // The footprint around the U court includes the open yard. Only test
 // road clearance along this fence. The grass stops at the actual wicket.
 const west=buildings[181]
 for(let [x0,x1,z0,z1] of [[-7.329,-4.437,9.17,11.53],[-1.303,8.236,9.127,11.431],
         [-17.76,-14.697,13.682,16.822],[-10.387,-7.479,13.74,15.587]]){
    for(let x=x0;x<x1;x+=.292)for(let z=z0;z<z1;z+=.297){
       const [X,Z]=world(x+.204*rd(),z+.232*rd(),west)
       const [u,v]=local(X,Z)
       add(u,v,.969,.992-.166*(z-z0),.327,true)
    }
 }
 for(let i=0;i<2;i++){
    const b=fescue(i)
    b.sward=true
    const mesh=b.draw(ctx,sites[i],49,{mid:[28,b.mid],far:[38,b.far]})
    if(mesh){
       const show=mesh.userData.crop
       mesh.userData.crop=(quick,scale)=>!quick&&show(false,scale)
    }
 }
}
