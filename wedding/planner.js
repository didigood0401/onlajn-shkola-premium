const steps=[
  [-240,'Начало сборов','Стилист и пара'],
  [-120,'Первый взгляд и фотографии','Фотограф'],
  [-45,'Встреча гостей','Координатор'],
  [-15,'Пауза перед выходом','Пара и организатор'],
  [0,'Церемония','Ведущий'],
  [75,'Начало ужина','Банкетный менеджер']
];
let hour=16;
const rain=document.getElementById('rain');
function schedule(){
  const items=steps.map(row=>row.slice());
  if(rain.checked){
    items.unshift([-270,'Подтвердить крытую площадку','Координатор']);
    items[2][1]='Фотографии в крытой зоне';
    items[3][1]='Встреча гостей у крытого входа';
  }
  return items.map(([offset,title,owner])=>{
    const mins=hour*60+offset;
    const time=String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');
    return {time,title,owner};
  });
}
function render(){
  document.getElementById('list').innerHTML=schedule().map(({time,title,owner})=>'<li><time>'+time+'</time><div>'+title+'<small>'+owner+'</small></div></li>').join('');
  document.getElementById('status').textContent='';
}
document.getElementById('times').addEventListener('click',e=>{
  if(e.target.tagName!=='BUTTON')return;
  hour=Number.parseInt(e.target.textContent,10);
  for(const btn of e.currentTarget.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn===e.target));
  render();
});
rain.addEventListener('change',render);
document.getElementById('save').addEventListener('click',()=>{
  const text='До клятв · Мой свадебный тайминг\r\n\r\n'+schedule().map(row=>row.time+'  '+row.title+' — '+row.owner).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='Свадебный тайминг.txt';document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);document.getElementById('status').textContent='Файл с вашим расписанием подготовлен.';
});
render();
