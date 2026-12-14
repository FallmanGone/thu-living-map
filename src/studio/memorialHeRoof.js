// Kitchen roof, two rows of flues, an equipment screen and an inset
// strip of clerestory glass. The two terrace levels step around the
// large window wall so the upper lintels sit just below the coping.
import {
 PI,Q,BOTH,row,level,vary,tint,abs,sin,cos,close,middle,far,
 box,B,F,segment,plenum,flatRoof,IRON,STONE,GLASS,DARK
} from './memorialBrick.js'
import {grated} from './memorialGround.js'
import {chimney} from './memorialLab.js'
import {extractor} from './memorialChun.js'

const zinc=0xb8ae9b,steel=0x77746e,shadow=0x595348,ivory=0xd8c9b2,alu=0xa29d90,iron=0x71675d
function roof(g,L,R,N,S,y,c){
 const x=(L+R)*.5,z=(N+S)*.5,w=R-L,d=S-N
 box(g,x,y-.59,z,w-.043,.567,d-.043,0xa69783)
 flatRoof(g,x,y,z,w-.11,d-.159,c)
 middle(g,()=>{
    for(const X of [L+.874,R-.866]){
       grated(g,X,N+.908,y+.023,.646,.354)
       grated(g,X,S-.925,y+.023,.646,.355)
    }
 })
}
function duct(g,A,D,y,w=.743,h=.546){
 const x=(A[0]+D[0])*.5,z=(A[1]+D[1])*.5,w0=D[0]-A[0],d0=D[1]-A[1]
 const length=Math.hypot(w0,d0)
 g.frame(x,z,Math.atan2(d0,w0),()=>{
    box(g,0,y+.151,0,length,h,w,alu,IRON)
    middle(g,()=>{
       const n=Math.max(1,Math.round(length/1.457))
       row(n,length/n,(u,j)=>{
          box(g,u,y+.116,0,.074,h+.085,w+.077,j%3===0?zinc:steel,IRON)
          if(j%2===0){
             box(g,u,y+.028,0,.158,.165,w+.202,steel,IRON)
             for(const s of BOTH)box(g,u,y+.013,s*w*.428,.247,.086,.266,iron,IRON)
          }
       })
       box(g,0,y+.144+h,0,length+.064,.013,w,zinc,IRON)
    })
 })
}
function fan(g){
 const w=1.622
 B(g,0,.014,0,w,.925,w,0x989381,.036,IRON)
 B(g,0,.854,0,w+.152,.152,w+.152,zinc,.027,IRON)
 g.cyl(0,1.008,0,.722,.702,.129,steel,12,IRON)
 g.cyl(0,1.137,0,.608,.607,.021,shadow,12,IRON)
 middle(g,()=>{
    plenum(g,0,.155,.771,w-.245,.571,5)
    row(8,.137,t=>box(g,t,1.18,0,.043,.035,2*Math.sqrt(.351-t*t),zinc,IRON))
    for(const s of BOTH)box(g,0,1.178,s*.246,1.135,.042,.055,zinc,IRON)
    g.cyl(0,1.222,0,.172,.167,.053,alu,8,IRON)
 })
}
function lantern(g,x,z,y){
 const w=8.667,d=2.277
 g.frame(x,z,0,()=>{
    B(g,0,y,0,w+.126,.427,d+.127,alu,.024,IRON)
    for(const s of BOTH)g.frame(0,0,s<0?PI:0,()=>{
       const m=w/7,u=d*.5,b=y+.411,a=y+.852
       row(7,m,(v,j)=>{
          const L=v-m*.5,R=v+m*.5
          g.quad([L,b,u],[R,b,u],[R,a,0],[L,a,0],j%3===1?0xa8b3aa:0xc0beb0,GLASS)
          segment(g,[L,b,u],[L,a,0],.078,ivory)
          middle(g,()=>segment(g,[v,b,u],[v,a,0],.046,alu))
       })
       segment(g,[w*.5,b,u],[w*.5,a,0],.081,ivory)
       g.tri([w*.5,b,u],[w*.5,b,-u],[w*.5,a,0],tint(alu,.876),IRON)
    })
    B(g,0,y+.818,0,w+.168,.066,.163,zinc,.014,IRON)
 })
}
function kitchen(g,y){
 // A broad square volume under one cluster of ducts, two long lighter
 // runs on the west side and two shorter returns towards the courtyard.
 B(g,-9.063,y-.033,3.543,8.245,1.138,15.584,0x9d9586,.053)
 B(g,-9.051,y+1.023,3.557,8.362,.149,15.717,zinc,.036)
 flatRoof(g,-9.047,y+1.184,3.546,8.102,15.473,0x918876)
 plenum(g,-9.532,y+.179,11.311,4.924,.622,6)
 const top=y+1.211
 duct(g,[-15.362,-7.835],[-15.369,13.663],y,.909,.626)
 duct(g,[-14.484,-7.561],[-14.455,1.833],y,.738,.536)
 duct(g,[-12.38,-3.003],[-5.349,-3.024],top,.434,.303)
 duct(g,[-11.845,9.186],[-7.317,9.196],top,.617,.449)
 duct(g,[-7.507,9.511],[-7.497,5.674],top,.532,.449)
 extractor(g,-9.633,5.786,top,-Q)
 for(const [x,z,a] of [[-12.126,-6.178,PI],[-8.381,-6.178,PI],[-4.572,14.585,Q],[-7.166,14.612,0],[-10.434,14.568,0]]){
    g.stock.place(g,'lotus-fan',fan,x,y,z,a)
 }
 for(const [x,z,s] of [[-15.322,-7.818,.288],[-15.308,13.524,.332],[-14.474,1.733,.259],[-4.133,9.277,.306],[-4.147,5.683,.283]]){
    chimney(g,x,y+.482,z,1.094,s,alu)
 }
}
function high(g,y){
 const k=y+.074
 // The largest dark rectangular patch on the orthophoto is north of
 // centre. Its narrow reflective ribs are drawn without labelling a use.
 B(g,2.855,y-.027,-11.672,8.707,1.332,6.729,0xb6ab94,.047)
 B(g,2.86,y+1.224,-11.675,8.857,.161,6.951,zinc,.031)
 flatRoof(g,2.866,y+1.401,-11.662,8.759,6.783,0x7b7970)
 plenum(g,3.157,y+.36,-8.298,5.973,.746,6)
 B(g,3.634,y+1.407,-12.6,5.193,.278,3.826,alu,.042,IRON)
 g.flat(3.633,y+1.69,-12.598,5.081,3.723,0x51595a,0,DARK)
 far(g,()=>row(3,1.692,t=>g.flat(t+3.631,y+1.704,-12.598,.074,3.747,zinc,0,IRON)))
 middle(g,()=>{
    row(5,.632,t=>g.flat(3.628,y+1.711,t-12.598,5.117,.033,steel,0,IRON))
    for(const x of [7.792,16.464])box(g,x,y+.027,-4.495,.134,.121,19.714,zinc,IRON)
    row(3,4.711,z=>g.flat(11.373,y+.019,z-5.024,10.028,.102,zinc,0,IRON))
 })
 duct(g,[-.642,-7.846],[-.629,6.163],k,.897,.691)
 duct(g,[-.849,5.822],[3.336,5.79],k,.736,.623)
 duct(g,[2.296,-7.414],[2.306,-.39],k,.669,.464)
 extractor(g,4.61,-5.045,y+.055,Q)
 for(const [x,z] of [[4.589,-.221],[4.607,2.633],[.987,-1.114]]){
    g.stock.place(g,'lotus-fan',fan,x,y+.021,z,PI)
 }
 lantern(g,10.642,7.122,y+.038)
}
export function heVents(g,{X,Z,rear,L,FZ,door,eave,deck,low}){
 roof(g,L,X,-Z,FZ,eave,0x8b897c)
 roof(g,-X,L,rear,Z,deck,0x827b70)
 roof(g,L,door,FZ,Z,low,0x929084)
 kitchen(g,deck)
 high(g,eave)
 // Lower return above the moon door. The sill follows the flat part
 // of the stone crown so that the letters are visible from the avenue.
 B(g,door-.032,low-.217,(Z+FZ)*.5,.277,.411,Z-FZ,0xaba396,.034)
 g.frame(door-.41,(Z+FZ)*.5,-Q,()=>box(g,0,low+.138,.04,Z-FZ-.339,.123,.347,alu,IRON))
 duct(g,[-1.633,13.06],[5.977,13.076],low,.584,.416)
 for(const x of [-.82,1.565])g.stock.place(g,'lotus-fan',fan,x,low+.024,14.735,0,.963)
 middle(g,()=>row(5,1.217,t=>g.flat(9.981+t,low+.018,13.581,.058,4.934,zinc,0,IRON)))
}
