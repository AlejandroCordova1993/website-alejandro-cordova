import {teachingGroups} from './teaching-groups.js';
import {esc} from './export.js';
import {essayPage,groupInstructions} from './student-guides.js';

export const groupForSession = session => teachingGroups.find(group=>group.session===session.week+'/'+session.encounter);
export const groupUnit = group => 4+Math.floor((group.id-1)/3);
export const groupDay = group => ['Lunes','Martes · primer turno','Martes · segundo turno'][(group.id-1)%3];
export function bibliography(group){
 return '<ul>'+group.reading.map(({title,url,selection})=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>. ${esc(selection)}</li>`).join('')+'</ul>';
}
export function teachingPlan(group){
 return `<section class="group-plan"><h3>Grupo ${group.id} · ${esc(group.topic)}</h3>
 <p class="caption">Unidad ${groupUnit(group)} · ${groupDay(group)} · 30 a 40 minutos</p>
 <p><strong>Qué deben enseñar.</strong> ${esc(group.concepts)}</p>
 <p><strong>Ejemplo resuelto.</strong> ${esc(group.example)}</p>
 <p><strong>Práctica con el curso.</strong> ${esc(group.practice)}</p>
 <p><strong>Vínculo con el ensayo.</strong> ${esc(group.essay)}</p>
 <p class="boundary"><strong>Alcance.</strong> ${esc(group.boundary)}</p>
 <h4>Lecturas para preparar esta clase</h4>${bibliography(group)}</section>`;
}
export function studentPage(route){
 if(route.page==='ensayo')return '<article class="student-guide">'+essayPage+'</article>';
 if(route.group){
  const group=teachingGroups[route.group-1];
  return `<article class="student-guide"><a href="#grupos">Volver a los nueve grupos y a la evaluación</a>
  ${teachingPlan(group).replace('<h3>','<h1>').replace('</h3>','</h1>')}
  <p class="actions"><a class="button" href="#semana/${group.session}">Consultar la teoría del curso</a></p></article>`;
 }
 const units=[4,5,6].map((unit,i)=>`<h2>Unidad ${unit} · ${['Personas del discurso','Géneros discursivos','Organización del discurso'][i]}</h2>
 <ol class="class-list">${teachingGroups.filter(g=>groupUnit(g)===unit).map(g=>`<li><a href="#grupo/${g.id}"><span>${groupDay(g)}</span><strong>Grupo ${g.id} · ${esc(g.topic)}</strong></a></li>`).join('')}</ol>`).join('');
 return '<article class="student-guide">'+groupInstructions.replace('<!--GROUPS-->',units)+'</article>';
}
export const essaySteps={
 3:'Elige un discurso y plantea una pregunta. Por ejemplo, ¿cómo presenta la petición a Microsoft para conseguir firmas? Escribe una primera respuesta en tu documento.',
 4:'En tu ensayo, analiza un pasaje. Explica qué voz aparece y cómo se reconoce su postura.',
 5:'Añade al mismo ensayo una decisión que se explique por el género o el público del discurso. Puede ser la forma de titular una noticia.',
 6:'Relaciona la organización de los pasajes con tu tesis, considera otra interpretación y revisa la conclusión.'
};
export function workshop(session){
 const group=groupForSession(session);
 const reference=group?`<h3>Grupo ${group.id} · ${esc(group.topic)}</h3><p>${esc(group.aim)}</p>
 <p><a href="#grupo/${group.id}">Ver ejemplo, práctica y bibliografía del grupo ${group.id}</a></p>`:'';
 const stage=session.week===16?'Presenta tu tesis, explica un pasaje y responde una pregunta en tu turno de defensa.':session.week===15?'Revisa el ensayo con la rúbrica. Comprueba las referencias y prepara la defensa de un pasaje.':essaySteps[session.unit];
 const prior=session.id==='s13-e2'?'<p><a href="#semana/13/1">Consultar el esquema de las secuencias y la estructura del relato</a></p>':session.unit===3?'<p>El mapa de van Dijk y la primera sumativa ya se realizaron. El ejercicio de Sarayaku es opcional.</p>':'';
 return `<div class="student-guide">${prior}${reference}<h3>${session.week===16?'Defensa individual':'En el mismo ensayo'}</h3>
 <p class="activity-question">${stage}</p><p class="consult-links"><button type="button" class="button" data-action="focus-section" data-target="resources-title">Consultar recursos de apoyo</button></p><p class="consult-links"><a href="#ensayo">Proyecto final y rúbrica</a> · <a href="#grupos">Clases grupales y evaluación</a></p></div>`;
}
