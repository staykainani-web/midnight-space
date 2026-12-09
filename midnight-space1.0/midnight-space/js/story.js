const scenes={
start:{t:'11:48 p.m. You missed the last train. On the next bench, a stranger with a thermos looks up and says, "Tea? It is a long wait until morning."',c:[
 {t:'Say yes and sit down',to:'tea',l:1},{t:'Smile politely and walk out into the rain',to:'rain',l:0}]},
tea:{t:'Their name is Haru. Between sips, Haru names the constellations through the station skylight. "There is a meteor shower tonight. The old observatory roof is open until two."',c:[
 {t:'"Show me."',to:'roof',l:1},{t:'Say goodnight and wait for the train',to:'bye',l:0}]},
rain:{t:'Footsteps splash behind you. Haru, out of breath, holds out an umbrella: "You forgot this." You did not bring one.',c:[
 {t:'Laugh and share it',to:'roof',l:2},{t:'Thank Haru and keep walking',to:'bye',l:0}]},
roof:{t:'The city is quiet below. A streak of light crosses the sky, then another. "Make a wish," Haru whispers.',c:[
 {t:'Wish out loud',to:'dawn',l:2},{t:'Wish in silence and squeeze Haru\'s hand',to:'dawn',l:2},{t:'Ask what Haru wished for',to:'dawn',l:1}]},
dawn:{t:'The sky turns pale blue. The first train hums in the distance. Haru turns to you. "Will I see you again?"',c:[
 {t:'Give Haru your number',to:'end',l:1},{t:'"Same bench, tomorrow at midnight."',to:'end',l:2}]},
bye:{t:'The train arrives and you ride home alone. Through the window you see Haru lift a hand. You wonder about that tea for weeks.',end:'Ending: The one that got away'}
};
let at,love;
const $=id=>document.getElementById(id);
function go(id){
  if(id==='end')return finish();
  at=scenes[id];$('text').textContent=at.t;$('choices').innerHTML='';
  $('hearts').textContent='Hearts: '+'♥'.repeat(love)+'♡'.repeat(Math.max(0,6-love));
  if(at.end)return restart(at.end);
  at.c.forEach(ch=>{
    const b=document.createElement('button');b.textContent=ch.t;
    b.onclick=()=>{love+=ch.l;go(ch.to)};$('choices').append(b);
  });
}
function finish(){
  const e=love>=6?['Ending: Golden hour','You and Haru meet every midnight, then every morning. The bench becomes yours.']:
    love>=4?['Ending: Slow burn','Haru texts the next day. It starts slowly, and it is real.']:
    ['Ending: Maybe someday','You trade numbers and never quite call. Still, you look up at the stars more now.'];
  $('text').textContent=e[1];$('hearts').textContent='Hearts: '+love;restart(e[0]);
}
function restart(label){
  $('choices').innerHTML='<p class="muted"></p>';
  $('choices').firstChild.textContent=label;
  const b=document.createElement('button');b.className='primary';b.textContent='Play again';
  b.onclick=()=>{love=0;go('start')};$('choices').append(b);
}
love=0;go('start');
