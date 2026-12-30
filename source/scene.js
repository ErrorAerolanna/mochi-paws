import {events} from './festival.js'
import {catalog} from './catalog.mjs'
import {build} from './rig.js'
import {wardrobe} from './stylekit.js'
import {animate} from './motion.js'
let rig,trait,free,goal,until=0
export function follow(x){goal={x:Math.max(-.91,Math.min(.91,x))};until=performance.now()+1350}
const shade=document.querySelector('.shadow')
import {DefaultLoadingManager} from "three";DefaultLoadingManager.setURLModifier(url=>window.MOCHI?.[url]||url)
import {software} from './cpu.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const canvas=document.querySelector('canvas'),fallback=document.querySelector('#fallback'),scene=new T.Scene(),cam=new T.OrthographicCamera(-2,2,4,-1,.1,50)
let renderer,root,mix,model='',spin=-.13,zoom=1,emote='',start=0,low=false,last=0,parts=[],born=0
const group=new T.Group();scene.add(group,new T.HemisphereLight(0xfff8f2,0xffc39e,1.72))
for(const [x,y,z,i,c] of [[-4,6,4,2.03,0xffecdf],[3,4,-3,3.1,0xffcc77],[3,2,4,.62,0xe9eeff]]){
 let l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)
}
cam.position.set(0,1.9,10);cam.lookAt(0,0,0)
try{if(!canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true}))throw Error();renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15}catch{renderer=software(canvas)}
let reduced=false
import {studio,center,town} from './studio.js'
import {cell,route,shades,iris} from './identity.js'
let inside=null,layout='',furniture,angle=.23,at=12,path=[],travel=0,rest='',lastAuto=0
const mount=new T.Group(),foot=new T.Mesh(new T.SphereGeometry(1,18,8),new T.MeshStandardMaterial({color:'#ac6950'}))
foot.scale.set(.41,.012,.3);mount.add(group,foot);scene.add(mount)
const pointer=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),-.07)
export function pickRoom(e){
 if(!inside)return {}
 const r=canvas.getBoundingClientRect()
 cam.updateMatrixWorld();furniture.room.updateMatrixWorld()
 pointer.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam)
 let o=pointer.intersectObjects(furniture.props,true)[0]?.object
 while(o&&o.userData.index==null)o=o.parent
 const v=pointer.ray.intersectPlane(plane,new T.Vector3())
 let tile=v&&Math.abs(v.x)<2.5&&Math.abs(v.z)<2.5?Math.round(v.x)+2+5*(Math.round(v.z)+2):-1
 return {index:o?.userData.index,tile,x:v?.x,z:v?.z}
}
function profile(key,g){
 const [name,age]=key.split('-'),base=catalog.find(v=>v.name===name)
 const c=g?{...base,g,coat:g.fur?'#'+new T.Color(base.coat).lerp(new T.Color(events[g.edition]?.[4]||shades[g.fur]),g.edition!=null?.7:g.fur===6?.65:.22).getHexString():base.coat,iris:iris[g.eye],ear:base.ear*(.94+g.ear*.06),tail:base.tail*(.9+.1*g.tail)}:base
 return {age,c}
}
import {spots} from './family.js'
let guests=[],roster=''
function disposeTree(obj){obj.traverse(a=>{a.geometry?.dispose();a.material?.dispose()})}
import {travelState} from './explore.js'
let walker=travelState()
export function position(){return walker.pose()}
export function steer(x,z){walker.stick(x,z)}
export function walkTo(x,z){return walker.guide(x,z)}
export function syncPets(friends){
 if(!inside?.h.town)return
 residents({...inside,friends})
}
function cityFrame(t,dt){
 const {x,z,face,moving}=walker.step(dt)
 mount.position.set(x,.1,z);mount.rotation.y=moving?face:0
 animate(rig,group,t,moving?'follow':'look',t*.001%6,trait,0,low,false,moving?{x:.24}:null)
 group.position.x=group.position.z=group.rotation.y=0
 if(moving&&!low)group.position.y+=.05*Math.abs(Math.sin(t*.014))
 cam.position.set(x,8,z+9);cam.lookAt(x,.54,z);cam.updateMatrixWorld()
}
function residents(data){
 const friends=data?.friends||[],key=JSON.stringify([friends.map(({pose,...f})=>f),data?.h])
 if(key===roster){guests.forEach((q,i)=>q.pose=friends[i]?.pose);return}
 roster=key
 for(const q of guests){scene.remove(q.base);if(q.mesh)disposeTree(q.mesh)}
 guests=[]
 if(!renderer||!friends.length)return
 const tiles=spots(data.h)
 for(const [i,f] of friends.entries()){
 const base=new T.Group(),body=new T.Group(),q={...f,base,body,tile:tiles[i]}
 guests.push(q)
 const [x,z]=center(q.tile)
 base.position.set(f.pose?.[0]??x,.08,f.pose?.[1]??z)
 base.scale.setScalar(f.key.endsWith('Adult')?.325:.41)
 base.add(body,foot.clone());scene.add(base)
 const {age,c}=profile(f.key,f.g)
 new GLTFLoader().load(c.base+'-'+age+'.glb',file=>{
 if(!guests.includes(q)){disposeTree(file.scene);return}
 q.mesh=file.scene;body.add(q.mesh);q.mesh.scale.multiplyScalar(f.g?.scale??1)
 q.rig=build(q.mesh,c,age==='Adult');wardrobe(q.rig,f.items)
 q.mix=new T.AnimationMixer(q.mesh);q.mix.clipAction(file.animations[0]).play()
 },undefined,()=>{base.visible=false})
 }
}
function familyFrame(t,dt){
 const event=inside.party,age=(t-event?.time)/1000
 let playing=false
 for(const [i,q] of guests.entries()){
 if(!q.mesh)continue
 if(!low)q.mix.update(dt)
 if(inside.h.town&&q.pose){
 const dx=q.pose[0]-q.base.position.x,dz=q.pose[1]-q.base.position.z
 const walking=Math.hypot(dx,dz)>.06
 q.base.position.x+=dx*Math.min(1,dt*3);q.base.position.z+=dz*Math.min(1,dt*3)
 q.base.rotation.y=walking?Math.atan2(dx,dz):0
 animate(q.rig,q.body,t,walking?'follow':q.pose[2]?'love':'look',t*.001%3,q.trait,0,low,false,walking?{x:.24}:null)
 q.body.position.x=q.body.position.z=q.body.rotation.y=0
 continue
 }
 const active=event?.id===q.id&&age>=0&&age<2.35
 const mode=['ball','food','look'][event?.kind-5]
 const {x,z}=q.base.position
 const idle=(t*.001+i*3)%6
 animate(q.rig,q.body,t,active?mode:q.g?.habit??"look",active?age:idle,q.trait,0,low,false,null)
 q.body.position.x=q.body.position.z=q.body.rotation.y=0
 q.base.rotation.y=active?Math.atan2(-x,-z):angle-x*.19
 if(active){
 playing=true
 mount.rotation.y=Math.atan2(x,z)
 animate(rig,group,t,mode,age,trait,0,low,false,null)
 group.position.x=group.position.z=group.rotation.y=0
 if(!low&&mode==='ball'){
 group.position.y+=.35*Math.abs(Math.sin(age*6))
 q.body.position.y+=.35*Math.abs(Math.cos(age*6))
 }
 }
 }
 return playing
}
export function enterRoom(data){
 const key=data?JSON.stringify(data):''
 if(key===layout)return
 if(!inside||!data){at=12;angle=.23}
 if(data?.h.town&&!inside?.h.town)walker=travelState()
 residents(data)
 if(furniture&&data&&JSON.stringify([data.h,data.edit,data.selected,data.big,data.rug])===JSON.stringify([inside.h,inside.edit,inside.selected,inside.big,inside.rug])){
 inside=data;layout=key;at=12;path=[];travel=0;rest='';lastAuto=performance.now();return
 }
 if(furniture)scene.remove(furniture.room)
 inside=data;layout=key;path=[];travel=0;rest='';lastAuto=performance.now()
 if(data){
 furniture=data.h.town?town(data.h):studio(data.h,data.selected,data.edit,data.rug);scene.add(furniture.room)
 at=12;mount.scale.setScalar(data.big?.325:.41)
 }else{furniture=null;mount.scale.setScalar(1);mount.position.set(0,0,0);mount.rotation.y=0;cam.position.set(0,1.9,10);cam.lookAt(0,0,0)}
 foot.visible=!!data;fit()
}
export function orbit(dir){angle=Math.max(-.54,Math.min(.54,angle+dir));fit()}
export function roam(tile){
 if(!inside||tile<0||tile>24)return false
 if(inside.h.town){const [x,z]=center(tile);return walkTo(x,z)}
 const plan={slots:[...inside.h.slots,...guests.map(q=>q.tile)]}
 if(inside.h.town)plan.slots.unshift(...Array(8).fill(-1))
 let i=inside.h.slots.findIndex(v=>cell(v)===tile),steps=route(plan,at,tile)
 if(!steps&&i>=0){
 const edges=[tile-1,tile+1,tile-5,tile+5].filter(n=>n>=0&&n<25&&Math.abs(n%5-tile%5)<2)
 steps=edges.map(n=>route(plan,at,n)).filter(Boolean).sort((a,b)=>a.length-b.length)[0]
 }
 if(!steps)return false
 path=steps;travel=0;lastAuto=performance.now()
 rest=i===1?'sleep':i===0||i===7?'yawn':i===5?'food':i===11?'yay':i>=0?'look':''
 if(low){at=steps.at(-1)??at;path=[]}
 start=performance.now();return true
}
function homeFrame(t,dt){
 if(!low)furniture.drops?.forEach((d,i)=>d.position.y=4-(t*.003+i*1.37)%4)
 if(inside.h.town)return cityFrame(t,dt)
 if(!inside.edit&&!low&&!path.length&&t-lastAuto>9000){
 lastAuto=t
 const choices=[12,17,13,11,...[0,1,5,11].map(i=>cell(inside.h.slots[i])).filter(n=>n>=0)]
 roam(choices[Math.floor(Math.random()*choices.length)])
 }
 travel+=dt*1.95
 if(path.length&&travel>=1){at=path.shift();travel=0;start=t}
 const [x,z]=center(at),[a,b]=center(path[0]??at),f=path.length?Math.min(1,travel):0
 const seat=n=>{if(inside.h.town)return .1;const j=inside.h.slots.findIndex(v=>cell(v)===n);return [1,0,7].includes(j)?.49:.08}
 const rise=seat(at)+(seat(path[0]??at)-seat(at))*f
 mount.position.set(x+(a-x)*f,rise,z+(b-z)*f)
 mount.rotation.y=path.length?Math.atan2(a-x,b-z):angle
 animate(rig,group,t,path.length?'follow':rest,(t-start)/1000,trait,0,low,false,path.length?{x:.24}:null)
 group.position.x=0;group.position.z=0;group.rotation.y=0
 if(path.length)group.position.y+=.06*Math.abs(Math.sin(t*.012))
}

function fit(){
 reduced=document.body.classList.contains("saver")
 let w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(reduced?1.15:2,devicePixelRatio)
 renderer?.setSize(Math.min(w*r,960),Math.min(h*r,1760),false)
 if(inside){
 let H=Math.max(8.7,(5.85+Math.abs(Math.sin(angle))*3.5)*h/w)
 if(inside.h.town)H=Math.max(7,6.8*h/w)
 cam.position.set(Math.sin(angle)*10,7.8,Math.cos(angle)*10)
 cam.lookAt(0,.92,0)
 Object.assign(cam,{left:-H*w/h/2,right:H*w/h/2,top:H*(inside.edit?.407:.48),bottom:-H*(inside.edit?.593:.52)})
 cam.updateProjectionMatrix();cam.updateMatrixWorld();return
 }
 let H=Math.max(7.1,4.52*h/w)/zoom
 Object.assign(cam,{left:-H*w/h/2,right:H*w/h/2,top:H*.69,bottom:-H*.31});cam.updateProjectionMatrix()
}
new ResizeObserver(fit).observe(canvas)
export function turn(dx,z=1){spin+=dx;zoom=Math.max(.85,Math.min(1.3,zoom*z));fit()}
export function act(what){goal=null;emote=what;start=performance.now()}
export function display(key,items,quiet,nature,active,g=null){
 trait=nature;free=active
 if(!free)goal=null
 low=quiet;canvas.style.visibility=key?'visible':'hidden';fallback.hidden=true
 let id=key+':'+items+':'+(g?.n??'')
 if(id===model){fallback.hidden=!!renderer&&!!root||!key;return}
 model=id;group.position.set(0,0,0);group.scale.setScalar(1);spin=-.13;zoom=1;fit()
 if(root){group.remove(root);root.traverse(a=>{a.geometry?.dispose();a.material?.dispose()});root=null;mix=null}
 if(!key)return
 fallback.src=window.MOCHI?.[key+'.png']||key+'.png';fallback.hidden=false
 if(!renderer)return
 const {age,c}=profile(key,g)
 new GLTFLoader().load(c.base+'-'+age+'.glb',g=>{
 if(model!==id){g.scene.traverse(a=>{a.geometry?.dispose();a.material?.dispose()});return}
 fallback.hidden=true;root=g.scene;group.add(root);born=performance.now()
 if(c.g)root.scale.multiplyScalar(c.g.scale)
 rig=build(root,c,age==='Adult')
 wardrobe(rig,items)
 mix=new T.AnimationMixer(root);mix.clipAction(g.animations[0]).play()
 root.traverse(a=>{if(a.material)a.material.roughness=Math.max(.32,a.material.roughness)})
 },undefined,()=>{if(model===id)fallback.hidden=false})
}
function loop(t){
 requestAnimationFrame(loop);if(!root||document.hidden||t-last<(low?95:renderer?.cpu?60:reduced?51:32))return
 let dt=Math.min(.07,(t-last)/1000);last=t
 if(!low)mix.update(dt)
 if(t>until)goal=null
 if(inside){homeFrame(t,dt);familyFrame(t,dt)}
 else animate(rig,group,t,emote,(t-start)/1000,trait,spin,low,free,goal)
 shade.style.transform='translateX('+(group.position.x*100/(cam.right*1.28))+'%) scale('+(1-group.position.y*.52)+')'
 renderer.render(scene,cam)
}
requestAnimationFrame(loop)
