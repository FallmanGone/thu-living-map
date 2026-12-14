// GPU strings are deliberately masked in some browsers. Apple GPU alone
// does not identify a chip, or even distinguish the mobile platforms.
export function machine(gpu='',nav=navigator){
 const ua=nav.userAgent||''
 // iPadOS may use a desktop UA. Android tablets can omit "Mobile".
 // Ignore Windows laptop touchscreens and small desktop windows.
 const mobile=!!(nav.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile\/|HarmonyOS/i.test(ua)||
   nav.maxTouchPoints>1&&/Mac/i.test(nav.platform||''))
 const mac=!mobile&&(/Mac/i.test(nav.platform||'')||/Macintosh/.test(ua))
 const apple=mac&&(/Apple (?:GPU|M\d)|Apple Metal|WebGL 2|WebKit WebGL/i.test(gpu)&&!/Intel\b|AMD|NVIDIA|Radeon|SwiftShader|llvmpipe/i.test(gpu))
 const software=/SwiftShader|llvmpipe|software rasterizer|Microsoft Basic Render Driver/i.test(gpu)
 const low=software||mobile&&((nav.deviceMemory>0&&nav.deviceMemory<=4)||
   (nav.hardwareConcurrency>0&&nav.hardwareConcurrency<=4))
 // Core Ultra integrated Arc Graphics often omits the discrete board ID.
 const fast=!mobile&&!software&&(apple||/NVIDIA|Radeon (?:Pro|RX)|Arc(?:\(TM\))?\s+[AB]\d{3}\b/i.test(gpu)&&
   !/GeForce (?:MX|GT\s|8\d\dM|9\d\dM)|NVS\b|Quadro K/i.test(gpu))
 return {mac,apple,fast,mobile,low}
}

// The camera export temporarily replaces the regular render targets, and
// the PNG encoder also needs its own CPU-side copy of the result.
export function captureLimits(device,limit){
 const {mobile,low}=device
 const pixels=mobile?(low?1780000:2860000):9200000
 const edge=Math.min(limit,mobile?(low?1920:2400):4096)
 const shadow=Math.min(limit,mobile?(low?1024:1536):4096)
 return {pixels,edge,shadow}
}

// Separate the display buffer, the travelling image and the stopped
// sample grid. In particular never multiply a Retina grid by another 2x
// supersample pass unconditionally. All budgets are in pixels.
export function resolution(machine,quality,width,height,density,limit=8192){
 const {apple,fast,mobile,low}=machine
 const ultra=quality==='ultra',eco=quality==='eco'
 const fine=ultra||!eco&&fast
 const retina=apple&&!ultra&&!eco
 const budget=mobile?(ultra?(low?1450000:2150000):eco?645000:low?815000:1310000):
    ultra?8900000:eco?1720000:retina?5520000:fast?5200000:low?1540000:2900000
 const maxRatio=limit/Math.max(width,height)
 const area=Math.max(1,width*height)
 const dpr=Math.min(density||1,Math.sqrt(budget/area),mobile?(ultra?2.25:eco?1.3:1.88):ultra||retina?2:eco?1:1.7,maxRatio)
 const pixels=area*dpr*dpr,cap=maxRatio/dpr
 const grid=(count,max)=>Math.min(max,Math.sqrt(count/pixels),cap)
 if(mobile){
   const peak=grid(ultra?1120000:low||eco?455000:745000,.94)
   const floor=grid(ultra?495000:low||eco?213000:316000,.53)
   const move=grid(ultra?848000:low||eco?338000:593000,.79)
   const still=ultra?Math.max(1,grid(low?1650000:2370000,1.23)):1
   const drift=grid(low||eco?470000:770000,1)
   const shadows=Math.min(limit,ultra?(low?1152:1536):eco?768:low?896:1152)
   return {dpr,fine,shadows,peak,floor,move,still,drift}
 }
 const peak=retina?grid(2800000,1.22):grid(fine?3770000:1140000,fine?1.285:.84)
 const floor=retina?grid(1070000,.81):grid(fine?1520000:821000,fine?.91:.664)
 const move=retina?grid(2070000,1.14):grid(fine?3100000:1050000,fine?1.225:eco?.74:.776)
 const still=fine?Math.max(1,grid(ultra?10600000:retina?5790000:7870000,ultra?2.12:1.83)):1
 const drift=retina?Math.min(still,grid(2750000,1.16)):Math.min(1.16,still)
 const shadows=Math.min(limit,retina?3072:fine?4096:eco?1536:2048)
 return {dpr,fine,shadows,peak,floor,move,still,drift}
}

// Only adapt to persistent frame pressure. Single atlas uploads or
// changing directions must not resize all framebuffers in the next frame.
export function adjust(grid,value,samples){
 const a=samples.slice(-36).sort((x,y)=>x-y)
 if(a.length<26)return value
 const p60=a[Math.floor(.6*a.length)]
 const p80=a[Math.floor(.8*a.length)]
 const slow=p60>20.5||p80>26
 const fast=p80<=17.4&&p60<17.3
 if(!slow&&!fast)return value
 const next=slow?Math.max(grid.floor,value*(p60>28?.853:.914)):Math.min(grid.peak,value*1.066)
 return Math.abs(next-value)<value*.029?value:next
}
