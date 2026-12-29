import {bake} from './bake.js'
import fs from 'node:fs'
import {catalog} from './catalog.mjs'
import {build} from './rig.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import * as T from 'three'
import {software} from './cpu.js'
globalThis.FileReader=class{async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}}
const dir=process.argv[2]||'/tmp/models';fs.mkdirSync(dir,{recursive:true})
for(let c of catalog)for(let adult of [false,true]){
 const age=adult?'Adult':'Baby',key=c.name+'-'+age
 let g=await new GLTFLoader().parseAsync(new Uint8Array(fs.readFileSync('client/'+c.base+'-'+age+'.glb')).buffer,'')
 let rig=build(g.scene,c,adult)
 let triangles=0;g.scene.traverse(a=>{if(a.isMesh)triangles+=a.geometry.index.count/3})
 let camera=new T.OrthographicCamera(-2,2,3.6,-.4,.1,50)
 camera.position.set(.99,1.78,10);camera.lookAt(0,0,0)
 let renderer=software({getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:im=>fs.writeFileSync('/tmp/'+key+'.rgba',im.data)})})
 renderer.setSize(400,400);renderer.render(g.scene,camera)
 let glb=await new GLTFExporter().parseAsync(g.scene,{binary:true,animations:[...g.animations,...bake(rig)]})
 fs.writeFileSync(dir+'/'+key+'.glb',new Uint8Array(glb));console.log(key,triangles,rig.legs.length)
}
