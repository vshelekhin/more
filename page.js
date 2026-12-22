(()=>{
'use strict';
const q=(sel,root=document)=>root.querySelector(sel);
const all=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const menu=q('.main-navigation__container'),toggle=q('.main-navigation__mobile-menu-btn');
function setMenu(open) {
 menu.classList.toggle('show',open);
 document.body.classList.toggle('menu-open',open);
 q('#veil').hidden=!open;
 toggle.setAttribute('aria-expanded',String(open));
 toggle.firstElementChild.textContent=open?'×':'☰';
}
setMenu(false);
toggle.onclick=()=>setMenu(!menu.classList.contains('show'));
q('#veil').onclick=()=>setMenu(false);
all('nav a,.mobile-order').forEach(el=>el.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const tariff=q('#packages'),cart=q('#cart'),jumps=all('.jump-to-order');
// Keep a direct link to the tariffs stable while the original long page loads.
const initialAnchor=location.hash;
let interrupted=false;
for(const evt of ['wheel','touchstart','pointerdown','keydown']){
 window.addEventListener(evt,()=>{interrupted=true},{once:true,passive:true});
}
function alignAnchor(){
 if(!interrupted&&initialAnchor===location.hash&&['#packages','#cart','#other-courses'].includes(initialAnchor)){
  q(initialAnchor).scrollIntoView({behavior:'instant',block:'start'});
 }
}
alignAnchor();
document.fonts.ready.then(()=>requestAnimationFrame(alignAnchor));
window.addEventListener('load',()=>requestAnimationFrame(alignAnchor),{once:true});
let mode;
function updateBar(){
 const inView=tariff.getBoundingClientRect().top<innerHeight*0.52 && cart.getBoundingClientRect().top>innerHeight-115;
 if(inView===mode)return;
 mode=inView;
 jumps.forEach(el=>{el.href=inView?'#cart':'#packages';el.classList.toggle('show-total',inView)});
}
window.addEventListener('scroll',updateBar,{passive:true});
window.addEventListener('resize',updateBar);
window.addEventListener('load',updateBar);
new ResizeObserver(updateBar).observe(document.querySelector('main'));
updateBar();
const legal=document.createElement('div');
legal.className='legal-demo';
legal.textContent='Демонстрационная страница. Заказы и оплата отключены.';
const switchView=document.createElement('a');
const demoOwned=new URLSearchParams(location.search).has('owned');
switchView.href=demoOwned?'./#packages':'./?owned=bigmore#packages';
switchView.textContent=demoOwned?'Пример для нового ученика':'Пример для владельца курса «Море в акварели»';
legal.append(document.createElement('br'),switchView);
q('footer').append(legal);
function action(el,fn){
 el.addEventListener('click',fn);
 if(!['BUTTON','A'].includes(el.tagName)||!el.hasAttribute('href')&&el.tagName==='A'){
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}});
 }
}
all('.questions-question').forEach(dt=>action(dt,()=>{
 const dd=document.getElementById(dt.getAttribute('aria-controls'));
 const expanded=dd.classList.toggle('show');
 dt.classList.toggle('collapsed',!expanded);
 dt.setAttribute('aria-expanded',String(expanded));
}));
const info=q('#info');
function showInfo(title,content){
 q('#info-title').textContent=title;
 q('#info-body').replaceChildren(content.cloneNode(true));
 info.showModal();info.scrollTop=0;
}
all('.drop-btn').forEach(btn=>{btn.setAttribute('aria-haspopup','dialog');btn.removeAttribute('aria-expanded');
 action(btn,e=>{e.preventDefault();showInfo(btn.textContent.trim(),q('.drop-pad',btn.parentElement))})});
action(q('.btn-gutov'),()=>showInfo('Мини-курсы Дмитрия Гутова',q('#gutovModal').content));
const carousel=q('#carouselExampleIndicators');
const slides=all('.carousel-item',carousel),dots=all('[data-slide-to]',carousel);
let slide=0;
function selectSlide(n){
 slide=(n+slides.length)%slides.length;
 slides.forEach((s,i)=>s.classList.toggle('active',i===slide));
 dots.forEach((s,i)=>{s.classList.toggle('active',i===slide);s.setAttribute('aria-current',i===slide?'true':'false')});
}
dots.forEach((d,i)=>action(d,()=>selectSlide(i)));
all('[data-slide]',carousel).forEach(btn=>action(btn,e=>{e.preventDefault();selectSlide(slide+(btn.dataset.slide==='next'?1:-1))}));
selectSlide(0);
const viewer=q('#gallery'),photo=q('#photo');
let images=[],position=0;
function view(n){
 position=(n+images.length)%images.length;
 const target=images[position],kind=target.dataset.fancybox;
 const title=({'sertificat':'Сертификаты','student-work':'Работы учеников','reviews':'Отзывы','example-expert':'Работы Натальи'})[kind]||'Изображения';
 photo.src=target.getAttribute('href');
 photo.alt=title+' · '+(position+1);
 q('#photo-title').textContent=title+' · '+(position+1)+' / '+images.length;
}
all('a[data-fancybox]').forEach(a=>a.onclick=e=>{
 e.preventDefault();images=all('a[data-fancybox]').filter(item=>item.dataset.fancybox===a.dataset.fancybox);
 view(images.indexOf(a));viewer.showModal();
});
q('.image-prev').onclick=()=>view(position-1);
q('.image-next').onclick=()=>view(position+1);
viewer.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight')view(position+1);if(e.key==='ArrowLeft')view(position-1);
});
for(const box of [viewer,info]){
 q('.popup-close',box).onclick=()=>box.close();
 box.addEventListener('click',e=>{
  const r=box.getBoundingClientRect();
  if(e.target===box&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))box.close();
 });
}
function swipe(el,move){
 let x,y;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{const d=x-e.changedTouches[0].clientX;
 if(Math.abs(d)>55 && Math.abs(y-e.changedTouches[0].clientY)<Math.abs(d)*0.7)move(Math.sign(d))},{passive:true});
}
swipe(carousel,n=>selectSlide(slide+n));swipe(photo,n=>view(position+n));
})();
