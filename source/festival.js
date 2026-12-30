export const events=[
 ['โคมดาวปีใหม่','ชิบะดาวหิมะ',0,'ธ.ค. – ก.พ.','#9be9ff'],
 ['ซากุระบาน','เปอร์เซียซากุระ',4,'มี.ค. – พ.ค.','#ff83ae'],
 ['หาดสายรุ้ง','คอร์กี้มะนาว',1,'มิ.ย. – ส.ค.','#ffc340'],
 ['คืนฟักทอง','วิเชียรมาศจันทรา',3,'ก.ย. – พ.ย.','#bf8bff']]
export function season(date){
 const month=+date.slice(5,7),i=Math.floor(month%12/3)
 return {i,key:(+date.slice(0,4)+(month===12?1:0))+'-'+i,event:events[i]}
}
export function stamp(s,date,bit){
 const {key}=season(date)
 if(s.fest?.key!==key)s.fest={key,bits:0}
 s.fest.bits|=bit
}
export function prize(s,date){
 const {key,i,event}=season(date)
 if(s.fest?.key!==key||s.fest.bits!==7||s.fest.claimed)return false
 s.fest.claimed=true
 const time=Date.now()
 s.index=s.pets.length
 s.pets.push({petId:crypto.randomUUID(),b:event[2],edition:i,trait:'ขี้เล่น',sex:Math.random()<.5?1:2,name:event[1],xp:0,bond:0,date:time,tick:time,stats:[100,100,100,100],items:[]})
 s.phase='naming'
 return true
}
export const eventOK=s=>(s.fest==null||typeof s.fest.key==='string'&&Number.isInteger(s.fest.bits)&&s.fest.bits>=0&&s.fest.bits<=7&&[undefined,true].includes(s.fest.claimed))&&s.pets.every(p=>p.edition==null||Number.isInteger(p.edition)&&events[p.edition]?.[2]===p.b)
export const themesCup=[['วันสีชมพู','bow','rose','love','flower','scarf'],['นักผจญภัย','hat','bag','cape','vest','bell'],['คืนดาวพราว','crown','stars','wings','beret','mint']]
export const themeFor=date=>themesCup[Math.floor(Date.parse(date)/86400000)%3]
export function beauty(p,date,pose){
 const items=new Set(p.items),theme=themeFor(date)
 return Math.round(p.stats.reduce((a,b)=>a+b,0)/10)+Math.min(20,items.size*5)+Math.min(20,theme.slice(1).filter(x=>items.has(x)).length*10)+(pose===datePose(date)?20:5)
}
export const datePose=date=>+date.slice(-2)%3
export const rhythm=ms=>Math.max(0,Math.round(10-Math.abs(ms%1200-600)/60))
export function best(s,date,kind,score){
 if(s.cup?.date!==date)s.cup={date}
 stamp(s,date,kind==='race'?2:4)
 if(!s.cup[kind]||s.cup[kind].score<score)s.cup[kind]={score,b:s.pets[s.index].b}
}
