// A long, forked, whitewashed trunk on the Beiyuan lawn. Most of the
// weight is out over the path. The pendant twigs share groups of leaves
// near their shoulders, then separate into finer, longer tips.
import {k,tint,blend,sat,tau,hypot,sin,cos,level,row,world,origin,workshop,floor,lerp} from './westlabsKit.js'
import {Sprigs} from './gateSprigs.js'

const add=(A,B,t=1)=>[A[0]+B[0]*t,A[1]+B[1]*t,A[2]+B[2]*t]
const join=(A,B,t)=>A.map((v,i)=>lerp(v,B[i],t))
function arm(g,p,q,r,s,tone,n=7){
 const d=add(q,p,-1),l=hypot(...d)||.001,b=hypot(d[0],d[2])
 const x=b>.0001?[d[2]/b,0,-d[0]/b]:[1,0,0]
 const y=[d[1]*x[2]/l,(d[2]*x[0]-d[0]*x[2])/l,-d[1]*x[0]/l]
 const point=(a,v,R,u)=>add(add(add(v,d,u*R/l),x,R*cos(a)),y,R*sin(a))
 for(let i=0;i<n;i++){
    const a=tau*i/n,h=a+tau/n
    g.quad(point(a,p,r,-.49),point(h,p,r,-.49),point(h,q,s,.516),point(a,q,s,.516),
       tint(tone,.872+.186*g.rand()+.128*cos(a)),k.stem)
 }
}

function bole(g){
 const trunk=rows=>{
    for(let j=1;j<rows.length;j++){
       const [x,y,z,r,col=0x684735]=rows[j-1],[u,h,v,t]=rows[j]
       arm(g,[x,y,z],[u,h,v],r,t,col,11)
       if(r>.174)level(g,105,()=>{
          row(8,tau/8,a=>{
             const A=[x+r*cos(a),y,z+r*sin(a)]
             const B=[u+t*cos(a+.169),h,v+t*sin(a+.169)]
             g.beam(join(A,B,.037),join(A,B,.94),.023,tint(col,.742+g.rand()*.294),4,k.stem)
          })
       })
    }
 }
 for(let j=0;j<8;j++){
    const a=2.4*j,l=.611+g.rand()*.883
    arm(g,[0,.137,0],[l*cos(a),-.127,l*sin(a)],.268,.057,0x6a5742)
 }
 trunk([[0,-.163,0,.48,0xb7b197],[-.02,.58,.041,.369,0xd6c9aa],[-.07,1.021,.019,.365],[-.178,1.775,.061,.421],
     [-.637,2.638,.074,.321],[-1.842,3.279,.033,.25],[-2.213,4.368,-.09,.213],[-2.411,5.732,-.233,.136],[-2.141,7.293,-.221,.071]])
 trunk([[-.243,1.936,.072,.281],[.381,2.991,.21,.189],[.607,4.163,.704,.147],[.962,5.232,1.123,.088],[1.167,6.611,1.413,.061]])
 trunk([[-.934,2.832,.085,.177],[-1.327,3.64,1.263,.139],[-1.108,5.089,1.953,.092]])
 trunk([[-2.02,4.202,-.098,.126],[-2.967,5.174,.149,.118],[-3.161,6.8,.072,.064]])
 arm(g,[-2.31,4.993,-.143],[-2.872,5.558,-.182],.127,.117,0x71513c)
 g.cyl(-2.872,5.496,-.182,.122,.104,.098,0xb28a63,8,k.stem)
}
const gold=2.39996
export function riverTree(ctx,site,x,z,a=0,size=1,others=[]){
 const g=workshop(ctx,'The leaning tree',origin)
 const core=new Sprigs(720089),leaves=new Sprigs(751135,'bough'),rd=core.r
 bole(g)
 const arms=[
    [[-2.209,5.652,-.221],[-1.963,6.687,-1.376],[-1.291,7.597,-2.211],1.311],
    [[-2.179,6.433,-.161],[-2.442,7.472,.053],[-1.938,8.743,.263],1.559],
    [[-2.991,5.186,.149],[-4.071,5.729,-.911],[-4.598,6.48,-1.318],1.167],
    [[-3.165,6.527,.107],[-3.569,6.906,1.121],[-4.378,7.647,1.666],1.359],
    [[-1.31,4.455,1.641],[-1.919,5.526,2.687],[-3.176,6.154,3.421],1.263],
    [[-.967,4.759,1.765],[-.76,6.466,2.353],[-.938,7.568,2.595],1.316],
    [[.828,5.11,.916],[.606,5.871,2.208],[.819,6.721,2.72],1.243],
    [[1.038,5.695,1.325],[1.642,6.464,.755],[1.96,6.725,-.183],1.17],
    [[.391,3.667,.471],[.236,5.179,-.619],[.479,6.019,-1.961],1.126],
    [[-2.128,6.942,-.227],[-.713,7.317,.199],[.446,8.153,.138],1.198]
 ]
 const bunches=[]
 for(const [A,B,C,l] of arms){
    arm(g,A,B,.112,.083,0x644430)
    arm(g,B,C,.087,.057,0x694e38)
    for(let j=0;j<6;j++){
       const az=j*gold+rd(),reach=.566+.791*rd()
       const u=join(B,C,.241+.79*rd()),v=add(u,[reach*cos(az),.111+.589*rd(),reach*sin(az)])
       level(g,267,()=>arm(g,u,v,.057,.027,0x765944,5))
       const r=(.731+.419*rd())*l
       const hue=sat(.106+rd()*.31+(v[1]-6.711)*.192)
       const dye=blend(0x437446,0x91ad49,hue)
       // A lopsided base under each tuft remains in the distance.
       const seed=rd(),put=(q,h,d)=>{
          const X=d*cos(q),Z=d*sin(q)
          return core.put(v[0]+X*r*.769,v[1]+h*r*.708,v[2]+Z*r*.717,
             X*.577+.144*(v[0]+1.32),.441+h,Z*.567+.217*v[2],
             tint(dye,.75+.14*h),k.leaf,.567+.281*h,.462+.312*h,seed,hue)
       }
       const tip=put(0,.566,.017),bottom=put(0,-.818,.093)
       let prior=[]
       for(let m=0;m<2;m++){
          const ring=[]
          for(let j=0;j<7;j++)ring.push(put((j+m*.241)*tau/7,m?.226:-.303,m?.72:.621))
          for(let i=0;i<7;i++){
             const next=(i+1)%7
             if(!m)core.ix.push(bottom,ring[i],ring[next])
             else{
                core.quad(prior[i],ring[i],ring[next],prior[next])
                core.ix.push(ring[i],tip,ring[next])
             }
          }
          prior=ring
       }
       for(let k0=0;k0<7;k0++){
          const a=k0*gold+az+.263*rd()
          const start=add(v,[.644*r*cos(a),.288*r,.644*r*sin(a)])
          const depth=(k0===0?2.013:.521+1.286*rd())*r
          const q=rd()*.436
          const point=t=>add(start,[r*(.247+t*.172+q*t)*cos(a+t*.21)+.086*sin(4*t+a),-t*depth,r*(.221+q*t)*sin(a+t*.21)])
          const shade=tint(dye,.981+.227*rd())
          bunches.push({a,point,hue,shade,v,r})
          if(k0%2===0)level(g,105,()=>g.beam(point(.241),point(.934),.014,0x807746,3,k.stem))
       }
    }
 }
 const cuts=[]
 for(let j=0;j<16;j++){
    for(const {a,point,hue,shade,v,r} of bunches){
       const t=(j*.618033+rd()*.261)%1
       const [x,y,z]=point(t)
       const p=rd(),s=(.956-t*.331)*(.229+.087*p)
       const w=sin(a+gold*j+.483*p),c=cos(a+gold*j+.483*p)
       const d=j%5===0||j%5===2
       leaves.card(d?v[0]+r*(.221+.663*rd())*c:x,d?v[1]+r*(.163+.543*p):y,d?v[2]+r*.542*w:z,
          cos(a)+.163*x,.687-t*.274,sin(a)+.137*z,c*.357,d?.612:-1,w*.289,
          d?s*1.491:s*.787,d?s*1.611:s*1.483,tint(shade,.843+.252*p+(d?.098:0)),k.leaf,
          .831-t*.217,.758-.287*t,p,hue,d?4+floor(rd()*8):8+floor(rd()*8))
    }
    cuts.push(leaves.mark())
 }
 const sites=[[...world(x,z,site),site.a+a,size,.032],...others]
 g.emit(sites)
 core.draw(ctx,sites,false)
 leaves.draw(ctx,sites,215,{far:[115,cuts[1]],mid:[69,cuts[7]],fast:108})
}
