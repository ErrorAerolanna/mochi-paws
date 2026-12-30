import {validHome} from "./identity.js"
export function encode(v){
 return 'MP7-'+btoa(Array.from(new TextEncoder().encode(JSON.stringify(v)),x=>String.fromCharCode(x)).join(''))
}
export function decode(code){
 if(typeof code!=='string'||code.length>750||!code.startsWith('MP7-'))throw Error()
 const v=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.slice(4)),c=>c.charCodeAt(0))))
 if(!Array.isArray(v)||![5,7].includes(v.length)||typeof v[0]!=='string'||!v[0].trim()||v[0].length>40||![48,2,3,5].every((m,i)=>Number.isInteger(v[i+1])&&v[i+1]>=0&&v[i+1]<m))throw Error()
 if(v.length===7&&(!Number.isInteger(v[5])||v[5]<0||v[5]>=2**32+4410*65536&&(v[5]<5000000000||v[5]>=5000262144)||!validHome(v[6])||Object.keys(v[6]).some(k=>!['theme','slots'].includes(k))))throw Error()
 return v
}
