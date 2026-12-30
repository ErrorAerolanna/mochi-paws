export const menu=['แซลมอน','ไก่ย่าง','ฟักทอง','ทูน่า','มันหวาน','ไข่ตุ๋น']
export const hobbies=['กินข้าว','อ้อนให้ลูบ','อาบน้ำ','งีบหลับ','เล่นบอล']
export const traits2=['ติดคน','ชอบสำรวจ','รักสงบ','จอมเด้ง','ขี้อาย','ชอบโชว์']
export const eyes=['น้ำผึ้ง','มรกต','ทะเล','อเมทิสต์','โกโก้','ฟ้าใส','แสงดาว']
export const iris=['#c47a27','#27937b','#3762ab','#935dc0','#6b3826','#43b3d6','#e04598']
export const coats=['ดั้งเดิม','คาราเมล','มุกชมพู','ชาเย็น','หมอกม่วง','ครีม','ออโรรา']
export const shades=['','#cb7939','#f7afaf','#f4ad55','#9992ba','#ffe7c0','#6af6ef']
export function seed(id){
 let v=2166136261
 for(const c of id)v=Math.imul(v^c.charCodeAt(0),16777619)
 return v>>>0
}
export function genes(n){
 if(n>=5000000000){const i=Math.floor((n-5000000000)/65536);return {...genes(n%65536),n,edition:i,eye:[2,3,1,0][i],fur:[4,2,3,5][i]}}
 if(n>=2**32){
 let bits=n-2**32
 function take(m){let v=bits%m;bits=Math.floor(bits/m);return v}
 const fur=take(7),eye=take(7),size=take(3),second=take(6),hobby=take(5)
 return {...genes(n>>>0),n,fur,eye,size,second,hobby,scale:[.91,1,1.065][size],pace:[1,.99,.84,1.19,.91,1.12][second],habit:['love','look','yawn','ball','scratch','paw'][second]}
 }
 let v=n
 function rand(k){v=(Math.imul(1664525,v)+1013904223)>>>0;return Math.floor(v/4294967296*k)}
 const food=rand(6),avoid=(food+1+rand(5))%6,second=rand(6),size=rand(3),tone=rand(5)
 return {n,second,size,tone,food,avoid,eye:rand(6),fur:rand(6),ear:rand(3),tail:rand(3),hobby:rand(5),scale:[.91,1,1.065][size],pitch:[.91,.955,1,1.045,1.09][tone],pace:[1,.99,.84,1.19,.91,1.12][second],habit:['love','look','yawn','ball','scratch','paw'][second]}
}
export const dna=a=>genes(a.edition!=null?5000000000+65536*a.edition+seed(a.petId)%65536:a.origin?.code??seed(a.petId))
export function bonus(a,i,meal){
 const g=dna(a)
 return (g.hobby===i?3:0)+(i===0&&g.food===meal?5:0)
}
export const furnishings=['โซฟา','เตียง','ต้นไม้','โคมไฟ','ชั้นหนังสือ','ชามข้าว','โต๊ะชา','กลองนั่ง','ทีวี','แจกัน','บ้านแมว','ลูกบอล','โต๊ะทำงาน','ตู้ปลา','กระบองเพชร','หีบของเล่น']
export const themes=['พีช','มิ้นต์','ลาเวนเดอร์','ราตรี']
export const tint=['เดิม','ส้ม','มินต์','ม่วง','ฟ้า']
export const initial=()=>({theme:0,slots:[2,10,4,0,1,18,-1,-1,-1,9,-1,16,-1,-1,-1,-1]})
// Each item uses one cell; pack its position, quarter-turn and dye in one integer.
export const cell=v=>v<0?-1:v%25
export const rot=v=>Math.floor(v/25)%4
export const dye=v=>Math.floor(v/100)
export const pack=(c,r=0,d=0)=>c+r*25+d*100
export function validHome(h){
 if(!h||!Number.isInteger(h.theme)||!themes[h.theme]||!Array.isArray(h.slots)||h.slots.length!==furnishings.length||!h.slots.every(x=>Number.isInteger(x)&&x>=-1&&x<500))return false
 const a=h.slots.map(cell).filter(v=>v>=0)
 return !a.includes(12)&&new Set(a).size===a.length
}
export function place(h,i,c){
 if(!Number.isInteger(i)||!furnishings[i]||!Number.isInteger(c)||c<0||c>=25||c===12)return false
 if(h.slots.some((x,j)=>j!==i&&cell(x)===c))return false
 h.slots[i]=c+Math.max(0,Math.floor(h.slots[i]/25))*25
 return true
}
export function route(h,from,to){
 const blocked=new Set(h.slots.filter((_,i)=>![0,1,7].includes(i)).map(cell))
 const q=[[from]],seen=new Set([from])
 for(const path of q){
  const v=path.at(-1)
  if(v===to)return path.slice(1)
  for(const n of [v-1,v+1,v-5,v+5]){
   if(n<0||n>=25||seen.has(n)||blocked.has(n)||Math.abs(v%5-n%5)>1)continue
   seen.add(n);q.push([...path,n])
  }
 }
 return null
}
