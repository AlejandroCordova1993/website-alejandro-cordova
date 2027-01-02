import {teachingGroups} from './teaching-groups.js';
import {esc} from './export.js';
import {essayPage,groupInstructions} from './student-guides.js';

export const groupForSession = session => teachingGroups.find(group=>group.session===session.week+'/'+session.encounter);
export const groupUnit = group => 4+Math.floor((group.id-1)/3);
export const groupDay = group => ['Lunes','Martes · primer turno','Martes · segundo turno'][(group.id-1)%3];
export function bibliography(group){
 return '<ul>'+group.reading.map(({title,url,selection,define})=>`<li>${define?'Para definir: ':''}<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>. ${esc(selection)}</li>`).join('')+'</ul>';
}
// Minutos de teoría, demostración, práctica y cierre. Siempre suman 35.
export const classMinutes = group => group.deep?[10,8,12,5]:[7,8,15,5];
export function teachingPlan(group){
 const [theory,example,practice,close]=classMinutes(group);
 return `<section class="group-plan"><h3>Grupo ${group.id} · ${esc(group.topic)}</h3>
 <p class="caption">Unidad ${groupUnit(group)} · ${groupDay(group)} · Teoría ${theory} min, demostración ${example}, práctica ${practice}, cierre ${close}</p>
 <p><strong>Pregunta de la clase.</strong> ${esc(group.question)}</p>
 <p><strong>Teoría que no puede faltar.</strong> ${esc(group.theory)}</p>
 <p><strong>Ustedes eligen.</strong> ${esc(group.choose)}</p>
 <p><strong>Dónde pueden buscar.</strong> ${esc(group.where)}</p>
 <p><strong>Ejemplo de referencia (no lo usen en su clase).</strong> ${esc(group.example)}</p>
 <p class="boundary"><strong>Límite.</strong> ${esc(group.boundary)}</p>
 <h4>Lecturas para empezar</h4>${bibliography(group)}</section>`;
}
export function studentPage(route){
 if(route.page==='ensayo')return '<article class="student-guide">'+essayPage+'</article>';
 if(route.group){
  const group=teachingGroups[route.group-1];
  return `<article class="student-guide"><a href="#grupos">Volver a los nueve grupos, el informe y la calificación</a>
  ${teachingPlan(group).replace('<h3>','<h1>').replace('</h3>','</h1>').replace('<h4>','<h2>').replace('</h4>','</h2>')}
  <p class="actions"><a class="button" href="#semana/${group.session}">Consultar la teoría del curso</a></p></article>`;
 }
 const units=[4,5,6].map((unit,i)=>`<h2>Unidad ${unit} · ${['Personas del discurso','Géneros discursivos','Organización del discurso'][i]}</h2>
 <ol class="class-list">${teachingGroups.filter(g=>groupUnit(g)===unit).map(g=>`<li><a href="#grupo/${g.id}"><span>${groupDay(g)}</span><strong>Grupo ${g.id} · ${esc(g.topic)}</strong></a></li>`).join('')}</ol>`).join('');
 return '<article class="student-guide">'+groupInstructions.replace('<!--GROUPS-->',units)+'</article>';
}
// Un avance distinto por lectura; juntos completan las cuatro etapas de la guía del ensayo.
export const essaySteps={
 's7-e1':'Elige un discurso público que puedas consultar completo. Anota el enlace, quién lo publicó, cuándo y para quién.',
 's7-e2':'Describe en tres o cuatro frases la situación del discurso. Añade un dato de contexto que ayude a entenderlo y cita su fuente.',
 's8-e1':'Escribe una pregunta que se pueda responder con pasajes del discurso. Por ejemplo, ¿cómo presenta la petición a Microsoft para conseguir firmas?',
 's8-e2':'Escribe una primera respuesta a tu pregunta. Esa será tu tesis provisional. Marca dos pasajes que la apoyen.',
 's9-e1':'Elige un pasaje de tu discurso. Señala quién habla, a quién se dirige y a quién incluye cada «nosotros», si aparece.',
 's9-e2':'En el mismo pasaje, explica en dos frases qué punto de vista acepta quien habla y cuál rechaza o matiza.',
 's10-e1':'Busca una cita dentro de tu discurso y copia el verbo que la presenta. Explica cómo orienta la lectura. Si no hay citas, elige otro pasaje que muestre la postura de quien habla.',
 's10-e2':'Reúne tus notas en el primer párrafo de análisis. Incluye una afirmación, un pasaje localizado y su explicación. Compáralo con el párrafo comentado de la guía.',
 's11-e1':'Identifica el género de tu discurso y para qué sirve. Explica una decisión que dependa de ese género, como el titular de una noticia.',
 's11-e2':'Piensa cómo se diría lo mismo para otro público. Explica qué cambiaría y qué muestra ese cambio sobre el texto que analizas.',
 's12-e1':'Escribe el segundo párrafo de análisis con dos pasajes. Añade una objeción y tu respuesta.',
 's12-e2':'Si tu discurso tiene imágenes, explica qué aporta una de ellas a las palabras. Si no las tiene, explica qué destacan su diseño o la voz.',
 's13-e1':'Divide tu discurso en partes y anota qué hace cada una. Explica cómo ese orden ayuda a sostener tu tesis.',
 's13-e2':'Busca un relato o una descripción en tu discurso y explica qué función cumple. Si no los hay, señala qué secuencia domina.',
 's14-e1':'Escribe la regla que une tu mejor pasaje con tu tesis. Piensa en qué caso no se aplicaría y ajusta la conclusión.',
 's14-e2':'Integra los párrafos en una introducción, un desarrollo y una conclusión. Compara tu tesis con otra interpretación posible.',
 's15-e1':'Revisa el ensayo con la rúbrica. Comprueba los pasajes, las citas y las referencias.',
 's15-e2':'Escribe la pregunta para enseñar a analizar uno de tus pasajes. Inclúyela al final del ensayo.',
 's16-e1':'La entrega es el ensayo escrito en PDF. Si ya lo entregaste, tu trabajo está completo. La defensa solo se realizará si el docente la confirma para todo el curso.',
 's16-e2':'La entrega es el ensayo escrito en PDF. Si ya lo entregaste, tu trabajo está completo. La defensa solo se realizará si el docente la confirma para todo el curso.'
};
export function workshop(session){
 const group=groupForSession(session);
 const reference=group?`<h3>Grupo ${group.id} · ${esc(group.topic)}</h3><p>${esc(group.question)}</p>
 <p><a href="#grupo/${group.id}">Ver la guía del grupo ${group.id}</a></p>`:'';
 const stage=essaySteps[session.id];
 const prior=session.id==='s13-e2'?'<p><a href="#semana/13/1">Consultar el esquema de las secuencias y la estructura del relato</a></p>':session.unit===3?'<p>El mapa de van Dijk y la primera sumativa ya se realizaron. El ejercicio de Sarayaku es opcional.</p>':'';
 return `<div class="student-guide">${prior}${reference}<h3>${session.week===16?'Cierre del ensayo':'En el mismo ensayo'}</h3>
 <p class="activity-question">${stage}</p><p class="consult-links"><button type="button" class="button" data-action="focus-section" data-target="resources-title">Consultar recursos de apoyo</button></p><p class="consult-links"><a href="#ensayo">Proyecto final y rúbrica</a> · <a href="#grupos">Clases grupales y evaluación</a></p></div>`;
}
