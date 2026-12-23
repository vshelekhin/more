(()=>{
'use strict';

const widget=document.getElementById('packages')
const $=s=>widget.querySelector(s)
const plans=[
 ['Рисую сам',4990,7990,'Рисуете в своём темпе. Можно читать комментарии к&nbsp;работам других учеников.'],
 ['С поддержкой',5990,9990,'Куратор разбирает ваши работы и подсказывает, что можно улучшить.'],
 ['VIP',15990,19990,'Разборы с Натальей, 3&nbsp;самостоятельные работы, закрытый чат и&nbsp;час личной консультации.']
]
const program=[
 {
  id:'more', step:1, title:'Хочу на море', works:'11 пейзажей', length:'19 уроков', image:'../assets/more-800.webp',
  marathon:{title:'Морской марафон с Натальей Нестеровой', works:5},
  bonus:{works:3, lessons:['Оттенки глубины','Пенные волны','Парусник']},
  text:'Начнёте с простых заливок и научитесь управлять водой на бумаге. Вместе с Натальей напишете десять морских пейзажей, затем выберете свой сюжет и напишете одиннадцатый самостоятельно.',
  lessons:['Красный парус','Закатное небо','Путешествие парусника','Акварельный отпуск','Вид на остров','Грозовые тучи на берегу моря','Шторм в ограниченном колорите','Волна в динамике','Буря на море','Солнечный ветер','Самостоятельная работа']
 },
 {
  id:'bigmore', step:2, title:'Море в акварели', works:'6 больших работ', length:'3–5 часов на картину', image:'../assets/bigmore-800.webp',
  marathon:{title:'Лунная дорожка', works:1},
  bonus:{works:1, lessons:[
   'Техника нанесения маски: создаём эффект стелющейся пены',
   'Кисти-ластики для сложных элементов моря',
   'Спецэффекты в морских пейзажах с помощью салфеток и губки',
   'Шторм в монохроме'
  ]},
  text:'Перейдёте на формат А3. Соберёте палитру из шести красок и научитесь передавать свет и цвет воды на рассвете, в солнечный день и в шторм. Напишете отражения лодки, парус в движении и пену на камнях.',
  lessons:['Скучая по морю','Навстречу солнцу','Снова в море','Золотой рассвет','Летний день','Зимний берег']
 },
 {
  id:'summersea', step:3, title:'4 сюжета летнего моря', works:'4 большие работы', length:'4–6 часов на картину', image:'../assets/summersea-800.webp',
  text:'Начнёте с заливки по мокрой бумаге. Поработаете с лессировками — тонкими прозрачными слоями краски. С их помощью передадите глубину бухты, солнечные блики и тени на белом парусе.',
  lessons:['Яхта','Солнечный шторм','Бухта Баунти','Лето на Азове']
 },
 {
  id:'winter-sea', step:4, title:'Зимнее море', works:'6 больших работ', length:'25 часов', image:'../assets/winter-sea-800.webp',
  marathon:{title:'Новый уровень морского пейзажа', works:4},
  bonus:{works:4, lessons:[
   'Горная река: выбор формата и быстрый этюд',
   'Соль, свет и рефлексы — как оживить камень в акварели',
   'Этюд без референса. Строение морской волны',
   'Яхта'
  ]},
  text:'Перед каждой большой работой сделаете тональный этюд. Научитесь выбирать точку зрения, выделять главное и направлять взгляд зрителя от берега к волне. Постепенно отойдёте от фотографии и придумаете свою композицию.',
  lessons:['Тихая гавань','Зимняя волна','Февраль в Симеизе','Стражи','Зимний шторм','На границе стихий']
 },
 {
  id:'sea-monochrome', step:null, title:'Море в монохроме', works:'8 работ', length:'14 часов', image:'../assets/sea-monochrome-v2-800.webp',
  marathon:{title:'Чёрно-белое море', works:4},
  bonus:{works:1, lessons:[
   'Краски с грануляцией и без: в чём разница?',
   'Выразительная форма начинается с карандаша',
   'Горизонт в морском пейзаже: разные техники'
  ]},
  text:'В технике гризайли вы передадите свет и объём оттенками одной краски. Спецкурс можно пройти после любой ступени. Новичкам Наталья советует сначала пройти первые две.',
  lessons:['Кулисы штиля','Северный ветер','Одинокая скала','Свет заката','Лунная дорожка','Анатомия волны','Маяк в тумане','Монументальный шторм века']
 }
]
const currency=v=>String(v).replace(/(\d)(?=(\d{3})+$)/g,'$1\u00a0')+'\u00a0₽'
// The main list contains one entry per painting. Several bonus lessons can be about a single work.
const workCount=c=>c.lessons.length+(c.marathon?.works??0)+(c.bonus?.works??0)
const totalWorks=courses=>courses.reduce((sum,c)=>sum+workCount(c),0)
const plural=new Intl.PluralRules('ru')
const workLabel=n=>n+'\u00a0'+({one:'работа',few:'работы',many:'работ'})[plural.select(n)]
const contentsLabel=c=>c.marathon||c.bonus?workLabel(workCount(c))+' в комплекте':c.works
const bonusLabel=b=>b.lessons.length+'\u00a0'+({one:'бонусный урок',few:'бонусных урока',many:'бонусных уроков'})[plural.select(b.lessons.length)]
function detailsMarkup(c){
 const marathon=c.marathon?'<h4>Запись марафона · '+workLabel(c.marathon.works)+'</h4><div>«'+c.marathon.title+'»</div>':''
 const bonus=c.bonus?'<h4>'+bonusLabel(c.bonus)+' · '+workLabel(c.bonus.works)+'</h4><ul>'+c.bonus.lessons.map(t=>'<li>'+t+'</li>').join('')+'</ul>':''
 return marathon+bonus
}
const tick='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l4 4 8-9"/></svg>'
const icon=add=>'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+(add?'M2 9h14M9 2v14':'M3 3l12 12M3 15L15 3')+'"/></svg>'
const shortPlans=['Без проверки работ','60 дней с куратором','90 дней с Натальей']
$('.plans').innerHTML=plans.map(([title,price,old,desc],i)=>
 '<button type="button" class="plan">'+
 '<span class="planname">'+title+'<span class="radio">'+tick+'</span></span>'+
 '<span class="brief">'+shortPlans[i]+'</span>'+
 '<span class="cost"><b>'+currency(price)+'</b><s>'+currency(old)+'</s></span>'+
 '<span class="explain">'+desc+'</span></button>').join('')
$('#compare').onclick=()=>{
 const expanded=$('.plans').classList.toggle('expanded')
 $('#compare').setAttribute('aria-expanded',String(expanded))
 $('#compare span').textContent=expanded?'Скрыть подробности':'Сравнить тарифы'
}

// Demo ownership is passed explicitly. No GetCourse access or customer lookup.
const first=program[0]
const owned=new Set((new URLSearchParams(location.search).get('owned')??document.body.dataset.demoOwned??'').split(','))
// Only courses in this order count towards the price ladder. Never count previous purchases.
const visible=program.filter(c=>!owned.has(c.id))
const firstOwned=owned.has(first.id)
const extras=visible.filter(c=>c!==first)
const returning=visible.length!==program.length

function priceAt(index){
 if(firstOwned){
  if(index===0)return 5990
  if(index===1)return 1000
 }
 return 2000
}

// Set retains the order of selection. Rebuilding the lines closes any gap after a removal.
function orderLines(selection){
 const [name,price]=plans[active]
 const lines=firstOwned?[]:[['«Хочу на море» · '+name,price]]
 const courses=firstOwned?Array.from(selection):extras.filter(c=>selection.has(c))
 courses.forEach((c,i)=>lines.push(['«'+c.title+'»',priceAt(i)]))
 return lines
}
const sumLines=lines=>lines.reduce((sum,line)=>sum+line[1],0)

function actionText(c){
 if(chosen.has(c))return icon(false)+'Убрать из заказа'
 const cost=currency(priceAt(chosen.size))
 if(!firstOwned)return icon(true)+'Добавить за '+cost
 return chosen.size===0?'Выбрать за '+cost:'Добавить · +'+cost
}

const chosen=new Set()
let active=0, current=null
const stage=c=>c.step?c.step+'-я ступень':'Спецкурс'
const star='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C11 9 9 11 0 12c9 1 11 3 12 12 1-9 3-11 12-12C15 11 13 9 12 0Z"/></svg>'
function cardMarkup(course){
 const title=course.title
 const fixed=course===first
 const available=extras.includes(course)
 const special=!course.step
 const action=available?'<button class="change" type="button" aria-controls="cart"></button>':
  '<div class="included">'+tick+'В заказе</div>'
 return '<article class="course'+(fixed?' start-course':'')+(special?' special':'')+(available?' optional':'')+'" data-course="'+course.id+'">'+
  '<div class="step-label">'+(special?star:'')+stage(course)+'</div>'+
  '<button class="open-art" type="button" aria-label="Смотреть работы и программу курса «'+title+'»" aria-haspopup="dialog"><img src="'+course.image+'" width="800" height="800" alt="Коллаж работ курса «'+title+'»"></button>'+
  '<div class="caption"><strong>'+title+'</strong>'+
  '<small>'+workLabel(workCount(course))+'</small>'+
  '<button type="button" class="more-info" aria-haspopup="dialog" aria-label="Подробнее о курсе «'+title+'»">Подробнее</button>'+
  action+'</div></article>'
}
const grid=$('.course-grid')
grid.dataset.size=String(visible.length)
grid.hidden=!visible.length
grid.innerHTML=visible.map(cardMarkup).join('')
if(firstOwned){
 $('.plans').setAttribute('aria-disabled','true')
 $('.pick-title').textContent='«Хочу на море» уже у вас'
 $('.overview').textContent='Стоимость первой ступени не входит в новый заказ.'
 $('#compare').hidden=true
}
const visibleWorks=workLabel(totalWorks(visible))
$('#offer-terms').textContent=!returning?'4 ступени и спецкурс · '+visibleWorks+' с учётом марафонов и бонусных уроков':
 !visible.length?'У вас уже есть вся программа.':
 visible.length===1?'Остался один курс до полной программы.':
 'В оставшихся '+visible.length+' курсах — '+visibleWorks+'.'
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
 $('#detail-data').textContent=contentsLabel(c)
 $('#detail-copy').textContent=c.text
 $('#detail-main').textContent=c.marathon||c.bonus?'Курс · '+c.works+' · '+c.length:'Сюжеты курса · '+c.length
 $('#detail-works').innerHTML=c.lessons.map(label=>'<div>'+label+'</div>').join('')
 $('#detail-extras').innerHTML=detailsMarkup(c)
 $('.det-terms').textContent=c===first?'В заказе · Тариф «'+plans[active][0]+'» · '+currency(plans[active][1]):
  available?'Тариф «Рисую сам» · Без проверки работ':'Вы уже купили этот курс'
 $('#detail-select').innerHTML=available?actionText(c):'Вернуться к программе'
 $('#detail-select').classList.toggle('remove',available&&chosen.has(c))
 dialog.showModal()
 dialog.scrollTop=0
}
cards.forEach((card,i)=>{
 const course=visible[i]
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
 const items=orderLines(chosen)
 const total=sumLines(items)
 const complete=extras.length===chosen.size
 planBtns.forEach((b,i)=>{b.disabled=firstOwned;b.setAttribute('aria-pressed',String(!firstOwned&&i===active))})
 cards.forEach((card,i)=>{
  const change=card.querySelector('.change')
  if(!change)return
  const course=visible[i], selected=chosen.has(course)
  card.classList.toggle('picked',selected)
  change.setAttribute('aria-pressed',String(selected))
  change.innerHTML=actionText(course)
  change.setAttribute('aria-label',(selected?'Убрать из заказа «':'Добавить в заказ «')+course.title+'»'+(selected?'':' за '+currency(priceAt(chosen.size))))
 })
 // The offer is the price of all visible courses. Selecting individual courses only changes the cart.
 const action=$('#all')
 const priceLabel=$('#program-price')
 const bundle=sumLines(orderLines(new Set(extras)))
 const count=visible.length
 const label=!returning?'Взять всю программу':
  count===1?'Выбрать курс':count===2?'Выбрать оба курса':'Выбрать все '+count+' курса'
 const reset=firstOwned?'Снять выбор':'Оставить только первую ступень'
 $('.offer').hidden=!extras.length
 $('.offer').classList.toggle('complete',complete)
 $('#all-label').textContent=complete?reset:label
 priceLabel.hidden=complete
 priceLabel.textContent=complete?'':'за\u00a0'+currency(bundle)
 action.setAttribute('aria-label',complete?reset:label+' за '+currency(bundle))
 $('#other-terms').hidden=firstOwned||active===0||!extras.length
 const n=items.length
 $('.basket').hidden=!visible.length
 $('#pay').disabled=!n
 const artwork=totalWorks(visible.filter(c=>c===first||chosen.has(c)))
 $('#count').textContent=n?'Ваш заказ · '+n+(n===1?' курс':n===5?' курсов':' курса')+' · '+workLabel(artwork):'Выберите курсы'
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
