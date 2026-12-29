import * as T from 'three'
export function orb(parent,x,y,z,w,h,d,color,tilt=0,name='Detail'){
 const a=new T.Mesh(new T.SphereGeometry(1,10,7),new T.MeshStandardMaterial({color,roughness:.64}))
 a.name=name;a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.z=tilt;parent.add(a);return a
}
function bone(parent,name,x=0,y=0,z=0){let b=new T.Bone();b.name=name;b.position.set(x,y,z);parent.add(b);return b}
export function build(root,c,adult){
 const has=t=>c.flags.includes(t),cream='#fff0d4',coat=c.coat,ink=c.mark
 const original=root.children.slice(),head=original.find(a=>a.name.startsWith('Head')),tail=original.find(a=>a.name.startsWith('Tail'))
 const H=adult?1.14:.592,dy=H*(c.leg-1)*.66
 const spine=bone(root,'Spine'),neck=bone(spine,'Neck',0,head.position.y-.36,head.position.z-.11)
 const rump=bone(spine,'TailBase',0,tail.position.y,tail.position.z)
 const legs=[],ears=[],eyes=[];const white=has('black')?coat:cream
 root.traverse(a=>{
 if(!a.material)return
 let m=a.material
 if(m.name===c.base)m.color.set(coat)
 if(m.name==='Milk'&&has('black'))m.color.set(coat)
 if(m.name==='Points')m.color.set(ink)
 if(m.name==='Gem'||m.name==='Iris'){a.material=m.clone();a.material.color.set(has('odd')&&a.position.x>0?'#eeac32':c.iris)}
 if(/^Eye|^Pupil|^Spark|^Amber/.test(a.name))eyes.push([a,a.scale.y])
 })
 for(const a of head.children.slice()){
 if(a.name.startsWith('Mask')&&!has('mask'))a.removeFromParent()
 if(a.name.startsWith('Ear')){
 a.scale.y*=c.ear;a.scale.x*=c.wide
 if(has('fold')){a.rotation.z+=Math.sign(a.position.x)*.8;a.position.y-=.18}
 if(c.ear<.85&&c.base!=='Golden')a.position.y-=.065
 if(has('round'))a.rotation.z*=.35
 if(has('curl'))a.rotation.x=-.64
 }
 }
 head.scale.x*=c.width
 if(has('heart'))head.scale.y*=1.065
 if(has('cheeks')||has('muzzle'))head.scale.z*=.89
 for(let i of [-1,1]){
 const e=bone(head,i<0?'EarL':'EarR',i*.69,c.base==='Golden'?.47:.52,0);ears.push(e)
 for(let a of head.children.slice())if(!a.isBone&&a.name.startsWith('Ear')&&Math.sign(a.position.x)===i){a.position.sub(e.position);e.add(a)}
 if(has('lynx'))orb(e,i*.18,.635,0,.087,.28,.076,ink,-i*.24)
 if(has('curl'))orb(e,i*.09,.48,-.17,.18,.12,.166,coat)
 if(has('cheeks'))orb(head,i*.68,-.235,.409,.32,.21,.18,white)
 if(has('tan'))orb(head,i*.422,.339,.68,.161,.095,.086,c.name==='Dachshund'?'#eb9247':ink,i*.1)
 if(has('brows'))orb(head,i*.424,.335,.697,.252,.099,.08,cream,i*.24)
 if(has('maskdog'))orb(head,i*.426,.135,.595,.325,.369,.174,ink,-i*.3)
 if(has('tabby'))for(let j=0;j<2;j++)orb(head,i*(.821+j*.031),.22-j*.145,.473,.159,.036,.052,ink,i*.33)
 if(has('spots'))for(let [x,y,z,r] of [[.69,.37,.43,.133],[.285,.53,.59,.08],[.824,-.164,.45,.073]])orb(head,i*x,y*i*.06+y,z,r,r*.88,.089,ink)
 if(has('wavy'))for(let j=0;j<4;j++)orb(head,i*1.04,.37-.21*j,.23,.23,.183,.144,ink)
 if(has('beard'))for(let j=0;j<3;j++)orb(head,i*(.21+.14*j),-.37+.04*j,.669,.213,.272-.026*j,.166,has('tan')?ink:cream,i*.4)
 }
 if(has('blaze'))orb(head,0,.21,.699,.139,.483,.16,cream)
 if(has('muzzle'))orb(head,0,-.246,.739,.486,.315,.165,ink)
 if(has('tabby')||has('wrinkle'))for(let j=-1;j<=1;j++)orb(head,.165*j,.537-.025*Math.abs(j),.625,.047,.167,.055,ink,-j*.22)
 if(has('calico')){orb(head,.46,.437,.444,.293,.244,.178,'#ea8635');orb(head,-.47,.32,.505,.251,.204,.168,ink)}
 if(has('tuft')||has('top'))for(let j=-1;j<=1;j++)orb(head,j*.13,.785,.16,.137,.221,.166,has('top')?cream:coat,-j*.41)
 if(has('mane')||has('curls'))for(let j=0;j<16;j++){
 let t=j*Math.PI/8
 if(has('mane')&&Math.sin(t)>.28&&!has('curls'))continue
 orb(head,.946*Math.cos(t),.754*Math.sin(t),.037,.23,.224,.331,Math.sin(t)<-.17?cream:coat)
 }
 if(has('curls'))for(let j=-3;j<=3;j++)orb(head,j*.196,.777-.021*j*j,.31,.161,.17,.216,coat)
 const q=adult?1:.77
 for(let a of original){
 if(a===head){a.position.y+=dy;a.position.z+=.23*(c.length-1);a.position.sub(neck.position);neck.add(a);continue}
 if(a===tail){a.scale.multiplyScalar(c.tail);a.position.z-=q*(c.length-1);a.position.y+=dy;a.position.sub(rump.position);rump.add(a);continue}
 if(/^(Paw|Boot|Toe)/.test(a.name))continue
 if(a.name.startsWith('Torso')){a.scale.z*=c.length;a.position.y+=dy}
 if(/^(Chest|Bib)/.test(a.name)){a.position.y+=dy;a.position.z+=q*(c.length-1)*.49}
 spine.add(a)
 }
 if(has('bob')){tail.clear();orb(tail,0,.23,-.42,.24,.24,.27,ink)}
 if(has('pom'))orb(tail,1.34,.86,-.27,.26,.26,.26,coat)
 if(has('plume'))for(let j=0;j<5;j++)orb(tail,1.21,.35+j*.19,-.42,.24,.29,.211,ink)
 let torso=original.find(a=>a.name==='Torso')
 if(has('saddle'))orb(torso,0,.245,0,.71,.45,.91,'#302632')
 if(has('ridge'))orb(torso,0,.572,0,.108,.094,.591,ink)
 if(has('spots')||has('calico'))for(let i of [-1,1])for(let j=0;j<6;j++){
 let z=-.67+.246*j,y=.19*Math.cos(3*j)
 orb(torso,i*.68*Math.sqrt(1-z*z-y*y*2.4),y,z,.083,.109,.095,has('calico')&&j%2?'#db8230':ink)
 }
 if(has('chest'))orb(spine,0,H+dy,.54*q,.396*q,.54*q,.287*q,cream)
 for(const a of original.filter(a=>a.name.startsWith('Boot'))){
 const front=a.position.z>0,left=a.position.x<0,sg=front?1:-1
 const label=(front?'Fore':'Hind')+(left?'L':'R'),height=a.position.y*1.7*c.leg
 let hip=bone(spine,label,a.position.x,height,a.position.z+sg*(c.length-1)*.65*q)
 let foot=bone(hip,label+'Paw',0,-height*.73,0)
 for(let v of original.filter(v=>v.parent===root&&/^(Paw|Toe)/.test(v.name)&&(v.position.x<0)===left&&(v.position.z>0)===front)){
 v.position.x-=a.position.x;v.position.y-=height*.27;v.position.z-=a.position.z;foot.add(v)
 }
 a.position.set(0,-height*.41,0);a.scale.y*=c.leg;hip.add(a)
 legs.push({hip,foot,phase:front===left?0:Math.PI,front,left,height})
 }
 const mouth=head.children.filter(a=>/^(Smile|Tongue|Muzzle)/.test(a.name)).map(a=>[a,a.scale.y,a.position.y])
 return {mouth,root,spine,neck,rump,legs,ears,eyes,head,tail,c,adult,dy}
}
