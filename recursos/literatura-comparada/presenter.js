// Proyección de un tema para la clase: una idea por pantalla.
import {temas,temaPorNumero,unidades} from './temas.js?v=lc-f16a8bea1759';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function diapositivas(t){
 const par=`<div class="class-pair">${t.par.map(x=>`<section><h3>${esc(x.t)}</h3><p>${esc(x.a)}</p><p>${esc(x.n)}</p></section>`).join('')}</div>`;
 return [{title:t.pregunta,text:'',detail:t.oficial},{title:'Dos lecturas frente a frente',html:par,detail:''},...t.ideas.map(([h,p])=>({title:h,text:p,detail:''})),{title:'Preguntas para leer',html:`<ul>${t.preguntas.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`,detail:''},{title:'Ahora trabajamos',text:t.actividad.hacer,detail:`${t.actividad.minutos} minutos`}];
}
export function createPresenter(dialog){
 let n=1,index=0;
 const lista=()=>diapositivas(temaPorNumero[n]);
 function render(focus=false){
  const list=lista();index=Math.max(0,Math.min(index,list.length-1));const s=list[index];
  dialog.querySelector('.class-slide').innerHTML=`<p class="class-position">Tema ${n}. ${esc(temaPorNumero[n].corto)} · ${index+1} / ${list.length}</p><h2 id="class-title" tabindex="-1">${esc(s.title)}</h2>${s.html||(s.text?`<p>${esc(s.text)}</p>`:'')}${s.detail?`<div class="class-detail">${esc(s.detail)}</div>`:''}`;
  dialog.querySelector('[data-present=prev]').disabled=index===0;dialog.querySelector('[data-present=next]').disabled=index===list.length-1;
  dialog.querySelector('#class-live').textContent=`Pantalla ${index+1} de ${list.length}`;
  if(focus)dialog.querySelector('#class-title').focus({preventScroll:true});dialog.querySelector('.class-slide').scrollTop=0;
 }
 function show(inicial=1){
  n=temaPorNumero[inicial]?inicial:1;index=0;
  dialog.innerHTML=`<div class="class-toolbar"><div class="class-picker"><label for="class-topic">Tema</label><select id="class-topic">${unidades.map(u=>`<optgroup label="Unidad ${u.id}. ${esc(u.titulo)}">${temas.filter(t=>t.unidad===u.id).map(t=>`<option value="${t.n}">${t.n}. ${esc(t.corto)}</option>`).join('')}</optgroup>`).join('')}</select></div><button type="button" class="button light" data-present="fullscreen" ${dialog.requestFullscreen?'':'hidden'}>Pantalla completa</button><button type="button" class="button light" data-present="close">Cerrar · Esc</button></div><div class="class-slide"></div><p id="class-live" class="sr-only" aria-live="polite"></p><div class="class-controls"><button type="button" class="button light" data-present="prev">Anterior</button><button type="button" class="button light" data-present="next">Siguiente</button></div>`;
  dialog.querySelector('#class-topic').value=String(n);render();dialog.showModal();dialog.querySelector('#class-title').focus();
 }
 dialog.addEventListener('change',e=>{if(e.target.id==='class-topic'){n=Number(e.target.value);index=0;render();}});
 document.addEventListener('fullscreenchange',()=>{const b=dialog.querySelector('[data-present=fullscreen]');if(b)b.textContent=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa';});
 dialog.addEventListener('click',async e=>{const a=e.target.closest('[data-present]')?.dataset.present;if(a==='close')dialog.close();if(a==='prev'||a==='next'){index+=a==='next'?1:-1;render(true);}if(a==='fullscreen'){try{if(document.fullscreenElement)await document.exitFullscreen();else await dialog.requestFullscreen();}catch{e.target.textContent='Pantalla completa no disponible';}}});
 // Los mandos de presentación envían AvPág y RePág; la barra espaciadora también avanza.
 dialog.addEventListener('keydown',e=>{if(e.target.matches('select'))return;const space=e.key===' '&&!e.target.matches('button,a');const next=['ArrowRight','PageDown'].includes(e.key)||(space&&!e.shiftKey),prev=['ArrowLeft','PageUp'].includes(e.key)||(space&&e.shiftKey);if(!next&&!prev&&!['Home','End'].includes(e.key))return;e.preventDefault();index=e.key==='Home'?0:e.key==='End'?lista().length-1:index+(next?1:-1);render(true);});
 dialog.addEventListener('close',()=>{if(document.fullscreenElement===dialog)document.exitFullscreen().catch(()=>{});});
 return {show};
}
