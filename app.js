const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const git='https://github.com/Mohitrath', mail='mohitrath258@gmail.com', linkedin='https://www.linkedin.com/in/mohit-kumar-a6a89031a/';
const ico=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const ext=(url,txt,icon)=>'<a target="_blank" rel="noopener" href="'+url+'" class="'+(icon?'':'demo')+'">'+(icon?ico(icon):'')+txt+'</a>';
const projects=[
['StreamForge','Node.js · Socket.IO · FFmpeg','I built a local network video stream that sends one-second chunks. FFmpeg converts clips to vertical MP4s and the app tells viewers when each clip is ready.','Video-Streaming-and-Editing-'],
['Kestrel Service Router','Python · scikit-learn · REST','I trained a classifier on historical service requests to route new ones to seven teams. The API explains its choice and flags ambiguous requests for review.','kestrel-service-router'],
['DevFlow AI','Next.js · PostgreSQL · OpenAI API','I built a workspace that turns project ideas into tasks. It uses templates when there’s no API key and checks project ownership before allowing changes.','Full-stack-internship'],
['Kavach','Online safety · Vercel','I contributed to a prototype for teens and parents to explore online safety and deployed it on Vercel. Linking accounts with a connection code is planned for a future version.','online-child-youth-safety-']
];
const rows=a=>a.map(([title,tag,desc])=>'<article class="row"><h3>'+title+'</h3>'+(tag?'<small>'+tag+'</small>':'')+'<p>'+desc+'</p></article>').join('');
const about='<div class="bio"><img src="mohit.jpg" alt="Mohit Kumar"><div><h3>Hi, I’m Mohit.</h3><p>I’m a third-year Information Technology student at IIIT Allahabad. I like working on the parts of an app that people rarely see, from sending video across a network to deciding where a support request should go.</p><p>Outside of coding, I mentor students preparing for the JEE through the Dakshana Foundation.</p></div></div>'+rows([
['Indian Institute of Information Technology Allahabad','2024 – 2028 (expected)','B.Tech in Information Technology. My coursework includes optimization, probability and statistics, and computer graphics.'],
['Jawahar Navodaya Vidyalaya, Bagaluru','2022 – 2024','Senior secondary education and JEE preparation with the Dakshana Foundation, Pune.'],
['Jawahar Navodaya Vidyalaya, Rath','2017 – 2022','Secondary education in Hamirpur, Uttar Pradesh.']]);
const pages={
about:['About me',about],
skills:['Technical skills',rows([
['Languages','','C, C++, Java, Python, JavaScript, TypeScript and SQL'],
['Web development','','React, Next.js, Node.js, Express, Socket.IO, HTML and CSS'],
['Data and applied AI','','PostgreSQL, MySQL, MongoDB, Prisma ORM, scikit-learn and the OpenAI API'],
['Developer tools','','Git, GitHub, Linux, shell scripting, Docker, Postman, FFmpeg, Vercel, Wireshark, Nmap and AWS fundamentals'],
['Computer science','','Data structures and algorithms, object-oriented design, operating systems, databases, networks, distributed systems, testing and debugging']])],
projects:['Projects','<div class="projects">'+projects.map(([name,tech,desc,repo])=>'<article><h3>'+name+'</h3><div class="tag">'+tech+'</div><p>'+desc+'</p><div class="links">'+ext(git+'/'+repo,'GitHub','github')+'</div></article>').join('')+'</div>'],
achievements:['Achievements',rows([
['Adobe University Hackathon','2026 · Top 7.2%','I passed the first round of multiple-choice and coding questions, joining 25,000 qualifiers from 350,000 participants.'],
['AlgoUniversity Technology Fellowship','2025 · Top 8%','I advanced to Stage 2 in a field of 250,000 participants.'],
['Scholarships and selection','','I received a Foundation for Excellence merit scholarship and Dakshana support for JEE preparation. I entered Jawahar Navodaya Vidyalaya through its entrance exam.'],
['Community recognition','','Dakshana recognized my selection volunteering. I also earned campus ambassador recognition from KSHITIJ at IIT Kharagpur and Codefest at IIT (BHU).']])],
experience:['Experience',rows([
['Full Stack Development Intern','Innovation Hacks · Sep – Oct 2026','I built DevFlow AI with React and TypeScript so teams could create projects, prioritize tasks and track progress. I connected Next.js REST endpoints to PostgreSQL through Prisma to save projects and tasks.'],
['Student Volunteer','Dakshana Foundation · Aug 2024 – Present','I mentor JEE aspirants, have led revision sessions for more than 100 students and supported NCST and JDST selection at JNV Jhansi.']])],
contact:['Get in touch','<p>Have an internship opportunity or a project in mind? Send me an email.</p><a class="contact" href="mailto:'+mail+'">'+mail+'</a><div class="links"><button id="copy">Copy email</button>'+ext(git,'GitHub','github')+ext(linkedin,'LinkedIn','linkedin')+'<a href="Mohit-Kumar-Resume.pdf" download>'+ico('doc')+'Résumé</a></div>']
};
const districts=[
['about','Education','IIIT Allahabad','B.Tech in Information Technology, class of 2028.'],
['skills','Skills','Tech district','Python, TypeScript, React, PostgreSQL and more.'],
['projects','Projects','Project boulevard','Explore four builds, from real-time video to AI-assisted task planning.'],
['achievements','Achievements','Achievement plaza','Hackathons, fellowships, scholarships and community awards.'],
['experience','Experience','Experience district','Full-stack development at Innovation Hacks and mentoring with Dakshana.'],
['contact','Contact','Contact garage','Email me, visit my profiles or download my résumé.']
];
const dialog=$('dialog'), menu=$('nav'), start=$('#start'), drive=$('#drive');
let city,loading=false,sound=false,ctx,gain,motor;
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'}
clock(); setInterval(clock,15000);
function volume(){
 if(!ctx)return;
 const active=sound&&!document.hidden&&!dialog.open;
 gain.gain.setTargetAtTime(active?(drive.hidden?.022:.033):0,ctx.currentTime,.12);
}
$('#audio').onclick=()=>{
 if(!ctx){
  ctx=new AudioContext(); gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);
  [55,82.41,110.2,164.81].forEach((f,i)=>{const osc=ctx.createOscillator();osc.frequency.value=f;osc.type=i===0?'triangle':'sine';osc.connect(gain);osc.start();if(!i)motor=osc});
 }
 ctx.resume();sound=!sound;volume();$('#audio use').setAttribute('href',sound?'#sound':'#mute');
 $('#audio').title=sound?'Mute sound':'Turn sound on';$('#audio').setAttribute('aria-label',$('#audio').title)
};
function menuToggle(value){menu.classList.toggle('open',value);$('.hamb').setAttribute('aria-expanded',value);$('.hamb use').setAttribute('href',value?'#close':'#menu');pause()}
function pause(){city?.suspend(dialog.open||document.hidden||menu.classList.contains('open'));volume()}
$('.hamb').onclick=()=>menuToggle(!menu.classList.contains('open'));
document.addEventListener('visibilitychange',pause);
function highlight(name){$$('nav button,.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.page===name))}
function home(){dialog.close();city?.leave();drive.hidden=true;document.body.classList.remove('riding');$('#home').hidden=false;menuToggle(false);highlight('home');if(motor)motor.frequency.value=55}
$('#brand').onclick=home;$('#exit').onclick=home;
$('.tabs').innerHTML=districts.map(([id,name])=>'<button data-page="'+id+'">'+(id==='about'?'About':name)+'</button>').join('');
function show(id){
 if(id==='home')return home();
 menuToggle(false);highlight(id);
 $('#detail').innerHTML='<h2 id="sectionTitle">'+pages[id][0]+'</h2>'+pages[id][1];
 if(!dialog.open)dialog.showModal();$('#detail').scrollTop=0;pause();
 if(id==='contact')$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(mail);$('#copy').textContent='Email copied'}catch{let r=document.createRange();r.selectNodeContents($('.contact'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='Select Copy to finish'}}
}
dialog.onclose=()=>{pause();highlight(drive.hidden?'home':'')};
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
document.addEventListener('click',e=>{const p=e.target.closest('[data-page]');if(p)show(p.dataset.page);else if(!e.target.closest('header')&&menu.classList.contains('open'))menuToggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open){if(menu.classList.contains('open'))menuToggle(false);else if(!drive.hidden)home()}});
$('#route').innerHTML=districts.map(([,name],i)=>'<button data-stop="'+i+'">'+name+'</button>').join('');
$$('[data-stop]').forEach(b=>b.onclick=()=>city.jump(+b.dataset.stop));
$('#skip').onclick=()=>city.jump(0);
$('#auto').onclick=()=>city.toggle();
function updateDrive(mode,index){
 $('#intro').hidden=mode!=='intro';$('#dash').hidden=$('#route').hidden=mode==='intro';
 $('#stop').hidden=mode!=='stop';
 $$('#route button').forEach((b,i)=>b.classList.toggle('current',i===index));
 $('#auto').textContent=mode==='auto'?'Pause drive':mode==='stop'?(index===5?'Finish drive':'Next stop'):'Auto drive';
 if(mode==='stop'){
 const [id,label,place,summary]=districts[index];
 $('#stop').innerHTML='<h3>'+place+'</h3><p>'+summary+'</p><button class="btn primary" data-page="'+id+'">'+(id==='about'?'About & education':id==='contact'?'Get in touch':'View '+label)+'</button>';
 }
}
function fallback(){
 home();start.innerHTML=ico('doc')+'Quick view';start.onclick=()=>show('about');
 $('#notice').textContent='3D is unavailable here. Browse the portfolio in quick view.';$('#notice').hidden=false;
 setTimeout(()=>$('#notice').hidden=true,5500);show('about')
}
start.onclick=async()=>{
 if(loading)return;loading=true;const label=start.innerHTML;start.textContent='Starting…';
 try{
 if(!city){
 const mod=await import('./city.js');await document.fonts.ready;
 city=mod.makeCity({districts,updateDrive,home,show,fallback,speed:v=>{$('.speed b').textContent=Math.round(Math.abs(v)*3.6);if(motor)motor.frequency.setTargetAtTime(50+Math.abs(v)*2,ctx.currentTime,.06)}});
 }
 if(!dialog.open){drive.hidden=false;document.body.classList.add('riding');$('#home').hidden=true;highlight('');city.enter();pause()}
 }catch(err){console.error(err);fallback()}
 finally{if(city)start.innerHTML=label;loading=false}
};
