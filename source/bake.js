import * as T from 'three'
import {animate} from './motion.js'
export function bake(rig){
 const nodes=[]
 rig.root.traverse(a=>{if(a.isBone||a.name==='Smile'||a.name==='Tongue'||a.name==='Muzzle'||a.name==='Muzzle001')nodes.push(a)})
 const rest=nodes.map(a=>[a.position.clone(),a.quaternion.clone(),a.scale.clone()])
 const group=new T.Group()
 let clips=[]
 for(let act of ['walk','ball','paw','scratch','yawn','roll','love']){
 const times=[],samples=nodes.map(()=>[[],[],[]])
 for(let j=0;j<=48;j++){
 let t=j/20
 times.push(t)
 animate(rig,group,t*1000,act,t,'',0,false,false,null)
 nodes.forEach((a,i)=>[a.position,a.quaternion,a.scale].forEach((v,k)=>samples[i][k].push(...(j===48?rest[i][k]:v).toArray())))
 }
 let tracks=[]
 nodes.forEach((a,i)=>{
 samples[i].forEach((values,k)=>{
 let size=k===1?4:3
 if(!values.some((v,j)=>Math.abs(v-values[j%size])>.0001))return
 let Track=k===1?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
 tracks.push(new Track(a.name+'.'+['position','quaternion','scale'][k],times,values))
 })
 a.position.copy(rest[i][0]);a.quaternion.copy(rest[i][1]);a.scale.copy(rest[i][2])
 })
 clips.push(new T.AnimationClip(act==='ball'?'run':act,2.4,tracks))
 }
 return clips
}
