// Builds a 1080x1920 Instagram-story image of a tarot reading (Spotify Wrapped style)
// and shows a preview with "Share to story" / "Save image" buttons.
window.StoryCard = (function(){
  const W=1080, H=1920;
  const C={red:'#B5121B', deep:'#5E0A12', pink:'#FF5C8A', gold:'#F2C14E', cream:'#FBF7F2', ink:'#1E1714', teal:'#1FB5A8'};
  const POS=[['01','PAST','What you\'re letting go of','past',C.gold],['02','PRESENT','What you need to hear now','present',C.pink],['03','FUTURE','What\'s coming','future',C.teal]];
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
    // background
    const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,C.red);g.addColorStop(1,C.deep);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    // wrapped-style blobs
    ctx.fillStyle=C.pink;ctx.beginPath();ctx.arc(980,170,260,0,7);ctx.fill();
    ctx.fillStyle=C.gold;ctx.beginPath();ctx.arc(70,1830,230,0,7);ctx.fill();
    ctx.strokeStyle='rgba(251,247,242,.18)';ctx.lineWidth=26;
    for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(1000,1500,140+i*70,Math.PI*.9,Math.PI*1.6);ctx.stroke();}
    // header
    ctx.fillStyle=C.cream;ctx.textBaseline='alphabetic';
    if(logo){const lh=96,lw=logo.width*lh/logo.height;ctx.drawImage(logo,72,72,lw,lh);}
    ctx.font='700 30px "DM Sans", sans-serif';ctx.letterSpacing='6px';ctx.fillText('MY ART TAROT READING',72,250);ctx.letterSpacing='0px';
    ctx.font='600 112px Fraunces, Georgia, serif';ctx.fillText('Past.',72,370);ctx.fillText('Present.',72,480);
    ctx.fillStyle=C.gold;ctx.fillText('Future.',72,590);
    // rows
    const top=670,rowH=362,iw=270,ih=330,tx=72+iw+44,tw=W-tx-64;
    picks.forEach((a,i)=>{const y=top+i*rowH,p=POS[i],r=READINGS[a.id].tarot;
      ctx.save();ctx.translate(72+iw/2,y+ih/2);ctx.rotate((i-1)*-0.035);
      ctx.fillStyle='rgba(0,0,0,.28)';rr(-iw/2+10,-ih/2+14,iw,ih,22,ctx);ctx.fill();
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
      ctx.font='400 30px "DM Sans", sans-serif';ctx.fillStyle='rgba(251,247,242,.92)';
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
