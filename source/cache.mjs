import fs from 'node:fs'
const files=fs.readdirSync('client').filter(f=>f!=='sw.js')
fs.writeFileSync('client/sw.js',`
const key='mochipaws-'+self.registration.scope+'-',version=key+'${Date.now()}'
const files=${JSON.stringify(['./',...files])}.map(f=>new URL(f,self.registration.scope).href)
self.onmessage=e=>{if(e.data==='activate')e.waitUntil(self.skipWaiting())}
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(u=>new Request(u,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(key)&&k!==version).map(k=>caches.delete(k)))))
self.onfetch=e=>{if(e.request.method==='GET'&&files.includes(e.request.url))e.respondWith(caches.open(version).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}
`)
