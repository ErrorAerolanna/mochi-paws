import fs from 'node:fs'
const dir='client/',files={},out=process.argv[2]||'MochiPaws.html'
let html=fs.readFileSync(dir+'index.html','utf8').replace(/<link rel="manifest".*?<meta name="theme-color"/, '<meta name="theme-color"')
for(const name of fs.readdirSync(dir)){
 let type={wav:'audio/wav',png:'image/png',glb:'model/gltf-binary',webp:'image/webp',woff2:'font/woff2'}[name.split('.').pop()]
 if(!type)continue
 let data='data:'+type+';base64,'+fs.readFileSync(dir+name).toString('base64')
 if(!name.endsWith('.woff2'))files[name]=data
 html=html.replaceAll('url('+name+')','url('+data+')')
}
html=html.replace('src="icon192.png"',()=> 'src="'+files['icon192.png']+'"')
let code=fs.readFileSync(dir+'app.js','utf8').replaceAll('</script','<\\/script')
html=html.replace('<script src="app.js"></script>',()=>'<script>window.MOCHI='+JSON.stringify(files)+'</script><script>'+code+'</script>')
fs.writeFileSync(out,html+'<!--'+fs.readFileSync(dir+'LICENSE.txt','utf8').replaceAll('--','- -')+'-->')
