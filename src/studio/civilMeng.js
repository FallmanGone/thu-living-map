// The two long sides of Meng Minwei Humanities are different in plan.
// The west elevation follows a third bearing and faces Xuetang Road.
// Seven tall stepped recesses lead the eye to the gold corner lettering.
import {
 shop,k,level,M,L,N,PI,Q,TAU,BOTH,sin,cos,min,max,abs,round,ceil,floor,hypot,port,row,ring,area,
 arc,along,list,pick,put,block,turn,orb,rect,face,reveal,panel,box,slab,skin,top,bead,post,ribbon,
 roof,board,door,parapet,coping,downlight,label,glyphs,seams,rails,steps,condensers,roofHatch,lamp,
 ash,grey,sand,grout,steel,slate,ivory,alum,ink,bronze,chrome,putty,brass,limestone,tint,vary,zinc,blend
} from './civilKit.js'
import {strip,gutter} from './civilGarden.js'
const corners=[[-46.08,-12.02],[-42.16,16.97],[-23.66,15.68],[45.41,16.97],[46.08,-15.72],[-13.51,-16.97]]
const floorY=.452,belly=7.535,wallH=21.604,capH=22.19
const shell=0xd7a37e,peach=0xd8a885,porcelain=0xe4b998,shade=0xb67c59,shadow=0x93654d,
 chestnut=0x935b34,honey=0xc78136,oak=0xae6934,bronzeDark=0x6e4d39,greyBlue=0x537280,
 line=0x443c38,frame=0x45403e,jade=0x52636c,slabC=0xb39884,charcoal=0x33383b,gold=0xf8c967
// Fine vertical limestone courses alternate between narrow strips and
// long ashlar blocks. Their horizontal joints do not cross the columns.
function ashlar(g,x,y,z,w,h,c=shell,p=.654){
 panel(g,x,y,z,w,h,c)
 const n=max(1,round(w/p)),s=w/n
 level(g,146,()=>row(n-1,s,u=>skin(g,x+u,y,z+.019,.018,h,tint(c,.854),k.wall)))
 L(g,()=>{
   row(n,s,(u,i)=>{
      const step=i%5===0?1.368:i%3===0?1.024:1.181
      for(let q=y+.319+(.748*i+.168*x+18)%1.15;q<y+h;q+=step){
         skin(g,x+u,q,z+.014,s,.018,tint(c,.836),k.wall)
         if(g.rand()<.097&&q+step<y+h)skin(g,x+u,q+.043,z+.008,s-.033,step-.079,vary(g,c,.059),k.wall)
      }
   })
 })
}
function wood(g,x,y,z,w,h,d,c=oak){
 slab(g,x,y,z-d*.5,w,h,d,c,k.wood)
 M(g,()=>{
   row(max(1,round(w/.254))-1,w/max(1,round(w/.254)),u=>skin(g,x+u,y,z+.012,.013,h,tint(c,.652),k.wood))
   row(3,h*.25,v=>skin(g,x,y+h*.5+v,z+.013,w,.021,tint(c,.724),k.wood))
 })
}
function window(g,x,z,w,y,h,n=1){
 ribbon(g,x,y,z,w,h,n,{casework:frame,rows:3,division:.691,opening:.047,bar:.073,jambs:0,glass:vary(g,greyBlue,.076)})
 M(g,()=>{
    row(2,h/3,v=>bead(g,x,y+h*.5+v-.233,z+.031,w,.392,.154,0x676468,k.metal))
    for(const s of BOTH)post(g,x+s*(w*.5-.031),y,z+.046,.078,h,.129,frame,k.metal)
    row(n-1,w/n,v=>post(g,x+v,y,z+.05,.086,h,.146,frame,k.metal))
 })
}
function seven(g,w){
 const pitch=3.534,hole=2.121,bottom=belly+1.667,topY=capH-1.461
 const first=-11.929
 let cursor=-w*.5
 for(let i=0;i<7;i++){
    const x=first+i*pitch,p=x-hole/2,q=x+hole/2,z=-1.281
    ashlar(g,(p+cursor)*.5,belly,0,p-cursor,capH-belly)
    ashlar(g,x,belly,0,hole,bottom-belly)
    ashlar(g,x,topY,0,hole,capH-topY)
    window(g,x+.128,z,hole-.126,bottom,topY-bottom)
    top(g,x,bottom,z*.5,hole,-z,0xf3c19d)
    top(g,x,topY,z*.5,hole,-z,shade)
    for(const s of BOTH){
       const u=x+s*hole*.5
       g.quad([u,bottom,0],[u,topY,0],[u,topY,z],[u,bottom,z],s===1?shade:shadow,k.wall)
    }
    for(let j=0;j<3;j++){
       const a=p+.074+j*.129,c=-.316-j*.291
       post(g,a,bottom,c,.237,topY-bottom,.386,tint(peach,.951-j*.043))
       M(g,()=>{
          skin(g,a,bottom,c+.203,.171,topY-bottom,tint(shell,1.111-j*.096),k.wall)
          skin(g,a+.119,bottom,c+.192,.027,topY-bottom,shadow,k.wall)
       })
    }
    cursor=q
 }
 ashlar(g,(cursor+w*.5)*.5,belly,0,w*.5-cursor,capH-belly)
 // Thin cast lettering stands proud of a darker backing, no painted board.
 const x=w*.5-2.408,y=capH-4.813
 level(g,267,()=>{
    glyphs(g,'蒙民伟人文楼',x+.031,y-.054,.036,.857,7.107,0x785027,true)
    glyphs(g,'蒙民伟人文楼',x,y,.083,.855,7.092,gold,true)
 })
}
function west(ctx,g,w){
 seven(g,w)
 const p=2.237,d=4.884,doorX=1.874
 box(g,0,belly-.119,-2.788,w,.131,5.611,oak,k.wood)
 // A deep, double-height loggia. Its left stone pier is detached from
 // the glass, while the other merges into the south return.
 for(const s of BOTH){
    const x=s<0?-9.318:w*.5-1.232,b=s<0?1.103:2.419
    slab(g,x,.021,-.622,b,belly-.017,1.497,shell)
    ashlar(g,x,.034,.144,b,belly-.028,peach)
    if(s>0)slab(g,x,.057,-2.795,b,belly-.046,4.431,shade)
 }
 const h=belly-floorY
 g.frame(doorX,-d,0,()=>{
    ribbon(g,0,floorY-.033,.035,19.87,h+.033,13,{casework:charcoal,glass:0x466374,rows:2,division:.729,opening:0})
    door(g,0,floorY,.197,4.006,2.566,{n:4,trim:steel,glass:0x334c58,sash:0})
    // Segmented drum of the revolving door and the ring on its canopy.
    const points=arc(0,.167,1.375,.026,PI-.026,10)
    ring(g,points,(length,j)=>{
       panel(g,0,floorY,.01,length+.039,2.563,j%3===0?0x43616d:0x334752,k.dark)
       M(g,()=>post(g,length/2,floorY,.027,.049,2.571,.079,steel,k.metal))
    },false)
    g.cyl(0,floorY+2.547,.233,1.456,1.431,.278,0x565553,18,k.metal)
    M(g,()=>g.cyl(0,floorY+2.511,.231,1.453,1.454,.064,alum,18,k.metal))
    for(const x of [-7.341,-4.771,4.736,7.403]){
       wood(g,x,floorY,.564,1.311,h,.742,x<0?honey:oak)
       downlight(ctx,g,x,belly-.137,2.293,.251,.155)
    }
    for(const s of BOTH){
       door(g,s*3.173,floorY,.219,1.664,2.647,{trim:steel,glass:0x3c5760,sash:0})
       slab(g,s*2.707,3.007,.23,2.784,.108,.414,steel,k.metal)
    }
    downlight(ctx,g,.156,belly-.138,3.178,.693,.219)
    level(g,84,()=>row(6,.487,v=>bead(g,.087,belly-.178,2.156+v,15.961,.048,.073,chestnut,k.wood)))
 })
 slab(g,.044,.002,-2.216,w-.249,floorY-.006,5.794,0xb18b68)
 strip(g,.046,-2.29,w-.477,5.49,floorY+.008,0xb28561,0,true)
 top(g,doorX,floorY+.041,-2.193,7.886,1.901,0x584636,k.metal)
 steps(g,1.493,.646,w-3.411,floorY,2,.425,.076,.131,0xc9a786)
}
function bottom(g,w,z,n,x=0){
 const h=belly-floorY,b=w/n
 ribbon(g,x,floorY-.015,z,w,h,n*3,{casework:frame,rows:2,division:.558,opening:.022,
     glass:0x4d6c72,jambs:0})
 row(n+1,b,(u,i)=>{
    const X=x+u
    wood(g,X,floorY,z+.315,i===0||i===n?.689:1.094,h,.568,i%3===1?honey:oak)
 })
 M(g,()=>row(n,b,u=>bead(g,x+u,2.348,z+.076,b-.336,.118,.147,steel,k.metal)))
 slab(g,x,.005,z+.134,w,.468,.398,slabC)
}
function southern(ctx,g,w){
 const corner=10.225,extent=w-corner,offset=-corner*.5
 const z=-.057,d=3.923,u=-w*.5,v=w*.5-corner
 // Broad, folded eave and the continuous low balustrade along the terrace.
 box(g,offset,capH-.556,-d*.5,extent,.574,d+.358,shell)
 box(g,offset,capH-.616,-d*.5,extent,.074,d+.214,oak,k.wood)
 box(g,offset,belly-.672,-d*.5,extent,.713,d+.431,shade)
 top(g,offset,belly+.056,-d*.5,extent,d+.198,slabC)
 rails(g,u+.063,belly+.042,.092,v-.125,belly+.042,.092,29,steel,.977,.036,4)
 wood(g,v-.394,belly,.316,.736,capH-belly,4.487,honey)
 post(g,v+.347,belly-.633,.009,.756,capH-belly+.643,.418,shell)
 const cells=19,p=(extent-1.338)/cells
 for(let i=0;i<cells;i++){
   const x=u+.483+(i+.5)*p
   window(g,x,-d,p-.217,belly+.387,capH-belly-1.568,2)
   slab(g,x-p*.5,belly+.022,-d+.837,.609,capH-belly-1.184,2.042,shell,k.wall)
   M(g,()=>{
     post(g,x-p*.5+.173,belly+.042,-d+1.298,.268,capH-belly-1.188,1.157,shade)
     ashlar(g,x-p*.5,belly+.014,-d+1.866,.598,capH-belly-1.18,peach)
   })
 }
 panel(g,offset,belly,-d-.113,extent,capH-belly,shell)
 bottom(g,extent,-2.013,12,offset)
 // East end returns flush. A narrow portal opens on the lane to the lab.
 const x=w*.5-corner*.5
 ashlar(g,x,belly,-.007,corner,capH-belly,peach)
 for(const s of BOTH){
    const u=x+s*2.404
    window(g,u,.052,2.963,belly+.897,capH-belly-2.171,1)
    for(const q of BOTH)post(g,u+q*1.631,belly+.68,.149,.241,capH-belly-1.96,.356,shell)
 }
 ribbon(g,x,floorY,-.317,corner,belly-floorY,6,{casework:frame,glass:greyBlue,rows:2})
 door(g,x,floorY,.039,3.761,2.741,{n:4,trim:line,glass:jade})
 box(g,x,3.853,.502,5.711,.186,1.937,oak,k.wood)
 downlight(ctx,g,x,3.879,.869,.544,.171)
 label(g,'人文学院',x+3.264,2.508,.09,1.167,.716)
 steps(g,x,0,7.417,floorY,2,.391,1.449,.126,limestone)
}
function northEast(g,w,i){
 const n=i===3?8:i===4?15:8,p=(w-.766)/n
 ashlar(g,0,belly,-1.096,w,capH-belly,shell)
 const rise=capH-belly
 for(const s of BOTH){
    const m=s>0?1.017:1.109
    slab(g,0,s>0?capH-m:belly-.019,-.621,w+.139,m,1.472,shell)
    ashlar(g,0,s>0?capH-m:belly-.019,.132,w,m,peach)
 }
 row(n,p,(x,j)=>{
    const b=i===3?p*.598:p*.724
    if(i===5&&j===3||i===4&&j===5)ashlar(g,x,belly+.913,.125,p,rise-1.919,peach)
    else{
       window(g,x,-.971,b,belly+1.04,rise-1.996,i===3?1:2)
       if(i===3)post(g,x-.793,belly+1.023,-.413,.139,rise-1.958,.967,shade)
    }
 })
 row(n+1,p,(x,j)=>{
    const b=i===3?.401*p:.278*p
    slab(g,x,belly+.897,-.469,b,rise-1.824,1.158,shell)
    ashlar(g,x,belly+.948,.121,b,rise-1.921,shell)
 })
 bottom(g,w,-.789,n)
}
function courthouse(ctx,g){
 const h=wallH+.018
 roof(g,corners,h,0x999189)
 g.cap([corners],belly-.037,0x9d7352,k.wood)
 ring(g,corners,(w,i)=>{
   parapet(g,w,wallH,capH-wallH,shell,{d:.298,cap:0x806f62,t:.083,z:-.097})
   if(i===0)west(ctx,g,w)
   if(i===1){
     ashlar(g,0,belly,0,w,capH-belly,peach)
     bottom(g,w,-1.531,5)
     // Only a small setback beside the square orange entrance column.
     ashlar(g,-w*.5+1.918,.016,.018,3.836,belly,shell)
     box(g,3.124,belly-.48,.211,w-6.864,.566,1.126,shade)
     rails(g,-2.871,belly+.043,.617,w*.5,belly+.043,.617,7,steel,.961,.041,4)
   }
   if(i===2)southern(ctx,g,w)
   if(i>2)northEast(g,w,i)
 })
 const foot=corners.map(([u,v])=>[u*.861,v*.843])
 g.slab([foot],.031,belly-.076,0x423a35,k.wall)
 // Solid returns where the ground-floor glazing pulls away from a corner.
 for(let i=1;i<corners.length;i++){
    const [x,z]=corners[i],p=[x*.956,z*.871]
    port(g,p,[x,z],w=>wood(g,0,floorY,.18,w+.047,belly-floorY,.571,i===2?honey:oak))
 }
}
function services(ctx,g){
 const h=wallH+.031
 // A large rooflight over the main hall, and the recessed service
 // rectangle to its east. Several plant rows face away from the court.
 for(const [x,z,w,d,n] of [[-6.48,-.168,8.564,11.637,6],[23.441,.074,15.121,9.121,9]]){
    slab(g,x,h,z,w,.403,d,gray)
    top(g,x,h+.419,z,w-.201,d-.218,steel,k.metal)
    if(x<0){
       for(const s of BOTH){
          const X=w*.5-.269
          row(n,d/n,u=>{
             const a=z+u-d/n*.44,b=z+u+d/n*.44
             g.quad([x+s*X,h+.523,a],[x+s*X,h+.523,b],[x,h+1.628,b],[x,h+1.628,a],vary(g,0x62818a),k.dark)
          })
          row(n+1,d/n,u=>g.beam([x+s*X,h+.541,z+u],[x,h+1.634,z+u],.074,alum,4,k.metal))
          bead(g,x+s*X,h+.456,z,.131,.156,d,zinc,k.metal)
       }
       slab(g,x,h+1.61,z,.148,.107,d,alum,k.metal)
    }else{
       const c=0x525756
       row(12,w/13,u=>top(g,x+u,h+.446,z,w/13-.098,d-.528,c,k.metal))
       M(g,()=>row(34,d/35,v=>bead(g,x,h+.454,z+v,w-.318,.034,.069,0x737677,k.metal)))
       for(const s of BOTH){
          bead(g,x,h+.304,z+s*(d*.5-.071),w,.363,.197,putty)
          slab(g,x+s*(w*.5-.076),h+.381,z,.166,.281,d,putty)
       }
    }
 }
 roofHatch(g,-30.194,h,1.112,9.233,11.829,1.337,slabC,ash,Q)
 roofHatch(g,10.681,h,-.453,4.528,9.661,1.583,ash,0x8b8178,-Q)
 for(const [x,z,n,a,q] of [[-17.477,-6.235,4,Q,.974],[-15.503,-6.171,4,Q,.983],
   [-17.422,1.053,5,Q,.977],[-15.476,1.143,5,Q,1.002],[-12.482,-9.682,3,0,.843],
   [2.097,-3.177,5,Q,1.121],[2.158,4.371,3,Q,.914],[8.689,-8.024,4,0,.946],
   [4.213,-8.138,2,0,1.076],[21.461,-10.383,4,0,.883],[37.814,-8.486,5,Q,.916],
   [34.739,-10.341,3,0,1.009],[39.032,3.217,4,Q,.927],[-22.998,6.337,3,0,.791]]){
   condensers(ctx,g,x,h,z,n,a,q)
 }
 M(g,()=>{
   const pipes=[[-29,8.241],[-12.389,8.241],[-12.389,6.413],[4.217,6.416],
       [4.217,9.314],[32.688,9.314],[32.688,-10.938],[40.323,-10.938]]
   ring(g,pipes,w=>{
      slab(g,0,h+.037,0,w+.412,.328,.466,0xacaa9e,k.metal)
      row(max(1,round(w/2.217)),w/max(1,round(w/2.217)),u=>top(g,u,h+.371,0,.069,.476,steel,k.metal))
   },false)
 })
}
const gray=0x958776
export function humanities(ctx){
 const g=shop(ctx,445)
 courthouse(ctx,g)
 services(ctx,g)
 g.emit()
}

