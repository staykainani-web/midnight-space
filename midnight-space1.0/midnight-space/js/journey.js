const KEY='ms-journey';
const defaults=['HTML and CSS basics','JavaScript basics','Git and GitHub','Build my first website','DOM and events','localStorage','Fetch and APIs','Deploy a site'].map(t=>({t,d:false}));
let steps;
try{steps=JSON.parse(localStorage.getItem(KEY))||defaults}catch(e){steps=defaults}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(steps))}catch(e){}};
const $=id=>document.getElementById(id);
function draw(){
  const ul=$('steps');ul.innerHTML='';
  steps.forEach((s,i)=>{
    const li=document.createElement('li');
    li.innerHTML='<label><input type="checkbox"> <span></span></label><button class="x" aria-label="Remove milestone">✕</button>';
    const cb=li.querySelector('input');cb.checked=s.d;
    li.querySelector('span').textContent=s.t;
    if(s.d)li.querySelector('span').style.textDecoration='line-through';
    cb.onchange=()=>{s.d=cb.checked;save();draw()};
    li.querySelector('button').onclick=()=>{steps.splice(i,1);save();draw()};
    ul.append(li);
  });
  const n=steps.filter(s=>s.d).length,p=steps.length?Math.round(n/steps.length*100):0;
  $('count').textContent=n+' of '+steps.length+' milestones done ('+p+'%)';
  $('fill').style.width=p+'%';
}
$('add').onsubmit=e=>{
  e.preventDefault();
  steps.push({t:$('title').value.trim(),d:false});
  save();e.target.reset();draw();
};
draw();
