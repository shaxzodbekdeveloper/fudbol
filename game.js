(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var DIFF=[{n:'Oson',def:3.6,gk:3.8,tk:0.5,err:1.8},{n:'O’rta',def:4.6,gk:5.5,tk:1,err:1.1},{n:'Qiyin',def:5.6,gk:7,tk:1.8,err:0.6}];
var TEAMS=[
 {n:'META IT SCHOOL',c:0xffb81c,s:0x0e1b2e,k:0x2fb36d,names:['MIRSHOXID','M.AZIZ','IZZATILO','SHAXZOD','SHAMIL','KAMOLDIN','AYU','SALOHIDIN','POLAT','RONALDO','MESSI','PELE']},
 {n:'Madrid Burgutlari',c:0xc0392b,s:0xf2f0e6,k:0x6c3fb0,names:['Marco','Luka','Diego','Mateo','Nico','Pablo','Hugo','Ivan']},
 {n:'Sakura Qilichlari',c:0x2c5aa0,s:0xf2f0e6,k:0xe67e22,names:['Kenji','Ryo','Takumi','Haru','Sora','Daiki','Yuto','Ren']},
 {n:'Sahro Shamollari',c:0x1c8f5a,s:0xf2f0e6,k:0x222222,names:['Karim','Omar','Yusuf','Idris','Samir','Tariq','Nabil','Zaid']}];
var SKIN=[0xf0c8a0,0xd9a074,0xb07a50,0x7a4c2e],HAIR=[0x111111,0x3a2616,0x7a5230,0xc9a15a];
var HOMES=[[-28.5,0],[-17,-6],[-17,6],[-7,0],[2,-9],[2,9]];
var di=1,tm0=0,tm1=1,state='menu',sA=0,sB=0,timeLeft=120,goalT=0,toastT=0,goalSide=1;
var best=0;try{best=parseInt(localStorage.getItem('f3dbest2')||'0',10)||0}catch(e){}

/* ---------- scene ---------- */
var renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.95;
document.body.insertBefore(renderer.domElement,document.body.firstChild);
var scene=new THREE.Scene();scene.background=(function(){var c=document.createElement('canvas');c.width=2;c.height=256;var x=c.getContext('2d'),g2=x.createLinearGradient(0,0,0,256);g2.addColorStop(0,'#050a16');g2.addColorStop(1,'#1b3150');x.fillStyle=g2;x.fillRect(0,0,2,256);return new THREE.CanvasTexture(c)})();scene.fog=new THREE.Fog(0x0e1b2e,80,190);
var cam=new THREE.PerspectiveCamera(42,1,0.1,300);
function resize(){var w=innerWidth,h=innerHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
scene.add(new THREE.HemisphereLight(0xdfe8ff,0x1f3a24,0.55));
var sun=new THREE.DirectionalLight(0xfff2d0,0.9);sun.position.set(20,45,12);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
var sh=sun.shadow.camera;sh.left=-45;sh.right=45;sh.top=30;sh.bottom=-30;sh.near=1;sh.far=120;scene.add(sun);var glc=document.createElement('canvas');glc.width=glc.height=64;var glx=glc.getContext('2d'),glg=glx.createRadialGradient(32,32,0,32,32,32);glg.addColorStop(0,'rgba(255,244,200,0.9)');glg.addColorStop(1,'rgba(255,244,200,0)');glx.fillStyle=glg;glx.fillRect(0,0,64,64);var glowTex=new THREE.CanvasTexture(glc);
var CN=160,cpos=new Float32Array(CN*3),cvel=new Float32Array(CN*3),ccol=new Float32Array(CN*3),cgeo=new THREE.BufferGeometry();cgeo.setAttribute('position',new THREE.BufferAttribute(cpos,3));cgeo.setAttribute('color',new THREE.BufferAttribute(ccol,3));
var conf=new THREE.Points(cgeo,new THREE.PointsMaterial({size:0.35,vertexColors:true,toneMapped:false}));conf.frustumCulled=false;conf.visible=false;scene.add(conf);var confT=0;
function burst(side){for(var i=0;i<CN;i++){cpos[i*3]=side*29;cpos[i*3+1]=2;cpos[i*3+2]=(Math.random()-0.5)*8;cvel[i*3]=-side*Math.random()*9;cvel[i*3+1]=6+Math.random()*9;cvel[i*3+2]=(Math.random()-0.5)*12;var c=[[1,0.72,0.1],[1,1,1],[0.2,0.9,1],[1,0.3,0.4]][i%4];ccol[i*3]=c[0];ccol[i*3+1]=c[1];ccol[i*3+2]=c[2]}cgeo.attributes.color.needsUpdate=true;conf.visible=true;confT=3}
var trail=[],thist=[];for(var ti=0;ti<10;ti++){var tsp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,opacity:0.6-ti*0.05}));tsp.scale.setScalar(1.1-ti*0.07);tsp.visible=false;scene.add(tsp);trail.push(tsp)}
var rim=new THREE.DirectionalLight(0x9db8ff,0.4);rim.position.set(-25,18,-20);scene.add(rim);

var cv=document.createElement('canvas');cv.width=1024;cv.height=683;var g=cv.getContext('2d'),sx=1024/60,sy=683/40;
for(var i=0;i<12;i++){g.fillStyle=i%2?'#2aa04f':'#1b7f38';g.fillRect(i*1024/12,0,1024/12+1,683)}
for(var nn=0;nn<9000;nn++){g.fillStyle='rgba(0,0,0,'+Math.random()*0.05+')';g.fillRect(Math.random()*1024,Math.random()*683,2,2)}
g.fillStyle='rgba(255,255,255,0.05)';g.font='bold 40px Arial';g.textAlign='center';g.fillText('META IT',290,110);g.fillText('SCHOOL',770,110);g.fillText('META IT',290,600);g.fillText('SCHOOL',770,600);
g.strokeStyle='#f2f0e6';g.lineWidth=4;
function R(a,b,c,d){g.strokeRect((a+30)*sx,(b+20)*sy,(c-a)*sx,(d-b)*sy)}
R(-29.5,-19.5,29.5,19.5);R(-29.5,-11,-17.5,11);R(17.5,-11,29.5,11);R(-29.5,-5.5,-24.5,5.5);R(24.5,-5.5,29.5,5.5);
g.beginPath();g.moveTo(512,0);g.lineTo(512,683);g.stroke();g.beginPath();g.ellipse(512,341,5*sx,5*sy,0,0,7);g.stroke();
var pt=new THREE.CanvasTexture(cv);pt.anisotropy=4;
var pitch=new THREE.Mesh(new THREE.PlaneGeometry(60,40),new THREE.MeshStandardMaterial({map:pt,roughness:0.95}));pitch.rotation.x=-Math.PI/2;pitch.receiveShadow=true;scene.add(pitch);
var gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshLambertMaterial({color:0x16301f}));gr.rotation.x=-Math.PI/2;gr.position.y=-0.05;scene.add(gr);

var white=new THREE.MeshLambertMaterial({color:0xf2f0e6});
function goal(s){var q=new THREE.Group();
 [-3.66,3.66].forEach(function(z){var p=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,2.44,10),white);p.position.set(0,1.22,z);p.castShadow=true;q.add(p)});
 var bar=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,7.42,10),white);bar.rotation.x=Math.PI/2;bar.position.y=2.44;q.add(bar);
 var net=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.44,7.32,4,4,10),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:0.3}));
 net.position.set(s*1.2,1.22,0);q.add(net);q.position.x=s*30;scene.add(q)}
goal(1);goal(-1);

// stadium bowl: three tiers, blue and garnet seats
var cc=document.createElement('canvas');cc.width=128;cc.height=32;var cg=cc.getContext('2d');
var seat=['#1d3f8f','#8c1b3a','#1d3f8f','#8c1b3a','#f2f0e6','#2a56b8'];
for(var xx=0;xx<128;xx+=16){cg.fillStyle=(xx/16)%2?'#16336f':'#6e1530';cg.fillRect(xx,0,16,32)}for(var qn=0;qn<260;qn++){cg.fillStyle=['#e8e4d8','#d9a074','#ffb81c','#222'][qn%4];cg.fillRect((Math.random()*127)|0,(Math.random()*31)|0,2,2)}
var ct=new THREE.CanvasTexture(cc);ct.magFilter=THREE.NearestFilter;var cm=new THREE.MeshLambertMaterial({map:ct});
var roof=new THREE.Mesh(new THREE.RingGeometry(47,64,72),new THREE.MeshStandardMaterial({color:0x1a2438,roughness:0.6,metalness:0.4,side:THREE.DoubleSide}));roof.rotation.x=-Math.PI/2;roof.scale.set(1.2,0.85,1);roof.position.y=17;scene.add(roof);
var dm=new THREE.Object3D();for(var t=0;t<3;t++){var im=new THREE.InstancedMesh(new THREE.BoxGeometry(2*Math.PI*(40+t*6)/72*1.15+0.8,5+t*0.6,5.5),cm,72);im.frustumCulled=false;scene.add(im);for(var n=0;n<72;n++){
 var a=n/72*Math.PI*2,rx=40+t*6,rz=30+t*6,y=2+t*4.5;
 
 dm.position.set(Math.cos(a)*rx,y,Math.sin(a)*rz);dm.lookAt(0,y,0);dm.updateMatrix();im.setMatrixAt(n,dm.matrix)}}
var ac=document.createElement('canvas');ac.width=1024;ac.height=64;var ag=ac.getContext('2d');ag.fillStyle='#0e1b2e';ag.fillRect(0,0,1024,64);ag.fillStyle='#ffb81c';ag.font='bold 40px Arial';ag.textAlign='center';for(var ai=0;ai<2;ai++)ag.fillText('META IT SCHOOL',256+ai*512,46);var at=new THREE.CanvasTexture(ac),adm=new THREE.MeshBasicMaterial({map:at}),adb=adm;
[[0,-21.5,64,0],[0,21.5,64,0],[-32,0,44,1],[32,0,44,1]].forEach(function(q,i){
 var bx=new THREE.Mesh(new THREE.BoxGeometry(q[3]?0.4:q[2],1,q[3]?q[2]:0.4),i%2?adm:adb);bx.position.set(q[0],0.5,q[1]);scene.add(bx)});
['ULTRAS TOSHKENT','KO’K–BORDO KUCHI','MUHLISLAR №1','YO’LBARS XOLDIK','GOAL BOYS','TRIBUNA 12','SAMARQAND BAND','FAN SEKTOR'].forEach(function(nm,i){
 var c2=document.createElement('canvas');c2.width=256;c2.height=64;var x2=c2.getContext('2d');x2.fillStyle=i%2?'#8c1b3a':'#1d3f8f';x2.fillRect(0,0,256,64);x2.strokeStyle='#f2f0e6';x2.lineWidth=4;x2.strokeRect(2,2,252,60);x2.fillStyle='#f2f0e6';x2.font='bold 24px Arial';x2.textAlign='center';x2.fillText(nm,128,41);
 var bn=new THREE.Mesh(new THREE.PlaneGeometry(9,2.25),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c2)})),an=(i+0.5)/8*Math.PI*2;
 bn.position.set(Math.cos(an)*36.8,3.6,Math.sin(an)*26.8);bn.lookAt(0,3.6,0);scene.add(bn)});
var sc3=document.createElement('canvas');sc3.width=1024;sc3.height=128;var s3=sc3.getContext('2d');s3.fillStyle='#0e1b2e';s3.fillRect(0,0,1024,128);s3.strokeStyle='#ffb81c';s3.lineWidth=8;s3.strokeRect(6,6,1012,116);s3.fillStyle='#f2f0e6';s3.font='bold 74px Arial';s3.textAlign='center';s3.fillText('META IT SCHOOL STADIUM',512,92);
var big=new THREE.Mesh(new THREE.PlaneGeometry(44,5.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc3)}));big.position.set(0,11,-39.1);scene.add(big);
[[-50,-38],[50,-38],[-50,38],[50,38]].forEach(function(q){
 var pl=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.5,26,8),new THREE.MeshLambertMaterial({color:0x444c5a}));pl.position.set(q[0],13,q[1]);scene.add(pl);
 var lp=new THREE.Mesh(new THREE.SphereGeometry(1.6,12,8),new THREE.MeshBasicMaterial({color:0xfff2c0}));lp.position.set(q[0],27,q[1]);scene.add(lp);var gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));gl.scale.set(22,22,1);gl.position.copy(lp.position);scene.add(gl)});

/* ---------- people ---------- */
function mk(c){return new THREE.MeshStandardMaterial({color:c,roughness:0.75,metalness:0.05})}
function box(w,h,d,c,x,y,z,par){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mk(c));m.position.set(x,y,z);m.castShadow=true;par.add(m);return m}
function human(shirt,shorts,inf){
 var q=new THREE.Group(),sk=SKIN[inf.sk],hc=HAIR[inf.hc];q.rotation.order='YXZ';
 var tor=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.37,0.85,14),mk(shirt));tor.position.y=1.3;tor.scale.set(1.15,1,0.65);tor.castShadow=true;q.add(tor);
 box(0.74,0.3,0.4,shorts,0,0.84,0,q);
 [[-0.232,Math.PI,inf.name],[0.232,0,null]].forEach(function(s){var pl=new THREE.Mesh(new THREE.PlaneGeometry(0.46,0.46),tagTex(s[2],inf.num,shorts));pl.position.set(0,1.34,s[0]);pl.rotation.y=s[1];q.add(pl)});
 var h=new THREE.Group();h.position.y=2.0;q.add(h);
 var sk1=new THREE.Mesh(new THREE.SphereGeometry(0.25,18,14),mk(sk));sk1.scale.set(1,1.15,1.05);sk1.castShadow=true;h.add(sk1);
 var nk=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.1,0.15,8),mk(sk));nk.position.y=-0.3;h.add(nk);
 [-1,1].forEach(function(s){
  var ew=new THREE.Mesh(new THREE.SphereGeometry(0.045,10,8),mk(0xffffff));ew.position.set(s*0.09,0.04,0.215);ew.scale.z=0.5;h.add(ew);
  var pu=new THREE.Mesh(new THREE.SphereGeometry(0.024,8,6),mk(0x1a1208));pu.position.set(s*0.09,0.04,0.238);h.add(pu);
  box(0.1,0.02,0.02,hc,s*0.09,0.1,0.225,h);
  var ear=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),mk(sk));ear.position.set(s*0.255,0,0);h.add(ear)});
 var ns=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),mk(sk-0x101010));ns.position.set(0,-0.04,0.265);h.add(ns);
 box(0.1,0.018,0.02,0x7a2f2f,0,-0.12,0.24,h);
 if(inf.hs!==3){var cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,14,8,0,Math.PI*2,0,Math.PI*0.5),mk(hc));cap.position.y=0.13;cap.scale.y=inf.hs===1?0.75:0.6;h.add(cap)}
 if(inf.hs===1)for(var i=0;i<12;i++){var cu=new THREE.Mesh(new THREE.SphereGeometry(0.085,8,6),mk(hc)),a=i*2.4,r=0.2*(i%3+1)/3+0.05;cu.position.set(Math.cos(a)*r,0.3,Math.sin(a)*r);h.add(cu)}
 if(inf.hs===2){var bun=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,6),mk(hc));bun.position.set(0,0.34,-0.12);h.add(bun)}
 if(inf.bd){box(0.25,0.09,0.1,hc,0,-0.19,0.19,h);box(0.1,0.02,0.03,hc,0,-0.085,0.255,h)}
 q.userData.legs=[];q.userData.arms=[];
 [-1,1].forEach(function(s){
  var lg=new THREE.Group();lg.position.set(s*0.17,0.82,0);
  box(0.21,0.4,0.23,sk,0,-0.2,0,lg);box(0.19,0.42,0.21,shirt,0,-0.58,0,lg);box(0.2,0.1,0.32,0x111111,0,-0.84,0.05,lg);q.add(lg);q.userData.legs.push(lg);
  var ar=new THREE.Group();ar.position.set(s*0.44,1.62,0);
  box(0.15,0.3,0.15,shirt,0,-0.15,0,ar);box(0.12,0.32,0.12,sk,0,-0.46,0,ar);q.add(ar);q.userData.arms.push(ar)});
 var lc=document.createElement('canvas');lc.width=256;lc.height=64;var lx=lc.getContext('2d');lx.fillStyle='rgba(14,27,46,0.8)';lx.fillRect(0,8,256,48);lx.fillStyle=hex(shirt);lx.fillRect(0,8,10,48);lx.fillStyle='#fff';lx.font='bold 30px Arial';lx.textAlign='center';lx.fillText(inf.name,133,43);
 var lb=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(lc),depthTest:false,transparent:true,toneMapped:false}));lb.scale.set(3,0.75,1);lb.position.set(0,3.0,0);lb.renderOrder=10;q.add(lb);
 q.scale.setScalar(1.15);return q}

function mkInfo(t,i){var s=t*9+i*3+1;
 return{num:[1,2,3,4,5,6,12,13,14,7,10,11][i],name:TEAMS[t].names[i],sk:(s*7)%4,hs:(s+i)%4,hc:(s*5)%4,bd:(s*11)%5===0,spd:(i===3||(t===0&&i>8))?1.15:0.92+((s*5)%7)*0.035,shot:(i===5||(t===0&&i>8))?1.15:0.9+((s*3)%7)*0.04}}
var roster=[[],[]],ents=[],ctrl=null,owner=null,lastT=null,pen=null,rs=null,rsT=0,kit=0,ownT=0,lastOwn=null;
var mark=new THREE.Mesh(new THREE.RingGeometry(0.35,0.5,20),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,transparent:true,opacity:0.8}));mark.rotation.x=-Math.PI/2;mark.position.y=0.07;mark.visible=false;scene.add(mark);
var ring=new THREE.Mesh(new THREE.RingGeometry(0.7,0.88,28),new THREE.MeshBasicMaterial({color:0xffb81c,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=0.06;scene.add(ring);
function look(e){var T=TEAMS[e.team===0?tm0:tm1],a=e.team===0&&kit;return e.gk?[T.k,0x111111]:(a?[T.s,T.c]:[T.c,T.s])}
var benchG=new THREE.Group();scene.add(benchG);
function benchBuild(){while(benchG.children.length)benchG.remove(benchG.children[0]);var T=TEAMS[tm0],c=kit?[T.s,T.c]:[T.c,T.s];
 var st2=new THREE.Mesh(new THREE.BoxGeometry(19,0.4,1),mk(0x3a4352));st2.position.set(-8.5,0.2,-24.5);benchG.add(st2);
 var rf=new THREE.Mesh(new THREE.BoxGeometry(20,0.15,3),new THREE.MeshBasicMaterial({color:0x9db8ff,transparent:true,opacity:0.35}));rf.position.set(-8.5,3.4,-24.5);benchG.add(rf);
 for(var k=6;k<roster[0].length;k++){var h=human(c[0],c[1],roster[0][k]);h.position.set(-16+(k-6)*3,-0.28,-24.5);h.userData.legs[0].rotation.x=-1.35;h.userData.legs[1].rotation.x=-1.35;h.userData.arms[0].rotation.x=-0.3;h.userData.arms[1].rotation.x=-0.3;benchG.add(h)}}
function tagTex(name,num,col){var c=document.createElement('canvas');c.width=128;c.height=128;var x=c.getContext('2d');x.fillStyle=hex(col);x.textAlign='center';if(name){x.font='bold 22px Arial';x.fillText(name.toUpperCase(),64,26)}x.font='bold '+(name?80:60)+'px Arial';x.fillText(String(num),64,name?105:85);return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true})}
function setInfo(e,inf){var p=e.m?e.m.position.clone():new THREE.Vector3(),ry=e.m?e.m.rotation.y:0;if(e.m)scene.remove(e.m);
 var c=look(e);e.inf=inf;e.m=human(c[0],c[1],inf);e.m.position.copy(p);e.m.rotation.y=ry;scene.add(e.m)}
function buildTeams(){
 ents.forEach(function(e){scene.remove(e.m)});ents=[];
 [tm0,tm1].forEach(function(t,side){roster[side]=[];for(var i=0;i<TEAMS[t].names.length;i++)roster[side].push(mkInfo(t,i));
  for(var i=0;i<6;i++){var e={team:side,gk:i===0,slot:i,home:HOMES[i],v:{x:0,z:0},f:{x:side?-1:1,z:0},cd:0,m:null};setInfo(e,roster[side][i]);ents.push(e)}});
 ctrl=ents[3];resetPlay();benchBuild();
}
var bc=document.createElement('canvas');bc.width=256;bc.height=128;var bg=bc.getContext('2d');bg.fillStyle='#fff';bg.fillRect(0,0,256,128);bg.fillStyle='#111';
for(var a=0;a<8;a++)for(var b2=0;b2<2;b2++){bg.beginPath();bg.arc(16+a*32+(b2?16:0),28+b2*70,12,0,7);bg.fill()}
var ball=new THREE.Mesh(new THREE.SphereGeometry(0.3,20,14),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(bc),roughness:0.35}));ball.castShadow=true;ball.scale.setScalar(1.25);scene.add(ball);var bv={x:0,y:0,z:0};

function resetPlay(){
 ents.forEach(function(e){var s=e.team?-1:1;e.m.position.set(e.home[0]*s,0,e.home[1]);e.v.x=e.v.z=0;e.cd=0;e.f.x=s;e.f.z=0;e.m.rotation.y=Math.atan2(s,0)});
 ents[3].m.position.set(-1.6,0,0);ctrl=ents[3];owner=null;pen=null;lastT=null;ball.position.set(0,0.3,0);bv.x=bv.y=bv.z=0}
function toast(t,s){var e=$('toast');e.textContent=t;e.style.opacity=1;toastT=s||1.2}

/* ---------- input ---------- */
var keys={},joy={x:0,z:0},dribHeld=false,dribT=0,swT=0;
function setDrib(v){dribHeld=v;$('bDrib').classList.toggle('on',v)}
function pressDrib(){dribT=0.5;if(state==='play')toast('Dribling!',0.5)}
var ACH=[['first','Birinchi gol','O’yinda birinchi gol urish'],['hat','Xet-trik','Bir o’yinda 3 gol'],['win','G’olib','O’yinda g’alaba qozonish'],['clean','Devor','Gol o’tkazmay g’alaba'],['big','Katta hisob','3 va undan ko’p gol farqi bilan yutish'],['pen','Penalti ustasi','Penaltidan gol urish'],['post','Shtanga','To’p ustunga tegishi'],['hard','Qiyin yo’l','Qiyin darajada g’alaba']];
var got={},stats={m:0,g:0,w:0};try{got=JSON.parse(localStorage.getItem('f3dach')||'{}');stats=JSON.parse(localStorage.getItem('f3dst')||'{"m":0,"g":0,"w":0}')}catch(e){}
function save(){try{localStorage.setItem('f3dach',JSON.stringify(got));localStorage.setItem('f3dst',JSON.stringify(stats))}catch(e){}}
function ach(id){if(got[id])return;got[id]=1;save();var a=ACH.filter(function(x){return x[0]===id})[0],el=$('achT');el.textContent='Yutuq: '+a[1];el.style.opacity=1;setTimeout(function(){el.style.opacity=0},2600)}
function renderAch(){var L=$('achL');L.innerHTML='<p>O’yinlar: '+stats.m+' · Gollar: '+stats.g+' · G’alabalar: '+stats.w+'</p>';ACH.forEach(function(a){var d=document.createElement('div');d.className='btn alt sm'+(got[a[0]]?' sel':'');d.style.textAlign='left';d.textContent=(got[a[0]]?'✔ ':'○ ')+a[1]+' – '+a[2];L.appendChild(d)})}
addEventListener('keydown',function(e){var k=e.code;keys[k]=true;
 if(k==='Space'){e.preventDefault();if(!e.repeat)pressDrib();setDrib(true)}
 if(!e.repeat){if(k==='KeyJ')humanKick('long');if(k==='KeyK')humanKick('lob');if(k==='Escape'||k==='KeyP')pauseGame()}});
addEventListener('keyup',function(e){keys[e.code]=false;if(e.code==='Space')setDrib(false)});
function hold(id,dn,up){var el=$(id);el.addEventListener('pointerdown',function(e){e.preventDefault();dn()});
 ['pointerup','pointerleave','pointercancel'].forEach(function(n){el.addEventListener(n,function(){if(up)up()})})}
hold('bDrib',function(){pressDrib();setDrib(true)},function(){setDrib(false)});
hold('bLong',function(){humanKick('long')});hold('bLob',function(){humanKick('lob')});
var joyEl=$('joy'),knob=$('knob'),jid=null;
function jmove(e){var r=joyEl.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,l=Math.hypot(x,y),m=r.width/2-10;
 if(l>m){x*=m/l;y*=m/l;l=m}knob.style.transform='translate('+x+'px,'+y+'px)';joy.x=x/m;joy.z=y/m;if(l<8){joy.x=joy.z=0}}
joyEl.addEventListener('pointerdown',function(e){jid=e.pointerId;joyEl.setPointerCapture(jid);jmove(e)});
joyEl.addEventListener('pointermove',function(e){if(e.pointerId===jid)jmove(e)});
function jend(e){if(e.pointerId===jid){jid=null;joy.x=joy.z=0;knob.style.transform='none'}}
joyEl.addEventListener('pointerup',jend);joyEl.addEventListener('pointercancel',jend);

/* ---------- gameplay helpers ---------- */
function kick(e,type,human){
 var D=DIFF[di],p=e.m.position,b=ball.position,sg=e.team?-1:1;
 var gx=sg*30-p.x,gz=(Math.random()*2-1)*2.6-p.z,gl=Math.hypot(gx,gz),dx=e.f.x,dz=e.f.z;
 var aimed=!human||((dx*gx+dz*gz)/gl>0.6&&p.x*sg>-2);
 if(aimed){dx=gx/gl;dz=gz/gl}
 var dist=Math.abs(gx),err=(Math.random()-0.5)*0.025*(aimed?dist:10)*(human?1:D.err)*(type==='long'?1:0.5);
 var c=Math.cos(err),s=Math.sin(err),nx=dx*c-dz*s,nz=dx*s+dz*c,sp;
 if(type==='long'){sp=36*e.inf.shot;bv.y=2.6}else{var LT=(10+Math.sqrt(100+36*(b.y-0.3)))/18;sp=Math.min(22,(aimed?dist:13)*1.03/LT);bv.y=10}
 bv.x=nx*sp;bv.z=nz*sp;b.y=Math.max(b.y,0.35);owner=null;e.cd=0.45;lastT=e;if(pen&&e===pen.tk)pen.after=2.5;
 if(human)toast(type==='long'?'Uzoq zarba!':'Oshirish!',0.6)}
function humanKick(type){if(state!=='play')return;var p=ctrl.m.position,b=ball.position;
 if(Math.hypot(b.x-p.x,b.z-p.z)>1.9||b.y>1.3){toast('Top uzoqda',0.7);return}kick(ctrl,type,true)}
function turn(m,a,dt){var d=Math.atan2(Math.sin(a-m.rotation.y),Math.cos(a-m.rotation.y));m.rotation.y+=d*Math.min(1,12*dt)}
function mv(e,tx,tz,sp,dt){var p=e.m.position,ax=tx-p.x,az=tz-p.z,l=Math.hypot(ax,az);
 var kv=Math.min(1,8*dt);if(l>0.3){e.v.x+=(ax/l*sp-e.v.x)*kv;e.v.z+=(az/l*sp-e.v.z)*kv;e.f.x=ax/l;e.f.z=az/l;turn(e.m,Math.atan2(ax,az),dt)}else{e.v.x*=1-kv;e.v.z*=1-kv}p.x+=e.v.x*dt;p.z+=e.v.z*dt;
 p.x=Math.max(-29,Math.min(29,p.x));p.z=Math.max(-19,Math.min(19,p.z))}

function foul(f,v){var sg=v.team?-1:1,p=v.m.position;
 if(p.x*sg>17.5&&Math.abs(p.z)<11)restart('pen',v.team,sg*24,0,'Qoida buzildi – penalti!');else restart('fk',v.team,p.x,p.z,'Qoida buzildi – shtraf!')}
function restart(kind,team,sx,sz,msg){
 var sg=team?-1:1,tk=null,bd=1e9,ox=sg*-0.9,oz=0;pen=null;
 ents.forEach(function(e){if(e.team!==team||e.gk)return;var d=kind==='pen'?(e.slot===5?0:1):Math.hypot(e.m.position.x-sx,e.m.position.z-sz);if(d<bd){bd=d;tk=e}});
 if(kind==='throw'){ox=0;oz=-Math.sign(sz)*0.9}else if(kind==='corner'){ox=-Math.sign(sx)*0.9;oz=0}
 tk.m.position.set(sx+ox,0,sz+oz);tk.f.x=-ox/0.9;tk.f.z=-oz/0.9;tk.m.rotation.y=Math.atan2(tk.f.x,tk.f.z);
 ents.forEach(function(e){e.v.x=e.v.z=0;e.cd=0;if(e===tk)return;var q=e.m.position;
  if(kind==='pen'){if(e.gk){if(e.team!==team)q.z=0}else q.set(Math.sign(sx)*12,0,(e.slot-3)*3.2+(e.team?1.2:-1.2))}
  else if(e.team!==team&&!e.gk){var dx=q.x-sx,dz=q.z-sz,dl=Math.hypot(dx,dz);if(dl<5&&dl>0.01){q.x=Math.max(-29,Math.min(29,sx+dx/dl*5));q.z=Math.max(-19,Math.min(19,sz+dz/dl*5))}}});
 ball.position.set(sx,0.3,sz);bv.x=bv.y=bv.z=0;owner=null;
 if(tk.team===0)ctrl=tk;else{var b3=1e9;ents.forEach(function(e){if(e.team||e.gk)return;var d=Math.hypot(e.m.position.x-sx,e.m.position.z-sz);if(d<b3){b3=d;ctrl=e}})}
 rs={tk:tk,kind:kind};rsT=1.3;state='rs';toast(msg,1.3)}
function outRule(b){var lt=lastT?lastT.team:0;
 if(Math.abs(b.z)>20.3&&Math.abs(b.x)<=30.4)restart('throw',1-lt,Math.max(-27,Math.min(27,b.x)),Math.sign(b.z)*19.6,'Aut – otish');
 else{var sx=Math.sign(b.x),att=sx>0?0:1;if(lt===att)restart('gk',1-att,sx*25,0,'Darvozadan zarba');else restart('corner',att,sx*29.4,Math.sign(b.z)*19.4,'Burchak zarbasi')}}
function postHit(b){
 if(Math.abs(Math.abs(b.x)-30)>0.35)return;
 if(Math.abs(Math.abs(b.z)-3.66)<0.4&&b.y<2.55){var s=Math.sign(b.z),sd=Math.abs(b.z)>3.66?1:-1;b.z=s*(3.66+sd*0.4);bv.z=s*sd*Math.abs(bv.z)*0.6;bv.x*=0.7;toast('Shtanga!',0.7);if(lastT&&lastT.team===0)ach('post')}
 else if(Math.abs(b.z)<3.7&&Math.abs(b.y-2.44)<0.35){var up=b.y>2.44?1:-1;b.y=2.44+up*0.36;bv.y=up*Math.abs(bv.y)*0.5;bv.x*=0.6;toast('Ustun!',0.7)}}
function step(dt){
 var D=DIFF[di],b=ball.position;
 if(state==='rs'){rsT-=dt;if(rsT<=0){owner=rs.tk;lastT=owner;state='play';if(rs.kind==='pen')pen={tk:rs.tk,t:0}}return}
 if(state==='play'&&pen){pen.t+=dt;if(pen.after!==undefined){pen.after-=dt;if(pen.after<=0)pen=null}else if(pen.t>0.9&&pen.tk!==ctrl&&owner===pen.tk)kick(pen.tk,'long',false);else if(pen.t>8)pen=null}
 if(state==='play'){
  timeLeft-=dt;if(timeLeft<=0){timeLeft=0;updHud();endGame();return}
  // pick controlled player
  swT-=dt;if(swT<=0&&owner!==ctrl&&!pen){var bd=1e9;ents.forEach(function(e){if(e.team||e.gk)return;var d=Math.hypot(e.m.position.x-b.x,e.m.position.z-b.z);if(d<bd){bd=d;ctrl=e}});swT=0.25}
  // human movement
  var p=ctrl.m.position,ix=joy.x,iz=joy.z;
  if(keys.KeyD||keys.ArrowRight)ix+=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyS||keys.ArrowDown)iz+=1;if(keys.KeyW||keys.ArrowUp)iz-=1;
  var il=Math.hypot(ix,iz);if(il>1){ix/=il;iz/=il;il=1}
  if(dribT>0)dribT-=dt;var drib=dribHeld||dribT>0;
  var spd=7*ctrl.inf.spd*(drib?1.3:1)*(owner===ctrl&&!drib?0.92:1),k=Math.min(1,10*dt);
  ctrl.v.x+=(ix*spd-ctrl.v.x)*k;ctrl.v.z+=(iz*spd-ctrl.v.z)*k;
  p.x=Math.max(-29,Math.min(29,p.x+ctrl.v.x*dt));p.z=Math.max(-19,Math.min(19,p.z+ctrl.v.z*dt));
  if(il>0.15){var kf=Math.min(1,12*dt);ctrl.f.x+=(ix/il-ctrl.f.x)*kf;ctrl.f.z+=(iz/il-ctrl.f.z)*kf;var fl=Math.hypot(ctrl.f.x,ctrl.f.z)||1;ctrl.f.x/=fl;ctrl.f.z/=fl}
  ctrl.m.rotation.y=Math.atan2(ctrl.f.x,ctrl.f.z);ctrl.m.rotation.x=drib?0.22:0;ring.material.color.setHex(drib?0x33ddff:0xffb81c);
  // nearest chaser per team
  var near=[null,null],nd=[1e9,1e9];
  ents.forEach(function(e){if(e.gk||e===ctrl)return;var d=Math.hypot(e.m.position.x-b.x,e.m.position.z-b.z);if(d<nd[e.team]){nd[e.team]=d;near[e.team]=e}});
  ents.forEach(function(e){
   if(e.cd>0)e.cd-=dt;var q=e.m.position,sg=e.team?-1:1;
   if(e.gk){var gxp=sg*-28.5,tz=Math.abs(b.x-gxp)<16?Math.max(-3,Math.min(3,b.z)):0,gsp=e.team?D.gk:5.5;
    var dz=tz-q.z;q.z+=Math.sign(dz)*Math.min(Math.abs(dz),gsp*dt);q.x=gxp;e.m.rotation.y=Math.atan2(-gxp,0);e.v.z=0;
    if(e.cd<=0&&Math.abs(b.x-gxp)<1.1&&Math.abs(b.z-q.z)<1.2&&b.y<2.5&&bv.x*gxp>0){
     bv.x=-Math.sign(gxp)*(Math.abs(bv.x)*0.5+4);bv.z=(Math.random()-0.5)*9;bv.y=3;e.cd=0.8;owner=null;lastT=e;toast('Seyv!',0.8)}
    return}
   if(e===ctrl||(pen&&e!==pen.tk))return;
   var sp=(e.team?D.def:4.6)*e.inf.spd;
   if(owner===e){mv(e,sg*29,q.z*0.8,sp*0.9,dt);
    var dg=Math.hypot(sg*30-q.x,q.z);if(e.cd<=0&&dg<16&&Math.random()<1-Math.exp(-(dg<9?4:1.2)*dt))kick(e,Math.random()<0.5?'long':'lob',false)}
   else if(e===near[e.team]||Math.hypot(q.x-b.x,q.z-b.z)<4){var tg=owner&&owner.team!==e.team?owner.m.position:b;mv(e,tg.x,tg.z,sp,dt)}
   else mv(e,e.home[0]*sg+b.x*0.3,e.home[1]+b.z*0.3,sp*0.8,dt)});
  for(var i=0;i<ents.length;i++)for(var j=i+1;j<ents.length;j++){var A=ents[i].m.position,B=ents[j].m.position,px=A.x-B.x,pz=A.z-B.z,pd=Math.hypot(px,pz);if(pd<0.8&&pd>0.001){var pu=(0.8-pd)/2;A.x+=px/pd*pu;A.z+=pz/pd*pu;B.x-=px/pd*pu;B.z-=pz/pd*pu}}
  if(owner!==lastOwn){lastOwn=owner;ownT=0}else ownT+=dt;
  // possession / tackles
  if(b.y<0.9){
   if(!owner){var bst=null,bd2=1.3;ents.forEach(function(e){if(e.gk||e.cd>0)return;var d=Math.hypot(e.m.position.x-b.x,e.m.position.z-b.z);if(d<bd2){bd2=d;bst=e}});if(bst)owner=bst}
   else{var o=owner;ents.forEach(function(e){if(owner!==o||pen||ownT<0.8||e.team===o.team||e.gk||e.cd>0)return;
    var d=Math.hypot(e.m.position.x-o.m.position.x,e.m.position.z-o.m.position.z),rad=(o===ctrl&&drib)?0.6:1.05,tk=e.team?D.tk:2.5;
    if(d<rad&&Math.random()<1-Math.exp(-tk*(o===ctrl&&drib?0.25:1)*dt)){if(Math.random()<0.16){foul(e,o);return}o.cd=1;owner=e;if(o===ctrl)toast('Top olindi!',0.9)}})}}
  if(owner){var op=owner.m.position,kk=Math.min(1,(owner===ctrl&&drib?22:12)*dt);
   lastT=owner;var dd=0.9+(owner===ctrl&&drib?0.65:0.3)*Math.abs(Math.sin(tNow*(owner===ctrl&&drib?10:6)))*(Math.hypot(owner.v.x,owner.v.z)>1?1:0);b.x+=(op.x+owner.f.x*dd-b.x)*kk;b.z+=(op.z+owner.f.z*dd-b.z)*kk;b.x=Math.max(-29.6,Math.min(29.6,b.x));b.z=Math.max(-19.9,Math.min(19.9,b.z));bv.x=owner.v.x;bv.z=owner.v.z;bv.y=Math.min(bv.y,0)}
 }
 if(state==='play'||state==='goal'){
  bv.y-=18*dt;b.x+=bv.x*dt;b.y+=bv.y*dt;b.z+=bv.z*dt;if(b.y>0.4){var ad=Math.exp(-0.05*dt);bv.x*=ad;bv.z*=ad}if(state==='play')postHit(b);
  if(b.y<0.3){b.y=0.3;if(bv.y<-1.5)bv.y*=-0.55;else bv.y=0;var f=Math.exp(-1.1*dt);bv.x*=f;bv.z*=f}
  ball.rotation.z-=bv.x*dt/0.3;ball.rotation.x+=bv.z*dt/0.3;
  if(state==='goal'){var s=goalSide;if(b.x*s>32.2){b.x=32.2*s;bv.x*=-0.2}if(Math.abs(b.z)>3.5){b.z=3.5*Math.sign(b.z);bv.z*=-0.3}
   goalT-=dt;if(goalT<=0){resetPlay();setState('play')}}
  else if(Math.abs(b.x)>30&&Math.abs(b.z)<3.66&&b.y<2.44){
   goalSide=Math.sign(b.x);var sn=lastT?lastT.inf.name+' #'+lastT.inf.num:'';if(goalSide>0){sA++;stats.g++;toast('GOOOL! '+sn,2);burst(1);ach('first');if(sA>=3)ach('hat');if(pen&&lastT===pen.tk)ach('pen')}else{sB++;toast('Raqib goli: '+sn,2)}
   owner=null;updHud();goalT=1.9;state='goal'}
  else if(Math.abs(b.x)>30.4||Math.abs(b.z)>20.3){outRule(b)}
 }
}
function limbs(e,t){var m=e.m,sp=Math.hypot(e.v.x,e.v.z),a=Math.sin(t*11)*Math.min(1,sp/6)*0.8;
 m.userData.legs[0].rotation.x=a;m.userData.legs[1].rotation.x=-a;m.userData.arms[0].rotation.x=-a*0.8;m.userData.arms[1].rotation.x=a*0.8}

/* ---------- menus ---------- */
function show(id,v){$(id).classList.toggle('hide',!v)}
function setState(s){state=s;show('menu',s==='menu');show('pauseP',s==='pause');show('overP',s==='over');if(s!=='pause')show('subP',false);
 var pl=s==='play'||s==='goal'||s==='pause';show('hud',pl);show('ctl',pl);show('pause',pl);if(s!=='menu')show('helpP',false)}
function hex(c){return '#'+('000000'+c.toString(16)).slice(-6)}
function labels(){
 var a=$('tMine'),b=$('tOpp');a.textContent='Jamoangiz: '+TEAMS[tm0].n;b.textContent='Raqib: '+TEAMS[tm1].n;
 a.style.borderLeftColor=hex(TEAMS[tm0].c);b.style.borderLeftColor=hex(TEAMS[tm1].c);
 $('diff').textContent='Qiyinlik: '+DIFF[di].n;$('kitB').textContent='Forma: '+(kit?'zaxira':'asosiy');$('best').textContent='Rekord: +'+best+' gol farqi'}
function updHud(){$('sc').textContent='Siz '+sA+' : '+sB+' Raqib';var t=Math.ceil(timeLeft);$('tm').textContent=Math.floor(t/60)+':'+('0'+t%60).slice(-2)}
function startGame(){sA=sB=0;timeLeft=120;buildTeams();updHud();setState('play');toast('Boshladik!',1)}
function pauseGame(){if(state==='play')setState('pause')}
function endGame(){var d=sA-sB;stats.m++;if(d>0){stats.w++;ach('win');if(sB===0)ach('clean');if(d>=3)ach('big');if(di===2)ach('hard')}save();if(d>best){best=d;try{localStorage.setItem('f3dbest2',String(best))}catch(e){}}labels();
 $('resT').textContent=d>0?'G’alaba!':d<0?'Mag’lubiyat':'Durang';$('res').textContent=sA+' : '+sB;setState('over')}
function renderSubs(){
 var F=$('fl'),B=$('bn');F.innerHTML='';B.innerHTML='';
 function btn(par,slot,sel){var i=roster[0][slot],bt=document.createElement('button');bt.className='btn alt sm'+(sel===slot?' sel':'');
  bt.textContent=i.name+' · tezlik '+Math.round(i.spd*100)+' · zarba '+Math.round(i.shot*100);par.appendChild(bt);return bt}
 for(var s=1;s<6;s++)(function(s){btn(F,s,selF).onclick=function(){selF=s;if(selB>=6){swapSub(s,selB)}else{$('subMsg').textContent='Endi zaxiradagi o’yinchini tanlang';renderSubs()}}})(s);
 for(var z=6;z<roster[0].length;z++)(function(z){btn(B,z,selB).onclick=function(){
  selB=z;if(selF<1){$('subMsg').textContent='Endi maydondagi o’yinchini tanlang';renderSubs();return}
  var e=ents.filter(function(x){return x.team===0&&x.slot===selF})[0],t=roster[0][selF];roster[0][selF]=roster[0][z];roster[0][z]=t;setInfo(e,roster[0][selF]);benchBuild();selF=-1;selB=-1;$('subMsg').textContent='✔ Almashtirildi';renderSubs()}})(z)}
var selF=-1,selB=-1;function swapSub(f,z){var e=ents.filter(function(x){return x.team===0&&x.slot===f})[0],t=roster[0][f];roster[0][f]=roster[0][z];roster[0][z]=t;setInfo(e,roster[0][f]);benchBuild();selF=-1;selB=-1;$('subMsg').textContent='✔ Almashtirildi';renderSubs()}
$('play').onclick=startGame;$('again').onclick=startGame;$('restart').onclick=startGame;
$('resume').onclick=function(){setState('play')};$('pause').onclick=pauseGame;
$('subs').onclick=function(){selF=-1;selB=-1;$('subMsg').textContent='Maydondagi va zaxiradagi o’yinchini tanlang';renderSubs();show('pauseP',false);show('subP',true)};
$('subBack').onclick=function(){show('subP',false);show('pauseP',true)};
$('tMine').onclick=function(){tm0=(tm0+1)%4;if(tm0===tm1)tm0=(tm0+1)%4;labels();buildTeams()};
$('tOpp').onclick=function(){tm1=(tm1+1)%4;if(tm0===tm1)tm1=(tm1+1)%4;labels();buildTeams()};
$('diff').onclick=function(){di=(di+1)%3;labels()};
function applyKit(){kit=1-kit;labels();ents.forEach(function(e){if(e.team===0)setInfo(e,e.inf)});benchBuild()}$('kitB').onclick=applyKit;$('kit2').onclick=applyKit;$('achB').onclick=function(){renderAch();show('achP',true)};$('achBack').onclick=function(){show('achP',false)};$('how').onclick=function(){show('helpP',true)};
document.querySelectorAll('[data-back]').forEach(function(b){b.onclick=function(){show('helpP',false)}});
document.querySelectorAll('[data-menu]').forEach(function(b){b.onclick=function(){buildTeams();setState('menu')}});

/* ---------- loop ---------- */
var fpsA=0.016,fpsC=0,tNow=0,lookT=new THREE.Vector3(),camInit=false,last=performance.now();
function loop(now){requestAnimationFrame(loop);
 var dt=Math.min(0.05,(now-last)/1000);last=now;tNow+=dt;fpsA=fpsA*0.95+dt*0.05;fpsC++;if(fpsC%20===0)$('fps').textContent=Math.round(1/fpsA)+' FPS';
 if(state==='play'||state==='goal'||state==='rs'){var sdt=dt*(state==='goal'&&goalT>1.1?0.45:1),ns=Math.ceil(sdt/0.017);for(var si=0;si<ns;si++)step(sdt/ns)}
 if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}
 ents.forEach(function(e){limbs(e,tNow)});
 var bb=ball.position;if(state==='play'&&bb.y>1.2&&!owner){var tl=(bv.y+Math.sqrt(bv.y*bv.y+36*(bb.y-0.3)))/18;mark.position.x=bb.x+bv.x*tl;mark.position.z=bb.z+bv.z*tl;mark.visible=true}else mark.visible=false;
 cm.color.setScalar(0.7+(goalT>0?0.3*Math.sin(tNow*25):0.05*Math.sin(tNow*3)));
 if(confT>0){confT-=dt;for(var ci=0;ci<CN;ci++){var cy=ci*3+1;cvel[cy]-=9*dt;cpos[ci*3]+=cvel[ci*3]*dt;cpos[cy]+=cvel[cy]*dt;cpos[ci*3+2]+=cvel[ci*3+2]*dt;if(cpos[cy]<0.05){cpos[cy]=0.05;cvel[ci*3]=cvel[cy]=cvel[ci*3+2]=0}}cgeo.attributes.position.needsUpdate=true;if(confT<=0)conf.visible=false}
 thist.unshift(ball.position.clone());if(thist.length>10)thist.pop();var fastB=Math.hypot(bv.x,bv.z)>9&&!owner;for(var tj=0;tj<10;tj++){var th=thist[tj];trail[tj].visible=!!(fastB&&th);if(th)trail[tj].position.copy(th)}
 if(ctrl){ring.visible=state==='play'||state==='goal'||state==='pause';ring.position.x=ctrl.m.position.x;ring.position.z=ctrl.m.position.z}
 if(state==='menu'||state==='over'){ring.visible=false;var a=tNow*0.12;cam.position.set(Math.cos(a)*46,18,Math.sin(a)*34);cam.lookAt(0,0,0);camInit=false}
 else{var p=ctrl.m.position,bx=Math.max(-20,Math.min(20,ball.position.x*0.7+p.x*0.3)),kz=Math.max(0.85,Math.min(1.9,1.6/cam.aspect)),tp=new THREE.Vector3(bx,17*kz,23*kz),tz=0;
  if(!camInit){cam.position.copy(tp);lookT.set(bx,0,2);camInit=true}
  var k=1-Math.exp(-4*dt);cam.position.lerp(tp,k);lookT.lerp(new THREE.Vector3(bx,0,2),k);cam.lookAt(lookT)}
 renderer.render(scene,cam)}
labels();buildTeams();setState('menu');requestAnimationFrame(loop);
})();
