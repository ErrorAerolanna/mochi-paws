export const venues=['สวน','ร้านค้า','คาเฟ่','สนามเล่น','ย่านบ้าน']
export const tiles=[5,0,2,9,4]
export const rugs=['พรมเดิม','ดอกซากุระ','ทะเลดาว','มะนาวโซดา']
export function clock(ms){
 const hr=new Date(ms).getHours()
 return {night:hr<6||hr>=18,rain:[1,4].includes(Math.floor(ms/1800000)%7)}
}
export function mapOf(ms){
 return {...clock(ms),town:true,slots:[...tiles,6,8,20,24]}
}
export function validTown(t){
 return t==null||(t.trip==null||typeof t.trip.date==='string'&&Number.isInteger(t.trip.mask)&&t.trip.mask>=0&&t.trip.mask<=15)&&Array.isArray(t.rugs)&&t.rugs.length<=4&&t.rugs.every(i=>Number.isInteger(i)&&!!rugs[i])&&t.rugs.includes(0)&&t.rugs.includes(t.rug)&&Number.isSafeInteger(t.walk)&&t.walk>=0
}
export function purchase(t,i){
 if(!Number.isInteger(i)||!rugs[i])return false
 if(!t.town.rugs.includes(i)){
 if(t.coins<65)return false
 t.coins-=65;t.town.rugs.push(i)
 }
 t.town.rug=i;return true
}
