import {
   B,F,bead,box,face,rect,post,plumbing,level,row,trim,segment,brick,WOOD,IRON,GLASS,PI,Q,BOTH,
   max,min,abs,pick,round,blend,tint,buff,ash,coffee,verge,thicket,beacon,bulletin,litter,pot,
   tree,stand,seat,pad,apron
} from './southernKit.js'
import {cas,sash,skirts,wallLamp,entrance,faces} from './southernBrick.js'
import {stretch,air,felt,lineRack} from './southernLane.js'
import {flue} from './southernPanels.js'

const green=0x39655d,teal=0x376070,red=0x955141,amber=0x9d7550,milk=0xeadabd,
      shadow=0x433f3e,white=0xf2e4c9,grey=0x827664,brass=0xb87c39
// WGS84 points put a laundry at -9.8 m, footwear at 8.8 and a key service
// at 9.3. Approximate glazed fronts for the remaining shops stay unlabelled.
const stalls=[
   [-31.99,-24.174,0x52645e,0x8b5139,'',0],
   [-24.174,-16.382,0x71513e,0xa27647,'',1],
   [-16.382,-5.348,0x3c6270,0x47728a,'洗衣店',2],
   [-5.348,4.117,0x475d55,0x416a52,'',0],
   [4.117,10.082,0x764a3f,0x99483c,'修鞋修包',3],
   [10.082,15.214,0x7b644d,0x926a39,'配钥匙',4],
   [15.214,24.823,0x3c615f,0x426167,'',0],
   [24.823,31.99,0x725c46,0x975840,'',1]
]
function striped(g,x,y,z,W,D,c){
   const h=.484
   g.frame(x,z,0,()=>{
      g.quad([-W/2,y,.0],[W/2,y,.0],[W/2,y-h,D],[-W/2,y-h,D],c,WOOD)
      F(g,0,y-h-.21,D,W,.224,tint(c,.976),WOOD)
      for(const s of BOTH){
         const X=s*(W*.5-.01)
         g.tri([X,y,.0],[X,y-h,D],[X,y-h-.173,.0],tint(c,.866),WOOD)
      }
      level(g,184,()=>{
         const n=max(4,round(W/.793)),p=W/n,t=blend(c,milk,.721)
         row(n,p,u=>{
            g.quad([u-p*.226,y+.012,.0],[u+p*.226,y+.012,.0],[u+p*.226,y-h+.012,D+.021],[u-p*.226,y-h+.012,D+.021],t,WOOD)
            F(g,u,y-h-.214,D+.021,p*.453,.231,t,WOOD)
            level(g,84,()=>{
               g.tri([u-p*.226,y-h-.208,D+.017],[u+p*.226,y-h-.208,D+.017],[u,y-h-.276,D+.065],t,WOOD)
               g.tri([u+p*.226,y-h-.208,D+.017],[u+p*.774,y-h-.208,D+.017],[u+p*.5,y-h-.279,D+.059],c,WOOD)
            })
         })
         for(const s of BOTH)segment(g,[s*(W*.5-.18),y-h-.781,.017],[s*(W*.5-.18),y-h-.19,D-.038],.048,shadow,IRON)
         segment(g,[-W/2,y-h-.163,D-.018],[W/2,y-h-.163,D-.018],.067,0x6c5a46,IRON)
      })
   })
}
function shirt(g,x,y,z,c,k){
   const neck=.091,dy=y+.11
   g.frame(x,z,0,()=>{
      level(g,146,()=>{
         segment(g,[0,dy+.164,0],[-.252,dy,0],.021,coffee)
         segment(g,[0,dy+.164,0],[.252,dy,0],.021,coffee)
         const h=k%2?.911:.749
         const outline=[[-.243,y-h],[.232,y-h],[.221,y-.178],[.376,y-.23],[.433,y-.042],[.19,dy],[neck,dy],[.05,y+.067],[-.068,y+.067],[-neck,dy],[-.23,dy],[-.426,y-.037],[-.345,y-.222],[-.254,y-.173]]
         face(g,outline,[],.017,c,WOOD)
         F(g,-.099,y-h+.038,.026,.051,h*.817,tint(c,.87),WOOD)
         F(g,.021,y-h+.187,.028,.041,h-.168,tint(c,1.175),WOOD)
      })
   })
}
function stock(g,u,W,type){
   const c=type===4?0xb99358:0x936e53
   const goods=[0x93734b,0x7b9482,0xae765b,0xd0b682,0xce936a,0x735451,0xb7955e,0x819995]
   if(type===2){
      level(g,146,()=>{
         segment(g,[u-W*.48,2.41,.037],[u+W*.48,2.41,.037],.036,ash,IRON)
         const n=max(2,round(W/.841))
         row(n,W/n,(x,k)=>shirt(g,u+x,2.154,.031,pick(g.rand,[0x918576,0x83969e,0xe4d9bf,0x8f5850,0x647981]),k))
      })
      return
   }
   if(type===3){
      level(g,105,()=>{
         for(const y of [.979,1.363,1.746]){
            box(g,u,y,.079,W-.093,.06,.221,c,WOOD)
            const n=max(2,round(W/.593))
            row(n,(W-.108)/n,x=>{
               const col=pick(g.rand,[0x6e4438,0x997054,0x45494b,0x96775d])
               bead(g,u+x,y+.093,.178,.402,.124,.217,col,WOOD)
               bead(g,u+x-.062,y+.207,.133,.206,.113,.166,col,WOOD)
               F(g,u+x,y+.059,.182,.409,.039,0xe4d1ae,WOOD)
            })
         }
      })
      return
   }
   if(type===4){
      level(g,105,()=>{
         F(g,u,1.082,.068,W*.864,1.309,0x845942,WOOD)
         row(7,W*.102,(x,j)=>row(3,.394,(v,k)=>{
            const y=v+1.874
            F(g,x+u,y,.076,.124,.113,k===0?ash:brass,IRON)
            F(g,x+u,y-.173,.077,.062,.203,k===0?ash:brass,IRON)
         }))
      })
      return
   }
   level(g,146,()=>{
      const y=.911
      box(g,u,y-.103,.062,W-.177,.105,.153,c,WOOD)
      const n=max(3,round(W/.418))
      row(n,(W-.257)/n,(x,k)=>{
         if(g.rand()>.853)return
         const w=min(.344,(W-.277)/n-.021),h=.219+g.rand()*.311
         F(g,x+u,y,.117,w,h,pick(g.rand,goods),WOOD)
         F(g,x+u,y+.122,.121,w*.81,.071,0xdbcfac,WOOD)
      })
   })
}
function shop(ctx,g,entry,j){
   const [l,r,c,fabric,title,type]=entry,W=r-l,D=1.379,mid=(l+r)*.5
   const right=j%2===1?1:-1
   g.frame(mid,0,0,()=>{
      const doorX=right*(W/2-1.428),width=W-2.917,x=-right*1.059
      F(g,0,.0,-.273,W,4.359,0x66584a,brick)
      F(g,x,.047,-.194,width+.316,.72,0xa89071,brick)
      const panes=max(1,round(width/1.736))
      row(panes,width/panes,u=>{
         const m=width/panes
         F(g,u+x,.641,-.182,m,2.274,pick(g.rand,[0x4c6061,0x647373,0x55656b]),GLASS)
         level(g,146,()=>{
            F(g,u+x,.713,-.161,.064,2.131,tint(c,1.19),IRON)
            F(g,u+x,2.388,.144,m,.074,tint(c,1.233),IRON)
         })
         post(g,u+x-m*.5,.611,.131,.081,2.262,.132,c,IRON)
      })
      stock(g,x,width,type)
      for(const s of BOTH){
         post(g,s*(W*.5-.194),.041,.031,.384,4.148,.689,0xb3997e,brick)
         bead(g,s*(W*.5-.194),.141,.426,.498,.436,.626,0xa38c76)
      }
      trim(g,x,.571,.112,width+.158,2.286,.194,c,.111,IRON)
      bead(g,x,.404,.321,width+.342,.209,.576,0xb8a386)
      post(g,doorX-right*.879,.064,.026,.283,2.841,.48,0xa7896b,brick)
      entrance(g,doorX,.26,1.579,2.591,c,.433,2,true)
      box(g,doorX,.103,.392,1.962,.172,1.074,0xbca78e)
      B(g,0,3.067,.149,W-.279,.977,.483,c,.056,WOOD)
      if(title){
         F(g,0,3.153,.402,W-.483,.784,tint(c,.891),WOOD)
         g.sign(title,.0,3.549,.433,min(W-.908,title.length*.836),.58,0xffe5af)
      }else level(g,184,()=>{
         // Narrow gilt lines on unidentified shop fascias, no invented names.
         for(const s of BOTH)F(g,.0,3.506+s*.379,.401,W-.678,.046,0xd09d66,IRON)
         F(g,0,3.46,.401,W*.658,.167,tint(c,1.192),WOOD)
      })
      if(j!==1&&j!==5&&j!==6)striped(g,x*.611,3.068,.23,W-.584,1.53,fabric)
      else{
         box(g,0,2.914,.761,W-.47,.152,1.883,tint(c,1.107),IRON)
         level(g,146,()=>row(4,W/4,u=>F(g,u,2.963,1.719,W/4-.427,.058,milk,IRON)))
      }
      g.threshold(doorX,.511,1.377,1.378,0,2.617)
      wallLamp(ctx,g,doorX-right*.922,2.464,.223,.376)
      pot(ctx,g,doorX-right*1.378,.883,.128,.797,type===0?'salvia':'box')
      if(j===3||j===7)air(ctx,g,x,.667,.317,.912)
      if(j===4){
         // A stool and wooden boot blocks to one side of the shoe shop.
         level(g,146,()=>{
            const x=-1.744
            box(g,x,.447,1.479,.736,.091,.468,0x9a7248,WOOD)
            for(const s of BOTH)post(g,x+s*.219,.141,1.473,.113,.326,.381,0x765639,WOOD)
            box(g,x+.214,.146,2.291,.617,.187,.316,0x6c5340,WOOD)
            box(g,x+.114,.326,2.263,.197,.126,.297,0x574638,IRON)
         })
      }
      if(j===2)lineRack(ctx,g,2.483,1.373,.033,.147)
   })
}
function market(ctx,g,b){
   const W=b.w,D=b.d,Fz=D/2,H=4.362,c=0xa88e76
   g.frame(0,Fz,0,()=>{
      for(const [j,t] of stalls.entries())shop(ctx,g,t,j)
      bead(g,0,4.074,.418,W+.353,.329,.621,0xd4c4ac)
   })
   for(const s of BOTH)g.frame(s*W*.5,0,-s*Q,()=>{
      const bays=[]
      row(4,D/4,u=>bays.push(cas(u,1.468,1.546,1.671,1,seal)))
      sash(g,D,0,H,c,bays,{depth:.197,fleck:.053})
      skirts(g,D,.571,0x8d7869,true)
      if(s<0){
         B(g,-.39,3.145,.139,7.812,.991,.237,0x82543d,.059,WOOD)
         g.sign('西区便民服务站',-.39,3.665,.273,6.448,.636,0xffe3a7)
         plumbing(g,D*.5-.285,.137,.164,4.283)
      }else ctx.ivy.cover(g,D,.586,H-.161,bays,{amount:.692,depth:.155,grade:.78})
   })
   g.frame(0,-Fz,PI,()=>{
      const bays=[]
      row(18,W/18,(u,j)=>bays.push(cas(u,1.521,j%2===1?1.629:1.325,1.452,1,0x6e6556)))
      sash(g,W,0,H,0xa48973,bays,{open:.177})
      skirts(g,W,.512)
      for(const u of [-25.677,-14.011,-10.884,4.397,26.658])air(ctx,g,u,.687,.031,.927)
   })
   felt(g,0,0,W+.429,D+.397,H,0x928875)
   row(11,W/11,(x,j)=>{
      if(j%4!==1)flue(ctx,g,x,-3.681,H+.081,j%3===1,0,.944)
   })
   ctx.thin(g,.0,.073,W+3.697,D+3.117)
   apron(ctx,g,0,Fz+3.388,W+1.138,6.991,false,.137)
   for(const [x,n] of [[-24.247,4],[-5.687,5],[23.081,3],[29.281,3]])stand(ctx,g,x,Fz+5.114,-.077,n,.164,.159,false)
   for(const [x,z,k,h] of [[-30.115,11.224,'plane',10.428],[-15.688,11.579,'ginkgo',9.248],
      [-.862,11.617,'scholar',9.36],[19.984,11.773,'apple',6.36],[26.314,11.516,'plane',12.331]]){
      tree(ctx,g,x,z,h,k)
      verge(ctx,g,x+.231,z+.141,.013,.912,round(abs(x))%4,false)
   }
   seat(ctx,g,6.254,11.664,PI,.153)
   litter(ctx,g,-17.673,10.43,-Q,.15)
   litter(ctx,g,21.254,11.698,0,.148)
   beacon(ctx,g,-7.491,12.501,.127,.844)
   beacon(ctx,g,14.017,12.494,.125,.844)
   stretch(ctx,g,33.134,9.766,35.217,9.782,2.163,.128)
   stretch(ctx,g,-33.623,-6.873,-33.412,11.695,2.321,.117)
   stretch(ctx,g,33.569,-7.447,33.317,11.665,2.471,.116)
   stretch(ctx,g,-33.342,-7.533,34.484,-7.721,2.579,.112)
   thicket(ctx,g,[[35.431,-3.854,.814],[35.448,.896,1.269],[35.682,7.927,.751]],1)
}
const seal=0x575a56
function pavilion(ctx,g,b){
   const W=b.w,D=b.d,H=3.946,Z=D/2,c=0xb19b7f
   faces(g,W,D,(w,s,end)=>{
      if(!end&&s===1){
         const bays=[]
         row(7,W/7,(u,k)=>{if(k!==3)bays.push(cas(u,.854,2.227,2.196,2,green))})
         sash(g,W,0,H,c,bays,{omit:[rect(0,.217,2.031,2.841)]})
         entrance(g,0,.217,2.031,2.841,green,.551,2,true)
         skirts(g,W,.21)
         box(g,0,3.111,1.27,5.319,.223,2.939,0xd1c3a3)
         for(const p of BOTH){
            post(g,p*2.217,.093,2.379,.212,3.021,.224,green,IRON)
            wallLamp(ctx,g,p*1.257,2.581,.056,.407)
            pot(ctx,g,p*1.812,1.782,.144,.871,p>0?'salvia':'box')
            striped(g,p*6.317,3.166,.101,6.884,1.198,p>0?0x407970:0x73877f)
         }
         g.threshold(0,.181,1.939,1.199,0,2.933)
      }else{
         const bays=[]
         const n=end?3:6
         row(n,w/n,(u,k)=>bays.push(cas(u,1.131,1.846,1.826,2,0x756453)))
         sash(g,w,0,H,c,bays,{open:.117})
         skirts(g,w,.529)
         if(!end)air(ctx,g,-3.611,1.678,.024,.825)
      }
   })
   felt(g,0,0,W+.516,D+.617,H,0x99917e)
   flue(ctx,g,-7.658,-4.29,H+.1,true)
   flue(ctx,g,4.387,-3.233,H+.069,false)
   apron(ctx,g,0,Z+2.976,W+1.337,6.327,true,.132)
   ctx.thin(g,0,0,W+4.382,D+3.294)
   stand(ctx,g,6.154,Z+3.331,.093,5,.146,.142)
   verge(ctx,g,-7.428,Z+1.323,-.113,1.221,4,true)
   tree(ctx,g,10.474,10.529,10.186,'ginkgo')
   tree(ctx,g,-9.677,10.282,11.327,'plane')
   seat(ctx,g,-5.298,10.247,.24,.142)
   bulletin(ctx,g,-8.343,10.863,.097,.142)
}
function services(ctx,g,b){
   const deep=b.i===216,w=b.d,d=b.w,Z=d/2,H=deep?3.733:4.106,c=deep?0x9f8c79:0xb3987f
   ctx.thin(g,0,.0,b.w+1.093,b.d+2.473)
   g.frame(0,0,-Q,()=>{
      faces(g,w,d,(W,s,end)=>{
         if(!end&&s===1){
            const n=deep?6:3
            row(n,W/n,(u,j)=>g.frame(u,0,0,()=>{
               const bays=[]
               for(const t of BOTH)bays.push(cas(t*2.209,1.029,1.703,1.747,2,j%3===2?green:0x726253))
               sash(g,W/n,0,H,c,bays,{depth:.146,omit:[rect(0,.189,1.548,2.494)]})
               entrance(g,0,.189,1.548,2.494,j%2?green:coffee,.347,2,j%2!==1)
               skirts(g,W/n,.177)
               box(g,0,2.849,.487,2.566,.182,1.238,buff)
               if(j%3===1)wallLamp(ctx,g,.907,2.376,.031,.287)
               if(j%2)air(ctx,g,-1.654,.304,.0,.816)
               if(j===0||j===3)g.threshold(0,.261,1.426,.717,0,2.659)
            }))
         }else{
            const bays=[],n=round(W/3.892)
            row(n,W/n,u=>bays.push(cas(u,1.478,1.541,1.24,1,seal)))
            sash(g,W,0,H,c,bays)
            skirts(g,W,.422)
         }
      })
      if(deep){
         row(4,w*.25,(u,j)=>felt(g,u,0,w*.25-.043,d+.163,H+.047+.073*(j%2),j%2?0x8e9187:0x8c8274))
      }else felt(g,0,0,w+.321,d+.241,H,0x8c8678)
      row(4,w*.25,(x,i)=>flue(ctx,g,x,-3.113,H+.143,i%3===1))
      pad(ctx,g,.0,Z+(deep?.481:.947),w+.097,deep?1.174:2.217,0xaf9f87,.133)
      if(!deep){
         stretch(ctx,g,-10.014,Z+.834,12.064,Z+.926,1.664,.114)
         stretch(ctx,g,-12.327,Z+.981,-12.308,-8.172,2.229,.111)
         tree(ctx,g,-14.714,-5.458,9.351,'scholar')
         verge(ctx,g,-12.292,-6.422,PI,1.171,2)
      }
   })
}
export const marketHeights={172:5.43,173:5.09,216:4.92,217:5.29}
export function westStalls(ctx){
   ctx.draw(172,market)
   ctx.draw(173,pavilion)
   ctx.draw(216,services)
   ctx.draw(217,services)
}
