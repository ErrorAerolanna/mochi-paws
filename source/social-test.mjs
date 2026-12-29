import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {api} from './server.js'
import {remember,mood,okLife} from './life.js'
import {encode} from './club.js'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_club.sql','utf8').replaceAll('--> statement-breakpoint',''))
db.exec(readFileSync('drizzle/0001_town.sql','utf8').replaceAll('--> statement-breakpoint',''))
db.exec(readFileSync('drizzle/0002_motion.sql','utf8'))
const shim={prepare(sql){const q=db.prepare(sql);return {bind(...v){return {first:()=>q.get(...v),all:()=>({results:q.all(...v)}),run:()=>({meta:q.run(...v)})}}}}}
async function send(uid,op,data={}){
 const r=await api(new Request('https://game/api/club',{method:'POST',headers:{Origin:'https://game','Content-Type':'application/json'},body:JSON.stringify({op,...data})}),shim,uid)
 return r.json()
}
const a=await send('a','join'),b=await send('b','join'),c=await send('c','join')
assert.ok((await send(null,'join')).error)
let card=encode(['M',1,1,1,1])
await send('a','profile',{card,room:3})
await send('a','invite',b)
assert.equal((await send('b','info')).friends[0].card,null)
assert.equal((await send('b','invite',a)).friends[0].card,card)
assert.equal((await send('a','town',{card})).visitors.length,0)
assert.equal((await send('c','town',{card})).visitors.length,0)
assert.deepEqual((await send('b','town',{card})).visitors,[{code:a.code,pet:card}])
await send('a','town',{card,pose:[1.25,-3,2]})
assert.deepEqual((await send('b','town',{card})).visitors[0].pose,[1.25,-3,2])
assert.ok((await send('a','town',{card,pose:[0,99,2]})).error)
assert.ok((await send('a','town',{card,pose:[0,0,6]})).error)
await send('a','leaveTown')
assert.equal((await send('b','town',{card})).visitors.length,0)
db.exec('UPDATE town SET seen=0')
assert.equal((await send('a','town',{card})).visitors.length,0)
assert.ok((await send('a','town',{card:'invalid'})).error)
assert.equal((await send('c','info')).friends.length,0)
for(let k of ['gift','heart'])for(let i=0;i<2;i++)await send('a',k,b)
await send('c','gift',b)
assert.equal((await send('b','info')).inbox.length,2)
const save={ver:1,pets:[{name:'M'}]}
await send('a','backup',{save,version:0})
assert.ok((await send('a','backup',{save,version:0})).error)
assert.deepEqual((await send('a','load')).save,save)
assert.equal((await send('b','load')).save,null)
assert.equal((await send('a','hide')).sharing,false)
assert.equal((await send('b','info')).friends[0].card,null)
assert.equal((await send('b','info')).friends[0].room,null)
assert.ok((await send(null,'load')).error)
await send('a','remove',b)
assert.equal((await send('b','info')).friends.length,0)
let pet={stats:[80,80,80,80]}
for(let i=0;i<20;i++)remember(pet,5,'M')
assert.ok(okLife(pet));assert.equal(pet.life.logs.length,16)
assert.equal(mood(pet),'ตื่นเต้น');pet.stats[3]=0;assert.equal(mood(pet),'ง่วงจัง')
console.log('3 accounts, private saves, friend privacy, daily stickers, mood and memories OK')
assert.equal((await send('a','status')).version,1)
assert.ok((await send('a','backup',{save,version:1,account:b.code})).error)
assert.equal((await send('a','load',{account:a.code})).version,1)
