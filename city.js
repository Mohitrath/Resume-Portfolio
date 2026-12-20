import * as T from './three.js';
const clamp=T.MathUtils.clamp, mix=T.MathUtils.lerp;
export function makeCity({districts,updateDrive,home,show,fallback,speed}){
 const root=document.querySelector('#world'), reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true}):null;
 const ctx=gl?null:canvas.getContext('2d');
 canvas.addEventListener('webglcontextlost',()=>{leave();fallback()});
 root.append(canvas);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.08,330);
 scene.fog=new T.FogExp2(0xf495ab,.0095);
 let seed=193;function random(){seed=seed*16807%2147483647;return seed/2147483647}
 function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
 }
 const sky=texture(2048,1024,(c,w,h)=>{
 let g=c.createLinearGradient(0,0,0,h);['#130e36','#38205b','#ce4381','#ff875d','#ffcb79','#dc7094','#563764'].forEach((v,i)=>g.addColorStop([0,.18,.33,.415,.49,.56,1][i],v));c.fillStyle=g;c.fillRect(0,0,w,h);
 const glow=c.createRadialGradient(1130,438,32,1130,438,370);
 glow.addColorStop(0,'#ffed73d9');glow.addColorStop(1,'#ff572500');c.fillStyle=glow;c.fillRect(0,0,w,h);
 c.fillStyle='#fff6b7';c.beginPath();c.arc(1130,438,54,0,7);c.fill();
 for(let i=0;i<450;i++){c.fillStyle=random()>.5?'#ffcfad28':'#95255229';c.beginPath();c.ellipse(random()*w,random()*240+195,random()*135,random()*3+.25,random()*.13-.065,0,7);c.fill()}
 for(let j=0;j<3;j++){c.fillStyle=['#c96289','#99558a','#5b3a71'][j];c.beginPath();c.moveTo(0,h);for(let i=0;i<=w;i+=8)c.lineTo(i,470+j*28+Math.cos(i/70+j)*19+Math.sin(i/31)*6+random()*9);c.lineTo(w,h);c.fill()}
 });
 scene.background=sky;
 const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(), flat=color=>new T.MeshBasicMaterial({color});
 function mesh(group,geom,mat,x,y,z,sx=1,sy=1,sz=1){const m=new T.Mesh(geom,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);group.add(m);return m}
 function board(group,material,x,y,z,w,h){return mesh(group,plane,material,x,y,z,w,h)}
 const mapped=map=>new T.MeshBasicMaterial({map});
 const batches=new Map();
 function block(mat,x,y,z,w,h,d,angle=0){
 if(!batches.has(mat))batches.set(mat,[]);
 const o=new T.Object3D();o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=angle;o.updateMatrix();batches.get(mat).push(o.matrix)
 }
 const road=texture(1024,1024,(c,w,h)=>{
 let g=c.createLinearGradient(0,0,w,0);
 ['#574370','#28223d','#211934','#513351','#231c37','#36284a','#553758'].forEach((v,i)=>g.addColorStop(i/6,v));c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<48000;i++){c.fillStyle=random()>.45?'#f6b6c819':'#0303113d';c.fillRect(random()*w,random()*h,random()*12,random()*3)}
 for(let i=0;i<340;i++){c.fillStyle='#ffb9b32b';c.fillRect(490+(random()-.5)*random()*240,random()*h,random()*48,random()*3)}
 c.fillStyle='#faf0d7';[39,979].forEach(x=>c.fillRect(x,0,6,h));[349,669].forEach(x=>{c.fillRect(x,0,7,172);c.fillRect(x,512,7,172)});
 c.fillStyle='#ffb257';[25,994].forEach(x=>c.fillRect(x,0,4,h));
 });
 road.wrapT=T.RepeatWrapping;road.repeat.y=44;
 const floor=board(scene,mapped(road),0,0,-300,15,704);floor.rotation.x=-Math.PI/2;
 const black=flat(0x101020),dark=flat(0x232036),wine=flat(0x462645),edge=flat(0x77618a),warm=flat(0xffc286),white=flat(0xfff3de);
 const colors=['#c1ff37','#5bf8ff','#ff659e','#ffcf53','#b4a1ff','#c1ff37'];
 const neon=colors.map(col=>flat(col));
 const towers=Array.from({length:8},(_,i)=>mapped(texture(256,512,(c,w,h)=>{
 c.fillStyle=['#17142f','#271d40','#2a1c38','#30204a'][i%4];c.fillRect(0,0,w,h);
 const step=i%2?16:10;
 for(let x=5;x<w;x+=step){c.fillStyle='#0d0a1b83';c.fillRect(x,0,2,h);for(let y=5;y<h;y+=12){c.fillStyle=random()<.23?[['#ffb779','#ff8e79','#875577'],['#8bb6f5','#ff9bcc','#825ea2']][i%2][Math.floor(random()*3)]:'#51426a75';c.fillRect(x+2,y,step-5,i%3?5:8)}}
 })));
 for(let s of [-1,1]){
 block(dark,10*s,-.3,-290,6,1,670);
 block(black,7.64*s,.38,-290,.55,.76,670);
 block(edge,7.64*s,.78,-290,.65,.075,670);
 block(warm,7.36*s,.64,-290,.045,.035,670);
 for(let i=-3;i<51;i++){
 let z=-i*13;
 for(let j=0;j<3;j++){
 let h=(9+random()*29)*(1+.4*j),x=s*(21+j*19+random()*7),w=9+random()*7;
 const k=Math.floor(random()*8),cityLight=neon[(i+6+j)%6];
 block(towers[k],x,h/2,z,w,h,11.5);block(dark,x,h+.24,z,w+.2,.5,11.7);
 block(cityLight,x,h-.4,z,w+.3,.12,11.9);
 if(i%2){block(wine,x,h+1,z,w*.62,2,8);block(edge,x,h+4,z,.1,7,.1);block(neon[2],x,h+7.5,z,.27,.33,.27)}
 if(i%3===0)for(let f of [-1,1])block(cityLight,x+f*(w/2-.28),h/2,z+5.8,.12,h,.12);
 }
 block(neon[(i+6)%6],7.34*s,.37,z,.06,.14,2.1);
 if(i%2===0&&!districts.some((_,j)=>Math.abs(85+j*86-i*13)<9)){
 block(black,s*7.88,3.65,z,.15,7.3,.15);
 block(black,s*6.84,7.68,z,2.5,.13,.16,-s*.4);
 block(black,s*5.09,8.15,z,1.38,.17,.46);
 block(warm,s*5.09,8.05,z,1.33,.06,.42)
 }
 }
 }
 const targets=districts.map((_,i)=>68+i*86),signs=[];
 const bannerText=['B.TECH  /  INFORMATION TECHNOLOGY','PYTHON   ·   TYPESCRIPT   ·   REACT','STREAMFORGE   /   KESTREL   /   DEVFLOW   /   KAVACH','ADOBE HACKATHON   /   TOP 7.2%','INNOVATION HACKS   /   DAKSHANA','MOHITRATH258@GMAIL.COM'];
 function sign(title,subtitle,col){
 return mapped(texture(1024,256,(c,w,h)=>{
 c.fillStyle='#0d0d1d';c.fillRect(0,0,w,h);c.strokeStyle=col;c.lineWidth=6;c.strokeRect(7,7,w-14,h-14);
 for(let i=0;i<3;i++){c.fillStyle=col;c.save();c.transform(1,0,-.35,1,0,0);c.fillRect(102+24*i,59,14,132);c.restore()}
 c.textAlign='center';c.fillStyle='#fff';c.font='112px Barlow, sans-serif';c.fillText(title.toUpperCase(),555,139,764);c.font='700 31px Inter';c.fillStyle=col;c.fillText(subtitle,555,202,810);
 }))
 }
 targets.forEach((pos,i)=>{
 const z=-pos-17;
 for(let s of [-1,1]){
 block(black,8.3*s,4,z,.38,8,.5);block(neon[i],8.3*s,4,z+.26,.08,8,.04);
 const x=s*11.6;
 if(i===0){
 block(wine,x,2.6,z-4,5,5,23);for(let j=0;j<10;j++)block(warm,9*s,2.5,z+6-j*2,.55,5,.42);block(edge,x,5.15,z-4,5.8,.35,24)
 }else if(i===3){
 for(let j=0;j<3;j++){let t=new T.Mesh(new T.TorusGeometry(2+j*.25,.12,6,44),neon[i]);t.position.set(x,5+j*1.3,z-j*5);scene.add(t)}
 }else{
 block(towers[i],x,4,z-2,5.4,8,24);for(let j=0;j<4;j++)block(neon[i],x,2*j+.8,z-2,5.6,.09,24.3);
 }
 }
 block(black,0,7.45,z,17.3,4.42,.55);
 let b=board(scene,sign(districts[i][2],bannerText[i],colors[i]),0,7.45,z+.31,17,4.25);b.userData.index=i;signs.push(b)
 });
 const extra=[['STREAMFORGE','REAL-TIME VIDEO'],['KESTREL','SERVICE ROUTING'],['DEVFLOW AI','TASK PLANNING'],['KAVACH','ONLINE SAFETY']];
 extra.forEach(([name,desc],i)=>{
 let x=i%2?10.6:-10.6,z=-targets[2]+58-i*15;
 let b=board(scene,sign(name,desc,colors[2]),x,4.4,z,9.8,2.45);b.rotation.y=x>0?-.8:.8;
 b.userData.index=2;signs.push(b);block(black,x,2,z,.24,4,.24);
 });
 for(const [mat,items] of batches){const group=new T.InstancedMesh(cube,mat,items.length);items.forEach((m,i)=>group.setMatrixAt(i,m));scene.add(group)}
 const car=new T.Group();scene.add(car);
 const paint=new T.MeshPhongMaterial({color:0x322b49,shininess:24,specular:0x9a7b99,flatShading:true,side:T.DoubleSide});
 const glass=new T.MeshPhongMaterial({color:0x120f24,specular:0x846ca9,shininess:44,side:T.DoubleSide});
 const tire=flat(0x07060d),chrome=flat(0xa5a0b7),red=flat(0xff142e),bright=flat(0xffb48f),trim=flat(0x795065);
 scene.add(new T.HemisphereLight(0xffc4e1,0x745ea6,1.65));
 const sun=new T.DirectionalLight(0xff956b,3.5);sun.position.set(7,4,-12);scene.add(sun);
 const rim=new T.DirectionalLight(0x9262ff,2);rim.position.set(-5,2,3);scene.add(rim);
 function part(mat,x,y,z,w,h,d){return mesh(car,cube,mat,x,y,z,w,h,d)}
 function body(mat,rings){
 const vertices=[],idx=[];
 rings.forEach(([z,w,y,b,t],j)=>{
 vertices.push(-w,b,z,w,b,z,w,y-.06,z,w*t,y,z,-w*t,y,z,-w,y-.06,z);
 let k=j*6;
 if(j)for(let a=0;a<6;a++){let b=k+a,c=k+(a+1)%6;idx.push(b-6,c-6,c,b-6,c,b)}
 if(j===0||j===rings.length-1)for(let a=1;a<5;a++)idx.push(k,k+a,k+a+1);
 });
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(idx);geo.computeVertexNormals();mesh(car,geo,mat,0,0,0)
 }
 body(paint,[[-2.26,.89,.61,.19,.92],[-1.9,.98,.72,.16,.94],[-.95,1,.8,.16,.95],[.35,1,.83,.14,.94],[1.53,1.06,.9,.16,.94],[2,1,.89,.17,.94],[2.12,.96,.84,.24,.95]]);
 body(glass,[[-1.3,.9,.8,.76,.93],[-.53,.77,1.28,.78,.91],[.46,.775,1.31,.79,.92],[1.37,.9,.9,.81,.96]]);
 part(paint,0,1.303,-.02,1.44,.04,1);
 for(let i=0;i<8;i++)part(trim,0,.94+.042*i,1.25-i*.1,1.62-i*.03,.009,.014);
 part(black,0,.66,2.129,1.91,.31,.025);part(trim,0,.85,2.125,1.82,.017,.045);
 part(tire,0,.24,2.12,1.85,.19,.08);part(paint,0,.42,2.153,1.95,.16,.09);
 part(tire,0,.15,2.2,1.98,.06,.16);part(paint,0,1.205,1.95,2.1,.065,.285);part(trim,0,1.243,2.08,2.11,.014,.03);
 const radial=texture(128,128,c=>{let g=c.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.34,'#ffffff80');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)});
 const soft=(color,opacity,add=false)=>new T.MeshBasicMaterial({map:radial,transparent:true,depthWrite:false,opacity,color,blending:add?T.AdditiveBlending:T.NormalBlending});
 const flare=soft(0xff1025,.61,true),reflection=soft(0xe81135,.62,true);
 board(car,soft(0x03020b,1),0,.018,0,3.9,7).rotation.x=-Math.PI/2;
 const disc=new T.CylinderGeometry(1,1,1,32);
 for(let s of [-1,1]){
 for(let z of [-1.44,1.44]){
 let wheel=mesh(car,disc,tire,s*.92,.34,z,.345,.295,.345);wheel.rotation.z=Math.PI/2;
 let hub=mesh(car,disc,chrome,s*1.072,.34,z,.247,.012,.247);hub.rotation.z=Math.PI/2;
 let core=mesh(car,disc,dark,s*1.081,.34,z,.197,.014,.197);core.rotation.z=Math.PI/2;
 }
 part(paint,s*.76,1.02,1.91,.06,.33,.21);part(black,s*1.015,1.21,1.94,.052,.14,.36);
 part(paint,s*1.035,.89,-.74,.23,.115,.185);
 part(red,s*.79,.415,2.207,.22,.03,.016);
 for(let x of [.61,.843]){
 mesh(car,disc,red,s*x,.668,2.16,.104,.025,.104).rotation.x=Math.PI/2;
 mesh(car,new T.TorusGeometry(.077,.013,8,32),bright,s*x,.668,2.181);
 mesh(car,disc,wine,s*x,.668,2.185,.053,.009,.053).rotation.x=Math.PI/2;
 board(car,flare,s*x,.668,2.2,.65,.65);
 }
 board(car,reflection,s*.76,.024,2.78,.9,3.6).rotation.x=-Math.PI/2;
 mesh(car,disc,chrome,s*.69,.237,2.227,.087,.2,.087).rotation.x=Math.PI/2;
 mesh(car,disc,tire,s*.69,.237,2.33,.069,.012,.069).rotation.x=Math.PI/2;
 }
 const plate=mapped(texture(320,100,c=>{c.fillStyle='#12111d';c.fillRect(0,0,320,100);c.strokeStyle='#9187ab';c.lineWidth=7;c.strokeRect(3,3,314,94);c.font='72px Barlow';c.textAlign='center';c.fillStyle='#c1ff37';c.fillText('MK  28',160,75)}));
 board(car,plate,0,.437,2.217,.52,.163);
 // A Canvas route for phones and browsers that do not offer WebGL.
 const hot=[];
 function drawCity(q,mobile){
 const c=ctx,w=canvas.width,h=canvas.height,mid=w/2,H=h*(mobile?.444:.463)-q*.16*h;
 const f=h*(mobile?.61:.87),alt=2.14+q*15,back=(mobile?8.3:7.1)+q*21,eye=x*.85+q*6;
 hot.length=0;
 const cx=(n,z)=>mid+(n-eye)*f/z,cy=(n,z)=>H+(alt-n)*f/z;
 function poly(col,...points){c.fillStyle=col;c.beginPath();c.moveTo(points[0],points[1]);for(let k=2;k<points.length;k+=2)c.lineTo(points[k],points[k+1]);c.closePath();c.fill()}
 function rect(color,a,b,d,e){c.fillStyle=color;c.fillRect(a,b,d,e)}
 function line(col,size,a,b,d,e){c.strokeStyle=col;c.lineWidth=size;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()}
 function halo(px,py,r,col,stretch=1){
 c.save();c.translate(px,py);c.scale(1,stretch);let g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(g,-r,-r,2*r,2*r);c.restore()
 }
 const sw=Math.min(2048,1024*w/h);
 c.drawImage(sky.image,(2048-sw)/2,0,sw,1024,0,H-h*.51,w,h);
 for(let row=0;row<2;row++)for(let i=0;i<70;i++){
 let tw=w/54,th=h*(.04+Math.sin(i*31.19+row*13)**2*.095),tx=(i-4)*tw-eye*(row+1);
 rect(row?'#7c497e':'#ad597f',tx,H-th+row*h*.05,tw+1,th)
 }
 let fill=c.createLinearGradient(0,H,0,h);fill.addColorStop(0,'#bf7385');fill.addColorStop(.23,'#4c3056');fill.addColorStop(1,'#130e26');
 rect(fill,0,H,w,h-H);halo(mid,H,h*.1,'#ff9d7555',3);
 const endY=cy(0,175);
 for(let off of [-7,-6.85,6.85,7]){
 let near=alt*f/(h-H);
 line('#ffbd85',1,cx(off,175),endY,cx(off,near),h);
 }
 for(let i=0;i<50;i++){
 const z=i*5+back-pos%5;
 if(z<.1)continue;
 for(const off of [-2.4,2.4,-6.9,6.9]){
 let u=Math.abs(off)>4?5.04:2.05;
 poly(Math.abs(off)>4?'#ffc396':'#e0c9e2',cx(off-.055,z),cy(0,z),cx(off+.055,z),cy(0,z),cx(off+.055,z+u),cy(0,z+u),cx(off-.055,z+u),cy(0,z+u))
 }
 }
 for(let j=0;j<110;j++){
 const z=1+((j*41.83+2000-pos)%44);
 rect('#f1b1ce14',cx(Math.sin(j*8)*6.9,z),cy(0,z),f*.4/z,1.6)
 }
 const startBlock=Math.floor((pos-back)/13);
 for(let i=startBlock+17;i>=startBlock;i--){
 const z=i*13+back-pos;if(z<=.4)continue;
 for(let s of [-1,1]){
 const n=Math.abs(i*17+s*3),col=colors[n%6],start=12+(n*23)%9,height=10+Math.cos(n*34)**2*29;
 const a=cx(start*s,z),b=cx((start+13)*s,z),d=cx(start*s,z+12),top=cy(height,z),foot=cy(0,z);
 if(Math.min(a,d)>w||Math.max(a,d)<0)continue;
 c.globalAlpha=clamp(1-z/220,.07,1);
 poly('#211635',a,foot,a,top,d,cy(height,z+12),d,cy(0,z+12));
 c.drawImage(towers[n%8].map.image,Math.min(a,b),top,Math.abs(b-a),foot-top);
 if(n%3!==1)rect(col,a,top,Math.max(1,1.2*f/z*.085),foot-top);
 rect(col,Math.min(a,b),top,Math.abs(b-a),Math.max(1,.12*f/z));
 rect('#2a153e',(a+b)*.5,top-f*3/z,f*.09/z,f*3/z);
 for(let m=1;m<height;m+=1.4)line(m%2<1?'#934e7a':'#644575',Math.max(.6,f*.11/z),a,cy(m,z),d,cy(m,z+12));
 c.globalAlpha=1;
 }
 }
 // Light rails, intermittent road lamps and over-road signs, painted far to near.
 for(let side of [-7.4,7.4]){
 poly('#292039',mid,H,cx(side,1),cy(.8,1),cx(side,1),cy(0,1));
 line('#ff9472',2,mid,H,cx(side,1),cy(.68,1));line('#ab7da3',3,mid,H,cx(side,1),cy(.8,1))
 }
 let props=[];
 for(let i=startBlock;i<startBlock+16;i++)props.push([i*13+back-pos,null,i]);
 for(let b of signs)props.push([-b.position.z+back-pos,b,0]);
 props.sort((a,b)=>b[0]-a[0]);
 for(let [z,b,i] of props){
 if(z<=.1||z>175)continue;
 if(!b){
 for(let side of [-1,1]){
 const a=cx(7.52*side,z),y=cy(7,z),l=cx(5.45*side,z);
 if(i%2===0&&!targets.some(t=>Math.abs(t+17-i*13)<9)){line('#161229',.11*f/z,a,cy(.8,z),a,y);line('#161229',.12*f/z,a,y,l,y-.9*f/z);
 line('#ffdeae',.09*f/z,l,y-.9*f/z,l+side*f/z,y-.9*f/z);halo(l,y-.9*f/z,.95*f/z,'#ff9958a6')}
 rect(colors[Math.abs(i)%6],a,cy(.55,z),f*.4/z,f*.1/z)
 }
 continue
 }
 const size=f/z,index=b.userData.index;
 let bw=b.scale.x*size,bh=b.scale.y*size,px=cx(b.position.x,z)-bw/2,py=cy(b.position.y,z)-bh/2;
 if(b.position.x===0){
 for(let px2 of [px,px+bw-.3*size]){rect('#130e21',px2,py,.32*size,cy(0,z)-py);rect(colors[index],px2,py,.07*size,cy(0,z)-py)}
 }else rect('#160e26',px+bw/2,py,.2*size,cy(0,z)-py);
 c.drawImage(b.material.map.image,px,py,bw,bh);hot.unshift([px,py,bw,bh,index]);
 }
 const cw=f*2.14/(back-2),left=cx(x,back-2),bottom=cy(0,back-2);
 c.save();c.translate(left,bottom);c.scale(cw/400,cw/400);c.transform(1,0,ax*.02,1,0,0);
 halo(0,-6,260,'#050410fd',.22);
 for(let s of [-1,1]){
 halo(147*s,26,50,'#ff163795',2.7);
 rect('#090812',155*s-34,-94,68,94);
 }
 poly('#180e23',-204,-37,-196,-145,-151,-163,-115,-207,-94,-214,94,-214,115,-207,151,-163,196,-145,204,-37,180,-20,-180,-20);
 poly('#764677',-154,-158,-115,-207,-93,-214,93,-214,115,-207,154,-158);
 poly('#131023',-147,-159,-109,-204,109,-204,147,-159);
 for(let j=0;j<7;j++)rect('#4a304c',-108-j*5,-200+6*j,216+j*10,1.4);
 let g=c.createLinearGradient(-202,0,202,0);
 ['#b588ef','#422856','#24182e','#4c2943','#ffa583'].forEach((a,i)=>g.addColorStop(i/4,a));
 poly(g,-195,-148,-145,-164,145,-164,195,-148,204,-47,175,-32,-175,-32,-204,-47);
 rect('#180e23',-194,-139,388,63);rect('#bc7491',-190,-146,380,3);rect('#29172d',-184,-68,368,4);
 for(let side of [-1,1]){
 rect('#1c1124',151*side-7,-190,14,39);rect('#0c0914',side*205-10,-196,20,19);
 rect('#f24760',155*side-18,-61,36,4);
 for(let lx of [119,168]){
 halo(lx*side,-109,54,'#ff003dc7');
 for(let [r,color] of [[22,'#a60f35'],[19,'#ff2946'],[15,'#ffb495'],[13,'#ff132f'],[10,'#8b0a29']]){c.fillStyle=color;c.beginPath();c.arc(lx*side,-109,r,0,7);c.fill()}
 }
 for(let [r,col] of [[16,'#b996be'],[13,'#191226']]){c.fillStyle=col;c.beginPath();c.arc(142*side,-32,r,0,7);c.fill()}
 }
 rect('#0f091b',-210,-192,420,12);rect('#ae7aa2',-210,-194,420,3);
 c.drawImage(plate.map.image,-47,-79,94,32);c.restore()
 }
 let mode='intro',pos=0,x=0,v=0,ax=0,idx=0,time=0,active=false,suspended=false,frame,last,dirty=true;
 const keys=new Set(),mapKey={ArrowLeft:'a',ArrowRight:'d',ArrowUp:'w',ArrowDown:'s'};
 function resize(){
 const w=innerWidth,h=innerHeight;
 if(renderer)renderer.setPixelRatio(Math.min(1.5,devicePixelRatio,Math.sqrt(1800000/(w*h))));if(renderer)renderer.setSize(w,h,false);else {canvas.width=w;canvas.height=h}
 cam.aspect=w/h;cam.fov=cam.aspect<.85?74:60;cam.updateProjectionMatrix();
 sky.repeat.x=Math.min(1,cam.aspect/1.95);sky.offset.x=(1-sky.repeat.x)/2;dirty=true
 }
 function change(m,i=idx){mode=m;idx=i;dirty=true;updateDrive(m,i)}
 function jump(i){
 keys.clear();x=v=ax=0;pos=targets[i];time=3;change('stop',i);speed(0)
 }
 function toggle(){
 if(mode==='auto'){v=0;change('paused');return}
 if(mode==='stop'&&idx===5){home();return}
 let next=targets.findIndex(n=>n>pos+.2);
 if(next<0){jump(5);return}
 if(reduced)jump(next);else change('auto',next)
 }
 function key(k,state){
 if(!active||suspended||!'wasd'.includes(k)||k.length!==1)return;
 if(!state){keys.delete(k);return}
 if(mode==='stop'&&((k==='s'&&pos===0)||(k==='w'&&idx===5)))return;
 if(mode==='intro'){time=3;change('manual')}
 keys.add(k);
 if(k==='w'||k==='s'||mode==='paused')change('manual',idx)
 }
 window.addEventListener('keydown',e=>{
 const k=mapKey[e.key]||e.key.toLowerCase();
 if(!active||suspended||!['w','s','a','d'].includes(k)||e.ctrlKey||e.metaKey||e.altKey)return;
 e.preventDefault();if(!e.repeat)key(k,true)
 });
 window.addEventListener('keyup',e=>keys.delete(mapKey[e.key]||e.key.toLowerCase()));
 window.addEventListener('blur',()=>{keys.clear();if(active&&mode==='manual')v=0});
 document.querySelectorAll('[data-key]').forEach(b=>{
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);key(b.dataset.key,true)};
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>key(b.dataset.key,false)
 });
 const ray=new T.Raycaster();
 function target(e){
 if(ctx)return hot.find(([l,t,w,h])=>e.clientX>=l&&e.clientY>=t&&e.clientX<=l+w&&e.clientY<=t+h)?.[4];
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);
 return ray.intersectObjects(signs)[0]?.object.userData.index;
 }
 canvas.onpointermove=e=>canvas.style.cursor=target(e)!==undefined?'pointer':'default';
 canvas.onclick=e=>{let hit=target(e);if(hit!==undefined&&!suspended&&mode!=='intro')show(districts[hit][0])};
 function render(){
 let mobile=cam.aspect<.85;
 let q=clamp(1-time/2.9,0,1);q=q*q*(3-2*q);
 car.position.set(x,0,-pos);car.rotation.y=-ax*.025;car.rotation.z=-ax*.004;
 let back=(mobile?8.9:6.95)+q*15;
 cam.position.set(x*.85+q*10,2.03+q*18,back-pos);
 cam.lookAt(x*.65,1.36+q*2.5,-pos-6-q*30);
 sky.offset.y=-q*.14;
 if(ctx)drawCity(q,mobile);else renderer.render(scene,cam);speed(v);dirty=false
 }
 function tick(now){
 if(!active)return;
 frame=requestAnimationFrame(tick);
 let dt=Math.min(.15,Math.max(0,(now-last)/1000));last=now;
 if(suspended)return;
 if(!dirty&&(mode==='stop'||mode==='paused'||(mode==='manual'&&!keys.size&&Math.abs(v)+Math.abs(ax)<.01)))return;
 time+=dt;
 if(mode==='intro'&&time>=2.9)change('auto',0);
 let steering=+keys.has('d')-keys.has('a');
 ax=mix(ax,steering*5.5,1-Math.exp(-dt*9));
 x=clamp(x+dt*ax,-5.96,5.96);
 if(mode==='auto'){
 if(!steering&&targets[idx]-pos<25)x=mix(x,0,1-Math.exp(-dt*3));
 const left=targets[idx]-pos;
 v=Math.min(22,v+dt*14,Math.sqrt(Math.max(0,left*36)));
 pos+=v*dt;if(pos>=targets[idx]-.04){v=0;pos=targets[idx];change('stop')}
 }else if(mode==='manual'){
 let throttle=+keys.has('w')-keys.has('s');
 v=throttle?clamp(v+dt*throttle*(v*throttle<0?31:16),-12,32):Math.sign(v)*Math.max(0,Math.abs(v)-dt*15);
 const old=pos;pos=clamp(pos+dt*v,0,targets[5]);
 if(pos<=0||pos>=targets[5])v=0;
 let found=targets.findIndex(n=>(old<n&&pos>=n)||(old>n&&pos<=n));
 if(found>=0){pos=targets[found];v=0;keys.clear();change('stop',found)}
 }
 flare.opacity=.55+(mode==='stop'||mode==='paused'||keys.has('s')?.32:0);
 render()
 }
 function enter(){
 active=true;time=x=pos=v=ax=0;resize();keys.clear();
 if(reduced)jump(0);else change('intro',0);
 last=performance.now();render();frame=requestAnimationFrame(tick)
 }
 function leave(){active=false;keys.clear();cancelAnimationFrame(frame)}
 function suspend(value){suspended=value;keys.clear();dirty=true}
 window.addEventListener('resize',()=>{if(active)resize()});
 return {jump,enter,leave,suspend,toggle}
}
