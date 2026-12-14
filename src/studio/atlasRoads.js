import geo from '../data/geo.json'
// The final two channels of the margin texture carry a campus plan at
// 4 m per texel. All geometry comes from the same linework as the walk.
// Draw the long campus spines first, avoid making every path a main street.
const trunk=new Set([0,7,44,50,72,73,77,81,85,86,107,122,124,152,174,186,303,319,365,437,439,468,495,530,555,564,565,651,656,659,676,679,713,725,1000,1044,1094])
const walks=new Set([56,59,146,147,148,149,154,155,202,206,274,297,298,302,358,359,500,506,510,519,528,583,653,683,703,848,960,1005])
const {min,max,hypot,floor,ceil}=Math
function trace(data,n,path,width,channel,colour){
 const scale=n/3072,offset=n/2-.5,guard=4.52+width
 for(let i=1;i<path.length;i++){
   const [a,b]=path[i-1],[x,z]=path[i]
   const dx=x-a,dz=z-b,inv=1/max(.00001,dx*dx+dz*dz)
   const x0=max(0,floor((min(a,x)-guard)*scale+offset)),x1=min(n-1,ceil((max(a,x)+guard)*scale+offset))
   const z0=max(0,floor((min(b,z)-guard)*scale+offset)),z1=min(n-1,ceil((max(b,z)+guard)*scale+offset))
   for(let j=z0;j<=z1;j++){
     const v=(j-offset)/scale-b
     for(let l=x0;l<=x1;l++){
       const u=(l-offset)/scale-a,t=min(1,max(0,(u*dx+v*dz)*inv))
       const d=hypot(u-t*dx,v-t*dz)
       if(d>guard)continue
       const q=min(1,(guard-d)/6.67)
       const k=4*(j*n+l)+channel
       data[k]=max(data[k],Math.round(q*q*(3-2*q)*colour))
     }
   }
 }
}
// A scan line, with even-odd holes, keeps both banks of Jinchun island
// and the narrow canals visible. Joining all waterways to a single tint
// matters more than tiny wavelets at the scale of the whole university.
function fill(data,n,rings){
 const scale=n/3072,offset=n/2-.5
 const ys=rings[0].map(q=>q[1])
 for(let j=max(0,ceil(min(...ys)*scale+offset)),hi=min(n-1,floor(max(...ys)*scale+offset));j<=hi;j++){
   const z=(j-offset)/scale,xs=[]
   for(const path of rings){
     for(let i=0,k=path.length-1;i<path.length;k=i++){
       const [x0,y0]=path[k],[x1,y1]=path[i]
       if((y0>z)!==(y1>z))xs.push(x0+(x1-x0)*(z-y0)/(y1-y0))
     }
   }
   xs.sort((a,b)=>a-b)
   for(let i=0;i+1<xs.length;i+=2){
      for(let l=max(0,ceil(xs[i]*scale+offset)),end=min(n-1,floor(xs[i+1]*scale+offset));l<=end;l++)data[4*(n*j+l)+3]=255
   }
 }
}
export function cartography(old,n){
 const data=new Uint8Array(n*n*4)
 for(let i=0,k=0;i<old.length;){data[k++]=old[i++];data[k++]=old[i++];k+=2}
 for(const [i,[path,w,type]] of geo.roads.entries()){
    const main=trunk.has(i),link=walks.has(i),way=type==='residential'||type==='unclassified'
    if(main)trace(data,n,path,4.48,2,241)
    else if(way)trace(data,n,path,4.16,2,201)
    else if(link)trace(data,n,path,3.93,2,151)
    else if(w>=9)trace(data,n,path,4.64,2,112)
    else if(w>=4.5)trace(data,n,path,2.49,2,64)
 }
 for(const q of geo.ground)if(q.kind==='water'){
    fill(data,n,q.rings)
    for(const path of q.rings)trace(data,n,path,1.84,3,208)
 }
 return data
}
export const overview=/*glsl*/`
   if(SPAN>292.){
     // Read the *ground* under the mouse through the orthographic view.
     // Only filter planting and ground, never paint streets over a roof.
     // The furthest legal frame is now 845 m. Reserve its contrast for
     // the principal routes instead of extrapolating an old 1800 m view.
     float whole=mix(smoothstep(292.,871.,SPAN),.912*smoothstep(292.,794.,SPAN),NIGHT);
     float dusk=LOWSUN*(1.-.81*CLOUDS);
     vec2 ground=p.xz-p.y*eye.xz/max(eye.y,.07);
     vec2 ink=textureLod(distanceToEdge,ground/3072.+.5,0.).ba;
     float surface=1.-smoothstep(.17,2.81,p.y);
     float lawn=SAT(plant+.771*blade+.173*float(k==23.));
     float built=float(k==4.||k==6.||k==19.||k==62.);
     float place=SAT(road+.884*blade+.71*float(k==8.));
     float glint=SAT(.29+.51*shadow+.29*top);
     float spine=smoothstep(.148,.902,ink.x);
     float way=ink.x*(.633+.387*spine);
     float lampWhite=SAT((paint.r-.201)*1.57);
     // Fewer unrelated lights. The warmer, brighter streets are the
     // only marks that should connect distant parts of the map at night.
     vec3 afterDark=paint*vec3(.737,.837,.883);
     afterDark*=1.-.132*built-.147*lampWhite;
     // The real lamp positions seed broad pools. Cool the ordinary roof
     // plane slightly, but keep special buildings and their courts legible.
     vec2 lid=vec2(0.);
     for(int j=-1;j<=1;j+=2){
       vec2 s=textureLod(distanceToEdge,(ground+vec2(8.*float(j),.0))/3072.+.5,.0).ba;
       vec2 t=textureLod(distanceToEdge,(ground+vec2(.0,8.*float(j)))/3072.+.5,.0).ba;
       lid+=.25*(s+t);
     }
     float avenue=SAT(lid.x-.23*ink.x);
     float junction=smoothstep(.248,.61,avenue);
     float warmed=textureLod(field,mapUV(ground),2.22).b;
     float lampPool=smoothstep(.039,.424,warmed);
     afterDark+=vec3(.048,.028,.012)*avenue*(1.-built)*(.63+.37*surface);
     vec2 master=(p.xz-vec2(546.,150.))/vec2(151.,88.);
     vec2 shell0=(p.xz-vec2(-147.,-85.))/vec2(46.,56.);
     vec2 book=(p.xz-vec2(-151.,-240.))/vec2(74.,86.);
     vec2 lakeSide=(p.xz-vec2(-574.,134.))/vec2(58.,44.);
     vec2 sports=(p.xz-vec2(-351.,-207.))/vec2(67.,104.);
     vec2 eastLawn=(p.xz-vec2(497.,-165.))/vec2(96.,140.);
     vec2 gate=(p.xz-vec2(-146.,206.))/vec2(51.,39.);
     vec2 center=(p.xz-vec2(290.,20.))/vec2(77.,75.);
     float mark=min(min(dot(master,master),dot(shell0,shell0)),min(dot(book,book),dot(lakeSide,lakeSide)));
     mark=min(mark,min(dot(gate,gate),dot(center,center)));
     float ellipse=smoothstep(.0,1.14,1.-mark*.871);
     float space0=SAT(1.-min(dot(sports,sports),dot(eastLawn,eastLawn)));
     float landmark=ellipse*(.195+.265*glint+.658*smoothstep(.31,13.,p.y))*(1.-.69*lawn);
     afterDark*=1.+.105*top+.039*space0+.212*ellipse;
     float masonry=smoothstep(1.61,13.,p.y)*(1.-lawn)*(1.-built);
     afterDark+=vec3(.022,.036,.051)*masonry*top;
     afterDark*=1.-.226*lawn;
     afterDark+=vec3(.168,.124,.067)*landmark+space0*vec3(.016,.083,.096)*surface;
     afterDark=mix(afterDark,vec3(.007,.039,.078),lawn*.275);
     afterDark+=vec3(.006,.011,.015)*top;
     paint=mix(paint,afterDark,NIGHT*whole);
     float inRoad=SAT(.919*surface+.878*lawn);
     float transit=SAT(inRoad*way*(1.-.82*built));
     vec3 sand=mix(vec3(.586,.571,.482),vec3(.842,.791,.649),spine);
     sand*=.867+.171*glint;
     sand=mix(sand,vec3(.929,.696,.563),.77*dusk);
     sand=mix(sand,vec3(.581,.654,.729),.842*SNOW);
     vec3 lantern=mix(vec3(.185,.271,.352),vec3(.874,.629,.342),smoothstep(.341,.869,ink.x));
     lantern*=.516+.167*glint+.221*lampPool+.196*junction;
     lantern+=vec3(.031,.026,.017)*ellipse;
     lantern*=.419+staying.w*.486;
     float background=min(1.,whole*(1.-NIGHT)*(.33+.61*dusk));
     paint*=1.-vec3(.144,.117,.032)*background*lawn;
     // The reflected light of a road meets the underside of trees.
     // At full distance the lower edge can carry a route through a crown.
     // Give neighbouring woods the same direction of light at a
     // kilometre. Merge their shadows; do not raise every crown.
     float pooling=textureLod(dabs,ground*.00156,.8).r;
     float shelter=smoothstep(.311,.731,pooling);
     float mass=SAT(plant+.33*blade)*(1.-SNOW*.739);
     float daylight=whole*(1.-NIGHT);
     vec3 darkPines=mix(vec3(.069,.147,.104),vec3(.276,.132,.127),dusk);
     vec3 lime=mix(vec3(.384,.517,.249),vec3(.673,.389,.224),dusk);
     vec3 grove=mix(darkPines,lime,.18+.39*shelter+.26*top);
     grove*=1.-.243*(1.-shadow);
     paint=mix(paint,grove,mass*daylight*(.219+.212*dusk));
     float reflectedStreet=lawn*mix(.18+.282*spine,.152+.274*spine,NIGHT)*(.712+.288*top);
     float cloth=SAT(.161+.513*surface+.172*place+.146*NIGHT+reflectedStreet);
     float reach=textureLod(dabs,p.xz*.00378,0.).r;
     lantern*=(.809+.294*glint+.082*lampPool)*(.757+.418*reach);
     sand*=.945+.107*junction+.111*lampPool;
     // At sunset the lower roofs are already in shadow. Separate
     // high cornices from the woody streets below and protect crossings.
     float amber=smoothstep(.026,.588,LOWSUN)*(1.-.87*CLOUDS);
     float roseHour=daylight*amber*(1.-.74*SNOW);
     float terrace=top*smoothstep(3.,13.,p.y)*(1.-lawn);
     float sunroof=terrace*(.264+.458*shadow+.28*ao);
     vec3 glintRoof=paint*vec3(1.038,1.095,1.119)+vec3(.051,.053,.043);
     paint=mix(paint,glintRoof,sunroof*roseHour*.782);
     float under=smoothstep(.137,.735,top)*.58+.42*shadow;
     paint*=1.-roseHour*(.241*lawn*(1.-.51*under)+.137*(1.-top)*(1.-surface));
     paint+=vec3(.016,.007,.045)*roseHour*(1.-under)*lawn;
     vec3 clayPath=mix(sand,vec3(.917,.756,.624),.387*amber);
     float spineInk=way*(1.-.935*built)*inRoad;
     float reachPath=whole*SAT((transit+.153*amber*spineInk*(1.-NIGHT)*(1.-.886*spine))*cloth);
     paint=mix(paint,mix(clayPath,lantern,NIGHT),reachPath);
     // The deep part of the lake stays cool in late light. As at
     // walking distance the shore receives the reflected sky.
     float river=max(ink.y*(1.-.727*road),float(k==21.));
     float water=SAT(river*(.406*lawn+.958*surface+float(k==21.)));
     vec3 aqua=mix(vec3(.039,.348,.428),vec3(.105,.537,.622),SAT(.32+.482*ink.y+.325*tc.y));
     // From high up the water also sees the peach sky. Keep shaded
     // canals blue-violet and a narrow trace of the last high reflection.
     float gleam=SAT(.116+.31*tc.y+.221*ink.y+.15*shadow+.137*reach+.09*ao);
     vec3 tidal=mix(vec3(.081,.244,.392),vec3(.484,.637,.757),gleam*gleam);
     float farLight=smoothstep(.39,.947,tc.y)*(.24+.76*shadow);
     tidal+=vec3(.196,.077,.018)*farLight;
     tidal+=vec3(.021,.036,.033)*ink.y*(.621+.372*shadow);
     aqua=mix(aqua,tidal,smoothstep(.044,.78,amber)*.922);
     aqua=mix(aqua,vec3(.306,.553,.685),SNOW);
     aqua=mix(aqua,mix(vec3(.022,.242,.411),vec3(.048,.425,.568),ink.y),NIGHT);
     float edge=SAT(4.*ink.y*(1.-ink.y));
     aqua+=vec3(.082,.117,.106)*edge+vec3(.019,.045,.072)*lid.y;
     float wetInk=SAT(.593+.244*surface+.126*NIGHT+.184*roseHour);
     paint=mix(paint,aqua,water*whole*wetInk);
     // Hold the peach paths apart from the reflected sky in deep haze.
     float shore=whole*roseHour;
     paint+=vec3(.077,.044,.001)*shore*reachPath*(1.-water);
     paint*=1.-.208*shore*lawn*(1.-water)*(1.-.563*shadow);
   }
`

