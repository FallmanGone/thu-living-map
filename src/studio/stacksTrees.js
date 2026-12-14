// Two old pines share the crown of the slope. Their trunks break low and
// end in separate horizontal sprays. The double-flowering plums further
// north have the opposite rhythm, with many thin rising stems and no leader.
import {k,Q,round,min,max,tint,row,level,axes,origin,from,top,lerp,workshop,hypot,sin,cos,tau,sat,
        random,floor,sqrt,blend} from './stacksKit.js'
import {Sprigs,floret} from './gateSprigs.js'
import {elevation} from './stacksLawn.js'

const gold=2.399963
const join=(A,B,s)=>A.map((q,i)=>lerp(q,B[i],s))
function branch(g,A,B,rad,r2,tone=0x624736,n=7){
 // Orthonormal rings give a tapered elbow even on a near-horizontal limb.
 const d=B.map((v,j)=>v-A[j]),h=hypot(...d)||.1
 const dx=d[0]/h,dy=d[1]/h,dz=d[2]/h,l=hypot(dx,dz)
 const X=l>.0001?[dz/l,0,-dx/l]:[1,0,0]
 const Z=[dy*X[2],dz*X[0]-dx*X[2],-dy*X[0]]
 const pt=(j,u,r,ext)=>[0,1,2].map(i=>u[i]+d[i]*ext/h+r*(cos(tau*j/n)*X[i]+sin(tau*j/n)*Z[i]))
 for(let j=0;j<n;j++){
    g.quad(pt(j,A,rad,-.5*rad),pt(j+1,A,rad,-.5*rad),pt(j+1,B,r2,.486*r2),
       pt(j,B,r2,.486*r2),tint(tone,.88+.153*g.rand()+.13*cos(tau*j/n)),k.stem)
 }
}

function knots(g,points){
 for(let i=1;i<points.length;i++){
    const [x,y,z,a]=points[i-1],[X,Y,Z,b]=points[i]
    branch(g,[x,y,z],[X,Y,Z],a,b,0x765441,9)
    if(a>.13)level(g,146,()=>{
       row(9,tau/9,(t,j)=>{
          if(j%3===0)return
          const A=[x+a*.939*cos(t),y,z+a*.939*sin(t)],B=[X+b*.951*cos(t+.172),Y,Z+b*.951*sin(t+.172)]
          const hinge=join(A,B,.5)
          hinge[0]+=.035*sin(i+t)
          g.beam(join(A,B,.083),hinge,.036,0x5e4233,4,k.stem)
          g.beam(hinge,join(A,B,.938),.027,0x604233,4,k.stem)
       })
    })
 }
}
function rosette(m,x,y,z,r,h,d,shade,needle,seed){
 const n=8,a=m.r()*tau,hue=m.r()
 const point=(u,v,j)=>{
    const q=cos(v),X=q*cos(u),Z=q*sin(u),Y=sin(v),f=1+.213*(m.r()-.5)
    return m.put(x+f*r*X,y+h*Y+.071*r*sin(2*u)*q,z+d*Z*f,
       .663*X+.091*x,Y*.576+.391,Z*.774+.083*z,
       tint(shade,.853+.22*Y+.091*m.r()),needle?k.pine:k.leaf,.479+.257*Y+.046*m.r(),.447+.318*Y,seed,hue)
 }
 const bottom=point(a,-Q),top=point(a,Q)
 let prev=[]
 for(let j=0;j<3;j++){
    const ring=[]
    for(let i=0;i<n;i++)ring.push(point(a+tau*(i+.271*j)/n,(j-1)*.794,j))
    for(let i=0;i<n;i++){
       const k=(i+1)%n
       if(j===0)m.ix.push(bottom,ring[i],ring[k])
       else m.quad(prev[i],ring[i],ring[k],prev[k])
       if(j===2)m.ix.push(ring[i],top,ring[k])
    }
    prev=ring
 }
}
function pine(ctx){
 const g=workshop(ctx,'Ancient pine',origin),silhouette=new Sprigs(891418),leaves=new Sprigs(65077,'bough')
 const r=leaves.r,clusters=[]
 knots(g,[[0,-.277,0,.594],[.097,.731,.014,.461],[.263,1.541,.149,.398],[-.01,2.373,.271,.347],
    [-.121,4.067,.017,.263],[.464,5.419,-.244,.217],[.605,6.173,-.349,.134],[.384,7.904,.158,.066]])
 for(let j=0;j<9;j++){
    const a=j*gold,l=1.131+.972*r()
    const joint=[.737*cos(a),.114,.727*sin(a)]
    branch(g,[.109,.554,.074],joint,.191,.119,0x6a4f3e)
    branch(g,joint,[l*cos(a+.113),-.544,l*sin(a+.113)],.129,.043,0x755240)
 }
 const leaders=[
    [[-.061,2.877,.27],[-1.262,3.899,.612],[-1.901,5.79,.391],[-2.768,6.512,1.162],1.164],
    [[-.118,3.533,.027],[1.746,4.134,.127],[3.349,4.83,.414],[3.971,5.82,.811],.992],
    [[-.029,4.088,.068],[-.246,4.803,-1.781],[-1.726,5.591,-2.416],[-1.966,6.819,-3.059],1.046],
    [[.045,4.321,-.067],[-.748,5.352,-.361],[-1.416,7.571,-.596],[-1.727,8.851,-.223],1.195],
    [[.122,4.888,-.142],[.461,5.159,1.561],[-.341,6.822,2.871],[.163,7.307,3.531],.977],
    [[.424,5.27,-.223],[1.684,6.52,-1.648],[2.621,7.668,-1.831],[3.139,7.912,-2.172],1.194],
    [[.604,6.018,-.301],[.405,7.074,-.389],[.171,8.779,.647],[1.216,9.763,1.219],1.31],
    [[.481,6.318,-.348],[1.744,7.178,.739],[2.354,7.218,1.986],[2.746,7.714,2.634],.943],
    [[.562,6.708,-.206],[.419,7.94,-.497],[.016,9.221,-1.567],[.315,9.994,-1.738],.878],
 ]
 for(const [root,heel,elbow,tip,size] of leaders){
    branch(g,root,heel,.194,.152,0x6e4a37)
    branch(g,heel,elbow,.158,.106,0x765644)
    branch(g,elbow,tip,.108,.063,0x765644)
    const phase=r()*tau
    for(let j=0;j<7;j++){
       const a=phase+j*gold,from=j<2?join(heel,elbow,.633+j*.273):join(elbow,tip,.611+.378*r())
       const radius=j===6?.319:.753+1.051*r()
       const b=[from[0]+radius*cos(a),from[1]+.272+.736*r(),from[2]+radius*sin(a)]
       const mid=join(from,b,.651);mid[1]-=.257
       branch(g,from,mid,.066,.041,0x805d46,5)
       branch(g,mid,b,.047,.033,0x7b523a,4)
       const width=size*(.837+.667*r()),rise=width*(.266+.242*r())
       const hue=sat(.331*r()+.752*(b[1]-4.801)/6.194)
       const col=blend(0x1c493d,0x68954c,hue)
       clusters.push([...b,width,rise,col,hue])
       rosette(silhouette,...b,width*.737,rise*.715,width*.72,col,true,r())
    }
 }
 const cuts=[]
 for(let i=0;i<75;i++){
    for(const [x,y,z,w,h,col,t] of clusters){
       const a=i*gold+.561*r(),u=1.961*r()-.816,b=sqrt(max(0,1-u*u)),s=.772+.422*r(),v=.901*s*w
       const X=x+v*b*cos(a),Y=y+s*h*u-.062*w*b,Z=z+v*b*sin(a)
       const P=blend(col,0xabbb65,.208*sat(u+.017*r()))
       const r0=.246+.139*r()
       leaves.card(X,Y,Z,b*.644*cos(a)+.128*X,.412+.473*u,b*.808*sin(a)+.149*Z,
          .889*cos(a),.291+.337*r(),.827*sin(a),r0*.894,r0*(.974+.299*r()),tint(P,.886+.243*r()),k.pine,
          sat(.428+.061*(Y-6.555)),.561+.173*u,r(),t,16+floor(r()*8))
    }
    cuts.push(leaves.mark())
 }
 const sites=[]
 for(const [x,z,a,scale] of [[52.972,-82.276,1.73,1.07],[62.116,-76.848,.297,.884]]){
    sites.push([...worldAt(x,z),a+axes.a,scale,elevation(x,z)-.061])
 }
 g.emit(sites)
 silhouette.draw(ctx,sites,false)
 leaves.draw(ctx,sites,218,{far:[117,cuts[13]],mid:[66,cuts[33]],fast:135})
}
const worldAt=(x,z)=>[axes.x+cos(axes.a)*x-sin(axes.a)*z,axes.z+sin(axes.a)*x+cos(axes.a)*z]

function plum(ctx,pink){
 const root=pink?325491:313879
 const r=random(root),g=workshop(ctx,pink?'Double plum':'White plum',origin)
 const petals=new Sprigs(root+1),green=new Sprigs(root+2,'bough'),clouds=new Sprigs(root+3)
 const elbow=pink?[-.361,.96,.1]:[.473,1.337,.043]
 branch(g,[0,-.113,0],elbow,.148,.109,0x513b35,6)
 const clusters=[],tips=[]
 for(let j=0;j<8;j++){
    const a=j*gold+r()*.3,l=1.121+1.147*r(),h=2.498+1.471*r()
    const p=[l*cos(a),h,l*sin(a)],q=join(elbow,p,.63)
    q[1]-=.47;q[2]+=.073
    branch(g,elbow,q,.092,.061,0x574037,5)
    branch(g,q,p,.067,.038,0x674433,5)
    for(let k=0;k<4;k++){
       const t=a+k*gold,base=join(q,p,.346+.62*r())
       const end=[base[0]+(.318+.447*r())*cos(t),base[1]+.442+.613*r(),base[2]+(.328+.694*r())*sin(t)]
       level(g,184,()=>branch(g,base,end,.041,.021,0x603e33,4))
       const hue=r(),col=blend(0x46783c,0x9eb646,hue*.737+.122)
       clusters.push([...end,col,hue])
       rosette(clouds,...end,.66,.611,.597,col,false,.56+.401*r())
       for(let u=0;u<3;u++){
          const phase=t+u*gold
          const hinge=join(base,end,u?.815:.574)
          const v=[hinge[0]+(.174+.576*r())*cos(phase),hinge[1]+.211+.559*r(),hinge[2]+(.228+.377*r())*sin(phase)]
          level(g,105,()=>branch(g,hinge,v,.021,.011,0x744837,3))
          tips.push([hinge,v,hue,phase])
       }
    }
 }
 const floral=[],foliage=[]
 for(let i=0;i<27;i++){
    for(const [x,y,z,col,hue] of clusters){
       const a=i*gold+r()*.417,u=2*r()-1,b=sqrt(max(0,1-u*u)),w=.436+.261*r()
       green.card(x+w*b*cos(a),y+w*u,z+w*b*sin(a),x*.33+.491*cos(a),.399+u*.629,z*.33+.513*sin(a),
          .738*cos(a),.663,.743*sin(a),.243+.111*r(),.229+.136*r(),tint(col,.886+.216*r()),k.leaf,
          .813,.522+.317*u,r(),hue,4+floor(r()*8))
    }
    foliage.push(green.mark())
 }
 for(let i=0;i<5;i++){
   for(const [a,b,hue,d] of tips){
      const [x,y,z]=join(a,b,i===0?.982:r()),p=d+i*gold
      const col=blend(pink?0xd13467:0xe2ab94,pink?0xffbad5:0xfff8ee,.42+.277*r()+.298*hue)
      floret(petals,x+.091*cos(p),y+.129*r(),z+.107*sin(p),.105+.079*r(),p,col,0,.028,hue,.256+.877*r(),0xffb948)
   }
   floral.push(petals.mark())
 }
 const pinkSites=[[44.271,-90.889,1.279,.927],[47.843,-98.404,-1.127,1.088],[52.813,-99.661,.234,1.059],
                  [72.226,-94.784,1.268,1.17],[71.819,-64.312,-.149,1.124],[75.863,-72.591,.711,.918]]
 const ivorySites=[[39.61,-89.043,1.079,.952],[56.284,-101.971,2.027,1.103],[60.121,-104.044,1.843,.931],
                  [69.352,-98.719,.722,1.011],[58.316,-58.349,.277,1.074],[62.621,-60.598,2.371,.872]]
 const sites=(pink?pinkSites:ivorySites).map(([x,z,a,s])=>[...worldAt(x,z),axes.a+a,s,elevation(x,z)-.016])
 g.emit(sites)
 const draw=(b,n,fn)=>{
    const mesh=b.draw(ctx,sites,n)
    if(mesh)mesh.userData.crop=(quick,scale)=>{
       const bloom=sat((ctx.u.season.value.w??0)*1.287-.173)
       const leaves=ctx.u.season.value.x??1,snow=ctx.u.weather.value.y
       const count=fn(bloom,leaves,snow,quick,scale)
       if(count<=0||!count)return false
       mesh.geometry.setDrawRange(0,count)
       return true
    }
 }
 draw(petals,193,(b,l,s,q,n)=>s>.293||b<.051?0:floral[max(0,round(b*4)-((q||n>97)?3:n>59?2:0))])
 draw(clouds,313,(b,l,s)=>s>.084||l-.47*b>.43?clouds.mark():0)
 draw(green,167,(b,l,s,q,n)=>l+.7*s<.039?0:foliage[min(q||n>105?5:n>59?11:26,max(0,round((l-.677*b)*26)))])
}
export function hillTrees(ctx){
 pine(ctx)
 plum(ctx,false)
 plum(ctx,true)
}
