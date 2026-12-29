// Short synthesized effects, with a shared volume envelope and no network requests.
let context
export function effect(type,cat=false,level=1){
 try{
 const ctx=context??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 function sweep(from,to,time,len,vol=.06,shape='sine'){
 const o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+time
 o.type=shape;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len)
 a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(vol*level,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+len+.01)
 }
 switch(type){
 case 'sleep':sweep(155,65,0,.8,.066,'triangle');break
 case 'pet':case 'hello':case 'name':
 if(cat){sweep(470,854,0,.18,.055,'triangle');sweep(825,456,.135,.36,.051,'triangle')}
 else for(let t of [0,.19]){sweep(520,135,t,.164,.075,'triangle');sweep(744,275,t,.122,.043)}
 break
 case 'ball':for(let j=0;j<3;j++)sweep(295,70,j*.29,.14,.105/(1+j));break
 case 'wash':for(let j=0;j<10;j++){let f=300+Math.random()*620;sweep(f,2.25*f,j*.065,.117,.044)}break
 case 'food':for(let t of [0,.15,.27])sweep(228,75,t,.103,.054,'square');break
 case 'knock':sweep(232,80,0,.136,.1);sweep(295,128,.22,.14,.095);break
 case 'buy':case 'prize':case 'unbox':for(let j=0;j<9;j++)sweep(650+Math.random()*940,2140,j*.035,.28,.026);break
 default:sweep(type,type*1.42,0,.12,.046)
 }
 }catch{}
}
let sample
export function hush(){sample?.pause()}
export function voice(cat,baby,trait,level,pitch=1){
 hush()
 if(!level)return
 const name=cat?'cat.wav':'dog.wav'
 const sound=sample=new Audio(window.MOCHI?.[name]||name)
 sound.preservesPitch=false
 sound.volume=Math.min(1,Math.max(0,level*.85))
 sound.playbackRate=pitch*(baby?1.14:.94)*({'ซุกซน':1.09,'ร่าเริง':1.05,'ขี้เซา':.91,'ขี้อ้อน':1.01,'ช่างสงสัย':.98}[trait]||1)
 if(cat)sound.currentTime=.21
 sound.play().catch(()=>{if(sound===sample)effect('pet',cat,level)})
}
