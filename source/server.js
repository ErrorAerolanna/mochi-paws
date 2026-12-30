import {possible,swap} from './exchange.js'
import {validPose} from './explore.js'
import {decode,encode} from './club.js'
const json=(obj,status=200)=>Response.json(obj,{status,headers:{'Cache-Control':'private, no-store'}})
export async function api(r,db,uid){
 if(!uid)return json({error:'กรุณาลงชื่อเข้าใช้'},401)
 if(r.method!=='POST'||r.headers.get('Origin')!==new URL(r.url).origin||r.headers.get('Content-Type')!=='application/json')return json({},403)
 const q=(sql,...args)=>db.prepare(sql).bind(...args)
 const all=async(...a)=>(await q(...a).all()).results
 const bad=(error='ข้อมูลไม่ถูกต้อง')=>json({error},400)
 let body=await r.text()
 if(body.length>300000)return bad('เซฟใหญ่เกินขนาด')
 let v;try{v=JSON.parse(body)}catch{return bad()}
 if(!v)return bad()
 const {op,code}=v
 if(op==='join'){
 await q('INSERT OR IGNORE INTO players(uid,code) VALUES(?,?)',uid,crypto.randomUUID().replaceAll('-','').slice(0,12)).run()
 }
 const me=await q('SELECT code,version FROM players WHERE uid=?',uid).first()
 if(!me)return json({joined:false})
 if(v.account!=null&&v.account!==me.code)return bad('บัญชีเปลี่ยนแล้ว')
 if(op==='status')return json(me)
 if(op==='score'||op==='ranks'){
 const today=new Date(Date.now()+25200000).toISOString().slice(0,10)
 if(!['race','cute'].includes(v.game))return bad()
 if(op==='score'){
 if(v.date!==today||!Number.isInteger(v.score)||v.score<0||v.score>100||!Number.isInteger(v.b)||v.b<0||v.b>=48)return bad()
 await q('INSERT INTO scores VALUES(?,?,?,?,?) ON CONFLICT(uid,day,game) DO UPDATE SET score=excluded.score,breed=excluded.breed WHERE excluded.score>score',uid,today,v.game,v.score,v.b).run()
 }
 const board=await all('SELECT breed,score,uid=? AS mine FROM scores WHERE day=? AND game=? ORDER BY score DESC,rowid LIMIT 20',uid,today,v.game)
 return json({...me,board})
 }
 if(['market','offer','cancelOffer','exchange'].includes(op)){
 const now=Date.now()
 if(op==='cancelOffer')await q('DELETE FROM offers WHERE uid=? AND token=?',uid,v.token).run()
 if(op==='offer'||op==='exchange'){
 if(v.version!==me.version||v.account!==me.code||!me.version)return bad('ซิงก์เซฟล่าสุดก่อนแลก')
 const mine=JSON.parse((await q('SELECT data FROM players WHERE uid=?',uid).first()).data)
 try{
 if(op==='offer'){
 const item=possible(mine,v.asset,v.want)
 if(!item)return bad()
 await q('INSERT OR REPLACE INTO offers VALUES(?,?,?,?,?,?,?,?)',uid,crypto.randomUUID(),me.version,v.asset,JSON.stringify(item.kind),JSON.stringify(v.want),now+86400000,typeof item.kind==='number'?Math.min(20,Math.floor(mine.pets.find(p=>p.petId===item.id).xp/40)+1):0).run()
 }else{
 const o=await q('SELECT o.*,p.data FROM offers o JOIN players p ON o.uid=p.uid AND o.version=p.version WHERE token=? AND o.uid<>? AND expires>?',v.token,uid,now).first()
 if(!o)return bad('ข้อเสนอหมดอายุแล้ว')
 const theirs=JSON.parse(o.data)
 swap(theirs,mine,o.asset,v.asset,JSON.parse(o.want))
 const x=JSON.stringify(mine),y=JSON.stringify(theirs)
 if(x.length>290000||y.length>290000)return bad('เซฟใหญ่เกินไป')
 const result=await q(`UPDATE players SET data=CASE WHEN uid=? THEN ? ELSE ? END,version=version+1
 WHERE uid IN (?,?) AND (SELECT count(*) FROM players WHERE (uid=? AND version=?) OR (uid=? AND version=?))=2 AND EXISTS(SELECT 1 FROM offers WHERE uid=? AND token=?)`,uid,x,y,uid,o.uid,uid,me.version,o.uid,o.version,o.uid,v.token).run()
 if(result.meta.changes!==2)return bad('ข้อมูลเปลี่ยนแล้ว โปรดรีเฟรช')
 return json({code:me.code,version:me.version+1,save:mine})
 }
 }catch{return bad('แลกไม่ได้ ตรวจสอบสัตว์และไอเทมอีกครั้ง')}
 }
 const offers=await all('SELECT token,kind,want,lv,o.uid=? AS mine,expires FROM offers o JOIN players p ON o.uid=p.uid AND p.version=o.version WHERE expires>? ORDER BY mine DESC,expires DESC LIMIT 50',uid,now)
 return json({...me,offers:offers.map(o=>({...o,kind:JSON.parse(o.kind),want:JSON.parse(o.want)}))})
 }
 if(op==='town'){
 let pet
 if(v.pose!==undefined&&!validPose(v.pose))return bad()
 try{pet=decode(v.card);if(pet.length!==5)return bad()}catch{return bad()}
 const now=Date.now()
 await q("DELETE FROM town WHERE seen<=?",now-65000).run()
 await q('INSERT OR REPLACE INTO town(uid,pet,seen,pose) VALUES(?,?,?,?)',uid,encode(pet),now,v.pose?JSON.stringify(v.pose):null).run()
 const visitors=await all('SELECT code,pet,pose FROM requests a JOIN requests b ON b.src=a.dst AND b.dst=a.src JOIN town t ON t.uid=a.dst JOIN players p ON p.uid=t.uid WHERE a.src=? AND t.seen>? ORDER BY code LIMIT 48',uid,now-65000)
 for(const f of visitors){if(f.pose)f.pose=JSON.parse(f.pose);else delete f.pose}
 return json({code:me.code,visitors})
 }
 if(op==='leaveTown'||op==='hide'){
 await q('DELETE FROM town WHERE uid=?',uid).run()
 if(op==='leaveTown')return json(me)
 }
 let result=''
 if(op==='hide'){await q('UPDATE players SET card=NULL,room=NULL WHERE uid=?',uid).run();result='หยุดแชร์แล้ว'}else if(op==='profile'){
 let c;try{c=encode(decode(v.card))}catch{return bad()}
 if(!Number.isInteger(v.room)||v.room<0||v.room>7)return bad()
 await q('UPDATE players SET card=?,room=? WHERE uid=?',c,v.room,uid).run()
 }else if(op==='backup'){
 if(v.save?.ver!==1||!Array.isArray(v.save.pets)||!Number.isInteger(v.version))return bad()
 const last=JSON.parse((await q('SELECT data FROM players WHERE uid=?',uid).first()).data)
 if(last?.tradeStamp&&last.tradeStamp!==v.save.tradeStamp)return bad('มีการแลกแล้ว โหลดเซฟคลาวด์ก่อน')
 const u=await q('UPDATE players SET data=?,version=version+1 WHERE uid=? AND version=?',JSON.stringify(v.save),uid,v.version).run()
 if(!u.meta.changes)return bad('เซฟคลาวด์เปลี่ยนแล้ว เปิดเมนูใหม่เพื่อตรวจสอบ')
 me.version++;result='สำรองข้อมูลแล้ว'
 }else if(op==='load'){
 const row=await q('SELECT data,version FROM players WHERE uid=?',uid).first();return json({code:me.code,version:row.version,save:JSON.parse(row.data)})
 }else if(['invite','remove','heart','gift'].includes(op)){
 if(typeof code!=='string'||!/^[a-f0-9]{12}$/.test(code)||me.code===code)return bad('ตรวจรหัสเพื่อน')
 let other=(await q('SELECT uid FROM players WHERE code=?',code).first())?.uid
 if(!other)return bad('ไม่พบบัญชีนี้')
 if(op==='invite'){
 if((await q('SELECT count(*) n FROM requests WHERE src=?',uid).first()).n>=48)return bad('รายชื่อเต็มแล้ว')
 await q('INSERT OR IGNORE INTO requests VALUES(?,?)',uid,other).run();result='บันทึกคำขอแล้ว'
 }else if(op==='remove'){
 await q('DELETE FROM requests WHERE (src=? AND dst=?) OR (src=? AND dst=?)',uid,other,other,uid).run()
 }else{
 const u=await q("INSERT OR IGNORE INTO notes SELECT ?,?,?,date('now','+7 hours') WHERE EXISTS(SELECT 1 FROM requests WHERE src=? AND dst=?) AND EXISTS(SELECT 1 FROM requests WHERE src=? AND dst=?)",uid,other,op,uid,other,other,uid).run()
 result=u.meta.changes?'ส่งแล้ว':'ส่งได้วันละครั้งต่อเพื่อน'
 }
 }
 const friends=await all('SELECT code, case when a.src is not null and b.src is not null then card end card,case when a.src is not null and b.src is not null then room end room,a.src is not null outgoing,b.src is not null incoming FROM players p LEFT JOIN requests a ON a.dst=p.uid AND a.src=? LEFT JOIN requests b ON b.src=p.uid AND b.dst=? WHERE a.src IS NOT NULL OR b.src IS NOT NULL LIMIT 96',uid,uid)
 const inbox=await all('SELECT code,kind,sent FROM notes JOIN players ON uid=src WHERE dst=? ORDER BY notes.rowid DESC LIMIT 30',uid)
 const sharing=!!(await q('SELECT card FROM players WHERE uid=?',uid).first()).card
 return json({...me,sharing,joined:true,friends,inbox,result})
}
export default {async fetch(r,env){
 if(new URL(r.url).pathname==='/api/club')return api(r,env.DB,r.headers.get('oai-authenticated-user-id'))
 if(new URL(r.url).pathname==='/')return new Response(HOME,{headers:{'Content-Type':'text/html;charset=utf-8'}})
 return env.ASSETS?env.ASSETS.fetch(r):new Response('Missing',{status:404})
}}
