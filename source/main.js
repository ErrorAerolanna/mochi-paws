import {effect,voice,hush} from './sound.js'
import {catalog,isDog} from './catalog.mjs'
import {shop,equip} from './stylekit.js'
let focus=0,adultPreview=false,filter=0,category=0,tryOn=null
const groups=['ศีรษะ','ลำตัว','ตกแต่ง'],slots=[['ผม','หมวก'],['คอ','ชุด','หลัง'],['เบาะ','ออรา']]
import {refresh,visit,sceneImage,chooser} from './palette.js'
import {gift,icon,logo} from './art.js'
import {display,turn,act,follow,enterRoom,pickRoom,orbit,roam,position,steer,walkTo,syncPets} from './scene.js'
import {breeds,thai,day,level,pool,draw,daily} from './rules.mjs'
const $=s=>document.querySelector(s),ui=$('#ui'),key='mochi.v1',main=$('main'),names=['โมจิ','ถุงเงิน','เต้าหู้','มะลิ','พุดดิ้ง','ดังโงะ','ข้าวปั้น'],traits=['ขี้อ้อน','ซุกซน','ขี้เซา','ช่างสงสัย','ขี้เล่น'],pick=a=>a[Math.floor(Math.random()*a.length)]
const safe=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
let s={ver:1,rev:0,phase:'welcome',player:'',pets:[],index:0,coins:0,tickets:0,miss:0,daily:{},best:[0,0],owned:['scarf'],quiet:matchMedia('(prefers-reduced-motion:reduce)').matches},temp=false,p,page='',team=2,box=2,nickname='',timer,audio,run,now=()=>Date.now(),cool={},nap=0
import {migrate,historyOf,snapshot,plan,release,newer} from './vault.js'
let lastRaw=null,link=null,job,locked=false,statusText='',newRelease='',blocked=false
const syncKey=key+'.link'
const unpack=t=>migrate(t,valid)
const listBackups=()=>{try{return historyOf(localStorage,key)}catch{return []}}
const summary=t=>t.pets.length+' ตัว · '+t.coins+' เหรียญ · '+t.tickets+' ตั๋ว'
const compareSave=t=>summary(t)+(t.pets.length?' · '+t.pets[t.index].name+' Lv.'+level(t.pets[t.index]):'')+' · '+new Date(t.savedAt).toLocaleString('th-TH')
function initSave(){
 daily(s)
 try{
  lastRaw=localStorage.getItem(key)
  if(lastRaw!==null){
   const old=JSON.parse(lastRaw),next=unpack(old)
   if(old.schema!==2)snapshot(localStorage,key,lastRaw,'ก่อนอัปเกรด')
   s=next
  }else s=unpack(s)
  const raw=JSON.stringify(s)
  localStorage.setItem(key,raw);lastRaw=raw
  if(hosted)try{link=JSON.parse(localStorage.getItem(syncKey))}catch{}
 }catch{
  if(lastRaw!==null){blocked=true;page='vault';statusText='เปิดเซฟไม่ได้ เก็บต้นฉบับไว้แล้ว เลือกกู้คืนหรือนำเข้าไฟล์'}
  else temp=true
  if(!s.playerId)s=unpack(s)
 }
}
function setLink(v){
 if(v)localStorage.setItem(syncKey,JSON.stringify(v))
 else localStorage.removeItem(syncKey)
 link=v
}
function save(reason='ก่อนบันทึก'){
 if(temp||blocked)return false
 try{
  if(localStorage.getItem(key)!==lastRaw){location.reload();return false}
  const next={...s,rev:s.rev+1,savedAt:now()}
  if(!valid(next))throw Error('invalid save')
  const raw=JSON.stringify(next)
  if(s.pets.length||reason!=='ก่อนบันทึก')snapshot(localStorage,key,lastRaw,reason)
  localStorage.setItem(key,raw);lastRaw=raw;Object.assign(s,next)
  if(link){mark('รอซิงก์');schedule()}
  return true
 }catch{temp=true;note('เซฟไม่ได้ กรุณาส่งออกไฟล์ก่อนปิดเกม');return false}
}
function restore(t,reason,auto=false){
 const before=s,wasBlocked=blocked
 if(temp)return false
 if(!auto)setLink(null)
 s={...t,rev:before.rev};blocked=false
 if(!save(reason)){s=before;blocked=wasBlocked;return false}
 guestRoom=null;run=null;tryOn=null;nickname='';cool={};clearTimeout(nap);nap=0
 if(!auto)mark('กู้คืนแล้ว · ปิดซิงก์อัตโนมัติ')
 open('');return true
}
function mark(msg){statusText=msg;if($('#syncStatus'))$('#syncStatus').textContent=msg}
function schedule(ms=1200){
 clearTimeout(job)
 if(link&&hosted)job=setTimeout(()=>syncNow('auto'),ms)
}
async function requestSave(op,extra={}){
 const r=await fetch('/api/club',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),body:JSON.stringify({op,...extra})})
 if(r.status===401)throw Error('signin')
 const d=await r.json()
 if(!r.ok||d.joined===false||!d.code)throw Error(d.error||'กรุณาเชื่อมบัญชีใหม่')
 return d
}
async function syncNow(mode){
 if(typeof navigator!=='undefined'&&navigator.onLine===false&&hosted){mark('ออฟไลน์ · เก็บเซฟในเครื่อง');if(mode!=='auto')note(statusText);return}
 if(!hosted||blocked||temp||locked||working||mode==='auto'&&!link)return
 if(mode==='enable'&&!s.pets.length)return note('รับน้องก่อน หรือเลือกโหลดคลาวด์')
 locked=true
 const before=s.rev,prev=link
 try{
  const info=await requestSave(mode==='auto'?'status':'join')
  if(before!==s.rev||prev!==link||localStorage.getItem(key)!==lastRaw)return
  const state=plan(link,s,info)
  if(mode==='auto'){
   if(state==='account'||state==='conflict'){mark('พักซิงก์ · เลือกเซฟในตั้งค่า');if(!link.warn){note(statusText);setLink({...link,warn:true})}return}
   if(state==='clean'){mark('ซิงก์แล้ว · รุ่น '+info.version);return}
   if(state==='pull'&&(page||nap||run||s.phase!=='home'||document.hidden)){mark('คลาวด์มีเซฟใหม่ · กลับหน้าบ้านเพื่อโหลด');return}
  }
  const pull=mode==='pull'||mode==='auto'&&state==='pull'
  const dirty=mode==='auto'&&state==='push'
  let remote
  if(pull||!dirty&&info.version){
   if(!info.version)return note('บัญชีนี้ยังไม่มีเซฟคลาวด์')
   const d=await requestSave('load',{account:info.code})
   if(d.version!==info.version||s.rev!==before||link!==prev)return mark('ข้อมูลเปลี่ยนแล้ว โปรดลองใหม่')
   remote=unpack(d.save)
  }
  if(mode!=='auto'){
   const question='บัญชี '+info.code+'\nเครื่องนี้ '+compareSave(s)+'\nคลาวด์ '+(remote?compareSave(remote):'ว่าง')+'\n'
   if(!confirm(question+(pull?'โหลดจากคลาวด์แทนเซฟในเครื่อง':(info.version?'ใช้เซฟเครื่องนี้แทนคลาวด์':'สำรองเครื่องนี้ขึ้นคลาวด์'))+(mode==='enable'||pull?' และเปิดซิงก์อัตโนมัติ?':'?')))return
  }
  if(before!==s.rev||prev!==link||localStorage.getItem(key)!==lastRaw)return
  let version=info.version
  if(pull){
   if(mode==='auto'&&(page||run||nap||s.phase!=='home'||remote.playerId!==s.playerId))return mark('เลือกโหลดเซฟคลาวด์เองในตั้งค่า')
   if(!restore(remote,'ก่อนโหลดคลาวด์',true))return
  }else{
   if(!s.pets.length)return note('รับน้องก่อนสำรองขึ้นคลาวด์')
   const d=await requestSave('backup',{account:info.code,version,save:s})
   version=d.version
   if(link!==prev)return
  }
  if(mode!=='push'||link)setLink({account:info.code,version,player:s.playerId,rev:pull?s.rev:before})
  if(cloud?.code===info.code)cloud.version=version
  mark((link?'ซิงก์แล้ว':'สำรองแล้ว')+' · รุ่น '+version)
  if(mode!=='auto'||pull)note(statusText)
  if(s.rev!==before&&!pull)schedule()
  if(['vault','online'].includes(page))render()
 }catch(e){if(e.message==='signin'){mark('ลงชื่อเข้าใช้เพื่อซิงก์');if(mode!=='auto')open('signin');return}mark(e.message?.includes('เซฟ')?e.message:'เชื่อมต่อไม่ได้ · เก็บเซฟในเครื่อง');if(mode!=='auto')note(statusText)}
 finally{locked=false}
}
function vault(){
 const cards=listBackups().map(({time,raw,reason},i)=>{
  try{const v=unpack(JSON.parse(raw));return '<div class="paper"><small>'+safe(reason)+' · '+new Date(time).toLocaleString('th-TH')+'<br>'+summary(v)+'</small>'+btn('recover'+i,'กู้คืน')+'</div>'}catch{return ''}
 })
 return panel('เซฟและการอัปเดต',stack('<small>MOCHI PAWS '+release+' · '+(temp?'เซฟชั่วคราว':'เครื่องนี้')+'<br>Player ID</small><input readonly value="'+s.playerId+'"><small>'+summary(s)+'</small>', '<small>บันทึกล่าสุด '+new Date(s.savedAt).toLocaleString('th-TH')+'</small><small id="syncStatus">'+safe(statusText||(link?'เปิดซิงก์แล้ว':'บันทึกในเครื่อง'))+'</small>',
 hosted&&!blocked&&!temp?stack(link?btn('unsync','ปิดซิงก์อัตโนมัติ'):btn('enableSync','เปิดซิงก์ด้วยเซฟเครื่องนี้'),row(btn('netBackup','สำรองคลาวด์'),btn('netLoad','โหลดคลาวด์'))):'<small>ซิงก์คลาวด์ได้ในเว็บหลัก</small>',
 row(btn('export','ส่งออกไฟล์'),btn('import','นำเข้าไฟล์'))+'<input hidden type="file" accept=".json" id="file">',
 nativeD||nativeI||window.MOCHI?'':btn('checkUpdate',newRelease?'อัปเดตเป็น '+newRelease:'ตรวจเวอร์ชันใหม่'),
 '<b>จุดกู้คืนล่าสุด · สูงสุด 5 จุด</b>',...cards),!blocked)
}
async function versions(manual=false){
 if(nativeD||nativeI||window.MOCHI||location.protocol==='file:')return
 try{
  let {version}=await (await fetch('./version.json?t='+Date.now(),{cache:'no-store'})).json()
  if(!newer(version)){if(manual)note('ใช้เวอร์ชันล่าสุดแล้ว');return}
  const fresh=newRelease!==version;newRelease=version
  if(fresh)note('มีเวอร์ชัน '+version+' · เปิดตั้งค่าเพื่ออัปเดต')
  if(blocked||temp||!manual||!confirm('สำรองเซฟแล้วเปิดเกมเวอร์ชัน '+version+'?'))return
  if(!save('ก่อนอัปเดต'))return
  const reg=await navigator.serviceWorker?.getRegistration()
  if(reg){await reg.update();if(reg.installing)await new Promise(resolve=>{const w=reg.installing;setTimeout(resolve,15000);w.addEventListener('statechange',()=>{if(['installed','redundant'].includes(w.state))resolve()})})
   if(reg.waiting){navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});reg.waiting.postMessage('activate');return}}
  location.reload()
 }catch{if(manual)note('ตรวจอัปเดตไม่ได้ โปรดเช็กอินเทอร์เน็ต')}
}
addEventListener('storage',e=>{if(e.key===syncKey||e.key===key&&e.newValue!==lastRaw)location.reload()})
addEventListener('online',()=>schedule(100))
addEventListener('focus',()=>schedule(300))
const nativeD=window.MochiAndroid, nativeI=window.webkit?.messageHandlers?.mochi
function nativeCall(action,value=''){
 if(nativeD)nativeD.post(action,String(value))
 else nativeI?.postMessage({action,value:String(value)})
}
function vibrate(){
 if(s.haptic===false)return
 if(nativeD||nativeI)nativeCall('haptic')
 else if(typeof navigator!=='undefined')navigator.vibrate?.(18)
}
function mobilePanel(){
 const native=!!(nativeD||nativeI)
 return panel('Web Edition',stack('<small>MOCHI PAWS · '+release+'</small>',btn('powerMode',s.saver?'ประหยัดแบต · เปิด':'ประหยัดแบต · ปิด','',s.saver?'on':''),native||navigator.vibrate?btn('pulseMode',s.haptic===false?'แรงสั่น · ปิด':'แรงสั่น · เปิด'):'',native?btn('remind','เตือนให้กลับมาเล่นใน 4 ชม.','heart'):'',native?btn('remindOff','ยกเลิกการเตือน'):'','<small>'+(native?'เล่นออฟไลน์ได้ · ตั้งเตือนครั้งเดียวบนเครื่องนี้ ย้ายเซฟด้วยไฟล์ JSON':hosted?'เปิดซิงก์ในเมนูเซฟ แล้วเกมจะลองซิงก์อีกครั้งเมื่อกลับมาออนไลน์':'บันทึกในเครื่อง · ใช้ไฟล์ JSON ย้ายระหว่างเครื่อง')+'</small>',btn('vault','เซฟและการอัปเดต','book'),!native&&!window.MOCHI?btn('addMobile','เพิ่มเกมบนหน้าจอหลัก'):''))
}
let promptInstall
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e})
window.mochiNotice=t=>note(t)
window.mochiBack=()=>{if(page&&!blocked)click('back')}
function mobileAction(a){
 if(a==='powerMode'){s.saver=!s.saver;save();render();turn(0,1);return}
 if(a==='pulseMode'){s.haptic=s.haptic===false;save();render();vibrate();return}
 if(a==='remind'||a==='remindOff')return nativeCall(a)
 if(a==='addMobile'){
 if(promptInstall){promptInstall.prompt();promptInstall=null}
 else note('Safari ใช้แชร์ · Chrome ใช้เมนู ⋮ แล้วเพิ่มไปยังหน้าจอหลัก')
 }
}

function note(t){clearTimeout(timer);$('#toast').textContent=t;timer=setTimeout(()=>$('#toast').textContent='',2450)}
const sex=['ไม่ระบุ','เพศผู้','เพศเมีย'],gender=a=>sex[a.sex]||sex[0]
const sliders=()=>[['voice','เสียงสัตว์เลี้ยง'],['fx','เสียงเอฟเฟกต์']].map(([id,label])=>'<label>'+label+' <output id="'+id+'Val">'+(s[id]??75)+'%</output><input type="range" min="0" max="100" step="5" data-volume="'+id+'" value="'+(s[id]??75)+'"></label>').join('')
function callPet(b,baby,trait){
 const v=guestRoom&&decode(guestRoom.card)
 if(!s.mute)voice(catalog[b].cat,baby,v?traits[v[4]]:trait,(s.voice??75)/100,v?.length===7?genes(v[5]).pitch:page!=='model'&&p?dna(p).pitch:1)
}
function beep(hz=590){
 if(s.mute)return
 if(p&&['pet','hello','name'].includes(hz))return callPet(p.b,asset(p).endsWith('Baby'),p.trait)
 if(s.fx!==0)effect(hz,false,(s.fx??75)/100)
}
ui.oninput=e=>{let id=e.target.dataset.volume;if(id){s[id]=+e.target.value;$('#'+id+'Val').textContent=s[id]+'%'}}
ui.onchange=e=>{if(e.target.dataset.volume){save();beep(e.target.dataset.volume==='voice'&&p?'pet':590)}}

function burst(k='heart'){if(s.quiet)return;for(let i=0;i<7;i++){let el=document.createElement('div');el.className='spark';el.innerHTML=icon(k);el.style.cssText='left:'+(19+Math.random()*58)+'%;top:'+(35+Math.random()*27)+'%;animation-delay:'+i*.063+'s';main.append(el);setTimeout(()=>el.remove(),1900)}}
for(let i=0;i<23;i++){let a=document.createElement('i');a.className='snow';a.style.cssText='width:4px;height:4px;top:'+Math.random()*93+'%;left:'+Math.random()*99+'%;animation-delay:-'+Math.random()*6+'s';main.prepend(a)}
const btn=(a,label='',ic='',cl='')=>'<button class="'+cl+'" data-a="'+a+'" aria-label="'+(label.replace(/<[^>]*>/g,'')||({sound:'เสียง',opts:'ตั้งค่า',back:'ปิด',mail:'จดหมาย',moves:'ชวนน้องเล่น',places:'เลือกฉาก',photo:'ถ่ายรูป',dress:'แต่งตัว'}[a]||a))+'">'+icon(ic)+label+'</button>',big=(a,t,i)=>btn(a,t,i,'big'),round=(a,i)=>btn(a,'',i,'round'),row=(...a)=>'<div class="row">'+a.join('')+'</div>',stack=(...a)=>'<div class="stack">'+a.join('')+'</div>',bottom=t=>'<div class="bottom">'+t+'</div>',hint=t=>'<div class="hint">'+t+'</div>',title=t=>'<div class="title">'+t+'</div>',sheet=t=>'<section class="sheet">'+t+'</section>',panel=(h,t,x=true)=>'<div class="dark"></div><section class="dialog">'+(x?btn('back','','close','close'):'')+'<h2>'+h+'</h2>'+t+'</section>',bar=t=>'<div class="bar">'+t+'</div>',grid=t=>'<div class="grid">'+t+'</div>',ph=x=>{s.phase=x;page='';save();render()},open=x=>{page=x;render()},asset=a=>breeds[a.b]+'-'+(level(a)>=20&&!a.small?'Adult':'Baby'),list=()=>pool(team,s.pets.map(a=>a.b),s.miss)
import {activities,mood,remember,okLife} from './life.js'
import {rooms,titles} from './rooms.mjs'
let cloud,working=false,guestRoom,duo,playKind
const hosted=location.hostname==='mochi-paws-27-k7m9.pluckytern2048.chatgpt.site'
function diary(){
 const x=p.life,top=x?.count.indexOf(Math.max(...x.count))
 return panel('บันทึกของ '+safe(p.name),stack('<div class="paper">'+mood(p)+(x?' · ชอบ'+activities[top]+'ที่สุด':'')+'</div>',btn('pair','ชวนเพื่อนมาเล่น','paw'),...(x?.logs.map(e=>'<small>'+new Date(e.time).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'})+' · '+activities[e.i]+(e.friend?' กับ '+safe(e.friend):'')+'</small>')||['ลองดูแลน้องเพื่อสร้างความทรงจำ'])))
}
import {pair,rank,validFamily} from './family.js'
const family=()=>s.family??={ids:[],links:{}}
const mates=()=>family().ids.map(id=>s.pets.find(a=>a.petId===id)).filter(a=>a&&a!==p)
const score=q=>family().links[pair(p,q)]||0
let party=null
function familyPanel(){
 const m=mates()
 return panel('ครอบครัว · '+(1+m.length)+'/3',stack(
 row(btn('studio','กลับบ้าน','home','on')),
 '<small>'+safe(p.name)+' อยู่บ้านแล้ว · เลือกเพื่อนอีก 2 ตัว</small>',
 ...s.pets.map((q,i)=>{
 if(q===p)return ''
 const n=score(q)
 return '<div class="paper">'+row('<img width="58" src="'+asset(q)+'.png">','<div>'+safe(q.name)+'<br><small>'+rank(n)+' · '+n+' ครั้ง</small></div>',btn('join'+i,m.includes(q)?'ออกจากห้อง':'เข้าบ้าน','',m.includes(q)?'on':''))+(m.includes(q)?btn('lead'+i,'เลือกเป็นตัวหลัก'):'')+'</div>'
 }),s.pets.length===1?'รับน้องเพิ่มจากกาชา แล้วกลับมาชวนเล่นกันนะ':'<small>เล่นด้วยกันใช้พลังตัวละ 8 · สนิทขึ้นที่ 2, 5 และ 10 ครั้ง</small>'))
}
function lead(i){
 tick()
 if(s.family)s.family.ids=s.family.ids.map(id=>id===s.pets[i].petId?p.petId:id)
 s.index=i;s.pets[i].tick=now();save()
}
function join(i){
 const q=s.pets[i],m=mates()
 if(!q||q===p)return
 if(m.includes(q))m.splice(m.indexOf(q),1)
 else if(m.length<2)m.push(q)
 else return note('บ้านเต็มแล้ว เลือกให้น้องออกจากห้องก่อน')
 family().ids=m.map(a=>a.petId)
 party=null;save();render()
}

function playTogether(j,room=false){
 const q=s.pets[j]
 if(!q||q===p)return
 if(Math.min(q.stats[3],p.stats[3])<10)return note('ให้ทั้งคู่พักก่อนนะ')
 playKind=5+(((p.life?.count[5]||0)+(p.life?.count[6]||0)+(p.life?.count[7]||0))%3)
 duo=q
 for(let [a,b] of [[p,q],[q,p]]){
 remember(a,playKind,b.name);a.stats[1]=Math.min(100,a.stats[1]+12);a.stats[3]-=8;a.bond+=1
 }
 const k=pair(p,q)
 family().links[k]=score(q)+1
 if(room){
 party={id:q.petId,kind:playKind,time:performance.now()}
 save();render();burst();beep('pet');note(activities[playKind]+' · '+rank(score(q))+' ♥ '+score(q));return
 }
 save();open('duo');burst();beep('pet')
}
function together(){
 return panel(activities[playKind],stack('<div class="duo k'+playKind+'">'+[p,duo].map(a=>'<img src="'+asset(a)+'.png">').join('')+'</div>',safe(p.name)+' × '+safe(duo.name),'<small>ความสุขเพิ่มขึ้น · พลัง −8 · ผูกพัน +1</small>',btn('life','ดูความทรงจำ','book')))
}
const inviteMatch=()=>/^#friend=([a-f0-9]{12})$/.exec(location.hash||'')?.[1]||''
let invited=inviteMatch()
function authPanel(){
 const ret='/'+(invited?'#friend='+invited:'')
 return panel('เล่นกับเพื่อน',stack('เล่นคนเดียวได้ทันที เซฟจะอยู่ในเบราว์เซอร์นี้','<a style="display:block;background:#a73441;color:white;border-radius:18px;padding:14px;pointer-events:auto" target="_top" href="/signin-with-chatgpt?return_to='+encodeURIComponent(ret)+'">เข้าสู่ระบบด้วย ChatGPT</a>','<small>ลงชื่อเข้าใช้เพื่อเพิ่มเพื่อนหรือซิงก์เซฟ การ์ดและฉากจะเห็นได้เฉพาะเพื่อนที่รับแล้วเมื่อคุณกดแชร์</small>',btn('back','เล่นต่อในเครื่อง')))
}
async function shareFriend(){
 const url=location.origin+'/#friend='+cloud.code
 try{if(navigator.share)await navigator.share({title:'Mochi Paws',url})
 else{await navigator.clipboard.writeText(url);note('คัดลอกลิงก์แล้ว')}}
 catch(e){if(e.name!=='AbortError')prompt('คัดลอกลิงก์ชวนเพื่อน',url)}
}
addEventListener('hashchange',()=>{invited=inviteMatch();if(invited)note('เปิดสมุด → ออนไลน์ เพื่อส่งคำขอเพื่อน')})
function online(){
 if(nativeD||nativeI)return panel('โหมดออฟไลน์',stack('ย้ายเซฟด้วยไฟล์ JSON ก่อนเปิดเว็บบัญชี',btn('vault','จัดการเซฟ','book'),btn('webAccount','เปิดเว็บหลัก')))
 if(!hosted)return panel('ชมรมออนไลน์',stack('เข้าเว็บหลักเพื่อเล่นกับเพื่อนและซิงก์เซฟ','<small>ย้ายเซฟผ่านการสำรองและนำเข้าในตั้งค่า</small>','<a href="https://mochi-paws-27-k7m9.pluckytern2048.chatgpt.site" target="_blank" rel="noopener">เปิดเว็บบัญชี ChatGPT ↗</a>'))
 if(!cloud?.joined)return panel('บัญชีออนไลน์',stack('ใช้บัญชี ChatGPT ของคุณในเว็บนี้','<small>เพื่อนจะเห็นเฉพาะการ์ดและฉากที่คุณเลือกแชร์ เลือกเปิดซิงก์ได้ในตั้งค่า</small>',big('netJoin','สร้างหรือเปิดบัญชี','paw')))
 let {friends,inbox,version,code}=cloud
 return panel('บ้านออนไลน์',stack('<small>รหัสเพื่อนของฉัน</small><input readonly value="'+code+'" onclick="this.select()">',row(btn('shareFriend','ลิงก์ชวนเพื่อน','heart'),btn('netInfo','รีเฟรช')),row(btn('netProfile','แชร์น้องและบ้าน'),cloud.sharing?btn('netHide','หยุดแชร์'):''), '<div class="paper">เซฟส่วนตัว · รุ่น '+version+'<br><small>'+(link?'ซิงก์อัตโนมัติ':'สำรองด้วยตนเอง')+'</small>'+row(btn('netBackup','สำรองขึ้นคลาวด์'),version?btn('netLoad','โหลดเซฟ'):'')+'</div>', '<input placeholder="รหัสเพื่อน 12 ตัว" id="pid" value="'+(invited!==code?invited:'')+'" maxlength="12">',btn('netInvite','ส่งคำขอ','paw'),...friends.map((f,i)=>{
 let mutual=f.incoming&&f.outgoing,name=f.card?decode(f.card)[0]:f.code
 return '<div class="paper">'+safe(name)+'<br><small>'+ (mutual?f.card?decode(f.card).length===7?'บ้าน 3D':titles[f.room]:'ยังไม่ได้แชร์บ้าน':f.incoming?'ขอเป็นเพื่อน':'รอตอบรับ')+'</small>'+row(...(mutual?[f.card?btn('house'+i,'เยี่ยม'):'',btn('netHeart'+i,'หัวใจ'),btn('netGift'+i,'ขนม')]:f.incoming?[btn('netInvite'+i,'รับเพื่อน')]:[]),btn('netRemove'+i,'ลบ'))+'</div>'
 }),'<b>กล่องจดหมาย · 30 รายการล่าสุด</b><small>หัวใจและขนมเป็นสติกเกอร์ ส่งได้อย่างละ 1 ครั้งต่อวันต่อคน</small>',...inbox.map(x=>'<small>'+safe(x.sent)+' · '+safe(x.code)+' ส่ง'+(x.kind==='gift'?'ขนม 🍡':'หัวใจ ♥')+'</small>')))
}
async function net(a){
 if(working)return note('กำลังติดต่อบ้านออนไลน์')
 if(a==='netHide'&&!confirm('หยุดแสดงการ์ดและฉากแก่เพื่อนทุกคน?'))return
 if(!hosted)return open('online')
 const [,op,num]=a.match(/^net([A-Za-z]+)(\d*)$/),code=num?cloud.friends[+num].code:$('#pid')?.value.trim().toLowerCase()
 if(op==='Remove'&&!confirm('ลบเพื่อนหรือคำขอนี้?'))return
 
 if(op==='Profile'&&!confirm('แชร์การ์ดสัตว์ ลักษณะ DNA และบ้าน 3D ที่บันทึกไว้กับเพื่อนที่ตอบรับแล้ว รวมถึงเพื่อนในอนาคต?'))return
 working=true
 try{
 const rev=s.rev, res=await fetch('/api/club',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),body:JSON.stringify({op:op.toLowerCase(),code,...(op==='Backup'?{save:s,version:cloud.version}:op==='Profile'?{card:myCard(true),room:Math.max(0,rooms.indexOf(main.dataset.scene))}:{})})})
 if(res.status===401){cloud=null;if(['online','book'].includes(page))open('signin');return}
 const data=await res.json()
 if(!res.ok)return note(data.error||'เชื่อมต่อไม่ได้')
 if(page!=='online'&&page!=='book')return
 if(op==='Invite'&&invited===code){invited='';history.replaceState(null,'',location.pathname)}
 cloud=data;open('online');if(data.result)note(data.result)
 }catch{note('ติดต่อเซิร์ฟเวอร์ไม่ได้ ลองอีกครั้ง')}finally{working=false}
}
setInterval(()=>{
 if(locked||!p||page||s.phase!=='home'||nap||s.quiet||document.hidden||now()-(p.called||p.life?.logs[0]?.time||p.date)<180000)return
 p.called=now();save();let m=mood(p);act(m==='ง่วงจัง'?'yawn':'love');beep('pet');note(p.name+' · '+s.player+' '+(m==='อารมณ์ดี'?'มาเล่นกันเถอะ':m))
},15000)
function tick(){
 p=s.pets[s.index];daily(s)
 if(p){let h=Math.min(12,Math.max(0,now()-p.tick)/36e5);p.stats=p.stats.map((x,i)=>Math.max(Math.min(20,x),x-h*(i?2:3)));p.tick=Math.max(p.tick,now())}
}
const action=['food','pet','wash','sleep','ball'],items=shop.map(t=>t[0]),cost=shop.map(t=>t[2]),greet=()=>'<div class="paper">'+icon('mail')+'<h2>สวัสดีปีใหม่ 2027</h2><p>ถึง '+safe(s.player)+'<br>ขอบคุณที่อยู่ด้วยกันมาอีกปีนะ ปีนี้ขอให้มีวันดี ๆ เยอะขึ้น แล้วถ้าวันไหนเหนื่อย แวะมานั่งเล่นกับ '+safe(s.pets[0].name)+' ได้เสมอ</p>จาก เพื่อนของแก</div>'
import {dna,genes,coats,eyes,traits2,menu,hobbies,bonus,initial,validHome,rot,cell,dye,pack,place,themes,tint,furnishings} from './identity.js'
let draft=null,selected=0,undo=[],meal=-1,roomDrag,scrollX=0
import {reason,startNest,welcome,validLine,fee} from './nursery.js'
let firstPet=0,secondPet=-1,treePet=0
function portrait(a){
 return '<span class="portrait"><img width="66" src="'+asset(a)+'.png"><b>'+safe(a.name)+'</b><small>'+thai[a.b]+' · '+gender(a)+' · Lv.'+level(a)+'</small></span>'
}
function nestView(){
 const n=s.nest,all=s.pets
 const tree=btn('kin'+s.index,'สายตระกูล','book')
 if(n){
 const left=Math.max(0,Math.ceil((n.ready-now())/1000))
 return panel('บ้านอนุบาล',stack(row(...n.origin.ids.map(id=>portrait(all.find(a=>a.petId===id)))), '<div class="nestCard">'+icon('heart')+'<h3>'+(left?'รอต้อนรับสมาชิกใหม่':'น้องพร้อมกลับบ้านแล้ว')+'</h3><b id="nestTime">'+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</b></div>',left?(n.held?'กอดแล้ว · ผูกพัน +5':btn('nestHug','กอดน้อง · ลดเวลา 1 นาที','heart','on')):big('nestTake','รับน้องและตั้งชื่อ','paw'),'<small>ปิดเว็บระหว่างรอได้</small>',tree))
 }
 const a=all[firstPet],b=all[secondPet]
 if(b)return panel('ยืนยันคู่',stack(row(portrait(a),portrait(b)),'<div class="nestCard">'+[a,b].map(q=>safe(q.name)+' · '+coats[dna(q).fur]+' · ตา'+eyes[dna(q).eye]).join('<br>')+'</div>','ลูกจะได้สายพันธุ์ของพ่อหรือแม่ โอกาสพิเศษ 5% ได้ขนออโรราและตาแสงดาว','<small>รอ 5 นาที · มี '+s.coins+' เหรียญ</small>',btn('nestStart','เริ่มอนุบาล · '+fee+' เหรียญ','heart','on'),btn('nestMenu','เปลี่ยนคู่')))
 return panel('จับคู่ · บ้านอนุบาล',stack(row(btn('nestPrev','‹'),portrait(a),btn('nestNext','›')),'<small>Lv.20 ทั้งคู่ · ผู้กับเมีย · เล่นด้วยกัน 2 ครั้ง<br>ข้ามสายพันธุ์ได้ในกลุ่มหมาหรือแมวเดียวกัน</small>',row(tree,btn('studio','ไปเล่นด้วยกัน','home')),all.length===1?'รับน้องเพิ่มจากกล่องก่อนนะ':'',...all.map((q,i)=>{
 if(q===a)return ''
 const why=reason(s,a,q)
 return '<button class="matchPet '+(why?'':'on')+'" data-a="nestPair'+i+'"><img width="48" src="'+asset(q)+'.png"><span>'+safe(q.name)+' · '+gender(q)+' · Lv.'+level(q)+'<small>'+thai[q.b]+' · '+(why||'เลือกคู่นี้')+'</small></span></button>'
 })))
}
function treeView(){
 const a=s.pets[treePet],o=a.origin,g=dna(a)
 const link=q=>btn('kin'+s.pets.indexOf(q),safe(q.name)+' · '+thai[q.b])
 const kids=s.pets.filter(q=>q.origin?.ids.includes(a.petId))
 return panel('สายตระกูล',stack(o?row(...o.ids.map(id=>link(s.pets.find(q=>q.petId===id)))):'รุ่นตั้งต้น',o?'↓':'',portrait(a),'<div class="nestCard">'+(o?.rare?'★ ออโรราพิเศษ<br>':'')+coats[g.fur]+' · ตา'+eyes[g.eye]+' · '+a.trait+'</div>',kids.length?'ลูกของน้อง ↓':'ยังไม่มีลูก',...kids.map(link),btn('nestMenu','บ้านอนุบาล','heart')))
}
setInterval(()=>{
 if(page!=='nest'||!s.nest||document.hidden)return
 const el=$('#nestTime'),left=Math.max(0,Math.ceil((s.nest.ready-now())/1000))
 if(!el)return
 if(!left&&el.textContent!=='0:00')return render()
 el.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
},1000)
function nurseryClick(a){
 if(a.startsWith('kin')){treePet=+a.slice(3);return open('lineage')}
 if(a==='nestMenu'){if(page!=='nest')firstPet=s.index;secondPet=-1;return open('nest')}
 if(page!=='nest')return
 if(a==='nestPrev'||a==='nestNext'){firstPet=(firstPet+s.pets.length+(a==='nestNext'?1:-1))%s.pets.length;return render()}
 if(a.startsWith('nestPair')){
 const i=+a.slice(8),why=reason(s,s.pets[firstPet],s.pets[i])
 if(why)return note(why)
 secondPet=i;return render()
 }
 if(locked||temp||blocked)return note('รอให้บันทึกเกมได้ก่อนนะ')
 const before=structuredClone(s)
 if(a==='nestStart'){
 if(!startNest(s,s.pets[firstPet],s.pets[secondPet],now()))return note(s.coins<fee?'เหรียญไม่พอ':'ตรวจสอบคู่อีกครั้ง')
 }else if(a==='nestHug'&&s.nest&&!s.nest.held&&now()<s.nest.ready){s.nest.held=true;s.nest.ready-=60000}
 else if(a!=='nestTake'||!welcome(s,now()))return render()
 if(!save('ก่อนเปลี่ยนแปลงบ้านอนุบาล')){s=before;p=s.pets[s.index];return note('บันทึกไม่ได้ ยกเลิกรายการแล้ว')}
 secondPet=-1;open(a==='nestTake'?'':'nest');burst()
}
function genome(){
 const g=dna(p)
 const lines=[['นิสัย',p.trait+' · '+traits2[g.second]],['เฉดขน',coats[g.fur]],['ดวงตา',eyes[g.eye]],['รูปร่าง',['จิ๋ว','พอดี','ตัวโต'][g.size]],['เสียง',['ทุ้ม','นุ่ม','กลาง','ใส','สูง'][g.tone]],['ชอบกิน',menu[g.food]],['ไม่ค่อยชอบ',menu[g.avoid]],['กิจกรรมโปรด',hobbies[g.hobby]]]
 return panel('DNA · '+safe(p.name),stack(p.edition!=null?'★ '+events[p.edition][1]+' · ลิมิเต็ด':'','<div class="genes">'+lines.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>','<small>รหัส '+g.n.toString(16).toUpperCase().padStart(8,'0')+' · เมนูโปรด +5 XP · กิจกรรมโปรด +3 XP</small>',btn('kin'+s.index,'สายตระกูล','book'),row(btn('listen','ฟังเสียง','sound'),btn('meals','เลือกอาหาร','food'))))
}
function meals(){
 const g=dna(p)
 return panel('ครัวของ '+safe(p.name),stack(grid(menu.map((m,i)=>btn('meal'+i,m+'<small>'+(i===g.food?'ชอบมาก +5 XP':i===g.avoid?'ไม่ค่อยชอบ':'อิ่ม +30')+'</small>',i===g.food?'heart':'food','tile')).join('')),'<small>เมนูในเกม · ให้อาหารได้ทุกเมนู</small>'))
}
function roomView(visitor){
 const edit=page==='arrange',v=draft?.slots[selected],h=draft||s.house||initial()
 let text=visitor?'บ้านของ '+safe(visitor[0]):edit?'จัดบ้าน · '+themes[h.theme]:'บ้านของ '+safe(p.name)
 const head=bar(btn('back',edit?'ยกเลิก':visitor?'กลับชมรม':'กลับ','back')+'<b class="houseTitle">'+text+'</b>'+(edit?btn('keepHome','บันทึก','','on'):visitor?btn('listen','ฟังเสียง','sound'):btn('arrange','จัดบ้าน','home','on')))
 const view=row(btn('orbitL','↶ ซ้าย'),btn('orbitR','ขวา ↷'))
 if(!edit&&!visitor){
 const m=mates()
 return head+bottom(stack('<div class="houseTitle">'+(m.length?'แตะชื่อเพื่อเล่นด้วยกัน':'แตะพื้นให้เดิน · แตะเตียงให้นอน')+'</div>',
 m.length?row(...m.map(q=>btn('duet'+s.pets.indexOf(q),safe(q.name)+' ♥ '+score(q),'','on'))):'',
 row(btn('orbitL','↶'),btn('family','ครอบครัว '+(1+m.length)+'/3','paw'),btn('orbitR','↷'))))
 }
 if(!edit)return head+bottom(stack('<div class="houseTitle">แตะพื้นให้เดิน · แตะเตียงให้นอน</div>',view))
 return head+'<div class="roomHint"><span>เลือกของแล้วแตะพื้นหรือลากย้าย · กลางห้องเว้นให้น้อง</span></div>'+sheet('<div class="rail" id="catalogue">'+furnishings.map((f,i)=>btn('furn'+i,f+'<small>'+(h.slots[i]<0?'ในคลัง':'วางแล้ว')+'</small>','',selected===i?'on':'')).join('')+'</div>'+row(btn('rotateProp','หมุน'),btn('dyeProp',v<0?'สี':tint[dye(v)]),btn('shelve','เก็บ'),btn('undoProp','ย้อน'))+row(btn('orbitL','↶'),btn('themeRoom','ธีม '+themes[h.theme]),btn('orbitR','↷')))
}
function change(fn){
 let next=structuredClone(draft)
 if(fn(next)===false||!validHome(next))return note('ช่องนี้วางไม่ได้ ลองเลือกช่องว่างอื่น')
 undo.push(draft);if(undo.length>32)undo.shift()
 draft=next;render()
}
function studioAction(a){
 if(a==='orbitL'||a==='orbitR'){orbit(a==='orbitL'?-.24:.24);return}
 if(a==='arrange'){draft=structuredClone(s.house||initial());undo=[];selected=0;scrollX=0;return open('arrange')}
 if(page!=='arrange')return
 if(a==='back'){draft=null;return open('studio')}
 if(a==='keepHome'){
 const old=s.house;s.house=draft
 if(!save('ก่อนจัดบ้าน')){s.house=old;return note('บันทึกไม่ได้ กรุณาสำรองเซฟ')}
 draft=null;open('studio');note('บันทึกบ้านแล้ว');return
 }
 if(a.startsWith('furn')){selected=Number(a.slice(4));return render()}
 if(a==='themeRoom')return change(h=>h.theme=(h.theme+1)%themes.length)
 if(a==='undoProp'){if(!undo.length)return note('ยังไม่มีการแก้ไข');draft=undo.pop();return render()}
 const v=draft.slots[selected]
 if(v<0)return note('แตะช่องว่างเพื่อวางก่อน')
 change(h=>{h.slots[selected]=a==='rotateProp'?pack(cell(v),(rot(v)+1)%4,dye(v)):a==='dyeProp'?pack(cell(v),rot(v),(dye(v)+1)%tint.length):-1})
}
import {venues,rugs,mapOf,validTown,purchase} from './town.js'
let placeId=-1,live=false,locals=[],session=0,busy=false,weather=''
import {landmarks,stops,near,greetings} from './explore.js'
let emoji=0,emojiUntil=0,keys=new Set(),zone=-1
const inWorld=()=>page==='city'&&placeId<0
function chatLine(){
 return (now()<emojiUntil?greetings[emoji]+' ':'')+(live?(locals.length?locals.slice(0,2).map(f=>f.name+(greetings[f.pose?.[2]]||'')).join(' · '):'รอเพื่อนอยู่ในเมือง'):'ลากจอย · แตะทางเดิน · ใช้ปุ่มลูกศร')
}
function trip(){
 if(s.town.trip?.date!==day())s.town.trip={date:day(),mask:0}
 return s.town.trip
}
function sights(){
 if(!inWorld()||document.hidden)return
 const [x,z]=position(),id=near(x,z)
 const text=$('#tourInfo')
 if(text)text.textContent=(id===3?'ถ้ำคริสตัลลับ':stops[id]||'Mochi Town')+' · '+chatLine()
 if(id===zone)return
 zone=id
 if(id<0)return
 const q=trip(),bit=1<<id
 if(q.mask&bit)return
 const prev=q.mask
 q.mask|=bit
 const prize=id===3?10:(q.mask&7)===7?30:0
 s.coins+=prize
 if(!save()){s.coins-=prize;q.mask=prev;return note('บันทึกไม่ได้ ลองใหม่อีกครั้ง')}
 note((id===3?'พบถ้ำคริสตัลลับ':stops[id])+(prize?' · +'+prize+' เหรียญ':' · เก็บตราแล้ว'));burst()
}
setInterval(sights,350)
function bindPad(){
 keys.clear()
 if(page!=='city')return
 steer(0,0)
 const pad=$('#townPad')
 if(!pad||!inWorld())return
 function drag(e){
 const r=pad.getBoundingClientRect(),a=e.clientX-r.left-r.width/2,b=e.clientY-r.top-r.height/2
 const d=Math.max(24,Math.hypot(a,b))
 pad.firstElementChild.style.transform='translate('+24*a/d+'px,'+24*b/d+'px)'
 steer(a/d,b/d)
 }
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);drag(e)}
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))drag(e)}
 pad.onpointercancel=pad.onlostpointercapture=()=>{steer(0,0);pad.firstElementChild.style.transform=''}
}
const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],w:[0,-1],a:[-1,0],s:[0,1],d:[1,0]}
function control(e){
 if(!inWorld()||!Object.hasOwn(arrows,e.key))return
 e.preventDefault()
 if(e.type==='keydown')keys.add(e.key);else keys.delete(e.key)
 let x=0,z=0
 for(const key of keys){x+=arrows[key][0];z+=arrows[key][1]}
 steer(x,z)
}
addEventListener('keydown',control);addEventListener('keyup',control)
addEventListener('blur',()=>{keys.clear();if(inWorld())steer(0,0)})
function postcard(){
 const v=$('#stage'),c=document.createElement('canvas')
 c.width=v.width;c.height=v.height
 const g=c.getContext('2d')
 g.fillStyle=main.classList.contains('night')?'#272349':'#afe1ff';g.fillRect(0,0,c.width,c.height)
 g.drawImage(v,0,0);g.fillStyle='#472943';g.fillRect(0,c.height*.89,c.width,c.height*.11)
 g.fillStyle='#fff4d0';g.textAlign='center';g.font='bold '+Math.round(Math.min(c.width*.05,c.height*.055))+'px m'
 g.fillText(p.name+' · '+(stops[near(...position())]||(near(...position())===3?'ถ้ำคริสตัลลับ':'Mochi Town')),c.width/2,c.height*.96,c.width*.92)
 download(c.toDataURL(),'MochiTown.png')
}
function leaveCity(){
 if(!live)return
 live=false;session++;locals=[]
 requestSave('leaveTown').catch(()=>{})
}
async function meet(){
 if(busy||!live||page!=='city'||document.hidden)return
 const token=session
 busy=true
 try{
 const d=await requestSave('town',{card:myCard(),pose:[...position(),now()<emojiUntil?emoji:0]})
 if(token!==session)return
 locals=d.visitors.map(({code,pet,pose})=>{
 const [name,b,adult,,t]=decode(pet)
 return {name,pose,id:code,key:breeds[b]+(adult?'-Adult':'-Baby'),trait:traits[t],items:[],g:null}
 })
 syncPets(locals.slice(0,2))
 if(placeId===4&&$('#listFriends')?.textContent!==locals.map(f=>f.id).join(','))render()
 }catch(e){
 if(token!==session)return
 leaveCity();render()
 if(e.message==='signin')open('signin')
 else note('เข้าไม่ได้ · ตรวจเครือข่ายและสมัครที่ สมุด → ออนไลน์')
 }finally{busy=false}
}
setInterval(()=>{
 if(page!=='city'||document.hidden)return
 if(live)meet()
 if(weather!==JSON.stringify(mapOf(now())))render()
},2000)
import {jobs,shifts,titles as jobTitles,levels,grade,record,validWork,end,pay,begin,collect} from './jobs.js'
let worker=0,career=-1
const readyCount=()=>s.pets.filter(a=>a.work?.active&&end(a.work.active)<=now()).length
const jobLabel=()=>readyCount()?'รับเงิน '+readyCount():'ศูนย์งาน'
function shiftClock(){
 if(document.hidden)return
 if(page==='city'||page==='book'){const b=$('button[data-a="jobs"]');if(b&&b.lastChild?.nodeType===3)b.lastChild.nodeValue=jobLabel();return}
 if(page!=='jobs')return
 const v=s.pets[worker]?.work?.active,el=$('#remaining')
 if(!v||!el)return
 const sec=Math.max(0,Math.ceil((end(v)-now())/1000))
 el.textContent=sec?'เหลือ '+Math.floor(sec/60)+' นาที '+sec%60+' วินาที':'จบกะแล้ว'
 const bar=$('#shiftProgress'),claim=$('#claimPay')
 if(bar)bar.value=Math.max(0,Math.min(1,(now()-v.start)/(end(v)-v.start)))
 if(claim)claim.disabled=sec>0
}
setInterval(shiftClock,1000)
function jobView(){
 const a=s.pets[worker],w=record(a),v=w.active,h=dna(a).hobby
 const top=row(btn('wkPrev','‹'),'<img width="62" src="'+asset(a)+'.png"><div><b>'+safe(a.name)+'</b><br><small>พลัง '+Math.floor(a.stats[3])+'/100 · '+(worker+1)+'/'+s.pets.length+'</small></div>',btn('wkNext','›'))
 const stats='<div class="payline">'+icon('coin')+' มี '+s.coins+' · น้องหาได้ '+w.income+' เหรียญ</div>'
 function titleFor(j){
 const n=w.done[j],r=grade(n)
 return jobTitles[r]+' · '+n+' กะ'+(r<3?' · อีก '+(levels[r+1]-n)+' กะเลื่อนขั้น':' · ขั้นสูงสุด')
 }
 let body
 if(v){
 const j=v.job
 body='<div class="paper">'+stack('<b>'+jobs[j][0]+'</b>',titleFor(j),jobs[j][1],'<progress id="shiftProgress" max="1"></progress><b id="remaining"></b>','<button id="claimPay" class="on" data-a="wkClaim" disabled>รับค่าจ้าง '+pay(a,j,v.slot)+' เหรียญ</button>','<small>ปิดเว็บได้ · กลับมารับเงินก่อนเริ่มกะใหม่</small>')+'</div>'
 }else if(career>=0){
 const j=career
 body=stack('<b>'+jobs[j][0]+' · '+jobs[j][1]+'</b>',titleFor(j),'<small>โบนัสตำแหน่ง +'+20*grade(w.done[j])+'%'+(h===j?' · งานถนัด +10%':'')+' รวมในค่าจ้างแล้ว</small>',
 ...shifts.map(([m,e],k)=>btn('wkStart'+k,m+' นาที · พลัง −'+e+' · '+pay(a,j,k)+' เหรียญ','coin',a.stats[3]>=e?'on':'')),hint('แตะกะเพื่อเริ่มงานและหักพลังทันที'),btn('wkList','เลือกอาชีพอื่น'))
 }else body=stack(...jobs.map(([name,,ic],j)=>btn('wkPick'+j,'<span>'+name+(j===h?' · ถนัด +10%':'')+'<small>'+titleFor(j)+'</small></span>',ic,'jobpost'+(j===h?' on':''))))
 return panel('ศูนย์งาน',stack(top,stats,body,readyCount()?btn('wkReady','ดูน้องที่จบกะแล้ว · '+readyCount()):'',btn('city','กลับเมือง')))
}
function jobAction(a){
 if(a==='jobs'){worker=readyCount()?s.pets.findIndex(q=>q.work?.active&&end(q.work.active)<=now()):s.index;career=-1;return open('jobs')}
 if(a==='back'&&career>=0&&!record(s.pets[worker]).active)a='wkList'
 if(a==='back')return cityAction('city')
 if(a==='wkPrev'||a==='wkNext'||a==='wkReady'){
 const ready=s.pets.findIndex(q=>q.work?.active&&end(q.work.active)<=now())
 worker=a==='wkReady'&&ready>=0?ready:(worker+(a==='wkPrev'?-1:1)+s.pets.length)%s.pets.length
 career=-1;return render()
 }
 if(a==='wkList'||a.startsWith('wkPick')){career=a==='wkList'?-1:+a.slice(6);return render()}
 if(temp||locked||blocked)return note('ต้องบันทึกเกมได้ก่อนเริ่มงานหรือรับเงิน')
 tick()
 const q=s.pets[worker],prev=structuredClone(q.work),energy=q.stats[3],cash=s.coins
 let msg
 if(a==='wkClaim'){
 const result=collect(s,q,now())
 if(!result)return note('ยังไม่ถึงเวลาหรือรับเงินแล้ว')
 msg='+'+result.amount+' เหรียญ'+(result.promotion?' · เลื่อนขั้นเป็น'+result.promotion:'')
 }else if(a.startsWith('wkStart')){
 if(!begin(q,career,+a.slice(7),now()))return note('ตรวจพลังและกะที่กำลังทำอยู่')
 msg='เริ่มงานแล้ว'
 }else return
 if(!save('ก่อนทำรายการงาน')){q.work=prev;q.stats[3]=energy;s.coins=cash;return note('เซฟไม่ได้ ยกเลิกรายการแล้ว')}
 career=-1;render();note(msg)
}
function townView(h){
 weather=JSON.stringify(h)
 const top=bar(btn('back','กลับ')+'<b class="houseTitle">Mochi Town</b>'+btn('ctLive',live?'ซ่อนตัว':'พบเพื่อน','heart',live?'on':''))
 const status='<div class="roomHint"><span>'+(h.night?'กลางคืน':'กลางวัน')+' · '+(h.rain?'ฝนโปรย':'ฟ้าใส')+' · '+s.coins+' เหรียญ</span></div>'
 const map='<div id="explorer"><div id="tourInfo">'+safe(chatLine())+'</div><div class="townTools"><div id="townPad" aria-label="จอยเดิน"><i></i></div>'+stack(row(btn('ctGo5','ภารกิจ'),btn('ctGo6','แผนที่','','on')),row(btn('ctGo7','ทักทาย'),btn('ctSnap','ถ่ายรูป')))+'</div></div>'
 if(placeId<0)return top+status+map
 const tip=()=>'<small>มี '+s.coins+' เหรียญ</small>'
 let body
 if(placeId===0)body=stack('พาน้องเดินเล่นรับ 15 เหรียญและความสุข +10 วันละครั้ง',btn('ctWalk',s.town.walk===+day().replaceAll('-','')?'เดินเล่นแล้ววันนี้':'พาไปเดินเล่น','paw'))
 if(placeId===1)body=stack(tip(),btn('dress','ร้านเสื้อผ้า','hat'),'<b>ร้านเฟอร์นิเจอร์ · พรมบ้าน 3D</b>',...rugs.map((v,i)=>btn('ctRug'+i,v+' · '+(s.town.rug===i?'ใช้อยู่':s.town.rugs.includes(i)?'ปูพรม':'ซื้อ 65 เหรียญ'),'',s.town.rug===i?'on':'')),btn('studio','ดูบ้าน','home'))
 if(placeId===2)body=stack(tip(),'อาหารโปรดของ '+safe(p.name)+' · '+menu[dna(p).food],btn('ctEat','อิ่ม +25 · พลัง +15 · 10 เหรียญ','food'))
 if(placeId===3)body=stack(btn('mini0','รับโมจิ · 30 วิ','basket'),btn('mini1','จับคู่เพื่อน · 45 วิ','play'))
 if(placeId===4)body=stack('<span hidden id="listFriends">'+locals.map(f=>f.id).join(',')+'</span>',btn('studio','กลับบ้าน 3D','home'),btn('ctNet','เยี่ยมบ้านเพื่อนที่แชร์ไว้','heart'),'<small>การพบเพื่อนแสดงน้องที่ลานพร้อมกันสูงสุด 2 ตัว · อัปเดตทุก 2 วินาที</small>',...locals.map(f=>row(safe(f.name),btn('ctHeart'+f.id,'ส่งใจ','heart'))))
 if(placeId===5){
 const q=trip()
 body=stack('<div class="nestCard">มะลิ · ไกด์กระต่าย<br>ไปครบ 3 จุด รับ 30 เหรียญวันละครั้ง<br>ลองหาคริสตัลทางตะวันตกเฉียงเหนือด้วยนะ</div>',...stops.map((v,i)=>btn('ctRoute'+i,(q.mask&(1<<i)?'✓ ':'ไป ')+v+' · '+['ตะวันตก','ตะวันออก','ใต้'][i])),btn('ctHome','กลับลานกลางเมือง'))
 }
 if(placeId===6)body=stack(btn('ffFair','เทศกาล · ตลาด · แข่งขัน','gift','on'),...venues.map((v,i)=>btn('ctGo'+i,v)),btn('jobs',jobLabel(),'coin','on'),btn('ctHome','กลับลานกลางเมือง'))
 if(placeId===7)body=stack(live?'เพื่อนในเมืองจะเห็นอีโมจิของคุณ':'เปิดพบเพื่อนเพื่อส่งอีโมจิให้เพื่อนในเมือง',row(...greetings.slice(1).map((v,i)=>btn('ctSay'+i,v))),live?'':btn('ctLive','พบเพื่อน'))
 return panel([...venues,'สำรวจเมือง','แผนที่เมือง','ทักทาย'][placeId],stack(body,btn('ctMap','กลับลานกลางเมือง')))
}
function cityAction(a){
 if(a==='city'){zone=-1;placeId=-1;s.town??={rugs:[0],rug:0,walk:0};return open('city')}
 if(a==='ctSnap')return postcard()
 if(a.startsWith('ctRoute')||a==='ctHome'){
 const point=a==='ctHome'?[0,0]:landmarks[+a.slice(7)]
 placeId=-1;render();walkTo(...point);return
 }
 if(a.startsWith('ctSay')){
 emoji=1+(+a.slice(5));emojiUntil=now()+6500;placeId=-1;render();if(live)meet();return
 }
 if(a==='ctMap'||a==='back'){placeId=-1;return render()}
 if(a==='ctLive'){
 if(live){leaveCity();return render()}
 if(busy)return note('รอสักครู่')
 if(!confirm('แชร์ตำแหน่งในเกม อีโมจิ ชื่อสัตว์ สายพันธุ์ วัย เพศ และนิสัยให้เพื่อนที่ตอบรับกันแล้วในลานเมือง จนออกจากเมืองหรือขาดการเชื่อมต่อ 65 วินาที?'))return
 placeId=-1;live=true;session++;render();return meet()
 }
 if(a==='ctNet'){open('book');return net('netInfo')}
 if(a.startsWith('ctHeart')&&locals.some(f=>f.id===a.slice(7)))return requestSave('heart',{code:a.slice(7)}).then(d=>note(d.result)).catch(()=>note('ส่งไม่ได้'))
 if(a.startsWith('ctGo')){placeId=+a.slice(4);return render()}
 let msg
 if(a==='ctWalk'){
 const today=+day().replaceAll('-','')
 if(s.town.walk===today)return note('กลับมาใหม่พรุ่งนี้นะ')
 s.town.walk=today;s.coins+=15;p.stats[1]=Math.min(100,p.stats[1]+10);msg='เดินเล่น · +15 เหรียญ'
 }else if(a==='ctEat'){
 if(s.coins<10)return note('เหรียญไม่พอ')
 if(p.stats[0]>=100&&p.stats[3]>=100)return note('อิ่มและพลังเต็มแล้ว')
 s.coins-=10;p.stats[0]=Math.min(100,p.stats[0]+25);p.stats[3]=Math.min(100,p.stats[3]+15);remember(p,0);msg='อร่อยจัง · พลัง '+Math.floor(p.stats[3])
 }else if(a.startsWith('ctRug')){
 if(!purchase(s,+a.slice(5)))return note('เหรียญไม่พอ')
 msg='ปูพรมที่บ้านแล้ว'
 }else return
 if(a==='ctWalk'||a==='ctEat')placeId=-1
 const ok=save();render();note(ok?msg:'บันทึกไม่ได้ · ตรวจพื้นที่เก็บข้อมูล')
 if(a==='ctWalk')roam(15)
}
function inStudio(){return page==='city'||page==='studio'||page==='arrange'||page==='model'&&guestRoom&&decode(guestRoom.card).length===7}
function roomUp(e){
 const drag=roomDrag;roomDrag=null
 if(!drag)return
 const u=pickRoom(e)
 if(page==='city'){if(u.index!=null)return cityAction('ctGo'+u.index);if(!Number.isFinite(u.x)||!walkTo(u.x,u.z))note('ลองแตะทางเดิน');return}
 if(page!=='arrange'){
 const h=guestRoom?decode(guestRoom.card)[6]:s.house||initial()
 if(!roam(u.index==null?u.tile:cell(h.slots[u.index])))note('เดินไปไม่ถึง ลองแตะช่องอื่น')
 return
 }
 const moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8
 if(drag.index!=null)selected=drag.index
 if(!moved&&u.index!=null){selected=u.index;return render()}
 if(u.tile!==-1)change(h=>place(h,selected,u.tile))
}

import {events,season,stamp,prize,eventOK,themeFor,datePose,beauty,rhythm,best} from './festival.js'
import {inventory,goods,possible} from './exchange.js'
let sprint=null,latest=null,board=null,offers=[],offerIndex=-1,marketMsg='',picked='',fairBusy=false
const labelOf=k=>typeof k==='number'?thai[k]:shop.find(v=>v[0]===k)?.[1]||''
const listing=e=>typeof e.kind==='number'?safe(s.pets.find(a=>a.petId===e.id)?.name)+' · '+labelOf(e.kind):labelOf(e.kind)
const seasonBits=()=>s.fest?.key===season(day()).key?s.fest.bits:0
function fairView(){
 const {event:[title,name,b,dates,color]}=season(day()),bits=seasonBits()
 return panel('เทศกาล'+title,stack('<div class="fairHero" style="--accent:'+color+'"><img src="'+breeds[b]+'-Baby.png"><div><small>'+dates+' · LIMITED</small><br><b>'+name+'</b><br>สะสมครบ 3 ตรา</div></div>',
 ...['ดูแลน้อง 1 ครั้ง','วิ่งให้จบ 1 รอบ','ประกวดความน่ารัก'].map((v,i)=>btn(['care','ffRace','ffCute'][i],(bits&(1<<i)?'✓ ':'○ ')+v)),
 bits===7?s.fest.claimed?'รับน้องประจำฤดูแล้ว':big('ffPrize','รับน้องลิมิเต็ด','gift'):'<small>รับฟรีหนึ่งครั้งต่อฤดู · อยู่กับเราถาวร</small>',row(btn('ffArena','สนามแข่ง','play'),btn('ffMarket','ตลาด','coin'))))
}
function arena(){
 const today=s.cup?.date===day()?s.cup:{}
 return panel('Mochi Cup',stack(portrait(p),btn('ffRace','วิ่งจับจังหวะ · '+(today.race?.score??'–'),'play','on'),btn('ffCute','ประกวดความน่ารัก · '+(today.cute?.score??'–'),'heart'),'<small>อันดับรายวัน · เริ่มใหม่เที่ยงคืนเวลาไทย</small>',row(btn('ffRankrace','อันดับวิ่ง'),btn('ffRankcute','อันดับน่ารัก')),btn('ffFair','เทศกาลและตลาด','gift')))
}
function track(){
 return panel('วิ่งจับจังหวะ',stack('<div class="lanes">'+[asset(p),'Corgi-Baby','Siamese-Baby'].map((b,i)=>'<div><img id="lane'+i+'" src="'+b+'.png"></div>').join('')+'</div>','แตะตอนจุดอยู่กลางแถบสีเขียว<br>แตะได้รอบละ 1 ครั้ง · 10 รอบ','<div class="tempo"><i id="beat"></i></div><b id="raceInfo">เตรียมตัว</b>',sprint?big('ffTap','วิ่ง!','paw'):big('ffStart','เริ่ม 12 วินาที','play'),'<small>แข่งกับคู่ซ้อมในเครื่อง</small>'))
}
function finishCup(kind,score){
 sprint=null;const prev=structuredClone(s)
 best(s,day(),kind,score)
 if(!save()){s=prev;p=s.pets[s.index];open('arena');return note('บันทึกคะแนนไม่ได้')}
 latest={kind,score};open('cupResult');burst()
}
function raceLoop(){
 if(!sprint||page!=='sprint')return
 const t=performance.now()-sprint.start
 if(t>=12000)return finishCup('race',sprint.score)
 $('#beat').style.left=t%1200/12+'%'
 $('#raceInfo').textContent='รอบ '+(1+Math.floor(t/1200))+'/10 · '+sprint.score+' คะแนน'
 ;[sprint.score,t/160,t/220].forEach((x,i)=>$('#lane'+i).style.left=x*.8+'%')
 requestAnimationFrame(raceLoop)
}
function fairPanel(){
 if(page==='fair')return fairView()
 if(page==='arena')return arena()
 if(page==='sprint')return track()
 if(page==='cute')return panel('เวทีน่ารัก',stack(portrait(p),'ธีมวันนี้ · '+themeFor(day())[0],'<div class="paper">ดูแล 40 · เครื่องแต่งกาย 20<br>เข้าธีม 20 · ท่าโพส 20<br>'+themeFor(day()).slice(1).map(labelOf).join(' · ')+'</div>',btn('dress','แต่งตัว','hat'),'กรรมการชอบท่า '+['ขอมือ','เอียงคอ','ส่งใจ'][datePose(day())],row(...['ขอมือ','เอียงคอ','ส่งใจ'].map((v,i)=>btn('ffPose'+i,v))),'<small>เลือกท่าเพื่อส่งประกวด</small>'))
 if(page==='cupResult')return panel('ผลการแข่งขัน',stack('<h2>'+latest.score+' / 100</h2>',latest.kind==='race'?'อันดับ '+(1+(latest.score<75)+(latest.score<55))+' จาก 3 ตัว':'คะแนนจากกรรมการในเกม','สถิติวันนี้ '+s.cup[latest.kind].score,btn('ffSend'+latest.kind,'ส่งสถิติขึ้นอันดับ','coin','on'),btn('ffArena','แข่งอีกครั้ง'),btn('ffFair','ดูตราเทศกาล')))
 if(page==='ranks')return panel(board.game==='race'?'อันดับวิ่ง':'อันดับความน่ารัก',stack('20 อันดับรายวัน',...(board.rows.length?board.rows.map((r,i)=>'<div class="rankline '+(r.mine?'self':'')+'"><b>#'+(i+1)+'</b>'+thai[r.breed]+(r.mine?' · คุณ':'')+'<b>'+r.score+'</b></div>'):['ยังไม่มีผู้ส่งคะแนน']),btn('ffArena','สนามแข่ง')))
 if(page==='market')return marketView()
}
function marketView(){
 const entries=inventory(s)
 const chosen=entries.find(v=>v.id===picked)
 const offer=offers[offerIndex]
 const back=btn('ffReset','กลับตลาด')
 if(offer)return panel('เลือกของที่จะแลก',stack('รับ '+labelOf(offer.kind)+' แลกกับ '+labelOf(offer.want),...entries.map((e,i)=>e.kind===offer.want&&possible(s,e.id,offer.kind)?btn('ffTake'+i,listing(e)):'').filter(Boolean),'<small>แสดงเฉพาะของที่แลกได้</small>',back))
 if(chosen){
 const wants=typeof chosen.kind==='number'?thai.map((_,i)=>i):goods
 return panel('ต้องการอะไรกลับมา',stack('ให้ '+listing(chosen),back,...wants.filter(k=>possible(s,picked,k)).map(k=>btn('ffPost'+k,labelOf(k)))))
 }
 if(picked==='new')return panel('เลือกสิ่งที่ให้',stack(back,'<small>ถอดของก่อน · สลับออกจากตัวหลักและบ้าน · งดตัวลิมิเต็ด ตัวในสายตระกูล และตัวติดกะ</small>',...(entries.length?entries.map((e,i)=>btn('ffPick'+i,listing(e))):['ยังไม่มีของที่แลกได้'])))
 return panel('ตลาดแลกเปลี่ยน',stack('<small>แลก 1 ต่อ 1 · หมดอายุใน 24 ชม. หรือเมื่อเจ้าของซิงก์เซฟใหม่</small>',marketMsg, row(btn('ffRefresh','รีเฟรช'),btn('ffNew','ลงแลก','coin','on')),btn('vault','จัดการ Cloud Save'),...offers.map((o,i)=>btn(o.mine?'ffCancel'+i:'ffOffer'+i,(o.mine?'ถอนข้อเสนอ · ให้ ':'รับ ')+labelOf(o.kind)+(o.lv?' Lv.'+o.lv:'')+(o.mine?' ⇄ ขอ ':' ⇄ ให้ ')+labelOf(o.want))),btn('ffFair','กลับเทศกาล')))
}
async function serviceFair(op,params){
 if(fairBusy||locked||working)return note('รอสักครู่แล้วลองอีกครั้ง')
 if(!hosted)return note('เปิดเว็บหลักเพื่อใช้ออนไลน์')
 const trading=['offer','exchange'].includes(op)
 if(trading&&(!link||link.player!==s.playerId||link.rev!==s.rev||temp))return note('เปิดซิงก์และรอให้เซฟล่าสุดขึ้นคลาวด์ก่อน')
 const rev=s.rev,from=page,oldLink=link
 fairBusy=true
 try{
 const data=await requestSave(op,{...params,...(trading?{account:link.account,version:link.version}:{})})
 if(op==='exchange'){
 if(s.rev!==rev||oldLink!==link||localStorage.getItem(key)!==lastRaw||!restore(unpack(data.save),'ก่อนแลก',true))return note('แลกสำเร็จ · โหลดเซฟคลาวด์ล่าสุด')
 setLink({account:data.code,version:data.version,player:s.playerId,rev:s.rev})
 return note('แลกสำเร็จแล้ว')
 }
 if(page!==from)return
 if(data.board){board={game:params.game,rows:data.board};open('ranks');return}
 offers=data.offers;marketMsg=link&&data.version>link.version?'คลาวด์มีข้อมูลใหม่ อาจมีคนรับแลกแล้ว · ไปที่ Cloud Save แล้วโหลดคลาวด์ก่อนเล่นต่อ':offers.length?'':'ยังไม่มีข้อเสนอ';picked='';offerIndex=-1;open('market')
 }catch(e){if(e.message==='signin')open('signin');else note(e.message==='กรุณาเชื่อมบัญชีใหม่'?'เปิดสมุด → ออนไลน์ แล้วเข้าชมรมก่อน':e.message)}
 finally{fairBusy=false}
}
function fairClick(a){
 if(fairBusy)return note('กำลังติดต่อเซิร์ฟเวอร์')
 if(a==='ffFair')return open('fair')
 if(a==='ffArena')return open('arena')
 if(a==='ffRace'){sprint=null;return open('sprint')}
 if(a==='ffStart'&&!sprint&&page==='sprint'){sprint={start:performance.now(),score:0,last:-1};render();return raceLoop()}
 if(a==='ffTap'&&sprint){
 const ms=performance.now()-sprint.start,r=Math.floor(ms/1200)
 if(r<10&&r>sprint.last){sprint.score+=rhythm(ms);sprint.last=r}return
 }
 if(a==='ffCute')return open('cute')
 if(a.startsWith('ffPose')){act(['paw','look','love'][+a.slice(6)]);return finishCup('cute',beauty(p,day(),+a.slice(6)))}
 if(a==='ffPrize'){
 const prev=structuredClone(s)
 if(!prize(s,day()))return render()
 if(!save()){s=prev;p=s.pets[s.index];return note('บันทึกไม่ได้')}
 open('');burst();return
 }
 if(a.startsWith('ffRank'))return serviceFair('ranks',{game:a.slice(6)})
 if(a.startsWith('ffSend')){
 const game=a.slice(6),v=s.cup?.[game]
 if(!v||s.cup.date!==day())return open('arena')
 if(confirm('แสดงสายพันธุ์และคะแนนสูงสุดของวันนี้บนกระดานออนไลน์?'))return serviceFair('score',{game,score:v.score,b:v.b,date:day()})
 return
 }
 if(a==='ffMarket'||a==='ffRefresh'){
 picked='';offerIndex=-1;offers=[];marketMsg='ต้องเข้าชมรมออนไลน์และเปิด Cloud Save ก่อนแลก';open('market')
 if(hosted&&link)return serviceFair('market',{account:link.account})
 return
 }
 if(a==='ffReset'){picked='';offerIndex=-1;return render()}
 if(a==='ffNew'){picked='new';return render()}
 if(a.startsWith('ffPick')){picked=inventory(s)[+a.slice(6)].id;return render()}
 if(a.startsWith('ffOffer')){offerIndex=+a.slice(7);return render()}
 if(a.startsWith('ffCancel'))return serviceFair('cancelOffer',{token:offers[+a.slice(8)].token})
 const warn='สัตว์จะย้ายเจ้าของถาวร เก็บสายพันธุ์ เพศ นิสัย DNA และ XP แต่ชื่อ ความทรงจำ ความสัมพันธ์ และประวัติงานจะเริ่มใหม่'
 if(a.startsWith('ffPost')){
 const k=a.slice(6),want=goods.includes(k)?k:Number(k),item=inventory(s).find(v=>v.id===picked)
 if(confirm('เปิดให้ผู้เล่นอื่นแลก '+listing(item)+' กับ '+labelOf(want)+' ได้ทันทีโดยไม่ถามซ้ำ? '+(typeof want==='number'?warn:'')))return serviceFair('offer',{asset:picked,want})
 }
 if(a.startsWith('ffTake')){
 const e=inventory(s)[+a.slice(6)],o=offers[offerIndex]
 if(confirm('ยืนยันให้ '+listing(e)+' เพื่อรับ '+labelOf(o.kind)+'? '+(typeof o.kind==='number'?warn:'')))return serviceFair('exchange',{asset:e.id,token:o.token})
 }
}

function render(){
 tick();document.body?.classList.toggle('saver',!!s.saver);main.classList.toggle('quiet',!!s.quiet)
 const home=s.phase==='home',show=['naming','greeting','letter','home'].includes(s.phase)&&!['game','choose','boxes','reveal'].includes(page)
 main.classList.toggle('fitting',page==='dress')
 const preview=page==='model',wear=show?(page==='dress'&&tryOn!=null?equip(p.items,shop[tryOn]):p.items):[]
 main.dataset.aura=wear.find(x=>x==='love'||x==='stars')||''
 const visitor=preview&&guestRoom?decode(guestRoom.card):null,indoor=!!inStudio()
 main.classList.toggle('room3d',indoor)
 const edit=page==='arrange'
 if(page!=='studio')party=null
 const city=page==='city',townMap=city?mapOf(now()):null
 if(!city)leaveCity()
 main.classList.toggle('city',city)
 main.classList.toggle('night',!!townMap?.night)
 main.classList.toggle('rain',!!townMap?.rain)
 const friends=city?locals.slice(0,2):page==='studio'?mates().map(q=>({id:q.petId,key:asset(q),items:q.items,g:dna(q),trait:q.trait})):[]
 enterRoom(indoor?{friends,party,rug:visitor?0:s.town?.rug||0,h:city?townMap:visitor?visitor[6]:draft||s.house||initial(),selected:edit?selected:-1,edit,big:preview?adultPreview:asset(p).endsWith('Adult')}:null)
 display(preview?breeds[focus]+(adultPreview?'-Adult':'-Baby'):show?asset(p):'',preview?[]:wear,s.quiet,visitor?traits[visitor[4]]:p?.trait,home&&!page,preview?visitor?.length===7?genes(visitor[5]):null:show?dna(p):null)
 $('.shadow').hidden=!show
 let html=bar(round('sound',s.mute?'mute':'sound')+round('opts','gear'))
 let phase=page||s.phase
 if(phase==='welcome')html+='<div class="logo">'+logo+'</div><button class="box" aria-label="แตะกล่อง" data-a="choose">'+gift()+'</button>'+bottom(big('choose','เปิดของขวัญ','paw')+hint(temp?'โหมดชั่วคราว · เซฟไม่ได้ในเบราว์เซอร์นี้':invited?'รับน้องแล้วเปิดสมุด → รับคำชวน':'เล่นฟรี · ไม่ต้องลงชื่อเข้าใช้'))
 if(phase==='choose'){
 let a=list(),dogs=a.filter(isDog).length
 html+=panel('อยากเจอเพื่อนแบบไหน',stack(!home?'<input id="nick" placeholder="ชื่อเล่นของคุณ (ข้ามได้)" maxlength="24" value="'+safe(nickname||s.player)+'">':'',row(...['ทีมหมา','ทีมแมว','สุ่มเลย'].map((x,i)=>btn('team'+i,x,'',team===i?'on':''))),'<div class="chances">'+grid(a.map(i=>'<div class="tile"><img src="'+breeds[i]+'-Baby.png">'+thai[i]+'<small>'+ +(100/(dogs&&dogs<a.length?2:1)/(isDog(i)?dogs:a.length-dogs)).toFixed(2)+'%</small></div>').join(''))+'</div>','<small>'+(s.miss>=9?'การันตีพันธุ์ใหม่ถ้าในทีมยังมีให้สะสม':'ทุกตัวเริ่มวัยเด็ก · เปลี่ยนชุดเองได้')+'<br>'+(temp?'โหมดชั่วคราว กรุณาส่งออกเซฟก่อนปิดเกม':link?'เปิดซิงก์อัตโนมัติ':'เซฟในเครื่อง')+'</small>',big('boxes','เลือกกล่อง','gift')))
 }
 if(phase==='boxes')html+=panel('เลือกกล่องของคุณ',stack('<div class="pickrow">'+[0,1,2].map(i=>boxBtn(i)).join('')+'</div><div class="pickrow">'+[3,4].map(i=>boxBtn(i)).join('')+'</div>','ทุกกล่องมีโอกาสเท่ากัน',big('roll',home?'ใช้ 1 ตั๋ว · มี '+s.tickets:'รับเพื่อนฟรี','paw'),home?'<small>ได้พันธุ์ซ้ำรับ 20 เหรียญ · ครบ 9 ครั้งที่ซ้ำ ครั้งถัดไปได้พันธุ์ใหม่หากยังมี</small>':''))
 if(phase==='reveal')html+=title('<h2>เคาะอีก '+(3-s.knock)+' ครั้ง</h2>'+hint('ได้ยินเสียงตอบไหม'))+'<button class="box" aria-label="เคาะ" data-a="knock">'+gift(colors[s.box])+'</button>'+bottom(btn('skip','เปิดทันที'))
 if(phase==='naming')html+=title('<h2>'+(p.edition!=null?'★ '+events[p.edition][1]:p.origin?.rare?'★ ออโรราพิเศษ':p.origin?'ยินดีต้อนรับลูกน้อย':'เจอกันแล้วนะ!')+'</h2><div class="profile">'+thai[p.b]+' · '+gender(p)+' · '+p.trait+'</div>')+sheet(stack(row('<input style="flex:3;min-width:0" id="petname" aria-label="ชื่อน้อง" maxlength="28" value="'+safe(p.name)+'">',btn('dice','สุ่มชื่อ')),row(...sex.map((label,i)=>btn('sex'+i,label,'',i===(p.sex||0)?'edit on':'edit'))),big('name',home?'ยืนยัน':'ตั้งชื่อนี้','heart')))
 if(phase==='greeting')html+=title('<h2>ลองลูบหัว '+safe(p.name)+'</h2>'+hint('น้องมีจดหมายมาฝาก'))+bottom(big('hello','ทักทาย','paw'))
 if(phase==='letter'||phase==='mail')html+=panel('จดหมายถึงคุณ',stack(greet(),phase==='letter'?'รับผ้าพันคอปีใหม่แล้ว':'',big('back','กลับบ้าน','home')),false)
 if(home&&!['choose','boxes','mail'].includes(page)){
 let lv=level(p)
 html=bar('<div class="pill">'+icon('coin')+s.coins+'</div><div class="pill">'+icon('ticket')+s.tickets+'</div>'+round('sound',s.mute?'mute':'sound')+round('opts','gear'))+title('<div class="profile"><strong>'+safe(p.name)+' · '+mood(p)+' · Lv.'+lv+'</strong><small>'+thai[p.b]+' · '+(asset(p).endsWith('Baby')?'วัยเด็ก':'โตเต็มวัย')+' · '+gender(p)+' · '+p.trait+'</small><div class="meter"><i style="width:'+(lv===20?100:p.xp%40*2.5)+'%"></i></div></div>')+'<div class="side">'+round('mail','mail')+round('dress','hat')+round('photo','cam')+round('moves','paw')+'</div><div class="care">'+big(nap?'wake':'care',nap?'ปลุกน้อง':'ดูแล','paw')+'</div><nav>'+[['studio','บ้าน 3D','home'],['city','เมือง','landscape'],['play','เล่น','play'],['choose','เปิดกล่อง','gift'],['book','สมุด','book']].map(([a,t,i])=>btn(a,t,i)).join('')+'</nav>'
 html+='<div id="placeBtn">'+round('places','landscape')+'<span id="sceneLabel"></span></div>'
 if(!page&&!nap&&!s.guided){html+='<button class="tip" data-a="guide">ลากพื้นให้น้องวิ่งตาม · ดูท่าเล่น</button>'}
 if(page==='moves')html+=sheet(btn('back','','close','close')+'<h3>ชวนน้องเล่น</h3>'+grid(['เดินสำรวจ','ขอมือ','เกาหู','กลิ้งตัว','หาว','อ้อน'].map((x,i)=>btn('move'+i,x)).join(''))+'<small>ลากพื้นให้น้องตาม · ลากด้านข้างเพื่อหมุน</small>')
 if(page==='places')html+=panel('เลือกฉาก',chooser(s))
 if(page==='care')html+=sheet(btn('back','','close','close')+'<h3>ดูแลน้อง · '+p.xp+' XP</h3>'+btn('genome','ดู DNA และของโปรด','paw')+row(...['อิ่ม','สุข','สะอาด','พลัง'].map((x,i)=>'<small>'+x+' '+Math.round(p.stats[i])+'<div class="meter"><i style="width:'+p.stats[i]+'%"></i></div></small>'))+row(...['อาหาร','ลูบหัว','อาบน้ำ','งีบ','บอล'].map((x,i)=>btn('do'+i,x,['food','heart','bath','moon','ball'][i],'tile')))+'<small>สายสัมพันธ์ '+p.bond+' · '+(lv<20?'อีก '+(40-p.xp%40)+' XP ขึ้นเลเวล · โตเมื่อ Lv.20':'สลับวัยในสมุดได้แล้ว')+'</small>')
 if(page==='dress'){
 let card=tryOn==null?null:shop[tryOn]
 html+=sheet(btn('back','','close','close')+'<h3>ห้องแต่งตัว · '+s.coins+' เหรียญ</h3>'+row(...groups.map((x,i)=>btn('cat'+i,x,'',category===i?'edit on':'edit')))+'<div class="rail">'+shop.map(([id,text,price,slot,ic],i)=>slots[category].includes(slot)?btn('item'+i,text+'<small>'+(p.items.includes(id)?'ถอด':s.owned.includes(id)?'สวม':price+' เหรียญ')+'</small>',ic,'tile '+(p.items.includes(id)||tryOn===i?'on':'')):'').join('')+'</div>'+(card?row(btn('cancel','ยกเลิก'),btn('buy','แลก '+card[2]+' เหรียญ','coin','on')):'<small>แตะเพื่อลองก่อนแลก · เลื่อนดูของเพิ่มเติม</small>'))
 }
 if(page==='album')html+=panel('สมุดสายพันธุ์',row(...['หมา 24','แมว 24'].map((x,i)=>btn('filter'+i,x,'',filter===i?'on':'')))+'<small>แตะเพื่อดูโมเดลและสลับช่วงวัย</small><div class="album">'+catalog.map((c,i)=>({c,i})).filter(x=>+x.c.cat===filter).sort((a,b)=>a.c.id.localeCompare(b.c.id)).map(({c,i})=>btn('show'+i,'<img src="'+c.name+'-Baby.png">'+c.thai+'<small>'+c.id+(s.pets.some(p=>p.b===i)?' ✓':'')+'</small>','','tile')).join('')+'</div>')
 if(page==='model')html=bar(btn('album','กลับสมุด','book')+btn('listen','ฟังเสียง','sound')+round('back','close'))+title('<div class="profile">'+catalog[focus].id+' · '+thai[focus]+'<small>ตัวอย่าง '+(adultPreview?'โตเต็มวัย':'วัยเด็ก')+' · ลากเพื่อหมุน</small></div>')+bottom(row(btn('prev','ก่อนหน้า'),btn('grow',adultPreview?'ดูวัยเด็ก':'ดูวัยโต','','on'),btn('next','ถัดไป'))+hint('ตัวอย่างในสมุด ไม่มีผลต่อเซฟ'))
 if(page==='online')html+=online()
 if(page==='life')html+=diary()
 if(page==='duo')html+=together()
 if(page==='pair')html+=panel('เลือกเพื่อนในบ้าน',stack(...(s.pets.length<2?['เปิดกล่องรับน้องอีกตัวก่อนนะ']:s.pets.flatMap((q,j)=>q===p?[]:[btn('buddy'+j,safe(q.name)+' · '+thai[q.b],'paw')]))))
 if(page==='club')html+=club()
 if(page==='model'&&guestRoom)html=bar(btn('back','กลับชมรม','book')+btn('listen','ฟังเสียง','sound'))+title('<div class="profile">'+safe(decode(guestRoom.card)[0])+' · '+titles[guestRoom.room]+'</div>')
 if(page==='genome')html+=genome()
 if(page==='meals')html+=meals()
 if(page==='nest')html=nestView()
 if(page==='lineage')html=treeView()
 if(page==='jobs')html=jobView()
 if(page==='family')html+=familyPanel()
 if(indoor)html=city?townView(townMap):roomView(visitor)
 if(page==='book')html+=panel('สมุดเพื่อน '+new Set(s.pets.map(a=>a.b)).size+'/48',stack(btn('nestMenu',s.nest?(now()>=s.nest.ready?'รับสมาชิกใหม่':'บ้านอนุบาล'):'จับคู่และสายตระกูล','heart','on'),btn('jobs',jobLabel(),'coin'),row(btn('genome','DNA','paw'),btn('studio','บ้าน 3D','home')),row(btn('netInfo',invited?'รับคำชวน':'ออนไลน์','heart','on'),btn('life','บันทึก','book')),btn('club','แลกการ์ดโมจิ','heart'),btn('album','ดูทั้ง 48 สายพันธุ์','book','on'),row(btn('rename','ชื่อและเพศ'),btn('age',lv<20?'ดูวัยโต':p.small?'กลับวัยโต':'กลับวัยเด็ก')),grid(s.pets.map((a,i)=>btn('switch'+i,'<img src="'+asset(a)+'.png"><span style="max-width:90%;overflow-wrap:anywhere">'+safe(a.name)+'</span><small>'+thai[a.b]+' · Lv.'+level(a)+'<br>'+new Date(a.date).toLocaleDateString('th-TH')+'</small>','',i===s.index?'tile on':'tile')).join('')),btn('dress','แต่งตัว','hat')))
 if(page==='age')html+=panel('เติบโตเมื่อ Lv.20','<div class="row">'+['Baby','Adult'].map((x,i)=>'<div><img style="width:100%" src="'+breeds[p.b]+'-'+x+'.png">'+['วัยเด็ก','โตเต็มวัย'][i]+'</div>').join('')+'</div><p>อีก '+(760-p.xp)+' XP ถึงวัยโต</p>'+btn('care','ไปดูแล','heart'))
 if(page==='play'){let d=s.daily;html+=panel('สนามเล่น',stack(btn('ffFair','เทศกาล · รับน้องลิมิเต็ด','gift','on'),row(btn('ffMarket','ตลาด','coin'),btn('ffArena','แข่งขัน','play')),btn('mini0','รับโมจิ · 30 วิ','basket'),btn('mini1','จับคู่เพื่อน · 45 วิ','play'),'<small>สถิติรับโมจิ '+s.best[0]+' · จับคู่ '+s.best[1]+'</small><div class="paper">ภารกิจวันนี้<p class="sm">ดูแล 2 แบบ '+Math.min(2,d.care.length)+'/2 · 30 เหรียญ<br>เล่นจบ 1 รอบ '+(d.m?1:0)+'/1 · 20 เหรียญ</p>'+(d.t?'รับตั๋วแล้ววันนี้':'ครบทั้งคู่รับ 1 ตั๋ว')+'</div>',btn('care','ดูแลน้อง','paw')))}
 }
 if(page==='signin')html=authPanel()
 if(page==='vault')html=vault()
 if(page==='mobile')html=mobilePanel()
 if(page==='opts')html+=panel('ตั้งค่า',stack(btn('mobile','เว็บและอุปกรณ์','paw'),btn('vault',newRelease?'อัปเดต '+newRelease:'เซฟและการอัปเดต · '+release,'book','on'),btn('sound',s.mute?'เปิดเสียง':'ปิดเสียง',s.mute?'mute':'sound'),sliders(),p?btn('listen','ลองเสียงน้อง','paw'):'',btn('quiet',s.quiet?'เปิดการเคลื่อนไหว':'ลดการเคลื่อนไหว'),btn('export','สำรองเซฟ'),btn('import','นำเข้าเซฟ')+'<input hidden type="file" accept=".json" id="file">','<small>'+(temp?'กำลังเล่นแบบชั่วคราว':link?'เปิดซิงก์อัตโนมัติ':'เซฟในเครื่อง')+'<br>สำรองข้อมูลก่อนเปลี่ยนเครื่องหรือล้างข้อมูล</small>'))
 if(edit&&$('#catalogue'))scrollX=$('#catalogue').scrollLeft||0
 if(['fair','arena','sprint','cute','cupResult','ranks','market'].includes(page))html=fairPanel()
 ui.innerHTML=localImages(html);shiftClock();bindPad()
 if(edit&&$('#catalogue'))$('#catalogue').scrollLeft=scrollX
 refresh(guestRoom&&preview?{...s,room:guestRoom.room}:s,home&&!['choose','boxes','mail'].includes(page))
}
const colors=['#ef3353','#239a98','#e18c22','#8262cd','#ed649a'],boxBtn=i=>btn('box'+i,gift(colors[i]),'','pick '+(box===i?'on':'')).replace(/aria-label="[^"]*"/,'aria-label="กล่อง '+(i+1)+'"')
function care(i){
 if(nap)return note('น้องกำลังงีบอยู่')
 tick()
 if(now()-cool[i]<3000)return note('รอสักครู่นะ')
 cool[i]=now()
 if(i===3){beep('sleep');visit('sleep');nap=setTimeout(()=>{nap=0;reward(3)},10000);act('sleep');open('');note('กำลังงีบ 10 วินาที');return}
 reward(i)
}
function reward(i){
 stamp(s,day(),1)
 remember(p,i)
 visit(i===3||i===1?'':action[i],i===3||i===1?0:7000)
 let g=dna(p),extra=bonus(p,i,meal),was=level(p),v=[10,5,15,10,20][i]+extra,j=i===4?1:i
 p.stats[j]=Math.min(100,p.stats[j]+[30,10,35,40,20][i]);if(i===4)p.stats[3]=Math.max(0,p.stats[3]-5)
 if(extra){p.bond++;p.stats[1]=Math.min(100,p.stats[1]+6)}
 if(p.day!==day()){p.day=day();p.care=[]}
 if(!p.care.includes(i)){p.care.push(i);p.bond+=5}
 daily(s);if(!s.daily.care.includes(i))s.daily.care.push(i)
 let coins=s.coins,tickets=s.tickets;daily(s);p.xp+=v;save();open('');act(action[i]);burst(['food','heart','bath','moon','ball'][i]);beep(action[i])
 note(level(p)>was?(level(p)===20?'โตเต็มวัยแล้ว!':'เลเวล '+level(p)+' แล้ว!'):(extra?'ของโปรด! ':i===0&&meal===g.avoid?'ขอเมนูอื่นคราวหน้านะ ':'')+'+'+v+' XP'+(s.coins>coins?' · +30 เหรียญ':'')+(tickets<s.tickets?' · +1 ตั๋ว':''))
}
function download(url,name){if(nativeD||nativeI)return nativeCall(name.endsWith('.json')?'save':'photo',url);let a=document.createElement('a');a.href=url;a.download=name;a.click()}
async function photo(){
 let c=document.createElement('canvas');c.width=1080;c.height=1350
 let g=c.getContext('2d'),img=new Image();img.src=sceneImage();await img.decode();g.drawImage(img,0,-350,1080,1920*(main.dataset.scene==="bath"?1.14:main.dataset.scene==="park"?1.09:1))
 let view=$('#stage');if($('#fallback').hidden){let h=1080*view.height/view.width;g.drawImage(view,0,1030-h*.69,1080,h)}else g.drawImage($('#fallback'),20,70,1040,1040)
 g.fillStyle='#3d1a29ee';g.fillRect(0,1060,1080,290);g.textAlign='center';g.fillStyle='#fff1c5';g.font='700 66px m';g.fillText('MOCHI PAWS',540,120);g.fillText(p.name,540,1150,1000);g.font='700 40px m';g.fillText(thai[p.b]+' · '+p.trait+' · Lv.'+level(p)+' · '+new Date(p.date).toLocaleDateString('th-TH'),540,1220);g.fillText('Happy New Year 2027',540,1300);download(c.toDataURL(),'MochiCard.png')
}
const valid=t=>t?.ver===1&&validTown(t.town)&&validFamily(t)&&(t.house==null||validHome(t.house))&&(t.cards==null||(Array.isArray(t.cards)&&t.cards.length<=48&&t.cards.every(decode)))&&[t.voice,t.fx].every(x=>x==null||Number.isFinite(x)&&x>=0&&x<=100)&&(t.room==null||Number.isInteger(t.room)&&t.room>=-1&&t.room<8)&&['home','naming','welcome','letter','reveal','greeting'].includes(t.phase)&&[t.coins,t.tickets,t.miss,t.rev,t.index].every(x=>Number.isSafeInteger(x)&&x>=0)&&Array.isArray(t.best)&&Array.isArray(t.owned)&&t.daily&&Array.isArray(t.daily.care)&&t.daily.care.every(Number.isInteger)&&Number.isSafeInteger(t.daily.paid)&&t.daily.paid>=0&&t.daily.paid<=40&&t.best.length===2&&t.best.every(x=>Number.isSafeInteger(x)&&x>=0)&&t.owned.every(x=>items.includes(x))&&typeof t.player==='string'&&(t.phase!=='reveal'||Number.isInteger(t.knock)&&t.knock>=0&&t.knock<=2&&Number.isInteger(t.box)&&t.box>=0&&t.box<=4)&&Array.isArray(t.pets)&&eventOK(t)&&validLine(t)&&(t.phase==='welcome'?t.pets.length===0:!!t.pets[t.index])&&t.pets.every(a=>validWork(a)&&okLife(a)&&(a.sex==null||[0,1,2].includes(a.sex))&&Number.isInteger(a.b)&&breeds[a.b]&&Array.isArray(a.items)&&a.items.every(x=>items.includes(x))&&(!a.day||Array.isArray(a.care))&&typeof a.name==='string'&&a.name.length<40&&traits.includes(a.trait)&&Number.isFinite(a.xp)&&a.xp>=0&&Array.isArray(a.stats)&&a.stats.length===4&&a.stats.every(x=>Number.isFinite(x)&&x>=0&&x<=100)&&Number.isFinite(a.tick)&&Number.isFinite(a.date)&&Number.isFinite(a.bond))
function click(a){
 if(fairBusy)return note("รอผลรายการสักครู่")
 if(blocked&&!/^(import|export|recover[0-4])$/.test(a))return
 if(['powerMode','pulseMode','remind','remindOff','addMobile'].includes(a))return mobileAction(a)
 if(['roll','hello','do1','buy','knock'].includes(a))vibrate()
 if(a==='checkUpdate')return versions(true)
 if(a==='webAccount')return nativeCall('account')
 if(a==='shareFriend')return shareFriend()
 if(a==='vault')return open('vault')
 if(a==='unsync'){if(locked)return note('รอให้ซิงก์เสร็จก่อน');setLink(null);mark('ปิดซิงก์แล้ว');return render()}
 if(a==='enableSync'||a==='netBackup'||a==='netLoad')return syncNow(a==='enableSync'?'enable':a==='netBackup'?'push':'pull')
 if(a.startsWith('recover')){
 if(locked)return note('รอให้ซิงก์เสร็จก่อน')
 try{const v=unpack(JSON.parse(listBackups()[+a.slice(7)].raw))
 if(confirm('กู้คืน '+summary(v)+' และพักซิงก์คลาวด์?'))restore(v,'ก่อนกู้คืน')}catch{note('กู้เซฟนี้ไม่ได้')}
 return
 }

 if(!nap&&['places','dress','book','opts','mail','care','play'].includes(a))visit()
 if(nap&&!['wake','sound','photo'].includes(a))return note('ปลุกน้องก่อนนะ')
 if(!['listen','name','hello','sound'].includes(a))beep(['knock','buy'].includes(a)?a:590);let n=+a.slice(-1)
 if($('#nick'))nickname=$('#nick').value.trim()
 if(a==='sound'||a==='quiet'){let k=a==='sound'?'mute':a;s[k]=!s[k];if(s.mute)hush();save();return render()}
 if(page==='arrange'||['arrange','orbitL','orbitR'].includes(a))return studioAction(a)
 if(a.startsWith('nest')||a.startsWith('kin'))return nurseryClick(a)
 if(a.startsWith('ff'))return fairClick(a)
 if(page==='sprint')sprint=null
 if(a==='jobs'||page==='jobs'&&(a==='back'||a.startsWith('wk')))return jobAction(a)
 if(a==='city'||page==='city'&&(a.startsWith('ct')||a==='back'&&placeId>=0))return cityAction(a)
 if(page==='family'&&a.startsWith('lead')&&mates().includes(s.pets[+a.slice(4)])){lead(+a.slice(4));return open('studio')}
 if(page==='family'&&a.startsWith('join'))return join(+a.slice(4))
 if(page==='family'&&a==='back')return open('studio')
 if(page==='studio'&&a.startsWith('duet')&&mates().includes(s.pets[+a.slice(4)]))return playTogether(+a.slice(4),true)
 if(a==='family')return open('family')
 if(a.startsWith('net'))return net(a)
 if(a.startsWith('buddy'))return playTogether(+a.slice(5))
 if(a.startsWith('house')){
 const f=cloud.friends[+a.slice(5)], [name,b,g,,t]=decode(f.card)
 guestRoom=f;focus=b;adultPreview=!!g;open('model');callPet(b,!g,traits[t]);note('บ้านของ '+name);return
 }
 if(guestRoom&&page==='model'&&a!=='listen'){guestRoom=null;return open('online')}
 if(a.endsWith('MP')||a.startsWith('guest')||a.startsWith('forget'))return social(a)
 if(a==='export')return download('data:application/json;charset=utf-8,'+encodeURIComponent(blocked?lastRaw:JSON.stringify(s)),'MochiSave.json')
 if(a==='import'){let f=$('#file');f.onchange=async()=>{try{let t=unpack(JSON.parse(await f.files[0].text()));if(locked)return note('รอซิงก์ให้เสร็จก่อน');if(confirm('แทนที่เซฟนี้ด้วยบ้านที่มี '+t.pets.length+' ตัว?')){restore(t,'ก่อนนำเข้า')}}catch{note('ไฟล์เซฟไม่ถูกต้อง')}};return f.click()}
 if(a==='back'||a==='home'){tryOn=null;if(page==='game'||a==='home'&&!nap)visit();run=null;if(s.phase==='letter'&&!page)return ph('home');return open('')}
 if(a==='photo')return photo().catch(()=>note('บันทึกภาพไม่ได้ในเบราว์เซอร์นี้'))
 if(nap&&!['wake','home','back'].includes(a))return note('ปลุกน้องก่อนนะ');if(a==='choose')visit();if(a==='choose'&&s.pets.length&&!s.tickets){note('ทำภารกิจเพื่อรับตั๋ว');return open('play')}
 if(a==='autoRoom'||a.startsWith('place')&&a!=='places'){s.room=a==='autoRoom'?-1:n;visit();save();open('');return}
 if(a.startsWith('team')){team=n;return render()}
 if(a.startsWith('box')&&a!=='boxes'){box=n;return render()}
 if(a==='roll'){
 if(s.phase==='home'&&!s.tickets||page!=='boxes')return
 if(s.pets.length)s.tickets--;else s.player=nickname||'เพื่อนรัก'
 let b=draw(list()),dup=s.pets.some(q=>q.b===b);s.miss=dup?s.miss+1:0;if(dup){s.coins+=20;note('เพื่อนพันธุ์เดิม +20 เหรียญ')}
 s.index=s.pets.length;s.pets.push({petId:crypto.randomUUID(),b,sex:pick([1,2]),name:pick(names),trait:pick(traits),xp:0,bond:0,date:now(),tick:now(),stats:[80,80,80,80],items:[]});s.box=box;s.knock=0;return ph('reveal')
 }
 if(a==='knock'||a==='skip'){burst('heart');if(++s.knock>=3||a==='skip'){beep('unbox');act('yay');return ph('naming')}save();return render()}
 if(a.startsWith('sex')){let val=$('#petname').value;p.sex=n;save();render();$('#petname').value=val;return}
 if(a==='listen'){if(s.mute)return note('เปิดเสียงก่อนนะ');if(!((s.voice??75)>0))return note('เพิ่มเสียงสัตว์เลี้ยงในตั้งค่า');if(page==='model')callPet(focus,!adultPreview,p.trait);else if(p)callPet(p.b,asset(p).endsWith('Baby'),p.trait);return}
 if(a==='dice'){$('#petname').value=pick(names);return}
 if(a==='rename'){s.rename=true;return ph('naming')}
 if(a==='name'){let t=$('#petname').value.trim();if(!t||(Intl.Segmenter?Array.from(new Intl.Segmenter('th').segment(t)):Array.from(t)).length>16)return note('ใส่ชื่อ 1–16 ตัวอักษร');p.name=t;beep('name');let first=!s.rename&&s.pets.length===1;s.rename=false;return ph(first?'greeting':'home')}
 if(a==='hello'){beep('hello');p.items=['scarf'];burst();return ph('letter')}
 if(a==='do0')return open('meals')
 if(/^meal[0-5]$/.test(a)){meal=n;return care(0)}
 if(a.startsWith('do'))return care(n)
 if(a==='wake'){visit();clearTimeout(nap);nap=0;act('yay');return open('')}
 if(nap)return note('ปลุกน้องก่อนนะ')
 if(a.startsWith('switch')){lead(+a.slice(6));return open('')}
 if(a==='age'&&level(p)>=20){p.small=!p.small;save();return open('')}
 if(a==='guide'){s.guided=true;save();return open('moves')}
 if(a==='moves'&&!s.guided){s.guided=true;save()}
 if(a==='moves'&&s.quiet)return note('เปิดการเคลื่อนไหวในตั้งค่าก่อนนะ')
 if(/^move[0-5]$/.test(a)){if(s.quiet)return note('เปิดการเคลื่อนไหวในตั้งค่าก่อนนะ');visit();open('');act(['walk','paw','scratch','roll','yawn','love'][n]);if(n===5){burst();beep('pet')}return}
 if(a.startsWith('show')){focus=+a.slice(4);adultPreview=false;return open('model')}
 if(a.startsWith('filter')){filter=n;return render()}
 if(a==='grow'){adultPreview=!adultPreview;return render()}
 if(a==='prev'||a==='next'){let ids=catalog.filter(c=>+c.cat===filter).sort((a,b)=>a.id.localeCompare(b.id)),pos=ids.indexOf(catalog[focus]);focus=catalog.indexOf(ids[(pos+(a==='prev'?23:1))%24]);return render()}
 if(a==='dress'||a==='cancel'||a.startsWith('cat')){tryOn=null;if(a.startsWith('cat'))category=n;return open('dress')}
 if(a.startsWith('item')||a==='buy'){
 let index=a==='buy'?tryOn:+a.slice(4),item=shop[index]
 if(!item)return
 if(!s.owned.includes(item[0])){
 if(a!=='buy'){tryOn=index;return render()}
 if(s.coins<item[2])return note('เหรียญยังไม่พอ ลองเล่นมินิเกม')
 s.coins-=item[2];s.owned.push(item[0]);burst('coin')}
 tryOn=null;p.items=equip(p.items,item);save();return render()
 }
 if(a.startsWith('mini'))return mini(n)
 if(a==='resume'){run.pause=false;run.last=performance.now();$('#pause').innerHTML='';return}
 if(a.startsWith('card'))return flip(+a.slice(4))
 open(a)
}
ui.onclick=e=>{let a=e.target.closest('button')?.dataset.a;if(a)click(a)}
let drag
let pinch=0
canvasPinch()
function canvasPinch(){const el=$('#stage');el.ontouchmove=e=>{if(!inStudio()&&e.touches.length===2){drag=null;let [a,b]=e.touches,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)turn(0,d/pinch);pinch=d}};el.ontouchend=()=>pinch=0}
$('#stage').onpointerdown=e=>{if(inStudio()){e.target.setPointerCapture(e.pointerId);roomDrag={...pickRoom(e),x:e.clientX,y:e.clientY};return}if(!p||page&&page!=='model'||nap)return;e.target.setPointerCapture(e.pointerId);drag={x:e.clientX,floor:!page&&e.offsetY>e.target.clientHeight*.58,head:!page&&e.offsetY/e.target.clientHeight<.56&&Math.abs(e.offsetX/e.target.clientWidth-.5)<.33}}
$('#stage').onpointermove=e=>{if(drag?.floor){follow((e.offsetX/e.target.clientWidth-.5)*2.65)}else if(drag&&!drag.head){turn((e.clientX-drag.x)*.015);drag.x=e.clientX}}
$('#stage').onpointercancel=()=>{roomDrag=drag=null}
$('#stage').onpointerup=e=>{if(inStudio())return roomUp(e);if(drag?.floor)follow((e.offsetX/e.target.clientWidth-.5)*2.65);if(drag?.head){if(s.phase==='home')vibrate();if(s.phase==='greeting')click('hello');else if(s.phase==='home')care(1)}drag=null}
$('#stage').onwheel=e=>!inStudio()&&turn(0,e.deltaY>0?.95:1.05)
function mini(i){
 if(page==='city')open('play')
 display("",[],s.quiet)
 visit(i?'memory':'catch');page='game';let r=run={i,score:0,last:performance.now(),t:i?-2:0,end:i?45:30,x:.5,pair:[],got:[],combo:0}
 let available=breeds.slice();r.faces=Array.from({length:6},()=>available.splice(Math.floor(Math.random()*available.length),1)[0]);let deck=Array.from({length:12},(_,j)=>j%6)
 for(let j=11;j>0;j--){let k=Math.floor(Math.random()*(j+1));[deck[j],deck[k]]=[deck[k],deck[j]]}
 r.deck=deck
 ui.innerHTML=panel(i?'จับคู่เพื่อน':'รับโมจิ','<p id="score"></p><div id="pause"></div>'+(i?'<div class="cards">'+deck.map((_,j)=>btn('card'+j,'','paw')).join('')+'</div>':'<div id="field"></div>')+'<small>'+(i?'แตะไพ่ทีละคู่ให้ครบ 6 คู่':'ลากตะกร้าหรือใช้ปุ่มลูกศรรับโมจิ')+'</small>')
 if(i)cards();else{
 let field=$('#field');r.drops=Array.from({length:30},(_,j)=>({x:.08+.84*Math.random(),t:j*.9}))
 field.innerHTML=gift()+icon('basket');r.basket=field.lastChild;r.basket.style='width:25%;top:88%';field.firstChild.remove()
 field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);move(e)}
 function move(e){if(!r.pause)r.x=Math.min(.89,Math.max(.11,(e.clientX-field.getBoundingClientRect().left)/field.clientWidth))}
 field.onpointermove=e=>{if(e.buttons)move(e)}
 }
 function frame(t){
 if(run!==r)return
 if(!r.pause){
 r.t+=Math.max(0,Math.min(1,(t-r.last)/1000));r.last=t
 $('#score').textContent=r.t<0?'จำตำแหน่งให้ดี!':Math.max(0,Math.ceil(r.end-r.t))+' วิ · '+r.score+' คะแนน'
 if(i){if(!r.hidden&&r.t>=0){r.hidden=true;cards()}if(r.lock&&r.t>=r.lock){r.lock=0;r.pair=[];cards()}}
 else{
 r.basket.style.left=r.x*100+'%'
 for(let d of r.drops){let k=(r.t-d.t)/1.6;if(k<0||d.done)continue
 if(!d.el){let field=$('#field');field.insertAdjacentHTML('beforeend',gift(colors[Math.floor(Math.random()*5)]));d.el=field.lastChild;d.el.style.left=d.x*100+'%'}
 d.el.style.top=k*92+'%'
 if(k>=.9&&Math.abs(d.x-r.x)<.155){r.score+=10;if(++r.combo===5){r.score+=10;r.combo=0;burst()}d.done=true;beep(740)}
 else if(k>=1){d.done=true;r.combo=0}
 if(d.done)d.el.remove()
 }}
 if(r.t>=r.end||r.got.length===12)return finish(r)
 }
 requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
}
function localImages(x){return window.MOCHI?x.replace(/src="([a-zA-Z-]+[.]png)"/g,(m,k)=>'src="'+window.MOCHI[k]+'"'):x}
function cards(){let r=run;document.querySelectorAll('.cards button').forEach((el,j)=>{let v=r.deck[j];el.innerHTML=localImages(r.t<0||r.pair.includes(j)||r.got.includes(j)?'<img src="'+r.faces[v]+'-Baby.png">':icon('paw'));el.classList.toggle('on',r.got.includes(j));el.setAttribute('aria-label','ไพ่ '+(j+1))})}
function flip(j){let r=run;if(!r||r.pause||r.t<0||r.lock||r.pair.includes(j)||r.got.includes(j))return;r.pair.push(j);if(r.pair.length===2){if(r.deck[r.pair[0]]===r.deck[j]){r.got.push(...r.pair);r.score+=50;r.pair=[];beep(960)}else r.lock=r.t+.65}cards()}
function finish(r){
 if(!run)return;run=null;visit();beep('prize')
 if(r.got.length===12)r.score+=Math.floor(Math.max(0,45-r.t))*2
 daily(s);let d=s.daily,c=s.coins,k=s.tickets,b=Math.min(40-d.paid,Math.floor(r.score/20));d.paid+=b;s.coins+=b;d.play=true;daily(s);s.best[r.i]=Math.max(s.best[r.i],r.score);save()
 ui.innerHTML=panel('เก่งมาก!',stack('<h2>'+r.score+' คะแนน</h2>','+'+(s.coins-c)+' เหรียญ'+(s.tickets>k?' · +1 ตั๋ว':''),big('mini'+r.i,'เล่นอีกครั้ง','play'),btn('home','กลับบ้าน','home')));burst()
}
document.onvisibilitychange=()=>{if(document.hidden)hush();if(document.hidden&&run){run.pause=true;$('#pause').innerHTML=btn('resume','เล่นต่อ')}else if(!run)tick()}
document.onkeydown=e=>{if(e.key==='Escape'&&page)click('back');if(run&&!run.pause&&e.key.startsWith('Arrow'))run.x=Math.min(.89,Math.max(.11,run.x+(e.key==='ArrowRight'?.07:-.07)))}
initSave();render();setTimeout(()=>{const l=$('#launch');if(l){l.style.opacity=0;l.style.pointerEvents='none';setTimeout(()=>l.remove(),330)}},s.quiet?0:1050);schedule(400);versions();setInterval(()=>{if(!document.hidden){schedule(50);versions()}},60000)

import {encode,decode} from './club.js'
function myCard(online=false){return encode([p.name,p.b,+asset(p).endsWith('Adult'),p.sex||0,traits.indexOf(p.trait),...(online?[dna(p).n,s.house||initial()]:[])])}
function club(){
 const cards=(s.cards||[]).map((code,i)=>{
 const [name,b,g,x,t]=decode(code)
 return '<div class="paper"><img width="90" src="'+breeds[b]+'-'+(g?'Adult':'Baby')+'.png"><br>'+safe(name)+' · '+thai[b]+'<br><small>'+sex[x]+' · '+traits[t]+'</small>'+row(btn('guest'+i,'เยี่ยม','paw'),btn('forget'+i,'ลบ'))+'</div>'
 })
 return panel('ชมรมโมจิ · '+cards.length+'/48',stack('<small>แลกการ์ดชื่อ สายพันธุ์ วัย เพศ และนิสัย<br>บันทึกไว้ในเครื่อง ภาพการ์ดไม่อัปเดตอัตโนมัติ</small>', '<input aria-label="รหัสของฉัน" readonly id="mine" value="'+myCard()+'">',row(btn('copyMP','คัดลอกรหัส'),btn('shareMP','แชร์การ์ด','heart')),'<input maxlength="500" id="invite" placeholder="วางรหัส MP7- ของเพื่อน">',big('joinMP','เพิ่มการ์ดเพื่อน','paw'),...cards,btn('book','กลับสมุด')))
}
function social(a){
 if(a==='joinMP'){
 try{
 const code=encode(decode($('#invite').value.trim()))
 if(code===myCard())return note('นี่คือการ์ดของน้องเอง')
 s.cards??=[]
 if(s.cards.includes(code))return note('มีการ์ดนี้แล้ว')
 if(s.cards.length>=48)return note('ชมรมเต็มแล้ว')
 s.cards.unshift(code);save();render();note('เพิ่มเพื่อนแล้ว')
 }catch{note('ตรวจรหัสการ์ดอีกครั้ง')}
 }else if(a==='shareMP'&&navigator.share)navigator.share({text:myCard()}).catch(()=>{})
 else if(a.endsWith('MP')){
 $('#mine').select()
 try{navigator.clipboard.writeText(myCard()).then(()=>note('คัดลอกแล้ว'),()=>note('กดค้างเพื่อคัดลอก'))}catch{note('กดค้างเพื่อคัดลอก')}
 }else if(a.startsWith('forget')){
 if(confirm('ลบการ์ดเพื่อนใบนี้?')){s.cards.splice(+a.slice(6),1);save();render()}
 }else{
 const [name,b,g,,t]=decode(s.cards[+a.slice(5)])
 focus=b;adultPreview=!!g;open('model');callPet(b,!g,traits[t]);note(name+' · '+traits[t])
 }
}
if(!nativeD&&!nativeI&&!window.MOCHI&&location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
