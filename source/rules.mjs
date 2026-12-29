import {catalog,isDog} from './catalog.mjs'
export const breeds=catalog.map(c=>c.name),thai=catalog.map(c=>c.thai)
export const day=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
/** @param {{xp:number}} p */
export const level=p=>Math.min(20,1+Math.floor(p.xp/40))
/** @param {number} team @param {number[]} owned @param {number} miss */
export function pool(team,owned,miss){
 const options=catalog.map((_,i)=>i).filter(i=>team===2||isDog(i)===(team===0)),fresh=options.filter(i=>!owned.includes(i))
 return miss>=9&&fresh.length?fresh:options
}
/** @param {number[]} list */
export function draw(list,random=Math.random){
 const dog=list.filter(isDog),cat=list.filter(i=>!isDog(i))
 let pick=dog.length&&cat.length?(random()<.5?dog:cat):list
 return pick[Math.floor(random()*pick.length)]
}
/** @param {{daily:{date:string,care:number[],paid:number,c?:boolean,m?:boolean,t?:boolean,play?:boolean},coins:number,tickets:number}} s */
export function daily(s){
 if(s.daily.date!==day())s.daily={date:day(),care:[],paid:0}
 let d=s.daily
 if(!d.c&&d.care.length>=2){d.c=true;s.coins+=30}
 if(!d.m&&d.play){d.m=true;s.coins+=20}
 if(!d.t&&d.c&&d.m){d.t=true;s.tickets++}
}
