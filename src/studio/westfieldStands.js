// Grandstands. In the local frame x follows the sideline and +z looks
// onto the track. The upper and lower runs are interrupted by a landing.
import {
  tile,buildings,B,F,PI,Q,BOTH,box,post,level,band,row,bead,segment,flights,face,trim,IRON,WOOD,
  STONE,GLASS,DARK,tint,vary,lamp,min,max,abs,round,ceil,floor
} from './westfieldKit.js'

const concrete=0xb2a58d, sand=0xc5b39c, sandstone=0xd6bfa0, cloud=0xdad2bc, linen=0xf0e7d4
const riser=0xa29781, oak=0x766351, rim=0x80766b, shade=0x5a5855
const patina=0x567b76, teal=0x42615a, steel=0x8e9994, bath=0x658384, frame=0x536068
const carmine=0xbd4436, cherry=0xe1593f, fire=0xd35646,copper=0xaa7143
const brass=0xf3bd56, wheat=0xdec284, ink=0x383d42, bench=17
const words=Array.from('为祖国健康工作五十年')

// The two strips of lamps under the upper rail of a portal still show
// when the stadium lights are off. The glass itself is lightly tinted.
export function wicket(g,x,y,z,w,h,c=bath,n=3,kind=DARK,bars=1){
   const step=w/n
   F(g,x,y,z,w,h,shade,IRON)
   row(n,step,(t,j)=>{
      F(g,x+t,y+.075,z+.024,step-.089,h-.143,vary(g,c,.124),j%4===0?DARK:kind)
   })
   level(g,146,()=>{
      row(n+1,step,x0=>post(g,x0+x,y,z+.072,.069,h,.071,steel))
      for(let j=1;j<=bars;j++)bead(g,x,y+h*j/(bars+1),z+.081,w,.068,.087,steel,IRON)
      box(g,x,y-.054,z+.117,w+.252,.089,.244,sandstone)
   })
}
export function rails(g,x,y,z,L,h=.965,c=teal,pitch=1.512,pickets=false){
   const n=max(1,round(L/pitch)),p=L/n
   box(g,x,y+h-.046,z,L+.043,.072,.074,c,IRON)
   level(g,184,()=>{
      box(g,x,y+h*.382,z,L,.047,.046,c,IRON)
      row(n+1,p,u=>post(g,x+u,y,z,.083,h,.078,c))
   })
   if(pickets)level(g,84,()=>{
      row(n,p,X=>row(5,p/6,U=>F(g,x+X+U,y+.053,z+.017,.034,h-.072,c,IRON)))
   })
}
// A seat is no more than a pressed curved back and the overhanging lip
// of the pan. The cheaper long strip survives in a district view.
export function seats(ctx,g,x,y,z,width,colour=cherry,pitch=.564){
   const n=max(1,floor(width/pitch)),count=min(9,n),sets=ceil(n/count)
   function one(o){
      level(o,-184,()=>{
         // At a distance, preserve each row's gap at the stairs and its
         // wide band of colour. The chairs still cast the same shadow.
         const d=pitch*count*.491
         o.quad([-d,.147,.207],[d,.147,.207],[d,.354,-.183],[-d,.354,-.183],colour,bench)
         F(o,.0,.117,-.18,d*2,.241,tint(colour,.827),bench)
      })
      level(o,184,()=>row(count,pitch,(u,i)=>{
         const c=vary(o,colour,.062),d=pitch*.468
         o.quad([u-d,.191,.194],[u+d,.191,.194],[u+d,.213,-.146],[u-d,.213,-.146],c,bench)
         F(o,u,.119,.194,d*2,.078,tint(c,.799),bench)
         o.quad([u-d,.203,-.137],[u+d,.203,-.137],[u+d*.89,.399,-.183],[u-d*.89,.399,-.183],tint(c,.923),bench)
         level(o,84,()=>{
            o.quad([u-d,.126,.188],[u-d,.203,-.13],[u+d,.203,-.13],[u+d,.126,.188],tint(c,.704),bench)
            post(o,u,.009,0,.271,.145,.192,rim)
            o.flat(u,.401,-.168,d*1.741,.049,tint(c,1.191),0,bench)
         })
      }))
   }
   const s=width/(sets*count*pitch)
   if(s<.76&&sets>1){
      // Shorter gaps between stairs.
      row(sets,width/sets,u=>seats(ctx,g,x+u,y,z,width/sets-.017,colour,pitch))
   }else{
      const key='seat '+colour+'/'+count+'/'+pitch
      row(sets,width/sets,u=>ctx.repeat(key,one,g,x+u,y,z,0,s))
   }
}

const y0=2.824,h=.416,N=20,front=9.734
const t=.853,mid=8,walk=1.437
const yt=i=>y0+i*h
const zt=i=>front-i*t-(i>=mid?walk:0)
const top=yt(N)
function stair(g,x,width,y,z,n,dy,d,c=sand,k=STONE,cuts=true){
   for(let i=0;i<n;i++){
      const Y=y+i*dy,Z=z-i*d
      F(g,x,Y,Z,width,dy+.003,tint(c,.881),k)
      g.flat(x,Y+dy,Z-d/2,width,d+.002,vary(g,c,.047),0,k)
      if(cuts)level(g,146,()=>{
         g.flat(x,Y+dy+.009,Z-.061,width,.099,tint(c,1.156),0,k)
      })
   }
}
function aperture(g,x,w){
   const y=yt(mid),z=zt(mid),run=3.143
   box(g,x,y,z-run/2,w-.086,.064,run,shade,IRON)
   for(const s of BOTH){
      const X=x+s*w*.5
      // Two inclined cheeks close the flank of the stair hole.
      g.frame(X,z,-Q,()=>{
         face(g,[[0,y],[run,y],[run,y+1.721]],[],.019,concrete,STONE)
         bead(g,run*.5,y+1.831,.0,run+.15,.138,.119,cloud)
      })
      box(g,X,y+.05,z-run*.5,.139,1.797,run,concrete)
   }
   F(g,x,y,z-run,w,1.711,0x393735,STONE)
   box(g,x,y+1.799,z-run/2,w+.211,.117,run+.168,cloud)
   box(g,x,y+1.864,z-run/2,w+.257,.116,run+.29,0x7f9492,IRON)
   rails(g,x,y,z+.079,w+.127,.859,patina,1.053)
}
function planeSteps(g,x,w,style=0){
   const hue=style===2?0xded9cf:style===1?0xcfc8b2:0xb0a48e
   // One strip for distant views. At pedestrian scale the seated rows
   // have actual risers and short companion flights twice as fine.
   level(g,-184,()=>{
      g.quad([x-w/2,y0,front],[x+w/2,y0,front],[x+w/2,top,zt(N)],[x-w/2,top,zt(N)],hue,STONE)
      row(13,1,(u,i)=>{
         const a=(i+.321)/13
         g.flat(x,y0+(top-y0)*a+.051,front-(front-zt(N))*a,w,.163,tint(hue,.877),0,STONE)
      })
   })
   level(g,184,()=>{
      const stairs=style===2,space=stairs?1.56:1.213
      const wide=w-space
      for(const [start,count] of [[0,mid],[mid,N-mid]]){
         const y=yt(start),z=zt(start)
         if(wide>.075){
             stair(g,x-space*.5,wide,y,z,count,h,t,hue)
         }
         stair(g,x+wide*.5,space,y,z,count*2,h/2,t/2,stairs?hue:0xd1bfa3,STONE,false)
      }
      g.flat(x,yt(mid),zt(mid)+walk/2,w,walk,hue,0,STONE)
   })
}
function backSteps(g,L,D){
   band(g,0,0,L,[
      [top-.022,zt(N)],[top,zt(N),cloud],[top,-D+.037,concrete],[top+.837,-D+.037,concrete],
      [top+.895,-D+.064,sand],[top+.901,-D-.039,cloud],[top+.841,-D-.133,sand]
   ])
   box(g,0,top+.818,-D+.126,L+.156,.174,.523,cloud)
   for(const s of BOTH){
      g.frame(s*L/2,0,Q,()=>{
         const A=[[-D,.011],[front,.011],[front,y0],[zt(N),top],[-D,top]]
         face(g,A,[],-.007*s,sand,STONE)
         const v=[front,y0+.539,0],q=[zt(N),top+.564,0]
         g.quad([front,y0-.03,0],v,q,[zt(N),top-.013,0],concrete,STONE)
         segment(g,v,q,.197,cloud)
         level(g,146,()=>g.frame(0,0,s>0?PI:0,()=>{
            for(let i=0;i<6;i++){
               const z=3.52-i*2.449
               B(g,-z*s,.118,.068,.411,2.887-i*.073,.193,cloud,.021)
               wicket(g,(1.21-z)*s,1.184,.062,1.818,1.362,bath,2)
            }
            bead(g,.327*s,.327,.058,19.739,.281,.179,concrete)
         }))
      })
   }
}
function baseline(g,x,w,door=false){
   if(door){
      const W=2.695
      for(const s of BOTH){
         const x0=x+s*(w+W)*.25
         F(g,x0,0,front,(w-W)/2,y0,cloud,STONE)
         post(g,x+s*W/2,.082,front-.133,.114,y0-.095,.281,concrete,STONE)
         if(w>5.067)wicket(g,x0,1.019,front+.027,(w-W)*.312,1.234)
      }
      F(g,x,.14,front-.313,W,y0-.216,0x434445,IRON)
      box(g,x,.026,front-.018,W+.248,.218,.752,concrete)
      box(g,x,y0-.201,front-.046,W+.333,.222,.841,sandstone)
      level(g,146,()=>{
         row(2,1.204,q=>wicket(g,x+q,.229,front-.193,1.111,1.941,bath,1))
         box(g,x,2.379,front+.071,1.796,.101,.263,linen,6)
      })
   }else{
      F(g,x,.002,front,w,y0,cloud,STONE)
      wicket(g,x,1.059,front+.017,w*.736,1.221,0x768480,4,DARK)
      box(g,x,.116,front+.061,w,.377,.139,sand)
   }
   post(g,x-w/2,.055,front+.037,.236,y0,.121,sand,STONE)
}
function banner(g,x,text){
   g.frame(x,.011,0,()=>{
      const y=yt(11)-.084
      for(const s of BOTH)post(g,s*1.325,y-.423,0,.126,4.472,.121,ink)
      box(g,0,y,.101,3.594,3.783,.172,0xae4f45,IRON)
      F(g,0,y+.086,.191,3.42,3.581,0xcb4e3f,WOOD)
      level(g,267,()=>g.sign(text,0,y+1.874,.209,2.946,2.94,0xfff0d6))
      level(g,146,()=>trim(g,0,y+.103,.197,3.383,3.557,.051,0xe49763,.048,IRON))
   })
}
function backFacade(ctx,g,L,D,east){
   // Reverse side seen from the courts. An inset continuous band of windows
   // on the scoring-garden side, paired slots below the gold lettering.
   g.frame(0,-D,PI,()=>{
      const bays=25,t=L/bays
      const warm=east?0xd0c6b4:0xd9cbae
      F(g,0,.045,0,L,top+.856,warm,STONE)
      row(bays,t,(x,i)=>{
         const gate=east?[3,12,21].includes(i):[1,5,19,23].includes(i)
         if(gate){
            B(g,x,.19,.173,4.813,3.513,.392,concrete,.057)
            row(3,1.338,t=>wicket(g,x+t,.251,.388,1.296,3.203,0x648584,2,GLASS))
            box(g,x,3.566,.764,5.738,.197,1.618,cloud)
            flights(g,x,.332,5.412,.122,.277,1,.521,sand)
            lamp(ctx,g,x,3.445,1.121,.739)
            g.threshold(x,.813,3.461,1.873,0,2.86,2)
         }else{
            wicket(g,x,1.018,.028,4.864,2.093,bath,4,east?DARK:GLASS)
         }
         if(east||i<9||i>15){
            wicket(g,x,5.482,.028,5.112,2.796,bath,4,i%3?DARK:GLASS,2)
         }
         B(g,x+t*.5-.036,.146,.071,.463,10.584,.279,concrete,.033)
         level(g,146,()=>{
            bead(g,x,4.096,.191,t-.047,.087,.091,sand,STONE)
            bead(g,x,8.784,.192,t-.047,.143,.101,cloud,STONE)
         })
      })
      box(g,0,3.783,.113,L,.441,.677,concrete)
      box(g,0,4.152,.159,L,.214,.751,cloud)
      box(g,0,10.799,.179,L,.296,.505,sand)
      if(!east){
         B(g,0,4.225,.391,44.738,6.594,.877,0xe1d7c1,.069)
         row(10,4.312,x=>{
            for(const s of BOTH)wicket(g,x+s*.721,5.344,.851,.776,2.994,0x475864,1,DARK)
         })
         box(g,0,4.135,.591,44.964,.322,1.618,concrete)
         B(g,0,8.463,.911,45.23,2.289,.353,0xe5dcc9,.041)
         row(10,4.301,(x,i)=>{
            g.sign(words[i],x,9.694,1.098,1.931,1.450,0xb88238)
            level(g,146,()=>g.sign(words[i],x-.042,9.752,1.117,1.908,1.425,0xf1bb54))
         })
         // Main doors in the shadow of the central return.
         box(g,0,.067,.296,23.669,.383,1.441,sand)
         row(6,2.839,x=>wicket(g,x,.451,.137,2.634,3.178,bath,3,GLASS))
         box(g,0,3.499,.637,24.036,.315,1.973,concrete)
         box(g,0,3.776,.662,24.237,.141,2.197,cloud)
         row(4,6.18,x=>{
            B(g,x,.449,1.055,.469,3.172,.537,cloud,.029)
            lamp(ctx,g,x,3.262,.88,.735)
         })
         flights(g,0,1.071,23.587,.109,.456,2,.893,cloud)
         g.threshold(0,1.97,8.324,1.998,0,3.201)
      }
   })
}
function speaker(g){
   box(g,0,.0,0,.096,1.325,.094,frame,IRON)
   box(g,0,.669,.027,.816,.981,.589,shade,IRON)
   F(g,0,.731,.331,.689,.869,0x3a4143,IRON)
   level(g,105,()=>{
      for(const s of BOTH)post(g,s*.461,.545,0,.057,1.234,.076,steel)
      box(g,0,1.777,0,1.012,.069,.773,steel,IRON)
   })
}
function press(ctx,g,D){
   // The crest is flat, with eleven tall exposed cantilevers behind it.
   const span=41.412,L=span/10,Y=14.613,z=-5.321
   box(g,0,top-1.816,-D+.974,span,5.411,2.431,0xe1d4bc)
   box(g,0,Y-2.816,z-2.53,span,.722,4.474,sand)
   row(11,L,(x,i)=>{
      post(g,x,top-.588,-D+.155,.399,Y-top+.673,.489,sandstone,STONE)
      g.frame(x,0,Q,()=>{
         const A=[-D-.961,top+.109],B=[z+4.132,Y-.149]
         // Cantilever tapered toward the track.
         const panel=[A,[z-2.084,Y-1.191],[z+4.132,Y-.458],B,[-D-.961,Y-.107]]
         for(const s of BOTH)face(g,panel,[],s*.173,0xc4b398,STONE)
         for(let j=0;j<panel.length;j++){
            const [u,v]=panel[j],[a,b]=panel[(j+1)%panel.length]
            g.quad([u,v,-.172],[a,b,-.172],[a,b,.172],[u,v,.172],concrete,STONE)
         }
      })
      if(i!==10){
         g.frame(x+L/2,-D-.338,PI,()=>wicket(g,0,Y-3.373,0,L-.573,1.575,bath,3))
         wicket(g,x+L/2,Y-2.083,-D+2.207,L-.546,1.565,bath,3,GLASS)
      }
   })
   box(g,0,Y-.236,z-.217,span+.999,.421,10.513,cloud)
   box(g,0,Y-.211,z+4.987,span+1.037,.524,.449,0xe1d2be)
   box(g,0,Y-.248,-D-.284,span+.984,.54,.672,sand)
   box(g,0,Y+.132,z-.217,span+.844,.131,10.423,0xa19989)
   level(g,184,()=>{
      row(10,L,x=>{
         box(g,x,Y+.263,z-.228,L-.061,.109,10.215,vary(g,0xae9d8a,.052))
         box(g,x,Y-.351,z+2.738,1.796,.123,.381,linen,17)
      })
      rails(g,0,Y+.352,-D+.091,span,.502,steel,1.97)
   })
   row(4,11.681,x=>ctx.repeat('stands speaker',speaker,g,x,Y+.361,z+4.633))
   row(9,3.582,x=>{
      box(g,x,7.211,.616,3.474,.461,.708,0x706053,WOOD)
      box(g,x,7.653,.674,3.492,.071,.799,0x957456,WOOD)
   })
   // A gap for the officials' table separates the two banks of red seats.
   for(const i of [2,3,4,5,6,11,12,13,14,15,16,17]){
      for(const s of BOTH){
         seats(ctx,g,s*8.546,yt(i+1)+.018,zt(i)-.576,15.425,i%3===0?fire:carmine)
      }
   }
   rails(g,0,yt(mid),zt(mid)+.867,37.639,.989,teal,1.72,true)
   for(const s of BOTH){
      g.frame(s*17.866,zt(mid),Q,()=>{
         segment(g,[0,yt(mid)+.968,0],[mid*t,yt(0)+.963,0],.076,patina)
         segment(g,[0,yt(mid)+.968,0],[-(N-mid)*t,top+.967,0],.076,patina)
         row(10,t*2,(u,i)=>{
            const j=i*2
            post(g,zt(j)-zt(mid),yt(j),0,.068,.963,.078,patina)
         })
      })
   }
}
function stand(ctx,b,east){
   const g=tile(ctx,b,'b'+b.i+' grandstand',126)
   const D=b.w/2,L=b.d,n=12,d=L/n
   g.frame(0,0,east?Q:-Q,()=>{
      row(n,d,(x,i)=>{
         planeSteps(g,x,d,east?1:i===5||i===6?2:0)
      })
      let from=-L/2
      function between(to){
         const gap=to-from,panels=max(1,round(gap/5.108))
         if(gap>.25)row(panels,gap/panels,u=>baseline(g,(from+to)/2+u,gap/panels))
         from=to
      }
      for(const x of east?[-79.121,79.871]:[-51.56,-8.614,14.33,79.522]){
         between(x-2.175)
         baseline(g,x,4.35,true)
         g.threshold(x,front+.449,2.571,1.748,0,2.656,2)
         from=x+2.175
      }
      between(L/2)
      box(g,0,y0-.043,front+.096,L,.167,.329,cloud)
      for(const s of BOTH){
         const n=6,T=L/n
         row(3,T,(x,i)=>{
            const X=x+s*L*.25
            if(east||abs(X)>22)aperture(g,X,3.113)
         })
      }
      backSteps(g,L,D)
      backFacade(ctx,g,L,D,east)
      if(east){
         row(10,15.736,(x,i)=>banner(g,x,words[i]))
         row(6,30.097,x=>ctx.repeat('stands speaker',speaker,g,x,top+.182,-D+.91))
      }else press(ctx,g,D)
   })
   g.emit()
}
export function eastStands(ctx){
   stand(ctx,buildings[648],true)
   stand(ctx,buildings[652],false)
}
