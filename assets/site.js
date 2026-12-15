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
