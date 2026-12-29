export const activities=['กินข้าว','กอดกัน','อาบน้ำ','งีบ','เล่นบอล','วิ่งไล่กัน','แบ่งขนม','เล่นซ่อนหา']
export function remember(a,i,friend='',time=Date.now()){
 a.life??={count:Array(8).fill(0),logs:[]}
 let x=a.life;x.count[i]++;x.logs.unshift({i,friend,time});x.logs.length=Math.min(16,x.logs.length)
}
export function mood(a,time=Date.now()){
 const [food,joy,clean,power]=a.stats,last=a.life?.logs[0]
 return power<25?'ง่วงจัง':food<30?'หิวแล้ว':clean<25?'อยากอาบน้ำ':joy<35?'เหงา':last&&time-last.time<120000?(last.i>=4?'ตื่นเต้น':last.i===1?'อบอุ่นใจ':'สบายใจ'):time-(last?.time??a.date)>14400000?'คิดถึง':'อารมณ์ดี'
}
export function okLife(a){
 let v=a.life
 return v==null||Array.isArray(v.logs)&&v.logs.length<=16&&v.logs.every(x=>Number.isInteger(x.i)&&activities[x.i]&&Number.isFinite(x.time)&&typeof x.friend==='string'&&x.friend.length<=40)&&Array.isArray(v.count)&&v.count.length===8&&v.count.every(n=>Number.isSafeInteger(n)&&n>=0)
}
