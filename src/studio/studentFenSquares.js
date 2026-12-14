// Four distinct paved forecourts. The west entrance stands between two
// curving planters. The southern steps land on the existing east-west walk.
import {patch,buildings,row,duo,PI,Q,cos,sin,round,segment,skin,slab,top,post,lip,steps,M,W,L,bridge,
  paving,path,wood,tin,stone,mark} from './studentKit.js'
import {bounds,guard} from './studentPublic.js'
import {plate,bankAndSquare} from './studentFenSlope.js'
import {south} from './studentFenSouth.js'
const sand=0xbfae96,ash=0xaea08a,grey=0x998e7f,white=0xcbbfa9
function stripes(g,x,z,w,m,n=2,c=grey){
 W(g,()=>row(m,n,u=>top(g,x,.091,z+u,w,.136,c,mark)))
}
function posts(g){
 W(g,()=>{
    g.cyl(0,.035,0,.131,.104,.911,0x444447,8,tin)
    g.cyl(0,.039,0,.178,.152,.089,0x69685e,8,tin)
    for(const y of [.354,.661])g.cyl(0,y,0,.133,.127,.106,0xe0b343,8,tin)
 })
}
function band(g,w,h,i){
 slab(g,0,.042,-.201,w+.032,h-.042,.441,0xb09874,stone)
 slab(g,0,h-.026,-.206,w+.071,.122,.553,0xd4bea2)
 M(g,()=>{
    const n=round(w/.561)
    row(n,w/n,(x,j)=>{
       for(let k=.122,k1=0;k<h-.122;k+=.218,k1++){
          if(k1%2&&j===n-1)continue
          const dx=k1%2?w/(2*n):0,c=(j+2*k1+i)%4
          lip(g,x+dx,k,.046+c*.013,w/n-.052,.187,.091,[0x927757,0xc8ac8a,0xad9270,0xbda581][c])
       }
    })
 })
}
function planters(ctx,g){
 const A=ctx.yard,arc=[[-21.558,18.507],[-26.143,18.472],[-29.738,17.411],
  [-32.042,15.707],[-33.844,14.828],[-36.317,14.366],[-39.391,14.332]]
 const arc2=[[-21.492,26.414],[-26.268,26.411],[-28.642,26.663],[-31.043,27.755],
   [-33.092,29.632],[-34.771,30.427],[-37.229,30.495],[-40.983,30.121]]
 plate(ctx,g,[...arc,[-41.288,19.132],[-44.449,24.145],[-44.197,30.361],...[...arc2].reverse()],0xb89e7a,.074)
 const q=arc.concat([[-39.392,11.015],[-21.578,10.984]])
 const r=arc2.concat([[-41.008,35.127],[-25.987,35.252],[-25.671,30.856],[-21.532,30.853]])
 for(const [i,wall] of [arc,arc2].entries()){
    const h=i?.884:.816,loop=i?r:q
    g.cap([loop],h-.059,0x808b40,11)
    for(const [j,pt] of loop.entries()){
       const u=loop[(j+1)%loop.length],a=i?pt:u,b=i?u:pt
       segment(g,a,b,w=>band(g,w,h,j))
    }
 }
 A.bank(g,-28.101,12.836,10.184,1,1,1.027,.745)
 A.bank(g,-32.724,32.685,12.382,-1,3,1.169,.827)
 for(const [x,z,h,k,y] of [[-25.076,12.531,5.937,'apple',.717],[-34.315,11.944,10.834,'plane',.717],
    [-26.624,29.136,7.262,'apple',.768],[-37.71,32.763,12.954,'scholar',.768]]){
    A.tree(g,x,z,h,k);ctx.trees.at(-1).y=y
 }
 for(const [x,z,y,n] of [[-25.228,15.577,.765,0],[-30.073,14.885,.768,1],
    [-34.21,12.325,.765,2],[-26.442,28.415,.825,3],[-30.557,30.53,.816,3],[-37.211,32.742,.812,0]]){
    A.cluster(g,['hosta','sedge','ground','fern'],x,z,4.627,2.412,15,1.214,y)
    A.cluster(g,['box','privet','spiraea'],x+.74,z-.044,1.812,1.141,4,.94,y)
    A.cluster(g,n%2?['white','salvia']:['blue','apricot'],x-1.024,z+.029,1.548,1.034,8,.974,y+.02)
 }
 // Short facing stone seats, the wood path deliberately widens at both ends.
 for(const [x,z,y] of [[-24.772,18.413,.872],[-24.379,26.418,.945]]){
    slab(g,x,y,z,3.226,.109,.515,0x994a35,wood)
    L(g,()=>row(3,.118,u=>top(g,x,y+.116,z+u,3.224,.021,0x5f3725,wood)))
 }
 top(g,-31.513,.084,22.348,18.92,6.937,0x997666,wood)
 M(g,()=>row(69,.261,u=>top(g,-31.513+u,.098,22.347,.015,6.911,0x644434,wood)))
 for(const t of duo){
    g.frame(-37.191,22.447+t*3.245,0,()=>{
       row(3,1.738,u=>post(g,u,.067,0,.073,.723,.075,0x555853,tin))
       slab(g,0,.796,0,3.517,.091,.091,0x727970,tin)
    })
 }
 A.lamp(g,-38.464,16.333,.65)
 // Slim directory beside the southern seat in the dining-centre photo.
 g.frame(-29.271,26.481,Q+.185,()=>{
    slab(g,0,.076,0,.565,1.968,.195,0xcdc6b9,tin)
    W(g,()=>skin(g,0,1.265,.107,.554,.754,0x803361,tin))
    L(g,()=>{
       skin(g,0,1.819,.116,.221,.071,0xc8ac8b,tin)
       for(const t of duo)skin(g,t*.192,1.576,.117,.072,.085,0xe5dbc5,tin)
       for(let j=0;j<4;j++)skin(g,-.039,.687+j*.137,.111,j===0?.256:.336,.042,0x8b766f,tin)
       slab(g,0,.065,.026,.622,.136,.416,0x6b5c55,stone)
    })
 })
}
function west(ctx,g){
 const A=ctx.yard
 A.clear(g,-34.58,9.469,26.144,63.407,true,true)
 const pits=[-15.374,-8.286,-1.224,5.854].map(z=>[[-36.736,z-1.399],[-33.663,z-1.399],[-33.663,z+1.399],[-36.736,z+1.399]])
 plate(ctx,g,[[-41.078,-21.488],[-21.411,-21.482],[-21.396,10.988],[-39.408,11.056],
    [-39.345,15.292],[-41.101,16.977]],0xb4a993,.07,paving,pits)
 A.lane(g,[-40.853,-30.693],[-40.759,19.098],3.417,0xb6b09d,.075,path)
 A.lane(g,[-40.986,19.032],[-44.127,24.156],3.394,0xb6b09d,.076,path)
 A.lane(g,[-44.072,24.011],[-43.759,47.988],3.013,0xb6b09d,.072,path)
 for(let i=0;i<pits.length;i++){
    const z=pits[i][0][1]+1.399
    g.frame(-35.205,z,0,()=>{
       top(g,0,.092,0,3.071,2.801,0x775d47,stone)
       for(const s of duo){
          A.curb(g,0,s*1.414,3.294,.188,.199,0xc0aa8d)
          A.curb(g,s*1.547,0,.186,2.775,.196,0xb6a188)
       }
       A.tree(g,.137*cos(i*1.241),.177*sin(i*1.52),[14.817,10.226,13.252,17.495][i],i===1?'ginkgo':'plane')
       A.cluster(g,['fern','sedge','salvia'],-.165,.206,2.456,1.946,7,.817,.113)
    })
 }
 stripes(g,-27.372,-5.426,11.747,7,4.081,0x978976)
 A.bikes(g,-31.247,-10.988,15,Q)
 A.bikes(g,-30.884,4.614,10,-Q)
 guard(ctx,g,-32.805,-10.348,Q,5)
 guard(ctx,g,-32.387,4.958,Q,3)
 A.lamp(g,-38.431,-12.553)
 A.lamp(g,-37.516,9.018)
 A.bin(g,-34.948,8.547)
 A.seat(g,-32.903,-.541,-Q)
 A.seat(g,-37.425,3.147,Q)
 for(let i=0;i<6;i++)ctx.modules.repeat('fen-bollard',posts,g,-38.714,-.008,-31.942+1.607*i)
 planters(ctx,g)
 A.pad(g,-23.634,37.86,4.432,13.926,0xb6a18a,.077,path)
 A.stand(g,[[-41.537,38.541,11.515,'plane'],[-33.175,39.28,13.367,'ginkgo'],
   [-28.709,39.284,6.799,'apple'],[-38.843,45.181,14.398,'plane']])
 A.drifts(g,[[-38.988,38.244,1.543,3],[-33.246,40.187,1.462,0],[-28.274,41.262,1.274,2]])
 A.strip(g,-34.143,43.029,13.955,1,2,1.177)
}
function front(ctx,g){
 const A=ctx.yard
 A.clear(g,-.974,55.307,55.343,25.02,true,true)
 // Match the campus plaza and retain road 533 as its straight paving band.
 A.pad(g,-4.455,57.328,43.714,16.898,sand,.071,paving)
 A.pad(g,-17.946,46.529,16.026,6.312,ash,.069,paving)
 A.pad(g,3.025,49.651,25.95,4.734,ash,.064,paving)
 A.pad(g,21.617,49.912,9.238,5.163,sand,.062,paving)
 A.lane(g,[-25.855,52.644],[23.443,52.243],2.538,white,.081,path)
 A.lane(g,[-26.032,52.461],[-43.944,48.209],4.342,ash,.073,path)
 A.pad(g,-32.713,51.348,12.823,5.066,0xae9d85,.077,paving)
 steps(g,-1.29,47.171,17.461,south,6,1.761,.337)
 M(g,()=>{
    for(const s of duo){
       const u=-1.296+s*7.796
       post(g,u,south,48.281,.073,.792,.073,0x826e59,tin)
       post(g,u,.235,50.971,.074,.835,.074,0x826e59,tin)
       bridge(g,[u,1.864,48.223],[u,1.077,51.022],.084,.09,0x81684d,tin)
    }
 })
 stripes(g,-4.436,59.163,43.538,4,3.493,0x9f8f78)
 A.bikes(g,-17.436,59.457,14)
 A.bikes(g,-16.117,62.066,10,PI)
 A.bikes(g,9.876,59.736,12)
 A.bikes(g,10.549,62.574,10,PI)
 guard(ctx,g,-17.274,57.964,0,4)
 guard(ctx,g,9.574,58.257,0,4)
 A.lamp(g,-12.406,47.683)
 A.lamp(g,-24.131,56.509)
 A.lamp(g,14.849,55.907)
 A.bin(g,16.401,54.917)
 A.display(g,-15.083,47.051)
 bounds(ctx,g,-1.743,54.476,0,5,2.467)
 A.stand(g,[[-28.881,47.578,12.393,'plane'],[-30.422,57.533,9.687,'apple'],
   [-32.941,62.721,14.607,'ginkgo'],[20.268,57.953,11.838,'plane'],[21.229,66.053,10.771,'scholar']])
 A.drifts(g,[[-29.294,58.127,1.381,2],[-33.491,62.326,1.376,0],[20.447,58.921,1.427,1]])
}
export function squares(ctx){
 const b=buildings[577],g=patch(ctx,'squares-577',b.x,b.z,b.a)
 bankAndSquare(ctx,g)
 west(ctx,g)
 front(ctx,g)
 g.emit()
}
