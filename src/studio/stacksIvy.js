// Lianas follow the tower facets. Each whole leaf shares one fall seed,
// so the ironwork and mortar gradually reappear between October and snow.
import {Sprigs} from './gateSprigs.js'
import {workshop,axes,porch,library,random,level,lerp,tint,blend,from,sin,cos,sides,abs,ceil,min,max,
        hypot,Q,H,k} from './stacksKit.js'

export function creeper(ctx,name,site,seed){
 const sticks=workshop(ctx,name+' canes',site)
 const b=new Sprigs(seed),r=random(seed),masses=[],edges=[]
 const place=(g,x,y,z,size,a,deep,ink,patch)=>{
    const [X,Z]=from(g,x,z)
    const A=sin(a),B=-cos(a),phase=r(),lift=.088+r()*.221
    const point=(side,v,bulge,dye)=>{
       const u=size*(A*v+side*cos(a)),Y=y+size*(B*v+side*A)
       const d=size*(bulge+v*lift)
       const nx=.83*side+.11*A,nz=1+v*.066
       return b.put(X+g.c*u-g.s*d,Y,Z+g.s*u+g.c*d,
         g.c*nx-g.s*nz,.373+.326*v+.231*r(),g.s*nx+g.c*nz,
         tint(ink,dye),k.leaf,.608+.249*v,.412+.477*v,phase,patch)
    }
    const root=point(0,0,0,.745),A0=point(-.534,.391,.041,.941)
    const tip=point(0,1,.082,1.182),C=point(.538,.424,.046,.955)
    if(!deep){
       b.quad(root,A0,tip,C)
    }else{
       const m=point(0,.363,.245,1.056),u=point(-.238,.51,.088,1.119),v=point(.235,.531,.061,1.085)
       b.ix.push(root,A0,m,A0,u,m,u,tip,m,tip,v,m,v,C,m,C,root,m)
    }
 }
 function runner(points,scale=1,space=.173,offset=.137){
    const g=sticks,ang=g.a,cosine=g.c,sine=g.s
    const captured={x:g.x,z:g.z,a:ang,c:cosine,s:sine}
    const patch=.055+r()*.674
    const hue=blend(0x265646,0x55833e,r())
    let last
    for(let i=1;i<points.length;i++){
       const [x,y,w=.45]=points[i-1],[X,Y,W=.35]=points[i]
       const n=max(1,ceil(hypot(X-x,Y-y)/space))
       for(let j=last?1:0;j<=n;j++){
          const f=j/n,t=(i-1+f)/(points.length-1)
          const u=lerp(x,X,f)+.073*sin(13.1*t+patch*6)+.044*(r()-.5)
          const v=lerp(y,Y,f)+.046*(r()-.5)
          const q=lerp(w,W,f)*scale
          const z=offset+.045*abs(sin(1.156*y+5*t))+.037*r()
          const p=[u,v,z]
          if(last)level(g,105,()=>g.beam(last,p,(.012+.024*(1-t))*scale,0x6d543e,4,k.stem))
          last=p
          const count=max(1,ceil(4.772*q))
          const tint0=tint(hue,.816+.243*sin(y*.823+t*10.373)+.257*r())
          for(let l=0;l<count;l++){
             const a=l*2.399+r()*.804
             const lean=q*(.25+.73*r()),dir=(r()-.5)*2.29
             const U=u+lean*cos(a),V=v+lean*.672*sin(a)
             const size=(.215+r()*.182)*scale*(.731+.286*min(1,q*2.62))
             const depth=z+.038+r()*.094
             masses.push([captured,U,V,depth,size,dir,false,tint(tint0,.857+.349*r()),patch])
             if(q<.187)continue
             for(let m=0;m<2;m++){
               edges.push([captured,U+size*(r()-.5),V+size*(r()-.571),depth+.114*r(),size*(.568+.321*r()),dir+(r()-.5)*2.06,true,
                  tint(tint0,.929+.357*r()),patch])
             }
          }
       }
    }
 }
 function emit(){
    sticks.emit()
    for(const p of masses)place(...p)
    const far=b.mark()
    for(let i=0;i<edges.length;i+=3)place(...edges[i])
    const mid=b.mark()
    for(let i=0;i<edges.length;i++)if(i%3)place(...edges[i])
    b.quickBudget=far
    b.draw(ctx,null,201,{far:[98,far],mid:[54,mid]})
 }
 return {runner,frame:(x,z,a,fn)=>sticks.frame(x,z,a,fn),emit}
}
export function vines(ctx){
 const {runner:curl,frame,emit}=creeper(ctx,'1931 fig leaves',porch,6711)
 // Allow one trailing arm to brush the lintel. The inscription remains
 // readable at the height of summer. The right stair is the greener one.
 curl([[5.66,.26,.143],[5.96,4.5,.454],[5.79,7.2,.721],[6.01,10.4,.468],[5.48,12.8,.731],[5.86,15.79,.297],[5.58,17.08,.056]],1,.139,.289)
 curl([[5.76,8.55,.52],[5.13,8.94,.362],[4.06,9.49,.371],[3.21,9.26,.178],[3.21,8.26,.07]],.87,.179,.293)
 curl([[5.99,11.88,.523],[4.91,12.64,.36],[2.938,13.09,.209],[1.73,13.4,.319],[.91,12.58,.096]],1,.169,.239)
 curl([[5.94,13.59,.36],[3.26,13.53,.368],[2.02,14.13,.245],[1.68,15.404,.065]],.839,.154,.218)
 curl([[-5.968,.394,.181],[-6.166,3.95,.344],[-5.937,5.35,.469],[-6.158,7.81,.193],[-5.504,9.359,.096]],.921,.168,.334)
 curl([[-5.971,4.98,.381],[-4.561,4.384,.335],[-3.143,4.628,.066]],.817,.159,.23)
 for(const s of sides){
    frame(s*6.977,1.96,s*H,()=>{
       curl([[-s*.849,.424,.141],[-s*.854,3.984,.479],[s*.125,7.749,.681],[-s*.41,11.285,.631],[s*.859,14.437,.181],[s*.986,15.814,.081]],s===1?1.207:.919,.179,.153)
       if(s===1)curl([[-.17,9.322,.392],[.744,9.702,.391],[1.094,11.279,.137]])
       else curl([[-.07,8.567,.393],[-.671,8.802,.385],[-1.156,10.244,.193]])
    })
    frame(s*8.876,2.755,0,()=>{
       if(s===1){
          curl([[-1.143,.784,.103],[-1.121,2.638,.292],[-1.064,4.398,.377],[-.44,5.738,.462],[.857,6.329,.277],[1.018,8.455,.094]],1.127)
          curl([[-1.112,11.341,.277],[-.65,10.591,.469],[-.26,10.33,.461],[.81,10.784,.094]],.976)
       }else curl([[1.113,.418,.171],[1.159,1.836,.315],[1.071,3.139,.224],[.45,4.167,.388],[.019,5.812,.217],[-1.116,6.12,.114]],.779)
    })
    frame(s*10.777,1.96,-s*H,()=>{
       curl([[s*.811,.367,.202],[s*.492,2.036,.66],[s*.798,5.668,.846],[-s*.23,7.477,.354],[-s*.832,9.681,.121]],1.11)
    })
 }
 emit()
 const west=creeper(ctx,'Old west gallery creeper',axes,31719)
 west.frame(-24.778,13.269,.022,()=>{
    west.runner([[.737,.263,.331],[.353,3.914,.672],[1.489,5.123,.659],[1.117,8.749,.498],[2.436,10.79,.241],[4.635,11.026,.049]],1.252,.173,.31)
    west.runner([[1.172,6.672,.49],[2.129,5.33,.711],[3.927,4.451,.213],[5.627,4.153,.077]],1.269,.186,.275)
 })
 west.frame(-6.943,9.666,.017,()=>{
    west.runner([[3.695,.347,.489],[4.151,4.357,.504],[3.985,7.788,.451],[3.502,9.795,.31],[.276,10.693,.074]],1.102,.179,.291)
    west.runner([[3.749,7.795,.319],[4.879,9.436,.482],[6.333,10.334,.221],[7.119,10.627,.074]],.95,.202,.208)
 })
 west.frame(-46.482,1.527,Q,()=>{
    west.runner([[-6.62,.164,.434],[-6.335,2.854,.827],[-5.551,6.63,.663],[-4.175,8.336,.916],[-3.121,10.185,.167]],1.458,.216,.231)
 })
 west.emit()
 const east=creeper(ctx,'Old east gallery creeper',axes,91380)
 east.frame(26.218,60.255,Q,()=>{
    east.runner([[4.321,.236,.222],[4.118,2.44,.511],[4.07,7.051,.663],[5.911,10.727,.214],[7.536,10.839,.044]],1.094,.184,.272)
    east.runner([[4.155,4.325,.514],[3.291,4.478,.363],[1.075,4.367,.184],[.399,6.179,.066]],1.294,.194,.266)
 })
 east.frame(22.601,51.509,Q+.018,()=>{
    east.runner([[8.161,.429,.307],[7.533,3.387,.712],[7.781,4.166,.739],[6.862,7.433,.587],[7.283,10.942,.113]],1.508,.214,.264)
    east.runner([[7.415,8.474,.489],[5.969,9.589,.451],[5.331,9.977,.43],[3.082,10.306,.178]],1.177,.206,.252)
 })
 east.frame(26.2,81.938,.033,()=>{
    east.runner([[.87,.212,.307],[2.338,3.119,.812],[3.987,6.566,.665],[4.095,9.82,.46],[6.784,10.914,.149]],1.327,.204,.269)
 })
 east.emit()
 const rim=creeper(ctx,'Creepers by the court',library,61307)
 // A small trail reaches the concrete parapet of the north-east tower.
 // On the other side it follows the return of the low reading pavilion.
 rim.frame(29.682,-20.717,-Q,()=>{
    rim.runner([[-5.169,10.131,.144],[-5.073,12.067,.327],[-5.686,14.889,.489],[-5.058,17.636,.588],[-2.412,17.473,.436],[-1.121,17.397,.059]],1.021,.182,.243)
    rim.runner([[-5.008,17.053,.318],[-3.691,16.636,.367],[-2.993,16.268,.282],[-2.37,15.644,.091]],.86,.176,.236)
    rim.runner([[-4.949,16.67,.467],[-6.288,17.343,.287],[-7.225,17.391,.127]],.817,.169,.223)
 })
 rim.frame(41.037,21.759,-Q+.011,()=>{
    rim.runner([[6.155,.181,.149],[6.177,3.787,.647],[5.684,6.124,.471],[5.983,8.543,.613],[4.63,9.519,.343],[2.428,9.71,.079]],1.12,.172,.278)
    rim.runner([[6.13,4.655,.48],[4.442,4.136,.417],[3.56,4.271,.366],[2.011,5.744,.124]],.976,.173,.276)
 })
 rim.emit()
}
