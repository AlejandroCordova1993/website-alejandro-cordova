import {unitActivities} from './activities.js';
export const course={
 title:'Análisis del discurso',
 code:'FLP06PEC07',
 subtitle:'Perspectivas críticas · Laboratorio de análisis',
 teacher:'Alejandro Córdova',
 institution:'Universidad Central del Ecuador',
 faculty:'Facultad de Filosofía, Letras y Ciencias de la Educación',
 career:'Pedagogía de la Lengua y la Literatura',
 level:'Sexto semestre · Formación docente',
 hours:{contact:32,practice:16,autonomous:48},
 projectWords:[1800,2200],
 outcomes:[
  'Analiza la configuración discursiva a través de la cual se expresan los diferentes grupos culturales en un contexto específico de manera crítica.',
  'Reconoce la interacción de la intención-interpretación de las distintas prácticas discursivas de forma argumentada.'
 ],
 capabilities:[
  ['C1','Domina los contenidos específicos de la asignatura de Lengua y Literatura y utiliza la lengua como medio de expresión y transformación social.'],
  ['C2','Produce textos orales y escritos con coherencia y cohesión para develar la realidad social a través de actividades de investigación y difusión.'],
  ['C10','Expresa un pensamiento crítico con respecto a las posturas teóricas y socioculturales hegemónicas.']
 ]
};
export const units=[
 {id:1,title:'Hablar y tomar la palabra',official:'El discurso oral',weeks:[1,3],question:'¿Cómo se construye una intervención y quién puede intervenir?',intro:'Comenzamos con discurso, análisis del discurso y un diagnóstico. Después analizamos una realización oral situada: participantes, turnos, palabras, pausas y cuerpo. Una transcripción es una decisión metodológica; conserva algunas dimensiones y deja fuera otras.',resources:['guia-fundamentos','guia-1','drexler','caldiz','calsamiglia','pastene'],concepts:['discurso','analisis-discurso','enunciado','enunciacion','paraverbal','polifonia'],minimums:[['U1.1','Enunciación oral'],['U1.2','Elementos no verbales'],['U1.3','Elementos paraverbales'],['U1.4','Características lingüístico-textuales']],prompts:['¿Qué destinatarios hay en la escena y en su publicación?','¿Qué decisión de transcripción afecta tu lectura?','¿El gesto se observó o se atribuyó a partir de las palabras?'],alerts:['Una conversación narrada no es una grabación de aquella conversación.','Un turno largo puede relacionarse con el género; su longitud no demuestra por sí sola dominación.','El subtítulo no registra automáticamente prosodia, reparación o gesto.']},
 {id:2,title:'Escribir y representar',official:'El discurso escrito',weeks:[4,6],question:'¿Cómo construimos una posición y representamos a otras personas al escribir?',intro:'Escribimos una carta abierta, analizamos la de un compañero y revisamos la propia. Estudiamos desde qué voz hablamos, cómo nombramos a las personas y qué responsabilidades, conocimientos y acciones les atribuimos. Las razones y la organización visual orientan la lectura.',resources:['guia-2','unesco-ia','becas','agencia','calsamiglia','escandell','van-dijk','kress'],concepts:['agencia','modalidad','inferencia','macroestructura','composicion'],minimums:[['U2.1','Enunciación escrita'],['U2.2','Aspectos psicológicos de escritura y lectura'],['U2.3','Elementos no verbales del escrito'],['U2.4','Características lingüístico-textuales']],prompts:['Señala la posición que defiende la carta y a quién pide actuar.','Relaciona una forma de nombrar a un grupo con el papel que le atribuye el texto.','Explica una decisión de revisión a partir de la lectura del compañero.'],alerts:['Cada comentario se apoya en palabras concretas del escrito.','El lector puede reconocer la posición del autor y sostener otra.','Una voz colectiva necesita explicar a quiénes incluye.']},
 {id:3,title:'Situar y explicar',official:'El contexto discursivo',weeks:[7,8],question:'¿Qué contexto necesitamos y cómo lo documentamos?',intro:'La pregunta guía qué información contextual buscamos. Distinguimos situación, institución, historia y conocimiento, y elegimos el enfoque que permite explicar el problema investigado.',resources:['guia-3','sarayaku','sentencia-sarayaku','becas','calsamiglia','pardo','wodak','fairclough','van-dijk'],concepts:['contexto','practica','triangulacion','reflexividad'],minimums:[['U3.1','Aproximaciones y dimensiones del contexto']],prompts:['¿Ese dato cambia la interpretación o es información decorativa?','¿Qué diferencia hay entre publicación, circulación y recepción?','¿Puedes explicar por qué este método responde a tu pregunta?'],alerts:['Una fecha coincidente no establece una relación causal.','El contexto formal de van Dijk 1980 y sus modelos contextuales posteriores no son la misma formulación.','El análisis de un documento no acredita una práctica social completa sin otros datos.']},
 {id:4,title:'Voces y posiciones',official:'Las personas del discurso',weeks:[9,10],question:'¿Quién habla, quién es citado y desde qué posición?',intro:'Reconstruimos la responsabilidad de las palabras y los puntos de vista. Una cita, una negación o un discurso referido pueden poner en relación perspectivas sin que todas pertenezcan a quien escribe.',resources:['guia-4','menchu','marquez','becas','calsamiglia','escandell','wodak'],concepts:['persona','polifonia','discurso-referido','ethos'],minimums:[['U4.1','Persona en el texto'],['U4.2','Polifonía']],prompts:['¿Qué expresión identifica al colectivo en este pasaje?','¿Quién se responsabiliza de esta proposición?','¿Una voz recibe palabra, reconocimiento o ambas cosas?'],alerts:['Polifonía no significa contar personas físicamente presentes.','Citar una proposición no implica sostenerla.','Una negación puede evocar una perspectiva sin identificar a un hablante empírico.']},
 {id:5,title:'Géneros y circulación',official:'Géneros y tipos de textos',weeks:[11,12],question:'¿Qué puede decirse en este género y qué cambia al circular?',intro:'Relacionamos forma, propósito, esfera social y destinatarios. Seguimos transformaciones entre documentos o medios solo cuando hay evidencia de vínculo; una semejanza temática es otro tipo de relación.',resources:['guia-5','becas','calsamiglia','rajewsky','kress','fairclough'],concepts:['genero','secuencia','recontextualizacion','intermedialidad'],minimums:[['U5.1','Géneros y tipos de textos']],prompts:['¿Qué práctica social hace reconocible este género?','¿La relación entre los documentos está documentada o propuesta?','¿Cambió el medio, el modo, el soporte o solamente el formato?'],alerts:['Un afiche, una captura y un guion no son automáticamente tres productos audiovisuales.','Intertextualidad, combinación y transposición mediales tienen alcances diferentes.','La adaptación didáctica no es una comunicación oficial de la institución.']},
 {id:6,title:'Organizar, argumentar y enseñar',official:'La organización textual',weeks:[13,16],question:'¿Cómo se sostiene un análisis y se transforma en enseñanza?',intro:'Describimos secuencias y reconstruimos relaciones entre premisas y conclusiones. El expediente final articula evidencia, teoría, contexto, objeción y revisión, y permite enseñar una operación analítica.',resources:['guia-6','becas','bolivar','calsamiglia','wodak','pastene'],concepts:['secuencia','argumentacion','topos','dialogo','reflexividad'],minimums:[['U6.1','Narración'],['U6.2','Descripción'],['U6.3','Argumentación'],['U6.4','Explicación'],['U6.5','Diálogo']],prompts:['¿Una explicación causal se está tratando como una justificación moral?','¿Qué dato obligaría a restringir tu conclusión?','¿La actividad enseña a investigar o exige repetir tu interpretación?'],alerts:['Un topos requiere reconstruir una inferencia; no equivale a una palabra frecuente.','Un género puede contener varias secuencias.','El diálogo representado y la interacción observada requieren evidencias distintas.']}
];
for(const u of units){const activity=unitActivities[u.id];u.product=activity.product;u.task=activity.material+' '+activity.steps.map(([,text])=>text).join(' ');}
export const unitById=Object.fromEntries(units.map(u=>[u.id,u]));
export const unitForWeek=week=>units.find(u=>week>=u.weeks[0]&&week<=u.weeks[1]);
export const milestones=[{week:7,title:'Delimitar el problema',fields:['question','corpus'],description:'Delimita una pregunta y selecciona 2–4 documentos o episodios que permitan responderla.'},{week:8,title:'Justificar el método',fields:['method'],description:'Retoma de la ficha 3 el enfoque y el dato que ayudan a responder la pregunta del informe.'},{week:12,title:'Construir el argumento',fields:['argument'],description:'Relaciona evidencias de las fichas en el argumento del informe y examina una objeción.'},{week:16,title:'Revisar y enseñar',fields:['revision','mediation','defense'],description:'Revisa el informe, convierte un fragmento ya analizado en una consigna y defiende una decisión con su evidencia.'}];
export const evaluation=[
 ['Formativa individual',35,'Promedio de las seis fichas sobre 20. En la semana 8 elige una revisión de las fichas 1 a 3 y en la semana 16 una de las fichas 4 a 6. El docente comenta tu progreso a partir de las versiones y el motivo que ya guardaste en cada ficha.'],
 ['Formativa grupal',25,'Promedio de dos momentos de colaboración. En la semana 12, clase 2, registra el intercambio en pareja en «Qué cambió y por qué» de la ficha 5. En la semana 15, clase 2, recoge la prueba en trío en «Actividad de enseñanza» del expediente. En cada caso se valora qué aportaste al grupo.'],
 ['Sumativa 1',10,'Análisis individual de un caso nuevo en la semana 8, clase 2.'],
 ['Sumativa 2',30,'Informe individual del expediente y defensa, semanas 15–16.']
];
export const fichaCriteria=[
 ['Pregunta y fragmento','Trabajas con una pregunta concreta y eliges un pasaje que te permite responderla.'],
 ['Observación y fuente','Describes una marca que otro lector puede comprobar e indicas dónde encontrarla.'],
 ['Explicación discursiva','Usas un concepto del curso para explicar qué hace el discurso en esa situación.'],
 ['Contraste y revisión','Consideras otra lectura o un comentario y explicas con evidencia qué mantienes o cambias.'],
 ['Claridad y atribución','Organizas tus ideas, identificas las palabras ajenas y citas las lecturas que usaste.']
];
export const collaborationCriteria=[
 ['Aporte verificable','Compartes un pasaje, una observación o una decisión que el grupo puede comprobar.'],
 ['Escucha e intercambio','Escuchas al compañero, pides o das aclaraciones y respetas los turnos.'],
 ['Comentario útil','Señalas unas palabras o una dificultad concreta y sugieres cómo mejorar.'],
 ['Decisión fundamentada','Explicas qué mantuviste o cambiaste a partir del intercambio.'],
 ['Registro de participación','En el apartado de la actividad se reconoce quién participó, qué aportó y qué decidieron.']
];
export const transferCriteria=[
 ['Respuesta al problema','Das una interpretación que responde a la pregunta del caso.'],
 ['Evidencia textual','Ubicas los pasajes y describes las marcas que apoyan tu lectura.'],
 ['Categoría y contexto','Usas un concepto del curso y un dato del caso para explicar un pasaje.'],
 ['Alternativa y alcance','Consideras otra explicación y precisas hasta dónde llega tu interpretación.'],
 ['Argumentación clara','Conectas las observaciones con tu conclusión e identificas las palabras y fuentes que utilizas.']
];
export const rubric=[
 ['Problema y corpus',15,'Delimita la pregunta y explica por qué elegiste materiales que otro lector puede identificar.'],
 ['Descripción y evidencia',30,'Indica dónde están los pasajes y qué observaciones sostienen el análisis.'],
 ['Teoría y contexto',25,'Usa conceptos y datos de contexto documentados para explicar qué hace el discurso en esa situación.'],
 ['Contraste y límites',15,'Examina una interpretación alternativa y un contraejemplo o límite. Explica qué sostienes después de revisarlos.'],
 ['Escritura y enseñanza',15,'Construye un argumento coherente, atribuye las fuentes y diseña una microconsigna para practicar una operación de análisis.']
];
