// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Minigame: Dreck weg!
(function(){
  const game=document.querySelector('[data-game]'); if(!game) return;
  const field=game.querySelector('[data-field]'),overlay=game.querySelector('[data-overlay]'),
        oText=game.querySelector('[data-overlay-text]'),startBtn=game.querySelector('[data-start]'),
        timeEl=game.querySelector('[data-time]'),scoreEl=game.querySelector('[data-score]'),
        shineEl=game.querySelector('[data-shine]'),note=game.querySelector('[data-note]');
  let playing=false,score=0,timeLeft=30,spawnTimer=null,clockTimer=null,spawnMs=850;
  function hud(){timeEl.textContent=timeLeft;scoreEl.textContent=score;shineEl.textContent=Math.min(100,score*4)+'%';}
  function spawn(){
    if(!playing) return;
    const dirt=document.createElement('button');
    dirt.type='button';dirt.className='dirt';dirt.setAttribute('aria-label','Dreckfleck wegwischen');
    const size=34+Math.random()*26;
    dirt.style.width=size+'px';dirt.style.height=size*.82+'px';
    const fr=field.getBoundingClientRect(),cr=field.querySelector('.car').getBoundingClientRect();
    const h=size*.82,pad=size*.72;
    const minX=cr.left-fr.left+pad,maxX=cr.left-fr.left+cr.width-size-pad;
    const minY=cr.top-fr.top+cr.height*.14+pad*.6,maxY=cr.top-fr.top+cr.height*.78-h-pad*.6;
    const x=minX+Math.random()*Math.max(0,maxX-minX);
    const y=minY+Math.random()*Math.max(0,maxY-minY);
    dirt.style.left=x+'px';dirt.style.top=y+'px';
    dirt.addEventListener('click',()=>{
      if(!playing) return;
      score++;hud();
      const s=document.createElement('span');s.className='spark';s.textContent='✦';
      s.style.left=dirt.style.left;s.style.top=dirt.style.top;field.appendChild(s);
      setTimeout(()=>s.remove(),650);dirt.remove();
    });
    field.appendChild(dirt);
    // ignored dirt grows, then vanishes and costs shine
    setTimeout(()=>{if(dirt.isConnected){dirt.style.transform='scale(1.16)';}},1600);
    setTimeout(()=>{if(dirt.isConnected){dirt.remove();if(playing&&score>0){score--;hud();note.textContent='Ein Fleck hat sich festgesetzt: minus ein Punkt. Weiter polieren!';}}},3200);
  }
  function end(){
    playing=false;clearInterval(spawnTimer);clearInterval(clockTimer);
    field.querySelectorAll('.dirt').forEach(d=>d.remove());
    const verdict=score>=25?'Showroom-Glanz. Till wäre stolz.':score>=15?'Richtig sauber. Fast Spotclean-Niveau.':score>=8?'Anständig. Der Lack dankt.':'Das Auto hat gewonnen. Nochmal?';
    oText.textContent=score+' Flecken weg! '+verdict;
    startBtn.textContent='Nochmal spielen';overlay.hidden=false;
    note.textContent='Ergebnis: '+score+' saubere Stellen, '+Math.min(100,score*4)+'% Glanz.';
  }
  function start(){
    score=0;timeLeft=30;spawnMs=850;playing=true;hud();overlay.hidden=true;
    note.textContent='Los! Tippe jeden Dreckfleck weg.';
    field.querySelectorAll('.dirt').forEach(d=>d.remove());
    spawn();spawn();
    spawnTimer=setInterval(()=>{spawn();if(spawnMs>420){spawnMs-=18;clearInterval(spawnTimer);spawnTimer=setInterval(spawn,spawnMs);}},spawnMs);
    clockTimer=setInterval(()=>{timeLeft--;hud();if(timeLeft<=0)end();},1000);
  }
  startBtn.addEventListener('click',start);hud();
})();
