import {
   B,F,box,bead,post,segment,level,row,trim,wall,rect,reveal,brick,WOOD,IRON,STONE,GLASS,DARK,PI,
   Q,BOTH,max,abs,round,pick,vary,tint,tree,seat,pad,verge,thicket,edgeFlowers,stand,pot,lamp
} from './southernKit.js'
import {entrance,skirts,landing,faces,wallLamp,sash,cas} from './southernBrick.js'
import {stretch,air,felt} from './southernLane.js'
import {flue} from './southernPanels.js'

// Expert Apartments II. THAD give a 3.1 m storey, a 5.4 m living bay and
// 3.9 m for the bedroom. The paired source polygons each stand for two wings.
const paint=10,white=0xe3dfd1,snow=0xeee7d9,stone=0xb6b2a7,ash=0x87827b,
   slate=0x88877e,coal=0x393a38,shutter=0x925e42,teak=0x875338,step=3.1,
   sill=.569,H=step*2+sill+.25,glass=0x506166

function grille(g,w,h){
   const hue=shutter
   F(g,0,0,0,w,h,tint(hue,.938),WOOD)
   level(g,184,()=>{
      const N=round(h/.137),d=h/N
      row(N,d,y=>F(g,0,y+h*.5-d*.437,.026,w-.054,d*.713,tint(hue,1.122),WOOD))
      for(const s of BOTH)F(g,(w*.5-.026)*s,0,.044,.053,h,coal,IRON)
   })
}
function balconyRail(g,x,y,z,w,c=coal){
   level(g,267,()=>{
      F(g,x,y+.883,z,w,.068,c,IRON)
      for(const s of BOTH)F(g,x+s*(w*.5-.043),y,z,.071,.943,c,IRON)
   })
   level(g,146,()=>{
      for(const u of [.19,.377,.571,.762])F(g,x,y+u,z+.024,w,.037,c,IRON)
      row(round(w/1.174),w/round(w/1.174),u=>F(g,x+u,y,z+.023,.038,.881,c,IRON))
      g.flat(x,y+.947,z,w,.078,tint(c,1.351),0,IRON)
   })
}
function curtain(g,x,y,z,w,h){
   const c=pick(g.rand,[0xc5b597,0xadbdab,0xadbbaf,0xa39b8d,0xd0d0be])
   const d=.156+g.rand()*.261,s=g.rand()>.5?-1:1
   const u=x+s*w*(1-d)*.5,v=w*d
   F(g,u,y,z,v,h,c,WOOD)
   level(g,84,()=>row(5,v/5,q=>F(g,u+q,y,z+.007,v*.061,h,tint(c,.906),WOOD)))
}
function opening(g,x,y,w,h,louvre=0,balcony=false,depth=.194){
   const W=w+.102+abs(louvre),t=.092
   F(g,x,y,-depth-.016,W,h,0x394244,DARK)
   const u=x-(louvre*.5)
   const n=max(1,round(w/1.113))
   row(n,w/n,(p,i)=>{
      const z=u+p,d=w/n-.023
      F(g,z,y+.033,-depth,d,h-.081,vary(g,glass,.117),g.rand()>.522?GLASS:DARK)
      if(g.rand()>.306)level(g,146,()=>curtain(g,z,y+.058,-depth+.026,d-.074,h-.13))
      if(i!==0)F(g,z-w/n*.5,y,-depth+.078,.064,h,coal,IRON)
   })
   if(louvre){
      const s=Math.sign(louvre)
      g.frame(x+s*(w*.5+.027),-depth+.121,0,()=>grille(g,abs(louvre),h))
   }
   level(g,267,()=>{
      F(g,x,y+h-t,-depth+.087,W,t,coal,IRON)
      F(g,x,y,-depth+.087,W,t,coal,IRON)
      for(const s of BOTH)F(g,x+s*(W-t)*.5,y,-depth+.087,t,h,coal,IRON)
      bead(g,x,y-.063,.046,W+.097,.092,depth+.128,stone)
   })
   if(balcony)balconyRail(g,x,y-.009,.109,W+.034)
   return rect(x,y,W,h)
}
function frontBay(g,w,style,two){
   const c=style===1?slate:white
   const raise=style===1?.274:style===2?-.177:0
   const upper=H+raise
   const holes=[]
   for(const j of [0,1]){
      const y=sill+j*step+.194
      if(style===1){
         const W=w-.958,Z=1.147
         holes.push(rect(.0,y,W,2.287))
         g.frame(0,-Z,0,()=>{
            F(g,.0,y,-.294,W,2.298,0x6b655a,STONE)
            opening(g,-.082,y+.033,W*.64,2.241,.0,false)
         })
         reveal(g,rect(0,y,W,2.287),0,Z+.281,tint(c,.889),brick)
         balconyRail(g,0,y+.018,.038,W+.019)
      }else{
         const side=j===1&&two?1:-1
         const wide=style===0
         const h=wide?2.104:2.217
         const shutter=wide?.862*side:.716*side
         const span=w-(wide?1.173:.964)
         const hole=opening(g,0,y,span-abs(shutter),h,shutter,true)
         holes.push(hole)
         reveal(g,hole,0,.218,stone,paint)
         if(wide&&j===1&&w>4.76)level(g,105,()=>F(g,w*.223,y,-.047,.127,h,teak,WOOD))
      }
   }
   wall(g,w,.01,upper-.01,c,[],holes,{kind:style===1?brick:paint,relief:.026})
   F(g,0,.037,.031,w,.544,style===1?slate:stone,STONE)
   F(g,0,upper-.108,.079,w+.106,.157,style===1?0xaea191:snow,STONE)
   return upper
}
function customEnd(g,D,front,side,main){
   const windows=[]
   const n=main?3:2
   for(const j of [0,1])row(n,(D-2.364)/n,(u,k)=>{
      if(k===0&&j===0&&side<0)return
      const light=side===1&&k===1
      const hole=opening(g,u,sill+j*step+(light?.294:.856),light?1.721:1.272,light?1.957:1.399,
         light?.571:.0,false)
      reveal(g,hole,0,.237,stone,paint)
      windows.push(hole)
   })
   wall(g,D,0,H-.011,main?white:slate,[],windows,{kind:main?paint:brick,relief:.031})
   F(g,0,.019,.022,D,sill-.076,stone,STONE)
   F(g,0,H-.081,.056,D+.128,.137,snow,STONE)
   level(g,146,()=>post(g,-side*(D*.5-.291),.31,.161,.108,H-.411,.111,0xb7ac9d,IRON))
}
function volume(ctx,g,left,right,z0,z1,parts,high=false){
   const w=right-left,d=z1-z0
   g.frame((right+left)*.5,(z1+z0)*.5,0,()=>{
      const unit=w/parts.reduce((sum,[m])=>sum+m,0)
      let start=-w*.5
      box(g,0,.013,0,w+.091,sill-.054,d+.103,0x999790,STONE)
      for(const [m,z,style] of parts){
         const x=start+unit*m*.5,W=unit*m
         g.frame(x,d*.5+z,0,()=>{
            const top=frontBay(g,W,style,x<.033)
            for(const s of BOTH)g.frame(s*(W*.5-.023),-1.188,-s*Q,()=>{
               F(g,0,.0,.0,2.399,top,style===1?slate:0xc4c1b7,style===1?brick:paint)
            })
            g.flat(0,top+.066,-1.276,W+.083,2.686,style===1?ash:0xa9a296,0,9)
         })
         start+=W
      }
      for(const s of BOTH)g.frame(s*w*.5,-.294,-s*Q,()=>customEnd(g,d-.588,z1,s,s===1))
      g.frame(0,-d*.5,PI,()=>{
         const bays=[],n=max(3,round(w/3.441))
         for(const j of [0,1])row(n,w/n,(u,k)=>{
            bays.push(cas(u,.784+j*step,k%2===0?2.133:1.263,2.116,1,coal,{high:.751}))
         })
         sash(g,w,.0,H,0xb6b3a9,bays,{kind:paint,depth:.237,coat:stone,heads:false})
         skirts(g,w,.494,ash)
         if(high)air(ctx,g,-w*.312,.439,.084,.867)
      })
      felt(g,0,-.735,w+.109,d-1.402,H-.157,0x928f86)
      g.flat(0,H-.112,-.813,w-.404,d-2.033,0x9f998c,0,9)
      flue(ctx,g,w*.311,-d*.223,H-.131,false,0,.627)
      flue(ctx,g,-w*.266,-d*.318,H-.119,false,0,.718)
      level(g,146,()=>row(max(2,round(w/1.815)),1.674,u=>g.flat(u,H-.098,-.632,.053,d-2.646,0x756d64,0,IRON)))
   })
}
function gate(ctx,g){
   const W=3.724,D=4.233,Y=7.612,V=3.311
   for(const s of BOTH){
      box(g,s*(W*.5-.169),.037,D*.5,.338,Y-.051,D,white,paint)
      stage(g,s*(W*.5-.174),Y-1.468,D+.031,.294,1.437,snow)
      F(g,s*(W*.5-.174),.02,D+.043,.329,.527,stone,STONE)
      level(g,146,()=>post(g,s*1.344,.541,1.124,.074,2.831,.098,coal,IRON))
   }
   box(g,0,Y-.586,D-.187,W,.587,.496,white,paint)
   level(g,267,()=>{
      row(8,.465,u=>box(g,0,Y-.731,D*.5+u,W-.587,.116,.088,coal,IRON))
      for(const s of BOTH)box(g,s*(W*.5-.383),Y-.774,D*.492,.108,.109,D-.257,coal,IRON)
   })
   box(g,0,V+.011,.68,W,.324,1.518,0xc7c1ac,paint)
   F(g,0,sill,-.299,W-.627,V-sill+.126,0x3f3832,DARK)
   entrance(g,0,sill,2.317,2.721,coal,.492,2,true)
   for(const s of BOTH)F(g,s*1.348,sill,-.049,.493,2.664,0x455856,GLASS)
   g.threshold(.0,.026,2.416,1.761,0,3.314,7)
   box(g,0,.019,D*.51,W-.473,sill-.006,D+.111,0xbeb4a2,STONE)
   g.flat(0,sill+.032,.974,2.438,1.286,0x8b4139,0,WOOD)
   landing(g,0,D+1.683,3.292,sill,4,.108)
   lamp(ctx,g,0,3.059,1.197,.561)
   for(const side of BOTH)level(g,146,()=>{
      box(g,side*.819,V-.089,1.128,.346,.111,.201,0xffe6bd,6)
      F(g,side*.532,1.521,.099,.053,.499,0xc2a25e,IRON)
   })
}
function stage(g,x,y,z,w,h,c){
   F(g,x,y,z,w,h,c,paint)
}
function hall(ctx,g){
   const x=-.691,y=sill
   const west=-2.554,east=7.546,start=1.061,end=5.628
   const deck=4.36,ceiling=4.861
   const left=west+1.534,mid=(start+end)*.5
   box(g,(west+east)*.5,.031,-1.966,east-west,deck,7.029,0xa8a596,paint)
   for(const t of BOTH){
      const x=t>0?(east+start)*.5:(west+start)*.5
      const W=t>0?east-start:start-west
      g.frame(x,t>0?end-1.679:.624,0,()=>{
         if(t>0){
            F(g,0,y,-.072,W,3.319,white,paint)
            const w=W-1.276
            row(5,w*.2,(u,k)=>{
               F(g,u-.293,y+.334,-.036,w*.2,2.598,0x748282,k%2===1?GLASS:DARK)
               level(g,146,()=>row(5,.175,p=>F(g,u-.293+p,y+.343,.008,.142,2.576,k%2?0xaaa99e:0xc3c8b9,WOOD)))
               F(g,u-.293-w*.1,y+.323,.027,.062,2.601,coal,IRON)
            })
            trim(g,-.291,y+.255,.084,w+.08,2.766,.101,coal,.067,IRON)
            F(g,0,.0,.009,W,.847,stone,STONE)
            box(g,W*.5-.417,.007,-.741,.843,6.464,1.564,slate,brick)
            F(g,W*.5-.422,4.309,.139,.656,1.138,0x424544,DARK)
            for(const s of BOTH)g.frame(s*W*.5,-1.073,-s*Q,()=>F(g,0,.0,.0,2.371,deck,white,paint))
         }
      })
   }
   const W=east-west,D=9.528
   box(g,(west+east)*.5,deck-.303,-.731,W,.371,D,white,paint)
   for(const t of BOTH)g.frame((west+east)*.5,t>0?3.981:-5.443,t>0?0:PI,()=>{
      box(g,0,deck-.284,.0,W+.04,.626,.201,white,paint)
      balconyRail(g,0,deck+.331,.018,W-.09)
   })
   level(g,146,()=>{
      const n=round(W/.431)
      row(n,W/n,u=>g.flat((west+east)*.5+u,deck+.093,-.941,W/n-.024,D-.669,vary(g,0x99826e,.092),0,WOOD))
   })
   g.frame(x,1.879,0,()=>gate(ctx,g))
   box(g,-.684,.103,6.871,3.717,sill-.091,1.843,0xbdb6a8)
   g.frame(-6.814,6.841,0,()=>ramp(g))
   g.frame(5.671,7.624,.098,()=>nameStones(g))
}
function ramp(g){
   const w=8.716,Z=1.933,U=w*.5
   const y=t=>.111+(sill-.111)*t
   const pt=(t,s,k=0)=>[w*t-U,y(t)+k,s*Z*.5]
   for(const side of BOTH){
      g.quad(pt(0,side),pt(1,side),[U,.026,side*Z*.5],[-U,.026,side*Z*.5],stone,STONE)
      level(g,184,()=>{
         for(const h of [.457,.913])segment(g,pt(0,side,h),pt(1,side,h),.047,0xaea99e,IRON)
         for(let j=0;j<6;j++)segment(g,pt(j/5,side,0),pt(j/5,side,.936),.052,0xb8b6ac,IRON)
      })
   }
   g.quad(pt(0,-1),pt(0,1),pt(1,1),pt(1,-1),0xb3ab9b,STONE)
}
function nameStones(g){
   const letters='陈赛蒙斯楼',heights=[.616,.784,.673,.702,.755]
   const grey=0xc1bfb6
   box(g,.0,.032,.0,3.597,.128,.802,0x91897d,STONE)
   for(let j=0;j<5;j++){
      const x=(j-2)*.681,h=heights[j]+.131,z=[.0,.022,-.026,.018,-.031][j]
      g.frame(x,z,(j-2)*.016,()=>{
         B(g,0,.143,.0,.676,h,.59,vary(g,grey,.12),.052,STONE)
         level(g,146,()=>{
            g.sign(letters[j],.0,.131+h*.516,.319,.552,h*.783,0x392c2b)
            for(let k=0;k<18;k++){
               const u=g.rand()-.5,t=.008+g.rand()*.027
               F(g,u*.551,.123+h*(.115+.796*g.rand()),.298,t*1.56,t,k%2?0x766e67:0xd2c5ac,STONE)
            }
         })
      })
   }
}
function link(ctx,g){
   const x=7.431,z=-13.156,W=2.231,L=15.421
   g.frame(x,z,.042,()=>{
      for(const s of BOTH)g.frame(s*W*.5,0,-s*Q,()=>{
         F(g,0,.197,.0,L,5.724,0x5f7474,DARK)
         for(const h of [.312,3.413])level(g,184,()=>row(10,L/10,(u,i)=>{
            if(i%3===1)F(g,u,h,.031,L/10,2.521,0x797a68,GLASS)
            post(g,u-L/20,h,.072,.108,2.862,.119,coal,IRON)
            F(g,u,h+2.126,.103,L/10,.099,coal,IRON)
            if(i%4===0)g.frame(u,.136,0,()=>level(g,84,()=>{
               row(12,.147,v=>F(g,.183,h+v+1.141,.0,.717,.108,shutter,WOOD))
            }))
         }))
      })
      for(const y of [.088,2.972,5.836])box(g,0,y,0,W+.329,.288,L,coal,IRON)
      for(const s of BOTH)level(g,146,()=>F(g,0,6.127,s*L*.5,W,.104,white,IRON))
      g.flat(0,6.139,0,W+.074,L-.176,0xa4a097,0,IRON)
      ctx.clear(g,0,0,W+.37,L)
   })
}

function south(ctx,g){
   volume(ctx,g,-17.527,-2.523,-5.822,4.971,[[5.4,.12,0],[3.9,-.671,2],[5.4,.524,1]],true)
   volume(ctx,g,7.416,17.518,-4.627,5.144,[[3.9,-.313,2],[5.4,.521,0]],true)
   hall(ctx,g)
   link(ctx,g)
   ctx.thin(g,-.065,-.191,38.426,15.382)
   pad(ctx,g,-.542,.0,36.478,11.839,stone,.097)
   stretch(ctx,g,-20.075,11.348,17.249,11.186,3.638,.113,0xb7b3a3,-1)
   stretch(ctx,g,-.673,8.147,-.654,21.848,3.938,.137,0xbab8aa,2)
   stretch(ctx,g,-13.287,6.757,-10.338,6.844,2.022,.118,0xb9b3a1)
   stretch(ctx,g,-13.241,6.371,-13.36,10.157,1.931,.113,0xb9b6a6)
   stretch(ctx,g,-20.058,-31.661,-19.842,11.139,2.863,.111,0xb6ad9c)
   stretch(ctx,g,19.518,-16.182,19.448,11.353,2.644,.107,0xb8ac99)
   stretch(ctx,g,16.934,11.131,19.613,11.294,2.549,.103,0xb8ac99)
   for(const [x,z,w] of [[-15.819,7.657,3.486],[-7.156,9.582,8.331],[12.774,8.187,10.173]]){
      box(g,x,.016,z,w,.814,.324,0xc8c5b9,paint)
      box(g,x,.807,z,w+.112,.059,.389,white,paint)
      level(g,84,()=>row(round(w/1.628),1.604,u=>F(g,x+u,.017,z+.176,.026,.778,0x9c9a95,STONE)))
      thicket(ctx,g,[[x-w*.413,z-.693,.754],[x,z-.667,1.008],[x+w*.417,z-.648,.797]],2,1.317)
   }
   ctx.thin(g,-.215,13.437,27.612,20.436)
   verge(ctx,g,9.716,9.003,.047,.927,2,false)
   thicket(ctx,g,[[1.713,5.314,.628],[4.188,5.344,.886],[6.57,5.451,.609]],1,1.164)
   tree(ctx,g,16.427,13.748,14.911,'plane')
   tree(ctx,g,-14.747,14.778,12.626,'scholar')
   tree(ctx,g,-18.014,8.828,9.628,'ginkgo')
   tree(ctx,g,13.595,17.211,8.233,'apple')
   verge(ctx,g,-13.258,13.871,PI,.983,0)
   thicket(ctx,g,[[13.625,14.956,.851],[16.576,14.946,1.209],[17.574,16.197,.918]],3)
   seat(ctx,g,6.855,13.913,PI,.031)
   ctx.clear(g,5.741,7.818,7.454,3.608,true,true,true)
   ctx.clear(g,-.562,12.791,3.883,9.441,true,true,true)
   // Two enclosed gardens, separated by the steel gallery.
   ctx.thin(g,.461,-12.751,36.955,15.424)
   for(const [x,z,h,k] of [[-13.681,-11.281,11.471,'scholar'],[.811,-15.058,8.416,'apple'],[14.278,-11.106,10.154,'ginkgo']]){
      tree(ctx,g,x,z,h,k)
      verge(ctx,g,x+.217,z+.494,-.264,1.237,round(h)%6,true)
   }
   stretch(ctx,g,-19.023,-15.122,-7.814,-14.848,1.683,.119)
   stretch(ctx,g,-7.813,-14.848,-3.458,-10.929,1.707,.12)
   stretch(ctx,g,-3.811,-10.949,6.476,-10.868,1.706,.119)
   stretch(ctx,g,-7.787,-14.722,-7.977,-20.661,1.608,.116)
   stretch(ctx,g,8.243,-15.726,19.898,-15.607,1.792,.116)
   pad(ctx,g,-6.994,-9.397,5.761,3.723,0xb8b0a1,.132)
   seat(ctx,g,-7.171,-8.244,PI,.137)
   for(const x of [-9.396,-4.451])pot(ctx,g,x,-8.374,.139,1.11,'blush')
   for(const [x,z,X,Z] of [[-15.417,-17.065,-10.252,-16.921],[-2.118,-17.174,4.261,-17.236],
      [11.062,-8.163,17.226,-8.386],[3.345,-7.865,3.343,-9.764],[-15.227,-8.853,-12.623,-8.379]]){
      const u=(x+X)/2,v=(z+Z)/2
      thicket(ctx,g,[[x,z,.699],[u,v,1.12],[X,Z,.979]],3)
      edgeFlowers(ctx,g,[[x,z+.791,.884],[u,v+.912,1.169],[X,Z+.763,.672]],round(abs(x))%6,.536)
   }
}
function north(ctx,g){
   volume(ctx,g,-17.496,-.729,-5.94,4.988,[[3.9,-.362,2],[5.4,.52,0],[3.9,-.287,1],[3.9,.109,2]])
   volume(ctx,g,6.643,17.539,-5.622,5.182,[[3.9,.612,1],[5.4,-.259,0]])
   box(g,2.905,.046,-1.373,7.527,6.419,8.814,0xb2aca2,paint)
   box(g,2.903,.031,4.228,7.606,.547,3.678,0xbeb69d,STONE)
   g.frame(2.883,4.991,0,()=>{
      F(g,-1.627,.532,-.593,3.982,5.975,white,paint)
      entrance(g,-1.634,.577,2.085,2.429,coal,.463,2,true)
      g.threshold(-1.634,.343,1.969,1.586,0,2.969)
      box(g,-1.451,3.358,-.724,4.513,.267,3.211,white,paint)
      opening(g,-1.618,3.955,2.116,1.923,.0,true)
      for(const s of BOTH)post(g,-1.461+s*2.086,.276,.187,.173,6.291,.188,coal,IRON)
      landing(g,-1.62,1.019,2.623,.584,4,.116)
      wallLamp(ctx,g,-2.973,2.298,.037,.317)
   })
   felt(g,2.885,-.494,7.635,11.152,6.487,0x807c73)
   // The later THAD overview specifies both two- and three-storey
   // sections. Set the upper rooms back from the tree-lined courtyard.
   g.frame(-8.036,-.791,0,()=>{
      const w=13.749,d=8.593
      faces(g,w,d,(W,s,end)=>{
         const holes=[],m=end?2:3
         row(m,W/m,(u,j)=>{
            const hole=opening(g,u,H+.357,end?1.537:2.219,1.941,j===1?.619:-.617,!end)
            reveal(g,hole,0,.211,0x9b9688,paint)
            holes.push(hole)
         })
         wall(g,W,H-.27,step+.23,end&&s>0?slate:white,[],holes,{kind:end&&s>0?brick:paint,relief:.013})
         F(g,0,H+step-.219,.081,W,.202,0xd8cfc2,STONE)
      })
      felt(g,0,0,w+.171,d+.116,H+step-.041,0xa09a8f)
      flue(ctx,g,3.783,-3.349,H+step,false,0,.802)
      level(g,146,()=>row(6,1.897,t=>g.flat(t,H+step-.024,0,.058,d-.149,ash,0,IRON)))
   })
   ctx.thin(g,0,.171,38.263,14.762)
   pad(ctx,g,-.166,.076,36.889,12.144,0xb3ac9c,.109)
   stretch(ctx,g,-21.886,-7.226,20.399,-7.227,2.276,.114)
   for(const [x,z,h,kind] of [[-16.243,-11.474,10.253,'plane'],[-3.277,-12.169,7.749,'apple'],[15.648,-10.684,12.366,'scholar']]){
      tree(ctx,g,x,z,h,kind)
      verge(ctx,g,x+.528,z+.363,-.063,1.199,2,true)
   }
}
export const chernHeights={260:7.62,261:10.69}
export function chern(ctx){
   ctx.draw(260,south)
   ctx.draw(261,north)
}

