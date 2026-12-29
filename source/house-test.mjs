import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as T from 'three'
import fs from 'node:fs'
import {build} from './rig.js'
import {catalog} from './catalog.mjs'
import {studio} from './studio.js'
import {software} from './cpu.js'
import {cell,rot,dye,initial,place,pack,validHome,route,dna,bonus} from './identity.js'
import {encode,decode} from './club.js'
import assert from 'node:assert/strict'
const h=initial()
assert.ok(validHome(h));assert.ok(!place(h,0,4));assert.ok(!place(h,0,12))
assert.ok(route(h,12,10));assert.equal(route(h,12,4),null)
for(let i=0;i<25;i++)for(let r=0;r<4;r++)for(let d=0;d<5;d++)assert.deepEqual([cell(pack(i,r,d)),rot(pack(i,r,d)),dye(pack(i,r,d))],[i,r,d])
let all=new Set()
for(let i=0;i<48;i++){
 const p={petId:'unique-'+i},g=dna(p);all.add(g.n)
 assert.notEqual(g.food,g.avoid)
 assert.ok(bonus(p,0,g.food)>=5)
 assert.deepEqual(g,dna({...p,name:'ใหม่',xp:800}))
 const card=['โมจิ',i,0,1,3,g.n,h];assert.deepEqual(decode(encode(card)),card)
}
assert.equal(all.size,48)
assert.throws(()=>decode(encode(['M',0,0,0,0,42,{...h,slots:h.slots.map(()=>12)}])))
const full={theme:2,slots:Array.from({length:16},(_,i)=>i<12?i:i+1)}
assert.ok(validHome(full))
const {room,props}=studio(full,0,true);assert.equal(props.length,16)
room.traverse(o=>{if(o.isMesh){assert.ok(o.geometry.index);assert.ok(o.position.toArray().every(Number.isFinite))}})
const g=await new GLTFLoader().parseAsync(new Uint8Array(fs.readFileSync('client/Shiba-Baby.glb')).buffer,'')
build(g.scene,catalog[0],false)
const world=studio(h,0,false).room
world.add(g.scene);g.scene.scale.multiplyScalar(.41);g.scene.position.y=.08
const cam=new T.OrthographicCamera(-3.35,3.35,5.8,-6.26,.1,50)
cam.position.set(Math.sin(.23)*10,7.8,Math.cos(.23)*10);cam.lookAt(0,.92,0)
const r=software({getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:im=>{assert.ok(im.data.some(x=>x>0));if(process.argv[2])fs.writeFileSync(process.argv[2],im.data)}})})
r.setSize(500,900);r.render(world,cam)
console.log('3D furniture, offline render, routing, DNA and sharing OK')
