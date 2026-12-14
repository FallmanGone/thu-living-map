// Exercise both distribution paths, including file integrity and a real byte-range request.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {edition} from '../src/edition.js'
for(const script of ['build','standalone'])execFileSync(process.execPath,['tools/'+script+'.mjs'],{stdio:'inherit'})
const bytes=p=>fs.readFileSync('dist/'+p)
const shell=bytes('index.html').toString()
const entry=shell.match(/assets\/arrival\.[a-f0-9]{16}\.js/)[0]
assert(shell.includes('id="doorTry"')&&!shell.includes('<script src="'+entry+'"'))
assert.equal(JSON.parse(bytes('release.json')).edition,edition)
assert(fs.readFileSync('offline/index.html','utf8').includes('text/x-ink'))
const app=bytes(entry).toString()
const files=fs.readdirSync('dist/assets')
for(const file of files){
 const key='assets/'+file, buf=bytes(key)
 assert.equal(createHash('sha256').update(buf).digest('hex').slice(0,16),file.split('.')[1],file)
 if(key!==entry)assert(app.includes(key),file)
 if(file.endsWith('.gz'))assert(gunzipSync(buf).length>0)
}
const child=spawn(process.execPath,['tools/preview.mjs','0'],{stdio:['ignore','pipe','inherit']})
try{
 const url=(await once(child.stdout,'data'))[0].toString().trim()
 assert.equal(await (await fetch(url)).text(),shell)
 const r=await fetch(url+entry,{headers:{Range:'bytes=0-35'}})
 assert.equal(r.status,206)
 assert.equal(await r.text(),app.slice(0,36))
 assert.equal((await fetch(url+'package.json')).status,404)
}finally{child.kill()}
console.log('Verified both builds, '+files.length+' web assets and local preview.')
