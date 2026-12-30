import {studentPage,groupForSession,workshop,bibliography} from './group-lessons.js';
import {teachingGroups} from './teaching-groups.js';
import {microsoftAsyncGuide} from './activity-guide.js';
import {activityGuide} from './activity-guide.js';
import {classContent} from './class-content.js';
import {classForWork,classHref} from './classroom.js';
import {createClassReading,sectionEnd,sectionStart} from './class-reading.js';
import {course,evaluation,unitById,units} from './course.js';
import {getSession,sessions} from './encounters.js';
import {esc} from './export.js';
import {parseRoute} from './navigation.js';
import {referenceNotes} from './reference-sources.js';
import {agencyContextsHtml,agencyHtml,button,glossaryPage,library,noticeHtml,perspectiveMap,prose,resourceCard,unitPage} from './render.js';
import {resourceById} from './resources.js';
import {uiIcon} from './ui-icons.js';
import {isAuthorMode,visualGalleryHtml} from './visual-schemas.js';

const reading=createClassReading({button,resourceCard,prose,referenceNotes,noticeHtml,perspectiveMap});
const activityHref=session=>`${classHref(session)}/actividad`;

const sessionTags={
 's3-e2':['Entrega','is-delivery'],
 's5-e2':['Entrega','is-delivery'],
 's6-e2':['Entrega','is-delivery'],
 's8-e2':['Realizada','is-eval'],
 ...Object.fromEntries(teachingGroups.map(group=>{
  const [w,e]=group.session.split('/');
  return ['s'+w+'-e'+e,['Grupo '+group.id,'is-milestone']];
 }))
};

export function publicRoute(hash){
 if(hash==='#ensayo'||hash==='#grupos')return {page:hash.slice(1)};
 const group=/^#grupo\/([1-9])$/.exec(hash);
 if(group)return {page:'grupos',group:Number(group[1])};
 const activity=/^#semana\/([1-9]|1[0-6])\/([12])\/actividad$/.exec(hash);
 if(activity)return {...parseRoute(`#semana/${activity[1]}/${activity[2]}`),section:'actividad'};
 const route=parseRoute(hash);
 if(route.page==='proyecto')return {page:'ensayo',redirect:'#ensayo'};
 if(route.page==='cuaderno')return {page:'inicio',redirect:'#inicio'};
 if(route.page==='ficha'||(route.page==='unidad'&&['analizar','argumentar','revisar'].includes(route.step))){
  const session=classForWork(route);
  return {page:'semana',week:session.week,encounter:session.encounter,section:'actividad',redirect:activityHref(session)};
 }
 return route;
}

export function publicSidebar(route,origin=null){
 const current=route.page==='semana'?getSession(route.week,route.encounter):origin;
 const currentUnit=route.unit||current?.unit||1;
 const selected=['biblioteca','glosario','grupos','ensayo'].includes(route.page)?route.page:'inicio';
 const nav=[['inicio','Clases','classes'],['grupos','Clases grupales','projector'],['ensayo','Ensayo final','work'],['biblioteca','Biblioteca','library'],['glosario','Glosario','glossary']];
 return `<nav class="side-main-nav" aria-label="Navegación principal">${nav.map(([id,label,icon])=>`<a href="#${id}"${selected===id?' aria-current="page"':''}>${uiIcon(icon)}<span>${label}</span></a>`).join('')}</nav><nav class="side-units" aria-label="Unidades y clases">${units.map(u=>`<details class="side-unit" name="side-units" data-side-unit="${u.id}"${u.id===currentUnit?' open':''}><summary><span class="side-unit-number">${u.id}</span><span>${esc(u.title)}</span></summary><ol class="side-class-list">${sessions.filter(s=>s.unit===u.id).map(s=>{const tag=sessionTags[s.id];return `<li><a href="${classHref(s)}"${route.page==='semana'&&s.id===current?.id?' aria-current="page"':''}><span class="side-class-meta"><span>${s.unit<3?'Semana '+s.week+' · Clase '+s.encounter:'Lectura '+s.week+'.'+s.encounter}</span>${tag?`<em class="side-tag ${tag[1]}">${esc(tag[0])}</em>`:''}</span>${esc(s.title)}</a></li>`;}).join('')}</ol></details>`).join('')}</nav>`;
}

function howToUseCourse(){
 return `<section class="course-guide-strip" aria-labelledby="how-to-read-title"><h2 id="how-to-read-title">Cómo leer cada clase</h2><ol class="guide-steps" role="list"><li class="guide-step is-theory"><span class="guide-step-badge">${uiIcon('theory')}<span>1 · Teoría</span></span><p>Empieza por la <strong>Lectura para antes de clase</strong> (trabajo autónomo) y sigue los esquemas de <strong>En clase</strong>. Las palabras con subrayado punteado abren el glosario.</p></li><li class="guide-step is-activity"><span class="guide-step-badge">${uiIcon('activity')}<span>2 · Actividad</span></span><p>En el segundo hemisemestre prepara una <a href="#grupos">clase con tu grupo</a> y desarrolla tu <a href="#ensayo">ensayo individual</a> en un solo documento.</p></li><li class="guide-step is-resources"><span class="guide-step-badge">${uiIcon('resources')}<span>3 · Recursos</span></span><p>Accede directamente al documento de análisis de la sesión, a sus fuentes contextuales y a las lecturas para ampliar.</p></li></ol></section>`;
}

function semesterUnitMap(){
 return `<section class="unit-map-section" aria-labelledby="unit-map-title"><div class="unit-map-head"><h2 id="unit-map-title">Mapa del semestre · 6 unidades</h2><p class="caption">Las semanas identifican las lecturas del programa. Consulta los turnos de exposición en <a href="#grupos">Clases grupales</a>.</p></div><ol class="unit-cards" role="list">${units.map(u=>{const first=sessions.find(s=>s.unit===u.id);return `<li class="unit-card"><div class="unit-card-top"><span class="unit-card-badge">Unidad ${u.id}</span><span class="unit-card-weeks">Semanas ${u.weeks[0]}–${u.weeks[1]}</span></div><h3>${esc(u.title)}</h3><p class="unit-card-official">${esc(u.official)}</p><p class="unit-card-question">${esc(u.question)}</p><div class="unit-card-links"><a class="unit-card-primary" href="${classHref(first)}">Ir a la primera clase →</a><a href="#unidad/${u.id}/observar">Guía de consulta</a></div></li>`;}).join('')}</ol></section>`;
}

function courseIndex(unit){
 const title=unit?unitById[unit].title:course.title;
 const classes=unit?sessions.filter(s=>s.unit===unit):[];
 const programDetails=`<details class="course-information"><summary>Programa analítico, resultados de aprendizaje y evaluación (UCE)</summary><p><strong>${esc(course.institution)}</strong> · ${esc(course.faculty)} · ${esc(course.career)} · ${esc(course.code)} · ${esc(course.level)}.</p><p>Distribución oficial de 96 horas: <strong>${course.hours.contact} h</strong> de docencia (ACD), <strong>${course.hours.practice} h</strong> práctico-experimentales (APE/PAE) y <strong>${course.hours.autonomous} h</strong> de trabajo autónomo (AA/TA).</p><h3>Resultados de aprendizaje</h3><ul>${course.outcomes.map(o=>`<li>${esc(o)}</li>`).join('')}</ul><h3>Aporte al perfil de egreso</h3><ul>${course.capabilities.map(([code,text])=>`<li><strong>${esc(code)}.</strong> ${esc(text)}</li>`).join('')}</ul><h3>Evaluación (escala sobre 20)</h3><div class="table-wrap"><table><thead><tr><th scope="col">Componente</th><th scope="col">Evidencia</th><th scope="col">Peso</th></tr></thead><tbody>${evaluation.map(([name,weight,description])=>`<tr><th scope="row">${esc(name)}</th><td data-label="Evidencia">${esc(description)}</td><td data-label="Peso" class="numeric">${weight} %</td></tr>`).join('')}</tbody></table></div><h3>Contenidos mínimos por unidad</h3><div class="program-units-grid">${units.map(u=>`<div class="program-unit-item"><h4>Unidad ${u.id} · ${esc(u.official)}</h4><ul>${u.minimums.map(([,name])=>`<li>${esc(name)}</li>`).join('')}</ul></div>`).join('')}</div></details>`;
 if(unit){
  const u=unitById[unit];
  return `<div class="class-index"><div class="page-heading"><p class="meta-label">Unidad ${u.id} · ${esc(u.official)} · Semanas ${u.weeks[0]}–${u.weeks[1]}</p><h1>${esc(title)}</h1><p class="lead">${esc(u.question)}</p></div><ol class="class-list">${classes.map(s=>`<li><a href="${classHref(s)}"><span>${s.unit<3?'Semana '+s.week+' · Clase '+s.encounter:'Lectura '+s.week+'.'+s.encounter}${s.unit<3?' · '+s.duration+' min':''}</span><strong>${esc(s.title)}</strong></a></li>`).join('')}</ol><p class="consult-links"><a href="#unidad/${u.id}/observar">Consultar la guía completa de la unidad ${u.id}</a></p>${programDetails}</div>`;
 }
 return `<div class="class-index"><div class="page-heading"><p class="meta-label">${esc(course.institution)} · ${esc(course.career)} · ${esc(course.code)} · ${esc(course.level)}</p><h1>${esc(title)}</h1><p class="lead">Laboratorio universitario para analizar discursos orales, escritos y multimodales con evidencia verificable, contexto documentado y rigor crítico.</p></div><div class="actions course-resume"><a class="button primary" href="#grupos">Clases grupales</a><a class="button" href="#ensayo">Ensayo final y rúbrica</a><a class="button" href="#glosario">Consultar el glosario</a><button type="button" class="button mobile-only-action" data-action="show-index">Ir al índice del curso</button></div>${howToUseCourse()}${semesterUnitMap()}${programDetails}</div>`;
}

function materialFor(session){
 if(session.unit===1&&session.week>=2){
  return resourceCard(resourceById.drexler,true);
 }
 if(session.unit===4)return ['menchu','marquez'].map(id=>resourceCard(resourceById[id],true)).join('');
 return '';
}

function classPage(session){
 const index=sessions.indexOf(session),previous=sessions[index-1],next=sessions[index+1];
 const unit=unitById[session.unit];
 const unitSessions=sessions.filter(s=>s.unit===session.unit);
 const posInUnit=unitSessions.indexOf(session)+1;
 const diagnostic=session.week===1?`<div class="class-materials">${agencyHtml({heading:3})}${session.encounter===2?agencyContextsHtml():''}</div>`:'';
 const discussion=session.id==='s10-e2'?`<details class="theory-reading class-discussion"><summary>Ejemplo de atribución</summary>${reading.topicExample(session,classContent[session.id][0])}</details>`:'';
 if(session.unit>=3){
  const group=groupForSession(session);
  const guide=group?'<p class="consult-links"><a href="#grupo/'+group.id+'">Grupo '+group.id+' · '+esc(group.topic)+' · Ver guía y lecturas</a></p>':'';
  const optional=session.id==='s7-e1'?microsoftAsyncGuide(false):'';
  const sources=(group?bibliography(group):'')+(session.unit===4?'<details class="resource-more"><summary>Textos de los ejemplos de la unidad</summary>'+materialFor(session)+'</details>':'');
  return `<article class="class-page" data-simple-work><div class="page-heading"><p class="meta-label">Unidad ${session.unit} · ${esc(unit.title)} · Lectura de apoyo ${session.week}.${session.encounter}</p><h1>${esc(session.title)}</h1>${guide}</div>${reading.classBar(session)}${reading.theory(session)}${sectionStart('actividad','activity','Actividad',2)}${workshop(session)}${optional}${discussion}${sectionEnd}${reading.resourceSection(session,sources)}<nav class="class-pagination" aria-label="Lecturas de apoyo"><a class="pager-link" href="${classHref(previous)}">Lectura anterior · ${esc(previous.title)}</a>${next?`<a class="pager-link pager-next" href="${classHref(next)}">Lectura siguiente · ${esc(next.title)}</a>`:'<a class="pager-link pager-next" href="#ensayo">Ensayo y rúbrica</a>'}</nav></article>`;
 }
 const questionBlock=session.question?`<p class="class-question">${uiIcon('question')}<span><strong>Pregunta de esta clase:</strong> ${esc(session.question)}</span></p>`:'';
 const outcomeBlock=session.product?`<div class="class-outcome"><dt>${uiIcon('activity')}Al terminar · ACD/APE</dt><dd>${esc(session.product)}</dd></div>`:'';
 return `<article class="class-page" data-simple-work><div class="page-heading"><p class="meta-label">Unidad ${session.unit} · ${esc(unit.title)} · Semana ${session.week} · Clase ${session.encounter} (${posInUnit} de ${unitSessions.length}) · ${session.duration} min</p><h1>${esc(session.title)}</h1>${questionBlock}<section class="class-overview" aria-label="Preparación y propósito de la clase"><dl><div class="class-preparation"><dt>${uiIcon('theory')}Antes de esta clase · AA</dt><dd>${esc(session.preparation)}</dd></div>${outcomeBlock}</dl></section></div>${reading.classBar(session)}${reading.theory(session)}${sectionStart('actividad','activity','Actividad',2)}${diagnostic}${activityGuide(session)}${discussion}${sectionEnd}${reading.resourceSection(session,materialFor(session))}<nav class="class-pagination" aria-label="Cambiar de clase">${previous?`<a class="pager-link" href="${classHref(previous)}">Clase anterior: ${esc(previous.title)}</a>`:'<span></span>'}${next?`<a class="pager-link pager-next" href="${classHref(next)}">Siguiente clase: ${esc(next.title)}</a>`:'<a class="pager-link pager-next" href="#inicio">Volver al índice del curso</a>'}</nav></article>`;
}

export function publicPage(route,origin=null){
 if(['grupos','ensayo'].includes(route.page))return studentPage(route);
 if(route.page==='semana')return classPage(getSession(route.week,route.encounter));
 if(route.page==='biblioteca')return library();
 if(route.page==='glosario')return glossaryPage();
 if(route.page==='galeria-visual'&&isAuthorMode())return visualGalleryHtml();
 if(route.page==='unidad')return route.step==='observar'?unitPage(route,null,false,origin):courseIndex(route.unit);
 return courseIndex();
}
