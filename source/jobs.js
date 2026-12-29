import {dna} from './identity.js'
export const jobs=[
 ['บาริสต้า','ชงนมอุ่นที่คาเฟ่','food'],
 ['พนักงานต้อนรับ','ต้อนรับเพื่อนที่ย่านบ้าน','heart'],
 ['คนสวน','ดูแลดอกไม้ที่สวน','landscape'],
 ['ผู้ดูแลร้าน','จัดของบนชั้นวาง','gift'],
 ['โค้ชกีฬา','ซ้อมบอลที่สนามเล่น','play']
]
export const shifts=[[1,6,6],[15,14,22],[60,24,48]]
export const titles=['ฝึกงาน','ประจำ','หัวหน้ากะ','ผู้จัดการ']
export const levels=[0,3,8,16]
export const grade=n=>levels.filter(x=>n>=x).length-1
export const record=a=>a.work||{done:jobs.map(()=>0),income:0,active:null}
const nat=n=>Number.isSafeInteger(n)&&n>=0
export function validWork(a){
 if(a.work==null)return true
 const {done,income,active:v}=a.work
 return Array.isArray(done)&&done.length===jobs.length&&done.every(nat)&&nat(income)&&
 (v===null||!!v&&nat(v.job)&&!!jobs[v.job]&&nat(v.slot)&&!!shifts[v.slot]&&nat(v.start)&&nat(end(v)))
}
export const end=v=>v.start+shifts[v.slot][0]*60000
export const pay=(a,j,k)=>Math.round(shifts[k][2]*(100+grade(record(a).done[j])*20+(dna(a).hobby===j?10:0))/100)
export function begin(a,j,k,time){
 const w=record(a)
 if(w.active||!nat(j)||!jobs[j]||!nat(k)||!shifts[k]||!nat(time)||a.stats[3]<shifts[k][1])return false
 a.stats[3]-=shifts[k][1]
 a.work={...w,active:{job:j,slot:k,start:time}}
 return true
}
export function collect(s,a,time){
 const w=record(a),v=w.active
 if(!v||!nat(time)||time<end(v))return null
 const j=v.job,amount=pay(a,j,v.slot),before=grade(w.done[j])
 if(!nat(s.coins+amount)||!nat(w.income+amount)||!nat(w.done[j]+1))return null
 s.coins+=amount;w.income+=amount;w.done[j]++;w.active=null
 const after=grade(w.done[j])
 return {amount,promotion:after>before?titles[after]:''}
}
