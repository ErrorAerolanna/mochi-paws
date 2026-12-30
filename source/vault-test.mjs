import {readFileSync} from 'node:fs'
import {build} from 'esbuild'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {newer,plan} from './vault.js'
let src=readFileSync('main.js','utf8').replace(/^import .*from '.\/(palette|sound|scene).js'/gm,'')
src+='\nObject.assign(globalThis,{get:()=>s,save,click,sights,syncNow,listBackups,unpack,mode:()=>[blocked,temp,link,statusText]})'
const js=(await build({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'iife'})).outputFiles[0].text
let remote={version:0,code:'a'},payload
function boot(raw,mobile={}){
 const storage=new Map(raw==null?[]:[['mochi.v1',raw]])
 const noop=()=>{},el={value:'',style:{},append:noop,prepend:noop,dataset:{},classList:{toggle:noop}}
 const env={performance,structuredClone,crypto,TextEncoder,TextDecoder,btoa,atob,AbortSignal,console,window:{MOCHI:{},...mobile},setInterval:noop,setTimeout:noop,clearTimeout:noop,addEventListener:noop,confirm:()=>true,document:{createElement:()=>el,querySelector:k=>k==='#shiftProgress'?{}:el},matchMedia:()=>({matches:false}),location:{hostname:'mochi-paws-27-k7m9.pluckytern2048.chatgpt.site'},display:noop,steer:noop,walkTo:noop,syncPets:noop,position:()=>[0,0],roam:noop,enterRoom:noop,refresh:noop,act:noop,turn:noop,hush:noop,visit:noop,effect:noop,voice:noop,storage,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},fetch:async(u,opt)=>{
 const {op,save,version}=JSON.parse(opt.body)
 if(op==='backup'){assert.equal(version,remote.version);payload=save;remote.version++}
 return {ok:true,json:async()=>({...remote,save:payload})}
 }}
 vm.runInNewContext(js,env)
 return env
}
const first=boot(),old=structuredClone(first.get())
delete old.schema;delete old.playerId
old.daily={}
assert.equal(boot(JSON.stringify(old)).mode()[0],false)
old.phase='home';old.coins=123;old.tickets=7;old.daily={care:[],paid:0}
old.pets=[{b:0,date:Date.now(),tick:Date.now(),name:'โมจิ',sex:1,xp:560,bond:10,trait:'ขี้อ้อน',stats:[90,80,70,60],items:['scarf']}]
const raw=JSON.stringify(old),a=boot(raw)
assert.equal(a.mode()[0],false);assert.equal(a.listBackups()[0].raw,raw)
assert.equal(a.get().pets[0].xp,560)
assert.equal(a.get().tickets,7)
const id=a.get().playerId
for(let i=0;i<8;i++){a.get().coins++;assert.ok(a.save())}
assert.equal(a.listBackups().length,5)
a.click('vault');a.click('recover0');assert.equal(a.get().coins,130)
assert.equal(a.get().playerId,id)
assert.equal(boot(a.storage.get('mochi.v1')).get().playerId,id)
assert.throws(()=>a.unpack({...old,schema:99}))
const broken=boot('{');assert.equal(broken.mode()[0],true);assert.equal(broken.storage.get('mochi.v1'),'{')
await a.syncNow('enable');assert.equal(remote.version,1)
const b=boot();await b.syncNow('pull');assert.equal(b.get().playerId,id)
a.get().coins=200;a.save();await a.syncNow('auto');await b.syncNow('auto');assert.equal(b.get().coins,200)
a.get().coins=210;a.save();b.get().coins=220;b.save()
await a.syncNow('auto');await b.syncNow('auto')
assert.equal(payload.coins,210);assert.equal(b.get().coins,220)
assert.equal(plan(b.mode()[2],b.get(),remote),'conflict')
assert.equal(plan(b.mode()[2],b.get(),{...remote,code:'other'}),'account')
assert.ok(newer('0.20.0')&&!newer('0.9.1'))
console.log('Legacy migration, 5 snapshots, recovery, stable IDs, two-device sync, conflict and account guard OK')
const fresh=boot()
fresh.click('choose');fresh.click('boxes');fresh.click('roll')
const reloaded=boot(fresh.storage.get('mochi.v1'))
assert.equal(reloaded.mode()[0],false)
assert.equal(reloaded.get().phase,'reveal')
assert.ok(reloaded.get().pets[0].petId)
assert.equal(reloaded.get().pets[0].petId,fresh.get().pets[0].petId)
console.log('New draw persists with the same ID before naming')
for(const ios of [true,false]){
 let messages=[]
 const mobile=boot(raw,ios?{webkit:{messageHandlers:{mochi:{postMessage:m=>messages.push(m)}}}}:{MochiAndroid:{post:(action,value)=>messages.push({action,value})}})
 for(const action of ['opts','mobile','powerMode','pulseMode','pulseMode','remind','remindOff','export'])mobile.click(action)
 assert.equal(mobile.get().saver,true)
 assert.deepEqual(messages.map(m=>m.action),['haptic','remind','remindOff','save'])
 assert.equal(JSON.parse(decodeURIComponent(messages.at(-1).value.split(',')[1])).coins,123)
}
console.log('Android and iOS bridge simulation, saver, haptics, reminders and JSON export OK')
const roomGame=boot(raw)
for(const action of ['studio','arrange','furn4','rotateProp','dyeProp','themeRoom','keepHome'])roomGame.click(action)
assert.equal(roomGame.get().house.theme,1)
assert.equal(roomGame.get().house.slots[4],126)
const again=boot(roomGame.storage.get('mochi.v1'))
assert.equal(again.get().house.theme,1)
for(const a of ['studio','arrange','themeRoom','back','back','genome','meals'])again.click(a)
assert.equal(again.get().house.theme,1)
console.log('House commit, reload, cancellation and pet menus OK')
const pack=structuredClone(again.get())
pack.pets=Array.from({length:4},()=>({...pack.pets[0],petId:crypto.randomUUID(),stats:[90,80,70,60]}))
const fam=boot(JSON.stringify(pack))
for(const a of ['studio','family','join1','join2','join3','studio','duet1','duet1','duet2'])fam.click(a)
const familyReload=boot(fam.storage.get('mochi.v1')).get()
assert.equal(familyReload.family.ids.length,2)
assert.deepEqual(Object.values(familyReload.family.links).sort(),[1,2])
assert.equal(familyReload.pets[1].stats[3],44)
assert.equal(familyReload.pets[3].stats[3],60)
console.log('Three residents, duplicate names, energy and pair history OK')
for(const a of ['family','lead1','duet0'])fam.click(a)
assert.equal(fam.get().index,1)
assert.equal(Math.max(...Object.values(fam.get().family.links)),3)
const cityGame=boot(raw)
for(const a of ['city','ctGo0','ctWalk','ctGo0','ctWalk','ctMap','ctGo1','ctRug2','ctRug2','ctMap','ctGo2','ctEat'])cityGame.click(a)
const citySave=boot(cityGame.storage.get('mochi.v1')).get()
assert.equal(citySave.coins,123+15-65-10)
assert.equal(citySave.town.rug,2)
console.log('Park daily cap, rug purchase, cafe and reload OK')
import {begin,collect,grade,validWork,pay,end} from './jobs.js'
const jobGame=boot(raw)
for(const a of ['city','jobs','wkPick0','wkStart0'])jobGame.click(a)
const during=JSON.parse(jobGame.storage.get('mochi.v1'))
assert.equal(during.pets[0].work.active.job,0)
const employee=during.pets[0],finish=end(employee.work.active)
assert.equal(begin(employee,2,1,finish),false)
assert.equal(collect(during,employee,finish-1),null)
const wage=pay(employee,0,0)
employee.work.active.start-=61000
const afterShift=boot(JSON.stringify(during))
for(const a of ['jobs','wkClaim','wkClaim'])afterShift.click(a)
const paid=boot(afterShift.storage.get('mochi.v1')).get()
assert.equal(paid.coins,123+wage)
assert.equal(paid.pets[0].work.income,wage)
assert.equal(paid.pets[0].work.active,null)
for(let j=0;j<5;j++){
 for(let i=0;i<16;i++){
 employee.stats[3]=100
 if(employee.work.active)collect(during,employee,finish)
 if(employee.work.done[j]===16)break
 assert.ok(begin(employee,j,i%3,finish))
 const result=collect(during,employee,end(employee.work.active))
 assert.equal(!!result.promotion,[3,8,16].includes(employee.work.done[j]))
 }
 assert.equal(grade(employee.work.done[j]),3)
}
employee.stats[3]=0
assert.equal(begin(employee,1,1,finish),false)
assert.ok(validWork(employee))
employee.work.active={start:1,job:10,slot:0}
assert.equal(validWork(employee),false)
console.log('Shift resume, wages, promotions, low energy, duplicate and early collection OK')
const crew=boot(JSON.stringify(pack))
for(const a of ['jobs','wkPick3','wkStart1','wkNext','wkPick2','wkStart2'])crew.click(a)
const roster=boot(crew.storage.get('mochi.v1')).get()
assert.equal(roster.pets[0].work.active.slot,1)
assert.equal(roster.pets[1].work.active.slot,2)
assert.equal(roster.pets[2].work,undefined)
import {inherit,reason,validLine} from './nursery.js'
import {dna,genes} from './identity.js'
import {pair} from './family.js'
import {encode,decode} from './club.js'
const parents=structuredClone(pack)
parents.index=0;parents.pets.length=2
const [dad,mom]=parents.pets
dad.xp=mom.xp=760;dad.sex=1;mom.sex=2
parents.family={ids:[],links:{}}
assert.ok(reason(parents,dad,mom))
parents.family.links[pair(dad,mom)]=2
assert.equal(reason(parents,dad,mom),'')
for(const key of ['fur','eye','size','second','hobby']){
 const result=genes(inherit(dad,mom,()=>.65).code)
 assert.equal(result[key],dna(mom)[key])
}
const star=inherit(dad,mom,()=>.01)
assert.equal(genes(star.code).fur,6)
assert.equal(genes(star.code).eye,6)
assert.equal(decode(encode(['Nova',0,0,1,0,star.code,{theme:0,slots:Array(16).fill(-1)}]))[5],star.code)
const hatch=boot(JSON.stringify(parents))
for(const a of ['book','nestMenu','nestPair1','nestStart','nestHug','nestHug','nestTake'])hatch.click(a)
const pending=JSON.parse(hatch.storage.get('mochi.v1'))
assert.equal(pending.coins,parents.coins-50)
assert.equal(pending.nest.held,true)
assert.ok(pending.nest.ready-Date.now()>239000)
assert.equal(pending.pets.length,2)
pending.nest.ready=Date.now()-1
const foster=boot(JSON.stringify(pending))
for(const a of ['book','nestMenu','nestTake','nestTake'])foster.click(a)
const born=boot(foster.storage.get('mochi.v1')).get()
assert.equal(born.pets.length,3)
const junior=born.pets[2]
assert.equal(junior.bond,5)
assert.equal(junior.xp,0)
assert.equal(dna(junior).n,pending.nest.origin.code)
assert.equal(born.nest,undefined)
junior.sex=2;junior.xp=760
assert.match(reason(born,dad,junior),/สายเลือด/)
junior.origin.ids[0]=junior.petId
assert.equal(validLine(born),false)
console.log('Breeding, legacy save, rare DNA, family checks, offline timer and single adoption OK')
const explorer=boot(raw)
explorer.click('city')
for(const xy of [[-5,0],[0,5],[5,0],[-5,0],[-5,-5],[5,0],[-5,-5]]){
 explorer.position=()=>xy
 explorer.sights()
}
assert.equal(explorer.get().coins,123+40)
assert.equal(boot(explorer.storage.get('mochi.v1')).get().town.trip.mask,15)
console.log('Daily stamps and secret reward only once OK')
import {season,prize,stamp,best,rhythm} from './festival.js'
assert.equal(season('2026-12-31').key,season('2027-01-01').key)
const fairGame=boot(raw)
const dayKey=new Date(Date.now()+25200000).toISOString().slice(0,10)
const fstate=fairGame.get()
stamp(fstate,dayKey,1)
best(fstate,dayKey,'race',rhythm(600)*10)
assert.equal(prize(fstate,dayKey),false)
for(const a of ['play','ffFair','ffArena','ffCute','ffPose1','ffFair','ffPrize'])fairGame.click(a)
const eventSave=boot(fairGame.storage.get('mochi.v1')).get()
assert.equal(eventSave.pets.length,2)
assert.equal(prize(eventSave,dayKey),false)
assert.equal(dna(eventSave.pets[1]).edition,season(dayKey).i)
assert.equal(eventSave.cup.race.score,100)
console.log('Festival year boundary, cup, prize, reload and duplicate guard OK')
