// Parts shown from the campus wall in the south. A bay's tuple is its centre,
// width, projection and optional enclosure. Positions of stair heads, vents,
// long and short loggias are interpreted from the aerial rhythm, not a survey
// of individual flats. Ground coordinates and every block angle remain OSM.
import {buildings,brick,stone} from './residencesKit.js'
const closed={closed:true}
const paired={pair:true,closed:true}
const flanks={returns:false}
const light={apron:0xf3e8ca}
const old={plain:true}
const converted={plain:true,low:true,start:0}
const broad={plain:true,pair:true}
const edge={returns:false,pair:false}
const wrapped={closed:true,apron:0xeeebdb}
const tall={start:0,returns:false}
const bay={returns:false,pair:true,open:(i,j)=>i===2&&j===1}
export const types={
 // First four slabs, west of the poplar walk
 3:{n:3,wall:0xd99161,trim:0xf7d7a7,apron:0xffefd2,cover:0x826e62,base:.734,out:1.454,
    loggias:[[-16.35,7.811,1.444,{open:(i,j)=>i===3&&j===0}],[.072,7.236,1.318,closed],[16.981,7.539,1.46,{open:(i,j)=>i===5&&j===0}]],
    spaces:[1,3,3,1],hatch:[1.771,-.116],vents:[-18.89,-15.256,-1.832,1.917,15.1,18.089]},
 9:{n:3,wall:0xc97b52,apron:0xe2dbce,cover:0x7c8180,pipe:0xc0c2b5,base:.634,out:1.26,step:2.914,
    loggias:[[-17.514,7.818,1.221,closed],[-.79,7.443,1.319],[16.761,8.109,1.234,closed]],
    spaces:[1,3,3,1],hatch:[-3.741,-1.112],vents:[-19.9,-15.779,-2.621,1.646,14.176,18.127]},
 12:{n:4,wall:0xc88861,trim:0xf1dec0,base:.819,out:1.227,step:2.99,narrow:true,
    loggias:[[-27.94,5.357,1.209,paired],[-15.762,6.117,1.242,flanks],[-5.179,4.637,1.195],
       [4.668,4.783,1.19],[14.982,6.093,1.22,light],[27.744,5.678,1.21,paired]],
    hatch:[13.871,-1.482],tank:22.453,vents:[-26.621,-20.49,-9.876,-5.318,6.177,10.471,20.711,26.189]},
 13:{n:4,wall:0xba7454,trim:0xe0c3a9,apron:0xe7d8bf,cover:0x74797a,base:.79,out:1.198,step:2.971,
    loggias:[[-27.871,5.427,1.199,paired],[-15.962,6.112,1.14,flanks],[-4.983,4.689,1.103],
       [4.901,4.726,1.109],[15.871,6.224,1.131,closed],[27.819,5.491,1.19,paired]],
    hatch:[-7.193,-.844],vents:[-28.201,-13.888,-4.456,4.32,13.893,27.983]},
 // The White Buildings. The three staircases run right up onto the terrace,
 // and window bands turn the corners of each dwelling. See residencesWhite.
 4:{n:3,floors:5,white:true,kind:stone,base:.771,out:.066,step:3.229,wall:0xf0e9dc,trim:0xf8ebcf,
    baseTone:0xad9d88,cover:0x8d8879,pipe:0xa9a495,corner:[3.936,2.659],radii:[4.373,2.868,2.937,4.004],
    centres:[-19.732,-15.376,-12.42,-9.786,-6.582,-2.211,2.177,6.431,9.832,12.56,15.537,19.954],
    openings:[2.601,1.749,1.671,1.572,2.151,2.879,2.511,2.116,1.787,1.451,1.986,2.645]},
 6:{n:3,floors:5,white:true,kind:stone,base:.689,out:.072,step:3.144,wall:0xe6e1d6,trim:0xfbf1e4,
    baseTone:0x948779,cover:0x837f73,pipe:0xcac4b5,corner:[4.193,2.282],
    centres:[-22.512,-19.646,-15.864,-11.968,-8.751,-6.263,-2.923,1.196,4.616,8.527,12.207,15.493,18.899,22.261],
    openings:[1.921,1.643,2.897,2.271,1.605,1.346,2.347,2.622,1.786,2.342,2.029,2.276,1.73,2.119]},
 7:{n:3,floors:5,white:true,kind:stone,base:.838,out:.041,step:3.164,wall:0xeae6d7,trim:0xfff5e1,
    baseTone:0x9b9083,cover:0x887f75,pipe:0xaea891,corner:[3.346,2.066],
    centres:[-21.203,-18.117,-15.309,-12.148,-9.012,-5.836,-2.612,.792,4.328,7.848,11.275,14.351,17.472,20.913],
    openings:[2.065,1.517,1.724,2.212,1.877,1.897,2.192,2.274,2.012,1.714,2.189,1.968,1.722,2.05]},
 // Darker generation beside the White Buildings. The tight southern
 // returns leave the steel and concrete reinforcement visible.
 5:{n:4,floors:5,strut:true,base:.473,step:2.939,out:1.158,wall:0xc18f73,trim:0xdbc6af,
    cover:0x807976,apron:0xe2c6a4,baseTone:0x92755c,pipe:0xb9a087,
    loggias:[[-25.385,3.989,1.051,edge],[-16.955,5.781,1.119,broad],[-10.216,4.84,1.154,old],
       [-3.482,4.476,1.056,edge],[4.994,4.022,1.068,edge],[12.467,5.629,1.114,broad],[23.419,6.493,1.119,old]],
    hatch:[2.084,-.336],vents:[-24.096,-19.796,-9.879,-5.782,4.115,8.393,18.861,23.331]},
 8:{n:4,floors:5,strut:true,base:.492,step:2.882,out:1.123,wall:0xd3a578,trim:0xe6cfad,
    cover:0x897a67,apron:0xffe3bc,baseTone:0x926d59,pipe:0xb9b29d,
    loggias:[[-27.008,3.212,1.101,old],[-21.997,5.418,1.064,broad],[-16.887,3.433,1.098,edge],
       [-6.967,6.429,1.082,bay],[.227,4.341,1.102,old],[6.258,3.714,1.113,old],
       [15.889,6.966,1.013,broad],[25.947,4.435,1.117,edge]],
    hatch:[-7.141,.341],vents:[-23.707,-19.466,-9.917,-5.112,4.232,8.636,18.861,23.761]},
 // The two northern roofs share the spacing of the exhaust stacks.
 // Their shallow widths leave the brick flanks clearly visible on either end.
 14:{n:4,floors:5,base:.614,step:2.895,out:1.164,wall:0xc5835b,trim:0xe9cc9f,apron:0xe6d3b9,cover:0x7b7570,
    loggias:[[-22.705,5.754,1.083,paired],[-13.606,4.226,1.117,edge],[-6.516,4.783,1.138,closed],
       [4.397,5.43,1.146,bay],[12.039,4.798,1.126,edge],[21.281,6.237,1.104,paired]],
    tank:11.879,hatch:[-11.747,.263],vents:[-24.456,-20.275,-7.416,-3.867,8.659,12.307,24.634,27.903]},
 15:{n:4,floors:5,base:.683,step:2.924,out:1.17,wall:0xcf906b,trim:0xf0d6ab,apron:0xf8e1bd,cover:0x857c70,
    loggias:[[-23.448,5.045,1.107,edge],[-14.451,5.599,1.068,paired],[-6.87,4.707,1.145],
       [2.835,5.093,1.108,paired],[11.277,4.152,1.009,old],[20.345,5.521,1.135,bay],[28.401,4.276,1.131,edge]],
    hatch:[-8.076,-.968],vents:[-24.168,-20.731,-8.002,-4.723,8.205,11.579,24.386,27.976]},
 10:{n:4,floors:5,base:.613,step:2.913,out:.987,wall:0xb88863,trim:0xdbc7a7,apron:0xddc1a4,cover:0x766d6a,
    loggias:[[-20.484,4.748,.977,old],[-13.419,4.838,.913,edge],[-6.421,3.983,.976,converted],
       [3.939,5.731,.987,broad],[11.076,4.169,.984,old],[22.578,6.351,.903,bay]],
    hatch:[2.683,-1.033],vents:[-22.72,-8.379,-5.441,6.273,8.774,20.881]},
 19:{n:3,floors:5,base:.561,step:2.903,out:1.118,wall:0xbb764e,trim:0xe6c6a1,apron:0xf3e5d1,cover:0x807870,
    loggias:[[-22.046,4.369,1.083,old],[-11.033,6.681,1.018,wrapped],[-4.261,4.322,1.101,edge],
      [2.071,3.379,1.092],[9.375,6.443,1.084,paired],[19.822,7.739,1.118,bay]],
    hatch:[.476,-.51],vents:[-17.652,-13.966,-1.832,1.733,14.659,18.033]},
 20:{n:3,floors:5,base:.683,step:2.932,out:1.103,wall:0xc18866,trim:0xe1c6a3,apron:0xeacfad,cover:0x8c7d72,
    loggias:[[-18.217,6.779,1.076,bay],[-7.021,4.046,1.068,edge],[.019,6.218,1.094,paired],
       [8.421,4.289,1.073,flanks],[16.776,6.573,1.068,wrapped],[22.989,3.246,1.091,old]],
    tank:3.162,hatch:[-5.597,-.637],vents:[-17.674,-14.013,-1.576,1.752,14.226,17.656]},
 // The stepped western edge. The north half is longer and each short
 // return has a different setback. These three are not miniature slabs.
 21:{n:1,tower:true,wing:5.82,inset:2.134,wall:0xbc7753,apron:0xf0dabe,base:.739,out:1.09,step:2.936,
    loggias:[[-3.251,4.279,1.029,flanks],[3.251,4.291,1.092,closed]]},
 24:{n:1,tower:true,wing:6.21,inset:2.53,wall:0xcd9366,apron:0xeee1c5,cover:0x947e6a,base:.667,out:1.024,step:2.946,
    loggias:[[-3.957,4.633,1.024],[3.904,4.633,1.024,closed]]},
 25:{n:1,tower:true,wing:6.112,inset:1.976,wall:0xbb7650,apron:0xe2d6ba,cover:0x787573,base:.712,out:1.145,step:2.983,
    loggias:[[-3.54,4.357,1.146,closed],[3.494,4.323,1.146]]},
 // One flat roof remains where the long southern row comes to a stop.
 11:{n:4,floors:5,wall:0xd1a175,strut:true,trim:0xe8d3af,side:0xb48562,apron:0xd5c3a7,cover:0x726e63,base:.614,out:1.313,step:2.939,
    loggias:[[-23.079,6.528,1.271,old],[-12.372,3.616,1.196,converted],[-5.202,4.315,1.31,old],[5.782,4.836,1.301,old],[12.127,3.697,1.112,converted],[22.339,7.106,1.189,old]],
    hatch:[-20.4,-.211],tank:4.992,vents:[-24.733,-21.11,-16.087,-10.075,-6.481,1.268,7.197,11.201,19.082,22.846,25.869]},
 // Outside the southern boundary the pale double pitches and very muted
 // clay ridges replace the small parapet outlets of the campus slabs.
 16:{n:4,floors:5,retro:true,rise:2.875,wall:0xd4ae84,kind:stone,base:.552,out:1.226,step:2.981,trim:0xe5c29f,
    apron:0xe1d1b1,cover:0xa56c4d,loggias:[[-22.368,6.173,1.221,closed],[-11.808,4.14,1.219,tall],
    [-4.994,4.697,1.217,old],[6.897,6.391,1.132,bay],[17.846,4.933,1.181,flanks],[24.478,4.017,1.119,edge]]},
 17:{n:4,floors:5,retro:true,rise:2.858,wall:0xd09770,base:.573,out:1.236,step:2.963,trim:0xeacbb0,
    apron:0xdcccb9,cover:0x98654b,loggias:[[-22.917,6.148,1.213,broad],[-12.334,4.232,1.221,edge],
    [-5.296,4.847,1.16,tall],[6.771,6.738,1.209,wrapped],[17.423,4.587,1.138,tall],[24.37,4.18,1.153,edge]]},
 18:{n:4,floors:5,retro:true,rise:2.91,wall:0xe5c590,kind:stone,base:.592,out:1.267,step:2.996,trim:0xe8cca8,
    apron:0xf7e4c7,cover:0xae754f,loggias:[[-25.379,7.982,1.242,old],[-14.057,4.248,1.25,tall],[-6.474,4.952,1.22,edge],
    [5.337,6.017,1.18,bay],[14.782,4.096,1.224,old],[25.457,8.242,1.261,wrapped]]},
 22:{n:2,floors:4,join:true,wall:0xb88564,base:.631,out:.925,step:2.967,trim:0xe4cab2,apron:0xe1cdb4,cover:0x796f69,
    loggias:[[-8.371,5.874,.886,old],[1.718,4.713,.87,edge],[9.718,5.808,.892,paired]],vents:[-11.794,-6.481,5.774,9.662],
    annex:{floors:3,n:1,wall:0xcb976d,cover:0x776f69,roofRoom:[3.461,-1.128],vents:[-5.476,-.938],
       loggias:[[-5.172,3.034,.927,old],[3.979,4.443,.893,flanks]]}},
 23:{n:6,floors:5,join:true,retro:true,rise:3.051,wall:0xcc9d7d,base:.634,out:1.226,step:2.967,
    trim:0xe6d3b2,apron:0xe0cdb1,cover:0x9e6546,loggias:[[-39.369,5.585,1.219,edge],[-32.192,4.574,1.222,old],
       [-22.718,6.347,1.206,wrapped],[-11.371,3.963,1.209,flanks],[-4.824,4.513,1.177,edge],[6.979,6.291,1.129,broad],
       [17.176,4.276,1.167,tall],[23.774,4.711,1.201,old],[33.676,6.68,1.207,bay],[41.771,3.672,1.187,edge]],
    annex:{n:1,floors:5,retro:false,cover:0x87786b,wall:0xbe906f,hatch:[1.61,-1.264],vents:[-5.139,-3.234,1.237,4.219],
       loggias:[[-4.526,4.291,1.113,edge],[3.054,5.172,1.187,old]]}}
}
export function plan(i){
 const q=types[i]
 const b={floors:6,step:2.945,base:.622,kind:brick,apron:0xe8d6bf,cover:0x827c75,trim:0xe0caac,...buildings[i],...q}
 b.H=b.base+b.floors*b.step
 b.front=b.d*.5-b.out
 return b
}
