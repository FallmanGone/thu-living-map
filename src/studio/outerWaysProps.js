import {Builder,Collection} from '../geometry.js'
import {girder,pair,sections,strip,channel,pt} from './railKit.js'
import plan from '../data/railPlan.json'
import ways from '../data/outerWays.json'

const pi=Math.PI,steel=0x788180,light=0xe2dfd0,dark=0x4b5453,stone=0xbcb3a3

// All fixtures share the existing solid and lamp materials. Using a small
// number of instanced batches lets the renderer cull by its spatial index.
export function repeatProp(ctx,name,points,level,frame){
 if(!points.length)return
 const b=new Collection(ctx.signs)
 frame(new Builder(b))
 b.emit((geometry,layer,lod)=>{
   geometry.name='outer/'+name
   ctx.add(geometry,layer,lod||level,null,null,points)
 })
}
function lighting(ctx){
 const rows=Array.from({length:6},()=>[])
 for(const [x,z,a,type] of ways.lamps){
   const h=[3.741,5.516,8.072][type]
   const trial=Math.abs(Math.sin(x*36.37+z*11.43)*691)%1
   const lit=trial<[.146,.327,.746][type]
   const reach=[0,.93,1.817][type]
   if(lit){
     ctx.lights.push([x+Math.sin(a)*reach,h,z-Math.cos(a)*reach,[.49,.66,.91][type],+(trial>.56),0])
   }
   rows[type+(lit?0:3)].push([x,z,a])
 }
 for(const [index,pts] of rows.entries()){
   const t=index%3,h=[3.741,5.516,8.072][t],k=index>=3?'metal':'lamp'
   const col=index>=3?0xb4b6b1:0xffecc4
   const r=[.068,.091,.11][t]
   const reach=[0,.93,1.817][t]
   repeatProp(ctx,'lantern',pts,508,g=>{
     g.cyl(0,0,0,r*1.24,r*.79,h-(t?.49:.19),steel,6,'metal')
     if(t){
       girder(g,[0,h-.56,0],[0,h+.074,-reach+.105],r*1.35,r*1.2,steel)
       g.box(0,h-.061,-reach,.357,.196,.874,dark,0,'metal')
       g.box(0,h-.119,-reach,.321,.096,.743,col,0,k)
     }else{
       g.cyl(0,h-.251,0,.201,.221,.438,col,6,k)
       g.cyl(0,h+.169,0,.255,.071,.171,dark,7,'metal')
     }
   })
   repeatProp(ctx,'lanternBase',pts,182,g=>{
     g.cyl(0,.031,0,r*2.22,r*2.06,.241,stone,8,'stone')
     g.cyl(0,.264,0,r*1.698,r*1.217,.599,dark,8,'metal')
     g.cyl(0,.806,0,r*1.457,r*1.586,.087,light,8,'metal')
     if(t)girder(g,[0,h-.881,0],[0,h-.226,-reach*.632],.059,.063,dark)
     else for(let i=0;i<3;i++){
       const u=i*pi*2/3,x=Math.cos(u)*.209,z=Math.sin(u)*.209
       g.box(x,h-.196,z,.041,.434,.043,dark,0,'metal')
     }
   })
 }
}

// Lower globes at transfers are meant to read as a sequence of individual
// pools at night, with clear gaps along the dark viaduct and between sites.
function forecourtLights(ctx){
 const points=[]
 const local=(x,z)=>{
   const a=plan.station.a,c=Math.cos(a),s=Math.sin(a)
   return [plan.station.x+x*c-z*s,plan.station.z+x*s+z*c]
 }
 const heads=[
   ...[[-15.431,-20.826],[-15.793,-33.53],[-15.37,26.42],[-15.468,38.931],
       [13.718,-22.294],[14.546,24.978],[-40.537,-12.101],[28.479,21.83]].map(p=>local(...p)),
   [940.93,1091.68],[949.13,1127.18],[1023.04,1160.39],[1045.766,1140.1],
   [1083.3,1152.068],[1080.722,1199.584],[1119.56,1139.792],[1124.411,1063.812],
   [1148.51,1066.132],[1175.842,1082.811],[1191.775,1123.264]]
 const height=4.661
 for(const [j,[x,z]] of heads.entries()){
   const scale=j<6?1:j<10?1.15:.963
   points.push([x,z,0,scale])
   ctx.lights.push([x,height*scale,z,j<6?1.423:1.283,+(j%4===3),0])
 }
 repeatProp(ctx,'transferLights',points,607,g=>{
   g.cyl(0,0,0,.251,.235,.281,stone,8,'stone')
   g.cyl(0,.26,0,.164,.084,height-.528,dark,8,'metal')
   g.cyl(0,height-.421,0,.152,.318,.173,steel,8,'metal')
   for(let i=0;i<5;i++){
      const a=(i/5-.5)*pi,b=((i+1)/5-.5)*pi
      g.cyl(0,height+.408*Math.sin(a),0,.395*Math.cos(a),.395*Math.cos(b),
         .408*(Math.sin(b)-Math.sin(a)),0xffe7b1,10,'lamp')
   }
   g.cyl(0,height+.331,0,.235,.145,.072,steel,8,'metal')
 })
 for(const z of [30.76,40.33]){
   const [x,v]=local(22.49,z)
   ctx.lights.push([x,4.37,v,.542,0,0])
 }
}

function parkedCars(ctx){
 for(const model of [0,1]){
   const sites=ways.parking.filter(s=>s[3]===model).map(([x,z,a])=>[x,z,a,1,.023])
   const car=model?0x788589:0xd4d0c5
   const base=0x353a3b,glass=0x4e6976
   // X runs bumper to bumper. Nested cross sections shape the doors,
   // bonnet and roof, avoiding rectangular vans in the wide view.
   const profiles=[
     [-2.165,.733,.69,.565,.73],[-1.863,.868,.893,.689,.904],
     [model?-1.71:-1.553,.9,.97,.726,.971],
     [model?-1.577:-.967,.909,.974,.667,model?1.601:1.411],
     [.372,.91,.935,.644,model?1.63:1.451],
     [1.227,.892,.868,.751,.927],[2.018,.834,.742,.722,.806],
     [2.193,.694,.593,.612,.616]
   ]
   repeatProp(ctx,'parking',sites,551,g=>{
     const sill=(i,s)=>[profiles[i][0],profiles[i][2],s*profiles[i][1]]
     const top=(i,s)=>[profiles[i][0],profiles[i][4],s*profiles[i][3]]
     const bottom=(i,s)=>[profiles[i][0],.244,s*profiles[i][1]*.95]
     for(let i=0;i<profiles.length-1;i++){
       const j=i+1
       const glassRoof=i===2||i===4
       g.quad(top(i,1),top(j,1),top(j,-1),top(i,-1),glassRoof?glass:car,glassRoof?'darkglass':'metal')
       for(const s of pair){
         g.quad(bottom(i,s),bottom(j,s),sill(j,s),sill(i,s),car,'metal')
         g.quad(sill(i,s),sill(j,s),top(j,s),top(i,s),i>=2&&i<=4?glass:car,i>=2&&i<=4?'darkglass':'metal')
       }
     }
     for(const j of [0,7]){
       g.quad(bottom(j,-1),bottom(j,1),sill(j,1),sill(j,-1),car,'metal')
       g.quad(sill(j,-1),sill(j,1),top(j,1),top(j,-1),car,'metal')
     }
     for(const x of [-1.318,1.324])g.box(x,.004,0,.525,.304,1.778,base,0,'metal')
   })
   repeatProp(ctx,'wheel',sites,155,g=>{
     for(const s of pair){
       for(const x of [-1.318,1.324]){
         const p=j=>[x+Math.cos(j*pi*.2)*.327,.332+Math.sin(j*pi*.2)*.327,s*.915]
         for(let i=0;i<10;i++){
           const a=p(i),b=p(i+1)
           g.tri([x,.332,s*.915],a,b,base,'metal')
           if(i%2)g.tri([x,.332,s*.922],[(x+a[0])*.5,(.332+a[1])*.5,s*.922],[(x+b[0])*.5,(.332+b[1])*.5,s*.922],steel,'metal')
         }
       }
       girder(g,[-.264,.934,.913*s],[-.233,model?1.605:1.412,.665*s],.065,.048,car)
       g.box(.815,.836,.952*s,.182,.132,.121,car,0,'metal')
       g.box(2.199,.484,.513*s,.031,.137,.276,light,0,'metal')
       g.box(-2.17,.488,.523*s,.034,.161,.278,0xb6655d,0,'metal')
     }
   })
 }
}

// The divided section of Chengfu Road immediately below the platforms.
// Leave the two cycle lanes, the stair-free entrances and crossings open.
function approach(ctx){
 const b=new Collection(ctx.signs),g=new Builder(b,plan.station)
 const rail=0xd6d6ca,warning=0xd9b761,shoe=0x444b50
 const median=4.474
 g.box(18.4,.076,median,139.622,.173,.421,stone,0,'stone')
 g.box(18.4,1.171,median,139.622,.071,.086,rail,0,'metal')
 g.box(18.4,.382,median,139.622,.069,.091,rail,0,'metal')
 const sites=[]
 for(let j=0;j<=56;j++){
   const x=-51.411+j*2.492
   g.box(x,.174,median,.086,1.143,.094,rail,0,'metal')
   g.detail(()=>g.box(x,.149,median,.226,.176,.255,shoe,0,'metal'))
   if(j<56){
     const [X,_,Z]=g.p([x+1.246,0,median])
     sites.push([X,Z,g.a])
   }
 }
 repeatProp(ctx,'median',sites,167,v=>{
   for(let i=-3;i<=3;i++)v.box(i*.308,.392,0,.034,.784,.048,rail,0,'metal')
 })
 for(const s of pair){
   const z=s===-1?-13.704:20.644
   g.box(16.632,.018,z,136.574,.104,3.781,0xc4b49b,0,'paving')
   g.flat(16.632,.131,z,136.574,.378,0xc4a761,0,'paving')
   g.detail(()=>{
     for(let i=0;i<3;i++)g.flat(16.632,.139,z+(i-1)*.111,136.574,.036,0xd4b775,0,'paint')
     for(let j=-12;j<19;j++){
       const x=j*4.197
       if(Math.abs(x)<12)continue
       g.box(x,.124,z-s*1.638,.177,.644,.167,greyIron,0,'metal')
       g.box(x,.622,z-s*1.638,.189,.058,.184,rail,0,'metal')
     }
   })
 }
 for(const [x,z,span,s] of [[29.18,-1.044,11.031,1],[-31.776,9.936,10.944,-1]]){
   for(const j of pair){
     const u=z+j*span*.5
     g.box(x,.083,u,.487,.491,.47,stone,0,'stone')
     g.box(x,.532,u,.29,4.916,.295,shoe,0,'metal')
     g.detail(()=>{
       for(let i=0;i<6;i++)g.box(x,.634+i*.788,u,.298,.374,.306,warning,0,'metal')
     })
     if(j===s){
       girder(g,[x,2.285,u],[x,5.165,u-j*1.348],.229,.242,shoe)
     }
   }
   g.box(x,5.098,z,.253,.357,span+.29,shoe,0,'metal')
   g.detail(()=>{
     for(let i=0;i<24;i++)g.box(x,5.093,z+span*((i+.5)/24-.5),.263,.369,.221,warning,0,'metal')
   })
 }
 b.emit((geo,k,lod)=>{geo.name='outer/stationWalk';ctx.add(geo,k,lod)})
}
const greyIron=0x818781

function turningBay(ctx){
 const [x,z,a]=ways.turn
 const b=new Collection(ctx.signs),g=new Builder(b,{x,z,a,i:903})
 const arc=(x,r)=>Array.from({length:25},(_,i)=>{
   const u=(i/24-.5)*pi
   return [x+r*Math.cos(u),r*Math.sin(u),.082]
 })
 const rim=arc(-3.606,16.057)
 const island=arc(-8.57,5.142)
 g.slab([[[-48,-.371],[-18.231,-4.817],...island.map(p=>p.slice(0,2)),
        [-18.231,4.817],[-48,.371]]],.008,.116,0x87847a,'asphalt')
 for(const side of pair){
   const outer=side>0
   const line=outer?[[-48,-16.038],...rim,[-48,16.038]]:
             [[-48,-.371],[-18.231,-4.817],...island,[-18.231,4.817],[-48,.371]]
   const path=sections(line.map(([X,Z])=>[X,Z,.082]))
   for(let i=1;i<path.length;i++){
     const u=path[i-1],v=path[i]
     channel(g,u,v,0,.002,.387,.111,stone,'stone',false)
     channel(g,u,v,0,.113,.231,outer?.758:.449,greyIron,'stone',false)
     channel(g,u,v,0,outer?.871:.562,.297,.107,light,'stone',false)
     strip(g,u,v,-.423*side,.023,-.587*side,.023,light,'paint')
     if(outer)g.detail(()=>{
       const count=Math.ceil((v.distance-u.distance)/2.13)
       for(let j=0;j<count;j++){
         const point=t=>pt({x:u.x+(v.x-u.x)*t,z:u.z+(v.z-u.z)*t,c:u.c,s:u.s,y:.082},0,1.037)
         girder(g,point(j/count),point((j+.501)/count),.101,.156,0xe2b261)
       }
     })
   }
 }
 b.emit((geo,k,lod)=>{geo.name='outer/turn';ctx.add(geo,k,lod)})
}

export function fittings(ctx){
 lighting(ctx)
 forecourtLights(ctx)
 parkedCars(ctx)
 approach(ctx)
 if(ways.turn)turningBay(ctx)
}
