(()=>{
'use strict';

const widget=document.getElementById('packages')
const $=s=>widget.querySelector(s)
const plans=[
 ['Рисую сам',4990,7990,'Рисуете в своём темпе <b>без проверки работ</b>. Можно читать комментарии к&nbsp;работам других учеников.'],
 ['С поддержкой',5990,9990,'<b>60&nbsp;дней</b> куратор разбирает ваши работы и подсказывает, что можно улучшить.'],
 ['VIP',15990,19990,'<b>90&nbsp;дней</b> разборов с Натальей, 3&nbsp;самостоятельные работы, закрытый чат и&nbsp;час личной консультации.']
]
const catalog=[
 ['Море в акварели','6 больших работ','assets/bigmore-800.webp'],
 ['4 сюжета летнего моря','4 большие работы','assets/summersea-800.webp'],
 ['Зимнее море','6 больших работ','assets/winter-sea-800.webp'],
 ['Море в монохроме','8 работ','assets/sea-monochrome-v2-800.webp']
]
// Simulated ownership uses only known add-on IDs. The main course is always included.
const ids=['bigmore','summersea','winter-sea','sea-monochrome']
const owned=new Set((new URLSearchParams(location.search).get('owned')||'').split(','))
const courses=catalog.filter((_,i)=>!owned.has(ids[i]))
const count=courses.length+1
const bundle=count===5?'все 5 курсов':count===2?'оба курса':'все '+count+' курса'
$('.addons').hidden=courses.length===0
$('.course-grid').dataset.size=String(courses.length)
const currency=v=>String(v).replace(/(\d)(?=(\d{3})+$)/g,'$1\u00a0')+'\u00a0₽'
const tick='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l4 4 8-9"/></svg>'
const icon=add=>'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+(add?'M2 9h14M9 2v14':'M3 3l12 12M3 15L15 3')+'"/></svg>'
let active=0, selected=new Set()
const extra=2000
$('.plans').innerHTML=plans.map(([title,price,old,desc])=>'<button type="button" class="plan"><span class="planname">'+title+'<span class="radio">'+tick+'</span></span><span class="cost"><b>'+currency(price)+'</b><s>'+currency(old)+'</s></span><span class="explain">'+desc+'</span></button>').join('')
const extraInfo = {
 'bigmore':{
  line:'Шесть красок для моря в штиль, на рассвете и в шторм.',
  duration:'3–5 часов на картину',
  text:'Соберёте палитру из шести красок и научитесь менять цвет воды в зависимости от освещения. Напишете отражения лодки, парус в движении и пену на камнях.',
  lessons:['Скучая по морю','Навстречу солнцу','Снова в море','Золотой рассвет','Летний день','Зимний берег']
 },
 'summersea':{
  line:'Белый парус, прозрачная бухта и волны на солнце.',
  duration:'4–6 часов на картину',
  text:'Начнёте с заливки по мокрой бумаге. Затем прозрачными слоями краски передадите глубину бухты, солнечные блики и тени на белом парусе.',
  lessons:['Яхта','Солнечный шторм','Бухта Баунти','Лето на Азове']
 },
 'winter-sea':{
  line:'Как построить композицию и передать силу зимней волны.',
  duration:'25 часов',
  text:'Перед каждой большой работой сделаете эскиз. Научитесь выбирать точку зрения, выделять главное в пейзаже и направлять взгляд зрителя от берега к волне.',
  lessons:['Тихая гавань','Зимняя волна','Февраль в Симеизе','Стражи','Зимний шторм','На границе стихий']
 },
 'sea-monochrome':{
  line:'Лунная дорожка, закат и маяк в тумане в оттенках одного цвета.',
  duration:'14 часов',
  text:'Научитесь передавать глубину и свет без широкой палитры. Попробуете гризайль, поработаете с контрастами и увидите, как один цветовой акцент меняет картину.',
  lessons:['Кулисы штиля','Северный ветер','Одинокая скала','Свет заката','Лунная дорожка','Анатомия волны','Маяк в тумане','Монументальный шторм века']
 }
}
const meta=courses.map(c=>extraInfo[ids[catalog.indexOf(c)]])
const arrow='<svg aria-hidden="true" width="21" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h15m-6-6 6 6-6 6"/></svg>'
$('.course-grid').innerHTML=courses.map(([title,number,url],i)=>
 '<article class="course"><button class="open-art" type="button" aria-label="Смотреть работы и программу курса «'+title+'»" aria-haspopup="dialog"><img src="'+url+'" alt="Коллаж работ курса «'+title+'»"></button>'+
 '<div class="caption"><strong>'+title+'</strong><small>'+number+'</small><p class="intro">'+meta[i].line+'</p>'+
 '<button type="button" class="more-info" aria-haspopup="dialog" aria-label="Подробнее о курсе «'+title+'»">Подробнее '+arrow+'</button>'+
 '<button type="button" class="change"></button></div></article>'
).join('')
const planBtns=[...widget.querySelectorAll('.plan')],cards=[...widget.querySelectorAll('.course')]
const dialog=$('#course-info')
let current=-1
function toggleExtra(i){
 if(selected.has(i)) selected.delete(i)
 else selected.add(i)
 draw()
}
function showCourse(i){
 current=i
 const [title,works,url]=courses[i],info=meta[i]
 $('#detail-title').textContent=title
 $('#detail-picture').src=url
 $('#detail-picture').alt='Примеры работ · '+title
 $('#detail-data').textContent=works+' · '+info.duration
 $('#detail-copy').textContent=info.text
 $('#detail-works').innerHTML=info.lessons.map(label=>'<div>'+label+'</div>').join('')
 $('#detail-select').innerHTML=selected.has(i)?icon(false)+'Убрать из заказа':icon(true)+'Добавить за '+currency(extra)
 $('#detail-select').classList.toggle('remove',selected.has(i))
 dialog.showModal()
 dialog.scrollTop=0
}
cards.forEach((card,i)=>{
 card.querySelector('.open-art').onclick=card.querySelector('.more-info').onclick=()=>showCourse(i)
 card.querySelector('.change').onclick=()=>toggleExtra(i)
})
$('#detail-select').onclick=()=>{toggleExtra(current);dialog.close()}
$('#detail-close').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{
 const b=dialog.getBoundingClientRect()
 if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close()
})

function draw(){
 const [name,price]=plans[active],n=selected.size+1
 planBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
 cards.forEach((b,i)=>{
  const checked=selected.has(i)
  b.classList.toggle('picked',checked);b.querySelector('.change').setAttribute('aria-pressed',String(checked))
  b.querySelector('.change').innerHTML=checked?icon(false)+'Убрать из заказа':icon(true)+'Добавить за '+currency(extra)
 })
 $('#all').textContent=selected.size===courses.length?'Оставить только «Хочу на море»':'Взять '+bundle+' за '+currency(price+extra*courses.length)
 $('#count').textContent='Ваш заказ · '+n+(n===1?' курс':n===5?' курсов':' курса')
 const items=[['«Хочу на море» · '+name,price],...courses.filter((_,i)=>selected.has(i)).map(([title])=>['«'+title+'»',extra])]
 $('#rows').innerHTML=items.map(([t,v])=>'<div class="bill-line"><span>'+t+'</span><span class="dots"></span><span class="money">'+currency(v)+'</span></div>').join('')
 $('#amount').textContent=currency(price+extra*selected.size)
 $('#order-detail').innerHTML=items.map(([t,v])=>'<div class="preview-line"><span>'+t+'</span><b>'+currency(v)+'</b></div>').join('')
 document.querySelectorAll('.mini-total').forEach(e=>e.textContent=currency(price+extra*selected.size))
}
planBtns.forEach((b,i)=>b.onclick=()=>{active=i;draw()})

$('#all').onclick=()=>{selected=selected.size===courses.length?new Set():new Set(courses.keys());draw()}
$('#return').onclick=()=>$('#result').close()
$('#result').onclick=e=>{if(e.target===$('#result')&&(e.target.getBoundingClientRect().left>e.clientX||e.target.getBoundingClientRect().right<e.clientX||e.target.getBoundingClientRect().top>e.clientY||e.target.getBoundingClientRect().bottom<e.clientY)) $('#result').close()}
$('#pay').onclick=()=>{$('#preview').textContent=$('#count').textContent+' на сумму '+$('#amount').textContent+'.';$('#result').showModal()}
draw()

})();
