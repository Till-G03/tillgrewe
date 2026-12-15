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


// Cinematic AI sequence with generated futuristic bass sound
(() => {
  const startBtn=document.querySelector('[data-ai-start]');
  const seq=document.querySelector('[data-ai-sequence]');
  if(!startBtn||!seq) return;
  const canvas=seq.querySelector('[data-ai-canvas]'), ctx=canvas.getContext('2d');
  const title=seq.querySelector('[data-ai-title]'), kicker=seq.querySelector('[data-ai-kicker]'), caption=seq.querySelector('[data-ai-caption]');
  const initiate=seq.querySelector('[data-ai-initiate]'), possibilities=seq.querySelector('[data-ai-possibilities]'), replay=seq.querySelector('[data-ai-replay]');
  let audio, master, raf, particles=[], strands=[], startedAt=0;
  const resize=()=>{canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)};
  addEventListener('resize',resize); resize();
  function initAudio(){
    if(audio) return;
    audio=new (window.AudioContext||window.webkitAudioContext)();
    master=audio.createGain(); master.gain.value=.55;
    const comp=audio.createDynamicsCompressor(); master.connect(comp).connect(audio.destination);
  }
  function tone(freq,dur,type='sine',gain=.2,slideTo=null,delay=0){
    if(!audio) return; const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
    o.type=type;o.frequency.setValueAtTime(freq,t); if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.connect(g).connect(master);o.start(t);o.stop(t+dur+.05);
  }
  function noise(dur=.8,gain=.12,delay=0){
    if(!audio)return; const t=audio.currentTime+delay,len=audio.sampleRate*dur,buf=audio.createBuffer(1,len,audio.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
    const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();
    src.buffer=buf;f.type='bandpass';f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(4200,t+dur);
    g.gain.value=gain;src.connect(f).connect(g).connect(master);src.start(t);
  }
  function bassHit(delay=0){tone(72,1.1,'sine',.55,34,delay);tone(144,.7,'triangle',.18,55,delay);noise(.45,.08,delay)}
  function charge(){tone(55,2.4,'sawtooth',.06,440);tone(110,2.4,'sine',.16,880);noise(2.2,.05)}
  function serverHum(){[55,110,165].forEach((f,i)=>tone(f,4,'sine',.07-i*.015));[440,660,880,1320].forEach((f,i)=>tone(f,.35,'sine',.08,null,i*.22))}
  function makeParticles(n=170){particles=Array.from({length:n},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*2.4,vy:(Math.random()-.5)*2.4,r:Math.random()*2.4+.4,a:Math.random()*.8+.2}))}
  function makeStrands(){strands=Array.from({length:22},(_,i)=>({y:Math.random()*innerHeight,amp:30+Math.random()*90,speed:.008+Math.random()*.02,phase:Math.random()*9,width:1+Math.random()*2.5}))}
  function draw(now){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    const grad=ctx.createRadialGradient(innerWidth/2,innerHeight/2,0,innerWidth/2,innerHeight/2,Math.max(innerWidth,innerHeight)*.7);
    grad.addColorStop(0,'rgba(91,33,182,.42)');grad.addColorStop(.55,'rgba(35,16,64,.72)');grad.addColorStop(1,'rgba(5,2,12,1)');
    ctx.fillStyle=grad;ctx.fillRect(0,0,innerWidth,innerHeight);
    strands.forEach(s=>{ctx.beginPath();for(let x=0;x<=innerWidth;x+=18){const y=s.y+Math.sin(x*.012+now*s.speed+s.phase)*s.amp;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.strokeStyle='rgba(167,139,250,.34)';ctx.lineWidth=s.width;ctx.shadowBlur=18;ctx.shadowColor='#8b5cf6';ctx.stroke()});
    particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>innerWidth)p.vx*=-1;if(p.y<0||p.y>innerHeight)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=`rgba(216,180,254,${p.a})`;ctx.fill()});
    raf=requestAnimationFrame(draw);
  }
  function phase(name,k,t,c){seq.className='ai-sequence phase-'+name;kicker.textContent=k;title.textContent=t;caption.textContent=c}
  function run(){
    seq.hidden=false;document.body.style.overflow='hidden';initiate.hidden=true;possibilities.hidden=true;replay.hidden=true;
    makeParticles();makeStrands();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);
    phase('scramble','System wird neu zusammengesetzt','Diese Seite ist nur der Anfang.','Energie sucht sich einen Weg.');
    bassHit();noise(1.2,.14,.1);charge();
    setTimeout(()=>{phase('brain','Mensch × Maschine','KI ersetzt nicht dein Gehirn.','Sie erweitert deine Expertise, deine Geschwindigkeit und deine Möglichkeiten.');bassHit();initiate.hidden=false},2600);
  }
  startBtn.addEventListener('click',async()=>{initAudio();await audio.resume();run()});
  initiate.addEventListener('click',()=>{
    initiate.hidden=true;bassHit();tone(880,1.4,'sine',.12,1760);noise(1.4,.16);
    phase('server','Verbindung steht','Gedanken werden Systeme.','Die Energie fließt in den Server – und kommt als Möglichkeit zurück.');
    serverHum();
    setTimeout(()=>{phase('final','Was KI möglich macht','Nicht Magie. Erweiterung.','Webseiten. Bilder. Texte. Automatisierung. Ganze Systeme. Aus einer Idee wird etwas Echtes.');possibilities.hidden=false;replay.hidden=false;bassHit()},3200);
  });
  replay.addEventListener('click',run);
  seq.querySelector('[data-ai-close]').addEventListener('click',()=>{seq.hidden=true;document.body.style.overflow='';cancelAnimationFrame(raf)});
})();
