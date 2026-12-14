// Hua–Gong–Dian: the openings in paired loggias are cut through the
// grid. Projecting blue sheets and pivoted metal shutters alternate.
import {
 Q,BOTH,row,M,L,middle,k,skin,post,bead,slab,box,top,tint,alum,steel,brass,socle,
 bays,door,downlight,steps,rails,title,ribbon,entrance,ramp
} from './techKit.js'

export const stone=0xdfc9af,cap=0xe8d7bd,grey=0xada393,casework=0x474b52,
   glass=0x52768c,plate=0x7194a2,grille=0x799595,joint=0xb09984,concrete=0xc6b299,
   grade=.426,lower=9.563,rise=4.104,H=lower+rise*9+.633
const postW=.765,band=.714,clear=rise-band

function light(g,i){
 const open=i===3,X=[-1.147,-.386,.386,1.147][i],x=open?-.394:X
 const blue=open?0x658491:0x6b8ba2
 // Light passing through a blue fin reads with an opaque pale rim.
 skin(g,X,0,.299,.717,clear-.04,blue,k.dark)
 middle(g,()=>{
   const d=.307
   top(g,X,clear-.03,d*.5,.74,d+.011,0x9cb0af,k.metal)
   for(const s of BOTH)post(g,X+.354*s,.002,.139,.059,clear-.04,d+.027,0x778a90,k.metal)
   skin(g,X,.706,.328,.716,.097,0x55737a,k.metal)
   row(3,.796,u=>skin(g,u,.018,.044,.066,clear,casework,k.metal))
   skin(g,0,2.736,.053,3.196,.067,casework,k.metal)
 })
 M(g,()=>{
   bead(g,0,.659,.066,3.191,.089,.115,casework,k.metal)
   skin(g,0,.044,.042,3.173,.558,0x92a3a5,k.metal)
   if(!open)return
   const Z=.435,a=[x-.361,.781,Z],b=[x+.362,.781,Z],A=[x-.361,2.675,.062],B=[x+.362,2.675,.062]
   skin(g,x,.729,.068,.744,2.024,0x35404b,k.metal)
   g.quad(a,b,B,A,0x59758a,k.dark)
   for(const [P,T] of [[a,b],[a,A],[b,B]])g.beam(P,T,.041,casework,4,k.metal)
 })
 L(g,()=>{
    row(13,.226,u=>skin(g,u,.055,.071,.037,.512,0x576775,k.metal))
    for(const y of [1.374,2.37])skin(g,X,y,.328,.721,.025,0x8dabb4,k.metal)
 })
}
function screen(g){
 const h=clear-.091
 skin(g,0,.025,0,.774,h,grille,k.metal)
 middle(g,()=>{
   for(const s of BOTH)post(g,s*.397,.022,0,.052,h,.137,0x9ca9a6,k.metal)
   row(8,h/8,y=>skin(g,0,h*.5+y,.012,.788,.039,0x4c6566,k.metal))
 })
 M(g,()=>{
   row(7,.104,x=>skin(g,x,.037,.039,.034,h-.037,0xa1b8b5,k.metal))
   row(12,h/12,y=>skin(g,0,h*.5+y,.05,.796,.027,0xabc3be,k.metal))
 })
}

function retreat(ctx,g,x,y,w,p,mode){
 const depth=1.837
 g.frame(x,0,0,()=>{
   g.facade(0,y,-depth,w,clear,1,6,casework,0,{kind:'wall',style:'curtain',glass,trim:casework,ww:.978,wh:.934})
   // Soffit, unbroken slab, and one pair of open anodised panels.
   top(g,0,y+.013,-depth/2,w+.018,depth+.047,grey,k.stone)
   top(g,0,y+clear-.021,-depth/2,w+.016,depth+.056,0xac9884,k.stone)
   const d=mode===1?.156:.294
   for(const s of BOTH)ctx.stock.put('chem-fin',screen,g,s*(w*.5-.948),y+.021,-.414,-s*d)
   if(w>4.571)skin(g,0,y,-depth+.042,p-.846,clear,0xb49982,k.wall)
   for(const s of BOTH){
      const X=s*(w*.5-.003)
      g.quad([X,y,0],[X,y,-depth],[X,y+clear,-depth],[X,y+clear,0],concrete,k.stone)
   }
   bead(g,0,y+.923,-.174,w,.068,.088,casework,k.metal)
   M(g,()=>{
      row(2,.318,v=>skin(g,0,y+.439+v,-.201,w,.041,steel,k.metal))
      row(w>5?6:3,1.178,u=>post(g,u,y+.018,-.173,.054,.903,.059,steel,k.metal))
      if(w>4.571){
         skin(g,0,y+1.448,-depth+.052,p-.874,.027,0x938573)
         skin(g,0,y+2.693,-depth+.052,p-.874,.028,0x938573)
      }
   })
 })
}
function stoneBeam(g,y,w,n,p,h=band){
 bead(g,0,y,-.329,w,h,.684,stone,k.wall)
 M(g,()=>{
    skin(g,0,y+h-.043,.027,w,.029,tint(stone,.833))
    row(n,p,x=>skin(g,x,y+.011,.024,.03,h-.042,joint))
 })
 L(g,()=>row(n-1,p,x=>skin(g,x,y,.043,.027,h,joint)))
}
function pilaster(g,x,y,h,d=.692,c=stone){
 post(g,x,y,-d/2,postW,h,d,c,k.stone)
 M(g,()=>row(Math.max(1,Math.round(h/1.096)-1),h/Math.max(2,Math.round(h/1.096)),v=>{
   skin(g,x,y+h*.5+v,.019,postW,.025,joint,k.stone)
 }))
}
// The nine storeys are built as independent rows. The middle pier of a
// balcony really is absent, even in the coarse model.
function upper(ctx,g,w,n,p,loggias,lastOpen=true){
 const step=p-postW
 for(let j=0;j<9;j++){
   const y=lower+j*rise,open=loggias[j]||[],all=lastOpen&&j===8
   const blank=new Set()
   for(const i of open){
      const x=(i+1-n*.5)*p
      retreat(ctx,g,x,y,2*p-postW,p,j%2)
      blank.add(i)
      blank.add(i+1)
   }
   row(n,p,(x,i)=>{
      if(blank.has(i))return
      if(all){
         retreat(ctx,g,x,y,step,p,0)
         return
      }
      g.facade(x,y-.021,-.579,step+.044,clear+.048,1,1,casework,0,{
         kind:'wall',style:'ribbon',glass,trim:casework,ww:.978,wh:.958
      })
      const which=(i+j*3)%13
      const m=which===10?3:(i+Math.floor(j*.89))%3===1?1:which%2===0?0:2
      ctx.stock.put('chem-window-'+m,g=>light(g,m),g,x,y+.014,-.571)
   })
   row(n+1,p,(x,i)=>{
      if(open.includes(i-1))return
      const c=(i+j*3)%7===0?0xd9c2a7:stone
      pilaster(g,x,y-.023,clear+.047,.651,c)
   })
   stoneBeam(g,y+clear,w,n,p,band+(j===8?.634:0))
 }
}
function lobby(ctx,g,p,id){
 const x=-p*.5,d=1.912,w=3*p-postW,H=8.351,h=4.753,steel=0x494e50
 const ying=id===663,label=id===662?'刘卿楼':ying?'英士楼':'伟清楼',z=-d+.066
 for(const s of BOTH){
   const X=s*w*.5
   g.quad([X,grade,-d],[X,grade,0],[X,H,0],[X,H,-d],concrete,k.stone)
 }
 top(g,0,H,-d*.5,w,d,0xac957f)
 ribbon(g,0,grade,-d,w,H-grade,9,{rows:2,division:.682,opening:0,glass:0x466578,casework})
 pilaster(g,x,grade,H-grade,d,stone)
 steps(g,0,-d-.01,w+.271,grade,2,.431,d+.288,.146,grey)
 door(g,1.181,grade+.011,z,4.822,3.019,{n:4,trim:steel,sash:0,glass:0x395566})
 for(const u of [-4.268,-.283,2.398,4.127])downlight(ctx,g,u,h-.142,.608,.351,.118)
 // A glass tray suspended from tension rods in the tall stone header.
 const length=w+.241,span=4.062,center=.847
 box(g,0,h-.076,center,length,.097,span,0x83a7a6,k.dark)
 for(const s of BOTH){
   bead(g,0,h-.174,center+s*(span/2-.056),length+.132,.231,.119,steel,k.metal)
   const X=p*.849*s
   slab(g,X,H+.254,.117,.456,.63,.176,steel,k.metal)
   g.beam([X,H+.571,.251],[X,h+.151,center+span*.392],.082,steel,7,k.metal)
   M(g,()=>{
      g.beam([X,H+.298,.363],[X,H+.569,.25],.119,alum,6,k.metal)
      g.beam([X,h+.623,center+span*.322],[X,h+.098,center+span*.401],.102,alum,6,k.metal)
   })
 }
 row(9,length/8,u=>bead(g,u,h-.021,center,.119,.151,span+.079,steel,k.metal))
 M(g,()=>{
   row(3,.998,v=>bead(g,0,h+.032,center+v,length,.081,.084,alum,k.metal))
   for(const s of BOTH){
      bead(g,s*.478*length,h-.101,center,.089,.192,span,casework,k.metal)
      skin(g,s*w*.481,h+.171,-d+.121,.099,H-h-.257,alum,k.metal)
   }
 })
 stoneBeam(g,H,w+.033,3,p,lower-H)
 if(!ying)title(g,label,0,H+.617,.167,3.424,1.021,0xd6d6c8,false,0x3f4345)
 else{
   title(g,label,-2*p,5.022,.157,3.015,1.115,0xf0c366,false,0x705233)
   M(g,()=>skin(g,-2*p+1.413,4.632,.239,.212,.239,0x803c38,k.wall))
 }
 slab(g,x,1.846,.066,.588,1.384,.071,0x383537,k.metal)
 title(g,id===662?'工程物理系':ying?'化学工程系':'伟清楼',x,2.525,.131,.298,1.279,brass,true)
 if(id===664){
    g.frame(5.743,2.273,-Q,()=>{
      ramp(g,0,0,1.928,6.046,grade,.153,grey)
      slab(g,.621,.104,-1.065,3.224,grade-.106,2.132,grey)
      M(g,()=>{
         top(g,0,grade+.041,-.989,1.846,1.937,0xb7aea2)
         skin(g,.628,.225,.014,3.139,.081,0x8d8075)
      })
    })
    rails(g,3.618,grade,3.264,5.741,grade,3.264,2,steel,.917,.032,2)
    rails(g,3.613,grade,1.292,3.613,grade,3.262,2,steel,.917,.032,2)
 }
}
function lowerField(ctx,g,w,n,p,start,id){
 const H=4.413,high=5.652
 row(n,p,(x,i)=>{
   if(i>=start&&i<start+3)return
   const y=grade,d=i%5===0?.797:.568
   const width=p-postW+.015
   ribbon(g,x,y,-d,width,H-y,3,{casework,glass,opening:.036,division:.744})
   ribbon(g,x,high,-d,width,lower-high,3,{casework,glass,opening:.095,division:.77})
   bead(g,x,H,-d*.5,width,high-H,d+.026,stone,k.stone)
   if(i%3===1){
     ctx.stock.put('chem-fin',screen,g,x-(i%2?.827:-.826),y+.086,-.249,.043,1.114)
   }
   M(g,()=>{
     skin(g,x,high-.109,.042,width,.027,joint)
     skin(g,x,y+.119,-d+.142,width,.491,0x84989f,k.metal)
     skin(g,x,y+.62,-d+.15,width,.077,casework,k.metal)
     skin(g,x,lower-.411,-d+.164,width,.412,casework,k.metal)
   })
 })
 row(n+1,p,(x,i)=>{
   if(i>start&&i<start+3)return
   pilaster(g,x,.017,lower-.01,.838)
 })
 for(const [j,m] of [[0,start],[start+3,n-start-3]]){
    const x=(j+m*.5-n/2)*p
    socle(g,m*p+.088,.439,grey,x,.003,.018)
 }
 g.frame((start+1.5-n/2)*p,0,0,()=>lobby(ctx,g,p,id))
}
export function frontGrid(ctx,g,w,n,start,id){
 const p=(w-postW)/n
 lowerField(ctx,g,w,n,p,start,id)
 const layouts={
   662:{1:[3],3:[8],4:[1],6:[6],7:[9]},
   663:{1:[2],2:[4],4:[7],5:[4],6:[0],7:[5]},
   664:{0:[4],2:[0],6:[6],7:[1]}
 }
 upper(ctx,g,w,n,p,layouts[id])
}
export function rearGrid(ctx,g,w,n,id){
 const p=(w-postW)/n
 bays(g,w,0,lower,2,n,{c:stone,glass,metal:casework,base:.427,ww:.823,wh:.789,depth:.537,seam:0,horizontal:true})
 upper(ctx,g,w,n,p,id===662?{0:[10],2:[3],4:[6],5:[1],7:[10]}:{1:[2],4:[5],6:[1]},false)
 if(id===662)entrance(ctx,g,6.163,.048,5.114,3.116,{risers:2,depth:1.354,doorCount:3})
}
export function sideBands(g,w,n,style=0,h=H){
 const x=style===1?w*.252:-w*.252,solid=style===2?2.282:1.22
 const width=w-2*solid,start=style===1?2.394:.186
 const stories=(h-.659-start)/n
 for(const s of BOTH)post(g,s*(w-solid)*.5,0,-.451,solid,h,.924,stone,k.wall)
 bays(g,width,start,h-start-.02,n,Math.round(width/1.813),{
   c:stone,glass:0x536e79,metal:casework,ww:.962,wh:.724,seam:0,depth:.316,style:'ribbon',base:0
 })
 if(start>.2)skin(g,0,0,-.132,width,start+.051,concrete)
 row(n,stories,(u,i)=>{
   const y=u+start+(h-start-.659)*.5,hh=stories*.671
   middle(g,()=>row(3,hh/4,v=>skin(g,0,y+v,-.191,width,.073,0x7b8785,k.metal)))
   if(i%3===0&&style===1){
      const X=-x*.78
      skin(g,X,y-hh*.26,-.116,2.381,hh*.433,0x40494b,k.metal)
      M(g,()=>g.quad([X-1.181,y-.663,.311],[X+1.181,y-.663,.311],[X+1.181,y+.51,-.113],[X-1.181,y+.51,-.113],0x6b848b,k.dark))
   }
 })
 if(style!==1){
    const w0=style===2?3.371:2.634
    post(g,x,.016,-.099,w0,h-.009,.486,concrete,k.wall)
    M(g,()=>{
      row(n*3,(h-1.067)/(n*3),u=>skin(g,x,h/2+u,.168,w0,.031,joint))
      skin(g,x+.249,.091,.173,.029,h-.174,joint)
    })
 }
 bead(g,0,h-.357,.023,w+.032,.357,.182,cap)
 socle(g,w,.498,grey)
}
