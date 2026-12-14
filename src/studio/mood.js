import {clamp,mix,smooth} from '../environment.js'

// The hours of a day are not symmetric. A morning and an evening with the
// sun at the same height have different air: the morning is cool, clear and
// a little misty, the evening is dusty, warm and violet in the shade.
//
// Everything here is a smooth function of three continuous inputs, so any
// time, date and weather (including a fade between them) is valid:
//   alt  solar altitude in degrees
//   side sin(hour angle): -1 at six in the morning, +1 at six in the evening,
//        0 at solar noon and at solar midnight
//   mid  -cos(hour angle): 1 at solar midnight
// There are no tests on the clock. A winter afternoon reaches its golden
// hour by 15:20, a summer one after 18:00, because the sun does.

// Rows: altitude, underside, skylight, key, far air, reflected sky, key power.
// Morning: blue, then pale gold and peach against a cyan sky, then clean.
const morning=[
 [-18,0x03173c,0x2449b0,0x66a2f4,0x163f9c,0x3650b4,.33],
 [-12,0x081a44,0x2d55b6,0x6a9bee,0x1e4cae,0x4870c6,.35],
 [-7, 0x182b58,0x5379be,0x86a2da,0x4f6fb8,0x6787c8,.33],
 [-4, 0x24305c,0x6f88c2,0xffb49c,0x8a90c2,0x9aa2cc,.15],
 [-1, 0x2a3459,0x7f9ad0,0xffb07c,0xe8bba8,0xe6c4b8,.31],
 [2,  0x2d395c,0x83a2d4,0xffb878,0xf0c8a4,0xeccdb4,1.12],
 [6,  0x303d5c,0x86a6d4,0xffc684,0xeed3b2,0xdcd8cc,1.2],
 [11, 0x313f5a,0x86a6d0,0xffd59c,0xe2dccb,0xbcd2e4,1.15],
 [18, 0x313e56,0x82a2cc,0xffe2b2,0xd2dce0,0xa8ceea,1.08],
 [28, 0x2f3d50,0x7e9cc6,0xffeac8,0xc8dbe6,0x9ecaee,1.02],
 [47, 0x2e3a4a,0x7a98c0,0xffefd4,0xc4dbe7,0x98c8ef,.99],
 [80, 0x30394a,0x7695b8,0xfff2df,0xc4dcea,0x95c7ed,.95]
]
// Evening: warming afternoon, orange-gold with violet shade, fire red to
// rose, then a blue hour warmer and more violet than the one before dawn.
const evening=[
 [-18,0x041640,0x2649b8,0x67a5fc,0x1742a8,0x3a4ebe,.34],
 [-12,0x0d1648,0x3552b8,0x6c90ea,0x2c4ab2,0x5068c4,.36],
 [-7, 0x262a62,0x6a6ec2,0x8e8ed6,0x6c6ab8,0x8078c4,.34],
 [-4, 0x30305e,0x7a78c4,0xffa09a,0x9c86c0,0xa890c8,.15],
 [-1, 0x33305a,0x8a7cbc,0xff8a4e,0xdc9aa0,0xd8a0b0,.31],
 [2,  0x32325a,0x8a80bc,0xff9a58,0xf0b096,0xe8b0a8,1.08],
 [6,  0x343a58,0x8692c2,0xffb066,0xf0c49c,0xdcc6b6,1.2],
 [11, 0x343e58,0x8498c0,0xffbe72,0xe6d4b6,0xd0d4d0,1.16],
 [18, 0x3c3a54,0x8e90b0,0xffc87c,0xe6caa8,0xeed2ae,1.12],
 [28, 0x383d4a,0x8695b2,0xffd897,0xdcd7c6,0xc4d6e0,1.02],
 [47, 0x313a46,0x7c96b8,0xffe5b2,0xcbdae2,0xa2caeb,.98],
 [80, 0x30394a,0x7695b8,0xffefd8,0xc4dcea,0x95c7ed,.95]
]
const channel=(c,i)=>((c>>(16-8*i))&255)/255
function sample(table,z,k,i){
 const at=table.findIndex(r=>r[0]>z)
 const a=table[at<0?table.length-2:Math.max(0,at-1)],b=table[at<0?table.length-1:Math.max(1,at)]
 const t=clamp((z-a[0])/(b[0]-a[0]))
 return k===6?mix(a[6],b[6],t):mix(channel(a[k],i),channel(b[k],i),t)
}
// Write the blended row value for column k (1..5) into vector v.
export function row(z,ev,k,v){
 return v.set(...[0,1,2].map(i=>mix(sample(morning,z,k,i),sample(evening,z,k,i),ev)))
}
export const rowPower=(z,ev)=>mix(sample(morning,z,6),sample(evening,z,6),ev)

const bump=(z,a,b,c,d)=>smooth(a,b,z)*(1-smooth(c,d,z))
// Neutral grade: shadows, highlights, saturation, contrast.
const plain=[1,1,1,1,1,1,1,1]
// Split-tone characters. lo/hi multiply the dark and the light end.
const characters={
 //            lo r   g    b    sat   hi r   g    b   contrast
 blueBefore:[.94,.99,1.08,.92,   .95,1.0,1.07,.97],
 sunrise:   [.95,1.01,1.12,1.06,  1.1,1.03,.92,.97],
 morning:   [.98,1.0,1.03,1.03,  1.01,1.0,.985,1.035],
 noon:      [1.0,1.0,1.0,1.0,    1.0,1.0,.995,1.045],
 afternoon: [1.0,.99,1.0,1.03,   1.035,1.0,.955,1.02],
 golden:    [.97,.98,1.06,1.02,  1.03,1.0,.94,1.025],
 sunset:    [.98,.97,1.06,.98,   1.03,.985,.955,1.0],
 blueAfter: [1.0,.97,1.08,.98,   1.02,.98,1.0,.98],
 night:     [.95,.98,1.05,.94,   .975,.99,1.02,1.0],
}
// Returns everything the palette and the shaders need for one instant.
export function mood(env){
 const {sun}=env
 const z=sun.alt
 const h=sun.hour??0
 const side=Math.sin(h),mid=-Math.cos(h)
 // 0 morning, 1 evening; .5 at noon and at midnight where the two agree.
 const ev=smooth(-.3,.3,side)
 const am=1-ev
 const wash=smooth(.17,.92,env.clouds),fog=smooth(.15,.75,env.fog||0)
 const rain=clamp((env.rain||0)*1.6),snowAir=smooth(.3,1,env.fall||0)
 // A clear sky lets the hour show its character. Overcast, fog and
 // precipitation flatten it towards the grey palette in colour.js.
 const clear=(1-.86*wash)*(1-.8*fog)*(1-.6*rain)*(1-.5*snowAir)
 // Declination: +1 at the June solstice, -1 in December.
 const season=clamp((sun.dec??0)/.4091,-1,1)
 const winterSun=clamp(.5-.5*season),summerSun=clamp(.5+.5*season)
 const night=1-smooth(-14,-8,z)
 // Darkest a little after solar midnight. 22:00 is still a city evening.
 const deep=smooth(.62,.97,-Math.cos(h-.2))*(1-smooth(-16,-9,z))
 const w={
  blueBefore:am*bump(z,-14,-9,-4,-1.2),
  sunrise:am*bump(z,-3.5,-.6,3,9),
  morning:am*bump(z,4,10,30,46),
  noon:smooth(30,58,z),
  afternoon:ev*bump(z,13,22,38,52),
  golden:ev*bump(z,.5,4,12,21),
  sunset:ev*bump(z,-3.5,-1.2,1.5,4.5),
  blueAfter:ev*bump(z,-13,-8,-3.2,-1.2),
  night
 }
 const tone=plain.slice()
 for(const [name,weight] of Object.entries(w)){
   const c=characters[name]
   // Night keeps its blue under cloud; the warm characters need a sun.
   const k=weight*(name==='night'?.55+.45*clear:clear)
   for(let i=0;i<8;i++)tone[i]+=(c[i]-1)*k
 }
 // Winter light stays low, golden and raking; a June noon is white.
 const winterGold=winterSun*(1-night)*smooth(-1,7,z)*(1-smooth(24,40,z))*clear
 tone[4]+=.045*winterGold;tone[5]+=.008*winterGold;tone[6]-=.07*winterGold;tone[0]-=.015*winterGold;tone[2]+=.03*winterGold
 const summerWhite=summerSun*smooth(48,70,z)*clear
 tone[4]+=.012*summerWhite;tone[5]+=.014*summerWhite;tone[6]+=.02*summerWhite
 // Midnight is quieter and darker than the late evening.
 const hush=1-.1*deep
 for(const i of [0,1,2,4,5,6])tone[i]*=hush
 tone[3]*=1-.08*deep
 // The fiery low-sun effects in the shaders belong mostly to the evening.
 // Mornings keep a shorter and gentler version of them.
 // Golden hour (sun 5-12 degrees) is still a bright, golden day. The
 // dusk treatment grows towards the horizon instead of starting at 22.
 const lowEvening=smooth(-7,.07,z)*(1-smooth(3,13,z))
 const lowMorning=.6*smooth(-5,.5,z)*(1-smooth(2,13,z))
 const low=mix(lowMorning,lowEvening,ev)
 // Morning haze: a pale veil that burns off as the sun climbs.
 const mist=am*smooth(-8,1.5,z)*(1-smooth(1,13,z))*(1-.5*rain)
 return {z,ev,side,mid,deep,night,clear,wash,winterSun,summerSun,winterGold,summerWhite,low,mist,tone,weights:w}
}
