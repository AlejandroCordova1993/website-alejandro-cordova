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

export function publicRoute(hash){
 const activity=/^#semana\/([1-9]|1[0-6])\/([12])\/actividad$/.exec(hash);
 if(activity)return {...parseRoute(`#semana/${activity[1]}/${activity[2]}`),section:'actividad'};
 const route=parseRoute(hash);
 if(route.page==='cuaderno')return {page:'inicio',redirect:'#inicio'};
 if(route.page==='ficha'||route.page==='proyecto'||(route.page==='unidad'&&['analizar','argumentar','revisar'].includes(route.step))){
  const session=route.page==='proyecto'&&!route.section?getSession(15,1):classForWork(route);
  return {page:'semana',week:session.week,encounter:session.encounter,section:'actividad',redirect:activityHref(session)};
 }
 return route;
}

export function publicSidebar(route,origin=null){
 const current=route.page==='semana'?getSession(route.week,route.encounter):origin;
 const currentUnit=route.unit||current?.unit||1;
 const selected=['biblioteca','glosario'].includes(route.page)?'biblioteca':'inicio';
 const nav=[['inicio','Clases','classes'],['biblioteca','Biblioteca','library']];
 return `<nav class="side-main-nav" aria-label="Navegación principal">${nav.map(([id,label,icon])=>`<a href="#${id}"${selected===id?' aria-current="page"':''}>${uiIcon(icon)}<span>${label}</span></a>`).join('')}</nav><nav class="side-units" aria-label="Unidades y clases">${units.map(u=>`<details class="side-unit" name="side-units" data-side-unit="${u.id}"${u.id===currentUnit?' open':''}><summary><span class="side-unit-number">${u.id}</span><span>${esc(u.title)}</span></summary><ol class="side-class-list">${sessions.filter(s=>s.unit===u.id).map(s=>`<li><a href="${classHref(s)}"${route.page==='semana'&&s.id===current?.id?' aria-current="page"':''}><span>Semana ${s.week} · Clase ${s.encounter}</span>${esc(s.title)}</a></li>`).join('')}</ol></details>`).join('')}</nav><div class="side-consultation"><a href="#glosario">${uiIcon('glossary')}<span>Glosario</span></a></div>`;
}

function courseIndex(unit){
 const title=unit?unitById[unit].title:'Análisis del discurso';
 const classes=unit?sessions.filter(s=>s.unit===unit):[];
 return `<div class="class-index"><div class="page-heading"><h1>${esc(title)}</h1><p class="lead">Cada clase reúne la teoría, la actividad y sus recursos.</p></div>${unit?`<ol class="class-list">${classes.map(s=>`<li><a href="${classHref(s)}"><span>Semana ${s.week} · Clase ${s.encounter}</span><strong>${esc(s.title)}</strong></a></li>`).join('')}</ol>`:`<div class="actions course-resume"><a class="button primary" href="${classHref(sessions[0])}">Comenzar la primera clase</a>${button('show-index','Ir al índice del curso')}</div>`}<details class="course-information"><summary>Programa y evaluación</summary><p>${esc(course.institution)} · 32 horas de docencia, 16 de práctica y 48 autónomas.</p><div class="table-wrap"><table><thead><tr><th scope="col">Componente</th><th scope="col">Evidencia</th><th scope="col">Peso</th></tr></thead><tbody>${evaluation.map(([name,weight,description])=>`<tr><th scope="row">${esc(name)}</th><td data-label="Evidencia">${esc(description)}</td><td data-label="Peso" class="numeric">${weight} %</td></tr>`).join('')}</tbody></table></div>${units.map(u=>`<h3>${esc(u.official)}</h3><ul>${u.minimums.map(([,name])=>`<li>${esc(name)}</li>`).join('')}</ul>`).join('')}</details></div>`;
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
 const diagnostic=session.week===1?`<div class="class-materials">${agencyHtml({heading:3})}${session.encounter===2?agencyContextsHtml():''}</div>`:'';
 const discussion=session.id==='s10-e2'?`<details class="theory-reading class-discussion"><summary>Puesta en común · abrir después del intercambio</summary>${reading.topicExample(session,classContent[session.id][0])}</details>`:'';
 return `<article class="class-page" data-simple-work><div class="page-heading"><p class="meta-label">Unidad ${session.unit} · Semana ${session.week} · Clase ${session.encounter} · ${session.duration} minutos</p><h1>${esc(session.title)}</h1><section class="class-overview" aria-label="Preparación de la clase"><dl><div class="class-preparation"><dt>${uiIcon('theory')}Antes de esta clase</dt><dd>${esc(session.preparation)}</dd></div></dl></section></div>${reading.classBar(session)}${reading.theory(session)}${sectionStart('actividad','activity','Actividad',2)}${diagnostic}${activityGuide(session)}${discussion}${sectionEnd}${reading.resourceSection(session,materialFor(session))}<nav class="class-pagination" aria-label="Cambiar de clase">${previous?`<a class="pager-link" href="${classHref(previous)}">Clase anterior: ${esc(previous.title)}</a>`:'<span></span>'}${next?`<a class="pager-link pager-next" href="${classHref(next)}">Siguiente clase: ${esc(next.title)}</a>`:'<a class="pager-link pager-next" href="#inicio">Volver al índice del curso</a>'}</nav></article>`;
}

export function publicPage(route,origin=null){
 if(route.page==='semana')return classPage(getSession(route.week,route.encounter));
 if(route.page==='biblioteca')return library();
 if(route.page==='glosario')return glossaryPage();
 if(route.page==='galeria-visual'&&isAuthorMode())return visualGalleryHtml();
 if(route.page==='unidad')return route.step==='observar'?unitPage(route,null,false,origin):courseIndex(route.unit);
 return courseIndex();
}
