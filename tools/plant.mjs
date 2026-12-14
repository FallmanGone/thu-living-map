import esbuild from 'esbuild'
import fs from 'node:fs'
const build=await esbuild.build({
 stdin:{contents:'import {survey,writeForest} from "./src/studio/avenues.js";const out=survey(); console.log(out.length,"garden sites"); require("node:fs").writeFileSync("src/data/garden.bin",writeForest(out));',resolveDir:process.cwd()},
 bundle:true,platform:'node',format:'cjs',write:false,loader:{'.bin':'binary'}})
fs.mkdirSync('review',{recursive:true})
fs.writeFileSync('review/plant.cjs',build.outputFiles[0].contents)
await import('../review/plant.cjs')
