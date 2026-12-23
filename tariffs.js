(()=>{
'use strict';

const widget=document.getElementById('packages')
const $=s=>widget.querySelector(s)
const plans=[
 ['Рисую сам',4990,7990,'Рисуете в своём темпе <b>без проверки работ</b>. Можно читать комментарии к&nbsp;работам других учеников.'],
 ['С поддержкой',5990,9990,'<b>60&nbsp;дней</b> куратор разбирает ваши работы и подсказывает, что можно улучшить.'],
 ['VIP',15990,19990,'<b>90&nbsp;дней</b> разборов с Натальей, 3&nbsp;самостоятельные работы, закрытый чат и&nbsp;час личной консультации.']
]
const program=[
 {
  id:'more', step:1, title:'Хочу на море', works:'11 пейзажей', length:'19 уроков', image:'assets/more-800.webp',
  goal:'Освоите основы акварели. Напишете волны, пену и отражения.',
  text:'Начнёте с простых заливок и научитесь управлять водой на бумаге. Вместе с Натальей напишете десять морских пейзажей, затем выберете свой сюжет и напишете одиннадцатый самостоятельно.',
  lessons:['Красный парус','Закатное небо','Путешествие парусника','Акварельный отпуск','Вид на остров','Грозовые тучи на берегу моря','Шторм в ограниченном колорите','Волна в динамике','Буря на море','Солнечный ветер','Самостоятельная работа']
 },
 {
  id:'bigmore', step:2, title:'Море в акварели', works:'6 больших работ', length:'3–5 часов на картину', image:'assets/bigmore-800.webp',
  goal:'Покажете, как свет и погода меняют цвет моря.',
  text:'Перейдёте на формат А3. Соберёте палитру из шести красок и научитесь передавать свет и цвет воды на рассвете, в солнечный день и в шторм. Напишете отражения лодки, парус в движении и пену на камнях.',
  lessons:['Скучая по морю','Навстречу солнцу','Снова в море','Золотой рассвет','Летний день','Зимний берег']
 },
 {
  id:'summersea', step:3, title:'4 сюжета летнего моря', works:'4 большие работы', length:'4–6 часов на картину', image:'assets/summersea-800.webp',
  goal:'Научитесь писать прозрачную воду в несколько слоёв.',
  text:'Начнёте с заливки по мокрой бумаге. Поработаете с лессировками — тонкими прозрачными слоями краски. С их помощью передадите глубину бухты, солнечные блики и тени на белом парусе.',
  lessons:['Яхта','Солнечный шторм','Бухта Баунти','Лето на Азове']
 },
 {
  id:'winter-sea', step:4, title:'Зимнее море', works:'6 больших работ', length:'25 часов', image:'assets/winter-sea-800.webp',
  goal:'Построите композицию своего пейзажа по этюдам.',
  text:'Перед каждой большой работой сделаете тональный этюд. Научитесь выбирать точку зрения, выделять главное и направлять взгляд зрителя от берега к волне. Постепенно отойдёте от фотографии и придумаете свою композицию.',
  lessons:['Тихая гавань','Зимняя волна','Февраль в Симеизе','Стражи','Зимний шторм','На границе стихий']
 },
 {
  id:'sea-monochrome', step:null, title:'Море в монохроме', works:'8 работ', length:'14 часов', image:'assets/sea-monochrome-v2-800.webp',
  goal:'Научитесь видеть тон и передавать объём одной краской.',
  text:'В технике гризайли вы передадите свет и объём оттенками одной краски. Спецкурс можно пройти после любой ступени. Новичкам Наталья советует сначала пройти первые две.',
  lessons:['Кулисы штиля','Северный ветер','Одинокая скала','Свет заката','Лунная дорожка','Анатомия волны','Маяк в тумане','Монументальный шторм века']
 }
]
const currency=v=>String(v).replace(/(\d)(?=(\d{3})+$)/g,'$1\u00a0')+'\u00a0₽'
const tick='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l4 4 8-9"/></svg>'
const icon=add=>'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+(add?'M2 9h14M9 2v14':'M3 3l12 12M3 15L15 3')+'"/></svg>'
$('.plans').innerHTML=plans.map(([title,price,old,desc])=>'<button type="button" class="plan"><span class="planname">'+title+'<span class="radio">'+tick+'</span></span><span class="cost"><b>'+currency(price)+'</b><s>'+currency(old)+'</s></span><span class="explain">'+desc+'</span></button>').join('')

// The first course always uses the selected plan. Only available further courses can be toggled.
const first=program[0]
const owned=new Set((new URLSearchParams(location.search).get('owned')||'').split(','))
const extras=program.slice(1).filter(c=>!owned.has(c.id))
const returning=extras.length!==program.length-1
const extra=2000, regularExtra=7990
const chosen=new Set()
let active=0, current=null
const stage=c=>c.step?c.step+'-я ступень':'Спецкурс'
const arrow='<svg aria-hidden="true" width="19" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h15m-6-6 6 6-6 6"/></svg>'
const star='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C11 9 9 11 0 12c9 1 11 3 12 12 1-9 3-11 12-12C15 11 13 9 12 0Z"/></svg>'
const actionText=c=>chosen.has(c)?icon(false)+'Убрать из заказа':icon(true)+'Добавить за '+currency(extra)
function cardMarkup(course){
 const title=course.title
 const fixed=course===first
 const available=extras.includes(course)
 const special=!course.step
 const action=available?'<button class="change" type="button" aria-controls="cart"></button>':
  '<div class="included">'+tick+(fixed?'Уже в заказе':'Уже куплен')+'</div>'
 return '<article class="course'+(fixed?' start-course':'')+(special?' special':'')+(available?' optional':'')+'" data-course="'+course.id+'">'+
  '<div class="step-label">'+(special?star:'')+stage(course)+'</div>'+
  '<button class="open-art" type="button" aria-label="Смотреть работы и программу курса «'+title+'»" aria-haspopup="dialog"><img src="'+course.image+'" width="800" height="800" alt="Коллаж работ курса «'+title+'»"></button>'+
  '<div class="caption"><strong>'+title+'</strong><small>'+course.works+'</small><p class="intro">'+course.goal+'</p>'+
  '<button type="button" class="more-info" aria-haspopup="dialog" aria-label="Подробнее о курсе «'+title+'»">Подробнее '+arrow+'</button>'+
  action+'</div></article>'
}
$('.course-grid').innerHTML=program.map(cardMarkup).join('')
const planBtns=[...widget.querySelectorAll('.plan')]
const cards=[...widget.querySelectorAll('.course')]
const dialog=$('#course-info')
function toggle(c){
 if(!extras.includes(c))return
 if(chosen.has(c))chosen.delete(c)
 else chosen.add(c)
 draw()
}
function showCourse(c){
 current=c
 const available=extras.includes(c)
 $('#detail-stage').textContent=stage(c)
 $('#detail-title').textContent=c.title
 $('#detail-picture').src=c.image
 $('#detail-picture').alt='Примеры работ · '+c.title
 $('#detail-data').textContent=c.works+' · '+c.length
 $('#detail-copy').textContent=c.text
 $('#detail-works').innerHTML=c.lessons.map(label=>'<div>'+label+'</div>').join('')
 $('.det-terms').textContent=c===first?'В заказе · Тариф «'+plans[active][0]+'» · '+currency(plans[active][1]):
  available?'Тариф «Рисую сам» · Без проверки работ':'Вы уже купили этот курс'
 $('#detail-select').innerHTML=available?actionText(c):'Вернуться к программе'
 $('#detail-select').classList.toggle('remove',available&&chosen.has(c))
 dialog.showModal()
 dialog.scrollTop=0
}
cards.forEach((card,i)=>{
 const course=program[i]
 card.querySelector('.open-art').onclick=card.querySelector('.more-info').onclick=()=>showCourse(course)
 const action=card.querySelector('.change')
 if(action)action.onclick=()=>toggle(course)
})
$('#detail-select').onclick=()=>{
 if(extras.includes(current))toggle(current)
 dialog.close()
}
$('#detail-close').onclick=()=>dialog.close()
for(const popup of [dialog,$('#result')]){
 popup.addEventListener('click',e=>{
  const b=popup.getBoundingClientRect()
  if(e.target===popup&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))popup.close()
 })
}
function draw(){
 const [name,price,regular]=plans[active]
 const total=price+extra*chosen.size
 const complete=extras.length===chosen.size
 const bundle=price+extras.length*extra
 const previous=regular+extras.length*regularExtra
 planBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
 cards.forEach((card,i)=>{
  const change=card.querySelector('.change')
  if(!change)return
  const course=program[i], selected=chosen.has(course)
  card.classList.toggle('picked',selected)
  change.setAttribute('aria-pressed',String(selected))
  change.innerHTML=actionText(course)
  change.setAttribute('aria-label',(selected?'Убрать из заказа «':'Добавить в заказ «')+course.title+'»'+(selected?'':' за '+currency(extra)))
 })
 $('.offer').hidden=!extras.length
 $('.offer').classList.toggle('complete',complete)
 $('#offer-title').textContent=complete?'Вся программа выбрана':returning?'Дополните программу':'4 ступени + спецкурс'
 $('#offer-terms').textContent=returning?'Цена с учётом первой ступени. Уже купленные курсы не оплачиваются повторно.':'Ступени 2–4 и спецкурс — на тарифе «Рисую сам».'
 $('#full-old').textContent=currency(previous)
 $('#full-price').textContent=currency(bundle)
 $('#full-saving').textContent=(returning?'Экономия ':'Максимальная скидка ')+currency(previous-bundle)
 $('#all').textContent=complete?'Оставить первую ступень':returning?'Добавить всё, чего не хватает':'Выбрать всю программу'
 $('#all').setAttribute('aria-pressed',String(complete))
 const n=1+chosen.size
 $('#count').textContent='Ваш заказ · '+(complete&&!returning?'вся программа':n+(n===1?' курс':n===5?' курсов':' курса'))
 const items=[['«Хочу на море» · '+name,price],...extras.filter(c=>chosen.has(c)).map(c=>['«'+c.title+'»',extra])]
 $('#rows').innerHTML=items.map(([t,v])=>'<div class="bill-line"><span>'+t+'</span><span class="dots"></span><span class="money">'+currency(v)+'</span></div>').join('')
 $('#amount').textContent=currency(total)
 $('#order-detail').innerHTML=items.map(([t,v])=>'<div class="preview-line"><span>'+t+'</span><b>'+currency(v)+'</b></div>').join('')
 document.querySelectorAll('.mini-total').forEach(e=>e.textContent=currency(total))
}
planBtns.forEach((b,i)=>b.onclick=()=>{active=i;draw()})
$('#all').onclick=()=>{
 if(chosen.size===extras.length)chosen.clear()
 else extras.forEach(c=>chosen.add(c))
 draw()
}
$('#return').onclick=()=>$('#result').close()
$('#pay').onclick=()=>{
 $('#preview').textContent=$('#count').textContent+' на сумму '+$('#amount').textContent+'.'
 $('#result').showModal()
}
draw()
})();
