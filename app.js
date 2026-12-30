(()=>{var nx;function oh(n,e=!1,t=1){try{let s=function(r,o,a,l,c=.06,u="sine"){let h=i.createOscillator(),f=i.createGain(),d=i.currentTime+a;h.type=u,h.frequency.setValueAtTime(r,d),h.frequency.exponentialRampToValueAtTime(o,d+l),f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(c*t,d+.012),f.gain.exponentialRampToValueAtTime(1e-4,d+l),h.connect(f).connect(i.destination),h.start(d),h.stop(d+l+.01)},i=nx??=new AudioContext;switch(i.state==="suspended"&&i.resume(),n){case"sleep":s(155,65,0,.8,.066,"triangle");break;case"pet":case"hello":case"name":if(e)s(470,854,0,.18,.055,"triangle"),s(825,456,.135,.36,.051,"triangle");else for(let r of[0,.19])s(520,135,r,.164,.075,"triangle"),s(744,275,r,.122,.043);break;case"ball":for(let r=0;r<3;r++)s(295,70,r*.29,.14,.105/(1+r));break;case"wash":for(let r=0;r<10;r++){let o=300+Math.random()*620;s(o,2.25*o,r*.065,.117,.044)}break;case"food":for(let r of[0,.15,.27])s(228,75,r,.103,.054,"square");break;case"knock":s(232,80,0,.136,.1),s(295,128,.22,.14,.095);break;case"buy":case"prize":case"unbox":for(let r=0;r<9;r++)s(650+Math.random()*940,2140,r*.035,.28,.026);break;default:s(n,n*1.42,0,.12,.046)}}catch{}}var rh;function wl(){rh?.pause()}function mp(n,e,t,i,s=1){if(wl(),!i)return;let r=n?"cat.wav":"dog.wav",o=rh=new Audio(window.MOCHI?.[r]||r);o.preservesPitch=!1,o.volume=Math.min(1,Math.max(0,i*.85)),o.playbackRate=s*(e?1.14:.94)*({\u0E0B\u0E38\u0E01\u0E0B\u0E19:1.09,\u0E23\u0E48\u0E32\u0E40\u0E23\u0E34\u0E07:1.05,\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32:.91,\u0E02\u0E35\u0E49\u0E2D\u0E49\u0E2D\u0E19:1.01,\u0E0A\u0E48\u0E32\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22:.98}[t]||1),n&&(o.currentTime=.21),o.play().catch(()=>{o===rh&&oh("pet",n,i)})}var vn=`D01 Shiba \u0E0A\u0E34\u0E1A\u0E30\u0E2D\u0E34\u0E19\u0E38 Shiba ed883e b64a20 744127 1 1 1 1 1 1 plain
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
`).map(n=>{let[e,t,i,s,r,o,a,...l]=n.split(" "),c=(l.pop()||"").split("+"),[u,h,f,d,m,x]=l.map(Number);return{id:e,name:t,thai:i,base:s,coat:"#"+r,mark:"#"+o,iris:"#"+a,width:u,ear:h,wide:f,leg:d,length:m,tail:x,flags:c,cat:e[0]==="C"}}),qn=n=>!vn[n].cat;var em=0,Gh=1,tm=2;var Wh=1,nm=2,Li=3,fi=0,pn=1,Kn=2,as=0,Qs=1,Xh=2,qh=3,Yh=4,im=5,Ts=100,sm=101,rm=102,om=103,am=104,lm=200,cm=201,um=202,hm=203,Jl=204,$l=205,fm=206,dm=207,pm=208,mm=209,gm=210,xm=211,_m=212,ym=213,vm=214,gc=0,xc=1,_c=2,er=3,yc=4,vc=5,Mc=6,bc=7,Zh=0,Mm=1,bm=2,ls=0,Sm=1,wm=2,Tm=3,Sc=4,Am=5,Em=6,Rm=7,Nh="attached",Cm="detached",Kh=300,cr=301,ur=302,wc=303,Tc=304,Ra=306,As=1e3,Si=1001,qr=1002,Qt=1003,Ac=1004;var hr=1005;var fn=1006,ro=1007;var gi=1008;var xi=1009,Jh=1010,$h=1011,oo=1012,Ec=1013,Is=1014,Jn=1015,ao=1016,Rc=1017,Cc=1018,lo=1020,jh=35902,Qh=1021,ef=1022,kn=1023,Yr=1026,co=1027,Ic=1028,Pc=1029,tf=1030,Lc=1031;var Dc=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,kc=37492,zc=37496,Hc=37808,Vc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Kc=37816,Jc=37817,$c=37818,jc=37819,Qc=37820,eu=37821,Da=36492,tu=36494,nu=36495,nf=36283,iu=36284,su=36285,ru=36286,Im=2200,Pm=2201,Lm=2202,tr=2300,nr=2301,Kl=2302,$s=2400,js=2401,ea=2402,ou=2500,Dm=2501,sf=0,Na=1,uo=2,Nm=3200,Um=3201;var rf=0,Fm=1,cs="",Ht="srgb",en="srgb-linear",ta="linear",mt="srgb";var Js=7680;var Uh=519,Om=512,Bm=513,km=514,of=515,zm=516,Hm=517,Vm=518,Gm=519,jl=35044;var af="300 es",ui=2e3,na=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gp=1234567,jo=Math.PI/180,ir=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function lf(n,e){return(n%e+e)%e}function ix(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sx(n,e,t){return n!==e?(t-n)/(e-n):0}function Qo(n,e,t){return(1-t)*n+t*e}function rx(n,e,t,i){return Qo(n,e,1-Math.exp(-t*i))}function ox(n,e=1){return e-Math.abs(lf(n,e*2)-e)}function ax(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function lx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ux(n,e){return n+Math.random()*(e-n)}function hx(n){return n*(.5-Math.random())}function fx(n){n!==void 0&&(gp=n);let e=gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dx(n){return n*jo}function px(n){return n*ir}function mx(n){return(n&n-1)===0&&n!==0}function gx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _x(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var cf={DEG2RAD:jo,RAD2DEG:ir,generateUUID:hi,clamp:tt,euclideanModulo:lf,mapLinear:ix,inverseLerp:sx,lerp:Qo,damp:rx,pingpong:ox,smoothstep:ax,smootherstep:lx,randInt:cx,randFloat:ux,randFloatSpread:hx,seededRandom:fx,degToRad:dx,radToDeg:px,isPowerOfTwo:mx,ceilPowerOfTwo:gx,floorPowerOfTwo:xx,setQuaternionFromProperEuler:_x,normalize:pt,denormalize:ci},Qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==m){let g=1-a,p=l*f+c*d+u*m+h*x,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let C=Math.sqrt(w),_=Math.atan2(C,p*A);g=Math.sin(g*_)/C,a=Math.sin(a*_)/C}let M=a*A;if(l=l*g+f*M,c=c*g+d*M,u=u*g+m*M,h=h*g+x*M,g===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new N,xp=new hn,We=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],A=s[1],w=s[4],M=s[7],C=s[2],_=s[5],E=s[8];return r[0]=o*x+a*A+l*C,r[3]=o*g+a*w+l*_,r[6]=o*p+a*M+l*E,r[1]=c*x+u*A+h*C,r[4]=c*g+u*w+h*_,r[7]=c*p+u*M+h*E,r[2]=f*x+d*A+m*C,r[5]=f*g+d*w+m*_,r[8]=f*p+d*M+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new We;function uf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wm(){let n=Zr("canvas");return n.style.display="block",n}var _p={};function sr(n){n in _p||(_p[n]=!0,console.warn(n))}function Xm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var yp=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){let n={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?ta:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[en]:{primaries:e,whitePoint:i,transfer:ta,toXYZ:yp,fromXYZ:vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:yp,fromXYZ:vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var rt=yx();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pr,Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pr===void 0&&(Pr=Zr("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vx=0,Kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mx=0,uh=new N,$t=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Si,s=Si,r=fn,o=gi,a=kn,l=xi,c=n.DEFAULT_ANISOTROPY,u=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=hi(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Kh;$t.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(d+1)/2,C=(p+1)/2,_=(u+f)/4,E=(h+x)/4,P=(m+g)/4;return w>M&&w>C?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=_/i,r=E/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=_/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=P/r),this.set(i,s,r,t),this}let A=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(h-x)/A,this.z=(f-u)/A,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new $t(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ia=class extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),Al.subVectors(this.max,Wo),Lr.subVectors(e.a,Wo),Dr.subVectors(e.b,Wo),Nr.subVectors(e.c,Wo),_s.subVectors(Dr,Lr),ys.subVectors(Nr,Dr),qs.subVectors(Lr,Nr);let t=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-qs.z,qs.y,_s.z,0,-_s.x,ys.z,0,-ys.x,qs.z,0,-qs.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-qs.y,qs.x,0];return!hh(t,Lr,Dr,Nr,Al)||(t=[1,0,0,0,1,0,0,0,1],!hh(t,Lr,Dr,Nr,Al))?!1:(El.crossVectors(_s,ys),t=[El.x,El.y,El.z],hh(t,Lr,Dr,Nr,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],oi=new N,Tl=new On,Lr=new N,Dr=new N,Nr=new N,_s=new N,ys=new N,qs=new N,Wo=new N,Al=new N,El=new N,Ys=new N;function hh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ys.fromArray(n,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),u=i.dot(Ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var bx=new On,Xo=new N,fh=new N,Mn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(fh)),this.expandByPoint(Xo.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ki=new N,dh=new N,Rl=new N,vs=new N,ph=new N,Cl=new N,mh=new N,Es=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){dh.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rl),a=vs.dot(this.direction),l=-vs.dot(Rl),c=vs.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dh).addScaledVector(Rl,f),d}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,s,r){ph.subVectors(t,e),Cl.subVectors(i,e),mh.crossVectors(ph,Cl);let o=this.direction.dot(mh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);let l=a*this.direction.dot(Cl.crossVectors(vs,Cl));if(l<0)return null;let c=a*this.direction.dot(ph.cross(vs));if(c<0||l+c>o)return null;let u=-a*vs.dot(mh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),o=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sx,e,wx)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ms.crossVectors(i,Un),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ms.crossVectors(i,Un)),Ms.normalize(),Il.crossVectors(Un,Ms),s[0]=Ms.x,s[4]=Il.x,s[8]=Un.x,s[1]=Ms.y,s[5]=Il.y,s[9]=Un.y,s[2]=Ms.z,s[6]=Il.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],A=i[3],w=i[7],M=i[11],C=i[15],_=s[0],E=s[4],P=s[8],v=s[12],S=s[1],I=s[5],z=s[9],H=s[13],B=s[2],K=s[6],q=s[10],ee=s[14],X=s[3],ce=s[7],de=s[11],ye=s[15];return r[0]=o*_+a*S+l*B+c*X,r[4]=o*E+a*I+l*K+c*ce,r[8]=o*P+a*z+l*q+c*de,r[12]=o*v+a*H+l*ee+c*ye,r[1]=u*_+h*S+f*B+d*X,r[5]=u*E+h*I+f*K+d*ce,r[9]=u*P+h*z+f*q+d*de,r[13]=u*v+h*H+f*ee+d*ye,r[2]=m*_+x*S+g*B+p*X,r[6]=m*E+x*I+g*K+p*ce,r[10]=m*P+x*z+g*q+p*de,r[14]=m*v+x*H+g*ee+p*ye,r[3]=A*_+w*S+M*B+C*X,r[7]=A*E+w*I+M*K+C*ce,r[11]=A*P+w*z+M*q+C*de,r[15]=A*v+w*H+M*ee+C*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+g*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],A=h*g*c-x*f*c+x*l*d-a*g*d-h*l*p+a*f*p,w=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,M=u*x*c-m*h*c+m*a*d-o*x*d-u*a*p+o*h*p,C=m*h*l-u*x*l-m*a*f+o*x*f+u*a*g-o*h*g,_=t*A+i*w+s*M+r*C;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=A*E,e[1]=(x*f*r-h*g*r-x*s*d+i*g*d+h*s*p-i*f*p)*E,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*E,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*E,e[4]=w*E,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=M*E,e[9]=(m*h*r-u*x*r-m*i*d+t*x*d+u*i*p-t*h*p)*E,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*E,e[12]=C*E,e[13]=(u*x*s-m*h*s+m*i*f-t*x*f-u*i*g+t*h*g)*E,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*E,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,m=r*h,x=o*u,g=o*h,p=a*h,A=l*c,w=l*u,M=l*h,C=i.x,_=i.y,E=i.z;return s[0]=(1-(x+p))*C,s[1]=(d+M)*C,s[2]=(m-w)*C,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(f+p))*_,s[6]=(g+A)*_,s[7]=0,s[8]=(m+w)*E,s[9]=(g-A)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),a=Ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let c=1/r,u=1/o,h=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,t.setFromRotationMatrix(ai),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ui)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===na)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ui,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ui)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===na)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ur=new N,ai=new Ve,Sx=new N(0,0,0),wx=new N(1,1,1),Ms=new N,Il=new N,Un=new N,Mp=new Ve,bp=new hn,di=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bp.setFromEuler(this),this.setFromQuaternion(bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tx=0,Sp=new N,Fr=new hn,Ji=new Ve,Pl=new N,qo=new N,Ax=new N,Ex=new hn,wp=new N(1,0,0),Tp=new N(0,1,0),Ap=new N(0,0,1),Ep={type:"added"},Rx={type:"removed"},Or={type:"childadded",child:null},gh={type:"childremoved",child:null},Et=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new di,i=new hn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new We}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Tp,e)}rotateZ(e){return this.rotateOnAxis(Ap,e)}translateOnAxis(e,t){return Sp.copy(e).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Tp,e)}translateZ(e){return this.translateOnAxis(Ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(qo,Pl,this.up):Ji.lookAt(Pl,qo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ep),Or.child=e,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rx),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ep),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,Ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Et.DEFAULT_UP=new N(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new N,$i=new N,xh=new N,ji=new N,Br=new N,kr=new N,Rp=new N,_h=new N,yh=new N,vh=new N,Mh=new lt,bh=new lt,Sh=new lt,ws=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),$i.subVectors(i,t),xh.subVectors(e,t);let o=li.dot(li),a=li.dot($i),l=li.dot(xh),c=$i.dot($i),u=$i.dot(xh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Mh.setScalar(0),bh.setScalar(0),Sh.setScalar(0),Mh.fromBufferAttribute(e,t),bh.fromBufferAttribute(e,i),Sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mh,r.x),o.addScaledVector(bh,r.y),o.addScaledVector(Sh,r.z),o}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),$i.subVectors(e,t),li.cross($i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),li.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,i),kr.subVectors(r,i),_h.subVectors(e,i);let l=Br.dot(_h),c=kr.dot(_h);if(l<=0&&c<=0)return t.copy(i);yh.subVectors(e,s);let u=Br.dot(yh),h=kr.dot(yh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Br,o);vh.subVectors(e,r);let d=Br.dot(vh),m=kr.dot(vh);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(kr,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Rp.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Rp,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Br,o).addScaledVector(kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=lf(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=wh(o,r,e+1/3),this.g=wh(o,r,e),this.b=wh(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return rt.workingToColorSpace(rn.copy(this),e),Math.round(tt(rn.r*255,0,255))*65536+Math.round(tt(rn.g*255,0,255))*256+Math.round(tt(rn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Ht){rt.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Ll);let i=Qo(bs.h,Ll.h,t),s=Qo(bs.s,Ll.s,t),r=Qo(bs.l,Ll.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ie;Ie.NAMES=qm;var Cx=0,bn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Qs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=$l,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jl&&(i.blendSrc=this.blendSrc),this.blendDst!==$l&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pi=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new N,Dl=new Qe,Ix=0,kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jl,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var sa=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vt=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Px=0,Yn=new Ve,Th=new Et,zr=new N,Fn=new On,Yo=new On,Kt=new N,dn=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uf(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Fn.min,Yo.min),Fn.expandByPoint(Kt),Kt.addVectors(Fn.max,Yo.max),Fn.expandByPoint(Kt)):(Fn.expandByPoint(Yo.min),Fn.expandByPoint(Yo.max))}Fn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(e,c),Kt.add(zr)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new N,l[P]=new N;let c=new N,u=new N,h=new N,f=new Qe,d=new Qe,m=new Qe,x=new N,g=new N;function p(P,v,S){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),a[P].add(x),a[v].add(x),a[S].add(x),l[P].add(g),l[v].add(g),l[S].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,v=A.length;P<v;++P){let S=A[P],I=S.start,z=S.count;for(let H=I,B=I+z;H<B;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new N,M=new N,C=new N,_=new N;function E(P){C.fromBufferAttribute(s,P),_.copy(C);let v=a[P];w.copy(v),w.sub(C.multiplyScalar(C.dot(v))).normalize(),M.crossVectors(_,v);let I=M.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,I)}for(let P=0,v=A.length;P<v;++P){let S=A[P],I=S.start,z=S.count;for(let H=I,B=I+z;H<B;H+=3)E(e.getX(H+0)),E(e.getX(H+1)),E(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cp=new Ve,Zs=new Es,Nl=new Mn,Ip=new N,Ul=new N,Fl=new N,Ol=new N,Ah=new N,Bl=new N,Pp=new N,kl=new N,Pt=class extends Et{constructor(e=new dn,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Ah.fromBufferAttribute(h,e),o?Bl.addScaledVector(Ah,u):Bl.addScaledVector(Ah.sub(t),u))}t.add(Bl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(Nl.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Nl,Ip)===null||Zs.origin.distanceToSquared(Ip)>(e.far-e.near)**2))&&(Cp.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(Cp),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=A,C=w;M<C;M+=3){let _=a.getX(M),E=a.getX(M+1),P=a.getX(M+2);s=zl(this,p,e,i,c,u,h,_,E,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let A=a.getX(g),w=a.getX(g+1),M=a.getX(g+2);s=zl(this,o,e,i,c,u,h,A,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=A,C=w;M<C;M+=3){let _=M,E=M+1,P=M+2;s=zl(this,p,e,i,c,u,h,_,E,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let A=g,w=g+1,M=g+2;s=zl(this,o,e,i,c,u,h,A,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lx(n,e,t,i,s,r,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===fi,a),l===null)return null;kl.copy(a),kl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(kl);return c<t.near||c>t.far?null:{distance:c,point:kl.clone(),object:n}}function zl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ul),n.getVertexPosition(l,Fl),n.getVertexPosition(c,Ol);let u=Lx(n,e,t,i,Ul,Fl,Ol,Pp);if(u){let h=new N;ws.getBarycoord(Pp,Ul,Fl,Ol,h),s&&(u.uv=ws.getInterpolatedAttribute(s,a,l,c,h,new Qe)),r&&(u.uv1=ws.getInterpolatedAttribute(r,a,l,c,h,new Qe)),o&&(u.normal=ws.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};ws.getNormal(Ul,Fl,Ol,f.normal),u.face=f,u.barycoord=h}return u}var Ei=class n extends dn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2));function m(x,g,p,A,w,M,C,_,E,P,v){let S=M/E,I=C/P,z=M/2,H=C/2,B=_/2,K=E+1,q=P+1,ee=0,X=0,ce=new N;for(let de=0;de<q;de++){let ye=de*I-H;for(let Ge=0;Ge<K;Ge++){let Ye=Ge*S-z;ce[x]=Ye*A,ce[g]=ye*w,ce[p]=B,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[g]=0,ce[p]=_>0?1:-1,u.push(ce.x,ce.y,ce.z),h.push(Ge/E),h.push(1-de/P),ee+=1}}for(let de=0;de<P;de++)for(let ye=0;ye<E;ye++){let Ge=f+ye+K*de,Ye=f+ye+K*(de+1),je=f+(ye+1)+K*(de+1),Y=f+(ye+1)+K*de;l.push(Ge,Ye,Y),l.push(Ye,je,Y),X+=6}a.addGroup(d,X,v),d+=X,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let s in i)e[s]=i[s]}return e}function Dx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Ym={clone:fr,merge:on},Nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oa=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new N,Lp=new Qe,Dp=new Qe,Jt=class extends oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Lp,Dp),t.subVectors(Dp,Lp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Vr=1,nc=class extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Hr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Hr,Vr,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Hr,Vr,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Hr,Vr,e,t);a.layers=this.layers,this.add(a);let l=new Jt(Hr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Hr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},aa=class extends $t{constructor(e=[],t=cr,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ic=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:as});r.uniforms.tEquirect.value=t;let o=new Pt(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=fn),new nc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Dt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var la=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new N,Qr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Np=new N,Up=new lt,Fp=new lt,Ox=new N,Op=new Ve,Hl=new N,Eh=new Mn,Bp=new Ve,Rh=new Es,ca=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Hl),this.boundingBox.expandByPoint(Hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Hl),this.boundingSphere.expandByPoint(Hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(s),e.ray.intersectsSphere(Eh)!==!1&&(Bp.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(Bp),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Up.fromBufferAttribute(s.attributes.skinIndex,e),Fp.fromBufferAttribute(s.attributes.skinWeight,e),Np.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Fp.getComponent(r);if(o!==0){let a=Up.getComponent(r);Op.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Ox.copy(Np).applyMatrix4(Op),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rs=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},ua=class extends $t{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Qt,u=Qt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kp=new Ve,Bx=new Ve,ha=class n{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Bx;kp.multiplyMatrices(a,t[r]),kp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ua(t,e,e,kn,Jn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rs),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Cs=class extends kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Ve,zp=new Ve,Vl=[],Hp=new On,kx=new Ve,Zo=new Pt,Ko=new Mn,fa=class extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),Hp.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),Ko.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),zp.multiplyMatrices(i,Gr),Zo.matrixWorld=zp,Zo.raycast(e,Vl);for(let o=0,a=Vl.length;o<a;o++){let l=Vl[o];l.instanceId=r,l.object=this,t.push(l)}Vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(s*this.count),s,this.count,Ic,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ch=new N,zx=new N,Hx=new We,Zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ch.subVectors(i,t).cross(zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Hx.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new Mn,Vx=new Qe(.5,.5),Gl=new N,eo=class{constructor(e=new Zn,t=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],A=r[12],w=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,d-u,p-m,C-A).normalize(),s[1].setComponents(c+o,d+u,p+m,C+A).normalize(),s[2].setComponents(c+a,d+h,p+x,C+w).normalize(),s[3].setComponents(c-a,d-h,p-x,C-w).normalize(),i)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,p-g,C-M).normalize();else if(s[4].setComponents(c-l,d-f,p-g,C-M).normalize(),t===ui)s[5].setComponents(c+l,d+f,p+g,C+M).normalize();else if(t===na)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=Vx.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gl.x=s.normal.x>0?e.max.x:e.min.x,Gl.y=s.normal.y>0?e.max.y:e.min.y,Gl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var to=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sc=new N,rc=new N,Vp=new Ve,Jo=new Es,Wl=new Mn,Ih=new N,Gp=new N,rr=class extends Et{constructor(e=new dn,t=new to){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)sc.fromBufferAttribute(t,s-1),rc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=sc.distanceTo(rc);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;Vp.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(Vp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=u.getX(x),A=u.getX(x+1),w=Xl(this,e,Jo,l,p,A,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=Xl(this,e,Jo,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Xl(this,e,Jo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Xl(this,e,Jo,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(sc.fromBufferAttribute(a,s),rc.fromBufferAttribute(a,r),t.distanceSqToSegment(sc,rc,Ih,Gp)>i)return;Ih.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ih);if(!(c<e.near||c>e.far))return{distance:c,point:Gp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Wp=new N,Xp=new N,da=class extends rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Wp.fromBufferAttribute(t,s),Xp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wp.distanceTo(Xp);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pa=class extends rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},no=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qp=new Ve,Fh=new Es,ql=new Mn,Yl=new N,ma=class extends Et{constructor(e=new dn,t=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;qp.copy(s).invert(),Fh.copy(e.ray).applyMatrix4(qp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Yl.fromBufferAttribute(h,g),Yp(Yl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Yl.fromBufferAttribute(h,m),Yp(Yl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yp(n,e,t,i,s,r,o){let a=Fh.distanceSqToPoint(n);if(a<t){let l=new N;Fh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ga=class extends $t{constructor(e,t,i=Is,s,r,o,a=Qt,l=Qt,c,u=Yr,h=1){if(u!==Yr&&u!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var xa=class n extends dn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],g=i/2,p=0;A(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function A(){let M=new N,C=new N,_=0,E=(t-e)/i;for(let P=0;P<=r;P++){let v=[],S=P/r,I=S*(t-e)+e;for(let z=0;z<=s;z++){let H=z/s,B=H*l+a,K=Math.sin(B),q=Math.cos(B);C.x=I*K,C.y=-S*i+g,C.z=I*q,h.push(C.x,C.y,C.z),M.set(K,E,q).normalize(),f.push(M.x,M.y,M.z),d.push(H,1-S),v.push(m++)}x.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){let S=x[v][P],I=x[v+1][P],z=x[v+1][P+1],H=x[v][P+1];(e>0||v!==0)&&(u.push(S,I,H),_+=3),(t>0||v!==r-1)&&(u.push(I,z,H),_+=3)}c.addGroup(p,_,0),p+=_}function w(M){let C=m,_=new Qe,E=new N,P=0,v=M===!0?e:t,S=M===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let I=m;for(let z=0;z<=s;z++){let B=z/s*l+a,K=Math.cos(B),q=Math.sin(B);E.x=v*q,E.y=g*S,E.z=v*K,h.push(E.x,E.y,E.z),f.push(0,S,0),_.x=K*.5+.5,_.y=q*.5*S+.5,d.push(_.x,_.y),m++}for(let z=0;z<s;z++){let H=C+z,B=I+z;M===!0?u.push(B,B+1,H):u.push(B+1,B,H),P+=3}c.addGroup(p,P,M===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _a=class n extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let A=p*f-o;for(let w=0;w<c;w++){let M=w*h-r;m.push(M,-A,0),x.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let w=A+c*p,M=A+c*(p+1),C=A+1+c*(p+1),_=A+1+c*p;d.push(w,M,_),d.push(M,C,_)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ts=class n extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let A=[],w=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let _=C/t;h.x=-e*Math.cos(s+_*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(s+_*r)*Math.sin(o+w*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(_+M,1-w),A.push(c++)}u.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){let w=u[p][A+1],M=u[p][A],C=u[p+1][A],_=u[p+1][A+1];(p!==0||o>0)&&d.push(w,M,_),(p!==i-1||l<Math.PI)&&d.push(M,C,_)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bn=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oc=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Zp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Zm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$s,endingEnd:$s}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case js:r=e,a=2*t-i;break;case ea:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case js:o=e,l=2*i-t;break;case ea:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,A=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+A*o[c+C]+w*o[l+C]+M*o[h+C];return r}},ya=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},cc=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zl(t,this.TimeBufferType),this.values=Zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zl(e.times,Array),values:Zl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case Kl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=nr;var is=class extends wn{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=tr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};va.prototype.ValueTypeName="color";var Ri=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Ri.prototype.ValueTypeName="number";var uc=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ci=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends wn{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=tr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Ii.prototype.ValueTypeName="vector";var or=class{constructor(e="",t=-1,i=[],s=ou){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=hi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(qx(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(wn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Wx(l);l=Zp(l,1,u),c=Zp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,m,x){if(d.length!==0){let g=[],p=[];Zm(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let A=0;A!==f[m].morphTargets.length;++A){let w=f[m];g.push(w.time),p.push(w.morphTarget===x?1:0)}s.push(new Ri(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";i(Ii,d+".position",f,"pos",s),i(Ci,d+".quaternion",f,"rot",s),i(Ii,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Xx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return va;case"quaternion":return Ci;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function qx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xx(n.type);if(n.times===void 0){let t=[],i=[];Zm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var wi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},hc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},au=new hc,Pi=class{constructor(e){this.manager=e!==void 0?e:au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},Oh=class extends Error{constructor(e,t){super(e),this.response=t}},io=class extends Pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Qi[e]!==void 0){Qi[e].push({onLoad:t,onProgress:i,onError:s});return}Qi[e]=[],Qi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Qi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){A();function A(){h.read().then(({done:w,value:M})=>{if(w)p.close();else{x+=M.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let _=0,E=u.length;_<E;_++){let P=u[_];P.onProgress&&P.onProgress(C)}p.enqueue(M),A()}},w=>{p.error(w)})}}});return new Response(g)}else throw new Oh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{wi.add(`file:${e}`,c);let u=Qi[e];delete Qi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Qi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Qi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=new WeakMap,fc=class extends Pi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Wr.get(o);h===void 0&&(h=[],Wr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Zr("img");function l(){u(),t&&t(this);let h=Wr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Wr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),wi.remove(`image:${e}`);let f=Wr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}Wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ma=class extends Pi{constructor(e){super(e)}load(e,t,i,s){let r=new $t,o=new fc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ar=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ba=class extends ar{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ph=new Ve,Kp=new N,Jp=new N,Sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kp),Jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jp),t.updateMatrixWorld(),Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bh=class extends Sa{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wa=class extends ar{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$p=new Ve,$o=new N,Lh=new N,kh=class extends Sa{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$o.setFromMatrixPosition(e.matrixWorld),i.position.copy($o),Lh.copy(i.position),Lh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Lh),i.updateMatrixWorld(),s.makeTranslation(-$o.x,-$o.y,-$o.z),$p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($p,i.coordinateSystem,i.reversedDepth)}},Ta=class extends ar{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rs=class extends oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends Sa{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dh=new WeakMap,Aa=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Dh.has(o)===!0)s&&s(Dh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Dh.set(l,c),wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pc=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){hn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;hn.multiplyQuaternionsFlat(e,o,e,t,e,i),hn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},ff="\\[\\]\\.:\\/",Yx=new RegExp("["+ff+"]","g"),df="[^"+ff+"]",Zx="[^"+ff.replace("\\.","")+"]",Kx=/((?:WC+[\/:])*)/.source.replace("WC",df),Jx=/(WCOD+)?/.source.replace("WCOD",Zx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),Qx=new RegExp("^"+Kx+Jx+$x+jx+"$"),e_=["material","materials","bones","map"],Hh=class{constructor(e,t,i){let s=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(e){let t=Qx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Hh;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mc=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:$s,endingEnd:$s};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Pm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Dm:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ou:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Lm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Im){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=js,s.endingEnd=js):(e?s.endingStart=this.zeroSlopeAtStart?js:$s:s.endingStart=ea,t?s.endingEnd=this.zeroSlopeAtEnd?js:$s:s.endingEnd=ea)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},t_=new Float32Array(1),so=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,m=u[d];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;m=new pc(_t.create(i,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ya(new Float32Array(2),new Float32Array(2),1,t_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?or.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=ou),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new mc(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?or.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var jp=new Ve,Ea=class{constructor(e,t,i=0,s=1/0){this.ray=new Es(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jp),this}intersectObject(e,t=!0,i=[]){return Vh(e,this,i,t),i.sort(Qp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vh(e[s],this,i,t);return i.sort(Qp),i}};function Qp(n,e){return n.distance-e.distance}function Vh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Vh(r[o],e,t,!0)}}function pf(n,e,t,i){let s=n_(i);switch(t){case Qh:return n*e;case Ic:return n*e/s.components*s.byteLength;case Pc:return n*e/s.components*s.byteLength;case tf:return n*e*2/s.components*s.byteLength;case Lc:return n*e*2/s.components*s.byteLength;case ef:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Dc:return n*e*4/s.components*s.byteLength;case Ca:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:case Oc:return Math.max(n,16)*Math.max(e,8)/4;case Nc:case Fc:return Math.max(n,8)*Math.max(e,8)/2;case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Da:case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nf:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case su:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n_(n){switch(n){case xi:case Jh:return{byteLength:1,components:1};case oo:case $h:case ao:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case Is:case Ec:case Jn:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function _g(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function s_(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var r_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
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
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h_=`#ifdef USE_AOMAP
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
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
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
#endif`,p_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,__=`#ifdef USE_IRIDESCENCE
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
#endif`,y_=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R_=`#define PI 3.141592653589793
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
} // validated`,C_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I_=`vec3 transformedNormal = objectNormal;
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
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q_=`#ifdef USE_GRADIENTMAP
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
}`,Y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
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
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,j_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ny=`PhysicalMaterial material;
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
#endif`,iy=`struct PhysicalMaterial {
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
}`,sy=`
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ay=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,py=`#if defined( USE_POINTS_UV )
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
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,Ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gy=`float getShadowMask() {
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
}`,Wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,wv=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Pv=`#define TOON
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
}`,Lv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Uv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:r_,alphahash_pars_fragment:o_,alphamap_fragment:a_,alphamap_pars_fragment:l_,alphatest_fragment:c_,alphatest_pars_fragment:u_,aomap_fragment:h_,aomap_pars_fragment:f_,batching_pars_vertex:d_,batching_vertex:p_,begin_vertex:m_,beginnormal_vertex:g_,bsdfs:x_,iridescence_fragment:__,bumpmap_pars_fragment:y_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:b_,clipping_planes_vertex:S_,color_fragment:w_,color_pars_fragment:T_,color_pars_vertex:A_,color_vertex:E_,common:R_,cube_uv_reflection_fragment:C_,defaultnormal_vertex:I_,displacementmap_pars_vertex:P_,displacementmap_vertex:L_,emissivemap_fragment:D_,emissivemap_pars_fragment:N_,colorspace_fragment:U_,colorspace_pars_fragment:F_,envmap_fragment:O_,envmap_common_pars_fragment:B_,envmap_pars_fragment:k_,envmap_pars_vertex:z_,envmap_physical_pars_fragment:$_,envmap_vertex:H_,fog_vertex:V_,fog_pars_vertex:G_,fog_fragment:W_,fog_pars_fragment:X_,gradientmap_pars_fragment:q_,lightmap_pars_fragment:Y_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:K_,lights_pars_begin:J_,lights_toon_fragment:j_,lights_toon_pars_fragment:Q_,lights_phong_fragment:ey,lights_phong_pars_fragment:ty,lights_physical_fragment:ny,lights_physical_pars_fragment:iy,lights_fragment_begin:sy,lights_fragment_maps:ry,lights_fragment_end:oy,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:uy,map_fragment:hy,map_pars_fragment:fy,map_particle_fragment:dy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:xy,morphcolor_vertex:_y,morphnormal_vertex:yy,morphtarget_pars_vertex:vy,morphtarget_vertex:My,normal_fragment_begin:by,normal_fragment_maps:Sy,normal_pars_fragment:wy,normal_pars_vertex:Ty,normal_vertex:Ay,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:Ry,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Py,opaque_fragment:Ly,packing:Dy,premultiplied_alpha_fragment:Ny,project_vertex:Uy,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Vy,shadowmask_pars_fragment:Gy,skinbase_vertex:Wy,skinning_pars_vertex:Xy,skinning_vertex:qy,skinnormal_vertex:Yy,specularmap_fragment:Zy,specularmap_pars_fragment:Ky,tonemapping_fragment:Jy,tonemapping_pars_fragment:$y,transmission_fragment:jy,transmission_pars_fragment:Qy,uv_pars_fragment:ev,uv_pars_vertex:tv,uv_vertex:nv,worldpos_vertex:iv,background_vert:sv,background_frag:rv,backgroundCube_vert:ov,backgroundCube_frag:av,cube_vert:lv,cube_frag:cv,depth_vert:uv,depth_frag:hv,distanceRGBA_vert:fv,distanceRGBA_frag:dv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:xv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:vv,meshlambert_frag:Mv,meshmatcap_vert:bv,meshmatcap_frag:Sv,meshnormal_vert:wv,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Ev,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:Iv,meshtoon_frag:Pv,points_vert:Lv,points_frag:Dv,shadow_vert:Nv,shadow_frag:Uv,sprite_vert:Fv,sprite_frag:Ov},he={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Di={basic:{uniforms:on([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:on([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:on([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:on([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:on([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:on([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:on([he.points,he.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:on([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:on([he.common,he.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:on([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:on([he.sprite,he.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:on([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:on([he.lights,he.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Di.physical={uniforms:on([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var lu={r:0,b:0,g:0},dr=new di,Bv=new Ve;function kv(n,e,t,i,s,r,o){let a=new Ie(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function x(w){let M=!1,C=m(w);C===null?p(a,l):C&&C.isColor&&(p(C,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,M){let C=m(M);C&&(C.isCubeTexture||C.mapping===Ra)?(u===void 0&&(u=new Pt(new Ei(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:fr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),dr.copy(M.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(dr)),u.material.toneMapped=rt.getTransfer(C.colorSpace)!==mt,(h!==C||f!==C.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Pt(new _a(2,2),new mi({name:"BackgroundMaterial",uniforms:fr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=rt.getTransfer(C.colorSpace)!==mt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=C,f=C.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(lu,hf(n)),i.buffers.color.setClear(lu.r,lu.g,lu.b,M,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:g,dispose:A}}function zv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,I,z,H,B){let K=!1,q=h(H,z,I);r!==q&&(r=q,c(r.object)),K=d(S,H,z,B),K&&m(S,H,z,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(S,I,z,H),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,I,z){let H=z.wireframe===!0,B=i[S.id];B===void 0&&(B={},i[S.id]=B);let K=B[I.id];K===void 0&&(K={},B[I.id]=K);let q=K[H];return q===void 0&&(q=f(l()),K[H]=q),q}function f(S){let I=[],z=[],H=[];for(let B=0;B<t;B++)I[B]=0,z[B]=0,H[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:H,object:S,attributes:{},index:null}}function d(S,I,z,H){let B=r.attributes,K=I.attributes,q=0,ee=z.getAttributes();for(let X in ee)if(ee[X].location>=0){let de=B[X],ye=K[X];if(ye===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function m(S,I,z,H){let B={},K=I.attributes,q=0,ee=z.getAttributes();for(let X in ee)if(ee[X].location>=0){let de=K[X];de===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(de=S.instanceColor));let ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),B[X]=ye,q++}r.attributes=B,r.attributesNum=q,r.index=H}function x(){let S=r.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function g(S){p(S,0)}function p(S,I){let z=r.newAttributes,H=r.enabledAttributes,B=r.attributeDivisors;z[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),B[S]!==I&&(n.vertexAttribDivisor(S,I),B[S]=I)}function A(){let S=r.newAttributes,I=r.enabledAttributes;for(let z=0,H=I.length;z<H;z++)I[z]!==S[z]&&(n.disableVertexAttribArray(z),I[z]=0)}function w(S,I,z,H,B,K,q){q===!0?n.vertexAttribIPointer(S,I,z,B,K):n.vertexAttribPointer(S,I,z,H,B,K)}function M(S,I,z,H){x();let B=H.attributes,K=z.getAttributes(),q=I.defaultAttributeValues;for(let ee in K){let X=K[ee];if(X.location>=0){let ce=B[ee];if(ce===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ce!==void 0){let de=ce.normalized,ye=ce.itemSize,Ge=e.get(ce);if(Ge===void 0)continue;let Ye=Ge.buffer,je=Ge.type,Y=Ge.bytesPerElement,ae=je===n.INT||je===n.UNSIGNED_INT||ce.gpuType===Ec;if(ce.isInterleavedBufferAttribute){let se=ce.data,Se=se.stride,Ae=ce.offset;if(se.isInstancedInterleavedBuffer){for(let Le=0;Le<X.locationSize;Le++)p(X.location+Le,se.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Le=0;Le<X.locationSize;Le++)g(X.location+Le);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let Le=0;Le<X.locationSize;Le++)w(X.location+Le,ye/X.locationSize,je,de,Se*Y,(Ae+ye/X.locationSize*Le)*Y,ae)}else{if(ce.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)p(X.location+se,ce.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let se=0;se<X.locationSize;se++)g(X.location+se);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let se=0;se<X.locationSize;se++)w(X.location+se,ye/X.locationSize,je,de,ye*Y,ye/X.locationSize*se*Y,ae)}}else if(q!==void 0){let de=q[ee];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(X.location,de);break;case 3:n.vertexAttrib3fv(X.location,de);break;case 4:n.vertexAttrib4fv(X.location,de);break;default:n.vertexAttrib1fv(X.location,de)}}}}A()}function C(){P();for(let S in i){let I=i[S];for(let z in I){let H=I[z];for(let B in H)u(H[B].object),delete H[B];delete I[z]}delete i[S]}}function _(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let z in I){let H=I[z];for(let B in H)u(H[B].object),delete H[B];delete I[z]}delete i[S.id]}function E(S){for(let I in i){let z=i[I];if(z[S.id]===void 0)continue;let H=z[S.id];for(let B in H)u(H[B].object),delete H[B];delete z[S.id]}}function P(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function Hv(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==kn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Jn&&!P)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:C,maxSamples:_}}function Gv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Zn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let A=r?0:i,w=A*4,M=p.clippingState||null;l.value=M,M=u(m,f,w,d);for(let C=0;C!==w;++C)M[C]=t[C];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,M=d;w!==x;++w,M+=4)o.copy(h[w]).applyMatrix4(A,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Wv(n){let e=new WeakMap;function t(o,a){return a===wc?o.mapping=cr:a===Tc&&(o.mapping=ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ic(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var fo=4,Km=[.125,.215,.35,.446,.526,.582],gr=20,mf=new rs,Jm=new Ie,gf=null,xf=0,_f=0,yf=!1,mr=(1+Math.sqrt(5))/2,ho=1/mr,$m=[new N(-mr,ho,0),new N(mr,ho,0),new N(-ho,0,mr),new N(ho,0,mr),new N(0,mr,-ho),new N(0,mr,ho),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Xv=new N,hu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Xv}=r;gf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gf,xf,_f),this._renderer.xr.enabled=yf,e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:ao,format:kn,colorSpace:en,depthBuffer:!1},s=jm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qv(r)),this._blurMaterial=Yv(r,e,t)}return s}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,mf)}_sceneToCubeUV(e,t,i,s,r){let l=new Jt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Jm),h.toneMapping=ls,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new pi({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Pt(new Ei,x),p=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,p=!0):(x.color.copy(Jm),p=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let C=this._cubeSize;cu(s,M*C,w>2?C:0,C,C),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===cr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;cu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,mf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$m[(s-r-1)%$m.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Pt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gr-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):gr;g>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gr}`);let p=[],A=0;for(let E=0;E<gr;++E){let P=E/x,v=Math.exp(-P*P/2);p.push(v),E===0?A+=v:E<g&&(A+=2*v)}for(let E=0;E<p.length;E++)p[E]=p[E]/A;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=m,f.mipInt.value=w-i;let M=this._sizeLods[s],C=3*M*(s>w-fo?s-w+fo:0),_=4*(this._cubeSize-M);cu(t,C,_,3*M,2*M),l.setRenderTarget(t),l.render(h,mf)}};function qv(n){let e=[],t=[],i=[],s=n,r=n-fo+1+Km.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-fo?l=Km[o-n+fo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,A=new Float32Array(x*m*d),w=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let _=0;_<d;_++){let E=_%3*2/3-1,P=_>2?0:-1,v=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];A.set(v,x*m*_),w.set(f,g*m*_);let S=[_,_,_,_,_,_];M.set(S,p*m*_)}let C=new dn;C.setAttribute("position",new kt(A,x)),C.setAttribute("uv",new kt(w,g)),C.setAttribute("faceIndex",new kt(M,p)),e.push(C),s>fo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jm(n,e,t){let i=new Ai(n,e,t);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cu(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Yv(n,e,t){let i=new Float32Array(gr),s=new N(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Qm(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function eg(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Cf(){return`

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
	`}function Zv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===wc||l===Tc,u=l===cr||l===ur;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new hu(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new hu(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Kv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jv(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let A=d.array;x=d.version;for(let w=0,M=A.length;w<M;w+=3){let C=A[w+0],_=A[w+1],E=A[w+2];f.push(C,_,_,E,E,C)}}else if(m!==void 0){let A=m.array;x=m.version;for(let w=0,M=A.length/3-1;w<M;w+=3){let C=w+0,_=w+1,E=w+2;f.push(C,_,_,E,E,C)}}else return;let g=new(uf(f)?ra:sa)(f,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function $v(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let A=0;A<m;A++)p+=d[A]*x[A];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function jv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Qv(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let v=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let _=new Float32Array(M*C*4*h),E=new ia(_,M,C,h);E.type=Jn,E.needsUpdate=!0;let P=w*4;for(let S=0;S<h;S++){let I=g[S],z=p[S],H=A[S],B=M*C*4*S;for(let K=0;K<I.count;K++){let q=K*P;d===!0&&(s.fromBufferAttribute(I,K),_[B+q+0]=s.x,_[B+q+1]=s.y,_[B+q+2]=s.z,_[B+q+3]=0),m===!0&&(s.fromBufferAttribute(z,K),_[B+q+4]=s.x,_[B+q+5]=s.y,_[B+q+6]=s.z,_[B+q+7]=0),x===!0&&(s.fromBufferAttribute(H,K),_[B+q+8]=s.x,_[B+q+9]=s.y,_[B+q+10]=s.z,_[B+q+11]=H.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new Qe(M,C)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function eM(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var yg=new $t,tg=new ga(1,1),vg=new ia,Mg=new tc,bg=new aa,ng=[],ig=[],sg=new Float32Array(16),rg=new Float32Array(9),og=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ng[s];if(r===void 0&&(r=new Float32Array(s),ng[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pu(n,e){let t=ig[e];t===void 0&&(t=new Int32Array(e),ig[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function rM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;og.set(i),n.uniformMatrix2fv(this.addr,!1,og),Wt(t,i)}}function oM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;rg.set(i),n.uniformMatrix3fv(this.addr,!1,rg),Wt(t,i)}}function aM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;sg.set(i),n.uniformMatrix4fv(this.addr,!1,sg),Wt(t,i)}}function lM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function fM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function pM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function gM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(tg.compareFunction=of,r=tg):r=yg,t.setTexture2D(e||r,s)}function xM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mg,s)}function _M(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||bg,s)}function yM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vg,s)}function vM(n){switch(n){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return sM;case 35674:return rM;case 35675:return oM;case 35676:return aM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return uM;case 35669:case 35673:return hM;case 5125:return fM;case 36294:return dM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return yM}}function MM(n,e){n.uniform1fv(this.addr,e)}function bM(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function SM(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function wM(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function TM(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AM(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function EM(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function RM(n,e){n.uniform1iv(this.addr,e)}function CM(n,e){n.uniform2iv(this.addr,e)}function IM(n,e){n.uniform3iv(this.addr,e)}function PM(n,e){n.uniform4iv(this.addr,e)}function LM(n,e){n.uniform1uiv(this.addr,e)}function DM(n,e){n.uniform2uiv(this.addr,e)}function NM(n,e){n.uniform3uiv(this.addr,e)}function UM(n,e){n.uniform4uiv(this.addr,e)}function FM(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||yg,r[o])}function OM(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mg,r[o])}function BM(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bg,r[o])}function kM(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vg,r[o])}function zM(n){switch(n){case 5126:return MM;case 35664:return bM;case 35665:return SM;case 35666:return wM;case 35674:return TM;case 35675:return AM;case 35676:return EM;case 5124:case 35670:return RM;case 35667:case 35671:return CM;case 35668:case 35672:return IM;case 35669:case 35673:return PM;case 5125:return LM;case 36294:return DM;case 36295:return NM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return kM}}var Mf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vM(t.type)}},bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zM(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},vf=/(\w+)(\])?(\[|\.)?/g;function ag(n,e){n.seq.push(e),n.map[e.id]=e}function HM(n,e,t){let i=n.name,s=i.length;for(vf.lastIndex=0;;){let r=vf.exec(i),o=vf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ag(t,c===void 0?new Mf(a,n,e):new bf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Sf(a),ag(t,h)),t=h}}}var po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);HM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function lg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var VM=37297,GM=0;function WM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var cg=new We;function XM(n){rt._getMatrix(cg,rt.workingColorSpace,n);let e=`mat3( ${cg.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case ta:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ug(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+WM(n.getShaderSource(e),a)}else return r}function qM(n,e){let t=XM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function YM(n,e){let t;switch(e){case Sm:t="Linear";break;case wm:t="Reinhard";break;case Tm:t="Cineon";break;case Sc:t="ACESFilmic";break;case Em:t="AgX";break;case Rm:t="Neutral";break;case Am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uu=new N;function ZM(){rt.getLuminanceCoefficients(uu);let n=uu.x.toFixed(4),e=uu.y.toFixed(4),t=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function JM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $M(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ua(n){return n!==""}function hg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(n){return n.replace(jM,eb)}var QM=new Map;function eb(n,e){let t=Je[e];if(t===void 0){let i=QM.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wf(t)}var tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(n){return n.replace(tb,nb)}function nb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ib(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function sb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case ur:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rb(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ur&&(e="ENVMAP_MODE_REFRACTION"),e}function ob(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zh:e="ENVMAP_BLENDING_MULTIPLY";break;case Mm:e="ENVMAP_BLENDING_MIX";break;case bm:e="ENVMAP_BLENDING_ADD";break}return e}function ab(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function lb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ib(t),c=sb(t),u=rb(t),h=ob(t),f=ab(t),d=KM(t),m=JM(r),x=s.createProgram(),g,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),p.length>0&&(p+=`
`)):(g=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),p=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?Je.tonemapping_pars_fragment:"",t.toneMapping!==ls?YM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,qM("linearToOutputTexel",t.outputColorSpace),ZM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),o=wf(o),o=hg(o,t),o=fg(o,t),a=wf(a),a=hg(a,t),a=fg(a,t),o=dg(o),a=dg(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=A+g+o,M=A+p+a,C=lg(s,s.VERTEX_SHADER,w),_=lg(s,s.FRAGMENT_SHADER,M);s.attachShader(x,C),s.attachShader(x,_),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(C)||"",B=s.getShaderInfoLog(_)||"",K=z.trim(),q=H.trim(),ee=B.trim(),X=!0,ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,_);else{let de=ug(s,C,"vertex"),ye=ug(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+K+`
`+de+`
`+ye)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||ee==="")&&(ce=!1);ce&&(I.diagnostics={runnable:X,programLog:K,vertexShader:{log:q,prefix:g},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(C),s.deleteShader(_),P=new po(s,x),v=$M(s,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,VM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=_,this}var cb=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Af(e),t.set(e,i)),i}},Af=class{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}};function ub(n,e,t,i,s,r,o){let a=new Jr,l=new Tf,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,S,I,z,H){let B=z.fog,K=H.geometry,q=v.isMeshStandardMaterial?z.environment:null,ee=(v.isMeshStandardMaterial?t:e).get(v.envMap||q),X=ee&&ee.mapping===Ra?ee.image.height:null,ce=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ye=de!==void 0?de.length:0,Ge=0;K.morphAttributes.position!==void 0&&(Ge=1),K.morphAttributes.normal!==void 0&&(Ge=2),K.morphAttributes.color!==void 0&&(Ge=3);let Ye,je,Y,ae;if(ce){let ft=Di[ce];Ye=ft.vertexShader,je=ft.fragmentShader}else Ye=v.vertexShader,je=v.fragmentShader,l.update(v),Y=l.getVertexShaderID(v),ae=l.getFragmentShaderID(v);let se=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ae=H.isInstancedMesh===!0,Le=H.isBatchedMesh===!0,Tt=!!v.map,et=!!v.matcap,L=!!ee,Mt=!!v.aoMap,De=!!v.lightMap,ct=!!v.bumpMap,Re=!!v.normalMap,At=!!v.displacementMap,_e=!!v.emissiveMap,$e=!!v.metalnessMap,Zt=!!v.roughnessMap,Ft=v.anisotropy>0,R=v.clearcoat>0,y=v.dispersion>0,k=v.iridescence>0,J=v.sheen>0,Q=v.transmission>0,Z=Ft&&!!v.anisotropyMap,Ee=R&&!!v.clearcoatMap,le=R&&!!v.clearcoatNormalMap,be=R&&!!v.clearcoatRoughnessMap,we=k&&!!v.iridescenceMap,re=k&&!!v.iridescenceThicknessMap,me=J&&!!v.sheenColorMap,Be=J&&!!v.sheenRoughnessMap,Te=!!v.specularMap,fe=!!v.specularColorMap,Ze=!!v.specularIntensityMap,D=Q&&!!v.transmissionMap,oe=Q&&!!v.thicknessMap,ue=!!v.gradientMap,xe=!!v.alphaMap,te=v.alphaTest>0,$=!!v.alphaHash,Me=!!v.extensions,Xe=ls;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let bt={shaderID:ce,shaderType:v.type,shaderName:v.name,vertexShader:Ye,fragmentShader:je,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Le,batchingColor:Le&&H._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&H.instanceColor!==null,instancingMorph:Ae&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:en,alphaToCoverage:!!v.alphaToCoverage,map:Tt,matcap:et,envMap:L,envMapMode:L&&ee.mapping,envMapCubeUVHeight:X,aoMap:Mt,lightMap:De,bumpMap:ct,normalMap:Re,displacementMap:f&&At,emissiveMap:_e,normalMapObjectSpace:Re&&v.normalMapType===Fm,normalMapTangentSpace:Re&&v.normalMapType===rf,metalnessMap:$e,roughnessMap:Zt,anisotropy:Ft,anisotropyMap:Z,clearcoat:R,clearcoatMap:Ee,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:y,iridescence:k,iridescenceMap:we,iridescenceThicknessMap:re,sheen:J,sheenColorMap:me,sheenRoughnessMap:Be,specularMap:Te,specularColorMap:fe,specularIntensityMap:Ze,transmission:Q,transmissionMap:D,thicknessMap:oe,gradientMap:ue,opaque:v.transparent===!1&&v.blending===Qs&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:te,alphaHash:$,combine:v.combine,mapUv:Tt&&x(v.map.channel),aoMapUv:Mt&&x(v.aoMap.channel),lightMapUv:De&&x(v.lightMap.channel),bumpMapUv:ct&&x(v.bumpMap.channel),normalMapUv:Re&&x(v.normalMap.channel),displacementMapUv:At&&x(v.displacementMap.channel),emissiveMapUv:_e&&x(v.emissiveMap.channel),metalnessMapUv:$e&&x(v.metalnessMap.channel),roughnessMapUv:Zt&&x(v.roughnessMap.channel),anisotropyMapUv:Z&&x(v.anisotropyMap.channel),clearcoatMapUv:Ee&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(v.sheenRoughnessMap.channel),specularMapUv:Te&&x(v.specularMap.channel),specularColorMapUv:fe&&x(v.specularColorMap.channel),specularIntensityMapUv:Ze&&x(v.specularIntensityMap.channel),transmissionMapUv:D&&x(v.transmissionMap.channel),thicknessMapUv:oe&&x(v.thicknessMap.channel),alphaMapUv:xe&&x(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Re||Ft),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(Tt||xe),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ge,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Tt&&v.map.isVideoTexture===!0&&rt.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&rt.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Kn,flipSided:v.side===pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Me&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&v.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(A(S,v),w(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function A(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function w(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let S=m[v.type],I;if(S){let z=Di[S];I=Ym.clone(z.uniforms)}else I=v.uniforms;return I}function C(v,S){let I;for(let z=0,H=u.length;z<H;z++){let B=u[z];if(B.cacheKey===S){I=B,++I.usedTimes;break}}return I===void 0&&(I=new lb(n,S,v,r),u.push(I)),I}function _(v){if(--v.usedTimes===0){let S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),v.destroy()}}function E(v){l.remove(v)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:C,releaseProgram:_,releaseShaderCache:E,programs:u,dispose:P}}function hb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||fb),i.length>1&&i.sort(f||mg),s.length>1&&s.sort(f||mg)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function db(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new gg,n.set(i,[o])):s>=r.length?(o=new gg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ie};break;case"SpotLight":t={position:new N,direction:new N,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function mb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gb=0;function xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _b(n){let e=new pb,t=mb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new Ve,o=new Ve;function a(c){let u=0,h=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,A=0,w=0,M=0,C=0,_=0,E=0;c.sort(xb);for(let v=0,S=c.length;v<S;v++){let I=c[v],z=I.color,H=I.intensity,B=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=z.r*H,h+=z.g*H,f+=z.b*H;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],H);E++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=I.shadow.matrix,A++}i.directional[d]=q,d++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(z).multiplyScalar(H),q.distance=B,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[x]=q;let ee=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,ee.updateMatrices(I),I.castShadow&&_++),i.spotLightMatrix[x]=ee.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=K,M++}x++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(z).multiplyScalar(H),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=q,g++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let ee=I.shadow,X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=I.shadow.matrix,w++}i.point[m]=q,m++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(H),q.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==A||P.numPointShadows!==w||P.numSpotShadows!==M||P.numSpotMaps!==C||P.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+C-_,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=E,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=A,P.numPointShadows=w,P.numSpotShadows=M,P.numSpotMaps=C,P.numLightProbes=E,i.version=gb++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let w=c[p];if(w.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(w.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function xg(n){let e=new _b(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new xg(n),e.set(s,[a])):r>=o.length?(a=new xg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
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
}`;function bb(n,e,t){let i=new eo,s=new Qe,r=new Qe,o=new lt,a=new oc({depthPacking:Um}),l=new ac,c={},u=t.maxTextureSize,h={[fi]:pn,[pn]:fi,[Kn]:Kn},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:vb,fragmentShader:Mb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let p=this.type;this.render=function(_,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(as),z.buffers.depth.getReversed()?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=p!==Li&&this.type===Li,B=p===Li&&this.type!==Li;for(let K=0,q=_.length;K<q;K++){let ee=_[K],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ce=X.getFrameExtents();if(s.multiply(ce),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,X.mapSize.y=r.y)),X.map===null||H===!0||B===!0){let ye=this.type!==Li?{minFilter:Qt,magFilter:Qt}:{};X.map!==null&&X.map.dispose(),X.map=new Ai(s.x,s.y,ye),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let de=X.getViewportCount();for(let ye=0;ye<de;ye++){let Ge=X.getViewport(ye);o.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),z.viewport(o),X.updateMatrices(ee,ye),i=X.getFrustum(),M(E,P,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Li&&A(X,P),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(v,S,I)};function A(_,E){let P=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ai(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(E,null,P,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(E,null,P,d,x,null)}function w(_,E,P,v){let S=null,I=P.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)S=I;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let z=S.uuid,H=E.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let K=B[H];K===void 0&&(K=S.clone(),B[H]=K,E.addEventListener("dispose",C)),S=K}if(S.visible=E.visible,S.wireframe=E.wireframe,v===Li?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=n.properties.get(S);z.light=P}return S}function M(_,E,P,v,S){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Li)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld);let H=e.update(_),B=_.material;if(Array.isArray(B)){let K=H.groups;for(let q=0,ee=K.length;q<ee;q++){let X=K[q],ce=B[X.materialIndex];if(ce&&ce.visible){let de=w(_,ce,v,S);_.onBeforeShadow(n,_,E,P,H,de,X),n.renderBufferDirect(P,null,H,de,_,X),_.onAfterShadow(n,_,E,P,H,de,X)}}}else if(B.visible){let K=w(_,B,v,S);_.onBeforeShadow(n,_,E,P,H,K,null),n.renderBufferDirect(P,null,H,K,_,null),_.onAfterShadow(n,_,E,P,H,K,null)}}let z=_.children;for(let H=0,B=z.length;H<B;H++)M(z[H],E,P,v,S)}function C(_){_.target.removeEventListener("dispose",C);for(let P in c){let v=c[P],S=_.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var Sb={[gc]:xc,[_c]:Mc,[yc]:bc,[er]:vc,[xc]:gc,[Mc]:_c,[bc]:yc,[vc]:er};function wb(n,e){function t(){let D=!1,oe=new lt,ue=null,xe=new lt(0,0,0,0);return{setMask:function(te){ue!==te&&!D&&(n.colorMask(te,te,te,te),ue=te)},setLocked:function(te){D=te},setClear:function(te,$,Me,Xe,bt){bt===!0&&(te*=Xe,$*=Xe,Me*=Xe),oe.set(te,$,Me,Xe),xe.equals(oe)===!1&&(n.clearColor(te,$,Me,Xe),xe.copy(oe))},reset:function(){D=!1,ue=null,xe.set(-1,0,0,0)}}}function i(){let D=!1,oe=!1,ue=null,xe=null,te=null;return{setReversed:function($){if(oe!==$){let Me=e.get("EXT_clip_control");$?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),oe=$;let Xe=te;te=null,this.setClear(Xe)}},getReversed:function(){return oe},setTest:function($){$?se(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function($){ue!==$&&!D&&(n.depthMask($),ue=$)},setFunc:function($){if(oe&&($=Sb[$]),xe!==$){switch($){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=$}},setLocked:function($){D=$},setClear:function($){te!==$&&(oe&&($=1-$),n.clearDepth($),te=$)},reset:function(){D=!1,ue=null,xe=null,te=null,oe=!1}}}function s(){let D=!1,oe=null,ue=null,xe=null,te=null,$=null,Me=null,Xe=null,bt=null;return{setTest:function(ft){D||(ft?se(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(ft){oe!==ft&&!D&&(n.stencilMask(ft),oe=ft)},setFunc:function(ft,Yi,bi){(ue!==ft||xe!==Yi||te!==bi)&&(n.stencilFunc(ft,Yi,bi),ue=ft,xe=Yi,te=bi)},setOp:function(ft,Yi,bi){($!==ft||Me!==Yi||Xe!==bi)&&(n.stencilOp(ft,Yi,bi),$=ft,Me=Yi,Xe=bi)},setLocked:function(ft){D=ft},setClear:function(ft){bt!==ft&&(n.clearStencil(ft),bt=ft)},reset:function(){D=!1,oe=null,ue=null,xe=null,te=null,$=null,Me=null,Xe=null,bt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,A=null,w=null,M=null,C=null,_=null,E=new Ie(0,0,0),P=0,v=!1,S=null,I=null,z=null,H=null,B=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=ee>=2);let ce=null,de={},ye=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),Ye=new lt().fromArray(ye),je=new lt().fromArray(Ge);function Y(D,oe,ue,xe){let te=new Uint8Array(4),$=n.createTexture();n.bindTexture(D,$),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<ue;Me++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(oe+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return $}let ae={};ae[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(er),ct(!1),Re(Gh),se(n.CULL_FACE),Mt(as);function se(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Se(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ae(D,oe){return h[D]!==oe?(n.bindFramebuffer(D,oe),h[D]=oe,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Le(D,oe){let ue=d,xe=!1;if(D){ue=f.get(oe),ue===void 0&&(ue=[],f.set(oe,ue));let te=D.textures;if(ue.length!==te.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Me=te.length;$<Me;$++)ue[$]=n.COLOR_ATTACHMENT0+$;ue.length=te.length,xe=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ue)}function Tt(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let et={[Ts]:n.FUNC_ADD,[sm]:n.FUNC_SUBTRACT,[rm]:n.FUNC_REVERSE_SUBTRACT};et[om]=n.MIN,et[am]=n.MAX;let L={[lm]:n.ZERO,[cm]:n.ONE,[um]:n.SRC_COLOR,[Jl]:n.SRC_ALPHA,[gm]:n.SRC_ALPHA_SATURATE,[pm]:n.DST_COLOR,[fm]:n.DST_ALPHA,[hm]:n.ONE_MINUS_SRC_COLOR,[$l]:n.ONE_MINUS_SRC_ALPHA,[mm]:n.ONE_MINUS_DST_COLOR,[dm]:n.ONE_MINUS_DST_ALPHA,[xm]:n.CONSTANT_COLOR,[_m]:n.ONE_MINUS_CONSTANT_COLOR,[ym]:n.CONSTANT_ALPHA,[vm]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(D,oe,ue,xe,te,$,Me,Xe,bt,ft){if(D===as){x===!0&&(Se(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),D!==im){if(D!==g||ft!==v){if((p!==Ts||M!==Ts)&&(n.blendEquation(n.FUNC_ADD),p=Ts,M=Ts),ft)switch(D){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xh:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,w=null,C=null,_=null,E.set(0,0,0),P=0,g=D,v=ft}return}te=te||oe,$=$||ue,Me=Me||xe,(oe!==p||te!==M)&&(n.blendEquationSeparate(et[oe],et[te]),p=oe,M=te),(ue!==A||xe!==w||$!==C||Me!==_)&&(n.blendFuncSeparate(L[ue],L[xe],L[$],L[Me]),A=ue,w=xe,C=$,_=Me),(Xe.equals(E)===!1||bt!==P)&&(n.blendColor(Xe.r,Xe.g,Xe.b,bt),E.copy(Xe),P=bt),g=D,v=!1}function De(D,oe){D.side===Kn?Se(n.CULL_FACE):se(n.CULL_FACE);let ue=D.side===pn;oe&&(ue=!ue),ct(ue),D.blending===Qs&&D.transparent===!1?Mt(as):Mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;a.setTest(xe),xe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function Re(D){D!==em?(se(n.CULL_FACE),D!==I&&(D===Gh?n.cullFace(n.BACK):D===tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),I=D}function At(D){D!==z&&(q&&n.lineWidth(D),z=D)}function _e(D,oe,ue){D?(se(n.POLYGON_OFFSET_FILL),(H!==oe||B!==ue)&&(n.polygonOffset(oe,ue),H=oe,B=ue)):Se(n.POLYGON_OFFSET_FILL)}function $e(D){D?se(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Zt(D){D===void 0&&(D=n.TEXTURE0+K-1),ce!==D&&(n.activeTexture(D),ce=D)}function Ft(D,oe,ue){ue===void 0&&(ce===null?ue=n.TEXTURE0+K-1:ue=ce);let xe=de[ue];xe===void 0&&(xe={type:void 0,texture:void 0},de[ue]=xe),(xe.type!==D||xe.texture!==oe)&&(ce!==ue&&(n.activeTexture(ue),ce=ue),n.bindTexture(D,oe||ae[D]),xe.type=D,xe.texture=oe)}function R(){let D=de[ce];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){Ye.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ye.copy(D))}function Be(D){je.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),je.copy(D))}function Te(D,oe){let ue=c.get(oe);ue===void 0&&(ue=new WeakMap,c.set(oe,ue));let xe=ue.get(D);xe===void 0&&(xe=n.getUniformBlockIndex(oe,D.name),ue.set(D,xe))}function fe(D,oe){let xe=c.get(oe).get(D);l.get(oe)!==xe&&(n.uniformBlockBinding(oe,xe,D.__bindingPointIndex),l.set(oe,xe))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,de={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,A=null,w=null,M=null,C=null,_=null,E=new Ie(0,0,0),P=0,v=!1,S=null,I=null,z=null,H=null,B=null,Ye.set(0,0,n.canvas.width,n.canvas.height),je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Se,bindFramebuffer:Ae,drawBuffers:Le,useProgram:Tt,setBlending:Mt,setMaterial:De,setFlipSided:ct,setCullFace:Re,setLineWidth:At,setPolygonOffset:_e,setScissorTest:$e,activeTexture:Zt,bindTexture:Ft,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:we,texImage3D:re,updateUBOMapping:Te,uniformBlockBinding:fe,texStorage2D:le,texStorage3D:be,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ee,scissor:me,viewport:Be,reset:Ze}}function Tb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return d?new OffscreenCanvas(R,y):Zr("canvas")}function x(R,y,k){let J=1,Q=Ft(R);if((Q.width>k||Q.height>k)&&(J=k/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*Q.width),Ee=Math.floor(J*Q.height);h===void 0&&(h=m(Z,Ee));let le=y?m(Z,Ee):h;return le.width=Z,le.height=Ee,le.getContext("2d").drawImage(R,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Ee+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,y,k,J,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=y;if(y===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),y===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),y===n.RGBA){let Ee=Q?ta:rt.getTransfer(J);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Ee===mt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(R,y){let k;return R?y===null||y===Is||y===lo?k=n.DEPTH24_STENCIL8:y===Jn?k=n.DEPTH32F_STENCIL8:y===oo&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Is||y===lo?k=n.DEPTH_COMPONENT24:y===Jn?k=n.DEPTH_COMPONENT32F:y===oo&&(k=n.DEPTH_COMPONENT16),k}function C(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qt&&R.minFilter!==fn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function _(R){let y=R.target;y.removeEventListener("dispose",_),P(y),y.isVideoTexture&&u.delete(y)}function E(R){let y=R.target;y.removeEventListener("dispose",E),S(y)}function P(R){let y=i.get(R);if(y.__webglInit===void 0)return;let k=R.source,J=f.get(k);if(J){let Q=J[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&v(R),Object.keys(J).length===0&&f.delete(k)}i.remove(R)}function v(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let k=R.source,J=f.get(k);delete J[y.__cacheKey],o.memory.textures--}function S(R){let y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let Q=0;Q<y.__webglFramebuffer[J].length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[J][Q]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=R.textures;for(let J=0,Q=k.length;J<Q;J++){let Z=i.get(k[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(k[J])}i.remove(R)}let I=0;function z(){I=0}function H(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function B(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function K(R,y){let k=i.get(R);if(R.isVideoTexture&&$e(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(k,R,y);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function q(R,y){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ae(k,R,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function ee(R,y){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ae(k,R,y);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function X(R,y){let k=i.get(R);if(R.version>0&&k.__version!==R.version){se(k,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let ce={[As]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[qr]:n.MIRRORED_REPEAT},de={[Qt]:n.NEAREST,[Ac]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},ye={[Om]:n.NEVER,[Gm]:n.ALWAYS,[Bm]:n.LESS,[of]:n.LEQUAL,[km]:n.EQUAL,[Vm]:n.GEQUAL,[zm]:n.GREATER,[Hm]:n.NOTEQUAL};function Ge(R,y){if(y.type===Jn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===fn||y.magFilter===ro||y.magFilter===hr||y.magFilter===gi||y.minFilter===fn||y.minFilter===ro||y.minFilter===hr||y.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ce[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ce[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ce[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,de[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qt||y.minFilter!==hr&&y.minFilter!==gi||y.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ye(R,y){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",_));let J=y.source,Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));let Z=B(y);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[Z].usedTimes++;let Ee=Q[R.__cacheKey];Ee!==void 0&&(Q[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&v(y)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return k}function je(R,y,k){return Math.floor(Math.floor(R/k)/y)}function Y(R,y,k,J){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,k,J,y.data);else{Z.sort((re,me)=>re.start-me.start);let Ee=0;for(let re=1;re<Z.length;re++){let me=Z[Ee],Be=Z[re],Te=me.start+me.count,fe=je(Be.start,y.width,4),Ze=je(me.start,y.width,4);Be.start<=Te+1&&fe===Ze&&je(Be.start+Be.count-1,y.width,4)===fe?me.count=Math.max(me.count,Be.start+Be.count-me.start):(++Ee,Z[Ee]=Be)}Z.length=Ee+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),be=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let re=0,me=Z.length;re<me;re++){let Be=Z[re],Te=Math.floor(Be.start/4),fe=Math.ceil(Be.count/4),Ze=Te%y.width,D=Math.floor(Te/y.width),oe=fe,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ze,D,oe,ue,k,J,y.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,be),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function ae(R,y,k){let J=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=n.TEXTURE_3D);let Q=Ye(R,y),Z=y.source;t.bindTexture(J,R.__webglTexture,n.TEXTURE0+k);let Ee=i.get(Z);if(Z.version!==Ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);let le=rt.getPrimaries(rt.workingColorSpace),be=y.colorSpace===cs?null:rt.getPrimaries(y.colorSpace),we=y.colorSpace===cs||le===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let re=x(y.image,!1,s.maxTextureSize);re=Zt(y,re);let me=r.convert(y.format,y.colorSpace),Be=r.convert(y.type),Te=w(y.internalFormat,me,Be,y.colorSpace,y.isVideoTexture);Ge(J,y);let fe,Ze=y.mipmaps,D=y.isVideoTexture!==!0,oe=Ee.__version===void 0||Q===!0,ue=Z.dataReady,xe=C(y,re);if(y.isDepthTexture)Te=M(y.format===co,y.type),oe&&(D?t.texStorage2D(n.TEXTURE_2D,1,Te,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Te,re.width,re.height,0,me,Be,null));else if(y.isDataTexture)if(Ze.length>0){D&&oe&&t.texStorage2D(n.TEXTURE_2D,xe,Te,Ze[0].width,Ze[0].height);for(let te=0,$=Ze.length;te<$;te++)fe=Ze[te],D?ue&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,me,Be,fe.data):t.texImage2D(n.TEXTURE_2D,te,Te,fe.width,fe.height,0,me,Be,fe.data);y.generateMipmaps=!1}else D?(oe&&t.texStorage2D(n.TEXTURE_2D,xe,Te,re.width,re.height),ue&&Y(y,re,me,Be)):t.texImage2D(n.TEXTURE_2D,0,Te,re.width,re.height,0,me,Be,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Te,Ze[0].width,Ze[0].height,re.depth);for(let te=0,$=Ze.length;te<$;te++)if(fe=Ze[te],y.format!==kn)if(me!==null)if(D){if(ue)if(y.layerUpdates.size>0){let Me=pf(fe.width,fe.height,y.format,y.type);for(let Xe of y.layerUpdates){let bt=fe.data.subarray(Xe*Me/fe.data.BYTES_PER_ELEMENT,(Xe+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Xe,fe.width,fe.height,1,me,bt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,re.depth,me,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Te,fe.width,fe.height,re.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,re.depth,me,Be,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Te,fe.width,fe.height,re.depth,0,me,Be,fe.data)}else{D&&oe&&t.texStorage2D(n.TEXTURE_2D,xe,Te,Ze[0].width,Ze[0].height);for(let te=0,$=Ze.length;te<$;te++)fe=Ze[te],y.format!==kn?me!==null?D?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Te,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ue&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,me,Be,fe.data):t.texImage2D(n.TEXTURE_2D,te,Te,fe.width,fe.height,0,me,Be,fe.data)}else if(y.isDataArrayTexture)if(D){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Te,re.width,re.height,re.depth),ue)if(y.layerUpdates.size>0){let te=pf(re.width,re.height,y.format,y.type);for(let $ of y.layerUpdates){let Me=re.data.subarray($*te/re.data.BYTES_PER_ELEMENT,($+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,re.width,re.height,1,me,Be,Me)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,me,Be,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,re.width,re.height,re.depth,0,me,Be,re.data);else if(y.isData3DTexture)D?(oe&&t.texStorage3D(n.TEXTURE_3D,xe,Te,re.width,re.height,re.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,me,Be,re.data)):t.texImage3D(n.TEXTURE_3D,0,Te,re.width,re.height,re.depth,0,me,Be,re.data);else if(y.isFramebufferTexture){if(oe)if(D)t.texStorage2D(n.TEXTURE_2D,xe,Te,re.width,re.height);else{let te=re.width,$=re.height;for(let Me=0;Me<xe;Me++)t.texImage2D(n.TEXTURE_2D,Me,Te,te,$,0,me,Be,null),te>>=1,$>>=1}}else if(Ze.length>0){if(D&&oe){let te=Ft(Ze[0]);t.texStorage2D(n.TEXTURE_2D,xe,Te,te.width,te.height)}for(let te=0,$=Ze.length;te<$;te++)fe=Ze[te],D?ue&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me,Be,fe):t.texImage2D(n.TEXTURE_2D,te,Te,me,Be,fe);y.generateMipmaps=!1}else if(D){if(oe){let te=Ft(re);t.texStorage2D(n.TEXTURE_2D,xe,Te,te.width,te.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Be,re)}else t.texImage2D(n.TEXTURE_2D,0,Te,me,Be,re);g(y)&&p(J),Ee.__version=Z.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function se(R,y,k){if(y.image.length!==6)return;let J=Ye(R,y),Q=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let Z=i.get(Q);if(Q.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+k);let Ee=rt.getPrimaries(rt.workingColorSpace),le=y.colorSpace===cs?null:rt.getPrimaries(y.colorSpace),be=y.colorSpace===cs||Ee===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let we=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,me=[];for(let $=0;$<6;$++)!we&&!re?me[$]=x(y.image[$],!0,s.maxCubemapSize):me[$]=re?y.image[$].image:y.image[$],me[$]=Zt(y,me[$]);let Be=me[0],Te=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),Ze=w(y.internalFormat,Te,fe,y.colorSpace),D=y.isVideoTexture!==!0,oe=Z.__version===void 0||J===!0,ue=Q.dataReady,xe=C(y,Be);Ge(n.TEXTURE_CUBE_MAP,y);let te;if(we){D&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ze,Be.width,Be.height);for(let $=0;$<6;$++){te=me[$].mipmaps;for(let Me=0;Me<te.length;Me++){let Xe=te[Me];y.format!==kn?Te!==null?D?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Xe.width,Xe.height,Te,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,Ze,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Xe.width,Xe.height,Te,fe,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,Ze,Xe.width,Xe.height,0,Te,fe,Xe.data)}}}else{if(te=y.mipmaps,D&&oe){te.length>0&&xe++;let $=Ft(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ze,$.width,$.height)}for(let $=0;$<6;$++)if(re){D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,me[$].width,me[$].height,Te,fe,me[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,me[$].width,me[$].height,0,Te,fe,me[$].data);for(let Me=0;Me<te.length;Me++){let bt=te[Me].image[$].image;D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,bt.width,bt.height,Te,fe,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,Ze,bt.width,bt.height,0,Te,fe,bt.data)}}else{D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Te,fe,me[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,Te,fe,me[$]);for(let Me=0;Me<te.length;Me++){let Xe=te[Me];D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,Te,fe,Xe.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,Ze,Te,fe,Xe.image[$])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Se(R,y,k,J,Q,Z){let Ee=r.convert(k.format,k.colorSpace),le=r.convert(k.type),be=w(k.internalFormat,Ee,le,k.colorSpace),we=i.get(y),re=i.get(k);if(re.__renderTarget=y,!we.__hasExternalTextures){let me=Math.max(1,y.width>>Z),Be=Math.max(1,y.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,be,me,Be,y.depth,0,Ee,le,null):t.texImage2D(Q,Z,be,me,Be,0,Ee,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),_e(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Q,re.__webglTexture,0,At(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,Q,re.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(R,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let J=y.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=M(y.stencilBuffer,Q),Ee=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=At(y);_e(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,Z,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,R)}else{let J=y.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],Ee=r.convert(Z.format,Z.colorSpace),le=r.convert(Z.type),be=w(Z.internalFormat,Ee,le,Z.colorSpace),we=At(y);k&&_e(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,be,y.width,y.height):_e(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,be,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,be,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);let Q=J.__webglTexture,Z=At(y);if(y.depthTexture.format===Yr)_e(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(y.depthTexture.format===co)_e(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Tt(R){let y=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=J}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?Le(y.__webglFramebuffer[0],R):Le(y.__webglFramebuffer,R)}else if(k){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=n.createRenderbuffer(),Ae(y.__webglDepthbuffer[J],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ae(y.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(R,y,k){let J=i.get(R);y!==void 0&&Se(J.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Tt(R)}function L(R){let y=R.texture,k=i.get(R),J=i.get(y);R.addEventListener("dispose",E);let Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=y.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[le]=[];for(let be=0;be<y.mipmaps.length;be++)k.__webglFramebuffer[le][be]=n.createFramebuffer()}else k.__webglFramebuffer[le]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)k.__webglFramebuffer[le]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let le=0,be=Q.length;le<be;le++){let we=i.get(Q[le]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&_e(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let be=Q[le];k.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[le]);let we=r.convert(be.format,be.colorSpace),re=r.convert(be.type),me=w(be.internalFormat,we,re,be.colorSpace,R.isXRRenderTarget===!0),Be=At(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,k.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Se(k.__webglFramebuffer[le][be],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else Se(k.__webglFramebuffer[le],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let le=0,be=Q.length;le<be;le++){let we=Q[le],re=i.get(we),me=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,re.__webglTexture),Ge(me,we),Se(k.__webglFramebuffer,R,we,n.COLOR_ATTACHMENT0+le,me,0),g(we)&&p(me)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,J.__webglTexture),Ge(le,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Se(k.__webglFramebuffer[be],R,y,n.COLOR_ATTACHMENT0,le,be);else Se(k.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,le,0);g(y)&&p(le),t.unbindTexture()}R.depthBuffer&&Tt(R)}function Mt(R){let y=R.textures;for(let k=0,J=y.length;k<J;k++){let Q=y[k];if(g(Q)){let Z=A(R),Ee=i.get(Q).__webglTexture;t.bindTexture(Z,Ee),p(Z),t.unbindTexture()}}}let De=[],ct=[];function Re(R){if(R.samples>0){if(_e(R)===!1){let y=R.textures,k=R.width,J=R.height,Q=n.COLOR_BUFFER_BIT,Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(R),le=y.length>1;if(le)for(let we=0;we<y.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let we=0;we<y.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let re=i.get(y[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,Q,n.NEAREST),l===!0&&(De.length=0,ct.length=0,De.push(n.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(De.push(Z),ct.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ct)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let we=0;we<y.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let re=i.get(y[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function At(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function $e(R){let y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function Zt(R,y){let k=R.colorSpace,J=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==en&&k!==cs&&(rt.getTransfer(k)===mt?(J!==kn||Q!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function Ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=et,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=_e}function Ab(n,e){function t(i,s=cs){let r,o=rt.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return n.BYTE;if(i===$h)return n.SHORT;if(i===oo)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===Is)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ao)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===ef)return n.RGB;if(i===kn)return n.RGBA;if(i===Yr)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===Ic)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===tf)return n.RG;if(i===Lc)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Ca||i===Ia||i===Pa||i===La)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Uc||i===Fc||i===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===kc||i===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bc||i===kc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Kc||i===Jc||i===$c||i===jc||i===Qc||i===eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Da||i===tu||i===nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Da)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nf||i===iu||i===su||i===ru)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var fu=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rb=`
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

}`,Ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mi({vertexShader:Eb,fragmentShader:Rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new _a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends Ti{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,x=new Ef,g={},p=t.getContextAttributes(),A=null,w=null,M=[],C=[],_=new Qe,E=null,P=new Jt;P.viewport=new lt;let v=new Jt;v.viewport=new lt;let S=[P,v],I=new dc,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=M[Y];return ae===void 0&&(ae=new $r,M[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=M[Y];return ae===void 0&&(ae=new $r,M[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=M[Y];return ae===void 0&&(ae=new $r,M[Y]=ae),ae.getHandSpace()};function B(Y){let ae=C.indexOf(Y.inputSource);if(ae===-1)return;let se=M[ae];se!==void 0&&(se.update(Y.inputSource,Y.frame,c||o),se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<M.length;Y++){let ae=C[Y];ae!==null&&(C[Y]=null,M[Y].disconnect(ae))}z=null,H=null,x.reset();for(let Y in g)delete g[Y];e.setRenderTarget(A),d=null,f=null,h=null,s=null,w=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",K),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(s,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Se=null,Ae=null;p.depth&&(Ae=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?co:Yr,Se=p.stencil?lo:Is);let Le={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=h.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Ai(f.textureWidth,f.textureHeight,{format:kn,type:xi,depthTexture:new ga(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ai(d.framebufferWidth,d.framebufferHeight,{format:kn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Y){for(let ae=0;ae<Y.removed.length;ae++){let se=Y.removed[ae],Se=C.indexOf(se);Se>=0&&(C[Se]=null,M[Se].disconnect(se))}for(let ae=0;ae<Y.added.length;ae++){let se=Y.added[ae],Se=C.indexOf(se);if(Se===-1){for(let Le=0;Le<M.length;Le++)if(Le>=C.length){C.push(se),Se=Le;break}else if(C[Le]===null){C[Le]=se,Se=Le;break}if(Se===-1)break}let Ae=M[Se];Ae&&Ae.connect(se)}}let ee=new N,X=new N;function ce(Y,ae,se){ee.setFromMatrixPosition(ae.matrixWorld),X.setFromMatrixPosition(se.matrixWorld);let Se=ee.distanceTo(X),Ae=ae.projectionMatrix.elements,Le=se.projectionMatrix.elements,Tt=Ae[14]/(Ae[10]-1),et=Ae[14]/(Ae[10]+1),L=(Ae[9]+1)/Ae[5],Mt=(Ae[9]-1)/Ae[5],De=(Ae[8]-1)/Ae[0],ct=(Le[8]+1)/Le[0],Re=Tt*De,At=Tt*ct,_e=Se/(-De+ct),$e=_e*-De;if(ae.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX($e),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Zt=Tt+_e,Ft=et+_e,R=Re-$e,y=At+(Se-$e),k=L*et/Ft*Zt,J=Mt*et/Ft*Zt;Y.projectionMatrix.makePerspective(R,y,k,J,Zt,Ft),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function de(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ae=Y.near,se=Y.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(se=x.depthFar)),I.near=v.near=P.near=ae,I.far=v.far=P.far=se,(z!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,H=I.far),I.layers.mask=Y.layers.mask|6,P.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;let Se=Y.parent,Ae=I.cameras;de(I,Se);for(let Le=0;Le<Ae.length;Le++)de(Ae[Le],Se);Ae.length===2?ce(I,P,v):I.projectionMatrix.copy(P.projectionMatrix),ye(Y,I,Se)};function ye(Y,ae,se){se===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ir*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let Ge=null;function Ye(Y,ae){if(u=ae.getViewerPose(c||o),m=ae,u!==null){let se=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Se=!1;se.length!==I.cameras.length&&(I.cameras.length=0,Se=!0);for(let et=0;et<se.length;et++){let L=se[et],Mt=null;if(d!==null)Mt=d.getViewport(L);else{let ct=h.getViewSubImage(f,L);Mt=ct.viewport,et===0&&(e.setRenderTargetTextures(w,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(w))}let De=S[et];De===void 0&&(De=new Jt,De.layers.enable(et),De.viewport=new lt,S[et]=De),De.matrix.fromArray(L.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(L.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),et===0&&(I.matrix.copy(De.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Se===!0&&I.cameras.push(De)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let et=h.getDepthInformation(se[0]);et&&et.isValid&&et.texture&&x.init(et,s.renderState)}if(Ae&&Ae.includes("camera-access")&&(e.state.unbindTexture(),h))for(let et=0;et<se.length;et++){let L=se[et].camera;if(L){let Mt=g[L];Mt||(Mt=new fu,g[L]=Mt);let De=h.getCameraImage(L);Mt.sourceTexture=De}}}for(let se=0;se<M.length;se++){let Se=C[se],Ae=M[se];Se!==null&&Ae!==void 0&&Ae.update(Se,ae,c||o)}Ge&&Ge(Y,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let je=new _g;je.setAnimationLoop(Ye),this.setAnimationLoop=function(Y){Ge=Y},this.dispose=function(){}}},pr=new di,Cb=new Ve;function Ib(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,hf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),w=A.envMap,M=A.envMapRotation;w&&(g.envMap.value=w,pr.copy(M),pr.x*=-1,pr.y*=-1,pr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),g.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(pr)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Pb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){let M=w.program;i.uniformBlockBinding(A,M)}function c(A,w){let M=s[A.id];M===void 0&&(m(A),M=u(A),s[A.id]=M,A.addEventListener("dispose",g));let C=w.program;i.updateUBOMapping(A,C);let _=e.render.frame;r[A.id]!==_&&(f(A),r[A.id]=_)}function u(A){let w=h();A.__bindingPointIndex=w;let M=n.createBuffer(),C=A.__size,_=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let w=s[A.id],M=A.uniforms,C=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,E=M.length;_<E;_++){let P=Array.isArray(M[_])?M[_]:[M[_]];for(let v=0,S=P.length;v<S;v++){let I=P[v];if(d(I,_,v,C)===!0){let z=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],B=0;for(let K=0;K<H.length;K++){let q=H[K],ee=x(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,z+B,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,B),B+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,w,M,C){let _=A.value,E=w+"_"+M;if(C[E]===void 0)return typeof _=="number"||typeof _=="boolean"?C[E]=_:C[E]=_.clone(),!0;{let P=C[E];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return C[E]=_,!0}else if(P.equals(_)===!1)return P.copy(_),!0}return!1}function m(A){let w=A.uniforms,M=0,C=16;for(let E=0,P=w.length;E<P;E++){let v=Array.isArray(w[E])?w[E]:[w[E]];for(let S=0,I=v.length;S<I;S++){let z=v[S],H=Array.isArray(z.value)?z.value:[z.value];for(let B=0,K=H.length;B<K;B++){let q=H[B],ee=x(q),X=M%C,ce=X%ee.boundary,de=X+ce;M+=ce,de!==0&&C-de<ee.storage&&(M+=C-de),z.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=ee.storage}}}let _=M%C;return _>0&&(M+=C-_),A.__size=M,A.__cache={},this}function x(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function g(A){let w=A.target;w.removeEventListener("dispose",g);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var du=class{constructor(e={}){let{canvas:t=Wm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,A=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=Ht;let _=0,E=0,P=null,v=-1,S=null,I=new lt,z=new lt,H=null,B=new Ie(0),K=0,q=t.width,ee=t.height,X=1,ce=null,de=null,ye=new lt(0,0,q,ee),Ge=new lt(0,0,q,ee),Ye=!1,je=new eo,Y=!1,ae=!1,se=new Ve,Se=new N,Ae=new lt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function et(){return P===null?X:1}let L=i;function Mt(b,F){return t.getContext(b,F)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",te,!1),L===null){let F="webgl2";if(L=Mt(F,b),L===null)throw Mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let De,ct,Re,At,_e,$e,Zt,Ft,R,y,k,J,Q,Z,Ee,le,be,we,re,me,Be,Te,fe,Ze;function D(){De=new Kv(L),De.init(),Te=new Ab(L,De),ct=new Vv(L,De,e,Te),Re=new wb(L,De),ct.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),At=new jv(L),_e=new hb,$e=new Tb(L,De,Re,_e,ct,Te,At),Zt=new Wv(M),Ft=new Zv(M),R=new s_(L),fe=new zv(L,R),y=new Jv(L,R,At,fe),k=new eM(L,y,R,At),re=new Qv(L,ct,$e),le=new Gv(_e),J=new ub(M,Zt,Ft,De,ct,fe,le),Q=new Ib(M,_e),Z=new db,Ee=new yb(De),we=new kv(M,Zt,Ft,Re,k,d,l),be=new bb(M,k,ct),Ze=new Pb(L,At,ct,Re),me=new Hv(L,De,At),Be=new $v(L,De,At),At.programs=J.programs,M.capabilities=ct,M.extensions=De,M.properties=_e,M.renderLists=Z,M.shadowMap=be,M.state=Re,M.info=At}D();let oe=new Rf(M,L);this.xr=oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=De.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=De.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(q,ee,!1))},this.getSize=function(b){return b.set(q,ee)},this.setSize=function(b,F,G=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,ee=F,t.width=Math.floor(b*X),t.height=Math.floor(F*X),G===!0&&(t.style.width=b+"px",t.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(q*X,ee*X).floor()},this.setDrawingBufferSize=function(b,F,G){q=b,ee=F,X=G,t.width=Math.floor(b*G),t.height=Math.floor(F*G),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,F,G,W){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,F,G,W),Re.viewport(I.copy(ye).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(Ge)},this.setScissor=function(b,F,G,W){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,F,G,W),Re.scissor(z.copy(Ge).multiplyScalar(X).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(b){Re.setScissorTest(Ye=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,G=!0){let W=0;if(b){let O=!1;if(P!==null){let ie=P.texture.format;O=ie===Dc||ie===Lc||ie===Pc}if(O){let ie=P.texture.type,pe=ie===xi||ie===Is||ie===oo||ie===lo||ie===Rc||ie===Cc,ve=we.getClearColor(),ge=we.getClearAlpha(),Fe=ve.r,He=ve.g,Ce=ve.b;pe?(m[0]=Fe,m[1]=He,m[2]=Ce,m[3]=ge,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Fe,x[1]=He,x[2]=Ce,x[3]=ge,L.clearBufferiv(L.COLOR,0,x))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),we.dispose(),Z.dispose(),Ee.dispose(),_e.dispose(),Zt.dispose(),Ft.dispose(),k.dispose(),fe.dispose(),Ze.dispose(),J.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",bi),oe.removeEventListener("sessionend",cp),Ws.stop()};function ue(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let b=At.autoReset,F=be.enabled,G=be.autoUpdate,W=be.needsUpdate,O=be.type;D(),At.autoReset=b,be.enabled=F,be.autoUpdate=G,be.needsUpdate=W,be.type=O}function te(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){let F=b.target;F.removeEventListener("dispose",$),Me(F)}function Me(b){Xe(b),_e.remove(b)}function Xe(b){let F=_e.get(b).programs;F!==void 0&&(F.forEach(function(G){J.releaseProgram(G)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,G,W,O,ie){F===null&&(F=Le);let pe=O.isMesh&&O.matrixWorld.determinant()<0,ve=J0(b,F,G,W,O);Re.setMaterial(W,pe);let ge=G.index,Fe=1;if(W.wireframe===!0){if(ge=y.getWireframeAttribute(G),ge===void 0)return;Fe=2}let He=G.drawRange,Ce=G.attributes.position,st=He.start*Fe,xt=(He.start+He.count)*Fe;ie!==null&&(st=Math.max(st,ie.start*Fe),xt=Math.min(xt,(ie.start+ie.count)*Fe)),ge!==null?(st=Math.max(st,0),xt=Math.min(xt,ge.count)):Ce!=null&&(st=Math.max(st,0),xt=Math.min(xt,Ce.count));let Lt=xt-st;if(Lt<0||Lt===1/0)return;fe.setup(O,W,ve,G,ge);let wt,vt=me;if(ge!==null&&(wt=R.get(ge),vt=Be,vt.setIndex(wt)),O.isMesh)W.wireframe===!0?(Re.setLineWidth(W.wireframeLinewidth*et()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(O.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),Re.setLineWidth(Ne*et()),O.isLineSegments?vt.setMode(L.LINES):O.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else O.isPoints?vt.setMode(L.POINTS):O.isSprite&&vt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))vt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ne=O._multiDrawStarts,Ct=O._multiDrawCounts,at=O._multiDrawCount,Dn=ge?R.get(ge).bytesPerElement:1,Ir=_e.get(W).currentProgram.getUniforms();for(let Nn=0;Nn<at;Nn++)Ir.setValue(L,"_gl_DrawID",Nn),vt.render(Ne[Nn]/Dn,Ct[Nn])}else if(O.isInstancedMesh)vt.renderInstances(st,Lt,O.count);else if(G.isInstancedBufferGeometry){let Ne=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ct=Math.min(G.instanceCount,Ne);vt.renderInstances(st,Lt,Ct)}else vt.render(st,Lt)};function bt(b,F,G){b.transparent===!0&&b.side===Kn&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,Sl(b,F,G),b.side=fi,b.needsUpdate=!0,Sl(b,F,G),b.side=Kn):Sl(b,F,G)}this.compile=function(b,F,G=null){G===null&&(G=b),p=Ee.get(G),p.init(F),w.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==G&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ie=O.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let ve=ie[pe];bt(ve,G,O),W.add(ve)}else bt(ie,G,O),W.add(ie)}),p=w.pop(),W},this.compileAsync=function(b,F,G=null){let W=this.compile(b,F,G);return new Promise(O=>{function ie(){if(W.forEach(function(pe){_e.get(pe).currentProgram.isReady()&&W.delete(pe)}),W.size===0){O(b);return}setTimeout(ie,10)}De.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ft=null;function Yi(b){ft&&ft(b)}function bi(){Ws.stop()}function cp(){Ws.start()}let Ws=new _g;Ws.setAnimationLoop(Yi),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(b){ft=b,oe.setAnimationLoop(b),b===null?Ws.stop():Ws.start()},oe.addEventListener("sessionstart",bi),oe.addEventListener("sessionend",cp),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,P),p=Ee.get(b,w.length),p.init(F),w.push(p),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),je.setFromProjectionMatrix(se,ui,F.reversedDepth),ae=this.localClippingEnabled,Y=le.init(this.clippingPlanes,ae),g=Z.get(b,A.length),g.init(),A.push(g),oe.enabled===!0&&oe.isPresenting===!0){let ie=M.xr.getDepthSensingMesh();ie!==null&&ih(ie,F,-1/0,M.sortObjects)}ih(b,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ce,de),Tt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Tt&&we.addToRenderList(g,b),this.info.render.frame++,Y===!0&&le.beginShadows();let G=p.state.shadowsArray;be.render(G,b,F),Y===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){let ie=F.cameras;if(O.length>0)for(let pe=0,ve=ie.length;pe<ve;pe++){let ge=ie[pe];hp(W,O,b,ge)}Tt&&we.render(b);for(let pe=0,ve=ie.length;pe<ve;pe++){let ge=ie[pe];up(g,b,ge,ge.viewport)}}else O.length>0&&hp(W,O,b,F),Tt&&we.render(b),up(g,b,F);P!==null&&E===0&&($e.updateMultisampleRenderTarget(P),$e.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(M,b,F),fe.resetDefaultState(),v=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],Y===!0&&le.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function ih(b,F,G,W){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||je.intersectsSprite(b)){W&&Ae.setFromMatrixPosition(b.matrixWorld).applyMatrix4(se);let pe=k.update(b),ve=b.material;ve.visible&&g.push(b,pe,ve,G,Ae.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||je.intersectsObject(b))){let pe=k.update(b),ve=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ae.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ae.copy(pe.boundingSphere.center)),Ae.applyMatrix4(b.matrixWorld).applyMatrix4(se)),Array.isArray(ve)){let ge=pe.groups;for(let Fe=0,He=ge.length;Fe<He;Fe++){let Ce=ge[Fe],st=ve[Ce.materialIndex];st&&st.visible&&g.push(b,pe,st,G,Ae.z,Ce)}}else ve.visible&&g.push(b,pe,ve,G,Ae.z,null)}}let ie=b.children;for(let pe=0,ve=ie.length;pe<ve;pe++)ih(ie[pe],F,G,W)}function up(b,F,G,W){let O=b.opaque,ie=b.transmissive,pe=b.transparent;p.setupLightsView(G),Y===!0&&le.setGlobalState(M.clippingPlanes,G),W&&Re.viewport(I.copy(W)),O.length>0&&bl(O,F,G),ie.length>0&&bl(ie,F,G),pe.length>0&&bl(pe,F,G),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function hp(b,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ai(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?ao:xi,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let ie=p.state.transmissionRenderTarget[W.id],pe=W.viewport||I;ie.setSize(pe.z*M.transmissionResolutionScale,pe.w*M.transmissionResolutionScale);let ve=M.getRenderTarget(),ge=M.getActiveCubeFace(),Fe=M.getActiveMipmapLevel();M.setRenderTarget(ie),M.getClearColor(B),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),Tt&&we.render(G);let He=M.toneMapping;M.toneMapping=ls;let Ce=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Y===!0&&le.setGlobalState(M.clippingPlanes,W),bl(b,G,W),$e.updateMultisampleRenderTarget(ie),$e.updateRenderTargetMipmap(ie),De.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let xt=0,Lt=F.length;xt<Lt;xt++){let wt=F[xt],vt=wt.object,Ne=wt.geometry,Ct=wt.material,at=wt.group;if(Ct.side===Kn&&vt.layers.test(W.layers)){let Dn=Ct.side;Ct.side=pn,Ct.needsUpdate=!0,fp(vt,G,W,Ne,Ct,at),Ct.side=Dn,Ct.needsUpdate=!0,st=!0}}st===!0&&($e.updateMultisampleRenderTarget(ie),$e.updateRenderTargetMipmap(ie))}M.setRenderTarget(ve,ge,Fe),M.setClearColor(B,K),Ce!==void 0&&(W.viewport=Ce),M.toneMapping=He}function bl(b,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ie=b.length;O<ie;O++){let pe=b[O],ve=pe.object,ge=pe.geometry,Fe=pe.group,He=pe.material;He.allowOverride===!0&&W!==null&&(He=W),ve.layers.test(G.layers)&&fp(ve,F,G,ge,He,Fe)}}function fp(b,F,G,W,O,ie){b.onBeforeRender(M,F,G,W,O,ie),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(M,F,G,W,b,ie),O.transparent===!0&&O.side===Kn&&O.forceSinglePass===!1?(O.side=pn,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,b,ie),O.side=fi,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,b,ie),O.side=Kn):M.renderBufferDirect(G,F,W,O,b,ie),b.onAfterRender(M,F,G,W,O,ie)}function Sl(b,F,G){F.isScene!==!0&&(F=Le);let W=_e.get(b),O=p.state.lights,ie=p.state.shadowsArray,pe=O.state.version,ve=J.getParameters(b,O.state,ie,F,G),ge=J.getProgramCacheKey(ve),Fe=W.programs;W.environment=b.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(b.isMeshStandardMaterial?Ft:Zt).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",$),Fe=new Map,W.programs=Fe);let He=Fe.get(ge);if(He!==void 0){if(W.currentProgram===He&&W.lightsStateVersion===pe)return pp(b,ve),He}else ve.uniforms=J.getUniforms(b),b.onBeforeCompile(ve,M),He=J.acquireProgram(ve,ge),Fe.set(ge,He),W.uniforms=ve.uniforms;let Ce=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=le.uniform),pp(b,ve),W.needsLights=j0(b),W.lightsStateVersion=pe,W.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=He,W.uniformsList=null,He}function dp(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=po.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function pp(b,F){let G=_e.get(b);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function J0(b,F,G,W,O){F.isScene!==!0&&(F=Le),$e.resetTextureUnits();let ie=F.fog,pe=W.isMeshStandardMaterial?F.environment:null,ve=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:en,ge=(W.isMeshStandardMaterial?Ft:Zt).get(W.envMap||pe),Fe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,He=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!G.morphAttributes.position,st=!!G.morphAttributes.normal,xt=!!G.morphAttributes.color,Lt=ls;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Lt=M.toneMapping);let wt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=wt!==void 0?wt.length:0,Ne=_e.get(W),Ct=p.state.lights;if(Y===!0&&(ae===!0||b!==S)){let cn=b===S&&W.id===v;le.setState(W,b,cn)}let at=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ct.state.version||Ne.outputColorSpace!==ve||O.isBatchedMesh&&Ne.batching===!1||!O.isBatchedMesh&&Ne.batching===!0||O.isBatchedMesh&&Ne.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ne.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ne.instancing===!1||!O.isInstancedMesh&&Ne.instancing===!0||O.isSkinnedMesh&&Ne.skinning===!1||!O.isSkinnedMesh&&Ne.skinning===!0||O.isInstancedMesh&&Ne.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ne.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ne.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ne.instancingMorph===!1&&O.morphTexture!==null||Ne.envMap!==ge||W.fog===!0&&Ne.fog!==ie||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==le.numPlanes||Ne.numIntersection!==le.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==He||Ne.morphTargets!==Ce||Ne.morphNormals!==st||Ne.morphColors!==xt||Ne.toneMapping!==Lt||Ne.morphTargetsCount!==vt)&&(at=!0):(at=!0,Ne.__version=W.version);let Dn=Ne.currentProgram;at===!0&&(Dn=Sl(W,F,O));let Ir=!1,Nn=!1,Go=!1,It=Dn.getUniforms(),Wn=Ne.uniforms;if(Re.useProgram(Dn.program)&&(Ir=!0,Nn=!0,Go=!0),W.id!==v&&(v=W.id,Nn=!0),Ir||S!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(L,"projectionMatrix",b.projectionMatrix),It.setValue(L,"viewMatrix",b.matrixWorldInverse);let yn=It.map.cameraPosition;yn!==void 0&&yn.setValue(L,Se.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&It.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Nn=!0,Go=!0)}if(O.isSkinnedMesh){It.setOptional(L,O,"bindMatrix"),It.setOptional(L,O,"bindMatrixInverse");let cn=O.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),It.setValue(L,"boneTexture",cn.boneTexture,$e))}O.isBatchedMesh&&(It.setOptional(L,O,"batchingTexture"),It.setValue(L,"batchingTexture",O._matricesTexture,$e),It.setOptional(L,O,"batchingIdTexture"),It.setValue(L,"batchingIdTexture",O._indirectTexture,$e),It.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&It.setValue(L,"batchingColorTexture",O._colorsTexture,$e));let Xn=G.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&re.update(O,G,Dn),(Nn||Ne.receiveShadow!==O.receiveShadow)&&(Ne.receiveShadow=O.receiveShadow,It.setValue(L,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Wn.envMap.value=ge,Wn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Wn.envMapIntensity.value=F.environmentIntensity),Nn&&(It.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights&&$0(Wn,Go),ie&&W.fog===!0&&Q.refreshFogUniforms(Wn,ie),Q.refreshMaterialUniforms(Wn,W,X,ee,p.state.transmissionRenderTarget[b.id]),po.upload(L,dp(Ne),Wn,$e)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(po.upload(L,dp(Ne),Wn,$e),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&It.setValue(L,"center",O.center),It.setValue(L,"modelViewMatrix",O.modelViewMatrix),It.setValue(L,"normalMatrix",O.normalMatrix),It.setValue(L,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let cn=W.uniformsGroups;for(let yn=0,sh=cn.length;yn<sh;yn++){let Xs=cn[yn];Ze.update(Xs,Dn),Ze.bind(Xs,Dn)}}return Dn}function $0(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function j0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,F,G){let W=_e.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_e.get(b.texture).__webglTexture=F,_e.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let G=_e.get(b);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let Q0=L.createFramebuffer();this.setRenderTarget=function(b,F=0,G=0){P=b,_=F,E=G;let W=!0,O=null,ie=!1,pe=!1;if(b){let ge=_e.get(b);if(ge.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(ge.__webglFramebuffer===void 0)$e.setupRenderTarget(b);else if(ge.__hasExternalTextures)$e.rebindTextures(b,_e.get(b.texture).__webglTexture,_e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ce=b.depthTexture;if(ge.__boundDepthTexture!==Ce){if(Ce!==null&&_e.has(Ce)&&(b.width!==Ce.image.width||b.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(b)}}let Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(pe=!0);let He=_e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[F])?O=He[F][G]:O=He[F],ie=!0):b.samples>0&&$e.useMultisampledRTT(b)===!1?O=_e.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?O=He[G]:O=He,I.copy(b.viewport),z.copy(b.scissor),H=b.scissorTest}else I.copy(ye).multiplyScalar(X).floor(),z.copy(Ge).multiplyScalar(X).floor(),H=Ye;if(G!==0&&(O=Q0),Re.bindFramebuffer(L.FRAMEBUFFER,O)&&W&&Re.drawBuffers(b,O),Re.viewport(I),Re.scissor(z),Re.setScissorTest(H),ie){let ge=_e.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,G)}else if(pe){let ge=F;for(let Fe=0;Fe<b.textures.length;Fe++){let He=_e.get(b.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,He.__webglTexture,G,ge)}}else if(b!==null&&G!==0){let ge=_e.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(b,F,G,W,O,ie,pe,ve=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge){Re.bindFramebuffer(L.FRAMEBUFFER,ge);try{let Fe=b.textures[ve],He=Fe.format,Ce=Fe.type;if(!ct.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-W&&G>=0&&G<=b.height-O&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(F,G,W,O,Te.convert(He),Te.convert(Ce),ie))}finally{let Fe=P!==null?_e.get(P).__webglFramebuffer:null;Re.bindFramebuffer(L.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,F,G,W,O,ie,pe,ve=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge)if(F>=0&&F<=b.width-W&&G>=0&&G<=b.height-O){Re.bindFramebuffer(L.FRAMEBUFFER,ge);let Fe=b.textures[ve],He=Fe.format,Ce=Fe.type;if(!ct.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(F,G,W,O,Te.convert(He),Te.convert(Ce),0);let xt=P!==null?_e.get(P).__webglFramebuffer:null;Re.bindFramebuffer(L.FRAMEBUFFER,xt);let Lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Xm(L,Lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie),L.deleteBuffer(st),L.deleteSync(Lt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,G=0){let W=Math.pow(2,-G),O=Math.floor(b.image.width*W),ie=Math.floor(b.image.height*W),pe=F!==null?F.x:0,ve=F!==null?F.y:0;$e.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,pe,ve,O,ie),Re.unbindTexture()};let ex=L.createFramebuffer(),tx=L.createFramebuffer();this.copyTextureToTexture=function(b,F,G=null,W=null,O=0,ie=null){ie===null&&(O!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=O,O=0):ie=0);let pe,ve,ge,Fe,He,Ce,st,xt,Lt,wt=b.isCompressedTexture?b.mipmaps[ie]:b.image;if(G!==null)pe=G.max.x-G.min.x,ve=G.max.y-G.min.y,ge=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,He=G.min.y,Ce=G.isBox3?G.min.z:0;else{let Xn=Math.pow(2,-O);pe=Math.floor(wt.width*Xn),ve=Math.floor(wt.height*Xn),b.isDataArrayTexture?ge=wt.depth:b.isData3DTexture?ge=Math.floor(wt.depth*Xn):ge=1,Fe=0,He=0,Ce=0}W!==null?(st=W.x,xt=W.y,Lt=W.z):(st=0,xt=0,Lt=0);let vt=Te.convert(F.format),Ne=Te.convert(F.type),Ct;F.isData3DTexture?($e.setTexture3D(F,0),Ct=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?($e.setTexture2DArray(F,0),Ct=L.TEXTURE_2D_ARRAY):($e.setTexture2D(F,0),Ct=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let at=L.getParameter(L.UNPACK_ROW_LENGTH),Dn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ir=L.getParameter(L.UNPACK_SKIP_PIXELS),Nn=L.getParameter(L.UNPACK_SKIP_ROWS),Go=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,He),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce);let It=b.isDataArrayTexture||b.isData3DTexture,Wn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let Xn=_e.get(b),cn=_e.get(F),yn=_e.get(Xn.__renderTarget),sh=_e.get(cn.__renderTarget);Re.bindFramebuffer(L.READ_FRAMEBUFFER,yn.__webglFramebuffer),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,sh.__webglFramebuffer);for(let Xs=0;Xs<ge;Xs++)It&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(b).__webglTexture,O,Ce+Xs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(F).__webglTexture,ie,Lt+Xs)),L.blitFramebuffer(Fe,He,pe,ve,st,xt,pe,ve,L.DEPTH_BUFFER_BIT,L.NEAREST);Re.bindFramebuffer(L.READ_FRAMEBUFFER,null),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||_e.has(b)){let Xn=_e.get(b),cn=_e.get(F);Re.bindFramebuffer(L.READ_FRAMEBUFFER,ex),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,tx);for(let yn=0;yn<ge;yn++)It?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xn.__webglTexture,O,Ce+yn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xn.__webglTexture,O),Wn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,cn.__webglTexture,ie,Lt+yn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,cn.__webglTexture,ie),O!==0?L.blitFramebuffer(Fe,He,pe,ve,st,xt,pe,ve,L.COLOR_BUFFER_BIT,L.NEAREST):Wn?L.copyTexSubImage3D(Ct,ie,st,xt,Lt+yn,Fe,He,pe,ve):L.copyTexSubImage2D(Ct,ie,st,xt,Fe,He,pe,ve);Re.bindFramebuffer(L.READ_FRAMEBUFFER,null),Re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Wn?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ct,ie,st,xt,Lt,pe,ve,ge,vt,Ne,wt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,ie,st,xt,Lt,pe,ve,ge,vt,wt.data):L.texSubImage3D(Ct,ie,st,xt,Lt,pe,ve,ge,vt,Ne,wt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,st,xt,pe,ve,vt,Ne,wt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,st,xt,wt.width,wt.height,vt,wt.data):L.texSubImage2D(L.TEXTURE_2D,ie,st,xt,pe,ve,vt,Ne,wt);L.pixelStorei(L.UNPACK_ROW_LENGTH,at),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Dn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ir),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Go),ie===0&&F.generateMipmaps&&L.generateMipmap(Ct),Re.unbindTexture()},this.copyTextureToTexture3D=function(b,F,G=null,W=null,O=0){return sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,G,W,O)},this.initRenderTarget=function(b){_e.get(b).__webglFramebuffer===void 0&&$e.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$e.setTextureCube(b,0):b.isData3DTexture?$e.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$e.setTexture2DArray(b,0):$e.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){_=0,E=0,P=null,Re.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function ke(n,e,t,i,s,r,o,a,l=0,c="Detail"){let u=new Pt(new ts(1,10,7),new Bn({color:a,roughness:.64}));return u.name=c,u.position.set(e,t,i),u.scale.set(s,r,o),u.rotation.z=l,n.add(u),u}function go(n,e,t=0,i=0,s=0){let r=new Rs;return r.name=e,r.position.set(t,i,s),n.add(r),r}function Pf(n,e,t){let i=_=>e.flags.includes(_),s="#fff0d4",r=e.coat,o=e.mark,a=n.children.slice(),l=a.find(_=>_.name.startsWith("Head")),c=a.find(_=>_.name.startsWith("Tail")),u=t?1.14:.592,h=u*(e.leg-1)*.66,f=go(n,"Spine"),d=go(f,"Neck",0,l.position.y-.36,l.position.z-.11),m=go(f,"TailBase",0,c.position.y,c.position.z),x=[],g=[],p=[],A=i("black")?r:s;n.traverse(_=>{if(!_.material)return;let E=_.material;E.name===e.base&&E.color.set(r),E.name==="Milk"&&i("black")&&E.color.set(r),E.name==="Points"&&E.color.set(o),(E.name==="Gem"||E.name==="Iris")&&(_.material=E.clone(),_.material.color.set(i("odd")&&_.position.x>0?"#eeac32":e.iris)),/^Eye|^Pupil|^Spark|^Amber/.test(_.name)&&p.push([_,_.scale.y])});for(let _ of l.children.slice())_.name.startsWith("Mask")&&!i("mask")&&_.removeFromParent(),_.name.startsWith("Ear")&&(_.scale.y*=e.ear,_.scale.x*=e.wide,i("fold")&&(_.rotation.z+=Math.sign(_.position.x)*.8,_.position.y-=.18),e.ear<.85&&e.base!=="Golden"&&(_.position.y-=.065),i("round")&&(_.rotation.z*=.35),i("curl")&&(_.rotation.x=-.64));l.scale.x*=e.width,i("heart")&&(l.scale.y*=1.065),(i("cheeks")||i("muzzle"))&&(l.scale.z*=.89);for(let _ of[-1,1]){let E=go(l,_<0?"EarL":"EarR",_*.69,e.base==="Golden"?.47:.52,0);g.push(E);for(let P of l.children.slice())!P.isBone&&P.name.startsWith("Ear")&&Math.sign(P.position.x)===_&&(P.position.sub(E.position),E.add(P));if(i("lynx")&&ke(E,_*.18,.635,0,.087,.28,.076,o,-_*.24),i("curl")&&ke(E,_*.09,.48,-.17,.18,.12,.166,r),i("cheeks")&&ke(l,_*.68,-.235,.409,.32,.21,.18,A),i("tan")&&ke(l,_*.422,.339,.68,.161,.095,.086,e.name==="Dachshund"?"#eb9247":o,_*.1),i("brows")&&ke(l,_*.424,.335,.697,.252,.099,.08,s,_*.24),i("maskdog")&&ke(l,_*.426,.135,.595,.325,.369,.174,o,-_*.3),i("tabby"))for(let P=0;P<2;P++)ke(l,_*(.821+P*.031),.22-P*.145,.473,.159,.036,.052,o,_*.33);if(i("spots"))for(let[P,v,S,I]of[[.69,.37,.43,.133],[.285,.53,.59,.08],[.824,-.164,.45,.073]])ke(l,_*P,v*_*.06+v,S,I,I*.88,.089,o);if(i("wavy"))for(let P=0;P<4;P++)ke(l,_*1.04,.37-.21*P,.23,.23,.183,.144,o);if(i("beard"))for(let P=0;P<3;P++)ke(l,_*(.21+.14*P),-.37+.04*P,.669,.213,.272-.026*P,.166,i("tan")?o:s,_*.4)}if(i("blaze")&&ke(l,0,.21,.699,.139,.483,.16,s),i("muzzle")&&ke(l,0,-.246,.739,.486,.315,.165,o),i("tabby")||i("wrinkle"))for(let _=-1;_<=1;_++)ke(l,.165*_,.537-.025*Math.abs(_),.625,.047,.167,.055,o,-_*.22);if(i("calico")&&(ke(l,.46,.437,.444,.293,.244,.178,"#ea8635"),ke(l,-.47,.32,.505,.251,.204,.168,o)),i("tuft")||i("top"))for(let _=-1;_<=1;_++)ke(l,_*.13,.785,.16,.137,.221,.166,i("top")?s:r,-_*.41);if(i("mane")||i("curls"))for(let _=0;_<16;_++){let E=_*Math.PI/8;i("mane")&&Math.sin(E)>.28&&!i("curls")||ke(l,.946*Math.cos(E),.754*Math.sin(E),.037,.23,.224,.331,Math.sin(E)<-.17?s:r)}if(i("curls"))for(let _=-3;_<=3;_++)ke(l,_*.196,.777-.021*_*_,.31,.161,.17,.216,r);let w=t?1:.77;for(let _ of a){if(_===l){_.position.y+=h,_.position.z+=.23*(e.length-1),_.position.sub(d.position),d.add(_);continue}if(_===c){_.scale.multiplyScalar(e.tail),_.position.z-=w*(e.length-1),_.position.y+=h,_.position.sub(m.position),m.add(_);continue}/^(Paw|Boot|Toe)/.test(_.name)||(_.name.startsWith("Torso")&&(_.scale.z*=e.length,_.position.y+=h),/^(Chest|Bib)/.test(_.name)&&(_.position.y+=h,_.position.z+=w*(e.length-1)*.49),f.add(_))}if(i("bob")&&(c.clear(),ke(c,0,.23,-.42,.24,.24,.27,o)),i("pom")&&ke(c,1.34,.86,-.27,.26,.26,.26,r),i("plume"))for(let _=0;_<5;_++)ke(c,1.21,.35+_*.19,-.42,.24,.29,.211,o);let M=a.find(_=>_.name==="Torso");if(i("saddle")&&ke(M,0,.245,0,.71,.45,.91,"#302632"),i("ridge")&&ke(M,0,.572,0,.108,.094,.591,o),i("spots")||i("calico"))for(let _ of[-1,1])for(let E=0;E<6;E++){let P=-.67+.246*E,v=.19*Math.cos(3*E);ke(M,_*.68*Math.sqrt(1-P*P-v*v*2.4),v,P,.083,.109,.095,i("calico")&&E%2?"#db8230":o)}i("chest")&&ke(f,0,u+h,.54*w,.396*w,.54*w,.287*w,s);for(let _ of a.filter(E=>E.name.startsWith("Boot"))){let E=_.position.z>0,P=_.position.x<0,v=E?1:-1,S=(E?"Fore":"Hind")+(P?"L":"R"),I=_.position.y*1.7*e.leg,z=go(f,S,_.position.x,I,_.position.z+v*(e.length-1)*.65*w),H=go(z,S+"Paw",0,-I*.73,0);for(let B of a.filter(K=>K.parent===n&&/^(Paw|Toe)/.test(K.name)&&K.position.x<0===P&&K.position.z>0===E))B.position.x-=_.position.x,B.position.y-=I*.27,B.position.z-=_.position.z,H.add(B);_.position.set(0,-I*.41,0),_.scale.y*=e.leg,z.add(_),x.push({hip:z,foot:H,phase:E===P?0:Math.PI,front:E,left:P,height:I})}return{mouth:l.children.filter(_=>/^(Smile|Tongue|Muzzle)/.test(_.name)).map(_=>[_,_.scale.y,_.position.y]),root:n,spine:f,neck:d,rump:m,legs:x,ears:g,eyes:p,head:l,tail:c,c:e,adult:t,dy:h}}var us=[["scarf","\u0E1C\u0E49\u0E32\u0E1E\u0E31\u0E19\u0E04\u0E2D",0,"\u0E04\u0E2D","heart"],["bow","\u0E42\u0E1A\u0E40\u0E0A\u0E2D\u0E23\u0E4C\u0E23\u0E35",60,"\u0E1C\u0E21","gift"],["hat","\u0E2B\u0E21\u0E27\u0E01\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C",120,"\u0E2B\u0E21\u0E27\u0E01","hat"],["crown","\u0E21\u0E07\u0E01\u0E38\u0E0E",160,"\u0E2B\u0E21\u0E27\u0E01","coin"],["beret","\u0E40\u0E1A\u0E40\u0E23\u0E15\u0E4C",80,"\u0E2B\u0E21\u0E27\u0E01","hat"],["flower","\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30",35,"\u0E1C\u0E21","heart"],["bell","\u0E01\u0E23\u0E30\u0E14\u0E34\u0E48\u0E07",50,"\u0E04\u0E2D","coin"],["cape","\u0E1C\u0E49\u0E32\u0E04\u0E25\u0E38\u0E21",100,"\u0E0A\u0E38\u0E14","moon"],["vest","\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E17\u0E30\u0E40\u0E25",75,"\u0E0A\u0E38\u0E14","ball"],["wings","\u0E1B\u0E35\u0E01\u0E19\u0E32\u0E07\u0E1F\u0E49\u0E32",150,"\u0E2B\u0E25\u0E31\u0E07","heart"],["bag","\u0E40\u0E1B\u0E49\u0E41\u0E04\u0E23\u0E2D\u0E15",95,"\u0E2B\u0E25\u0E31\u0E07","food"],["mint","\u0E40\u0E1A\u0E32\u0E30\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C",90,"\u0E40\u0E1A\u0E32\u0E30","home"],["rose","\u0E40\u0E1A\u0E32\u0E30\u0E0A\u0E21\u0E1E\u0E39",90,"\u0E40\u0E1A\u0E32\u0E30","home"],["stars","\u0E14\u0E32\u0E27\u0E19\u0E49\u0E2D\u0E22",85,"\u0E2D\u0E2D\u0E23\u0E32","moon"],["love","\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E25\u0E2D\u0E22",85,"\u0E2D\u0E2D\u0E23\u0E32","heart"]];function Lf(n,e){return n.includes(e[0])?n.filter(t=>t!==e[0]):n.filter(t=>us.find(i=>i[0]===t)?.[3]!==e[3]).concat(e[0])}function Df(n,e){let{head:t,root:i,spine:s,adult:r,dy:o,c:a}=n,l=d=>e.includes(d),c=r?1:.77,u=(r?1.27:.735)+o,h=(r?.51:.28)+.2*(a.length-1),f=16758061;if(a.g?.edition!=null){let d=a.g.edition,m=[5757951,16742825,8510296,10520319][d];for(let x=0;x<5+d;x++){let g=x*Math.PI*2/(5+d);ke(t,.53+Math.sin(g)*.135,.55+Math.cos(g)*.135,.62,.068,.125,.069,m,-g)}ke(t,.53,.55,.68,.105,.105,.07,f)}if(l("hat")||l("beret")){let d=l("hat");ke(t,0,.856,0,.53,.24,.49,d?36491:9580663,d?0:.24),ke(t,0,.74,.16,.59,.076,.53,d?16761170:6890581),ke(t,0,1.11,0,.102,.1,.1,d?16758584:16740757)}if(l("crown")){ke(t,0,.87,0,.46,.143,.425,f);for(let d=-1;d<=1;d++)ke(t,.29*d,1.03,.117,.114,d?.21:.298,.11,f,-d*.24),ke(t,.325*d,d?1.234:1.34,.128,.075,.075,.075,16735362);ke(t,0,.897,.41,.092,.102,.065,2673864)}if(l("bow")){for(let d of[-1,1])ke(t,-.57+d*.155,.626,.56,.192,.148,.094,16724321,d*.36);ke(t,-.57,.627,.65,.092,.094,.078,16761162)}if(l("flower")){for(let d=0;d<5;d++){let m=2*d*Math.PI/5;ke(t,-.59+Math.sin(m)*.13,.6+Math.cos(m)*.13,.499,.114,.126,.093,16744618,-m)}ke(t,-.59,.6,.59,.109,.11,.06,f)}if(l("scarf")||l("bell")){let d=l("scarf");ke(s,0,u,h,.8*c,(d?.205:.116)*c,.807*c,d?13833787:3230857),d&&ke(s,.392*c,u-.16*c,h+.648*c,.138*c,.306*c,.117*c,13833787,.52),ke(s,0,u-.105,h+.78*c,d?.099:.162,d?.099:.162,d?.092:.159,f)}if(l("cape")||l("vest")){let d=s.children.find(p=>p.name==="Torso"),{x:m,y:x,z:g}=d.position;if(ke(s,m,x+(l("cape")?.165:0)*c,g,.786*c,.709*c,a.length*(r?1.38:.85),l("cape")?9521338:2536393),l("vest"))for(let p of[-1,1])ke(s,0,x,g+p*.25*c,.798*c,.734*c,.075,16774362)}if(l("wings"))for(let d of[-1,1])for(let m=0;m<3;m++)ke(s,d*(.856-.03*m)*c,u+.34*c-.16*m*c,-.34*c,.625*c,.132*c,.164*c,16774622,d*(.56-.19*m));if(l("bag")){ke(s,0,u+.32*c,-.65*c,.55*c,.59*c,.38*c,16745009);for(let d of[-1,1])ke(s,d*.14*c,u+.9*c,-.65*c,.127*c,.284*c,.123*c,6994502,-d*.6)}if(l("mint")||l("rose")){let d=ke(i,0,-.05,-.22,1.56,.136,1.67,l("mint")?6543552:16745386);d.name="Bed"}}var xo='<g fill="#ee7954"><path d="M12 42Q12 37 23 26Q32 18 41 26Q58 43 48 49Q43 53 32 50Q11 56 12 42"/><ellipse cx="10" cy="25" rx="6" ry="8"/><ellipse cx="24" cy="13" rx="6" ry="9"/><ellipse cx="40" cy="13" rx="6" ry="9"/><ellipse cx="54" cy="25" rx="6" ry="8"/></g>',Lb={paw:xo,landscape:'<rect x="4" y="8" width="56" height="48" rx="10" fill="#8adaff"/><circle cx="43" cy="22" r="7" fill="#ffd85a"/><path fill="#4ab989" d="M5 43L21 22L33 38L41 31L59 46Q59 56 49 56H15Q4 56 5 43Z"/><path fill="#ecfff2" d="M14 32L21 22L28 32L21 30Z"/>',home:'<path fill="#ffca76" d="M10 28V55H54V28"/><path fill="#ff7466" d="M3 27L32 4L61 27L54 34L32 17L10 34Z"/><path fill="#9d5844" d="M23 55V41A9 9 0 0 1 41 41V55Z"/>',gift:'<rect x="8" y="24" width="48" height="34" rx="9" fill="#fff0c2"/><rect x="4" y="18" width="56" height="14" rx="6" fill="#ff8669"/><path fill="#f95053" d="M26 58V19C-8 17 18 -12 32 16C46 -12 72 17 38 19V58Z"/>',book:'<path fill="#f2a568" d="M4 12Q17 7 32 15Q47 7 60 12V55Q46 50 32 57Q17 50 4 55Z"/><path fill="#fff9d6" d="M7 6Q20 2 32 12Q46 2 57 6V48Q44 45 32 52Q18 45 7 48Z"/><path d="M32 12V51M13 19H23M13 28H23M13 37H20"/><g transform="translate(36 19) scale(.3)">'+xo+"</g>",play:'<path fill="#71dfc9" d="M6 27Q9 10 24 15Q32 19 40 15Q55 10 58 27L62 47Q59 62 44 46Q32 41 20 46Q3 63 2 47Z"/><path stroke-width="6" d="M13 30H27M20 23V37"/><circle fill="#ff796c" cx="48" cy="27" r="5"/><circle fill="#ffe486" cx="39" cy="35" r="4"/>',gear:'<path fill="#d99357" d="M24 3H40L42 12L51 11L60 25L54 32L60 39L51 53L42 52L40 61H24L22 52L13 53L4 39L10 32L4 25L13 11L22 12Z"/><circle cx="32" cy="32" r="11" fill="#fff3d6"/>',coin:'<circle cx="32" cy="32" r="28" fill="#ffce47"/><circle cx="32" cy="32" r="21" fill="#ffad28" stroke="#ffe48b"/><g transform="translate(13 14) scale(.6)">'+xo+"</g>",ticket:'<path fill="#fa94a3" d="M4 12H60V25Q47 32 60 39V52H4V39Q17 32 4 25Z"/><path d="M39 15V49" stroke-dasharray="3 7"/><path d="M19 32H30M24 26V38"/>',mail:'<rect fill="#fff3bf" x="3" y="12" width="58" height="41" rx="8"/><path d="M6 17L32 38L58 17"/><circle cx="32" cy="36" r="9" fill="#f45a53"/>',heart:'<path fill="#ff6378" d="M32 57C-24 19 18 -6 32 16C46 -6 88 19 32 57Z"/>',sound:'<path fill="#9d83ce" d="M5 23H17L33 9V55L17 41H5Z"/><path d="M42 22Q52 32 42 42M50 13Q68 32 50 51"/>',mute:'<path fill="#a393b4" d="M5 23H17L33 9V55L17 41H5Z"/><path d="M41 24L58 41M58 24L41 41"/>',close:'<path stroke-width="7" d="M16 16L48 48M48 16L16 48"/>',ball:'<circle cx="32" cy="32" r="28" fill="#86dfca"/><path fill="#fff1bd" d="M5 26Q36 47 46 8L55 16Q44 52 6 42Z"/>',food:'<ellipse cx="32" cy="29" rx="22" ry="16" fill="#d49248"/><path fill="#fa7e61" d="M9 28H55L61 50Q32 60 3 50Z"/><path d="M25 41H39"/>',bath:'<circle cx="24" cy="18" r="12" fill="white"/><circle cx="44" cy="24" r="10" fill="white"/><path fill="#69ceee" d="M3 29H61Q58 56 44 55H20Q6 54 3 29Z"/>',moon:'<path fill="#ffca44" d="M42 5A28 28 0 1 0 58 44Q18 49 42 5Z"/>',hat:'<path fill="#f58183" d="M12 42Q13 2 35 7Q54 8 52 41"/><ellipse cx="32" cy="44" rx="29" ry="10" fill="#ffc477"/>',cam:'<path fill="#94c7eb" d="M5 18H18L23 10H41L46 18H59V54H5Z"/><circle cx="32" cy="35" r="13" fill="#fff1cb"/><circle cx="32" cy="35" r="7" fill="#7f5c87"/>',basket:'<path d="M14 33Q32 -9 50 33"/><path fill="#ffbc67" d="M3 26H61L53 55H11Z"/><path d="M22 34L24 47M42 34L40 47"/>'},$n=n=>n?'<svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="#562c36" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+Lb[n]+"</svg>":"",_o=(n="#ed3242")=>`<svg viewBox="0 0 300 258"><defs><radialGradient id="bun" cx=".44" cy=".23" r=".8"><stop stop-color="#fff"/><stop offset=".68" stop-color="#fff1ce"/><stop offset="1" stop-color="#da8650"/></radialGradient><linearGradient id="red" x2="0" y2="1"><stop stop-color="#ffae80"/><stop offset=".42" stop-color="${n}"/><stop offset="1" stop-color="#8d1637"/></linearGradient></defs>
<g stroke="#a04d27" stroke-width="3"><path fill="url(#bun)" d="M10 143Q9 247 150 246T290 143Z"/><ellipse cx="150" cy="146" rx="141" ry="17" fill="#ffbf3e"/><path fill="url(#bun)" d="M7 141C11 -3 289 -3 293 141Q150 165 7 141Z"/></g><path fill="url(#red)" stroke="#ffcd66" stroke-width="3" d="M150 55Q76 -47 52 43Q40 97 134 71L54 126L88 123L98 145L150 75L202 145L212 123L246 126L166 71Q260 97 248 43Q224 -47 150 55Z"/><path fill="#991832" d="M134 60Q48 22 70 59Q83 73 134 60M166 60Q252 22 230 59Q217 73 166 60"/><circle cx="150" cy="65" r="32" fill="#ffb537" stroke="#fff0a2" stroke-width="5"/><g transform="translate(126 43) scale(.75)" stroke="#9f531f" stroke-width="2">${xo}</g><path stroke="#e39736" stroke-width="4" d="M150 98V174"/><circle cx="150" cy="177" r="15" fill="#ffbd3e" stroke="#a45522" stroke-width="3"/><path d="M140 193L131 222Q150 229 169 222L160 193Z" fill="url(#red)"/><g opacity=".5" transform="translate(53 165) scale(.54)">${xo}</g></svg>`,Sg=`<svg viewBox="0 0 370 228"><path d="M52 162Q-4 160 16 97Q0 34 74 35Q103 2 153 20Q185 -8 217 20Q267 2 296 35Q370 34 354 97Q374 160 318 162L294 194H76Z" fill="#632930" stroke="#ffc35d" stroke-width="6"/><g fill="#fff2c6" stroke="#bf552b" stroke-width="5" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" font-size="74" letter-spacing="-3"><text x="184" y="86">MOCHI</text><text x="162" y="148">PAWS</text></g><g transform="translate(258 98) rotate(12) scale(.8)">${xo}</g><rect x="57" y="157" width="256" height="53" rx="26" stroke="#ffbc4e" stroke-width="4" fill="#fff0c5"/><text x="185" y="192" font-size="26" fill="#5d2637" text-anchor="middle">\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E21\u0E35\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19</text></svg>`;var hs=["room","spring","sea","sunset","sleep","bath","kitchen","park"],xr=["\u0E04\u0E37\u0E19\u0E2B\u0E34\u0E21\u0E30","\u0E2A\u0E27\u0E19\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30","\u0E1A\u0E49\u0E32\u0E19\u0E23\u0E34\u0E21\u0E17\u0E30\u0E40\u0E25","\u0E40\u0E22\u0E47\u0E19\u0E23\u0E34\u0E21\u0E1F\u0E39\u0E08\u0E34","\u0E2B\u0E49\u0E2D\u0E07\u0E19\u0E2D\u0E19","\u0E2B\u0E49\u0E2D\u0E07\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E04\u0E23\u0E31\u0E27\u0E42\u0E21\u0E08\u0E34","\u0E2A\u0E27\u0E19\u0E27\u0E34\u0E48\u0E07\u0E40\u0E25\u0E48\u0E19"];function Nf(n){return n<5?4:n<11?1:n<16?2:n<19?3:n<22?0:4}function wg(n,e,t,i){return e?Number.isInteger(n)&&n>=0&&n<hs.length?n:{food:6,wash:5,sleep:4,ball:7,catch:7,memory:0}[t]??Nf(i):0}var mu=document.querySelector("main"),Ba=document.createElement("div"),Oa=document.createElement("div");Ba.className="world";mu.prepend(Ba);Oa.className="atmos";Ba.after(Oa);var Db=["snowfall","petals","glints","maple","starfall","foam","glints","petals"],Uf=-1,Fa=-1,Rg="",Tg,Ag,Eg=!1,Ff=n=>window.MOCHI?.[hs[n]+".webp"]||hs[n]+".webp";function Cg(){return Ff(Uf<0?0:Uf)}function ka(n=Ag,e=Eg){if(!n)return;Ag=n,Eg=e;let t=wg(n.room,e,Rg,new Date().getHours()),i=document.querySelector("#sceneLabel");if(i&&(i.textContent=xr[t]),t===Fa)return;Fa=t;let s=new Image;s.className="scenery",s.style.height=(t===5?114:t===7?109:100)+"%",s.onload=()=>{if(Fa!==t)return;Uf=t;let r=Ba.lastElementChild;Ba.appendChild(s),!n.quiet&&r&&s.animate([{opacity:0},{opacity:1}],{duration:460}),r&&setTimeout(()=>r.remove(),500),mu.dataset.scene=hs[t],document.body.style.setProperty("--back",'url("'+s.src+'")'),Oa.className="atmos "+Db[t],Oa.replaceChildren();for(let o=0;o<(t===5?18:12);o++){let a=document.createElement("i"),l=t===5?2.6:7;a.style.cssText="left:"+(o*37+9)%98+"%;animation-duration:"+(l+o%4)+"s;animation-delay:-"+o*.741+"s;scale:"+(.5+o%4*.22),Oa.appendChild(a)}},s.onerror=()=>{Fa===t&&(Fa=-1)},s.src=Ff(t)}function jn(n="",e=0){if(clearTimeout(Tg),Rg=n,ka(),mu.querySelector(".prop")?.remove(),["sleep","wash","ball","food"].includes(n)){let t=document.createElement("div");t.className="prop "+n,t.innerHTML=n==="wash"?"<i></i>".repeat(7):n==="sleep"?"Z \u1DBB \u1DBB":$n(n),mu.querySelector("#ui").before(t)}e&&(Tg=setTimeout(()=>jn(),e))}setInterval(()=>ka(),15e3);document.addEventListener("visibilitychange",()=>{document.hidden||ka()});function Ig(n){let e=Number.isInteger(n.room)&&n.room>=0&&n.room<hs.length;return'<div class="landscapes"><button class="autoRoom '+(e?"":"on")+'" data-a="autoRoom" aria-pressed="'+!e+'">\u0E15\u0E32\u0E21\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E30\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21'+(e?"":" \u2713")+"</button><small>\u0E40\u0E27\u0E25\u0E32\u0E1A\u0E19\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C\u0E15\u0E2D\u0E19\u0E19\u0E35\u0E49 \xB7 "+xr[Nf(new Date().getHours())]+'<br>\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27 \u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33 \u0E07\u0E35\u0E1A \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E1A\u0E2D\u0E25 \u0E08\u0E30\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E09\u0E32\u0E01\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27</small><div class="places">'+hs.map((t,i)=>'<button data-a="place'+i+'" aria-pressed="'+(n.room===i)+'" class="place '+(n.room===i?"chosen":"")+'"><img src="'+Ff(i)+'" alt="">'+xr[i]+"</button>").join("")+"</div><small>\u0E41\u0E15\u0E30\u0E23\u0E39\u0E1B\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E47\u0E2D\u0E01\u0E09\u0E32\u0E01\u0E17\u0E35\u0E48\u0E0A\u0E2D\u0E1A\u0E44\u0E27\u0E49\u0E15\u0E25\u0E2D\u0E14\u0E40\u0E27\u0E25\u0E32</small></div>"}var _r=[["\u0E42\u0E04\u0E21\u0E14\u0E32\u0E27\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48","\u0E0A\u0E34\u0E1A\u0E30\u0E14\u0E32\u0E27\u0E2B\u0E34\u0E21\u0E30",0,"\u0E18.\u0E04. \u2013 \u0E01.\u0E1E.","#9be9ff"],["\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30\u0E1A\u0E32\u0E19","\u0E40\u0E1B\u0E2D\u0E23\u0E4C\u0E40\u0E0B\u0E35\u0E22\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30",4,"\u0E21\u0E35.\u0E04. \u2013 \u0E1E.\u0E04.","#ff83ae"],["\u0E2B\u0E32\u0E14\u0E2A\u0E32\u0E22\u0E23\u0E38\u0E49\u0E07","\u0E04\u0E2D\u0E23\u0E4C\u0E01\u0E35\u0E49\u0E21\u0E30\u0E19\u0E32\u0E27",1,"\u0E21\u0E34.\u0E22. \u2013 \u0E2A.\u0E04.","#ffc340"],["\u0E04\u0E37\u0E19\u0E1F\u0E31\u0E01\u0E17\u0E2D\u0E07","\u0E27\u0E34\u0E40\u0E0A\u0E35\u0E22\u0E23\u0E21\u0E32\u0E28\u0E08\u0E31\u0E19\u0E17\u0E23\u0E32",3,"\u0E01.\u0E22. \u2013 \u0E1E.\u0E22.","#bf8bff"]];function za(n){let e=+n.slice(5,7),t=Math.floor(e%12/3);return{i:t,key:+n.slice(0,4)+(e===12?1:0)+"-"+t,event:_r[t]}}function Of(n,e,t){let{key:i}=za(e);n.fest?.key!==i&&(n.fest={key:i,bits:0}),n.fest.bits|=t}function Pg(n,e){let{key:t,i,event:s}=za(e);if(n.fest?.key!==t||n.fest.bits!==7||n.fest.claimed)return!1;n.fest.claimed=!0;let r=Date.now();return n.index=n.pets.length,n.pets.push({petId:crypto.randomUUID(),b:s[2],edition:i,trait:"\u0E02\u0E35\u0E49\u0E40\u0E25\u0E48\u0E19",sex:Math.random()<.5?1:2,name:s[1],xp:0,bond:0,date:r,tick:r,stats:[100,100,100,100],items:[]}),n.phase="naming",!0}var Lg=n=>(n.fest==null||typeof n.fest.key=="string"&&Number.isInteger(n.fest.bits)&&n.fest.bits>=0&&n.fest.bits<=7&&[void 0,!0].includes(n.fest.claimed))&&n.pets.every(e=>e.edition==null||Number.isInteger(e.edition)&&_r[e.edition]?.[2]===e.b),Nb=[["\u0E27\u0E31\u0E19\u0E2A\u0E35\u0E0A\u0E21\u0E1E\u0E39","bow","rose","love","flower","scarf"],["\u0E19\u0E31\u0E01\u0E1C\u0E08\u0E0D\u0E20\u0E31\u0E22","hat","bag","cape","vest","bell"],["\u0E04\u0E37\u0E19\u0E14\u0E32\u0E27\u0E1E\u0E23\u0E32\u0E27","crown","stars","wings","beret","mint"]],gu=n=>Nb[Math.floor(Date.parse(n)/864e5)%3];function Dg(n,e,t){let i=new Set(n.items),s=gu(e);return Math.round(n.stats.reduce((r,o)=>r+o,0)/10)+Math.min(20,i.size*5)+Math.min(20,s.slice(1).filter(r=>i.has(r)).length*10)+(t===Bf(e)?20:5)}var Bf=n=>+n.slice(-2)%3,Ng=n=>Math.max(0,Math.round(10-Math.abs(n%1200-600)/60));function Ug(n,e,t,i){n.cup?.date!==e&&(n.cup={date:e}),Of(n,e,t==="race"?2:4),(!n.cup[t]||n.cup[t].score<i)&&(n.cup[t]={score:i,b:n.pets[n.index].b})}var{sin:tn,cos:kf,PI:Fg}=Math;function yr(n,e,t,i,s,r,o,a,l,c){let{legs:u,neck:h,rump:f,ears:d,spine:m,eyes:x,c:g}=n,p=+g.id.slice(1)*.84+(g.g?.n%101||0)*.04,A=t*.001*(g.g?.pace||1),w=r==="\u0E0B\u0E38\u0E01\u0E0B\u0E19"?1.24:r==="\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32"?.75:1,M=A*w+p,C=l&&!a&&s>3&&!c,_=i,E=s;if(C){let Ye=[r==="\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32"?"yawn":r==="\u0E02\u0E35\u0E49\u0E2D\u0E49\u0E2D\u0E19"?"love":r==="\u0E0A\u0E48\u0E32\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22"?"look":"walk",g.cat?"scratch":"paw","walk",g.cat?"look":"love","yawn","roll"];g.g&&(Ye[4]=g.g.habit),_=Ye[Math.floor(M/5)%Ye.length],E=M%5}let P=i==="sleep"&&s<10;P&&(_="sleep"),c&&!P&&(_="follow",E=0);let v=a?0:Math.max(0,Math.min(1,E*5,(C?3.75-E:2.35-E)*2)),S=_==="ball"||_==="walk"||_==="follow",I=_!=="walk",z=A*w*(I?13:8)+p,H=0,B=E*Fg,K=tn(B*.57),q=_==="walk"?K*.65:_==="ball"?tn(B)*.91:0,ee=c&&!P&&!a?c.x:q*v,X=e.position.x;e.position.x+=(ee-X)*.23;let ce=S&&!P&&!a?Math.min(1,Math.abs(e.position.x-X)*22):0,de=ce*Math.abs(tn(z))*.073;for(let{hip:Ye,foot:je,phase:Y,height:ae,front:se,left:Se}of u){let Ae=z+Y,Le=tn(Ae)*ce*.49;_==="paw"&&se&&Se&&(Le-=v*(.92+.22*tn(B*4))),_==="scratch"&&!se&&!Se&&(Le-=v*(1+.26*tn(B*7))),Ye.rotation.x=Le,je.rotation.x=-Le*.8,Ye.position.y=ae+Math.max(0,kf(Ae))*ce*.092}(_==="look"||_==="pet"||_==="love")&&(H=.225*v*tn(B*1.33));for(let[Ye,je,Y]of n.mouth){let ae=_==="yawn"?v:0;Ye.scale.y=je*(1+(Ye.name.startsWith("Muzzle")?.22:1.3)*ae),Ye.position.y=Y-.069*ae}h.rotation.z=H+(_==="scratch"?-.27*v:0),h.rotation.y=c?c.x*.36:_==="look"?v*.42*tn(B):0,h.rotation.x=_==="food"?v*(.26+.24*tn(B*4)):_==="yawn"?-.29*v:_==="scratch"?v*.14*tn(B*7):P?.24:0,f.rotation.y=a?0:tn(z*(g.cat?.36:.67))*(_==="love"?.32:.085),d.forEach((Ye,je)=>Ye.rotation.z=a?0:(je?1:-1)*(.19*Math.pow(Math.max(0,kf(A*2+p+je)),15)+ce*.108*tn(z))),e.rotation.y=o+(_==="wash"?tn(B*7)*v*.38:0)+(e.position.x-X)*3;let ye=_==="roll"&&!a?Math.min(1,E/2.3)*Fg*2:0,Ge=n.adult?1.35:.93;m.position.set(Ge*tn(ye),Ge*(1-kf(ye)),0),m.rotation.z=ye,e.position.z=_==="love"?v*.33:0,e.position.y=de+(_==="yay"?v*Math.abs(tn(B*2))*.37:0),e.scale.y=P?.72:1+(a?0:tn(A*3)*.012)-(_==="food"?.086*v*Math.abs(tn(B*3)):0),e.scale.x=e.scale.z=1+(_==="love"?v*.066:0);for(let[Ye,je]of x)Ye.scale.y=je*(P||_==="pet"&&v>.35||_==="yawn"&&v>.4||!a&&t%4360<110?.08:1)}function Og(n){let e=n.getContext("2d");if(!e)return null;let t,i,s,r,o=new Float32Array(4*1e4),a=new Ve,l=new Ve,c=new We;return{cpu:!0,setSize(u,h){let f=Math.min(720/u,1);s=n.width=Math.floor(u*f),r=n.height=Math.floor(h*f),t=e.createImageData(s,r),i=new Float32Array(s*r)},render(u,h){if(!s)return;t.data.fill(0),i.fill(2);let f=t.data;u.updateMatrixWorld(),h.updateMatrixWorld(),a.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),u.traverseVisible(d=>{if(!d.isMesh)return;let{position:m,normal:x}=d.geometry.attributes,g=d.geometry.index?.array;if(!x||!g)return;let p=l.multiplyMatrices(a,d.matrixWorld).elements,A=c.getNormalMatrix(d.matrixWorld).elements,w=d.material.color,M=255*Math.sqrt(w.r),C=252*Math.sqrt(w.g),_=245*Math.sqrt(w.b);for(let E=0;E<m.count;E++){let P=m.getX(E),v=m.getY(E),S=m.getZ(E),I=E*4;o[I]=(1+p[0]*P+p[4]*v+p[8]*S+p[12])*s*.5,o[I+1]=(1-p[1]*P-p[5]*v-p[9]*S-p[13])*r*.5,o[I+2]=p[2]*P+p[6]*v+p[10]*S+p[14],P=x.getX(E),v=x.getY(E),S=x.getZ(E);let z=A[0]*P+A[3]*v+A[6]*S,H=A[1]*P+A[4]*v+A[7]*S,B=A[2]*P+A[5]*v+A[8]*S,K=1/Math.sqrt(z*z+H*H+B*B+1e-6);o[I+3]=.76+.33*Math.max(0,(-z*.46+H*.64+B*.62)*K)+.23*Math.max(0,(z*.71+H*.52-B*.55)*K)}for(let E=0;E<g.length;E+=3){let P=g[E]*4,v=g[E+1]*4,S=g[E+2]*4,I=o[P],z=o[P+1],H=o[v],B=o[v+1],K=o[S],q=o[S+1],ee=H-I,X=B-z,ce=K-I,de=q-z,ye=ee*de-X*ce;if(ye>=-.001)continue;let Ge=Math.max(0,Math.ceil(Math.min(I,H,K))),Ye=Math.min(s-1,Math.floor(Math.max(I,H,K))),je=Math.min(r-1,Math.floor(Math.max(z,B,q)));for(let Y=Math.max(0,Math.ceil(Math.min(z,B,q)));Y<=je;Y++)for(let ae=Ge;ae<=Ye;ae++){let se=((ae-I)*de-(Y-z)*ce)/ye,Se=((Y-z)*ee-(ae-I)*X)/ye,Ae=1-se-Se;if(se<0||Se<0||Ae<0)continue;let Le=Y*s+ae,Tt=Ae*o[P+2]+se*o[v+2]+Se*o[S+2];if(Tt>=i[Le])continue;i[Le]=Tt;let et=Ae*o[P+3]+se*o[v+3]+Se*o[S+3],L=Le*4;f[L]=M*et,f[L+1]=C*et,f[L+2]=_*et,f[L+3]=255}}}),e.putImageData(t,0,0)}}}function Bg(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let A=0,w=a.length;A<w;A++){let M=a[A],C=n.attributes[M];l[M]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let _=n.morphAttributes[M];_&&(c[M]||(c[M]=[]),_.forEach((E,P)=>{let v=new E.array.constructor(E.count*E.itemSize);c[M][P]=new E.constructor(v,E.itemSize,E.normalized)}))}let d=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=d*x;for(let A=0;A<r;A++){let w=i?i.getX(A):A,M="";for(let C=0,_=a.length;C<_;C++){let E=a[C],P=n.getAttribute(E),v=P.itemSize;for(let S=0;S<v;S++)M+=`${~~(P[h[S]](w)*x+g)},`}if(M in t)u.push(t[M]);else{for(let C=0,_=a.length;C<_;C++){let E=a[C],P=n.getAttribute(E),v=n.morphAttributes[E],S=P.itemSize,I=l[E],z=c[E];for(let H=0;H<S;H++){let B=h[H],K=f[H];if(I[K](o,P[B](w)),v)for(let q=0,ee=v.length;q<ee;q++)z[q][K](o,v[q][B](w))}}t[M]=o,u.push(o),o++}}let p=n.clone();for(let A in n.attributes){let w=l[A];if(p.setAttribute(A,new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)),A in c)for(let M=0;M<c[A].length;M++){let C=c[A][M];p.morphAttributes[A][M]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(u),p}function zf(n,e){if(e===sf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===uo||e===Na){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===uo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Va=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);o=os.resolveURL(c,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new io(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gg){try{o[nt.KHR_BINARY_GLTF]=new ld(e)}catch(h){s&&s(h);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:o[h]=new Xf;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[h]=new cd(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[h]=new ud;break;case nt.KHR_MESH_QUANTIZATION:o[h]=new hd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Ub(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wf=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ie(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],en);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ta(u),c.distance=h;break;case"spot":c=new wa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Xf=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return pi}extendParams(e,t,i){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Yf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(a,a)}return Promise.all(r)}},Zf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Kf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ht)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},$f=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},jf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],en),Promise.all(r)}},Qf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ed=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Ht)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},sd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},rd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},od=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},ad=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let m of h){let x=new Ve,g=new N,p=new hn,A=new N(1,1,1),w=new fa(m.geometry,m.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&A.fromBufferAttribute(l.SCALE,M),w.setMatrixAt(M,x.compose(g,p,A));for(let M in l)if(M==="_COLOR_0"){let C=l[M];w.instanceColor=new Cs(C.array,C.itemSize,C.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,l[M]);Et.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Gg="glTF",Ha=12,kg={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ha,r=new DataView(e,Ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===kg.JSON){let c=new Uint8Array(e,Ha+o,a);this.content=i.decode(c)}else if(l===kg.BIN){let c=Ha+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=dd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=dd[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=yo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}h(d)},a,c,en,f)})})}},ud=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},hd=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},xu=class extends ns{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,A=1-g,w=p-f+h;for(let M=0;M!==a;M++){let C=o[x+M+a],_=o[x+M+l]*u,E=o[m+M+a],P=o[m+M]*u;r[M]=A*C+w*_+g*E+p*P}return r}},Fb=new hn,fd=class extends xu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Fb.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zg={9728:Qt,9729:fn,9984:Ac,9985:ro,9986:hr,9987:gi},Hg={33071:Si,33648:qr,10497:As},Hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ob={CUBICSPLINE:void 0,LINEAR:nr,STEP:tr},Vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Bn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),n.DefaultMaterial}function vr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function fs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kb(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function zb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hb(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gf(t.attributes):e=n.indices+":"+Gf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Gf(n.targets[i]);return e}function Gf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function pd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Gb=new Ve,md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ma(this.options.manager):this.textureLoader=new Aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new io(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return vr(r,a,s),fs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Hf[s.type],a=yo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new kt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Hf[s.type],c=yo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==h){let p=Math.floor(f/d),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(A);w||(x=new c(a,p*d,s.count*d/u),w=new jr(x,d/u),t.cache.add(A,w)),g=new Qr(w,l,f%d/u,m)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new kt(x,l,m);if(s.sparse!==void 0){let p=Hf.SCALAR,A=yo[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,C=new A(o[1],w,s.sparse.count*p),_=new c(o[2],M,s.sparse.count*l);a!==null&&(g=new kt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,P=C.length;E<P;E++){let v=C[E];if(g.setX(v,_[E*l]),l>=2&&g.setY(v,_[E*l+1]),l>=3&&g.setZ(v,_[E*l+2]),l>=4&&g.setW(v,_[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=zg[f.magFilter]||fn,u.minFilter=zg[f.minFilter]||gi,u.wrapS=Hg[f.wrapS]||As,u.wrapT=Hg[f.wrapT]||As,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new $t(x);g.needsUpdate=!0,f(g)}),t.load(os.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),fs(h,o),h.userData.mimeType=o.mimeType||Vb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new no,bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new to,bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Bn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let h=s[nt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],en),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ht)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kn);let u=r.alphaMode||Vf.OPAQUE;if(u===Vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pi&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==pi&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pi){let h=r.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],en)}return r.emissiveTexture!==void 0&&o!==pi&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),fs(h,r),t.associations.set(h,{materials:e}),r.extensions&&vr(s,h,r),h})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Vg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Hb(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Vg(new dn,c,t),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Bb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let x=u[d],g=o[d],p,A=c[d];if(g.mode===Qn.TRIANGLES||g.mode===Qn.TRIANGLE_STRIP||g.mode===Qn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ca(x,A):new Pt(x,A),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Qn.TRIANGLE_STRIP?p.geometry=zf(p.geometry,Na):g.mode===Qn.TRIANGLE_FAN&&(p.geometry=zf(p.geometry,uo));else if(g.mode===Qn.LINES)p=new da(x,A);else if(g.mode===Qn.LINE_STRIP)p=new rr(x,A);else if(g.mode===Qn.LINE_LOOP)p=new pa(x,A);else if(g.mode===Qn.POINTS)p=new ma(x,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&zb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),fs(p,r),g.extensions&&vr(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&vr(s,h[0],r),h[0];let f=new Dt;r.extensions&&vr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Jt(cf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),fs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ve;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ha(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,A=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",A)),c.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let A=0,w=f.length;A<w;A++){let M=f[A],C=d[A],_=m[A],E=x[A],P=g[A];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let v=i._createAnimationTracks(M,C,_,E,P);if(v)for(let S=0;S<v.length;S++)p.push(v[S])}return new or(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Gb)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Rs:c.length>1?u=new Dt:c.length===1?u=c[0]:u=new Et,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),fs(u,r),r.extensions&&vr(i,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Dt;i.name&&(r.name=s.createUniqueName(i.name)),fs(r,i),i.extensions&&vr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof bn||f instanceof $t)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ps[r.path]===Ps.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ps[r.path]){case Ps.weights:c=Ri;break;case Ps.rotation:c=Ci;break;case Ps.translation:case Ps.scale:c=Ii;break;default:i.itemSize===1?c=Ri:c=Ii;break}let u=s.interpolation!==void 0?Ob[s.interpolation]:nr,h=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+Ps[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=pd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Ci?fd:xu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wb(n,e,t){let i=e.attributes,s=new On;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let u=pd(yo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=pd(yo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Vg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=dd[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return rt.workingColorSpace!==en&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),fs(n,e),Wb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?kb(n,e.targets,t):n})}var Ga=new N;function ei(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ga.copy(e),Ga[i]=0,Ga.normalize();let c=.5*o/(o+a),u=1-Ga.angleTo(n)/l;return Math.sign(Ga[t])===1?u*c:a/(o+a)+c+c*(1-u)}var _u=class n extends Ei{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,u=new N(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new N,g=.5/o;for(let p=0,A=0;p<h.length;p+=3,A+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[A+0]=ei(x,c,"z","y",r,i),d[A+1]=1-ei(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[A+0]=1-ei(x,c,"z","y",r,i),d[A+1]=1-ei(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[A+0]=1-ei(x,c,"x","z",r,e),d[A+1]=ei(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[A+0]=1-ei(x,c,"x","z",r,e),d[A+1]=1-ei(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[A+0]=1-ei(x,c,"x","y",r,e),d[A+1]=1-ei(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[A+0]=ei(x,c,"x","y",r,e),d[A+1]=1-ei(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Wa=["\u0E41\u0E0B\u0E25\u0E21\u0E2D\u0E19","\u0E44\u0E01\u0E48\u0E22\u0E48\u0E32\u0E07","\u0E1F\u0E31\u0E01\u0E17\u0E2D\u0E07","\u0E17\u0E39\u0E19\u0E48\u0E32","\u0E21\u0E31\u0E19\u0E2B\u0E27\u0E32\u0E19","\u0E44\u0E02\u0E48\u0E15\u0E38\u0E4B\u0E19"],Xg=["\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E2D\u0E49\u0E2D\u0E19\u0E43\u0E2B\u0E49\u0E25\u0E39\u0E1A","\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E07\u0E35\u0E1A\u0E2B\u0E25\u0E31\u0E1A","\u0E40\u0E25\u0E48\u0E19\u0E1A\u0E2D\u0E25"],qg=["\u0E15\u0E34\u0E14\u0E04\u0E19","\u0E0A\u0E2D\u0E1A\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E23\u0E31\u0E01\u0E2A\u0E07\u0E1A","\u0E08\u0E2D\u0E21\u0E40\u0E14\u0E49\u0E07","\u0E02\u0E35\u0E49\u0E2D\u0E32\u0E22","\u0E0A\u0E2D\u0E1A\u0E42\u0E0A\u0E27\u0E4C"],yu=["\u0E19\u0E49\u0E33\u0E1C\u0E36\u0E49\u0E07","\u0E21\u0E23\u0E01\u0E15","\u0E17\u0E30\u0E40\u0E25","\u0E2D\u0E40\u0E21\u0E17\u0E34\u0E2A\u0E15\u0E4C","\u0E42\u0E01\u0E42\u0E01\u0E49","\u0E1F\u0E49\u0E32\u0E43\u0E2A","\u0E41\u0E2A\u0E07\u0E14\u0E32\u0E27"],Yg=["#c47a27","#27937b","#3762ab","#935dc0","#6b3826","#43b3d6","#e04598"],vu=["\u0E14\u0E31\u0E49\u0E07\u0E40\u0E14\u0E34\u0E21","\u0E04\u0E32\u0E23\u0E32\u0E40\u0E21\u0E25","\u0E21\u0E38\u0E01\u0E0A\u0E21\u0E1E\u0E39","\u0E0A\u0E32\u0E40\u0E22\u0E47\u0E19","\u0E2B\u0E21\u0E2D\u0E01\u0E21\u0E48\u0E27\u0E07","\u0E04\u0E23\u0E35\u0E21","\u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32"],Zg=["","#cb7939","#f7afaf","#f4ad55","#9992ba","#ffe7c0","#6af6ef"];function Wg(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function ds(n){if(n>=5e9){let l=Math.floor((n-5e9)/65536);return{...ds(n%65536),n,edition:l,eye:[2,3,1,0][l],fur:[4,2,3,5][l]}}if(n>=2**32){let c=function(x){let g=l%x;return l=Math.floor(l/x),g},l=n-4294967296,u=c(7),h=c(7),f=c(3),d=c(6),m=c(5);return{...ds(n>>>0),n,fur:u,eye:h,size:f,second:d,hobby:m,scale:[.91,1,1.065][f],pace:[1,.99,.84,1.19,.91,1.12][d],habit:["love","look","yawn","ball","scratch","paw"][d]}}let e=n;function t(l){return e=Math.imul(1664525,e)+1013904223>>>0,Math.floor(e/4294967296*l)}let i=t(6),s=(i+1+t(5))%6,r=t(6),o=t(3),a=t(5);return{n,second:r,size:o,tone:a,food:i,avoid:s,eye:t(6),fur:t(6),ear:t(3),tail:t(3),hobby:t(5),scale:[.91,1,1.065][o],pitch:[.91,.955,1,1.045,1.09][a],pace:[1,.99,.84,1.19,.91,1.12][r],habit:["love","look","yawn","ball","scratch","paw"][r]}}var Xt=n=>ds(n.edition!=null?5e9+65536*n.edition+Wg(n.petId)%65536:n.origin?.code??Wg(n.petId));function Kg(n,e,t){let i=Xt(n);return(i.hobby===e?3:0)+(e===0&&i.food===t?5:0)}var Mu=["\u0E42\u0E0B\u0E1F\u0E32","\u0E40\u0E15\u0E35\u0E22\u0E07","\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49","\u0E42\u0E04\u0E21\u0E44\u0E1F","\u0E0A\u0E31\u0E49\u0E19\u0E2B\u0E19\u0E31\u0E07\u0E2A\u0E37\u0E2D","\u0E0A\u0E32\u0E21\u0E02\u0E49\u0E32\u0E27","\u0E42\u0E15\u0E4A\u0E30\u0E0A\u0E32","\u0E01\u0E25\u0E2D\u0E07\u0E19\u0E31\u0E48\u0E07","\u0E17\u0E35\u0E27\u0E35","\u0E41\u0E08\u0E01\u0E31\u0E19","\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E21\u0E27","\u0E25\u0E39\u0E01\u0E1A\u0E2D\u0E25","\u0E42\u0E15\u0E4A\u0E30\u0E17\u0E33\u0E07\u0E32\u0E19","\u0E15\u0E39\u0E49\u0E1B\u0E25\u0E32","\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E07\u0E40\u0E1E\u0E0A\u0E23","\u0E2B\u0E35\u0E1A\u0E02\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19"],Xa=["\u0E1E\u0E35\u0E0A","\u0E21\u0E34\u0E49\u0E19\u0E15\u0E4C","\u0E25\u0E32\u0E40\u0E27\u0E19\u0E40\u0E14\u0E2D\u0E23\u0E4C","\u0E23\u0E32\u0E15\u0E23\u0E35"],gd=["\u0E40\u0E14\u0E34\u0E21","\u0E2A\u0E49\u0E21","\u0E21\u0E34\u0E19\u0E15\u0E4C","\u0E21\u0E48\u0E27\u0E07","\u0E1F\u0E49\u0E32"],vo=()=>({theme:0,slots:[2,10,4,0,1,18,-1,-1,-1,9,-1,16,-1,-1,-1,-1]}),mn=n=>n<0?-1:n%25,qa=n=>Math.floor(n/25)%4,Mo=n=>Math.floor(n/100),xd=(n,e=0,t=0)=>n+e*25+t*100;function Ya(n){if(!n||!Number.isInteger(n.theme)||!Xa[n.theme]||!Array.isArray(n.slots)||n.slots.length!==Mu.length||!n.slots.every(t=>Number.isInteger(t)&&t>=-1&&t<500))return!1;let e=n.slots.map(mn).filter(t=>t>=0);return!e.includes(12)&&new Set(e).size===e.length}function Jg(n,e,t){return!Number.isInteger(e)||!Mu[e]||!Number.isInteger(t)||t<0||t>=25||t===12||n.slots.some((i,s)=>s!==e&&mn(i)===t)?!1:(n.slots[e]=t+Math.max(0,Math.floor(n.slots[e]/25))*25,!0)}function _d(n,e,t){let i=new Set(n.slots.filter((o,a)=>![0,1,7].includes(a)).map(mn)),s=[[e]],r=new Set([e]);for(let o of s){let a=o.at(-1);if(a===t)return o.slice(1);for(let l of[a-1,a+1,a-5,a+5])l<0||l>=25||r.has(l)||i.has(l)||Math.abs(a%5-l%5)>1||(r.add(l),s.push([...o,l]))}return null}var ps=n=>[n%5-2,Math.floor(n/5)-2],Xb=[["#ffdbb7","#db8860","#f9bf86","#ff8265","#8acedd","#ffd976"],["#b6e2d4","#689b87","#e6cb9f","#48b6ab","#8cdaf8","#ffd978"],["#dfd0f0","#9876ab","#e2b6b4","#af86db","#ffb8a8","#f7cc7b"],["#536289","#394567","#937077","#5488a8","#243260","#ffbd61"]],Ut="#985436",ut="#fff0cb",Ls="#519977",Mr="#402f46",gn="#ffbe47",qb=Bg(new _u(1,1,1,1,.13)),Yb=new Ei,Zb=new ts(1,14,9),Za=new xa(.85,.68,1,16),yd=new Map;function Ds(n,e,t,i,s,r,o,a,l){yd.has(l)||yd.set(l,new Bn({color:l,roughness:.82}));let c=new Pt(e,yd.get(l));return c.position.set(t,i,s),c.scale.set(r,o,a),n.add(c),c}var St=(n,...e)=>Ds(n,qb,...e),Nt=(n,...e)=>Ds(n,Yb,...e);function it(n,e,t,i,s,r,o,a){return Ds(n,Zb,e,t,i,s/2,r/2,o/2,a)}function Kb(n,e,t){if(Ds(n,Za,0,.22,0,.39,.4,.39,e),it(n,0,.42,0,.61,.06,.61,Ut),t){Nt(n,0,.7,0,.08,.66,.08,Ut);for(let i=0;i<6;i++)it(n,.18*Math.sin(i*2),.9+i*.09,.16*Math.cos(i*2),.48,.47,.48,[Ls,"#91c865","#438870"][i%3])}else{it(n,0,.71,0,.32,.77,.32,Ls);for(let i of[-1,1])it(n,i*.19,.64+i*.07,0,.2,.42,.2,"#82b867").rotation.z=-i*.65;it(n,.02,1.1,0,.22,.14,.22,"#ff7793")}}function Jb(n,e,t){let i=(...o)=>St(n,...o),s=(...o)=>it(n,...o);function r(o){for(let a of[-.32,.32])for(let l of[-.26,.26])i(a,o/2,l,.09,o,.09,Ut)}if(e===0||e===1){if(r(.18),i(0,.21,0,.96,.2,.86,t),i(0,.35,0,.82,.14,.73,ut),i(0,.48,-.38,.94,e?.46:.7,.16,t),!e)for(let o of[-.4,.4])i(o,.42,.01,.16,.36,.78,t);i(-.12,.5,-.21,.46,.19,.24,"#ffd68b").rotation.z=.1,e&&i(0,.445,.21,.87,.1,.39,t)}else if(e===2||e===14)Kb(n,t,e===2);else if(e===3)s(0,.07,0,.48,.12,.48,Ut),i(0,.73,0,.064,1.42,.064,Ut),Ds(n,Za,0,1.4,0,.45,.45,.45,t).rotation.z=Math.PI,s(0,1.19,0,.53,.15,.53,"#ffef91"),s(0,1.68,0,.12,.14,.12,gn);else if(e===4){i(0,.72,-.2,.87,1.4,.05,Ut);for(let o of[-.42,.42])i(o,.72,0,.08,1.43,.5,Ut);for(let o of[.09,.53,.96,1.4])i(0,o,0,.95,.08,.51,Ut);for(let o=0;o<3;o++)for(let a=0;a<5;a++){let l=.2+(o+a)%3*.06;i(-.3+.15*a,.14+o*.43+l/2,0,.12,l,.31,[ut,t,gn,Ls,"#938add"][(a+o)%5])}}else if(e===5){Ds(n,Za,0,.15,0,.44,.26,.44,t),s(0,.28,0,.67,.07,.67,ut);for(let o=0;o<9;o++)s(.2*Math.cos(2*o),.34,.18*Math.sin(2*o),.13,.11,.13,Ut)}else if(e===6||e===12)r(.57),i(0,.58,0,.95,.12,.79,t),e===6?(Ds(n,Za,.19,.75,0,.14,.2,.14,ut),s(-.16,.69,0,.37,.07,.37,ut),s(-.16,.75,0,.22,.09,.22,Ut)):(i(0,.84,-.14,.6,.43,.06,Mr),i(0,.84,-.1,.54,.35,.04,"#76d6cf"),i(0,.67,.13,.59,.05,.23,ut));else if(e===7)s(0,.21,0,.92,.41,.92,t),s(0,.36,0,.77,.11,.77,"#ffe0bb");else if(e===8||e===13)if(i(0,.27,0,.92,.46,.55,Ut),i(0,.28,.28,.76,.32,.05,t),s(0,.3,.32,.09,.09,.06,gn),i(0,.85,0,.91,.68,e===8?.2:.51,Mr),i(0,.86,e===8?.1:.26,.8,.53,.03,e===8?"#604f84":"#47b4c5"),e===8){s(0,.8,.15,.26,.19,.06,t);for(let o=-1;o<=1;o++)s(.14*o,.92+.06*(1-Math.abs(o)),.15,.09,.11,.06,t)}else for(let o of[-1,1])s(o*.16,.85+.1*o,.3,.25,.13,.05,o>0?gn:t),s(o*.32,.85+.1*o,.3,.08,.14,.04,ut);else if(e===9){s(0,.3,0,.54,.6,.54,t);for(let o=-1;o<=1;o++){i(o*.1,.71,0,.025,.55,.025,Ls).rotation.z=-o*.42;for(let a=0;a<5;a++)s(o*.22+.1*Math.cos(a*1.257),.95-.1*Math.abs(o)+.1*Math.sin(a*1.257),0,.15,.15,.1,o?ut:"#ff7f99");s(o*.22,.95-.1*Math.abs(o),.045,.13,.13,.13,gn)}}else if(e===10){i(0,.4,0,.87,.78,.81,t),s(0,.37,.4,.52,.57,.07,Mr);for(let o of[-1,1])i(o*.22,.9,0,.65,.12,.89,Ut).rotation.z=-o*.56}else if(e===11)s(0,.29,0,.58,.58,.58,t),s(0,.29,0,.59,.2,.59,ut).rotation.z=.32;else{i(0,.28,0,.9,.53,.74,t),i(0,.56,0,.95,.11,.8,Ut),i(0,.47,.4,.19,.2,.06,gn);for(let o of[-1,1])s(o*.19,.71,0,.3,.29,.3,o>0?Ls:ut)}}function $g(n,e,t,i=0){let s=new Dt,[r,o,a,l,c,u]=Xb[n.theme];St(s,0,-.18,0,5.36,.32,5.36,o);for(let f=0;f<25;f++){let[d,m]=ps(f);Nt(s,d,0,m,.998,.05,.998,t?f===12?"#ffc177":e>=0&&mn(n.slots[e])===f?"#6edada":ut:a),Nt(s,d,.027,m,.975,.008,.975,t&&e>=0&&mn(n.slots[e])===f?"#70dfcb":f%2?a:new Ie(a).multiplyScalar(.87).getHex())}Nt(s,0,1.45,-2.6,5.27,3,.18,r),Nt(s,0,2.96,-2.59,5.4,.14,.27,o);for(let f of[-1,1])St(s,f*2.56,1.47,-2.49,.16,3,.22,o),Nt(s,f*2.57,.3,0,.12,.6,5.1,r),Nt(s,f*2.57,.61,0,.18,.08,5.15,o);Nt(s,0,.17,-2.45,5.12,.27,.11,o),St(s,0,1.85,-2.45,2.48,1.69,.14,ut),Nt(s,0,1.87,-2.36,2.23,1.44,.06,c),it(s,.61,2.18,-2.31,.49,.49,.055,u);for(let f=0;f<3;f++)it(s,-.67+f*.22,2.11,-2.31,.48,f===1?.36:.22,.06,ut);for(let f of[-1,1])it(s,.46*f,1.39,-2.3,1.2,.43,.05,f>0?"#87bf94":Ls),St(s,f*1.15,1.87,-2.23,.35,1.74,.18,l).rotation.z=-f*.07,Nt(s,f*1.86,1.95,-2.46,.66,.79,.12,o),Nt(s,f*1.86,1.95,-2.39,.56,.68,.06,ut),it(s,f*1.86,1.95,-2.34,.38,.38,.05,l);if(Nt(s,0,1.87,-2.23,.07,1.48,.06,ut),Nt(s,0,1.83,-2.23,2.2,.065,.06,ut),St(s,0,1.08,-2.27,2.66,.1,.38,Ut),!t&&(it(s,0,.036,.32,2.96,.038,2.44,l),it(s,0,.05,.32,2.8,.035,2.28,ut),it(s,0,.061,.32,2.62,.024,2.11,[l,"#fa86ac","#516cc4","#80bc51"][i]),i))for(let f=0;f<12;f++)it(s,1.13*Math.cos(f*Math.PI/6),.075,.32+.85*Math.sin(f*Math.PI/6),.15,.022,.15,i===2?gn:ut);let h=[];return n.slots.forEach((f,d)=>{if(f<0)return;let m=new Dt,[x,g]=ps(mn(f));s.add(m),h.push(m),m.userData.index=d,m.position.set(x,.075,g),m.rotation.y=qa(f)*Math.PI/2,it(m,0,.001,0,.94,.018,.84,"#bb8266"),Jb(m,d,[d===3?u:d%3?l:Ls,"#ff8654","#72ccb2","#b280d9","#6295d2"][Mo(f)]),t&&e===d&&it(m,0,.017,0,1,.036,1,"#55f0d2")}),{room:s,props:h}}function jg(n){let e=new Dt,t=[],i=[],s=n.night?"#38626b":n.rain?"#70b2a0":"#8ed991",r=n.night?"#a48c98":"#ffd497";St(e,0,-.33,0,13.35,.54,13.35,s);for(let l=-6;l<=6;l++){for(let c of[-1,1])a(e,l,6.65*c,.6+Math.abs(l%3)*.19),l%2===0&&a(e,c*6.68,l,.84);if(Math.abs(l)>2)for(let[c,u]of[[l,0],[0,l]])St(e,c,-.018,u,.98,.096,.98,r)}for(let l of[-1,1]){for(let c=0;c<4;c++)St(e,l*(1+c*.85),-.028,4.98,.88,.088,3.12,"#64bbdf");for(let c=0;c<6;c++)it(e,l*(1.05+c*.29),.026,4+c%3*.88,.43,.028,.065,ut);for(let c=0;c<3;c++)Nt(e,l*.48,.16,4+c,.085,.49,.085,Ut);St(e,l*5,-.03,0,2.8,.1,1.8,l<0?"#ffc5c7":"#f9d780")}for(let l=0;l<10;l++)St(e,0,.036,3.62+l*.29,1,.09,.275,Ut);for(let l=-6;l<=-4;l++){Nt(e,l,.5,-1,.16,1.2,.16,Ut);for(let c=0;c<5;c++)it(e,l+.32*Math.sin(c*2),1.2+.16*(c%3),-1+.32*Math.cos(c*2),.86,.86,.83,c%2?"#ffa4bb":"#ffd4d6");for(let c=0;c<6;c++)it(e,l+.37*Math.sin(c*18),.04,.36*Math.cos(c*8),.12,.018,.08,ut)}for(let l=0;l<=16;l++){let c=Math.PI*l/16;it(e,5+Math.cos(c)*1.09,.18+1.85*Math.sin(c),-.56,.44,.46,.43,["#ed6d8f","#ffb556","#fff49e","#7bdeaa","#83beff","#b68afa"][Math.floor(l/3)])}for(let l=0;l<5;l++)St(e,-5,-.027,-5,2.15-l*.28,.094,2.15-l*.28,l%2?gn:"#9278be").rotation.y=l*.32;for(let l=0;l<6;l++)it(e,-5+.48*Math.sin(l*1.047),.3,-5.76+.17*Math.cos(l*1.047),.26,.57+l*.15,.26,l%2?"#89f9ea":"#daa2ff");let o=new Dt;o.position.set(1,.05,1),e.add(o),t.push(o),o.userData.index=5,it(o,0,.31,0,.62,.6,.5,"#ed9060"),it(o,0,.7,0,.8,.65,.61,ut);for(let l of[-1,1])it(o,l*.22,1,0,.18,.48,.2,ut).rotation.z=-l*.24,it(o,l*.14,.71,.288,.065,.09,.045,Mr),it(o,l*.24,.64,.236,.1,.045,.06,"#ffa69c");it(o,0,.64,.31,.08,.06,.05,Mr),St(o,0,1.57,0,.088,.32,.1,gn),it(o,0,1.32,0,.1,.1,.1,gn),St(e,0,-.25,0,5.55,.48,5.55,n.night?"#434071":"#ad7755"),St(e,0,-.05,0,5.58,.19,5.58,s);for(let l=0;l<25;l++){let[c,u]=ps(l);n.slots.includes(l)||St(e,c,.042,u,.985,.045,.985,(c+u)%2?r:n.night?"#a08386":"#ffe1ad")}function a(l,c,u,h){Nt(l,c,.42*h,u,.14*h,.83*h,.14*h,Ut);for(let f=0;f<3;f++)it(l,c,(.73+.24*f)*h,u,(.87-f*.14)*h,.65*h,(.84-f*.15)*h,[Ls,"#69b982","#9adb81"][f])}for(let l=0;l<9;l++){let c=new Dt,[u,h]=ps(n.slots[l]);if(c.position.set(u,.07,h),e.add(c),c.userData.index=l<5?l:l===5?1:l===6?4:0,t.push(c),[1,2,4].includes(l)){let f=l===1?"#538cca":l===2?"#ef7174":"#996dc8";St(c,0,.57,0,1.44,1.14,1.08,ut);for(let d=0;d<4;d++)St(c,0,1.14+d*.12,0,1.68-d*.31,.18,1.32,f);St(c,0,.36,.56,.39,.72,.08,Ut);for(let d of[-1,1])St(c,d*.48,.55,.56,.32,.42,.09,n.night?gn:"#70cbd2"),Nt(c,d*.48,.55,.62,.035,.42,.04,ut);for(let d=-3;d<=3;d++)St(c,d*.216,.96,.68,.22,.17,.44,d%2?f:ut).rotation.x=.27;l===2?(Ds(c,Za,0,1.77,0,.42,.31,.42,ut),it(c,.21,1.77,0,.23,.24,.11,ut),it(c,0,1.93,0,.33,.025,.33,Ut)):l===1?(St(c,0,1.74,0,.48,.42,.46,gn),Nt(c,0,1.74,0,.12,.45,.47,ut)):St(c,.47,1.56,-.18,.24,.62,.25,Ut)}else if(l===3){for(let f of[-1,1])Nt(c,f*.38,.63,0,.09,1.26,.09,Ut);St(c,0,1.25,0,.98,.12,.15,"#f46468");for(let f of[-1,1])Nt(c,f*.21,.82,0,.035,.86,.035,ut);St(c,0,.39,0,.62,.12,.41,gn)}else l===5||l===6?(Nt(c,0,.6,0,.075,1.2,.075,Mr),it(c,0,1.25,0,.34,.42,.34,gn),St(c,0,1.47,0,.39,.1,.39,Mr)):a(c,0,0,l===0?1:.7)}for(let l of[-1,1]){a(e,1.02*l,-2.18,.75);for(let c=0;c<6;c++)it(e,l*(1.68+c*.13),.13,2.35+.06*Math.sin(c*4),.16,.16,.16,c%2?ut:gn)}it(e,0,.069,0,1.18,.028,1.18,"#eb9863"),it(e,0,.078,0,1,.028,1,ut);for(let l=0;l<4;l++)it(e,(l-1.5)*.16,.095,-.16+.07*Math.abs(l-1.5),.135,.025,.17,"#db8665");if(it(e,0,.095,.12,.42,.025,.29,"#db8665"),n.rain)for(let l=0;l<60;l++)i.push(Nt(e,Math.sin(l*73)*6,l%4,Math.cos(l*17)*6,.014,.18,.014,"#beeaff"));return{room:e,props:t,drops:i}}var Ka=(n,e)=>[n.petId,e.petId].sort().join("/"),vd=n=>n>=10?"\u0E04\u0E39\u0E48\u0E0B\u0E35\u0E49":n>=5?"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2A\u0E19\u0E34\u0E17":n>=2?"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E25\u0E48\u0E19":"\u0E40\u0E23\u0E34\u0E48\u0E21\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01";function Qg(n){if(n.family==null)return!0;let{ids:e,links:t}=n.family;if(!Array.isArray(n.pets)||!Array.isArray(e)||e.length>2||new Set(e).size!==e.length||!t||typeof t!="object"||Array.isArray(t))return!1;let i=new Set(n.pets.map(s=>s.petId));return e.every(s=>i.has(s))&&Object.entries(t).every(([s,r])=>{let[o,a,...l]=s.split("/");return!l.length&&o<a&&i.has(o)&&i.has(a)&&Number.isSafeInteger(r)&&r>0})}function e0(n){let e=[11,13,16,18,7,17,...Array.from({length:25},(t,i)=>i)].filter(t=>t!==12&&!n.slots.some(i=>i>=0&&i%25===t));return[...new Set(e)].slice(0,2)}var Md=[[-5,0],[5,0],[0,5]],Ja=["\u0E2A\u0E27\u0E19\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30","\u0E0B\u0E38\u0E49\u0E21\u0E2A\u0E32\u0E22\u0E23\u0E38\u0E49\u0E07","\u0E17\u0E48\u0E32\u0E40\u0E23\u0E37\u0E2D"],Su=["","\u{1F44B}","\u2764\uFE0F","\u2B50"];function wu(n,e){return Math.hypot(n+5,e+5)<1.1?3:Md.findIndex(([t,i])=>Math.hypot(n-t,e-i)<1.05)}var $b=new Set(["-2,-1","-2,-2","0,-2","2,-1","2,-2","-1,-1","1,-1","-2,2","2,2","-5,-1","-4,-1","-6,-1","4,-1","6,-1","1,1","-5,-6","0,-3","2,-3","-2,-3"]);function bu(n,e){return Math.abs(n)<=6&&Math.abs(e)<=6&&!$b.has(Math.round(n)+","+Math.round(e))&&!(e>3.5&&Math.abs(n)>.5&&Math.abs(n)<2.5)}function jb(n,e,t,i){if(t=Math.round(t),i=Math.round(i),!bu(t,i))return[];let s=[[Math.round(n),Math.round(e),[]]],r=new Set;for(let[o,a,l]of s){if(o===t&&a===i)return l.length?l:[[t,i]];for(let[c,u]of[[o+1,a],[o-1,a],[o,a+1],[o,a-1]]){let h=c+","+u;!bu(c,u)||r.has(h)||(r.add(h),s.push([c,u,[...l,[c,u]]]))}}return[]}function bd(){let n=0,e=0,t=0,i=0,s=[],r=0;return{pose:()=>[n,e],guide(o,a){return t=i=0,s=jb(n,e,o,a),!!s.length},stick(o,a){t=o,i=a,s=[]},step(o){let a=t,l=i;s.length&&(a=s[0][0]-n,l=s[0][1]-e);let c=Math.hypot(a,l),u=Math.min(o*2.6,s.length?c:1);if(c>.001){let h=u*a/c,f=u*l/c;bu(n+h,e)&&(n+=h),bu(n,e+f)&&(e+=f),r=Math.atan2(a,l)}return s.length&&c<=u+.001&&s.shift(),{x:n,z:e,face:r,moving:c>.001}}}}var So,el,Ad,$a,i0=0;function Rd(n){$a={x:Math.max(-.91,Math.min(.91,n))},i0=performance.now()+1350}var Qb=document.querySelector(".shadow");au.setURLModifier(n=>window.MOCHI?.[n]||n);var Ns=document.querySelector("canvas"),bo=document.querySelector("#fallback"),Fs=new la,jt=new rs(-2,2,4,-1,.1,50),Ni,ti,Au,Tu="",Cd=-.13,Eu=1,s0="",ja=0,xn=!1,Sd=0;var e1=0,Rt=new Dt;Fs.add(Rt,new ba(16775410,16761758,1.72));for(let[n,e,t,i,s]of[[-4,6,4,2.03,16772319],[3,4,-3,3.1,16764023],[3,2,4,.62,15331071]]){let r=new lr(s,i);r.position.set(n,e,t),Fs.add(r)}jt.position.set(0,1.9,10);jt.lookAt(0,0,0);try{if(!Ns.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!0}))throw Error();Ni=new du({canvas:Ns,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Ni.toneMapping=Sc,Ni.toneMappingExposure=1.15}catch{Ni=Og(Ns)}var Ed=!1,gt=null,wd="",ms,Us=.23,zn=12,Tn=[],Sr=0,Ru="",Qa=0,_i=new Dt,Cu=new Pt(new ts(1,18,8),new Bn({color:"#ac6950"}));Cu.scale.set(.41,.012,.3);_i.add(Rt,Cu);Fs.add(_i);var Td=new Ea,t1=new Zn(new N(0,1,0),-.07);function Id(n){if(!gt)return{};let e=Ns.getBoundingClientRect();jt.updateMatrixWorld(),ms.room.updateMatrixWorld(),Td.setFromCamera({x:(n.clientX-e.left)/e.width*2-1,y:1-(n.clientY-e.top)/e.height*2},jt);let t=Td.intersectObjects(ms.props,!0)[0]?.object;for(;t&&t.userData.index==null;)t=t.parent;let i=Td.ray.intersectPlane(t1,new N),s=i&&Math.abs(i.x)<2.5&&Math.abs(i.z)<2.5?Math.round(i.x)+2+5*(Math.round(i.z)+2):-1;return{index:t?.userData.index,tile:s,x:i?.x,z:i?.z}}function r0(n,e){let[t,i]=n.split("-"),s=vn.find(o=>o.name===t),r=e?{...s,g:e,coat:e.fur?"#"+new Ie(s.coat).lerp(new Ie(_r[e.edition]?.[4]||Zg[e.fur]),e.edition!=null?.7:e.fur===6?.65:.22).getHexString():s.coat,iris:Yg[e.eye],ear:s.ear*(.94+e.ear*.06),tail:s.tail*(.9+.1*e.tail)}:s;return{age:i,c:r}}var br=[],t0="";function n0(n){n.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})}var tl=bd();function nl(){return tl.pose()}function wo(n,e){tl.stick(n,e)}function Iu(n,e){return tl.guide(n,e)}function o0(n){gt?.h.town&&a0({...gt,friends:n})}function n1(n,e){let{x:t,z:i,face:s,moving:r}=tl.step(e);_i.position.set(t,.1,i),_i.rotation.y=r?s:0,yr(So,Rt,n,r?"follow":"look",n*.001%6,el,0,xn,!1,r?{x:.24}:null),Rt.position.x=Rt.position.z=Rt.rotation.y=0,r&&!xn&&(Rt.position.y+=.05*Math.abs(Math.sin(n*.014))),jt.position.set(t,8,i+9),jt.lookAt(t,.54,i),jt.updateMatrixWorld()}function a0(n){let e=n?.friends||[],t=JSON.stringify([e.map(({pose:s,...r})=>r),n?.h]);if(t===t0){br.forEach((s,r)=>s.pose=e[r]?.pose);return}t0=t;for(let s of br)Fs.remove(s.base),s.mesh&&n0(s.mesh);if(br=[],!Ni||!e.length)return;let i=e0(n.h);for(let[s,r]of e.entries()){let o=new Dt,a=new Dt,l={...r,base:o,body:a,tile:i[s]};br.push(l);let[c,u]=ps(l.tile);o.position.set(r.pose?.[0]??c,.08,r.pose?.[1]??u),o.scale.setScalar(r.key.endsWith("Adult")?.325:.41),o.add(a,Cu.clone()),Fs.add(o);let{age:h,c:f}=r0(r.key,r.g);new Va().load(f.base+"-"+h+".glb",d=>{if(!br.includes(l)){n0(d.scene);return}l.mesh=d.scene,a.add(l.mesh),l.mesh.scale.multiplyScalar(r.g?.scale??1),l.rig=Pf(l.mesh,f,h==="Adult"),Df(l.rig,r.items),l.mix=new so(l.mesh),l.mix.clipAction(d.animations[0]).play()},void 0,()=>{o.visible=!1})}}function i1(n,e){let t=gt.party,i=(n-t?.time)/1e3,s=!1;for(let[r,o]of br.entries()){if(!o.mesh)continue;if(xn||o.mix.update(e),gt.h.town&&o.pose){let f=o.pose[0]-o.base.position.x,d=o.pose[1]-o.base.position.z,m=Math.hypot(f,d)>.06;o.base.position.x+=f*Math.min(1,e*3),o.base.position.z+=d*Math.min(1,e*3),o.base.rotation.y=m?Math.atan2(f,d):0,yr(o.rig,o.body,n,m?"follow":o.pose[2]?"love":"look",n*.001%3,o.trait,0,xn,!1,m?{x:.24}:null),o.body.position.x=o.body.position.z=o.body.rotation.y=0;continue}let a=t?.id===o.id&&i>=0&&i<2.35,l=["ball","food","look"][t?.kind-5],{x:c,z:u}=o.base.position,h=(n*.001+r*3)%6;yr(o.rig,o.body,n,a?l:o.g?.habit??"look",a?i:h,o.trait,0,xn,!1,null),o.body.position.x=o.body.position.z=o.body.rotation.y=0,o.base.rotation.y=a?Math.atan2(-c,-u):Us-c*.19,a&&(s=!0,_i.rotation.y=Math.atan2(c,u),yr(So,Rt,n,l,i,el,0,xn,!1,null),Rt.position.x=Rt.position.z=Rt.rotation.y=0,!xn&&l==="ball"&&(Rt.position.y+=.35*Math.abs(Math.sin(i*6)),o.body.position.y+=.35*Math.abs(Math.cos(i*6))))}return s}function l0(n){let e=n?JSON.stringify(n):"";if(e!==wd){if((!gt||!n)&&(zn=12,Us=.23),n?.h.town&&!gt?.h.town&&(tl=bd()),a0(n),ms&&n&&JSON.stringify([n.h,n.edit,n.selected,n.big,n.rug])===JSON.stringify([gt.h,gt.edit,gt.selected,gt.big,gt.rug])){gt=n,wd=e,zn=12,Tn=[],Sr=0,Ru="",Qa=performance.now();return}ms&&Fs.remove(ms.room),gt=n,wd=e,Tn=[],Sr=0,Ru="",Qa=performance.now(),n?(ms=n.h.town?jg(n.h):$g(n.h,n.selected,n.edit,n.rug),Fs.add(ms.room),zn=12,_i.scale.setScalar(n.big?.325:.41)):(ms=null,_i.scale.setScalar(1),_i.position.set(0,0,0),_i.rotation.y=0,jt.position.set(0,1.9,10),jt.lookAt(0,0,0)),Cu.visible=!!n,il()}}function c0(n){Us=Math.max(-.54,Math.min(.54,Us+n)),il()}function Pu(n){if(!gt||n<0||n>24)return!1;if(gt.h.town){let[s,r]=ps(n);return Iu(s,r)}let e={slots:[...gt.h.slots,...br.map(s=>s.tile)]};gt.h.town&&e.slots.unshift(...Array(8).fill(-1));let t=gt.h.slots.findIndex(s=>mn(s)===n),i=_d(e,zn,n);return!i&&t>=0&&(i=[n-1,n+1,n-5,n+5].filter(r=>r>=0&&r<25&&Math.abs(r%5-n%5)<2).map(r=>_d(e,zn,r)).filter(Boolean).sort((r,o)=>r.length-o.length)[0]),i?(Tn=i,Sr=0,Qa=performance.now(),Ru=t===1?"sleep":t===0||t===7?"yawn":t===5?"food":t===11?"yay":t>=0?"look":"",xn&&(zn=i.at(-1)??zn,Tn=[]),ja=performance.now(),!0):!1}function s1(n,e){if(xn||ms.drops?.forEach((c,u)=>c.position.y=4-(n*.003+u*1.37)%4),gt.h.town)return n1(n,e);if(!gt.edit&&!xn&&!Tn.length&&n-Qa>9e3){Qa=n;let c=[12,17,13,11,...[0,1,5,11].map(u=>mn(gt.h.slots[u])).filter(u=>u>=0)];Pu(c[Math.floor(Math.random()*c.length)])}Sr+=e*1.95,Tn.length&&Sr>=1&&(zn=Tn.shift(),Sr=0,ja=n);let[t,i]=ps(zn),[s,r]=ps(Tn[0]??zn),o=Tn.length?Math.min(1,Sr):0,a=c=>{if(gt.h.town)return .1;let u=gt.h.slots.findIndex(h=>mn(h)===c);return[1,0,7].includes(u)?.49:.08},l=a(zn)+(a(Tn[0]??zn)-a(zn))*o;_i.position.set(t+(s-t)*o,l,i+(r-i)*o),_i.rotation.y=Tn.length?Math.atan2(s-t,r-i):Us,yr(So,Rt,n,Tn.length?"follow":Ru,(n-ja)/1e3,el,0,xn,!1,Tn.length?{x:.24}:null),Rt.position.x=0,Rt.position.z=0,Rt.rotation.y=0,Tn.length&&(Rt.position.y+=.06*Math.abs(Math.sin(n*.012)))}function il(){Ed=document.body.classList.contains("saver");let n=Ns.clientWidth,e=Ns.clientHeight,t=Math.min(Ed?1.15:2,devicePixelRatio);if(Ni?.setSize(Math.min(n*t,960),Math.min(e*t,1760),!1),gt){let s=Math.max(8.7,(5.85+Math.abs(Math.sin(Us))*3.5)*e/n);gt.h.town&&(s=Math.max(7,6.8*e/n)),jt.position.set(Math.sin(Us)*10,7.8,Math.cos(Us)*10),jt.lookAt(0,.92,0),Object.assign(jt,{left:-s*n/e/2,right:s*n/e/2,top:s*(gt.edit?.407:.48),bottom:-s*(gt.edit?.593:.52)}),jt.updateProjectionMatrix(),jt.updateMatrixWorld();return}let i=Math.max(7.1,4.52*e/n)/Eu;Object.assign(jt,{left:-i*n/e/2,right:i*n/e/2,top:i*.69,bottom:-i*.31}),jt.updateProjectionMatrix()}new ResizeObserver(il).observe(Ns);function sl(n,e=1){Cd+=n,Eu=Math.max(.85,Math.min(1.3,Eu*e)),il()}function Os(n){$a=null,s0=n,ja=performance.now()}function Pd(n,e,t,i,s,r=null){el=i,Ad=s,Ad||($a=null),xn=t,Ns.style.visibility=n?"visible":"hidden",bo.hidden=!0;let o=n+":"+e+":"+(r?.n??"");if(o===Tu){bo.hidden=!!Ni&&!!ti||!n;return}if(Tu=o,Rt.position.set(0,0,0),Rt.scale.setScalar(1),Cd=-.13,Eu=1,il(),ti&&(Rt.remove(ti),ti.traverse(c=>{c.geometry?.dispose(),c.material?.dispose()}),ti=null,Au=null),!n||(bo.src=window.MOCHI?.[n+".png"]||n+".png",bo.hidden=!1,!Ni))return;let{age:a,c:l}=r0(n,r);new Va().load(l.base+"-"+a+".glb",c=>{if(Tu!==o){c.scene.traverse(u=>{u.geometry?.dispose(),u.material?.dispose()});return}bo.hidden=!0,ti=c.scene,Rt.add(ti),e1=performance.now(),l.g&&ti.scale.multiplyScalar(l.g.scale),So=Pf(ti,l,a==="Adult"),Df(So,e),Au=new so(ti),Au.clipAction(c.animations[0]).play(),ti.traverse(u=>{u.material&&(u.material.roughness=Math.max(.32,u.material.roughness))})},void 0,()=>{Tu===o&&(bo.hidden=!1)})}function u0(n){if(requestAnimationFrame(u0),!ti||document.hidden||n-Sd<(xn?95:Ni?.cpu?60:Ed?51:32))return;let e=Math.min(.07,(n-Sd)/1e3);Sd=n,xn||Au.update(e),n>i0&&($a=null),gt?(s1(n,e),i1(n,e)):yr(So,Rt,n,s0,(n-ja)/1e3,el,Cd,xn,Ad,$a),Qb.style.transform="translateX("+Rt.position.x*100/(jt.right*1.28)+"%) scale("+(1-Rt.position.y*.52)+")",Ni.render(Fs,jt)}requestAnimationFrame(u0);var Ui=vn.map(n=>n.name),_n=vn.map(n=>n.thai),Ot=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),an=n=>Math.min(20,1+Math.floor(n.xp/40));function h0(n,e,t){let i=vn.map((r,o)=>o).filter(r=>n===2||qn(r)===(n===0)),s=i.filter(r=>!e.includes(r));return t>=9&&s.length?s:i}function f0(n,e=Math.random){let t=n.filter(qn),i=n.filter(r=>!qn(r)),s=t.length&&i.length?e()<.5?t:i:n;return s[Math.floor(e()*s.length)]}function wr(n){n.daily.date!==Ot()&&(n.daily={date:Ot(),care:[],paid:0});let e=n.daily;!e.c&&e.care.length>=2&&(e.c=!0,n.coins+=30),!e.m&&e.play&&(e.m=!0,n.coins+=20),!e.t&&e.c&&e.m&&(e.t=!0,n.tickets++)}var rl="0.19.0",r1=()=>crypto.randomUUID();function d0(n,e,t=r1){let i=structuredClone(n);if(i?.ver!==1||i.schema!=null&&![1,2].includes(i.schema))throw Error("unsupported");if(i.schema!==2){i.phase==="welcome"&&i.daily&&Object.keys(i.daily).length===0&&(i.daily={care:[],paid:0}),i.schema=2,i.playerId=t(),i.savedAt=Date.now();for(let r of i.pets)r.petId=t()}let s=r=>typeof r=="string"&&/^[a-f\d]{8}(-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(r);if(!s(i.playerId)||!Number.isSafeInteger(i.savedAt)||!e(i)||!i.pets.every(r=>s(r.petId))||new Set(i.pets.map(r=>r.petId)).size!==i.pets.length)throw Error("invalid");return i}function Ld(n,e){try{let t=JSON.parse(n.getItem(e+".history"));return Array.isArray(t)?t.filter(i=>i&&typeof i.raw=="string"&&Number.isFinite(i.time)).slice(0,5):[]}catch{return[]}}function Dd(n,e,t,i){if(!t)return;let s=Ld(n,e);s[0]?.raw!==t&&n.setItem(e+".history",JSON.stringify([{raw:t,reason:i,time:Date.now()},...s].slice(0,5)))}function p0(n,e,t){return n?n.account!==t.code||n.player!==e.playerId?"account":n.version===t.version?n.rev===e.rev?"clean":"push":t.version>n.version&&n.rev===e.rev?"pull":"conflict":"off"}function m0(n,e=rl){if(!/^\d+\.\d+\.\d+$/.test(n))return!1;let t=e.split(".").map(Number);for(let[i,s]of n.split(".").map(Number).entries())if(s!==t[i])return s>t[i];return!1}var To=["\u0E01\u0E34\u0E19\u0E02\u0E49\u0E32\u0E27","\u0E01\u0E2D\u0E14\u0E01\u0E31\u0E19","\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E07\u0E35\u0E1A","\u0E40\u0E25\u0E48\u0E19\u0E1A\u0E2D\u0E25","\u0E27\u0E34\u0E48\u0E07\u0E44\u0E25\u0E48\u0E01\u0E31\u0E19","\u0E41\u0E1A\u0E48\u0E07\u0E02\u0E19\u0E21","\u0E40\u0E25\u0E48\u0E19\u0E0B\u0E48\u0E2D\u0E19\u0E2B\u0E32"];function Lu(n,e,t="",i=Date.now()){n.life??={count:Array(8).fill(0),logs:[]};let s=n.life;s.count[e]++,s.logs.unshift({i:e,friend:t,time:i}),s.logs.length=Math.min(16,s.logs.length)}function Du(n,e=Date.now()){let[t,i,s,r]=n.stats,o=n.life?.logs[0];return r<25?"\u0E07\u0E48\u0E27\u0E07\u0E08\u0E31\u0E07":t<30?"\u0E2B\u0E34\u0E27\u0E41\u0E25\u0E49\u0E27":s<25?"\u0E2D\u0E22\u0E32\u0E01\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33":i<35?"\u0E40\u0E2B\u0E07\u0E32":o&&e-o.time<12e4?o.i>=4?"\u0E15\u0E37\u0E48\u0E19\u0E40\u0E15\u0E49\u0E19":o.i===1?"\u0E2D\u0E1A\u0E2D\u0E38\u0E48\u0E19\u0E43\u0E08":"\u0E2A\u0E1A\u0E32\u0E22\u0E43\u0E08":e-(o?.time??n.date)>144e5?"\u0E04\u0E34\u0E14\u0E16\u0E36\u0E07":"\u0E2D\u0E32\u0E23\u0E21\u0E13\u0E4C\u0E14\u0E35"}function g0(n){let e=n.life;return e==null||Array.isArray(e.logs)&&e.logs.length<=16&&e.logs.every(t=>Number.isInteger(t.i)&&To[t.i]&&Number.isFinite(t.time)&&typeof t.friend=="string"&&t.friend.length<=40)&&Array.isArray(e.count)&&e.count.length===8&&e.count.every(t=>Number.isSafeInteger(t)&&t>=0)}var ol=50,o1=3e5;function x0(n,e){let t=new Map(n.map(r=>[r.petId,r])),i=new Set,s=[e.petId];for(let r of s)i.has(r)||(i.add(r),s.push(...t.get(r)?.origin?.ids||[]));return i}function Nu(n,e,t){if(!e||!t||e===t)return"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E2A\u0E2D\u0E07\u0E15\u0E31\u0E27";if(an(e)<20||an(t)<20)return"\u0E15\u0E49\u0E2D\u0E07\u0E42\u0E15\u0E16\u0E36\u0E07 Lv.20 \u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48";if(qn(e.b)!==qn(t.b))return"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2B\u0E21\u0E32\u0E04\u0E39\u0E48\u0E2B\u0E21\u0E32 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E21\u0E27\u0E04\u0E39\u0E48\u0E41\u0E21\u0E27";if(!e.sex||!t.sex||e.sex===t.sex)return"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1E\u0E28\u0E1C\u0E39\u0E49\u0E41\u0E25\u0E30\u0E40\u0E1E\u0E28\u0E40\u0E21\u0E35\u0E22";let i=x0(n.pets,e);return[...x0(n.pets,t)].some(s=>i.has(s))?"\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E2A\u0E32\u0E22\u0E40\u0E25\u0E37\u0E2D\u0E14\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19":(n.family?.links[Ka(e,t)]||0)<2?"\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A 2 \u0E04\u0E23\u0E31\u0E49\u0E07":""}function a1(n,e,t=Math.random){let i=(u,h)=>t()<.5?u:h,s=Xt(n),r=Xt(e),o=t()<.05,a=o?6:i(s.fur,r.fur),l=o?6:i(s.eye,r.eye),c=2**32+a+7*(l+7*(i(s.size,r.size)+3*(i(s.second,r.second)+6*(i(s.hobby,r.hobby)+5*Math.floor(t()*65536)))));return{ids:[n.petId,e.petId],code:c,rare:o}}function _0(n,e,t,i){return n.nest||n.coins<ol||Nu(n,e,t)?!1:(n.coins-=ol,n.nest={origin:a1(e,t),b:Math.random()<.5?e.b:t.b,trait:Math.random()<.5?e.trait:t.trait,ready:i+o1,held:!1},!0)}function y0(n,e){let t=n.nest;if(!t||e<t.ready)return!1;let i={petId:crypto.randomUUID(),b:t.b,origin:t.origin,trait:t.trait,sex:Math.random()<.5?1:2,name:"\u0E42\u0E21\u0E08\u0E34\u0E19\u0E49\u0E2D\u0E22",xp:0,bond:t.held?5:0,date:e,tick:e,stats:[90,95,90,100],items:[]};return n.index=n.pets.length,n.pets.push(i),n.phase="naming",delete n.nest,!0}function v0(n){let e=new Map;function t(s){let r=s.origin;if(!r||!Array.isArray(r.ids)||r.ids.length!==2||r.ids[0]===r.ids[1]||typeof r.rare!="boolean"||!Number.isInteger(r.code)||r.code<2**32||r.code>=2**32+4410*65536)return!1;let o=r.ids.map(a=>e.get(a));return o.every(a=>a&&Number.isInteger(a.b)&&a.b>=0&&a.b<48)&&qn(o[0].b)===qn(o[1].b)&&o.some(a=>a.b===s.b)&&o.some(a=>a.trait===s.trait)&&(!r.rare||ds(r.code).fur===6&&ds(r.code).eye===6)}for(let s of n.pets){if(s.origin!=null&&!t(s))return!1;e.set(s.petId,s)}let i=n.nest;return i==null||t(i)&&typeof i.held=="boolean"&&Number.isSafeInteger(i.ready)&&i.ready>0}var Nd=["\u0E2A\u0E27\u0E19","\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32","\u0E04\u0E32\u0E40\u0E1F\u0E48","\u0E2A\u0E19\u0E32\u0E21\u0E40\u0E25\u0E48\u0E19","\u0E22\u0E48\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19"],l1=[5,0,2,9,4],Uu=["\u0E1E\u0E23\u0E21\u0E40\u0E14\u0E34\u0E21","\u0E14\u0E2D\u0E01\u0E0B\u0E32\u0E01\u0E38\u0E23\u0E30","\u0E17\u0E30\u0E40\u0E25\u0E14\u0E32\u0E27","\u0E21\u0E30\u0E19\u0E32\u0E27\u0E42\u0E0B\u0E14\u0E32"];function c1(n){let e=new Date(n).getHours();return{night:e<6||e>=18,rain:[1,4].includes(Math.floor(n/18e5)%7)}}function Ud(n){return{...c1(n),town:!0,slots:[...l1,6,8,20,24]}}function M0(n){return n==null||(n.trip==null||typeof n.trip.date=="string"&&Number.isInteger(n.trip.mask)&&n.trip.mask>=0&&n.trip.mask<=15)&&Array.isArray(n.rugs)&&n.rugs.length<=4&&n.rugs.every(e=>Number.isInteger(e)&&!!Uu[e])&&n.rugs.includes(0)&&n.rugs.includes(n.rug)&&Number.isSafeInteger(n.walk)&&n.walk>=0}function b0(n,e){if(!Number.isInteger(e)||!Uu[e])return!1;if(!n.town.rugs.includes(e)){if(n.coins<65)return!1;n.coins-=65,n.town.rugs.push(e)}return n.town.rug=e,!0}var Fi=[["\u0E1A\u0E32\u0E23\u0E34\u0E2A\u0E15\u0E49\u0E32","\u0E0A\u0E07\u0E19\u0E21\u0E2D\u0E38\u0E48\u0E19\u0E17\u0E35\u0E48\u0E04\u0E32\u0E40\u0E1F\u0E48","food"],["\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A","\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E22\u0E48\u0E32\u0E19\u0E1A\u0E49\u0E32\u0E19","heart"],["\u0E04\u0E19\u0E2A\u0E27\u0E19","\u0E14\u0E39\u0E41\u0E25\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49\u0E17\u0E35\u0E48\u0E2A\u0E27\u0E19","landscape"],["\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E49\u0E32\u0E19","\u0E08\u0E31\u0E14\u0E02\u0E2D\u0E07\u0E1A\u0E19\u0E0A\u0E31\u0E49\u0E19\u0E27\u0E32\u0E07","gift"],["\u0E42\u0E04\u0E49\u0E0A\u0E01\u0E35\u0E2C\u0E32","\u0E0B\u0E49\u0E2D\u0E21\u0E1A\u0E2D\u0E25\u0E17\u0E35\u0E48\u0E2A\u0E19\u0E32\u0E21\u0E40\u0E25\u0E48\u0E19","play"]],Bs=[[1,6,6],[15,14,22],[60,24,48]],Fd=["\u0E1D\u0E36\u0E01\u0E07\u0E32\u0E19","\u0E1B\u0E23\u0E30\u0E08\u0E33","\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32\u0E01\u0E30","\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23"],Od=[0,3,8,16],Ao=n=>Od.filter(e=>n>=e).length-1,Eo=n=>n.work||{done:Fi.map(()=>0),income:0,active:null},Hn=n=>Number.isSafeInteger(n)&&n>=0;function S0(n){if(n.work==null)return!0;let{done:e,income:t,active:i}=n.work;return Array.isArray(e)&&e.length===Fi.length&&e.every(Hn)&&Hn(t)&&(i===null||!!i&&Hn(i.job)&&!!Fi[i.job]&&Hn(i.slot)&&!!Bs[i.slot]&&Hn(i.start)&&Hn(ks(i)))}var ks=n=>n.start+Bs[n.slot][0]*6e4,Fu=(n,e,t)=>Math.round(Bs[t][2]*(100+Ao(Eo(n).done[e])*20+(Xt(n).hobby===e?10:0))/100);function w0(n,e,t,i){let s=Eo(n);return s.active||!Hn(e)||!Fi[e]||!Hn(t)||!Bs[t]||!Hn(i)||n.stats[3]<Bs[t][1]?!1:(n.stats[3]-=Bs[t][1],n.work={...s,active:{job:e,slot:t,start:i}},!0)}function T0(n,e,t){let i=Eo(e),s=i.active;if(!s||!Hn(t)||t<ks(s))return null;let r=s.job,o=Fu(e,r,s.slot),a=Ao(i.done[r]);if(!Hn(n.coins+o)||!Hn(i.income+o)||!Hn(i.done[r]+1))return null;n.coins+=o,i.income+=o,i.done[r]++,i.active=null;let l=Ao(i.done[r]);return{amount:o,promotion:l>a?Fd[l]:""}}var al="bow hat crown beret flower bell cape vest wings bag mint rose stars love".split(" "),u1=n=>al.includes(n)||Number.isInteger(n)&&n>=0&&n<48;function Ro(n){if(!n||n.phase!=="home"||!Array.isArray(n.pets)||!Array.isArray(n.owned))return[];let e=[];for(let[t,i]of n.pets.entries()){let s=i.petId;t===n.index||i.origin||i.work?.active||i.edition!=null||i.items.length||n.family?.ids.includes(s)||n.nest?.origin.ids.includes(s)||n.pets.some(r=>r.origin?.ids.includes(s))||e.push({id:s,kind:i.b})}for(let t of n.owned)al.includes(t)&&!n.pets.some(i=>i.items.includes(t))&&e.push({id:t,kind:t});return e}function Bd(n,e,t){let i=Ro(n).find(s=>s.id===e);return i&&u1(t)&&typeof t==typeof i.kind&&t!==i.kind&&(typeof t=="number"||!n.owned.includes(t))?i:null}function kd(n){return"MP7-"+btoa(Array.from(new TextEncoder().encode(JSON.stringify(n)),e=>String.fromCharCode(e)).join(""))}function An(n){if(typeof n!="string"||n.length>750||!n.startsWith("MP7-"))throw Error();let e=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(n.slice(4)),t=>t.charCodeAt(0))));if(!Array.isArray(e)||![5,7].includes(e.length)||typeof e[0]!="string"||!e[0].trim()||e[0].length>40||![48,2,3,5].every((t,i)=>Number.isInteger(e[i+1])&&e[i+1]>=0&&e[i+1]<t)||e.length===7&&(!Number.isInteger(e[5])||e[5]<0||e[5]>=2**32+4410*65536&&(e[5]<5e9||e[5]>=5000262144)||!Ya(e[6])||Object.keys(e[6]).some(t=>!["theme","slots"].includes(t))))throw Error();return e}var gs=0,ki=!1,Wu=0,Vd=0,yi=null,h1=["\u0E28\u0E35\u0E23\u0E29\u0E30","\u0E25\u0E33\u0E15\u0E31\u0E27","\u0E15\u0E01\u0E41\u0E15\u0E48\u0E07"],f1=[["\u0E1C\u0E21","\u0E2B\u0E21\u0E27\u0E01"],["\u0E04\u0E2D","\u0E0A\u0E38\u0E14","\u0E2B\u0E25\u0E31\u0E07"],["\u0E40\u0E1A\u0E32\u0E30","\u0E2D\u0E2D\u0E23\u0E32"]],Oe=n=>document.querySelector(n),Ho=Oe("#ui"),ri="mochi.v1",Vn=Oe("main"),A0=["\u0E42\u0E21\u0E08\u0E34","\u0E16\u0E38\u0E07\u0E40\u0E07\u0E34\u0E19","\u0E40\u0E15\u0E49\u0E32\u0E2B\u0E39\u0E49","\u0E21\u0E30\u0E25\u0E34","\u0E1E\u0E38\u0E14\u0E14\u0E34\u0E49\u0E07","\u0E14\u0E31\u0E07\u0E42\u0E07\u0E30","\u0E02\u0E49\u0E32\u0E27\u0E1B\u0E31\u0E49\u0E19"],Wi=["\u0E02\u0E35\u0E49\u0E2D\u0E49\u0E2D\u0E19","\u0E0B\u0E38\u0E01\u0E0B\u0E19","\u0E02\u0E35\u0E49\u0E40\u0E0B\u0E32","\u0E0A\u0E48\u0E32\u0E07\u0E2A\u0E07\u0E2A\u0E31\u0E22","\u0E02\u0E35\u0E49\u0E40\u0E25\u0E48\u0E19"],Ou=n=>n[Math.floor(Math.random()*n.length)],ot=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),T={ver:1,rev:0,phase:"welcome",player:"",pets:[],index:0,coins:0,tickets:0,miss:0,daily:{},best:[0,0],owned:["scarf"],quiet:matchMedia("(prefers-reduced-motion:reduce)").matches},Pn=!1,V,j="",jd=2,Gd=2,Xu="",E0;var Yt,yt=()=>Date.now(),Wd={},qt=0,Rn=null,ht=null,R0,Vi=!1,Ar="",ko="",Ln=!1,qu=ri+".link",Vs=n=>d0(n,Z0),U0=()=>{try{return Ld(localStorage,ri)}catch{return[]}},Yu=n=>n.pets.length+" \u0E15\u0E31\u0E27 \xB7 "+n.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D \xB7 "+n.tickets+" \u0E15\u0E31\u0E4B\u0E27",C0=n=>Yu(n)+(n.pets.length?" \xB7 "+n.pets[n.index].name+" Lv."+an(n.pets[n.index]):"")+" \xB7 "+new Date(n.savedAt).toLocaleString("th-TH");function d1(){wr(T);try{if(Rn=localStorage.getItem(ri),Rn!==null){let e=JSON.parse(Rn),t=Vs(e);e.schema!==2&&Dd(localStorage,ri,Rn,"\u0E01\u0E48\u0E2D\u0E19\u0E2D\u0E31\u0E1B\u0E40\u0E01\u0E23\u0E14"),T=t}else T=Vs(T);let n=JSON.stringify(T);if(localStorage.setItem(ri,n),Rn=n,Xi)try{ht=JSON.parse(localStorage.getItem(qu))}catch{}}catch{Rn!==null?(Ln=!0,j="vault",Ar="\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E40\u0E01\u0E47\u0E1A\u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A\u0E44\u0E27\u0E49\u0E41\u0E25\u0E49\u0E27 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1F\u0E25\u0E4C"):Pn=!0,T.playerId||(T=Vs(T))}}function _l(n){n?localStorage.setItem(qu,JSON.stringify(n)):localStorage.removeItem(qu),ht=n}function dt(n="\u0E01\u0E48\u0E2D\u0E19\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01"){if(Pn||Ln)return!1;try{if(localStorage.getItem(ri)!==Rn)return location.reload(),!1;let e={...T,rev:T.rev+1,savedAt:yt()};if(!Z0(e))throw Error("invalid save");let t=JSON.stringify(e);return(T.pets.length||n!=="\u0E01\u0E48\u0E2D\u0E19\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01")&&Dd(localStorage,ri,Rn,n),localStorage.setItem(ri,t),Rn=t,Object.assign(T,e),ht&&(ni("\u0E23\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C"),Vo()),!0}catch{return Pn=!0,ne("\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E44\u0E1F\u0E25\u0E4C\u0E01\u0E48\u0E2D\u0E19\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21"),!1}}function Zu(n,e,t=!1){let i=T,s=Ln;return Pn?!1:(t||_l(null),T={...n,rev:i.rev},Ln=!1,dt(e)?(nn=null,Yt=null,yi=null,Xu="",Wd={},clearTimeout(qt),qt=0,t||ni("\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34"),Ue(""),!0):(T=i,Ln=s,!1))}function ni(n){Ar=n,Oe("#syncStatus")&&(Oe("#syncStatus").textContent=n)}function Vo(n=1200){clearTimeout(R0),ht&&Xi&&(R0=setTimeout(()=>F0("auto"),n))}async function Rr(n,e={}){let t=await fetch("/api/club",{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(15e3),body:JSON.stringify({op:n,...e})});if(t.status===401)throw Error("signin");let i=await t.json();if(!t.ok||i.joined===!1||!i.code)throw Error(i.error||"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E43\u0E2B\u0E21\u0E48");return i}async function F0(n){if(typeof navigator<"u"&&navigator.onLine===!1&&Xi){ni("\u0E2D\u0E2D\u0E1F\u0E44\u0E25\u0E19\u0E4C \xB7 \u0E40\u0E01\u0E47\u0E1A\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07"),n!=="auto"&&ne(Ar);return}if(!Xi||Ln||Pn||Vi||fl||n==="auto"&&!ht)return;if(n==="enable"&&!T.pets.length)return ne("\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19 \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C");Vi=!0;let e=T.rev,t=ht;try{let i=await Rr(n==="auto"?"status":"join");if(e!==T.rev||t!==ht||localStorage.getItem(ri)!==Rn)return;let s=p0(ht,T,i);if(n==="auto"){if(s==="account"||s==="conflict"){ni("\u0E1E\u0E31\u0E01\u0E0B\u0E34\u0E07\u0E01\u0E4C \xB7 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32"),ht.warn||(ne(Ar),_l({...ht,warn:!0}));return}if(s==="clean"){ni("\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E23\u0E38\u0E48\u0E19 "+i.version);return}if(s==="pull"&&(j||qt||Yt||T.phase!=="home"||document.hidden)){ni("\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E21\u0E35\u0E40\u0E0B\u0E1F\u0E43\u0E2B\u0E21\u0E48 \xB7 \u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E2B\u0E25\u0E14");return}}let r=n==="pull"||n==="auto"&&s==="pull",o=n==="auto"&&s==="push",a;if(r||!o&&i.version){if(!i.version)return ne("\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E19\u0E35\u0E49\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E40\u0E0B\u0E1F\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C");let c=await Rr("load",{account:i.code});if(c.version!==i.version||T.rev!==e||ht!==t)return ni("\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E25\u0E49\u0E27 \u0E42\u0E1B\u0E23\u0E14\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48");a=Vs(c.save)}if(n!=="auto"){let c="\u0E1A\u0E31\u0E0D\u0E0A\u0E35 "+i.code+`
\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49 `+C0(T)+`
\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C `+(a?C0(a):"\u0E27\u0E48\u0E32\u0E07")+`
`;if(!confirm(c+(r?"\u0E42\u0E2B\u0E25\u0E14\u0E08\u0E32\u0E01\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E41\u0E17\u0E19\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07":i.version?"\u0E43\u0E0A\u0E49\u0E40\u0E0B\u0E1F\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E41\u0E17\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C":"\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E02\u0E36\u0E49\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C")+(n==="enable"||r?" \u0E41\u0E25\u0E30\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34?":"?")))return}if(e!==T.rev||t!==ht||localStorage.getItem(ri)!==Rn)return;let l=i.version;if(r){if(n==="auto"&&(j||Yt||qt||T.phase!=="home"||a.playerId!==T.playerId))return ni("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E2B\u0E25\u0E14\u0E40\u0E0B\u0E1F\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E40\u0E2D\u0E07\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32");if(!Zu(a,"\u0E01\u0E48\u0E2D\u0E19\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C",!0))return}else{if(!T.pets.length)return ne("\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C");if(l=(await Rr("backup",{account:i.code,version:l,save:T})).version,ht!==t)return}(n!=="push"||ht)&&_l({account:i.code,version:l,player:T.playerId,rev:r?T.rev:e}),Mi?.code===i.code&&(Mi.version=l),ni((ht?"\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27":"\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27")+" \xB7 \u0E23\u0E38\u0E48\u0E19 "+l),(n!=="auto"||r)&&ne(Ar),T.rev!==e&&!r&&Vo(),["vault","online"].includes(j)&&ze()}catch(i){if(i.message==="signin"){ni("\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E43\u0E0A\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C"),n!=="auto"&&Ue("signin");return}ni(i.message?.includes("\u0E40\u0E0B\u0E1F")?i.message:"\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \xB7 \u0E40\u0E01\u0E47\u0E1A\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07"),n!=="auto"&&ne(Ar)}finally{Vi=!1}}function p1(){let n=U0().map(({time:e,raw:t,reason:i},s)=>{try{let r=Vs(JSON.parse(t));return'<div class="paper"><small>'+ot(i)+" \xB7 "+new Date(e).toLocaleString("th-TH")+"<br>"+Yu(r)+"</small>"+U("recover"+s,"\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19")+"</div>"}catch{return""}});return Ke("\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15",Pe("<small>MOCHI PAWS "+rl+" \xB7 "+(Pn?"\u0E40\u0E0B\u0E1F\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27":"\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49")+'<br>Player ID</small><input readonly value="'+T.playerId+'"><small>'+Yu(T)+"</small>","<small>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 "+new Date(T.savedAt).toLocaleString("th-TH")+'</small><small id="syncStatus">'+ot(Ar||(ht?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07"))+"</small>",Xi&&!Ln&&!Pn?Pe(ht?U("unsync","\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34"):U("enableSync","\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E14\u0E49\u0E27\u0E22\u0E40\u0E0B\u0E1F\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49"),qe(U("netBackup","\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C"),U("netLoad","\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C"))):"<small>\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E44\u0E14\u0E49\u0E43\u0E19\u0E40\u0E27\u0E47\u0E1A\u0E2B\u0E25\u0E31\u0E01</small>",qe(U("export","\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E44\u0E1F\u0E25\u0E4C"),U("import","\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E44\u0E1F\u0E25\u0E4C"))+'<input hidden type="file" accept=".json" id="file">',xs||Gs||window.MOCHI?"":U("checkUpdate",ko?"\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E40\u0E1B\u0E47\u0E19 "+ko:"\u0E15\u0E23\u0E27\u0E08\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19\u0E43\u0E2B\u0E21\u0E48"),"<b>\u0E08\u0E38\u0E14\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 \xB7 \u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 5 \u0E08\u0E38\u0E14</b>",...n),!Ln)}async function Qd(n=!1){if(!(xs||Gs||window.MOCHI||location.protocol==="file:"))try{let{version:e}=await(await fetch("./version.json?t="+Date.now(),{cache:"no-store"})).json();if(!m0(e)){n&&ne("\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14\u0E41\u0E25\u0E49\u0E27");return}let t=ko!==e;if(ko=e,t&&ne("\u0E21\u0E35\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19 "+e+" \xB7 \u0E40\u0E1B\u0E34\u0E14\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15"),Ln||Pn||!n||!confirm("\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E49\u0E27\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E0A\u0E31\u0E19 "+e+"?")||!dt("\u0E01\u0E48\u0E2D\u0E19\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15"))return;let i=await navigator.serviceWorker?.getRegistration();if(i&&(await i.update(),i.installing&&await new Promise(s=>{let r=i.installing;setTimeout(s,15e3),r.addEventListener("statechange",()=>{["installed","redundant"].includes(r.state)&&s()})}),i.waiting)){navigator.serviceWorker.addEventListener("controllerchange",()=>location.reload(),{once:!0}),i.waiting.postMessage("activate");return}location.reload()}catch{n&&ne("\u0E15\u0E23\u0E27\u0E08\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E42\u0E1B\u0E23\u0E14\u0E40\u0E0A\u0E47\u0E01\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15")}}addEventListener("storage",n=>{(n.key===qu||n.key===ri&&n.newValue!==Rn)&&location.reload()});addEventListener("online",()=>Vo(100));addEventListener("focus",()=>Vo(300));var xs=window.MochiAndroid,Gs=window.webkit?.messageHandlers?.mochi;function Qu(n,e=""){xs?xs.post(n,String(e)):Gs?.postMessage({action:n,value:String(e)})}function ep(){T.haptic!==!1&&(xs||Gs?Qu("haptic"):typeof navigator<"u"&&navigator.vibrate?.(18))}function m1(){let n=!!(xs||Gs);return Ke("Web Edition",Pe("<small>MOCHI PAWS \xB7 "+rl+"</small>",U("powerMode",T.saver?"\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E41\u0E1A\u0E15 \xB7 \u0E40\u0E1B\u0E34\u0E14":"\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14\u0E41\u0E1A\u0E15 \xB7 \u0E1B\u0E34\u0E14","",T.saver?"on":""),n||navigator.vibrate?U("pulseMode",T.haptic===!1?"\u0E41\u0E23\u0E07\u0E2A\u0E31\u0E48\u0E19 \xB7 \u0E1B\u0E34\u0E14":"\u0E41\u0E23\u0E07\u0E2A\u0E31\u0E48\u0E19 \xB7 \u0E40\u0E1B\u0E34\u0E14"):"",n?U("remind","\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E43\u0E2B\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E40\u0E25\u0E48\u0E19\u0E43\u0E19 4 \u0E0A\u0E21.","heart"):"",n?U("remindOff","\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E40\u0E15\u0E37\u0E2D\u0E19"):"","<small>"+(n?"\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E2D\u0E1F\u0E44\u0E25\u0E19\u0E4C\u0E44\u0E14\u0E49 \xB7 \u0E15\u0E31\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27\u0E1A\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49 \u0E22\u0E49\u0E32\u0E22\u0E40\u0E0B\u0E1F\u0E14\u0E49\u0E27\u0E22\u0E44\u0E1F\u0E25\u0E4C JSON":Xi?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E43\u0E19\u0E40\u0E21\u0E19\u0E39\u0E40\u0E0B\u0E1F \u0E41\u0E25\u0E49\u0E27\u0E40\u0E01\u0E21\u0E08\u0E30\u0E25\u0E2D\u0E07\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07 \xB7 \u0E43\u0E0A\u0E49\u0E44\u0E1F\u0E25\u0E4C JSON \u0E22\u0E49\u0E32\u0E22\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")+"</small>",U("vault","\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15","book"),!n&&!window.MOCHI?U("addMobile","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E01\u0E21\u0E1A\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D\u0E2B\u0E25\u0E31\u0E01"):""))}var ku;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),ku=n});window.mochiNotice=n=>ne(n);window.mochiBack=()=>{j&&!Ln&&nh("back")};function g1(n){if(n==="powerMode"){T.saver=!T.saver,dt(),ze(),sl(0,1);return}if(n==="pulseMode"){T.haptic=T.haptic===!1,dt(),ze(),ep();return}if(n==="remind"||n==="remindOff")return Qu(n);n==="addMobile"&&(ku?(ku.prompt(),ku=null):ne("Safari \u0E43\u0E0A\u0E49\u0E41\u0E0A\u0E23\u0E4C \xB7 Chrome \u0E43\u0E0A\u0E49\u0E40\u0E21\u0E19\u0E39 \u22EE \u0E41\u0E25\u0E49\u0E27\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D\u0E2B\u0E25\u0E31\u0E01"))}function ne(n){clearTimeout(E0),Oe("#toast").textContent=n,E0=setTimeout(()=>Oe("#toast").textContent="",2450)}var Ku=["\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38","\u0E40\u0E1E\u0E28\u0E1C\u0E39\u0E49","\u0E40\u0E1E\u0E28\u0E40\u0E21\u0E35\u0E22"],Ju=n=>Ku[n.sex]||Ku[0],x1=()=>[["voice","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E2A\u0E31\u0E15\u0E27\u0E4C\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07"],["fx","\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E40\u0E2D\u0E1F\u0E40\u0E1F\u0E01\u0E15\u0E4C"]].map(([n,e])=>"<label>"+e+' <output id="'+n+'Val">'+(T[n]??75)+'%</output><input type="range" min="0" max="100" step="5" data-volume="'+n+'" value="'+(T[n]??75)+'"></label>').join("");function hl(n,e,t){let i=nn&&An(nn.card);T.mute||mp(vn[n].cat,e,i?Wi[i[4]]:t,(T.voice??75)/100,i?.length===7?ds(i[5]).pitch:j!=="model"&&V?Xt(V).pitch:1)}function Cn(n=590){if(!T.mute){if(V&&["pet","hello","name"].includes(n))return hl(V.b,In(V).endsWith("Baby"),V.trait);T.fx!==0&&oh(n,!1,(T.fx??75)/100)}}Ho.oninput=n=>{let e=n.target.dataset.volume;e&&(T[e]=+n.target.value,Oe("#"+e+"Val").textContent=T[e]+"%")};Ho.onchange=n=>{n.target.dataset.volume&&(dt(),Cn(n.target.dataset.volume==="voice"&&V?"pet":590))};function Gn(n="heart"){if(!T.quiet)for(let e=0;e<7;e++){let t=document.createElement("div");t.className="spark",t.innerHTML=$n(n),t.style.cssText="left:"+(19+Math.random()*58)+"%;top:"+(35+Math.random()*27)+"%;animation-delay:"+e*.063+"s",Vn.append(t),setTimeout(()=>t.remove(),1900)}}for(let n=0;n<23;n++){let e=document.createElement("i");e.className="snow",e.style.cssText="width:4px;height:4px;top:"+Math.random()*93+"%;left:"+Math.random()*99+"%;animation-delay:-"+Math.random()*6+"s",Vn.prepend(e)}var U=(n,e="",t="",i="")=>'<button class="'+i+'" data-a="'+n+'" aria-label="'+(e.replace(/<[^>]*>/g,"")||{sound:"\u0E40\u0E2A\u0E35\u0E22\u0E07",opts:"\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",back:"\u0E1B\u0E34\u0E14",mail:"\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22",moves:"\u0E0A\u0E27\u0E19\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19",places:"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E09\u0E32\u0E01",photo:"\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B",dress:"\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27"}[n]||n)+'">'+$n(t)+e+"</button>",En=(n,e,t)=>U(n,e,t,"big"),Oi=(n,e)=>U(n,"",e,"round"),qe=(...n)=>'<div class="row">'+n.join("")+"</div>",Pe=(...n)=>'<div class="stack">'+n.join("")+"</div>",Do=n=>'<div class="bottom">'+n+"</div>",ll=n=>'<div class="hint">'+n+"</div>",Co=n=>'<div class="title">'+n+"</div>",cl=n=>'<section class="sheet">'+n+"</section>",Ke=(n,e,t=!0)=>'<div class="dark"></div><section class="dialog">'+(t?U("back","","close","close"):"")+"<h2>"+n+"</h2>"+e+"</section>",No=n=>'<div class="bar">'+n+"</div>",zu=n=>'<div class="grid">'+n+"</div>",Io=n=>{T.phase=n,j="",dt(),ze()},Ue=n=>{j=n,ze()},In=n=>Ui[n.b]+"-"+(an(n)>=20&&!n.small?"Adult":"Baby"),O0=()=>h0(jd,T.pets.map(n=>n.b),T.miss),Mi,fl=!1,nn,Xd,Uo,Xi=location.hostname==="mochi-paws-27-k7m9.pluckytern2048.chatgpt.site";function _1(){let n=V.life,e=n?.count.indexOf(Math.max(...n.count));return Ke("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E02\u0E2D\u0E07 "+ot(V.name),Pe('<div class="paper">'+Du(V)+(n?" \xB7 \u0E0A\u0E2D\u0E1A"+To[e]+"\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14":"")+"</div>",U("pair","\u0E0A\u0E27\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E21\u0E32\u0E40\u0E25\u0E48\u0E19","paw"),...n?.logs.map(t=>"<small>"+new Date(t.time).toLocaleString("th-TH",{dateStyle:"short",timeStyle:"short"})+" \xB7 "+To[t.i]+(t.friend?" \u0E01\u0E31\u0E1A "+ot(t.friend):"")+"</small>")||["\u0E25\u0E2D\u0E07\u0E14\u0E39\u0E41\u0E25\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E04\u0E27\u0E32\u0E21\u0E17\u0E23\u0E07\u0E08\u0E33"]))}var eh=()=>T.family??={ids:[],links:{}},zo=()=>eh().ids.map(n=>T.pets.find(e=>e.petId===n)).filter(n=>n&&n!==V),dl=n=>eh().links[Ka(V,n)]||0,$u=null;function y1(){let n=zo();return Ke("\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E31\u0E27 \xB7 "+(1+n.length)+"/3",Pe(qe(U("studio","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","home","on")),"<small>"+ot(V.name)+" \u0E2D\u0E22\u0E39\u0E48\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2D\u0E35\u0E01 2 \u0E15\u0E31\u0E27</small>",...T.pets.map((e,t)=>{if(e===V)return"";let i=dl(e);return'<div class="paper">'+qe('<img width="58" src="'+In(e)+'.png">',"<div>"+ot(e.name)+"<br><small>"+vd(i)+" \xB7 "+i+" \u0E04\u0E23\u0E31\u0E49\u0E07</small></div>",U("join"+t,n.includes(e)?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E49\u0E2D\u0E07":"\u0E40\u0E02\u0E49\u0E32\u0E1A\u0E49\u0E32\u0E19","",n.includes(e)?"on":""))+(n.includes(e)?U("lead"+t,"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E2B\u0E25\u0E31\u0E01"):"")+"</div>"}),T.pets.length===1?"\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E32\u0E01\u0E01\u0E32\u0E0A\u0E32 \u0E41\u0E25\u0E49\u0E27\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E0A\u0E27\u0E19\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E19\u0E19\u0E30":"<small>\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19\u0E43\u0E0A\u0E49\u0E1E\u0E25\u0E31\u0E07\u0E15\u0E31\u0E27\u0E25\u0E30 8 \xB7 \u0E2A\u0E19\u0E34\u0E17\u0E02\u0E36\u0E49\u0E19\u0E17\u0E35\u0E48 2, 5 \u0E41\u0E25\u0E30 10 \u0E04\u0E23\u0E31\u0E49\u0E07</small>"))}function I0(n){vl(),T.family&&(T.family.ids=T.family.ids.map(e=>e===T.pets[n].petId?V.petId:e)),T.index=n,T.pets[n].tick=yt(),dt()}function v1(n){let e=T.pets[n],t=zo();if(!(!e||e===V)){if(t.includes(e))t.splice(t.indexOf(e),1);else if(t.length<2)t.push(e);else return ne("\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19");eh().ids=t.map(i=>i.petId),$u=null,dt(),ze()}}function P0(n,e=!1){let t=T.pets[n];if(!t||t===V)return;if(Math.min(t.stats[3],V.stats[3])<10)return ne("\u0E43\u0E2B\u0E49\u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48\u0E1E\u0E31\u0E01\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");Uo=5+((V.life?.count[5]||0)+(V.life?.count[6]||0)+(V.life?.count[7]||0))%3,Xd=t;for(let[s,r]of[[V,t],[t,V]])Lu(s,Uo,r.name),s.stats[1]=Math.min(100,s.stats[1]+12),s.stats[3]-=8,s.bond+=1;let i=Ka(V,t);if(eh().links[i]=dl(t)+1,e){$u={id:t.petId,kind:Uo,time:performance.now()},dt(),ze(),Gn(),Cn("pet"),ne(To[Uo]+" \xB7 "+vd(dl(t))+" \u2665 "+dl(t));return}dt(),Ue("duo"),Gn(),Cn("pet")}function M1(){return Ke(To[Uo],Pe('<div class="duo k'+Uo+'">'+[V,Xd].map(n=>'<img src="'+In(n)+'.png">').join("")+"</div>",ot(V.name)+" \xD7 "+ot(Xd.name),"<small>\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E02\u0E36\u0E49\u0E19 \xB7 \u0E1E\u0E25\u0E31\u0E07 \u22128 \xB7 \u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19 +1</small>",U("life","\u0E14\u0E39\u0E04\u0E27\u0E32\u0E21\u0E17\u0E23\u0E07\u0E08\u0E33","book")))}var B0=()=>/^#friend=([a-f0-9]{12})$/.exec(location.hash||"")?.[1]||"",qi=B0();function b1(){let n="/"+(qi?"#friend="+qi:"");return Ke("\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19",Pe("\u0E40\u0E25\u0E48\u0E19\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27\u0E44\u0E14\u0E49\u0E17\u0E31\u0E19\u0E17\u0E35 \u0E40\u0E0B\u0E1F\u0E08\u0E30\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49",'<a style="display:block;background:#a73441;color:white;border-radius:18px;padding:14px;pointer-events:auto" target="_top" href="/signin-with-chatgpt?return_to='+encodeURIComponent(n)+'">\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E14\u0E49\u0E27\u0E22 ChatGPT</a>',"<small>\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E43\u0E0A\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E0B\u0E1F \u0E01\u0E32\u0E23\u0E4C\u0E14\u0E41\u0E25\u0E30\u0E09\u0E32\u0E01\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E44\u0E14\u0E49\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E23\u0E31\u0E1A\u0E41\u0E25\u0E49\u0E27\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E04\u0E38\u0E13\u0E01\u0E14\u0E41\u0E0A\u0E23\u0E4C</small>",U("back","\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")))}async function S1(){let n=location.origin+"/#friend="+Mi.code;try{navigator.share?await navigator.share({title:"Mochi Paws",url:n}):(await navigator.clipboard.writeText(n),ne("\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27"))}catch(e){e.name!=="AbortError"&&prompt("\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E0A\u0E27\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19",n)}}addEventListener("hashchange",()=>{qi=B0(),qi&&ne("\u0E40\u0E1B\u0E34\u0E14\u0E2A\u0E21\u0E38\u0E14 \u2192 \u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E02\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")});function w1(){if(xs||Gs)return Ke("\u0E42\u0E2B\u0E21\u0E14\u0E2D\u0E2D\u0E1F\u0E44\u0E25\u0E19\u0E4C",Pe("\u0E22\u0E49\u0E32\u0E22\u0E40\u0E0B\u0E1F\u0E14\u0E49\u0E27\u0E22\u0E44\u0E1F\u0E25\u0E4C JSON \u0E01\u0E48\u0E2D\u0E19\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E1A\u0E31\u0E0D\u0E0A\u0E35",U("vault","\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E40\u0E0B\u0E1F","book"),U("webAccount","\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E2B\u0E25\u0E31\u0E01")));if(!Xi)return Ke("\u0E0A\u0E21\u0E23\u0E21\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",Pe("\u0E40\u0E02\u0E49\u0E32\u0E40\u0E27\u0E47\u0E1A\u0E2B\u0E25\u0E31\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E30\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E0B\u0E1F","<small>\u0E22\u0E49\u0E32\u0E22\u0E40\u0E0B\u0E1F\u0E1C\u0E48\u0E32\u0E19\u0E01\u0E32\u0E23\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32</small>",'<a href="https://mochi-paws-27-k7m9.pluckytern2048.chatgpt.site" target="_blank" rel="noopener">\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E1A\u0E31\u0E0D\u0E0A\u0E35 ChatGPT \u2197</a>'));if(!Mi?.joined)return Ke("\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",Pe("\u0E43\u0E0A\u0E49\u0E1A\u0E31\u0E0D\u0E0A\u0E35 ChatGPT \u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13\u0E43\u0E19\u0E40\u0E27\u0E47\u0E1A\u0E19\u0E35\u0E49","<small>\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E41\u0E25\u0E30\u0E09\u0E32\u0E01\u0E17\u0E35\u0E48\u0E04\u0E38\u0E13\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E41\u0E0A\u0E23\u0E4C \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E44\u0E14\u0E49\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32</small>",En("netJoin","\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E1A\u0E31\u0E0D\u0E0A\u0E35","paw")));let{friends:n,inbox:e,version:t,code:i}=Mi;return Ke("\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C",Pe('<small>\u0E23\u0E2B\u0E31\u0E2A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19</small><input readonly value="'+i+'" onclick="this.select()">',qe(U("shareFriend","\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E0A\u0E27\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","heart"),U("netInfo","\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A")),qe(U("netProfile","\u0E41\u0E0A\u0E23\u0E4C\u0E19\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E1A\u0E49\u0E32\u0E19"),Mi.sharing?U("netHide","\u0E2B\u0E22\u0E38\u0E14\u0E41\u0E0A\u0E23\u0E4C"):""),'<div class="paper">\u0E40\u0E0B\u0E1F\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27 \xB7 \u0E23\u0E38\u0E48\u0E19 '+t+"<br><small>"+(ht?"\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34":"\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E14\u0E49\u0E27\u0E22\u0E15\u0E19\u0E40\u0E2D\u0E07")+"</small>"+qe(U("netBackup","\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C"),t?U("netLoad","\u0E42\u0E2B\u0E25\u0E14\u0E40\u0E0B\u0E1F"):"")+"</div>",'<input placeholder="\u0E23\u0E2B\u0E31\u0E2A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 12 \u0E15\u0E31\u0E27" id="pid" value="'+(qi!==i?qi:"")+'" maxlength="12">',U("netInvite","\u0E2A\u0E48\u0E07\u0E04\u0E33\u0E02\u0E2D","paw"),...n.map((s,r)=>{let o=s.incoming&&s.outgoing,a=s.card?An(s.card)[0]:s.code;return'<div class="paper">'+ot(a)+"<br><small>"+(o?s.card?An(s.card).length===7?"\u0E1A\u0E49\u0E32\u0E19 3D":xr[s.room]:"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E41\u0E0A\u0E23\u0E4C\u0E1A\u0E49\u0E32\u0E19":s.incoming?"\u0E02\u0E2D\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19":"\u0E23\u0E2D\u0E15\u0E2D\u0E1A\u0E23\u0E31\u0E1A")+"</small>"+qe(...o?[s.card?U("house"+r,"\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21"):"",U("netHeart"+r,"\u0E2B\u0E31\u0E27\u0E43\u0E08"),U("netGift"+r,"\u0E02\u0E19\u0E21")]:s.incoming?[U("netInvite"+r,"\u0E23\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")]:[],U("netRemove"+r,"\u0E25\u0E1A"))+"</div>"}),"<b>\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22 \xB7 30 \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14</b><small>\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E41\u0E25\u0E30\u0E02\u0E19\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E15\u0E34\u0E01\u0E40\u0E01\u0E2D\u0E23\u0E4C \u0E2A\u0E48\u0E07\u0E44\u0E14\u0E49\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E27\u0E31\u0E19\u0E15\u0E48\u0E2D\u0E04\u0E19</small>",...e.map(s=>"<small>"+ot(s.sent)+" \xB7 "+ot(s.code)+" \u0E2A\u0E48\u0E07"+(s.kind==="gift"?"\u0E02\u0E19\u0E21 \u{1F361}":"\u0E2B\u0E31\u0E27\u0E43\u0E08 \u2665")+"</small>")))}async function k0(n){if(fl)return ne("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C");if(n==="netHide"&&!confirm("\u0E2B\u0E22\u0E38\u0E14\u0E41\u0E2A\u0E14\u0E07\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E41\u0E25\u0E30\u0E09\u0E32\u0E01\u0E41\u0E01\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E38\u0E01\u0E04\u0E19?"))return;if(!Xi)return Ue("online");let[,e,t]=n.match(/^net([A-Za-z]+)(\d*)$/),i=t?Mi.friends[+t].code:Oe("#pid")?.value.trim().toLowerCase();if(!(e==="Remove"&&!confirm("\u0E25\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E04\u0E33\u0E02\u0E2D\u0E19\u0E35\u0E49?"))&&!(e==="Profile"&&!confirm("\u0E41\u0E0A\u0E23\u0E4C\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2A\u0E31\u0E15\u0E27\u0E4C \u0E25\u0E31\u0E01\u0E29\u0E13\u0E30 DNA \u0E41\u0E25\u0E30\u0E1A\u0E49\u0E32\u0E19 3D \u0E17\u0E35\u0E48\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E15\u0E2D\u0E1A\u0E23\u0E31\u0E1A\u0E41\u0E25\u0E49\u0E27 \u0E23\u0E27\u0E21\u0E16\u0E36\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E2D\u0E19\u0E32\u0E04\u0E15?"))){fl=!0;try{let s=T.rev,r=await fetch("/api/club",{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(15e3),body:JSON.stringify({op:e.toLowerCase(),code:i,...e==="Backup"?{save:T,version:Mi.version}:e==="Profile"?{card:Bo(!0),room:Math.max(0,hs.indexOf(Vn.dataset.scene))}:{}})});if(r.status===401){Mi=null,["online","book"].includes(j)&&Ue("signin");return}let o=await r.json();if(!r.ok)return ne(o.error||"\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49");if(j!=="online"&&j!=="book")return;e==="Invite"&&qi===i&&(qi="",history.replaceState(null,"",location.pathname)),Mi=o,Ue("online"),o.result&&ne(o.result)}catch{ne("\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}finally{fl=!1}}}setInterval(()=>{if(Vi||!V||j||T.phase!=="home"||qt||T.quiet||document.hidden||yt()-(V.called||V.life?.logs[0]?.time||V.date)<18e4)return;V.called=yt(),dt();let n=Du(V);Os(n==="\u0E07\u0E48\u0E27\u0E07\u0E08\u0E31\u0E07"?"yawn":"love"),Cn("pet"),ne(V.name+" \xB7 "+T.player+" "+(n==="\u0E2D\u0E32\u0E23\u0E21\u0E13\u0E4C\u0E14\u0E35"?"\u0E21\u0E32\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E19\u0E40\u0E16\u0E2D\u0E30":n))},15e3);function vl(){if(V=T.pets[T.index],wr(T),V){let n=Math.min(12,Math.max(0,yt()-V.tick)/36e5);V.stats=V.stats.map((e,t)=>Math.max(Math.min(20,e),e-n*(t?2:3))),V.tick=Math.max(V.tick,yt())}}var zd=["food","pet","wash","sleep","ball"],L0=us.map(n=>n[0]),iE=us.map(n=>n[2]),T1=()=>'<div class="paper">'+$n("mail")+"<h2>\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48 2027</h2><p>\u0E16\u0E36\u0E07 "+ot(T.player)+"<br>\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19\u0E21\u0E32\u0E2D\u0E35\u0E01\u0E1B\u0E35\u0E19\u0E30 \u0E1B\u0E35\u0E19\u0E35\u0E49\u0E02\u0E2D\u0E43\u0E2B\u0E49\u0E21\u0E35\u0E27\u0E31\u0E19\u0E14\u0E35 \u0E46 \u0E40\u0E22\u0E2D\u0E30\u0E02\u0E36\u0E49\u0E19 \u0E41\u0E25\u0E49\u0E27\u0E16\u0E49\u0E32\u0E27\u0E31\u0E19\u0E44\u0E2B\u0E19\u0E40\u0E2B\u0E19\u0E37\u0E48\u0E2D\u0E22 \u0E41\u0E27\u0E30\u0E21\u0E32\u0E19\u0E31\u0E48\u0E07\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A "+ot(T.pets[0].name)+" \u0E44\u0E14\u0E49\u0E40\u0E2A\u0E21\u0E2D</p>\u0E08\u0E32\u0E01 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E2D\u0E07\u0E41\u0E01</div>",ii=null,Hi=0,Oo=[],qd=-1,ju,Yd=0,Lo=0,ul=-1,z0=0;function Er(n){return'<span class="portrait"><img width="66" src="'+In(n)+'.png"><b>'+ot(n.name)+"</b><small>"+_n[n.b]+" \xB7 "+Ju(n)+" \xB7 Lv."+an(n)+"</small></span>"}function A1(){let n=T.nest,e=T.pets,t=U("kin"+T.index,"\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25","book");if(n){let r=Math.max(0,Math.ceil((n.ready-yt())/1e3));return Ke("\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25",Pe(qe(...n.origin.ids.map(o=>Er(e.find(a=>a.petId===o)))),'<div class="nestCard">'+$n("heart")+"<h3>"+(r?"\u0E23\u0E2D\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E43\u0E2B\u0E21\u0E48":"\u0E19\u0E49\u0E2D\u0E07\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27")+'</h3><b id="nestTime">'+Math.floor(r/60)+":"+String(r%60).padStart(2,"0")+"</b></div>",r?n.held?"\u0E01\u0E2D\u0E14\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19 +5":U("nestHug","\u0E01\u0E2D\u0E14\u0E19\u0E49\u0E2D\u0E07 \xB7 \u0E25\u0E14\u0E40\u0E27\u0E25\u0E32 1 \u0E19\u0E32\u0E17\u0E35","heart","on"):En("nestTake","\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D","paw"),"<small>\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E23\u0E2D\u0E44\u0E14\u0E49</small>",t))}let i=e[Lo],s=e[ul];return s?Ke("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E39\u0E48",Pe(qe(Er(i),Er(s)),'<div class="nestCard">'+[i,s].map(r=>ot(r.name)+" \xB7 "+vu[Xt(r).fur]+" \xB7 \u0E15\u0E32"+yu[Xt(r).eye]).join("<br>")+"</div>","\u0E25\u0E39\u0E01\u0E08\u0E30\u0E44\u0E14\u0E49\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E02\u0E2D\u0E07\u0E1E\u0E48\u0E2D\u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E21\u0E48 \u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E1E\u0E34\u0E40\u0E28\u0E29 5% \u0E44\u0E14\u0E49\u0E02\u0E19\u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32\u0E41\u0E25\u0E30\u0E15\u0E32\u0E41\u0E2A\u0E07\u0E14\u0E32\u0E27","<small>\u0E23\u0E2D 5 \u0E19\u0E32\u0E17\u0E35 \xB7 \u0E21\u0E35 "+T.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</small>",U("nestStart","\u0E40\u0E23\u0E34\u0E48\u0E21\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25 \xB7 "+ol+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","heart","on"),U("nestMenu","\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E04\u0E39\u0E48"))):Ke("\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48 \xB7 \u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25",Pe(qe(U("nestPrev","\u2039"),Er(i),U("nestNext","\u203A")),"<small>Lv.20 \u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48 \xB7 \u0E1C\u0E39\u0E49\u0E01\u0E31\u0E1A\u0E40\u0E21\u0E35\u0E22 \xB7 \u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19 2 \u0E04\u0E23\u0E31\u0E49\u0E07<br>\u0E02\u0E49\u0E32\u0E21\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E44\u0E14\u0E49\u0E43\u0E19\u0E01\u0E25\u0E38\u0E48\u0E21\u0E2B\u0E21\u0E32\u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E21\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19</small>",qe(t,U("studio","\u0E44\u0E1B\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19","home")),e.length===1?"\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E32\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30":"",...e.map((r,o)=>{if(r===i)return"";let a=Nu(T,i,r);return'<button class="matchPet '+(a?"":"on")+'" data-a="nestPair'+o+'"><img width="48" src="'+In(r)+'.png"><span>'+ot(r.name)+" \xB7 "+Ju(r)+" \xB7 Lv."+an(r)+"<small>"+_n[r.b]+" \xB7 "+(a||"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E39\u0E48\u0E19\u0E35\u0E49")+"</small></span></button>"})))}function E1(){let n=T.pets[z0],e=n.origin,t=Xt(n),i=r=>U("kin"+T.pets.indexOf(r),ot(r.name)+" \xB7 "+_n[r.b]),s=T.pets.filter(r=>r.origin?.ids.includes(n.petId));return Ke("\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25",Pe(e?qe(...e.ids.map(r=>i(T.pets.find(o=>o.petId===r)))):"\u0E23\u0E38\u0E48\u0E19\u0E15\u0E31\u0E49\u0E07\u0E15\u0E49\u0E19",e?"\u2193":"",Er(n),'<div class="nestCard">'+(e?.rare?"\u2605 \u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29<br>":"")+vu[t.fur]+" \xB7 \u0E15\u0E32"+yu[t.eye]+" \xB7 "+n.trait+"</div>",s.length?"\u0E25\u0E39\u0E01\u0E02\u0E2D\u0E07\u0E19\u0E49\u0E2D\u0E07 \u2193":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E25\u0E39\u0E01",...s.map(i),U("nestMenu","\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25","heart")))}setInterval(()=>{if(j!=="nest"||!T.nest||document.hidden)return;let n=Oe("#nestTime"),e=Math.max(0,Math.ceil((T.nest.ready-yt())/1e3));if(n){if(!e&&n.textContent!=="0:00")return ze();n.textContent=Math.floor(e/60)+":"+String(e%60).padStart(2,"0")}},1e3);function R1(n){if(n.startsWith("kin"))return z0=+n.slice(3),Ue("lineage");if(n==="nestMenu")return j!=="nest"&&(Lo=T.index),ul=-1,Ue("nest");if(j!=="nest")return;if(n==="nestPrev"||n==="nestNext")return Lo=(Lo+T.pets.length+(n==="nestNext"?1:-1))%T.pets.length,ze();if(n.startsWith("nestPair")){let t=+n.slice(8),i=Nu(T,T.pets[Lo],T.pets[t]);return i?ne(i):(ul=t,ze())}if(Vi||Pn||Ln)return ne("\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");let e=structuredClone(T);if(n==="nestStart"){if(!_0(T,T.pets[Lo],T.pets[ul],yt()))return ne(T.coins<ol?"\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E44\u0E21\u0E48\u0E1E\u0E2D":"\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E04\u0E39\u0E48\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}else if(n==="nestHug"&&T.nest&&!T.nest.held&&yt()<T.nest.ready)T.nest.held=!0,T.nest.ready-=6e4;else if(n!=="nestTake"||!y0(T,yt()))return ze();if(!dt("\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E1B\u0E25\u0E07\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25"))return T=e,V=T.pets[T.index],ne("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27");ul=-1,Ue(n==="nestTake"?"":"nest"),Gn()}function C1(){let n=Xt(V),e=[["\u0E19\u0E34\u0E2A\u0E31\u0E22",V.trait+" \xB7 "+qg[n.second]],["\u0E40\u0E09\u0E14\u0E02\u0E19",vu[n.fur]],["\u0E14\u0E27\u0E07\u0E15\u0E32",yu[n.eye]],["\u0E23\u0E39\u0E1B\u0E23\u0E48\u0E32\u0E07",["\u0E08\u0E34\u0E4B\u0E27","\u0E1E\u0E2D\u0E14\u0E35","\u0E15\u0E31\u0E27\u0E42\u0E15"][n.size]],["\u0E40\u0E2A\u0E35\u0E22\u0E07",["\u0E17\u0E38\u0E49\u0E21","\u0E19\u0E38\u0E48\u0E21","\u0E01\u0E25\u0E32\u0E07","\u0E43\u0E2A","\u0E2A\u0E39\u0E07"][n.tone]],["\u0E0A\u0E2D\u0E1A\u0E01\u0E34\u0E19",Wa[n.food]],["\u0E44\u0E21\u0E48\u0E04\u0E48\u0E2D\u0E22\u0E0A\u0E2D\u0E1A",Wa[n.avoid]],["\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21\u0E42\u0E1B\u0E23\u0E14",Xg[n.hobby]]];return Ke("DNA \xB7 "+ot(V.name),Pe(V.edition!=null?"\u2605 "+_r[V.edition][1]+" \xB7 \u0E25\u0E34\u0E21\u0E34\u0E40\u0E15\u0E47\u0E14":"",'<div class="genes">'+e.map(([t,i])=>"<div><small>"+t+"</small><b>"+i+"</b></div>").join("")+"</div>","<small>\u0E23\u0E2B\u0E31\u0E2A "+n.n.toString(16).toUpperCase().padStart(8,"0")+" \xB7 \u0E40\u0E21\u0E19\u0E39\u0E42\u0E1B\u0E23\u0E14 +5 XP \xB7 \u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21\u0E42\u0E1B\u0E23\u0E14 +3 XP</small>",U("kin"+T.index,"\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25","book"),qe(U("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound"),U("meals","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E2B\u0E32\u0E23","food"))))}function I1(){let n=Xt(V);return Ke("\u0E04\u0E23\u0E31\u0E27\u0E02\u0E2D\u0E07 "+ot(V.name),Pe(zu(Wa.map((e,t)=>U("meal"+t,e+"<small>"+(t===n.food?"\u0E0A\u0E2D\u0E1A\u0E21\u0E32\u0E01 +5 XP":t===n.avoid?"\u0E44\u0E21\u0E48\u0E04\u0E48\u0E2D\u0E22\u0E0A\u0E2D\u0E1A":"\u0E2D\u0E34\u0E48\u0E21 +30")+"</small>",t===n.food?"heart":"food","tile")).join("")),"<small>\u0E40\u0E21\u0E19\u0E39\u0E43\u0E19\u0E40\u0E01\u0E21 \xB7 \u0E43\u0E2B\u0E49\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E44\u0E14\u0E49\u0E17\u0E38\u0E01\u0E40\u0E21\u0E19\u0E39</small>"))}function P1(n){let e=j==="arrange",t=ii?.slots[Hi],i=ii||T.house||vo(),s=n?"\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07 "+ot(n[0]):e?"\u0E08\u0E31\u0E14\u0E1A\u0E49\u0E32\u0E19 \xB7 "+Xa[i.theme]:"\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07 "+ot(V.name),r=No(U("back",e?"\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01":n?"\u0E01\u0E25\u0E31\u0E1A\u0E0A\u0E21\u0E23\u0E21":"\u0E01\u0E25\u0E31\u0E1A","back")+'<b class="houseTitle">'+s+"</b>"+(e?U("keepHome","\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","","on"):n?U("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound"):U("arrange","\u0E08\u0E31\u0E14\u0E1A\u0E49\u0E32\u0E19","home","on"))),o=qe(U("orbitL","\u21B6 \u0E0B\u0E49\u0E32\u0E22"),U("orbitR","\u0E02\u0E27\u0E32 \u21B7"));if(!e&&!n){let a=zo();return r+Do(Pe('<div class="houseTitle">'+(a.length?"\u0E41\u0E15\u0E30\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19":"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E40\u0E14\u0E34\u0E19 \xB7 \u0E41\u0E15\u0E30\u0E40\u0E15\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E49\u0E19\u0E2D\u0E19")+"</div>",a.length?qe(...a.map(l=>U("duet"+T.pets.indexOf(l),ot(l.name)+" \u2665 "+dl(l),"","on"))):"",qe(U("orbitL","\u21B6"),U("family","\u0E04\u0E23\u0E2D\u0E1A\u0E04\u0E23\u0E31\u0E27 "+(1+a.length)+"/3","paw"),U("orbitR","\u21B7"))))}return e?r+'<div class="roomHint"><span>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E02\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E25\u0E32\u0E01\u0E22\u0E49\u0E32\u0E22 \xB7 \u0E01\u0E25\u0E32\u0E07\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E27\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07</span></div>'+cl('<div class="rail" id="catalogue">'+Mu.map((a,l)=>U("furn"+l,a+"<small>"+(i.slots[l]<0?"\u0E43\u0E19\u0E04\u0E25\u0E31\u0E07":"\u0E27\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27")+"</small>","",Hi===l?"on":"")).join("")+"</div>"+qe(U("rotateProp","\u0E2B\u0E21\u0E38\u0E19"),U("dyeProp",t<0?"\u0E2A\u0E35":gd[Mo(t)]),U("shelve","\u0E40\u0E01\u0E47\u0E1A"),U("undoProp","\u0E22\u0E49\u0E2D\u0E19"))+qe(U("orbitL","\u21B6"),U("themeRoom","\u0E18\u0E35\u0E21 "+Xa[i.theme]),U("orbitR","\u21B7"))):r+Do(Pe('<div class="houseTitle">\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E40\u0E14\u0E34\u0E19 \xB7 \u0E41\u0E15\u0E30\u0E40\u0E15\u0E35\u0E22\u0E07\u0E43\u0E2B\u0E49\u0E19\u0E2D\u0E19</div>',o))}function Zd(n){let e=structuredClone(ii);if(n(e)===!1||!Ya(e))return ne("\u0E0A\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E27\u0E32\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E25\u0E2D\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E2D\u0E37\u0E48\u0E19");Oo.push(ii),Oo.length>32&&Oo.shift(),ii=e,ze()}function L1(n){if(n==="orbitL"||n==="orbitR"){c0(n==="orbitL"?-.24:.24);return}if(n==="arrange")return ii=structuredClone(T.house||vo()),Oo=[],Hi=0,Yd=0,Ue("arrange");if(j!=="arrange")return;if(n==="back")return ii=null,Ue("studio");if(n==="keepHome"){let t=T.house;if(T.house=ii,!dt("\u0E01\u0E48\u0E2D\u0E19\u0E08\u0E31\u0E14\u0E1A\u0E49\u0E32\u0E19"))return T.house=t,ne("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E0B\u0E1F");ii=null,Ue("studio"),ne("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27");return}if(n.startsWith("furn"))return Hi=Number(n.slice(4)),ze();if(n==="themeRoom")return Zd(t=>t.theme=(t.theme+1)%Xa.length);if(n==="undoProp")return Oo.length?(ii=Oo.pop(),ze()):ne("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E41\u0E01\u0E49\u0E44\u0E02");let e=ii.slots[Hi];if(e<0)return ne("\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E32\u0E07\u0E01\u0E48\u0E2D\u0E19");Zd(t=>{t.slots[Hi]=n==="rotateProp"?xd(mn(e),(qa(e)+1)%4,Mo(e)):n==="dyeProp"?xd(mn(e),qa(e),(Mo(e)+1)%gd.length):-1})}var zt=-1,si=!1,Gi=[],pl=0,Hu=!1,H0="",tp=0,np=0,ml=new Set,Kd=-1,th=()=>j==="city"&&zt<0;function V0(){return(yt()<np?Su[tp]+" ":"")+(si?Gi.length?Gi.slice(0,2).map(n=>n.name+(Su[n.pose?.[2]]||"")).join(" \xB7 "):"\u0E23\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07":"\u0E25\u0E32\u0E01\u0E08\u0E2D\u0E22 \xB7 \u0E41\u0E15\u0E30\u0E17\u0E32\u0E07\u0E40\u0E14\u0E34\u0E19 \xB7 \u0E43\u0E0A\u0E49\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23")}function G0(){return T.town.trip?.date!==Ot()&&(T.town.trip={date:Ot(),mask:0}),T.town.trip}function D1(){if(!th()||document.hidden)return;let[n,e]=nl(),t=wu(n,e),i=Oe("#tourInfo");if(i&&(i.textContent=(t===3?"\u0E16\u0E49\u0E33\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E25\u0E31\u0E1A":Ja[t]||"Mochi Town")+" \xB7 "+V0()),t===Kd||(Kd=t,t<0))return;let s=G0(),r=1<<t;if(s.mask&r)return;let o=s.mask;s.mask|=r;let a=t===3?10:(s.mask&7)===7?30:0;if(T.coins+=a,!dt())return T.coins-=a,s.mask=o,ne("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");ne((t===3?"\u0E1E\u0E1A\u0E16\u0E49\u0E33\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E25\u0E31\u0E1A":Ja[t])+(a?" \xB7 +"+a+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D":" \xB7 \u0E40\u0E01\u0E47\u0E1A\u0E15\u0E23\u0E32\u0E41\u0E25\u0E49\u0E27")),Gn()}setInterval(D1,350);function N1(){if(ml.clear(),j!=="city")return;wo(0,0);let n=Oe("#townPad");if(!n||!th())return;function e(t){let i=n.getBoundingClientRect(),s=t.clientX-i.left-i.width/2,r=t.clientY-i.top-i.height/2,o=Math.max(24,Math.hypot(s,r));n.firstElementChild.style.transform="translate("+24*s/o+"px,"+24*r/o+"px)",wo(s/o,r/o)}n.onpointerdown=t=>{n.setPointerCapture(t.pointerId),e(t)},n.onpointermove=t=>{n.hasPointerCapture(t.pointerId)&&e(t)},n.onpointercancel=n.onlostpointercapture=()=>{wo(0,0),n.firstElementChild.style.transform=""}}var Hd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],w:[0,-1],a:[-1,0],s:[0,1],d:[1,0]};function W0(n){if(!th()||!Object.hasOwn(Hd,n.key))return;n.preventDefault(),n.type==="keydown"?ml.add(n.key):ml.delete(n.key);let e=0,t=0;for(let i of ml)e+=Hd[i][0],t+=Hd[i][1];wo(e,t)}addEventListener("keydown",W0);addEventListener("keyup",W0);addEventListener("blur",()=>{ml.clear(),th()&&wo(0,0)});function U1(){let n=Oe("#stage"),e=document.createElement("canvas");e.width=n.width,e.height=n.height;let t=e.getContext("2d");t.fillStyle=Vn.classList.contains("night")?"#272349":"#afe1ff",t.fillRect(0,0,e.width,e.height),t.drawImage(n,0,0),t.fillStyle="#472943",t.fillRect(0,e.height*.89,e.width,e.height*.11),t.fillStyle="#fff4d0",t.textAlign="center",t.font="bold "+Math.round(Math.min(e.width*.05,e.height*.055))+"px m",t.fillText(V.name+" \xB7 "+(Ja[wu(...nl())]||(wu(...nl())===3?"\u0E16\u0E49\u0E33\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E25\u0E31\u0E1A":"Mochi Town")),e.width/2,e.height*.96,e.width*.92),lp(e.toDataURL(),"MochiTown.png")}function ip(){si&&(si=!1,pl++,Gi=[],Rr("leaveTown").catch(()=>{}))}async function Jd(){if(Hu||!si||j!=="city"||document.hidden)return;let n=pl;Hu=!0;try{let e=await Rr("town",{card:Bo(),pose:[...nl(),yt()<np?tp:0]});if(n!==pl)return;Gi=e.visitors.map(({code:t,pet:i,pose:s})=>{let[r,o,a,,l]=An(i);return{name:r,pose:s,id:t,key:Ui[o]+(a?"-Adult":"-Baby"),trait:Wi[l],items:[],g:null}}),o0(Gi.slice(0,2)),zt===4&&Oe("#listFriends")?.textContent!==Gi.map(t=>t.id).join(",")&&ze()}catch(e){if(n!==pl)return;ip(),ze(),e.message==="signin"?Ue("signin"):ne("\u0E40\u0E02\u0E49\u0E32\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \xB7 \u0E15\u0E23\u0E27\u0E08\u0E40\u0E04\u0E23\u0E37\u0E2D\u0E02\u0E48\u0E32\u0E22\u0E41\u0E25\u0E30\u0E2A\u0E21\u0E31\u0E04\u0E23\u0E17\u0E35\u0E48 \u0E2A\u0E21\u0E38\u0E14 \u2192 \u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C")}finally{Hu=!1}}setInterval(()=>{j!=="city"||document.hidden||(si&&Jd(),H0!==JSON.stringify(Ud(yt()))&&ze())},2e3);var Hs=0,zs=-1,yl=()=>T.pets.filter(n=>n.work?.active&&ks(n.work.active)<=yt()).length,sp=()=>yl()?"\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19 "+yl():"\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E07\u0E32\u0E19";function X0(){if(document.hidden)return;if(j==="city"||j==="book"){let r=Oe('button[data-a="jobs"]');r&&r.lastChild?.nodeType===3&&(r.lastChild.nodeValue=sp());return}if(j!=="jobs")return;let n=T.pets[Hs]?.work?.active,e=Oe("#remaining");if(!n||!e)return;let t=Math.max(0,Math.ceil((ks(n)-yt())/1e3));e.textContent=t?"\u0E40\u0E2B\u0E25\u0E37\u0E2D "+Math.floor(t/60)+" \u0E19\u0E32\u0E17\u0E35 "+t%60+" \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35":"\u0E08\u0E1A\u0E01\u0E30\u0E41\u0E25\u0E49\u0E27";let i=Oe("#shiftProgress"),s=Oe("#claimPay");i&&(i.value=Math.max(0,Math.min(1,(yt()-n.start)/(ks(n)-n.start)))),s&&(s.disabled=t>0)}setInterval(X0,1e3);function F1(){let n=T.pets[Hs],e=Eo(n),t=e.active,i=Xt(n).hobby,s=qe(U("wkPrev","\u2039"),'<img width="62" src="'+In(n)+'.png"><div><b>'+ot(n.name)+"</b><br><small>\u0E1E\u0E25\u0E31\u0E07 "+Math.floor(n.stats[3])+"/100 \xB7 "+(Hs+1)+"/"+T.pets.length+"</small></div>",U("wkNext","\u203A")),r='<div class="payline">'+$n("coin")+" \u0E21\u0E35 "+T.coins+" \xB7 \u0E19\u0E49\u0E2D\u0E07\u0E2B\u0E32\u0E44\u0E14\u0E49 "+e.income+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</div>";function o(l){let c=e.done[l],u=Ao(c);return Fd[u]+" \xB7 "+c+" \u0E01\u0E30"+(u<3?" \xB7 \u0E2D\u0E35\u0E01 "+(Od[u+1]-c)+" \u0E01\u0E30\u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E31\u0E49\u0E19":" \xB7 \u0E02\u0E31\u0E49\u0E19\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14")}let a;if(t){let l=t.job;a='<div class="paper">'+Pe("<b>"+Fi[l][0]+"</b>",o(l),Fi[l][1],'<progress id="shiftProgress" max="1"></progress><b id="remaining"></b>','<button id="claimPay" class="on" data-a="wkClaim" disabled>\u0E23\u0E31\u0E1A\u0E04\u0E48\u0E32\u0E08\u0E49\u0E32\u0E07 '+Fu(n,l,t.slot)+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</button>","<small>\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E14\u0E49 \xB7 \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E01\u0E30\u0E43\u0E2B\u0E21\u0E48</small>")+"</div>"}else if(zs>=0){let l=zs;a=Pe("<b>"+Fi[l][0]+" \xB7 "+Fi[l][1]+"</b>",o(l),"<small>\u0E42\u0E1A\u0E19\u0E31\u0E2A\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07 +"+20*Ao(e.done[l])+"%"+(i===l?" \xB7 \u0E07\u0E32\u0E19\u0E16\u0E19\u0E31\u0E14 +10%":"")+" \u0E23\u0E27\u0E21\u0E43\u0E19\u0E04\u0E48\u0E32\u0E08\u0E49\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27</small>",...Bs.map(([c,u],h)=>U("wkStart"+h,c+" \u0E19\u0E32\u0E17\u0E35 \xB7 \u0E1E\u0E25\u0E31\u0E07 \u2212"+u+" \xB7 "+Fu(n,l,h)+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","coin",n.stats[3]>=u?"on":"")),ll("\u0E41\u0E15\u0E30\u0E01\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E23\u0E34\u0E48\u0E21\u0E07\u0E32\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E31\u0E01\u0E1E\u0E25\u0E31\u0E07\u0E17\u0E31\u0E19\u0E17\u0E35"),U("wkList","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E0A\u0E35\u0E1E\u0E2D\u0E37\u0E48\u0E19"))}else a=Pe(...Fi.map(([l,,c],u)=>U("wkPick"+u,"<span>"+l+(u===i?" \xB7 \u0E16\u0E19\u0E31\u0E14 +10%":"")+"<small>"+o(u)+"</small></span>",c,"jobpost"+(u===i?" on":""))));return Ke("\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E07\u0E32\u0E19",Pe(s,r,a,yl()?U("wkReady","\u0E14\u0E39\u0E19\u0E49\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E08\u0E1A\u0E01\u0E30\u0E41\u0E25\u0E49\u0E27 \xB7 "+yl()):"",U("city","\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E2D\u0E07")))}function O1(n){if(n==="jobs")return Hs=yl()?T.pets.findIndex(o=>o.work?.active&&ks(o.work.active)<=yt()):T.index,zs=-1,Ue("jobs");if(n==="back"&&zs>=0&&!Eo(T.pets[Hs]).active&&(n="wkList"),n==="back")return rp("city");if(n==="wkPrev"||n==="wkNext"||n==="wkReady"){let o=T.pets.findIndex(a=>a.work?.active&&ks(a.work.active)<=yt());return Hs=n==="wkReady"&&o>=0?o:(Hs+(n==="wkPrev"?-1:1)+T.pets.length)%T.pets.length,zs=-1,ze()}if(n==="wkList"||n.startsWith("wkPick"))return zs=n==="wkList"?-1:+n.slice(6),ze();if(Pn||Vi||Ln)return ne("\u0E15\u0E49\u0E2D\u0E07\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E01\u0E21\u0E44\u0E14\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E07\u0E32\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19");vl();let e=T.pets[Hs],t=structuredClone(e.work),i=e.stats[3],s=T.coins,r;if(n==="wkClaim"){let o=T0(T,e,yt());if(!o)return ne("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07\u0E40\u0E27\u0E25\u0E32\u0E2B\u0E23\u0E37\u0E2D\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19\u0E41\u0E25\u0E49\u0E27");r="+"+o.amount+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"+(o.promotion?" \xB7 \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E02\u0E31\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19"+o.promotion:"")}else if(n.startsWith("wkStart")){if(!w0(e,zs,+n.slice(7),yt()))return ne("\u0E15\u0E23\u0E27\u0E08\u0E1E\u0E25\u0E31\u0E07\u0E41\u0E25\u0E30\u0E01\u0E30\u0E17\u0E35\u0E48\u0E01\u0E33\u0E25\u0E31\u0E07\u0E17\u0E33\u0E2D\u0E22\u0E39\u0E48");r="\u0E40\u0E23\u0E34\u0E48\u0E21\u0E07\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27"}else return;if(!dt("\u0E01\u0E48\u0E2D\u0E19\u0E17\u0E33\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E07\u0E32\u0E19"))return e.work=t,e.stats[3]=i,T.coins=s,ne("\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27");zs=-1,ze(),ne(r)}function B1(n){H0=JSON.stringify(n);let e=No(U("back","\u0E01\u0E25\u0E31\u0E1A")+'<b class="houseTitle">Mochi Town</b>'+U("ctLive",si?"\u0E0B\u0E48\u0E2D\u0E19\u0E15\u0E31\u0E27":"\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","heart",si?"on":"")),t='<div class="roomHint"><span>'+(n.night?"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19")+" \xB7 "+(n.rain?"\u0E1D\u0E19\u0E42\u0E1B\u0E23\u0E22":"\u0E1F\u0E49\u0E32\u0E43\u0E2A")+" \xB7 "+T.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</span></div>",i='<div id="explorer"><div id="tourInfo">'+ot(V0())+'</div><div class="townTools"><div id="townPad" aria-label="\u0E08\u0E2D\u0E22\u0E40\u0E14\u0E34\u0E19"><i></i></div>'+Pe(qe(U("ctGo5","\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08"),U("ctGo6","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48","","on")),qe(U("ctGo7","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22"),U("ctSnap","\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B")))+"</div></div>";if(zt<0)return e+t+i;let s=()=>"<small>\u0E21\u0E35 "+T.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</small>",r;if(zt===0&&(r=Pe("\u0E1E\u0E32\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19\u0E23\u0E31\u0E1A 15 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E41\u0E25\u0E30\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02 +10 \u0E27\u0E31\u0E19\u0E25\u0E30\u0E04\u0E23\u0E31\u0E49\u0E07",U("ctWalk",T.town.walk===+Ot().replaceAll("-","")?"\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49":"\u0E1E\u0E32\u0E44\u0E1B\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19","paw"))),zt===1&&(r=Pe(s(),U("dress","\u0E23\u0E49\u0E32\u0E19\u0E40\u0E2A\u0E37\u0E49\u0E2D\u0E1C\u0E49\u0E32","hat"),"<b>\u0E23\u0E49\u0E32\u0E19\u0E40\u0E1F\u0E2D\u0E23\u0E4C\u0E19\u0E34\u0E40\u0E08\u0E2D\u0E23\u0E4C \xB7 \u0E1E\u0E23\u0E21\u0E1A\u0E49\u0E32\u0E19 3D</b>",...Uu.map((o,a)=>U("ctRug"+a,o+" \xB7 "+(T.town.rug===a?"\u0E43\u0E0A\u0E49\u0E2D\u0E22\u0E39\u0E48":T.town.rugs.includes(a)?"\u0E1B\u0E39\u0E1E\u0E23\u0E21":"\u0E0B\u0E37\u0E49\u0E2D 65 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"),"",T.town.rug===a?"on":"")),U("studio","\u0E14\u0E39\u0E1A\u0E49\u0E32\u0E19","home"))),zt===2&&(r=Pe(s(),"\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E42\u0E1B\u0E23\u0E14\u0E02\u0E2D\u0E07 "+ot(V.name)+" \xB7 "+Wa[Xt(V).food],U("ctEat","\u0E2D\u0E34\u0E48\u0E21 +25 \xB7 \u0E1E\u0E25\u0E31\u0E07 +15 \xB7 10 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","food"))),zt===3&&(r=Pe(U("mini0","\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34 \xB7 30 \u0E27\u0E34","basket"),U("mini1","\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \xB7 45 \u0E27\u0E34","play"))),zt===4&&(r=Pe('<span hidden id="listFriends">'+Gi.map(o=>o.id).join(",")+"</span>",U("studio","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19 3D","home"),U("ctNet","\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E41\u0E0A\u0E23\u0E4C\u0E44\u0E27\u0E49","heart"),"<small>\u0E01\u0E32\u0E23\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E2A\u0E14\u0E07\u0E19\u0E49\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E25\u0E32\u0E19\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E01\u0E31\u0E19\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 2 \u0E15\u0E31\u0E27 \xB7 \u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E17\u0E38\u0E01 2 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35</small>",...Gi.map(o=>qe(ot(o.name),U("ctHeart"+o.id,"\u0E2A\u0E48\u0E07\u0E43\u0E08","heart"))))),zt===5){let o=G0();r=Pe('<div class="nestCard">\u0E21\u0E30\u0E25\u0E34 \xB7 \u0E44\u0E01\u0E14\u0E4C\u0E01\u0E23\u0E30\u0E15\u0E48\u0E32\u0E22<br>\u0E44\u0E1B\u0E04\u0E23\u0E1A 3 \u0E08\u0E38\u0E14 \u0E23\u0E31\u0E1A 30 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E27\u0E31\u0E19\u0E25\u0E30\u0E04\u0E23\u0E31\u0E49\u0E07<br>\u0E25\u0E2D\u0E07\u0E2B\u0E32\u0E04\u0E23\u0E34\u0E2A\u0E15\u0E31\u0E25\u0E17\u0E32\u0E07\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01\u0E40\u0E09\u0E35\u0E22\u0E07\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E14\u0E49\u0E27\u0E22\u0E19\u0E30</div>',...Ja.map((a,l)=>U("ctRoute"+l,(o.mask&1<<l?"\u2713 ":"\u0E44\u0E1B ")+a+" \xB7 "+["\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01","\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01","\u0E43\u0E15\u0E49"][l])),U("ctHome","\u0E01\u0E25\u0E31\u0E1A\u0E25\u0E32\u0E19\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07"))}return zt===6&&(r=Pe(U("ffFair","\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25 \xB7 \u0E15\u0E25\u0E32\u0E14 \xB7 \u0E41\u0E02\u0E48\u0E07\u0E02\u0E31\u0E19","gift","on"),...Nd.map((o,a)=>U("ctGo"+a,o)),U("jobs",sp(),"coin","on"),U("ctHome","\u0E01\u0E25\u0E31\u0E1A\u0E25\u0E32\u0E19\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07"))),zt===7&&(r=Pe(si?"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E08\u0E30\u0E40\u0E2B\u0E47\u0E19\u0E2D\u0E35\u0E42\u0E21\u0E08\u0E34\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13":"\u0E40\u0E1B\u0E34\u0E14\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E2D\u0E35\u0E42\u0E21\u0E08\u0E34\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07",qe(...Su.slice(1).map((o,a)=>U("ctSay"+a,o))),si?"":U("ctLive","\u0E1E\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19"))),Ke([...Nd,"\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E21\u0E37\u0E2D\u0E07","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22"][zt],Pe(r,U("ctMap","\u0E01\u0E25\u0E31\u0E1A\u0E25\u0E32\u0E19\u0E01\u0E25\u0E32\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07")))}function rp(n){if(n==="city")return Kd=-1,zt=-1,T.town??={rugs:[0],rug:0,walk:0},Ue("city");if(n==="ctSnap")return U1();if(n.startsWith("ctRoute")||n==="ctHome"){let i=n==="ctHome"?[0,0]:Md[+n.slice(7)];zt=-1,ze(),Iu(...i);return}if(n.startsWith("ctSay")){tp=1+ +n.slice(5),np=yt()+6500,zt=-1,ze(),si&&Jd();return}if(n==="ctMap"||n==="back")return zt=-1,ze();if(n==="ctLive")return si?(ip(),ze()):Hu?ne("\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48"):confirm("\u0E41\u0E0A\u0E23\u0E4C\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E43\u0E19\u0E40\u0E01\u0E21 \u0E2D\u0E35\u0E42\u0E21\u0E08\u0E34 \u0E0A\u0E37\u0E48\u0E2D\u0E2A\u0E31\u0E15\u0E27\u0E4C \u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C \u0E27\u0E31\u0E22 \u0E40\u0E1E\u0E28 \u0E41\u0E25\u0E30\u0E19\u0E34\u0E2A\u0E31\u0E22\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E15\u0E2D\u0E1A\u0E23\u0E31\u0E1A\u0E01\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E43\u0E19\u0E25\u0E32\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E08\u0E19\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E02\u0E32\u0E14\u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D 65 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35?")?(zt=-1,si=!0,pl++,ze(),Jd()):void 0;if(n==="ctNet")return Ue("book"),k0("netInfo");if(n.startsWith("ctHeart")&&Gi.some(i=>i.id===n.slice(7)))return Rr("heart",{code:n.slice(7)}).then(i=>ne(i.result)).catch(()=>ne("\u0E2A\u0E48\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49"));if(n.startsWith("ctGo"))return zt=+n.slice(4),ze();let e;if(n==="ctWalk"){let i=+Ot().replaceAll("-","");if(T.town.walk===i)return ne("\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E43\u0E2B\u0E21\u0E48\u0E1E\u0E23\u0E38\u0E48\u0E07\u0E19\u0E35\u0E49\u0E19\u0E30");T.town.walk=i,T.coins+=15,V.stats[1]=Math.min(100,V.stats[1]+10),e="\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E48\u0E19 \xB7 +15 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"}else if(n==="ctEat"){if(T.coins<10)return ne("\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E44\u0E21\u0E48\u0E1E\u0E2D");if(V.stats[0]>=100&&V.stats[3]>=100)return ne("\u0E2D\u0E34\u0E48\u0E21\u0E41\u0E25\u0E30\u0E1E\u0E25\u0E31\u0E07\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27");T.coins-=10,V.stats[0]=Math.min(100,V.stats[0]+25),V.stats[3]=Math.min(100,V.stats[3]+15),Lu(V,0),e="\u0E2D\u0E23\u0E48\u0E2D\u0E22\u0E08\u0E31\u0E07 \xB7 \u0E1E\u0E25\u0E31\u0E07 "+Math.floor(V.stats[3])}else if(n.startsWith("ctRug")){if(!b0(T,+n.slice(5)))return ne("\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E44\u0E21\u0E48\u0E1E\u0E2D");e="\u0E1B\u0E39\u0E1E\u0E23\u0E21\u0E17\u0E35\u0E48\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27"}else return;(n==="ctWalk"||n==="ctEat")&&(zt=-1);let t=dt();ze(),ne(t?e:"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \xB7 \u0E15\u0E23\u0E27\u0E08\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25"),n==="ctWalk"&&Pu(15)}function Ml(){return j==="city"||j==="studio"||j==="arrange"||j==="model"&&nn&&An(nn.card).length===7}function k1(n){let e=ju;if(ju=null,!e)return;let t=Id(n);if(j==="city"){if(t.index!=null)return rp("ctGo"+t.index);(!Number.isFinite(t.x)||!Iu(t.x,t.z))&&ne("\u0E25\u0E2D\u0E07\u0E41\u0E15\u0E30\u0E17\u0E32\u0E07\u0E40\u0E14\u0E34\u0E19");return}if(j!=="arrange"){let s=nn?An(nn.card)[6]:T.house||vo();Pu(t.index==null?t.tile:mn(s.slots[t.index]))||ne("\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E44\u0E21\u0E48\u0E16\u0E36\u0E07 \u0E25\u0E2D\u0E07\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E2D\u0E37\u0E48\u0E19");return}let i=Math.hypot(n.clientX-e.x,n.clientY-e.y)>8;if(e.index!=null&&(Hi=e.index),!i&&t.index!=null)return Hi=t.index,ze();t.tile!==-1&&Zd(s=>Jg(s,Hi,t.tile))}var ln=null,Tr=null,Vu=null,Cr=[],Fo=-1,op="",Bi="",gl=!1,zi=n=>typeof n=="number"?_n[n]:us.find(e=>e[0]===n)?.[1]||"",xl=n=>typeof n.kind=="number"?ot(T.pets.find(e=>e.petId===n.id)?.name)+" \xB7 "+zi(n.kind):zi(n.kind),z1=()=>T.fest?.key===za(Ot()).key?T.fest.bits:0;function H1(){let{event:[n,e,t,i,s]}=za(Ot()),r=z1();return Ke("\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25"+n,Pe('<div class="fairHero" style="--accent:'+s+'"><img src="'+Ui[t]+'-Baby.png"><div><small>'+i+" \xB7 LIMITED</small><br><b>"+e+"</b><br>\u0E2A\u0E30\u0E2A\u0E21\u0E04\u0E23\u0E1A 3 \u0E15\u0E23\u0E32</div></div>",...["\u0E14\u0E39\u0E41\u0E25\u0E19\u0E49\u0E2D\u0E07 1 \u0E04\u0E23\u0E31\u0E49\u0E07","\u0E27\u0E34\u0E48\u0E07\u0E43\u0E2B\u0E49\u0E08\u0E1A 1 \u0E23\u0E2D\u0E1A","\u0E1B\u0E23\u0E30\u0E01\u0E27\u0E14\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E23\u0E31\u0E01"].map((o,a)=>U(["care","ffRace","ffCute"][a],(r&1<<a?"\u2713 ":"\u25CB ")+o)),r===7?T.fest.claimed?"\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E24\u0E14\u0E39\u0E41\u0E25\u0E49\u0E27":En("ffPrize","\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E25\u0E34\u0E21\u0E34\u0E40\u0E15\u0E47\u0E14","gift"):"<small>\u0E23\u0E31\u0E1A\u0E1F\u0E23\u0E35\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E04\u0E23\u0E31\u0E49\u0E07\u0E15\u0E48\u0E2D\u0E24\u0E14\u0E39 \xB7 \u0E2D\u0E22\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E40\u0E23\u0E32\u0E16\u0E32\u0E27\u0E23</small>",qe(U("ffArena","\u0E2A\u0E19\u0E32\u0E21\u0E41\u0E02\u0E48\u0E07","play"),U("ffMarket","\u0E15\u0E25\u0E32\u0E14","coin"))))}function V1(){let n=T.cup?.date===Ot()?T.cup:{};return Ke("Mochi Cup",Pe(Er(V),U("ffRace","\u0E27\u0E34\u0E48\u0E07\u0E08\u0E31\u0E1A\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E30 \xB7 "+(n.race?.score??"\u2013"),"play","on"),U("ffCute","\u0E1B\u0E23\u0E30\u0E01\u0E27\u0E14\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E23\u0E31\u0E01 \xB7 "+(n.cute?.score??"\u2013"),"heart"),"<small>\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E23\u0E32\u0E22\u0E27\u0E31\u0E19 \xB7 \u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48\u0E40\u0E17\u0E35\u0E48\u0E22\u0E07\u0E04\u0E37\u0E19\u0E40\u0E27\u0E25\u0E32\u0E44\u0E17\u0E22</small>",qe(U("ffRankrace","\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E27\u0E34\u0E48\u0E07"),U("ffRankcute","\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E19\u0E48\u0E32\u0E23\u0E31\u0E01")),U("ffFair","\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25\u0E41\u0E25\u0E30\u0E15\u0E25\u0E32\u0E14","gift")))}function G1(){return Ke("\u0E27\u0E34\u0E48\u0E07\u0E08\u0E31\u0E1A\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E30",Pe('<div class="lanes">'+[In(V),"Corgi-Baby","Siamese-Baby"].map((n,e)=>'<div><img id="lane'+e+'" src="'+n+'.png"></div>').join("")+"</div>","\u0E41\u0E15\u0E30\u0E15\u0E2D\u0E19\u0E08\u0E38\u0E14\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E25\u0E32\u0E07\u0E41\u0E16\u0E1A\u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27<br>\u0E41\u0E15\u0E30\u0E44\u0E14\u0E49\u0E23\u0E2D\u0E1A\u0E25\u0E30 1 \u0E04\u0E23\u0E31\u0E49\u0E07 \xB7 10 \u0E23\u0E2D\u0E1A",'<div class="tempo"><i id="beat"></i></div><b id="raceInfo">\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E15\u0E31\u0E27</b>',ln?En("ffTap","\u0E27\u0E34\u0E48\u0E07!","paw"):En("ffStart","\u0E40\u0E23\u0E34\u0E48\u0E21 12 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35","play"),"<small>\u0E41\u0E02\u0E48\u0E07\u0E01\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E0B\u0E49\u0E2D\u0E21\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07</small>"))}function q0(n,e){ln=null;let t=structuredClone(T);if(Ug(T,Ot(),n,e),!dt())return T=t,V=T.pets[T.index],Ue("arena"),ne("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E04\u0E30\u0E41\u0E19\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49");Tr={kind:n,score:e},Ue("cupResult"),Gn()}function Y0(){if(!ln||j!=="sprint")return;let n=performance.now()-ln.start;if(n>=12e3)return q0("race",ln.score);Oe("#beat").style.left=n%1200/12+"%",Oe("#raceInfo").textContent="\u0E23\u0E2D\u0E1A "+(1+Math.floor(n/1200))+"/10 \xB7 "+ln.score+" \u0E04\u0E30\u0E41\u0E19\u0E19",[ln.score,n/160,n/220].forEach((e,t)=>Oe("#lane"+t).style.left=e*.8+"%"),requestAnimationFrame(Y0)}function W1(){if(j==="fair")return H1();if(j==="arena")return V1();if(j==="sprint")return G1();if(j==="cute")return Ke("\u0E40\u0E27\u0E17\u0E35\u0E19\u0E48\u0E32\u0E23\u0E31\u0E01",Pe(Er(V),"\u0E18\u0E35\u0E21\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49 \xB7 "+gu(Ot())[0],'<div class="paper">\u0E14\u0E39\u0E41\u0E25 40 \xB7 \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E07\u0E01\u0E32\u0E22 20<br>\u0E40\u0E02\u0E49\u0E32\u0E18\u0E35\u0E21 20 \xB7 \u0E17\u0E48\u0E32\u0E42\u0E1E\u0E2A 20<br>'+gu(Ot()).slice(1).map(zi).join(" \xB7 ")+"</div>",U("dress","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27","hat"),"\u0E01\u0E23\u0E23\u0E21\u0E01\u0E32\u0E23\u0E0A\u0E2D\u0E1A\u0E17\u0E48\u0E32 "+["\u0E02\u0E2D\u0E21\u0E37\u0E2D","\u0E40\u0E2D\u0E35\u0E22\u0E07\u0E04\u0E2D","\u0E2A\u0E48\u0E07\u0E43\u0E08"][Bf(Ot())],qe(...["\u0E02\u0E2D\u0E21\u0E37\u0E2D","\u0E40\u0E2D\u0E35\u0E22\u0E07\u0E04\u0E2D","\u0E2A\u0E48\u0E07\u0E43\u0E08"].map((n,e)=>U("ffPose"+e,n))),"<small>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E17\u0E48\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E1B\u0E23\u0E30\u0E01\u0E27\u0E14</small>"));if(j==="cupResult")return Ke("\u0E1C\u0E25\u0E01\u0E32\u0E23\u0E41\u0E02\u0E48\u0E07\u0E02\u0E31\u0E19",Pe("<h2>"+Tr.score+" / 100</h2>",Tr.kind==="race"?"\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A "+(1+(Tr.score<75)+(Tr.score<55))+" \u0E08\u0E32\u0E01 3 \u0E15\u0E31\u0E27":"\u0E04\u0E30\u0E41\u0E19\u0E19\u0E08\u0E32\u0E01\u0E01\u0E23\u0E23\u0E21\u0E01\u0E32\u0E23\u0E43\u0E19\u0E40\u0E01\u0E21","\u0E2A\u0E16\u0E34\u0E15\u0E34\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49 "+T.cup[Tr.kind].score,U("ffSend"+Tr.kind,"\u0E2A\u0E48\u0E07\u0E2A\u0E16\u0E34\u0E15\u0E34\u0E02\u0E36\u0E49\u0E19\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A","coin","on"),U("ffArena","\u0E41\u0E02\u0E48\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"),U("ffFair","\u0E14\u0E39\u0E15\u0E23\u0E32\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25")));if(j==="ranks")return Ke(Vu.game==="race"?"\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E27\u0E34\u0E48\u0E07":"\u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E04\u0E27\u0E32\u0E21\u0E19\u0E48\u0E32\u0E23\u0E31\u0E01",Pe("20 \u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E23\u0E32\u0E22\u0E27\u0E31\u0E19",...Vu.rows.length?Vu.rows.map((n,e)=>'<div class="rankline '+(n.mine?"self":"")+'"><b>#'+(e+1)+"</b>"+_n[n.breed]+(n.mine?" \xB7 \u0E04\u0E38\u0E13":"")+"<b>"+n.score+"</b></div>"):["\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1C\u0E39\u0E49\u0E2A\u0E48\u0E07\u0E04\u0E30\u0E41\u0E19\u0E19"],U("ffArena","\u0E2A\u0E19\u0E32\u0E21\u0E41\u0E02\u0E48\u0E07")));if(j==="market")return X1()}function X1(){let n=Ro(T),e=n.find(s=>s.id===Bi),t=Cr[Fo],i=U("ffReset","\u0E01\u0E25\u0E31\u0E1A\u0E15\u0E25\u0E32\u0E14");if(t)return Ke("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E08\u0E30\u0E41\u0E25\u0E01",Pe("\u0E23\u0E31\u0E1A "+zi(t.kind)+" \u0E41\u0E25\u0E01\u0E01\u0E31\u0E1A "+zi(t.want),...n.map((s,r)=>s.kind===t.want&&Bd(T,s.id,t.kind)?U("ffTake"+r,xl(s)):"").filter(Boolean),"<small>\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E41\u0E25\u0E01\u0E44\u0E14\u0E49</small>",i));if(e){let s=typeof e.kind=="number"?_n.map((r,o)=>o):al;return Ke("\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E2D\u0E30\u0E44\u0E23\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32",Pe("\u0E43\u0E2B\u0E49 "+xl(e),i,...s.filter(r=>Bd(T,Bi,r)).map(r=>U("ffPost"+r,zi(r)))))}return Bi==="new"?Ke("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2A\u0E34\u0E48\u0E07\u0E17\u0E35\u0E48\u0E43\u0E2B\u0E49",Pe(i,"<small>\u0E16\u0E2D\u0E14\u0E02\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19 \xB7 \u0E2A\u0E25\u0E31\u0E1A\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E2B\u0E25\u0E31\u0E01\u0E41\u0E25\u0E30\u0E1A\u0E49\u0E32\u0E19 \xB7 \u0E07\u0E14\u0E15\u0E31\u0E27\u0E25\u0E34\u0E21\u0E34\u0E40\u0E15\u0E47\u0E14 \u0E15\u0E31\u0E27\u0E43\u0E19\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25 \u0E41\u0E25\u0E30\u0E15\u0E31\u0E27\u0E15\u0E34\u0E14\u0E01\u0E30</small>",...n.length?n.map((s,r)=>U("ffPick"+r,xl(s))):["\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E41\u0E25\u0E01\u0E44\u0E14\u0E49"])):Ke("\u0E15\u0E25\u0E32\u0E14\u0E41\u0E25\u0E01\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19",Pe("<small>\u0E41\u0E25\u0E01 1 \u0E15\u0E48\u0E2D 1 \xB7 \u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38\u0E43\u0E19 24 \u0E0A\u0E21. \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E0B\u0E1F\u0E43\u0E2B\u0E21\u0E48</small>",op,qe(U("ffRefresh","\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A"),U("ffNew","\u0E25\u0E07\u0E41\u0E25\u0E01","coin","on")),U("vault","\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23 Cloud Save"),...Cr.map((s,r)=>U(s.mine?"ffCancel"+r:"ffOffer"+r,(s.mine?"\u0E16\u0E2D\u0E19\u0E02\u0E49\u0E2D\u0E40\u0E2A\u0E19\u0E2D \xB7 \u0E43\u0E2B\u0E49 ":"\u0E23\u0E31\u0E1A ")+zi(s.kind)+(s.lv?" Lv."+s.lv:"")+(s.mine?" \u21C4 \u0E02\u0E2D ":" \u21C4 \u0E43\u0E2B\u0E49 ")+zi(s.want))),U("ffFair","\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25")))}async function Po(n,e){if(gl||Vi||fl)return ne("\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48\u0E41\u0E25\u0E49\u0E27\u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07");if(!Xi)return ne("\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E27\u0E47\u0E1A\u0E2B\u0E25\u0E31\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E43\u0E0A\u0E49\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C");let t=["offer","exchange"].includes(n);if(t&&(!ht||ht.player!==T.playerId||ht.rev!==T.rev||Pn))return ne("\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E30\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E40\u0E0B\u0E1F\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14\u0E02\u0E36\u0E49\u0E19\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E01\u0E48\u0E2D\u0E19");let i=T.rev,s=j,r=ht;gl=!0;try{let o=await Rr(n,{...e,...t?{account:ht.account,version:ht.version}:{}});if(n==="exchange")return T.rev!==i||r!==ht||localStorage.getItem(ri)!==Rn||!Zu(Vs(o.save),"\u0E01\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E01",!0)?ne("\u0E41\u0E25\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \xB7 \u0E42\u0E2B\u0E25\u0E14\u0E40\u0E0B\u0E1F\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14"):(_l({account:o.code,version:o.version,player:T.playerId,rev:T.rev}),ne("\u0E41\u0E25\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08\u0E41\u0E25\u0E49\u0E27"));if(j!==s)return;if(o.board){Vu={game:e.game,rows:o.board},Ue("ranks");return}Cr=o.offers,op=ht&&o.version>ht.version?"\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E43\u0E2B\u0E21\u0E48 \u0E2D\u0E32\u0E08\u0E21\u0E35\u0E04\u0E19\u0E23\u0E31\u0E1A\u0E41\u0E25\u0E01\u0E41\u0E25\u0E49\u0E27 \xB7 \u0E44\u0E1B\u0E17\u0E35\u0E48 Cloud Save \u0E41\u0E25\u0E49\u0E27\u0E42\u0E2B\u0E25\u0E14\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D":Cr.length?"":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E40\u0E2A\u0E19\u0E2D",Bi="",Fo=-1,Ue("market")}catch(o){o.message==="signin"?Ue("signin"):ne(o.message==="\u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E43\u0E2B\u0E21\u0E48"?"\u0E40\u0E1B\u0E34\u0E14\u0E2A\u0E21\u0E38\u0E14 \u2192 \u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C \u0E41\u0E25\u0E49\u0E27\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E21\u0E23\u0E21\u0E01\u0E48\u0E2D\u0E19":o.message)}finally{gl=!1}}function q1(n){if(gl)return ne("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C");if(n==="ffFair")return Ue("fair");if(n==="ffArena")return Ue("arena");if(n==="ffRace")return ln=null,Ue("sprint");if(n==="ffStart"&&!ln&&j==="sprint")return ln={start:performance.now(),score:0,last:-1},ze(),Y0();if(n==="ffTap"&&ln){let t=performance.now()-ln.start,i=Math.floor(t/1200);i<10&&i>ln.last&&(ln.score+=Ng(t),ln.last=i);return}if(n==="ffCute")return Ue("cute");if(n.startsWith("ffPose"))return Os(["paw","look","love"][+n.slice(6)]),q0("cute",Dg(V,Ot(),+n.slice(6)));if(n==="ffPrize"){let t=structuredClone(T);if(!Pg(T,Ot()))return ze();if(!dt())return T=t,V=T.pets[T.index],ne("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49");Ue(""),Gn();return}if(n.startsWith("ffRank"))return Po("ranks",{game:n.slice(6)});if(n.startsWith("ffSend")){let t=n.slice(6),i=T.cup?.[t];return!i||T.cup.date!==Ot()?Ue("arena"):confirm("\u0E41\u0E2A\u0E14\u0E07\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E41\u0E25\u0E30\u0E04\u0E30\u0E41\u0E19\u0E19\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14\u0E02\u0E2D\u0E07\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49\u0E1A\u0E19\u0E01\u0E23\u0E30\u0E14\u0E32\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C?")?Po("score",{game:t,score:i.score,b:i.b,date:Ot()}):void 0}if(n==="ffMarket"||n==="ffRefresh")return Bi="",Fo=-1,Cr=[],op="\u0E15\u0E49\u0E2D\u0E07\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E21\u0E23\u0E21\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E34\u0E14 Cloud Save \u0E01\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E01",Ue("market"),Xi&&ht?Po("market",{account:ht.account}):void 0;if(n==="ffReset")return Bi="",Fo=-1,ze();if(n==="ffNew")return Bi="new",ze();if(n.startsWith("ffPick"))return Bi=Ro(T)[+n.slice(6)].id,ze();if(n.startsWith("ffOffer"))return Fo=+n.slice(7),ze();if(n.startsWith("ffCancel"))return Po("cancelOffer",{token:Cr[+n.slice(8)].token});let e="\u0E2A\u0E31\u0E15\u0E27\u0E4C\u0E08\u0E30\u0E22\u0E49\u0E32\u0E22\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E16\u0E32\u0E27\u0E23 \u0E40\u0E01\u0E47\u0E1A\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C \u0E40\u0E1E\u0E28 \u0E19\u0E34\u0E2A\u0E31\u0E22 DNA \u0E41\u0E25\u0E30 XP \u0E41\u0E15\u0E48\u0E0A\u0E37\u0E48\u0E2D \u0E04\u0E27\u0E32\u0E21\u0E17\u0E23\u0E07\u0E08\u0E33 \u0E04\u0E27\u0E32\u0E21\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C \u0E41\u0E25\u0E30\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E07\u0E32\u0E19\u0E08\u0E30\u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48";if(n.startsWith("ffPost")){let t=n.slice(6),i=al.includes(t)?t:Number(t),s=Ro(T).find(r=>r.id===Bi);if(confirm("\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E37\u0E48\u0E19\u0E41\u0E25\u0E01 "+xl(s)+" \u0E01\u0E31\u0E1A "+zi(i)+" \u0E44\u0E14\u0E49\u0E17\u0E31\u0E19\u0E17\u0E35\u0E42\u0E14\u0E22\u0E44\u0E21\u0E48\u0E16\u0E32\u0E21\u0E0B\u0E49\u0E33? "+(typeof i=="number"?e:"")))return Po("offer",{asset:Bi,want:i})}if(n.startsWith("ffTake")){let t=Ro(T)[+n.slice(6)],i=Cr[Fo];if(confirm("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E43\u0E2B\u0E49 "+xl(t)+" \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A "+zi(i.kind)+"? "+(typeof i.kind=="number"?e:"")))return Po("exchange",{asset:t.id,token:i.token})}}function ze(){vl(),document.body?.classList.toggle("saver",!!T.saver),Vn.classList.toggle("quiet",!!T.quiet);let n=T.phase==="home",e=["naming","greeting","letter","home"].includes(T.phase)&&!["game","choose","boxes","reveal"].includes(j);Vn.classList.toggle("fitting",j==="dress");let t=j==="model",i=e?j==="dress"&&yi!=null?Lf(V.items,us[yi]):V.items:[];Vn.dataset.aura=i.find(f=>f==="love"||f==="stars")||"";let s=t&&nn?An(nn.card):null,r=!!Ml();Vn.classList.toggle("room3d",r);let o=j==="arrange";j!=="studio"&&($u=null);let a=j==="city",l=a?Ud(yt()):null;a||ip(),Vn.classList.toggle("city",a),Vn.classList.toggle("night",!!l?.night),Vn.classList.toggle("rain",!!l?.rain);let c=a?Gi.slice(0,2):j==="studio"?zo().map(f=>({id:f.petId,key:In(f),items:f.items,g:Xt(f),trait:f.trait})):[];l0(r?{friends:c,party:$u,rug:s?0:T.town?.rug||0,h:a?l:s?s[6]:ii||T.house||vo(),selected:o?Hi:-1,edit:o,big:t?ki:In(V).endsWith("Adult")}:null),Pd(t?Ui[gs]+(ki?"-Adult":"-Baby"):e?In(V):"",t?[]:i,T.quiet,s?Wi[s[4]]:V?.trait,n&&!j,t?s?.length===7?ds(s[5]):null:e?Xt(V):null),Oe(".shadow").hidden=!e;let u=No(Oi("sound",T.mute?"mute":"sound")+Oi("opts","gear")),h=j||T.phase;if(h==="welcome"&&(u+='<div class="logo">'+Sg+'</div><button class="box" aria-label="\u0E41\u0E15\u0E30\u0E01\u0E25\u0E48\u0E2D\u0E07" data-a="choose">'+_o()+"</button>"+Do(En("choose","\u0E40\u0E1B\u0E34\u0E14\u0E02\u0E2D\u0E07\u0E02\u0E27\u0E31\u0E0D","paw")+ll(Pn?"\u0E42\u0E2B\u0E21\u0E14\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \xB7 \u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E19\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49":qi?"\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E40\u0E1B\u0E34\u0E14\u0E2A\u0E21\u0E38\u0E14 \u2192 \u0E23\u0E31\u0E1A\u0E04\u0E33\u0E0A\u0E27\u0E19":"\u0E40\u0E25\u0E48\u0E19\u0E1F\u0E23\u0E35 \xB7 \u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E25\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E43\u0E0A\u0E49"))),h==="choose"){let f=O0(),d=f.filter(qn).length;u+=Ke("\u0E2D\u0E22\u0E32\u0E01\u0E40\u0E08\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E1A\u0E1A\u0E44\u0E2B\u0E19",Pe(n?"":'<input id="nick" placeholder="\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E19\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13 (\u0E02\u0E49\u0E32\u0E21\u0E44\u0E14\u0E49)" maxlength="24" value="'+ot(Xu||T.player)+'">',qe(...["\u0E17\u0E35\u0E21\u0E2B\u0E21\u0E32","\u0E17\u0E35\u0E21\u0E41\u0E21\u0E27","\u0E2A\u0E38\u0E48\u0E21\u0E40\u0E25\u0E22"].map((m,x)=>U("team"+x,m,"",jd===x?"on":""))),'<div class="chances">'+zu(f.map(m=>'<div class="tile"><img src="'+Ui[m]+'-Baby.png">'+_n[m]+"<small>"+ +(100/(d&&d<f.length?2:1)/(qn(m)?d:f.length-d)).toFixed(2)+"%</small></div>").join(""))+"</div>","<small>"+(T.miss>=9?"\u0E01\u0E32\u0E23\u0E31\u0E19\u0E15\u0E35\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E43\u0E2B\u0E21\u0E48\u0E16\u0E49\u0E32\u0E43\u0E19\u0E17\u0E35\u0E21\u0E22\u0E31\u0E07\u0E21\u0E35\u0E43\u0E2B\u0E49\u0E2A\u0E30\u0E2A\u0E21":"\u0E17\u0E38\u0E01\u0E15\u0E31\u0E27\u0E40\u0E23\u0E34\u0E48\u0E21\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01 \xB7 \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E0A\u0E38\u0E14\u0E40\u0E2D\u0E07\u0E44\u0E14\u0E49")+"<br>"+(Pn?"\u0E42\u0E2B\u0E21\u0E14\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E40\u0E0B\u0E1F\u0E01\u0E48\u0E2D\u0E19\u0E1B\u0E34\u0E14\u0E40\u0E01\u0E21":ht?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34":"\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")+"</small>",En("boxes","\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07","gift")))}if(h==="boxes"&&(u+=Ke("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13",Pe('<div class="pickrow">'+[0,1,2].map(f=>D0(f)).join("")+'</div><div class="pickrow">'+[3,4].map(f=>D0(f)).join("")+"</div>","\u0E17\u0E38\u0E01\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E21\u0E35\u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E40\u0E17\u0E48\u0E32\u0E01\u0E31\u0E19",En("roll",n?"\u0E43\u0E0A\u0E49 1 \u0E15\u0E31\u0E4B\u0E27 \xB7 \u0E21\u0E35 "+T.tickets:"\u0E23\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E1F\u0E23\u0E35","paw"),n?"<small>\u0E44\u0E14\u0E49\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E0B\u0E49\u0E33\u0E23\u0E31\u0E1A 20 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D \xB7 \u0E04\u0E23\u0E1A 9 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E17\u0E35\u0E48\u0E0B\u0E49\u0E33 \u0E04\u0E23\u0E31\u0E49\u0E07\u0E16\u0E31\u0E14\u0E44\u0E1B\u0E44\u0E14\u0E49\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E43\u0E2B\u0E21\u0E48\u0E2B\u0E32\u0E01\u0E22\u0E31\u0E07\u0E21\u0E35</small>":""))),h==="reveal"&&(u+=Co("<h2>\u0E40\u0E04\u0E32\u0E30\u0E2D\u0E35\u0E01 "+(3-T.knock)+" \u0E04\u0E23\u0E31\u0E49\u0E07</h2>"+ll("\u0E44\u0E14\u0E49\u0E22\u0E34\u0E19\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E15\u0E2D\u0E1A\u0E44\u0E2B\u0E21"))+'<button class="box" aria-label="\u0E40\u0E04\u0E32\u0E30" data-a="knock">'+_o(ap[T.box])+"</button>"+Do(U("skip","\u0E40\u0E1B\u0E34\u0E14\u0E17\u0E31\u0E19\u0E17\u0E35"))),h==="naming"&&(u+=Co("<h2>"+(V.edition!=null?"\u2605 "+_r[V.edition][1]:V.origin?.rare?"\u2605 \u0E2D\u0E2D\u0E42\u0E23\u0E23\u0E32\u0E1E\u0E34\u0E40\u0E28\u0E29":V.origin?"\u0E22\u0E34\u0E19\u0E14\u0E35\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E25\u0E39\u0E01\u0E19\u0E49\u0E2D\u0E22":"\u0E40\u0E08\u0E2D\u0E01\u0E31\u0E19\u0E41\u0E25\u0E49\u0E27\u0E19\u0E30!")+'</h2><div class="profile">'+_n[V.b]+" \xB7 "+Ju(V)+" \xB7 "+V.trait+"</div>")+cl(Pe(qe('<input style="flex:3;min-width:0" id="petname" aria-label="\u0E0A\u0E37\u0E48\u0E2D\u0E19\u0E49\u0E2D\u0E07" maxlength="28" value="'+ot(V.name)+'">',U("dice","\u0E2A\u0E38\u0E48\u0E21\u0E0A\u0E37\u0E48\u0E2D")),qe(...Ku.map((f,d)=>U("sex"+d,f,"",d===(V.sex||0)?"edit on":"edit"))),En("name",n?"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19":"\u0E15\u0E31\u0E49\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E19\u0E35\u0E49","heart")))),h==="greeting"&&(u+=Co("<h2>\u0E25\u0E2D\u0E07\u0E25\u0E39\u0E1A\u0E2B\u0E31\u0E27 "+ot(V.name)+"</h2>"+ll("\u0E19\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22\u0E21\u0E32\u0E1D\u0E32\u0E01"))+Do(En("hello","\u0E17\u0E31\u0E01\u0E17\u0E32\u0E22","paw"))),(h==="letter"||h==="mail")&&(u+=Ke("\u0E08\u0E14\u0E2B\u0E21\u0E32\u0E22\u0E16\u0E36\u0E07\u0E04\u0E38\u0E13",Pe(T1(),h==="letter"?"\u0E23\u0E31\u0E1A\u0E1C\u0E49\u0E32\u0E1E\u0E31\u0E19\u0E04\u0E2D\u0E1B\u0E35\u0E43\u0E2B\u0E21\u0E48\u0E41\u0E25\u0E49\u0E27":"",En("back","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","home")),!1)),n&&!["choose","boxes","mail"].includes(j)){let f=an(V);if(u=No('<div class="pill">'+$n("coin")+T.coins+'</div><div class="pill">'+$n("ticket")+T.tickets+"</div>"+Oi("sound",T.mute?"mute":"sound")+Oi("opts","gear"))+Co('<div class="profile"><strong>'+ot(V.name)+" \xB7 "+Du(V)+" \xB7 Lv."+f+"</strong><small>"+_n[V.b]+" \xB7 "+(In(V).endsWith("Baby")?"\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01":"\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22")+" \xB7 "+Ju(V)+" \xB7 "+V.trait+'</small><div class="meter"><i style="width:'+(f===20?100:V.xp%40*2.5)+'%"></i></div></div>')+'<div class="side">'+Oi("mail","mail")+Oi("dress","hat")+Oi("photo","cam")+Oi("moves","paw")+'</div><div class="care">'+En(qt?"wake":"care",qt?"\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07":"\u0E14\u0E39\u0E41\u0E25","paw")+"</div><nav>"+[["studio","\u0E1A\u0E49\u0E32\u0E19 3D","home"],["city","\u0E40\u0E21\u0E37\u0E2D\u0E07","landscape"],["play","\u0E40\u0E25\u0E48\u0E19","play"],["choose","\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E25\u0E48\u0E2D\u0E07","gift"],["book","\u0E2A\u0E21\u0E38\u0E14","book"]].map(([d,m,x])=>U(d,m,x)).join("")+"</nav>",u+='<div id="placeBtn">'+Oi("places","landscape")+'<span id="sceneLabel"></span></div>',!j&&!qt&&!T.guided&&(u+='<button class="tip" data-a="guide">\u0E25\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07\u0E27\u0E34\u0E48\u0E07\u0E15\u0E32\u0E21 \xB7 \u0E14\u0E39\u0E17\u0E48\u0E32\u0E40\u0E25\u0E48\u0E19</button>'),j==="moves"&&(u+=cl(U("back","","close","close")+"<h3>\u0E0A\u0E27\u0E19\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19</h3>"+zu(["\u0E40\u0E14\u0E34\u0E19\u0E2A\u0E33\u0E23\u0E27\u0E08","\u0E02\u0E2D\u0E21\u0E37\u0E2D","\u0E40\u0E01\u0E32\u0E2B\u0E39","\u0E01\u0E25\u0E34\u0E49\u0E07\u0E15\u0E31\u0E27","\u0E2B\u0E32\u0E27","\u0E2D\u0E49\u0E2D\u0E19"].map((d,m)=>U("move"+m,d)).join(""))+"<small>\u0E25\u0E32\u0E01\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E2B\u0E49\u0E19\u0E49\u0E2D\u0E07\u0E15\u0E32\u0E21 \xB7 \u0E25\u0E32\u0E01\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19</small>")),j==="places"&&(u+=Ke("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E09\u0E32\u0E01",Ig(T))),j==="care"&&(u+=cl(U("back","","close","close")+"<h3>\u0E14\u0E39\u0E41\u0E25\u0E19\u0E49\u0E2D\u0E07 \xB7 "+V.xp+" XP</h3>"+U("genome","\u0E14\u0E39 DNA \u0E41\u0E25\u0E30\u0E02\u0E2D\u0E07\u0E42\u0E1B\u0E23\u0E14","paw")+qe(...["\u0E2D\u0E34\u0E48\u0E21","\u0E2A\u0E38\u0E02","\u0E2A\u0E30\u0E2D\u0E32\u0E14","\u0E1E\u0E25\u0E31\u0E07"].map((d,m)=>"<small>"+d+" "+Math.round(V.stats[m])+'<div class="meter"><i style="width:'+V.stats[m]+'%"></i></div></small>'))+qe(...["\u0E2D\u0E32\u0E2B\u0E32\u0E23","\u0E25\u0E39\u0E1A\u0E2B\u0E31\u0E27","\u0E2D\u0E32\u0E1A\u0E19\u0E49\u0E33","\u0E07\u0E35\u0E1A","\u0E1A\u0E2D\u0E25"].map((d,m)=>U("do"+m,d,["food","heart","bath","moon","ball"][m],"tile")))+"<small>\u0E2A\u0E32\u0E22\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C "+V.bond+" \xB7 "+(f<20?"\u0E2D\u0E35\u0E01 "+(40-V.xp%40)+" XP \u0E02\u0E36\u0E49\u0E19\u0E40\u0E25\u0E40\u0E27\u0E25 \xB7 \u0E42\u0E15\u0E40\u0E21\u0E37\u0E48\u0E2D Lv.20":"\u0E2A\u0E25\u0E31\u0E1A\u0E27\u0E31\u0E22\u0E43\u0E19\u0E2A\u0E21\u0E38\u0E14\u0E44\u0E14\u0E49\u0E41\u0E25\u0E49\u0E27")+"</small>")),j==="dress"){let d=yi==null?null:us[yi];u+=cl(U("back","","close","close")+"<h3>\u0E2B\u0E49\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27 \xB7 "+T.coins+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</h3>"+qe(...h1.map((m,x)=>U("cat"+x,m,"",Vd===x?"edit on":"edit")))+'<div class="rail">'+us.map(([m,x,g,p,A],w)=>f1[Vd].includes(p)?U("item"+w,x+"<small>"+(V.items.includes(m)?"\u0E16\u0E2D\u0E14":T.owned.includes(m)?"\u0E2A\u0E27\u0E21":g+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D")+"</small>",A,"tile "+(V.items.includes(m)||yi===w?"on":"")):"").join("")+"</div>"+(d?qe(U("cancel","\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01"),U("buy","\u0E41\u0E25\u0E01 "+d[2]+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D","coin","on")):"<small>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E25\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E01 \xB7 \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E14\u0E39\u0E02\u0E2D\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21</small>"))}if(j==="album"&&(u+=Ke("\u0E2A\u0E21\u0E38\u0E14\u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C",qe(...["\u0E2B\u0E21\u0E32 24","\u0E41\u0E21\u0E27 24"].map((d,m)=>U("filter"+m,d,"",Wu===m?"on":"")))+'<small>\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E42\u0E21\u0E40\u0E14\u0E25\u0E41\u0E25\u0E30\u0E2A\u0E25\u0E31\u0E1A\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E22</small><div class="album">'+vn.map((d,m)=>({c:d,i:m})).filter(d=>+d.c.cat===Wu).sort((d,m)=>d.c.id.localeCompare(m.c.id)).map(({c:d,i:m})=>U("show"+m,'<img src="'+d.name+'-Baby.png">'+d.thai+"<small>"+d.id+(T.pets.some(x=>x.b===m)?" \u2713":"")+"</small>","","tile")).join("")+"</div>")),j==="model"&&(u=No(U("album","\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E21\u0E38\u0E14","book")+U("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound")+Oi("back","close"))+Co('<div class="profile">'+vn[gs].id+" \xB7 "+_n[gs]+"<small>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 "+(ki?"\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22":"\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01")+" \xB7 \u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19</small></div>")+Do(qe(U("prev","\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32"),U("grow",ki?"\u0E14\u0E39\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01":"\u0E14\u0E39\u0E27\u0E31\u0E22\u0E42\u0E15","","on"),U("next","\u0E16\u0E31\u0E14\u0E44\u0E1B"))+ll("\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E43\u0E19\u0E2A\u0E21\u0E38\u0E14 \u0E44\u0E21\u0E48\u0E21\u0E35\u0E1C\u0E25\u0E15\u0E48\u0E2D\u0E40\u0E0B\u0E1F"))),j==="online"&&(u+=w1()),j==="life"&&(u+=_1()),j==="duo"&&(u+=M1()),j==="pair"&&(u+=Ke("\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E19\u0E1A\u0E49\u0E32\u0E19",Pe(...T.pets.length<2?["\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E25\u0E48\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E15\u0E31\u0E27\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30"]:T.pets.flatMap((d,m)=>d===V?[]:[U("buddy"+m,ot(d.name)+" \xB7 "+_n[d.b],"paw")])))),j==="club"&&(u+=j1()),j==="model"&&nn&&(u=No(U("back","\u0E01\u0E25\u0E31\u0E1A\u0E0A\u0E21\u0E23\u0E21","book")+U("listen","\u0E1F\u0E31\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07","sound"))+Co('<div class="profile">'+ot(An(nn.card)[0])+" \xB7 "+xr[nn.room]+"</div>")),j==="genome"&&(u+=C1()),j==="meals"&&(u+=I1()),j==="nest"&&(u=A1()),j==="lineage"&&(u=E1()),j==="jobs"&&(u=F1()),j==="family"&&(u+=y1()),r&&(u=a?B1(l):P1(s)),j==="book"&&(u+=Ke("\u0E2A\u0E21\u0E38\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 "+new Set(T.pets.map(d=>d.b)).size+"/48",Pe(U("nestMenu",T.nest?yt()>=T.nest.ready?"\u0E23\u0E31\u0E1A\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E43\u0E2B\u0E21\u0E48":"\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E19\u0E38\u0E1A\u0E32\u0E25":"\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E41\u0E25\u0E30\u0E2A\u0E32\u0E22\u0E15\u0E23\u0E30\u0E01\u0E39\u0E25","heart","on"),U("jobs",sp(),"coin"),qe(U("genome","DNA","paw"),U("studio","\u0E1A\u0E49\u0E32\u0E19 3D","home")),qe(U("netInfo",qi?"\u0E23\u0E31\u0E1A\u0E04\u0E33\u0E0A\u0E27\u0E19":"\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C","heart","on"),U("life","\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","book")),U("club","\u0E41\u0E25\u0E01\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E42\u0E21\u0E08\u0E34","heart"),U("album","\u0E14\u0E39\u0E17\u0E31\u0E49\u0E07 48 \u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C","book","on"),qe(U("rename","\u0E0A\u0E37\u0E48\u0E2D\u0E41\u0E25\u0E30\u0E40\u0E1E\u0E28"),U("age",f<20?"\u0E14\u0E39\u0E27\u0E31\u0E22\u0E42\u0E15":V.small?"\u0E01\u0E25\u0E31\u0E1A\u0E27\u0E31\u0E22\u0E42\u0E15":"\u0E01\u0E25\u0E31\u0E1A\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01")),zu(T.pets.map((d,m)=>U("switch"+m,'<img src="'+In(d)+'.png"><span style="max-width:90%;overflow-wrap:anywhere">'+ot(d.name)+"</span><small>"+_n[d.b]+" \xB7 Lv."+an(d)+"<br>"+new Date(d.date).toLocaleDateString("th-TH")+"</small>","",m===T.index?"tile on":"tile")).join("")),U("dress","\u0E41\u0E15\u0E48\u0E07\u0E15\u0E31\u0E27","hat")))),j==="age"&&(u+=Ke("\u0E40\u0E15\u0E34\u0E1A\u0E42\u0E15\u0E40\u0E21\u0E37\u0E48\u0E2D Lv.20",'<div class="row">'+["Baby","Adult"].map((d,m)=>'<div><img style="width:100%" src="'+Ui[V.b]+"-"+d+'.png">'+["\u0E27\u0E31\u0E22\u0E40\u0E14\u0E47\u0E01","\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22"][m]+"</div>").join("")+"</div><p>\u0E2D\u0E35\u0E01 "+(760-V.xp)+" XP \u0E16\u0E36\u0E07\u0E27\u0E31\u0E22\u0E42\u0E15</p>"+U("care","\u0E44\u0E1B\u0E14\u0E39\u0E41\u0E25","heart"))),j==="play"){let d=T.daily;u+=Ke("\u0E2A\u0E19\u0E32\u0E21\u0E40\u0E25\u0E48\u0E19",Pe(U("ffFair","\u0E40\u0E17\u0E28\u0E01\u0E32\u0E25 \xB7 \u0E23\u0E31\u0E1A\u0E19\u0E49\u0E2D\u0E07\u0E25\u0E34\u0E21\u0E34\u0E40\u0E15\u0E47\u0E14","gift","on"),qe(U("ffMarket","\u0E15\u0E25\u0E32\u0E14","coin"),U("ffArena","\u0E41\u0E02\u0E48\u0E07\u0E02\u0E31\u0E19","play")),U("mini0","\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34 \xB7 30 \u0E27\u0E34","basket"),U("mini1","\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19 \xB7 45 \u0E27\u0E34","play"),"<small>\u0E2A\u0E16\u0E34\u0E15\u0E34\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34 "+T.best[0]+" \xB7 \u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48 "+T.best[1]+'</small><div class="paper">\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49<p class="sm">\u0E14\u0E39\u0E41\u0E25 2 \u0E41\u0E1A\u0E1A '+Math.min(2,d.care.length)+"/2 \xB7 30 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D<br>\u0E40\u0E25\u0E48\u0E19\u0E08\u0E1A 1 \u0E23\u0E2D\u0E1A "+(d.m?1:0)+"/1 \xB7 20 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D</p>"+(d.t?"\u0E23\u0E31\u0E1A\u0E15\u0E31\u0E4B\u0E27\u0E41\u0E25\u0E49\u0E27\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49":"\u0E04\u0E23\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E04\u0E39\u0E48\u0E23\u0E31\u0E1A 1 \u0E15\u0E31\u0E4B\u0E27")+"</div>",U("care","\u0E14\u0E39\u0E41\u0E25\u0E19\u0E49\u0E2D\u0E07","paw")))}}j==="signin"&&(u=b1()),j==="vault"&&(u=p1()),j==="mobile"&&(u=m1()),j==="opts"&&(u+=Ke("\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",Pe(U("mobile","\u0E40\u0E27\u0E47\u0E1A\u0E41\u0E25\u0E30\u0E2D\u0E38\u0E1B\u0E01\u0E23\u0E13\u0E4C","paw"),U("vault",ko?"\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15 "+ko:"\u0E40\u0E0B\u0E1F\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15 \xB7 "+rl,"book","on"),U("sound",T.mute?"\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07":"\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07",T.mute?"mute":"sound"),x1(),V?U("listen","\u0E25\u0E2D\u0E07\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E19\u0E49\u0E2D\u0E07","paw"):"",U("quiet",T.quiet?"\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27":"\u0E25\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27"),U("export","\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E40\u0E0B\u0E1F"),U("import","\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32\u0E40\u0E0B\u0E1F")+'<input hidden type="file" accept=".json" id="file">',"<small>"+(Pn?"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E25\u0E48\u0E19\u0E41\u0E1A\u0E1A\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27":ht?"\u0E40\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34":"\u0E40\u0E0B\u0E1F\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07")+"<br>\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E25\u0E49\u0E32\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25</small>"))),o&&Oe("#catalogue")&&(Yd=Oe("#catalogue").scrollLeft||0),["fair","arena","sprint","cute","cupResult","ranks","market"].includes(j)&&(u=W1()),Ho.innerHTML=K0(u),X0(),N1(),o&&Oe("#catalogue")&&(Oe("#catalogue").scrollLeft=Yd),ka(nn&&t?{...T,room:nn.room}:T,n&&!["choose","boxes","mail"].includes(j))}var ap=["#ef3353","#239a98","#e18c22","#8262cd","#ed649a"],D0=n=>U("box"+n,_o(ap[n]),"","pick "+(Gd===n?"on":"")).replace(/aria-label="[^"]*"/,'aria-label="\u0E01\u0E25\u0E48\u0E2D\u0E07 '+(n+1)+'"');function $d(n){if(qt)return ne("\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E33\u0E25\u0E31\u0E07\u0E07\u0E35\u0E1A\u0E2D\u0E22\u0E39\u0E48");if(vl(),yt()-Wd[n]<3e3)return ne("\u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48\u0E19\u0E30");if(Wd[n]=yt(),n===3){Cn("sleep"),jn("sleep"),qt=setTimeout(()=>{qt=0,N0(3)},1e4),Os("sleep"),Ue(""),ne("\u0E01\u0E33\u0E25\u0E31\u0E07\u0E07\u0E35\u0E1A 10 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35");return}N0(n)}function N0(n){Of(T,Ot(),1),Lu(V,n),jn(n===3||n===1?"":zd[n],n===3||n===1?0:7e3);let e=Xt(V),t=Kg(V,n,qd),i=an(V),s=[10,5,15,10,20][n]+t,r=n===4?1:n;V.stats[r]=Math.min(100,V.stats[r]+[30,10,35,40,20][n]),n===4&&(V.stats[3]=Math.max(0,V.stats[3]-5)),t&&(V.bond++,V.stats[1]=Math.min(100,V.stats[1]+6)),V.day!==Ot()&&(V.day=Ot(),V.care=[]),V.care.includes(n)||(V.care.push(n),V.bond+=5),wr(T),T.daily.care.includes(n)||T.daily.care.push(n);let o=T.coins,a=T.tickets;wr(T),V.xp+=s,dt(),Ue(""),Os(zd[n]),Gn(["food","heart","bath","moon","ball"][n]),Cn(zd[n]),ne(an(V)>i?an(V)===20?"\u0E42\u0E15\u0E40\u0E15\u0E47\u0E21\u0E27\u0E31\u0E22\u0E41\u0E25\u0E49\u0E27!":"\u0E40\u0E25\u0E40\u0E27\u0E25 "+an(V)+" \u0E41\u0E25\u0E49\u0E27!":(t?"\u0E02\u0E2D\u0E07\u0E42\u0E1B\u0E23\u0E14! ":n===0&&qd===e.avoid?"\u0E02\u0E2D\u0E40\u0E21\u0E19\u0E39\u0E2D\u0E37\u0E48\u0E19\u0E04\u0E23\u0E32\u0E27\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E30 ":"")+"+"+s+" XP"+(T.coins>o?" \xB7 +30 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D":"")+(a<T.tickets?" \xB7 +1 \u0E15\u0E31\u0E4B\u0E27":""))}function lp(n,e){if(xs||Gs)return Qu(e.endsWith(".json")?"save":"photo",n);let t=document.createElement("a");t.href=n,t.download=e,t.click()}async function Y1(){let n=document.createElement("canvas");n.width=1080,n.height=1350;let e=n.getContext("2d"),t=new Image;t.src=Cg(),await t.decode(),e.drawImage(t,0,-350,1080,1920*(Vn.dataset.scene==="bath"?1.14:Vn.dataset.scene==="park"?1.09:1));let i=Oe("#stage");if(Oe("#fallback").hidden){let s=1080*i.height/i.width;e.drawImage(i,0,1030-s*.69,1080,s)}else e.drawImage(Oe("#fallback"),20,70,1040,1040);e.fillStyle="#3d1a29ee",e.fillRect(0,1060,1080,290),e.textAlign="center",e.fillStyle="#fff1c5",e.font="700 66px m",e.fillText("MOCHI PAWS",540,120),e.fillText(V.name,540,1150,1e3),e.font="700 40px m",e.fillText(_n[V.b]+" \xB7 "+V.trait+" \xB7 Lv."+an(V)+" \xB7 "+new Date(V.date).toLocaleDateString("th-TH"),540,1220),e.fillText("Happy New Year 2027",540,1300),lp(n.toDataURL(),"MochiCard.png")}var Z0=n=>n?.ver===1&&M0(n.town)&&Qg(n)&&(n.house==null||Ya(n.house))&&(n.cards==null||Array.isArray(n.cards)&&n.cards.length<=48&&n.cards.every(An))&&[n.voice,n.fx].every(e=>e==null||Number.isFinite(e)&&e>=0&&e<=100)&&(n.room==null||Number.isInteger(n.room)&&n.room>=-1&&n.room<8)&&["home","naming","welcome","letter","reveal","greeting"].includes(n.phase)&&[n.coins,n.tickets,n.miss,n.rev,n.index].every(e=>Number.isSafeInteger(e)&&e>=0)&&Array.isArray(n.best)&&Array.isArray(n.owned)&&n.daily&&Array.isArray(n.daily.care)&&n.daily.care.every(Number.isInteger)&&Number.isSafeInteger(n.daily.paid)&&n.daily.paid>=0&&n.daily.paid<=40&&n.best.length===2&&n.best.every(e=>Number.isSafeInteger(e)&&e>=0)&&n.owned.every(e=>L0.includes(e))&&typeof n.player=="string"&&(n.phase!=="reveal"||Number.isInteger(n.knock)&&n.knock>=0&&n.knock<=2&&Number.isInteger(n.box)&&n.box>=0&&n.box<=4)&&Array.isArray(n.pets)&&Lg(n)&&v0(n)&&(n.phase==="welcome"?n.pets.length===0:!!n.pets[n.index])&&n.pets.every(e=>S0(e)&&g0(e)&&(e.sex==null||[0,1,2].includes(e.sex))&&Number.isInteger(e.b)&&Ui[e.b]&&Array.isArray(e.items)&&e.items.every(t=>L0.includes(t))&&(!e.day||Array.isArray(e.care))&&typeof e.name=="string"&&e.name.length<40&&Wi.includes(e.trait)&&Number.isFinite(e.xp)&&e.xp>=0&&Array.isArray(e.stats)&&e.stats.length===4&&e.stats.every(t=>Number.isFinite(t)&&t>=0&&t<=100)&&Number.isFinite(e.tick)&&Number.isFinite(e.date)&&Number.isFinite(e.bond));function nh(n){if(gl)return ne("\u0E23\u0E2D\u0E1C\u0E25\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48");if(Ln&&!/^(import|export|recover[0-4])$/.test(n))return;if(["powerMode","pulseMode","remind","remindOff","addMobile"].includes(n))return g1(n);if(["roll","hello","do1","buy","knock"].includes(n)&&ep(),n==="checkUpdate")return Qd(!0);if(n==="webAccount")return Qu("account");if(n==="shareFriend")return S1();if(n==="vault")return Ue("vault");if(n==="unsync")return Vi?ne("\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E01\u0E48\u0E2D\u0E19"):(_l(null),ni("\u0E1B\u0E34\u0E14\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27"),ze());if(n==="enableSync"||n==="netBackup"||n==="netLoad")return F0(n==="enableSync"?"enable":n==="netBackup"?"push":"pull");if(n.startsWith("recover")){if(Vi)return ne("\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E01\u0E48\u0E2D\u0E19");try{let t=Vs(JSON.parse(U0()[+n.slice(7)].raw));confirm("\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19 "+Yu(t)+" \u0E41\u0E25\u0E30\u0E1E\u0E31\u0E01\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E04\u0E25\u0E32\u0E27\u0E14\u0E4C?")&&Zu(t,"\u0E01\u0E48\u0E2D\u0E19\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19")}catch{ne("\u0E01\u0E39\u0E49\u0E40\u0E0B\u0E1F\u0E19\u0E35\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49")}return}if(!qt&&["places","dress","book","opts","mail","care","play"].includes(n)&&jn(),qt&&!["wake","sound","photo"].includes(n))return ne("\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");["listen","name","hello","sound"].includes(n)||Cn(["knock","buy"].includes(n)?n:590);let e=+n.slice(-1);if(Oe("#nick")&&(Xu=Oe("#nick").value.trim()),n==="sound"||n==="quiet"){let t=n==="sound"?"mute":n;return T[t]=!T[t],T.mute&&wl(),dt(),ze()}if(j==="arrange"||["arrange","orbitL","orbitR"].includes(n))return L1(n);if(n.startsWith("nest")||n.startsWith("kin"))return R1(n);if(n.startsWith("ff"))return q1(n);if(j==="sprint"&&(ln=null),n==="jobs"||j==="jobs"&&(n==="back"||n.startsWith("wk")))return O1(n);if(n==="city"||j==="city"&&(n.startsWith("ct")||n==="back"&&zt>=0))return rp(n);if(j==="family"&&n.startsWith("lead")&&zo().includes(T.pets[+n.slice(4)]))return I0(+n.slice(4)),Ue("studio");if(j==="family"&&n.startsWith("join"))return v1(+n.slice(4));if(j==="family"&&n==="back")return Ue("studio");if(j==="studio"&&n.startsWith("duet")&&zo().includes(T.pets[+n.slice(4)]))return P0(+n.slice(4),!0);if(n==="family")return Ue("family");if(n.startsWith("net"))return k0(n);if(n.startsWith("buddy"))return P0(+n.slice(5));if(n.startsWith("house")){let t=Mi.friends[+n.slice(5)],[i,s,r,,o]=An(t.card);nn=t,gs=s,ki=!!r,Ue("model"),hl(s,!r,Wi[o]),ne("\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07 "+i);return}if(nn&&j==="model"&&n!=="listen")return nn=null,Ue("online");if(n.endsWith("MP")||n.startsWith("guest")||n.startsWith("forget"))return Q1(n);if(n==="export")return lp("data:application/json;charset=utf-8,"+encodeURIComponent(Ln?Rn:JSON.stringify(T)),"MochiSave.json");if(n==="import"){let t=Oe("#file");return t.onchange=async()=>{try{let i=Vs(JSON.parse(await t.files[0].text()));if(Vi)return ne("\u0E23\u0E2D\u0E0B\u0E34\u0E07\u0E01\u0E4C\u0E43\u0E2B\u0E49\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E01\u0E48\u0E2D\u0E19");confirm("\u0E41\u0E17\u0E19\u0E17\u0E35\u0E48\u0E40\u0E0B\u0E1F\u0E19\u0E35\u0E49\u0E14\u0E49\u0E27\u0E22\u0E1A\u0E49\u0E32\u0E19\u0E17\u0E35\u0E48\u0E21\u0E35 "+i.pets.length+" \u0E15\u0E31\u0E27?")&&Zu(i,"\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32")}catch{ne("\u0E44\u0E1F\u0E25\u0E4C\u0E40\u0E0B\u0E1F\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07")}},t.click()}if(n==="back"||n==="home")return yi=null,(j==="game"||n==="home"&&!qt)&&jn(),Yt=null,T.phase==="letter"&&!j?Io("home"):Ue("");if(n==="photo")return Y1().catch(()=>ne("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E20\u0E32\u0E1E\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E43\u0E19\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E19\u0E35\u0E49"));if(qt&&!["wake","home","back"].includes(n))return ne("\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(n==="choose"&&jn(),n==="choose"&&T.pets.length&&!T.tickets)return ne("\u0E17\u0E33\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E31\u0E1A\u0E15\u0E31\u0E4B\u0E27"),Ue("play");if(n==="autoRoom"||n.startsWith("place")&&n!=="places"){T.room=n==="autoRoom"?-1:e,jn(),dt(),Ue("");return}if(n.startsWith("team"))return jd=e,ze();if(n.startsWith("box")&&n!=="boxes")return Gd=e,ze();if(n==="roll"){if(T.phase==="home"&&!T.tickets||j!=="boxes")return;T.pets.length?T.tickets--:T.player=Xu||"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E23\u0E31\u0E01";let t=f0(O0()),i=T.pets.some(s=>s.b===t);return T.miss=i?T.miss+1:0,i&&(T.coins+=20,ne("\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C\u0E40\u0E14\u0E34\u0E21 +20 \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D")),T.index=T.pets.length,T.pets.push({petId:crypto.randomUUID(),b:t,sex:Ou([1,2]),name:Ou(A0),trait:Ou(Wi),xp:0,bond:0,date:yt(),tick:yt(),stats:[80,80,80,80],items:[]}),T.box=Gd,T.knock=0,Io("reveal")}if(n==="knock"||n==="skip")return Gn("heart"),++T.knock>=3||n==="skip"?(Cn("unbox"),Os("yay"),Io("naming")):(dt(),ze());if(n.startsWith("sex")){let t=Oe("#petname").value;V.sex=e,dt(),ze(),Oe("#petname").value=t;return}if(n==="listen"){if(T.mute)return ne("\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(!((T.voice??75)>0))return ne("\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E2A\u0E31\u0E15\u0E27\u0E4C\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32");j==="model"?hl(gs,!ki,V.trait):V&&hl(V.b,In(V).endsWith("Baby"),V.trait);return}if(n==="dice"){Oe("#petname").value=Ou(A0);return}if(n==="rename")return T.rename=!0,Io("naming");if(n==="name"){let t=Oe("#petname").value.trim();if(!t||(Intl.Segmenter?Array.from(new Intl.Segmenter("th").segment(t)):Array.from(t)).length>16)return ne("\u0E43\u0E2A\u0E48\u0E0A\u0E37\u0E48\u0E2D 1\u201316 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23");V.name=t,Cn("name");let i=!T.rename&&T.pets.length===1;return T.rename=!1,Io(i?"greeting":"home")}if(n==="hello")return Cn("hello"),V.items=["scarf"],Gn(),Io("letter");if(n==="do0")return Ue("meals");if(/^meal[0-5]$/.test(n))return qd=e,$d(0);if(n.startsWith("do"))return $d(e);if(n==="wake")return jn(),clearTimeout(qt),qt=0,Os("yay"),Ue("");if(qt)return ne("\u0E1B\u0E25\u0E38\u0E01\u0E19\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(n.startsWith("switch"))return I0(+n.slice(6)),Ue("");if(n==="age"&&an(V)>=20)return V.small=!V.small,dt(),Ue("");if(n==="guide")return T.guided=!0,dt(),Ue("moves");if(n==="moves"&&!T.guided&&(T.guided=!0,dt()),n==="moves"&&T.quiet)return ne("\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");if(/^move[0-5]$/.test(n)){if(T.quiet)return ne("\u0E40\u0E1B\u0E34\u0E14\u0E01\u0E32\u0E23\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27\u0E43\u0E19\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30");jn(),Ue(""),Os(["walk","paw","scratch","roll","yawn","love"][e]),e===5&&(Gn(),Cn("pet"));return}if(n.startsWith("show"))return gs=+n.slice(4),ki=!1,Ue("model");if(n.startsWith("filter"))return Wu=e,ze();if(n==="grow")return ki=!ki,ze();if(n==="prev"||n==="next"){let t=vn.filter(s=>+s.cat===Wu).sort((s,r)=>s.id.localeCompare(r.id)),i=t.indexOf(vn[gs]);return gs=vn.indexOf(t[(i+(n==="prev"?23:1))%24]),ze()}if(n==="dress"||n==="cancel"||n.startsWith("cat"))return yi=null,n.startsWith("cat")&&(Vd=e),Ue("dress");if(n.startsWith("item")||n==="buy"){let t=n==="buy"?yi:+n.slice(4),i=us[t];if(!i)return;if(!T.owned.includes(i[0])){if(n!=="buy")return yi=t,ze();if(T.coins<i[2])return ne("\u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D \u0E25\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19\u0E21\u0E34\u0E19\u0E34\u0E40\u0E01\u0E21");T.coins-=i[2],T.owned.push(i[0]),Gn("coin")}return yi=null,V.items=Lf(V.items,i),dt(),ze()}if(n.startsWith("mini"))return K1(e);if(n==="resume"){Yt.pause=!1,Yt.last=performance.now(),Oe("#pause").innerHTML="";return}if(n.startsWith("card"))return J1(+n.slice(4));Ue(n)}Ho.onclick=n=>{let e=n.target.closest("button")?.dataset.a;e&&nh(e)};var vi,Bu=0;Z1();function Z1(){let n=Oe("#stage");n.ontouchmove=e=>{if(!Ml()&&e.touches.length===2){vi=null;let[t,i]=e.touches,s=Math.hypot(t.clientX-i.clientX,t.clientY-i.clientY);Bu&&sl(0,s/Bu),Bu=s}},n.ontouchend=()=>Bu=0}Oe("#stage").onpointerdown=n=>{if(Ml()){n.target.setPointerCapture(n.pointerId),ju={...Id(n),x:n.clientX,y:n.clientY};return}!V||j&&j!=="model"||qt||(n.target.setPointerCapture(n.pointerId),vi={x:n.clientX,floor:!j&&n.offsetY>n.target.clientHeight*.58,head:!j&&n.offsetY/n.target.clientHeight<.56&&Math.abs(n.offsetX/n.target.clientWidth-.5)<.33})};Oe("#stage").onpointermove=n=>{vi?.floor?Rd((n.offsetX/n.target.clientWidth-.5)*2.65):vi&&!vi.head&&(sl((n.clientX-vi.x)*.015),vi.x=n.clientX)};Oe("#stage").onpointercancel=()=>{ju=vi=null};Oe("#stage").onpointerup=n=>{if(Ml())return k1(n);vi?.floor&&Rd((n.offsetX/n.target.clientWidth-.5)*2.65),vi?.head&&(T.phase==="home"&&ep(),T.phase==="greeting"?nh("hello"):T.phase==="home"&&$d(1)),vi=null};Oe("#stage").onwheel=n=>!Ml()&&sl(0,n.deltaY>0?.95:1.05);function K1(n){j==="city"&&Ue("play"),Pd("",[],T.quiet),jn(n?"memory":"catch"),j="game";let e=Yt={i:n,score:0,last:performance.now(),t:n?-2:0,end:n?45:30,x:.5,pair:[],got:[],combo:0},t=Ui.slice();e.faces=Array.from({length:6},()=>t.splice(Math.floor(Math.random()*t.length),1)[0]);let i=Array.from({length:12},(r,o)=>o%6);for(let r=11;r>0;r--){let o=Math.floor(Math.random()*(r+1));[i[r],i[o]]=[i[o],i[r]]}if(e.deck=i,Ho.innerHTML=Ke(n?"\u0E08\u0E31\u0E1A\u0E04\u0E39\u0E48\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19":"\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34",'<p id="score"></p><div id="pause"></div>'+(n?'<div class="cards">'+i.map((r,o)=>U("card"+o,"","paw")).join("")+"</div>":'<div id="field"></div>')+"<small>"+(n?"\u0E41\u0E15\u0E30\u0E44\u0E1E\u0E48\u0E17\u0E35\u0E25\u0E30\u0E04\u0E39\u0E48\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A 6 \u0E04\u0E39\u0E48":"\u0E25\u0E32\u0E01\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32\u0E2B\u0E23\u0E37\u0E2D\u0E43\u0E0A\u0E49\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E23\u0E31\u0E1A\u0E42\u0E21\u0E08\u0E34")+"</small>"),n)Gu();else{let o=function(a){e.pause||(e.x=Math.min(.89,Math.max(.11,(a.clientX-r.getBoundingClientRect().left)/r.clientWidth)))},r=Oe("#field");e.drops=Array.from({length:30},(a,l)=>({x:.08+.84*Math.random(),t:l*.9})),r.innerHTML=_o()+$n("basket"),e.basket=r.lastChild,e.basket.style="width:25%;top:88%",r.firstChild.remove(),r.onpointerdown=a=>{r.setPointerCapture(a.pointerId),o(a)},r.onpointermove=a=>{a.buttons&&o(a)}}function s(r){if(Yt===e){if(!e.pause){if(e.t+=Math.max(0,Math.min(1,(r-e.last)/1e3)),e.last=r,Oe("#score").textContent=e.t<0?"\u0E08\u0E33\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E43\u0E2B\u0E49\u0E14\u0E35!":Math.max(0,Math.ceil(e.end-e.t))+" \u0E27\u0E34 \xB7 "+e.score+" \u0E04\u0E30\u0E41\u0E19\u0E19",n)!e.hidden&&e.t>=0&&(e.hidden=!0,Gu()),e.lock&&e.t>=e.lock&&(e.lock=0,e.pair=[],Gu());else{e.basket.style.left=e.x*100+"%";for(let o of e.drops){let a=(e.t-o.t)/1.6;if(!(a<0||o.done)){if(!o.el){let l=Oe("#field");l.insertAdjacentHTML("beforeend",_o(ap[Math.floor(Math.random()*5)])),o.el=l.lastChild,o.el.style.left=o.x*100+"%"}o.el.style.top=a*92+"%",a>=.9&&Math.abs(o.x-e.x)<.155?(e.score+=10,++e.combo===5&&(e.score+=10,e.combo=0,Gn()),o.done=!0,Cn(740)):a>=1&&(o.done=!0,e.combo=0),o.done&&o.el.remove()}}}if(e.t>=e.end||e.got.length===12)return $1(e)}requestAnimationFrame(s)}}requestAnimationFrame(s)}function K0(n){return window.MOCHI?n.replace(/src="([a-zA-Z-]+[.]png)"/g,(e,t)=>'src="'+window.MOCHI[t]+'"'):n}function Gu(){let n=Yt;document.querySelectorAll(".cards button").forEach((e,t)=>{let i=n.deck[t];e.innerHTML=K0(n.t<0||n.pair.includes(t)||n.got.includes(t)?'<img src="'+n.faces[i]+'-Baby.png">':$n("paw")),e.classList.toggle("on",n.got.includes(t)),e.setAttribute("aria-label","\u0E44\u0E1E\u0E48 "+(t+1))})}function J1(n){let e=Yt;!e||e.pause||e.t<0||e.lock||e.pair.includes(n)||e.got.includes(n)||(e.pair.push(n),e.pair.length===2&&(e.deck[e.pair[0]]===e.deck[n]?(e.got.push(...e.pair),e.score+=50,e.pair=[],Cn(960)):e.lock=e.t+.65),Gu())}function $1(n){if(!Yt)return;Yt=null,jn(),Cn("prize"),n.got.length===12&&(n.score+=Math.floor(Math.max(0,45-n.t))*2),wr(T);let e=T.daily,t=T.coins,i=T.tickets,s=Math.min(40-e.paid,Math.floor(n.score/20));e.paid+=s,T.coins+=s,e.play=!0,wr(T),T.best[n.i]=Math.max(T.best[n.i],n.score),dt(),Ho.innerHTML=Ke("\u0E40\u0E01\u0E48\u0E07\u0E21\u0E32\u0E01!",Pe("<h2>"+n.score+" \u0E04\u0E30\u0E41\u0E19\u0E19</h2>","+"+(T.coins-t)+" \u0E40\u0E2B\u0E23\u0E35\u0E22\u0E0D"+(T.tickets>i?" \xB7 +1 \u0E15\u0E31\u0E4B\u0E27":""),En("mini"+n.i,"\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","play"),U("home","\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19","home"))),Gn()}document.onvisibilitychange=()=>{document.hidden&&wl(),document.hidden&&Yt?(Yt.pause=!0,Oe("#pause").innerHTML=U("resume","\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D")):Yt||vl()};document.onkeydown=n=>{n.key==="Escape"&&j&&nh("back"),Yt&&!Yt.pause&&n.key.startsWith("Arrow")&&(Yt.x=Math.min(.89,Math.max(.11,Yt.x+(n.key==="ArrowRight"?.07:-.07))))};d1();ze();setTimeout(()=>{let n=Oe("#launch");n&&(n.style.opacity=0,n.style.pointerEvents="none",setTimeout(()=>n.remove(),330))},T.quiet?0:1050);Vo(400);Qd();setInterval(()=>{document.hidden||(Vo(50),Qd())},6e4);function Bo(n=!1){return kd([V.name,V.b,+In(V).endsWith("Adult"),V.sex||0,Wi.indexOf(V.trait),...n?[Xt(V).n,T.house||vo()]:[]])}function j1(){let n=(T.cards||[]).map((e,t)=>{let[i,s,r,o,a]=An(e);return'<div class="paper"><img width="90" src="'+Ui[s]+"-"+(r?"Adult":"Baby")+'.png"><br>'+ot(i)+" \xB7 "+_n[s]+"<br><small>"+Ku[o]+" \xB7 "+Wi[a]+"</small>"+qe(U("guest"+t,"\u0E40\u0E22\u0E35\u0E48\u0E22\u0E21","paw"),U("forget"+t,"\u0E25\u0E1A"))+"</div>"});return Ke("\u0E0A\u0E21\u0E23\u0E21\u0E42\u0E21\u0E08\u0E34 \xB7 "+n.length+"/48",Pe("<small>\u0E41\u0E25\u0E01\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E0A\u0E37\u0E48\u0E2D \u0E2A\u0E32\u0E22\u0E1E\u0E31\u0E19\u0E18\u0E38\u0E4C \u0E27\u0E31\u0E22 \u0E40\u0E1E\u0E28 \u0E41\u0E25\u0E30\u0E19\u0E34\u0E2A\u0E31\u0E22<br>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07 \u0E20\u0E32\u0E1E\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E44\u0E21\u0E48\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34</small>",'<input aria-label="\u0E23\u0E2B\u0E31\u0E2A\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19" readonly id="mine" value="'+Bo()+'">',qe(U("copyMP","\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E23\u0E2B\u0E31\u0E2A"),U("shareMP","\u0E41\u0E0A\u0E23\u0E4C\u0E01\u0E32\u0E23\u0E4C\u0E14","heart")),'<input maxlength="500" id="invite" placeholder="\u0E27\u0E32\u0E07\u0E23\u0E2B\u0E31\u0E2A MP7- \u0E02\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19">',En("joinMP","\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19","paw"),...n,U("book","\u0E01\u0E25\u0E31\u0E1A\u0E2A\u0E21\u0E38\u0E14")))}function Q1(n){if(n==="joinMP")try{let e=kd(An(Oe("#invite").value.trim()));if(e===Bo())return ne("\u0E19\u0E35\u0E48\u0E04\u0E37\u0E2D\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E02\u0E2D\u0E07\u0E19\u0E49\u0E2D\u0E07\u0E40\u0E2D\u0E07");if(T.cards??=[],T.cards.includes(e))return ne("\u0E21\u0E35\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E19\u0E35\u0E49\u0E41\u0E25\u0E49\u0E27");if(T.cards.length>=48)return ne("\u0E0A\u0E21\u0E23\u0E21\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27");T.cards.unshift(e),dt(),ze(),ne("\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E41\u0E25\u0E49\u0E27")}catch{ne("\u0E15\u0E23\u0E27\u0E08\u0E23\u0E2B\u0E31\u0E2A\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}else if(n==="shareMP"&&navigator.share)navigator.share({text:Bo()}).catch(()=>{});else if(n.endsWith("MP")){Oe("#mine").select();try{navigator.clipboard.writeText(Bo()).then(()=>ne("\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27"),()=>ne("\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01"))}catch{ne("\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01")}}else if(n.startsWith("forget"))confirm("\u0E25\u0E1A\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E43\u0E1A\u0E19\u0E35\u0E49?")&&(T.cards.splice(+n.slice(6),1),dt(),ze());else{let[e,t,i,,s]=An(T.cards[+n.slice(5)]);gs=t,ki=!!i,Ue("model"),hl(t,!i,Wi[s]),ne(e+" \xB7 "+Wi[s])}}!xs&&!Gs&&!window.MOCHI&&location.protocol==="https:"&&"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
