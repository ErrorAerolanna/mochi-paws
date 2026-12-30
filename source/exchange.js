export const goods='bow hat crown beret flower bell cape vest wings bag mint rose stars love'.split(' ')
export const validKind=x=>goods.includes(x)||Number.isInteger(x)&&x>=0&&x<48
export function inventory(s){
 if(!s||s.phase!=='home'||!Array.isArray(s.pets)||!Array.isArray(s.owned))return []
 const entries=[]
 for(const [i,a] of s.pets.entries()){
 const id=a.petId
 if(i===s.index||a.origin||a.work?.active||a.edition!=null||a.items.length||s.family?.ids.includes(id)||s.nest?.origin.ids.includes(id)||s.pets.some(p=>p.origin?.ids.includes(id)))continue
 entries.push({id,kind:a.b})
 }
 for(const id of s.owned)if(goods.includes(id)&&!s.pets.some(p=>p.items.includes(id)))entries.push({id,kind:id})
 return entries
}
export function possible(s,id,want){
 const offer=inventory(s).find(e=>e.id===id)
 return offer&&validKind(want)&&typeof want===typeof offer.kind&&want!==offer.kind&&(typeof want==='number'||!s.owned.includes(want))?offer:null
}
function pet(a){
 if(!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(a.petId)||!Number.isSafeInteger(a.xp)||a.xp<0||!['ขี้อ้อน','ซุกซน','ขี้เซา','ช่างสงสัย','ขี้เล่น'].includes(a.trait)||![1,2,0].includes(a.sex??0))throw Error()
 return {petId:a.petId,b:a.b,sex:a.sex||0,trait:a.trait,xp:a.xp,name:'โมจิ',date:Date.now(),tick:Date.now(),stats:[80,80,80,80],bond:0,items:[]}
}
export function swap(a,b,id,other,want){
 const give=possible(a,id,want)
 if(!give||possible(b,other,give.kind)?.kind!==want||a.playerId===b.playerId)throw Error()
 if(typeof want==='number'){
 const i=a.pets.findIndex(p=>p.petId===id),j=b.pets.findIndex(p=>p.petId===other)
 if(a.pets.some(p=>p.petId===other)||b.pets.some(p=>p.petId===id))throw Error()
 const x=pet(a.pets[i]),y=pet(b.pets[j])
 a.pets[i]=y;b.pets[j]=x
 for(const [s,k] of [[a,id],[b,other]])for(const link of Object.keys(s.family?.links||{}))if(link.split('/').includes(k))delete s.family.links[link]
 }else{
 a.owned[a.owned.indexOf(id)]=other;b.owned[b.owned.indexOf(other)]=id
 }
 for(const s of [a,b]){s.rev++;s.savedAt=Date.now();s.tradeStamp=crypto.randomUUID()}
}
