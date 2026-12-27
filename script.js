// ЗДЕСЬ МОЖНО МЕНЯТЬ ТЕКСТЫ. Меняйте только слова внутри кавычек.
const PHOTOS=[['photo.jpg','Мы вместе']]; // добавить: ,['more.jpg','Подпись']
const PEOPLE=[['0% 14%','Мария'],['34% 20%','Галина'],['88% 25%','Андрей'],['65% 52%','Соня'],['39% 98%','Ваня'],['','Сергей']]; // позиция лица, имя, описание
const HOLIDAYS=[[1,1,'Новый год']]; // [месяц, день, 'Название'], например [5,20,'День рождения ...']
const $=s=>document.querySelector(s),main=$('#main');
const cards=a=>'<div class="grid">'+a.map(([t,x])=>`<div class="card rv"><h3>${t}</h3><p>${x}</p></div>`).join('')+'</div>';
const gallery='<div class="grid gal"></div>';
const S=[
['family','Наша семья','<div class="grid">'+PEOPLE.map(([p,n,d])=>`<div class="card rv">${p?`<div class="face" style="background-position:${p}"></div>`:''}<h3>${n||'Имя'}</h3><p>${d||'Добавьте несколько слов об этом человеке.'}</p></div>`).join('')+'</div>'],
['history','Наша история','<div class="line">'+['Начало семьи','Важные события','Наши дни'].map(t=>`<div class="rv"><h3>${t}</h3><p>Место для вашей даты и рассказа.</p></div>`).join('')+'</div>'],
['values','Семейные ценности',cards([['Любовь','Мы дорожим друг другом и говорим об этом делами.'],['Доброта','Тёплое слово дома всегда к месту.'],['Взаимопомощь','Трудную задачу легче решать вместе.'],['Уважение','Мнение каждого важно и услышано.'],['Доверие','Дома можно быть собой.'],['Поддержка','Радуемся успехам и не оставляем в трудный час.']])],
['memories','Наши воспоминания',gallery+'<p>Выберите фото и впишите подпись. Оно сохранится только на этом устройстве.</p><input id="cap" placeholder="Подпись"> <label class="btn">Добавить фото<input id="file" type="file" accept="image/*" hidden></label>'],
['holidays','Семейные праздники',cards([['Дни рождения','Повод собраться и сказать добрые слова имениннику.'],['Новый год','Общий стол, подарки и загаданные желания.'],['Встречи','Разговоры, смех и время друг для друга.']])+'<p><button id="prev">‹</button> <b id="mon"></b> <button id="next">›</button></p><div class="cal"></div><p id="ev"></p>'],
['traditions','Наши традиции',cards([['За столом','Расскажите, что вы любите готовить вместе.'],['Выходные','Расскажите, как вы проводите свободное время.'],['Своя традиция','Та привычка, которая есть только у вас.']])],
['moments','Самые тёплые моменты','<div class="pic rv"><img src="photo.jpg" alt="Семейное селфи"></div><h3>Одно селфи, пять улыбок и много тепла</h3>'],
['power','Семья — наша сила','<p class="rv">Когда рядом свои, радость становится больше, а трудности меньше. Держаться вместе значит знать: тебя выслушают, поймут и помогут.</p>'],
['album','Семейный альбом',gallery+'<p>Нажмите на фото, чтобы открыть его крупно.</p>'],
['wishes','Пожелания семье','<h3 class="rv">Счастья в каждом дне, крепкого здоровья, достатка в доме и единства на долгие годы.</h3>']];
main.innerHTML=S.map(([id,t,b])=>`<section id="${id}"><h2 class="rv">${t}</h2>${b}</section>`).join('');
S.forEach(([id,t])=>$('#menu').insertAdjacentHTML('beforeend',`<a href="#${id}">${t}</a>`));
let mine=[];try{mine=JSON.parse(localStorage.getItem('photos'))||[]}catch(e){}
const draw=()=>document.querySelectorAll('.gal').forEach(g=>{g.innerHTML='';[...PHOTOS,...mine].forEach(([src,c])=>{const i=new Image();i.src=src;i.alt=c;i.className='ph';i.onclick=()=>{$('#box img').src=src;$('#box p').textContent=c;$('#box').showModal()};g.append(i)})});draw();
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image();i.onload=()=>{const k=Math.min(1,900/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);mine.push([c.toDataURL('image/jpeg',.8),$('#cap').value]);draw();try{localStorage.setItem('photos',JSON.stringify(mine))}catch(x){alert('Память браузера заполнена: фото не сохранится после закрытия.')}};i.src=URL.createObjectURL(f)};
let d=new Date();d.setDate(1);
function cal(){const y=d.getFullYear(),m=d.getMonth(),h=HOLIDAYS.filter(x=>x[0]==m+1);$('#mon').textContent=d.toLocaleDateString('ru',{month:'long',year:'numeric'});
$('.cal').innerHTML=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>`<small>${x}</small>`).join('')+'<span></span>'.repeat((d.getDay()+6)%7)+Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>h.some(x=>x[1]==i+1)?`<b>${i+1}</b>`:`<span>${i+1}</span>`).join('');
$('#ev').textContent=h.map(x=>x[1]+': '+x[2]).join(', ')||'В этом месяце праздники пока не добавлены.'}
$('#prev').onclick=()=>{d.setMonth(d.getMonth()-1);cal()};$('#next').onclick=()=>{d.setMonth(d.getMonth()+1);cal()};cal();
$('#mb').onclick=()=>$('#menu').classList.toggle('open');
$('#menu').onclick=e=>{if(e.target.tagName=='A')$('#menu').classList.remove('open')};
$('#q').oninput=e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('#menu a').forEach(a=>a.hidden=!$(a.hash).textContent.toLowerCase().includes(q))};
$('#box button').onclick=()=>$('#box').close();$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')));document.querySelectorAll('.rv').forEach(e=>io.observe(e));
