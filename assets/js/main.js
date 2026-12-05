
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* header + progreso */
const hd=$('header'),bar=$('#bar');let tick=false;
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle('sc',y>20);bar.style.transform=`scaleX(${h?y/h:0})`;
 $$('[data-px]').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)return;const c=(r.top+r.height/2-innerHeight/2);el.style.transform=`translate3d(0,${(-c*parseFloat(el.dataset.px)).toFixed(1)}px,0)`});
 const sw=$('.steps-wrap');if(sw){const r=sw.getBoundingClientRect(),pp=Math.min(1,Math.max(0,(innerHeight*.92-r.top)/(r.height+innerHeight*.1)));sw.style.setProperty('--p',pp.toFixed(3));$$('.step',sw).forEach((x,i)=>x.classList.toggle('on',pp>=(i+.35)/5))}
 tick=false}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
/* menú */
const nav=$('nav');$('.burger').onclick=()=>nav.classList.toggle('open');$$('nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{if(el.dataset.d)el.style.setProperty('--dl',el.dataset.d+'s');io.observe(el)});
/* títulos por palabra */
$$('[data-words]').forEach(h=>{let i=0;h.innerHTML=h.innerHTML.split(/(<[^>]+>)/).map(t=>t.startsWith('<')?t:t.split(/(\s+)/).map(w=>/\S/.test(w)?`<span class="w"><span style="--i:${i++}">${w}</span></span>`:w).join('')).join('')});

(function(){const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(!calm&&document.querySelector('.hero')){let done=0;try{done=sessionStorage.getItem('iopIntro')}catch(e){}
if(!done){const lg=document.querySelector('.brand svg,.brand img');if(lg){const o=document.createElement('div');o.className='intro';o.setAttribute('aria-hidden','true');const w=document.createElement('div');w.className='il';w.appendChild(lg.cloneNode(true));o.appendChild(w);o.appendChild(document.createElement('i'));document.body.appendChild(o);document.documentElement.style.overflow='hidden';
setTimeout(()=>{o.classList.add('out');document.documentElement.style.overflow=''},1350);setTimeout(()=>o.remove(),2400);try{sessionStorage.setItem('iopIntro','1')}catch(e){}}}}
if(fine&&!calm){const c=document.createElement('i');c.className='cur';document.body.appendChild(c);let x=0,y=0,cx=0,cy=0;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.classList.add('on');const t=e.target.closest&&e.target.closest('a,button,.btn,summary,.stab,[data-full],.hcard,.pcard,.case');c.classList.toggle('big',!!t);c.classList.toggle('dk',!!(e.target.closest&&e.target.closest('.hero,.scond,.cot,.cchips,.proc,#servicios,.ticker,footer')))},{passive:true});document.addEventListener('mouseleave',()=>c.classList.remove('on'));(function f(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;c.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';requestAnimationFrame(f)})();
$$('.pcard,.cn,.case').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transition='transform .12s ease-out';el.style.transform='perspective(900px) rotateX('+(-py*6).toFixed(2)+'deg) rotateY('+(px*8).toFixed(2)+'deg) translateY(-6px)'});el.addEventListener('pointerleave',()=>{el.style.transition='transform .6s cubic-bezier(.2,1,.3,1)';el.style.transform=''})})}})();

(function(){const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pb=document.createElement('i');pb.className='spb';document.body.appendChild(pb);const up=()=>{const h=document.documentElement;pb.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,h.scrollHeight-innerHeight))+')'};addEventListener('scroll',up,{passive:true});up();
$$('.below h2,.phero h1,.nhero h1,.shero h1').forEach(h=>{if(h.children.length)return;const t=h.textContent;let i=0;h.setAttribute('aria-label',t);h.innerHTML=t.split(/(\s+)/).map(w=>/\S/.test(w)?'<span class="sx" aria-hidden="true"><i style="--i:'+(i++)+'">'+w+'</i></span>':w).join('');if(!h.closest('.rv')){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){h.classList.add('in');io.disconnect()}},{threshold:.3});io.observe(h)}});
if(fine&&!calm){$$('.btn,.hnav,.wa').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px '+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px'});b.addEventListener('pointerleave',()=>{const c=b.style.translate||'0 0';b.style.translate='';if(b.animate)b.animate([{translate:c},{translate:'0 0'}],{duration:420,easing:'cubic-bezier(.2,1.5,.4,1)'})})});
const hero=document.querySelector('.hero');if(hero){const g=document.createElement('i');g.className='hmx';hero.insertBefore(g,hero.firstChild);const st=hero.querySelector('.hstage');hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;g.style.setProperty('--mx',(x*100).toFixed(1)+'%');g.style.setProperty('--my',(y*100).toFixed(1)+'%');if(st)st.style.translate=((.5-x)*18).toFixed(1)+'px '+((.5-y)*12).toFixed(1)+'px'});hero.addEventListener('pointerleave',()=>{if(st)st.style.translate=''})}}})();
/* tilt 3D */
if(!reduce&&matchMedia('(hover:hover)').matches)$$('.tilt').forEach(s=>{s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 s.style.transform=`perspective(900px) rotateY(${((x-.5)*14).toFixed(2)}deg) rotateX(${((.5-y)*10).toFixed(2)}deg)`;s.style.setProperty('--gx',x*100+'%');s.style.setProperty('--gy',y*100+'%')});
 s.addEventListener('pointerleave',()=>{s.style.transform=''})});
/* parallax por puntero en la portada */
const sh=$('.show');if(sh&&!reduce&&matchMedia('(hover:hover)').matches){sh.addEventListener('pointermove',e=>{const r=sh.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;sh.style.setProperty('--px',x.toFixed(3));sh.style.setProperty('--py',y.toFixed(3))});sh.addEventListener('pointerleave',()=>{sh.style.setProperty('--px',0);sh.style.setProperty('--py',0)})}

/* hero: exhibidor protagonista que va rotando */
(function(){const st=$('.hstage');if(!st)return;const sl=$$('.hsl',st),dots=$$('.hdots button',st),hl=$('#hl');let cur=0,timer;
 function go(n){if(n===cur)return;const p=sl[cur],q=sl[n];q.classList.add('nt');q.classList.remove('out');void q.offsetWidth;q.classList.remove('nt');
  p.classList.remove('on');p.classList.add('out');q.classList.add('on');setTimeout(()=>{if(!p.classList.contains('on')){p.classList.add('nt');p.classList.remove('out');void p.offsetWidth;p.classList.remove('nt')}},950);
  dots[cur].classList.remove('on');dots[n].classList.add('on');cur=n;hl.style.opacity=0;setTimeout(()=>{hl.textContent=q.dataset.l;hl.style.opacity=1},380)}
 function next(){go((cur+1)%sl.length)}function start(){if(!reduce)timer=setInterval(next,3600)}function stop(){clearInterval(timer)}
 dots.forEach((d,i)=>d.onclick=()=>{stop();go(i);start()});const pv=$('.hnav.prev',st),nx=$('.hnav.next',st);if(pv){pv.onclick=()=>{stop();go((cur-1+sl.length)%sl.length);start()};nx.onclick=()=>{stop();go((cur+1)%sl.length);start()}}
 st.addEventListener('pointerenter',stop);st.addEventListener('pointerleave',start);start();
 if(!reduce&&matchMedia('(hover:hover)').matches){st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;st.style.setProperty('--px',x.toFixed(3));st.style.setProperty('--py',y.toFixed(3))})}
})();
/* rieles tipo coverflow */
$$('.chap[data-rail]').forEach(ch=>{const rail=$('.rail',ch),sl=$$('.slide',rail),pg=$('.prog i',ch);let raf=0;
 function upd(){const c=rail.scrollLeft+rail.clientWidth/2;sl.forEach(s=>{const m=s.offsetLeft+s.offsetWidth/2,d=Math.min(1,Math.abs(c-m)/(rail.clientWidth*.55));s.style.setProperty('--d',d.toFixed(3))});
  const mx=rail.scrollWidth-rail.clientWidth;pg.style.transform=`scaleX(${mx?rail.scrollLeft/mx:0})`;raf=0}
 rail.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});upd();
 const step=()=>sl[0].offsetWidth+10;$('.prev',ch).onclick=()=>rail.scrollBy({left:-step(),behavior:'smooth'});$('.next',ch).onclick=()=>rail.scrollBy({left:step(),behavior:'smooth'});
 /* arrastrar con mouse */
 let down=false,sx=0,sl0=0,moved=false;rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl0=rail.scrollLeft;rail.style.scrollSnapType='none'});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4)moved=true;rail.scrollLeft=sl0-dx});
 addEventListener('pointerup',()=>{if(!down)return;down=false;rail.style.scrollSnapType='';const c=rail.scrollLeft+rail.clientWidth/2;let b=sl[0];sl.forEach(s=>{if(Math.abs(s.offsetLeft+s.offsetWidth/2-c)<Math.abs(b.offsetLeft+b.offsetWidth/2-c))b=s});rail.scrollTo({left:b.offsetLeft+b.offsetWidth/2-rail.clientWidth/2,behavior:'smooth'})});
 rail.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
 rail.scrollLeft=0;upd()});
/* lightbox */
(function(){$$('.hang').forEach(h=>{const st=$$('.strip',h);st.forEach((x,i)=>x.style.setProperty('--dd',(i*.11).toFixed(2)+'s'));
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){h.classList.add('go');io.disconnect()}},{threshold:.25});io.observe(h);
 if(!reduce&&matchMedia('(hover:hover)').matches){h.addEventListener('pointermove',e=>{st.forEach(x=>{const r=x.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),f=Math.max(0,1-Math.abs(dx)/320);if(x.matches(':hover')){x.style.setProperty('--w',(Math.max(-1,Math.min(1,dx/(r.width/2)))*-7).toFixed(1)+'deg')}else x.style.setProperty('--w',(-Math.sign(dx)*f*9).toFixed(1)+'deg')})});h.addEventListener('pointerleave',()=>st.forEach(x=>x.style.setProperty('--w','0deg')))}})})();
(function(){$$('.marquee .track').forEach(tr=>{tr.style.animation='none';tr.style.willChange='transform';let x=0,last=performance.now(),half=0,paused=false;
 const measure=()=>{half=tr.scrollWidth/2};
 const imgs=$$('img',tr);Promise.all(imgs.map(i=>i.decode?i.decode().catch(()=>{}):Promise.resolve())).then(measure);measure();addEventListener('resize',measure);addEventListener('load',measure);
 const box=tr.parentElement;if(matchMedia('(hover:hover)').matches){box.addEventListener('pointerenter',()=>paused=true);box.addEventListener('pointerleave',()=>paused=false)}
 function step(t){const dt=Math.min(60,t-last);last=t;if(!paused&&half>0){x-=dt*0.07;if(x<=-half)x+=half;tr.style.transform='translate3d('+x.toFixed(2)+'px,0,0)'}requestAnimationFrame(step)}
 requestAnimationFrame(step)})})();
$$('.s-body').forEach(b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')}));
(function(){const t=$('#wa-tip');if(!t)return;let off=false;try{off=sessionStorage.getItem('iopTip')==='1'}catch(e){}
 if(off){t.remove();return}
 setTimeout(()=>t.classList.add('shown'),1800);
 $('.wa-tip-x',t).addEventListener('click',()=>{t.classList.remove('shown');setTimeout(()=>t.remove(),550);try{sessionStorage.setItem('iopTip','1')}catch(e){}})})();
const lb=$('#lb');$$('[data-full]').forEach(f=>f.addEventListener('click',e=>{if(e.target.closest('a'))return;const c=$('.lbc',lb);c.classList.toggle('tall',f.classList.contains('strip'));$('img',c).src=f.dataset.full;lb.classList.add('on')}));lb.onclick=e=>{if(!e.target.closest('.lbc')||e.target.closest('.lbc')&&0)lb.classList.remove('on')};lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
/* animación de marca (toque en celular) */
$$('.ia').forEach(s=>s.addEventListener('touchstart',()=>s.classList.toggle('abierto'),{passive:true}));
/* formulario */
const _f=$('#f');if(_f)_f.onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);const body=`Nombre: ${d.get('n')}\nEmpresa: ${d.get('e')}\nTeléfono: ${d.get('t')}\n\n${d.get('m')}`;location.href=`mailto:info@iopexhibidores.com.ar?subject=${encodeURIComponent('Consulta web - '+d.get('n'))}&body=${encodeURIComponent(body)}`};
