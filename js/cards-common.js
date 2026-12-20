// Helpers shared by the tarot, oracle, style and quote pages.
window.MB = {
  $: id => document.getElementById(id),
  shuffle(arr){ const a = arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; },
  el(tag, cls, text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; },
  show(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on', s.id===id)); window.scrollTo({top:0,behavior:'smooth'}); },
  flipCard(a, label, pos){
    const c=MB.el('div','card3d'), inner=MB.el('div','c-inner'), back=MB.el('div','c-back'), front=MB.el('div','c-front');
    if(pos) front.appendChild(MB.el('div','pos',pos));
    const im=new Image(); im.src=a.img; im.alt=a.title+', a painting by Michi Bunnies'; front.appendChild(im);
    front.appendChild(MB.el('div','lbl',label));
    inner.append(back,front); c.appendChild(inner); return c;
  },
  async share(text){
    try{ if(navigator.share){ await navigator.share({title:document.title, text, url:location.href}); return; } }catch(e){ return; }
    try{ await navigator.clipboard.writeText(text+' '+location.href); }catch(e){}
    const t=MB.$('toast'); t.classList.add('on'); setTimeout(()=>t.classList.remove('on'),1800);
  },
  moreQuizzes(self){
    const row=MB.$('rmore'); if(!row) return; row.innerHTML='';
    MB.shuffle((window.QUIZZES||[]).filter(z=>z.url!==self)).slice(0,3).forEach(z=>{
      const l=document.createElement('a'); l.href=z.url; const im=new Image(); im.src=z.img||ART_BY_ID[z.cover].img; im.alt=''; im.loading='lazy'; l.append(im, z.title); row.appendChild(l);
    });
  }
};
