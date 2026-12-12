/* An original dotted infinity mark and two blue whales built from monospaced
   glyphs. The motion stays in the page margins. */
(() => {
  const sky=document.querySelector('#water'),badge=document.querySelector('.ribbon');
  const g=sky.getContext('2d'),logo=badge.getContext('2d');
  if(!g||!logo)return;
  const portrait=document.querySelector('.portrait-image'),main=document.querySelector('main');
  let margin,phone;
  const less=matchMedia('(prefers-reduced-motion:reduce)');
  let seconds=0,previous=0,loop=0,width,height,ratio,drifters=[],rings=[],sea=[],paused=false;
  const sin=Math.sin,cos=Math.cos,tau=Math.PI*2;
  let seed=117231;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const bound=(n,a,b)=>Math.max(a,Math.min(n,b));
  const dark=()=>document.documentElement.dataset.theme==='dark';
  function knot(t) {
    logo.setTransform(3,0,0,3,66,66);logo.clearRect(-22,-22,44,44);
    logo.fillStyle=dark()?'#f2f7fc':'#131c28';
    logo.rotate(-.16);
    for(let i=0;i<61;i++){
      const a=i*tau/61+t*.07;
      const x=17*sin(a),y=8.2*sin(2*a);
      const nx=-16.4*cos(2*a),ny=17*cos(a),s=Math.hypot(nx,ny);
      for(let j=-2;j<=2;j++){
        const band=j*1.61*cos(1.5*a-t*.42);
        logo.globalAlpha=.66+.3*cos(a+t*.43);
        logo.beginPath();logo.arc(x+band*nx/s,y+band*ny/s,.69,0,tau);logo.fill();
      }
    }
  }
  // Draw a curved back, flukes, belly, and fins on a small sampling grid.
  function makeWhale(length,side) {
    const mask=document.createElement('canvas');
    mask.width=540;mask.height=265;
    const m=mask.getContext('2d',{willReadFrequently:true});
    function fill(d,col){
      m.fillStyle='rgb('+col+',0,0)';m.fill(new Path2D(d));
    }
    fill('M358 112Q348 183 402 209Q404 153 386 119Z',105);
    fill('M72 85C148 123 188 88 238 84L245 64Q264 61 278 77C346 59 477 49 526 100C554 140 505 172 438 183C328 208 196 130 155 129Q89 122 72 90Z',187);
    fill('M78 96Q17 90 5 20Q50 21 81 63Q126 11 174 32Q156 71 95 92L88 102Z',178);
    fill('M209 129Q373 200 534 119Q523 183 390 188Q306 183 209 129Z',61);
    fill('M326 127C295 128 285 181 207 220C257 232 344 178 346 146Q345 129 326 127Z',132);
    fill('M421 131Q486 143 534 113Q504 147 421 136Z',218);
    const pix=m.getImageData(0,0,540,265).data;
    const dots=[];
    const spacing=Math.min(length/19,length>220?8.25:6.8), step=spacing*540/length;
    for(let y=0;y<265;y+=step*.94)for(let x=0;x<540;x+=step*.62){
      const a=(Math.floor(y)*540+Math.floor(x))*4;
      if(pix[a+3]<128)continue;
      const val=pix[a],eye=Math.hypot(x-394,y-117)<9;
      const ink=eye?'●':val>205?'#':val>170?'8WM#B&%':val>90?'yok+xs':'·:-_=';
      dots.push([x/540-.5,(y-121)/540,ink[Math.floor(rand()*ink.length)],eye?1:(.35+.54*rand())*(val>170?1:.83)]);
    }
    return {dots,side,length,spacing};
  }
  function prepare(){
    width=innerWidth;height=innerHeight;ratio=Math.min(devicePixelRatio||1,2);
    sky.width=Math.ceil(width*ratio);sky.height=Math.ceil(height*ratio);
    g.setTransform(ratio,0,0,ratio,0,0);
    g.textAlign='center';g.textBaseline='middle';
    seed=117231;
    phone=width<=740;
    // On narrow screens the two whales live beside the avatar, above the bio.
    margin=phone?(width-portrait.offsetWidth)/2:main.getBoundingClientRect().left;
    const L=phone?Math.min(margin*.83,portrait.offsetHeight*.65):
      Math.min(margin*.88,bound((width-800)*.412,152,338));
    sea=margin<30?[]:[makeWhale(L,1),makeWhale(L*.82,-1)];
    drifters=Array.from({length:Math.min(115,Math.ceil(width*height/12000))},()=>[rand()*width,rand()*height,5+rand()*11]);
    draw();
  }
  function swim(fish,box){
    const {length:L,dots,side,spacing}=fish;
    const phase=seconds*.16+(side>0?0:Math.PI);
    const x0=margin*(.51-.07*sin(phase));
    const midX=side>0?x0:width-x0;
    const midY=phone?box.top+box.height*(.50+.16*cos(phase)):height*(.51+.225*cos(phase));
    const tilt=-.27+.55*sin(phase);
    g.font='bold '+spacing+'px Menlo,monospace';
    function point(u,v,glyph,intensity){
      const offset=L*u,up=L*v;
      const x=midX+side*(offset*cos(tilt)-up*sin(tilt)),y=midY+offset*sin(tilt)+up*cos(tilt);
      const distance=Math.abs(x-width/2)-(width/2-margin);
      if(distance<2|| (phone&&(y<box.top+2||y>box.bottom-2)))return;
      const fade=phone||margin<126?1:bound((distance+12)/72,.05,1);
      g.globalAlpha=bound(intensity*fade*(dark()?.61:.48),0,1);
      g.fillText(glyph,x,y);
    }
    for(const [u,v,letter,a] of dots){
      const bend=(.5-u)**2;
      point(u+.018*bend*sin(seconds*1.7+u*5),v+.075*bend*sin(seconds*2+u*5+side),letter,a);
    }
    for(let i=0;i<7;i++){
      const age=(seconds*.18+i/7)%1;
      point(.28+.028*sin(age*13+i)-.11*age,-.13-.33*age,i%3?'°':'o',sin(age*Math.PI)*.7);
    }
  }
  function draw(){
    knot(seconds);
    g.clearRect(0,0,width,height);
    g.fillStyle=dark()?'#90ceff':'#236d9b';
    g.font='12px Menlo,monospace';
    for(const [x,y,speed] of drifters) {
      const edge=Math.abs(x-width/2)>406;
      g.globalAlpha=edge?.2:.042;
      g.fillText(speed>13?'°':'·',x+sin(speed+seconds*.34)*7,(y-speed*seconds%height+height)%height);
    }
    const box=phone?portrait.getBoundingClientRect():null;
    if(!phone||(box.top<height&&box.bottom>0))sea.forEach(fish=>swim(fish,box));
    rings=rings.filter(q=>seconds-q.time<1);
    for(const q of rings){
      const age=seconds-q.time;
      g.globalAlpha=.55*(1-age);
      for(let i=0;i<25;i++){
        const a=i*tau/25,r=70*Math.sqrt(age);
        g.fillText('·',q.x+cos(a)*r,q.y+sin(a)*r*.73);
      }
    }
  }
  function tick(now){
    loop=0;
    if(less.matches||paused||document.hidden)return;
    if(now-previous>48){
      seconds+=Math.min(.1,(now-previous)/1000);previous=now;draw();
    }
    loop=requestAnimationFrame(tick);
  }
  function sync(){
    paused=!!document.querySelector('dialog[open]');
    draw();
    if(!loop)loop=requestAnimationFrame(tick);
  }
  addEventListener('pointerdown',e=>{if(!less.matches&&!paused&&!e.target.closest('button,a'))rings.push({x:e.clientX,y:e.clientY,time:seconds})},{passive:true});
  addEventListener('resize',prepare);
  addEventListener('scroll',()=>{if(phone&&less.matches&&!paused)draw()},{passive:true});
  document.fonts.ready.then(draw);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('zl-theme',sync);
  less.addEventListener('change',sync);
  const watch=new MutationObserver(sync);
  document.querySelectorAll('dialog').forEach(el=>watch.observe(el,{attributes:true,attributeFilter:['open']}));
  prepare();sync();
})();
