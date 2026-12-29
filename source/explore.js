export const landmarks=[[-5,0],[5,0],[0,5]]
export const stops=['สวนซากุระ','ซุ้มสายรุ้ง','ท่าเรือ']
export const greetings=['','👋','❤️','⭐']
export function validPose(p){
 return Array.isArray(p)&&p.length===3&&p.slice(0,2).every(v=>Number.isFinite(v)&&Math.abs(v)<=6)&&Number.isInteger(p[2])&&p[2]>=0&&p[2]<4
}
export function near(x,z){
 if(Math.hypot(x+5,z+5)<1.1)return 3
 return landmarks.findIndex(([a,b])=>Math.hypot(x-a,z-b)<1.05)
}
const blocks=new Set(['-2,-1','-2,-2','0,-2','2,-1','2,-2','-1,-1','1,-1','-2,2','2,2','-5,-1','-4,-1','-6,-1','4,-1','6,-1','1,1','-5,-6','0,-3','2,-3','-2,-3'])
export function clear(x,z){
 return Math.abs(x)<=6&&Math.abs(z)<=6&&!blocks.has(Math.round(x)+','+Math.round(z))&&!(z>3.5&&Math.abs(x)>.5&&Math.abs(x)<2.5)
}
export function routeTo(x,z,X,Z){
 X=Math.round(X);Z=Math.round(Z)
 if(!clear(X,Z))return []
 const q=[[Math.round(x),Math.round(z),[]]],seen=new Set()
 for(const [a,b,path] of q){
 if(a===X&&b===Z)return path.length?path:[[X,Z]]
 for(const [u,v] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]]){
 const k=u+','+v
 if(!clear(u,v)||seen.has(k))continue
 seen.add(k);q.push([u,v,[...path,[u,v]]])
 }
 }
 return []
}
export function travelState(){
 let x=0,z=0,vx=0,vz=0,path=[],face=0
 return {
 pose:()=>[x,z],
 guide(a,b){vx=vz=0;path=routeTo(x,z,a,b);return !!path.length},
 stick(a,b){vx=a;vz=b;path=[]},
 step(dt){
 let a=vx,b=vz
 if(path.length){a=path[0][0]-x;b=path[0][1]-z}
 const len=Math.hypot(a,b),dist=Math.min(dt*2.6,path.length?len:1)
 if(len>.001){
 const dx=dist*a/len,dz=dist*b/len
 if(clear(x+dx,z))x+=dx
 if(clear(x,z+dz))z+=dz
 face=Math.atan2(a,b)
 }
 if(path.length&&len<=dist+.001)path.shift()
 return {x,z,face,moving:len>.001}
 }
 }
}
