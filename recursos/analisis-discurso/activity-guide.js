import {activityTitles, questionExamples, unitActivities} from './activities.js';
import {collaborationCriteria, fichaCriteria, rubric, transferCriteria} from './course.js';
import {esc} from './export.js';

const directions={
 's1-e1':['Lee los avisos A, B y C. Elige una diferencia y copia las palabras que la muestran. Escribe dos explicaciones posibles de por qué B omite al responsable. Indica qué dato te ayudaría a elegir entre las dos.','Un párrafo individual con la observación, las dos hipótesis y el dato que falta. Consérvalo para la clase siguiente.'],
 's1-e2':['Retoma tus dos hipótesis sobre el aviso B. Lee los dos contextos de contraste y explica con cuál gana o pierde fuerza cada hipótesis. Conserva la lectura inicial junto a la nueva.','Un párrafo revisado que indique qué cambió y qué evidencia todavía falta.'],
 's2-e1':['Mira la charla completa de Drexler. Dentro de 00:39–01:47, elige 20–30 segundos que te ayuden a responder tu pregunta. Transcribe el fragmento, explica tus marcas en una leyenda y distingue al público de TED de los participantes del diálogo narrado.','La pregunta y una transcripción con la fuente, la situación y dos intervalos: el del episodio completo y el del fragmento elegido.'],
 's2-e2':['Reescucha el mismo episodio. Identifica una expresión verbal y la voz a la que corresponde. Ubica dos recursos de voz y un gesto o una mirada si son visibles. Ensaya dos explicaciones de las mismas marcas y señala qué dato ayudaría a compararlas.','La transcripción comprobada, las observaciones con sus tiempos y un primer párrafo de análisis.'],
 's3-e1':['Retoma tu transcripción y tus observaciones. Usa un concepto de Caldiz para explicar qué hace una marca de voz en ese pasaje. Anota la página o el apartado de la lectura que usaste.','Añade la justificación a tu argumento inicial. Conserva el borrador.'],
 's3-e2':['Pide a un compañero que localice una marca y proponga otra lectura. Comprueba ambas con el mismo pasaje. Explica qué mantienes o cambias y qué dato apoyó tu decisión.','La ficha 1 completa con pregunta, transcripción, evidencias, argumento inicial, versión revisada y motivo de la revisión.'],
 's4-e1':['Dirige tu carta a la dirección de la carrera. Propón una medida sobre el uso de IA en trabajos universitarios y escribe dos razones. Junto a cada una, explica cómo sostiene la medida que propones.','Un plan de carta con destinatario, tesis y dos razones explicadas.'],
 's4-e2':['Redacta la carta a partir del plan. Indica desde qué posición hablas, quién tendría que actuar y a quién afectaría tu propuesta. Integra un apoyo verificable y responde a una objeción.','El borrador completo de la carta abierta, de 350–500 palabras.'],
 's5-e1':['Intercambia borradores. Lee la carta que recibiste, identifica el tema y resume la tesis en una frase. Marca las expresiones que te ayudarán a responder las cinco preguntas de análisis.','La tesis que entendiste y los pasajes señalados en el borrador de tu compañero.'],
 's5-e2':['Responde las cinco preguntas de análisis con el borrador que recibiste. En cada respuesta cita y ubica las palabras elegidas, aplica el concepto correspondiente y explica qué sustentan esas palabras. Comparte con el autor un hallazgo y el pasaje que lo apoya.','Cinco respuestas de análisis individual para el docente y un comentario para el autor.'],
 's6-e1':['Prueba dos presentaciones del mismo pasaje. Conserva todas las palabras del título y del pasaje. Cambia el tamaño, la posición o qué partes se destacan juntas. Pregunta a un compañero qué vio primero y qué entendió.','Tu primera decisión de revisión. Anota qué presentación probaste, qué leyó el compañero y por qué elegiste esa versión.'],
 's6-e2':['Retoma la decisión de presentación y añade dos debajo. Para cada decisión nueva, indica qué entendió tu compañero y aplica un concepto del curso. Si cambiaste el pasaje, cita el antes y el después. Si lo conservaste, cítalo una vez.','La carta final, el borrador, tu análisis de la carta del compañero, los comentarios recibidos y las tres decisiones justificadas.'],
 's7-e1':['Lee el pronunciamiento completo. Marca «la Corte Interamericana nos ha comunicado su sentencia» al comienzo. En el párrafo que empieza «Sarayaku manifiesta su satisfacción», marca «estaremos atentos a que la sentencia sea cumplida». Si ya empezaste con la carta, retoma tus dos pasajes.','Dos pasajes juntos con su fuente y sus localizadores. Para el hito 1 del expediente, anota la pregunta y el corpus.'],
 's7-e2':['Retoma los dos pasajes. Lee el punto 3 de «Y dispone» en la sentencia, en la página 100. Explica cómo la obligación de consulta ayuda a entender «estaremos atentos». Si analizas la carta, vincula una formulación con la consigna o un comentario de lectura.','Un párrafo que relacione los pasajes con el dato de contexto y cite su fuente.'],
 's8-e1':['Relee tu párrafo. Distingue lo que el comunicado anuncia de lo que ocurrió después. Señala qué mantienes o corriges y por qué. Para el hito 2, explica cómo usaste el dato de contexto y remite a la ficha 3.','La ficha 3 revisada y el apartado de método y contexto del expediente.'],
 's8-e2':['Lee el caso que entrega el docente. Señala las palabras o marcas que sostienen tu respuesta, aplica un concepto del curso y explica qué aporta un dato de contexto. Examina otra interpretación y delimita tu conclusión.','Un análisis individual del caso nuevo. Entrégalo por el medio indicado en clase.'],
 's9-e1':['En Menchú, busca el párrafo que empieza «Considero este Premio». En la entrevista a Márquez, localiza la mención de Angela Davis y el ejemplo del agua. Elige una expresión de cada uno de los tres pasajes.','Tres expresiones con la autora y el comienzo de cada párrafo. En la entrevista, indica también la pregunta.'],
 's9-e2':['Explica qué sentido da Menchú al premio ante su público y cómo responde Márquez a las periodistas con el ejemplo del agua. Cita una expresión de cada pasaje.','El primer párrafo de la ficha 4 sobre cómo las dos oradoras presentan a sus colectivos.'],
 's10-e1':['Amplía el mismo párrafo. Indica qué idea atribuye Márquez a Davis y para qué la trae a su respuesta. Señala las palabras que te permiten distinguir las voces.','Una explicación de la voz citada, con marcas que permiten comprobar la atribución.'],
 's10-e2':['Pide a un compañero que vuelva a las palabras que sostienen una de tus atribuciones. Precisa quién asume la idea y qué evidencia apoya esa lectura.','La ficha 4 revisada, con una atribución que mantienes o corriges y la razón de tu decisión.'],
 's11-e1':['Retoma el párrafo de la carta donde pides una decisión a la dirección. Señala qué propones, quién debe actuar y dónde está el pasaje. Si ya trabajas con otros documentos vinculados, usa el primero de ellos.','La primera pieza de la comparación, con su localizador y su propósito.'],
 's11-e2':['Transforma ese pasaje en un aviso para estudiantes de primer semestre. Indica qué deben hacer y qué información necesitan para entenderlo. Pide a un compañero que diga qué acción entendió. Si ya tienes dos piezas vinculadas, compara sus destinatarios y propósitos.','El aviso como segunda pieza y una comparación breve con la carta, apoyada en una expresión de cada texto.'],
 's12-e1':['Elige dos pasajes que respondan a la pregunta de tu expediente. Puedes retomar la comparación de la carta y el aviso, los pasajes de Sarayaku u otro corpus ya delimitado. Explica qué sostienen y examina una objeción y un límite.','Dos o tres párrafos en el desarrollo del análisis, con referencias. Si un pasaje ya está citado, remite a esa cita.'],
 's12-e2':['Con un compañero, comprueba qué palabras sostienen o ponen en duda tu comparación. Registra qué aportó cada persona y qué formulación mantienes o corriges. Conserva ese mismo comentario con la ficha.','La ficha 5 revisada y un registro del contraste en pareja.'],
 's13-e1':['Retoma un texto que ya trabajaste. Elige dos tramos, ubícalos por página, párrafo o minuto y explica qué hace cada uno en el conjunto.','Dos tramos localizables y una primera explicación de su función.'],
 's13-e2':['Vuelve a los mismos tramos. Explica cómo se pasa de una secuencia a la otra y qué cambia en lo que el lector entiende.','Una explicación ampliada de la transición entre los dos tramos.'],
 's14-e1':['Explica cómo una razón permite llegar a una conclusión en tu texto. Plantea una objeción y señala qué dato podría resolverla. Elige el hallazgo pertinente para el expediente.','El razonamiento, la objeción y la referencia al pasaje que respalda tu hallazgo.'],
 's14-e2':['Examina cómo una respuesta modifica el diálogo. Revisa la interpretación de la ficha 6 y lleva al expediente el hallazgo que responda a su pregunta. Remite a la cita si ya está incluida.','La ficha 6 revisada y la afirmación del expediente ajustada con el hallazgo.'],
 's15-e1':['Vuelve al pasaje que sostiene tu conclusión. Examina un contraejemplo o un límite y decide hasta dónde llega tu afirmación. Usa un fragmento ya analizado para preparar tu microconsigna y tu defensa.','La conclusión revisada, el motivo del cambio y un pasaje listo para enseñar y defender.'],
 's15-e2':['Guía una operación de análisis de cinco minutos en tu trío. Anota qué aportó cada persona y qué ajustarás. Si te toca defender, explica una decisión de tu informe con un pasaje que ya analizaste.','La microconsigna probada, el ajuste y, si fue tu turno, la pregunta de la defensa y tu respuesta.'],
 's16-e1':['En tu turno, expón qué sostienes, ubica el pasaje y explica por qué apoya tu decisión. Responde la pregunta del docente y anota si esa respuesta modifica el informe.','La pregunta recibida, tu respuesta y el ajuste previsto en el informe.'],
 's16-e2':['Completa la defensa si te corresponde. Muestra al docente una revisión ya hecha de las fichas 4 a 6. Ajusta tu informe con la evidencia de la defensa y comprueba las referencias y los anexos.','El expediente final individual, en hojas o PDF, por el medio indicado en clase.'],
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

const commonRubric=assessment('Rúbrica de la ficha',fichaCriteria.map(([name,description])=>[name,description,4]),'Cada criterio se califica de 0 a 4. El promedio de las seis fichas vale el 35 % del curso.');
const letterRubric=assessment('Rúbrica de la ficha 2',unitActivities[2].rubric.map(([line,points])=>{const end=line.indexOf('. ');return [line.slice(0,end),line.slice(end+2),points];}),'Se asigna una sola nota individual para la carta, el análisis de la carta del compañero y la revisión propia.');
const transferRubric=assessment('Rúbrica de la Sumativa 1',transferCriteria.map(([name,description])=>[name,description,4]),'Cada criterio se califica de 0 a 4. Esta evaluación vale el 10 % del curso.');
const groupRubric=assessment('Rúbrica de participación grupal',collaborationCriteria.map(([name,description])=>[name,description,4]),'Cada criterio se califica de 0 a 4. Se promedian el contraste en pareja de la semana 12 y la prueba en trío de la semana 15. Ese promedio vale el 25 % del curso.');
const projectRubric=assessment('Rúbrica del informe y la defensa',rubric.map(([name,percent,description])=>[name,description,percent/5]),'El informe y la defensa reciben una sola nota sobre 20. Esta evaluación vale el 30 % del curso.');

const projectGuide=`<details class="ficha-guidance"><summary>Consigna y entrega del expediente final</summary>
 <p>Presenta un informe individual después de la defensa. El cuerpo tiene 1800–2200 palabras. Estudia 2–4 documentos o episodios y trabaja con 6–10 segmentos localizables en total.</p>
 <p>Incluye nombre y título, pregunta, corpus y método, desarrollo, conclusión con límites, registro de cambios, actividad de enseñanza y referencias. Adjunta los anexos útiles. La autoevaluación puede acompañar el informe.</p>
 <p>Retoma tus fichas por número y remite a los pasajes ya citados. Para Sarayaku, distingue el pronunciamiento como objeto de análisis y la sentencia como fuente de contexto. Para estudiar tu propuesta o su revisión, puedes trabajar con las versiones de la carta y el comentario. Si afirmas qué decidió la carrera, incorpora una fuente institucional que documente esa decisión.</p>
 <h4>Defensa</h4><p>En 2 minutos, explica una decisión, ubica el pasaje y di qué muestra. En 1 minuto, responde una pregunta del docente. El último minuto se reserva para el registro y el cambio de turno. Después, ajusta el informe con la evidencia o la objeción que corresponda.</p>
 <p>Entrega el informe en hojas o PDF por el medio indicado en clase.</p></details>`;

export function activityGuide(session){
 const {id,unit,week}=session;
 const [today,deliverable]=directions[id];
 const diagnostic=week===1;
 const transfer=id==='s8-e2';
 const final=week>=15;
 const projectOnly=final||id==='s12-e1';
 const title=diagnostic?'Diagnóstico inicial':transfer?'Evaluación individual de un caso nuevo':projectOnly?'Expediente final':`Ficha ${unit} · ${activityTitles[unit]||'Transcripción y análisis de un episodio oral'}`;
 const question=diagnostic||transfer||projectOnly||unit===2?'':`<p class="caption question-example"><strong>${[3,4].includes(unit)?'Pregunta común.':'Pregunta posible.'}</strong> ${esc(questionExamples[unit])}</p>`;
 const peer=id==='s5-e1'||id==='s5-e2'?`<details class="ficha-guidance"${id==='s5-e2'?' open':''}><summary>Cinco preguntas para analizar la carta</summary><ol>${peerQuestions.map((q,i)=>`<li><strong>${esc(q)}</strong> ${esc(unitActivities[2].argumentSteps[i])}</li>`).join('')}</ol><p><a href="docs/analisis-individual-carta.pdf" download>Descargar la pauta de análisis de la carta (PDF)</a></p></details>`:'';
 const extra=id==='s6-e1'?'<p class="caption"><strong>Ejemplo de registro.</strong> Puse en negrita la propuesta y la condición «solo para revisar borradores». Mi compañera las leyó juntas y entendió cuándo se permitiría usar IA. Conservé esa presentación porque hizo visible el alcance de la medida.</p>':week===2?'<p><a class="source-link" href="docs/guia-trabajo-semana-2.pdf" download>Descargar la actividad de Drexler (PDF)</a></p>':'';
 const grade=diagnostic?'<p class="caption">El diagnóstico recibe comentarios y queda sin calificación.</p>':transfer?transferRubric:projectOnly?projectRubric:unit===2?letterRubric:commonRubric;
 const delivery=deliveryMeetings.has(id);
 const workFormat=diagnostic||transfer?'':`<p class="caption">${delivery?'Presenta tu trabajo en hojas o en un documento por el medio indicado en clase.':`Continúa ${projectOnly?'tu expediente':'la misma ficha de la unidad'} en tus hojas o en tu propio documento.`}</p>`;
 return `<div class="activity-instructions"><h3>${esc(title)}</h3><p><strong>Hoy.</strong> ${esc(today)}</p>${question}${extra}${peer}<h4>${delivery?'Qué presentas':'Al terminar esta clase'}</h4><p>${esc(deliverable)}</p>${workFormat}${projectOnly||projectMeetings.has(id)?projectGuide:''}${grade}${id==='s12-e2'||id==='s15-e2'?groupRubric:''}</div>`;
}
