export const pair=(a,b)=>[a.petId,b.petId].sort().join('/')
export const rank=n=>n>=10?'คู่ซี้':n>=5?'เพื่อนสนิท':n>=2?'เพื่อนเล่น':'เริ่มรู้จัก'
export function validFamily(t){
 if(t.family==null)return true
 const {ids,links}=t.family
 if(!Array.isArray(t.pets)||!Array.isArray(ids)||ids.length>2||new Set(ids).size!==ids.length||!links||typeof links!=='object'||Array.isArray(links))return false
 const pets=new Set(t.pets.map(a=>a.petId))
 return ids.every(id=>pets.has(id))&&Object.entries(links).every(([k,n])=>{
 const [a,b,...extra]=k.split('/')
 return !extra.length&&a<b&&pets.has(a)&&pets.has(b)&&Number.isSafeInteger(n)&&n>0
 })
}
export function spots(h){
 const empty=[11,13,16,18,7,17,...Array.from({length:25},(_,i)=>i)].filter(n=>n!==12&&!h.slots.some(v=>v>=0&&v%25===n))
 return [...new Set(empty)].slice(0,2)
}
