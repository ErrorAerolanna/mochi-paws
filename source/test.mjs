import assert from 'node:assert/strict'
import {pool,level,draw,daily} from './rules.mjs'
assert.equal(level({xp:759}),19)
assert.equal(level({xp:760}),20)
import {catalog,isDog} from "./catalog.mjs"
assert.equal(new Set(catalog.map(c=>c.id)).size,48);assert.equal(pool(0,[],0).length,24);assert.equal(pool(1,[],0).length,24);assert.deepEqual(pool(0,pool(0,[],0).slice(1),9),[0]);assert.deepEqual(pool(1,pool(1,[],0).slice(1),9),[3]);assert.equal(pool(2,[0,1,2,3],9).length,44)
for(let team=0;team<3;team++){
 const a=pool(team,[],0)
 for(let i=0;i<10000;i++)assert(a.includes(draw(a,()=>i/10000)))
}
let s={coins:0,tickets:0,daily:{}}
daily(s);s.daily.care=[0,1];daily(s);assert.equal(s.coins,30)
s.daily.play=true;daily(s);daily(s);assert.equal(s.coins,50);assert.equal(s.tickets,1)
console.log('Growth, draws, guarantee and daily rewards OK')
import {resolveRoom,timeRoom} from './rooms.mjs'
assert.deepEqual([0,4,5,10,11,15,16,18,19,21,22,23].map(timeRoom),[4,4,1,1,2,2,3,3,0,0,4,4])
for(const [action,id] of Object.entries({food:6,wash:5,sleep:4,ball:7,catch:7,memory:0})){
 assert.equal(resolveRoom(undefined,true,action,6),id)
 for(let i=0;i<8;i++)assert.equal(resolveRoom(i,true,action,6),i)
}
assert.equal(resolveRoom(-1,true,'',12),2)
assert.equal(resolveRoom(7,false,'',12),0)
console.log('Clock boundaries, legacy settings, manual locks and activities OK')
import {equip,shop} from './stylekit.js'
import {existsSync} from 'node:fs'
assert.deepEqual(equip(['hat','bow'],shop[3]),['bow','crown'])
assert.deepEqual(equip(['bow'],shop[1]),[])
assert.equal(new Set(shop.map(t=>t[0])).size,15)
for(const c of catalog)for(let age of ['Baby','Adult']){
 assert.ok(existsSync('client/'+c.base+'-'+age+'.glb'))
 assert.ok(existsSync('client/'+c.name+'-'+age+'.png'))
}
console.log('Outfits and 96 asset profiles OK')

import {decode,encode} from './club.js'
for(let b=0;b<48;b++)for(let g=0;g<2;g++){
 let v=['โมจิ🐾',b,g,b%3,b%5]
 if(JSON.stringify(decode(encode(v)))!==JSON.stringify(v))throw Error()
}
for(let v of ['bad',encode(['a',48,1,2,0]),encode(['a',1,2,0,0]),encode([{},1,0,0,0])]){
 let rejected=false
 try{decode(v)}catch{rejected=true}
 if(!rejected)throw Error()
}
console.log('96 card round trips and invalid inputs OK')
