const KEY='ms-journal';
let entries;
try{entries=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){entries=[]}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(entries))}catch(e){}};
const $=id=>document.getElementById(id);
function draw(){
  const box=$('entries');box.innerHTML='';
  if(!entries.length){box.innerHTML='<p class="muted">No entries yet. Write your first one above.</p>';return}
  entries.forEach(en=>{
    const d=document.createElement('div');d.className='panel';
    d.innerHTML='<small class="muted"></small><p class="entry"></p><button class="x">Delete</button>';
    d.querySelector('small').textContent=new Date(en.d).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})+' · feeling '+en.m;
    d.querySelector('p').textContent=en.t;
    d.querySelector('button').onclick=()=>{if(confirm('Delete this entry?')){entries.splice(entries.indexOf(en),1);save();draw()}};
    box.append(d);
  });
}
$('add').onsubmit=e=>{
  e.preventDefault();
  entries.unshift({d:Date.now(),m:$('mood').value,t:$('text').value.trim()});
  save();e.target.reset();draw();
};
draw();
