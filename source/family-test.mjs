import fs from 'node:fs'
import assert from 'node:assert/strict'
import {initial,genes} from './identity.js'
import {DefaultLoadingManager} from 'three'
let frame,pixels
const el={clientWidth:500,clientHeight:900,style:{},getContext:k=>k==='2d'?{createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:im=>pixels=im.data}:null}
Object.assign(globalThis,{devicePixelRatio:1,window:{MOCHI:{}},document:{querySelector:()=>el,body:{classList:{contains:()=>false}}},ResizeObserver:class{observe(){}},requestAnimationFrame:f=>frame=f,ProgressEvent:class{}})
for(const f of fs.readdirSync('client').filter(f=>f.endsWith('.glb')))window.MOCHI[f]='data:application/octet-stream;base64,'+fs.readFileSync('client/'+f).toString('base64')
const {display,enterRoom,roam}=await import('./scene.js')
const friends=['Persian-Adult','Corgi-Baby'].map((key,id)=>({key,id,g:genes(id+4),items:[],trait:'ซุกซน'}))
await new Promise((resolve,reject)=>{
 DefaultLoadingManager.onLoad=resolve
 DefaultLoadingManager.onError=()=>reject(Error('model load'))
 enterRoom({friends,h:initial(),selected:-1,party:{id:0,time:900,kind:5}})
 display('Shiba-Baby',['scarf'],false,'ขี้อ้อน',false,genes(2))
})
frame(1500)
assert.ok(pixels?.some(x=>x))
if(process.argv[2])fs.writeFileSync(process.argv[2],pixels)
assert.equal(roam(11),false)
enterRoom(null)
frame(1700)
console.log('Family scene rendered and cleared')
const {mapOf}=await import('./town.js')
await new Promise(resolve=>{
 DefaultLoadingManager.onLoad=resolve
 enterRoom({friends:friends.map(f=>({...f,g:null})),h:mapOf(1800000),selected:-1})
})
frame(2100)
if(process.argv[3])fs.writeFileSync(process.argv[3],pixels)
assert.equal(roam(0),false)
assert.equal(roam(10),true)
import {travelState,landmarks,near,clear} from './explore.js'
const travel=travelState()
for(const [i,point] of [...landmarks,[-5,-5]].entries()){
 assert.ok(travel.guide(...point))
 for(let t=0;t<300;t++){travel.step(.05);assert.ok(clear(...travel.pose()))}
 assert.equal(near(...travel.pose()),i)
}
travel.stick(-1,0)
for(let t=0;t<100;t++)travel.step(.05)
assert.ok(travel.pose()[0]>=-6)
const world=await import('./scene.js')
world.steer(-1,0)
for(let t=2200;t<5200;t+=100)frame(t)
assert.ok(world.position()[0]<-4)
console.log('Open world navigation, boundaries and camera loop OK')
for(let i=0;i<4;i++){
 const skin=genes(5000000000+i*65536+21)
 await new Promise(resolve=>{
 DefaultLoadingManager.onLoad=resolve
 display(['Shiba','Persian','Corgi','Siamese'][i]+'-Baby',[],false,'ขี้เล่น',false,skin)
 })
 frame(5500+i*200)
 assert.ok(pixels.some(x=>x))
}
console.log('Four limited editions rendered')
