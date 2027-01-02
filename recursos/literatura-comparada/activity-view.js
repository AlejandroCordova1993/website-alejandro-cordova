import {rutaDeNota} from './temas.js?v=lc-f16a8bea1759';
import {encounters,dayLabel} from './encounters.js?v=lc-f16a8bea1759';
import {classHref} from './class-flow.js?v=lc-f16a8bea1759';
import {activityAdvance,activityHref} from './activities.js?v=lc-f16a8bea1759';
import {focusedComparison,focusedArgument} from './activity-workspace.js?v=lc-f16a8bea1759';
import {fichaTitles} from './class-flow.js?v=lc-f16a8bea1759';
import {essayStageLink} from './teaching.js?v=lc-f16a8bea1759';
import {activityProducts} from './seminar.js?v=lc-f16a8bea1759';
import {paperActivityGuide,paperActivityAdvance} from './paper-activities.js?v=lc-f16a8bea1759';
import {aiPolicyForKey,aiRuleBoxHtml} from './course-aids.js?v=lc-f16a8bea1759';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function essayLinksForActivity(key){
 if(key==='3-metodos')return essayStageLink(12);
 if(key==='3-microclase')return [12,15].map(essayStageLink).join(' · ');
 return '';
}

export function activityReviewHtml(activity){
 return activity?.reviewCriteria?.length?`<h3>${activity.key==='1-canon'?'Revisar la propuesta del equipo':'Revisar el contenido de la ficha'}</h3><ul>${activity.reviewCriteria.map(text=>`<li>${esc(text)}</li>`).join('')}</ul>`:'';
}

export function renderDigitalActivityPage(a,ctx){
 const {modules,header,field,state,translation,relationsWorkshop,film,button,saveLabel,taskReview}=ctx;
 const key=a.key,m=modules.find(m=>m.id===a.module),n=state.notes[key]||{};
 const route=Object.values(m.routes).find(r=>r.noteKey===key);
 let workspace='';
 if(a.kind==='comparison'){
  const sourceGuide=key==='2-oralitura'?'<p>Empieza con Guamán Poma. Incorpora Chikangana después. Kowii apoya la discusión; la ficha compara los dos objetos acordados.</p>':'';
  const draft=key==='4-medios'?field(key,'argument',a.label,a.hint,11,{finalFicha:false}):focusedArgument(key,route,{hint:a.hint},ctx);
  workspace=draft+`<details class="activity-support preparation-notes"><summary>Preparar la comparación · pregunta, pasajes y fuentes</summary>${sourceGuide}${focusedComparison(key,route,{week:key==='2-oralitura'?5:key==='3-hermeneutica'?9:0},ctx)}</details>`;
 }
 if(a.kind==='task'){
  workspace=field(key,'argument',a.label,a.hint,12,{finalFicha:!!fichaTitles[key]})+`<details class="activity-support preparation-notes"><summary>Notas para preparar el trabajo</summary><p>Reúne aquí tus registros y esquemas. Este espacio conserva lo escrito durante todas las sesiones de la actividad.</p>${field(key,'preparation','Mis notas de preparación','Añade tus avances sin borrar los registros que quieras conservar. No hay historial automático de versiones.',8,{finalFicha:false})}</details><details class="activity-support"><summary>Registrar la revisión</summary>${field(key,'revisionReason','Cambios y decisiones de revisión','Indica qué precisas o mantienes y qué evidencia apoya esa decisión.',3)}</details>${fichaTitles[key]?taskReview(key):''}`;
 }
 if(a.kind==='translation')workspace=translation({preparing:false,compact:true,unified:true});
 if(key==='2-cartografia')workspace+=`<details class="activity-map"${state.relationDraft?' open':''}><summary>Mapa de vínculos · añadir o revisar</summary><p>Acuerden quién conserva la versión común del grupo.</p>${relationsWorkshop()}<p class="caption">El respaldo JSON traslada el cuaderno completo: reemplaza el de destino y no fusiona cuadernos. La web no sincroniza el trabajo entre integrantes.</p></details>${field(key,'student','Integrantes del grupo','Estos nombres aparecerán en el PDF grupal.',2)}`;
 if(key==='4-medios')workspace=`<details class="activity-support"><summary>Consultar el cortometraje</summary>${film()}</details>`+workspace;
 const delivery=fichaTitles[key]||activityProducts[key]?`<section class="activity-delivery"><h2>Guardar una copia de estas notas</h2>${activityReviewHtml(a)}<p>${key==='2-cartografia'?'Puedes conservar una copia en PDF del mapa, el comentario y las fuentes que hayas registrado aquí.':'Puedes conservar una copia en PDF de este texto. Adjuntar la preparación es opcional.'} Esta copia es opcional y no añade otra entrega.</p>${button('prepare-ficha','Preparar copia en PDF','button',`data-ficha="${key}"`)}</section>`:'';
 return `<article class="class-page class-page--focused activity-page digital-notes" data-activity="${key}">${header('Trabajo anterior',esc(a.title),'Ya no se pide como tarea. Aquí se conserva lo que escribiste.')}<p><a class="text-link" href="${rutaDeNota(key)}">Ver el tema</a> · <a class="text-link" href="#cuaderno">Mi cuaderno</a></p><section id="activity-work" class="activity-work"><h2>Mis notas digitales</h2><p class="save-line" data-save-status>${saveLabel()}</p>${workspace}</section>${delivery}</article>`;
}

export function renderActivityPage(a,ctx){
 const {header,translation,film}=ctx,guide=paperActivityGuide(a.key);
 const sessions=a.encounters.map(([week,session])=>encounters.find(e=>e.week===week&&e.day===(session===1?'lunes':'miercoles')));
 const weeks=[...new Set(sessions.map(e=>e.week))],closing=sessions.at(-1);
 const timing=`Un mismo trabajo durante ${weeks.length===1?'la semana '+weeks[0]:'las semanas '+weeks.join(' y ')}.`;
 if(a.key==='1-canon'){
  const comparison=guide.comparison;
  return `<article class="class-page class-page--focused activity-page paper-activity" data-activity="${esc(a.key)}">${header('Trabajo grupal',esc(a.title),esc(guide.purpose))}${aiRuleBoxHtml(aiPolicyForKey(a.key))}<p class="activity-timing">Empieza en la semana 3 y se presenta en la semana 4, sesión 2. El producto es de formato libre, físico o digital. Los apuntes de clase pueden hacerse a mano.</p><section class="activity-materials"><h2>Con qué trabajar</h2><ul>${guide.materials.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><details class="activity-support activity-readings"><summary>Consultar lecturas y teoría</summary><ul>${sessions.map(e=>`<li><a class="text-link" href="${classHref(e)}">Semana ${e.week} · ${dayLabel(e.day)} · ${esc(e.title)}</a></li>`).join('')}</ul></details></section><section class="activity-instructions" aria-labelledby="activity-prompt"><h2 id="activity-prompt">Cómo hacerlo</h2><ol class="paper-steps">${guide.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><p>La selección personal reúne las preferencias de sus integrantes, con sus nombres y posibles desacuerdos. La propuesta institucional permite discutir criterios de canon; una lista del ejercicio no demuestra consagración histórica.</p></section><section id="activity-comparison" class="activity-delivery" aria-labelledby="activity-comparison-title"><h2 id="activity-comparison-title">${esc(comparison.title)}</h2><p>${esc(comparison.intro)}</p><ul>${comparison.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section><section class="activity-delivery"><h2>Qué debe quedar al terminar</h2><p>${esc(guide.product)}</p><details class="activity-support"><summary>Comprobar el trabajo antes de presentar</summary>${activityReviewHtml(a)}</details></section><details class="activity-support activity-progress"><summary>Avances de este mismo trabajo</summary><p>Conserven sus apuntes y borradores. Los avances preparan una sola presentación grupal.</p><ol>${sessions.map(e=>`<li><strong>Semana ${e.week} · ${dayLabel(e.day)}.</strong> ${esc(paperActivityAdvance(e))}</li>`).join('')}</ol></details><p class="caption">Las notas digitales anteriores siguen disponibles en <a href="#notas/1-canon">Mis notas digitales de esta actividad</a> y en <a href="#cuaderno">Mi trabajo</a>. El <a href="#proyecto">ensayo final</a> conserva su espacio digital propio.</p></article>`;
 }
 const companion=a.key==='4-temas'?`<p>Después de este contraste, continúa con <a class="text-link" href="${activityHref('4-medios')}">Memoria y medios</a>.</p>`:a.key==='4-medios'?`<p><a class="text-link" href="${activityHref('4-temas')}">Volver a Sófocles y Watanabe</a>.</p>`:'';
 const essayLinks=essayLinksForActivity(a.key);
 const media=a.kind==='translation'?translation({readOnly:true}):a.key==='4-medios'?film():'';
 const revisedAfterClass=['2-oralitura','3-recepcion','3-traduccion','4-intertexto'].includes(a.key);
 const delivery=!revisedAfterClass&&(fichaTitles[a.key]||activityProducts[a.key])?`<p>La versión final se prepara al cierre: semana ${closing.week}, ${dayLabel(closing.day)}. Entrega el trabajo escrito según indique el docente.</p>`:'';
 return `<article class="class-page class-page--focused activity-page paper-activity" data-activity="${esc(a.key)}">${header('Trabajo en clase',esc(a.title),esc(guide.purpose))}${aiRuleBoxHtml(aiPolicyForKey(a.key))}<p class="activity-timing">${esc(timing)} Trabaja a mano en tu cuaderno o en hojas que puedas conservar juntas.</p><section class="activity-materials"><h2>Con qué trabajar</h2><ul>${guide.materials.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><details class="activity-support activity-readings"><summary>Consultar lecturas y teoría</summary><ul>${sessions.map(e=>`<li><a class="text-link" href="${classHref(e)}">Semana ${e.week} · ${dayLabel(e.day)} · ${esc(e.title)}</a></li>`).join('')}</ul></details></section>${media}<section class="activity-instructions" aria-labelledby="activity-prompt"><h2 id="activity-prompt">Cómo hacerlo</h2><ol class="paper-steps">${guide.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></section><section class="activity-delivery"><h2>Qué debe quedar al terminar</h2><p>${esc(guide.product)}</p>${delivery}${essayLinks?`<p>${essayLinks}</p>`:''}${a.key==='3-microclase'?'<p><a class="text-link" href="#inicio" data-goto-field="microclass-rubric">Consultar los criterios de evaluación de la microclase</a></p>':''}${a.reviewCriteria?.length?`<details class="activity-support" open><summary>${a.key==='1-canon'?'Comprobar la propuesta antes de entregar':['3-hermeneutica','3-metodos','4-temas','4-medios'].includes(a.key)?'Comprobar tu trabajo · sin nota':'Comprobar el trabajo antes de entregar'}</summary>${activityReviewHtml(a)}</details>`:''}</section><details class="activity-support activity-progress"><summary>Avances de este mismo trabajo</summary><p>Continúa en las mismas notas de papel. Los avances preparan el producto; no son entregas separadas.</p><ol>${sessions.map(e=>`<li><strong>Semana ${e.week} · ${dayLabel(e.day)}.</strong> ${esc(paperActivityAdvance(e))}</li>`).join('')}</ol></details>${companion}<p class="caption">Las notas digitales anteriores siguen disponibles en <a href="#cuaderno">Respaldar y notas anteriores</a>.${essayLinks?'':' El <a href="#proyecto">ensayo final</a> se redacta en la aplicación.'}</p></article>`;
}
