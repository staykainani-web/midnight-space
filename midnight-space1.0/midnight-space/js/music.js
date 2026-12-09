const KEY='ms-music';
const moods=['chill','sad','hyped','focus'];
const defaults=[
{t:'Weightless',a:'Marconi Union',m:'chill'},{t:'Sunset Lover',a:'Petit Biscuit',m:'chill'},
{t:'Liability',a:'Lorde',m:'sad'},{t:'Skinny Love',a:'Bon Iver',m:'sad'},
{t:'Blinding Lights',a:'The Weeknd',m:'hyped'},{t:'Unravel',a:'TK from Ling Tosite Sigure',m:'hyped'},
{t:'Experience',a:'Ludovico Einaudi',m:'focus'},{t:'Nuvole Bianche',a:'Ludovico Einaudi',m:'focus'}];
let tracks;
try{tracks=JSON.parse(localStorage.getItem(KEY))||defaults}catch(e){tracks=defaults}
let mood='all';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(tracks))}catch(e){}};
const $=id=>document.getElementById(id);
function chips(){
  $('moods').innerHTML='';
  ['all',...moods].forEach(m=>{
    const b=document.createElement('button');b.textContent=m;b.className=m===mood?'on':'';
    b.onclick=()=>{mood=m;chips();draw()};$('moods').append(b);
  });
}
function draw(){
  const ul=$('tracks');ul.innerHTML='';
  const list=tracks.filter(t=>mood==='all'||t.m===mood);
  if(!list.length){ul.innerHTML='<li class="muted">No songs for this mood yet. Add one below.</li>';return}
  list.forEach(t=>{
    const li=document.createElement('li');
    const q=encodeURIComponent(t.t+' '+t.a);
    li.innerHTML=`<span><a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener"></a><br><small></small></span><button class="x" aria-label="Remove song">✕</button>`;
    li.querySelector('a').textContent=t.t;
    li.querySelector('small').textContent=t.a+' · '+t.m;
    li.querySelector('button').onclick=()=>{tracks.splice(tracks.indexOf(t),1);save();draw()};
    ul.append(li);
  });
}
moods.forEach(m=>$('mood').add(new Option(m)));
$('add').onsubmit=e=>{
  e.preventDefault();
  tracks.push({t:$('title').value.trim(),a:$('artist').value.trim(),m:$('mood').value});
  save();e.target.reset();draw();
};
chips();draw();
