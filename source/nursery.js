import {dna,genes} from './identity.js'
import {level} from './rules.mjs'
import {isDog} from './catalog.mjs'
import {pair} from './family.js'
export const fee=50,delay=300000
export function lineage(pets,a){
 const by=new Map(pets.map(x=>[x.petId,x])),seen=new Set(),q=[a.petId]
 for(const id of q)if(!seen.has(id)){seen.add(id);q.push(...(by.get(id)?.origin?.ids||[]))}
 return seen
}
export function reason(s,a,b){
 if(!a||!b||a===b)return 'เลือกน้องสองตัว'
 if(level(a)<20||level(b)<20)return 'ต้องโตถึง Lv.20 ทั้งคู่'
 if(isDog(a.b)!==isDog(b.b))return 'เลือกหมาคู่หมา หรือแมวคู่แมว'
 if(!a.sex||!b.sex||a.sex===b.sex)return 'เลือกเพศผู้และเพศเมีย'
 const seen=lineage(s.pets,a)
 if([...lineage(s.pets,b)].some(x=>seen.has(x)))return 'อยู่ในสายเลือดเดียวกัน'
 if((s.family?.links[pair(a,b)]||0)<2)return 'เล่นด้วยกันให้ครบ 2 ครั้ง'
 return ''
}
export function inherit(a,b,r=Math.random){
 const choose=(x,y)=>r()<.5?x:y
 const x=dna(a),y=dna(b)
 const rare=r()<.05
 const fur=rare?6:choose(x.fur,y.fur),eye=rare?6:choose(x.eye,y.eye)
 const code=2**32+fur+7*(eye+7*(choose(x.size,y.size)+3*(choose(x.second,y.second)+6*(choose(x.hobby,y.hobby)+5*Math.floor(r()*65536)))))
 return {ids:[a.petId,b.petId],code,rare}
}
export function startNest(s,a,b,time){
 if(s.nest||s.coins<fee||reason(s,a,b))return false
 s.coins-=fee
 s.nest={origin:inherit(a,b),b:Math.random()<.5?a.b:b.b,trait:Math.random()<.5?a.trait:b.trait,ready:time+delay,held:false}
 return true
}
export function welcome(s,time){
 const n=s.nest
 if(!n||time<n.ready)return false
 const baby={petId:crypto.randomUUID(),b:n.b,origin:n.origin,trait:n.trait,sex:Math.random()<.5?1:2,name:'โมจิน้อย',xp:0,bond:n.held?5:0,date:time,tick:time,stats:[90,95,90,100],items:[]}
 s.index=s.pets.length;s.pets.push(baby);s.phase='naming';delete s.nest
 return true
}
export function validLine(t){
 const seen=new Map()
 function check(a){
 const o=a.origin
 if(!o||!Array.isArray(o.ids)||o.ids.length!==2||o.ids[0]===o.ids[1]||typeof o.rare!=='boolean'||!Number.isInteger(o.code)||o.code<2**32||o.code>=2**32+4410*65536)return false
 const parents=o.ids.map(id=>seen.get(id))
 return parents.every(p=>p&&Number.isInteger(p.b)&&p.b>=0&&p.b<48)&&isDog(parents[0].b)===isDog(parents[1].b)&&parents.some(p=>p.b===a.b)&&parents.some(p=>p.trait===a.trait)&&(!o.rare||genes(o.code).fur===6&&genes(o.code).eye===6)
 }
 for(const a of t.pets){if(a.origin!=null&&!check(a))return false;seen.set(a.petId,a)}
 const n=t.nest
 return n==null||check(n)&&typeof n.held==='boolean'&&Number.isSafeInteger(n.ready)&&n.ready>0
}
