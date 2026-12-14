import {lampGrid} from './lamps.js'
import {luminanceField} from './lantern.js'
import * as T from 'three'
import {Builder,Collection,random} from './geometry.js'
import {common} from './shaders.js'
import geo from './data/geo.json'
import bikeRows from './data/bikes.json'

const PI=Math.PI,TAU=PI*2
// All copies share the same mesh. A local bin can leave the draw list when the camera moves away.
export function copies(add,list,build,limit=270,size=188,layer='prop'){
 if(!list.length)return
 const tiles=new Map(),buf=new Collection()
 build(new Builder(buf,undefined,layer))
 for(const rec of list){
   const key=Math.floor(rec[0]/size)+','+Math.floor(rec[1]/size)
   if(!tiles.has(key))tiles.set(key,[])
   tiles.get(key).push(rec)
 }
 buf.emit((geo,type)=>{
   for(const sites of tiles.values())add(geo,type,limit,null,null,sites)
 })
}
function lightField(add,uniforms,positions){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions.flatMap(p=>p.slice(0,3)),3))
 g.setAttribute('intensity',new T.Float32BufferAttribute(positions.map(p=>p[3]*(p[4]>0?-1:1)),1))
 g.computeBoundingSphere()
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:common+`
    uniform vec2 uRes;
    attribute float intensity;
    varying vec3 vPower;
    void main(){
      float k=uRes.y/SCALE;
      float power=abs(intensity);
      float dim=texture2D(uField,mapUV(position.xz)).a;
      vec4 p=projectionMatrix*viewMatrix*vec4(position+uEye*vec3(1.,1.-2.*uReflection,1.)*.32,1.);
      float size=clamp(k*6.7*power+4.,6.,258.);
      vPower=vec3(smoothstep(.19,.86,dim)*LIGHTS*power*(.913+.23*CLOUD)*(.55+.45*smoothstep(.24,3.5,k)),size,intensity);
      gl_Position=p;gl_PointSize=size;
    }`,
  fragmentShader:common+`
    varying vec3 vPower;
    void main(){
      if(vPower.x<=.002)discard;
      vec2 pos=gl_PointCoord-.5;
      float d=length(pos);
      float halo=exp(-d*8.3)*(1.-smoothstep(.32,.5,d));
      float disc=1.-smoothstep(.004,.035+1.26/vPower.y,d);
      float mist=exp(-d*4.7)*(.28*MIST+.15*SNOW+.12*RAIN)*(1.-smoothstep(.38,.5,d));
      vec3 tint=vPower.z<0.?vec3(.437,.696,1.):vec3(1.,.553,.199);
      vec3 color=tint*(.769*halo+mist)+mix(tint,vec3(1.),.54)*disc*1.2;
      gl_FragColor=vec4(color*vPower.x,1.);
    }`
 })
 add(g,'halo',false,material)
}

function post(g,garden){
 const dark='#354744',brass='#a0926a',stem=garden?'#4c5750':'#657070'
 if(garden){
   g.box(0,-.02,0,.287,.53,.287,dark)
   g.cyl(0,.48,0,.102,.054,2.49,stem,6)
   g.cyl(0,2.84,0,.075,.19,.14,dark,6)
   g.cyl(0,2.98,0,.173,.265,.245,'#f9eccf',8,'lamp')
   g.cyl(0,3.223,0,.261,.159,.16,'#fff4d9',8,'lamp')
   g.cyl(0,3.38,0,.17,.022,.091,dark,7)
   return
 }
 g.box(0,-.066,0,.354,.44,.35,stem)
 g.cyl(0,.279,0,.129,.061,5.1,stem,6)
 g.beam([0,4.82,0],[0,5.46,1.09],.058,stem,4)
 g.beam([0,5.29,0],[0,5.45,1.07],.051,stem,4)
 g.box(0,5.392,1.13,.335,.126,.738,dark)
 g.box(0,5.299,1.2,.292,.099,.572,'#f6edd9',0,'lamp')
 g.box(0,.413,0,.218,.086,.22,brass)
}
export function ball(g,x,y,z,r,col,k='plain',s=1,n=8){
  const nodes=[[-.999,.04],[-.64,.8],[.045,1.],[.734,.717],[1,.024]]
  for(let j=1;j<nodes.length;j++){
    function vertex(i,a){
      const [v,w]=nodes[i]
      return [x+r*w*Math.cos(a),y+r*s*v,z+r*w*Math.sin(a)]
    }
    for(let i=0;i<n;i++){
       const a=i*TAU/n,b=(i+1)*TAU/n
       g.quad(vertex(j-1,a),vertex(j,a),vertex(j,b),vertex(j-1,b),col,k)
    }
  }
}
function cluster(g){
 const stone='#cdc6b7',brass='#aa8c53',light='#faf3d5'
 g.cyl(0,-.096,0,.754,.623,.45,stone,10)
 g.cyl(0,.29,0,.48,.32,.9,stone,10)
 g.cyl(0,1.136,0,.325,.25,.316,brass,12)
 g.cyl(0,1.4,0,.173,.095,6.77,stone,12)
 g.cyl(0,6.71,0,.278,.151,.39,brass,12)
 for(let j=0;j<6;j++){
   g.frame(0,0,j*TAU/6,()=>{
     g.beam([0,6.9,0],[.736,7.21,0],.079,brass)
     g.beam([.736,7.21,0],[.903,7.55,0],.066,brass)
     g.cyl(.903,7.49,0,.106,.179,.14,brass,8)
     ball(g,.903,7.878,0,.288,light,'lamp')
   })
 }
 ball(g,0,8.469,0,.447,light,'lamp')
}
function bench(g){
 const slat='#a87145',legs='#424e47'
 for(const x of [-.758,.758]){
  g.box(x,0,0,.083,.56,.446,legs)
  g.beam([x,.258,-.211],[x,1.04,-.318],.05,legs,4)
 }
 for(let j=0;j<4;j++)g.box(0,.55,.143*j-.215,2.19,.065,.124,slat,0,'wood')
 for(let j=0;j<3;j++)g.box(0,.657+j*.145,-.209-.015*j,2.19,.129,.067,slat,0,'wood')
}
const paint=['#e9ad36','#457a96','#5ab7b7','#323e48','#d27056']
export function cycle(g,num=0){
 const hue=paint[num],rim='#4a5255',tire='#2b353b',metal='#bec5bb'
 const spoke=(a,b,c=hue,r=.022)=>g.beam(a,b,r,c,4)
 for(const s of [-1,1]){
   let z=.531*s
   const ring=(x,rad,t)=>[x,.335+Math.cos(t)*rad,z+Math.sin(t)*rad]
   for(let j=0;j<16;j++){
    const a=j*TAU/16,b=(j+1)*TAU/16
    g.quad(ring(.001,.34,a),ring(.001,.34,b),ring(.001,.286,b),ring(.001,.286,a),tire)
    g.quad(ring(.026,.321,a),ring(-.026,.321,a),ring(-.026,.321,b),ring(.026,.321,b),rim)
   }
   for(let j=0;j<3;j++)spoke(ring(.002,.31,j*PI/3),ring(.002,-.31,j*PI/3),metal,.009)
   g.box(0,.32,z,.115,.062,.083,metal)
 }
 const shaft=[0,.317,-.069],fork=[0,.81,.39],seat=[0,.86,-.197]
 spoke([0,.33,-.53],seat)
 spoke(shaft,[0,.33,-.53])
 spoke(shaft,seat);spoke(shaft,fork,hue,.039)
 spoke(seat,[0,.59,.169])
 spoke([0,.337,.53],[0,1.068,.315],hue,.029)
 spoke([-.306,1.07,.318],[.306,1.07,.318],tire,.023)
 for(const s of [-1,1])spoke([.303*s,1.071,.318],[.287*s,1.073,.201],tire,.027)
 g.box(0,.832,-.202,.171,.094,.227,tire)
 if(num<3){
    for(let j=0;j<3;j++){
     g.box(0,.747+j*.077,.663,.385,.036,.026,rim)
     for(const s of [-1,1])g.box(.181*s,.747+j*.077,.557,.023,.042,.238,rim)
    }
    g.box(0,.735,.542,.356,.035,.237,rim)
 }else{
   g.box(0,.723,-.582,.159,.04,.43,rim)
   g.beam([0,.37,-.53],[0,.73,-.715],.024,rim,4)
 }
}
export function furniture(add,u,extras){
 const halos=[],road=[],garden=[],groups=[]
 for(const [x,z,h,a] of [...geo.lights,...extras.lights]){
    if(h===8){
      groups.push([x,z,0])
      halos.push([x,8.27,z,1.95])
    }else if(h<4){
      garden.push([x,z,a,h/3.35])
      halos.push([x,h*.953,z,.835,(x < -147 && z>193 && z<218)||Math.cos(x*.031+z*.078)>.747?1:0])
    }else{
      road.push([x,z,a,h/5.3])
      halos.push([x-Math.sin(a)*h*.225,h,z+Math.cos(a)*h*.225,1.088,Math.sin(x*.162-z*.046)>.051?1:0])
    }
 }
 copies(add,groups,cluster,640)
 copies(add,road,g=>post(g,false),485,228)
 copies(add,garden,g=>post(g,true),350,218)
 copies(add,extras.seats,bench,212)
 const lighting=[
    // Concealed uplights, wall sconces and light under the eaves of the gallery.
    [-147.70,6.23,211.86,.441],[-145.18,2.39,211.02,.275],[-150.28,2.39,211.16,.287],
    [-134.6,2.51,202.09,.616],[-158.98,2.99,205.13,.522,1],
    [-146.38,5.62,-68.31,.631],[-151.92,4.14,-68.54,.415],[-140.45,4.14,-68.87,.421],
    [-154.76,3.41,-62.69,.528,1],[-137.12,3.41,-63.35,.552,1],
    [-569.556,4.237,152.78,1.01],[-580.94,3.36,152.37,.693],[-585.37,3.62,152.33,.92],
    [-562.13,2.29,155.93,.541,1],[-570.43,1.04,156.42,.261],
    [-586.53,2.09,155.42,.423],[-573.54,1.23,156.27,.219],
    [-267.73,3.871,-31.58,.788],[-276.22,3.844,-32.11,.819],[-258.61,3.43,-36.33,.599,1],
    [-197.41,3.58,-99.32,1.083],[-229.37,3.61,-58.09,.989],[-202.16,3.14,-69.89,.731]
 ]
 lampGrid(u,halos.concat(lighting))
 luminanceField(u,halos.concat(lighting))
 lightField(add,u,halos)
 const sets=paint.map(()=>[]),rnd=random(9556)
 for(const [x,z,a,n] of [...bikeRows,...extras.bikes]){
   const slant=rnd()*.23-.52
   for(let i=0;i<n;i++){
     const t=(i-(n-1)/2)*.96
     if(rnd()<.14)continue
     const side=rnd()*.32-.16
     const group=Math.min(4,Math.floor(rnd()*5))
     sets[group].push([x+t*Math.cos(a)-side*Math.sin(a),z+t*Math.sin(a)+side*Math.cos(a),a+slant+rnd()*.18+(rnd()<.27?PI:0),.925+rnd()*.106,.044])
   }
 }
 sets.forEach((sites,i)=>copies(add,sites,g=>cycle(g,i),221,128))
}

