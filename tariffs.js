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
 ['Море в акварели','6 больших работ','assets/bigmore-16.jpg'],
 ['4 сюжета летнего моря','4 большие работы','assets/summersea-4_4.jpg'],
 ['Зимнее море','6 больших работ','assets/winter-sea-27.jpg'],
 ['Море в монохроме','8 работ','assets/sea-monochrome-18.webp']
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
$('.course-grid').innerHTML=courses.map(([title,count,url])=>'<button type="button" class="course"><img loading="lazy" decoding="async" alt="" src="'+url+'"><span class="chosen">'+tick+'</span><span class="caption"><strong>'+title+'</strong><small>'+count+'</small><span class="change"></span></span></button>').join('')
const planBtns=[...widget.querySelectorAll('.plan')],cards=[...widget.querySelectorAll('.course')]
function draw(){
 const [name,price]=plans[active],n=selected.size+1
 planBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
 cards.forEach((b,i)=>{
  const checked=selected.has(i)
  b.setAttribute('aria-pressed',String(checked))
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
cards.forEach((b,i)=>b.onclick=()=>{if(selected.has(i))selected.delete(i);else selected.add(i);draw()})
$('#all').onclick=()=>{selected=selected.size===courses.length?new Set():new Set(courses.keys());draw()}
$('#return').onclick=()=>$('#result').close()
$('#result').onclick=e=>{if(e.target===$('#result')&&(e.target.getBoundingClientRect().left>e.clientX||e.target.getBoundingClientRect().right<e.clientX||e.target.getBoundingClientRect().top>e.clientY||e.target.getBoundingClientRect().bottom<e.clientY)) $('#result').close()}
$('#pay').onclick=()=>{$('#preview').textContent=$('#count').textContent+' на сумму '+$('#amount').textContent+'.';$('#result').showModal()}
draw()

})();
