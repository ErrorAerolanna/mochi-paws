import {orb} from './rig.js'
export const shop=[
 ['scarf','ผ้าพันคอ',0,'คอ','heart'],['bow','โบเชอร์รี',60,'ผม','gift'],['hat','หมวกมิ้นต์',120,'หมวก','hat'],
 ['crown','มงกุฎ',160,'หมวก','coin'],['beret','เบเรต์',80,'หมวก','hat'],['flower','ซากุระ',35,'ผม','heart'],
 ['bell','กระดิ่ง',50,'คอ','coin'],['cape','ผ้าคลุม',100,'ชุด','moon'],['vest','เสื้อทะเล',75,'ชุด','ball'],
 ['wings','ปีกนางฟ้า',150,'หลัง','heart'],['bag','เป้แครอต',95,'หลัง','food'],['mint','เบาะมิ้นต์',90,'เบาะ','home'],
 ['rose','เบาะชมพู',90,'เบาะ','home'],['stars','ดาวน้อย',85,'ออรา','moon'],['love','หัวใจลอย',85,'ออรา','heart']]
export function equip(list,item){
 if(list.includes(item[0]))return list.filter(x=>x!==item[0])
 return list.filter(x=>shop.find(t=>t[0]===x)?.[3]!==item[3]).concat(item[0])
}
export function wardrobe(r,items){
 const {head,root,spine,adult,dy,c}=r,has=x=>items.includes(x),q=adult?1:.77,n=(adult?1.27:.735)+dy,z=(adult?.51:.28)+.2*(c.length-1),gold=0xffb52d
 if(c.g?.edition!=null){
 const j=c.g.edition,col=[0x57dbff,0xff79a9,0x81db58,0xa086ff][j]
 for(let k=0;k<5+j;k++){
 const t=k*Math.PI*2/(5+j)
 orb(head,.53+Math.sin(t)*.135,.55+Math.cos(t)*.135,.62,.068,.125,.069,col,-t)
 }
 orb(head,.53,.55,.68,.105,.105,.07,gold)
 }
 if(has('hat')||has('beret')){
 let a=has('hat')
 orb(head,0,.856,0,.53,.24,.49,a?0x008e8b:0x923077,a?0:.24)
 orb(head,0,.74,.16,.59,.076,.53,a?0xffc152:0x692455)
 orb(head,0,1.11,0,.102,.1,.1,a?0xffb738:0xff7195)}
 if(has('crown')){
 orb(head,0,.87,0,.46,.143,.425,gold)
 for(let i=-1;i<=1;i++){orb(head,.29*i,1.03,.117,.114,i?.21:.298,.11,gold,-i*.24);orb(head,.325*i,i?1.234:1.34,.128,.075,.075,.075,0xff5c82)}
 orb(head,0,.897,.41,.092,.102,.065,0x28ccc8)}
 if(has('bow')){for(let i of [-1,1])orb(head,-.57+i*.155,.626,.56,.192,.148,.094,0xff3161,i*.36);orb(head,-.57,.627,.65,.092,.094,.078,0xffc14a)}
 if(has('flower')){for(let j=0;j<5;j++){let t=2*j*Math.PI/5;orb(head,-.59+Math.sin(t)*.13,.6+Math.cos(t)*.13,.499,.114,.126,.093,0xff80aa,-t)}orb(head,-.59,.6,.59,.109,.11,.06,gold)}
 if(has('scarf')||has('bell')){
 const red=has('scarf')
 orb(spine,0,n,z,.8*q,(red?.205:.116)*q,.807*q,red?0xd3163b:0x314c89)
 if(red)orb(spine,.392*q,n-.16*q,z+.648*q,.138*q,.306*q,.117*q,0xd3163b,.52)
 orb(spine,0,n-.105,z+.78*q,red?.099:.162,red?.099:.162,red?.092:.159,gold)}
 if(has('cape')||has('vest')){
 let body=spine.children.find(x=>x.name==='Torso')
 let {x,y,z}=body.position
 orb(spine,x,y+(has('cape')?.165:0)*q,z,.786*q,.709*q,c.length*(adult?1.38:.85),has('cape')?0x9148ba:0x26b3c9)
 if(has('vest'))for(let i of [-1,1])orb(spine,0,y,z+i*.25*q,.798*q,.734*q,.075,0xfff4da)}
 if(has('wings'))for(let i of [-1,1])for(let j=0;j<3;j++)orb(spine,i*(.856-.03*j)*q,n+.34*q-.16*j*q,-.34*q,.625*q,.132*q,.164*q,0xfff5de,i*(.56-.19*j))
 if(has('bag')){orb(spine,0,n+.32*q,-.65*q,.55*q,.59*q,.38*q,0xff8231);for(let i of [-1,1])orb(spine,i*.14*q,n+.9*q,-.65*q,.127*q,.284*q,.123*q,0x6aba46,-i*.6)}
 if(has('mint')||has('rose')){const bed=orb(root,0,-.05,-.22,1.56,.136,1.67,has('mint')?0x63d8c0:0xff83aa);bed.name='Bed'}
}
