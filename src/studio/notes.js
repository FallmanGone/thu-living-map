// Readings superseding information attached to older building footprints.
// Photo and document citations are maintained with the corresponding
// model studies under research/. Inferred geometry remains identified.
const notes={
  165:['早期教工公寓','两端的屋顶各退下一层。公寓朝向中间的旧廊道，早年连着共用食堂。','photo'],
  166:['早期教工公寓','三层楼身，端部的两侧降为两层。隔着旧食堂与二公寓相望。','photo'],
  172:['西区便民服务站','寓园东面，沿街的小铺在公寓北边连成一排。','group','西区便民服务站'],
  315:['二区 · 社区服务','沿街的几处入口朝向树荫下的小广场。','group','清华园社区服务中心'],
  469:['北院十六号','早年朱自清先生曾在北院居住。临河的老房子修缮后，北院学生活动中心在 2026 年校庆时揭幕。','photo','北院学生活动中心'],
  493:['文北楼 · 松山金炯珠楼','沿着门前的小路找一找，石赑屃就在楼前。','photo']
}
for(let i=106;i<=112;i++)notes[i]=['新林楼 · 二层住宅','七座砖楼沿路排开，每座设三个单元。南窗开在连成一线的屋檐下。','group',i===106?'新林楼':'']
export function reading(i,source){
 const v=notes[i]
 if(!v)return source
 const [title,note,confidence,name]=v
 return {...source,title,note,confidence,...(name?{name}:{})}
}

