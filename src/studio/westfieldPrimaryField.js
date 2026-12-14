// Behind the racecourse. Old equipment stores at the southern kerb and
// the three wings of the school farm in the northwestern corner.
import {
  plate,paving,carpet,box,post,PI,Q,TAU,BOTH,B,F,row,level,segment,dot,bead,plumbing,slope,
  flatRoof,gable,lamp,vary,tint,pick,sin,cos,abs,round,STONE,WOOD,IRON,DARK,brick,tree,gardenAt,
  boundary,settee
} from './westfieldKit.js'
import {
  schoolLot,air,classDoor,casement,steel,chrome,copper,slate,ivory,stucco,oxide,blue,lead,charcoal,
  railing
} from './westfieldPrimaryKit.js'
import {stairs,slantRail,plaza,vent} from './westfieldModern.js'
import {edging,hedge} from './westfieldYard.js'

const soil=0x755940,bed=0x995f45,steelBlue=0x657c89
const honey=0xc7884b,red=0xc13d35,wine=0x932f31,wood=0x864330,metal=0x5c6665
const leaf=0x79934b,sage=0x61834c,verdure=0x9fac50

function keeper(g,x,z,w,h,col){
   box(g,x,.156,z,w+.17,h+.117,.131,metal,IRON)
   const N=round(w/.181)
   row(N,w/N,(u,i)=>{
      F(g,x+u,.197,z+.084,w/N,h,vary(g,col,.116),WOOD)
      level(g,105,()=>F(g,x+u,.239,z+.11,.018,h-.069,tint(col,.697),WOOD))
   })
   for(const s of BOTH){
      box(g,x+s*(w/2-.127),.174,z+.127,.108,h,.084,0x815546,IRON)
      box(g,x+s*.128,1.173,z+.149,.064,.353,.064,lead,IRON)
   }
   box(g,x,.164+h,z+.179,w+.311,.094,.339,ivory,IRON)
}
function equipment(ctx){
   const {g,emit}=schoolLot(ctx,236,'primary equipment')
   const W=19.27,D=6.604,Y=3.529
   box(g,.0,.106,.0,W,Y-.12,D,steelBlue,STONE)
   box(g,.0,.117,.0,W+.113,.243,D+.131,slate)
   gable(g,.0,Y,.0,W+.777,D+.777,1.063,0xbfc2b7,{metal:true,over:.388,header:steelBlue,facing:ivory,trim:.098,top:false})
   box(g,0,4.546,.0,W+.833,.077,.214,ivory,IRON)
   for(const s of BOTH){
      g.frame(.0,D*s/2,s>0?0:PI,()=>{
         for(const x of [-8.932,-2.379,4.117,8.614])plumbing(g,x,.123,.157,Y-.109,chrome)
         row(4,4.327,(x,i)=>{
            F(g,x,1.724,.037,1.071,1.138,ivory,IRON)
            F(g,x,1.814,.057,.896,.941,vary(g,blue,.107),DARK)
            level(g,146,()=>{
               bead(g,x,1.652,.162,1.239,.106,.196,ivory)
               F(g,x,1.807,.093,.072,.955,ivory,IRON)
               F(g,x,2.432,.097,.924,.085,ivory,IRON)
               if(s<0)row(9,.131,y=>F(g,x,y,.123,1.137,.039,chrome,IRON),2.276)
            })
         })
         if(s>0)keeper(g,-.0,.0,2.327,2.416,honey)
         level(g,105,()=>row(90,W/91,x=>F(g,x,.341,.023,.036,3.186,tint(steelBlue,1.217),IRON)))
      })
      g.frame(s*W/2,0,-s*Q,()=>{
         if(s>0){
            keeper(g,0,0,3.844,2.549,honey)
            box(g,.0,2.972,.317,4.431,.094,.773,chrome,IRON)
            box(g,.0,3.046,.284,1.651,.384,.162,ivory)
            g.sign('体育器材室',0,3.232,.376,1.312,.241,oxide)
            lamp(ctx,g,.0,2.831,.518,.491)
         }else vent(g,.0,2.316,.044,2.671,.634,.193,steel)
      })
   }
   emit()
}
function reader(g){
   box(g,0,.134,.0,2.449,2.418,.257,lead,IRON)
   B(g,.0,.154,.132,2.391,2.373,.231,ivory,.043,IRON)
   F(g,0,.48,.259,2.135,1.743,shade,DARK)
   F(g,0,.556,.279,1.997,1.596,0x384e6c,DARK)
   box(g,.0,2.51,.224,2.662,.128,.873,stucco)
   level(g,146,()=>{
      F(g,.0,1.987,.344,1.867,.116,0x568da4,IRON)
      row(4,.27,v=>{
         F(g,-.373,v,.334,1.044,.104,0x7894a6,IRON)
         F(g,.527,v,.347,.468,.182,0xceac72,IRON)
      },1.245)
      g.sign('体育园地',.0,2.362,.279,1.123,.163,0x484774)
   })
}
const shade=0x425064
function office(ctx){
   // South side stops at the carriageway. It is slightly shallower
   // than the outline in the cadastral source.
   const {g,emit}=schoolLot(ctx,234,'primary scoreboard room')
   const W=7.684,D=4.876,Y=3.606
   g.frame(.0,-1.163,0,()=>{
      box(g,.0,.113,.0,W,Y-.116,D,charcoal,brick)
      box(g,.0,.127,.0,W+.113,.233,D+.134,slate)
      box(g,.0,Y-.298,.0,W+.146,.361,D+.169,stucco)
      box(g,.0,Y+.068,.0,W+.534,.146,D+.491,lead)
      flatRoof(g,.0,Y+.217,.0,W+.524,D+.476,0xb7b8ac)
      g.frame(.0,-D/2,PI,()=>{
         keeper(g,-2.11,.048,2.989,2.86,0xd69947)
         g.frame(1.789,.237,.0,()=>reader(g))
         for(const s of BOTH)plumbing(g,3.741*s,.119,.157,Y-.077)
      })
      g.frame(.0,D/2,.0,()=>{
         classDoor(ctx,g,-2.416,.166,.019,copper)
         casement(ctx,g,.926,.867,.017,2)
         air(ctx,g,2.94,2.049)
      })
      for(const s of BOTH)g.frame(s*W/2,.0,-s*Q,()=>{
         if(s>0)vent(g,.0,1.944,.057,1.983,.807,.162,steel)
         else{
            casement(ctx,g,.017,.791,.027)
            air(ctx,g,-1.686,2.437)
         }
      })
   })
   const X=9.312,Z=-3.327
   g.frame(X,Z,-2.971,()=>{
      for(const x of BOTH)post(g,x*1.641,.127,0,.254,3.983,.254,chrome)
      box(g,.0,1.981,.0,6.334,3.353,.364,0x424144,IRON)
      F(g,.0,2.073,.213,6.117,3.164,0x353a41,DARK)
      level(g,105,()=>row(25,.116,y=>F(g,0,y,.224,6.074,.031,0x444b52,IRON),3.61))
   })
   emit()
}

function farmRange(ctx,g){
   const Y=7.154,h=1.139,LL=20.872,Z=-11.583,lip=.396
   const grey=0x68747a
   function inside(w,d,n,door){
      const p=w/n
      box(g,.0,.122,-d/2,w,Y-.115,d,grey,STONE)
      box(g,.0,.123,-d/2,w+.083,.278,d+.086,slate)
      // Ground classrooms open from the courtyard. The upper landing
      // runs just below the lintel on the long side.
      row(n,p,(x,i)=>{
         if(i===door)classDoor(ctx,g,x,.217,.033,ivory,true)
         else casement(ctx,g,x,.913,.047,1,true)
         if(i===door||i===n-1)classDoor(ctx,g,x,3.627,.034,ivory,true)
         else casement(ctx,g,x,4.493,.044,1,true)
      })
      box(g,.0,3.437,.82,w,.191,1.731,chrome)
      box(g,.0,6.904,.811,w,.172,1.824,grey)
      box(g,.0,3.384,1.673,w,.197,.143,ivory,IRON)
      row(n+1,p,x=>{
         post(g,x,.156,.073,.146,6.822,.162,chrome)
         if(abs(x)<w*.4)segment(g,[x,2.799,.072],[x,3.395,1.556],.139,chrome)
      })
      g.frame(.0,-d,PI,()=>{
         row(n,p,u=>{
            for(const y of [.852,4.381])casement(ctx,g,u,y,.041,1,true,true)
         })
         for(const x of [-w/2+.551,w/2-.373])plumbing(g,x,.223,.134,6.94)
      })
   }
   g.frame(.0,-6.408,.0,()=>{
      inside(41.682,5.181,10,3)
      railing(g,.106,3.619,1.612,26.462,stucco)
      for(const s of BOTH)railing(g,s*15.147,3.619,1.612,1.443,stucco)
   })
   for(const s of BOTH){
      const x=s*16.298
      g.frame(x,2.396,s*Q,()=>{
         inside(17.467,4.564,5,s>0?1:3)
         railing(g,.0,3.621,1.634,17.293,stucco)
      })
      for(const j of [0,1])g.frame(s*18.297,j?11.128:Z,j?0:PI,()=>{
         if(j){
            casement(ctx,g,.0,.879,.029,1,true)
            casement(ctx,g,.0,4.348,.042,1,true)
            g.tri([-3.447,7.108,.0],[3.419,7.108,.0],[.0,8.238,.0],grey,STONE)
            for(const y of [1.913,5.411])air(ctx,g,1.781,y)
         }
      })
      const X=s*13.526
      stairs(g,X,-4.728,1.638,3.614,6.397,.126,ivory,false,21)
      for(const t of BOTH){
         slantRail(g,X+.754*t,.128,-4.741,3.49,6.451,1.021,.084,stucco)
         g.frame(X+.763*t,-4.724,Q,()=>level(g,146,()=>{
            row(29,6.314/29,u=>{
               const v=u+3.17
               F(g,v,3.616-v*.543,.0,.048,.956,ivory,IRON)
            })
         }))
      }
   }
   // Four hip lines and two open valleys, all metal. On the long
   // facing edges the gutter is well below the pale roof surface.
   const lo=Y,hi=Y+h,X=21.243,I=14.186,C=(X+I)/2
   const N=Z-lip,M=-8.293,R=-4.446,S=11.519
   const A=(x,z)=>[x,lo,z],D=(x,z)=>[x,hi,z],c=0xc2c8bc
   const roof=(a,b,d,e)=>slope(g,a,b,d,e,c,{metal:true})
   roof(A(X,N),A(-X,N),D(-C,M),D(C,M))
   roof(A(-I,R),A(I,R),D(C,M),D(-C,M))
   for(const s of BOTH){
      const part=(x,z0,z1,u,v0,v1)=>roof(A(s*x,z0),A(s*x,z1),D(s*u,v1),D(s*u,v0))
      if(s>0){
         part(X,S,N,C,S,M)
         part(I,R,S,C,M,S)
      }else{
         part(X,N,S,C,M,S)
         part(I,S,R,C,S,M)
      }
      for(const [x,z] of [[X,N],[I,R]]){
         segment(g,A(s*x,z),D(s*C,M),.146,chrome)
         segment(g,A(s*x,z),A(s*x,S),.107,ivory)
         segment(g,A(s*x,S),D(s*C,S),.112,ivory)
      }
      segment(g,D(s*C,M),D(s*C,S),.179,ivory)
   }
   for(const pair of [[A(-X,N),A(X,N)],[A(-I,R),A(I,R)],[D(-C,M),D(C,M)]]){
      segment(g,...pair,.138,ivory)
   }
}

function longevity(g){
   // Each leaf is a deep solid half-disc. A square lattice and a
   // seal occupy the gap in the middle of 福寿门.
   const Y=4.723,r=1.286,h=1.594
   box(g,0,.112,0,5.278,.228,3.141,0x9f6648,WOOD)
   for(const s of BOTH){
      for(const t of BOTH)post(g,s*1.847,.34,t*1.107,.319,Y-.337,.339,wood,WOOD)
      for(const z of [-1.096,1.097]){
         for(const y of [3.923,4.542])box(g,s*1.387,y,z,1.219,.197,.241,wood,WOOD)
         for(const x of [s*.714,s*1.214])box(g,x,3.261,z,.149,1.437,.184,wood,WOOD)
         box(g,s*1.171,3.233,z,1.202,.126,.175,wood,WOOD)
         box(g,.0,3.703,z,3.573,.148,.139,wood,WOOD)
         box(g,s*1.537,2.918,z,.617,.131,.194,wood,WOOD)
      }
      for(const y of [3.911,4.51])box(g,1.809*s,y,0,.226,.21,2.364,wood,WOOD)
      const p=(j,z)=>[s*(.429+r*cos(-Q+PI*j/17)),h+r*sin(-Q+PI*j/17),z]
      const center=z=>[s*.429,h,z]
      const front=.783,back=.212
      for(let j=0;j<17;j++){
         for(const z of [front,back])g.tri(center(z),p(j,z),p(j+1,z),z>back?red:wine,IRON)
         g.quad(p(j,front),p(j+1,front),p(j+1,back),p(j,back),vary(g,wine,.203),IRON)
      }
      g.quad(p(0,front),p(17,front),p(17,back),p(0,back),wine,IRON)
   }
   row(5,.222,(x,i)=>{
      box(g,x,h-.668,.436,.077,1.314,.123,red,WOOD)
      box(g,.0,h+x*1.33,.476,1.117,.085,.127,red,WOOD)
   })
   dot(g,0,h,.573,.327,wine,14,IRON)
   g.sign('福',0,h,.591,.472,.497,0xe57753)
   row(8,.201,x=>box(g,x,3.346,1.101,.048,.43,.126,wood,WOOD))
   box(g,.0,3.301,1.101,1.531,.123,.166,wood,WOOD)
}
const cornColours=[0x6e9042,0x789747,0x8eaa59,0x709149]
function maize(g,sun=false){
   const c=sun?sage:leaf
   level(g,184,()=>{
      post(g,.0,0,.0,.067,1.854,.066,c,11)
      for(let i=0;i<9;i++){
         const t=i*2.413,y=.443+i*.159
         const u=cos(t),v=sin(t),r=.507-i*.011
         const a=[0,y,0],b=[r*u*.61,y+.277,r*v*.61],d=[r*u,y+.165,r*v]
         const h=pick(g.rand,cornColours)
         for(const s of BOTH){
            const w=[b[0]+v*.123*s,b[1]-.053,b[2]-u*.123*s]
            g.tri(a,w,b,h,11)
            g.tri(d,w,b,tint(h,1.011),11)
         }
      }
      if(sun){
         dot(g,.0,1.887,.042,.269,0xf5c13a,13,STONE)
         dot(g,.0,1.887,.062,.159,0x775032,12,STONE)
         row(13,1,(u,i)=>{
            const t=i*TAU/13,r=.203
            g.tri([r*cos(t-.177),1.887+r*sin(t-.177),.037],
              [r*cos(t+.177),1.887+r*sin(t+.177),.051],[.341*cos(t),1.887+.341*sin(t),.037],0xe7ac38,11)
         })
      }else{
         segment(g,[.023,.857,.013],[.087,1.167,.167],.127,0xdbb041,11)
         for(let k=0;k<3;k++)segment(g,[0,1.918,0],[(k-1)*.116,2.172,.034],.031,0xbd9953,11)
      }
   })
}
function produce(ctx,g,f){
   for(const [x,z,w,d,n] of [
      [-9.873,7.258,3.263,7.436,4],[-5.616,7.263,3.453,7.475,4],
      [5.847,6.554,4.141,8.713,5],[10.797,6.511,3.488,8.803,3],
      [-3.943,-.644,12.411,4.629,0],[7.416,-.587,7.948,4.682,0]
   ]){
      box(g,x,.094,z,w,.141,d,bed)
      plate(f,x,z,w-.226,d-.274,soil,paving,.254)
      const count=n||round(w/1.12),c=x<0?sage:verdure
      row(count,(w-.168)/count,(u,i)=>{
         plate(f,x+u,z,(w-.281)/count-.148,d-.314,c,11,.267)
         const m=round(d/.763),sun=i===0&&x>0
         row(m,(d-.192)/m,(v,j)=>{
            if(n&&(x<0||sun||i===1&&x>10)){
               const S=.719+g.rand()*.314
               ctx.repeat(sun?'sunflower':'school maize',o=>maize(o,sun),g,x+u+.14*g.rand(),.277,z+v,sun?g.rand()-.474:g.rand()*PI,S)
            }else{
               const [a,b,d]=g.p([x+u,.278,z+v])
               ctx.patch.shrub(g.rand,a,d,b,.397+g.rand()*.267,i%2?3:1)
               if((i+j)%7===4)ctx.patch.herb(g.rand,a,d,b,1.192,5)
            }
         })
      })
      if(n)level(g,146,()=>{
         box(g,x-.643,.486,z+d/2-.273,.546,.349,.057,0xaa764e,WOOD)
         post(g,x-.643,.217,z+d/2-.287,.093,.291,.085,wood,WOOD)
         F(g,x-.643,.627,z+d/2-.227,.394,.079,ivory,WOOD)
      })
   }
}
function farm(ctx){
   const {b,g,f,emit}=schoolLot(ctx,210,'primary school farm')
   for(const what of ['skipTree','skipGrass'])boundary(ctx,b,-21.548,-11.63,24.323,25.968,what)
   farmRange(ctx,g)
   plaza(f,.0,4.564,32.18,20.381,0xa49c84,.122,1.497)
   plate(f,.0,16.298,40.172,7.436,0x8b9f5e,carpet,.126)
   plaza(f,.0,21.519,42.177,2.817,0x938a77,.131,2.141)
   plate(f,.316,17.336,5.678,6.971,0x9b8671,paving,.134)
   g.frame(.491,16.493,.0,()=>longevity(g))
   produce(ctx,g,f)
   for(const [x,z] of [[-15.223,16.471],[-9.337,17.631],[7.413,18.177],[12.561,14.886],[18.059,16.213]]){
      tree(ctx,g,x,z,8.637+g.rand()*4.919,x>0?'plane':'ginkgo')
      gardenAt(ctx,g,x+.742,z,1.447,5,.134)
   }
   for(const x of [-22.431,-10.963,2.685,15.611,23.321]){
      tree(ctx,g,x,-13.529-g.rand()*2.724,10.436+g.rand()*4.519,x>0?'scholar':'plane')
      gardenAt(ctx,g,x,-12.73,1.256,0)
   }
   settee(ctx,g,-6.724,14.228,.144,.139)
   settee(ctx,g,5.446,14.381,-.317,.138)
   hedge(ctx,g,-20.841,13.542,-13.238,13.493,.827,.973)
   hedge(ctx,g,14.719,13.465,20.329,13.449,.786,.897)
   edging(g,-21.848,20.262,22.184,20.094,.142,.191,.132)
   emit()
}
export function primaryField(ctx){
   farm(ctx)
   equipment(ctx)
   office(ctx)
}
