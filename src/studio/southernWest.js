import {
   B,F,box,bead,post,level,rect,trim,row,tint,pick,round,abs,Q,PI,BOTH,max,coffee,rawStone,
   greyTile,brick,IRON,WOOD,STONE,verge,thicket,edgeFlowers,beacon,pad,pot,seat,stand,tree,
   flagstones,buildings
} from './southernKit.js'
import {tag,entrance,skirts,sash,cas,landing,pitch,wallLamp,stove} from './southernBrick.js'
import {lodge,boundary,stretch,lineRack,air} from './southernLane.js'
import {barrel} from './southernCourts.js'
import {trained} from './residencesVines.js'

const soot=0x766864,paper=0xe1d3b8,drab=0x948875,sashGreen=0x526861,oxide=0x8a3e34
const courtyard=[
  [393,41], [394,31], [395,21], [396,11],
  [392,42], [48,32],  [397,22], [398,12],
  [46,43],  [49,33],  [52,23],  [53,13],
  [45,44],  [51,34],  [56,24],  [55,14],
  [44,45],  [50,35],            [54,15]
]
const hHouses=[ [40,46],[41,36],[42,26],[43,16],[39,47],[38,37],[36,27],[37,17] ]

// The west elevation from the survey at Tsinghua's architecture school.
// Two narrow offset gable windows look over a deeper shared passage.
// In the entrance court the entrance and the second sash flank one another.
function crossHouse(g,kind){
   const c=[0x9f9283,0xa2917b,0x998f83][kind],roof=[0x71716b,0x7b7166,0x6a6863][kind]
   const wood=[coffee,0x514239,sashGreen][kind]
   const H=3.811,W=11.923,D=6.052,midZ=5.606
   for(const s of BOTH)g.frame(s<0?-.108:.037,s*midZ,0,()=>{
      for(const side of BOTH)g.frame(side*W/2,0,-side*Q,()=>{
         const x=side===-1?s*(s<0?-.892:-.517):s*.954
         const windows=[cas(x,s<0?1.076:.897,s<0?.976:.734,s<0?1.514:1.298,1,wood,{extra:true})]
         if(side===1&&s>0)windows.push(cas(-1.973,1.431,.624,.804,1,wood,{high:.444}))
         sash(g,D,0,H,c,windows,{depth:.213,open:.148})
         skirts(g,D,.389)
         for(const q of BOTH)level(g,184,()=>bead(g,q*2.854,.421,.063,.294,H-.414,.083,tint(c,1.125),brick))
      })
      for(const side of BOTH)g.frame(0,side*D/2,side===1?0:PI,()=>{
         let windows
         if(side===s){
            windows=s>0?[-4.382,-1.625,1.528,4.296].map((x,i)=>cas(x,1.191,i===0||i===3?1.571:1.29,1.836,2,wood,{extra:true})):
               [-3.886,-.537,3.448].map((x,i)=>cas(x,i===1?1.711:1.445,i===1?1.267:1.434,1.389,1,wood))
         }else windows=[cas(-4.338,1.172,1.516,1.696,2,wood),cas(4.119,1.278,1.281,1.573,1,wood)]
         sash(g,W,0,H,c,windows,{depth:.192,open:side===1?.209:0,fleck:.026})
         skirts(g,W,.427,0xa0907e)
      })
      pitch(g,W,D,H,1.983,c,roof,{eave:.414,side:.434,wood:0x625447})
      if(s<0&&kind!==2)stove(g,2.341,-.471,5.221,.499,.982,c)
   })
   const z=5.162,H2=3.711
   for(const s of BOTH)g.frame(s*2.461-.224,0,-s*Q,()=>{
      const x=s<0?.202:-.277
      const left=cas(-1.509,1.062,.957,1.691,1,wood,{extra:true})
      const right=cas(1.616,1.06,.844,1.696,1,wood,{extra:true})
      if(s===1){
         sash(g,z,0,H2,c,[left,right,cas(.147,1.371,.546,.92,0,wood)],{depth:.192})
         skirts(g,z,.374)
      }else{
         sash(g,z,0,H2,c,[left,right],{omit:[rect(x,.339,1.112,2.427)]})
         entrance(g,x,.339,1.117,2.427,kind===0?0x6e4030:sashGreen,.44,1,true)
         landing(g,x,.134,1.498,.334,2,.117)
      }
   })
   g.frame(-.219,0,Q,()=>pitch(g,5.343,4.905,H2,1.392,c,tint(roof,.931),{front:false,back:false,side:.778,eave:.355}))
}

function rearHalf(ctx,g,b,num){
   const east=num<30,kind=(num+b.i)%3
   ctx.repeat('double gable '+kind,q=>crossHouse(q,kind),g,0,0,0,0,1,0)
   ctx.thin(g,0,0,15.198,22.612)
   pad(ctx,g,-.054,0,13.24,18.386,0xab9f8d,.088)
   pad(ctx,g,-5.411,.075,4.919,4.88,0xb9a284,.106)
   g.frame(-2.719,.19,Q,()=>{
      g.threshold(.0,.727,1.372,1.251,0,2.799)
      wallLamp(ctx,g,.905,2.143,.038,.245)
      if([16,26,36].includes(num))tag(g,-.961,2.144,.033,'西院 '+num,.784,.327,0x647274)
   })
   stretch(ctx,g,-7.332,-8.581,-7.283,11.132,1.777,.118,0xbdae99)
   pad(ctx,g,.0,10.286,12.254,2.069,0xbdae92,.103)
   stand(ctx,g,num%2?-4.084:4.332,10.071,num%2?.169:-.122,3,.129,.111,false)
   if(num===26||num===36)air(ctx,g,-3.115,.832,8.682,.817)
   if(num===36||num===16){
      g.frame(6.071,-5.636,-Q,()=>ctx.ivy.cover(g,5.187,.443,3.779,[[.856,1.071,.947,1.527]],{depth:.11,amount:.815,grade:.763}))
   }
   if(num%2){
      pot(ctx,g,-4.173,-1.643,.109,.758,'salvia')
      tree(ctx,g,-3.415,11.824,5.021,'apple')
      verge(ctx,g,2.031,11.362,-.164,.764,num%5,false)
   }else{
      lineRack(ctx,g,.841,10.932,.056,.074)
      flagstones(ctx,g,-5.013,11.133,.096,3)
   }
   // Open corners on both sides of the roofed passage hold private pots.
   ctx.put(g,'privet',3.554,-.732,1.199,.118)
   ctx.put(g,'lilac',4.529,1.263,1.116,.107)
   ctx.spray(g,['blush','rose','sedge'],5.049,.13,.682,1.281,6,.776,.101)
   pot(ctx,g,-3.979,1.892,.112,.776,num%2?'privet':'rose')
   pot(ctx,g,-6.254,1.986,.111,.748,'hosta')
   thicket(ctx,g,[[-5.998,11.723,1.126],[-2.86,11.776,.688],[-1.863,11.863,.977]],2,.934)
   edgeFlowers(ctx,g,[[.447,11.933,.827],[3.634,11.621,1.241],[4.996,11.698,.831]],num%6,.514)
   if([16,17,36,37].includes(num)){
      boundary(ctx,g,7.497,.913,22.892,-Q,1.271,0x968776)
      thicket(ctx,g,[[6.833,-7.924,.817],[6.792,.864,1.161],[6.91,9.741,.974]],num%3,1.448)
   }
   if([26,27,46,47].includes(num)){
      const X=num===46||num===47?-10.671:-11.837
      tree(ctx,g,X,num===26?6.48:3.332,num%2?10.989:num===26?6.121:8.154,num%2?'plane':'scholar')
      verge(ctx,g,X,5.264,1.243,.925,num%4)
      stretch(ctx,g,X,.017,-7.435,.074,1.886)
   }
}

const profile={
   A:[15.672,6.673,3.879,0x92857a,0x726e68,coffee],
   B:[18.656,7.194,3.952,0x9c8e7c,0x736f65,sashGreen],
   C:[15.224,5.361,3.741,0x94847a,0x7e766e,0x624837],
   D:[18.435,7.049,3.879,0x968979,0x6a6661,0x614339],
   E:[16.816,6.544,3.797,0x9c8a7a,0x737168,0x5a5951]
}
function longRoom(g,key){
   const [w,d,H,c,roof,wood]=profile[key]
   const long=w>16
   const door=key==='D'?-1.637:key==='C'?-1.261:key==='E'?1.547:.0
   g.frame(0,d/2,0,()=>{
      const windows=[]
      for(const s of BOTH){
         const u=door+s*2.693,X=door+s*5.546
         const option={extra:true,high:.72}
         windows.push(cas(u,1.047,1.846,1.914,2,wood,option))
         if(abs(X)+1.157<w/2)windows.push(cas(X,1.062,1.767,1.898,2,wood,option))
      }
      sash(g,w,0,H,c,windows,{depth:.2,omit:[rect(door,.52,1.287,2.683)],open:.239})
      entrance(g,door,.52,1.286,2.687,key==='B'?sashGreen:0x7d422d,.511,1,true)
      landing(g,door,.04,1.811,.563,3,.115)
      level(g,267,()=>{
         F(g,0,.077,.013,w,.357,0x998f80,STONE)
         for(const s of BOTH)bead(g,s*(w/2-.23),.142,.067,.327,H-.157,.126,tint(c,.94),brick)
         bead(g,0,H-.291,.107,w,.164,.121,0x695044,WOOD)
      })
      level(g,105,()=>{
         for(const s of BOTH)bead(g,door+s*.764,.536,.098,.175,2.761,.134,tint(c,1.119),brick)
      })
   })
   g.frame(0,-d/2,PI,()=>{
      const windows=[]
      row(long?4:3,long?3.873:4.73,(u,j)=>windows.push(cas(u,1.747,1.154,1.162,1,wood,{extra:j===0})))
      sash(g,w,0,H,c,windows,{depth:.154})
      skirts(g,w,.479)
   })
   for(const s of BOTH)g.frame(s*w/2,0,-s*Q,()=>{
      const windows=[cas(s*.213,key==='A'?2.071:1.631,key==='A'?1.857:1.192,key==='A'?.713:1.439,1,wood)]
      sash(g,d,0,H,c,windows,{depth:.167})
      skirts(g,d,.435)
      level(g,184,()=>{
         for(const x of BOTH){
            bead(g,x*(d/2-.137),.122,.12,.355,H-.124,.147,tint(c,1.062),brick)
            for(let i=0;i<4;i++)bead(g,x*(d/2-.147),H-.421+i*.136,.154,.411+i*.128,.121,.181,tint(c,i%2?.982:1.123),brick)
         }
         F(g,0,H+.443,.021,.297,.28,tint(c,.779),brick)
      })
   })
   barrel(g,w,d,H,d*.292,roof,false,true)
}
function grapeArbour(ctx,g,x,z){
   g.frame(x,z,0,()=>{
      for(const u of BOTH)for(const v of BOTH){
         post(g,u*1.989,.056,v*.831,.137,2.479,.138,0x775139,WOOD)
         level(g,105,()=>box(g,u*1.989,.072,v*.831,.233,.274,.245,rawStone))
      }
      for(const s of BOTH)box(g,0,2.428,s*.831,4.771,.183,.178,0x784632,WOOD)
      level(g,146,()=>row(7,.709,u=>box(g,u,2.572,.0,.108,.112,2.123,0x8c6446,WOOD)))
      trained(ctx,g,0,2.723,.0,4.225,.879,.11)
   })
}
function alleyGate(ctx,g,x,z,s,num){
   g.frame(x,z,-s*Q,()=>{
      const close=num===44||num===35||num===22||num===15,c=pick(g.rand,[0x948576,0x938879,0x92887e])
      for(const sign of BOTH){
         const u=1.173*sign
         box(g,u,.017,0,.566,2.952,.583,c,brick)
         B(g,u,2.911,0,.695,.112,.722,tint(c,1.221),.025)
         level(g,184,()=>{
            box(g,u,.0,0,.636,.422,.636,tint(c,.829),STONE)
            box(g,u,2.73,0,.619,.086,.624,tint(c,1.11),brick)
         })
      }
      if(close){
         box(g,0,2.598,0,2.656,.374,.488,c,brick)
         barrel(g,2.862,1.158,2.949,.308,tint(greyTile,.87),true,true)
         for(const sign of BOTH){
            box(g,sign*.438,.133,.027,.856,2.505,.108,oxide,WOOD)
            level(g,105,()=>{
               trim(g,sign*.436,.347,.095,.652,1.946,.07,0x692e23,.064,WOOD)
               orbAt(g,sign*.167,1.231,.132)
            })
         }
         B(g,0,.104,.173,2.153,.119,.537,rawStone,.027)
      }
      if(num>40&&num<=45){
         tag(g,1.195,1.993,.319,'西院',.494,.265,0xb3a382)
         tag(g,1.195,1.719,.323,num+' 号',.496,.265,0xb3a382)
      }
      if(num===33||num===25||num===16||num===21)wallLamp(ctx,g,-1.181,2.231,.313,.253)
      if(num===44||num===42||num===45||num===43){
         const height=2.695+g.rand()*.213
         for(const t of [0,.116,.23])g.beam([-3.264,height+t,-.173],[3.561,height+.198+t,-.162],.019,0x473f36,4,IRON)
      }
      if(num===43){
          B(g,-.673,.078,.866,1.042,.488,.639,0x89603d,.042,WOOD)
          box(g,-.653,.561,.846,1.218,.087,.758,0xb48558,WOOD)
          for(const u of [-1.151,-.22])post(g,u,.578,.689,.067,.521,.071,coffee,WOOD)
          box(g,-.651,1.084,.821,1.376,.073,.72,coffee,WOOD)
          pot(ctx,g,-.747,.872,.606,.497,'hosta')
      }
      if(num===44)pot(ctx,g,-1.777,.655,.113,.917,'rose')
   })
}
function orbAt(g,x,y,z){
   g.cyl(x,y,z,.045,.044,.124,0xcc9a5d,6,IRON)
}
function oldHouse(ctx,g,b,num){
   const key=b.i===56?'E':b.rings[0].length>4?(b.w>17?'D':'C'):b.w>17?'B':'A'
   const [w,d,H,c,roof]=profile[key],z=(d-b.d)*.5,side=num<20||num>30&&num<40?1:-1
   ctx.repeat('West compound '+key,q=>longRoom(q,key),g,0,0,z,0,1,0)
   const X=w/2,F=z+d/2
   const gateZ=F+3.824,gateX=side*(X+.37),entry=key==='D'?-1.637:key==='C'?-1.261:key==='E'?1.547:.0
   ctx.thin(g,0,1.159,w+1.45,b.d+4.742)
   pad(ctx,g,0,z,w+.868,d+.99,0xa79987,.079)
   pad(ctx,g,0,F+2.783,w+.33,5.64,0xb5a289,.102)
   wallLamp(ctx,g,entry-.981,2.637,F,.262)
   g.threshold(entry,F+.223,1.581,1.111,0,2.921)
   if(num===42||num===43||num===45){
      air(ctx,g,-5.916,2.891,F+.041,.777)
      g.frame(-w/2-.091,z,Q,()=>ctx.ivy.cover(g,5.412,.108,3.714,[[.21,2.077,1.826,.745]],{amount:num===45?.506:.213,grade:.767,depth:.118}))
   }
   if(b.rings[0].length>4){
      const A=key==='E'?5.166:key==='C'?5.063:b.i===50?4.861:5.597,
            p=key==='E'?-1:1,L=b.d-d,U=p*(X-A/2)
      // Keep the L turn and the lower return roof on the measured side.
      lodge(ctx,g,U,F+L*.5,L,A,3.422,p*Q,c,tint(roof,1.033),false)
      if(side===p){
         gateWall(ctx,g,gateX,F,side,num,max(gateZ,F+L+1.973))
      }else gateWall(ctx,g,gateX,F,side,num,gateZ)
   }else gateWall(ctx,g,gateX,F,side,num,gateZ)
   if(num===45||num===31||num===12||num===23||num===14){
      grapeArbour(ctx,g,-3.81,F+5.23)
      seat(ctx,g,-3.779,F+4.753,-.048,.11)
   }
   if([41,43,32,13,22,15,35,11,34].includes(num)){
      stand(ctx,g,-3.23,F+1.806,.122,num%2?2:3,.107,.124,false)
   }
   if(num!==24){
      const pos=key==='A'||key==='B'?3.713:-5.125
      pot(ctx,g,pos,F+.791,.123,.714,num%3?'rose':'salvia')
      pot(ctx,g,pos+1.013,F+.793,.113,.911,num%2?'hosta':'blush')
   }
   if(num===23||num===45||num===32)stove(g,-3.339,z-.927,4.756,.548,1.34,tint(c,1.072))
   if(num===42||num===41||num===44||num===31||num===15||num===22){
      // Small stores and open sheds grew along the garden side.
      lodge(ctx,g,4.751,F+7.374,4.286,4.47,2.694,Q,0x91836f,0x777972,num%2===0)
   }
   if(num===34||num===35||num===24||num===14||num===33){
      const x=num===24||num===14?4.314:-4.748
      verge(ctx,g,x,F+3.824,.162,.779,num%6,false)
   }
   if(num===32||num===41||num===12||num===23||num===44||num===15){
      lineRack(ctx,g,-3.883,F+6.142,.088,.048)
   }
   let u=key==='E'?4.624:key==='C'||key==='D'?-3.581:num%2?-5.864:1.226
   if(num===45||num===23||num===31)u=1.954
   const plantZ=F+(key==='C'||key==='D'?8.417:7.922)
   if(num!==35){
      tree(ctx,g,u,plantZ,5.563+2.692*g.rand(),num%3?'apple':'scholar')
      verge(ctx,g,u+.313,plantZ+.459,.167,.87+g.rand()*.231,num%6,num%3===1)
   }
   if(key==='A'||key==='B'){
      thicket(ctx,g,[[-6.771,F+9.967,.826],[-2.617,F+10.173,1.288],[1.769,F+10.098,.662]],num%4,1.221)
      edgeFlowers(ctx,g,[[-1.481,F+9.093,.991],[1.487,F+9.416,1.145]],num%5,.508)
   }
}
function gateWall(ctx,g,x,F,s,num,z){
   const H=2.674-.332*(num%3)
   alleyGate(ctx,g,x,z,s,num)
   const left=z-F-1.29
   if(left>.46)boundary(ctx,g,x,F+left/2,left,-s*Q,H,0x8f8376,4.112)
   const end=({11:12.91,12:12.865,13:12.51,14:14.206,15:17.995,21:12.171,22:14.698,
      23:14.713,24:15.512,31:14.48,32:11.387,33:15.556,34:11.741,35:15.77,
      41:14.552,42:15.309,43:14.935,44:14.998,45:17.926})[num]
   const next=end-z-1.327
   if(next>.199)boundary(ctx,g,x,z+next/2+1.327,next,-s*Q,H-.09,0x998c7c)
   // Measured against the four neighbouring kerbs in the rotated frames.
   const span=({41:1.268,42:3.221,43:3.962,44:4.601,45:4.021,31:5.811,32:3.063,33:5.607,34:3.167,35:3.671,
      21:7.316,22:6.017,23:3.134,24:4.11,11:2.763,12:3.919,13:4.632,14:4.622,15:5.719})[num]
   stretch(ctx,g,x-s*1.766,z,x+s*span,z,2.119,.125)
   if(num===42||num===43||num===44||num===45){
      flagstones(ctx,g,x-1.114,z-3.14,Q,3,.742,.615)
      thicket(ctx,g,[[x-.831,z+2.786,.727],[x-.954,z+3.819,1.189],[x-.927,z+5.042,.897]],num%4,.951)
      edgeFlowers(ctx,g,[[x-1.723,z+2.032,.974],[x-1.816,z+4.993,1.123]],num%6,.51)
   }
   if(num===31||num===41||num===12||num===21)beacon(ctx,g,x+s*1.292,z+1.638,.031,.815)
   if(num<40&&num!==32)verge(ctx,g,x+s*1.534,z-2.413,-s*Q,.796,num%6,false)
}

function lanes(ctx,g,b){
   ctx.thin(g,-19.411,-38.169,95.432,153.441)
   ctx.thin(g,4.061,52.476,34.614,17.892)
   for(const z of [13.84,39.736]){
      stretch(ctx,g,-66.211,z,-20.034,z+.421,2.172,.128,0xab9f8e,2)
      stretch(ctx,g,-16.931,z+.718,32.632,z+.594,2.306,.131,0xb5a287,2)
   }
   for(const [x,z,X,Z] of [
      [-45.983,-8.139,-46.268,39.49],[8.749,-8.667,8.312,40.315],[-28.573,-7.866,-28.796,39.941],
      [-12.788,-9.063,-12.777,40.387],[-63.784,-8.247,-63.391,39.864],[26.551,-8.631,26.769,40.523]
   ])stretch(ctx,g,x,z,X,Z,1.626,.109,0xb5a481)
   for(const x of [-42.187,-31.923,-6.291,19.776]){
      verge(ctx,g,x,16.962,-.232,1.014+g.rand()*.294,round(abs(x))%6,true)
   }
   for(const [x,z,h,k] of [
      [-59.231,17.571,7.827,'apple'],[-43.719,17.278,8.713,'ginkgo'],[-33.643,35.687,9.711,'plane'],
      [-24.448,2.178,9.238,'plane'],[-24.139,19.424,13.571,'scholar'],[-24.884,38.867,9.469,'cedar'],
      [-14.337,-5.324,9.012,'scholar'],[-14.936,12.782,11.393,'plane'],[-14.359,27.946,12.764,'ginkgo'],
      [4.895,17.138,6.68,'apple'],[11.629,36.341,6.243,'apple'],[29.608,12.433,11.714,'scholar'],
      [29.792,2.129,9.177,'ginkgo'],[30.422,33.158,12.207,'plane'],[-29.752,-17.338,6.552,'apple'],
      [-66.198,-17.237,6.471,'apple'],[-23.103,-36.883,9.578,'scholar'],[-15.812,-42.726,9.869,'plane'],
      [-15.127,-67.817,6.697,'apple'],[-23.211,-75.811,8.276,'scholar'],[-24.188,-94.338,9.517,'plane'],
      [-14.851,-87.324,7.316,'apple'],[-15.482,-106.747,8.071,'ginkgo'],[-44.493,-101.113,7.036,'apple'],
      [30.227,-47.643,8.749,'plane'],[29.892,-32.214,8.434,'scholar'],[29.242,-64.816,10.235,'ginkgo'],
      [29.864,-91.613,11.873,'plane'],[29.287,-109.136,10.218,'scholar']]){
      tree(ctx,g,x,z,h,k)
      if(g.rand()>.493)verge(ctx,g,x+.441,z+.597,g.rand(),.816,round(abs(z))%5,false)
   }
   for(const [x,z] of [[-48.189,12.205],[-26.743,11.841],[-27.021,34.845],[7.215,11.814],[13.034,38.13],[27.921,-23.427],[-21.948,-82.467]])beacon(ctx,g,x,z,.043,.818)
   for(const [x,z] of [[-25.569,27.326],[-14.491,-31.105],[28.268,-58.526]]){
      seat(ctx,g,x,z,Q,.016)
      verge(ctx,g,x+.296,z+2.142,Q,.783,1,false)
   }
   for(const [x,z,t] of [[-26.347,1.426,-1],[-10.513,-8.159,1],[29.141,19.713,-1],[-24.709,-44.931,1],
      [-23.817,-67.422,1],[-15.478,-107.344,0],[30.072,-87.448,2]]){
      thicket(ctx,g,[[x,z,.803],[x+.234,z+6.37,1.323],[x-.113,z+10.372,.774]],t+1,1.268)
      edgeFlowers(ctx,g,[[x+.914,z+.344,1.049],[x+.613,z+4.312,.747]],t+1,.492)
   }
   // The bare southern patch in the second column has two lean-tos, not
   // a conjectural fifth house. The roofed walk and hardstanding stop here.
   pad(ctx,g,-2.197,-25.247,16.774,21.563,0xb4a184,.093)
   lodge(ctx,g,3.118,-35.121,7.746,4.126,2.764,.018,0x928875,0x807c72,true)
   lodge(ctx,g,-9.077,-19.178,5.457,4.114,2.836,.129,0xa1836b,0x826963,false)
   stand(ctx,g,3.072,-17.921,-.058,8,.227,.107)
   grapeArbour(ctx,g,-3.438,-29.274)
   seat(ctx,g,-3.662,-29.914,.064,.121)
   tree(ctx,g,-6.229,-23.047,7.216,'apple')
   verge(ctx,g,-6.914,-25.352,.144,.936,4)
   boundary(ctx,g,-.672,-14.884,14.556,.03,1.63)
   boundary(ctx,g,18.14,-14.773,21.187,.006,1.473)
   lineRack(ctx,g,16.459,-16.983,.056,.066)
   thicket(ctx,g,[[7.576,-16.291,1.14],[9.152,-20.542,1.144],[8.582,-26.344,.72]],2)
   stretch(ctx,g,-16.261,-25.346,-8.131,-25.224,2.063,.099)
   stretch(ctx,g,-16.287,-50.417,-9.568,-50.28,2.078,.098)
   stretch(ctx,g,-14.323,-113.213,-14.347,-54.163,1.171,.082)
   stretch(ctx,g,27.942,-109.105,29.202,-34.323,1.637,.082)
   stretch(ctx,g,-66.381,-15.517,-22.466,-15.761,1.875,.097,0xb0a188)
   stretch(ctx,g,-16.831,-16.119,30.829,-15.713,1.929,.106,0xbfac92)
   stretch(ctx,g,-50.755,-16.016,-50.214,-23.604,1.672,.103)
   stretch(ctx,g,-32.573,-16.222,-32.441,-25.767,1.563,.1)
   stretch(ctx,g,12.64,-16.201,12.354,-24.676,1.586,.095)
   stretch(ctx,g,-34.633,-17.952,-32.681,-17.964,2.24,.121)
   boundary(ctx,g,-44.634,-65.384,100.861,Q,1.896,0x937f6d)
   boundary(ctx,g,8.682,-72.451,85.466,Q,1.767,0x8f8270)
   thicket(ctx,g,[[-64.926,17.617,.824],[-65.175,22.839,1.409],[-65.219,35.744,.717]],2,1.391)
}
export function western(ctx){
   for(const [id,no] of hHouses)ctx.draw(id,(c,g,b)=>rearHalf(c,g,b,no))
   for(const [id,no] of courtyard)ctx.draw(id,(c,g,b)=>oldHouse(c,g,b,no))
   ctx.draw(47,(c,g,b)=>lodge(c,g,0,0,b.d,b.w,3.031,-Q,0xab8c71,0x6d685a))
   ctx.draw(42,lanes,'west alleys')
}
export const westHeights={
   ...Object.fromEntries(hHouses.map(([id,num])=>[id,(num+id)%3===2?5.96:6.25])),
   ...Object.fromEntries(courtyard.map(([id])=>[id,({44:6.1,48:6.19,50:6.115,52:6.26,54:6.21,55:6.21,397:6.21})[id]??(buildings[id].d>9?5.64:6.04)])),
   47:4.44
}

