export const release='0.15.0'
export const uid=()=>crypto.randomUUID()
export function migrate(input,check,id=uid){
 const t=structuredClone(input)
 if(t?.ver!==1||(t.schema!=null&&![1,2].includes(t.schema)))throw Error('unsupported')
 if(t.schema!==2){
  if(t.phase==="welcome"&&t.daily&&Object.keys(t.daily).length===0)t.daily={care:[],paid:0}
  t.schema=2;t.playerId=id();t.savedAt=Date.now()
  for(const a of t.pets)a.petId=id()
 }
 const uuid=x=>typeof x==='string'&&/^[a-f\d]{8}(-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(x)
 if(!uuid(t.playerId)||!Number.isSafeInteger(t.savedAt)||!check(t)||!t.pets.every(a=>uuid(a.petId))||new Set(t.pets.map(a=>a.petId)).size!==t.pets.length)throw Error('invalid')
 return t
}
export function historyOf(storage,key){
 try{const a=JSON.parse(storage.getItem(key+'.history'));return Array.isArray(a)?a.filter(x=>x&&typeof x.raw==='string'&&Number.isFinite(x.time)).slice(0,5):[]}catch{return []}
}
export function snapshot(storage,key,raw,reason){
 if(!raw)return
 const list=historyOf(storage,key)
 if(list[0]?.raw===raw)return
 storage.setItem(key+'.history',JSON.stringify([{raw,reason,time:Date.now()},...list].slice(0,5)))
}
export function plan(link,local,remote){
 if(!link)return 'off'
 if(link.account!==remote.code||link.player!==local.playerId)return 'account'
 if(link.version===remote.version)return link.rev===local.rev?'clean':'push'
 if(remote.version>link.version&&link.rev===local.rev)return 'pull'
 return 'conflict'
}
export function newer(a,b=release){
 if(!/^\d+\.\d+\.\d+$/.test(a))return false
 const y=b.split('.').map(Number)
 for(const [i,n] of a.split('.').map(Number).entries())if(n!==y[i])return n>y[i]
 return false
}
