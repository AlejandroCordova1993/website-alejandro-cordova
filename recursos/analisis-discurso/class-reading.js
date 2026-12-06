import {classContent} from './class-content.js';
import {cafeExampleHtml} from './cafe-enunciacion.js';
import {lessons} from './lessons.js';
import {manualCitation,classManualSources,referenceForClass} from './manual-sources.js';
import {lessonReferences} from './reference-sources.js';
import {perspectives} from './foundations.js';
import {resourceById,resourceHref,resourceLanguage} from './resources.js';
import {esc,fieldLabels,evidenceHtml} from './export.js';
import {uiIcon} from './ui-icons.js';
import {leadSchemas,exampleSchemas,afterExampleSchemas,hasExampleSchema,topicImages} from './visual-schemas.js';
import {preparationLessons,preparationReadingOpen} from './classroom.js';

export const sectionEnd='</div></section>';

export function sectionStart(kind,icon,title,number){
 const modifier=kind==='teoria'?' theory-section':kind==='actividad'?' activity-section':'';
 return `<section class="class-section${modifier}" data-class-section="${kind}" aria-labelledby="${icon}-title"><header class="class-section-head"><h2 id="${icon}-title"><span class="section-symbol">${uiIcon(icon)}</span><span class="section-title">${number}. ${title}${kind==='actividad'?'<span class="section-note">La práctica: ahora aplícalo tú</span>':''}</span></h2></header><div class="class-section-content">`;
}

export function createClassReading({button,resourceCard,prose,referenceNotes,noticeHtml,perspectiveMap},showSaveStatus=false){
 // Sticky class bar and the shared theory and reading presentation.
 function classBar(s){
  const legacyStatus=showSaveStatus?'<span class="class-bar-status" data-save-mirror aria-hidden="true"></span>':'';
  const topics=classContent[s.id]||[],firstSentence=text=>String(text||'').match(/^[\s\S]+?[.!?](?=\s|$)/)?.[0]||String(text||'');
  const recap=topics.length?`<details class="class-recap"><summary>${uiIcon('recap')}<span class="recap-open-label">Repaso</span><span class="recap-close-label">Cerrar repaso</span></summary><div class="class-recap-panel"><p class="meta-label">Repaso de la teoría</p><ol>${topics.map(t=>`<li><strong>${esc(t.title)}.</strong> ${esc(firstSentence(t.explanation))}</li>`).join('')}</ol></div></details>`:'';
  return `<nav class="class-bar" aria-label="Partes de la clase"><div class="class-bar-links">${[['teoria','theory','Teoría'],['actividad','activity','Actividad'],['recursos','resources','Recursos']].map(([tone,icon,label])=>button('focus-section',`${uiIcon(icon)}<span>${label}</span>`,`data-section-tone="${tone}" data-target="${icon}-title"`)).join('')}</div>${recap}${legacyStatus}</nav>`;
 }
 // The class metadata controls initial visibility, so editing a sentence cannot hide its reading.
 function asksForGuide(s){return preparationReadingOpen.has(s.id);}
 const hasConcept=text=>/\[\[[a-z-]+/.test(String(text||''));
 const glossaryHint=`<p class="glossary-hint">${uiIcon('glossary')}<span>Las palabras con subrayado punteado abren su definición del glosario.</span></p>`;
 function topicExample(s,t){
  const example=`${t.example&&!hasExampleSchema(s.id,t.title)?`<div class="theory-example"><p class="caption">Ejemplo</p><blockquote>${esc(t.example)}</blockquote><p>${esc(t.reading)}</p></div>`:''}${exampleSchemas(s.id,t.title)}${afterExampleSchemas(s.id,t.title)}`;
  return t.exampleSummary?`<details class="theory-reading"><summary>${esc(t.exampleSummary)}</summary>${example}</details>`:example;
 }
 function theory(s){
  const topics=classContent[s.id]||[];
  const guide=(preparationLessons[s.id]||[]).map(i=>lessons[s.unit][i]).filter(Boolean);
  const assigned=resourceById[s.resource]?.kind==='teoria'?resourceById[s.resource]:null;
  return `${sectionStart('teoria','theory','Teoría',1)}${guide.length?`<details class="theory-reading"${asksForGuide(s,guide)?' open':''}><summary>Lectura para antes de clase</summary>${guide.some(([,text,points])=>[text,...(points||[])].some(hasConcept))?glossaryHint:''}${guide.map(([title,text,points])=>`<h3>${esc(title)}</h3><p>${prose(text)}</p>${points?.length?`<ul>${points.map(p=>`<li>${prose(p)}</li>`).join('')}</ul>`:''}${referenceNotes(lessonReferences[s.unit]?.[lessons[s.unit].findIndex(l=>l[0]===title)])}`).join('')}</details>`:''}${assigned&&s.week<15?`<div class="assigned-reading"><h3>Lectura para preparar esta clase</h3>${resourceCard(assigned,true)}</div>`:''}${topics.map(t=>`<article class="theory-topic"><h3>${esc(t.title)}</h3><p>${esc(t.explanation)}</p>${leadSchemas(s.id,t.title)}${t.notice&&!t.noticeBrief?noticeHtml(t.notice):''}${t.points?.length?`<ul>${t.points.map(p=>`<li>${prose(p)}</li>`).join('')}</ul>`:''}${t.perspectives?perspectiveMap()+`<details class="theory-reading"><summary>Explicación y ejemplo de cada autor</summary>${perspectives.map(p=>`<h4>${esc(p.author)}</h4><p>${esc(p.definition)}</p><p><strong>Ejemplo:</strong> ${esc(p.application)}</p><p class="caption">${esc(p.limit)}</p>`).join('')}</details>`:''}${t.cafeExample?cafeExampleHtml():''}${s.id==='s10-e2'?'':topicExample(s,t)}${topicImages(s.id,t.title)}${t.takeaway?`<p><strong>${esc(t.takeawayLabel||'Idea central')}:</strong> ${esc(t.takeaway)}</p>`:''}</article>`).join('')}${classManualSources[s.id]?.length?`<p class="caption manual-source">${esc(manualCitation(classManualSources[s.id]))}</p>`:''}${s.id==='s1-e2'?`<details class="theory-reading"><summary>Recordatorio para la actividad: Benveniste y Fairclough</summary>${perspectives.filter(p=>['Émile Benveniste','Norman Fairclough'].includes(p.author)).map(p=>`<h3>${esc(p.author)}</h3><p>${esc(p.summary)}</p>`).join('')}</details>`:''}${sectionEnd}`;
 }
 function compactResource(r){
  if(resourceLanguage(r)[0]!=='es')return resourceCard(r,true);
  const href=resourceHref(r);
  return `<article class="compact-reference"><h3>${esc(r.author)} · ${esc(r.title)}</h3><p>${esc(r.selection)}</p>${href?`<a href="${esc(href)}" ${href.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>Consultar ${r.format==='pdf'?'PDF':'recurso'}<span class="sr-only">: ${esc(r.title)}</span></a>`:`<p class="caption">Consulta en ejemplar o biblioteca. La explicación del curso permite realizar la actividad.</p>`}</article>`;
 }
 function resourceSection(s,opening=''){
  const sources=[...new Set((classContent[s.id]||[]).flatMap(t=>t.perspectives?perspectives.map(p=>p.source):[t.source]).filter(Boolean))].map(id=>resourceById[id]).filter(r=>r&&!r.id.startsWith('guia')&&r.id!==s.resource).map(r=>referenceForClass(r,s));
  const regulationSource=s.id==='s4-e1'?`<p class="consult-links">Fuente del ejemplo de obligación institucional · <a href="${esc(resourceHref(resourceById.becas))}" target="_blank" rel="noopener noreferrer">Reglamento de Becas de la UCE, artículos 1–3</a>.</p>`:'';
  const writingSource=s.unit===2&&s.week===4?`<h3>Fuente para apoyar tu carta</h3>${compactResource(resourceById['unesco-ia'])}${regulationSource}`:'';
  return `${sectionStart('recursos','resources','Recursos',3)}${opening}${writingSource}${s.unit===3&&s.id!=='s8-e2'?compactResource(resourceById[s.id==='s7-e1'?'sarayaku':'sentencia-sarayaku']):''}${sources.length?`<details class="resource-more"><summary>Para ampliar · ${sources.length} ${sources.length===1?'lectura opcional':'lecturas opcionales'}</summary>${sources.map(compactResource).join('')}</details>`:''}<p class="consult-links">Para repasar toda la unidad: <a href="#unidad/${s.unit}/observar">guía de la unidad</a></p>${sectionEnd}`;
 }
 return {classBar,theory,resourceSection,topicExample};
}
