import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {cell,rot,dye} from './identity.js'
export const center=i=>[i%5-2,Math.floor(i/5)-2]
const themes=[
 ['#ffdbb7','#db8860','#f9bf86','#ff8265','#8acedd','#ffd976'],
 ['#b6e2d4','#689b87','#e6cb9f','#48b6ab','#8cdaf8','#ffd978'],
 ['#dfd0f0','#9876ab','#e2b6b4','#af86db','#ffb8a8','#f7cc7b'],
 ['#536289','#394567','#937077','#5488a8','#243260','#ffbd61']]
const wood='#985436',cream='#fff0cb',leaf='#519977',ink='#402f46',gold='#ffbe47'
const soft=mergeVertices(new RoundedBoxGeometry(1,1,1,1,.13))
const block=new T.BoxGeometry(),ball=new T.SphereGeometry(1,14,9),pot=new T.CylinderGeometry(.85,.68,1,16)
const mats=new Map()
function mesh(p,geo,x,y,z,w,h,d,color){
 if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.82}))
 const a=new T.Mesh(geo,mats.get(color));a.position.set(x,y,z);a.scale.set(w,h,d);p.add(a);return a
}
const box=(p,...a)=>mesh(p,soft,...a),rect=(p,...a)=>mesh(p,block,...a)
function oval(p,x,y,z,w,h,d,k){return mesh(p,ball,x,y,z,w/2,h/2,d/2,k)}
function plant(p,k,tall){
 mesh(p,pot,0,.22,0,.39,.4,.39,k);oval(p,0,.42,0,.61,.06,.61,wood)
 if(tall){
 rect(p,0,.7,0,.08,.66,.08,wood)
 for(let i=0;i<6;i++)oval(p,.18*Math.sin(i*2),.9+i*.09,.16*Math.cos(i*2),.48,.47,.48,[leaf,'#91c865','#438870'][i%3])
 }else{
 oval(p,0,.71,0,.32,.77,.32,leaf)
 for(let s of [-1,1])oval(p,s*.19,.64+s*.07,0,.2,.42,.2,'#82b867').rotation.z=-s*.65
 oval(p,.02,1.1,0,.22,.14,.22,'#ff7793')
 }
}
function piece(p,i,k){
 const b=(...a)=>box(p,...a),o=(...a)=>oval(p,...a)
 function legs(h){for(let x of [-.32,.32])for(let z of [-.26,.26])b(x,h/2,z,.09,h,.09,wood)}
 if(i===0||i===1){
 legs(.18);b(0,.21,0,.96,.2,.86,k);b(0,.35,0,.82,.14,.73,cream)
 b(0,.48,-.38,.94,i?.46:.7,.16,k)
 if(!i)for(let x of [-.4,.4])b(x,.42,.01,.16,.36,.78,k)
 b(-.12,.5,-.21,.46,.19,.24,'#ffd68b').rotation.z=.1
 if(i)b(0,.445,.21,.87,.1,.39,k)
 }else if(i===2||i===14)plant(p,k,i===2)
 else if(i===3){
 o(0,.07,0,.48,.12,.48,wood);b(0,.73,0,.064,1.42,.064,wood)
 mesh(p,pot,0,1.4,0,.45,.45,.45,k).rotation.z=Math.PI
 o(0,1.19,0,.53,.15,.53,'#ffef91');o(0,1.68,0,.12,.14,.12,gold)
 }else if(i===4){
 b(0,.72,-.2,.87,1.4,.05,wood)
 for(let x of [-.42,.42])b(x,.72,0,.08,1.43,.5,wood)
 for(let y of [.09,.53,.96,1.4])b(0,y,0,.95,.08,.51,wood)
 for(let j=0;j<3;j++)for(let n=0;n<5;n++){let h=.2+(j+n)%3*.06;b(-.3+.15*n,.14+j*.43+h/2,0,.12,h,.31,[cream,k,gold,leaf,'#938add'][(n+j)%5])}
 }else if(i===5){
 mesh(p,pot,0,.15,0,.44,.26,.44,k);o(0,.28,0,.67,.07,.67,cream)
 for(let j=0;j<9;j++)o(.2*Math.cos(2*j),.34,.18*Math.sin(2*j),.13,.11,.13,wood)
 }else if(i===6||i===12){
 legs(.57);b(0,.58,0,.95,.12,.79,k)
 if(i===6){mesh(p,pot,.19,.75,0,.14,.2,.14,cream);o(-.16,.69,0,.37,.07,.37,cream);o(-.16,.75,0,.22,.09,.22,wood)}
 else{b(0,.84,-.14,.6,.43,.06,ink);b(0,.84,-.1,.54,.35,.04,'#76d6cf');b(0,.67,.13,.59,.05,.23,cream)}
 }else if(i===7){
 o(0,.21,0,.92,.41,.92,k);o(0,.36,0,.77,.11,.77,'#ffe0bb')
 }else if(i===8||i===13){
 b(0,.27,0,.92,.46,.55,wood);b(0,.28,.28,.76,.32,.05,k)
 o(0,.3,.32,.09,.09,.06,gold)
 b(0,.85,0,.91,.68,i===8?.2:.51,ink);b(0,.86,i===8?.1:.26,.8,.53,.03,i===8?'#604f84':'#47b4c5')
 if(i===8){o(0,.8,.15,.26,.19,.06,k);for(let a=-1;a<=1;a++)o(.14*a,.92+.06*(1-Math.abs(a)),.15,.09,.11,.06,k)}
 else for(let s of [-1,1]){o(s*.16,.85+.1*s,.3,.25,.13,.05,s>0?gold:k);o(s*.32,.85+.1*s,.3,.08,.14,.04,cream)}
 }else if(i===9){
 o(0,.3,0,.54,.6,.54,k)
 for(let a=-1;a<=1;a++){b(a*.1,.71,0,.025,.55,.025,leaf).rotation.z=-a*.42
 for(let j=0;j<5;j++)o(a*.22+.1*Math.cos(j*1.257),.95-.1*Math.abs(a)+.1*Math.sin(j*1.257),0,.15,.15,.1,a?cream:'#ff7f99')
 o(a*.22,.95-.1*Math.abs(a),.045,.13,.13,.13,gold)}
 }else if(i===10){
 b(0,.4,0,.87,.78,.81,k);o(0,.37,.4,.52,.57,.07,ink)
 for(let s of [-1,1])b(s*.22,.9,0,.65,.12,.89,wood).rotation.z=-s*.56
 }else if(i===11){
 o(0,.29,0,.58,.58,.58,k);o(0,.29,0,.59,.2,.59,cream).rotation.z=.32
 }else{
 b(0,.28,0,.9,.53,.74,k);b(0,.56,0,.95,.11,.8,wood);b(0,.47,.4,.19,.2,.06,gold)
 for(let j of [-1,1])o(j*.19,.71,0,.3,.29,.3,j>0?leaf:cream)
 }
}
export function studio(h,select,edit,rug=0){
 const room=new T.Group(),[wall,border,floor,accent,sky,sun]=themes[h.theme]
 box(room,0,-.18,0,5.36,.32,5.36,border)
 for(let i=0;i<25;i++){
 const [x,z]=center(i)
 rect(room,x,0,z,.998,.05,.998,edit?(i===12?'#ffc177':(select>=0&&cell(h.slots[select])===i?'#6edada':cream)):floor)
 rect(room,x,.027,z,.975,.008,.975,edit&&select>=0&&cell(h.slots[select])===i?'#70dfcb':i%2?floor:new T.Color(floor).multiplyScalar(.87).getHex())
 }
 rect(room,0,1.45,-2.6,5.27,3,.18,wall)
 rect(room,0,2.96,-2.59,5.4,.14,.27,border)
 for(let s of [-1,1]){
 box(room,s*2.56,1.47,-2.49,.16,3,.22,border)
 rect(room,s*2.57,.3,0,.12,.6,5.1,wall);rect(room,s*2.57,.61,0,.18,.08,5.15,border)
 }
 rect(room,0,.17,-2.45,5.12,.27,.11,border)
 box(room,0,1.85,-2.45,2.48,1.69,.14,cream)
 rect(room,0,1.87,-2.36,2.23,1.44,.06,sky)
 oval(room,.61,2.18,-2.31,.49,.49,.055,sun)
 for(let i=0;i<3;i++)oval(room,-.67+i*.22,2.11,-2.31,.48,i===1?.36:.22,.06,cream)
 for(let s of [-1,1]){
 oval(room,.46*s,1.39,-2.3,1.2,.43,.05,s>0?'#87bf94':leaf)
 box(room,s*1.15,1.87,-2.23,.35,1.74,.18,accent).rotation.z=-s*.07
 rect(room,s*1.86,1.95,-2.46,.66,.79,.12,border);rect(room,s*1.86,1.95,-2.39,.56,.68,.06,cream)
 oval(room,s*1.86,1.95,-2.34,.38,.38,.05,accent)
 }
 rect(room,0,1.87,-2.23,.07,1.48,.06,cream);rect(room,0,1.83,-2.23,2.2,.065,.06,cream)
 box(room,0,1.08,-2.27,2.66,.1,.38,wood)
 if(!edit){
 oval(room,0,.036,.32,2.96,.038,2.44,accent)
 oval(room,0,.05,.32,2.8,.035,2.28,cream)
 oval(room,0,.061,.32,2.62,.024,2.11,[accent,'#fa86ac','#516cc4','#80bc51'][rug])
 if(rug)for(let i=0;i<12;i++)oval(room,1.13*Math.cos(i*Math.PI/6),.075,.32+.85*Math.sin(i*Math.PI/6),.15,.022,.15,rug===2?gold:cream)
 }
 const props=[]
 h.slots.forEach((v,i)=>{
 if(v<0)return
 const a=new T.Group(),[x,z]=center(cell(v))
 room.add(a);props.push(a);a.userData.index=i;a.position.set(x,.075,z);a.rotation.y=rot(v)*Math.PI/2
 oval(a,0,.001,0,.94,.018,.84,'#bb8266')
 piece(a,i,[i===3?sun:i%3?accent:leaf,'#ff8654','#72ccb2','#b280d9','#6295d2'][dye(v)])
 if(edit&&select===i)oval(a,0,.017,0,1,.036,1,'#55f0d2')
 })
 return {room,props}
}

export function town(h){
 const room=new T.Group(),props=[],drops=[]
 const grass=h.night?'#38626b':h.rain?'#70b2a0':'#8ed991',path=h.night?'#a48c98':'#ffd497'
 box(room,0,-.33,0,13.35,.54,13.35,grass)
 for(let i=-6;i<=6;i++){
 for(const s of [-1,1]){
 tree(room,i,6.65*s,.6+Math.abs(i%3)*.19)
 if(i%2===0)tree(room,s*6.68,i,.84)
 }
 if(Math.abs(i)>2){
 for(const [x,z] of [[i,0],[0,i]])box(room,x,-.018,z,.98,.096,.98,path)
 }
 }
 for(const s of [-1,1]){
 for(let j=0;j<4;j++)box(room,s*(1+j*.85),-.028,4.98,.88,.088,3.12,'#64bbdf')
 for(let j=0;j<6;j++)oval(room,s*(1.05+j*.29),.026,4+j%3*.88,.43,.028,.065,cream)
 for(let j=0;j<3;j++)rect(room,s*.48,.16,4+j,.085,.49,.085,wood)
 box(room,s*5,-.03,0,2.8,.1,1.8,s<0?'#ffc5c7':'#f9d780')
 }
 for(let j=0;j<10;j++)box(room,0,.036,3.62+j*.29,1,.09,.275,wood)
 for(let i=-6;i<=-4;i++){
 rect(room,i,.5,-1,.16,1.2,.16,wood)
 for(let j=0;j<5;j++)oval(room,i+.32*Math.sin(j*2),1.2+.16*(j%3),-1+.32*Math.cos(j*2),.86,.86,.83,j%2?'#ffa4bb':'#ffd4d6')
 for(let j=0;j<6;j++)oval(room,i+.37*Math.sin(j*18),.04,.36*Math.cos(j*8),.12,.018,.08,cream)
 }
 for(let i=0;i<=16;i++){
 const t=Math.PI*i/16
 oval(room,5+Math.cos(t)*1.09,.18+1.85*Math.sin(t),-.56,.44,.46,.43,['#ed6d8f','#ffb556','#fff49e','#7bdeaa','#83beff','#b68afa'][Math.floor(i/3)])
 }
 for(let i=0;i<5;i++)box(room,-5,-.027,-5,2.15-i*.28,.094,2.15-i*.28,i%2?gold:'#9278be').rotation.y=i*.32
 for(let i=0;i<6;i++)oval(room,-5+.48*Math.sin(i*1.047),.3,-5.76+.17*Math.cos(i*1.047),.26,.57+i*.15,.26,i%2?'#89f9ea':'#daa2ff')
 const guide=new T.Group();guide.position.set(1,.05,1);room.add(guide);props.push(guide);guide.userData.index=5
 oval(guide,0,.31,0,.62,.6,.5,'#ed9060');oval(guide,0,.7,0,.8,.65,.61,cream)
 for(const s of [-1,1]){
 oval(guide,s*.22,1,0,.18,.48,.2,cream).rotation.z=-s*.24
 oval(guide,s*.14,.71,.288,.065,.09,.045,ink)
 oval(guide,s*.24,.64,.236,.1,.045,.06,'#ffa69c')
 }
 oval(guide,0,.64,.31,.08,.06,.05,ink)
 box(guide,0,1.57,0,.088,.32,.1,gold);oval(guide,0,1.32,0,.1,.1,.1,gold)
 box(room,0,-.25,0,5.55,.48,5.55,h.night?'#434071':'#ad7755')
 box(room,0,-.05,0,5.58,.19,5.58,grass)
 for(let i=0;i<25;i++){
 const [x,z]=center(i)
 if(!h.slots.includes(i))box(room,x,.042,z,.985,.045,.985,(x+z)%2?path:h.night?'#a08386':'#ffe1ad')
 }
 function tree(p,x,z,s){
 rect(p,x,.42*s,z,.14*s,.83*s,.14*s,wood)
 for(let j=0;j<3;j++)oval(p,x,(.73+.24*j)*s,z,(.87-j*.14)*s,.65*s,(.84-j*.15)*s,[leaf,'#69b982','#9adb81'][j])
 }
 for(let i=0;i<9;i++){
 const a=new T.Group(),[x,z]=center(h.slots[i]);a.position.set(x,.07,z);room.add(a);a.userData.index=i<5?i:i===5?1:i===6?4:0;props.push(a)
 if([1,2,4].includes(i)){
 const roof=i===1?'#538cca':i===2?'#ef7174':'#996dc8'
 box(a,0,.57,0,1.44,1.14,1.08,cream)
 for(let j=0;j<4;j++)box(a,0,1.14+j*.12,0,1.68-j*.31,.18,1.32,roof)
 box(a,0,.36,.56,.39,.72,.08,wood)
 for(let s of [-1,1]){
 box(a,s*.48,.55,.56,.32,.42,.09,h.night?gold:'#70cbd2')
 rect(a,s*.48,.55,.62,.035,.42,.04,cream)
 }
 for(let j=-3;j<=3;j++)box(a,j*.216,.96,.68,.22,.17,.44,j%2?roof:cream).rotation.x=.27
 if(i===2){
 mesh(a,pot,0,1.77,0,.42,.31,.42,cream)
 oval(a,.21,1.77,0,.23,.24,.11,cream)
 oval(a,0,1.93,0,.33,.025,.33,wood)
 }else if(i===1){
 box(a,0,1.74,0,.48,.42,.46,gold);rect(a,0,1.74,0,.12,.45,.47,cream)
 }else box(a,.47,1.56,-.18,.24,.62,.25,wood)
 }else if(i===3){
 for(let s of [-1,1])rect(a,s*.38,.63,0,.09,1.26,.09,wood)
 box(a,0,1.25,0,.98,.12,.15,'#f46468')
 for(let s of [-1,1])rect(a,s*.21,.82,0,.035,.86,.035,cream)
 box(a,0,.39,0,.62,.12,.41,gold)
 }else if(i===5||i===6){
 rect(a,0,.6,0,.075,1.2,.075,ink);oval(a,0,1.25,0,.34,.42,.34,gold);box(a,0,1.47,0,.39,.1,.39,ink)
 }else tree(a,0,0,i===0?1:.7)
 }
 for(let s of [-1,1]){
 tree(room,1.02*s,-2.18,.75)
 for(let i=0;i<6;i++)oval(room,s*(1.68+i*.13),.13,2.35+.06*Math.sin(i*4),.16,.16,.16,i%2?cream:gold)
 }
 oval(room,0,.069,0,1.18,.028,1.18,'#eb9863')
 oval(room,0,.078,0,1,.028,1,cream)
 for(let j=0;j<4;j++)oval(room,(j-1.5)*.16,.095,-.16+.07*Math.abs(j-1.5),.135,.025,.17,'#db8665')
 oval(room,0,.095,.12,.42,.025,.29,'#db8665')
 if(h.rain)for(let j=0;j<60;j++)drops.push(rect(room,Math.sin(j*73)*6,j%4,Math.cos(j*17)*6,.014,.18,.014,'#beeaff'))
 return {room,props,drops}
}
