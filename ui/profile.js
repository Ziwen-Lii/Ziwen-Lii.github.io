(() => {
  'use strict';
  const $=(s,node=document)=>node.querySelector(s);
  const all=(s,node=document)=>[...node.querySelectorAll(s)];
  const root=document.documentElement,lang=$('.lang'),mode=$('.toggle-theme');
  const papers=all('.paper'),filters=all('[data-filter]'),photos=all('.snapshot'),diagrams=all('.diagram');
  const viewer=$('#viewer'),display=$('#display'),caption=$('#caption');
  const cn=()=>root.lang==='zh-CN',t=(en,zh)=>cn()?zh:en;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const tabs=all('#nav a'),track=$('#nav .active-track'),filterTrack=$('.filters .active-track');
  let current=0,isDiagram=false,previousTab;
  const news=$('#show-news');
  const animations=new WeakMap();
  function animate(el,frames,duration=280,delay=0){
    animations.get(el)?.cancel();
    if(reduce.matches||!el.animate)return;
    const effect=el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.78,.22,1)',fill:'backwards'});
    animations.set(el,effect);
    return effect;
  }
  // Always start a reversal from the height currently on screen.
  function resizeBlock(el,change,enabled=true){
    const start=el.getBoundingClientRect().height;
    animations.get(el)?.cancel();
    change();
    if(reduce.matches||!enabled)return;
    const end=el.getBoundingClientRect().height;
    if(Math.abs(end-start)<1)return;
    return animate(el,[start,end].map(h=>({height:h+'px',overflow:'clip'})),end<start?260:335);
  }
  function place(indicator,button){
    const {offsetLeft:x,offsetTop:y,offsetWidth:w,offsetHeight:h}=button;
    const transform='translate('+x+'px, '+y+'px)';
    if(indicator.style.transform!==transform)indicator.style.transform=transform;
    if(indicator.style.width!==w+'px')indicator.style.width=w+'px';
    if(indicator.style.height!==h+'px')indicator.style.height=h+'px';
  }
  function positionFilter(){
    place(filterTrack,$('.filters [aria-pressed=true]'));
  }
  function navstate() {
    let active=tabs[0];
    for(const tab of tabs)if($(tab.hash).getBoundingClientRect().top<145)active=tab;
    if(previousTab!==active){
      previousTab?.removeAttribute('aria-current');
      active.setAttribute('aria-current','location');
      previousTab=active;
    }
    place(track,active);
    const length=root.scrollHeight-innerHeight;
    $('.progress').style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/(length||1)))+')';
    $('.up').classList.toggle('ready',scrollY>470);
  }
  let raf;
  function schedule(){
    if(!raf)raf=requestAnimationFrame(()=>{raf=null;navstate()});
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  new ResizeObserver(schedule).observe(document.body);
  new ResizeObserver(positionFilter).observe($('.filters'));
  document.fonts.ready.then(()=>{navstate();positionFilter()});
  function theme(){
    const dark=root.dataset.theme==='dark';
    mode.setAttribute('aria-pressed',String(dark));
    mode.title=dark?t('Light mode','切换浅色'):t('Dark mode','切换深色');
    mode.setAttribute('aria-label',mode.title);
    document.dispatchEvent(new Event('zl-theme'));
  }
  mode.onclick=()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    try{localStorage.setItem('zl-color',root.dataset.theme)}catch{}
    theme();
    animate($(root.dataset.theme==='dark'?'.i-sun':'.i-moon',mode),
      [{opacity:.25,rotate:'-55deg',scale:.6},{opacity:1,rotate:'0deg',scale:1}],330);
  };
  function updateNews(slide=false){
    if(!news)return;
    const open=news.getAttribute('aria-expanded')==='true';
    const extra=all('#updates li').slice(5);
    const show=visible=>extra.forEach(el=>{el.hidden=!visible;el.inert=!open});
    const effect=resizeBlock($('#updates'),()=>show(open),slide);
    if(effect&&!open){
      // Keep the rows behind the closing edge until it has passed them.
      show(true);
      effect.onfinish=()=>show(false);
    }
    news.textContent=open?t('Show less','收起'):t('All news','全部动态');
  }
  if(news)news.onclick=()=>{
    news.setAttribute('aria-expanded',String(news.getAttribute('aria-expanded')!=='true'));
    updateNews(true);
  };
  function translate(){
    $('span',lang).textContent=t('中','EN');
    lang.title=t('切换到中文','Switch to English');
    lang.setAttribute('aria-label',lang.title);
    all('[data-en][data-zh]').forEach(el=>{
      const value=t(el.dataset.en,el.dataset.zh);
      el.setAttribute('aria-label',value);
      if(el.closest('.dock')||el.matches('nav,dialog,.filters,.snapshot,.diagram'))el.removeAttribute('title');
      else el.title=value;
    });
    theme();updateNews();navstate();positionFilter();
  }
  lang.onclick=()=>{
    const here=all('main>section').filter(s=>s.getBoundingClientRect().top<148).pop();
    const keep=scrollY>100&&here, top=here?.getBoundingClientRect().top;
    root.lang=cn()?'en':'zh-CN';
    translate();
    if(keep)scrollBy({top:here.getBoundingClientRect().top-top,behavior:'instant'});
    animate($('span',lang),[{opacity:0,translate:'0 3px'},{opacity:1,translate:'0 0'}],200);
    const l=t('en','zh');
    try{history.replaceState(null,'','?lang='+l+location.hash)}catch{}
  };
  let hide;
  async function copy(text,msg){
    let copied=false;
    try{await navigator.clipboard.writeText(text);copied=true}catch{
      const el=document.createElement('textarea');
      el.value=text;el.style.cssText='position:fixed;top:0;left:-800px';document.body.append(el);
      el.focus();el.select();try{copied=document.execCommand('copy')}catch{}el.remove();
    }
    if(!copied){window.prompt(t('Copy this text','复制下方文字'),text);return}
    const toast=$('.toast');toast.textContent=msg;toast.hidden=false;
    clearTimeout(hide);hide=setTimeout(()=>toast.hidden=true,1900);
  }
  $('#copy-email').onclick=()=>copy($('.address').textContent,t('Email copied','邮箱已复制'));
  $('#copy-bio').onclick=()=>copy($('#about-copy').innerText,t('Bio copied','简介已复制'));
  function filter(key,slide=true){
    const selected=filters.findIndex(b=>b.dataset.filter===key);
    const before=filters.findIndex(b=>b.getAttribute('aria-pressed')==='true');
    if(selected===before)return;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===key)));
    positionFilter();
    resizeBlock($('.paper-list'),()=>{
      for(const p of papers){
        animations.get(p)?.cancel();
        p.hidden=key!=='all'&&!p.dataset.tags.split(' ').includes(key);
      }
    },slide);
    if(slide)papers.filter(p=>!p.hidden).forEach((p,i)=>{
      const dx=selected>before?13:-13;
      animate(p,[{opacity:.25,transform:'translateX('+dx+'px)'},{opacity:1,transform:'none'}],265,i*32);
    });
    schedule();
  }
  filters.forEach(b=>b.onclick=()=>filter(b.dataset.filter));
  function reveal(hash){
    const p=papers.find(el=>hash==='#'+el.id);
    if(p?.hidden)filter('all',false);
  }
  all('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>reveal(a.hash)));
  addEventListener('hashchange',()=>{reveal(location.hash);schedule()});
  all('[data-expand]').forEach(btn=>btn.onclick=()=>{
    const panel=document.getElementById(btn.getAttribute('aria-controls'));
    const publication=panel.closest('.publication');
    resizeBlock(publication,()=>panel.hidden=!panel.hidden);
    animate(panel.hidden?$('.brief',publication):panel,
      [{opacity:.18,translate:'0 5px'},{opacity:1,translate:'0 0'}],240);
    btn.setAttribute('aria-expanded',String(!panel.hidden));
  });
  $('.see-ngm').onclick=()=>$('#ngm .more').click();
  // CSS interpolates the halo only while the pointer moves. No idle animation loop.
  const fine=matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)');
  const halo=document.createElement('div');
  halo.className='cursor-halo';
  halo.setAttribute('aria-hidden','true');
  halo.hidden=true;
  document.body.append(halo);
  function hideHalo(){halo.hidden=true;halo.classList.remove('down')}
  function pointer(e){
    if(!fine.matches||reduce.matches||e.pointerType!=='mouse'||e.target.closest('dialog')){
      hideHalo();return;
    }
    const interactive=e.target.closest('a,button');
    halo.classList.toggle('over',!!interactive);
    halo.style.translate=e.clientX+'px '+e.clientY+'px';
    halo.hidden=false;
    if(e.type==='pointerdown'&&e.button===0){
      halo.classList.add('down');
      if(interactive){
        const wave=halo.cloneNode(false);
        wave.className='cursor-wave';
        document.body.append(wave);
        wave.addEventListener('animationend',()=>wave.remove(),{once:true});
        wave.addEventListener('animationcancel',()=>wave.remove(),{once:true});
      }
    }
    const row=e.target.closest('.paper,.stages li,#updates li,.awards li,.reviews li,.projects li');
    if(row){
      const box=row.getBoundingClientRect();
      row.style.setProperty('--mx',(e.clientX-box.left)+'px');
      row.style.setProperty('--my',(e.clientY-box.top)+'px');
    }
  }
  for(const type of ['pointermove','pointerdown'])document.addEventListener(type,pointer,{passive:true});
  document.addEventListener('pointerup',()=>halo.classList.remove('down'),{passive:true});
  document.addEventListener('pointerleave',hideHalo);
  for(const type of ['scroll','keydown','blur','pointercancel'])addEventListener(type,hideHalo,{passive:true});
  fine.addEventListener('change',hideHalo);
  reduce.addEventListener('change',hideHalo);
  function slideIn(el,direction){
    animate(el,[{opacity:.4,transform:'translateX('+(direction*26)+'px)'},{opacity:1,transform:'none'}],320);
  }
  // Keep the first screen clear. Warm the small gallery files only when the
  // browser is idle. Keep data saver and 2G on native lazy loading.
  function warmGallery(){
    const connection=navigator.connection;
    if(connection?.saveData||['slow-2g','2g'].includes(connection?.effectiveType))return;
    const warm=()=>{
      if(document.hidden){
        document.addEventListener('visibilitychange',warm,{once:true});
        return;
      }
      for(const img of all('.snapshot img,.ridge'))img.loading='eager';
    };
    if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:2400});
    else setTimeout(warm,1200);
  }
  window.addEventListener('load',warmGallery,{once:true});

  // Decode offscreen so the thumbnail stays visible. Ignore late responses
  // after a swipe and retain the preview if the full image is unavailable.
  function loadOriginal(img){
    const src=img.dataset.full;
    if(!src||img.getAttribute('src')===src)return;
    const original=new Image();
    original.src=src;
    original.decode().then(()=>{
      if(img.dataset.full===src)img.src=src;
    }).catch(()=>{});
  }
  function showImage(delta) {
    const list=isDiagram?diagrams:photos;
    current=(current+delta+list.length)%list.length;
    const target=list[current],thumb=$('img',target);
    display.width=Number(thumb.getAttribute('width'));
    display.alt=thumb.alt;
    display.dataset.full=thumb.dataset.full;
    display.src=thumb.src;
    loadOriginal(display);
    const name=isDiagram?$('.paper-title',papers[current]).textContent.trim():target.getAttribute('aria-label');
    caption.textContent=(current+1)+' / '+list.length+'　'+name;
    viewer.classList.remove('zoom-view');
    viewer.classList.toggle('diagram-view',isDiagram);
    $('.before',viewer).hidden=$('.after',viewer).hidden=isDiagram;
    if(!viewer.open){hideHalo();viewer.showModal()}
    else if(delta)slideIn($('figure',viewer),delta);
  }
  function openAt(idx,diagram) {current=idx;isDiagram=diagram;showImage(0)}
  photos.forEach((b,i)=>b.onclick=()=>openAt(i,false));
  diagrams.forEach((b,i)=>b.onclick=()=>openAt(i,true));
  $('.dismiss',viewer).onclick=()=>viewer.close();
  $('.before',viewer).onclick=()=>showImage(-1);
  $('.after',viewer).onclick=()=>showImage(1);
  viewer.onclick=e=>{
    if(e.target===display&&isDiagram){
      const r=display.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      if(viewer.classList.toggle('zoom-view')){
        const box=$('.viewer-body');
        box.scrollLeft=x*display.clientWidth-box.clientWidth/2;
        box.scrollTop=y*display.clientHeight-box.clientHeight/2;
      }
    } else if(e.target===viewer||e.target===$('.viewer-body'))viewer.close();
  };
  viewer.onkeydown=e=>{
    if(isDiagram)return;
    if(e.key==='ArrowLeft')showImage(-1);
    if(e.key==='ArrowRight')showImage(1);
  };
  function swipe(el,callback,enabled=()=>true) {
    let start;
    function reset(){
      start=null;
      el.style.removeProperty('translate');
    }
    el.addEventListener('touchstart',e=>{
      reset();
      if(enabled()&&e.touches.length===1)start=e.touches[0];
    },{passive:true});
    el.addEventListener('touchmove',e=>{
      if(!start||reduce.matches)return;
      if(e.touches.length!==1)return reset();
      const x=e.touches[0].clientX-start.clientX,y=e.touches[0].clientY-start.clientY;
      if(Math.abs(y)>Math.abs(x)&&Math.abs(y)>10)return reset();
      if(Math.abs(x)>6)el.style.translate=Math.max(-50,Math.min(50,x*.42))+'px 0';
    },{passive:true});
    el.addEventListener('touchend',e=>{
      if(!start)return;
      const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
      const offset=el.style.translate;
      reset();
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)callback(dx<0?1:-1);
      else if(offset)animate(el,[{translate:offset},{translate:'0px 0'}],180);
    },{passive:true});
    el.addEventListener('touchcancel',reset,{passive:true});
  }
  swipe(display,showImage,()=>!isDiagram);
  translate();
  const story=$('#story');
  if(!story)return;
  const chapters=all('.chapter',story),bars=all('progress',story),button=$('.playback',story);
  const step=4000,end=chapters.length*step;
  let elapsed=0,playing=false,last=0,frame=0,previousChapter=0;
  function draw(direction=1){
    const active=Math.min(Math.floor(elapsed/step),chapters.length-1);
    chapters.forEach((el,i)=>{
      if(el.hidden!==(i!==active))el.hidden=i!==active;
      bars[i].value=Math.min(1,Math.max(0,elapsed/step-i));
    });
    if(active!==previousChapter)slideIn(chapters[active],direction);
    previousChapter=active;
  }
  function tick(now){
    if(!playing||!story.open)return;
    elapsed=Math.min(end,elapsed+Math.max(0,now-last));last=now;draw();
    if(elapsed>=end)play(false);
    else frame=requestAnimationFrame(tick);
  }
  function play(on){
    cancelAnimationFrame(frame);
    playing=on;
    if(on&&elapsed>=end)elapsed=0;
    last=performance.now();
    button.setAttribute('aria-pressed',String(!on));
    button.setAttribute('aria-label',on?t('Pause','暂停'):t('Play','播放'));
    draw();
    if(on)frame=requestAnimationFrame(tick);
  }
  function skip(delta){
    const i=Math.min(chapters.length-1,Math.floor(elapsed/step));
    elapsed=((i+delta+chapters.length)%chapters.length)*step;
    last=performance.now();draw(delta);
  }
  $('#meet').onclick=()=>{
    elapsed=0;previousChapter=0;hideHalo();
    all('img',story).forEach(img=>{
      img.loading='eager';
      loadOriginal(img);
    });
    story.showModal();
    play(!reduce.matches);
  };
  $('.close-story').onclick=()=>story.close();
  story.onclose=()=>play(false);
  button.onclick=()=>play(!playing);
  $('.previous',story).onclick=()=>skip(-1);
  $('.next',story).onclick=()=>skip(1);
  story.onkeydown=e=>{
    if(e.key==='ArrowRight')skip(1);
    if(e.key==='ArrowLeft')skip(-1);
  };
  story.addEventListener('click',e=>{if(e.target===story)story.close()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&story.open)play(false)});
  swipe($('.chapters',story),skip);
})();
