import * as T from 'three'
import {cartography} from './atlasRoads.js'
import table from '../data/edge.bin'

export function marginTexture(){
 const size=768,data=new Uint8Array(2*size*size)
 let k=0
 for(let ch=0;ch<2;ch++){
    let x=0
    for(let j=ch;j<data.length;){
       let v=table[k++],n=1
       if(v===128){v=table[k++];n=table[k++]|(table[k++]<<8)}
       while(n--){x=(x+v)&255;data[j]=x;j+=2}
    }
 }
 const t=new T.DataTexture(cartography(data,size),size,size,T.RGBAFormat,T.UnsignedByteType)
 t.minFilter=t.magFilter=T.LinearFilter
 t.needsUpdate=true
 // Shadow permits crowns to overhang the lip. A trunk itself must be
 // rooted a short distance inside it.
 t.beyond=(x,z,guard=3.8)=>{
    if(Math.abs(x)<610&&Math.abs(z)<610)return false
    const i=Math.floor(x*.25)+384,j=Math.floor(z*.25)+384
    return data[(j*size+i)*2+1]>128-guard*4
 }
 return t
}

// The red channel is a signed survey distance to the real campus wall.
// The old green channel still protects the outlying campus gardens. The
// only cloud that actually swallows the scenery belongs at the outer rim.
export const boundary=/*glsl*/`
uniform sampler2D distanceToEdge;
vec3 cloudPaper(vec2 xz,float distance){
   vec2 d=xz*vec2(.000149,.000207);
   vec3 layer=textureLod(dabs,d,0.).rgb-.5;
   vec3 ripple=textureLod(dabs,d*2.661+layer.bg*.03,0.).rgb-.5;
   float pattern=.075*layer.g+.026*ripple.g+.093*layer.b+.029*ripple.b;
   float stripe=SAT(.383+.492*tc.y+.171*dot(sun,rightV)*(tc.x-.5)+pattern);
   vec3 paper=mix(vec3(.257,.421,.455),vec3(.619,.702,.681),stripe);
   paper+=.164*pattern;
   paper=mix(paper,vec3(.854,.693,.441)+vec3(.381,.287,.342)*(stripe-.5),FALL*.382);
   paper=mix(paper,vec3(.415,.528,.733)+.367*stripe,SAT(SNOW*1.3)*.784);
   paper=mix(paper,vec3(.447,.521,.623)+pattern,WET*.402);
   vec3 sunset=mix(mix(vec3(.33,.4,.56),vec3(.305,.204,.441),mood.x),mix(vec3(.95,.8,.64),vec3(.939,.581,.461),mood.x),stripe*.843);
   paper=mix(paper,sunset,LOWSUN*(1.-.71*CLOUDS));
   vec3 midnight=mix(vec3(.002,.019,.071),vec3(.052,.127,.302),stripe);
   return mix(paper,midnight,NIGHT)*(.924+.141*stripe);
}
vec3 paintedMargin(vec3 p,vec3 paint,float mat,float ao,float sunward,float top,float shadow,float plant,vec3 lamp){
    if(abs(p.x)<555.&&abs(p.z)<445.)return paint;
    float dist=textureLod(distanceToEdge,p.xz/3072.+.5,0.).r*510.-130.;
    if(dist< -79.)return paint;
    vec3 stroke=textureLod(dabs,p.xz*.00198,0.).rgb-.5;
    float height=smoothstep(61.,353.,SPAN);
    float distanceView=smoothstep(202.,820.,SPAN);
    // Lose pigment slowly as the same street continues through the wall.
    // The day-lit woods and their shadows reach a little further across
    // than the masonry. Use one continuous field for both rows of crowns.
    vec2 patchAt=p.xz*.000479;
    float run=textureLod(dabs,patchAt,0.).g-.5;
    float drift=14.69*stroke.z+4.2*stroke.y+(30.+24.*height)*run;
    float edgeLine=dist+drift;
    float plantLip=plant*(8.+26.*height);
    float ramp=smoothstep(-16.-47.*height,115.+90.*height+7.*distanceView,edgeLine-plantLip);
    float first=smoothstep(-22.-44.*height,67.+42.*height,edgeLine-plantLip*.33);
    // Keep the gates in colour. A small amount of sky, drawn from the
    // clay palette below, meets the first row of tree crowns inside.
    float depth=mix(ramp,first,.098+.105*height);
    depth*=smoothstep(-79.,-32.,dist);
    float daylight=1.-NIGHT;
    float brightness=dot(paint,vec3(.251,.639,.11));
    float recess=float(mat==4.||mat==7.);
    float road=float(mat==14.||mat==15.);
    float water=float(mat==21.);
    float soil=float(mat==11.||mat==12.||mat==64.);
    float snowcap=SNOW*smoothstep(.55,.96,top);
    // Diffuse scattering in plaster. The grain mostly disappears in the
    // distance. Deep reveals and contact shadows carry the street pattern.
    float raw=.853-.141*recess-.139*road-.061*soil-.102*plant-.198*water;
    raw+=.045*stroke.g+.031*stroke.b;
    float value=(.56+.439*top)*(.73+.273*ao)*(.597+.403*shadow);
    vec3 diffuse=mix(vec3(.248,.285,.354),vec3(.673,.642,.589),value);
    diffuse+=vec3(.238,.201,.144)*sunward;
    diffuse*=.623+.38*ao;
    diffuse*=raw*(.784+.218*SAT(brightness+.082));
    diffuse+=vec3(.245,.24,.235)*brightness;
    float wallFoot=1.-smoothstep(.12,2.62,p.y);
    float basement=wallFoot*(1.-smoothstep(.381,.922,top));
    float channel=.095*road+.195*water;
    diffuse*=1.0-.175*basement-channel-.103*(1.0-ao);
    diffuse+=vec3(.017,.038,.066)*water;
    diffuse-=vec3(.087,.09,.073)*WET*(road+water);
    diffuse=mix(diffuse,diffuse*vec3(.994,1.,1.021)+vec3(-.058,-.038,.012),.636*CLOUDS);
    vec3 evening=diffuse*mix(mix(vec3(.84,.86,.97),vec3(.754,.622,.861),mood.x),mix(vec3(1.16,1.,.88),vec3(1.236,.912,.862),mood.x),sunward);
    evening+=vec3(.114,.056,.029)*shadow;
    diffuse=mix(diffuse,evening,LOWSUN);
    diffuse=mix(diffuse,diffuse*vec3(.841,.921,1.082)+vec3(.034,.063,.122),snowcap*.76);
    float edge=SAT((p.y-4.)/42.);
    vec3 dark=mix(vec3(.019,.059,.151),vec3(.078,.166,.354),.601*value+.213*edge+.156*top);
    dark*=(.59+.406*ao)*(.71+.311*raw-.127*recess);
    dark+=vec3(1.061,.879,.612)*lamp*.842;
    dark*=1.-.211*basement-.092*water;
    if(mat==19.||mat==6.)dark+=paint*.768;
    vec3 nightSnow=vec3(.046,.103,.218)*snowcap*(.11+.746*ao);
    dark+=nightSnow;
    vec3 clay=mix(diffuse,dark,NIGHT);
    float high=smoothstep(147.,856.,SPAN)*(.28+.738*tc.y);
    clay=mix(clay,cloudPaper(p.xz,dist),high*(.091+.173*distanceAir.x+.162*distanceAir.z));
    // Let pigment give way to pearl grey through a pale celadon
    // half-tone, never through the muddy average of grey and green.
    float middle=depth*(1.-depth)*4.;
    float halflight=middle*(1.-SNOW*.76)*(1.-NIGHT);
    vec3 saline=mix(vec3(.846,1.036,.955),vec3(1.08,.98,.836),SAT(FALL+.55*LOWSUN));
    // Let a grove on the far kerb retain a cool tinted penumbra.
    // Carry the mass of the trees across the road before it loses hue.
    float green=height*(1.-FALL)*(1.-LOWSUN*.823)*plant;
    vec3 mixed=clay*saline;
    mixed*=mix(vec3(1.),vec3(.738,1.146,.986),green);
    clay=mix(clay,mixed,(1.-depth)*(.281+.579*plant)*daylight*(1.-SNOW));
    paint=mix(paint,clay,depth);
    paint+=vec3(.018,.009,.006)*halflight*shadow;
    paint*=1.-halflight*height*(.186+.074*soil+.074*recess)*(1.-.37*shadow);
    paint*=1.-.083*halflight*plant*(1.-shadow);
    vec2 g=vec2(2131.,2321.)-abs(p.xz-vec2(85.,-44.));
    float margin=min(g.x,g.y);
    if(margin>323.)return paint;
    float sweep=stroke.g*52.+27.*stroke.b+tc.y*16.;
    float mist=1.-smoothstep(43.,288.,margin+sweep);
    vec3 boundaryMist=cloudPaper(p.xz,margin);
    return mix(paint,boundaryMist,mist);
}
vec3 pastThePlate(){
   vec3 o=focus+rightV*(viewSpan.x*(tc.x-.5))+upV*(viewSpan.y*(tc.y-.5));
   return cloudPaper(o.xz-o.y*eye.xz/max(.03,eye.y),180.);
}
`

