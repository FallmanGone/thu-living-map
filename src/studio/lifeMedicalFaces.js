// The medical complex has a high pane over a separate ribbon of
// glazing. Pale square inserts punctuate both sides of every lintel.
// Two rows of louvres on the newer building face the service road.
import {
 BOTH,row,max,k,middle,M,L,slab,skin,bead,post,ribbon,segment,socle,copingLip,trim,lime,
 inkstone,vary,tint
} from './lifeKit.js'
export const medicalBrick=0xb86448,pierBrick=0xbe724e,medTrim=0x443c39,
 glass=0x577785,crest=11.308,foot=1.012,sand=0xd4c5b0
const joint=0xd8b68e,deep=0x834837

export function laboratory(g,w,n,opts={}){
 const {base=foot,H=crest,floors=3,louvres=false,depth=.278,jamb=.496,
   light=glass,c=medicalBrick,piers=pierBrick,weight=.021,face=true,toplight=true}=opts
 const h=H-base,p=w/n,a=h/floors
 g.facade(0,base,-depth,w,h,floors,n,medTrim,0,
    {kind:'brick',style:'normal',glass:light,trim:medTrim,ww:.949,wh:.936})
 row(n+1,p,(u,i)=>{
   const end=i===0||i===n,b=end?jamb*.5:jamb
   const X=u+(end?(i?-.5:.5)*b:0),D=depth+weight
   const colour=vary(g,piers,.039)
   skin(g,X,base,weight,b,h,colour,k.brick)
   for(const s of BOTH){
     const x=X+b*.5*s
     g.quad([x,base,weight],[x,base,-depth-.014],[x,H,-depth-.014],[x,H,weight],deep,k.brick)
   }
   if(!end&&face)middle(g,()=>{
      for(let j=0;j<floors;j++){
         const Y=base+a*j
         skin(g,X,Y+.042,weight+.016,.241,.232,joint,k.stone)
         if(j>0)skin(g,X,Y-.965,weight+.016,.243,.228,joint,k.stone)
      }
      skin(g,X,H-.245,weight+.018,.233,.226,joint,k.stone)
   })
   M(g,()=>{
     for(const s of BOTH)if(!end)skin(g,X+s*(b-.049)*.5,base,weight+.009,.047,h,tint(c,1.115),k.brick)
   })
 })
 for(let j=0;j<floors;j++){
   const Y=base+a*j
   bead(g,0,Y,-depth*.47,w,.316,depth+.044,c,k.brick)
   if(j>0&&toplight){
      bead(g,0,Y-.983,-depth*.491,w,.22,depth+.058,c,k.brick)
      skin(g,0,Y-.788,-depth+.046,w,.073,medTrim,k.metal)
   }
   M(g,()=>{
      skin(g,0,Y+.246,.011,w,.057,tint(c,1.187),k.brick)
      skin(g,0,Y+.319,-depth+.034,w,.061,medTrim,k.metal)
      if(j>0)skin(g,0,Y-.094,-depth+.039,w,.072,medTrim,k.metal)
      row(n,p,u=>{
        for(const s of BOTH)skin(g,u+s*p*.277,Y+.111,-depth+.032,.071,a-.142,0x393535,k.metal)
      })
   })
   if(louvres){
     const m=j===floors-1?4:3
     row(m,.192,v=>bead(g,0,Y+a-(j===floors-1?.494:1.195)+v,.098,w,.068,.274,medTrim,k.metal))
     M(g,()=>row(n,p,u=>post(g,u,Y+a-1.447,.132,.057,1.364,.131,inkstone,k.metal)))
   }
   if(face)L(g,()=>{
     row(n,p,(x,i)=>{
       if(g.rand()>.172)return
       const side=(i+j)%2?1:-1,U=x+p*.318*side,W=max(.241,p*.19-.241)
       const Y0=Y+.439,Y1=Y+a-(j===floors-1?.314:1.031)
       const X=U+W*.5*side,V=U-W*.5*side,t=-depth+.061
       const A=[X,Y0,t],B=[X,Y1,t],C=[V,Y1,t+.392],D=[V,Y0,t+.392]
       g.quad(A,B,C,D,vary(g,light,.161),k.dark)
       for(const [P,F] of [[A,D],[B,C],[C,D]])g.beam(P,F,.037,medTrim,4,k.metal)
     })
   })
 }
 bead(g,0,H-.251,-depth*.47,w,.259,depth+.051,c,k.brick)
 if(base<1.38)socle(g,w,base+.012,0xb8ac99)
}

export function parapetLine(g,w,H=crest){
 copingLip(g,w,H,.774,sand,.039)
 middle(g,()=>{
    skin(g,0,H-.121,.024,w,.091,deep,k.brick)
    bead(g,0,H+.647,.076,w+.077,.103,.218,lime)
 })
}
export function blank(g,w,b=foot,H=crest,c=medicalBrick){
 skin(g,0,b,.009,w,H-b,c,k.brick)
 if(b<1.31)socle(g,w,b+.006,0xb8aa99)
 middle(g,()=>{
   row(2,(H-b)/3,u=>{
     skin(g,0,(H+b)*.5+u-.126,.022,w,.243,tint(c,.915),k.brick)
     M(g,()=>skin(g,0,(H+b)*.5+u+.069,.031,w,.046,tint(c,1.088),k.brick))
   })
 })
}
// Narrow split in the solid brickwork. Different proportions from the
// full laboratory bays on the returns.
export function slit(g,w,H=crest,count=3,opening=.522,X=0){
 const U=X-opening*.5,V=X+opening*.5
 for(const s of BOTH){
   const p=s<0?U:V,len=w*.5-s*p
   g.frame(p+s*len*.5,0,0,()=>blank(g,len,foot,H))
   post(g,p+s*.036,foot,-.198,.088,H-foot,.403,deep,k.brick)
 }
 g.facade(X,foot,-.196,opening,H-foot,count,1,0x613d31,0,
    {glass:0x466372,trim:medTrim,style:'slit',kind:'brick',ww:.914,wh:.889})
 const dy=(H-foot)/count
 row(count-1,dy,y=>{
    bead(g,X,(H+foot)*.5+y-.184,-.081,opening+.048,.362,.199,pierBrick,k.brick)
    middle(g,()=>skin(g,X,(H+foot)*.5+y-.113,.034,.218,.217,joint,k.stone))
 })
 socle(g,opening,foot+.002,0xb8aa99,X,0,.015)
}
function baySkin(g,w){
 ribbon(g,0,foot,-.12,w,6.847,2,{rows:2,casework:medTrim,glass,division:.153,opening:0})
 for(const X of [-w*.5,0,w*.5])post(g,X,foot,.004,.193,6.863,.254,lime,k.stone)
 bead(g,0,4.058,.045,w+.052,.334,.324,sand)
 socle(g,w,foot+.012,0xb5a795)
 M(g,()=>row(3,w*.25,X=>skin(g,X,foot,-.057,.071,6.801,medTrim,k.metal)))
}
// The three eastern ends have a two-storey projecting bay in ivory
// stone. The last floor is tucked behind a smaller green awning.
export function eastEnd(g,w){
 const W=5.864,a=(w-W)*.5
 for(const s of BOTH)g.frame(s*(w-a)*.5,0,0,()=>{
   blank(g,a)
   post(g,-s*(a*.5-.151),foot,.051,.277,10.306,.231,pierBrick,k.brick)
   M(g,()=>skin(g,-s*(a*.5-.314),foot,.079,.081,10.214,deep,k.brick))
 })
 ribbon(g,0,7.712,-.264,W,4.608,3,{casework:medTrim,glass:0x385565,division:.807})
 for(const s of BOTH){
    post(g,s*2.534,7.622,-.031,.592,4.454,.681,medicalBrick,k.brick)
    post(g,s*2.238,7.731,-.013,.108,4.382,.641,deep,k.brick)
    const X=s*(W-.641)*.5
    g.frame(X,.888,-s*.331,()=>baySkin(g,1.938))
 }
 g.frame(0,1.716,0,()=>baySkin(g,4.659))
 slab(g,0,7.793,.868,5.931,.212,2.088,sand)
 const h=8.017,H=8.696
 g.quad([-2.964,h,1.929],[2.964,h,1.929],[2.563,H,-.114],[-2.563,H,-.114],0x8db197,k.metal)
 for(const s of BOTH)g.tri([s*2.964,h,1.928],[s*2.563,H,-.114],[s*2.964,h,-.115],0x78917f,k.metal)
 M(g,()=>row(6,.968,u=>segment(g,[u,h+.036,1.93],[u*.868,H+.032,-.108],.063,0x536b61,k.metal)))
 parapetLine(g,w)
 // End walls rise above the last stretch of ridge.
 for(const s of BOTH){
    const X=s*(w*.5-.172)
    g.frame(X,0,0,()=>{
       segment(g,[0,12.124,.013],[-s*(w*.5-2.692),13.378,.012],.537,pierBrick,k.brick)
       segment(g,[0,12.322,.021],[-s*(w*.5-2.692),13.573,.015],.134,lime,k.stone)
       g.tri([0,12.083,.036],[-s*(w*.5-2.692),13.397,.031],[-s*(w*.5-2.692),12.083,.031],pierBrick,k.brick)
    })
 }
 ribbon(g,0,12.071,-.166,5.244,1.142,3,{casework:medTrim,glass:0x3a505a,division:0})
 bead(g,0,13.212,-.049,5.523,.411,.534,sand)
}
