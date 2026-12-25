const start=new Date('2026-12-26T18:00:00+05:00').getTime();
const timer=document.getElementById('timer');
const plural=new Intl.PluralRules('ru');
const words={
  d:{one:'день',few:'дня',many:'дней',other:'дней'},
  h:{one:'час',few:'часа',many:'часов',other:'часов'},
  m:{one:'минута',few:'минуты',many:'минут',other:'минут'},
  s:{one:'секунда',few:'секунды',many:'секунд',other:'секунд'}
};
function tick(){
  const t=Math.floor((start-Date.now())/1000);
  if(t<=0){timer.style.display='none';document.getElementById('cap').textContent=t>-21600?'Праздник уже начался!':'Спасибо всем, кто был с нами!';return}
  const v={d:Math.floor(t/86400),h:Math.floor(t/3600)%24,m:Math.floor(t/60)%60,s:t%60};
  for(const k in v){
    const el=document.getElementById(k);
    el.textContent=v[k];
    el.nextElementSibling.textContent=words[k][plural.select(v[k])];
  }
}
tick();setInterval(tick,1000);
