import {revisedClasses,sampleNotice} from './unit-work.js';
import {classContent} from './class-content.js';
import {cafeExampleHtml} from './cafe-enunciacion.js';
import {lessons} from './lessons.js';
import {manualCitation,classManualSources,referenceForClass} from './manual-sources.js';
import {lessonReferences} from './reference-sources.js';
import {perspectives} from './foundations.js';
import {resourceById,resourceHref,resourceLanguage} from './resources.js';
import {esc} from './export.js';
import {uiIcon} from './ui-icons.js';
import {leadSchemas,exampleSchemas,afterExampleSchemas,hasExampleSchema,topicImages} from './visual-schemas.js';
import {preparationLessons,preparationReadingOpen} from './classroom.js';

export const sectionEnd='</div></section>';

export function lessonStrings(blocks){
 if(!blocks?.length)return [];
 return blocks.flatMap(b=>Array.isArray(b)?b.flatMap(item=>Array.isArray(item)?item:[item]):[b]);
}
export function renderLessonBlocks(blocks,prose){
 if(!blocks?.length)return '';
 return blocks.map(b=>Array.isArray(b)?`<ul>${b.map(item=>Array.isArray(item)?`<li><strong>${prose(item[0])}${/[.?!:]$/.test(String(item[0]).trim())?'':'.'}</strong> ${prose(item[1])}</li>`:`<li>${prose(item)}</li>`).join('')}</ul>`:`<p>${prose(b)}</p>`).join('');
}

export function sectionStart(kind,icon,title,number){
 const modifier=kind==='teoria'?' theory-section':kind==='actividad'?' activity-section':'';
 return `<section class="class-section${modifier}" data-class-section="${kind}" aria-labelledby="${icon}-title"><header class="class-section-head"><h2 id="${icon}-title"><span class="section-symbol">${uiIcon(icon)}</span><span class="section-title">${number}. ${title}${kind==='actividad'?'<span class="section-note">La práctica: ahora aplícalo tú</span>':''}</span></h2></header><div class="class-section-content">`;
}

export function createClassReading({button,resourceCard,prose,referenceNotes,noticeHtml,perspectiveMap},showSaveStatus=false){
 // Sticky class bar and the shared theory and reading presentation.
 const plainText=text=>String(text||'').replace(/\[\[([a-z-]+)(?:\|([^\]]+))?\]\]/g,(_,id,label)=>label||id);
 const readingMinutes=guide=>{
  const totalWords=guide.flatMap(([,text,blocks])=>[text,...lessonStrings(blocks)]).reduce((sum,t)=>sum+plainText(t).split(/\s+/).filter(Boolean).length,0);
  return Math.max(2,Math.round(totalWords/170));
 };
 function classBar(s){
  const legacyStatus=showSaveStatus?'<span class="class-bar-status" data-save-mirror aria-hidden="true"></span>':'';
  const topics=classContent[s.id]||[],firstSentence=text=>plainText(text).match(/^[\s\S]+?\.(?=\s|$)/)?.[0]||plainText(text);
  const recap=topics.length>1?`<details class="class-recap"><summary>${uiIcon('recap')}<span class="recap-open-label">Repaso</span><span class="recap-close-label">Cerrar repaso</span></summary><div class="class-recap-panel"><div class="class-recap-head"><p class="meta-label">Repaso de la teoría</p>${button('close-recap','Cerrar')}</div><ol>${topics.map(t=>`<li><strong>${esc(t.title)}.</strong> ${esc(firstSentence(t.explanation))}</li>`).join('')}</ol></div></details>`:'';
  return `<nav class="class-bar" aria-label="Partes de la clase"><div class="class-bar-links">${[['teoria','theory','Teoría'],['actividad','activity','Actividad'],['recursos','resources','Recursos']].map(([tone,icon,label])=>button('focus-section',`${uiIcon(icon)}<span>${label}</span>`,`data-section-tone="${tone}" data-target="${icon}-title"`)).join('')}</div>${recap}${legacyStatus}</nav>`;
 }
 // The class metadata controls initial visibility, so editing a sentence cannot hide its reading.
 function asksForGuide(s){return preparationReadingOpen.has(s.id);}
 const hasConcept=text=>/\[\[[a-z-]+/.test(String(text||''));
 const glossaryHintHtml=s=>`<p class="glossary-hint${s.week>1?' is-compact':''}">${uiIcon('glossary')}<span>Las palabras con subrayado punteado abren su definición del glosario.</span></p>`;
 function topicExample(s,t){
  const example=`${t.example&&!hasExampleSchema(s.id,t.title)?`<div class="theory-example"><p class="caption">Ejemplo</p><blockquote>${esc(t.example)}</blockquote><p>${prose(t.reading)}</p></div>`:''}${exampleSchemas(s.id,t.title)}${afterExampleSchemas(s.id,t.title)}`;
  return t.exampleSummary?`<details class="theory-reading"><summary>${esc(t.exampleSummary)}</summary>${example}</details>`:example;
 }
 function theory(s){
  const topics=classContent[s.id]||[];
  // For the public workshops, keep each comparison with the group that explains it.
  const workshopReadings={'s12-e1':[4,5],'s12-e2':[],'s13-e2':[],'s14-e1':[1,2]};
  const selection=(!showSaveStatus?workshopReadings[s.id]:null)??preparationLessons[s.id]??[];
  const guide=selection.map(i=>lessons[s.unit][i]).filter(Boolean);
  const assigned=(showSaveStatus||s.unit<3)&&resourceById[s.resource]?.kind==='teoria'?resourceById[s.resource]:null;
  const guideHasConcept=guide.some(([,text,points])=>[text,...lessonStrings(points)].some(hasConcept));
  const topicsHaveConcept=topics.some(t=>[t.explanation,t.reading,t.takeaway,...(t.points||[])].some(hasConcept));
  const preclassBar=guide.length?`<div class="preclass-bar"><span class="preclass-meta">${guide.length} ${guide.length===1?'apartado':'apartados'} · ~${readingMinutes(guide)} min${!showSaveStatus&&s.unit>=3?'':' · Trabajo autónomo (AA)'}</span>${topics.length?`<button type="button" class="button preclass-jump" data-action="focus-section" data-target="class-topics-start"><span>${!showSaveStatus&&s.unit>=3?'Ir a los ejemplos':'Ir a En clase'}</span>${uiIcon('arrowDown')}</button>`:''}</div>`:'';
  const renderTopic=(t,idx)=>{
   const points=t.points?.length===1?`<p>${prose(t.points[0])}</p>`:t.points?.length?`<ul>${t.points.map(p=>`<li>${prose(p)}</li>`).join('')}</ul>`:'';
   const example=s.id==='s10-e2'?'':topicExample(s,t);
   const body=t.exampleFirst?`${leadSchemas(s.id,t.title)}${example}${points}`:`${leadSchemas(s.id,t.title)}${t.notice&&!t.noticeBrief?noticeHtml(t.notice):''}${points}${t.perspectives?perspectiveMap()+`<details class="theory-reading"><summary>Explicación y ejemplo de cada autor</summary>${perspectives.map(p=>`<h4>${esc(p.author)}</h4><p>${prose(p.definition)}</p><p><strong>Ejemplo:</strong> ${prose(p.application)}</p><p class="caption">${prose(p.limit)}</p>`).join('')}</details>`:''}${t.cafeExample?cafeExampleHtml():''}${example}`;
   const topicIndex=topics.length>=2?`<p class="theory-topic-index">Tema ${idx+1} de ${topics.length}</p>`:'';
   const checkPrompt=t.prompt?`<p class="theory-prompt">${uiIcon('question')}<span><strong>Para comprobar tu lectura:</strong> ${prose(t.prompt)}</span></p>${t.answer?`<details class="prompt-answer"><summary>Comparar con una respuesta posible</summary><p>${prose(t.answer)}</p></details>`:''}`:'';
   return `<article class="theory-topic">${topicIndex}<h3>${esc(t.title)}</h3><p>${prose(t.explanation)}</p>${body}${topicImages(s.id,t.title)}${t.takeaway?`<p class="theory-takeaway"><strong>${esc(t.takeawayLabel||'Idea central')}:</strong> ${prose(t.takeaway)}</p>`:''}${checkPrompt}</article>`;
  };
  return `${sectionStart('teoria','theory','Teoría',1)}${guideHasConcept||topicsHaveConcept?glossaryHintHtml(s):''}${guide.length?`<details class="theory-reading"${(showSaveStatus||s.unit<3)&&asksForGuide(s,guide)?' open':''}><summary>${s.unit>=3?'Lectura de apoyo':'Lectura para antes de clase'}</summary><div class="theory-preclass-body">${preclassBar}${guide.map(([title,text,points])=>`<h3>${esc(title)}</h3><p>${prose(text)}</p>${renderLessonBlocks(points,prose)}${referenceNotes(lessonReferences[s.unit]?.[lessons[s.unit].findIndex(l=>l[0]===title)])}`).join('')}</div></details>`:''}${assigned&&s.week<15?`<div class="assigned-reading"><h3>Lectura para preparar esta clase</h3>${resourceCard(assigned,true)}</div>`:''}${guide.length&&topics.length?`<p class="theory-class-divider" id="class-topics-start"><span>${!showSaveStatus&&s.unit>=3?'Ejemplos y análisis':'En clase · Aplicación y análisis'}</span></p>`:''}${topics.map(renderTopic).join('')}${classManualSources[s.id]?.length?`<p class="caption manual-source">${esc(manualCitation(classManualSources[s.id]))}</p>`:''}${s.id==='s1-e2'?`<details class="theory-reading"><summary>Recordatorio para la actividad: Benveniste y Fairclough</summary><div class="theory-preclass-body">${perspectives.filter(p=>['Émile Benveniste','Norman Fairclough'].includes(p.author)).map(p=>`<h3>${esc(p.author)}</h3><p>${esc(p.summary)}</p>`).join('')}</div></details>`:''}${sectionEnd}`;
 }
 function compactResource(r){
  if(resourceLanguage(r)[0]!=='es')return resourceCard(r,true);
  const href=resourceHref(r);
  return `<article class="compact-reference"><h3>${esc(r.author)} · ${esc(r.title)}</h3><p>${esc(r.selection)}</p>${href?`<a href="${esc(href)}" ${/^https?:/.test(href)?'target="_blank" rel="noopener noreferrer"':''}>Consultar ${r.format==='pdf'?'PDF':'recurso'}<span class="sr-only">: ${esc(r.title)}</span></a>`:`<p class="caption">Consulta en ejemplar o biblioteca. La explicación del curso permite realizar la actividad.</p>`}</article>`;
 }
 function resourceSection(s,opening='',openingTitle='Documento de análisis'){
  const ids=s.id==='s12-e2'?[]:revisedClasses[s.id]?.resources||[];
  const shownIds=new Set(ids.length&&s.unit!==4?ids:[]);
  const sources=[...new Set((classContent[s.id]||[]).flatMap(t=>t.perspectives?perspectives.map(p=>p.source):[t.source]).filter(Boolean))].map(id=>resourceById[id]).filter(r=>r&&!r.id.startsWith('guia')&&r.id!==s.resource&&!shownIds.has(r.id)).map(r=>referenceForClass(r,s));
  const mainSources=ids.length&&s.unit!==4?'<div class="resource-group"><h3 class="resource-group-title">'+(s.unit>=3?'Documentos de consulta opcional':'Lecturas de la actividad')+'</h3>'+ids.map(id=>compactResource(resourceById[id])).join('')+'</div>':'';
  const comparison=s.id==='s11-e2'?'<details class="resource-more"><summary>Aviso de contraste · versión común generada por IA</summary><blockquote>'+esc(sampleNotice)+'</blockquote><p class="caption">Versión generada con ChatGPT para analizar en clase, a partir de los numerales 10.2 y 10.3. Propuesta de aviso para primer semestre.</p></details>':'';
  const corpusBlock=opening?`<div class="resource-group">${openingTitle?`<h3 class="resource-group-title">${openingTitle}</h3>`:''}${opening}</div>`:'';
  const regulationSource=s.id==='s4-e1'?`<p class="consult-links">Fuente del ejemplo de obligación institucional · <a href="${esc(resourceHref(resourceById.becas))}" target="_blank" rel="noopener noreferrer">Reglamento de Becas de la UCE, artículos 1–3</a>.</p>`:'';
  const writingSource=s.unit===2&&s.week===4?`<div class="resource-group"><h3 class="resource-group-title">Fuente para apoyar tu carta</h3>${compactResource(resourceById['unesco-ia'])}${regulationSource}</div>`:'';
  const unit3Doc=!revisedClasses[s.id]&&s.unit===3&&s.id!=='s8-e2'?`<div class="resource-group"><h3 class="resource-group-title">${s.id==='s7-e1'?'Documento de análisis':'Fuente de contexto documentado'}</h3>${compactResource(resourceById[s.id==='s7-e1'?'sarayaku':'sentencia-sarayaku'])}</div>`:'';
  return `${sectionStart('recursos','resources','Recursos',3)}${corpusBlock}${writingSource}${unit3Doc}${mainSources}${comparison}${sources.length?`<details class="resource-more"><summary>Para ampliar · ${sources.length} ${sources.length===1?'lectura opcional':'lecturas opcionales'}</summary>${sources.map(compactResource).join('')}</details>`:''}<p class="consult-links">Para repasar toda la unidad: <a href="#unidad/${s.unit}/observar">guía de la unidad</a></p>${sectionEnd}`;
 }
 return {classBar,theory,resourceSection,topicExample};
}
