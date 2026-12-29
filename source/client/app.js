(()=>{var C0;function Wh(i,e=!1,t=1){try{let s=function(r,o,a,l,c=.06,h="sine"){let u=n.createOscillator(),f=n.createGain(),d=n.currentTime+a;u.type=h,u.frequency.setValueAtTime(r,d),u.frequency.exponentialRampToValueAtTime(o,d+l),f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(c*t,d+.012),f.gain.exponentialRampToValueAtTime(1e-4,d+l),u.connect(f).connect(n.destination),u.start(d),u.stop(d+l+.01)},n=C0??=new AudioContext;switch(n.state==="suspended"&&n.resume(),i){case"sleep":s(155,65,0,.8,.066,"triangle");break;case"pet":case"hello":case"name":if(e)s(470,854,0,.18,.055,"triangle"),s(825,456,.135,.36,.051,"triangle");else for(let r of[0,.19])s(520,135,r,.164,.075,"triangle"),s(744,275,r,.122,.043);break;case"ball":for(let r=0;r<3;r++)s(295,70,r*.29,.14,.105/(1+r));break;case"wash":for(let r=0;r<10;r++){let o=300+Math.random()*620;s(o,2.25*o,r*.065,.117,.044)}break;case"food":for(let r of[0,.15,.27])s(228,75,r,.103,.054,"square");break;case"knock":s(232,80,0,.136,.1),s(295,128,.22,.14,.095);break;case"buy":case"prize":case"unbox":for(let r=0;r<9;r++)s(650+Math.random()*940,2140,r*.035,.28,.026);break;default:s(i,i*1.42,0,.12,.046)}}catch{}}var Gh;function cl(){Gh?.pause()}function Jd(i,e,t,n,s=1){if(cl(),!n)return;let r=i?"cat.wav":"dog.wav",o=Gh=new Audio(window.MOCHI?.[r]||r);o.preservesPitch=!1,o.volume=Math.min(1,Math.max(0,n*.85)),o.playbackRate=s*(e?1.14:.94)*({\u0E0B\u0E38\u0E01\u0E0B\u0E19:1.09,\u0E23\u0E48\u0E32\u0E40\u0E23\u0E34\u0E07:1.05,\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32:.91,\u0E02\u0E35\u0E49\u0E2D\u0E49\u0E2D\u0E19:1.01,\u0E0A\u0E48\u0E32\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22:.98}[t]||1),i&&(o.currentTime=.21),o.play().catch(()=>{o===Gh&&Wh("pet",i,n)})}var xn=`D01 Shiba \u0E0A\u0E34\u0E1A\u0E30\u0E2D\u0E34\u0E19\u0E38 Shiba ed883e b64a20 744127 1 1 1 1 1 1 plain
D02 Corgi \u0E04\u0E2D\u0E23\u0E4C\u0E01\u0E35\u0E49 Corgi d47734 9d4017 6e3522 1 1 1 1 1 1 plain
D04 Golden \u0E42\u0E01\u0E25\u0E40\u0E14\u0E49\u0E19 Golden f3b651 d78a30 753e24 1 1 1 1 1 1 plain
C01 Siamese \u0E27\u0E34\u0E40\u0E0A\u0E35\u0E22\u0E23\u0E21\u0E32\u0E28 Siamese f8ddad 553636 41bafa 1 1 1 1 1 1 mask
C02 Persian \u0E40\u0E1B\u0E2D\u0E23\u0E4C\u0E40\u0E0B\u0E35\u0E22 Persian bec5da 74778b 40b794 1 1 1 1 1 1 fluffy
D03 Pom \u0E1B\u0E2D\u0E21\u0E40\u0E21\u0E2D\u0E40\u0E23\u0E40\u0E19\u0E35\u0E22\u0E19 Shiba ffad4a fff4d8 542e21 1.03 .74 .88 .85 .88 1.18 mane+tuft
D05 Dachshund \u0E14\u0E31\u0E0A\u0E0A\u0E38\u0E19\u0E14\u0E4C Golden 824027 461f19 713128 .88 1.19 .94 .7 1.43 .68 tan
D06 Samoyed \u0E0B\u0E32\u0E21\u0E2D\u0E22\u0E14\u0E4C Shiba fffff8 ece4d6 574332 1.02 .88 .93 1.06 1.02 1.19 mane
D07 Beagle \u0E1A\u0E35\u0E40\u0E01\u0E34\u0E25 Golden c6682c 643320 874425 .97 1.06 1.12 .96 1.12 .87 blaze+saddle
D08 Pug \u0E1B\u0E31\u0E4A\u0E01 Shiba e3ba85 38232a 7c4122 1.08 .61 1.1 .86 .92 .83 muzzle+fold+wrinkle
D09 Chihuahua \u0E0A\u0E34\u0E27\u0E32\u0E27\u0E32 Corgi f0b86e b07c45 653320 .89 1.17 1.12 1.12 .94 1.12 tan
D10 Husky \u0E44\u0E0B\u0E1A\u0E35\u0E40\u0E23\u0E35\u0E22\u0E19\u0E2E\u0E31\u0E2A\u0E01\u0E35 Shiba 596684 29334e 39bffa 1 .97 .92 1.08 1.1 1.03 blaze+maskdog
D11 ToyPoodle \u0E17\u0E2D\u0E22\u0E1E\u0E38\u0E14\u0E40\u0E14\u0E34\u0E25 Golden d77939 ae5327 703b21 .92 .92 1.17 1.11 .92 .84 curls+pom
D12 ShihTzu \u0E0A\u0E34\u0E2A\u0E38 Golden f5e5c9 94512e 523320 1.03 .95 .99 .8 .97 1.04 beard+blaze+top
D13 Border \u0E1A\u0E2D\u0E23\u0E4C\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E04\u0E2D\u0E25\u0E25\u0E35\u0E48 Shiba 302c36 191c26 9a5731 .94 .87 .99 1.12 1.13 1.09 blaze+fold+mane
D14 Frenchie \u0E40\u0E1F\u0E23\u0E19\u0E0A\u0E4C\u0E1A\u0E39\u0E25\u0E14\u0E47\u0E2D\u0E01 Corgi c29e87 422e30 693128 1.08 .94 1.18 1.08 .95 .79 round+muzzle
D15 Maltese \u0E21\u0E2D\u0E25\u0E17\u0E35\u0E2A Golden fffdf9 eedccc 693728 .96 .9 1.03 .88 .94 1.05 beard+top
D16 Ridgeback \u0E44\u0E17\u0E22\u0E2B\u0E25\u0E31\u0E07\u0E2D\u0E32\u0E19 Shiba b97c55 553e3b 81472a .91 1.13 .89 1.14 1.15 .75 muzzle+ridge
D17 Bangkaew \u0E1A\u0E32\u0E07\u0E41\u0E01\u0E49\u0E27 Shiba f2ece2 ac6035 623721 1.02 .9 .85 1.04 1.07 1.15 maskdog+mane
D18 Bichon \u0E1A\u0E34\u0E0A\u0E2D\u0E07\u0E1F\u0E23\u0E34\u0E40\u0E0B\u0E48 Golden fffbf3 f8e5d8 713827 1.01 .68 1.04 .93 .91 .94 curls+mane
D19 Akita \u0E2D\u0E32\u0E04\u0E34\u0E15\u0E30 Shiba e69b50 b9653b 654325 1.07 .82 1.09 1.08 1.12 1.12 tan+chest
D20 Dalmatian \u0E14\u0E31\u0E25\u0E40\u0E21\u0E40\u0E0A\u0E35\u0E22\u0E19 Golden fffcf8 29242d 754426 .95 .85 .86 1.15 1.17 .65 spots
D21 Labrador \u0E25\u0E32\u0E1A\u0E23\u0E32\u0E14\u0E2D\u0E23\u0E4C Golden 743f30 492b29 b27339 1.04 .79 1.14 1.06 1.12 .92 chest
D22 Yorkie \u0E22\u0E2D\u0E23\u0E4C\u0E01\u0E40\u0E0A\u0E35\u0E22\u0E23\u0E4C\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E23\u0E35\u0E22 Shiba 596278 e2a153 552f23 .92 1.02 .79 .91 .93 .8 beard+tan+top
D23 Cavalier \u0E04\u0E32\u0E27\u0E32\u0E40\u0E25\u0E35\u0E22\u0E23\u0E4C\u0E04\u0E34\u0E07\u0E0A\u0E32\u0E23\u0E4C\u0E25\u0E2A\u0E4C Golden a64021 7b281a 633224 .98 1.25 1.18 .9 1.09 1.14 blaze+wavy
D24 Schnauzer \u0E0A\u0E40\u0E19\u0E32\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E08\u0E34\u0E4B\u0E27 Shiba 838790 373844 62351e .96 .88 1 1.05 1.04 .81 beard+fold+brows
C03 British \u0E1A\u0E23\u0E34\u0E15\u0E34\u0E0A\u0E0A\u0E2D\u0E23\u0E4C\u0E15\u0E41\u0E2E\u0E23\u0E4C Siamese 8996ae 667393 fba533 1.09 .72 .92 .91 1.02 1.02 cheeks
C04 MaineCoon \u0E40\u0E21\u0E19\u0E04\u0E39\u0E19 Persian 987562 453230 8fc448 1.01 1.34 1.06 1.16 1.2 1.14 lynx+tabby+beard
C05 Ragdoll \u0E41\u0E23\u0E47\u0E01\u0E14\u0E2D\u0E25\u0E25\u0E4C Persian f6eadd 87645c 4ab4ff 1.06 1.04 1.01 .98 1.13 1.13 maskdog+blaze
C06 Korat \u0E42\u0E04\u0E23\u0E32\u0E0A Siamese 798694 4a5665 72cc5b .94 1.02 .97 1.03 1.04 .95 heart
C07 Bengal \u0E40\u0E1A\u0E07\u0E01\u0E2D\u0E25 Siamese d08a42 64371c 97c857 .96 .93 .91 1.11 1.16 1.04 spots+tabby
C08 Sphynx \u0E2A\u0E1F\u0E34\u0E07\u0E0B\u0E4C Siamese e9ae9c b96e67 7bc874 .87 1.27 1.32 1.09 .98 .72 wrinkle
C09 American \u0E2D\u0E40\u0E21\u0E23\u0E34\u0E01\u0E31\u0E19\u0E0A\u0E2D\u0E23\u0E4C\u0E15\u0E41\u0E2E\u0E23\u0E4C Siamese c7c8ce 505462 80b844 1.04 .9 1.01 .99 1.03 1.09 tabby+cheeks
C10 Exotic \u0E40\u0E2D\u0E47\u0E01\u0E42\u0E0B\u0E15\u0E34\u0E01\u0E0A\u0E2D\u0E23\u0E4C\u0E15\u0E41\u0E2E\u0E23\u0E4C Siamese e5aa62 b27041 c17923 1.12 .63 .94 .84 .97 .98 blaze+cheeks
C11 Abyssinian \u0E2D\u0E30\u0E1A\u0E34\u0E2A\u0E0B\u0E34\u0E40\u0E19\u0E35\u0E22\u0E19 Siamese c47539 74341e e0b53d .89 1.06 1.11 1.13 1.09 .91 tabby
C12 Norwegian \u0E19\u0E2D\u0E23\u0E4C\u0E27\u0E35\u0E40\u0E08\u0E35\u0E22\u0E19\u0E1F\u0E2D\u0E40\u0E23\u0E2A\u0E15\u0E4C Persian 646475 383340 bcca4a .95 1.23 1.09 1.13 1.17 1.09 lynx+blaze
C13 KhaoManee \u0E02\u0E32\u0E27\u0E21\u0E13\u0E35 Siamese fffbf3 f2dfd4 32bddd .97 .94 1.01 1.07 1.01 .9 odd
C14 Burmese \u0E1E\u0E21\u0E48\u0E32 Siamese 7e4f3e 4b2c27 ffca44 1.03 .91 .96 1.02 .97 1.04 mask
C15 Devon \u0E40\u0E14\u0E27\u0E2D\u0E19\u0E40\u0E23\u0E47\u0E01\u0E0B\u0E4C Siamese d1aa91 8a6555 96d66a .92 .93 1.36 1.04 .94 .8 tuft+wrinkle
C16 Bobtail \u0E40\u0E08\u0E41\u0E1B\u0E19\u0E19\u0E35\u0E2A\u0E1A\u0E47\u0E2D\u0E1A\u0E40\u0E17\u0E25 Siamese fffaf0 2d2932 c49323 .96 1.03 .96 1.08 1.07 .7 calico+bob
C17 SiberianCat \u0E44\u0E0B\u0E1A\u0E35\u0E40\u0E23\u0E35\u0E22\u0E19 Persian b09277 614e43 89b751 1.05 1.12 .94 1.07 1.1 1.18 tabby+tuft
C18 RussianBlue \u0E23\u0E31\u0E2A\u0E40\u0E0B\u0E35\u0E22\u0E19\u0E1A\u0E25\u0E39 Siamese 738ba4 465777 43cc8a .9 1.08 .93 1.12 1.13 .96 heart+tuft
C19 Angora \u0E40\u0E15\u0E2D\u0E23\u0E4C\u0E01\u0E34\u0E0A\u0E41\u0E2D\u0E07\u0E42\u0E01\u0E23\u0E32 Persian fffbfc e7d3ca 42afe2 .9 1.21 .96 1.12 1.06 1.16 tuft
C20 Curl \u0E2D\u0E40\u0E21\u0E23\u0E34\u0E01\u0E31\u0E19\u0E40\u0E04\u0E34\u0E23\u0E4C\u0E25 Siamese efa85e ad6332 8fc963 1.01 .76 1.05 1.01 1.1 1.13 curl+tabby
C21 Bombay \u0E1A\u0E2D\u0E21\u0E40\u0E1A\u0E22\u0E4C Siamese 302933 19141d ffa11b 1.02 .85 .94 1.05 1.04 .99 black
C22 Balinese \u0E1A\u0E32\u0E2B\u0E25\u0E35 Siamese fff1d7 5e3931 43bcff .92 1.1 .96 1.1 1.1 1.15 mask+plume
C23 Mau \u0E2D\u0E35\u0E22\u0E34\u0E1B\u0E40\u0E0A\u0E35\u0E22\u0E19\u0E40\u0E21\u0E32 Siamese c7c4bc 58504d b3ce4d .93 1.01 1.08 1.13 1.15 .92 spots+tabby
C24 Selkirk \u0E40\u0E0B\u0E25\u0E40\u0E04\u0E34\u0E23\u0E4C\u0E01\u0E40\u0E23\u0E47\u0E01\u0E0B\u0E4C Persian f6c389 cb8650 8cc68a 1.04 .96 .95 .95 1.04 1.09 curls`.split(`
`).map(i=>{let[e,t,n,s,r,o,a,...l]=i.split(" "),c=(l.pop()||"").split("+"),[h,u,f,d,m,x]=l.map(Number);return{id:e,name:t,thai:n,base:s,coat:"#"+r,mark:"#"+o,iris:"#"+a,width:h,ear:u,wide:f,leg:d,length:m,tail:x,flags:c,cat:e[0]==="C"}}),Hn=i=>!xn[i].cat;var Up=0,Eu=1,Fp=2;var Ru=1,Op=2,Ii=3,ai=0,fn=1,Wn=2,es=0,Zs=1,Cu=2,Iu=3,Pu=4,Bp=5,ys=100,kp=101,zp=102,Hp=103,Vp=104,Gp=200,Wp=201,Xp=202,qp=203,Ul=204,Fl=205,Yp=206,Zp=207,Kp=208,Jp=209,$p=210,jp=211,Qp=212,em=213,tm=214,tc=0,nc=1,ic=2,Ks=3,sc=4,rc=5,oc=6,ac=7,Lu=0,nm=1,im=2,ts=0,sm=1,rm=2,om=3,lc=4,am=5,lm=6,cm=7,_u="attached",hm="detached",Du=300,sr=301,rr=302,cc=303,hc=304,_a=306,vs=1e3,Mi=1001,Br=1002,jt=1003,uc=1004;var or=1005;var hn=1006,$r=1007;var ui=1008;var fi=1009,Nu=1010,Uu=1011,jr=1012,fc=1013,ws=1014,Xn=1015,Qr=1016,dc=1017,pc=1018,eo=1020,Fu=35902,Ou=1021,Bu=1022,Ln=1023,kr=1026,to=1027,mc=1028,gc=1029,ku=1030,xc=1031;var _c=1033,ya=33776,va=33777,Ma=33778,ba=33779,yc=35840,vc=35841,Mc=35842,bc=35843,Sc=36196,wc=37492,Tc=37496,Ac=37808,Ec=37809,Rc=37810,Cc=37811,Ic=37812,Pc=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,Oc=37819,Bc=37820,kc=37821,Sa=36492,zc=36494,Hc=36495,zu=36283,Vc=36284,Gc=36285,Wc=36286,um=2200,fm=2201,dm=2202,Js=2300,$s=2301,Nl=2302,qs=2400,Ys=2401,Wo=2402,Xc=2500,pm=2501,Hu=0,wa=1,no=2,mm=3200,gm=3201;var Vu=0,xm=1,ns="",zt="srgb",Qt="srgb-linear",Xo="linear",dt="srgb";var Xs=7680;var yu=519,_m=512,ym=513,vm=514,Gu=515,Mm=516,bm=517,Sm=518,wm=519,Ol=35044;var Wu="300 es",ri=2e3,qo=2001;var Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,Vo=Math.PI/180,js=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Xu(i,e){return(i%e+e)%e}function I0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function P0(i,e,t){return i!==e?(t-i)/(e-i):0}function Go(i,e,t){return(1-t)*i+t*e}function L0(i,e,t,n){return Go(i,e,1-Math.exp(-t*n))}function D0(i,e=1){return e-Math.abs(Xu(i,e*2)-e)}function N0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function U0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function F0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function O0(i,e){return i+Math.random()*(e-i)}function B0(i){return i*(.5-Math.random())}function k0(i){i!==void 0&&($d=i);let e=$d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z0(i){return i*Vo}function H0(i){return i*js}function V0(i){return(i&i-1)===0&&i!==0}function G0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function W0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qu={DEG2RAD:Vo,RAD2DEG:js,generateUUID:oi,clamp:et,euclideanModulo:Xu,mapLinear:I0,inverseLerp:P0,lerp:Go,damp:L0,pingpong:D0,smoothstep:N0,smootherstep:U0,randInt:F0,randFloat:O0,randFloatSpread:B0,seededRandom:k0,degToRad:z0,radToDeg:H0,isPowerOfTwo:V0,ceilPowerOfTwo:G0,floorPowerOfTwo:W0,setQuaternionFromProperEuler:X0,normalize:ft,denormalize:si},Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,T=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let C=Math.sqrt(w),_=Math.atan2(C,p*T);g=Math.sin(g*_)/C,a=Math.sin(a*_)/C}let M=a*T;if(l=l*g+f*M,c=c*g+d*M,h=h*g+m*M,u=u*g+x*M,g===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xh.copy(this).projectOnVector(e),this.sub(Xh)}reflect(e){return this.sub(Xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new N,jd=new cn,He=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],T=s[1],w=s[4],M=s[7],C=s[2],_=s[5],A=s[8];return r[0]=o*x+a*T+l*C,r[3]=o*g+a*w+l*_,r[6]=o*p+a*M+l*A,r[1]=c*x+h*T+u*C,r[4]=c*g+h*w+u*_,r[7]=c*p+h*M+u*A,r[2]=f*x+d*T+m*C,r[5]=f*g+d*w+m*_,r[8]=f*p+d*M+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qh.makeScale(e,t)),this}rotate(e){return this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qh=new He;function Yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tm(){let i=zr("canvas");return i.style.display="block",i}var Qd={};function Qs(i){i in Qd||(Qd[i]=!0,console.warn(i))}function Am(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ep=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tp=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Xo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:Xo,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:ep,fromXYZ:tp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var st=q0();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=zr("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Y0=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yh(s[o].image)):r.push(Yh(s[o]))}else r=Yh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Z0=0,Zh=new N,Jt=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=hn,o=ui,a=Ln,l=fi,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=oi(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Du;Jt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(d+1)/2,C=(p+1)/2,_=(h+f)/4,A=(u+x)/4,P=(m+g)/4;return w>M&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=_/n,r=A/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=P/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(u-x)/T,this.z=(f-h)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yo=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),ul.subVectors(this.max,No),wr.subVectors(e.a,No),Tr.subVectors(e.b,No),Ar.subVectors(e.c,No),fs.subVectors(Tr,wr),ds.subVectors(Ar,Tr),Hs.subVectors(wr,Ar);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Hs.z,Hs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Hs.z,0,-Hs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Hs.y,Hs.x,0];return!Kh(t,wr,Tr,Ar,ul)||(t=[1,0,0,0,1,0,0,0,1],!Kh(t,wr,Tr,Ar,ul))?!1:(fl.crossVectors(fs,ds),t=[fl.x,fl.y,fl.z],Kh(t,wr,Tr,Ar,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new N,new N,new N,new N,new N,new N,new N,new N],ti=new N,hl=new In,wr=new N,Tr=new N,Ar=new N,fs=new N,ds=new N,Hs=new N,No=new N,ul=new N,fl=new N,Vs=new N;function Kh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var K0=new In,Uo=new N,Jh=new N,_n=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):K0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Jh)),this.expandByPoint(Uo.copy(e.center).sub(Jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vi=new N,$h=new N,dl=new N,ps=new N,jh=new N,pl=new N,Qh=new N,Ms=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$h.copy(e).add(t).multiplyScalar(.5),dl.copy(t).sub(e).normalize(),ps.copy(this.origin).sub($h);let r=e.distanceTo(t)*.5,o=-this.direction.dot(dl),a=ps.dot(this.direction),l=-ps.dot(dl),c=ps.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($h).addScaledVector(dl,f),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){jh.subVectors(t,e),pl.subVectors(n,e),Qh.crossVectors(jh,pl);let o=this.direction.dot(Qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,e);let l=a*this.direction.dot(pl.crossVectors(ps,pl));if(l<0)return null;let c=a*this.direction.dot(jh.cross(ps));if(c<0||l+c>o)return null;let h=-a*ps.dot(Qh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J0,e,$0)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ms.crossVectors(n,Rn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ms.crossVectors(n,Rn)),ms.normalize(),ml.crossVectors(Rn,ms),s[0]=ms.x,s[4]=ml.x,s[8]=Rn.x,s[1]=ms.y,s[5]=ml.y,s[9]=Rn.y,s[2]=ms.z,s[6]=ml.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],T=n[3],w=n[7],M=n[11],C=n[15],_=s[0],A=s[4],P=s[8],v=s[12],S=s[1],I=s[5],z=s[9],H=s[13],O=s[2],K=s[6],q=s[10],Q=s[14],X=s[3],le=s[7],de=s[11],ye=s[15];return r[0]=o*_+a*S+l*O+c*X,r[4]=o*A+a*I+l*K+c*le,r[8]=o*P+a*z+l*q+c*de,r[12]=o*v+a*H+l*Q+c*ye,r[1]=h*_+u*S+f*O+d*X,r[5]=h*A+u*I+f*K+d*le,r[9]=h*P+u*z+f*q+d*de,r[13]=h*v+u*H+f*Q+d*ye,r[2]=m*_+x*S+g*O+p*X,r[6]=m*A+x*I+g*K+p*le,r[10]=m*P+x*z+g*q+p*de,r[14]=m*v+x*H+g*Q+p*ye,r[3]=T*_+w*S+M*O+C*X,r[7]=T*A+w*I+M*K+C*le,r[11]=T*P+w*z+M*q+C*de,r[15]=T*v+w*H+M*Q+C*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],T=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,w=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,M=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,C=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,_=t*T+n*w+s*M+r*C;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=T*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*A,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=w*A,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*A,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=M*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=C*A,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,T=l*c,w=l*h,M=l*u,C=n.x,_=n.y,A=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+M)*C,s[2]=(m-w)*C,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(f+p))*_,s[6]=(g+T)*_,s[7]=0,s[8]=(m+w)*A,s[9]=(g-T)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),a=Er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let c=1/r,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ri)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===qo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ri)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===qo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new N,ni=new ke,J0=new N(0,0,0),$0=new N(1,1,1),ms=new N,ml=new N,Rn=new N,np=new ke,ip=new cn,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(np,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ip.setFromEuler(this),this.setFromQuaternion(ip,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j0=0,sp=new N,Rr=new cn,Gi=new ke,gl=new N,Fo=new N,Q0=new N,ex=new cn,rp=new N(1,0,0),op=new N(0,1,0),ap=new N(0,0,1),lp={type:"added"},tx={type:"removed"},Cr={type:"childadded",child:null},eu={type:"childremoved",child:null},At=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new li,n=new cn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new He}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(rp,e)}rotateY(e){return this.rotateOnAxis(op,e)}rotateZ(e){return this.rotateOnAxis(ap,e)}translateOnAxis(e,t){return sp.copy(e).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rp,e)}translateY(e){return this.translateOnAxis(op,e)}translateZ(e){return this.translateOnAxis(ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gl.copy(e):gl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Fo,gl,this.up):Gi.lookAt(gl,Fo,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lp),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tx),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lp),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,Q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new N(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new N,Wi=new N,tu=new N,Xi=new N,Ir=new N,Pr=new N,cp=new N,nu=new N,iu=new N,su=new N,ru=new at,ou=new at,au=new at,_s=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Wi.subVectors(n,t),tu.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Wi),l=ii.dot(tu),c=Wi.dot(Wi),h=Wi.dot(tu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,n),au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Wi.subVectors(e,t),ii.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ii.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,n),Pr.subVectors(r,n),nu.subVectors(e,n);let l=Ir.dot(nu),c=Pr.dot(nu);if(l<=0&&c<=0)return t.copy(n);iu.subVectors(e,s);let h=Ir.dot(iu),u=Pr.dot(iu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ir,o);su.subVectors(e,r);let d=Ir.dot(su),m=Pr.dot(su);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Pr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return cp.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(cp,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},xl={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Xu(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return st.workingToColorSpace(sn.copy(this),e),Math.round(et(sn.r*255,0,255))*65536+Math.round(et(sn.g*255,0,255))*256+Math.round(et(sn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=zt){st.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(xl);let n=Go(gs.h,xl.h,t),s=Go(gs.s,xl.s,t),r=Go(gs.l,xl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ie;Ie.NAMES=Em;var nx=0,yn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Zs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Fl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ul&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new N,_l=new Je,ix=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ix++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}};var Zo=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ko=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},sx=0,Vn=new ke,cu=new At,Lr=new N,Cn=new In,Oo=new In,Zt=new N,un=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yu(e)?Ko:Zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Cn.min,Oo.min),Cn.expandByPoint(Zt),Zt.addVectors(Cn.max,Oo.max),Cn.expandByPoint(Zt)):(Cn.expandByPoint(Oo.min),Cn.expandByPoint(Oo.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zt.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(e,c),Zt.add(Lr)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let c=new N,h=new N,u=new N,f=new Je,d=new Je,m=new Je,x=new N,g=new N;function p(P,v,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[P].add(x),a[v].add(x),a[S].add(x),l[P].add(g),l[v].add(g),l[S].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,v=T.length;P<v;++P){let S=T[P],I=S.start,z=S.count;for(let H=I,O=I+z;H<O;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new N,M=new N,C=new N,_=new N;function A(P){C.fromBufferAttribute(s,P),_.copy(C);let v=a[P];w.copy(v),w.sub(C.multiplyScalar(C.dot(v))).normalize(),M.crossVectors(_,v);let I=M.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,I)}for(let P=0,v=T.length;P<v;++P){let S=T[P],I=S.start,z=S.count;for(let H=I,O=I+z;H<O;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hp=new ke,Gs=new Ms,yl=new _n,up=new N,vl=new N,Ml=new N,bl=new N,hu=new N,Sl=new N,fp=new N,wl=new N,It=class extends At{constructor(e=new un,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hu.fromBufferAttribute(u,e),o?Sl.addScaledVector(hu,h):Sl.addScaledVector(hu.sub(t),h))}t.add(Sl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(yl.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(yl,up)===null||Gs.origin.distanceToSquared(up)>(e.far-e.near)**2))&&(hp.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(hp),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=T,C=w;M<C;M+=3){let _=a.getX(M),A=a.getX(M+1),P=a.getX(M+2);s=Tl(this,p,e,n,c,h,u,_,A,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let T=a.getX(g),w=a.getX(g+1),M=a.getX(g+2);s=Tl(this,o,e,n,c,h,u,T,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=T,C=w;M<C;M+=3){let _=M,A=M+1,P=M+2;s=Tl(this,p,e,n,c,h,u,_,A,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let T=g,w=g+1,M=g+2;s=Tl(this,o,e,n,c,h,u,T,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function rx(i,e,t,n,s,r,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;wl.copy(a),wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:i}}function Tl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,vl),i.getVertexPosition(l,Ml),i.getVertexPosition(c,bl);let h=rx(i,e,t,n,vl,Ml,bl,fp);if(h){let u=new N;_s.getBarycoord(fp,vl,Ml,bl,u),s&&(h.uv=_s.getInterpolatedAttribute(s,a,l,c,u,new Je)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,l,c,u,new Je)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};_s.getNormal(vl,Ml,bl,f.normal),h.face=f,h.barycoord=u}return h}var Ti=class i extends un{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function m(x,g,p,T,w,M,C,_,A,P,v){let S=M/A,I=C/P,z=M/2,H=C/2,O=_/2,K=A+1,q=P+1,Q=0,X=0,le=new N;for(let de=0;de<q;de++){let ye=de*I-H;for(let ze=0;ze<K;ze++){let Xe=ze*S-z;le[x]=Xe*T,le[g]=ye*w,le[p]=O,c.push(le.x,le.y,le.z),le[x]=0,le[g]=0,le[p]=_>0?1:-1,h.push(le.x,le.y,le.z),u.push(ze/A),u.push(1-de/P),Q+=1}}for(let de=0;de<P;de++)for(let ye=0;ye<A;ye++){let ze=f+ye+K*de,Xe=f+ye+K*(de+1),Ke=f+(ye+1)+K*(de+1),Y=f+(ye+1)+K*de;l.push(ze,Xe,Y),l.push(Xe,Ke,Y),X+=6}a.addGroup(d,X,v),d+=X,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let s in n)e[s]=n[s]}return e}function ox(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Rm={clone:ar,merge:rn},ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ax,this.fragmentShader=lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jo=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new N,dp=new Je,pp=new Je,Kt=class extends Jo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,dp,pp),t.subVectors(pp,dp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Nr=1,Hl=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},$o=class extends Jt{constructor(e=[],t=sr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vl=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ti(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:es});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=hn),new Hl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},cx={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var jo=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new N,Xr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var mp=new N,gp=new at,xp=new at,hx=new N,_p=new ke,Al=new N,uu=new _n,yp=new ke,fu=new Ms,Qo=class extends It{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingBox.expandByPoint(Al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingSphere.expandByPoint(Al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),e.ray.intersectsSphere(uu)!==!1&&(yp.copy(s).invert(),fu.copy(e.ray).applyMatrix4(yp),!(this.boundingBox!==null&&fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;gp.fromBufferAttribute(s.attributes.skinIndex,e),xp.fromBufferAttribute(s.attributes.skinWeight,e),mp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=xp.getComponent(r);if(o!==0){let a=gp.getComponent(r);_p.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hx.copy(mp).applyMatrix4(_p),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},bs=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},ea=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,h=jt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vp=new ke,ux=new ke,ta=class i{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ux;vp.multiplyMatrices(a,t[r]),vp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ea(t,e,e,Ln,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new bs),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ss=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new ke,Mp=new ke,El=[],bp=new In,fx=new ke,Bo=new It,ko=new _n,na=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),bp.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),ko.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),Mp.multiplyMatrices(n,Ur),Bo.matrixWorld=Mp,Bo.raycast(e,El);for(let o=0,a=El.length;o<a;o++){let l=El[o];l.instanceId=r,l.object=this,t.push(l)}El.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,mc,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},du=new N,dx=new N,px=new He,Gn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(du),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||px.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new _n,mx=new Je(.5,.5),Rl=new N,qr=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],T=r[12],w=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,d-h,p-m,C-T).normalize(),s[1].setComponents(c+o,d+h,p+m,C+T).normalize(),s[2].setComponents(c+a,d+u,p+x,C+w).normalize(),s[3].setComponents(c-a,d-u,p-x,C-w).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,p-g,C-M).normalize();else if(s[4].setComponents(c-l,d-f,p-g,C-M).normalize(),t===ri)s[5].setComponents(c+l,d+f,p+g,C+M).normalize();else if(t===qo)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=mx.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rl.x=s.normal.x>0?e.max.x:e.min.x,Rl.y=s.normal.y>0?e.max.y:e.min.y,Rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yr=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gl=new N,Wl=new N,Sp=new ke,zo=new Ms,Cl=new _n,pu=new N,wp=new N,er=class extends At{constructor(e=new un,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gl.fromBufferAttribute(t,s-1),Wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gl.distanceTo(Wl);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;Sp.copy(s).invert(),zo.copy(e.ray).applyMatrix4(Sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),T=h.getX(x+1),w=Il(this,e,zo,l,p,T,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Il(this,e,zo,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Il(this,e,zo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Il(this,e,zo,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Il(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Gl.fromBufferAttribute(a,s),Wl.fromBufferAttribute(a,r),t.distanceSqToSegment(Gl,Wl,pu,wp)>n)return;pu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pu);if(!(c<e.near||c>e.far))return{distance:c,point:wp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Tp=new N,Ap=new N,ia=class extends er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tp.fromBufferAttribute(t,s),Ap.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tp.distanceTo(Ap);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sa=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ep=new ke,vu=new Ms,Pl=new _n,Ll=new N,ra=class extends At{constructor(e=new un,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Ep.copy(s).invert(),vu.copy(e.ray).applyMatrix4(Ep);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Ll.fromBufferAttribute(u,g),Rp(Ll,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ll.fromBufferAttribute(u,m),Rp(Ll,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rp(i,e,t,n,s,r,o){let a=vu.distanceSqToPoint(i);if(a<t){let l=new N;vu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oa=class extends Jt{constructor(e,t,n=ws,s,r,o,a=jt,l=jt,c,h=kr,u=1){if(h!==kr&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var aa=class i extends un{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;T(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function T(){let M=new N,C=new N,_=0,A=(t-e)/n;for(let P=0;P<=r;P++){let v=[],S=P/r,I=S*(t-e)+e;for(let z=0;z<=s;z++){let H=z/s,O=H*l+a,K=Math.sin(O),q=Math.cos(O);C.x=I*K,C.y=-S*n+g,C.z=I*q,u.push(C.x,C.y,C.z),M.set(K,A,q).normalize(),f.push(M.x,M.y,M.z),d.push(H,1-S),v.push(m++)}x.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){let S=x[v][P],I=x[v+1][P],z=x[v+1][P+1],H=x[v][P+1];(e>0||v!==0)&&(h.push(S,I,H),_+=3),(t>0||v!==r-1)&&(h.push(I,z,H),_+=3)}c.addGroup(p,_,0),p+=_}function w(M){let C=m,_=new Je,A=new N,P=0,v=M===!0?e:t,S=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let I=m;for(let z=0;z<=s;z++){let O=z/s*l+a,K=Math.cos(O),q=Math.sin(O);A.x=v*q,A.y=g*S,A.z=v*K,u.push(A.x,A.y,A.z),f.push(0,S,0),_.x=K*.5+.5,_.y=q*.5*S+.5,d.push(_.x,_.y),m++}for(let z=0;z<s;z++){let H=C+z,O=I+z;M===!0?h.push(O,O+1,H):h.push(O+1,O,H),P+=3}c.addGroup(p,P,M===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var la=class i extends un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let T=p*f-o;for(let w=0;w<c;w++){let M=w*u-r;m.push(M,-T,0),x.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let w=T+c*p,M=T+c*(p+1),C=T+1+c*(p+1),_=T+1+c*p;d.push(w,M,_),d.push(M,C,_)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zi=class i extends un{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let T=[],w=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let _=C/t;u.x=-e*Math.cos(s+_*r)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(s+_*r)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(_+M,1-w),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let w=h[p][T+1],M=h[p][T],C=h[p+1][T],_=h[p+1][T+1];(p!==0||o>0)&&d.push(w,M,_),(p!==n-1||l<Math.PI)&&d.push(M,C,_)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pn=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends Pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xl=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Cm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qs,endingEnd:qs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ys:r=e,a=2*t-n;break;case Wo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ys:o=e,l=2*n-t;break;case Wo:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,T=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+T*o[c+C]+w*o[l+C]+M*o[u+C];return r}},ca=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Zl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dl(t,this.TimeBufferType),this.values=Dl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dl(e.times,Array),values:Dl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=$s;var Ji=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Js;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var Ai=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ai.prototype.ValueTypeName="number";var Kl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ei=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Mn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Js;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ri.prototype.ValueTypeName="vector";var tr=class{constructor(e="",t=-1,n=[],s=Xc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=oi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=xx(l);l=Cp(l,1,h),c=Cp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ai(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Cm(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let T=0;T!==f[m].morphTargets.length;++T){let w=f[m];g.push(w.time),p.push(w.morphTarget===x?1:0)}s.push(new Ai(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ri,d+".position",f,"pos",s),n(Ei,d+".quaternion",f,"rot",s),n(Ri,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function _x(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return ha;case"quaternion":return Ei;case"bool":case"boolean":return Ji;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function yx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_x(i.type);if(i.times===void 0){let t=[],n=[];Cm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Jl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qc=new Jl,Ci=class{constructor(e){this.manager=e!==void 0?e:qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},Mu=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends Ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:n,onError:s});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=qi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){T();function T(){u.read().then(({done:w,value:M})=>{if(w)p.close();else{x+=M.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let _=0,A=h.length;_<A;_++){let P=h[_];P.onProgress&&P.onProgress(C)}p.enqueue(M),T()}},w=>{p.error(w)})}}});return new Response(g)}else throw new Mu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{bi.add(`file:${e}`,c);let h=qi[e];delete qi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=qi[e];if(h===void 0)throw this.manager.itemError(e),c;delete qi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=new WeakMap,$l=class extends Ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Fr.get(o);u===void 0&&(u=[],Fr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=zr("img");function l(){h(),t&&t(this);let u=Fr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Fr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),bi.remove(`image:${e}`);let f=Fr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ua=class extends Ci{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,o=new $l(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fa=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mu=new ke,Ip=new N,Pp=new N,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ip),Pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pp),t.updateMatrixWorld(),mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bu=class extends da{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},pa=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lp=new ke,Ho=new N,gu=new N,Su=class extends da{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ho.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ho),gu.copy(n.position),gu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gu),n.updateMatrixWorld(),s.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Lp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lp,n.coordinateSystem,n.reversedDepth)}},ma=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ji=class extends Jo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=class extends da{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xu=new WeakMap,ga=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(xu.has(o)===!0)s&&s(xu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),xu.set(l,c),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ql=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){cn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;cn.multiplyQuaternionsFlat(e,o,e,t,e,n),cn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Ku="\\[\\]\\.:\\/",vx=new RegExp("["+Ku+"]","g"),Ju="[^"+Ku+"]",Mx="[^"+Ku.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",Ju),Sx=/(WCOD+)?/.source.replace("WCOD",Mx),wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),Ax=new RegExp("^"+bx+Sx+wx+Tx+"$"),Ex=["material","materials","bones","map"],Tu=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(e){let t=Ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Tu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ec=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:qs,endingEnd:qs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=fm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case pm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Xc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===dm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===um){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ys,s.endingEnd=Ys):(e?s.endingStart=this.zeroSlopeAtStart?Ys:qs:s.endingStart=Wo,t?s.endingEnd=this.zeroSlopeAtEnd?Ys:qs:s.endingEnd=Wo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Rx=new Float32Array(1),Jr=class extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new Ql(gt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ca(new Float32Array(2),new Float32Array(2),1,Rx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?tr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Xc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new ec(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?tr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Dp=new ke,xa=class{constructor(e,t,n=0,s=1/0){this.ray=new Ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dp),this}intersectObject(e,t=!0,n=[]){return Au(e,this,n,t),n.sort(Np),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Au(e[s],this,n,t);return n.sort(Np),n}};function Np(i,e){return i.distance-e.distance}function Au(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Au(r[o],e,t,!0)}}function $u(i,e,t,n){let s=Cx(n);switch(t){case Ou:return i*e;case mc:return i*e/s.components*s.byteLength;case gc:return i*e/s.components*s.byteLength;case ku:return i*e*2/s.components*s.byteLength;case xc:return i*e*2/s.components*s.byteLength;case Bu:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case _c:return i*e*4/s.components*s.byteLength;case ya:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case bc:return Math.max(i,16)*Math.max(e,8)/4;case yc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sa:case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zu:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cx(i){switch(i){case fi:case Nu:return{byteLength:1,components:1};case jr:case Uu:case Qr:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case ws:case fc:case Xn:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function Qm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Px(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,t_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,n_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,i_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,w_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,T_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,P_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,H_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,J_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ey=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ty=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ay=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,By=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ky=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Jy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$y=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,av=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Lx,alphahash_pars_fragment:Dx,alphamap_fragment:Nx,alphamap_pars_fragment:Ux,alphatest_fragment:Fx,alphatest_pars_fragment:Ox,aomap_fragment:Bx,aomap_pars_fragment:kx,batching_pars_vertex:zx,batching_vertex:Hx,begin_vertex:Vx,beginnormal_vertex:Gx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:Jx,color_fragment:$x,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:e_,common:t_,cube_uv_reflection_fragment:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:l_,colorspace_pars_fragment:c_,envmap_fragment:h_,envmap_common_pars_fragment:u_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:w_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:__,gradientmap_pars_fragment:y_,lightmap_pars_fragment:v_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:b_,lights_pars_begin:S_,lights_toon_fragment:T_,lights_toon_pars_fragment:A_,lights_phong_fragment:E_,lights_phong_pars_fragment:R_,lights_physical_fragment:C_,lights_physical_pars_fragment:I_,lights_fragment_begin:P_,lights_fragment_maps:L_,lights_fragment_end:D_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:F_,logdepthbuf_vertex:O_,map_fragment:B_,map_pars_fragment:k_,map_particle_fragment:z_,map_particle_pars_fragment:H_,metalnessmap_fragment:V_,metalnessmap_pars_fragment:G_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:Z_,normal_fragment_begin:K_,normal_fragment_maps:J_,normal_pars_fragment:$_,normal_pars_vertex:j_,normal_vertex:Q_,normalmap_pars_fragment:ey,clearcoat_normal_fragment_begin:ty,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:oy,premultiplied_alpha_fragment:ay,project_vertex:ly,dithering_fragment:cy,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:_y,skinning_vertex:yy,skinnormal_vertex:vy,specularmap_fragment:My,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:wy,transmission_fragment:Ty,transmission_pars_fragment:Ay,uv_pars_fragment:Ey,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Iy,background_vert:Py,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:Ny,cube_vert:Uy,cube_frag:Fy,depth_vert:Oy,depth_frag:By,distanceRGBA_vert:ky,distanceRGBA_frag:zy,equirect_vert:Hy,equirect_frag:Vy,linedashed_vert:Gy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Zy,meshmatcap_vert:Ky,meshmatcap_frag:Jy,meshnormal_vert:$y,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:ev,meshphysical_vert:tv,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},ue={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Pi={basic:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:rn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:rn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:rn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:rn([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:rn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:rn([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:rn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:rn([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:rn([ue.common,ue.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:rn([ue.lights,ue.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Pi.physical={uniforms:rn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Yc={r:0,b:0,g:0},lr=new li,uv=new ke;function fv(i,e,t,n,s,r,o){let a=new Ie(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function x(w){let M=!1,C=m(w);C===null?p(a,l):C&&C.isColor&&(p(C,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,M){let C=m(M);C&&(C.isCubeTexture||C.mapping===_a)?(h===void 0&&(h=new It(new Ti(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:ar(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),lr.copy(M.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(lr)),h.material.toneMapped=st.getTransfer(C.colorSpace)!==dt,(u!==C||f!==C.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new It(new la(2,2),new hi({name:"BackgroundMaterial",uniforms:ar(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(C.colorSpace)!==dt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(Yc,Zu(i)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,M,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:g,dispose:T}}function dv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,I,z,H,O){let K=!1,q=u(H,z,I);r!==q&&(r=q,c(r.object)),K=d(S,H,z,O),K&&m(S,H,z,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(S,I,z,H),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,z){let H=z.wireframe===!0,O=n[S.id];O===void 0&&(O={},n[S.id]=O);let K=O[I.id];K===void 0&&(K={},O[I.id]=K);let q=K[H];return q===void 0&&(q=f(l()),K[H]=q),q}function f(S){let I=[],z=[],H=[];for(let O=0;O<t;O++)I[O]=0,z[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,I,z,H){let O=r.attributes,K=I.attributes,q=0,Q=z.getAttributes();for(let X in Q)if(Q[X].location>=0){let de=O[X],ye=K[X];if(ye===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function m(S,I,z,H){let O={},K=I.attributes,q=0,Q=z.getAttributes();for(let X in Q)if(Q[X].location>=0){let de=K[X];de===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(de=S.instanceColor));let ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),O[X]=ye,q++}r.attributes=O,r.attributesNum=q,r.index=H}function x(){let S=r.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function g(S){p(S,0)}function p(S,I){let z=r.newAttributes,H=r.enabledAttributes,O=r.attributeDivisors;z[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),O[S]!==I&&(i.vertexAttribDivisor(S,I),O[S]=I)}function T(){let S=r.newAttributes,I=r.enabledAttributes;for(let z=0,H=I.length;z<H;z++)I[z]!==S[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function w(S,I,z,H,O,K,q){q===!0?i.vertexAttribIPointer(S,I,z,O,K):i.vertexAttribPointer(S,I,z,H,O,K)}function M(S,I,z,H){x();let O=H.attributes,K=z.getAttributes(),q=I.defaultAttributeValues;for(let Q in K){let X=K[Q];if(X.location>=0){let le=O[Q];if(le===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){let de=le.normalized,ye=le.itemSize,ze=e.get(le);if(ze===void 0)continue;let Xe=ze.buffer,Ke=ze.type,Y=ze.bytesPerElement,oe=Ke===i.INT||Ke===i.UNSIGNED_INT||le.gpuType===fc;if(le.isInterleavedBufferAttribute){let ne=le.data,Se=ne.stride,Ae=le.offset;if(ne.isInstancedInterleavedBuffer){for(let Pe=0;Pe<X.locationSize;Pe++)p(X.location+Pe,ne.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)g(X.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Pe=0;Pe<X.locationSize;Pe++)w(X.location+Pe,ye/X.locationSize,Ke,de,Se*Y,(Ae+ye/X.locationSize*Pe)*Y,oe)}else{if(le.isInstancedBufferAttribute){for(let ne=0;ne<X.locationSize;ne++)p(X.location+ne,le.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ne=0;ne<X.locationSize;ne++)g(X.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ne=0;ne<X.locationSize;ne++)w(X.location+ne,ye/X.locationSize,Ke,de,ye*Y,ye/X.locationSize*ne*Y,oe)}}else if(q!==void 0){let de=q[Q];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(X.location,de);break;case 3:i.vertexAttrib3fv(X.location,de);break;case 4:i.vertexAttrib4fv(X.location,de);break;default:i.vertexAttrib1fv(X.location,de)}}}}T()}function C(){P();for(let S in n){let I=n[S];for(let z in I){let H=I[z];for(let O in H)h(H[O].object),delete H[O];delete I[z]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let z in I){let H=I[z];for(let O in H)h(H[O].object),delete H[O];delete I[z]}delete n[S.id]}function A(S){for(let I in n){let z=n[I];if(z[S.id]===void 0)continue;let H=z[S.id];for(let O in H)h(H[O].object),delete H[O];delete z[S.id]}}function P(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function pv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==fi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:C,maxSamples:_}}function gv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Gn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let T=r?0:n,w=T*4,M=p.clippingState||null;l.value=M,M=h(m,f,w,d);for(let C=0;C!==w;++C)M[C]=t[C];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,M=d;w!==x;++w,M+=4)o.copy(u[w]).applyMatrix4(T,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function xv(i){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=sr:a===hc&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===hc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,Im=[.125,.215,.35,.446,.526,.582],ur=20,ju=new ji,Pm=new Ie,Qu=null,ef=0,tf=0,nf=!1,hr=(1+Math.sqrt(5))/2,io=1/hr,Lm=[new N(-hr,io,0),new N(hr,io,0),new N(-io,0,hr),new N(io,0,hr),new N(0,hr,-io),new N(0,hr,io),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],_v=new N,Jc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=_v}=r;Qu=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qu,ef,tf),this._renderer.xr.enabled=nf,e.scissorTest=!1,Zc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qu=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Qr,format:Ln,colorSpace:Qt,depthBuffer:!1},s=Dm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=vv(r,e,t)}return s}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,ju)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Pm),u.toneMapping=ts,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ci({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new It(new Ti,x),p=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,p=!0):(x.color.copy(Pm),p=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let C=this._cubeSize;Zc(s,M*C,w>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Zc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ju)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lm[(s-r-1)%Lm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let p=[],T=0;for(let A=0;A<ur;++A){let P=A/x,v=Math.exp(-P*P/2);p.push(v),A===0?T+=v:A<g&&(T+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/T;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=m,f.mipInt.value=w-n;let M=this._sizeLods[s],C=3*M*(s>w-so?s-w+so:0),_=4*(this._cubeSize-M);Zc(t,C,_,3*M,2*M),l.setRenderTarget(t),l.render(u,ju)}};function yv(i){let e=[],t=[],n=[],s=i,r=i-so+1+Im.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-so?l=Im[o-i+so-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,T=new Float32Array(x*m*d),w=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let _=0;_<d;_++){let A=_%3*2/3-1,P=_>2?0:-1,v=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];T.set(v,x*m*_),w.set(f,g*m*_);let S=[_,_,_,_,_,_];M.set(S,p*m*_)}let C=new un;C.setAttribute("position",new Ot(T,x)),C.setAttribute("uv",new Ot(w,g)),C.setAttribute("faceIndex",new Ot(M,p)),e.push(C),s>so&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dm(i,e,t){let n=new wi(i,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vv(i,e,t){let n=new Float32Array(ur),s=new N(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Nm(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Um(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function df(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Mv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===hc,h=l===sr||l===rr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Jc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Jc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function bv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let w=0,M=T.length;w<M;w+=3){let C=T[w+0],_=T[w+1],A=T[w+2];f.push(C,_,_,A,A,C)}}else if(m!==void 0){let T=m.array;x=m.version;for(let w=0,M=T.length/3-1;w<M;w+=3){let C=w+0,_=w+1,A=w+2;f.push(C,_,_,A,A,C)}}else return;let g=new(Yu(f)?Ko:Zo)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function wv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let T=0;T<m;T++)p+=d[T]*x[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Av(i,e,t){let n=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*C*4*u),A=new Yo(_,M,C,u);A.type=Xn,A.needsUpdate=!0;let P=w*4;for(let S=0;S<u;S++){let I=g[S],z=p[S],H=T[S],O=M*C*4*S;for(let K=0;K<I.count;K++){let q=K*P;d===!0&&(s.fromBufferAttribute(I,K),_[O+q+0]=s.x,_[O+q+1]=s.y,_[O+q+2]=s.z,_[O+q+3]=0),m===!0&&(s.fromBufferAttribute(z,K),_[O+q+4]=s.x,_[O+q+5]=s.y,_[O+q+6]=s.z,_[O+q+7]=0),x===!0&&(s.fromBufferAttribute(H,K),_[O+q+8]=s.x,_[O+q+9]=s.y,_[O+q+10]=s.z,_[O+q+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Je(M,C)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var eg=new Jt,Fm=new oa(1,1),tg=new Yo,ng=new zl,ig=new $o,Om=[],Bm=[],km=new Float32Array(16),zm=new Float32Array(9),Hm=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Om[s];if(r===void 0&&(r=new Float32Array(s),Om[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qc(i,e){let t=Bm[e];t===void 0&&(t=new Int32Array(e),Bm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Hm.set(n),i.uniformMatrix2fv(this.addr,!1,Hm),Gt(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;zm.set(n),i.uniformMatrix3fv(this.addr,!1,zm),Gt(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;km.set(n),i.uniformMatrix4fv(this.addr,!1,km),Gt(t,n)}}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fm.compareFunction=Gu,r=Fm):r=eg,t.setTexture2D(e||r,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ng,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ig,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tg,s)}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(i,e){i.uniform1fv(this.addr,e)}function Kv(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function $v(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eM(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tM(i,e){i.uniform1iv(this.addr,e)}function nM(i,e){i.uniform2iv(this.addr,e)}function iM(i,e){i.uniform3iv(this.addr,e)}function sM(i,e){i.uniform4iv(this.addr,e)}function rM(i,e){i.uniform1uiv(this.addr,e)}function oM(i,e){i.uniform2uiv(this.addr,e)}function aM(i,e){i.uniform3uiv(this.addr,e)}function lM(i,e){i.uniform4uiv(this.addr,e)}function cM(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eg,r[o])}function hM(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ng,r[o])}function uM(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ig,r[o])}function fM(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tg,r[o])}function dM(i){switch(i){case 5126:return Zv;case 35664:return Kv;case 35665:return Jv;case 35666:return $v;case 35674:return jv;case 35675:return Qv;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return oM;case 36295:return aM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return fM}}var rf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dM(t.type)}},af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},sf=/(\w+)(\])?(\[|\.)?/g;function Vm(i,e){i.seq.push(e),i.map[e.id]=e}function pM(i,e,t){let n=i.name,s=n.length;for(sf.lastIndex=0;;){let r=sf.exec(n),o=sf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vm(t,c===void 0?new rf(a,i,e):new of(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new af(a),Vm(t,u)),t=u}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);pM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mM=37297,gM=0;function xM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wm=new He;function _M(i){st._getMatrix(Wm,st.workingColorSpace,i);let e=`mat3( ${Wm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Xo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xM(i.getShaderSource(e),a)}else return r}function yM(i,e){let t=_M(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vM(i,e){let t;switch(e){case sm:t="Linear";break;case rm:t="Reinhard";break;case om:t="Cineon";break;case lc:t="ACESFilmic";break;case lm:t="AgX";break;case cm:t="Neutral";break;case am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new N;function MM(){st.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function SM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ta(i){return i!==""}function qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ym(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(i){return i.replace(TM,EM)}var AM=new Map;function EM(i,e){let t=Ye[e];if(t===void 0){let n=AM.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lf(t)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(i){return i.replace(RM,CM)}function CM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Km(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function IM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Op?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function PM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(e="ENVMAP_MODE_REFRACTION"),e}function DM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lu:e="ENVMAP_BLENDING_MULTIPLY";break;case nm:e="ENVMAP_BLENDING_MIX";break;case im:e="ENVMAP_BLENDING_ADD";break}return e}function NM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function UM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=IM(t),c=PM(t),h=LM(t),u=DM(t),f=NM(t),d=bM(t),m=SM(r),x=s.createProgram(),g,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ta).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(g=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ts?vM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,yM("linearToOutputTexel",t.outputColorSpace),MM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=lf(o),o=qm(o,t),o=Ym(o,t),a=lf(a),a=qm(a,t),a=Ym(a,t),o=Zm(o),a=Zm(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=T+g+o,M=T+p+a,C=Gm(s,s.VERTEX_SHADER,w),_=Gm(s,s.FRAGMENT_SHADER,M);s.attachShader(x,C),s.attachShader(x,_),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(C)||"",O=s.getShaderInfoLog(_)||"",K=z.trim(),q=H.trim(),Q=O.trim(),X=!0,le=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,_);else{let de=Xm(s,C,"vertex"),ye=Xm(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+K+`
`+de+`
`+ye)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||Q==="")&&(le=!1);le&&(I.diagnostics={runnable:X,programLog:K,vertexShader:{log:q,prefix:g},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(C),s.deleteShader(_),P=new ro(s,x),v=wM(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,mM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=_,this}var FM=0,cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hf(e),t.set(e,n)),n}},hf=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function OM(i,e,t,n,s,r,o){let a=new Vr,l=new cf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,S,I,z,H){let O=z.fog,K=H.geometry,q=v.isMeshStandardMaterial?z.environment:null,Q=(v.isMeshStandardMaterial?t:e).get(v.envMap||q),X=Q&&Q.mapping===_a?Q.image.height:null,le=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ye=de!==void 0?de.length:0,ze=0;K.morphAttributes.position!==void 0&&(ze=1),K.morphAttributes.normal!==void 0&&(ze=2),K.morphAttributes.color!==void 0&&(ze=3);let Xe,Ke,Y,oe;if(le){let ut=Pi[le];Xe=ut.vertexShader,Ke=ut.fragmentShader}else Xe=v.vertexShader,Ke=v.fragmentShader,l.update(v),Y=l.getVertexShaderID(v),oe=l.getFragmentShaderID(v);let ne=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ae=H.isInstancedMesh===!0,Pe=H.isBatchedMesh===!0,wt=!!v.map,Qe=!!v.matcap,L=!!Q,vt=!!v.aoMap,Le=!!v.lightMap,lt=!!v.bumpMap,Re=!!v.normalMap,Tt=!!v.displacementMap,_e=!!v.emissiveMap,Ze=!!v.metalnessMap,Yt=!!v.roughnessMap,Ut=v.anisotropy>0,R=v.clearcoat>0,y=v.dispersion>0,k=v.iridescence>0,J=v.sheen>0,j=v.transmission>0,Z=Ut&&!!v.anisotropyMap,Ee=R&&!!v.clearcoatMap,ae=R&&!!v.clearcoatNormalMap,be=R&&!!v.clearcoatRoughnessMap,we=k&&!!v.iridescenceMap,ie=k&&!!v.iridescenceThicknessMap,me=J&&!!v.sheenColorMap,Ue=J&&!!v.sheenRoughnessMap,Te=!!v.specularMap,fe=!!v.specularColorMap,qe=!!v.specularIntensityMap,D=j&&!!v.transmissionMap,se=j&&!!v.thicknessMap,he=!!v.gradientMap,xe=!!v.alphaMap,ee=v.alphaTest>0,$=!!v.alphaHash,Me=!!v.extensions,Ve=ts;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let Mt={shaderID:le,shaderType:v.type,shaderName:v.name,vertexShader:Xe,fragmentShader:Ke,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&H._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&H.instanceColor!==null,instancingMorph:Ae&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Qt,alphaToCoverage:!!v.alphaToCoverage,map:wt,matcap:Qe,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:X,aoMap:vt,lightMap:Le,bumpMap:lt,normalMap:Re,displacementMap:f&&Tt,emissiveMap:_e,normalMapObjectSpace:Re&&v.normalMapType===xm,normalMapTangentSpace:Re&&v.normalMapType===Vu,metalnessMap:Ze,roughnessMap:Yt,anisotropy:Ut,anisotropyMap:Z,clearcoat:R,clearcoatMap:Ee,clearcoatNormalMap:ae,clearcoatRoughnessMap:be,dispersion:y,iridescence:k,iridescenceMap:we,iridescenceThicknessMap:ie,sheen:J,sheenColorMap:me,sheenRoughnessMap:Ue,specularMap:Te,specularColorMap:fe,specularIntensityMap:qe,transmission:j,transmissionMap:D,thicknessMap:se,gradientMap:he,opaque:v.transparent===!1&&v.blending===Zs&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:ee,alphaHash:$,combine:v.combine,mapUv:wt&&x(v.map.channel),aoMapUv:vt&&x(v.aoMap.channel),lightMapUv:Le&&x(v.lightMap.channel),bumpMapUv:lt&&x(v.bumpMap.channel),normalMapUv:Re&&x(v.normalMap.channel),displacementMapUv:Tt&&x(v.displacementMap.channel),emissiveMapUv:_e&&x(v.emissiveMap.channel),metalnessMapUv:Ze&&x(v.metalnessMap.channel),roughnessMapUv:Yt&&x(v.roughnessMap.channel),anisotropyMapUv:Z&&x(v.anisotropyMap.channel),clearcoatMapUv:Ee&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(v.sheenRoughnessMap.channel),specularMapUv:Te&&x(v.specularMap.channel),specularColorMapUv:fe&&x(v.specularColorMap.channel),specularIntensityMapUv:qe&&x(v.specularIntensityMap.channel),transmissionMapUv:D&&x(v.transmissionMap.channel),thicknessMapUv:se&&x(v.thicknessMap.channel),alphaMapUv:xe&&x(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Re||Ut),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(wt||xe),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ze,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:wt&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wn,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Me&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&v.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(T(S,v),w(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function T(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function w(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let S=m[v.type],I;if(S){let z=Pi[S];I=Rm.clone(z.uniforms)}else I=v.uniforms;return I}function C(v,S){let I;for(let z=0,H=h.length;z<H;z++){let O=h[z];if(O.cacheKey===S){I=O,++I.usedTimes;break}}return I===void 0&&(I=new UM(i,S,v,r),h.push(I)),I}function _(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function A(v){l.remove(v)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:C,releaseProgram:_,releaseShaderCache:A,programs:h,dispose:P}}function BM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $m(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||kM),n.length>1&&n.sort(f||Jm),s.length>1&&s.sort(f||Jm)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function zM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $m,i.set(n,[o])):s>=r.length?(o=new $m,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ie};break;case"SpotLight":t={position:new N,direction:new N,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function VM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var GM=0;function WM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XM(i){let e=new HM,t=VM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ke,o=new ke;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,T=0,w=0,M=0,C=0,_=0,A=0;c.sort(WM);for(let v=0,S=c.length;v<S;v++){let I=c[v],z=I.color,H=I.intensity,O=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],H);A++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,X=t.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=I.shadow.matrix,T++}n.directional[d]=q,d++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(z).multiplyScalar(H),q.distance=O,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[x]=q;let Q=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,Q.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[x]=Q.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=K,M++}x++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(z).multiplyScalar(H),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=q,g++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let Q=I.shadow,X=t.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(H),q.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==T||P.numPointShadows!==w||P.numSpotShadows!==M||P.numSpotMaps!==C||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+C-_,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=T,P.numPointShadows=w,P.numSpotShadows=M,P.numSpotMaps=C,P.numLightProbes=A,n.version=GM++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let w=c[p];if(w.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(w.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function jm(i){let e=new XM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jm(i),e.set(s,[a])):r>=o.length?(a=new jm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function KM(i,e,t){let n=new qr,s=new Je,r=new Je,o=new at,a=new Xl({depthPacking:gm}),l=new ql,c={},h=t.maxTextureSize,u={[ai]:fn,[fn]:ai,[Wn]:Wn},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:YM,fragmentShader:ZM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new un;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(_,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let v=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(es),z.buffers.depth.getReversed()?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=p!==Ii&&this.type===Ii,O=p===Ii&&this.type!==Ii;for(let K=0,q=_.length;K<q;K++){let Q=_[K],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let le=X.getFrameExtents();if(s.multiply(le),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,X.mapSize.y=r.y)),X.map===null||H===!0||O===!0){let ye=this.type!==Ii?{minFilter:jt,magFilter:jt}:{};X.map!==null&&X.map.dispose(),X.map=new wi(s.x,s.y,ye),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let de=X.getViewportCount();for(let ye=0;ye<de;ye++){let ze=X.getViewport(ye);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),z.viewport(o),X.updateMatrices(Q,ye),n=X.getFrustum(),M(A,P,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===Ii&&T(X,P),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,S,I)};function T(_,A){let P=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new wi(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,P,d,x,null)}function w(_,A,P,v){let S=null,I=P.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)S=I;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let z=S.uuid,H=A.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let K=O[H];K===void 0&&(K=S.clone(),O[H]=K,A.addEventListener("dispose",C)),S=K}if(S.visible=A.visible,S.wireframe=A.wireframe,v===Ii?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=P}return S}function M(_,A,P,v,S){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Ii)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld);let H=e.update(_),O=_.material;if(Array.isArray(O)){let K=H.groups;for(let q=0,Q=K.length;q<Q;q++){let X=K[q],le=O[X.materialIndex];if(le&&le.visible){let de=w(_,le,v,S);_.onBeforeShadow(i,_,A,P,H,de,X),i.renderBufferDirect(P,null,H,de,_,X),_.onAfterShadow(i,_,A,P,H,de,X)}}}else if(O.visible){let K=w(_,O,v,S);_.onBeforeShadow(i,_,A,P,H,K,null),i.renderBufferDirect(P,null,H,K,_,null),_.onAfterShadow(i,_,A,P,H,K,null)}}let z=_.children;for(let H=0,O=z.length;H<O;H++)M(z[H],A,P,v,S)}function C(_){_.target.removeEventListener("dispose",C);for(let P in c){let v=c[P],S=_.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var JM={[tc]:nc,[ic]:oc,[sc]:ac,[Ks]:rc,[nc]:tc,[oc]:ic,[ac]:sc,[rc]:Ks};function $M(i,e){function t(){let D=!1,se=new at,he=null,xe=new at(0,0,0,0);return{setMask:function(ee){he!==ee&&!D&&(i.colorMask(ee,ee,ee,ee),he=ee)},setLocked:function(ee){D=ee},setClear:function(ee,$,Me,Ve,Mt){Mt===!0&&(ee*=Ve,$*=Ve,Me*=Ve),se.set(ee,$,Me,Ve),xe.equals(se)===!1&&(i.clearColor(ee,$,Me,Ve),xe.copy(se))},reset:function(){D=!1,he=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,he=null,xe=null,ee=null;return{setReversed:function($){if(se!==$){let Me=e.get("EXT_clip_control");$?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),se=$;let Ve=ee;ee=null,this.setClear(Ve)}},getReversed:function(){return se},setTest:function($){$?ne(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function($){he!==$&&!D&&(i.depthMask($),he=$)},setFunc:function($){if(se&&($=JM[$]),xe!==$){switch($){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=$}},setLocked:function($){D=$},setClear:function($){ee!==$&&(se&&($=1-$),i.clearDepth($),ee=$)},reset:function(){D=!1,he=null,xe=null,ee=null,se=!1}}}function s(){let D=!1,se=null,he=null,xe=null,ee=null,$=null,Me=null,Ve=null,Mt=null;return{setTest:function(ut){D||(ut?ne(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ut){se!==ut&&!D&&(i.stencilMask(ut),se=ut)},setFunc:function(ut,zi,vi){(he!==ut||xe!==zi||ee!==vi)&&(i.stencilFunc(ut,zi,vi),he=ut,xe=zi,ee=vi)},setOp:function(ut,zi,vi){($!==ut||Me!==zi||Ve!==vi)&&(i.stencilOp(ut,zi,vi),$=ut,Me=zi,Ve=vi)},setLocked:function(ut){D=ut},setClear:function(ut){Mt!==ut&&(i.clearStencil(ut),Mt=ut)},reset:function(){D=!1,se=null,he=null,xe=null,ee=null,$=null,Me=null,Ve=null,Mt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,T=null,w=null,M=null,C=null,_=null,A=new Ie(0,0,0),P=0,v=!1,S=null,I=null,z=null,H=null,O=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=Q>=2);let le=null,de={},ye=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Xe=new at().fromArray(ye),Ke=new at().fromArray(ze);function Y(D,se,he,xe){let ee=new Uint8Array(4),$=i.createTexture();i.bindTexture(D,$),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<he;Me++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(se+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return $}let oe={};oe[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Ks),lt(!1),Re(Eu),ne(i.CULL_FACE),vt(es);function ne(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Se(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ae(D,se){return u[D]!==se?(i.bindFramebuffer(D,se),u[D]=se,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Pe(D,se){let he=d,xe=!1;if(D){he=f.get(se),he===void 0&&(he=[],f.set(se,he));let ee=D.textures;if(he.length!==ee.length||he[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Me=ee.length;$<Me;$++)he[$]=i.COLOR_ATTACHMENT0+$;he.length=ee.length,xe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,xe=!0);xe&&i.drawBuffers(he)}function wt(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Qe={[ys]:i.FUNC_ADD,[kp]:i.FUNC_SUBTRACT,[zp]:i.FUNC_REVERSE_SUBTRACT};Qe[Hp]=i.MIN,Qe[Vp]=i.MAX;let L={[Gp]:i.ZERO,[Wp]:i.ONE,[Xp]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[$p]:i.SRC_ALPHA_SATURATE,[Kp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[qp]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[Zp]:i.ONE_MINUS_DST_ALPHA,[jp]:i.CONSTANT_COLOR,[Qp]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[tm]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(D,se,he,xe,ee,$,Me,Ve,Mt,ut){if(D===es){x===!0&&(Se(i.BLEND),x=!1);return}if(x===!1&&(ne(i.BLEND),x=!0),D!==Bp){if(D!==g||ut!==v){if((p!==ys||M!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,M=ys),ut)switch(D){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,w=null,C=null,_=null,A.set(0,0,0),P=0,g=D,v=ut}return}ee=ee||se,$=$||he,Me=Me||xe,(se!==p||ee!==M)&&(i.blendEquationSeparate(Qe[se],Qe[ee]),p=se,M=ee),(he!==T||xe!==w||$!==C||Me!==_)&&(i.blendFuncSeparate(L[he],L[xe],L[$],L[Me]),T=he,w=xe,C=$,_=Me),(Ve.equals(A)===!1||Mt!==P)&&(i.blendColor(Ve.r,Ve.g,Ve.b,Mt),A.copy(Ve),P=Mt),g=D,v=!1}function Le(D,se){D.side===Wn?Se(i.CULL_FACE):ne(i.CULL_FACE);let he=D.side===fn;se&&(he=!he),lt(he),D.blending===Zs&&D.transparent===!1?vt(es):vt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;a.setTest(xe),xe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function Re(D){D!==Up?(ne(i.CULL_FACE),D!==I&&(D===Eu?i.cullFace(i.BACK):D===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),I=D}function Tt(D){D!==z&&(q&&i.lineWidth(D),z=D)}function _e(D,se,he){D?(ne(i.POLYGON_OFFSET_FILL),(H!==se||O!==he)&&(i.polygonOffset(se,he),H=se,O=he)):Se(i.POLYGON_OFFSET_FILL)}function Ze(D){D?ne(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function Yt(D){D===void 0&&(D=i.TEXTURE0+K-1),le!==D&&(i.activeTexture(D),le=D)}function Ut(D,se,he){he===void 0&&(le===null?he=i.TEXTURE0+K-1:he=le);let xe=de[he];xe===void 0&&(xe={type:void 0,texture:void 0},de[he]=xe),(xe.type!==D||xe.texture!==se)&&(le!==he&&(i.activeTexture(he),le=he),i.bindTexture(D,se||oe[D]),xe.type=D,xe.texture=se)}function R(){let D=de[le];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){Xe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Xe.copy(D))}function Ue(D){Ke.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ke.copy(D))}function Te(D,se){let he=c.get(se);he===void 0&&(he=new WeakMap,c.set(se,he));let xe=he.get(D);xe===void 0&&(xe=i.getUniformBlockIndex(se,D.name),he.set(D,xe))}function fe(D,se){let xe=c.get(se).get(D);l.get(se)!==xe&&(i.uniformBlockBinding(se,xe,D.__bindingPointIndex),l.set(se,xe))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,de={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,T=null,w=null,M=null,C=null,_=null,A=new Ie(0,0,0),P=0,v=!1,S=null,I=null,z=null,H=null,O=null,Xe.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Se,bindFramebuffer:Ae,drawBuffers:Pe,useProgram:wt,setBlending:vt,setMaterial:Le,setFlipSided:lt,setCullFace:Re,setLineWidth:Tt,setPolygonOffset:_e,setScissorTest:Ze,activeTexture:Yt,bindTexture:Ut,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:we,texImage3D:ie,updateUBOMapping:Te,uniformBlockBinding:fe,texStorage2D:ae,texStorage3D:be,texSubImage2D:J,texSubImage3D:j,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ee,scissor:me,viewport:Ue,reset:qe}}function jM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return d?new OffscreenCanvas(R,y):zr("canvas")}function x(R,y,k){let J=1,j=Ut(R);if((j.width>k||j.height>k)&&(J=k/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*j.width),Ee=Math.floor(J*j.height);u===void 0&&(u=m(Z,Ee));let ae=y?m(Z,Ee):u;return ae.width=Z,ae.height=Ee,ae.getContext("2d").drawImage(R,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+Ee+")."),ae}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,y,k,J,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=y;if(y===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),y===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),y===i.RGBA){let Ee=j?Xo:st.getTransfer(J);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=Ee===dt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(R,y){let k;return R?y===null||y===ws||y===eo?k=i.DEPTH24_STENCIL8:y===Xn?k=i.DEPTH32F_STENCIL8:y===jr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ws||y===eo?k=i.DEPTH_COMPONENT24:y===Xn?k=i.DEPTH_COMPONENT32F:y===jr&&(k=i.DEPTH_COMPONENT16),k}function C(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==hn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function _(R){let y=R.target;y.removeEventListener("dispose",_),P(y),y.isVideoTexture&&h.delete(y)}function A(R){let y=R.target;y.removeEventListener("dispose",A),S(y)}function P(R){let y=n.get(R);if(y.__webglInit===void 0)return;let k=R.source,J=f.get(k);if(J){let j=J[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&v(R),Object.keys(J).length===0&&f.delete(k)}n.remove(R)}function v(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let k=R.source,J=f.get(k);delete J[y.__cacheKey],o.memory.textures--}function S(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let j=0;j<y.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[J][j]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=R.textures;for(let J=0,j=k.length;J<j;J++){let Z=n.get(k[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[J])}n.remove(R)}let I=0;function z(){I=0}function H(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function O(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function K(R,y){let k=n.get(R);if(R.isVideoTexture&&Ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(k,R,y);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function q(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){oe(k,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function Q(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){oe(k,R,y);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function X(R,y){let k=n.get(R);if(R.version>0&&k.__version!==R.version){ne(k,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let le={[vs]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},de={[jt]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ye={[_m]:i.NEVER,[wm]:i.ALWAYS,[ym]:i.LESS,[Gu]:i.LEQUAL,[vm]:i.EQUAL,[Sm]:i.GEQUAL,[Mm]:i.GREATER,[bm]:i.NOTEQUAL};function ze(R,y){if(y.type===Xn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===hn||y.magFilter===$r||y.magFilter===or||y.magFilter===ui||y.minFilter===hn||y.minFilter===$r||y.minFilter===or||y.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,le[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,le[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,le[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,de[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==or&&y.minFilter!==ui||y.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Xe(R,y){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",_));let J=y.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let Z=O(y);if(Z!==R.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[Z].usedTimes++;let Ee=j[R.__cacheKey];Ee!==void 0&&(j[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&v(y)),R.__cacheKey=Z,R.__webglTexture=j[Z].texture}return k}function Ke(R,y,k){return Math.floor(Math.floor(R/k)/y)}function Y(R,y,k,J){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,J,y.data);else{Z.sort((ie,me)=>ie.start-me.start);let Ee=0;for(let ie=1;ie<Z.length;ie++){let me=Z[Ee],Ue=Z[ie],Te=me.start+me.count,fe=Ke(Ue.start,y.width,4),qe=Ke(me.start,y.width,4);Ue.start<=Te+1&&fe===qe&&Ke(Ue.start+Ue.count-1,y.width,4)===fe?me.count=Math.max(me.count,Ue.start+Ue.count-me.start):(++Ee,Z[Ee]=Ue)}Z.length=Ee+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ie=0,me=Z.length;ie<me;ie++){let Ue=Z[ie],Te=Math.floor(Ue.start/4),fe=Math.ceil(Ue.count/4),qe=Te%y.width,D=Math.floor(Te/y.width),se=fe,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,qe,D,se,he,k,J,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function oe(R,y,k){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let j=Xe(R,y),Z=y.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+k);let Ee=n.get(Z);if(Z.version!==Ee.__version||j===!0){t.activeTexture(i.TEXTURE0+k);let ae=st.getPrimaries(st.workingColorSpace),be=y.colorSpace===ns?null:st.getPrimaries(y.colorSpace),we=y.colorSpace===ns||ae===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ie=x(y.image,!1,s.maxTextureSize);ie=Yt(y,ie);let me=r.convert(y.format,y.colorSpace),Ue=r.convert(y.type),Te=w(y.internalFormat,me,Ue,y.colorSpace,y.isVideoTexture);ze(J,y);let fe,qe=y.mipmaps,D=y.isVideoTexture!==!0,se=Ee.__version===void 0||j===!0,he=Z.dataReady,xe=C(y,ie);if(y.isDepthTexture)Te=M(y.format===to,y.type),se&&(D?t.texStorage2D(i.TEXTURE_2D,1,Te,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Te,ie.width,ie.height,0,me,Ue,null));else if(y.isDataTexture)if(qe.length>0){D&&se&&t.texStorage2D(i.TEXTURE_2D,xe,Te,qe[0].width,qe[0].height);for(let ee=0,$=qe.length;ee<$;ee++)fe=qe[ee],D?he&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,fe.width,fe.height,me,Ue,fe.data):t.texImage2D(i.TEXTURE_2D,ee,Te,fe.width,fe.height,0,me,Ue,fe.data);y.generateMipmaps=!1}else D?(se&&t.texStorage2D(i.TEXTURE_2D,xe,Te,ie.width,ie.height),he&&Y(y,ie,me,Ue)):t.texImage2D(i.TEXTURE_2D,0,Te,ie.width,ie.height,0,me,Ue,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Te,qe[0].width,qe[0].height,ie.depth);for(let ee=0,$=qe.length;ee<$;ee++)if(fe=qe[ee],y.format!==Ln)if(me!==null)if(D){if(he)if(y.layerUpdates.size>0){let Me=$u(fe.width,fe.height,y.format,y.type);for(let Ve of y.layerUpdates){let Mt=fe.data.subarray(Ve*Me/fe.data.BYTES_PER_ELEMENT,(Ve+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ve,fe.width,fe.height,1,me,Mt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,fe.width,fe.height,ie.depth,me,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Te,fe.width,fe.height,ie.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,fe.width,fe.height,ie.depth,me,Ue,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Te,fe.width,fe.height,ie.depth,0,me,Ue,fe.data)}else{D&&se&&t.texStorage2D(i.TEXTURE_2D,xe,Te,qe[0].width,qe[0].height);for(let ee=0,$=qe.length;ee<$;ee++)fe=qe[ee],y.format!==Ln?me!==null?D?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Te,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?he&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,fe.width,fe.height,me,Ue,fe.data):t.texImage2D(i.TEXTURE_2D,ee,Te,fe.width,fe.height,0,me,Ue,fe.data)}else if(y.isDataArrayTexture)if(D){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Te,ie.width,ie.height,ie.depth),he)if(y.layerUpdates.size>0){let ee=$u(ie.width,ie.height,y.format,y.type);for(let $ of y.layerUpdates){let Me=ie.data.subarray($*ee/ie.data.BYTES_PER_ELEMENT,($+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ie.width,ie.height,1,me,Ue,Me)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,Ue,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,ie.width,ie.height,ie.depth,0,me,Ue,ie.data);else if(y.isData3DTexture)D?(se&&t.texStorage3D(i.TEXTURE_3D,xe,Te,ie.width,ie.height,ie.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,Ue,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Te,ie.width,ie.height,ie.depth,0,me,Ue,ie.data);else if(y.isFramebufferTexture){if(se)if(D)t.texStorage2D(i.TEXTURE_2D,xe,Te,ie.width,ie.height);else{let ee=ie.width,$=ie.height;for(let Me=0;Me<xe;Me++)t.texImage2D(i.TEXTURE_2D,Me,Te,ee,$,0,me,Ue,null),ee>>=1,$>>=1}}else if(qe.length>0){if(D&&se){let ee=Ut(qe[0]);t.texStorage2D(i.TEXTURE_2D,xe,Te,ee.width,ee.height)}for(let ee=0,$=qe.length;ee<$;ee++)fe=qe[ee],D?he&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,me,Ue,fe):t.texImage2D(i.TEXTURE_2D,ee,Te,me,Ue,fe);y.generateMipmaps=!1}else if(D){if(se){let ee=Ut(ie);t.texStorage2D(i.TEXTURE_2D,xe,Te,ee.width,ee.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ue,ie)}else t.texImage2D(i.TEXTURE_2D,0,Te,me,Ue,ie);g(y)&&p(J),Ee.__version=Z.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ne(R,y,k){if(y.image.length!==6)return;let J=Xe(R,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let Z=n.get(j);if(j.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let Ee=st.getPrimaries(st.workingColorSpace),ae=y.colorSpace===ns?null:st.getPrimaries(y.colorSpace),be=y.colorSpace===ns||Ee===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let we=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,me=[];for(let $=0;$<6;$++)!we&&!ie?me[$]=x(y.image[$],!0,s.maxCubemapSize):me[$]=ie?y.image[$].image:y.image[$],me[$]=Yt(y,me[$]);let Ue=me[0],Te=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),qe=w(y.internalFormat,Te,fe,y.colorSpace),D=y.isVideoTexture!==!0,se=Z.__version===void 0||J===!0,he=j.dataReady,xe=C(y,Ue);ze(i.TEXTURE_CUBE_MAP,y);let ee;if(we){D&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,qe,Ue.width,Ue.height);for(let $=0;$<6;$++){ee=me[$].mipmaps;for(let Me=0;Me<ee.length;Me++){let Ve=ee[Me];y.format!==Ln?Te!==null?D?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Ve.width,Ve.height,Te,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,qe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Ve.width,Ve.height,Te,fe,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,qe,Ve.width,Ve.height,0,Te,fe,Ve.data)}}}else{if(ee=y.mipmaps,D&&se){ee.length>0&&xe++;let $=Ut(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,qe,$.width,$.height)}for(let $=0;$<6;$++)if(ie){D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,me[$].width,me[$].height,Te,fe,me[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,me[$].width,me[$].height,0,Te,fe,me[$].data);for(let Me=0;Me<ee.length;Me++){let Mt=ee[Me].image[$].image;D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,Mt.width,Mt.height,Te,fe,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,qe,Mt.width,Mt.height,0,Te,fe,Mt.data)}}else{D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Te,fe,me[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,Te,fe,me[$]);for(let Me=0;Me<ee.length;Me++){let Ve=ee[Me];D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,Te,fe,Ve.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,qe,Te,fe,Ve.image[$])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Se(R,y,k,J,j,Z){let Ee=r.convert(k.format,k.colorSpace),ae=r.convert(k.type),be=w(k.internalFormat,Ee,ae,k.colorSpace),we=n.get(y),ie=n.get(k);if(ie.__renderTarget=y,!we.__hasExternalTextures){let me=Math.max(1,y.width>>Z),Ue=Math.max(1,y.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Z,be,me,Ue,y.depth,0,Ee,ae,null):t.texImage2D(j,Z,be,me,Ue,0,Ee,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,ie.__webglTexture,0,Tt(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(R,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let J=y.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=M(y.stencilBuffer,j),Ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Tt(y);_e(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Z,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,R)}else{let J=y.textures;for(let j=0;j<J.length;j++){let Z=J[j],Ee=r.convert(Z.format,Z.colorSpace),ae=r.convert(Z.type),be=w(Z.internalFormat,Ee,ae,Z.colorSpace),we=Tt(y);k&&_e(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,be,y.width,y.height):_e(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,be,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);let j=J.__webglTexture,Z=Tt(y);if(y.depthTexture.format===kr)_e(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===to)_e(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function wt(R){let y=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=J}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?Pe(y.__webglFramebuffer[0],R):Pe(y.__webglFramebuffer,R)}else if(k){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),Ae(y.__webglDepthbuffer[J],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ae(y.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(R,y,k){let J=n.get(R);y!==void 0&&Se(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&wt(R)}function L(R){let y=R.texture,k=n.get(R),J=n.get(y);R.addEventListener("dispose",A);let j=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ee=j.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let be=0;be<y.mipmaps.length;be++)k.__webglFramebuffer[ae][be]=i.createFramebuffer()}else k.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)k.__webglFramebuffer[ae]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ae=0,be=j.length;ae<be;ae++){let we=n.get(j[ae]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&_e(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<j.length;ae++){let be=j[ae];k.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);let we=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),me=w(be.internalFormat,we,ie,be.colorSpace,R.isXRRenderTarget===!0),Ue=Tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ze(i.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Se(k.__webglFramebuffer[ae][be],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,be);else Se(k.__webglFramebuffer[ae],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ae=0,be=j.length;ae<be;ae++){let we=j[ae],ie=n.get(we),me=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),ze(me,we),Se(k.__webglFramebuffer,R,we,i.COLOR_ATTACHMENT0+ae,me,0),g(we)&&p(me)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),ze(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Se(k.__webglFramebuffer[be],R,y,i.COLOR_ATTACHMENT0,ae,be);else Se(k.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,ae,0);g(y)&&p(ae),t.unbindTexture()}R.depthBuffer&&wt(R)}function vt(R){let y=R.textures;for(let k=0,J=y.length;k<J;k++){let j=y[k];if(g(j)){let Z=T(R),Ee=n.get(j).__webglTexture;t.bindTexture(Z,Ee),p(Z),t.unbindTexture()}}}let Le=[],lt=[];function Re(R){if(R.samples>0){if(_e(R)===!1){let y=R.textures,k=R.width,J=R.height,j=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(R),ae=y.length>1;if(ae)for(let we=0;we<y.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let we=0;we<y.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let ie=n.get(y[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,j,i.NEAREST),l===!0&&(Le.length=0,lt.length=0,Le.push(i.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Le.push(Z),lt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let we=0;we<y.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let ie=n.get(y[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Tt(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ze(R){let y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Yt(R,y){let k=R.colorSpace,J=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Qt&&k!==ns&&(st.getTransfer(k)===dt?(J!==Ln||j!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=Qe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=_e}function QM(i,e){function t(n,s=ns){let r,o=st.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Qr)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Ln)return i.RGBA;if(n===kr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===ku)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===ya||n===va||n===Ma||n===ba)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===vc||n===Mc||n===bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===wc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===zc||n===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===Vc||n===Gc||n===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $c=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hi({vertexShader:eb,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new la(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=new uf,g={},p=t.getContextAttributes(),T=null,w=null,M=[],C=[],_=new Je,A=null,P=new Kt;P.viewport=new at;let v=new Kt;v.viewport=new at;let S=[P,v],I=new jl,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=M[Y];return oe===void 0&&(oe=new Gr,M[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=M[Y];return oe===void 0&&(oe=new Gr,M[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=M[Y];return oe===void 0&&(oe=new Gr,M[Y]=oe),oe.getHandSpace()};function O(Y){let oe=C.indexOf(Y.inputSource);if(oe===-1)return;let ne=M[oe];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,c||o),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<M.length;Y++){let oe=C[Y];oe!==null&&(C[Y]=null,M[Y].disconnect(oe))}z=null,H=null,x.reset();for(let Y in g)delete g[Y];e.setRenderTarget(T),d=null,f=null,u=null,s=null,w=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",K),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(s,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Se=null,Ae=null;p.depth&&(Ae=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?to:kr,Se=p.stencil?eo:ws);let Pe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=u.createProjectionLayer(Pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new wi(f.textureWidth,f.textureHeight,{format:Ln,type:fi,depthTexture:new oa(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new wi(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Y){for(let oe=0;oe<Y.removed.length;oe++){let ne=Y.removed[oe],Se=C.indexOf(ne);Se>=0&&(C[Se]=null,M[Se].disconnect(ne))}for(let oe=0;oe<Y.added.length;oe++){let ne=Y.added[oe],Se=C.indexOf(ne);if(Se===-1){for(let Pe=0;Pe<M.length;Pe++)if(Pe>=C.length){C.push(ne),Se=Pe;break}else if(C[Pe]===null){C[Pe]=ne,Se=Pe;break}if(Se===-1)break}let Ae=M[Se];Ae&&Ae.connect(ne)}}let Q=new N,X=new N;function le(Y,oe,ne){Q.setFromMatrixPosition(oe.matrixWorld),X.setFromMatrixPosition(ne.matrixWorld);let Se=Q.distanceTo(X),Ae=oe.projectionMatrix.elements,Pe=ne.projectionMatrix.elements,wt=Ae[14]/(Ae[10]-1),Qe=Ae[14]/(Ae[10]+1),L=(Ae[9]+1)/Ae[5],vt=(Ae[9]-1)/Ae[5],Le=(Ae[8]-1)/Ae[0],lt=(Pe[8]+1)/Pe[0],Re=wt*Le,Tt=wt*lt,_e=Se/(-Le+lt),Ze=_e*-Le;if(oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ze),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Yt=wt+_e,Ut=Qe+_e,R=Re-Ze,y=Tt+(Se-Ze),k=L*Qe/Ut*Yt,J=vt*Qe/Ut*Yt;Y.projectionMatrix.makePerspective(R,y,k,J,Yt,Ut),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function de(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,ne=Y.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),I.near=v.near=P.near=oe,I.far=v.far=P.far=ne,(z!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,H=I.far),I.layers.mask=Y.layers.mask|6,P.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;let Se=Y.parent,Ae=I.cameras;de(I,Se);for(let Pe=0;Pe<Ae.length;Pe++)de(Ae[Pe],Se);Ae.length===2?le(I,P,v):I.projectionMatrix.copy(P.projectionMatrix),ye(Y,I,Se)};function ye(Y,oe,ne){ne===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let ze=null;function Xe(Y,oe){if(h=oe.getViewerPose(c||o),m=oe,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Se=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,Se=!0);for(let Qe=0;Qe<ne.length;Qe++){let L=ne[Qe],vt=null;if(d!==null)vt=d.getViewport(L);else{let lt=u.getViewSubImage(f,L);vt=lt.viewport,Qe===0&&(e.setRenderTargetTextures(w,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(w))}let Le=S[Qe];Le===void 0&&(Le=new Kt,Le.layers.enable(Qe),Le.viewport=new at,S[Qe]=Le),Le.matrix.fromArray(L.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(L.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(vt.x,vt.y,vt.width,vt.height),Qe===0&&(I.matrix.copy(Le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Se===!0&&I.cameras.push(Le)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Qe=u.getDepthInformation(ne[0]);Qe&&Qe.isValid&&Qe.texture&&x.init(Qe,s.renderState)}if(Ae&&Ae.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Qe=0;Qe<ne.length;Qe++){let L=ne[Qe].camera;if(L){let vt=g[L];vt||(vt=new $c,g[L]=vt);let Le=u.getCameraImage(L);vt.sourceTexture=Le}}}for(let ne=0;ne<M.length;ne++){let Se=C[ne],Ae=M[ne];Se!==null&&Ae!==void 0&&Ae.update(Se,oe,c||o)}ze&&ze(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Ke=new Qm;Ke.setAnimationLoop(Xe),this.setAnimationLoop=function(Y){ze=Y},this.dispose=function(){}}},cr=new li,nb=new ke;function ib(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,T,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=e.get(p),w=T.envMap,M=T.envMapRotation;w&&(g.envMap.value=w,cr.copy(M),cr.x*=-1,cr.y*=-1,cr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),g.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(cr)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,w){let M=w.program;n.uniformBlockBinding(T,M)}function c(T,w){let M=s[T.id];M===void 0&&(m(T),M=h(T),s[T.id]=M,T.addEventListener("dispose",g));let C=w.program;n.updateUBOMapping(T,C);let _=e.render.frame;r[T.id]!==_&&(f(T),r[T.id]=_)}function h(T){let w=u();T.__bindingPointIndex=w;let M=i.createBuffer(),C=T.__size,_=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let w=s[T.id],M=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=M.length;_<A;_++){let P=Array.isArray(M[_])?M[_]:[M[_]];for(let v=0,S=P.length;v<S;v++){let I=P[v];if(d(I,_,v,C)===!0){let z=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],O=0;for(let K=0;K<H.length;K++){let q=H[K],Q=x(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,z+O,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,w,M,C){let _=T.value,A=w+"_"+M;if(C[A]===void 0)return typeof _=="number"||typeof _=="boolean"?C[A]=_:C[A]=_.clone(),!0;{let P=C[A];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return C[A]=_,!0}else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function m(T){let w=T.uniforms,M=0,C=16;for(let A=0,P=w.length;A<P;A++){let v=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,I=v.length;S<I;S++){let z=v[S],H=Array.isArray(z.value)?z.value:[z.value];for(let O=0,K=H.length;O<K;O++){let q=H[O],Q=x(q),X=M%C,le=X%Q.boundary,de=X+le;M+=le,de!==0&&C-de<Q.storage&&(M+=C-de),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=Q.storage}}}let _=M%C;return _>0&&(M+=C-_),T.__size=M,T.__cache={},this}function x(T){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function g(T){let w=T.target;w.removeEventListener("dispose",g);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var jc=class{constructor(e={}){let{canvas:t=Tm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=zt;let _=0,A=0,P=null,v=-1,S=null,I=new at,z=new at,H=null,O=new Ie(0),K=0,q=t.width,Q=t.height,X=1,le=null,de=null,ye=new at(0,0,q,Q),ze=new at(0,0,q,Q),Xe=!1,Ke=new qr,Y=!1,oe=!1,ne=new ke,Se=new N,Ae=new at,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Qe(){return P===null?X:1}let L=n;function vt(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),L===null){let U="webgl2";if(L=vt(U,b),L===null)throw vt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Le,lt,Re,Tt,_e,Ze,Yt,Ut,R,y,k,J,j,Z,Ee,ae,be,we,ie,me,Ue,Te,fe,qe;function D(){Le=new bv(L),Le.init(),Te=new QM(L,Le),lt=new mv(L,Le,e,Te),Re=new $M(L,Le),lt.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),Tt=new Tv(L),_e=new BM,Ze=new jM(L,Le,Re,_e,lt,Te,Tt),Yt=new xv(M),Ut=new Mv(M),R=new Px(L),fe=new dv(L,R),y=new Sv(L,R,Tt,fe),k=new Ev(L,y,R,Tt),ie=new Av(L,lt,Ze),ae=new gv(_e),J=new OM(M,Yt,Ut,Le,lt,fe,ae),j=new ib(M,_e),Z=new zM,Ee=new qM(Le),we=new fv(M,Yt,Ut,Re,k,d,l),be=new KM(M,k,lt),qe=new sb(L,Tt,lt,Re),me=new pv(L,Le,Tt),Ue=new wv(L,Le,Tt),Tt.programs=J.programs,M.capabilities=lt,M.extensions=Le,M.properties=_e,M.renderLists=Z,M.shadowMap=be,M.state=Re,M.info=Tt}D();let se=new ff(M,L);this.xr=se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=Le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(q,Q,!1))},this.getSize=function(b){return b.set(q,Q)},this.setSize=function(b,U,V=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Q=U,t.width=Math.floor(b*X),t.height=Math.floor(U*X),V===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(q*X,Q*X).floor()},this.setDrawingBufferSize=function(b,U,V){q=b,Q=U,X=V,t.width=Math.floor(b*V),t.height=Math.floor(U*V),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,U,V,G){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,U,V,G),Re.viewport(I.copy(ye).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(ze)},this.setScissor=function(b,U,V,G){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,U,V,G),Re.scissor(z.copy(ze).multiplyScalar(X).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(b){Re.setScissorTest(Xe=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,V=!0){let G=0;if(b){let F=!1;if(P!==null){let te=P.texture.format;F=te===_c||te===xc||te===gc}if(F){let te=P.texture.type,pe=te===fi||te===ws||te===jr||te===eo||te===dc||te===pc,ve=we.getClearColor(),ge=we.getClearAlpha(),Ne=ve.r,Fe=ve.g,Ce=ve.b;pe?(m[0]=Ne,m[1]=Fe,m[2]=Ce,m[3]=ge,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Ne,x[1]=Fe,x[2]=Ce,x[3]=ge,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}U&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),we.dispose(),Z.dispose(),Ee.dispose(),_e.dispose(),Yt.dispose(),Ut.dispose(),k.dispose(),fe.dispose(),qe.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",vi),se.removeEventListener("sessionend",Wd),ks.stop()};function he(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let b=Tt.autoReset,U=be.enabled,V=be.autoUpdate,G=be.needsUpdate,F=be.type;D(),Tt.autoReset=b,be.enabled=U,be.autoUpdate=V,be.needsUpdate=G,be.type=F}function ee(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){let U=b.target;U.removeEventListener("dispose",$),Me(U)}function Me(b){Ve(b),_e.remove(b)}function Ve(b){let U=_e.get(b).programs;U!==void 0&&(U.forEach(function(V){J.releaseProgram(V)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,V,G,F,te){U===null&&(U=Pe);let pe=F.isMesh&&F.matrixWorld.determinant()<0,ve=S0(b,U,V,G,F);Re.setMaterial(G,pe);let ge=V.index,Ne=1;if(G.wireframe===!0){if(ge=y.getWireframeAttribute(V),ge===void 0)return;Ne=2}let Fe=V.drawRange,Ce=V.attributes.position,it=Fe.start*Ne,mt=(Fe.start+Fe.count)*Ne;te!==null&&(it=Math.max(it,te.start*Ne),mt=Math.min(mt,(te.start+te.count)*Ne)),ge!==null?(it=Math.max(it,0),mt=Math.min(mt,ge.count)):Ce!=null&&(it=Math.max(it,0),mt=Math.min(mt,Ce.count));let Pt=mt-it;if(Pt<0||Pt===1/0)return;fe.setup(F,G,ve,V,ge);let St,yt=me;if(ge!==null&&(St=R.get(ge),yt=Ue,yt.setIndex(St)),F.isMesh)G.wireframe===!0?(Re.setLineWidth(G.wireframeLinewidth*Qe()),yt.setMode(L.LINES)):yt.setMode(L.TRIANGLES);else if(F.isLine){let De=G.linewidth;De===void 0&&(De=1),Re.setLineWidth(De*Qe()),F.isLineSegments?yt.setMode(L.LINES):F.isLineLoop?yt.setMode(L.LINE_LOOP):yt.setMode(L.LINE_STRIP)}else F.isPoints?yt.setMode(L.POINTS):F.isSprite&&yt.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))yt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let De=F._multiDrawStarts,Rt=F._multiDrawCounts,ot=F._multiDrawCount,An=ge?R.get(ge).bytesPerElement:1,br=_e.get(G).currentProgram.getUniforms();for(let En=0;En<ot;En++)br.setValue(L,"_gl_DrawID",En),yt.render(De[En]/An,Rt[En])}else if(F.isInstancedMesh)yt.renderInstances(it,Pt,F.count);else if(V.isInstancedBufferGeometry){let De=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Rt=Math.min(V.instanceCount,De);yt.renderInstances(it,Pt,Rt)}else yt.render(it,Pt)};function Mt(b,U,V){b.transparent===!0&&b.side===Wn&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,ll(b,U,V),b.side=ai,b.needsUpdate=!0,ll(b,U,V),b.side=Wn):ll(b,U,V)}this.compile=function(b,U,V=null){V===null&&(V=b),p=Ee.get(V),p.init(U),w.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==V&&b.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let G=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let te=F.material;if(te)if(Array.isArray(te))for(let pe=0;pe<te.length;pe++){let ve=te[pe];Mt(ve,V,F),G.add(ve)}else Mt(te,V,F),G.add(te)}),p=w.pop(),G},this.compileAsync=function(b,U,V=null){let G=this.compile(b,U,V);return new Promise(F=>{function te(){if(G.forEach(function(pe){_e.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){F(b);return}setTimeout(te,10)}Le.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ut=null;function zi(b){ut&&ut(b)}function vi(){ks.stop()}function Wd(){ks.start()}let ks=new Qm;ks.setAnimationLoop(zi),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(b){ut=b,se.setAnimationLoop(b),b===null?ks.stop():ks.start()},se.addEventListener("sessionstart",vi),se.addEventListener("sessionend",Wd),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,U,P),p=Ee.get(b,w.length),p.init(U),w.push(p),ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ke.setFromProjectionMatrix(ne,ri,U.reversedDepth),oe=this.localClippingEnabled,Y=ae.init(this.clippingPlanes,oe),g=Z.get(b,T.length),g.init(),T.push(g),se.enabled===!0&&se.isPresenting===!0){let te=M.xr.getDepthSensingMesh();te!==null&&Hh(te,U,-1/0,M.sortObjects)}Hh(b,U,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(le,de),wt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,wt&&we.addToRenderList(g,b),this.info.render.frame++,Y===!0&&ae.beginShadows();let V=p.state.shadowsArray;be.render(V,b,U),Y===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,F=g.transmissive;if(p.setupLights(),U.isArrayCamera){let te=U.cameras;if(F.length>0)for(let pe=0,ve=te.length;pe<ve;pe++){let ge=te[pe];qd(G,F,b,ge)}wt&&we.render(b);for(let pe=0,ve=te.length;pe<ve;pe++){let ge=te[pe];Xd(g,b,ge,ge.viewport)}}else F.length>0&&qd(G,F,b,U),wt&&we.render(b),Xd(g,b,U);P!==null&&A===0&&(Ze.updateMultisampleRenderTarget(P),Ze.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(M,b,U),fe.resetDefaultState(),v=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],Y===!0&&ae.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function Hh(b,U,V,G){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ke.intersectsSprite(b)){G&&Ae.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);let pe=k.update(b),ve=b.material;ve.visible&&g.push(b,pe,ve,V,Ae.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ke.intersectsObject(b))){let pe=k.update(b),ve=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ae.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ae.copy(pe.boundingSphere.center)),Ae.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(ve)){let ge=pe.groups;for(let Ne=0,Fe=ge.length;Ne<Fe;Ne++){let Ce=ge[Ne],it=ve[Ce.materialIndex];it&&it.visible&&g.push(b,pe,it,V,Ae.z,Ce)}}else ve.visible&&g.push(b,pe,ve,V,Ae.z,null)}}let te=b.children;for(let pe=0,ve=te.length;pe<ve;pe++)Hh(te[pe],U,V,G)}function Xd(b,U,V,G){let F=b.opaque,te=b.transmissive,pe=b.transparent;p.setupLightsView(V),Y===!0&&ae.setGlobalState(M.clippingPlanes,V),G&&Re.viewport(I.copy(G)),F.length>0&&al(F,U,V),te.length>0&&al(te,U,V),pe.length>0&&al(pe,U,V),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function qd(b,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new wi(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Qr:fi,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let te=p.state.transmissionRenderTarget[G.id],pe=G.viewport||I;te.setSize(pe.z*M.transmissionResolutionScale,pe.w*M.transmissionResolutionScale);let ve=M.getRenderTarget(),ge=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(te),M.getClearColor(O),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),wt&&we.render(V);let Fe=M.toneMapping;M.toneMapping=ts;let Ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Y===!0&&ae.setGlobalState(M.clippingPlanes,G),al(b,V,G),Ze.updateMultisampleRenderTarget(te),Ze.updateRenderTargetMipmap(te),Le.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,Pt=U.length;mt<Pt;mt++){let St=U[mt],yt=St.object,De=St.geometry,Rt=St.material,ot=St.group;if(Rt.side===Wn&&yt.layers.test(G.layers)){let An=Rt.side;Rt.side=fn,Rt.needsUpdate=!0,Yd(yt,V,G,De,Rt,ot),Rt.side=An,Rt.needsUpdate=!0,it=!0}}it===!0&&(Ze.updateMultisampleRenderTarget(te),Ze.updateRenderTargetMipmap(te))}M.setRenderTarget(ve,ge,Ne),M.setClearColor(O,K),Ce!==void 0&&(G.viewport=Ce),M.toneMapping=Fe}function al(b,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,te=b.length;F<te;F++){let pe=b[F],ve=pe.object,ge=pe.geometry,Ne=pe.group,Fe=pe.material;Fe.allowOverride===!0&&G!==null&&(Fe=G),ve.layers.test(V.layers)&&Yd(ve,U,V,ge,Fe,Ne)}}function Yd(b,U,V,G,F,te){b.onBeforeRender(M,U,V,G,F,te),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(M,U,V,G,b,te),F.transparent===!0&&F.side===Wn&&F.forceSinglePass===!1?(F.side=fn,F.needsUpdate=!0,M.renderBufferDirect(V,U,G,F,b,te),F.side=ai,F.needsUpdate=!0,M.renderBufferDirect(V,U,G,F,b,te),F.side=Wn):M.renderBufferDirect(V,U,G,F,b,te),b.onAfterRender(M,U,V,G,F,te)}function ll(b,U,V){U.isScene!==!0&&(U=Pe);let G=_e.get(b),F=p.state.lights,te=p.state.shadowsArray,pe=F.state.version,ve=J.getParameters(b,F.state,te,U,V),ge=J.getProgramCacheKey(ve),Ne=G.programs;G.environment=b.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(b.isMeshStandardMaterial?Ut:Yt).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",$),Ne=new Map,G.programs=Ne);let Fe=Ne.get(ge);if(Fe!==void 0){if(G.currentProgram===Fe&&G.lightsStateVersion===pe)return Kd(b,ve),Fe}else ve.uniforms=J.getUniforms(b),b.onBeforeCompile(ve,M),Fe=J.acquireProgram(ve,ge),Ne.set(ge,Fe),G.uniforms=ve.uniforms;let Ce=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=ae.uniform),Kd(b,ve),G.needsLights=T0(b),G.lightsStateVersion=pe,G.needsLights&&(Ce.ambientLightColor.value=F.state.ambient,Ce.lightProbe.value=F.state.probe,Ce.directionalLights.value=F.state.directional,Ce.directionalLightShadows.value=F.state.directionalShadow,Ce.spotLights.value=F.state.spot,Ce.spotLightShadows.value=F.state.spotShadow,Ce.rectAreaLights.value=F.state.rectArea,Ce.ltc_1.value=F.state.rectAreaLTC1,Ce.ltc_2.value=F.state.rectAreaLTC2,Ce.pointLights.value=F.state.point,Ce.pointLightShadows.value=F.state.pointShadow,Ce.hemisphereLights.value=F.state.hemi,Ce.directionalShadowMap.value=F.state.directionalShadowMap,Ce.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ce.spotShadowMap.value=F.state.spotShadowMap,Ce.spotLightMatrix.value=F.state.spotLightMatrix,Ce.spotLightMap.value=F.state.spotLightMap,Ce.pointShadowMap.value=F.state.pointShadowMap,Ce.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Fe,G.uniformsList=null,Fe}function Zd(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=ro.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Kd(b,U){let V=_e.get(b);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function S0(b,U,V,G,F){U.isScene!==!0&&(U=Pe),Ze.resetTextureUnits();let te=U.fog,pe=G.isMeshStandardMaterial?U.environment:null,ve=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qt,ge=(G.isMeshStandardMaterial?Ut:Yt).get(G.envMap||pe),Ne=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Fe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!V.morphAttributes.position,it=!!V.morphAttributes.normal,mt=!!V.morphAttributes.color,Pt=ts;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Pt=M.toneMapping);let St=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=St!==void 0?St.length:0,De=_e.get(G),Rt=p.state.lights;if(Y===!0&&(oe===!0||b!==S)){let an=b===S&&G.id===v;ae.setState(G,b,an)}let ot=!1;G.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Rt.state.version||De.outputColorSpace!==ve||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==ge||G.fog===!0&&De.fog!==te||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ae.numPlanes||De.numIntersection!==ae.numIntersection)||De.vertexAlphas!==Ne||De.vertexTangents!==Fe||De.morphTargets!==Ce||De.morphNormals!==it||De.morphColors!==mt||De.toneMapping!==Pt||De.morphTargetsCount!==yt)&&(ot=!0):(ot=!0,De.__version=G.version);let An=De.currentProgram;ot===!0&&(An=ll(G,U,F));let br=!1,En=!1,Do=!1,Ct=An.getUniforms(),kn=De.uniforms;if(Re.useProgram(An.program)&&(br=!0,En=!0,Do=!0),G.id!==v&&(v=G.id,En=!0),br||S!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ct.setValue(L,"projectionMatrix",b.projectionMatrix),Ct.setValue(L,"viewMatrix",b.matrixWorldInverse);let gn=Ct.map.cameraPosition;gn!==void 0&&gn.setValue(L,Se.setFromMatrixPosition(b.matrixWorld)),lt.logarithmicDepthBuffer&&Ct.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ct.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,En=!0,Do=!0)}if(F.isSkinnedMesh){Ct.setOptional(L,F,"bindMatrix"),Ct.setOptional(L,F,"bindMatrixInverse");let an=F.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ct.setValue(L,"boneTexture",an.boneTexture,Ze))}F.isBatchedMesh&&(Ct.setOptional(L,F,"batchingTexture"),Ct.setValue(L,"batchingTexture",F._matricesTexture,Ze),Ct.setOptional(L,F,"batchingIdTexture"),Ct.setValue(L,"batchingIdTexture",F._indirectTexture,Ze),Ct.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Ct.setValue(L,"batchingColorTexture",F._colorsTexture,Ze));let zn=V.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ie.update(F,V,An),(En||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,Ct.setValue(L,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(kn.envMap.value=ge,kn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(kn.envMapIntensity.value=U.environmentIntensity),En&&(Ct.setValue(L,"toneMappingExposure",M.toneMappingExposure),De.needsLights&&w0(kn,Do),te&&G.fog===!0&&j.refreshFogUniforms(kn,te),j.refreshMaterialUniforms(kn,G,X,Q,p.state.transmissionRenderTarget[b.id]),ro.upload(L,Zd(De),kn,Ze)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ro.upload(L,Zd(De),kn,Ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ct.setValue(L,"center",F.center),Ct.setValue(L,"modelViewMatrix",F.modelViewMatrix),Ct.setValue(L,"normalMatrix",F.normalMatrix),Ct.setValue(L,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let an=G.uniformsGroups;for(let gn=0,Vh=an.length;gn<Vh;gn++){let zs=an[gn];qe.update(zs,An),qe.bind(zs,An)}}return An}function w0(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function T0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,U,V){let G=_e.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),_e.get(b.texture).__webglTexture=U,_e.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let V=_e.get(b);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let A0=L.createFramebuffer();this.setRenderTarget=function(b,U=0,V=0){P=b,_=U,A=V;let G=!0,F=null,te=!1,pe=!1;if(b){let ge=_e.get(b);if(ge.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(ge.__webglFramebuffer===void 0)Ze.setupRenderTarget(b);else if(ge.__hasExternalTextures)Ze.rebindTextures(b,_e.get(b.texture).__webglTexture,_e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ce=b.depthTexture;if(ge.__boundDepthTexture!==Ce){if(Ce!==null&&_e.has(Ce)&&(b.width!==Ce.image.width||b.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(b)}}let Ne=b.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(pe=!0);let Fe=_e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?F=Fe[U][V]:F=Fe[U],te=!0):b.samples>0&&Ze.useMultisampledRTT(b)===!1?F=_e.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?F=Fe[V]:F=Fe,I.copy(b.viewport),z.copy(b.scissor),H=b.scissorTest}else I.copy(ye).multiplyScalar(X).floor(),z.copy(ze).multiplyScalar(X).floor(),H=Xe;if(V!==0&&(F=A0),Re.bindFramebuffer(L.FRAMEBUFFER,F)&&G&&Re.drawBuffers(b,F),Re.viewport(I),Re.scissor(z),Re.setScissorTest(H),te){let ge=_e.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,V)}else if(pe){let ge=U;for(let Ne=0;Ne<b.textures.length;Ne++){let Fe=_e.get(b.textures[Ne]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ne,Fe.__webglTexture,V,ge)}}else if(b!==null&&V!==0){let ge=_e.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,V)}v=-1},this.readRenderTargetPixels=function(b,U,V,G,F,te,pe,ve=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge){Re.bindFramebuffer(L.FRAMEBUFFER,ge);try{let Ne=b.textures[ve],Fe=Ne.format,Ce=Ne.type;if(!lt.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-G&&V>=0&&V<=b.height-F&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(U,V,G,F,Te.convert(Fe),Te.convert(Ce),te))}finally{let Ne=P!==null?_e.get(P).__webglFramebuffer:null;Re.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(b,U,V,G,F,te,pe,ve=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge)if(U>=0&&U<=b.width-G&&V>=0&&V<=b.height-F){Re.bindFramebuffer(L.FRAMEBUFFER,ge);let Ne=b.textures[ve],Fe=Ne.format,Ce=Ne.type;if(!lt.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,te.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(U,V,G,F,Te.convert(Fe),Te.convert(Ce),0);let mt=P!==null?_e.get(P).__webglFramebuffer:null;Re.bindFramebuffer(L.FRAMEBUFFER,mt);let Pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Am(L,Pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,te),L.deleteBuffer(it),L.deleteSync(Pt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,V=0){let G=Math.pow(2,-V),F=Math.floor(b.image.width*G),te=Math.floor(b.image.height*G),pe=U!==null?U.x:0,ve=U!==null?U.y:0;Ze.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,pe,ve,F,te),Re.unbindTexture()};let E0=L.createFramebuffer(),R0=L.createFramebuffer();this.copyTextureToTexture=function(b,U,V=null,G=null,F=0,te=null){te===null&&(F!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=F,F=0):te=0);let pe,ve,ge,Ne,Fe,Ce,it,mt,Pt,St=b.isCompressedTexture?b.mipmaps[te]:b.image;if(V!==null)pe=V.max.x-V.min.x,ve=V.max.y-V.min.y,ge=V.isBox3?V.max.z-V.min.z:1,Ne=V.min.x,Fe=V.min.y,Ce=V.isBox3?V.min.z:0;else{let zn=Math.pow(2,-F);pe=Math.floor(St.width*zn),ve=Math.floor(St.height*zn),b.isDataArrayTexture?ge=St.depth:b.isData3DTexture?ge=Math.floor(St.depth*zn):ge=1,Ne=0,Fe=0,Ce=0}G!==null?(it=G.x,mt=G.y,Pt=G.z):(it=0,mt=0,Pt=0);let yt=Te.convert(U.format),De=Te.convert(U.type),Rt;U.isData3DTexture?(Ze.setTexture3D(U,0),Rt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ze.setTexture2DArray(U,0),Rt=L.TEXTURE_2D_ARRAY):(Ze.setTexture2D(U,0),Rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let ot=L.getParameter(L.UNPACK_ROW_LENGTH),An=L.getParameter(L.UNPACK_IMAGE_HEIGHT),br=L.getParameter(L.UNPACK_SKIP_PIXELS),En=L.getParameter(L.UNPACK_SKIP_ROWS),Do=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),L.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce);let Ct=b.isDataArrayTexture||b.isData3DTexture,kn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let zn=_e.get(b),an=_e.get(U),gn=_e.get(zn.__renderTarget),Vh=_e.get(an.__renderTarget);Re.bindFramebuffer(L.READ_FRAMEBUFFER,gn.__webglFramebuffer),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vh.__webglFramebuffer);for(let zs=0;zs<ge;zs++)Ct&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(b).__webglTexture,F,Ce+zs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,te,Pt+zs)),L.blitFramebuffer(Ne,Fe,pe,ve,it,mt,pe,ve,L.DEPTH_BUFFER_BIT,L.NEAREST);Re.bindFramebuffer(L.READ_FRAMEBUFFER,null),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||_e.has(b)){let zn=_e.get(b),an=_e.get(U);Re.bindFramebuffer(L.READ_FRAMEBUFFER,E0),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,R0);for(let gn=0;gn<ge;gn++)Ct?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zn.__webglTexture,F,Ce+gn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zn.__webglTexture,F),kn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,te,Pt+gn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,te),F!==0?L.blitFramebuffer(Ne,Fe,pe,ve,it,mt,pe,ve,L.COLOR_BUFFER_BIT,L.NEAREST):kn?L.copyTexSubImage3D(Rt,te,it,mt,Pt+gn,Ne,Fe,pe,ve):L.copyTexSubImage2D(Rt,te,it,mt,Ne,Fe,pe,ve);Re.bindFramebuffer(L.READ_FRAMEBUFFER,null),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else kn?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Rt,te,it,mt,Pt,pe,ve,ge,yt,De,St.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,te,it,mt,Pt,pe,ve,ge,yt,St.data):L.texSubImage3D(Rt,te,it,mt,Pt,pe,ve,ge,yt,De,St):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,te,it,mt,pe,ve,yt,De,St.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,te,it,mt,St.width,St.height,yt,St.data):L.texSubImage2D(L.TEXTURE_2D,te,it,mt,pe,ve,yt,De,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,ot),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,An),L.pixelStorei(L.UNPACK_SKIP_PIXELS,br),L.pixelStorei(L.UNPACK_SKIP_ROWS,En),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Do),te===0&&U.generateMipmaps&&L.generateMipmap(Rt),Re.unbindTexture()},this.copyTextureToTexture3D=function(b,U,V=null,G=null,F=0){return Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,V,G,F)},this.initRenderTarget=function(b){_e.get(b).__webglFramebuffer===void 0&&Ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ze.setTextureCube(b,0):b.isData3DTexture?Ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ze.setTexture2DArray(b,0):Ze.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){_=0,A=0,P=null,Re.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Oe(i,e,t,n,s,r,o,a,l=0,c="Detail"){let h=new It(new Zi(1,10,7),new Pn({color:a,roughness:.64}));return h.name=c,h.position.set(e,t,n),h.scale.set(s,r,o),h.rotation.z=l,i.add(h),h}function ao(i,e,t=0,n=0,s=0){let r=new bs;return r.name=e,r.position.set(t,n,s),i.add(r),r}function mf(i,e,t){let n=_=>e.flags.includes(_),s="#fff0d4",r=e.coat,o=e.mark,a=i.children.slice(),l=a.find(_=>_.name.startsWith("Head")),c=a.find(_=>_.name.startsWith("Tail")),h=t?1.14:.592,u=h*(e.leg-1)*.66,f=ao(i,"Spine"),d=ao(f,"Neck",0,l.position.y-.36,l.position.z-.11),m=ao(f,"TailBase",0,c.position.y,c.position.z),x=[],g=[],p=[],T=n("black")?r:s;i.traverse(_=>{if(!_.material)return;let A=_.material;A.name===e.base&&A.color.set(r),A.name==="Milk"&&n("black")&&A.color.set(r),A.name==="Points"&&A.color.set(o),(A.name==="Gem"||A.name==="Iris")&&(_.material=A.clone(),_.material.color.set(n("odd")&&_.position.x>0?"#eeac32":e.iris)),/^Eye|^Pupil|^Spark|^Amber/.test(_.name)&&p.push([_,_.scale.y])});for(let _ of l.children.slice())_.name.startsWith("Mask")&&!n("mask")&&_.removeFromParent(),_.name.startsWith("Ear")&&(_.scale.y*=e.ear,_.scale.x*=e.wide,n("fold")&&(_.rotation.z+=Math.sign(_.position.x)*.8,_.position.y-=.18),e.ear<.85&&e.base!=="Golden"&&(_.position.y-=.065),n("round")&&(_.rotation.z*=.35),n("curl")&&(_.rotation.x=-.64));l.scale.x*=e.width,n("heart")&&(l.scale.y*=1.065),(n("cheeks")||n("muzzle"))&&(l.scale.z*=.89);for(let _ of[-1,1]){let A=ao(l,_<0?"EarL":"EarR",_*.69,e.base==="Golden"?.47:.52,0);g.push(A);for(let P of l.children.slice())!P.isBone&&P.name.startsWith("Ear")&&Math.sign(P.position.x)===_&&(P.position.sub(A.position),A.add(P));if(n("lynx")&&Oe(A,_*.18,.635,0,.087,.28,.076,o,-_*.24),n("curl")&&Oe(A,_*.09,.48,-.17,.18,.12,.166,r),n("cheeks")&&Oe(l,_*.68,-.235,.409,.32,.21,.18,T),n("tan")&&Oe(l,_*.422,.339,.68,.161,.095,.086,e.name==="Dachshund"?"#eb9247":o,_*.1),n("brows")&&Oe(l,_*.424,.335,.697,.252,.099,.08,s,_*.24),n("maskdog")&&Oe(l,_*.426,.135,.595,.325,.369,.174,o,-_*.3),n("tabby"))for(let P=0;P<2;P++)Oe(l,_*(.821+P*.031),.22-P*.145,.473,.159,.036,.052,o,_*.33);if(n("spots"))for(let[P,v,S,I]of[[.69,.37,.43,.133],[.285,.53,.59,.08],[.824,-.164,.45,.073]])Oe(l,_*P,v*_*.06+v,S,I,I*.88,.089,o);if(n("wavy"))for(let P=0;P<4;P++)Oe(l,_*1.04,.37-.21*P,.23,.23,.183,.144,o);if(n("beard"))for(let P=0;P<3;P++)Oe(l,_*(.21+.14*P),-.37+.04*P,.669,.213,.272-.026*P,.166,n("tan")?o:s,_*.4)}if(n("blaze")&&Oe(l,0,.21,.699,.139,.483,.16,s),n("muzzle")&&Oe(l,0,-.246,.739,.486,.315,.165,o),n("tabby")||n("wrinkle"))for(let _=-1;_<=1;_++)Oe(l,.165*_,.537-.025*Math.abs(_),.625,.047,.167,.055,o,-_*.22);if(n("calico")&&(Oe(l,.46,.437,.444,.293,.244,.178,"#ea8635"),Oe(l,-.47,.32,.505,.251,.204,.168,o)),n("tuft")||n("top"))for(let _=-1;_<=1;_++)Oe(l,_*.13,.785,.16,.137,.221,.166,n("top")?s:r,-_*.41);if(n("mane")||n("curls"))for(let _=0;_<16;_++){let A=_*Math.PI/8;n("mane")&&Math.sin(A)>.28&&!n("curls")||Oe(l,.946*Math.cos(A),.754*Math.sin(A),.037,.23,.224,.331,Math.sin(A)<-.17?s:r)}if(n("curls"))for(let _=-3;_<=3;_++)Oe(l,_*.196,.777-.021*_*_,.31,.161,.17,.216,r);let w=t?1:.77;for(let _ of a){if(_===l){_.position.y+=u,_.position.z+=.23*(e.length-1),_.position.sub(d.position),d.add(_);continue}if(_===c){_.scale.multiplyScalar(e.tail),_.position.z-=w*(e.length-1),_.position.y+=u,_.position.sub(m.position),m.add(_);continue}/^(Paw|Boot|Toe)/.test(_.name)||(_.name.startsWith("Torso")&&(_.scale.z*=e.length,_.position.y+=u),/^(Chest|Bib)/.test(_.name)&&(_.position.y+=u,_.position.z+=w*(e.length-1)*.49),f.add(_))}if(n("bob")&&(c.clear(),Oe(c,0,.23,-.42,.24,.24,.27,o)),n("pom")&&Oe(c,1.34,.86,-.27,.26,.26,.26,r),n("plume"))for(let _=0;_<5;_++)Oe(c,1.21,.35+_*.19,-.42,.24,.29,.211,o);let M=a.find(_=>_.name==="Torso");if(n("saddle")&&Oe(M,0,.245,0,.71,.45,.91,"#302632"),n("ridge")&&Oe(M,0,.572,0,.108,.094,.591,o),n("spots")||n("calico"))for(let _ of[-1,1])for(let A=0;A<6;A++){let P=-.67+.246*A,v=.19*Math.cos(3*A);Oe(M,_*.68*Math.sqrt(1-P*P-v*v*2.4),v,P,.083,.109,.095,n("calico")&&A%2?"#db8230":o)}n("chest")&&Oe(f,0,h+u,.54*w,.396*w,.54*w,.287*w,s);for(let _ of a.filter(A=>A.name.startsWith("Boot"))){let A=_.position.z>0,P=_.position.x<0,v=A?1:-1,S=(A?"Fore":"Hind")+(P?"L":"R"),I=_.position.y*1.7*e.leg,z=ao(f,S,_.position.x,I,_.position.z+v*(e.length-1)*.65*w),H=ao(z,S+"Paw",0,-I*.73,0);for(let O of a.filter(K=>K.parent===i&&/^(Paw|Toe)/.test(K.name)&&K.position.x<0===P&&K.position.z>0===A))O.position.x-=_.position.x,O.position.y-=I*.27,O.position.z-=_.position.z,H.add(O);_.position.set(0,-I*.41,0),_.scale.y*=e.leg,z.add(_),x.push({hip:z,foot:H,phase:A===P?0:Math.PI,front:A,left:P,height:I})}return{mouth:l.children.filter(_=>/^(Smile|Tongue|Muzzle)/.test(_.name)).map(_=>[_,_.scale.y,_.position.y]),root:i,spine:f,neck:d,rump:m,legs:x,ears:g,eyes:p,head:l,tail:c,c:e,adult:t,dy:u}}var Ts=[["scarf","\u0E1C\u0E49\u0E32\u0E1E\u0E31\u0E19\u0E04\u0E2D",0,"\u0E04\u0E2D","heart"],["bow","\u0E42\u0E1A\u0E40\u0E0A\u0E2D\u0E23\u0E4C\u0E23\u0E35",60,"\u0E1C\u0E21","gift"],["hat","\u0E2B\u0E21\u0E27\u0E01\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C",120,"\u0E2B\u0E21\u0E27\u0E01","hat"],["crown","\u0E21\u0E07\u0E01\u0E38\u0E0E",160,"\u0E2B\u0E21\u0E27\u0E01","coin"],["beret","\u0E40\u0E1A\u0E40\u0E23\u0E15\u0E4C",80,"\u0E2B\u0E21\u0E27\u0E01","hat"],["flower","\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30",35,"\u0E1C\u0E21","heart"],["bell","\u0E01\u0E23\u0E30\u0E14\u0E34\u0E48\u0E07",50,"\u0E04\u0E2D","coin"],["cape","\u0E1C\u0E49\u0E32\u0E04\u0E25\u0E38\u0E21",100,"\u0E0A\u0E38\u0E14","moon"],["vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E17\u0E30\u0E40\u0E25",75,"\u0E0A\u0E38\u0E14","ball"],["wings","\u0E1B\u0E35\u0E01\u0E19\u0E32\u0E07\u0E1F\u0E49\u0E32",150,"\u0E2B\u0E25\u0E31\u0E07","heart"],["bag","\u0E40\u0E1B\u0E49\u0E41\u0E04\u0E23\u0E2D\u0E15",95,"\u0E2B\u0E25\u0E31\u0E07","food"],["mint","\u0E40\u0E1A\u0E32\u0E30\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C",90,"\u0E40\u0E1A\u0E32\u0E30","home"],["rose","\u0E40\u0E1A\u0E32\u0E30\u0E0A\u0E21\u0E1E\u0E39",90,"\u0E40\u0E1A\u0E32\u0E30","home"],["stars","\u0E14\u0E32\u0E27\u0E19\u0E49\u0E2D\u0E22",85,"\u0E2D\u0E2D\u0E23\u0E32","moon"],["love","\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E25\u0E2D\u0E22",85,"\u0E2D\u0E2D\u0E23\u0E32","heart"]];function gf(i,e){return i.includes(e[0])?i.filter(t=>t!==e[0]):i.filter(t=>Ts.find(n=>n[0]===t)?.[3]!==e[3]).concat(e[0])}function xf(i,e){let{head:t,root:n,spine:s,adult:r,dy:o,c:a}=i,l=d=>e.includes(d),c=r?1:.77,h=(r?1.27:.735)+o,u=(r?.51:.28)+.2*(a.length-1),f=16758061;if(l("hat")||l("beret")){let d=l("hat");Oe(t,0,.856,0,.53,.24,.49,d?36491:9580663,d?0:.24),Oe(t,0,.74,.16,.59,.076,.53,d?16761170:6890581),Oe(t,0,1.11,0,.102,.1,.1,d?16758584:16740757)}if(l("crown")){Oe(t,0,.87,0,.46,.143,.425,f);for(let d=-1;d<=1;d++)Oe(t,.29*d,1.03,.117,.114,d?.21:.298,.11,f,-d*.24),Oe(t,.325*d,d?1.234:1.34,.128,.075,.075,.075,16735362);Oe(t,0,.897,.41,.092,.102,.065,2673864)}if(l("bow")){for(let d of[-1,1])Oe(t,-.57+d*.155,.626,.56,.192,.148,.094,16724321,d*.36);Oe(t,-.57,.627,.65,.092,.094,.078,16761162)}if(l("flower")){for(let d=0;d<5;d++){let m=2*d*Math.PI/5;Oe(t,-.59+Math.sin(m)*.13,.6+Math.cos(m)*.13,.499,.114,.126,.093,16744618,-m)}Oe(t,-.59,.6,.59,.109,.11,.06,f)}if(l("scarf")||l("bell")){let d=l("scarf");Oe(s,0,h,u,.8*c,(d?.205:.116)*c,.807*c,d?13833787:3230857),d&&Oe(s,.392*c,h-.16*c,u+.648*c,.138*c,.306*c,.117*c,13833787,.52),Oe(s,0,h-.105,u+.78*c,d?.099:.162,d?.099:.162,d?.092:.159,f)}if(l("cape")||l("vest")){let d=s.children.find(p=>p.name==="Torso"),{x:m,y:x,z:g}=d.position;if(Oe(s,m,x+(l("cape")?.165:0)*c,g,.786*c,.709*c,a.length*(r?1.38:.85),l("cape")?9521338:2536393),l("vest"))for(let p of[-1,1])Oe(s,0,x,g+p*.25*c,.798*c,.734*c,.075,16774362)}if(l("wings"))for(let d of[-1,1])for(let m=0;m<3;m++)Oe(s,d*(.856-.03*m)*c,h+.34*c-.16*m*c,-.34*c,.625*c,.132*c,.164*c,16774622,d*(.56-.19*m));if(l("bag")){Oe(s,0,h+.32*c,-.65*c,.55*c,.59*c,.38*c,16745009);for(let d of[-1,1])Oe(s,d*.14*c,h+.9*c,-.65*c,.127*c,.284*c,.123*c,6994502,-d*.6)}if(l("mint")||l("rose")){let d=Oe(n,0,-.05,-.22,1.56,.136,1.67,l("mint")?6543552:16745386);d.name="Bed"}}var lo='<g fill="#ee7954"><path d="M12 42Q12 37 23 26Q32 18 41 26Q58 43 48 49Q43 53 32 50Q11 56 12 42"/><ellipse cx="10" cy="25" rx="6" ry="8"/><ellipse cx="24" cy="13" rx="6" ry="9"/><ellipse cx="40" cy="13" rx="6" ry="9"/><ellipse cx="54" cy="25" rx="6" ry="8"/></g>',rb={paw:lo,landscape:'<rect x="4" y="8" width="56" height="48" rx="10" fill="#8adaff"/><circle cx="43" cy="22" r="7" fill="#ffd85a"/><path fill="#4ab989" d="M5 43L21 22L33 38L41 31L59 46Q59 56 49 56H15Q4 56 5 43Z"/><path fill="#ecfff2" d="M14 32L21 22L28 32L21 30Z"/>',home:'<path fill="#ffca76" d="M10 28V55H54V28"/><path fill="#ff7466" d="M3 27L32 4L61 27L54 34L32 17L10 34Z"/><path fill="#9d5844" d="M23 55V41A9 9 0 0 1 41 41V55Z"/>',gift:'<rect x="8" y="24" width="48" height="34" rx="9" fill="#fff0c2"/><rect x="4" y="18" width="56" height="14" rx="6" fill="#ff8669"/><path fill="#f95053" d="M26 58V19C-8 17 18 -12 32 16C46 -12 72 17 38 19V58Z"/>',book:'<path fill="#f2a568" d="M4 12Q17 7 32 15Q47 7 60 12V55Q46 50 32 57Q17 50 4 55Z"/><path fill="#fff9d6" d="M7 6Q20 2 32 12Q46 2 57 6V48Q44 45 32 52Q18 45 7 48Z"/><path d="M32 12V51M13 19H23M13 28H23M13 37H20"/><g transform="translate(36 19) scale(.3)">'+lo+"</g>",play:'<path fill="#71dfc9" d="M6 27Q9 10 24 15Q32 19 40 15Q55 10 58 27L62 47Q59 62 44 46Q32 41 20 46Q3 63 2 47Z"/><path stroke-width="6" d="M13 30H27M20 23V37"/><circle fill="#ff796c" cx="48" cy="27" r="5"/><circle fill="#ffe486" cx="39" cy="35" r="4"/>',gear:'<path fill="#d99357" d="M24 3H40L42 12L51 11L60 25L54 32L60 39L51 53L42 52L40 61H24L22 52L13 53L4 39L10 32L4 25L13 11L22 12Z"/><circle cx="32" cy="32" r="11" fill="#fff3d6"/>',coin:'<circle cx="32" cy="32" r="28" fill="#ffce47"/><circle cx="32" cy="32" r="21" fill="#ffad28" stroke="#ffe48b"/><g transform="translate(13 14) scale(.6)">'+lo+"</g>",ticket:'<path fill="#fa94a3" d="M4 12H60V25Q47 32 60 39V52H4V39Q17 32 4 25Z"/><path d="M39 15V49" stroke-dasharray="3 7"/><path d="M19 32H30M24 26V38"/>',mail:'<rect fill="#fff3bf" x="3" y="12" width="58" height="41" rx="8"/><path d="M6 17L32 38L58 17"/><circle cx="32" cy="36" r="9" fill="#f45a53"/>',heart:'<path fill="#ff6378" d="M32 57C-24 19 18 -6 32 16C46 -6 88 19 32 57Z"/>',sound:'<path fill="#9d83ce" d="M5 23H17L33 9V55L17 41H5Z"/><path d="M42 22Q52 32 42 42M50 13Q68 32 50 51"/>',mute:'<path fill="#a393b4" d="M5 23H17L33 9V55L17 41H5Z"/><path d="M41 24L58 41M58 24L41 41"/>',close:'<path stroke-width="7" d="M16 16L48 48M48 16L16 48"/>',ball:'<circle cx="32" cy="32" r="28" fill="#86dfca"/><path fill="#fff1bd" d="M5 26Q36 47 46 8L55 16Q44 52 6 42Z"/>',food:'<ellipse cx="32" cy="29" rx="22" ry="16" fill="#d49248"/><path fill="#fa7e61" d="M9 28H55L61 50Q32 60 3 50Z"/><path d="M25 41H39"/>',bath:'<circle cx="24" cy="18" r="12" fill="white"/><circle cx="44" cy="24" r="10" fill="white"/><path fill="#69ceee" d="M3 29H61Q58 56 44 55H20Q6 54 3 29Z"/>',moon:'<path fill="#ffca44" d="M42 5A28 28 0 1 0 58 44Q18 49 42 5Z"/>',hat:'<path fill="#f58183" d="M12 42Q13 2 35 7Q54 8 52 41"/><ellipse cx="32" cy="44" rx="29" ry="10" fill="#ffc477"/>',cam:'<path fill="#94c7eb" d="M5 18H18L23 10H41L46 18H59V54H5Z"/><circle cx="32" cy="35" r="13" fill="#fff1cb"/><circle cx="32" cy="35" r="7" fill="#7f5c87"/>',basket:'<path d="M14 33Q32 -9 50 33"/><path fill="#ffbc67" d="M3 26H61L53 55H11Z"/><path d="M22 34L24 47M42 34L40 47"/>'},qn=i=>i?'<svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="#562c36" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+rb[i]+"</svg>":"",co=(i="#ed3242")=>`<svg viewBox="0 0 300 258"><defs><radialGradient id="bun" cx=".44" cy=".23" r=".8"><stop stop-color="#fff"/><stop offset=".68" stop-color="#fff1ce"/><stop offset="1" stop-color="#da8650"/></radialGradient><linearGradient id="red" x2="0" y2="1"><stop stop-color="#ffae80"/><stop offset=".42" stop-color="${i}"/><stop offset="1" stop-color="#8d1637"/></linearGradient></defs>
<g stroke="#a04d27" stroke-width="3"><path fill="url(#bun)" d="M10 143Q9 247 150 246T290 143Z"/><ellipse cx="150" cy="146" rx="141" ry="17" fill="#ffbf3e"/><path fill="url(#bun)" d="M7 141C11 -3 289 -3 293 141Q150 165 7 141Z"/></g><path fill="url(#red)" stroke="#ffcd66" stroke-width="3" d="M150 55Q76 -47 52 43Q40 97 134 71L54 126L88 123L98 145L150 75L202 145L212 123L246 126L166 71Q260 97 248 43Q224 -47 150 55Z"/><path fill="#991832" d="M134 60Q48 22 70 59Q83 73 134 60M166 60Q252 22 230 59Q217 73 166 60"/><circle cx="150" cy="65" r="32" fill="#ffb537" stroke="#fff0a2" stroke-width="5"/><g transform="translate(126 43) scale(.75)" stroke="#9f531f" stroke-width="2">${lo}</g><path stroke="#e39736" stroke-width="4" d="M150 98V174"/><circle cx="150" cy="177" r="15" fill="#ffbd3e" stroke="#a45522" stroke-width="3"/><path d="M140 193L131 222Q150 229 169 222L160 193Z" fill="url(#red)"/><g opacity=".5" transform="translate(53 165) scale(.54)">${lo}</g></svg>`,sg=`<svg viewBox="0 0 370 228"><path d="M52 162Q-4 160 16 97Q0 34 74 35Q103 2 153 20Q185 -8 217 20Q267 2 296 35Q370 34 354 97Q374 160 318 162L294 194H76Z" fill="#632930" stroke="#ffc35d" stroke-width="6"/><g fill="#fff2c6" stroke="#bf552b" stroke-width="5" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" font-size="74" letter-spacing="-3"><text x="184" y="86">MOCHI</text><text x="162" y="148">PAWS</text></g><g transform="translate(258 98) rotate(12) scale(.8)">${lo}</g><rect x="57" y="157" width="256" height="53" rx="26" stroke="#ffbc4e" stroke-width="4" fill="#fff0c5"/><text x="185" y="192" font-size="26" fill="#5d2637" text-anchor="middle">\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E21\u0E35\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19</text></svg>`;var is=["room","spring","sea","sunset","sleep","bath","kitchen","park"],fr=["\u0E04\u0E37\u0E19\u0E2B\u0E34\u0E21\u0E30","\u0E2A\u0E27\u0E19\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30","\u0E1A\u0E49\u0E32\u0E19\u0E23\u0E34\u0E21\u0E17\u0E30\u0E40\u0E25","\u0E40\u0E22\u0E47\u0E19\u0E23\u0E34\u0E21\u0E1F\u0E39\u0E08\u0E34","\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E2D\u0E19","\u0E2B\u0E49\u0E2D\u0E07\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E04\u0E23\u0E31\u0E27\u0E42\u0E21\u0E08\u0E34","\u0E2A\u0E27\u0E19\u0E27\u0E34\u0E48\u0E07\u0E40\u0E25\u0E48\u0E19"];function _f(i){return i<5?4:i<11?1:i<16?2:i<19?3:i<22?0:4}function rg(i,e,t,n){return e?Number.isInteger(i)&&i>=0&&i<is.length?i:{food:6,wash:5,sleep:4,ball:7,catch:7,memory:0}[t]??_f(n):0}var eh=document.querySelector("main"),Ra=document.createElement("div"),Ea=document.createElement("div");Ra.className="world";eh.prepend(Ra);Ea.className="atmos";Ra.after(Ea);var ob=["snowfall","petals","glints","maple","starfall","foam","glints","petals"],yf=-1,Aa=-1,cg="",og,ag,lg=!1,vf=i=>window.MOCHI?.[is[i]+".webp"]||is[i]+".webp";function hg(){return vf(yf<0?0:yf)}function Ca(i=ag,e=lg){if(!i)return;ag=i,lg=e;let t=rg(i.room,e,cg,new Date().getHours()),n=document.querySelector("#sceneLabel");if(n&&(n.textContent=fr[t]),t===Aa)return;Aa=t;let s=new Image;s.className="scenery",s.style.height=(t===5?114:t===7?109:100)+"%",s.onload=()=>{if(Aa!==t)return;yf=t;let r=Ra.lastElementChild;Ra.appendChild(s),!i.quiet&&r&&s.animate([{opacity:0},{opacity:1}],{duration:460}),r&&setTimeout(()=>r.remove(),500),eh.dataset.scene=is[t],document.body.style.setProperty("--back",'url("'+s.src+'")'),Ea.className="atmos "+ob[t],Ea.replaceChildren();for(let o=0;o<(t===5?18:12);o++){let a=document.createElement("i"),l=t===5?2.6:7;a.style.cssText="left:"+(o*37+9)%98+"%;animation-duration:"+(l+o%4)+"s;animation-delay:-"+o*.741+"s;scale:"+(.5+o%4*.22),Ea.appendChild(a)}},s.onerror=()=>{Aa===t&&(Aa=-1)},s.src=vf(t)}function Yn(i="",e=0){if(clearTimeout(og),cg=i,Ca(),eh.querySelector(".prop")?.remove(),["sleep","wash","ball","food"].includes(i)){let t=document.createElement("div");t.className="prop "+i,t.innerHTML=i==="wash"?"<i></i>".repeat(7):i==="sleep"?"Z \u1DBB \u1DBB":qn(i),eh.querySelector("#ui").before(t)}e&&(og=setTimeout(()=>Yn(),e))}setInterval(()=>Ca(),15e3);document.addEventListener("visibilitychange",()=>{document.hidden||Ca()});function ug(i){let e=Number.isInteger(i.room)&&i.room>=0&&i.room<is.length;return'<div class="landscapes"><button class="autoRoom '+(e?"":"on")+'" data-a="autoRoom" aria-pressed="'+!e+'">\u0E15\u0E32\u0E21\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E30\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21'+(e?"":" \u2713")+"</button><small>\u0E40\u0E27\u0E25\u0E32\u0E1A\u0E19\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E15\u0E2D\u0E19\u0E19\u0E35\u0E49 \xB7 "+fr[_f(new Date().getHours())]+'<br>\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27 \u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33 \u0E07\u0E35\u0E1A \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E1A\u0E2D\u0E25 \u0E08\u0E30\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E09\u0E32\u0E01\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27</small><div class="places">'+is.map((t,n)=>'<button data-a="place'+n+'" aria-pressed="'+(i.room===n)+'" class="place '+(i.room===n?"chosen":"")+'"><img src="'+vf(n)+'" alt="">'+fr[n]+"</button>").join("")+"</div><small>\u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E47\u0E2D\u0E01\u0E09\u0E32\u0E01\u0E17\u0E35\u0E48\u0E0A\u0E2D\u0E1A\u0E44\u0E27\u0E49\u0E15\u0E25\u0E2D\u0E14\u0E40\u0E27\u0E25\u0E32</small></div>"}var{sin:en,cos:Mf,PI:fg}=Math;function dr(i,e,t,n,s,r,o,a,l,c){let{legs:h,neck:u,rump:f,ears:d,spine:m,eyes:x,c:g}=i,p=+g.id.slice(1)*.84+(g.g?.n%101||0)*.04,T=t*.001*(g.g?.pace||1),w=r==="\u0E0B\u0E38\u0E01\u0E0B\u0E19"?1.24:r==="\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32"?.75:1,M=T*w+p,C=l&&!a&&s>3&&!c,_=n,A=s;if(C){let Xe=[r==="\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32"?"yawn":r==="\u0E02\u0E35\u0E49\u0E2D\u0E49\u0E2D\u0E19"?"love":r==="\u0E0A\u0E48\u0E32\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22"?"look":"walk",g.cat?"scratch":"paw","walk",g.cat?"look":"love","yawn","roll"];g.g&&(Xe[4]=g.g.habit),_=Xe[Math.floor(M/5)%Xe.length],A=M%5}let P=n==="sleep"&&s<10;P&&(_="sleep"),c&&!P&&(_="follow",A=0);let v=a?0:Math.max(0,Math.min(1,A*5,(C?3.75-A:2.35-A)*2)),S=_==="ball"||_==="walk"||_==="follow",I=_!=="walk",z=T*w*(I?13:8)+p,H=0,O=A*fg,K=en(O*.57),q=_==="walk"?K*.65:_==="ball"?en(O)*.91:0,Q=c&&!P&&!a?c.x:q*v,X=e.position.x;e.position.x+=(Q-X)*.23;let le=S&&!P&&!a?Math.min(1,Math.abs(e.position.x-X)*22):0,de=le*Math.abs(en(z))*.073;for(let{hip:Xe,foot:Ke,phase:Y,height:oe,front:ne,left:Se}of h){let Ae=z+Y,Pe=en(Ae)*le*.49;_==="paw"&&ne&&Se&&(Pe-=v*(.92+.22*en(O*4))),_==="scratch"&&!ne&&!Se&&(Pe-=v*(1+.26*en(O*7))),Xe.rotation.x=Pe,Ke.rotation.x=-Pe*.8,Xe.position.y=oe+Math.max(0,Mf(Ae))*le*.092}(_==="look"||_==="pet"||_==="love")&&(H=.225*v*en(O*1.33));for(let[Xe,Ke,Y]of i.mouth){let oe=_==="yawn"?v:0;Xe.scale.y=Ke*(1+(Xe.name.startsWith("Muzzle")?.22:1.3)*oe),Xe.position.y=Y-.069*oe}u.rotation.z=H+(_==="scratch"?-.27*v:0),u.rotation.y=c?c.x*.36:_==="look"?v*.42*en(O):0,u.rotation.x=_==="food"?v*(.26+.24*en(O*4)):_==="yawn"?-.29*v:_==="scratch"?v*.14*en(O*7):P?.24:0,f.rotation.y=a?0:en(z*(g.cat?.36:.67))*(_==="love"?.32:.085),d.forEach((Xe,Ke)=>Xe.rotation.z=a?0:(Ke?1:-1)*(.19*Math.pow(Math.max(0,Mf(T*2+p+Ke)),15)+le*.108*en(z))),e.rotation.y=o+(_==="wash"?en(O*7)*v*.38:0)+(e.position.x-X)*3;let ye=_==="roll"&&!a?Math.min(1,A/2.3)*fg*2:0,ze=i.adult?1.35:.93;m.position.set(ze*en(ye),ze*(1-Mf(ye)),0),m.rotation.z=ye,e.position.z=_==="love"?v*.33:0,e.position.y=de+(_==="yay"?v*Math.abs(en(O*2))*.37:0),e.scale.y=P?.72:1+(a?0:en(T*3)*.012)-(_==="food"?.086*v*Math.abs(en(O*3)):0),e.scale.x=e.scale.z=1+(_==="love"?v*.066:0);for(let[Xe,Ke]of x)Xe.scale.y=Ke*(P||_==="pet"&&v>.35||_==="yawn"&&v>.4||!a&&t%4360<110?.08:1)}function dg(i){let e=i.getContext("2d");if(!e)return null;let t,n,s,r,o=new Float32Array(4*1e4),a=new ke,l=new ke,c=new He;return{cpu:!0,setSize(h,u){let f=Math.min(720/h,1);s=i.width=Math.floor(h*f),r=i.height=Math.floor(u*f),t=e.createImageData(s,r),n=new Float32Array(s*r)},render(h,u){if(!s)return;t.data.fill(0),n.fill(2);let f=t.data;h.updateMatrixWorld(),u.updateMatrixWorld(),a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),h.traverseVisible(d=>{if(!d.isMesh)return;let{position:m,normal:x}=d.geometry.attributes,g=d.geometry.index?.array;if(!x||!g)return;let p=l.multiplyMatrices(a,d.matrixWorld).elements,T=c.getNormalMatrix(d.matrixWorld).elements,w=d.material.color,M=255*Math.sqrt(w.r),C=252*Math.sqrt(w.g),_=245*Math.sqrt(w.b);for(let A=0;A<m.count;A++){let P=m.getX(A),v=m.getY(A),S=m.getZ(A),I=A*4;o[I]=(1+p[0]*P+p[4]*v+p[8]*S+p[12])*s*.5,o[I+1]=(1-p[1]*P-p[5]*v-p[9]*S-p[13])*r*.5,o[I+2]=p[2]*P+p[6]*v+p[10]*S+p[14],P=x.getX(A),v=x.getY(A),S=x.getZ(A);let z=T[0]*P+T[3]*v+T[6]*S,H=T[1]*P+T[4]*v+T[7]*S,O=T[2]*P+T[5]*v+T[8]*S,K=1/Math.sqrt(z*z+H*H+O*O+1e-6);o[I+3]=.76+.33*Math.max(0,(-z*.46+H*.64+O*.62)*K)+.23*Math.max(0,(z*.71+H*.52-O*.55)*K)}for(let A=0;A<g.length;A+=3){let P=g[A]*4,v=g[A+1]*4,S=g[A+2]*4,I=o[P],z=o[P+1],H=o[v],O=o[v+1],K=o[S],q=o[S+1],Q=H-I,X=O-z,le=K-I,de=q-z,ye=Q*de-X*le;if(ye>=-.001)continue;let ze=Math.max(0,Math.ceil(Math.min(I,H,K))),Xe=Math.min(s-1,Math.floor(Math.max(I,H,K))),Ke=Math.min(r-1,Math.floor(Math.max(z,O,q)));for(let Y=Math.max(0,Math.ceil(Math.min(z,O,q)));Y<=Ke;Y++)for(let oe=ze;oe<=Xe;oe++){let ne=((oe-I)*de-(Y-z)*le)/ye,Se=((Y-z)*Q-(oe-I)*X)/ye,Ae=1-ne-Se;if(ne<0||Se<0||Ae<0)continue;let Pe=Y*s+oe,wt=Ae*o[P+2]+ne*o[v+2]+Se*o[S+2];if(wt>=n[Pe])continue;n[Pe]=wt;let Qe=Ae*o[P+3]+ne*o[v+3]+Se*o[S+3],L=Pe*4;f[L]=M*Qe,f[L+1]=C*Qe,f[L+2]=_*Qe,f[L+3]=255}}}),e.putImageData(t,0,0)}}}function pg(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let T=0,w=a.length;T<w;T++){let M=a[T],C=i.attributes[M];l[M]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let _=i.morphAttributes[M];_&&(c[M]||(c[M]=[]),_.forEach((A,P)=>{let v=new A.array.constructor(A.count*A.itemSize);c[M][P]=new A.constructor(v,A.itemSize,A.normalized)}))}let d=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=d*x;for(let T=0;T<r;T++){let w=n?n.getX(T):T,M="";for(let C=0,_=a.length;C<_;C++){let A=a[C],P=i.getAttribute(A),v=P.itemSize;for(let S=0;S<v;S++)M+=`${~~(P[u[S]](w)*x+g)},`}if(M in t)h.push(t[M]);else{for(let C=0,_=a.length;C<_;C++){let A=a[C],P=i.getAttribute(A),v=i.morphAttributes[A],S=P.itemSize,I=l[A],z=c[A];for(let H=0;H<S;H++){let O=u[H],K=f[H];if(I[K](o,P[O](w)),v)for(let q=0,Q=v.length;q<Q;q++)z[q][K](o,v[q][O](w))}}t[M]=o,h.push(o),o++}}let p=i.clone();for(let T in i.attributes){let w=l[T];if(p.setAttribute(T,new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)),T in c)for(let M=0;M<c[T].length;M++){let C=c[T][M];p.morphAttributes[T][M]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(h),p}function bf(i,e){if(e===Hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===no||e===wa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===no)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Pa=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qi.extractUrlBase(e);o=Qi.resolveURL(c,this.path)}else o=Qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Kr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yg){try{o[tt.KHR_BINARY_GLTF]=new Wf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new Ef;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xf(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new qf;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new Yf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ab(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Af=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ir(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ma(h),c.distance=u;break;case"spot":c=new pa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ss(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ef=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ci}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(a,a)}return Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],Qt),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],Qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zf=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Hf=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Vf=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Gf=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let x=new ke,g=new N,p=new cn,T=new N(1,1,1),w=new na(m.geometry,m.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&T.fromBufferAttribute(l.SCALE,M),w.setMatrixAt(M,x.compose(g,p,T));for(let M in l)if(M==="_COLOR_0"){let C=l[M];w.instanceColor=new Ss(C.array,C.itemSize,C.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,l[M]);At.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},yg="glTF",Ia=12,mg={JSON:1313821514,BIN:5130562},Wf=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ia,r=new DataView(e,Ia),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===mg.JSON){let c=new Uint8Array(e,Ia+o,a);this.content=n.decode(c)}else if(l===mg.BIN){let c=Ia+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Kf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ho[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,Qt,f)})})}},qf=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yf=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},th=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,T=1-g,w=p-f+u;for(let M=0;M!==a;M++){let C=o[x+M+a],_=o[x+M+l]*h,A=o[m+M+a],P=o[m+M]*h;r[M]=T*C+w*_+g*A+p*P}return r}},lb=new cn,Zf=class extends th{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return lb.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ho={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gg={9728:jt,9729:hn,9984:uc,9985:$r,9986:or,9987:ui},xg={33071:Mi,33648:Br,10497:vs},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cb={CUBICSPLINE:void 0,LINEAR:$s,STEP:Js},wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Pn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ss(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ub(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function fb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function db(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tf(t.attributes):e=i.indices+":"+Tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tf(i.targets[n]);return e}function Tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var mb=new ke,$f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ab,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ua(this.options.manager):this.textureLoader=new ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return pr(r,a,s),ss(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Sf[s.type],a=ho[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ot(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Sf[s.type],c=ho[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(T);w||(x=new c(a,p*d,s.count*d/h),w=new Wr(x,d/h),t.cache.add(T,w)),g=new Xr(w,l,f%d/h,m)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Ot(x,l,m);if(s.sparse!==void 0){let p=Sf.SCALAR,T=ho[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,C=new T(o[1],w,s.sparse.count*p),_=new c(o[2],M,s.sparse.count*l);a!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,P=C.length;A<P;A++){let v=C[A];if(g.setX(v,_[A*l]),l>=2&&g.setY(v,_[A*l+1]),l>=3&&g.setZ(v,_[A*l+2]),l>=4&&g.setW(v,_[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=gg[f.magFilter]||hn,h.minFilter=gg[f.minFilter]||ui,h.wrapS=xg[f.wrapS]||vs,h.wrapT=xg[f.wrapT]||vs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==hn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Jt(x);g.needsUpdate=!0,f(g)}),t.load(Qi.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ss(u,o),u.userData.mimeType=o.mimeType||pb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Yr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Qt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wn);let h=r.alphaMode||wf.OPAQUE;if(h===wf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===wf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ci&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ci&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ci){let u=r.emissiveFactor;a.emissive=new Ie().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&o!==ci&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&pr(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return _g(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=db(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=_g(new un,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?hb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,T=c[d];if(g.mode===Zn.TRIANGLES||g.mode===Zn.TRIANGLE_STRIP||g.mode===Zn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Qo(x,T):new It(x,T),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Zn.TRIANGLE_STRIP?p.geometry=bf(p.geometry,wa):g.mode===Zn.TRIANGLE_FAN&&(p.geometry=bf(p.geometry,no));else if(g.mode===Zn.LINES)p=new ia(x,T);else if(g.mode===Zn.LINE_STRIP)p=new er(x,T);else if(g.mode===Zn.LINE_LOOP)p=new sa(x,T);else if(g.mode===Zn.POINTS)p=new ra(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&fb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ss(p,r),g.extensions&&pr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&pr(s,u[0],r),u[0];let f=new Lt;r.extensions&&pr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(qu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ji(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ss(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ke;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ta(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,T=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",T)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let T=0,w=f.length;T<w;T++){let M=f[T],C=d[T],_=m[T],A=x[T],P=g[T];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let v=n._createAnimationTracks(M,C,_,A,P);if(v)for(let S=0;S<v.length;S++)p.push(v[S])}return new tr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,mb)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new bs:c.length>1?h=new Lt:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ss(h,r),r.extensions&&pr(n,h,r),r.matrix!==void 0){let u=new ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),ss(r,n),n.extensions&&pr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof yn||f instanceof Jt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];As[r.path]===As.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(As[r.path]){case As.weights:c=Ai;break;case As.rotation:c=Ei;break;case As.translation:case As.scale:c=Ri;break;default:n.itemSize===1?c=Ai:c=Ri;break}let h=s.interpolation!==void 0?cb[s.interpolation]:$s,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+As[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ei?Zf:th;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gb(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=Jf(ho[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Jf(ho[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new _n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function _g(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Kf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),ss(i,e),gb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ub(i,e.targets,t):i})}var La=new N;function Kn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;La.copy(e),La[n]=0,La.normalize();let c=.5*o/(o+a),h=1-La.angleTo(i)/l;return Math.sign(La[t])===1?h*c:a/(o+a)+c+c*(1-h)}var nh=class i extends Ti{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new N,g=.5/o;for(let p=0,T=0;p<u.length;p+=3,T+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[T+0]=Kn(x,c,"z","y",r,n),d[T+1]=1-Kn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[T+0]=1-Kn(x,c,"z","y",r,n),d[T+1]=1-Kn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[T+0]=1-Kn(x,c,"x","z",r,e),d[T+1]=Kn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[T+0]=1-Kn(x,c,"x","z",r,e),d[T+1]=1-Kn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[T+0]=1-Kn(x,c,"x","y",r,e),d[T+1]=1-Kn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[T+0]=Kn(x,c,"x","y",r,e),d[T+1]=1-Kn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Da=["\u0E41\u0E0B\u0E25\u0E21\u0E2D\u0E19","\u0E44\u0E01\u0E48\u0E22\u0E48\u0E32\u0E07","\u0E1F\u0E31\u0E01\u0E17\u0E2D\u0E07","\u0E17\u0E39\u0E19\u0E48\u0E32","\u0E21\u0E31\u0E19\u0E2B\u0E27\u0E32\u0E19","\u0E44\u0E02\u0E48\u0E15\u0E38\u0E4B\u0E19"],vg=["\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E2D\u0E49\u0E2D\u0E19\u0E43\u0E2B\u0E49\u0E25\u0E39\u0E1A","\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E07\u0E35\u0E1A\u0E2B\u0E25\u0E31\u0E1A","\u0E40\u0E25\u0E48\u0E19\u0E1A\u0E2D\u0E25"],Mg=["\u0E15\u0E34\u0E14\u0E04\u0E19","\u0E0A\u0E2D\u0E1A\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E23\u0E31\u0E01\u0E2A\u0E07\u0E1A","\u0E08\u0E2D\u0E21\u0E40\u0E14\u0E49\u0E07","\u0E02\u0E35\u0E49\u0E2D\u0E32\u0E22","\u0E0A\u0E2D\u0E1A\u0E42\u0E0A\u0E27\u0E4C"],ih=["\u0E19\u0E49\u0E33\u0E1C\u0E36\u0E49\u0E07","\u0E21\u0E23\u0E01\u0E15","\u0E17\u0E30\u0E40\u0E25","\u0E2D\u0E40\u0E21\u0E17\u0E34\u0E2A\u0E15\u0E4C","\u0E42\u0E01\u0E42\u0E01\u0E49","\u0E1F\u0E49\u0E32\u0E43\u0E2A","\u0E41\u0E2A\u0E07\u0E14\u0E32\u0E27"],bg=["#c47a27","#27937b","#3762ab","#935dc0","#6b3826","#43b3d6","#e04598"],sh=["\u0E14\u0E31\u0E49\u0E07\u0E40\u0E14\u0E34\u0E21","\u0E04\u0E32\u0E23\u0E32\u0E40\u0E21\u0E25","\u0E21\u0E38\u0E01\u0E0A\u0E21\u0E1E\u0E39","\u0E0A\u0E32\u0E40\u0E22\u0E47\u0E19","\u0E2B\u0E21\u0E2D\u0E01\u0E21\u0E48\u0E27\u0E07","\u0E04\u0E23\u0E35\u0E21","\u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32"],Sg=["","#cb7939","#f7afaf","#f4ad55","#9992ba","#ffe7c0","#6af6ef"];function xb(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function Es(i){if(i>=2**32){let c=function(x){let g=l%x;return l=Math.floor(l/x),g},l=i-4294967296,h=c(7),u=c(7),f=c(3),d=c(6),m=c(5);return{...Es(i>>>0),n:i,fur:h,eye:u,size:f,second:d,hobby:m,scale:[.91,1,1.065][f],pace:[1,.99,.84,1.19,.91,1.12][d],habit:["love","look","yawn","ball","scratch","paw"][d]}}let e=i;function t(l){return e=Math.imul(1664525,e)+1013904223>>>0,Math.floor(e/4294967296*l)}let n=t(6),s=(n+1+t(5))%6,r=t(6),o=t(3),a=t(5);return{n:i,second:r,size:o,tone:a,food:n,avoid:s,eye:t(6),fur:t(6),ear:t(3),tail:t(3),hobby:t(5),scale:[.91,1,1.065][o],pitch:[.91,.955,1,1.045,1.09][a],pace:[1,.99,.84,1.19,.91,1.12][r],habit:["love","look","yawn","ball","scratch","paw"][r]}}var Wt=i=>Es(i.origin?.code??xb(i.petId));function wg(i,e,t){let n=Wt(i);return(n.hobby===e?3:0)+(e===0&&n.food===t?5:0)}var rh=["\u0E42\u0E0B\u0E1F\u0E32","\u0E40\u0E15\u0E35\u0E22\u0E07","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49","\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E0A\u0E31\u0E49\u0E19\u0E2B\u0E19\u0E31\u0E07\u0E2A\u0E37\u0E2D","\u0E0A\u0E32\u0E21\u0E02\u0E49\u0E32\u0E27","\u0E42\u0E15\u0E4A\u0E30\u0E0A\u0E32","\u0E01\u0E25\u0E2D\u0E07\u0E19\u0E31\u0E48\u0E07","\u0E17\u0E35\u0E27\u0E35","\u0E41\u0E08\u0E01\u0E31\u0E19","\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E21\u0E27","\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25","\u0E42\u0E15\u0E4A\u0E30\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E15\u0E39\u0E49\u0E1B\u0E25\u0E32","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E07\u0E40\u0E1E\u0E0A\u0E23","\u0E2B\u0E35\u0E1A\u0E02\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19"],Na=["\u0E1E\u0E35\u0E0A","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E23\u0E32\u0E15\u0E23\u0E35"],jf=["\u0E40\u0E14\u0E34\u0E21","\u0E2A\u0E49\u0E21","\u0E21\u0E34\u0E19\u0E15\u0E4C","\u0E21\u0E48\u0E27\u0E07","\u0E1F\u0E49\u0E32"],uo=()=>({theme:0,slots:[2,10,4,0,1,18,-1,-1,-1,9,-1,16,-1,-1,-1,-1]}),dn=i=>i<0?-1:i%25,Ua=i=>Math.floor(i/25)%4,fo=i=>Math.floor(i/100),Qf=(i,e=0,t=0)=>i+e*25+t*100;function Fa(i){if(!i||!Number.isInteger(i.theme)||!Na[i.theme]||!Array.isArray(i.slots)||i.slots.length!==rh.length||!i.slots.every(t=>Number.isInteger(t)&&t>=-1&&t<500))return!1;let e=i.slots.map(dn).filter(t=>t>=0);return!e.includes(12)&&new Set(e).size===e.length}function Tg(i,e,t){return!Number.isInteger(e)||!rh[e]||!Number.isInteger(t)||t<0||t>=25||t===12||i.slots.some((n,s)=>s!==e&&dn(n)===t)?!1:(i.slots[e]=t+Math.max(0,Math.floor(i.slots[e]/25))*25,!0)}function ed(i,e,t){let n=new Set(i.slots.filter((o,a)=>![0,1,7].includes(a)).map(dn)),s=[[e]],r=new Set([e]);for(let o of s){let a=o.at(-1);if(a===t)return o.slice(1);for(let l of[a-1,a+1,a-5,a+5])l<0||l>=25||r.has(l)||n.has(l)||Math.abs(a%5-l%5)>1||(r.add(l),s.push([...o,l]))}return null}var rs=i=>[i%5-2,Math.floor(i/5)-2],_b=[["#ffdbb7","#db8860","#f9bf86","#ff8265","#8acedd","#ffd976"],["#b6e2d4","#689b87","#e6cb9f","#48b6ab","#8cdaf8","#ffd978"],["#dfd0f0","#9876ab","#e2b6b4","#af86db","#ffb8a8","#f7cc7b"],["#536289","#394567","#937077","#5488a8","#243260","#ffbd61"]],Nt="#985436",ct="#fff0cb",Rs="#519977",mr="#402f46",pn="#ffbe47",yb=pg(new nh(1,1,1,1,.13)),vb=new Ti,Mb=new Zi(1,14,9),Oa=new aa(.85,.68,1,16),td=new Map;function Cs(i,e,t,n,s,r,o,a,l){td.has(l)||td.set(l,new Pn({color:l,roughness:.82}));let c=new It(e,td.get(l));return c.position.set(t,n,s),c.scale.set(r,o,a),i.add(c),c}var bt=(i,...e)=>Cs(i,yb,...e),Dt=(i,...e)=>Cs(i,vb,...e);function nt(i,e,t,n,s,r,o,a){return Cs(i,Mb,e,t,n,s/2,r/2,o/2,a)}function bb(i,e,t){if(Cs(i,Oa,0,.22,0,.39,.4,.39,e),nt(i,0,.42,0,.61,.06,.61,Nt),t){Dt(i,0,.7,0,.08,.66,.08,Nt);for(let n=0;n<6;n++)nt(i,.18*Math.sin(n*2),.9+n*.09,.16*Math.cos(n*2),.48,.47,.48,[Rs,"#91c865","#438870"][n%3])}else{nt(i,0,.71,0,.32,.77,.32,Rs);for(let n of[-1,1])nt(i,n*.19,.64+n*.07,0,.2,.42,.2,"#82b867").rotation.z=-n*.65;nt(i,.02,1.1,0,.22,.14,.22,"#ff7793")}}function Sb(i,e,t){let n=(...o)=>bt(i,...o),s=(...o)=>nt(i,...o);function r(o){for(let a of[-.32,.32])for(let l of[-.26,.26])n(a,o/2,l,.09,o,.09,Nt)}if(e===0||e===1){if(r(.18),n(0,.21,0,.96,.2,.86,t),n(0,.35,0,.82,.14,.73,ct),n(0,.48,-.38,.94,e?.46:.7,.16,t),!e)for(let o of[-.4,.4])n(o,.42,.01,.16,.36,.78,t);n(-.12,.5,-.21,.46,.19,.24,"#ffd68b").rotation.z=.1,e&&n(0,.445,.21,.87,.1,.39,t)}else if(e===2||e===14)bb(i,t,e===2);else if(e===3)s(0,.07,0,.48,.12,.48,Nt),n(0,.73,0,.064,1.42,.064,Nt),Cs(i,Oa,0,1.4,0,.45,.45,.45,t).rotation.z=Math.PI,s(0,1.19,0,.53,.15,.53,"#ffef91"),s(0,1.68,0,.12,.14,.12,pn);else if(e===4){n(0,.72,-.2,.87,1.4,.05,Nt);for(let o of[-.42,.42])n(o,.72,0,.08,1.43,.5,Nt);for(let o of[.09,.53,.96,1.4])n(0,o,0,.95,.08,.51,Nt);for(let o=0;o<3;o++)for(let a=0;a<5;a++){let l=.2+(o+a)%3*.06;n(-.3+.15*a,.14+o*.43+l/2,0,.12,l,.31,[ct,t,pn,Rs,"#938add"][(a+o)%5])}}else if(e===5){Cs(i,Oa,0,.15,0,.44,.26,.44,t),s(0,.28,0,.67,.07,.67,ct);for(let o=0;o<9;o++)s(.2*Math.cos(2*o),.34,.18*Math.sin(2*o),.13,.11,.13,Nt)}else if(e===6||e===12)r(.57),n(0,.58,0,.95,.12,.79,t),e===6?(Cs(i,Oa,.19,.75,0,.14,.2,.14,ct),s(-.16,.69,0,.37,.07,.37,ct),s(-.16,.75,0,.22,.09,.22,Nt)):(n(0,.84,-.14,.6,.43,.06,mr),n(0,.84,-.1,.54,.35,.04,"#76d6cf"),n(0,.67,.13,.59,.05,.23,ct));else if(e===7)s(0,.21,0,.92,.41,.92,t),s(0,.36,0,.77,.11,.77,"#ffe0bb");else if(e===8||e===13)if(n(0,.27,0,.92,.46,.55,Nt),n(0,.28,.28,.76,.32,.05,t),s(0,.3,.32,.09,.09,.06,pn),n(0,.85,0,.91,.68,e===8?.2:.51,mr),n(0,.86,e===8?.1:.26,.8,.53,.03,e===8?"#604f84":"#47b4c5"),e===8){s(0,.8,.15,.26,.19,.06,t);for(let o=-1;o<=1;o++)s(.14*o,.92+.06*(1-Math.abs(o)),.15,.09,.11,.06,t)}else for(let o of[-1,1])s(o*.16,.85+.1*o,.3,.25,.13,.05,o>0?pn:t),s(o*.32,.85+.1*o,.3,.08,.14,.04,ct);else if(e===9){s(0,.3,0,.54,.6,.54,t);for(let o=-1;o<=1;o++){n(o*.1,.71,0,.025,.55,.025,Rs).rotation.z=-o*.42;for(let a=0;a<5;a++)s(o*.22+.1*Math.cos(a*1.257),.95-.1*Math.abs(o)+.1*Math.sin(a*1.257),0,.15,.15,.1,o?ct:"#ff7f99");s(o*.22,.95-.1*Math.abs(o),.045,.13,.13,.13,pn)}}else if(e===10){n(0,.4,0,.87,.78,.81,t),s(0,.37,.4,.52,.57,.07,mr);for(let o of[-1,1])n(o*.22,.9,0,.65,.12,.89,Nt).rotation.z=-o*.56}else if(e===11)s(0,.29,0,.58,.58,.58,t),s(0,.29,0,.59,.2,.59,ct).rotation.z=.32;else{n(0,.28,0,.9,.53,.74,t),n(0,.56,0,.95,.11,.8,Nt),n(0,.47,.4,.19,.2,.06,pn);for(let o of[-1,1])s(o*.19,.71,0,.3,.29,.3,o>0?Rs:ct)}}function Ag(i,e,t,n=0){let s=new Lt,[r,o,a,l,c,h]=_b[i.theme];bt(s,0,-.18,0,5.36,.32,5.36,o);for(let f=0;f<25;f++){let[d,m]=rs(f);Dt(s,d,0,m,.998,.05,.998,t?f===12?"#ffc177":e>=0&&dn(i.slots[e])===f?"#6edada":ct:a),Dt(s,d,.027,m,.975,.008,.975,t&&e>=0&&dn(i.slots[e])===f?"#70dfcb":f%2?a:new Ie(a).multiplyScalar(.87).getHex())}Dt(s,0,1.45,-2.6,5.27,3,.18,r),Dt(s,0,2.96,-2.59,5.4,.14,.27,o);for(let f of[-1,1])bt(s,f*2.56,1.47,-2.49,.16,3,.22,o),Dt(s,f*2.57,.3,0,.12,.6,5.1,r),Dt(s,f*2.57,.61,0,.18,.08,5.15,o);Dt(s,0,.17,-2.45,5.12,.27,.11,o),bt(s,0,1.85,-2.45,2.48,1.69,.14,ct),Dt(s,0,1.87,-2.36,2.23,1.44,.06,c),nt(s,.61,2.18,-2.31,.49,.49,.055,h);for(let f=0;f<3;f++)nt(s,-.67+f*.22,2.11,-2.31,.48,f===1?.36:.22,.06,ct);for(let f of[-1,1])nt(s,.46*f,1.39,-2.3,1.2,.43,.05,f>0?"#87bf94":Rs),bt(s,f*1.15,1.87,-2.23,.35,1.74,.18,l).rotation.z=-f*.07,Dt(s,f*1.86,1.95,-2.46,.66,.79,.12,o),Dt(s,f*1.86,1.95,-2.39,.56,.68,.06,ct),nt(s,f*1.86,1.95,-2.34,.38,.38,.05,l);if(Dt(s,0,1.87,-2.23,.07,1.48,.06,ct),Dt(s,0,1.83,-2.23,2.2,.065,.06,ct),bt(s,0,1.08,-2.27,2.66,.1,.38,Nt),!t&&(nt(s,0,.036,.32,2.96,.038,2.44,l),nt(s,0,.05,.32,2.8,.035,2.28,ct),nt(s,0,.061,.32,2.62,.024,2.11,[l,"#fa86ac","#516cc4","#80bc51"][n]),n))for(let f=0;f<12;f++)nt(s,1.13*Math.cos(f*Math.PI/6),.075,.32+.85*Math.sin(f*Math.PI/6),.15,.022,.15,n===2?pn:ct);let u=[];return i.slots.forEach((f,d)=>{if(f<0)return;let m=new Lt,[x,g]=rs(dn(f));s.add(m),u.push(m),m.userData.index=d,m.position.set(x,.075,g),m.rotation.y=Ua(f)*Math.PI/2,nt(m,0,.001,0,.94,.018,.84,"#bb8266"),Sb(m,d,[d===3?h:d%3?l:Rs,"#ff8654","#72ccb2","#b280d9","#6295d2"][fo(f)]),t&&e===d&&nt(m,0,.017,0,1,.036,1,"#55f0d2")}),{room:s,props:u}}function Eg(i){let e=new Lt,t=[],n=[],s=i.night?"#38626b":i.rain?"#70b2a0":"#8ed991",r=i.night?"#a48c98":"#ffd497";bt(e,0,-.33,0,13.35,.54,13.35,s);for(let l=-6;l<=6;l++){for(let c of[-1,1])a(e,l,6.65*c,.6+Math.abs(l%3)*.19),l%2===0&&a(e,c*6.68,l,.84);if(Math.abs(l)>2)for(let[c,h]of[[l,0],[0,l]])bt(e,c,-.018,h,.98,.096,.98,r)}for(let l of[-1,1]){for(let c=0;c<4;c++)bt(e,l*(1+c*.85),-.028,4.98,.88,.088,3.12,"#64bbdf");for(let c=0;c<6;c++)nt(e,l*(1.05+c*.29),.026,4+c%3*.88,.43,.028,.065,ct);for(let c=0;c<3;c++)Dt(e,l*.48,.16,4+c,.085,.49,.085,Nt);bt(e,l*5,-.03,0,2.8,.1,1.8,l<0?"#ffc5c7":"#f9d780")}for(let l=0;l<10;l++)bt(e,0,.036,3.62+l*.29,1,.09,.275,Nt);for(let l=-6;l<=-4;l++){Dt(e,l,.5,-1,.16,1.2,.16,Nt);for(let c=0;c<5;c++)nt(e,l+.32*Math.sin(c*2),1.2+.16*(c%3),-1+.32*Math.cos(c*2),.86,.86,.83,c%2?"#ffa4bb":"#ffd4d6");for(let c=0;c<6;c++)nt(e,l+.37*Math.sin(c*18),.04,.36*Math.cos(c*8),.12,.018,.08,ct)}for(let l=0;l<=16;l++){let c=Math.PI*l/16;nt(e,5+Math.cos(c)*1.09,.18+1.85*Math.sin(c),-.56,.44,.46,.43,["#ed6d8f","#ffb556","#fff49e","#7bdeaa","#83beff","#b68afa"][Math.floor(l/3)])}for(let l=0;l<5;l++)bt(e,-5,-.027,-5,2.15-l*.28,.094,2.15-l*.28,l%2?pn:"#9278be").rotation.y=l*.32;for(let l=0;l<6;l++)nt(e,-5+.48*Math.sin(l*1.047),.3,-5.76+.17*Math.cos(l*1.047),.26,.57+l*.15,.26,l%2?"#89f9ea":"#daa2ff");let o=new Lt;o.position.set(1,.05,1),e.add(o),t.push(o),o.userData.index=5,nt(o,0,.31,0,.62,.6,.5,"#ed9060"),nt(o,0,.7,0,.8,.65,.61,ct);for(let l of[-1,1])nt(o,l*.22,1,0,.18,.48,.2,ct).rotation.z=-l*.24,nt(o,l*.14,.71,.288,.065,.09,.045,mr),nt(o,l*.24,.64,.236,.1,.045,.06,"#ffa69c");nt(o,0,.64,.31,.08,.06,.05,mr),bt(o,0,1.57,0,.088,.32,.1,pn),nt(o,0,1.32,0,.1,.1,.1,pn),bt(e,0,-.25,0,5.55,.48,5.55,i.night?"#434071":"#ad7755"),bt(e,0,-.05,0,5.58,.19,5.58,s);for(let l=0;l<25;l++){let[c,h]=rs(l);i.slots.includes(l)||bt(e,c,.042,h,.985,.045,.985,(c+h)%2?r:i.night?"#a08386":"#ffe1ad")}function a(l,c,h,u){Dt(l,c,.42*u,h,.14*u,.83*u,.14*u,Nt);for(let f=0;f<3;f++)nt(l,c,(.73+.24*f)*u,h,(.87-f*.14)*u,.65*u,(.84-f*.15)*u,[Rs,"#69b982","#9adb81"][f])}for(let l=0;l<9;l++){let c=new Lt,[h,u]=rs(i.slots[l]);if(c.position.set(h,.07,u),e.add(c),c.userData.index=l<5?l:l===5?1:l===6?4:0,t.push(c),[1,2,4].includes(l)){let f=l===1?"#538cca":l===2?"#ef7174":"#996dc8";bt(c,0,.57,0,1.44,1.14,1.08,ct);for(let d=0;d<4;d++)bt(c,0,1.14+d*.12,0,1.68-d*.31,.18,1.32,f);bt(c,0,.36,.56,.39,.72,.08,Nt);for(let d of[-1,1])bt(c,d*.48,.55,.56,.32,.42,.09,i.night?pn:"#70cbd2"),Dt(c,d*.48,.55,.62,.035,.42,.04,ct);for(let d=-3;d<=3;d++)bt(c,d*.216,.96,.68,.22,.17,.44,d%2?f:ct).rotation.x=.27;l===2?(Cs(c,Oa,0,1.77,0,.42,.31,.42,ct),nt(c,.21,1.77,0,.23,.24,.11,ct),nt(c,0,1.93,0,.33,.025,.33,Nt)):l===1?(bt(c,0,1.74,0,.48,.42,.46,pn),Dt(c,0,1.74,0,.12,.45,.47,ct)):bt(c,.47,1.56,-.18,.24,.62,.25,Nt)}else if(l===3){for(let f of[-1,1])Dt(c,f*.38,.63,0,.09,1.26,.09,Nt);bt(c,0,1.25,0,.98,.12,.15,"#f46468");for(let f of[-1,1])Dt(c,f*.21,.82,0,.035,.86,.035,ct);bt(c,0,.39,0,.62,.12,.41,pn)}else l===5||l===6?(Dt(c,0,.6,0,.075,1.2,.075,mr),nt(c,0,1.25,0,.34,.42,.34,pn),bt(c,0,1.47,0,.39,.1,.39,mr)):a(c,0,0,l===0?1:.7)}for(let l of[-1,1]){a(e,1.02*l,-2.18,.75);for(let c=0;c<6;c++)nt(e,l*(1.68+c*.13),.13,2.35+.06*Math.sin(c*4),.16,.16,.16,c%2?ct:pn)}nt(e,0,.069,0,1.18,.028,1.18,"#eb9863"),nt(e,0,.078,0,1,.028,1,ct);for(let l=0;l<4;l++)nt(e,(l-1.5)*.16,.095,-.16+.07*Math.abs(l-1.5),.135,.025,.17,"#db8665");if(nt(e,0,.095,.12,.42,.025,.29,"#db8665"),i.rain)for(let l=0;l<60;l++)n.push(Dt(e,Math.sin(l*73)*6,l%4,Math.cos(l*17)*6,.014,.18,.014,"#beeaff"));return{room:e,props:t,drops:n}}var Ba=(i,e)=>[i.petId,e.petId].sort().join("/"),nd=i=>i>=10?"\u0E04\u0E39\u0E48\u0E0B\u0E35\u0E49":i>=5?"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2A\u0E19\u0E34\u0E17":i>=2?"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E25\u0E48\u0E19":"\u0E40\u0E23\u0E34\u0E48\u0E21\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01";function Rg(i){if(i.family==null)return!0;let{ids:e,links:t}=i.family;if(!Array.isArray(i.pets)||!Array.isArray(e)||e.length>2||new Set(e).size!==e.length||!t||typeof t!="object"||Array.isArray(t))return!1;let n=new Set(i.pets.map(s=>s.petId));return e.every(s=>n.has(s))&&Object.entries(t).every(([s,r])=>{let[o,a,...l]=s.split("/");return!l.length&&o<a&&n.has(o)&&n.has(a)&&Number.isSafeInteger(r)&&r>0})}function Cg(i){let e=[11,13,16,18,7,17,...Array.from({length:25},(t,n)=>n)].filter(t=>t!==12&&!i.slots.some(n=>n>=0&&n%25===t));return[...new Set(e)].slice(0,2)}var id=[[-5,0],[5,0],[0,5]],ka=["\u0E2A\u0E27\u0E19\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30","\u0E0B\u0E38\u0E49\u0E21\u0E2A\u0E32\u0E22\u0E23\u0E38\u0E49\u0E07","\u0E17\u0E48\u0E32\u0E40\u0E23\u0E37\u0E2D"],ah=["","\u{1F44B}","\u2764\uFE0F","\u2B50"];function lh(i,e){return Math.hypot(i+5,e+5)<1.1?3:id.findIndex(([t,n])=>Math.hypot(i-t,e-n)<1.05)}var wb=new Set(["-2,-1","-2,-2","0,-2","2,-1","2,-2","-1,-1","1,-1","-2,2","2,2","-5,-1","-4,-1","-6,-1","4,-1","6,-1","1,1","-5,-6","0,-3","2,-3","-2,-3"]);function oh(i,e){return Math.abs(i)<=6&&Math.abs(e)<=6&&!wb.has(Math.round(i)+","+Math.round(e))&&!(e>3.5&&Math.abs(i)>.5&&Math.abs(i)<2.5)}function Tb(i,e,t,n){if(t=Math.round(t),n=Math.round(n),!oh(t,n))return[];let s=[[Math.round(i),Math.round(e),[]]],r=new Set;for(let[o,a,l]of s){if(o===t&&a===n)return l.length?l:[[t,n]];for(let[c,h]of[[o+1,a],[o-1,a],[o,a+1],[o,a-1]]){let u=c+","+h;!oh(c,h)||r.has(u)||(r.add(u),s.push([c,h,[...l,[c,h]]]))}}return[]}function sd(){let i=0,e=0,t=0,n=0,s=[],r=0;return{pose:()=>[i,e],guide(o,a){return t=n=0,s=Tb(i,e,o,a),!!s.length},stick(o,a){t=o,n=a,s=[]},step(o){let a=t,l=n;s.length&&(a=s[0][0]-i,l=s[0][1]-e);let c=Math.hypot(a,l),h=Math.min(o*2.6,s.length?c:1);if(c>.001){let u=h*a/c,f=h*l/c;oh(i+u,e)&&(i+=u),oh(i,e+f)&&(e+=f),r=Math.atan2(a,l)}return s.length&&c<=h+.001&&s.shift(),{x:i,z:e,face:r,moving:c>.001}}}}var mo,Ga,ld,za,Lg=0;function hd(i){za={x:Math.max(-.91,Math.min(.91,i))},Lg=performance.now()+1350}var Ab=document.querySelector(".shadow");qc.setURLModifier(i=>window.MOCHI?.[i]||i);var Is=document.querySelector("canvas"),po=document.querySelector("#fallback"),Ls=new jo,$t=new ji(-2,2,4,-1,.1,50),Li,Jn,hh,ch="",ud=-.13,uh=1,Dg="",Ha=0,mn=!1,rd=0;var Eb=0,Et=new Lt;Ls.add(Et,new fa(16775410,16761758,1.72));for(let[i,e,t,n,s]of[[-4,6,4,2.03,16772319],[3,4,-3,3.1,16764023],[3,2,4,.62,15331071]]){let r=new ir(s,n);r.position.set(i,e,t),Ls.add(r)}$t.position.set(0,1.9,10);$t.lookAt(0,0,0);try{if(!Is.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!0}))throw Error();Li=new jc({canvas:Is,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Li.toneMapping=lc,Li.toneMappingExposure=1.15}catch{Li=dg(Is)}var cd=!1,pt=null,od="",os,Ps=.23,Dn=12,bn=[],xr=0,fh="",Va=0,di=new Lt,dh=new It(new Zi(1,18,8),new Pn({color:"#ac6950"}));dh.scale.set(.41,.012,.3);di.add(Et,dh);Ls.add(di);var ad=new xa,Rb=new Gn(new N(0,1,0),-.07);function fd(i){if(!pt)return{};let e=Is.getBoundingClientRect();$t.updateMatrixWorld(),os.room.updateMatrixWorld(),ad.setFromCamera({x:(i.clientX-e.left)/e.width*2-1,y:1-(i.clientY-e.top)/e.height*2},$t);let t=ad.intersectObjects(os.props,!0)[0]?.object;for(;t&&t.userData.index==null;)t=t.parent;let n=ad.ray.intersectPlane(Rb,new N),s=n&&Math.abs(n.x)<2.5&&Math.abs(n.z)<2.5?Math.round(n.x)+2+5*(Math.round(n.z)+2):-1;return{index:t?.userData.index,tile:s,x:n?.x,z:n?.z}}function Ng(i,e){let[t,n]=i.split("-"),s=xn.find(o=>o.name===t),r=e?{...s,g:e,coat:e.fur?"#"+new Ie(s.coat).lerp(new Ie(Sg[e.fur]),e.fur===6?.65:.22).getHexString():s.coat,iris:bg[e.eye],ear:s.ear*(.94+e.ear*.06),tail:s.tail*(.9+.1*e.tail)}:s;return{age:n,c:r}}var gr=[],Ig="";function Pg(i){i.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})}var Wa=sd();function Xa(){return Wa.pose()}function go(i,e){Wa.stick(i,e)}function ph(i,e){return Wa.guide(i,e)}function Ug(i){pt?.h.town&&Fg({...pt,friends:i})}function Cb(i,e){let{x:t,z:n,face:s,moving:r}=Wa.step(e);di.position.set(t,.1,n),di.rotation.y=r?s:0,dr(mo,Et,i,r?"follow":"look",i*.001%6,Ga,0,mn,!1,r?{x:.24}:null),Et.position.x=Et.position.z=Et.rotation.y=0,r&&!mn&&(Et.position.y+=.05*Math.abs(Math.sin(i*.014))),$t.position.set(t,8,n+9),$t.lookAt(t,.54,n),$t.updateMatrixWorld()}function Fg(i){let e=i?.friends||[],t=JSON.stringify([e.map(({pose:s,...r})=>r),i?.h]);if(t===Ig){gr.forEach((s,r)=>s.pose=e[r]?.pose);return}Ig=t;for(let s of gr)Ls.remove(s.base),s.mesh&&Pg(s.mesh);if(gr=[],!Li||!e.length)return;let n=Cg(i.h);for(let[s,r]of e.entries()){let o=new Lt,a=new Lt,l={...r,base:o,body:a,tile:n[s]};gr.push(l);let[c,h]=rs(l.tile);o.position.set(r.pose?.[0]??c,.08,r.pose?.[1]??h),o.scale.setScalar(r.key.endsWith("Adult")?.325:.41),o.add(a,dh.clone()),Ls.add(o);let{age:u,c:f}=Ng(r.key,r.g);new Pa().load(f.base+"-"+u+".glb",d=>{if(!gr.includes(l)){Pg(d.scene);return}l.mesh=d.scene,a.add(l.mesh),l.mesh.scale.multiplyScalar(r.g?.scale??1),l.rig=mf(l.mesh,f,u==="Adult"),xf(l.rig,r.items),l.mix=new Jr(l.mesh),l.mix.clipAction(d.animations[0]).play()},void 0,()=>{o.visible=!1})}}function Ib(i,e){let t=pt.party,n=(i-t?.time)/1e3,s=!1;for(let[r,o]of gr.entries()){if(!o.mesh)continue;if(mn||o.mix.update(e),pt.h.town&&o.pose){let f=o.pose[0]-o.base.position.x,d=o.pose[1]-o.base.position.z,m=Math.hypot(f,d)>.06;o.base.position.x+=f*Math.min(1,e*3),o.base.position.z+=d*Math.min(1,e*3),o.base.rotation.y=m?Math.atan2(f,d):0,dr(o.rig,o.body,i,m?"follow":o.pose[2]?"love":"look",i*.001%3,o.trait,0,mn,!1,m?{x:.24}:null),o.body.position.x=o.body.position.z=o.body.rotation.y=0;continue}let a=t?.id===o.id&&n>=0&&n<2.35,l=["ball","food","look"][t?.kind-5],{x:c,z:h}=o.base.position,u=(i*.001+r*3)%6;dr(o.rig,o.body,i,a?l:o.g?.habit??"look",a?n:u,o.trait,0,mn,!1,null),o.body.position.x=o.body.position.z=o.body.rotation.y=0,o.base.rotation.y=a?Math.atan2(-c,-h):Ps-c*.19,a&&(s=!0,di.rotation.y=Math.atan2(c,h),dr(mo,Et,i,l,n,Ga,0,mn,!1,null),Et.position.x=Et.position.z=Et.rotation.y=0,!mn&&l==="ball"&&(Et.position.y+=.35*Math.abs(Math.sin(n*6)),o.body.position.y+=.35*Math.abs(Math.cos(n*6))))}return s}function Og(i){let e=i?JSON.stringify(i):"";if(e!==od){if((!pt||!i)&&(Dn=12,Ps=.23),i?.h.town&&!pt?.h.town&&(Wa=sd()),Fg(i),os&&i&&JSON.stringify([i.h,i.edit,i.selected,i.big,i.rug])===JSON.stringify([pt.h,pt.edit,pt.selected,pt.big,pt.rug])){pt=i,od=e,Dn=12,bn=[],xr=0,fh="",Va=performance.now();return}os&&Ls.remove(os.room),pt=i,od=e,bn=[],xr=0,fh="",Va=performance.now(),i?(os=i.h.town?Eg(i.h):Ag(i.h,i.selected,i.edit,i.rug),Ls.add(os.room),Dn=12,di.scale.setScalar(i.big?.325:.41)):(os=null,di.scale.setScalar(1),di.position.set(0,0,0),di.rotation.y=0,$t.position.set(0,1.9,10),$t.lookAt(0,0,0)),dh.visible=!!i,qa()}}function Bg(i){Ps=Math.max(-.54,Math.min(.54,Ps+i)),qa()}function mh(i){if(!pt||i<0||i>24)return!1;if(pt.h.town){let[s,r]=rs(i);return ph(s,r)}let e={slots:[...pt.h.slots,...gr.map(s=>s.tile)]};pt.h.town&&e.slots.unshift(...Array(8).fill(-1));let t=pt.h.slots.findIndex(s=>dn(s)===i),n=ed(e,Dn,i);return!n&&t>=0&&(n=[i-1,i+1,i-5,i+5].filter(r=>r>=0&&r<25&&Math.abs(r%5-i%5)<2).map(r=>ed(e,Dn,r)).filter(Boolean).sort((r,o)=>r.length-o.length)[0]),n?(bn=n,xr=0,Va=performance.now(),fh=t===1?"sleep":t===0||t===7?"yawn":t===5?"food":t===11?"yay":t>=0?"look":"",mn&&(Dn=n.at(-1)??Dn,bn=[]),Ha=performance.now(),!0):!1}function Pb(i,e){if(mn||os.drops?.forEach((c,h)=>c.position.y=4-(i*.003+h*1.37)%4),pt.h.town)return Cb(i,e);if(!pt.edit&&!mn&&!bn.length&&i-Va>9e3){Va=i;let c=[12,17,13,11,...[0,1,5,11].map(h=>dn(pt.h.slots[h])).filter(h=>h>=0)];mh(c[Math.floor(Math.random()*c.length)])}xr+=e*1.95,bn.length&&xr>=1&&(Dn=bn.shift(),xr=0,Ha=i);let[t,n]=rs(Dn),[s,r]=rs(bn[0]??Dn),o=bn.length?Math.min(1,xr):0,a=c=>{if(pt.h.town)return .1;let h=pt.h.slots.findIndex(u=>dn(u)===c);return[1,0,7].includes(h)?.49:.08},l=a(Dn)+(a(bn[0]??Dn)-a(Dn))*o;di.position.set(t+(s-t)*o,l,n+(r-n)*o),di.rotation.y=bn.length?Math.atan2(s-t,r-n):Ps,dr(mo,Et,i,bn.length?"follow":fh,(i-Ha)/1e3,Ga,0,mn,!1,bn.length?{x:.24}:null),Et.position.x=0,Et.position.z=0,Et.rotation.y=0,bn.length&&(Et.position.y+=.06*Math.abs(Math.sin(i*.012)))}function qa(){cd=document.body.classList.contains("saver");let i=Is.clientWidth,e=Is.clientHeight,t=Math.min(cd?1.15:2,devicePixelRatio);if(Li?.setSize(Math.min(i*t,960),Math.min(e*t,1760),!1),pt){let s=Math.max(8.7,(5.85+Math.abs(Math.sin(Ps))*3.5)*e/i);pt.h.town&&(s=Math.max(7,6.8*e/i)),$t.position.set(Math.sin(Ps)*10,7.8,Math.cos(Ps)*10),$t.lookAt(0,.92,0),Object.assign($t,{left:-s*i/e/2,right:s*i/e/2,top:s*(pt.edit?.407:.48),bottom:-s*(pt.edit?.593:.52)}),$t.updateProjectionMatrix(),$t.updateMatrixWorld();return}let n=Math.max(7.1,4.52*e/i)/uh;Object.assign($t,{left:-n*i/e/2,right:n*i/e/2,top:n*.69,bottom:-n*.31}),$t.updateProjectionMatrix()}new ResizeObserver(qa).observe(Is);function Ya(i,e=1){ud+=i,uh=Math.max(.85,Math.min(1.3,uh*e)),qa()}function _r(i){za=null,Dg=i,Ha=performance.now()}function dd(i,e,t,n,s,r=null){Ga=n,ld=s,ld||(za=null),mn=t,Is.style.visibility=i?"visible":"hidden",po.hidden=!0;let o=i+":"+e+":"+(r?.n??"");if(o===ch){po.hidden=!!Li&&!!Jn||!i;return}if(ch=o,Et.position.set(0,0,0),Et.scale.setScalar(1),ud=-.13,uh=1,qa(),Jn&&(Et.remove(Jn),Jn.traverse(c=>{c.geometry?.dispose(),c.material?.dispose()}),Jn=null,hh=null),!i||(po.src=window.MOCHI?.[i+".png"]||i+".png",po.hidden=!1,!Li))return;let{age:a,c:l}=Ng(i,r);new Pa().load(l.base+"-"+a+".glb",c=>{if(ch!==o){c.scene.traverse(h=>{h.geometry?.dispose(),h.material?.dispose()});return}po.hidden=!0,Jn=c.scene,Et.add(Jn),Eb=performance.now(),l.g&&Jn.scale.multiplyScalar(l.g.scale),mo=mf(Jn,l,a==="Adult"),xf(mo,e),hh=new Jr(Jn),hh.clipAction(c.animations[0]).play(),Jn.traverse(h=>{h.material&&(h.material.roughness=Math.max(.32,h.material.roughness))})},void 0,()=>{ch===o&&(po.hidden=!1)})}function kg(i){if(requestAnimationFrame(kg),!Jn||document.hidden||i-rd<(mn?95:Li?.cpu?60:cd?51:32))return;let e=Math.min(.07,(i-rd)/1e3);rd=i,mn||hh.update(e),i>Lg&&(za=null),pt?(Pb(i,e),Ib(i,e)):dr(mo,Et,i,Dg,(i-Ha)/1e3,Ga,ud,mn,ld,za),Ab.style.transform="translateX("+Et.position.x*100/($t.right*1.28)+"%) scale("+(1-Et.position.y*.52)+")",Li.render(Ls,$t)}requestAnimationFrame(kg);var ls=xn.map(i=>i.name),$n=xn.map(i=>i.thai),as=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),on=i=>Math.min(20,1+Math.floor(i.xp/40));function zg(i,e,t){let n=xn.map((r,o)=>o).filter(r=>i===2||Hn(r)===(i===0)),s=n.filter(r=>!e.includes(r));return t>=9&&s.length?s:n}function Hg(i,e=Math.random){let t=i.filter(Hn),n=i.filter(r=>!Hn(r)),s=t.length&&n.length?e()<.5?t:n:i;return s[Math.floor(e()*s.length)]}function yr(i){i.daily.date!==as()&&(i.daily={date:as(),care:[],paid:0});let e=i.daily;!e.c&&e.care.length>=2&&(e.c=!0,i.coins+=30),!e.m&&e.play&&(e.m=!0,i.coins+=20),!e.t&&e.c&&e.m&&(e.t=!0,i.tickets++)}var Za="0.16.0",Lb=()=>crypto.randomUUID();function Vg(i,e,t=Lb){let n=structuredClone(i);if(n?.ver!==1||n.schema!=null&&![1,2].includes(n.schema))throw Error("unsupported");if(n.schema!==2){n.phase==="welcome"&&n.daily&&Object.keys(n.daily).length===0&&(n.daily={care:[],paid:0}),n.schema=2,n.playerId=t(),n.savedAt=Date.now();for(let r of n.pets)r.petId=t()}let s=r=>typeof r=="string"&&/^[a-f\d]{8}(-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(r);if(!s(n.playerId)||!Number.isSafeInteger(n.savedAt)||!e(n)||!n.pets.every(r=>s(r.petId))||new Set(n.pets.map(r=>r.petId)).size!==n.pets.length)throw Error("invalid");return n}function pd(i,e){try{let t=JSON.parse(i.getItem(e+".history"));return Array.isArray(t)?t.filter(n=>n&&typeof n.raw=="string"&&Number.isFinite(n.time)).slice(0,5):[]}catch{return[]}}function md(i,e,t,n){if(!t)return;let s=pd(i,e);s[0]?.raw!==t&&i.setItem(e+".history",JSON.stringify([{raw:t,reason:n,time:Date.now()},...s].slice(0,5)))}function Gg(i,e,t){return i?i.account!==t.code||i.player!==e.playerId?"account":i.version===t.version?i.rev===e.rev?"clean":"push":t.version>i.version&&i.rev===e.rev?"pull":"conflict":"off"}function Wg(i,e=Za){if(!/^\d+\.\d+\.\d+$/.test(i))return!1;let t=e.split(".").map(Number);for(let[n,s]of i.split(".").map(Number).entries())if(s!==t[n])return s>t[n];return!1}var xo=["\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E01\u0E2D\u0E14\u0E01\u0E31\u0E19","\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E07\u0E35\u0E1A","\u0E40\u0E25\u0E48\u0E19\u0E1A\u0E2D\u0E25","\u0E27\u0E34\u0E48\u0E07\u0E44\u0E25\u0E48\u0E01\u0E31\u0E19","\u0E41\u0E1A\u0E48\u0E07\u0E02\u0E19\u0E21","\u0E40\u0E25\u0E48\u0E19\u0E0B\u0E48\u0E2D\u0E19\u0E2B\u0E32"];function gh(i,e,t="",n=Date.now()){i.life??={count:Array(8).fill(0),logs:[]};let s=i.life;s.count[e]++,s.logs.unshift({i:e,friend:t,time:n}),s.logs.length=Math.min(16,s.logs.length)}function xh(i,e=Date.now()){let[t,n,s,r]=i.stats,o=i.life?.logs[0];return r<25?"\u0E07\u0E48\u0E27\u0E07\u0E08\u0E31\u0E07":t<30?"\u0E2B\u0E34\u0E27\u0E41\u0E25\u0E49\u0E27":s<25?"\u0E2D\u0E22\u0E32\u0E01\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33":n<35?"\u0E40\u0E2B\u0E07\u0E32":o&&e-o.time<12e4?o.i>=4?"\u0E15\u0E37\u0E48\u0E19\u0E40\u0E15\u0E49\u0E19":o.i===1?"\u0E2D\u0E1A\u0E2D\u0E38\u0E48\u0E19\u0E43\u0E08":"\u0E2A\u0E1A\u0E32\u0E22\u0E43\u0E08":e-(o?.time??i.date)>144e5?"\u0E04\u0E34\u0E14\u0E16\u0E36\u0E07":"\u0E2D\u0E32\u0E23\u0E21\u0E13\u0E4C\u0E14\u0E35"}function Xg(i){let e=i.life;return e==null||Array.isArray(e.logs)&&e.logs.length<=16&&e.logs.every(t=>Number.isInteger(t.i)&&xo[t.i]&&Number.isFinite(t.time)&&typeof t.friend=="string"&&t.friend.length<=40)&&Array.isArray(e.count)&&e.count.length===8&&e.count.every(t=>Number.isSafeInteger(t)&&t>=0)}var Ka=50,Db=3e5;function qg(i,e){let t=new Map(i.map(r=>[r.petId,r])),n=new Set,s=[e.petId];for(let r of s)n.has(r)||(n.add(r),s.push(...t.get(r)?.origin?.ids||[]));return n}function _h(i,e,t){if(!e||!t||e===t)return"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E2A\u0E2D\u0E07\u0E15\u0E31\u0E27";if(on(e)<20||on(t)<20)return"\u0E15\u0E49\u0E2D\u0E07\u0E42\u0E15\u0E16\u0E36\u0E07 Lv.20 \u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48";if(Hn(e.b)!==Hn(t.b))return"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E21\u0E32\u0E04\u0E39\u0E48\u0E2B\u0E21\u0E32 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E21\u0E27\u0E04\u0E39\u0E48\u0E41\u0E21\u0E27";if(!e.sex||!t.sex||e.sex===t.sex)return"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1E\u0E28\u0E1C\u0E39\u0E49\u0E41\u0E25\u0E30\u0E40\u0E1E\u0E28\u0E40\u0E21\u0E35\u0E22";let n=qg(i.pets,e);return[...qg(i.pets,t)].some(s=>n.has(s))?"\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E2A\u0E32\u0E22\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19":(i.family?.links[Ba(e,t)]||0)<2?"\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A 2 \u0E04\u0E23\u0E31\u0E49\u0E07":""}function Nb(i,e,t=Math.random){let n=(h,u)=>t()<.5?h:u,s=Wt(i),r=Wt(e),o=t()<.05,a=o?6:n(s.fur,r.fur),l=o?6:n(s.eye,r.eye),c=2**32+a+7*(l+7*(n(s.size,r.size)+3*(n(s.second,r.second)+6*(n(s.hobby,r.hobby)+5*Math.floor(t()*65536)))));return{ids:[i.petId,e.petId],code:c,rare:o}}function Yg(i,e,t,n){return i.nest||i.coins<Ka||_h(i,e,t)?!1:(i.coins-=Ka,i.nest={origin:Nb(e,t),b:Math.random()<.5?e.b:t.b,trait:Math.random()<.5?e.trait:t.trait,ready:n+Db,held:!1},!0)}function Zg(i,e){let t=i.nest;if(!t||e<t.ready)return!1;let n={petId:crypto.randomUUID(),b:t.b,origin:t.origin,trait:t.trait,sex:Math.random()<.5?1:2,name:"\u0E42\u0E21\u0E08\u0E34\u0E19\u0E49\u0E2D\u0E22",xp:0,bond:t.held?5:0,date:e,tick:e,stats:[90,95,90,100],items:[]};return i.index=i.pets.length,i.pets.push(n),i.phase="naming",delete i.nest,!0}function Kg(i){let e=new Map;function t(s){let r=s.origin;if(!r||!Array.isArray(r.ids)||r.ids.length!==2||r.ids[0]===r.ids[1]||typeof r.rare!="boolean"||!Number.isInteger(r.code)||r.code<2**32||r.code>=2**32+4410*65536)return!1;let o=r.ids.map(a=>e.get(a));return o.every(a=>a&&Number.isInteger(a.b)&&a.b>=0&&a.b<48)&&Hn(o[0].b)===Hn(o[1].b)&&o.some(a=>a.b===s.b)&&o.some(a=>a.trait===s.trait)&&(!r.rare||Es(r.code).fur===6&&Es(r.code).eye===6)}for(let s of i.pets){if(s.origin!=null&&!t(s))return!1;e.set(s.petId,s)}let n=i.nest;return n==null||t(n)&&typeof n.held=="boolean"&&Number.isSafeInteger(n.ready)&&n.ready>0}var gd=["\u0E2A\u0E27\u0E19","\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32","\u0E04\u0E32\u0E40\u0E1F\u0E48","\u0E2A\u0E19\u0E32\u0E21\u0E40\u0E25\u0E48\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19"],Ub=[5,0,2,9,4],yh=["\u0E1E\u0E23\u0E21\u0E40\u0E14\u0E34\u0E21","\u0E14\u0E2D\u0E01\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30","\u0E17\u0E30\u0E40\u0E25\u0E14\u0E32\u0E27","\u0E21\u0E30\u0E19\u0E32\u0E27\u0E42\u0E0B\u0E14\u0E32"];function Fb(i){let e=new Date(i).getHours();return{night:e<6||e>=18,rain:[1,4].includes(Math.floor(i/18e5)%7)}}function xd(i){return{...Fb(i),town:!0,slots:[...Ub,6,8,20,24]}}function Jg(i){return i==null||(i.trip==null||typeof i.trip.date=="string"&&Number.isInteger(i.trip.mask)&&i.trip.mask>=0&&i.trip.mask<=15)&&Array.isArray(i.rugs)&&i.rugs.length<=4&&i.rugs.every(e=>Number.isInteger(e)&&!!yh[e])&&i.rugs.includes(0)&&i.rugs.includes(i.rug)&&Number.isSafeInteger(i.walk)&&i.walk>=0}function $g(i,e){if(!Number.isInteger(e)||!yh[e])return!1;if(!i.town.rugs.includes(e)){if(i.coins<65)return!1;i.coins-=65,i.town.rugs.push(e)}return i.town.rug=e,!0}var Di=[["\u0E1A\u0E32\u0E23\u0E34\u0E2A\u0E15\u0E49\u0E32","\u0E0A\u0E07\u0E19\u0E21\u0E2D\u0E38\u0E48\u0E19\u0E17\u0E35\u0E48\u0E04\u0E32\u0E40\u0E1F\u0E48","food"],["\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A","\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E22\u0E48\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","heart"],["\u0E04\u0E19\u0E2A\u0E27\u0E19","\u0E14\u0E39\u0E41\u0E25\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49\u0E17\u0E35\u0E48\u0E2A\u0E27\u0E19","landscape"],["\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E49\u0E32\u0E19","\u0E08\u0E31\u0E14\u0E02\u0E2D\u0E07\u0E1A\u0E19\u0E0A\u0E31\u0E49\u0E19\u0E27\u0E32\u0E07","gift"],["\u0E42\u0E04\u0E49\u0E0A\u0E01\u0E35\u0E2C\u0E32","\u0E0B\u0E49\u0E2D\u0E21\u0E1A\u0E2D\u0E25\u0E17\u0E35\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E40\u0E25\u0E48\u0E19","play"]],Ds=[[1,6,6],[15,14,22],[60,24,48]],_d=["\u0E1D\u0E36\u0E01\u0E07\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32\u0E01\u0E30","\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23"],yd=[0,3,8,16],_o=i=>yd.filter(e=>i>=e).length-1,yo=i=>i.work||{done:Di.map(()=>0),income:0,active:null},Nn=i=>Number.isSafeInteger(i)&&i>=0;function jg(i){if(i.work==null)return!0;let{done:e,income:t,active:n}=i.work;return Array.isArray(e)&&e.length===Di.length&&e.every(Nn)&&Nn(t)&&(n===null||!!n&&Nn(n.job)&&!!Di[n.job]&&Nn(n.slot)&&!!Ds[n.slot]&&Nn(n.start)&&Nn(Ns(n)))}var Ns=i=>i.start+Ds[i.slot][0]*6e4,vh=(i,e,t)=>Math.round(Ds[t][2]*(100+_o(yo(i).done[e])*20+(Wt(i).hobby===e?10:0))/100);function Qg(i,e,t,n){let s=yo(i);return s.active||!Nn(e)||!Di[e]||!Nn(t)||!Ds[t]||!Nn(n)||i.stats[3]<Ds[t][1]?!1:(i.stats[3]-=Ds[t][1],i.work={...s,active:{job:e,slot:t,start:n}},!0)}function e0(i,e,t){let n=yo(e),s=n.active;if(!s||!Nn(t)||t<Ns(s))return null;let r=s.job,o=vh(e,r,s.slot),a=_o(n.done[r]);if(!Nn(i.coins+o)||!Nn(n.income+o)||!Nn(n.done[r]+1))return null;i.coins+=o,n.income+=o,n.done[r]++,n.active=null;let l=_o(n.done[r]);return{amount:o,promotion:l>a?_d[l]:""}}function vd(i){return"MP7-"+btoa(Array.from(new TextEncoder().encode(JSON.stringify(i)),e=>String.fromCharCode(e)).join(""))}function Sn(i){if(typeof i!="string"||i.length>750||!i.startsWith("MP7-"))throw Error();let e=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(i.slice(4)),t=>t.charCodeAt(0))));if(!Array.isArray(e)||![5,7].includes(e.length)||typeof e[0]!="string"||!e[0].trim()||e[0].length>40||![48,2,3,5].every((t,n)=>Number.isInteger(e[n+1])&&e[n+1]>=0&&e[n+1]<t)||e.length===7&&(!Number.isInteger(e[5])||e[5]<0||e[5]>=2**32+4410*65536||!Fa(e[6])||Object.keys(e[6]).some(t=>!["theme","slots"].includes(t))))throw Error();return e}var cs=0,Ui=!1,Rh=0,Sd=0,mi=null,Ob=["\u0E28\u0E35\u0E23\u0E29\u0E30","\u0E25\u0E33\u0E15\u0E31\u0E27","\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07"],Bb=[["\u0E1C\u0E21","\u0E2B\u0E21\u0E27\u0E01"],["\u0E04\u0E2D","\u0E0A\u0E38\u0E14","\u0E2B\u0E25\u0E31\u0E07"],["\u0E40\u0E1A\u0E32\u0E30","\u0E2D\u0E2D\u0E23\u0E32"]],Be=i=>document.querySelector(i),Po=Be("#ui"),yi="mochi.v1",Un=Be("main"),t0=["\u0E42\u0E21\u0E08\u0E34","\u0E16\u0E38\u0E07\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E15\u0E49\u0E32\u0E2B\u0E39\u0E49","\u0E21\u0E30\u0E25\u0E34","\u0E1E\u0E38\u0E14\u0E14\u0E34\u0E49\u0E07","\u0E14\u0E31\u0E07\u0E42\u0E07\u0E30","\u0E02\u0E49\u0E32\u0E27\u0E1B\u0E31\u0E49\u0E19"],Bi=["\u0E02\u0E35\u0E49\u0E2D\u0E49\u0E2D\u0E19","\u0E0B\u0E38\u0E01\u0E0B\u0E19","\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32","\u0E0A\u0E48\u0E32\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E02\u0E35\u0E49\u0E40\u0E25\u0E48\u0E19"],Mh=i=>i[Math.floor(Math.random()*i.length)],rt=i=>String(i).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),E={ver:1,rev:0,phase:"welcome",player:"",pets:[],index:0,coins:0,tickets:0,miss:0,daily:{},best:[0,0],owned:["scarf"],quiet:matchMedia("(prefers-reduced-motion:reduce)").matches},Bn=!1,W,re="",Nd=2,wd=2,Ch="",n0;var qt,_t=()=>Date.now(),Td={},Xt=0,Fn=null,Bt=null,i0,hs=!1,vr="",Co="",Tn=!1,Ih=yi+".link",Mr=i=>Vg(i,M0),h0=()=>{try{return pd(localStorage,yi)}catch{return[]}},Ph=i=>i.pets.length+" \u0E15\u0E31\u0E27 \xB7 "+i.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D \xB7 "+i.tickets+" \u0E15\u0E31\u0E4B\u0E27",s0=i=>Ph(i)+(i.pets.length?" \xB7 "+i.pets[i.index].name+" Lv."+on(i.pets[i.index]):"")+" \xB7 "+new Date(i.savedAt).toLocaleString("th-TH");function kb(){yr(E);try{if(Fn=localStorage.getItem(yi),Fn!==null){let e=JSON.parse(Fn),t=Mr(e);e.schema!==2&&md(localStorage,yi,Fn,"\u0E01\u0E48\u0E2D\u0E19\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"),E=t}else E=Mr(E);let i=JSON.stringify(E);if(localStorage.setItem(yi,i),Fn=i,Os)try{Bt=JSON.parse(localStorage.getItem(Ih))}catch{}}catch{Fn!==null?(Tn=!0,re="vault",vr="\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E40\u0E01\u0E47\u0E1A\u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A\u0E44\u0E27\u0E49\u0E41\u0E25\u0E49\u0E27 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1F\u0E25\u0E4C"):Bn=!0,E.playerId||(E=Mr(E))}}function Lh(i){i?localStorage.setItem(Ih,JSON.stringify(i)):localStorage.removeItem(Ih),Bt=i}function xt(i="\u0E01\u0E48\u0E2D\u0E19\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01"){if(Bn||Tn)return!1;try{if(localStorage.getItem(yi)!==Fn)return location.reload(),!1;let e={...E,rev:E.rev+1,savedAt:_t()};if(!M0(e))throw Error("invalid save");let t=JSON.stringify(e);return(E.pets.length||i!=="\u0E01\u0E48\u0E2D\u0E19\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01")&&md(localStorage,yi,Fn,i),localStorage.setItem(yi,t),Fn=t,Object.assign(E,e),Bt&&(jn("\u0E23\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C"),Lo()),!0}catch{return Bn=!0,ce("\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E44\u0E1F\u0E25\u0E4C\u0E01\u0E48\u0E2D\u0E19\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21"),!1}}function Ad(i,e,t=!1){let n=E,s=Tn;return Bn?!1:(t||Lh(null),E={...i,rev:n.rev},Tn=!1,xt(e)?(tn=null,qt=null,mi=null,Ch="",Td={},clearTimeout(Xt),Xt=0,t||jn("\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34"),$e(""),!0):(E=n,Tn=s,!1))}function jn(i){vr=i,Be("#syncStatus")&&(Be("#syncStatus").textContent=i)}function Lo(i=1200){clearTimeout(i0),Bt&&Os&&(i0=setTimeout(()=>u0("auto"),i))}async function Ao(i,e={}){let t=await fetch("/api/club",{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(15e3),body:JSON.stringify({op:i,...e})});if(t.status===401)throw Error("signin");let n=await t.json();if(!t.ok||n.joined===!1||!n.code)throw Error(n.error||"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E43\u0E2B\u0E21\u0E48");return n}async function u0(i){if(typeof navigator<"u"&&navigator.onLine===!1&&Os){jn("\u0E2D\u0E2D\u0E1F\u0E44\u0E25\u0E19\u0E4C \xB7 \u0E40\u0E01\u0E47\u0E1A\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07"),i!=="auto"&&ce(vr);return}if(!Os||Tn||Bn||hs||Th||i==="auto"&&!Bt)return;if(i==="enable"&&!E.pets.length)return ce("\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C");hs=!0;let e=E.rev,t=Bt;try{let n=await Ao(i==="auto"?"status":"join");if(e!==E.rev||t!==Bt||localStorage.getItem(yi)!==Fn)return;let s=Gg(Bt,E,n);if(i==="auto"){if(s==="account"||s==="conflict"){jn("\u0E1E\u0E31\u0E01\u0E0B\u0E34\u0E07\u0E01\u0E4C \xB7 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32"),Bt.warn||(ce(vr),Lh({...Bt,warn:!0}));return}if(s==="clean"){jn("\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E23\u0E38\u0E48\u0E19 "+n.version);return}if(s==="pull"&&(re||Xt||qt||E.phase!=="home"||document.hidden)){jn("\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E21\u0E35\u0E40\u0E0B\u0E1F\u0E43\u0E2B\u0E21\u0E48 \xB7 \u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E2B\u0E25\u0E14");return}}let r=i==="pull"||i==="auto"&&s==="pull",o=i==="auto"&&s==="push",a;if(r||!o&&n.version){if(!n.version)return ce("\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E40\u0E0B\u0E1F\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C");let c=await Ao("load",{account:n.code});if(c.version!==n.version||E.rev!==e||Bt!==t)return jn("\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E25\u0E49\u0E27 \u0E42\u0E1B\u0E23\u0E14\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48");a=Mr(c.save)}if(i!=="auto"){let c="\u0E1A\u0E31\u0E0D\u0E0A\u0E35 "+n.code+`
\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49 `+s0(E)+`
\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C `+(a?s0(a):"\u0E27\u0E48\u0E32\u0E07")+`
`;if(!confirm(c+(r?"\u0E42\u0E2B\u0E25\u0E14\u0E08\u0E32\u0E01\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E41\u0E17\u0E19\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07":n.version?"\u0E43\u0E0A\u0E49\u0E40\u0E0B\u0E1F\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E41\u0E17\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C":"\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E02\u0E36\u0E49\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C")+(i==="enable"||r?" \u0E41\u0E25\u0E30\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34?":"?")))return}if(e!==E.rev||t!==Bt||localStorage.getItem(yi)!==Fn)return;let l=n.version;if(r){if(i==="auto"&&(re||qt||Xt||E.phase!=="home"||a.playerId!==E.playerId))return jn("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E2B\u0E25\u0E14\u0E40\u0E0B\u0E1F\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E40\u0E2D\u0E07\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32");if(!Ad(a,"\u0E01\u0E48\u0E2D\u0E19\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C",!0))return}else{if(!E.pets.length)return ce("\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C");if(l=(await Ao("backup",{account:n.code,version:l,save:E})).version,Bt!==t)return}(i!=="push"||Bt)&&Lh({account:n.code,version:l,player:E.playerId,rev:r?E.rev:e}),_i?.code===n.code&&(_i.version=l),jn((Bt?"\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27":"\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27")+" \xB7 \u0E23\u0E38\u0E48\u0E19 "+l),(i!=="auto"||r)&&ce(vr),E.rev!==e&&!r&&Lo(),["vault","online"].includes(re)&&We()}catch(n){if(n.message==="signin"){jn("\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E43\u0E0A\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C"),i!=="auto"&&$e("signin");return}jn(n.message?.includes("\u0E40\u0E0B\u0E1F")?n.message:"\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \xB7 \u0E40\u0E01\u0E47\u0E1A\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07"),i!=="auto"&&ce(vr)}finally{hs=!1}}function zb(){let i=h0().map(({time:e,raw:t,reason:n},s)=>{try{let r=Mr(JSON.parse(t));return'<div class="paper"><small>'+rt(n)+" \xB7 "+new Date(e).toLocaleString("th-TH")+"<br>"+Ph(r)+"</small>"+B("recover"+s,"\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19")+"</div>"}catch{return""}});return ht("\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15",Ge("<small>MOCHI PAWS "+Za+" \xB7 "+(Bn?"\u0E40\u0E0B\u0E1F\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27":"\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49")+'<br>Player ID</small><input readonly value="'+E.playerId+'"><small>'+Ph(E)+"</small>","<small>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 "+new Date(E.savedAt).toLocaleString("th-TH")+'</small><small id="syncStatus">'+rt(vr||(Bt?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07"))+"</small>",Os&&!Tn&&!Bn?Ge(Bt?B("unsync","\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34"):B("enableSync","\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E14\u0E49\u0E27\u0E22\u0E40\u0E0B\u0E1F\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49"),je(B("netBackup","\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C"),B("netLoad","\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C"))):"<small>\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E44\u0E14\u0E49\u0E43\u0E19\u0E40\u0E27\u0E47\u0E1A\u0E2B\u0E25\u0E31\u0E01</small>",je(B("export","\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E44\u0E1F\u0E25\u0E4C"),B("import","\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1F\u0E25\u0E4C"))+'<input hidden type="file" accept=".json" id="file">',us||Bs||window.MOCHI?"":B("checkUpdate",Co?"\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E40\u0E1B\u0E47\u0E19 "+Co:"\u0E15\u0E23\u0E27\u0E08\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19\u0E43\u0E2B\u0E21\u0E48"),"<b>\u0E08\u0E38\u0E14\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 \xB7 \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 5 \u0E08\u0E38\u0E14</b>",...i),!Tn)}async function Ud(i=!1){if(!(us||Bs||window.MOCHI||location.protocol==="file:"))try{let{version:e}=await(await fetch("./version.json?t="+Date.now(),{cache:"no-store"})).json();if(!Wg(e)){i&&ce("\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14\u0E41\u0E25\u0E49\u0E27");return}let t=Co!==e;if(Co=e,t&&ce("\u0E21\u0E35\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19 "+e+" \xB7 \u0E40\u0E1B\u0E34\u0E14\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15"),Tn||Bn||!i||!confirm("\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E49\u0E27\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19 "+e+"?")||!xt("\u0E01\u0E48\u0E2D\u0E19\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15"))return;let n=await navigator.serviceWorker?.getRegistration();if(n&&(await n.update(),n.installing&&await new Promise(s=>{let r=n.installing;setTimeout(s,15e3),r.addEventListener("statechange",()=>{["installed","redundant"].includes(r.state)&&s()})}),n.waiting)){navigator.serviceWorker.addEventListener("controllerchange",()=>location.reload(),{once:!0}),n.waiting.postMessage("activate");return}location.reload()}catch{i&&ce("\u0E15\u0E23\u0E27\u0E08\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E42\u0E1B\u0E23\u0E14\u0E40\u0E0A\u0E47\u0E01\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15")}}addEventListener("storage",i=>{(i.key===Ih||i.key===yi&&i.newValue!==Fn)&&location.reload()});addEventListener("online",()=>Lo(100));addEventListener("focus",()=>Lo(300));var us=window.MochiAndroid,Bs=window.webkit?.messageHandlers?.mochi;function Oh(i,e=""){us?us.post(i,String(e)):Bs?.postMessage({action:i,value:String(e)})}function Fd(){E.haptic!==!1&&(us||Bs?Oh("haptic"):typeof navigator<"u"&&navigator.vibrate?.(18))}function Hb(){let i=!!(us||Bs);return ht("Web Edition",Ge("<small>MOCHI PAWS \xB7 "+Za+"</small>",B("powerMode",E.saver?"\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E41\u0E1A\u0E15 \xB7 \u0E40\u0E1B\u0E34\u0E14":"\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E41\u0E1A\u0E15 \xB7 \u0E1B\u0E34\u0E14","",E.saver?"on":""),i||navigator.vibrate?B("pulseMode",E.haptic===!1?"\u0E41\u0E23\u0E07\u0E2A\u0E31\u0E48\u0E19 \xB7 \u0E1B\u0E34\u0E14":"\u0E41\u0E23\u0E07\u0E2A\u0E31\u0E48\u0E19 \xB7 \u0E40\u0E1B\u0E34\u0E14"):"",i?B("remind","\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E43\u0E2B\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E40\u0E25\u0E48\u0E19\u0E43\u0E19 4 \u0E0A\u0E21.","heart"):"",i?B("remindOff","\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E40\u0E15\u0E37\u0E2D\u0E19"):"","<small>"+(i?"\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E2D\u0E1F\u0E44\u0E25\u0E19\u0E4C\u0E44\u0E14\u0E49 \xB7 \u0E15\u0E31\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27\u0E1A\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49 \u0E22\u0E49\u0E32\u0E22\u0E40\u0E0B\u0E1F\u0E14\u0E49\u0E27\u0E22\u0E44\u0E1F\u0E25\u0E4C JSON":Os?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E19\u0E39\u0E40\u0E0B\u0E1F \u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E21\u0E08\u0E30\u0E25\u0E2D\u0E07\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07 \xB7 \u0E43\u0E0A\u0E49\u0E44\u0E1F\u0E25\u0E4C JSON \u0E22\u0E49\u0E32\u0E22\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")+"</small>",B("vault","\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15","book"),!i&&!window.MOCHI?B("addMobile","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E01\u0E21\u0E1A\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D\u0E2B\u0E25\u0E31\u0E01"):""))}var Sh;addEventListener("beforeinstallprompt",i=>{i.preventDefault(),Sh=i});window.mochiNotice=i=>ce(i);window.mochiBack=()=>{re&&!Tn&&zh("back")};function Vb(i){if(i==="powerMode"){E.saver=!E.saver,xt(),We(),Ya(0,1);return}if(i==="pulseMode"){E.haptic=E.haptic===!1,xt(),We(),Fd();return}if(i==="remind"||i==="remindOff")return Oh(i);i==="addMobile"&&(Sh?(Sh.prompt(),Sh=null):ce("Safari \u0E43\u0E0A\u0E49\u0E41\u0E0A\u0E23\u0E4C \xB7 Chrome \u0E43\u0E0A\u0E49\u0E40\u0E21\u0E19\u0E39 \u22EE \u0E41\u0E25\u0E49\u0E27\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D\u0E2B\u0E25\u0E31\u0E01"))}function ce(i){clearTimeout(n0),Be("#toast").textContent=i,n0=setTimeout(()=>Be("#toast").textContent="",2450)}var Dh=["\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38","\u0E40\u0E1E\u0E28\u0E1C\u0E39\u0E49","\u0E40\u0E1E\u0E28\u0E40\u0E21\u0E35\u0E22"],Nh=i=>Dh[i.sex]||Dh[0],Gb=()=>[["voice","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E2A\u0E31\u0E15\u0E27\u0E4C\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07"],["fx","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C"]].map(([i,e])=>"<label>"+e+' <output id="'+i+'Val">'+(E[i]??75)+'%</output><input type="range" min="0" max="100" step="5" data-volume="'+i+'" value="'+(E[i]??75)+'"></label>').join("");function el(i,e,t){let n=tn&&Sn(tn.card);E.mute||Jd(xn[i].cat,e,n?Bi[n[4]]:t,(E.voice??75)/100,n?.length===7?Es(n[5]).pitch:re!=="model"&&W?Wt(W).pitch:1)}function wn(i=590){if(!E.mute){if(W&&["pet","hello","name"].includes(i))return el(W.b,On(W).endsWith("Baby"),W.trait);E.fx!==0&&Wh(i,!1,(E.fx??75)/100)}}Po.oninput=i=>{let e=i.target.dataset.volume;e&&(E[e]=+i.target.value,Be("#"+e+"Val").textContent=E[e]+"%")};Po.onchange=i=>{i.target.dataset.volume&&(xt(),wn(i.target.dataset.volume==="voice"&&W?"pet":590))};function xi(i="heart"){if(!E.quiet)for(let e=0;e<7;e++){let t=document.createElement("div");t.className="spark",t.innerHTML=qn(i),t.style.cssText="left:"+(19+Math.random()*58)+"%;top:"+(35+Math.random()*27)+"%;animation-delay:"+e*.063+"s",Un.append(t),setTimeout(()=>t.remove(),1900)}}for(let i=0;i<23;i++){let e=document.createElement("i");e.className="snow",e.style.cssText="width:4px;height:4px;top:"+Math.random()*93+"%;left:"+Math.random()*99+"%;animation-delay:-"+Math.random()*6+"s",Un.prepend(e)}var B=(i,e="",t="",n="")=>'<button class="'+n+'" data-a="'+i+'" aria-label="'+(e.replace(/<[^>]*>/g,"")||{sound:"\u0E40\u0E2A\u0E35\u0E22\u0E07",opts:"\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",back:"\u0E1B\u0E34\u0E14",mail:"\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22",moves:"\u0E0A\u0E27\u0E19\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19",places:"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E09\u0E32\u0E01",photo:"\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B",dress:"\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27"}[i]||i)+'">'+qn(t)+e+"</button>",pi=(i,e,t)=>B(i,e,t,"big"),Ni=(i,e)=>B(i,"",e,"round"),je=(...i)=>'<div class="row">'+i.join("")+"</div>",Ge=(...i)=>'<div class="stack">'+i.join("")+"</div>",So=i=>'<div class="bottom">'+i+"</div>",Ja=i=>'<div class="hint">'+i+"</div>",vo=i=>'<div class="title">'+i+"</div>",$a=i=>'<section class="sheet">'+i+"</section>",ht=(i,e,t=!0)=>'<div class="dark"></div><section class="dialog">'+(t?B("back","","close","close"):"")+"<h2>"+i+"</h2>"+e+"</section>",wo=i=>'<div class="bar">'+i+"</div>",wh=i=>'<div class="grid">'+i+"</div>",Mo=i=>{E.phase=i,re="",xt(),We()},$e=i=>{re=i,We()},On=i=>ls[i.b]+"-"+(on(i)>=20&&!i.small?"Adult":"Baby"),f0=()=>zg(Nd,E.pets.map(i=>i.b),E.miss),_i,Th=!1,tn,Ed,To,Os=location.hostname==="mochi-paws-27-k7m9.pluckytern2048.chatgpt.site";function Wb(){let i=W.life,e=i?.count.indexOf(Math.max(...i.count));return ht("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E02\u0E2D\u0E07 "+rt(W.name),Ge('<div class="paper">'+xh(W)+(i?" \xB7 \u0E0A\u0E2D\u0E1A"+xo[e]+"\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14":"")+"</div>",B("pair","\u0E0A\u0E27\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E21\u0E32\u0E40\u0E25\u0E48\u0E19","paw"),...i?.logs.map(t=>"<small>"+new Date(t.time).toLocaleString("th-TH",{dateStyle:"short",timeStyle:"short"})+" \xB7 "+xo[t.i]+(t.friend?" \u0E01\u0E31\u0E1A "+rt(t.friend):"")+"</small>")||["\u0E25\u0E2D\u0E07\u0E14\u0E39\u0E41\u0E25\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E04\u0E27\u0E32\u0E21\u0E17\u0E23\u0E07\u0E08\u0E33"]))}var Bh=()=>E.family??={ids:[],links:{}},Io=()=>Bh().ids.map(i=>E.pets.find(e=>e.petId===i)).filter(i=>i&&i!==W),tl=i=>Bh().links[Ba(W,i)]||0,Uh=null;function Xb(){let i=Io();return ht("\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E31\u0E27 \xB7 "+(1+i.length)+"/3",Ge(je(B("studio","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","home","on")),"<small>"+rt(W.name)+" \u0E2D\u0E22\u0E39\u0E48\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2D\u0E35\u0E01 2 \u0E15\u0E31\u0E27</small>",...E.pets.map((e,t)=>{if(e===W)return"";let n=tl(e);return'<div class="paper">'+je('<img width="58" src="'+On(e)+'.png">',"<div>"+rt(e.name)+"<br><small>"+nd(n)+" \xB7 "+n+" \u0E04\u0E23\u0E31\u0E49\u0E07</small></div>",B("join"+t,i.includes(e)?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E49\u0E2D\u0E07":"\u0E40\u0E02\u0E49\u0E32\u0E1A\u0E49\u0E32\u0E19","",i.includes(e)?"on":""))+(i.includes(e)?B("lead"+t,"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E2B\u0E25\u0E31\u0E01"):"")+"</div>"}),E.pets.length===1?"\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E32\u0E01\u0E01\u0E32\u0E0A\u0E32 \u0E41\u0E25\u0E49\u0E27\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E0A\u0E27\u0E19\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E19\u0E19\u0E30":"<small>\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19\u0E43\u0E0A\u0E49\u0E1E\u0E25\u0E31\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30 8 \xB7 \u0E2A\u0E19\u0E34\u0E17\u0E02\u0E36\u0E49\u0E19\u0E17\u0E35\u0E48 2, 5 \u0E41\u0E25\u0E30 10 \u0E04\u0E23\u0E31\u0E49\u0E07</small>"))}function r0(i){rl(),E.family&&(E.family.ids=E.family.ids.map(e=>e===E.pets[i].petId?W.petId:e)),E.index=i,E.pets[i].tick=_t(),xt()}function qb(i){let e=E.pets[i],t=Io();if(!(!e||e===W)){if(t.includes(e))t.splice(t.indexOf(e),1);else if(t.length<2)t.push(e);else return ce("\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19");Bh().ids=t.map(n=>n.petId),Uh=null,xt(),We()}}function o0(i,e=!1){let t=E.pets[i];if(!t||t===W)return;if(Math.min(t.stats[3],W.stats[3])<10)return ce("\u0E43\u0E2B\u0E49\u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48\u0E1E\u0E31\u0E01\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");To=5+((W.life?.count[5]||0)+(W.life?.count[6]||0)+(W.life?.count[7]||0))%3,Ed=t;for(let[s,r]of[[W,t],[t,W]])gh(s,To,r.name),s.stats[1]=Math.min(100,s.stats[1]+12),s.stats[3]-=8,s.bond+=1;let n=Ba(W,t);if(Bh().links[n]=tl(t)+1,e){Uh={id:t.petId,kind:To,time:performance.now()},xt(),We(),xi(),wn("pet"),ce(xo[To]+" \xB7 "+nd(tl(t))+" \u2665 "+tl(t));return}xt(),$e("duo"),xi(),wn("pet")}function Yb(){return ht(xo[To],Ge('<div class="duo k'+To+'">'+[W,Ed].map(i=>'<img src="'+On(i)+'.png">').join("")+"</div>",rt(W.name)+" \xD7 "+rt(Ed.name),"<small>\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19 \xB7 \u0E1E\u0E25\u0E31\u0E07 \u22128 \xB7 \u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19 +1</small>",B("life","\u0E14\u0E39\u0E04\u0E27\u0E32\u0E21\u0E17\u0E23\u0E07\u0E08\u0E33","book")))}var d0=()=>/^#friend=([a-f0-9]{12})$/.exec(location.hash||"")?.[1]||"",ki=d0();function Zb(){let i="/"+(ki?"#friend="+ki:"");return ht("\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19",Ge("\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27\u0E44\u0E14\u0E49\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E40\u0E0B\u0E1F\u0E08\u0E30\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49",'<a style="display:block;background:#a73441;color:white;border-radius:18px;padding:14px;pointer-events:auto" target="_top" href="/signin-with-chatgpt?return_to='+encodeURIComponent(i)+'">\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E14\u0E49\u0E27\u0E22 ChatGPT</a>',"<small>\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E43\u0E0A\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E0B\u0E1F \u0E01\u0E32\u0E23\u0E4C\u0E14\u0E41\u0E25\u0E30\u0E09\u0E32\u0E01\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E44\u0E14\u0E49\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E23\u0E31\u0E1A\u0E41\u0E25\u0E49\u0E27\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E04\u0E38\u0E13\u0E01\u0E14\u0E41\u0E0A\u0E23\u0E4C</small>",B("back","\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")))}async function Kb(){let i=location.origin+"/#friend="+_i.code;try{navigator.share?await navigator.share({title:"Mochi Paws",url:i}):(await navigator.clipboard.writeText(i),ce("\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27"))}catch(e){e.name!=="AbortError"&&prompt("\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E0A\u0E27\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19",i)}}addEventListener("hashchange",()=>{ki=d0(),ki&&ce("\u0E40\u0E1B\u0E34\u0E14\u0E2A\u0E21\u0E38\u0E14 \u2192 \u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E02\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")});function Jb(){if(us||Bs)return ht("\u0E42\u0E2B\u0E21\u0E14\u0E2D\u0E2D\u0E1F\u0E44\u0E25\u0E19\u0E4C",Ge("\u0E22\u0E49\u0E32\u0E22\u0E40\u0E0B\u0E1F\u0E14\u0E49\u0E27\u0E22\u0E44\u0E1F\u0E25\u0E4C JSON \u0E01\u0E48\u0E2D\u0E19\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E1A\u0E31\u0E0D\u0E0A\u0E35",B("vault","\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E40\u0E0B\u0E1F","book"),B("webAccount","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E2B\u0E25\u0E31\u0E01")));if(!Os)return ht("\u0E0A\u0E21\u0E23\u0E21\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",Ge("\u0E40\u0E02\u0E49\u0E32\u0E40\u0E27\u0E47\u0E1A\u0E2B\u0E25\u0E31\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E30\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E0B\u0E1F","<small>\u0E22\u0E49\u0E32\u0E22\u0E40\u0E0B\u0E1F\u0E1C\u0E48\u0E32\u0E19\u0E01\u0E32\u0E23\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32</small>",'<a href="https://mochi-paws-27-k7m9.pluckytern2048.chatgpt.site" target="_blank" rel="noopener">\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E1A\u0E31\u0E0D\u0E0A\u0E35 ChatGPT \u2197</a>'));if(!_i?.joined)return ht("\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",Ge("\u0E43\u0E0A\u0E49\u0E1A\u0E31\u0E0D\u0E0A\u0E35 ChatGPT \u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13\u0E43\u0E19\u0E40\u0E27\u0E47\u0E1A\u0E19\u0E35\u0E49","<small>\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E41\u0E25\u0E30\u0E09\u0E32\u0E01\u0E17\u0E35\u0E48\u0E04\u0E38\u0E13\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E41\u0E0A\u0E23\u0E4C \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E44\u0E14\u0E49\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32</small>",pi("netJoin","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E1A\u0E31\u0E0D\u0E0A\u0E35","paw")));let{friends:i,inbox:e,version:t,code:n}=_i;return ht("\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",Ge('<small>\u0E23\u0E2B\u0E31\u0E2A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19</small><input readonly value="'+n+'" onclick="this.select()">',je(B("shareFriend","\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E0A\u0E27\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","heart"),B("netInfo","\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A")),je(B("netProfile","\u0E41\u0E0A\u0E23\u0E4C\u0E19\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E1A\u0E49\u0E32\u0E19"),_i.sharing?B("netHide","\u0E2B\u0E22\u0E38\u0E14\u0E41\u0E0A\u0E23\u0E4C"):""),'<div class="paper">\u0E40\u0E0B\u0E1F\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27 \xB7 \u0E23\u0E38\u0E48\u0E19 '+t+"<br><small>"+(Bt?"\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34":"\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E14\u0E49\u0E27\u0E22\u0E15\u0E19\u0E40\u0E2D\u0E07")+"</small>"+je(B("netBackup","\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C"),t?B("netLoad","\u0E42\u0E2B\u0E25\u0E14\u0E40\u0E0B\u0E1F"):"")+"</div>",'<input placeholder="\u0E23\u0E2B\u0E31\u0E2A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 12 \u0E15\u0E31\u0E27" id="pid" value="'+(ki!==n?ki:"")+'" maxlength="12">',B("netInvite","\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E02\u0E2D","paw"),...i.map((s,r)=>{let o=s.incoming&&s.outgoing,a=s.card?Sn(s.card)[0]:s.code;return'<div class="paper">'+rt(a)+"<br><small>"+(o?s.card?Sn(s.card).length===7?"\u0E1A\u0E49\u0E32\u0E19 3D":fr[s.room]:"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E41\u0E0A\u0E23\u0E4C\u0E1A\u0E49\u0E32\u0E19":s.incoming?"\u0E02\u0E2D\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19":"\u0E23\u0E2D\u0E15\u0E2D\u0E1A\u0E23\u0E31\u0E1A")+"</small>"+je(...o?[s.card?B("house"+r,"\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21"):"",B("netHeart"+r,"\u0E2B\u0E31\u0E27\u0E43\u0E08"),B("netGift"+r,"\u0E02\u0E19\u0E21")]:s.incoming?[B("netInvite"+r,"\u0E23\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")]:[],B("netRemove"+r,"\u0E25\u0E1A"))+"</div>"}),"<b>\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22 \xB7 30 \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14</b><small>\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E41\u0E25\u0E30\u0E02\u0E19\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E15\u0E34\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C \u0E2A\u0E48\u0E07\u0E44\u0E14\u0E49\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E27\u0E31\u0E19\u0E15\u0E48\u0E2D\u0E04\u0E19</small>",...e.map(s=>"<small>"+rt(s.sent)+" \xB7 "+rt(s.code)+" \u0E2A\u0E48\u0E07"+(s.kind==="gift"?"\u0E02\u0E19\u0E21 \u{1F361}":"\u0E2B\u0E31\u0E27\u0E43\u0E08 \u2665")+"</small>")))}async function p0(i){if(Th)return ce("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C");if(i==="netHide"&&!confirm("\u0E2B\u0E22\u0E38\u0E14\u0E41\u0E2A\u0E14\u0E07\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E41\u0E25\u0E30\u0E09\u0E32\u0E01\u0E41\u0E01\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E04\u0E19?"))return;if(!Os)return $e("online");let[,e,t]=i.match(/^net([A-Za-z]+)(\d*)$/),n=t?_i.friends[+t].code:Be("#pid")?.value.trim().toLowerCase();if(!(e==="Remove"&&!confirm("\u0E25\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E04\u0E33\u0E02\u0E2D\u0E19\u0E35\u0E49?"))&&!(e==="Profile"&&!confirm("\u0E41\u0E0A\u0E23\u0E4C\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2A\u0E31\u0E15\u0E27\u0E4C \u0E25\u0E31\u0E01\u0E29\u0E13\u0E30 DNA \u0E41\u0E25\u0E30\u0E1A\u0E49\u0E32\u0E19 3D \u0E17\u0E35\u0E48\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E15\u0E2D\u0E1A\u0E23\u0E31\u0E1A\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E27\u0E21\u0E16\u0E36\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E2D\u0E19\u0E32\u0E04\u0E15?"))){Th=!0;try{let s=E.rev,r=await fetch("/api/club",{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(15e3),body:JSON.stringify({op:e.toLowerCase(),code:n,...e==="Backup"?{save:E,version:_i.version}:e==="Profile"?{card:Ro(!0),room:Math.max(0,is.indexOf(Un.dataset.scene))}:{}})});if(r.status===401){_i=null,["online","book"].includes(re)&&$e("signin");return}let o=await r.json();if(!r.ok)return ce(o.error||"\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49");if(re!=="online"&&re!=="book")return;e==="Invite"&&ki===n&&(ki="",history.replaceState(null,"",location.pathname)),_i=o,$e("online"),o.result&&ce(o.result)}catch{ce("\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}finally{Th=!1}}}setInterval(()=>{if(hs||!W||re||E.phase!=="home"||Xt||E.quiet||document.hidden||_t()-(W.called||W.life?.logs[0]?.time||W.date)<18e4)return;W.called=_t(),xt();let i=xh(W);_r(i==="\u0E07\u0E48\u0E27\u0E07\u0E08\u0E31\u0E07"?"yawn":"love"),wn("pet"),ce(W.name+" \xB7 "+E.player+" "+(i==="\u0E2D\u0E32\u0E23\u0E21\u0E13\u0E4C\u0E14\u0E35"?"\u0E21\u0E32\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E19\u0E40\u0E16\u0E2D\u0E30":i))},15e3);function rl(){if(W=E.pets[E.index],yr(E),W){let i=Math.min(12,Math.max(0,_t()-W.tick)/36e5);W.stats=W.stats.map((e,t)=>Math.max(Math.min(20,e),e-i*(t?2:3))),W.tick=Math.max(W.tick,_t())}}var Md=["food","pet","wash","sleep","ball"],a0=Ts.map(i=>i[0]),yA=Ts.map(i=>i[2]),$b=()=>'<div class="paper">'+qn("mail")+"<h2>\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48 2027</h2><p>\u0E16\u0E36\u0E07 "+rt(E.player)+"<br>\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E1B\u0E35\u0E19\u0E30 \u0E1B\u0E35\u0E19\u0E35\u0E49\u0E02\u0E2D\u0E43\u0E2B\u0E49\u0E21\u0E35\u0E27\u0E31\u0E19\u0E14\u0E35 \u0E46 \u0E40\u0E22\u0E2D\u0E30\u0E02\u0E36\u0E49\u0E19 \u0E41\u0E25\u0E49\u0E27\u0E16\u0E49\u0E32\u0E27\u0E31\u0E19\u0E44\u0E2B\u0E19\u0E40\u0E2B\u0E19\u0E37\u0E48\u0E2D\u0E22 \u0E41\u0E27\u0E30\u0E21\u0E32\u0E19\u0E31\u0E48\u0E07\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A "+rt(E.pets[0].name)+" \u0E44\u0E14\u0E49\u0E40\u0E2A\u0E21\u0E2D</p>\u0E08\u0E32\u0E01 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E2D\u0E07\u0E41\u0E01</div>",Qn=null,Fi=0,Eo=[],Rd=-1,Fh,Cd=0,bo=0,ja=-1,m0=0;function Qa(i){return'<span class="portrait"><img width="66" src="'+On(i)+'.png"><b>'+rt(i.name)+"</b><small>"+$n[i.b]+" \xB7 "+Nh(i)+" \xB7 Lv."+on(i)+"</small></span>"}function jb(){let i=E.nest,e=E.pets,t=B("kin"+E.index,"\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25","book");if(i){let r=Math.max(0,Math.ceil((i.ready-_t())/1e3));return ht("\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25",Ge(je(...i.origin.ids.map(o=>Qa(e.find(a=>a.petId===o)))),'<div class="nestCard">'+qn("heart")+"<h3>"+(r?"\u0E23\u0E2D\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E43\u0E2B\u0E21\u0E48":"\u0E19\u0E49\u0E2D\u0E07\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27")+'</h3><b id="nestTime">'+Math.floor(r/60)+":"+String(r%60).padStart(2,"0")+"</b></div>",r?i.held?"\u0E01\u0E2D\u0E14\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19 +5":B("nestHug","\u0E01\u0E2D\u0E14\u0E19\u0E49\u0E2D\u0E07 \xB7 \u0E25\u0E14\u0E40\u0E27\u0E25\u0E32 1 \u0E19\u0E32\u0E17\u0E35","heart","on"):pi("nestTake","\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D","paw"),"<small>\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E23\u0E2D\u0E44\u0E14\u0E49</small>",t))}let n=e[bo],s=e[ja];return s?ht("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E39\u0E48",Ge(je(Qa(n),Qa(s)),'<div class="nestCard">'+[n,s].map(r=>rt(r.name)+" \xB7 "+sh[Wt(r).fur]+" \xB7 \u0E15\u0E32"+ih[Wt(r).eye]).join("<br>")+"</div>","\u0E25\u0E39\u0E01\u0E08\u0E30\u0E44\u0E14\u0E49\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E02\u0E2D\u0E07\u0E1E\u0E48\u0E2D\u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E21\u0E48 \u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E1E\u0E34\u0E40\u0E28\u0E29 5% \u0E44\u0E14\u0E49\u0E02\u0E19\u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32\u0E41\u0E25\u0E30\u0E15\u0E32\u0E41\u0E2A\u0E07\u0E14\u0E32\u0E27","<small>\u0E23\u0E2D 5 \u0E19\u0E32\u0E17\u0E35 \xB7 \u0E21\u0E35 "+E.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</small>",B("nestStart","\u0E40\u0E23\u0E34\u0E48\u0E21\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25 \xB7 "+Ka+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","heart","on"),B("nestMenu","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E04\u0E39\u0E48"))):ht("\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48 \xB7 \u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25",Ge(je(B("nestPrev","\u2039"),Qa(n),B("nestNext","\u203A")),"<small>Lv.20 \u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48 \xB7 \u0E1C\u0E39\u0E49\u0E01\u0E31\u0E1A\u0E40\u0E21\u0E35\u0E22 \xB7 \u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19 2 \u0E04\u0E23\u0E31\u0E49\u0E07<br>\u0E02\u0E49\u0E32\u0E21\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E44\u0E14\u0E49\u0E43\u0E19\u0E01\u0E25\u0E38\u0E48\u0E21\u0E2B\u0E21\u0E32\u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E21\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19</small>",je(t,B("studio","\u0E44\u0E1B\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19","home")),e.length===1?"\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E32\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30":"",...e.map((r,o)=>{if(r===n)return"";let a=_h(E,n,r);return'<button class="matchPet '+(a?"":"on")+'" data-a="nestPair'+o+'"><img width="48" src="'+On(r)+'.png"><span>'+rt(r.name)+" \xB7 "+Nh(r)+" \xB7 Lv."+on(r)+"<small>"+$n[r.b]+" \xB7 "+(a||"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E39\u0E48\u0E19\u0E35\u0E49")+"</small></span></button>"})))}function Qb(){let i=E.pets[m0],e=i.origin,t=Wt(i),n=r=>B("kin"+E.pets.indexOf(r),rt(r.name)+" \xB7 "+$n[r.b]),s=E.pets.filter(r=>r.origin?.ids.includes(i.petId));return ht("\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25",Ge(e?je(...e.ids.map(r=>n(E.pets.find(o=>o.petId===r)))):"\u0E23\u0E38\u0E48\u0E19\u0E15\u0E31\u0E49\u0E07\u0E15\u0E49\u0E19",e?"\u2193":"",Qa(i),'<div class="nestCard">'+(e?.rare?"\u2605 \u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29<br>":"")+sh[t.fur]+" \xB7 \u0E15\u0E32"+ih[t.eye]+" \xB7 "+i.trait+"</div>",s.length?"\u0E25\u0E39\u0E01\u0E02\u0E2D\u0E07\u0E19\u0E49\u0E2D\u0E07 \u2193":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E25\u0E39\u0E01",...s.map(n),B("nestMenu","\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25","heart")))}setInterval(()=>{if(re!=="nest"||!E.nest||document.hidden)return;let i=Be("#nestTime"),e=Math.max(0,Math.ceil((E.nest.ready-_t())/1e3));if(i){if(!e&&i.textContent!=="0:00")return We();i.textContent=Math.floor(e/60)+":"+String(e%60).padStart(2,"0")}},1e3);function e1(i){if(i.startsWith("kin"))return m0=+i.slice(3),$e("lineage");if(i==="nestMenu")return re!=="nest"&&(bo=E.index),ja=-1,$e("nest");if(re!=="nest")return;if(i==="nestPrev"||i==="nestNext")return bo=(bo+E.pets.length+(i==="nestNext"?1:-1))%E.pets.length,We();if(i.startsWith("nestPair")){let t=+i.slice(8),n=_h(E,E.pets[bo],E.pets[t]);return n?ce(n):(ja=t,We())}if(hs||Bn||Tn)return ce("\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");let e=structuredClone(E);if(i==="nestStart"){if(!Yg(E,E.pets[bo],E.pets[ja],_t()))return ce(E.coins<Ka?"\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E44\u0E21\u0E48\u0E1E\u0E2D":"\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E04\u0E39\u0E48\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}else if(i==="nestHug"&&E.nest&&!E.nest.held&&_t()<E.nest.ready)E.nest.held=!0,E.nest.ready-=6e4;else if(i!=="nestTake"||!Zg(E,_t()))return We();if(!xt("\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E1B\u0E25\u0E07\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25"))return E=e,W=E.pets[E.index],ce("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27");ja=-1,$e(i==="nestTake"?"":"nest"),xi()}function t1(){let i=Wt(W),e=[["\u0E19\u0E34\u0E2A\u0E31\u0E22",W.trait+" \xB7 "+Mg[i.second]],["\u0E40\u0E09\u0E14\u0E02\u0E19",sh[i.fur]],["\u0E14\u0E27\u0E07\u0E15\u0E32",ih[i.eye]],["\u0E23\u0E39\u0E1B\u0E23\u0E48\u0E32\u0E07",["\u0E08\u0E34\u0E4B\u0E27","\u0E1E\u0E2D\u0E14\u0E35","\u0E15\u0E31\u0E27\u0E42\u0E15"][i.size]],["\u0E40\u0E2A\u0E35\u0E22\u0E07",["\u0E17\u0E38\u0E49\u0E21","\u0E19\u0E38\u0E48\u0E21","\u0E01\u0E25\u0E32\u0E07","\u0E43\u0E2A","\u0E2A\u0E39\u0E07"][i.tone]],["\u0E0A\u0E2D\u0E1A\u0E01\u0E34\u0E19",Da[i.food]],["\u0E44\u0E21\u0E48\u0E04\u0E48\u0E2D\u0E22\u0E0A\u0E2D\u0E1A",Da[i.avoid]],["\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21\u0E42\u0E1B\u0E23\u0E14",vg[i.hobby]]];return ht("DNA \xB7 "+rt(W.name),Ge('<div class="genes">'+e.map(([t,n])=>"<div><small>"+t+"</small><b>"+n+"</b></div>").join("")+"</div>","<small>\u0E23\u0E2B\u0E31\u0E2A "+i.n.toString(16).toUpperCase().padStart(8,"0")+" \xB7 \u0E40\u0E21\u0E19\u0E39\u0E42\u0E1B\u0E23\u0E14 +5 XP \xB7 \u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21\u0E42\u0E1B\u0E23\u0E14 +3 XP</small>",B("kin"+E.index,"\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25","book"),je(B("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound"),B("meals","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E2B\u0E32\u0E23","food"))))}function n1(){let i=Wt(W);return ht("\u0E04\u0E23\u0E31\u0E27\u0E02\u0E2D\u0E07 "+rt(W.name),Ge(wh(Da.map((e,t)=>B("meal"+t,e+"<small>"+(t===i.food?"\u0E0A\u0E2D\u0E1A\u0E21\u0E32\u0E01 +5 XP":t===i.avoid?"\u0E44\u0E21\u0E48\u0E04\u0E48\u0E2D\u0E22\u0E0A\u0E2D\u0E1A":"\u0E2D\u0E34\u0E48\u0E21 +30")+"</small>",t===i.food?"heart":"food","tile")).join("")),"<small>\u0E40\u0E21\u0E19\u0E39\u0E43\u0E19\u0E40\u0E01\u0E21 \xB7 \u0E43\u0E2B\u0E49\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E44\u0E14\u0E49\u0E17\u0E38\u0E01\u0E40\u0E21\u0E19\u0E39</small>"))}function i1(i){let e=re==="arrange",t=Qn?.slots[Fi],n=Qn||E.house||uo(),s=i?"\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07 "+rt(i[0]):e?"\u0E08\u0E31\u0E14\u0E1A\u0E49\u0E32\u0E19 \xB7 "+Na[n.theme]:"\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07 "+rt(W.name),r=wo(B("back",e?"\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01":i?"\u0E01\u0E25\u0E31\u0E1A\u0E0A\u0E21\u0E23\u0E21":"\u0E01\u0E25\u0E31\u0E1A","back")+'<b class="houseTitle">'+s+"</b>"+(e?B("keepHome","\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","","on"):i?B("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound"):B("arrange","\u0E08\u0E31\u0E14\u0E1A\u0E49\u0E32\u0E19","home","on"))),o=je(B("orbitL","\u21B6 \u0E0B\u0E49\u0E32\u0E22"),B("orbitR","\u0E02\u0E27\u0E32 \u21B7"));if(!e&&!i){let a=Io();return r+So(Ge('<div class="houseTitle">'+(a.length?"\u0E41\u0E15\u0E30\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19":"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E40\u0E14\u0E34\u0E19 \xB7 \u0E41\u0E15\u0E30\u0E40\u0E15\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E49\u0E19\u0E2D\u0E19")+"</div>",a.length?je(...a.map(l=>B("duet"+E.pets.indexOf(l),rt(l.name)+" \u2665 "+tl(l),"","on"))):"",je(B("orbitL","\u21B6"),B("family","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E31\u0E27 "+(1+a.length)+"/3","paw"),B("orbitR","\u21B7"))))}return e?r+'<div class="roomHint"><span>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E02\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E25\u0E32\u0E01\u0E22\u0E49\u0E32\u0E22 \xB7 \u0E01\u0E25\u0E32\u0E07\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E27\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07</span></div>'+$a('<div class="rail" id="catalogue">'+rh.map((a,l)=>B("furn"+l,a+"<small>"+(n.slots[l]<0?"\u0E43\u0E19\u0E04\u0E25\u0E31\u0E07":"\u0E27\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27")+"</small>","",Fi===l?"on":"")).join("")+"</div>"+je(B("rotateProp","\u0E2B\u0E21\u0E38\u0E19"),B("dyeProp",t<0?"\u0E2A\u0E35":jf[fo(t)]),B("shelve","\u0E40\u0E01\u0E47\u0E1A"),B("undoProp","\u0E22\u0E49\u0E2D\u0E19"))+je(B("orbitL","\u21B6"),B("themeRoom","\u0E18\u0E35\u0E21 "+Na[n.theme]),B("orbitR","\u21B7"))):r+So(Ge('<div class="houseTitle">\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E40\u0E14\u0E34\u0E19 \xB7 \u0E41\u0E15\u0E30\u0E40\u0E15\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E49\u0E19\u0E2D\u0E19</div>',o))}function Id(i){let e=structuredClone(Qn);if(i(e)===!1||!Fa(e))return ce("\u0E0A\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E27\u0E32\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E25\u0E2D\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E2D\u0E37\u0E48\u0E19");Eo.push(Qn),Eo.length>32&&Eo.shift(),Qn=e,We()}function s1(i){if(i==="orbitL"||i==="orbitR"){Bg(i==="orbitL"?-.24:.24);return}if(i==="arrange")return Qn=structuredClone(E.house||uo()),Eo=[],Fi=0,Cd=0,$e("arrange");if(re!=="arrange")return;if(i==="back")return Qn=null,$e("studio");if(i==="keepHome"){let t=E.house;if(E.house=Qn,!xt("\u0E01\u0E48\u0E2D\u0E19\u0E08\u0E31\u0E14\u0E1A\u0E49\u0E32\u0E19"))return E.house=t,ce("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E0B\u0E1F");Qn=null,$e("studio"),ce("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27");return}if(i.startsWith("furn"))return Fi=Number(i.slice(4)),We();if(i==="themeRoom")return Id(t=>t.theme=(t.theme+1)%Na.length);if(i==="undoProp")return Eo.length?(Qn=Eo.pop(),We()):ce("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E41\u0E01\u0E49\u0E44\u0E02");let e=Qn.slots[Fi];if(e<0)return ce("\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E32\u0E07\u0E01\u0E48\u0E2D\u0E19");Id(t=>{t.slots[Fi]=i==="rotateProp"?Qf(dn(e),(Ua(e)+1)%4,fo(e)):i==="dyeProp"?Qf(dn(e),Ua(e),(fo(e)+1)%jf.length):-1})}var kt=-1,ei=!1,Oi=[],nl=0,Ah=!1,g0="",Od=0,Bd=0,il=new Set,Pd=-1,kh=()=>re==="city"&&kt<0;function x0(){return(_t()<Bd?ah[Od]+" ":"")+(ei?Oi.length?Oi.slice(0,2).map(i=>i.name+(ah[i.pose?.[2]]||"")).join(" \xB7 "):"\u0E23\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E25\u0E32\u0E01\u0E08\u0E2D\u0E22 \xB7 \u0E41\u0E15\u0E30\u0E17\u0E32\u0E07\u0E40\u0E14\u0E34\u0E19 \xB7 \u0E43\u0E0A\u0E49\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23")}function _0(){return E.town.trip?.date!==as()&&(E.town.trip={date:as(),mask:0}),E.town.trip}function r1(){if(!kh()||document.hidden)return;let[i,e]=Xa(),t=lh(i,e),n=Be("#tourInfo");if(n&&(n.textContent=(t===3?"\u0E16\u0E49\u0E33\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E25\u0E31\u0E1A":ka[t]||"Mochi Town")+" \xB7 "+x0()),t===Pd||(Pd=t,t<0))return;let s=_0(),r=1<<t;if(s.mask&r)return;let o=s.mask;s.mask|=r;let a=t===3?10:(s.mask&7)===7?30:0;if(E.coins+=a,!xt())return E.coins-=a,s.mask=o,ce("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");ce((t===3?"\u0E1E\u0E1A\u0E16\u0E49\u0E33\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E25\u0E31\u0E1A":ka[t])+(a?" \xB7 +"+a+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D":" \xB7 \u0E40\u0E01\u0E47\u0E1A\u0E15\u0E23\u0E32\u0E41\u0E25\u0E49\u0E27")),xi()}setInterval(r1,350);function o1(){if(il.clear(),re!=="city")return;go(0,0);let i=Be("#townPad");if(!i||!kh())return;function e(t){let n=i.getBoundingClientRect(),s=t.clientX-n.left-n.width/2,r=t.clientY-n.top-n.height/2,o=Math.max(24,Math.hypot(s,r));i.firstElementChild.style.transform="translate("+24*s/o+"px,"+24*r/o+"px)",go(s/o,r/o)}i.onpointerdown=t=>{i.setPointerCapture(t.pointerId),e(t)},i.onpointermove=t=>{i.hasPointerCapture(t.pointerId)&&e(t)},i.onpointercancel=i.onlostpointercapture=()=>{go(0,0),i.firstElementChild.style.transform=""}}var bd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],w:[0,-1],a:[-1,0],s:[0,1],d:[1,0]};function y0(i){if(!kh()||!Object.hasOwn(bd,i.key))return;i.preventDefault(),i.type==="keydown"?il.add(i.key):il.delete(i.key);let e=0,t=0;for(let n of il)e+=bd[n][0],t+=bd[n][1];go(e,t)}addEventListener("keydown",y0);addEventListener("keyup",y0);addEventListener("blur",()=>{il.clear(),kh()&&go(0,0)});function a1(){let i=Be("#stage"),e=document.createElement("canvas");e.width=i.width,e.height=i.height;let t=e.getContext("2d");t.fillStyle=Un.classList.contains("night")?"#272349":"#afe1ff",t.fillRect(0,0,e.width,e.height),t.drawImage(i,0,0),t.fillStyle="#472943",t.fillRect(0,e.height*.89,e.width,e.height*.11),t.fillStyle="#fff4d0",t.textAlign="center",t.font="bold "+Math.round(Math.min(e.width*.05,e.height*.055))+"px m",t.fillText(W.name+" \xB7 "+(ka[lh(...Xa())]||(lh(...Xa())===3?"\u0E16\u0E49\u0E33\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E25\u0E31\u0E1A":"Mochi Town")),e.width/2,e.height*.96,e.width*.92),Gd(e.toDataURL(),"MochiTown.png")}function kd(){ei&&(ei=!1,nl++,Oi=[],Ao("leaveTown").catch(()=>{}))}async function Ld(){if(Ah||!ei||re!=="city"||document.hidden)return;let i=nl;Ah=!0;try{let e=await Ao("town",{card:Ro(),pose:[...Xa(),_t()<Bd?Od:0]});if(i!==nl)return;Oi=e.visitors.map(({code:t,pet:n,pose:s})=>{let[r,o,a,,l]=Sn(n);return{name:r,pose:s,id:t,key:ls[o]+(a?"-Adult":"-Baby"),trait:Bi[l],items:[],g:null}}),Ug(Oi.slice(0,2)),kt===4&&Be("#listFriends")?.textContent!==Oi.map(t=>t.id).join(",")&&We()}catch(e){if(i!==nl)return;kd(),We(),e.message==="signin"?$e("signin"):ce("\u0E40\u0E02\u0E49\u0E32\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \xB7 \u0E15\u0E23\u0E27\u0E08\u0E40\u0E04\u0E23\u0E37\u0E2D\u0E02\u0E48\u0E32\u0E22\u0E41\u0E25\u0E30\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E17\u0E35\u0E48 \u0E2A\u0E21\u0E38\u0E14 \u2192 \u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C")}finally{Ah=!1}}setInterval(()=>{re!=="city"||document.hidden||(ei&&Ld(),g0!==JSON.stringify(xd(_t()))&&We())},2e3);var Fs=0,Us=-1,sl=()=>E.pets.filter(i=>i.work?.active&&Ns(i.work.active)<=_t()).length,zd=()=>sl()?"\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19 "+sl():"\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E07\u0E32\u0E19";function v0(){if(document.hidden)return;if(re==="city"||re==="book"){let r=Be('button[data-a="jobs"]');r&&r.lastChild?.nodeType===3&&(r.lastChild.nodeValue=zd());return}if(re!=="jobs")return;let i=E.pets[Fs]?.work?.active,e=Be("#remaining");if(!i||!e)return;let t=Math.max(0,Math.ceil((Ns(i)-_t())/1e3));e.textContent=t?"\u0E40\u0E2B\u0E25\u0E37\u0E2D "+Math.floor(t/60)+" \u0E19\u0E32\u0E17\u0E35 "+t%60+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35":"\u0E08\u0E1A\u0E01\u0E30\u0E41\u0E25\u0E49\u0E27";let n=Be("#shiftProgress"),s=Be("#claimPay");n&&(n.value=Math.max(0,Math.min(1,(_t()-i.start)/(Ns(i)-i.start)))),s&&(s.disabled=t>0)}setInterval(v0,1e3);function l1(){let i=E.pets[Fs],e=yo(i),t=e.active,n=Wt(i).hobby,s=je(B("wkPrev","\u2039"),'<img width="62" src="'+On(i)+'.png"><div><b>'+rt(i.name)+"</b><br><small>\u0E1E\u0E25\u0E31\u0E07 "+Math.floor(i.stats[3])+"/100 \xB7 "+(Fs+1)+"/"+E.pets.length+"</small></div>",B("wkNext","\u203A")),r='<div class="payline">'+qn("coin")+" \u0E21\u0E35 "+E.coins+" \xB7 \u0E19\u0E49\u0E2D\u0E07\u0E2B\u0E32\u0E44\u0E14\u0E49 "+e.income+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</div>";function o(l){let c=e.done[l],h=_o(c);return _d[h]+" \xB7 "+c+" \u0E01\u0E30"+(h<3?" \xB7 \u0E2D\u0E35\u0E01 "+(yd[h+1]-c)+" \u0E01\u0E30\u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E31\u0E49\u0E19":" \xB7 \u0E02\u0E31\u0E49\u0E19\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14")}let a;if(t){let l=t.job;a='<div class="paper">'+Ge("<b>"+Di[l][0]+"</b>",o(l),Di[l][1],'<progress id="shiftProgress" max="1"></progress><b id="remaining"></b>','<button id="claimPay" class="on" data-a="wkClaim" disabled>\u0E23\u0E31\u0E1A\u0E04\u0E48\u0E32\u0E08\u0E49\u0E32\u0E07 '+vh(i,l,t.slot)+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</button>","<small>\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E14\u0E49 \xB7 \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E30\u0E43\u0E2B\u0E21\u0E48</small>")+"</div>"}else if(Us>=0){let l=Us;a=Ge("<b>"+Di[l][0]+" \xB7 "+Di[l][1]+"</b>",o(l),"<small>\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07 +"+20*_o(e.done[l])+"%"+(n===l?" \xB7 \u0E07\u0E32\u0E19\u0E16\u0E19\u0E31\u0E14 +10%":"")+" \u0E23\u0E27\u0E21\u0E43\u0E19\u0E04\u0E48\u0E32\u0E08\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27</small>",...Ds.map(([c,h],u)=>B("wkStart"+u,c+" \u0E19\u0E32\u0E17\u0E35 \xB7 \u0E1E\u0E25\u0E31\u0E07 \u2212"+h+" \xB7 "+vh(i,l,u)+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","coin",i.stats[3]>=h?"on":"")),Ja("\u0E41\u0E15\u0E30\u0E01\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21\u0E07\u0E32\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E31\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E17\u0E31\u0E19\u0E17\u0E35"),B("wkList","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E\u0E2D\u0E37\u0E48\u0E19"))}else a=Ge(...Di.map(([l,,c],h)=>B("wkPick"+h,"<span>"+l+(h===n?" \xB7 \u0E16\u0E19\u0E31\u0E14 +10%":"")+"<small>"+o(h)+"</small></span>",c,"jobpost"+(h===n?" on":""))));return ht("\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E07\u0E32\u0E19",Ge(s,r,a,sl()?B("wkReady","\u0E14\u0E39\u0E19\u0E49\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E08\u0E1A\u0E01\u0E30\u0E41\u0E25\u0E49\u0E27 \xB7 "+sl()):"",B("city","\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E2D\u0E07")))}function c1(i){if(i==="jobs")return Fs=sl()?E.pets.findIndex(o=>o.work?.active&&Ns(o.work.active)<=_t()):E.index,Us=-1,$e("jobs");if(i==="back"&&Us>=0&&!yo(E.pets[Fs]).active&&(i="wkList"),i==="back")return Hd("city");if(i==="wkPrev"||i==="wkNext"||i==="wkReady"){let o=E.pets.findIndex(a=>a.work?.active&&Ns(a.work.active)<=_t());return Fs=i==="wkReady"&&o>=0?o:(Fs+(i==="wkPrev"?-1:1)+E.pets.length)%E.pets.length,Us=-1,We()}if(i==="wkList"||i.startsWith("wkPick"))return Us=i==="wkList"?-1:+i.slice(6),We();if(Bn||hs||Tn)return ce("\u0E15\u0E49\u0E2D\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E07\u0E32\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19");rl();let e=E.pets[Fs],t=structuredClone(e.work),n=e.stats[3],s=E.coins,r;if(i==="wkClaim"){let o=e0(E,e,_t());if(!o)return ce("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07\u0E40\u0E27\u0E25\u0E32\u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19\u0E41\u0E25\u0E49\u0E27");r="+"+o.amount+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"+(o.promotion?" \xB7 \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E31\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19"+o.promotion:"")}else if(i.startsWith("wkStart")){if(!Qg(e,Us,+i.slice(7),_t()))return ce("\u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E01\u0E30\u0E17\u0E35\u0E48\u0E01\u0E33\u0E25\u0E31\u0E07\u0E17\u0E33\u0E2D\u0E22\u0E39\u0E48");r="\u0E40\u0E23\u0E34\u0E48\u0E21\u0E07\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27"}else return;if(!xt("\u0E01\u0E48\u0E2D\u0E19\u0E17\u0E33\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E07\u0E32\u0E19"))return e.work=t,e.stats[3]=n,E.coins=s,ce("\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27");Us=-1,We(),ce(r)}function h1(i){g0=JSON.stringify(i);let e=wo(B("back","\u0E01\u0E25\u0E31\u0E1A")+'<b class="houseTitle">Mochi Town</b>'+B("ctLive",ei?"\u0E0B\u0E48\u0E2D\u0E19\u0E15\u0E31\u0E27":"\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","heart",ei?"on":"")),t='<div class="roomHint"><span>'+(i.night?"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19")+" \xB7 "+(i.rain?"\u0E1D\u0E19\u0E42\u0E1B\u0E23\u0E22":"\u0E1F\u0E49\u0E32\u0E43\u0E2A")+" \xB7 "+E.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</span></div>",n='<div id="explorer"><div id="tourInfo">'+rt(x0())+'</div><div class="townTools"><div id="townPad" aria-label="\u0E08\u0E2D\u0E22\u0E40\u0E14\u0E34\u0E19"><i></i></div>'+Ge(je(B("ctGo5","\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08"),B("ctGo6","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48","","on")),je(B("ctGo7","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22"),B("ctSnap","\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B")))+"</div></div>";if(kt<0)return e+t+n;let s=()=>"<small>\u0E21\u0E35 "+E.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</small>",r;if(kt===0&&(r=Ge("\u0E1E\u0E32\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19\u0E23\u0E31\u0E1A 15 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E41\u0E25\u0E30\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02 +10 \u0E27\u0E31\u0E19\u0E25\u0E30\u0E04\u0E23\u0E31\u0E49\u0E07",B("ctWalk",E.town.walk===+as().replaceAll("-","")?"\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49":"\u0E1E\u0E32\u0E44\u0E1B\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19","paw"))),kt===1&&(r=Ge(s(),B("dress","\u0E23\u0E49\u0E32\u0E19\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1C\u0E49\u0E32","hat"),"<b>\u0E23\u0E49\u0E32\u0E19\u0E40\u0E1F\u0E2D\u0E23\u0E4C\u0E19\u0E34\u0E40\u0E08\u0E2D\u0E23\u0E4C \xB7 \u0E1E\u0E23\u0E21\u0E1A\u0E49\u0E32\u0E19 3D</b>",...yh.map((o,a)=>B("ctRug"+a,o+" \xB7 "+(E.town.rug===a?"\u0E43\u0E0A\u0E49\u0E2D\u0E22\u0E39\u0E48":E.town.rugs.includes(a)?"\u0E1B\u0E39\u0E1E\u0E23\u0E21":"\u0E0B\u0E37\u0E49\u0E2D 65 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"),"",E.town.rug===a?"on":"")),B("studio","\u0E14\u0E39\u0E1A\u0E49\u0E32\u0E19","home"))),kt===2&&(r=Ge(s(),"\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E42\u0E1B\u0E23\u0E14\u0E02\u0E2D\u0E07 "+rt(W.name)+" \xB7 "+Da[Wt(W).food],B("ctEat","\u0E2D\u0E34\u0E48\u0E21 +25 \xB7 \u0E1E\u0E25\u0E31\u0E07 +15 \xB7 10 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","food"))),kt===3&&(r=Ge(B("mini0","\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34 \xB7 30 \u0E27\u0E34","basket"),B("mini1","\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \xB7 45 \u0E27\u0E34","play"))),kt===4&&(r=Ge('<span hidden id="listFriends">'+Oi.map(o=>o.id).join(",")+"</span>",B("studio","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19 3D","home"),B("ctNet","\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E41\u0E0A\u0E23\u0E4C\u0E44\u0E27\u0E49","heart"),"<small>\u0E01\u0E32\u0E23\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E2A\u0E14\u0E07\u0E19\u0E49\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E25\u0E32\u0E19\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 2 \u0E15\u0E31\u0E27 \xB7 \u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E17\u0E38\u0E01 2 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</small>",...Oi.map(o=>je(rt(o.name),B("ctHeart"+o.id,"\u0E2A\u0E48\u0E07\u0E43\u0E08","heart"))))),kt===5){let o=_0();r=Ge('<div class="nestCard">\u0E21\u0E30\u0E25\u0E34 \xB7 \u0E44\u0E01\u0E14\u0E4C\u0E01\u0E23\u0E30\u0E15\u0E48\u0E32\u0E22<br>\u0E44\u0E1B\u0E04\u0E23\u0E1A 3 \u0E08\u0E38\u0E14 \u0E23\u0E31\u0E1A 30 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E27\u0E31\u0E19\u0E25\u0E30\u0E04\u0E23\u0E31\u0E49\u0E07<br>\u0E25\u0E2D\u0E07\u0E2B\u0E32\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E17\u0E32\u0E07\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01\u0E40\u0E09\u0E35\u0E22\u0E07\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E14\u0E49\u0E27\u0E22\u0E19\u0E30</div>',...ka.map((a,l)=>B("ctRoute"+l,(o.mask&1<<l?"\u2713 ":"\u0E44\u0E1B ")+a+" \xB7 "+["\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01","\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01","\u0E43\u0E15\u0E49"][l])),B("ctHome","\u0E01\u0E25\u0E31\u0E1A\u0E25\u0E32\u0E19\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07"))}return kt===6&&(r=Ge(...gd.map((o,a)=>B("ctGo"+a,o)),B("jobs",zd(),"coin","on"),B("ctHome","\u0E01\u0E25\u0E31\u0E1A\u0E25\u0E32\u0E19\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07"))),kt===7&&(r=Ge(ei?"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E2D\u0E35\u0E42\u0E21\u0E08\u0E34\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13":"\u0E40\u0E1B\u0E34\u0E14\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E2D\u0E35\u0E42\u0E21\u0E08\u0E34\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07",je(...ah.slice(1).map((o,a)=>B("ctSay"+a,o))),ei?"":B("ctLive","\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19"))),ht([...gd,"\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22"][kt],Ge(r,B("ctMap","\u0E01\u0E25\u0E31\u0E1A\u0E25\u0E32\u0E19\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07")))}function Hd(i){if(i==="city")return Pd=-1,kt=-1,E.town??={rugs:[0],rug:0,walk:0},$e("city");if(i==="ctSnap")return a1();if(i.startsWith("ctRoute")||i==="ctHome"){let n=i==="ctHome"?[0,0]:id[+i.slice(7)];kt=-1,We(),ph(...n);return}if(i.startsWith("ctSay")){Od=1+ +i.slice(5),Bd=_t()+6500,kt=-1,We(),ei&&Ld();return}if(i==="ctMap"||i==="back")return kt=-1,We();if(i==="ctLive")return ei?(kd(),We()):Ah?ce("\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48"):confirm("\u0E41\u0E0A\u0E23\u0E4C\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E43\u0E19\u0E40\u0E01\u0E21 \u0E2D\u0E35\u0E42\u0E21\u0E08\u0E34 \u0E0A\u0E37\u0E48\u0E2D\u0E2A\u0E31\u0E15\u0E27\u0E4C \u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C \u0E27\u0E31\u0E22 \u0E40\u0E1E\u0E28 \u0E41\u0E25\u0E30\u0E19\u0E34\u0E2A\u0E31\u0E22\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E15\u0E2D\u0E1A\u0E23\u0E31\u0E1A\u0E01\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E43\u0E19\u0E25\u0E32\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E08\u0E19\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E02\u0E32\u0E14\u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D 65 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35?")?(kt=-1,ei=!0,nl++,We(),Ld()):void 0;if(i==="ctNet")return $e("book"),p0("netInfo");if(i.startsWith("ctHeart")&&Oi.some(n=>n.id===i.slice(7)))return Ao("heart",{code:i.slice(7)}).then(n=>ce(n.result)).catch(()=>ce("\u0E2A\u0E48\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49"));if(i.startsWith("ctGo"))return kt=+i.slice(4),We();let e;if(i==="ctWalk"){let n=+as().replaceAll("-","");if(E.town.walk===n)return ce("\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E43\u0E2B\u0E21\u0E48\u0E1E\u0E23\u0E38\u0E48\u0E07\u0E19\u0E35\u0E49\u0E19\u0E30");E.town.walk=n,E.coins+=15,W.stats[1]=Math.min(100,W.stats[1]+10),e="\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19 \xB7 +15 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"}else if(i==="ctEat"){if(E.coins<10)return ce("\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E44\u0E21\u0E48\u0E1E\u0E2D");if(W.stats[0]>=100&&W.stats[3]>=100)return ce("\u0E2D\u0E34\u0E48\u0E21\u0E41\u0E25\u0E30\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27");E.coins-=10,W.stats[0]=Math.min(100,W.stats[0]+25),W.stats[3]=Math.min(100,W.stats[3]+15),gh(W,0),e="\u0E2D\u0E23\u0E48\u0E2D\u0E22\u0E08\u0E31\u0E07 \xB7 \u0E1E\u0E25\u0E31\u0E07 "+Math.floor(W.stats[3])}else if(i.startsWith("ctRug")){if(!$g(E,+i.slice(5)))return ce("\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E44\u0E21\u0E48\u0E1E\u0E2D");e="\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E17\u0E35\u0E48\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27"}else return;(i==="ctWalk"||i==="ctEat")&&(kt=-1);let t=xt();We(),ce(t?e:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \xB7 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25"),i==="ctWalk"&&mh(15)}function ol(){return re==="city"||re==="studio"||re==="arrange"||re==="model"&&tn&&Sn(tn.card).length===7}function u1(i){let e=Fh;if(Fh=null,!e)return;let t=fd(i);if(re==="city"){if(t.index!=null)return Hd("ctGo"+t.index);(!Number.isFinite(t.x)||!ph(t.x,t.z))&&ce("\u0E25\u0E2D\u0E07\u0E41\u0E15\u0E30\u0E17\u0E32\u0E07\u0E40\u0E14\u0E34\u0E19");return}if(re!=="arrange"){let s=tn?Sn(tn.card)[6]:E.house||uo();mh(t.index==null?t.tile:dn(s.slots[t.index]))||ce("\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07 \u0E25\u0E2D\u0E07\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E2D\u0E37\u0E48\u0E19");return}let n=Math.hypot(i.clientX-e.x,i.clientY-e.y)>8;if(e.index!=null&&(Fi=e.index),!n&&t.index!=null)return Fi=t.index,We();t.tile!==-1&&Id(s=>Tg(s,Fi,t.tile))}function We(){rl(),document.body?.classList.toggle("saver",!!E.saver),Un.classList.toggle("quiet",!!E.quiet);let i=E.phase==="home",e=["naming","greeting","letter","home"].includes(E.phase)&&!["game","choose","boxes","reveal"].includes(re);Un.classList.toggle("fitting",re==="dress");let t=re==="model",n=e?re==="dress"&&mi!=null?gf(W.items,Ts[mi]):W.items:[];Un.dataset.aura=n.find(f=>f==="love"||f==="stars")||"";let s=t&&tn?Sn(tn.card):null,r=!!ol();Un.classList.toggle("room3d",r);let o=re==="arrange";re!=="studio"&&(Uh=null);let a=re==="city",l=a?xd(_t()):null;a||kd(),Un.classList.toggle("city",a),Un.classList.toggle("night",!!l?.night),Un.classList.toggle("rain",!!l?.rain);let c=a?Oi.slice(0,2):re==="studio"?Io().map(f=>({id:f.petId,key:On(f),items:f.items,g:Wt(f),trait:f.trait})):[];Og(r?{friends:c,party:Uh,rug:s?0:E.town?.rug||0,h:a?l:s?s[6]:Qn||E.house||uo(),selected:o?Fi:-1,edit:o,big:t?Ui:On(W).endsWith("Adult")}:null),dd(t?ls[cs]+(Ui?"-Adult":"-Baby"):e?On(W):"",t?[]:n,E.quiet,s?Bi[s[4]]:W?.trait,i&&!re,t?s?.length===7?Es(s[5]):null:e?Wt(W):null),Be(".shadow").hidden=!e;let h=wo(Ni("sound",E.mute?"mute":"sound")+Ni("opts","gear")),u=re||E.phase;if(u==="welcome"&&(h+='<div class="logo">'+sg+'</div><button class="box" aria-label="\u0E41\u0E15\u0E30\u0E01\u0E25\u0E48\u0E2D\u0E07" data-a="choose">'+co()+"</button>"+So(pi("choose","\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E2D\u0E07\u0E02\u0E27\u0E31\u0E0D","paw")+Ja(Bn?"\u0E42\u0E2B\u0E21\u0E14\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \xB7 \u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E19\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49":ki?"\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E40\u0E1B\u0E34\u0E14\u0E2A\u0E21\u0E38\u0E14 \u2192 \u0E23\u0E31\u0E1A\u0E04\u0E33\u0E0A\u0E27\u0E19":"\u0E40\u0E25\u0E48\u0E19\u0E1F\u0E23\u0E35 \xB7 \u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E43\u0E0A\u0E49"))),u==="choose"){let f=f0(),d=f.filter(Hn).length;h+=ht("\u0E2D\u0E22\u0E32\u0E01\u0E40\u0E08\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E1A\u0E1A\u0E44\u0E2B\u0E19",Ge(i?"":'<input id="nick" placeholder="\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13 (\u0E02\u0E49\u0E32\u0E21\u0E44\u0E14\u0E49)" maxlength="24" value="'+rt(Ch||E.player)+'">',je(...["\u0E17\u0E35\u0E21\u0E2B\u0E21\u0E32","\u0E17\u0E35\u0E21\u0E41\u0E21\u0E27","\u0E2A\u0E38\u0E48\u0E21\u0E40\u0E25\u0E22"].map((m,x)=>B("team"+x,m,"",Nd===x?"on":""))),'<div class="chances">'+wh(f.map(m=>'<div class="tile"><img src="'+ls[m]+'-Baby.png">'+$n[m]+"<small>"+ +(100/(d&&d<f.length?2:1)/(Hn(m)?d:f.length-d)).toFixed(2)+"%</small></div>").join(""))+"</div>","<small>"+(E.miss>=9?"\u0E01\u0E32\u0E23\u0E31\u0E19\u0E15\u0E35\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E43\u0E2B\u0E21\u0E48\u0E16\u0E49\u0E32\u0E43\u0E19\u0E17\u0E35\u0E21\u0E22\u0E31\u0E07\u0E21\u0E35\u0E43\u0E2B\u0E49\u0E2A\u0E30\u0E2A\u0E21":"\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E40\u0E23\u0E34\u0E48\u0E21\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01 \xB7 \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14\u0E40\u0E2D\u0E07\u0E44\u0E14\u0E49")+"<br>"+(Bn?"\u0E42\u0E2B\u0E21\u0E14\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E40\u0E0B\u0E1F\u0E01\u0E48\u0E2D\u0E19\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21":Bt?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34":"\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")+"</small>",pi("boxes","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07","gift")))}if(u==="boxes"&&(h+=ht("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13",Ge('<div class="pickrow">'+[0,1,2].map(f=>l0(f)).join("")+'</div><div class="pickrow">'+[3,4].map(f=>l0(f)).join("")+"</div>","\u0E17\u0E38\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E21\u0E35\u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19",pi("roll",i?"\u0E43\u0E0A\u0E49 1 \u0E15\u0E31\u0E4B\u0E27 \xB7 \u0E21\u0E35 "+E.tickets:"\u0E23\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E1F\u0E23\u0E35","paw"),i?"<small>\u0E44\u0E14\u0E49\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E0B\u0E49\u0E33\u0E23\u0E31\u0E1A 20 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D \xB7 \u0E04\u0E23\u0E1A 9 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48\u0E0B\u0E49\u0E33 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E44\u0E14\u0E49\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E43\u0E2B\u0E21\u0E48\u0E2B\u0E32\u0E01\u0E22\u0E31\u0E07\u0E21\u0E35</small>":""))),u==="reveal"&&(h+=vo("<h2>\u0E40\u0E04\u0E32\u0E30\u0E2D\u0E35\u0E01 "+(3-E.knock)+" \u0E04\u0E23\u0E31\u0E49\u0E07</h2>"+Ja("\u0E44\u0E14\u0E49\u0E22\u0E34\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E15\u0E2D\u0E1A\u0E44\u0E2B\u0E21"))+'<button class="box" aria-label="\u0E40\u0E04\u0E32\u0E30" data-a="knock">'+co(Vd[E.box])+"</button>"+So(B("skip","\u0E40\u0E1B\u0E34\u0E14\u0E17\u0E31\u0E19\u0E17\u0E35"))),u==="naming"&&(h+=vo("<h2>"+(W.origin?.rare?"\u2605 \u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29":W.origin?"\u0E22\u0E34\u0E19\u0E14\u0E35\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E25\u0E39\u0E01\u0E19\u0E49\u0E2D\u0E22":"\u0E40\u0E08\u0E2D\u0E01\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E19\u0E30!")+'</h2><div class="profile">'+$n[W.b]+" \xB7 "+Nh(W)+" \xB7 "+W.trait+"</div>")+$a(Ge(je('<input style="flex:3;min-width:0" id="petname" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E19\u0E49\u0E2D\u0E07" maxlength="28" value="'+rt(W.name)+'">',B("dice","\u0E2A\u0E38\u0E48\u0E21\u0E0A\u0E37\u0E48\u0E2D")),je(...Dh.map((f,d)=>B("sex"+d,f,"",d===(W.sex||0)?"edit on":"edit"))),pi("name",i?"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19":"\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E19\u0E35\u0E49","heart")))),u==="greeting"&&(h+=vo("<h2>\u0E25\u0E2D\u0E07\u0E25\u0E39\u0E1A\u0E2B\u0E31\u0E27 "+rt(W.name)+"</h2>"+Ja("\u0E19\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22\u0E21\u0E32\u0E1D\u0E32\u0E01"))+So(pi("hello","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","paw"))),(u==="letter"||u==="mail")&&(h+=ht("\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22\u0E16\u0E36\u0E07\u0E04\u0E38\u0E13",Ge($b(),u==="letter"?"\u0E23\u0E31\u0E1A\u0E1C\u0E49\u0E32\u0E1E\u0E31\u0E19\u0E04\u0E2D\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48\u0E41\u0E25\u0E49\u0E27":"",pi("back","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","home")),!1)),i&&!["choose","boxes","mail"].includes(re)){let f=on(W);if(h=wo('<div class="pill">'+qn("coin")+E.coins+'</div><div class="pill">'+qn("ticket")+E.tickets+"</div>"+Ni("sound",E.mute?"mute":"sound")+Ni("opts","gear"))+vo('<div class="profile"><strong>'+rt(W.name)+" \xB7 "+xh(W)+" \xB7 Lv."+f+"</strong><small>"+$n[W.b]+" \xB7 "+(On(W).endsWith("Baby")?"\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01":"\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22")+" \xB7 "+Nh(W)+" \xB7 "+W.trait+'</small><div class="meter"><i style="width:'+(f===20?100:W.xp%40*2.5)+'%"></i></div></div>')+'<div class="side">'+Ni("mail","mail")+Ni("dress","hat")+Ni("photo","cam")+Ni("moves","paw")+'</div><div class="care">'+pi(Xt?"wake":"care",Xt?"\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07":"\u0E14\u0E39\u0E41\u0E25","paw")+"</div><nav>"+[["studio","\u0E1A\u0E49\u0E32\u0E19 3D","home"],["city","\u0E40\u0E21\u0E37\u0E2D\u0E07","landscape"],["play","\u0E40\u0E25\u0E48\u0E19","play"],["choose","\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E25\u0E48\u0E2D\u0E07","gift"],["book","\u0E2A\u0E21\u0E38\u0E14","book"]].map(([d,m,x])=>B(d,m,x)).join("")+"</nav>",h+='<div id="placeBtn">'+Ni("places","landscape")+'<span id="sceneLabel"></span></div>',!re&&!Xt&&!E.guided&&(h+='<button class="tip" data-a="guide">\u0E25\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07\u0E27\u0E34\u0E48\u0E07\u0E15\u0E32\u0E21 \xB7 \u0E14\u0E39\u0E17\u0E48\u0E32\u0E40\u0E25\u0E48\u0E19</button>'),re==="moves"&&(h+=$a(B("back","","close","close")+"<h3>\u0E0A\u0E27\u0E19\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19</h3>"+wh(["\u0E40\u0E14\u0E34\u0E19\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E02\u0E2D\u0E21\u0E37\u0E2D","\u0E40\u0E01\u0E32\u0E2B\u0E39","\u0E01\u0E25\u0E34\u0E49\u0E07\u0E15\u0E31\u0E27","\u0E2B\u0E32\u0E27","\u0E2D\u0E49\u0E2D\u0E19"].map((d,m)=>B("move"+m,d)).join(""))+"<small>\u0E25\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07\u0E15\u0E32\u0E21 \xB7 \u0E25\u0E32\u0E01\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19</small>")),re==="places"&&(h+=ht("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E09\u0E32\u0E01",ug(E))),re==="care"&&(h+=$a(B("back","","close","close")+"<h3>\u0E14\u0E39\u0E41\u0E25\u0E19\u0E49\u0E2D\u0E07 \xB7 "+W.xp+" XP</h3>"+B("genome","\u0E14\u0E39 DNA \u0E41\u0E25\u0E30\u0E02\u0E2D\u0E07\u0E42\u0E1B\u0E23\u0E14","paw")+je(...["\u0E2D\u0E34\u0E48\u0E21","\u0E2A\u0E38\u0E02","\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E1E\u0E25\u0E31\u0E07"].map((d,m)=>"<small>"+d+" "+Math.round(W.stats[m])+'<div class="meter"><i style="width:'+W.stats[m]+'%"></i></div></small>'))+je(...["\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E25\u0E39\u0E1A\u0E2B\u0E31\u0E27","\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E07\u0E35\u0E1A","\u0E1A\u0E2D\u0E25"].map((d,m)=>B("do"+m,d,["food","heart","bath","moon","ball"][m],"tile")))+"<small>\u0E2A\u0E32\u0E22\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C "+W.bond+" \xB7 "+(f<20?"\u0E2D\u0E35\u0E01 "+(40-W.xp%40)+" XP \u0E02\u0E36\u0E49\u0E19\u0E40\u0E25\u0E40\u0E27\u0E25 \xB7 \u0E42\u0E15\u0E40\u0E21\u0E37\u0E48\u0E2D Lv.20":"\u0E2A\u0E25\u0E31\u0E1A\u0E27\u0E31\u0E22\u0E43\u0E19\u0E2A\u0E21\u0E38\u0E14\u0E44\u0E14\u0E49\u0E41\u0E25\u0E49\u0E27")+"</small>")),re==="dress"){let d=mi==null?null:Ts[mi];h+=$a(B("back","","close","close")+"<h3>\u0E2B\u0E49\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27 \xB7 "+E.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</h3>"+je(...Ob.map((m,x)=>B("cat"+x,m,"",Sd===x?"edit on":"edit")))+'<div class="rail">'+Ts.map(([m,x,g,p,T],w)=>Bb[Sd].includes(p)?B("item"+w,x+"<small>"+(W.items.includes(m)?"\u0E16\u0E2D\u0E14":E.owned.includes(m)?"\u0E2A\u0E27\u0E21":g+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D")+"</small>",T,"tile "+(W.items.includes(m)||mi===w?"on":"")):"").join("")+"</div>"+(d?je(B("cancel","\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01"),B("buy","\u0E41\u0E25\u0E01 "+d[2]+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","coin","on")):"<small>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E01 \xB7 \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E14\u0E39\u0E02\u0E2D\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21</small>"))}if(re==="album"&&(h+=ht("\u0E2A\u0E21\u0E38\u0E14\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C",je(...["\u0E2B\u0E21\u0E32 24","\u0E41\u0E21\u0E27 24"].map((d,m)=>B("filter"+m,d,"",Rh===m?"on":"")))+'<small>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E42\u0E21\u0E40\u0E14\u0E25\u0E41\u0E25\u0E30\u0E2A\u0E25\u0E31\u0E1A\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E22</small><div class="album">'+xn.map((d,m)=>({c:d,i:m})).filter(d=>+d.c.cat===Rh).sort((d,m)=>d.c.id.localeCompare(m.c.id)).map(({c:d,i:m})=>B("show"+m,'<img src="'+d.name+'-Baby.png">'+d.thai+"<small>"+d.id+(E.pets.some(x=>x.b===m)?" \u2713":"")+"</small>","","tile")).join("")+"</div>")),re==="model"&&(h=wo(B("album","\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E21\u0E38\u0E14","book")+B("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound")+Ni("back","close"))+vo('<div class="profile">'+xn[cs].id+" \xB7 "+$n[cs]+"<small>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 "+(Ui?"\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22":"\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01")+" \xB7 \u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19</small></div>")+So(je(B("prev","\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32"),B("grow",Ui?"\u0E14\u0E39\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01":"\u0E14\u0E39\u0E27\u0E31\u0E22\u0E42\u0E15","","on"),B("next","\u0E16\u0E31\u0E14\u0E44\u0E1B"))+Ja("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E2A\u0E21\u0E38\u0E14 \u0E44\u0E21\u0E48\u0E21\u0E35\u0E1C\u0E25\u0E15\u0E48\u0E2D\u0E40\u0E0B\u0E1F"))),re==="online"&&(h+=Jb()),re==="life"&&(h+=Wb()),re==="duo"&&(h+=Yb()),re==="pair"&&(h+=ht("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E1A\u0E49\u0E32\u0E19",Ge(...E.pets.length<2?["\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E15\u0E31\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30"]:E.pets.flatMap((d,m)=>d===W?[]:[B("buddy"+m,rt(d.name)+" \xB7 "+$n[d.b],"paw")])))),re==="club"&&(h+=x1()),re==="model"&&tn&&(h=wo(B("back","\u0E01\u0E25\u0E31\u0E1A\u0E0A\u0E21\u0E23\u0E21","book")+B("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound"))+vo('<div class="profile">'+rt(Sn(tn.card)[0])+" \xB7 "+fr[tn.room]+"</div>")),re==="genome"&&(h+=t1()),re==="meals"&&(h+=n1()),re==="nest"&&(h=jb()),re==="lineage"&&(h=Qb()),re==="jobs"&&(h=l1()),re==="family"&&(h+=Xb()),r&&(h=a?h1(l):i1(s)),re==="book"&&(h+=ht("\u0E2A\u0E21\u0E38\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 "+new Set(E.pets.map(d=>d.b)).size+"/48",Ge(B("nestMenu",E.nest?_t()>=E.nest.ready?"\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E43\u0E2B\u0E21\u0E48":"\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25":"\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E41\u0E25\u0E30\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25","heart","on"),B("jobs",zd(),"coin"),je(B("genome","DNA","paw"),B("studio","\u0E1A\u0E49\u0E32\u0E19 3D","home")),je(B("netInfo",ki?"\u0E23\u0E31\u0E1A\u0E04\u0E33\u0E0A\u0E27\u0E19":"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C","heart","on"),B("life","\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","book")),B("club","\u0E41\u0E25\u0E01\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E42\u0E21\u0E08\u0E34","heart"),B("album","\u0E14\u0E39\u0E17\u0E31\u0E49\u0E07 48 \u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","book","on"),je(B("rename","\u0E0A\u0E37\u0E48\u0E2D\u0E41\u0E25\u0E30\u0E40\u0E1E\u0E28"),B("age",f<20?"\u0E14\u0E39\u0E27\u0E31\u0E22\u0E42\u0E15":W.small?"\u0E01\u0E25\u0E31\u0E1A\u0E27\u0E31\u0E22\u0E42\u0E15":"\u0E01\u0E25\u0E31\u0E1A\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01")),wh(E.pets.map((d,m)=>B("switch"+m,'<img src="'+On(d)+'.png"><span style="max-width:90%;overflow-wrap:anywhere">'+rt(d.name)+"</span><small>"+$n[d.b]+" \xB7 Lv."+on(d)+"<br>"+new Date(d.date).toLocaleDateString("th-TH")+"</small>","",m===E.index?"tile on":"tile")).join("")),B("dress","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27","hat")))),re==="age"&&(h+=ht("\u0E40\u0E15\u0E34\u0E1A\u0E42\u0E15\u0E40\u0E21\u0E37\u0E48\u0E2D Lv.20",'<div class="row">'+["Baby","Adult"].map((d,m)=>'<div><img style="width:100%" src="'+ls[W.b]+"-"+d+'.png">'+["\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01","\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22"][m]+"</div>").join("")+"</div><p>\u0E2D\u0E35\u0E01 "+(760-W.xp)+" XP \u0E16\u0E36\u0E07\u0E27\u0E31\u0E22\u0E42\u0E15</p>"+B("care","\u0E44\u0E1B\u0E14\u0E39\u0E41\u0E25","heart"))),re==="play"){let d=E.daily;h+=ht("\u0E2A\u0E19\u0E32\u0E21\u0E40\u0E25\u0E48\u0E19",Ge(B("mini0","\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34 \xB7 30 \u0E27\u0E34","basket"),B("mini1","\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \xB7 45 \u0E27\u0E34","play"),"<small>\u0E2A\u0E16\u0E34\u0E15\u0E34\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34 "+E.best[0]+" \xB7 \u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48 "+E.best[1]+'</small><div class="paper">\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49<p class="sm">\u0E14\u0E39\u0E41\u0E25 2 \u0E41\u0E1A\u0E1A '+Math.min(2,d.care.length)+"/2 \xB7 30 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D<br>\u0E40\u0E25\u0E48\u0E19\u0E08\u0E1A 1 \u0E23\u0E2D\u0E1A "+(d.m?1:0)+"/1 \xB7 20 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</p>"+(d.t?"\u0E23\u0E31\u0E1A\u0E15\u0E31\u0E4B\u0E27\u0E41\u0E25\u0E49\u0E27\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49":"\u0E04\u0E23\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48\u0E23\u0E31\u0E1A 1 \u0E15\u0E31\u0E4B\u0E27")+"</div>",B("care","\u0E14\u0E39\u0E41\u0E25\u0E19\u0E49\u0E2D\u0E07","paw")))}}re==="signin"&&(h=Zb()),re==="vault"&&(h=zb()),re==="mobile"&&(h=Hb()),re==="opts"&&(h+=ht("\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",Ge(B("mobile","\u0E40\u0E27\u0E47\u0E1A\u0E41\u0E25\u0E30\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","paw"),B("vault",Co?"\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15 "+Co:"\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15 \xB7 "+Za,"book","on"),B("sound",E.mute?"\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07":"\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07",E.mute?"mute":"sound"),Gb(),W?B("listen","\u0E25\u0E2D\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E19\u0E49\u0E2D\u0E07","paw"):"",B("quiet",E.quiet?"\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27":"\u0E25\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27"),B("export","\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E0B\u0E1F"),B("import","\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E40\u0E0B\u0E1F")+'<input hidden type="file" accept=".json" id="file">',"<small>"+(Bn?"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E25\u0E48\u0E19\u0E41\u0E1A\u0E1A\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27":Bt?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34":"\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")+"<br>\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E25\u0E49\u0E32\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25</small>"))),o&&Be("#catalogue")&&(Cd=Be("#catalogue").scrollLeft||0),Po.innerHTML=b0(h),v0(),o1(),o&&Be("#catalogue")&&(Be("#catalogue").scrollLeft=Cd),Ca(tn&&t?{...E,room:tn.room}:E,i&&!["choose","boxes","mail"].includes(re))}var Vd=["#ef3353","#239a98","#e18c22","#8262cd","#ed649a"],l0=i=>B("box"+i,co(Vd[i]),"","pick "+(wd===i?"on":"")).replace(/aria-label="[^"]*"/,'aria-label="\u0E01\u0E25\u0E48\u0E2D\u0E07 '+(i+1)+'"');function Dd(i){if(Xt)return ce("\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E07\u0E35\u0E1A\u0E2D\u0E22\u0E39\u0E48");if(rl(),_t()-Td[i]<3e3)return ce("\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48\u0E19\u0E30");if(Td[i]=_t(),i===3){wn("sleep"),Yn("sleep"),Xt=setTimeout(()=>{Xt=0,c0(3)},1e4),_r("sleep"),$e(""),ce("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E07\u0E35\u0E1A 10 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");return}c0(i)}function c0(i){gh(W,i),Yn(i===3||i===1?"":Md[i],i===3||i===1?0:7e3);let e=Wt(W),t=wg(W,i,Rd),n=on(W),s=[10,5,15,10,20][i]+t,r=i===4?1:i;W.stats[r]=Math.min(100,W.stats[r]+[30,10,35,40,20][i]),i===4&&(W.stats[3]=Math.max(0,W.stats[3]-5)),t&&(W.bond++,W.stats[1]=Math.min(100,W.stats[1]+6)),W.day!==as()&&(W.day=as(),W.care=[]),W.care.includes(i)||(W.care.push(i),W.bond+=5),yr(E),E.daily.care.includes(i)||E.daily.care.push(i);let o=E.coins,a=E.tickets;yr(E),W.xp+=s,xt(),$e(""),_r(Md[i]),xi(["food","heart","bath","moon","ball"][i]),wn(Md[i]),ce(on(W)>n?on(W)===20?"\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27!":"\u0E40\u0E25\u0E40\u0E27\u0E25 "+on(W)+" \u0E41\u0E25\u0E49\u0E27!":(t?"\u0E02\u0E2D\u0E07\u0E42\u0E1B\u0E23\u0E14! ":i===0&&Rd===e.avoid?"\u0E02\u0E2D\u0E40\u0E21\u0E19\u0E39\u0E2D\u0E37\u0E48\u0E19\u0E04\u0E23\u0E32\u0E27\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E30 ":"")+"+"+s+" XP"+(E.coins>o?" \xB7 +30 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D":"")+(a<E.tickets?" \xB7 +1 \u0E15\u0E31\u0E4B\u0E27":""))}function Gd(i,e){if(us||Bs)return Oh(e.endsWith(".json")?"save":"photo",i);let t=document.createElement("a");t.href=i,t.download=e,t.click()}async function f1(){let i=document.createElement("canvas");i.width=1080,i.height=1350;let e=i.getContext("2d"),t=new Image;t.src=hg(),await t.decode(),e.drawImage(t,0,-350,1080,1920*(Un.dataset.scene==="bath"?1.14:Un.dataset.scene==="park"?1.09:1));let n=Be("#stage");if(Be("#fallback").hidden){let s=1080*n.height/n.width;e.drawImage(n,0,1030-s*.69,1080,s)}else e.drawImage(Be("#fallback"),20,70,1040,1040);e.fillStyle="#3d1a29ee",e.fillRect(0,1060,1080,290),e.textAlign="center",e.fillStyle="#fff1c5",e.font="700 66px m",e.fillText("MOCHI PAWS",540,120),e.fillText(W.name,540,1150,1e3),e.font="700 40px m",e.fillText($n[W.b]+" \xB7 "+W.trait+" \xB7 Lv."+on(W)+" \xB7 "+new Date(W.date).toLocaleDateString("th-TH"),540,1220),e.fillText("Happy New Year 2027",540,1300),Gd(i.toDataURL(),"MochiCard.png")}var M0=i=>i?.ver===1&&Jg(i.town)&&Rg(i)&&(i.house==null||Fa(i.house))&&(i.cards==null||Array.isArray(i.cards)&&i.cards.length<=48&&i.cards.every(Sn))&&[i.voice,i.fx].every(e=>e==null||Number.isFinite(e)&&e>=0&&e<=100)&&(i.room==null||Number.isInteger(i.room)&&i.room>=-1&&i.room<8)&&["home","naming","welcome","letter","reveal","greeting"].includes(i.phase)&&[i.coins,i.tickets,i.miss,i.rev,i.index].every(e=>Number.isSafeInteger(e)&&e>=0)&&Array.isArray(i.best)&&Array.isArray(i.owned)&&i.daily&&Array.isArray(i.daily.care)&&i.daily.care.every(Number.isInteger)&&Number.isSafeInteger(i.daily.paid)&&i.daily.paid>=0&&i.daily.paid<=40&&i.best.length===2&&i.best.every(e=>Number.isSafeInteger(e)&&e>=0)&&i.owned.every(e=>a0.includes(e))&&typeof i.player=="string"&&(i.phase!=="reveal"||Number.isInteger(i.knock)&&i.knock>=0&&i.knock<=2&&Number.isInteger(i.box)&&i.box>=0&&i.box<=4)&&Array.isArray(i.pets)&&Kg(i)&&(i.phase==="welcome"?i.pets.length===0:!!i.pets[i.index])&&i.pets.every(e=>jg(e)&&Xg(e)&&(e.sex==null||[0,1,2].includes(e.sex))&&Number.isInteger(e.b)&&ls[e.b]&&Array.isArray(e.items)&&e.items.every(t=>a0.includes(t))&&(!e.day||Array.isArray(e.care))&&typeof e.name=="string"&&e.name.length<40&&Bi.includes(e.trait)&&Number.isFinite(e.xp)&&e.xp>=0&&Array.isArray(e.stats)&&e.stats.length===4&&e.stats.every(t=>Number.isFinite(t)&&t>=0&&t<=100)&&Number.isFinite(e.tick)&&Number.isFinite(e.date)&&Number.isFinite(e.bond));function zh(i){if(Tn&&!/^(import|export|recover[0-4])$/.test(i))return;if(["powerMode","pulseMode","remind","remindOff","addMobile"].includes(i))return Vb(i);if(["roll","hello","do1","buy","knock"].includes(i)&&Fd(),i==="checkUpdate")return Ud(!0);if(i==="webAccount")return Oh("account");if(i==="shareFriend")return Kb();if(i==="vault")return $e("vault");if(i==="unsync")return hs?ce("\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E01\u0E48\u0E2D\u0E19"):(Lh(null),jn("\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27"),We());if(i==="enableSync"||i==="netBackup"||i==="netLoad")return u0(i==="enableSync"?"enable":i==="netBackup"?"push":"pull");if(i.startsWith("recover")){if(hs)return ce("\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E01\u0E48\u0E2D\u0E19");try{let t=Mr(JSON.parse(h0()[+i.slice(7)].raw));confirm("\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19 "+Ph(t)+" \u0E41\u0E25\u0E30\u0E1E\u0E31\u0E01\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C?")&&Ad(t,"\u0E01\u0E48\u0E2D\u0E19\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19")}catch{ce("\u0E01\u0E39\u0E49\u0E40\u0E0B\u0E1F\u0E19\u0E35\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49")}return}if(!Xt&&["places","dress","book","opts","mail","care","play"].includes(i)&&Yn(),Xt&&!["wake","sound","photo"].includes(i))return ce("\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");["listen","name","hello","sound"].includes(i)||wn(["knock","buy"].includes(i)?i:590);let e=+i.slice(-1);if(Be("#nick")&&(Ch=Be("#nick").value.trim()),i==="sound"||i==="quiet"){let t=i==="sound"?"mute":i;return E[t]=!E[t],E.mute&&cl(),xt(),We()}if(re==="arrange"||["arrange","orbitL","orbitR"].includes(i))return s1(i);if(i.startsWith("nest")||i.startsWith("kin"))return e1(i);if(i==="jobs"||re==="jobs"&&(i==="back"||i.startsWith("wk")))return c1(i);if(i==="city"||re==="city"&&(i.startsWith("ct")||i==="back"&&kt>=0))return Hd(i);if(re==="family"&&i.startsWith("lead")&&Io().includes(E.pets[+i.slice(4)]))return r0(+i.slice(4)),$e("studio");if(re==="family"&&i.startsWith("join"))return qb(+i.slice(4));if(re==="family"&&i==="back")return $e("studio");if(re==="studio"&&i.startsWith("duet")&&Io().includes(E.pets[+i.slice(4)]))return o0(+i.slice(4),!0);if(i==="family")return $e("family");if(i.startsWith("net"))return p0(i);if(i.startsWith("buddy"))return o0(+i.slice(5));if(i.startsWith("house")){let t=_i.friends[+i.slice(5)],[n,s,r,,o]=Sn(t.card);tn=t,cs=s,Ui=!!r,$e("model"),el(s,!r,Bi[o]),ce("\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07 "+n);return}if(tn&&re==="model"&&i!=="listen")return tn=null,$e("online");if(i.endsWith("MP")||i.startsWith("guest")||i.startsWith("forget"))return _1(i);if(i==="export")return Gd("data:application/json;charset=utf-8,"+encodeURIComponent(Tn?Fn:JSON.stringify(E)),"MochiSave.json");if(i==="import"){let t=Be("#file");return t.onchange=async()=>{try{let n=Mr(JSON.parse(await t.files[0].text()));if(hs)return ce("\u0E23\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E43\u0E2B\u0E49\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E01\u0E48\u0E2D\u0E19");confirm("\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48\u0E40\u0E0B\u0E1F\u0E19\u0E35\u0E49\u0E14\u0E49\u0E27\u0E22\u0E1A\u0E49\u0E32\u0E19\u0E17\u0E35\u0E48\u0E21\u0E35 "+n.pets.length+" \u0E15\u0E31\u0E27?")&&Ad(n,"\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32")}catch{ce("\u0E44\u0E1F\u0E25\u0E4C\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07")}},t.click()}if(i==="back"||i==="home")return mi=null,(re==="game"||i==="home"&&!Xt)&&Yn(),qt=null,E.phase==="letter"&&!re?Mo("home"):$e("");if(i==="photo")return f1().catch(()=>ce("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E20\u0E32\u0E1E\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E19\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49"));if(Xt&&!["wake","home","back"].includes(i))return ce("\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(i==="choose"&&Yn(),i==="choose"&&E.pets.length&&!E.tickets)return ce("\u0E17\u0E33\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E15\u0E31\u0E4B\u0E27"),$e("play");if(i==="autoRoom"||i.startsWith("place")&&i!=="places"){E.room=i==="autoRoom"?-1:e,Yn(),xt(),$e("");return}if(i.startsWith("team"))return Nd=e,We();if(i.startsWith("box")&&i!=="boxes")return wd=e,We();if(i==="roll"){if(E.phase==="home"&&!E.tickets||re!=="boxes")return;E.pets.length?E.tickets--:E.player=Ch||"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E31\u0E01";let t=Hg(f0()),n=E.pets.some(s=>s.b===t);return E.miss=n?E.miss+1:0,n&&(E.coins+=20,ce("\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E40\u0E14\u0E34\u0E21 +20 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D")),E.index=E.pets.length,E.pets.push({petId:crypto.randomUUID(),b:t,sex:Mh([1,2]),name:Mh(t0),trait:Mh(Bi),xp:0,bond:0,date:_t(),tick:_t(),stats:[80,80,80,80],items:[]}),E.box=wd,E.knock=0,Mo("reveal")}if(i==="knock"||i==="skip")return xi("heart"),++E.knock>=3||i==="skip"?(wn("unbox"),_r("yay"),Mo("naming")):(xt(),We());if(i.startsWith("sex")){let t=Be("#petname").value;W.sex=e,xt(),We(),Be("#petname").value=t;return}if(i==="listen"){if(E.mute)return ce("\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(!((E.voice??75)>0))return ce("\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E2A\u0E31\u0E15\u0E27\u0E4C\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32");re==="model"?el(cs,!Ui,W.trait):W&&el(W.b,On(W).endsWith("Baby"),W.trait);return}if(i==="dice"){Be("#petname").value=Mh(t0);return}if(i==="rename")return E.rename=!0,Mo("naming");if(i==="name"){let t=Be("#petname").value.trim();if(!t||(Intl.Segmenter?Array.from(new Intl.Segmenter("th").segment(t)):Array.from(t)).length>16)return ce("\u0E43\u0E2A\u0E48\u0E0A\u0E37\u0E48\u0E2D 1\u201316 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23");W.name=t,wn("name");let n=!E.rename&&E.pets.length===1;return E.rename=!1,Mo(n?"greeting":"home")}if(i==="hello")return wn("hello"),W.items=["scarf"],xi(),Mo("letter");if(i==="do0")return $e("meals");if(/^meal[0-5]$/.test(i))return Rd=e,Dd(0);if(i.startsWith("do"))return Dd(e);if(i==="wake")return Yn(),clearTimeout(Xt),Xt=0,_r("yay"),$e("");if(Xt)return ce("\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(i.startsWith("switch"))return r0(+i.slice(6)),$e("");if(i==="age"&&on(W)>=20)return W.small=!W.small,xt(),$e("");if(i==="guide")return E.guided=!0,xt(),$e("moves");if(i==="moves"&&!E.guided&&(E.guided=!0,xt()),i==="moves"&&E.quiet)return ce("\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(/^move[0-5]$/.test(i)){if(E.quiet)return ce("\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");Yn(),$e(""),_r(["walk","paw","scratch","roll","yawn","love"][e]),e===5&&(xi(),wn("pet"));return}if(i.startsWith("show"))return cs=+i.slice(4),Ui=!1,$e("model");if(i.startsWith("filter"))return Rh=e,We();if(i==="grow")return Ui=!Ui,We();if(i==="prev"||i==="next"){let t=xn.filter(s=>+s.cat===Rh).sort((s,r)=>s.id.localeCompare(r.id)),n=t.indexOf(xn[cs]);return cs=xn.indexOf(t[(n+(i==="prev"?23:1))%24]),We()}if(i==="dress"||i==="cancel"||i.startsWith("cat"))return mi=null,i.startsWith("cat")&&(Sd=e),$e("dress");if(i.startsWith("item")||i==="buy"){let t=i==="buy"?mi:+i.slice(4),n=Ts[t];if(!n)return;if(!E.owned.includes(n[0])){if(i!=="buy")return mi=t,We();if(E.coins<n[2])return ce("\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D \u0E25\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19\u0E21\u0E34\u0E19\u0E34\u0E40\u0E01\u0E21");E.coins-=n[2],E.owned.push(n[0]),xi("coin")}return mi=null,W.items=gf(W.items,n),xt(),We()}if(i.startsWith("mini"))return p1(e);if(i==="resume"){qt.pause=!1,qt.last=performance.now(),Be("#pause").innerHTML="";return}if(i.startsWith("card"))return m1(+i.slice(4));$e(i)}Po.onclick=i=>{let e=i.target.closest("button")?.dataset.a;e&&zh(e)};var gi,bh=0;d1();function d1(){let i=Be("#stage");i.ontouchmove=e=>{if(!ol()&&e.touches.length===2){gi=null;let[t,n]=e.touches,s=Math.hypot(t.clientX-n.clientX,t.clientY-n.clientY);bh&&Ya(0,s/bh),bh=s}},i.ontouchend=()=>bh=0}Be("#stage").onpointerdown=i=>{if(ol()){i.target.setPointerCapture(i.pointerId),Fh={...fd(i),x:i.clientX,y:i.clientY};return}!W||re&&re!=="model"||Xt||(i.target.setPointerCapture(i.pointerId),gi={x:i.clientX,floor:!re&&i.offsetY>i.target.clientHeight*.58,head:!re&&i.offsetY/i.target.clientHeight<.56&&Math.abs(i.offsetX/i.target.clientWidth-.5)<.33})};Be("#stage").onpointermove=i=>{gi?.floor?hd((i.offsetX/i.target.clientWidth-.5)*2.65):gi&&!gi.head&&(Ya((i.clientX-gi.x)*.015),gi.x=i.clientX)};Be("#stage").onpointercancel=()=>{Fh=gi=null};Be("#stage").onpointerup=i=>{if(ol())return u1(i);gi?.floor&&hd((i.offsetX/i.target.clientWidth-.5)*2.65),gi?.head&&(E.phase==="home"&&Fd(),E.phase==="greeting"?zh("hello"):E.phase==="home"&&Dd(1)),gi=null};Be("#stage").onwheel=i=>!ol()&&Ya(0,i.deltaY>0?.95:1.05);function p1(i){re==="city"&&$e("play"),dd("",[],E.quiet),Yn(i?"memory":"catch"),re="game";let e=qt={i,score:0,last:performance.now(),t:i?-2:0,end:i?45:30,x:.5,pair:[],got:[],combo:0},t=ls.slice();e.faces=Array.from({length:6},()=>t.splice(Math.floor(Math.random()*t.length),1)[0]);let n=Array.from({length:12},(r,o)=>o%6);for(let r=11;r>0;r--){let o=Math.floor(Math.random()*(r+1));[n[r],n[o]]=[n[o],n[r]]}if(e.deck=n,Po.innerHTML=ht(i?"\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19":"\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34",'<p id="score"></p><div id="pause"></div>'+(i?'<div class="cards">'+n.map((r,o)=>B("card"+o,"","paw")).join("")+"</div>":'<div id="field"></div>')+"<small>"+(i?"\u0E41\u0E15\u0E30\u0E44\u0E1E\u0E48\u0E17\u0E35\u0E25\u0E30\u0E04\u0E39\u0E48\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A 6 \u0E04\u0E39\u0E48":"\u0E25\u0E32\u0E01\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34")+"</small>"),i)Eh();else{let o=function(a){e.pause||(e.x=Math.min(.89,Math.max(.11,(a.clientX-r.getBoundingClientRect().left)/r.clientWidth)))},r=Be("#field");e.drops=Array.from({length:30},(a,l)=>({x:.08+.84*Math.random(),t:l*.9})),r.innerHTML=co()+qn("basket"),e.basket=r.lastChild,e.basket.style="width:25%;top:88%",r.firstChild.remove(),r.onpointerdown=a=>{r.setPointerCapture(a.pointerId),o(a)},r.onpointermove=a=>{a.buttons&&o(a)}}function s(r){if(qt===e){if(!e.pause){if(e.t+=Math.max(0,Math.min(1,(r-e.last)/1e3)),e.last=r,Be("#score").textContent=e.t<0?"\u0E08\u0E33\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E43\u0E2B\u0E49\u0E14\u0E35!":Math.max(0,Math.ceil(e.end-e.t))+" \u0E27\u0E34 \xB7 "+e.score+" \u0E04\u0E30\u0E41\u0E19\u0E19",i)!e.hidden&&e.t>=0&&(e.hidden=!0,Eh()),e.lock&&e.t>=e.lock&&(e.lock=0,e.pair=[],Eh());else{e.basket.style.left=e.x*100+"%";for(let o of e.drops){let a=(e.t-o.t)/1.6;if(!(a<0||o.done)){if(!o.el){let l=Be("#field");l.insertAdjacentHTML("beforeend",co(Vd[Math.floor(Math.random()*5)])),o.el=l.lastChild,o.el.style.left=o.x*100+"%"}o.el.style.top=a*92+"%",a>=.9&&Math.abs(o.x-e.x)<.155?(e.score+=10,++e.combo===5&&(e.score+=10,e.combo=0,xi()),o.done=!0,wn(740)):a>=1&&(o.done=!0,e.combo=0),o.done&&o.el.remove()}}}if(e.t>=e.end||e.got.length===12)return g1(e)}requestAnimationFrame(s)}}requestAnimationFrame(s)}function b0(i){return window.MOCHI?i.replace(/src="([a-zA-Z-]+[.]png)"/g,(e,t)=>'src="'+window.MOCHI[t]+'"'):i}function Eh(){let i=qt;document.querySelectorAll(".cards button").forEach((e,t)=>{let n=i.deck[t];e.innerHTML=b0(i.t<0||i.pair.includes(t)||i.got.includes(t)?'<img src="'+i.faces[n]+'-Baby.png">':qn("paw")),e.classList.toggle("on",i.got.includes(t)),e.setAttribute("aria-label","\u0E44\u0E1E\u0E48 "+(t+1))})}function m1(i){let e=qt;!e||e.pause||e.t<0||e.lock||e.pair.includes(i)||e.got.includes(i)||(e.pair.push(i),e.pair.length===2&&(e.deck[e.pair[0]]===e.deck[i]?(e.got.push(...e.pair),e.score+=50,e.pair=[],wn(960)):e.lock=e.t+.65),Eh())}function g1(i){if(!qt)return;qt=null,Yn(),wn("prize"),i.got.length===12&&(i.score+=Math.floor(Math.max(0,45-i.t))*2),yr(E);let e=E.daily,t=E.coins,n=E.tickets,s=Math.min(40-e.paid,Math.floor(i.score/20));e.paid+=s,E.coins+=s,e.play=!0,yr(E),E.best[i.i]=Math.max(E.best[i.i],i.score),xt(),Po.innerHTML=ht("\u0E40\u0E01\u0E48\u0E07\u0E21\u0E32\u0E01!",Ge("<h2>"+i.score+" \u0E04\u0E30\u0E41\u0E19\u0E19</h2>","+"+(E.coins-t)+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"+(E.tickets>n?" \xB7 +1 \u0E15\u0E31\u0E4B\u0E27":""),pi("mini"+i.i,"\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","play"),B("home","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","home"))),xi()}document.onvisibilitychange=()=>{document.hidden&&cl(),document.hidden&&qt?(qt.pause=!0,Be("#pause").innerHTML=B("resume","\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D")):qt||rl()};document.onkeydown=i=>{i.key==="Escape"&&re&&zh("back"),qt&&!qt.pause&&i.key.startsWith("Arrow")&&(qt.x=Math.min(.89,Math.max(.11,qt.x+(i.key==="ArrowRight"?.07:-.07))))};kb();We();setTimeout(()=>{let i=Be("#launch");i&&(i.style.opacity=0,i.style.pointerEvents="none",setTimeout(()=>i.remove(),330))},E.quiet?0:1050);Lo(400);Ud();setInterval(()=>{document.hidden||(Lo(50),Ud())},6e4);function Ro(i=!1){return vd([W.name,W.b,+On(W).endsWith("Adult"),W.sex||0,Bi.indexOf(W.trait),...i?[Wt(W).n,E.house||uo()]:[]])}function x1(){let i=(E.cards||[]).map((e,t)=>{let[n,s,r,o,a]=Sn(e);return'<div class="paper"><img width="90" src="'+ls[s]+"-"+(r?"Adult":"Baby")+'.png"><br>'+rt(n)+" \xB7 "+$n[s]+"<br><small>"+Dh[o]+" \xB7 "+Bi[a]+"</small>"+je(B("guest"+t,"\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21","paw"),B("forget"+t,"\u0E25\u0E1A"))+"</div>"});return ht("\u0E0A\u0E21\u0E23\u0E21\u0E42\u0E21\u0E08\u0E34 \xB7 "+i.length+"/48",Ge("<small>\u0E41\u0E25\u0E01\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E0A\u0E37\u0E48\u0E2D \u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C \u0E27\u0E31\u0E22 \u0E40\u0E1E\u0E28 \u0E41\u0E25\u0E30\u0E19\u0E34\u0E2A\u0E31\u0E22<br>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07 \u0E20\u0E32\u0E1E\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E44\u0E21\u0E48\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</small>",'<input aria-label="\u0E23\u0E2B\u0E31\u0E2A\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19" readonly id="mine" value="'+Ro()+'">',je(B("copyMP","\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E23\u0E2B\u0E31\u0E2A"),B("shareMP","\u0E41\u0E0A\u0E23\u0E4C\u0E01\u0E32\u0E23\u0E4C\u0E14","heart")),'<input maxlength="500" id="invite" placeholder="\u0E27\u0E32\u0E07\u0E23\u0E2B\u0E31\u0E2A MP7- \u0E02\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19">',pi("joinMP","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","paw"),...i,B("book","\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E21\u0E38\u0E14")))}function _1(i){if(i==="joinMP")try{let e=vd(Sn(Be("#invite").value.trim()));if(e===Ro())return ce("\u0E19\u0E35\u0E48\u0E04\u0E37\u0E2D\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E02\u0E2D\u0E07\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E2D\u0E07");if(E.cards??=[],E.cards.includes(e))return ce("\u0E21\u0E35\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27");if(E.cards.length>=48)return ce("\u0E0A\u0E21\u0E23\u0E21\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27");E.cards.unshift(e),xt(),We(),ce("\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E49\u0E27")}catch{ce("\u0E15\u0E23\u0E27\u0E08\u0E23\u0E2B\u0E31\u0E2A\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}else if(i==="shareMP"&&navigator.share)navigator.share({text:Ro()}).catch(()=>{});else if(i.endsWith("MP")){Be("#mine").select();try{navigator.clipboard.writeText(Ro()).then(()=>ce("\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27"),()=>ce("\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01"))}catch{ce("\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01")}}else if(i.startsWith("forget"))confirm("\u0E25\u0E1A\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E1A\u0E19\u0E35\u0E49?")&&(E.cards.splice(+i.slice(6),1),xt(),We());else{let[e,t,n,,s]=Sn(E.cards[+i.slice(5)]);cs=t,Ui=!!n,$e("model"),el(t,!n,Bi[s]),ce(e+" \xB7 "+Bi[s])}}!us&&!Bs&&!window.MOCHI&&location.protocol==="https:"&&"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
