// Composition is shared by all four views, sky states and shadow passes.
// Work from the planted trees, keeping the root positions, sight lines
// to gable numbers, and the small paved lanes between the residences.
import {species} from './grove.js'
const {max,min,abs,sin,cos}=Math
function dome(x,z,X,Z,a,b){
   const t=max(0,1-((x-X)/a)**2-((z-Z)/b)**2)
   return t*t*(3-2*t)
}
function high(points,x,z){
  let best=0
  for(const [X,Z,w,d] of points){
     if(abs(X-x)>w||abs(Z-z)>d)continue
     best=max(best,dome(x,z,X,Z,w,d))
  }
  return best
}
// The long shadows from this side of the rows just touch a second,
// lower pocket of trees in front of the next gable.
const west=[
  [-842,510,27,25],[-815,564,19,21],[-767,553,15,28],[-795,482,21,20],
  [-832,445,17,20],[-854,445,17,22],[-773,440,15,29],[-752,519,17,18],
  [-872,483,12,36],[-903,410,23,28],[-748,456,22,15],[-726,565,23,18],
  [-895,532,17,23],[-855,561,21,17],[-700,458,19,24],
]
const pockets=[
  [-862,510,15,9],[-811,520,18,11],[-783,523,15,21],[-822,485,13,11],
  [-737,490,18,17],[-842,468,15,12],[-801,552,21,10],[-745,540,17,12],
  [-903,483,17,23],[-881,562,22,21],[-805,425,15,23],[-771,412,24,21]
]
// The short seventh house has an exposed end and a group of poplars
// behind it. Break the two long axial views into foreground, middle
// passage and counterpoint, never moving a trunk into a cycle rack.
const young=[
   [15,-944,18,23],[44,-933,11,14],[65,-954,13,13],
   [75,-903,16,18],[99,-929,16,13],[120,-962,15,21],
   [20,-971,22,14],[30,-897,14,16],[101,-885,9,13],
   [73,-988,18,17],[123,-888,11,16],[149,-939,12,11],
   [-2,-971,22,13],[2,-939,13,17],[70,-872,13,19]
]
const yard=[
   [29,-935,9,13],[54,-946,9,11],[79,-967,10,14],[89,-916,11,12],
   [111,-949,10,14],[104,-896,12,13],[55,-892,13,11],[30,-954,9,12],
   [125,-914,12,16],[84,-887,10,13],[12,-914,11,12]
]
function habit(p,amount,gap,value,west){
  const {h,kind,x,z}=p,spire=kind==='cedar'||kind==='poplar'
  const size=max(0,min(1,(h-4.6)/4))
  const seed=.5+.5*sin(p.a*2.71+p.z*.172+p.x*.176)
  const lead=seed>.39&&h>9.66
  const height=h*(1.-.467*gap+amount*(lead?(west?.591:.786):.246)+.064*seed+(value-.5)*.238)
  if(amount>.318){
    const mature=lead||h>13.512
    if(!west&&mature&&value>.211&&kind!=='cedar')p.kind=value<.59?'ginkgo':'poplar'
    if(!west&&x>70&&z< -899&&amount>.642&&mature&&value<.167)p.kind='ginkgo'
    if(west&&h>8.76&&h<12.717&&seed<.35)p.kind='ginkgo'
    if(!spire&&!west&&p.kind==='apple'&&h>7.1)p.kind='scholar'
  }
  if(gap>.44&&p.kind==='ginkgo'&&seed<.34)p.kind='apple'
  if(p.kind!==kind)p.variant=0
  const ceiling=p.kind==='apple'?9.61:spire?23.76:p.kind==='scholar'||p.kind==='plane'?(west?17.96:18.43):22.4
  p.h=max(2.31,min(ceiling,h+(height-h)*(.47+.53*size)))
}
// The bell on the hill is barely six metres across. Two old planes on
// the path can otherwise close the opening even when the mound itself
// is free. Underplant it with lower crowns and keep the river side high.
function coppice(p,top){
 if(p.h<=top)return
 p.r*=top/p.h
 p.h=top
}
function bellWalk(p,x,z){
 if(x>-215&&x<-182&&z>-115&&z<-74){
   const step=x+198-(z+100)*.335
   if(z> -98&&z< -74&&Math.abs(step)<6.41)coppice(p,3.483+.087*(z+100)+.027*step*step)
   if(z< -97&&z> -107&&Math.abs(x+198)<9.72)coppice(p,4.45+Math.abs(x+198)*.128)
   if(z< -103) coppice(p,x>-204&&x< -193?8.62:14.32)
   else if(x< -198)coppice(p,z< -90?5.982:8.42)
   else coppice(p,z< -90?6.441:10.45)
 }
 if(x>-242&&x<-219&&z>-57&&z<-42){
    coppice(p,abs(x+229)<5?3.26:6.47)
 }
}
// Work in world metres at all scales. No view-dependent substitution:
 // a higher crown and its shadow stay together on the walk around the row.
function longCourts(p,x,z){
  const a=.5+.5*sin(x*.089+z*.047)
  const b=.5+.5*cos(x*.038-z*.063)
  const hint=p.a*2.74+z*.074
  const wave=.6*a+.4*b
  const h=p.h
  const factor=.866+.66*wave+.287*sin(hint)
  const sprout=p.kind==='apple'||h<3.27
  if(h<2.7)return
  if(!sprout&&h>7.43&&wave>.552){
    if(sin(hint+.21)>.64){p.kind='ginkgo';p.variant=0}
    else if(cos(hint)>.532){p.kind='poplar';p.variant=0}
  }
  const tall=p.kind==='poplar'||p.kind==='ginkgo'||p.kind==='cedar'
  p.h=max(2.29,min(sprout?8.56:tall?21.6:16.82,h*factor))
}
// Tall groups stand behind a gable; the next passage is deliberately
// much lower. Use the same roots as the ground plan and shadow pass.
const ivyLane=[
 [8,-938,19,27],[39,-962,13,22],[60,-940,15,17],[88,-977,11,36],
 [121,-929,18,33],[132,-887,9,23],[35,-884,13,13],[9,-986,28,34]
]
function collegeWalk(p,x,z){
  if(p.h<3.94)return
  // Coordinates along and across the diagonal eaves. The old poplars
  // stand over different parts of each walk, leaving the cross paths
  // and the two ends facing Taoli open. Keep each tree in its own bed.
  const u=.638*x-.77*(z+900),v=.77*x+.638*(z+900)
  if(u> -9&&u<143&&v> -35&&v<110){
    const back=dome(u,v,45,-23,22,16),bank=dome(u,v,98,-29,26,15)
    const north=dome(u,v,63,13,17,13),bend=dome(u,v,114,15,20,13)
    const mid=dome(u,v,86,57,24,12),gate=dome(u,v,26,58,17,14)
    const south=dome(u,v,48,101,24,13),east=dome(u,v,103,99,14,14)
    const peak=max(back,bank,north,bend,mid,gate,south,east)
    const seed=.5+.5*cos(p.a*3.15+.376*u)
    const open=max(dome(u,v,15,38,21,16),dome(u,v,35,1,14,9),dome(u,v,106,57,18,13),
      dome(u,v,75,99,21,17),dome(u,v,85,13,17,14))
    if(peak>.18&&p.h>6.6){
       if(p.kind!=='cedar'){
          p.kind=mid>.33||east>.51?'ginkgo':seed<.22?'plane':'poplar'
          p.variant=0
       }
       const limit=p.kind==='plane'?19.2:p.kind==='cedar'?21.6:24.93
       p.h=min(limit,6.2+.35*p.h+peak*(12.6+5.7*seed))
    }else{
       const young=p.kind==='apple'||p.h<6.2
       const limit=young?7.28:14.16
       p.h=max(3.2,min(limit,p.h*.68+1.78+seed*2.81)*(1-.49*open))
    }
    return
  }
  const clump=high(ivyLane,x,z)
  const a=sin(x*.098+z*.122)*.391+.5+.114*cos(2.651*p.a)
  const b=cos(x*.065-z*.047)*.41+.5
  const h=p.h
  const crest=clump>.249&&h>5.21
  const spire=(h>8.76||crest)&&sin(p.a*2.377+z*.099)>.036
  if(crest&&p.kind!=='cedar'){
      p.kind=spire?'poplar':b<.67?'ginkgo':'plane';p.variant=0
  }else if(spire&&a>.462&&p.kind!=='cedar'){
      p.kind=b>.43?'poplar':'ginkgo';p.variant=0
  }
  const low=b<.423&&clump<.086
  const top=p.kind==='apple'?8.65:p.kind==='poplar'||p.kind==='ginkgo'||p.kind==='cedar'?24.93:17.99
  const wave=.599+a*.56+.374*b+(spire?.181:0)-(low?.16:0)
  p.h=min(top,max(3.36,h*wave+clump*(crest?(spire?12.59:8.61):1.17)))
}
// The shaded ends of the old courts, the belt behind Nos. 15–16
// and the garden by the bicycle stands. Keep every trunk on its plot.
const oldCourts=[
 [-403,-471,19,33],[-375,-479,18,17],[-249,-480,21,19],
 [-256,-445,19,23],[-222,-535,26,28],[-251,-555,26,21],
 [-391,-527,26,19],[-329,-525,23,17],[-286,-531,16,18],
 [-375,-404,22,21],[-291,-410,18,16]
]
// Allow a break between the two long ranges at No. 18, along the
// short walk into the refectory, and across each flight and landing.
const landings=[
 [-331,-482,24,26],[-306,-491,19,21],[-282,-492,16,21],[-258,-493,12,16],
 [-362,-492,15,19],[-385,-441,14,18],[-283,-443,15,19],
 [-330,-407,29,15],[-304,-404,13,13],[-357,-405,13,12],
 [-263,-458,15,13],[-227,-466,14,20]
]
function northCourt(p,x,z){
   const h=p.h
   if(h<3.18)return
   const crest=high(oldCourts,x,z),gap=high(landings,x,z)
   const edge=min(1,(x+424)/14,(-193-x)/19,(z+576)/16,(-399-z)/9)
   const order=sin(17.284*p.a+x*.373)
   // Keep the yellow-green trees in small islands beside the entries.
   const light=max(dome(x,z,-351,-479,13,11),dome(x,z,-289,-470,12,9),
      dome(x,z,-275,-501,12,9),dome(x,z,-352,-407,11,9))
   const evergreen=p.kind==='cedar'||p.kind==='cypress'
   if(edge>.24&&!evergreen&&p.kind!=='poplar'){
      if(light>.29&&h>7.6)p.kind='ginkgo'
      else if(crest>.55&&h>10.6&&order>.914)p.kind='poplar'
      else if(p.kind==='ginkgo')p.kind=h>10?'plane':'scholar'
      p.variant=p.kind==='plane'&&crest>.21?1:0
   }
   const lead=h>9.42&&order>-.51
   const rise=-.126+.121*order+crest*(lead?.611:.328)-.44*gap+light*.168
   const limit=p.kind==='apple'?8.28:(evergreen||p.kind==='poplar')?19.34:16.48
   p.h=max(2.61,min(limit,h*(1+edge*rise)))
   const form=species[p.kind]
   p.r=p.h*form.r/form.h
}
export function districtStands(trees){
 for(const p of trees){
   const {x,z}=p
   if(x< -182&&x> -242&&z>-115&&z<-42)bellWalk(p,x,z)
   if(x> -424&&x< -193&&z> -576&&z< -399)northCourt(p,x,z)
   if(x>428&&x<480&&z>-999&&z< -978){
      const gap=dome(x,z,456,-989,14,11)
      if(gap>.08)coppice(p,14.-gap*9.36)
   }
   if(x>231&&x<292&&z>-267&&z< -199){
      const gap=dome(x,z,262,-240,14,12)
      if(gap>.06)coppice(p,10.37-6.14*gap)
      if(z> -222&&z< -205&&abs(x-262)<9.17)coppice(p,6.1+.293*abs(x-262))
   }
   if(z> -874&&z< -855&&x>-5&&x<26){
      const gap=dome(x,z,14,-865,10,9)
      if(gap>.04)coppice(p,9.57-5.13*gap)
   }
   if((x> -491&&x< -186&&z>799&&z<1025)||(x>-44&&x<220&&z>647&&z<902)){
      longCourts(p,x,z)
      if((x>98&&x<139&&z>761&&z<785)||(x>-353&&x<-297&&z>903&&z<931))coppice(p,4.8)
   }else if(x< -668&&x> -919&&z>370&&z<601){
      habit(p,high(west,x,z),high(pockets,x,z),.5+.5*cos(x*.104+z*.086),true)
   }else if(x<174&&x> -37&&z< -863&&z> -1019){
      habit(p,high(young,x,z),high(yard,x,z),.5+.5*cos(x*.147+z*.0607),false)
      collegeWalk(p,x,z)
   }
 }
 return trees
}
