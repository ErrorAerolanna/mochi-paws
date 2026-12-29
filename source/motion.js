const {sin,cos,PI}=Math
export function animate(r,group,t,emote,age,trait,spin,quiet,free,goal){
 const {legs,neck,rump,ears,spine,eyes,c}=r
 const phase=+c.id.slice(1)*.84+(c.g?.n%101||0)*.04,sec=t*.001*(c.g?.pace||1),tempo=trait==='ซุกซน'?1.24:trait==='ขี้เซา'?.75:1
 const cycle=sec*tempo+phase,auto=free&&!quiet&&age>3&&!goal
 let mode=emote,local=age
 if(auto){
 let seq=[trait==='ขี้เซา'?'yawn':trait==='ขี้อ้อน'?'love':trait==='ช่างสงสัย'?'look':'walk',c.cat?'scratch':'paw','walk',c.cat?'look':'love','yawn','roll']
 if(c.g)seq[4]=c.g.habit
 mode=seq[Math.floor(cycle/5)%seq.length];local=cycle%5
 }
 let nap=emote==='sleep'&&age<10
 if(nap)mode='sleep'
 if(goal&&!nap){mode='follow';local=0}
 const weight=quiet?0:Math.max(0,Math.min(1,local*5,(auto?3.75-local:2.35-local)*2))
 const step=mode==='ball'||mode==='walk'||mode==='follow',run=mode!=='walk'
 let gait=sec*tempo*(run?13:8)+phase,lean=0
 const u=local*PI,dir=sin(u*.57),sway=mode==='walk'?dir*.65:mode==='ball'?sin(u)*.91:0
 let target=goal&&!nap&&!quiet?goal.x:sway*weight
 const prev=group.position.x
 group.position.x+=(target-prev)*.23
 const walking=step&&!nap&&!quiet?Math.min(1,Math.abs(group.position.x-prev)*22):0
 let bounce=walking*Math.abs(sin(gait))*.073
 for(let {hip,foot,phase:offset,height,front,left} of legs){
 let stride=gait+offset
 let bend=sin(stride)*walking*.49
 if(mode==='paw'&&front&&left)bend-=weight*(.92+.22*sin(u*4))
 if(mode==='scratch'&&!front&&!left)bend-=weight*(1+.26*sin(u*7))
 hip.rotation.x=bend;foot.rotation.x=-bend*.8
 hip.position.y=height+Math.max(0,cos(stride))*walking*.092
 }
 if(mode==='look'||mode==='pet'||mode==='love')lean=.225*weight*sin(u*1.33)
 for(const [a,h,y] of r.mouth){let open=mode==="yawn"?weight:0;a.scale.y=h*(1+(a.name.startsWith("Muzzle")?.22:1.3)*open);a.position.y=y-.069*open}
 neck.rotation.z=lean+(mode==="scratch"?-.27*weight:0)
 neck.rotation.y=goal?goal.x*.36:mode==='look'?weight*.42*sin(u):0
 neck.rotation.x=mode==='food'?weight*(.26+.24*sin(u*4)):mode==='yawn'?-.29*weight:mode==='scratch'?weight*.14*sin(u*7):nap?.24:0
 rump.rotation.y=quiet?0:sin(gait*(c.cat?.36:.67))*(mode==='love'?.32:.085)
 ears.forEach((e,i)=>e.rotation.z=quiet?0:(i?1:-1)*(.19*Math.pow(Math.max(0,cos(sec*2+phase+i)),15)+walking*.108*sin(gait)))
 group.rotation.y=spin+(mode==='wash'?sin(u*7)*weight*.38:0)+(group.position.x-prev)*3
 const roll=mode==='roll'&&!quiet?Math.min(1,local/2.3)*PI*2:0
 let radius=r.adult?1.35:.93
 spine.position.set(radius*sin(roll),radius*(1-cos(roll)),0);spine.rotation.z=roll
 group.position.z=mode==='love'?weight*.33:0
 group.position.y=bounce+(mode==='yay'?weight*Math.abs(sin(u*2))*.37:0)
 group.scale.y=nap?.72:1+(quiet?0:sin(sec*3)*.012)-(mode==='food'?.086*weight*Math.abs(sin(u*3)):0)
 group.scale.x=group.scale.z=1+(mode==='love'?weight*.066:0)
 for(let [a,h] of eyes)a.scale.y=h*(nap||mode==='pet'&&weight>.35||mode==='yawn'&&weight>.4||!quiet&&t%4360<110?.08:1)
}
