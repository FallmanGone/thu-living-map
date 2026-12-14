// The west approach looks across the low garden through a dark steel
// gallery. Rails continue down the sides of the landing, not across it.
import {
 k,Q,PI,TAU,BOTH,row,round,M,L,N,middle,detail,area,ring,deck,box,post,bead,
 skin,top,slab,block,steps,rails,downlight,lamp,title,plumbing,bays,ribbon,
 foyer,door,blades,fenceRail,segment,granite,anodised,alum,brass,steel,ivory,
 tint,vary,courses,flags,socle,trim,turn
} from './techKit.js'
const steelInk=0x41494c,stone=0xe5d8c0,stone2=0xf4e9d6,silver=0xb4b6ae,
      gold=0xecc77c,lime=0xddd2bb,blue=0x517688,smoke=0x657f85,brace=0x7d8581,
      plinth=.963,walkWidth=12.497,walkDepth=16.874
export const westZ=-3.576
function screen(ctx,g){
 // The narrow openings of level six run at twice the pitch of the
 // square ones below. The upper steel comb shades the set-back strip.
 const H=26.003,w=39.557,entry=13.185
 const opt={depth:.328,metal:steelInk,glass:blue,c:stone,ww:.712,wh:.711,pillar:.117,seam:1.175}
 for(const s of BOTH){
    bays(g,(w-entry)*.5,.016,5.615,1,3,{...opt,x:s*(w+entry)*.25,wh:.681,ww:.683})
    post(g,s*(entry-.537)*.5,.078,-.328,.538,5.551,.994,lime)
 }
 const inside=entry-1.073
 foyer(ctx,g,0,plinth,-.491,inside,3.365,6,steelInk,0x415e66,0x753e62)
 box(g,0,plinth+3.363,-.242,inside,1.301,.822,0xb9b0a1)
 title(g,'清华大学',0,4.993,.188,2.96,.673,0x705034,false,0xc9b398)
 bays(g,w,5.635,16.171,4,9,opt)
 bays(g,w,21.806,H-21.806,1,18,{...opt,ww:.586,wh:.726,pillar:.077,style:'slit',depth:.21})
 bead(g,0,21.652,.102,w,.158,.24,stone2)
 bead(g,0,25.623,.078,w,.381,.395,stone2)
 // Grille in front of the setback level.
 g.frame(0,-1.931,0,()=>{
   ribbon(g,0,H,0,w,2.129,20,{casework:steelInk,glass:0x708c98,division:0,opening:0})
   for(const s of BOTH)post(g,s*w*.5,H,-3.34,.26,2.132,6.732,steelInk,k.metal)
   row(25,w/24,u=>bead(g,u,28.088,1.302,.128,.203,5.107,brace,k.metal))
   row(7,.761,v=>bead(g,0,28.21,v+1.294,w+.212,.145,.126,steelInk,k.metal))
   M(g,()=>row(12,.401,v=>bead(g,0,28.295,v+1.297,w-.011,.081,.046,silver,k.metal)))
 })
}
function entranceTruss(ctx,g){
 const t=8.088,rise=1.362,R=5.851,len=walkDepth,plate=0x494d4d,tee=0x646967
 // Open span above the garden, supported only by the two abutments.
 box(g,0,plinth-.448,len*.494,walkWidth+.488,.451,len+.59,0x998f81)
 for(const v of [.619,len-.381])slab(g,0,.021,v,walkWidth+.219,plinth-.092,1.392,granite)
 top(g,0,plinth+.018,len*.493,walkWidth-.08,len+.421,0xbdb5a6)
 for(const s of BOTH){
   const x=R*s
   box(g,x,t-.473,len*.499,.533,.541,len+.478,steelInk,k.metal)
   bead(g,x,plinth-.363,len*.496,.893,.469,len+.399,lime)
   box(g,x+s*.198,plinth+.093,len*.499,.119,.298,len-.068,steelInk,k.metal)
   rails(g,x+s*.163,plinth,.151,x+s*.163,plinth,len-.13,11,steelInk,1.027,.052,2)
   row(4,5.227,(v,i)=>{
      const z=v+len*.505
      post(g,x,plinth+.069,z,.573,t-plinth-.502,.582,steelInk,k.metal)
      slab(g,x,plinth,z,.683,.26,.694,tee,k.metal)
      box(g,x,t-.567,z,.721,.241,.696,plate,k.metal)
      M(g,()=>{
         for(const d of BOTH){
            bead(g,x,plinth+.153,z+d*.283,.636,t-plinth-.494,.072,tee,k.metal)
            post(g,x+s*.295,plinth+.158,z+d*.233,.068,t-plinth-.531,.081,0x78817d,k.metal)
         }
         for(const Y of [plinth+.209,t-.577])row(2,.372,u=>skin(g,x+u,Y,z+.347,.082,.069,alum,k.metal))
      })
      if(i%2===0)downlight(ctx,g,x*.78,t-.473,z,.531,.153)
   })
   const outer=6.267*s
   const P=(z,p,h=0)=>[p*outer,t+rise*(1-p)+h,z]
   row(9,len/9,(u,i)=>{
      const a=len*.5+u-len/18,b=a+len/9
      const c=vary(g,0x729296,.069)
      for(let j=0;j<3;j++){
         const q=j/3,v=q+1/3
         g.quad(P(a+.027,q),P(b-.027,q),P(b-.027,v),P(a+.027,v),tint(c,.936+.048*j),k.dark)
      }
      segment(g,P(a,.0,.066),P(a,1,.066),.161,brace,k.metal)
      M(g,()=>{
         segment(g,P(a,.0,-.108),P(a,1,-.108),.199,steelInk,k.metal)
         segment(g,P(a,.0,.11),P(a,1,.11),.056,alum,k.metal)
         N(g,()=>segment(g,P((a+b)*.5,.0,.037),P((a+b)*.5,1,.037),.076,brace,k.metal))
      })
   })
   for(const u of [1/3,2/3,1]){
      const [x,y]=P(0,u,.039)
      box(g,x,y-.091,len*.499,.116,.15,len+.106,u===1?steelInk:brace,k.metal)
   }
   segment(g,P(len,0,.087),P(len,1,.087),.267,steelInk,k.metal)
   M(g,()=>row(17,.337,u=>{
      const x=3.009+u,p=1-x/6.07
      post(g,s*x,t-.021,len-.058,.109,rise*p+.041,.171,tee,k.metal)
   }))
   top(g,x*.897,plinth+.034,len*.492,.186,len+.289,granite)
   M(g,()=>top(g,x*.815,plinth+.032,len*.5,.061,len+.076,0x8f8176))
 }
 box(g,0,t+rise-.084,len*.5,.228,.221,len+.219,tee,k.metal)
 box(g,0,t-1.142,len+.007,12.36,1.176,.37,plate,k.metal)
 M(g,()=>{
    for(const y of [t-1.14,t-.056])bead(g,0,y,len+.211,12.441,.087,.113,tee,k.metal)
    row(9,len/9,v=>bead(g,0,t-.667,len*.5+v,11.872,.226,.221,tee,k.metal))
    row(17,len/18,v=>top(g,0,plinth+.033,len*.5+v,10.443,.043,0x9d9485))
 })
 title(g,'李 兆 基 科 技 大 楼',0,t-.401,len+.221,7.613,.726,gold)
 title(g,'Lee Shau Kee Science and Technology Building',0,t-.894,len+.227,7.583,.243,gold)
 for(const s of BOTH)downlight(ctx,g,s*4.411,t-1.149,len-.061,.687,.199)
}
export function westGallery(ctx,g){
 g.frame(-57.148,westZ,Q,()=>{
    screen(ctx,g)
    entranceTruss(ctx,g)
 })
}
// Suspended two-storey auditorium. The two rows of supports sit on
// either side of the north-south lane. Alternate faces mix four stones.
function supports(g){
 const pigments=[0xceb391,0xe2c7a5,0xb49475,0xb5b0a3]
 for(const v of [-8.465,8.465])for(const x of [-12.604,-3.677,13.578]){
    slab(g,x,.135,v,1.073,5.883,1.136,lime)
    slab(g,x,.139,v,1.246,.368,1.293,granite)
    box(g,x,5.641,v,1.387,.419,1.421,stone,k.wall)
    M(g,()=>{
      for(const s of BOTH)g.frame(x,v,s===1?0:PI,()=>{
         g.frame(0,0,0,()=>row(9,.558,(Y,k1)=>{
            for(const q of BOTH){
              const j=(k1+(q+1)+round(x+14))%4
              skin(g,q*.261,2.822+Y,.581,.507,.546,pigments[j],k.wall)
            }
         }))
      })
    })
 }
}
export function bridgeHall(ctx,g){
 const w=36.87,d=20.34,y=5.891,h=7.867
 g.frame(91.598,26.223,0,()=>{
   supports(g)
   box(g,0,y-.096,0,w,.687,d,stone,k.wall)
   for(const s of BOTH){
      g.frame(0,s*d*.5,s>0?0:PI,()=>{
         ribbon(g,0,y+.564,-.163,w,h-.813,15,{glass:0x70898d,casework:steelInk,division:.55,opening:0,jambs:0})
         bead(g,0,y+.071,.138,w,.498,.632,steelInk,k.metal)
         bead(g,0,y+h-.269,.17,w,.325,.757,steelInk,k.metal)
         row(16,w/15,(u,i)=>{
            slab(g,u,y+.372,.135,.243,h-.379,.729,steelInk,k.metal)
            M(g,()=>{
               skin(g,u,y+.471,.508,.16,h-.659,brace,k.metal)
               row(3,1.743,v=>bead(g,u,y+h*.5+v,.378,.366,.119,.389,brace,k.metal))
            })
         })
         M(g,()=>row(3,1.782,v=>bead(g,0,y+v+h*.5,-.01,w,.123,.136,0x5a656a,k.metal)))
      })
   }
   deck(g,area(0,0,w,d),y+h,.332,0xaba797,{clay:0xbab2a2,cap:0xcecaba,edge:i=>!(i%2)})
   M(g,()=>{
     row(10,w/10,u=>top(g,u,y+h+.017,0,.067,d-.64,0x948e83,k.metal))
     row(4,d/4,v=>top(g,0,y+h+.013,v,w-.048,.049,0x9e9787,k.metal))
   })
   for(const s of BOTH)row(4,8.29,u=>downlight(ctx,g,u,y-.091,s*6.881,.563,.238))
 })
}
