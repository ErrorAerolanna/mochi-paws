import {icon} from './art.js'
import {rooms,titles,timeRoom,resolveRoom} from './rooms.mjs'
const game=document.querySelector('main'),world=document.createElement('div'),layer=document.createElement('div')
world.className='world';game.prepend(world);layer.className='atmos';world.after(layer)
const effects=['snowfall','petals','glints','maple','starfall','foam','glints','petals']
let current=-1,wanted=-1,activity='',timeout,settings,atHome=false
const url=i=>window.MOCHI?.[rooms[i]+'.webp']||rooms[i]+'.webp'
export function sceneImage(){return url(current<0?0:current)}
export function refresh(s=settings,home=atHome){
 if(!s)return
 settings=s;atHome=home
 let id=resolveRoom(s.room,home,activity,new Date().getHours())
 let label=document.querySelector('#sceneLabel')
 if(label)label.textContent=titles[id]
 if(id===wanted)return
 wanted=id
 const img=new Image()
 img.className='scenery'
 img.style.height=(id===5?114:id===7?109:100)+'%'
 img.onload=()=>{
 if(wanted!==id)return
 current=id
 const old=world.lastElementChild
 world.appendChild(img)
 if(!s.quiet&&old)img.animate([{opacity:0},{opacity:1}],{duration:460})
 if(old)setTimeout(()=>old.remove(),500)
 game.dataset.scene=rooms[id]
 document.body.style.setProperty('--back','url("'+img.src+'")')
 layer.className='atmos '+effects[id]
 layer.replaceChildren()
 for(let j=0;j<(id===5?18:12);j++){
  let el=document.createElement('i')
  let duration=id===5?2.6:7
  el.style.cssText='left:'+((j*37+9)%98)+'%;animation-duration:'+(duration+j%4)+'s;animation-delay:-'+(j*.741)+'s;scale:'+(0.5+(j%4)*.22)
  layer.appendChild(el)
 }
 }
 img.onerror=()=>{if(wanted===id)wanted=-1}
 img.src=url(id)
}
export function visit(where='',ms=0){
 clearTimeout(timeout);activity=where;refresh()
 game.querySelector('.prop')?.remove()
 if(['sleep','wash','ball','food'].includes(where)){
 const prop=document.createElement('div')
 prop.className='prop '+where
 prop.innerHTML=where==='wash'?'<i></i>'.repeat(7):where==='sleep'?'Z ᶻ ᶻ':icon(where)
 game.querySelector('#ui').before(prop)
 }
 if(ms)timeout=setTimeout(()=>visit(),ms)
}
setInterval(()=>refresh(),15000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
export function chooser(s){
 const locked=Number.isInteger(s.room)&&s.room>=0&&s.room<rooms.length
 return '<div class="landscapes"><button class="autoRoom '+(!locked?'on':'')+'" data-a="autoRoom" aria-pressed="'+!locked+'">ตามเวลาและกิจกรรม'+(locked?'':' ✓')+'</button><small>เวลาบนอุปกรณ์ตอนนี้ · '+titles[timeRoom(new Date().getHours())]+'<br>กินข้าว อาบน้ำ งีบ หรือเล่นบอล จะเปลี่ยนฉากชั่วคราว</small><div class="places">'+rooms.map((x,i)=>'<button data-a="place'+i+'" aria-pressed="'+(s.room===i)+'" class="place '+(s.room===i?'chosen':'')+'"><img src="'+url(i)+'" alt="">'+titles[i]+'</button>').join('')+'</div><small>แตะรูปเพื่อล็อกฉากที่ชอบไว้ตลอดเวลา</small></div>'
}
