import esbuild from 'esbuild'
import fs from 'node:fs'
import {embedded} from './embed.mjs'
const result=await esbuild.build({entryPoints:['src/main.js'],bundle:true,format:'iife',write:false,minify:true,target:['chrome96','safari16','firefox109'],

 legalComments:'inline',loader:{'.html':'text','.webp':'dataurl','.bin':'binary','.css':'text','.svg':'text'},
 plugins:[{name:'credit',setup(b){b.onLoad({filter:/[\\/]three[\\/]LICENSE$/},args=>({contents:fs.readFileSync(args.path,'utf8'),loader:'text'}))}}]})
const source=
  '(function campusProgram(){window.__campusProgram=()=>"("+Function.prototype.toString.call(campusProgram)+")()";\n'+result.outputFiles[0].text+'\n})()'
const script=source.replace(/<\/script/ig,'<\\/script')
const html=fs.readFileSync('src/index.html','utf8').replace('<!--bundle-->',()=>embedded(script))
fs.mkdirSync('offline',{recursive:true})
fs.writeFileSync('offline/index.html',html)
console.log('Open offline/index.html')
