// The seal is a drawing of the old gate, also used at a larger size during loading.
const glyphs={
 play:'<path d="m6 4 13 8-13 8Z" stroke-linejoin="round" fill="currentColor"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',
 arch:'<path d="M2 20h20M3 19v-7l4-3V6h2V4h6v2h2v3l4 3v7M7 19V9m10 10V9M9 19v-5a3 3 0 0 1 6 0v5M6.9 7h10M9 9h6M5 15v3m14-3v3" stroke-width="1.26"/>',
 search:'<circle cx="10" cy="10" r="6.7"/><path d="m15.3 15.3 5.5 5.5"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.35"/>',
 places:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/>',
 fit:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/><circle cx="12" cy="12" r="3.2"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 left:'<path d="m14.5 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="m5 15 7-7 7 7"/>',
 eye:'<path d="M2.5 12s3-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3.2"/>',
 camera:'<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H8l2-3h4l2 3h3.5A1.5 1.5 0 0 1 21 8.5v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="4"/>',
 settings:'<path d="M4 6h5m4 0h7M4 12h10m4 0h2M4 18h2m4 0h10"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
 expand:'<path d="M9 4H4v5m11-5h5v5m-5 11h5v-5M4 15v5h5"/>',
 shrink:'<path d="M4 9h5V4m6 0v5h5m-5 11v-5h5M4 15h5v5"/>',
 rotl:'<path d="M5.5 13.5a7 7 0 1 0 1.9-6.8"/><path d="M4.6 3.6v4.2h4.2"/>',
 rotr:'<path d="M18.5 13.5a7 7 0 1 1-1.9-6.8"/><path d="M19.4 3.6v4.2h-4.2"/>',
 label:'<rect x="3" y="4.5" width="18" height="12" rx="2.6"/><path d="m9.5 16.5 2.5 3 2.5-3M7.5 9h9M7.5 12h5.5"/>',
 keys:'<rect x="2.5" y="6" width="19" height="12" rx="2.2"/><path d="M6 10h.01M9.3 10h.01M12.6 10h.01M15.9 10h.01M7.5 14h9" stroke-width="2"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/>',
 sun:'<circle cx="12" cy="12" r="4.4" fill="#eab561" stroke="#b9833c"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" stroke="#c28a41"/>',
 moon:'<path d="M11 3c-2.8 6 3.2 12.9 10 10A9.1 9.1 0 1 1 11 3Z" fill="#dba95e" stroke="#b6853c"/><path d="M17 3v5m-2.5-2.5h5M21 9v1m-.5-.5h1" stroke="#bd914b"/>',
 overcast:'<path d="M6.6 18.8a5 5 0 1 1-.2-10A6.6 6.6 0 0 1 19 10a4.5 4.5 0 0 1-1.5 8.8Z" fill="#89a9af" fill-opacity=".46"/>',
 cloud:'<circle cx="8" cy="8" r="5" fill="#ecc075" stroke="#cd9345"/><path d="M7 20a4.6 4.6 0 0 1 .1-9.2 6 6 0 0 1 11.5 1.3 4 4 0 0 1-1 7.9Z" fill="#b7ced0" stroke="#547881"/>',
 fog:'<path d="M5 6h10m2.5 0H20M3 10h6m3 0h9M5 14h14M3 18h12m3 0h2"/>',
 powder:'<circle cx="8.5" cy="8" r="3.5" fill="#ffe1a0" stroke="#d99d3b"/><path d="M8.5 2V1m-6.5 7H1m12.5-5L15 1.7M3.8 3 2.5 1.7M14.5 8H16" stroke="#cb9137"/><path d="m2 20 6-7.5 2.8 3L16 9l6 11Zm10-7 3.5 1.3 2.7-1.4" fill="#f1f9fd" stroke="#698d99"/>',
 snow:'<path d="M12 2v20m-3-17 3 3 3-3M9 19l3-3 3 3M3 7l18 10M3 17 21 7M4.5 11 8 10 7.75 6M16 18l-.1-4 3.6-1M7.75 18 8 14l-3.5-1M16 6l-.1 4 3.6 1"/>',
 rain:'<path d="M6 14a4.1 4.1 0 0 1 .7-8 6.1 6.1 0 0 1 11.5 1 3.7 3.7 0 0 1-.7 7Z" fill="#769ca8" fill-opacity=".5"/><path d="m9 17-2 3m6-3-2 4m6-4-2 3"/>',
 storm:'<path d="M6 14a4.1 4.1 0 0 1 .7-8 6.1 6.1 0 0 1 11.5 1 3.7 3.7 0 0 1-.7 7Z" fill="#78919c"/><path d="m13 10-4 6h4l-2 6 6-8h-4l2-4Z" fill="#ecc47d" stroke="#d89b40"/>',
 live:'<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M6 7a8 8 0 0 0 0 10M18 7a8 8 0 0 1 0 10M3 4a12 12 0 0 0 0 16M21 4a12 12 0 0 1 0 16"/>'
}
export const icon=(name,size=21)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[name]||'')+'</svg>'
export function icons(){
 document.querySelectorAll('[data-icon]').forEach(el=>{
   const k=el.dataset.icon
   el.insertAdjacentHTML('afterbegin',icon(k,({left:16,right:16,up:15,down:14,close:16,info:16,copy:16,expand:19,pin:15,search:18,rotl:21,rotr:21,keys:18})[k]||21))
 })
 document.querySelector('#mark').innerHTML=icon('arch',30)
 
}
