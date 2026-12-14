// The old students' gardens. Two round islands are fixed by road 573
// and the loop in 578. Keep the direct walk between them free of furniture.
import {site,M,top,slab,skin,tint,turn,duo,PI,Q,TAU,cos,sin,round,paving,path,stone,tin,lead,
  graphite,lamp,row} from './studentKit.js'
const ash=0xb5aa94,earth=0x736241,brick=0xa86951,bronze=0x655b49
export function bollard(g){
 M(g,()=>{
   turn(g,0,0,0,[[0,.151],[.18,.136],[.627,.087],[.716,.104],[.756,0]],7,0x394748,tin)
   g.cyl(0,.505,0,.109,.102,.09,0xe3bf62,7,tin)
 })
}
function roundel(ctx,g,x,z,r,h,angle){
 const A=ctx.yard
 g.frame(x,z,angle,()=>{
    turn(g,0,.014,0,[[0,r],[.113,r],[.183,r-.124],[.481,r-.146],[.526,r-.136],
      [.528,r-.331],[.304,r-.412],[.301,.02,earth]],36,0x8b8072,stone)
    M(g,()=>{
       const n=round(r*5.46)
       for(let j=0;j<n;j++)g.frame(0,0,j*TAU/n,()=>{
          const R=r-.077,D=PI*R*2/n
          top(g,0,.55,R-.15,D-.018,.338,tint(ash,.973+.109*g.rand()),stone)
          skin(g,-.5*D,.182,R-.009,.029,.352,0x6b6a61,stone)
       })
    })
    A.tree(g,0,0,h,'cedar')
    ctx.trees.at(-1).y=.273
    for(let j=0;j<31;j++){
       const a=j*2.399+.211,b=(r-1.011)*Math.sqrt((j+1)/31)
       A.plant(g,['sedge','hosta','fern','box'][j%4],b*cos(a),b*sin(a),.742+.638*g.rand(),.312)
    }
    for(const s of duo){
      A.rock(g,r*.488*s,r*.226,1.178,.321,true)
      A.cluster(g,['privet','spiraea'],s*r*.372,r*.343,2.291,2.005,4,1.175,.309)
      A.cluster(g,['blue','white','lilac'],s*r*.441,r*.565,2.154,1.422,5,1.29,.35)
    }
    for(let j=0;j<27;j++){
       const a=j*TAU/27,b=r-.616
       A.plant(g,cos(3*a)>.304?'rose':'apricot',b*cos(a),b*sin(a),.864+.436*g.rand(),.337)
    }
    A.clear(g,0,0,2*r+.221,2*r+.221)
    for(const a of [.328,2.711,4.31]){
       g.frame(0,0,a,()=>{
         M(g,()=>{
           slab(g,0,.327,r-.68,.176,.456,.196,graphite,tin)
           g.cyl(0,.784,r-.68,.141,.113,.066,0xffd483,7,19)
         })
         lamp(ctx,g,0,1.276,r-.69,.296)
       })
    }
 })
}
function crossing(ctx,g,z,side){
 const A=ctx.yard
 g.frame(0,z,side<0?PI:0,()=>{
    A.pad(g,0,2.905,17.83,5.846,0xb9aa94,.095,paving)
    A.pad(g,0,9.492,4.663,8.136,0xc4b59c,.101,paving)
    for(const t of duo){
       const X=t*2.264
       A.curb(g,X,9.659,.16,8.67,.142)
       A.curb(g,t*5.766,5.647,6.855,.163,.143)
       A.lamp(g,t*3.5,6.811,.691)
       A.bank(g,t*5.779,7.224,5.085,-1,side===1?2:3,.978)
       A.rock(g,t*3.655,10.931,1.297,.044)
       A.cluster(g,['box','yew','privet'],t*5.511,10.017,3.918,2.725,6,1.39)
       A.cluster(g,['fern','white','hosta','salvia','lilac'],t*3.644,12.471,2.16,2.905,8,1.264)
       // Keep the grate just below the lip of the border.
       M(g,()=>{
          top(g,t*2.024,.107,7.511,.253,1.16,0x5f635f,tin)
          row(8,.136,u=>top(g,t*2.024,.112,7.511+u,.261,.043,lead,tin))
       })
       for(const i of [-1,1]){
          const u=t*(5.884+i*.692),y=.092
          ctx.modules.repeat('court-bollard',bollard,g,u,y,5.363)
       }
    }
 })
}
function doorstep(ctx,g,x,z,run,side,kind){
 const A=ctx.yard
 g.frame(x,z,0,()=>{
    const w=9.234
    A.pad(g,0,2.516,w+2.428,5.128,0xb0a28a,.091)
    A.pad(g,0,(run+5)*.5,4.643,run-4.893,0xbaaf9c,.096)
    A.curb(g,side*2.299,(run+5)*.5,.144,run-4.961,.155)
    A.lamp(g,-side*3.044,5.872,.639)
    A.lamp(g,side*5.634,4.773,.347)
    A.pot(g,side*4.844,2.548,.098,1.156,kind===1?'apricot':'lilac')
    A.pot(g,side*5.273,3.591,.098,.842,'rose')
    A.bin(g,-side*4.764,1.046)
    A.bank(g,side*5.183,6.608,4.935,-1,kind,.966)
    A.cluster(g,['sedge','hosta','fern','white','salvia'],side*3.774,7.986,2.268,1.685,6,1.249)
    if(run>9.592)A.rock(g,side*5.932,8.024,1.137,.04)
    for(const t of duo){
       A.hedge(g,t*6.85,1.288,1.925,1.138,'privet')
       ctx.modules.repeat('court-bollard',bollard,g,t*1.664,.097,run-.571)
    }
 })
}
// Vary the depth of the glades. Broad crowns at the ends, a scattering
// of white flowers and stones and an empty, sunlit space between them.
function gardenBeds(ctx,g){
 const A=ctx.yard
 // Walking paths to side entrances and quieter, lateral garden walks.
 for(const s of duo){
   const X=s*48.41
   doorstep(ctx,g,X,23.59,s<0?7.783:9.414,s,s<0?1:3)
   doorstep(ctx,g,s<0?-48.732:48.565,s<0?-47.426:-49.173,s<0?12.245:13.847,s,s<0?3:0)
   doorstep(ctx,g,s<0?-47.602:48.179,79.635,s<0?12.452:9.917,s,s<0?1:2)
   A.pavingStrip(g,s*22.804,8.619,30.068,4.607)
   A.pavingStrip(g,s*22.804,-9.987,30.064,4.41)
   A.pavingStrip(g,s*21.693,-64.749,33.744,4.905,0xb5ab96)
   A.lane(g,[s*37.217,9.38],[s*37.036,s>0?33.192:32.075],2.359,ash,.082,path,true)
   A.lane(g,[s*37.201,-10.059],[s*36.962,s>0?-31.113:-30.787],2.289,ash,.083,path,true)
   A.lane(g,[s*36.749,-64.459],[s*36.584,-34.902],2.394,ash,.084,path,true)
   A.lane(g,[s*35.941,s<0?35.746:37.043],[s*36.221,63.737],2.783,ash,.08,path,true)
   A.lane(g,[s*1.911,63.272],[s*36.249,63.264],2.346,ash,.074,path,true)
   A.lane(g,[s*15.724,40.61],[s*15.724,62.939],1.715,ash,.083,path)
   A.lane(g,[s*8.736,40.292],[s*35.956,40.292],2.042,ash,.078,path,true)
   A.lane(g,[s*9.912,28.039],[s*37.264,28.039],1.996,ash,.079,path,true)
   A.lane(g,[s*9.691,-27.118],[s*37.013,-27.118],1.931,ash,.079,path,true)
   A.lane(g,[s*10.384,-38.167],[s*35.987,-38.167],2.147,ash,.078,path,true)
   // Meet the curved paths with a short flush strip. Continuing the
   // raised kerb itself would leave a bar across the roundabout.
   A.pad(g,s*8.739,28.039,3.783,2.026,ash,.062,path)
   A.pad(g,s*8.333,-38.167,4.353,2.161,ash,.062,path)
   if(s<0)A.pad(g,-7.714,40.292,2.789,2.071,ash,.062,path)
   // Rooms open onto the longer side of this planted rectangle.
   A.bikes(g,s*21.863,9.374,s===1?10:8,0,.124,-1,false)
   A.bikes(g,s*23.97,-9.661,s===1?9:6,0,.124,-1,false)
   A.bikes(g,s*19.814,-64.706,s===1?8:11,0,.117,1,false)
   A.bikes(g,s*33.76,82.583,s<0?9:8,.005,.111,-1)
   A.bikes(g,s*7.316,70.286,7,Q,.112,s)
   A.pad(g,s*4.715,69.588,5.272,10.876,0xa89e87,.065,path)
   A.pad(g,s*24.725,83.091,38.873,3.277,0xbcb19a,.069,path)
   A.pad(g,s*4.617,81.281,5.091,5.72,0xbcb19a,.066,path)
   A.lane(g,[s*37.091,25.898],[s*45.113,25.898],2.484,ash,.085,path)
   A.lane(g,[s*36.832,-43.554],[s*45.441,-44.133],2.218,ash,.081,path)
   // Outdoor reading tables sit in little gravel cut-outs off the path.
   for(const [x,z,length] of [[25.835,-25.626,2.284],[26.216,26.329,2.512],
      [23.849,42.741,2.995],[14.741,-40.367,2.949]])A.pad(g,x*s,z,2.227,length,0xb0a48f,.086,path)
   for(const [x,z] of [[17.736,26.337],[29.885,-39.661],[29.154,61.786],[10.677,-25.663]]){
     A.pad(g,s*x,z,3.281,1.929,0xb7aa91,.083,path)
   }
   A.lamp(g,s*9.822,11.713,.64)
   A.lamp(g,s*34.523,12.091,.526)
   A.lamp(g,s*34.141,29.81,.493)
   A.lamp(g,s*34.279,-25.147,.593)
   A.lamp(g,s*7.289,-43.318,.55)
   A.lamp(g,s*33.849,-60.522,.69)
   A.lamp(g,s*5.187,51.412,.641)
   A.lamp(g,s*12.387,61.016,.438)
   A.lamp(g,s*7.793,81.132,.647)
   A.lamp(g,s*37.229,85.792,.523)
   A.seat(g,s*17.736,26.056,0)
   A.seat(g,s*29.885,-40.211,0)
   A.seat(g,s*29.154,61.496,0)
   A.seat(g,s*10.677,-25.183,PI)
   A.study(g,s*25.835,-23.713,-.036*s)
   A.study(g,s*26.216,24.339,.071*s)
   A.study(g,s*23.849,45.298,.14*s)
   A.study(g,s*14.741,-42.678,-.088*s)
   A.display(g,s*32.048,11.337,PI)
   A.display(g,s*9.951,-59.237,0)
   A.strip(g,s*26.128,13.312,11.581,-1,s<0?1:0,1.115)
   A.strip(g,s*28.442,-13.106,11.483,1,s<0?3:1,.968)
   A.strip(g,s*21.829,-59.985,12.807,-1,s<0?0:2,1.048)
   A.strip(g,s*23.915,30.213,15.065,1,1,1.016)
   A.strip(g,s*22.458,-29.046,13.08,-1,3,.955)
   A.strip(g,s*18.632,85.713,13.019,1,s<0?3:1,1.004)
   A.bank(g,s*24.669,80.947,8.556,1,0,1.077)
   A.hedge(g,s*24.58,42.139,13.389,.898,'privet')
   A.hedge(g,s*26.39,64.987,14.989,1.114,'yew')
   A.hedge(g,s*24.87,-36.266,13.128,.969,'box')
   A.hedge(g,s*40.499,85.817,5.994,.97,'privet')
   g.frame(4.927*s,52.659,Q,()=>A.bank(g,0,0,14.926,-s,3,1.047))
   g.frame(5.992*s,-50.834,Q,()=>A.bank(g,0,0,12.765,-s,0,.992))
   for(const z of [18.871,-19.414]){
      g.frame(7.633*s,z,Q,()=>A.hedge(g,0,0,9.613,1.209,'yew'))
   }
   A.rock(g,s*10.332,23.264,1.53,.037,true)
   A.rock(g,s*11.825,-48.342,s>0?1.861:1.108,.032)
   A.rock(g,s*33.272,54.484,1.526,.026)
   A.rock(g,s*13.285,81.174,1.336,.019,true)
 }
 // No. 1 has a closed, shallow doorway on the axis.
 A.pad(g,-.478,-64.325,11.077,7.963,0xbfae91,.087)
 A.pad(g,-.691,-59.463,4.429,3.796,0xc2b199,.095)
 A.lamp(g,-5.599,-61.184,.819)
 A.lamp(g,4.639,-61.332,.724)
 A.border(g,4.593,-58.429,1.336,2,1.017)
 A.pot(g,-4.258,-65.048,.104,1.168,'rose')
 A.pot(g,3.881,-65.524,.102,1.079,'apricot')
 A.display(g,38.741,-62.21,Q)
 A.bin(g,-3.749,-61.146)
}
const treePlan=[
 // North inner garden
 [-31.7,-60.2,12.2,'scholar'],[-34.1,-56.8,6.6,'apple'],[-24.4,-53.6,17.4,'ginkgo'],
 [-29.9,-50.1,14.7,'plane'],[-27.6,-44.1,7.6,'apple'],[-34.1,-46.2,13.4,'cedar'],
 [-19.3,-46.4,14.8,'scholar'],[-16,-58.5,11.4,'apple'],[-9.7,-54.8,14.2,'plane'],
 [-10.2,-49.2,9.5,'ginkgo'],[-7.85,-40.67,7,'cypress'],
 [9.3,-55.3,8.4,'apple'],[13.8,-53,15.4,'ginkgo'],[17.4,-53.8,8.2,'apple'],
 [23.7,-57.3,13.2,'plane'],[27.4,-55,10.6,'scholar'],[33.5,-52.7,15.3,'cedar'],
 [24.3,-47.1,13.1,'ginkgo'],[20.7,-41.8,7.1,'apple'],[31.5,-43.5,11.8,'plane'],
 [10.1,-46.7,8.1,'cypress'],[5.4,-43.4,6.2,'apple'],
 // A green room on either side of the triple arch
 [-34.1,-16.9,14.3,'plane'],[-30.1,-21.4,13.7,'scholar'],[-21.2,-21.9,14.6,'ginkgo'],
 [-23.1,-15.9,9.1,'plane'],[-17.6,-14.4,9.2,'apple'],[-13.4,-20.6,13.2,'ginkgo'],
 [-8.8,-18.5,6.6,'apple'],[10.5,-14,8.5,'cypress'],[13.5,-16.3,12.2,'ginkgo'],
 [18.4,-22.4,13.9,'scholar'],[21.8,-17.8,8.1,'apple'],[25.7,-16.6,14.7,'plane'],
 [31.2,-22.4,14.5,'cedar'],[34.2,-18.5,11.7,'ginkgo'],
 [-34.4,17.3,12.6,'ginkgo'],[-30.8,22.4,14.6,'plane'],[-25.8,17.5,8.6,'apple'],
 [-21.2,19.4,14.5,'ginkgo'],[-14.1,16.7,13.6,'scholar'],[-16.1,22.9,6.9,'apple'],
 [-9.4,19.8,8.2,'cypress'],[11.1,17.4,12.1,'ginkgo'],[15.5,22.8,7.5,'apple'],
 [20.1,19.2,15.2,'plane'],[24.9,16.7,8.1,'apple'],[29.8,20.8,13.5,'scholar'],
 [34.1,23.2,10.2,'ginkgo'],[33.4,15.3,8.6,'apple'],
 // South court, a denser grove near the old street
 [-33.2,45.6,8.7,'apple'],[-31.2,52.2,14.3,'plane'],[-26.1,56.4,10.6,'ginkgo'],
 [-33.1,59.4,12.7,'cedar'],[-22.3,49.2,16.2,'scholar'],[-18.7,51.7,7.1,'apple'],
 [-20.2,59.1,11.8,'plane'],[-10.5,47.6,13.4,'ginkgo'],[-8.5,54.4,8.5,'apple'],
 [-11.7,57.5,11.5,'plane'],[8.6,44.3,10.5,'scholar'],[11.7,51.5,12.1,'ginkgo'],
 [8.2,56.7,7.9,'apple'],[11.7,59.1,8.4,'cypress'],[19.7,47.5,12.8,'ginkgo'],
 [19.5,54.6,14.2,'scholar'],[22.3,56.4,12.4,'apple'],[29.4,48.1,11.6,'plane'],
 [32.3,45.6,8.5,'apple'],[27.3,54.4,13.8,'cedar'],[33.4,59.3,8.5,'apple'],
 [-54.1,85.7,9.1,'apple'],[-38.6,88.1,9.5,'scholar'],[-30.4,87.8,13.4,'plane'],
 [-25.6,88.8,8.7,'apple'],[-15.9,88.5,10.5,'ginkgo'],[-10.4,87.1,6.5,'apple'],
 [9.4,87.5,10.7,'scholar'],[16.5,88.5,12.9,'plane'],[23.8,88.3,8.5,'apple'],
 [38.7,86.1,8.4,'apple'],[56.8,84.2,9.7,'cedar'],[54.6,87.5,6.8,'apple']
]
export function cedarWalk(ctx){
 const g=site(ctx,481,'gardens'),A=ctx.yard
 A.clear(g,0,-.647,116.329,179.107,true,true,false)
 A.stand(g,treePlan)
 roundel(ctx,g,-1.034,-32.46,4.882,14.689,.164)
 roundel(ctx,g,.124,33.995,5.161,16.171,-.38)
 crossing(ctx,g,6.331,1)
 crossing(ctx,g,-7.913,-1)
 gardenBeds(ctx,g)
 // Keep the avenue north-south and the entry corners clear.
 for(const s of duo){
    for(const z of [12.83,-15.62])A.pot(g,8.336*s,z>0?9.157:-11.023,.119,1.123,z>0?'white':'apricot')
    g.frame(s*58.455,1.023,-s*Q,()=>{
       A.hedge(g,0,0,43.19,1.146,'yew')
       A.border(g,0,.893,32.134,1,.89)
       A.curb(g,0,1.672,44.363,.161,.178)
    })
    g.frame(s*58.439,-68.481,-s*Q,()=>{
       A.hedge(g,0,0,36.211,1.121,'privet')
       A.curb(g,0,1.38,36.557,.163,.165)
    })
    g.frame(s*58.331,64.321,-s*Q,()=>A.hedge(g,0,0,28.144,1.196,'box'))
    for(const [x,z] of [[56,43],[60,52],[60,68],[61,2],[54,39],[60,-28],[60,-42]]){
       A.cluster(g,['box','privet','spiraea'],x*s,z,3.781,4.68,6,1.261)
    }
 }
 g.emit()
}
