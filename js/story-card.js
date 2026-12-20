// Builds a 1080x1920 Instagram-story image of a tarot reading (Spotify Wrapped style)
// and shows a preview with "Share to story" / "Save image" buttons.
window.StoryCard = (function(){
  const W=1080, H=1920;
  const C={bg:'#0E0C10', cream:'#F4EBDD', ink:'#121010', mustard:'#E3A82B', teal:'#2E9A93', orange:'#D9602B', lav:'#B9A3E3', olive:'#7C8A3A', gold:'#E8C478'};
  const POS=[['01','PAST','What you\'re letting go of','past',C.mustard],['02','PRESENT','What you need to hear now','present',C.lav],['03','FUTURE','What\'s coming','future',C.teal]];
  const load=src=>new Promise((ok,no)=>{const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=src;});
  function rr(x,y,w,h,r,ctx){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  function wrap(ctx,text,maxW,maxLines){const words=text.split(' ');const lines=[];let line='';
    for(const w of words){const t=line?line+' '+w:w; if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;} else line=t;}
    if(line)lines.push(line);
    if(lines.length>maxLines){const keep=lines.slice(0,maxLines);let last=keep[maxLines-1];while(ctx.measureText(last+'…').width>maxW)last=last.replace(/\s*\S+$/,'');keep[maxLines-1]=last.replace(/[,;:]$/,'')+'…';return keep;}
    return lines;}
  function brief(t){const parts=t.match(/[^.!?]+[.!?]+/g)||[t];let out=parts[0].trim();if(out.length<70&&parts[1])out+=' '+parts[1].trim();return out;}
  function cover(ctx,img,x,y,w,h){const s=Math.max(w/img.width,h/img.height);const iw=img.width*s,ih=img.height*s;ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);}

  async function draw(picks){
    await Promise.all([document.fonts.load('600 80px Fraunces'),document.fonts.load('700 40px "DM Sans"'),document.fonts.load('500 30px "DM Sans"')]).catch(()=>{});
    const imgs=await Promise.all(picks.map(a=>load(a.img)));
    const logo=await load('images/logo-white.png').catch(()=>null);
    const cv=document.createElement('canvas');cv.width=W;cv.height=H;const ctx=cv.getContext('2d');
    // background: black night sky, witchy & whimsical
    ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
    let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
    const star4=(x,y,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r);ctx.quadraticCurveTo(x,y,x-r,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.fill();};
    // soft purple haze
    [[900,380,520,'rgba(91,58,140,.35)'],[120,1500,560,'rgba(46,154,147,.16)'],[980,1650,420,'rgba(91,58,140,.22)']].forEach(([x,y,r,c])=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);});
    // star field
    for(let i=0;i<170;i++){const x=rnd()*W,y=rnd()*H,r=rnd()*2.2+.6;ctx.fillStyle=`rgba(244,235,221,${(.25+rnd()*.6).toFixed(2)})`;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
    // glowing crescent moon
    const mx=905,my=420,mr=105;{const g=ctx.createRadialGradient(mx,my,mr*.6,mx,my,mr*2.4);g.addColorStop(0,'rgba(232,196,120,.35)');g.addColorStop(1,'rgba(232,196,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(mx,my,mr*2.4,0,7);ctx.fill();}
    {const m=document.createElement('canvas');m.width=m.height=mr*2+4;const mc=m.getContext('2d');mc.fillStyle=C.gold;mc.beginPath();mc.arc(mr+2,mr+2,mr,0,7);mc.fill();mc.globalCompositeOperation='destination-out';mc.beginPath();mc.arc(mr+2+mr*.45,mr+2-mr*.25,mr*.88,0,7);mc.fill();ctx.drawImage(m,mx-mr-2,my-mr-2);}
    // moon phases along the top
    for(let k=0;k<7;k++){const x=560+k*64,y=118,r=17;ctx.strokeStyle='rgba(232,196,120,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();
      ctx.fillStyle=C.gold;ctx.beginPath();if(k===3){ctx.arc(x,y,r,0,7);}else{const f=(k<3?(3-k):(k-3))/3,left=k>3;ctx.arc(x,y,r,-Math.PI/2,Math.PI/2,left);ctx.ellipse(x,y,r*f,r,0,Math.PI/2,-Math.PI/2,!left);}ctx.fill();}
    // constellation
    const pts=[[640,560],[720,520],[790,590],[760,680],[860,720]];ctx.strokeStyle='rgba(232,196,120,.45)';ctx.lineWidth=2;ctx.setLineDash([6,8]);ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.setLineDash([]);
    pts.forEach(([x,y])=>{ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();});
    // whimsical swirls
    const swirl=(x,y,r,turns,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();for(let t=0;t<=turns*Math.PI*2;t+=.08){const rr2=r*t/(turns*Math.PI*2);const px=x+Math.cos(t)*rr2,py=y+Math.sin(t)*rr2;t?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.stroke();};
    swirl(120,1690,70,2.5,'rgba(232,196,120,.35)',3);swirl(990,1300,46,2.2,'rgba(244,235,221,.25)',3);swirl(1010,960,34,2,'rgba(232,196,120,.3)',3);
    // sparkles
    [[720,250,16,C.cream],[1000,240,12,C.gold],[70,640,14,C.gold],[1020,1080,18,C.cream],[300,1735,12,C.gold],[62,1110,14,C.gold],[530,95,10,C.cream]].forEach(a=>star4(...a));
    // tarot-card frame with corner stars
    ctx.strokeStyle='rgba(232,196,120,.6)';ctx.lineWidth=3;rr(32,32,W-64,H-64,28,ctx);ctx.stroke();
    ctx.strokeStyle='rgba(232,196,120,.25)';ctx.lineWidth=2;rr(46,46,W-92,H-92,20,ctx);ctx.stroke();
    // header
    ctx.fillStyle=C.cream;ctx.textBaseline='alphabetic';
    if(logo){const lh=96,lw=logo.width*lh/logo.height;ctx.drawImage(logo,72,72,lw,lh);}
    ctx.font='700 30px "DM Sans", sans-serif';ctx.letterSpacing='6px';ctx.fillStyle=C.gold;ctx.fillText('✦ MY ART TAROT READING ✦',72,250);ctx.fillStyle=C.cream;ctx.letterSpacing='0px';
    ctx.font='600 112px Fraunces, Georgia, serif';ctx.fillText('Past.',72,370);ctx.fillText('Present.',72,480);
    ctx.fillStyle=C.mustard;ctx.fillText('Future.',72,590);
    // rows
    const top=670,rowH=362,iw=270,ih=330,tx=72+iw+44,tw=W-tx-64;
    picks.forEach((a,i)=>{const y=top+i*rowH,p=POS[i],r=READINGS[a.id].tarot;
      ctx.save();ctx.translate(72+iw/2,y+ih/2);ctx.rotate((i-1)*-0.035);
      ctx.fillStyle='rgba(0,0,0,.5)';rr(-iw/2+10,-ih/2+14,iw,ih,22,ctx);ctx.fill();
      ctx.fillStyle=C.cream;rr(-iw/2-8,-ih/2-8,iw+16,ih+16,26,ctx);ctx.fill();
      rr(-iw/2,-ih/2,iw,ih,18,ctx);ctx.clip();cover(ctx,imgs[i],-iw/2,-ih/2,iw,ih);ctx.restore();
      // label pill
      ctx.font='700 26px "DM Sans", sans-serif';ctx.letterSpacing='4px';const lab=p[0]+'  '+p[1];const lw=ctx.measureText(lab).width+44;
      ctx.fillStyle=p[4];rr(tx,y+8,lw,52,26,ctx);ctx.fill();ctx.fillStyle=C.ink;ctx.fillText(lab,tx+22,y+44);ctx.letterSpacing='0px';
      // title
      ctx.fillStyle=C.cream;ctx.font='600 50px Fraunces, Georgia, serif';
      const tl=wrap(ctx,a.title,tw,2);tl.forEach((l,k)=>ctx.fillText(l,tx,y+124+k*56));
      let yy=y+124+(tl.length-1)*56+48;
      ctx.font='700 28px "DM Sans", sans-serif';ctx.fillStyle=p[4];ctx.fillText(r.theme,tx,yy);
      ctx.font='400 30px "DM Sans", sans-serif';ctx.fillStyle='rgba(244,235,221,.88)';
      wrap(ctx,brief(r[p[3]]),tw,tl.length>1?2:3).forEach((l,k)=>ctx.fillText(l,tx,yy+46+k*40));
    });
    // footer
    ctx.fillStyle=C.cream;rr(72,1764,W-144,96,48,ctx);ctx.fill();
    ctx.fillStyle=C.ink;ctx.font='700 34px "DM Sans", sans-serif';ctx.textAlign='center';
    ctx.fillText('Pull your own cards ✦ link in bio @michibunniesart',W/2,1824);ctx.textAlign='left';
    return cv;
  }

  function modal(){let m=document.getElementById('storymodal');if(m)return m;
    m=document.createElement('div');m.id='storymodal';
    m.innerHTML=`<div class="sm-box"><button class="sm-x" aria-label="Close">×</button><p class="eyebrow">Your story image</p><div class="sm-img"><div class="dots"><i></i><i></i><i></i></div></div>
    <div class="sm-btns"><button class="btn red" id="sm-share">Share to my story</button><a class="btn ghost" id="sm-save" download="michi-bunnies-tarot-reading.png">Save image</a></div>
    <p class="sm-hint">On your phone, tap Share → Instagram → Stories. Or save the image and add it to your story from your camera roll.</p></div>`;
    document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m||e.target.classList.contains('sm-x'))m.classList.remove('on');});return m;}

  async function open(picks){const m=modal();m.classList.add('on');const box=m.querySelector('.sm-img');box.innerHTML='<div class="dots"><i></i><i></i><i></i></div>';
    const cv=await draw(picks);const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const url=URL.createObjectURL(blob);
    const im=new Image();im.src=url;im.alt='Your tarot reading as a story image';box.innerHTML='';box.appendChild(im);
    m.querySelector('#sm-save').href=url;
    const file=new File([blob],'michi-bunnies-tarot-reading.png',{type:'image/png'});const sh=m.querySelector('#sm-share');
    const can=navigator.canShare&&navigator.canShare({files:[file]});sh.hidden=!can;
    sh.onclick=async()=>{try{await navigator.share({files:[file],title:'My art tarot reading'});}catch(e){}};
    return cv;}
  return {draw,open};
})();
