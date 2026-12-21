// Shared quiz engine. Each quiz page sets window.QUIZ before loading this file:
// { slug, title (HTML ok), eyebrow, lede, collage:[art ids], loading:[lines],
//   questions:[{q, type:"list"|"word"|"swatch", opts:[{t, e?, c?, s:{resultKey:points}}]}],
//   results:{ key:{ art:"art id", arch, body, affirm } } }
(function(){
  const Q = window.QUIZ, ART = window.ART_BY_ID, $ = id => document.getElementById(id);
  const keys = Object.keys(Q.results);
  let i = 0, answers = [];

  document.title = Q.plainTitle + " | Michi Bunnies";
  $('qeyebrow').textContent = Q.eyebrow || "A 2-minute quiz";
  $('qtitle').innerHTML = Q.title;
  $('qlede').textContent = Q.lede;
  (Q.collage || keys.slice(0,4).map(k=>Q.results[k].art)).forEach(id=>{
    const im = new Image(); im.src = ART[id].img; im.alt = ""; $('collage').appendChild(im);
  });

  function show(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on', s.id===id)); window.scrollTo({top:0,behavior:'smooth'}); }

  function render(){
    const q = Q.questions[i];
    $('bar').style.width = (i/Q.questions.length*100)+'%';
    $('qcount').textContent = `Question ${i+1} of ${Q.questions.length}`;
    $('qtext').textContent = q.q;
    $('back').style.visibility = i ? 'visible' : 'hidden';
    const box = $('opts'); box.innerHTML = '';
    box.className = 'options' + (q.type==='list' ? '' : ' grid');
    q.opts.forEach((o,k)=>{
      const b = document.createElement('button');
      b.className = 'opt' + (q.type==='word'?' word':'') + (q.type==='swatch'?' swatch':'');
      if(q.type==='swatch'){ const c=document.createElement('span'); c.className='chips'; o.c.forEach(col=>{const x=document.createElement('i'); x.style.background=col; c.appendChild(x);}); b.append(c, o.t); }
      else if(q.type==='word') b.textContent = o.t;
      else { const e=document.createElement('span'); e.className='emoji'; e.textContent=o.e; const t=document.createElement('span'); t.textContent=o.t; b.append(e,t); }
      if(answers[i]===k) b.classList.add('picked');
      b.onclick = ()=>{ answers[i]=k; b.classList.add('picked'); setTimeout(next,260); };
      box.appendChild(b);
    });
  }
  function next(){ i++; i < Q.questions.length ? render() : finish(); }

  function finish(){
    const score = Object.fromEntries(keys.map(k=>[k,0]));
    answers.forEach((k,q)=>{ for(const [r,p] of Object.entries(Q.questions[q].opts[k].s)) score[r]+=p; });
    const ranked = keys.map(k=>[k, score[k] + Math.random()*0.5]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
    show('loading');
    const lines = Q.loading || ["Reading your energy…","Mixing your colors…","Finding your painting…"]; let n=0;
    $('loadtext').textContent = lines[0];
    const t = setInterval(()=>{ $('loadtext').textContent = lines[++n % lines.length]; }, 700);
    setTimeout(()=>{ clearInterval(t); history.replaceState(null,'','#'+ranked[0]); showResult(ranked[0], ranked.slice(1,3)); }, 2100);
  }

  function showResult(key, also){
    const r = Q.results[key], a = ART[r.art];
    if(Q.archFirst){ $('rtitle').textContent = r.arch; $('rarch').textContent = 'Your painting: ' + a.title; }
    else { $('rtitle').textContent = a.title; $('rarch').textContent = r.arch; }
    if(Q.resultEyebrow && $('reyebrow')) $('reyebrow').textContent = Q.resultEyebrow;
    $('rimg').src = a.img; $('rimg').alt = `${a.title}, a painting by Michi Bunnies`;
    $('rbody').textContent = r.body;
    $('raffirm').textContent = '“' + r.affirm + '”';
    $('rbuy').href = a.shop;
    $('rstory').href = 'index.html#art-' + a.id;
    if(!also) also = keys.filter(k=>k!==key).sort(()=>Math.random()-.5).slice(0,2);
    const row = $('ralso'); row.innerHTML = '';
    also.forEach(k=>{ const b = ART[Q.results[k].art]; const l=document.createElement('a'); l.href=b.shop; l.target='_blank'; l.rel='noopener';
      const im=new Image(); im.src=b.img; im.alt=''; im.loading='lazy'; l.append(im, b.title); row.appendChild(l); });
    const more = $('rmore'); more.innerHTML = '';
    (window.QUIZZES||[]).filter(z=>z.url!==Q.slug).slice(0,3).forEach(z=>{ const l=document.createElement('a'); l.href=z.url;
      const im=new Image(); im.src=z.img||ART[z.cover].img; im.alt=''; im.loading='lazy'; l.append(im, z.title); more.appendChild(l); });
    show('result');
  }

  $('start').onclick = ()=>{ i=0; answers=[]; render(); show('question'); };
  $('back').onclick = ()=>{ if(i>0){ i--; render(); } };
  $('retake').onclick = ()=>{ history.replaceState(null,'',location.pathname); i=0; answers=[]; render(); show('question'); };
  $('share').onclick = async ()=>{
    const r = Q.results[location.hash.slice(1)], a = ART[r.art];
    const text = Q.share ? Q.share.replace('{title}',a.title).replace('{arch}',r.arch) : Q.archFirst ? `I got ${r.arch} on Michi Bunnies' "${Q.plainTitle}" quiz ✨ What do you get?` : `I got "${a.title}" (${r.arch}) on Michi Bunnies' "${Q.plainTitle}" quiz. Which painting are you?`;
    try{ if(navigator.share){ await navigator.share({title:Q.plainTitle, text, url:location.href}); return; } }catch(e){ return; }
    try{ await navigator.clipboard.writeText(text+' '+location.href); }catch(e){}
    $('toast').classList.add('on'); setTimeout(()=>$('toast').classList.remove('on'),1800);
  };

  const h = location.hash.slice(1); if(Q.results[h]) showResult(h);
})();
