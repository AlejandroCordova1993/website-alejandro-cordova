import {unitWork,revisedClasses} from './unit-work.js';
// Instructions use the existing note fields and records; no additional assignments.
export const activityTitles={2:'Escribir y representar: una carta abierta',...Object.fromEntries(Object.entries(unitWork).map(([id,work])=>[id,work.title]))};
export const questionExamples={
 1:'¿Cómo distingue Drexler sus propias palabras de las que atribuye a Joaquín Sabina?',
 2:'¿Cómo presenta el artículo 3 los criterios para distribuir las becas?',
 3:unitWork[3].question,
 4:unitWork[4].question,
 5:unitWork[5].question,
 6:unitWork[6].question
};
export const unitActivities={
 1:{
  material:'Corpus común: la charla de Jorge Drexler enlazada en esta unidad, episodio 00:39–01:47 (68 segundos). Conserva ese episodio durante las cuatro clases de la ficha 1. Si el docente indica otro registro de taller, continúa con ese registro y sus tiempos.',
  product:'Ficha 1: episodio oral identificado, transcripción breve, observaciones de voz y, cuando el registro lo permite, de cuerpo; interpretación y revisión justificada.',
  steps:[
   ['Observar y escribir una pregunta','En la primera clase oral, observa la charla completa. Después de la demostración del docente, escribe una pregunta provisional en «Pregunta de la ficha». Trabaja con el episodio común 00:39–01:47 y elige dentro de él un fragmento que ayude a responderla. Anota participantes y situación. Retoma el mismo episodio en las siguientes clases.'],
   ['Transcribir y guardar','Transcribe solo 20–30 segundos dentro del episodio. Escribe la transcripción y la leyenda en «Fragmento o descripción observable». En «Localizador» anota los dos intervalos: episodio observado y fragmento transcrito. Usa solo las marcas que hayas comprobado con la escucha; por ejemplo, [pausa] para una pausa audible. Completa la fuente y pulsa «Añadir evidencia». Comprueba que aparezca entre tus evidencias guardadas.'],
   ['Registrar lo perceptible','Escucha y observa el episodio. Registra dos recursos de voz, como pausa, énfasis, cambio de timbre o risa, y uno no verbal, como gesto o mirada, con sus intervalos. Usa una entrada de evidencia por recurso. Si tu registro solo tiene audio, indica que no permite observar el cuerpo y no inventes el gesto.'],
   ['Interpretar y contrastar','En «Mi argumento», relaciona las marcas con la situación y explica qué función podrían cumplir. Propón otra explicación plausible sobre las mismas marcas. En la semana 3, usa Caldiz para justificar o corregir las marcas del mismo episodio. Pide a un compañero volver al intervalo y comprobar la descripción.'],
   ['Revisar la ficha','En «Interpretación revisada», indica qué lectura sostienes después del contraste; en «Qué cambió y por qué», señala el dato o la objeción que motivó la decisión. Distingue el público de la charla del diálogo pasado que Drexler narra.']
  ],
  questionHelp:`Elige un recurso que puedas observar en el episodio e indica dónde aparece. Ejemplo: «${questionExamples[1]}».`,
  argumentHelp:"Escribe en párrafos o en una tabla siguiendo estos pasos. Si ya habías escrito una explicación en una evidencia, úsala como apoyo; no hace falta copiarla otra vez.",
  contextHelp:"Describe la situación del episodio una sola vez: quién habla, a quién, dónde y con qué fuente lo sabes. Si ya la guardaste con la transcripción, deja vacío este campo en las demás evidencias del mismo episodio. Si usas Drexler, distingue la charla actual del diálogo pasado que cuenta.",
  argumentSteps:["Di qué fragmento de la charla o del intercambio vas a explicar y entre qué minutos ocurre. Señala las evidencias que usarás; no hace falta copiar otra vez toda la transcripción.", "Relaciona las palabras con dos recursos de voz, como pausa o énfasis. Retoma también la característica verbal registrada —cita, marcador o forma personal— y explica qué aporta. Añade un gesto o una mirada si el registro permite verlo. Si solo tiene audio, escribe ese límite.", "Explica qué podría hacer cada recurso en esa situación. Di qué palabras, sonidos o imágenes apoyan tu explicación y dónde encontrarlos.", "Cuando uses un concepto de la teoría, explica cómo te ayuda y cita el autor o lectura. En la clase sobre marcas de voz, usa Caldiz para justificar o corregir lo ya registrado.", "Propón otra explicación de las mismas marcas. Di qué dato necesitas para elegir entre las dos y qué no puedes afirmar todavía.", "Si usas Drexler, distingue lo que ocurre ante su público del diálogo pasado que él cuenta. Si elegiste un intercambio del taller, identifica a sus participantes."],
  reviewFocus:"Vuelve a escuchar o mirar cada pausa, énfasis o gesto. Comprueba su intervalo. Explica qué respuesta resiste mejor la comparación y por qué; las dos deben hablar de las mismas marcas."
 },
 2:{
   "material": "Tu carta y la de un compañero. Tema común: las condiciones para usar IA en los trabajos universitarios. La carta se dirige a la dirección de la carrera y está pensada también para la comunidad estudiantil. La presentación de UNESCO en español ofrece un apoyo para formular tu posición; el reglamento de becas sirve como ejemplo explicado en la teoría.",
   "product": "Una carta abierta de 350–500 palabras, tu análisis individual del discurso de la carta de un compañero y una versión propia revisada con tres decisiones explicadas.",
   "steps": [
     [
       "Escribir · semana 4",
       "Expón tu tesis sobre el uso de IA y las condiciones que propones. Da dos razones y explica cómo cada una apoya tu tesis. Incluye un apoyo verificable y responde a una objeción. Decide desde qué posición hablas, cómo nombras a las personas y qué acción propones. Conserva el primer borrador."
     ],
     [
       "Leer al compañero · semana 5",
       "Intercambien borradores y lean antes de conversar. En la primera clase, identifica el tema, resume la tesis y marca palabras o expresiones que orienten tu lectura. En la segunda clase responde las cinco preguntas con las palabras de la carta que sustenten tus interpretaciones. Entrega tu análisis individual al docente. Para cerrar, comparte con el autor un hallazgo y las palabras que te llevaron a esa lectura."
     ],
     [
       "Revisar · semanas 5 y 6",
       "Reúne tu borrador y los comentarios que recibiste sobre tu carta. Si «Versión final de mi carta» está vacía, copia allí el texto de «Borrador de mi carta». Si ya empezaste la versión final, continúa esa misma. En papel, trabaja sobre una copia. Lee cada comentario junto al pasaje que menciona y decide qué conservar o cambiar."
     ]
   ],
   "questionHelp": "Conserva aquí la pregunta que escribiste sobre el reglamento en el trabajo anterior.",
   "argumentHelp": "Conserva o consulta tu análisis anterior del reglamento.",
   "contextHelp": "Identifica el documento, su autor y versión. Para una carta, indica también a quién se dirige.",
   "peerTopics": ["Quién habla y cómo representa a los participantes", "Qué postura adopta el autor", "Cómo se sostiene la tesis", "Qué orientación ideológica se puede sostener con la carta", "Qué relaciones de poder se pueden inferir"],
   "argumentSteps": [
     "Observa cómo se presenta el autor (enunciación), cómo nombra y caracteriza a los participantes (representación discursiva) y a quién atribuye la acción (agencia). En «Como delegada, pido que la dirección publique los criterios», la autora habla como representante de su grupo. Le pide a la dirección que actúe.",
     "Elige una expresión de modalidad o un acto de habla. En «La carrera debería permitir la revisión de borradores», «debería» presenta la medida como una recomendación. En «Me comprometo a explicar cómo usé la IA», quien escribe asume personalmente una responsabilidad. Apoya tu lectura en las palabras que te orientaron.",
     "Elige una razón y explica cómo apoya la tesis. Si el vínculo está implícito, señala qué palabras te permitieron inferirlo. En «Cada docente pide algo distinto. Acordemos una pauta común», el contraste entre «distinto» y «común» me lleva a entender que la pauta ayudaría a saber qué criterio se aplicará a mi trabajo.",
     "Elige las palabras o expresiones que necesites para explicar qué valores defiende la carta y qué presenta como justo o deseable. Si los indicios son insuficientes o contradictorios, explica por qué.",
     "Identifica quién puede proponer, decidir, autorizar o cuestionar una medida y a quién afecta. Cita las expresiones que sustentan tu inferencia. Por ejemplo, «podemos sugerir cambios» y «el consejo tendrá la última palabra» distinguen la capacidad de proponer de la autoridad para decidir."
   ],
   "reviewFocus": "Explica tres decisiones de revisión de tu carta. Una recoge la prueba de presentación con el compañero.",
   "rubric": [["Análisis individual de la carta del compañero. Cinco respuestas de análisis, 3 puntos cada una. En cada respuesta se valora con 1 punto la selección y ubicación de las palabras pertinentes, con 1 punto la aplicación del concepto y con 1 punto la explicación de cómo esas palabras sustentan la conclusión. Puedes justificar por qué los indicios son insuficientes.",15],["Carta situada. Identifica el destinatario, formula una tesis y desarrolla dos razones que la sostienen.",2],["Apoyo y organización. Integra un apoyo verificable y responde a una objeción de modo que el lector pueda seguir la propuesta.",1],["Revisión de la carta propia. Justifica tres decisiones con pasajes, comentarios y conceptos. Una recoge la prueba de presentación.",2]],
   "aiHelp": "Durante la revisión puedes pedir a una IA dos comentarios sobre pasajes de tu carta usando esta rúbrica. Contrástalos con la lectura del compañero. En tus tres decisiones indica qué aceptas, adaptas o rechazas y por qué; si la usaste, anota la herramienta."
 },
 ...Object.fromEntries(Object.entries(unitWork).map(([id,work])=>{
  const unit=Number(id);
  const weeks={3:[7,8],4:[9,10],5:[11,12],6:[13,14]}[unit];
  const phases=Object.entries(revisedClasses).filter(([key])=>{
   const week=Number(key.slice(1,key.indexOf('-')));
   return week>=weeks[0]&&week<=weeks[1];
  });
  return [id,{
   material:phases[0][1].read,
   product:work.product,
   steps:phases.map(([key,phase])=>['Semana '+key.slice(1,key.indexOf('-'))+', clase '+key.at(-1),phase.today]),
   questionHelp:work.question,argumentHelp:work.product,
   contextHelp:'Indica la fuente y el localizador de los pasajes que usas.',
   argumentSteps:work.rubric.map(([,description])=>description),
   reviewFocus:'Indica qué conservas o corriges y apóyate en una referencia del texto.',
   rubric:work.rubric.map(([label,description,points])=>[label+'. '+description,points]),
   aiHelp:work.ai
  }];
 }))

};
