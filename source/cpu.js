import {Matrix4,Matrix3} from 'three'
// Triangle renderer for devices without WebGL2. Interpolate per-vertex light with depth testing.
export function software(canvas){
 const ctx=canvas.getContext('2d');if(!ctx)return null
 let image,depth,W,H,buf=new Float32Array(4*10000)
 const pv=new Matrix4(),matrix=new Matrix4(),normal=new Matrix3()
 return {cpu:true,setSize(w,h){
 let f=Math.min(720/w,1)
 W=canvas.width=Math.floor(w*f);H=canvas.height=Math.floor(h*f)
 image=ctx.createImageData(W,H);depth=new Float32Array(W*H)
 },render(scene,cam){
 if(!W)return
 image.data.fill(0);depth.fill(2);let out=image.data
 scene.updateMatrixWorld();cam.updateMatrixWorld()
 pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 scene.traverseVisible(a=>{
 if(!a.isMesh)return
 const {position,normal:n}=a.geometry.attributes,I=a.geometry.index?.array
 if(!n||!I)return
 let m=matrix.multiplyMatrices(pv,a.matrixWorld).elements,u=normal.getNormalMatrix(a.matrixWorld).elements
 let C=a.material.color,red=255*Math.sqrt(C.r),green=252*Math.sqrt(C.g),blue=245*Math.sqrt(C.b)
 for(let j=0;j<position.count;j++){
 let x=position.getX(j),y=position.getY(j),z=position.getZ(j),k=j*4
 buf[k]=(1+m[0]*x+m[4]*y+m[8]*z+m[12])*W*.5
 buf[k+1]=(1-m[1]*x-m[5]*y-m[9]*z-m[13])*H*.5
 buf[k+2]=m[2]*x+m[6]*y+m[10]*z+m[14]
 x=n.getX(j);y=n.getY(j);z=n.getZ(j)
 let X=u[0]*x+u[3]*y+u[6]*z,Y=u[1]*x+u[4]*y+u[7]*z,Z=u[2]*x+u[5]*y+u[8]*z
 let d=1/Math.sqrt(X*X+Y*Y+Z*Z+.000001)
 buf[k+3]=.76+.33*Math.max(0,(-X*.46+Y*.64+Z*.62)*d)+.23*Math.max(0,(X*.71+Y*.52-Z*.55)*d)
 }
 for(let j=0;j<I.length;j+=3){
 let a=I[j]*4,b=I[j+1]*4,c=I[j+2]*4,x=buf[a],y=buf[a+1],x1=buf[b],y1=buf[b+1],x2=buf[c],y2=buf[c+1],dx=x1-x,dy=y1-y,ex=x2-x,ey=y2-y,D=dx*ey-dy*ex
 if(D>=-.001)continue
 let l=Math.max(0,Math.ceil(Math.min(x,x1,x2))),r=Math.min(W-1,Math.floor(Math.max(x,x1,x2))),bot=Math.min(H-1,Math.floor(Math.max(y,y1,y2)))
 for(let v=Math.max(0,Math.ceil(Math.min(y,y1,y2)));v<=bot;v++)for(let t=l;t<=r;t++){
 let B=((t-x)*ey-(v-y)*ex)/D,F=((v-y)*dx-(t-x)*dy)/D,A=1-B-F
 if(B<0||F<0||A<0)continue
 let index=v*W+t,z=A*buf[a+2]+B*buf[b+2]+F*buf[c+2]
 if(z>=depth[index])continue
 depth[index]=z;let light=A*buf[a+3]+B*buf[b+3]+F*buf[c+3],i=index*4
 out[i]=red*light;out[i+1]=green*light;out[i+2]=blue*light;out[i+3]=255
 }
 }
 })
 ctx.putImageData(image,0,0)
 }}
}
