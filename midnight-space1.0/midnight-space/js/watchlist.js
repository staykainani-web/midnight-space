const KEY='ms-watch';
const states=['Planned','Watching','Finished'];
let items;
try{items=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){items=[]}
let filter='All';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}};
const $=id=>document.getElementById(id);
function chips(){
  $('filters').innerHTML='';
  ['All',...states].forEach(s=>{
    const b=document.createElement('button');b.textContent=s;b.className=s===filter?'on':'';
    b.onclick=()=>{filter=s;chips();draw()};$('filters').append(b);
  });
}
function draw(){
  const ul=$('items');ul.innerHTML='';
  const list=items.filter(i=>filter==='All'||i.s===filter);
  if(!list.length){ul.innerHTML='<li class="muted">Nothing here yet. Add a title above.</li>';return}
  list.forEach(i=>{
    const li=document.createElement('li');
    li.innerHTML='<span><strong></strong><br><small></small></span><span><button title="Move to next status"></button> <button class="x" aria-label="Remove title">✕</button></span>';
    li.querySelector('strong').textContent=i.t;
    li.querySelector('small').textContent=i.k;
    const [st,rm]=li.querySelectorAll('button');
    st.textContent=i.s;
    st.onclick=()=>{i.s=states[(states.indexOf(i.s)+1)%3];save();draw()};
    rm.onclick=()=>{items.splice(items.indexOf(i),1);save();draw()};
    ul.append(li);
  });
}
$('add').onsubmit=e=>{
  e.preventDefault();
  items.unshift({t:$('title').value.trim(),k:$('kind').value,s:'Planned'});
  save();e.target.reset();draw();
};
chips();draw();
