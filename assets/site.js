const glow=document.querySelector('.glow');
if(glow && matchMedia('(pointer:fine)').matches){
  addEventListener('pointermove',event=>{
    glow.style.left=event.clientX+'px';
    glow.style.top=event.clientY+'px';
  },{passive:true});
}
const roles=['Nutzfahrzeugtechniker','Vertriebler','Marketer','Detailer','Macher'];
const roleNode=document.querySelector('[data-role]');
if(roleNode && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  let roleIndex=0;
  setInterval(()=>{
    roleIndex=(roleIndex+1)%roles.length;
    roleNode.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-6px)'}],{duration:220,fill:'forwards'}).onfinish=()=>{
      roleNode.textContent=roles[roleIndex];
      roleNode.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,fill:'forwards'});
    };
  },2600);
}
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('visible'); });
},{threshold:.14});
document.querySelectorAll('.reveal').forEach(node=>observer.observe(node));
const timeline=document.querySelector('.timeline');
if(timeline){
  const update=()=>{
    const rect=timeline.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(innerHeight*.75-rect.top)/rect.height));
    timeline.style.setProperty('--progress',(progress*100)+'%');
  };
  addEventListener('scroll',update,{passive:true}); update();
}
const mail=document.querySelector('.mail');
if(mail && matchMedia('(pointer:fine)').matches){
  mail.addEventListener('pointermove',event=>{
    const rect=mail.getBoundingClientRect();
    mail.style.transform=`translate(${(event.clientX-rect.left-rect.width/2)*.08}px,${(event.clientY-rect.top-rect.height/2)*.18}px)`;
  });
  mail.addEventListener('pointerleave',()=>mail.style.transform='');
}


// Cinematic AI sequence v4: 3D depth, bundled beams, anatomy, interactive finale
(() => {
  const startBtn=document.querySelector('[data-ai-start]');
  const seq=document.querySelector('[data-ai-sequence]');
  if(!startBtn||!seq) return;
  const canvas=seq.querySelector('[data-ai-canvas]'), ctx=canvas.getContext('2d');
  const title=seq.querySelector('[data-ai-title]'), kicker=seq.querySelector('[data-ai-kicker]'), caption=seq.querySelector('[data-ai-caption]');
  const initiate=seq.querySelector('[data-ai-initiate]'), possibilities=seq.querySelector('[data-ai-possibilities]'), replay=seq.querySelector('[data-ai-replay]'), progress=seq.querySelector('[data-ai-progress]');
  let audio,master,raf,stars=[],beams=[],phaseName='scramble',pointer={x:.5,y:.5},autoInitiate=false;
  const resize=()=>{const d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)};
  addEventListener('resize',resize);resize();
  addEventListener('pointermove',e=>{pointer.x=e.clientX/innerWidth;pointer.y=e.clientY/innerHeight});
  function initAudio(){if(audio)return;audio=new(window.AudioContext||window.webkitAudioContext)();master=audio.createGain();master.gain.value=.6;const c=audio.createDynamicsCompressor();master.connect(c).connect(audio.destination)}
  function tone(f,dur,type='sine',gain=.18,slide=null,delay=0){if(!audio)return;const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur+.05)}
  function noise(dur=.8,gain=.1,delay=0){if(!audio)return;const t=audio.currentTime+delay,len=audio.sampleRate*dur,buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);const s=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();s.buffer=buf;f.type='bandpass';f.frequency.setValueAtTime(240,t);f.frequency.exponentialRampToValueAtTime(5200,t+dur);g.gain.value=gain;s.connect(f).connect(g).connect(master);s.start(t)}
  const bass=(delay=0)=>{tone(68,1.25,'sine',.6,30,delay);tone(136,.75,'triangle',.2,52,delay);noise(.5,.09,delay)};
  const charge=()=>{tone(48,2.5,'sawtooth',.055,392);tone(96,2.5,'sine',.17,784);noise(2.3,.055)};
  const hum=()=>{[49,98,147].forEach((f,i)=>tone(f,4.5,'sine',.075-i*.016));[392,587,784,1175].forEach((f,i)=>tone(f,.4,'sine',.085,null,i*.2))};
  function seed(){stars=Array.from({length:240},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*900+80}));beams=Array.from({length:9},(_,i)=>({offset:(i-4)*7,speed:.004+Math.random()*.006,phase:Math.random()*9}))}
  function project(p){const scale=520/(p.z+120),cx=innerWidth/2+(pointer.x-.5)*34,cy=innerHeight/2+(pointer.y-.5)*24;return{x:cx+p.x*innerWidth*.62*scale,y:cy+p.y*innerHeight*.58*scale,s:scale}}
  function draw(now){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    const g=ctx.createRadialGradient(innerWidth*.5,innerHeight*.42,0,innerWidth*.5,innerHeight*.5,Math.max(innerWidth,innerHeight)*.75);
    g.addColorStop(0,'rgba(109,40,217,.5)');g.addColorStop(.5,'rgba(35,16,64,.78)');g.addColorStop(1,'#05020c');ctx.fillStyle=g;ctx.fillRect(0,0,innerWidth,innerHeight);
    // 3D star tunnel flying toward viewer
    stars.forEach(p=>{p.z-=phaseName==='server'||phaseName==='final'?7:3.2;if(p.z<45){p.z=980;p.x=Math.random()*2-1;p.y=Math.random()*2-1}const a=project(p),b=project({...p,z:p.z+34});ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(a.x,a.y);ctx.strokeStyle=`rgba(216,180,254,${Math.min(.9,a.s)*(phaseName==='final'?.32:1)})`;ctx.lineWidth=Math.max(.6,a.s*2.2);ctx.stroke()});
    // One bundled energy beam, not loose loops
    const brain={x:innerWidth*(phaseName==='final'?.38:.5),y:innerHeight*.43};
    const target=phaseName==='server'||phaseName==='final'?{x:innerWidth*.66,y:innerHeight*.57}:{x:innerWidth*.5,y:innerHeight*.2};
    beams.forEach(b=>{ctx.beginPath();for(let i=0;i<=60;i++){const t=i/60,x=brain.x+(target.x-brain.x)*t,y=brain.y+(target.y-brain.y)*t+Math.sin(t*9-now*b.speed+b.phase)*(10+b.offset*.35)*(1-t*.55)+b.offset*(1-t)*t; i===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.strokeStyle=phaseName==='final'?'rgba(196,181,253,.18)':'rgba(196,181,253,.52)';ctx.lineWidth=1.6;ctx.shadowBlur=22;ctx.shadowColor='#8b5cf6';ctx.stroke()});
    const core=ctx.createRadialGradient(brain.x,brain.y,0,brain.x,brain.y,90);core.addColorStop(0,'rgba(255,255,255,.9)');core.addColorStop(.18,'rgba(196,181,253,.75)');core.addColorStop(1,'rgba(139,92,246,0)');ctx.fillStyle=core;ctx.beginPath();ctx.arc(brain.x,brain.y,90,0,7);ctx.fill();
    raf=requestAnimationFrame(draw);
  }
  function phase(name,pct,k,t,c){phaseName=name;seq.className='ai-sequence phase-'+name;progress.style.width=pct+'%';kicker.textContent=k;title.textContent=t;caption.textContent=c}
  function run(){
    seq.hidden=false;document.documentElement.classList.add('ai-open');document.body.classList.add('ai-open');document.body.style.overflow='hidden';initiate.hidden=true;possibilities.hidden=true;replay.hidden=true;seq.querySelector('[data-ai-cta]').hidden=true;
    possibilities.querySelectorAll('button').forEach(b=>b.classList.remove('active'));seq.querySelector('[data-ai-server-label]').textContent='BEREIT';seq.querySelector('[data-ai-symbol]').textContent='✦';
    seed();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);
    phase('scramble',18,'System wird neu zusammengesetzt','Diese Seite ist nur der Anfang.','Energie bündelt sich. Ein Mensch. Ein Gehirn. Eine Erweiterung.');
    bass();noise(1.25,.15,.08);charge();
    setTimeout(()=>{phase('brain',45,'Mensch × Maschine','KI ersetzt nicht dein Gehirn.','Sie erweitert deine Expertise, deine Geschwindigkeit und deine Möglichkeiten.');bass();initiate.hidden=false;if(autoInitiate){autoInitiate=false;setTimeout(()=>initiate.click(),650)}},2700);
  }
  startBtn.addEventListener('click',async()=>{try{initAudio();await audio.resume()}catch(e){}run()});
  initiate.addEventListener('click',()=>{
    initiate.hidden=true;bass();tone(784,1.5,'sine',.13,1568);noise(1.5,.17);
    phase('server',74,'Verbindung steht','Gedanken werden Systeme.','Die Energie fließt aus dem Gehirn in den Server – und kommt als Möglichkeit zurück.');
    hum();
    setTimeout(()=>{phase('final',100,'Was KI möglich macht','Nicht Magie. Erweiterung.','Tippe auf eine Möglichkeit.');possibilities.hidden=false;replay.hidden=false;seq.querySelector('[data-ai-cta]').hidden=false;bass()},3300);
  });
  const scenes={
    Webseiten:{label:'WEB',symbol:'</>',text:'Aus einer Idee wird eine Präsenz, die Menschen sofort verstehen.'},
    Bilder:{label:'BILD',symbol:'◐',text:'Aus Worten werden Bilder, Stimmungen und ganze Welten.'},
    Texte:{label:'TEXT',symbol:'Aa',text:'Aus Gedanken werden klare Worte, die verkaufen, erklären oder berühren.'},
    Automatisierung:{label:'AUTO',symbol:'⚙',text:'Arbeit, die sich wiederholt, läuft plötzlich von allein.'},
    Systeme:{label:'SYSTEM',symbol:'⬡',text:'Einzelne Schritte werden zu einem System, das für dich arbeitet.'},
    Ideen:{label:'IDEE',symbol:'✦',text:'Die Grenze ist nicht mehr die Umsetzung. Die Grenze ist deine Vorstellung.'}
  };
  possibilities.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const scene=scenes[b.dataset.aiChoice];if(!scene)return;possibilities.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));caption.textContent=scene.text;seq.querySelector('[data-ai-server-label]').textContent=scene.label;const sym=seq.querySelector('[data-ai-symbol]');sym.textContent=scene.symbol;sym.style.transform='scale(1.35) rotate(-6deg)';setTimeout(()=>sym.style.transform='',260);bass();tone(523,.5,'sine',.1,1046,.08)});
  replay.addEventListener('click',()=>{autoInitiate=true;run()});
  const closeSeq=()=>{seq.hidden=true;document.documentElement.classList.remove('ai-open');document.body.classList.remove('ai-open');document.body.style.overflow='';cancelAnimationFrame(raf)};seq.querySelector('[data-ai-close]').addEventListener('click',closeSeq);addEventListener('keydown',e=>{if(e.key==='Escape'&&!seq.hidden)closeSeq()});seq.querySelectorAll('[data-ai-cta] a').forEach(a=>a.addEventListener('click',closeSeq));
})();

(() => {const links=[...document.querySelectorAll('.nav nav a')];const ids=['ki','projekte','blog','kontakt'];const set=()=>{let current='';ids.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.55)current=id});links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='/#'+current))};addEventListener('scroll',set,{passive:true});set()})();
