import {DataArrayTexture,RedFormat,LinearFilter,LinearMipmapLinearFilter} from 'three'

// 128 inscriptions per sheet. The integer part of U selects a sheet. Store
// only coverage, keeping all of the brush work at 256 by 64 pixels. Draw
// with a small reusable 2D canvas instead of a huge RGBA picture.
const width=2048,height=1024,rows=16,columns=8,n=rows*columns
export class Inscriptions {
  constructor(){
    this.map=new Map()
    this.pages=[]
    const tile=this.canvas=document.createElement('canvas')
    tile.width=width;tile.height=height
    this.ctx=tile.getContext('2d',{willReadFrequently:true})
    this.tex=new DataArrayTexture(null,width,height,1)
    this.tex.format=RedFormat
    this.tex.generateMipmaps=true
    this.tex.magFilter=LinearFilter
    this.tex.minFilter=LinearMipmapLinearFilter
    this.tex.anisotropy=4
  }
  sweep(){
    const c=this.ctx,img=c.getImageData(0,0,width,height).data
    const page=new Uint8Array(width*height)
    for(let y=0;y<height;y++){
       let i=(height-1-y)*width*4+3
       const start=y*width
       for(let x=0;x<width;x++,i+=4)page[start+x]=img[i]
    }
    this.pages.push(page)
    c.clearRect(0,0,width,height)
  }
  add(text){
    if(this.map.has(text))return this.map.get(text)
    const i=this.map.size,layer=Math.floor(i/n)
    if(i&&i%n===0)this.sweep()
    const w=256,h=64,x=i%columns*w,y=Math.floor((i%n)/columns)*h,c=this.ctx
    c.textAlign='center';c.textBaseline='middle'
    c.font='bold 51px KaiTi,STKaiti,SimSun,serif'
    c.fillStyle='#fff'
    c.save()
    const m=c.measureText(text)
    c.translate(x+w/2,y+h/2+2);c.scale((w-12)/Math.max(1,m.width),1)
    c.fillText(text,0,0);c.restore()
    const l=layer+x/width,r=layer+(x+w)/width,b=1-(y+h)/height,t=1-y/height
    const uv=[l,b,r,b,r,t,l,t]
    this.map.set(text,uv)
    return uv
  }
  finish(){
    this.sweep()
    const count=this.pages.length,data=new Uint8Array(count*width*height)
    for(let i=0;i<count;i++)data.set(this.pages[i],width*height*i)
    this.tex.image={data,width,height,depth:count}
    this.tex.needsUpdate=true
    this.pages.length=0
    this.canvas.width=this.canvas.height=1
  }
}
