import {aiDisclosure,finalAI,supervisedAI,unitWork,revisedClasses} from './unit-work.js';
import {activityTitles, questionExamples, unitActivities} from './activities.js';
import {collaborationCriteria, fichaCriteria, rubric, transferCriteria} from './course.js';
import {esc} from './export.js';
import {uiIcon} from './ui-icons.js';

const directions={
 's1-e1':['Lee las tres versiones (A, B y C) del aviso sobre becas, elige una diferencia observable y copia las palabras que la muestran. Propón después dos explicaciones posibles de por qué la versión B omite al responsable, indicando qué dato necesitarías para decidir entre ambas.','Un párrafo individual con la observación textual, las dos hipótesis y el dato que falta. Consérvalo para la clase siguiente.'],
 's1-e2':['Retoma tus dos hipótesis sobre el aviso B y contrástalas con los dos contextos propuestos. Explica con cuál gana o pierde fuerza cada hipótesis y conserva tu lectura inicial junto a la versión revisada.','Un párrafo revisado que muestre qué cambió en tu lectura y qué evidencia sigue faltando.'],
 's2-e1':['Mira la charla completa de Jorge Drexler y elige un fragmento de 20 a 30 segundos dentro del episodio 00:39–01:47 que responda a tu pregunta provisional. Transcríbelo con una leyenda breve para tus marcas y distingue al público de TED de las personas del diálogo relatado.','La pregunta provisional y una transcripción con fuente, situación y dos intervalos: el episodio observado y el fragmento transcrito.'],
 's2-e2':['Reescucha el mismo episodio para identificar una expresión verbal con la voz correspondiente, dos recursos de voz y, si son visibles, un gesto o una mirada. Ensaya dos explicaciones posibles de esas mismas marcas y señala qué dato permitiría compararlas.','La transcripción verificada, tus observaciones con sus tiempos exactos y un primer párrafo de análisis.'],
 's3-e1':['Retoma tu transcripción y tus marcas de voz. Apóyate en un concepto de Caldiz para explicar qué función cumple un rasgo vocal en ese pasaje y anota la página o el apartado exacto de la lectura.','La justificación teórica añadida a tu argumento inicial, conservando intacto el primer borrador.'],
 's3-e2':['Pide a un compañero que localice una de tus marcas en el audio y proponga otra lectura posible. Contrasta ambas hipótesis sobre el mismo fragmento y explica qué mantienes o corriges con apoyo en los datos.','La ficha 1 completa: pregunta, transcripción, evidencias, argumento inicial, interpretación revisada y motivo del cambio.'],
 's4-e1':['Planifica una carta abierta dirigida a la dirección de carrera donde propongas una medida concreta sobre el uso de IA en trabajos universitarios. Formula dos razones y explica brevemente cómo sostiene cada una tu propuesta.','Un plan de carta con destinatario, tesis acotada y dos razones fundamentadas.'],
 's4-e2':['Redacta el borrador completo a partir de tu plan. Deja clara la voz desde la que firmas, quién debería actuar y a quién afectaría la medida; integra además un apoyo verificable y responde a una objeción seria.','El borrador completo de tu carta abierta (350–500 palabras).'],
 's5-e1':['Intercambia borradores con un compañero. Lee la carta recibida, identifica por separado el tema y la tesis en una frase, y subraya las expresiones que te servirán para responder las cinco preguntas de análisis.','La tesis reconstruida y los pasajes marcados en el borrador de tu compañero.'],
 's5-e2':['Responde las cinco preguntas de análisis sobre la carta que recibiste: en cada respuesta cita y ubica las palabras elegidas, aplica el concepto pertinente y explica qué lectura sustentan. Al cerrar, comparte con el autor un hallazgo apoyado en su texto. Puede consultar tus respuestas al revisar su carta.','Cinco respuestas de análisis individual para el docente y un comentario escrito para el autor.'],
 's6-e1':['Ensaya dos presentaciones visuales de un mismo pasaje de tu carta manteniendo intactas todas las palabras del título y del texto. Varía solo tamaño, posición o encuadre, y pregunta a un compañero qué vio primero y qué entendió de tu propuesta.','Tu primera decisión de revisión: qué disposiciones probaste, qué leyó tu compañero y por qué elegiste una de ellas.'],
 's6-e2':['Retoma la decisión de presentación de la clase anterior y suma debajo dos decisiones más sobre tu carta. En cada una indica qué entendió tu compañero y apóyate en un concepto del curso; si modificaste el pasaje cita el antes y el después, y si lo conservaste cítalo una vez.','La carta final junto con el borrador, tu análisis de la carta del compañero, los comentarios recibidos y las tres decisiones justificadas.'],



 's8-e2':['Lee el caso nuevo entregado por el docente y redacta un análisis individual apoyado en marcas localizables, un concepto del curso y un dato de contexto. Contrasta tu lectura con otra interpretación plausible y delimita el alcance de tu conclusión.','Un análisis individual del caso nuevo, entregado por el medio indicado en clase.'],






 's12-e1':['Selecciona dos pasajes que respondan a la pregunta de tu expediente —pueden ser los pasajes de Sarayaku, Menchú o Márquez, el artículo 10 y los avisos, tu carta de la unidad 2 u otro corpus delimitado—. Explica qué demuestran juntos e incorpora una objeción seria y un límite de evidencia.','Dos o tres párrafos del desarrollo del análisis con sus referencias (remitiendo a la cita si el pasaje ya aparece antes).'],





 's15-e1':['Vuelve al pasaje central que sostiene tu conclusión para someterla a un contraejemplo o precisar su límite de evidencia. Elige luego un fragmento ya trabajado para preparar tu microconsigna y tu defensa oral.','La conclusión revisada con el motivo del cambio y un pasaje seleccionado para enseñar y defender.'],
 's15-e2':['En el trío roten como autor, lector y observador. Cada autor guía la lectura durante cinco minutos y recibe dos minutos de comentarios. Registra tu aporte y el ajuste en el expediente. Si te toca defender hoy, fundamenta una decisión de tu informe con un pasaje ya analizado.','La microconsigna probada con su ajuste y, si fue tu turno, la pregunta recibida y tu respuesta en la defensa.'],
 's16-e1':['En tu turno de defensa, presenta una decisión central de tu informe, ubica el pasaje que la sustenta y explica por qué respalda tu lectura. Responde la pregunta del docente y anota qué ajuste sugiere para el informe.','La pregunta recibida, tu respuesta y el ajuste previsto para el expediente.'],
 's16-e2':['Completa tu defensa si te corresponde y muestra al docente una revisión de las fichas 4 a 6. Incorpora el ajuste surgido de la defensa, verifica referencias y anexos, y prepara la entrega definitiva.','El expediente final individual, en hojas o en PDF, por el medio indicado en clase.'],
};

const projectMeetings=new Set(['s7-e1','s8-e1','s12-e1','s14-e2']);
const deliveryMeetings=new Set(['s3-e2','s5-e2','s6-e2','s8-e1','s8-e2','s10-e2','s12-e2','s14-e2','s16-e2']);
const peerQuestions=[
 '¿Desde qué posición habla el autor y cómo presenta a los participantes?',
 '¿Qué postura adopta y qué palabras permiten reconocerla?',
 '¿Cómo sostiene una de sus razones la tesis?',
 '¿Qué valores u orientación ideológica se pueden sostener con las palabras de la carta?',
 '¿Quién puede proponer, decidir, autorizar o cuestionar una medida y a quién afecta?',
];

function assessment(title,rows,note){
 const list=rows.map(([name,description,points])=>`<li><strong>${esc(name)} · ${points} ${points===1?'punto':'puntos'}.</strong> ${esc(description)}</li>`).join('');
 return `<details class="ficha-guidance activity-rubric"><summary>${esc(title)} · 20 puntos</summary><p>${esc(note)}</p><ul>${list}</ul></details>`;
}

const commonRubric=assessment('Rúbrica de la ficha',fichaCriteria.map(([name,description])=>[name,description,4]),'Cada criterio se califica de 0 a 4. Este trabajo forma parte de la evaluación individual.');
const letterRubric=assessment('Rúbrica de la ficha 2',unitActivities[2].rubric.map(([line,points])=>{const end=line.indexOf('. ');return [line.slice(0,end),line.slice(end+2),points];}),'Se asigna una sola nota individual para la carta, el análisis de la carta del compañero y la revisión propia.');
const transferRubric=assessment('Rúbrica de la Sumativa 1',transferCriteria.map(([name,description])=>[name,description,4]),'Cada criterio se califica de 0 a 4. Esta evaluación vale el 10 % del curso.');
const groupRubric=assessment('Rúbrica de participación grupal',collaborationCriteria.map(([name,description])=>[name,description,4]),'Cada criterio se califica de 0 a 4. Se promedian el contraste en pareja de la semana 12 y la prueba en trío de la semana 15. Ese promedio vale el 25 % del curso.');
const projectRubric=assessment('Rúbrica del informe y la defensa',rubric.map(([name,percent,description])=>[name,description,percent/5]),'El informe y la defensa reciben una sola nota sobre 20, que vale el 30 % del curso. Tu respuesta oral puede confirmar o ajustar los criterios del informe. En el trío cuenta tu aporte al intercambio. En el informe cuenta la calidad de la microconsigna.');

const projectGuide=`<details class="ficha-guidance"><summary>Consigna y entrega del expediente final</summary>
 <p>Presenta un informe individual después de la defensa. El cuerpo tiene 1800–2200 palabras. Estudia 2–4 documentos o episodios y trabaja con 6–10 segmentos localizables en total.</p>
 <p>Incluye nombre y título, pregunta, corpus y método, desarrollo, conclusión con límites, registro de cambios, actividad de enseñanza y referencias. Adjunta los anexos útiles. La autoevaluación puede acompañar el informe.</p>
 <p>Retoma tus fichas por número y remite a los pasajes ya citados. Para Sarayaku, distingue el pronunciamiento como objeto de análisis y la sentencia como fuente de contexto. Para estudiar tu propuesta o su revisión, puedes trabajar con las versiones de la carta y el comentario. Si afirmas qué decidió la carrera, incorpora una fuente institucional que documente esa decisión.</p>
 <h4>Defensa</h4><p>En 2 minutos, explica una decisión, ubica el pasaje y di qué muestra. En 1 minuto, responde una pregunta del docente. El último minuto se reserva para el registro y el cambio de turno. Después, ajusta el informe con la evidencia o la objeción que corresponda.</p>
 <p>Entrega el informe en hojas o PDF por el medio indicado en clase.</p></details>`;

export const microsoftAsyncGuide=open=>`<details class="ficha-guidance"${open?' open':''}><summary>Mapa de van Dijk · actividad ya realizada</summary><p>Consigna original para consulta. El mapa ya se realizó.</p>
 <p>Lee las páginas 149 a 170 de Teun A. van Dijk («La multidisciplinariedad del análisis crítico del discurso: un alegato en favor de la diversidad», en R. Wodak y M. Meyer comps., <cite>Métodos de análisis crítico del discurso</cite>, Gedisa, 2003). En el primer recuadro (pp. 149–151) habla la organización que solicita firmas; en los siguientes, van Dijk analiza la petición desde el ACD.</p>
 <p><strong>Elabora un mapa mental</strong> escribiendo en el centro la pregunta <strong>«¿Cómo intenta la petición convencer al lector de que firme?»</strong> y traza cuatro ramas:</p>
 <ol>
  <li><strong>La petición (pp. 149–153).</strong> Explica en una frase qué decisión se pide a las autoridades y qué razón se da para justificarla.</li>
  <li><strong>Las palabras (pp. 154–159).</strong> Cita una expresión sobre Microsoft y otra sobre el Gobierno. Explica qué imagen de cada uno transmiten esas palabras.</li>
  <li><strong>El contexto (pp. 160–164).</strong> Distingue a quienes pueden firmar de quienes pueden tomar la decisión. Señala cómo se dirige el texto a cada grupo.</li>
  <li><strong>Las creencias (pp. 165–170).</strong> Identifica una idea sobre la libertad o el papel del Estado. Explica por qué alguien que comparte esa idea podría apoyar la petición.</li>
 </ol>
 <p>Usa frases breves y anota en cada rama la página que respalda tu idea. Conecta dos ramas con una flecha y escribe sobre ella cómo se relacionan. <strong>Ejemplo de conexión (palabras ↔ contexto):</strong> al decir «Conciudadanos» (p. 149), la organización se presenta ante los posibles firmantes como parte de la misma comunidad (p. 162).</p>
 <p class="caption">Haz el mapa a mano o en formato digital y entrega una foto legible o un PDF. Se valorarán la precisión de las ideas, el uso de pasajes concretos y la claridad de las conexiones.</p></details>`;

const resourceLinkedMeetings=new Set(['s2-e1','s2-e2','s3-e1','s3-e2','s4-e1','s4-e2','s7-e1','s7-e2','s8-e1','s9-e1','s9-e2','s10-e1','s10-e2','s11-e1','s11-e2','s12-e2','s13-e1','s13-e2','s14-e1','s14-e2']);

export function activityGuide(session){
 const {id,unit,week}=session;
 const revised=revisedClasses[id];
 const [today,deliverable]=revised?[revised.today,revised.end]:directions[id];
 const work=unitWork[unit];
 const diagnostic=week===1;
 const transfer=id==='s8-e2';
 const final=week>=15;
 const projectOnly=final||id==='s12-e1';
 const delivery=deliveryMeetings.has(id);
 const badge=id==='s15-e2'||id==='s16-e1'?`<span class="activity-badge is-eval">${id==='s15-e2'?'Trabajo grupal y defensa según turno':'Defensa según turno'}</span>`:diagnostic?'<span class="activity-badge is-diagnostic">Diagnóstico · sin calificación</span>':transfer||id==='s16-e2'?'<span class="activity-badge is-eval">Evaluación sumativa</span>':delivery?'<span class="activity-badge is-delivery">Entrega hoy</span>':projectOnly?'<span class="activity-badge is-progress">Avance del expediente</span>':'<span class="activity-badge is-progress">Avance en clase</span>';
 const title=diagnostic?'Diagnóstico inicial':transfer?'Evaluación individual de un caso nuevo':projectOnly?'Expediente final':`Ficha ${unit} · ${activityTitles[unit]||'Transcripción y análisis de un episodio oral'}`;
 const question=diagnostic||transfer||projectOnly||unit===2?'':`<div class="activity-question"><p class="activity-question-label">${[3,4].includes(unit)?'Pregunta común de la ficha':'Pregunta orientadora'}</p><p class="question-example">${esc(revised?work.question:questionExamples[unit])}</p></div>`;
 const docJump=resourceLinkedMeetings.has(id)?`<p class="activity-doc-link"><button type="button" class="button activity-jump-btn" data-action="focus-section" data-target="resources-title">${uiIcon('resources')}<span>Abrir documento de análisis en Recursos</span>${uiIcon('arrowDown')}</button></p>`:'';
 const peer=id==='s5-e1'||id==='s5-e2'?`<details class="ficha-guidance"${id==='s5-e2'?' open':''}><summary>Cinco preguntas para analizar la carta</summary><ol>${peerQuestions.map((q,i)=>`<li><strong>${esc(q)}</strong> ${esc(unitActivities[2].argumentSteps[i])}</li>`).join('')}</ol><p><a href="docs/analisis-individual-carta.pdf" download>Descargar la pauta de análisis de la carta (PDF)</a></p></details>`:'';
 const support=id==='s7-e1'?microsoftAsyncGuide(false):id==='s7-e2'?'<p class="caption">El mapa asincrónico de van Dijk tiene su consigna en la clase anterior.</p>':'';
 const previousLetter=revised&&unit===3?`<details class="ficha-guidance"><summary>Si ya empezaste la ficha 3 con tu carta</summary><p>Termina tu explicación con tus dos pasajes y el comentario del lector o la condición de la consigna. Para esta ruta se conserva la evaluación comunicada al inicio.</p>${assessment('Pauta original de la carta',fichaCriteria.map(([name,description])=>[name,description,4]),'Cada criterio vale hasta 4 puntos.')}</details>`:'';
 const aiRule=transfer?supervisedAI:projectOnly?finalAI:revised?work.ai:'';
 const declare=projectOnly||revised&&[3,6].includes(unit);
 const aiNote=aiRule?'<p class="caption"><strong>Uso de IA.</strong> '+esc(aiRule+(declare?' '+aiDisclosure:''))+'</p>':'';
 const productNote=['s7-e1','s9-e1','s11-e1','s13-e1'].includes(id)?'<p class="caption">'+esc(work.product)+'</p>':'';
 const asyncExtra=productNote+previousLetter+support+aiNote;
 const extra=id==='s6-e1'?'<p class="activity-example-note"><strong>Ejemplo de registro.</strong> Puse en negrita la propuesta y la condición «solo para revisar borradores». Mi compañera las leyó juntas y entendió cuándo se permitiría usar IA. Conservé esa presentación porque hizo visible el alcance de la medida.</p>':week===2?'<p><a class="source-link" href="docs/guia-trabajo-semana-2.pdf" download>Descargar la actividad de Drexler (PDF)</a></p>':'';
 const grade=revised?assessment('Rúbrica de la ficha '+unit,work.rubric,(unit===3?'Para el informe sobre Sarayaku. ':'')+'Cada criterio se califica de 0 a 4. Este trabajo forma parte de la evaluación individual.'):diagnostic?'<p class="caption">El diagnóstico recibe comentarios y queda sin calificación.</p>':transfer?transferRubric:projectOnly?projectRubric:unit===2?letterRubric:commonRubric;
 const workFormat=diagnostic||transfer?'':`<p class="caption">${delivery?'Presenta tu trabajo en hojas o en un documento por el medio indicado en clase.':`Continúa ${projectOnly?'tu expediente':'la misma ficha de la unidad'} en tus hojas o en tu propio documento.`}</p>`;
 return `<div class="activity-instructions"><div class="activity-header"><h3>${esc(title)}</h3>${badge}</div>${question}<div class="activity-grid"><div class="activity-card is-today"><p><strong>Hoy.</strong> ${esc(today)}</p>${docJump}${extra}</div><div class="activity-card is-deliverable"><h4>${delivery?'Qué presentas hoy':'Al terminar esta clase'}</h4><p>${esc(deliverable)}</p>${workFormat}</div></div>${peer}${asyncExtra}${projectOnly||projectMeetings.has(id)?projectGuide:''}${grade}${id==='s12-e2'||id==='s15-e2'?groupRubric:''}</div>`;
}
