import {catalog} from './catalog.mjs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
let total=0,peak=0
for(let c of catalog)for(let age of ['Baby','Adult']){
 let file=(process.argv[2]||'/tmp/models')+'/'+c.name+'-'+age+'.glb'
 let model=await new GLTFLoader().parseAsync(new Uint8Array(readFileSync(file)).buffer,'')
 const mixer=new T.AnimationMixer(model.scene)
 let count=0
 model.scene.traverse(a=>{if(a.isMesh)count+=a.geometry.index.count/3})
 peak=Math.max(count,peak);assert(count<=25000)
 assert.equal(model.animations.length,8)
 for(const clip of model.animations){
 const action=mixer.clipAction(clip).play()
 for(let i=0;i<9;i++){
 mixer.setTime(i*clip.duration/9);model.scene.updateMatrixWorld()
 model.scene.traverse(a=>assert(a.matrixWorld.elements.every(Number.isFinite)))
 }
 action.stop()
 }
 total++
}
console.log(total,peak)
