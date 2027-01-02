import {foundations,distinctions} from './foundations.js';
// Exposition accompanies an existing agenda block; it adds no assignments or minutes.
// Examples identify their source; explanations accompany the existing course corpus.
const topic=(block,title,explanation,points,example,reading,prompt,source,lesson,extra={})=>({block,title,explanation,points,example,reading,prompt,source,lesson,...extra});
export const classContent={
 's1-e1':[
  ...foundations.map(item=>({...item,block:0})),
  {block:0,title:'El concepto de discurso en cinco autores',explanation:'Estos cinco autores hacen preguntas distintas sobre el [[discurso|discurso]]. Estudian la enunciación, el diálogo, la formación histórica del saber, la práctica social y la relación entre discurso, conocimiento y sociedad. Mira primero la tabla. Abre cada autor cuando necesites su definición y un ejemplo.',perspectives:true,points:[],source:'guia-fundamentos'},
  topic(2,'Observar antes de atribuir intención','Separa lo que dicen las palabras, lo que sabes de la situación y lo que supones. Para hablar de la intención de alguien hacen falta más datos que una frase.',
   [
    'Al tomar notas, distingue tres cosas: qué palabras aparecen o faltan, qué datos conoces de la situación y qué explicación propones.',
    'Ante «Se canceló la reunión» caben varias explicaciones. Quizá el responsable figura en el encabezado del correo, y eso se comprueba en el [[cotexto|cotexto]]. Quizá los avisos breves cuentan el hecho y omiten quién decidió, y eso se comprueba con otros avisos de la misma oficina.',
    'Anota qué rasgo observas. Así podrás corregir tu lectura si aparecen datos nuevos.'
   ],
   '«Se canceló la reunión».','La frase presenta la cancelación como un hecho y no nombra a quien la decidió. Para explicar esa omisión hay que revisar el documento completo y cómo suelen escribirse esos avisos. Con la frase sola no se puede afirmar que alguien quiso ocultar algo.',
   '¿Qué parte de tu afirmación puede comprobar otro lector directamente en la oración?','guia-2',4,{answer:'Que la oración no nombra a quien canceló la reunión. El motivo de esa ausencia es una hipótesis.'})
 ],
 's1-e2':[
  {...distinctions,block:1,example:null,cafeExample:true},
  topic(1,'Cuatro operaciones del análisis','Al analizar un texto haces cuatro cosas distintas: observar, inferir, explicar y valorar. Si las separas, cualquiera puede ver en qué se apoya cada afirmación.',
   [
    'Observar es señalar palabras que están o faltan en el texto. Cualquier lector puede comprobarlo. Inferir es deducir algo nuevo al unir esas palabras con lo que sabes de la situación.',
    'Explicar es proponer por qué el texto se formuló así y con qué pruebas. Valorar es juzgar si cumple su propósito, diciendo qué criterio usas.'
   ],
   'Aviso B del diagnóstico: «Se suspendieron las becas de cuarenta estudiantes».','Observar: el aviso dice «Se suspendieron» y no nombra a quien tomó la decisión. Inferir: entiendo que esos estudiantes tenían una ayuda y que ahora se interrumpe; la resolución permitiría comprobar su alcance. Explicar: quizá se omite al responsable porque ya aparece en otra parte del documento; habría que leerlo completo. Valorar: como aviso aislado para saber ante quién reclamar, ofrece información insuficiente; el criterio es que identifique al órgano al que dirigirse.',
   'Distingue lo que puedes comprobar en el aviso, lo que interpretas y los datos que necesitas para sostenerlo.','guia-3',0),
  topic(4,'El contexto pone a prueba una lectura','Al añadir el [[cotexto|cotexto]] o datos nuevos, una [[hipotesis|hipótesis]] gana o pierde apoyo. A veces aparece quien faltaba. Otras veces queda claro qué dato hay que buscar.',
   [
    'El cotexto son las palabras que rodean al fragmento dentro del mismo documento.',
    'El [[contexto|contexto]] añade la institución, la situación y los conocimientos compartidos. Anota si cada pista viene del propio texto o de una fuente externa.'
   ],
   'Versión 1: «El comité adoptó la medida. Se canceló la reunión». Versión 2: «Se canceló la reunión» como aviso aislado.','En la primera versión hay un candidato recuperable en el cotexto, el comité. En la segunda falta ese dato. Ninguna de las dos demuestra por sí sola una finalidad de ocultamiento.',
   '¿Qué cambió en la evidencia y qué sigue siendo una hipótesis?','guia-3',0,{answer:'En la versión 1 se puede pensar que decidió el comité. En la versión 2 no se sabe. Que alguien quisiera ocultar al responsable sigue siendo una hipótesis en ambas.'})
 ],
 's2-e1':[
  {
    "block": 0,
    "title": "Enunciar construye una situación",
    "explanation": 'Al hablar, alguien se dirige a otras personas en un momento y un lugar. Ese acto es la [[enunciacion|enunciación]] oral, y sigue las reglas de un género.',
    "points": [
    'En la charla de Jorge Drexler hay tres situaciones: la conferencia ante el público de TED, la conversación pasada que cuenta y la difusión posterior del video.',
    'Busca las marcas de [[deixis|deixis]], es decir, las palabras que señalan personas, tiempos y lugares. Di también qué [[acto-habla|acto de habla]] realiza la intervención. Después escucha qué respuesta provoca.',
    'Antes de transcribir, anota el asunto del fragmento y la idea principal que sostiene el orador.'
   ],
    "example": "En un taller: «Hoy les propongo revisar nuestra primera explicación».",
    "reading": '«Hoy», «les» y «nuestra» construyen tiempo, destinatario y pertenencia. Para saber a qué día y a qué personas se refieren hay que conocer esa clase. «Propongo» formula una invitación. Solo la respuesta del grupo muestra si la acepta.',
    "prompt": "¿Qué participantes pertenecen a la escena observada y cuáles aparecen solo dentro del relato?",
    "source": "calsamiglia",
    "lesson": 0,
    answer:'En la escena observada están Drexler y el público de TED. Joaquín Sabina aparece dentro del relato.'
  },
  {
    "block": 2,
    "title": "Transcribir implica seleccionar",
    "explanation": 'Transcribir es elegir. Según tu pregunta decides qué rasgos de la voz anotas. Una leyenda breve permite que otros los comprueben.',
    "points": [
    'Compara los subtítulos con la grabación. La puntuación de un subtítulo es una decisión de escritura que debe contrastarse con el audio.',
    'La leyenda precisa qué representa cada marca y la escucha decide dónde corresponde. En el taller usamos tres: [pausa], [énfasis: palabra] e [inaudible]. En el énfasis, indica si oyes mayor duración, altura o fuerza.',
    'Una marca deja constancia de lo que se oye. Explicar su posible función requiere las palabras próximas y la continuación del intercambio.'
   ],
    "example": "«No [pausa] aceptamos esa explicación».",
    "reading": 'La marca [pausa] señala una interrupción breve después de «no». Para saber si marca contraste, énfasis o respiración hay que escuchar el audio y examinar las palabras cercanas.',
    "prompt": "¿Qué dimensión necesita tu pregunta y qué queda fuera de esta transcripción?",
    "source": "calsamiglia",
    "lesson": 2
  }
 ],
 's2-e2':[
  {
    "block": 1,
    "title": "Palabras, voz y cuerpo",
    "explanation": 'Al hablar en público, las palabras, la voz y el cuerpo trabajan juntos. Señalan a qué nos referimos, destacan ideas y mantienen el contacto con la audiencia.',
    "exampleFirst": true,
    "points": [
    'Usa esta partitura como modelo para tu ficha 1. Si anotas los intervalos exactos, podrás comprobar qué pausa o gesto coincide con cada palabra.',
    'Para describir la voz, nombra lo que se oye: [[nivel-tonal|altura tonal]], [[contorno-entonativo|contorno entonativo]], [[intensidad|intensidad]], timbre o pausa. «Tono seguro» ya es una interpretación.',
    'Para describir el cuerpo, anota primero el movimiento, como una mirada, un gesto o una postura. Después propón su función y comprueba qué ocurre a continuación.'
   ],
    "example": "«Esa es mi propuesta», acompañada de una pausa y de una mirada al público al cerrar la frase.",
    "reading": 'La transcripción de palabras permite examinar la formulación. El audio permite comprobar la pausa y el video, la mirada. Las tres se relacionan conservando intervalos. Solo la continuación muestra si alguien responde.',
    "prompt": "¿Qué observación cambia si dispones solo de audio?",
    "source": "calsamiglia",
    "lesson": 1,
    answer:'La mirada al público ya no se puede comprobar. Las palabras y la pausa sí.'
  },
  {
    "block": 5,
    "title": "El género organiza la intervención",
    "explanation": 'El género influye en quién habla y durante cuánto tiempo. En una conferencia habla sobre todo una persona. En un seminario o en una conversación los turnos cambian con frecuencia.',
    "points": [
    'Heteroselección: quien habla elige al siguiente con un nombre o una pregunta dirigida. Autoselección: alguien empieza sin ser elegido. Las miradas y las pausas suelen abrir el cambio de turno.',
    'Para explicar la participación interesa la secuencia completa y las posibilidades de responder. Conviene examinar oportunidades negadas o intervenciones que se impiden, además de la duración del turno.',
    'Distingue el intercambio real de la sala y el diálogo pasado que cuenta el conferencista.'
   ],
    "example": "Un docente explica durante cinco minutos; después abre preguntas y retoma una objeción.",
    "reading": 'Al abrir las preguntas, el docente permite responder. Además retoma una objeción. Para afirmar que restringe la participación habría que encontrar intervenciones impedidas u oportunidades negadas. Contar los minutos que habló no basta.',
    "prompt": "¿Qué evidencia mostraría una restricción de participación en este género?",
    "source": "guia-1",
    "lesson": 4,
    answer:'Un momento en que alguien intenta intervenir y se lo impiden, o una oportunidad de responder que se niega.'
  }
 ],
 's3-e1':[
  {
    "block": 1,
    "title": "Una marca de voz necesita contraste",
    "explanation": 'Una misma palabra puede cumplir funciones distintas según cómo se dice. Para saber qué hace la voz, compara el fragmento con lo que viene antes y después.',
    "points": [
    'Sigue el procedimiento del ejemplo 18 de Caldiz. Ubica la [[unidad-tonal|unidad tonal]] del [[marcador-discursivo|marcador discursivo]] que elegiste. Describe si la melodía sube, baja o se sostiene, es decir, su [[contorno-entonativo|contorno]]. Compáralo con el [[nivel-tonal|nivel tonal]] en que empieza lo que sigue.',
    'En «ESTA es mi propuesta», la primera sílaba suena más larga y más alta. Esa [[prominencia|prominencia]] puede contrastar la propuesta con otras ya mencionadas o destacarla al presentarla. Las frases cercanas ayudan a decidir.',
    'En tu ficha, cada apoyo cumple un papel. La leyenda explica cómo anotaste lo que oíste. El estudio de Caldiz respalda la función que atribuyes a la voz.'
   ],
    "example": "«Bueno, pasemos al siguiente punto» frente a «Bueno, volvamos a la propuesta».",
    "reading": 'Las palabras que siguen a «bueno» muestran si se avanza a un tema nuevo o se vuelve a uno anterior. Al escuchar los dos tramos puedes comprobar si el nivel tonal cambia y acompaña esa transición.',
    "prompt": "¿Qué hallazgo en el audio te obligaría a cambiar tu interpretación del marcador?",
    "source": "caldiz",
    "lesson": 5,
    answer:'Por ejemplo, que después del marcador siguiera el mismo tema sin cambio de nivel tonal. Habría que revisar la idea de que anuncia una transición.'
  }
 ],
 's3-e2':[
  {
    "block": 1,
    "title": "Revisar es cambiar una afirmación con razones",
    "explanation": 'Revisar un análisis oral es volver a la grabación y comprobar cada afirmación. A veces se corrige la descripción. Otras veces se corrige la interpretación.',
    "exampleFirst": true,
    "points": [
    'Empieza por la descripción. Si anotaste «sube el tono» y la voz sonaba más fuerte, escribe «aumenta la intensidad».',
    'Después revisa la función. Apóyate en las palabras cercanas, como un contraste o un conector. Evita atribuir emociones sin indicios. Conserva tu borrador para mostrar qué dato motivó el cambio.'
   ],
    "example": "Registro: «La propuesta tiene dos ventajas: reduce el costo y acorta el plazo. [pausa] En cuanto a sus límites, requiere personal especializado». Primera lectura: «la pausa expresa inseguridad». Revisión: «la pausa coincide con el paso de ventajas a límites y puede ayudar a delimitarlo».",
    "reading": 'La revisión distingue las palabras y la pausa. «Ventajas» y «límites» respaldan el cambio de subtema. La pausa también puede servir para respirar, y la revisión dice qué contraste faltaría.',
    "prompt": "¿Qué dato justificó el cambio y qué evidencia todavía falta?",
    "source": "guia-1",
    "lesson": 4,
    answer:'El paso de «ventajas» a «límites» justificó el cambio. Falta comparar esta pausa con otras del mismo hablante.'
  }
 ],
 's4-e1':[
  topic(1,'Escribir y representar una posición','Al planificar, escribir y revisar la carta abierta, quien firma asume la propuesta y señala quién puede actuar. También presenta de cierta manera a los demás. Eso es la [[representacion|representación discursiva]].',
   [
    'Organiza la carta con cinco elementos: un destinatario, una [[tesis|tesis]] acotada, dos [[razon-argumentativa|razones]], un [[apoyo-argumentativo|apoyo]] verificable, como la guía de la UNESCO, y una [[objecion|objeción]] con su respuesta.',
    'Decide desde qué voz firmas. «Como estudiante, propongo…» presenta una iniciativa individual. «Los estudiantes exigimos…» habla por un colectivo, y conviene justificar esa representación.'
   ],
   'En el ejemplo de la lectura previa, un estudiante propone autorizar la IA solo para revisar borradores, cuando pueda justificar los cambios. Se apoya en la orientación de la UNESCO centrada en las personas. Ante el riesgo de aceptar sugerencias sin comprenderlas, propone conservar el borrador y documentar tres decisiones.',
   'Cada razón une la medida con un propósito de aprendizaje. La respuesta a la objeción añade condiciones a la tesis. Puedes defender otra postura con el mismo cuidado.',
   'Reconoce en el ejemplo la propuesta, sus razones y las responsabilidades que atribuye a cada participante.','calsamiglia',5,{answer:'Propone autorizar la IA para revisar borradores. Sus razones son que comparar formulaciones mejora la claridad y que explicar los cambios permite evaluarlos. La dirección decide y el estudiante se compromete a justificar sus cambios.'}),
  {
    "block": 1,
    "title": "La modalidad en una carta abierta",
    "explanation": 'La [[modalidad|modalidad]] muestra la postura de quien escribe. Con valor deóntico regula acciones: obliga, permite o recomienda. Con valor epistémico expresa certeza o duda. Con valor apreciativo o valorativo califica un hecho.',
    "points": [
    '«La dirección debería acordar criterios para usar IA» recomienda una medida. Es deóntica, y «debería» la suaviza por [[cortesia|cortesía verbal]].',
    '«Es posible que ya exista un borrador» plantea una hipótesis. Es epistémica.',
    '«Criterios arbitrarios» y «pautas necesarias» valoran una situación. Son valorativas.',
    'Estas formas también muestran relaciones de [[poder-discursivo|poder]]. Una estudiante solicita o recomienda. Un reglamento impone obligaciones.'
   ],
    "exampleSummary": "Ejemplo de contraste · Cómo expresa una obligación el Reglamento de Becas de la UCE",
    "example": "«Se deberá destinar el 65% de las becas para excelencia académica y el 35 % por vulnerabilidad».",
    "reading": '«Se deberá destinar» establece una obligación institucional (modalidad deóntica). El artículo reparte las becas según dos criterios, excelencia académica y vulnerabilidad. El encabezado y los artículos 1–2 identifican al Consejo Universitario y a los órganos encargados de aplicarlo.',
    "prompt": "Compara «debería acordar» en la carta con «se deberá destinar» en la norma. ¿Quién recomienda una medida y quién tiene autoridad para exigirla?",
    "source": "calsamiglia",
    "lesson": 0,
    answer:'La estudiante recomienda con «debería acordar». El reglamento exige con «se deberá destinar», porque la universidad tiene autoridad para imponer esa obligación.'
  }
 ],
 's4-e2':[
  {
    "block": 1,
    "title": "Agencia y representación de participantes",
    "explanation": 'Una misma acción se puede contar nombrando a quien la hace o dejándolo fuera. Depende de cómo se construye la [[clausula|cláusula]], de su [[agencia|agencia]] y de la [[nominalizacion|nominalización]], que convierte un verbo en sustantivo.',
    "exampleFirst": true,
    "points": [
    'En las dos primeras versiones aparece la comisión, aunque cambia qué va primero. En las dos últimas desaparece y el trámite pasa al primer plano. Antes de hablar de ocultamiento, busca al responsable en el cotexto.',
    'Revisa en tu borrador los [[acto-habla|actos de habla]]. «Solicito que la dirección publique criterios» pide algo a la autoridad (directivo). «Me comprometo a documentar mis ajustes» asume una responsabilidad propia (compromisorio).',
    'Revisa también cómo nombras a los demás. «Quienes buscan atajos» y «quienes necesitan orientación» dan imágenes opuestas de los mismos estudiantes.'
   ],
    "example": "«La comisión revisó las solicitudes» / «Las solicitudes fueron revisadas por la comisión» / «Se revisaron las solicitudes» / «La revisión de las solicitudes duró dos días».",
    "reading": 'La voz activa y la pasiva con agente nombran a la comisión. La pasiva con «se» y la nominalización presentan el trámite y dejan fuera a quien lo hizo.',
    "prompt": "Explica quién aparece actuando, quién recibe la acción y qué responsabilidad se reconstruye con el resto del texto.",
    "source": "fairclough",
    "lesson": 4
  }
 ],
 's5-e1':[
  {
    "block": 1,
    "title": "El lector aporta conocimientos",
    "explanation": 'Al leer una carta entendemos más de lo que está escrito. Unimos las palabras con lo que sabemos y hacemos [[inferencia|inferencias]]. Dos muy frecuentes son la [[presuposicion|presuposición]] y la [[implicatura|implicatura conversacional]].',
    "exampleFirst": true,
    "points": [
    '«Nuevamente» da por hecho que ya hubo una entrega. Es una presuposición, y para discutirla hay que cuestionarla de frente. «Algunos grupos» hace pensar que faltan otros. Es una implicatura, y una aclaración basta para retirarla.',
    'Las cartas del curso forman el [[corpus|corpus]] de esta actividad. En la de tu compañero, anota el párrafo y la expresión que producen cada lectura. «Mantengamos el permiso» da por hecho que el permiso existe. «Propongo autorizar» plantea algo nuevo.'
   ],
    "example": "«Adjunte nuevamente el certificado». / «Algunos grupos entregaron». «De hecho, todos».",
    "reading": 'En la primera escena, «nuevamente» presenta una entrega anterior como información compartida. En la segunda, «algunos grupos» puede sugerir que quedan entregas pendientes. «De hecho, todos» retira esa sugerencia sin contradicción.',
    "prompt": "Distingue qué información presenta el hablante como compartida y qué te lleva a entender su respuesta en esa situación.",
    "source": "escandell",
    "lesson": 1,
    answer:'Se presenta como compartido que ya hubo una entrega. «Algunos» hace entender que faltan grupos, y «De hecho, todos» corrige esa idea.'
  }
 ],
 's5-e2':[
  {
    "block": 1,
    "title": "Poner a prueba una inferencia",
    "explanation": 'Cuando supones qué propone tu compañero, busca en la carta las palabras que lo confirman. Lee el texto completo antes de decidir.',
    "points": [
    '«El próximo semestre» y «esta asignatura» son expresiones de [[deixis|deixis]]. Solo se entienden si sabes cuándo y para qué curso se escribió la carta.',
    'Sigue leyendo. Un párrafo posterior puede añadir una condición que limita la propuesta inicial.'
   ],
    "example": "«A partir del próximo semestre, propongo permitir IA para revisar los ensayos de esta asignatura».",
    "reading": '«Propongo» señala una iniciativa individual. «Para revisar» y «los ensayos» dicen qué uso se permite y en qué trabajos. La fecha y el curso completan el significado de «próximo semestre» y «esta asignatura».',
    "prompt": "Señala qué información permite precisar la lectura de una condición.",
    "source": "brown-yule",
    "lesson": 1
  },
  {
    "block": 1,
    "title": "Del significado local al tema global",
    "explanation": 'Para resumir la tesis de un texto hay que pasar de las frases a la idea global. La [[microestructura|microestructura]] enlaza frases, la [[mesoestructura|mesoestructura]] agrupa bloques y la [[macroestructura|macroestructura]] recoge el sentido global. Las [[macrorreglas|macrorreglas]] ayudan a resumir. Al aplicarlas, conserva las condiciones de la tesis.',
    "exampleFirst": true,
    "points": [
    'Un resumen que olvida la condición atribuye al autor una postura más amplia. Al responder las cinco preguntas de la ficha, comprueba que tu resumen diga qué uso se propone y con qué condición.',
    'Revisa también cómo se enlazan las frases ([[cohesion|cohesión]]) y cómo avanza el tema ([[progresion-tematica|progresión temática]]). En «La IA responde rápido; por tanto, su respuesta es correcta», el [[conector|conector]] une las dos ideas. La rapidez no demuestra que la respuesta sea correcta.'
   ],
    "example": "Una carta dice «Propongo permitir IA para revisar borradores cuando podamos justificar los cambios». El compañero resume «Propone permitir la IA».",
    "reading": 'El resumen amplía la propuesta a cualquier uso de IA. «Propone permitir IA para revisar borradores, siempre que el autor justifique los cambios» conserva el uso permitido y su condición.',
    "prompt": "Conserva en la síntesis la propuesta, sus razones y las condiciones que delimitan su alcance.",
    "source": "van-dijk",
    "lesson": 2
  }
 ],
 's6-e1':[
  {
    "block": 1,
    "title": "La composición orienta la lectura",
    "explanation": 'Dos páginas con las mismas palabras pueden leerse de forma distinta. La [[composicion|composición visual]] guía la mirada con la posición, la [[prominencia-visual|prominencia visual]] y el encuadre.',
    "exampleFirst": true,
    "points": [
    'El título del aviso, «Ensayo del coro», dice de qué actividad se trata. Forma parte del [[paratexto|paratexto]]. La posición, el tamaño y el recuadro deciden qué dato destaca.',
    'Prueba dos versiones de tu carta con las mismas palabras. En una destaca solo la propuesta. En otra, la propuesta y su condición. Pregunta a tu compañero qué vio primero y usa su respuesta en tu primera decisión de revisión.'
   ],
    "example": "En el primer aviso, el nuevo lugar de ensayo aparece al pie. En el segundo, «Esta vez ensayamos en el auditorio» aparece al comienzo.",
    "reading": 'En el modelo de Kress y van Leeuwen, la posición indica por dónde puede empezar la lectura. La prominencia es lo que hace que algo destaque y el encuadre es lo que agrupa o separa la información. Lo que un lector ve primero se comprueba preguntándole.',
    "prompt": "Relaciona una decisión de presentación de la carta con lo que el compañero identifica al leerla.",
    "source": "kress",
    "lesson": 3
  }
 ],
 's6-e2':[
  {
    "block": 1,
    "title": "Revisar la carta a partir de la lectura del compañero",
    "explanation": 'Revisar es comparar lo que quisiste decir con lo que entendió otra persona. Después explicas qué cambias y qué conservas.',
    "exampleFirst": true,
    "points": [
    'La decisión de presentación de la clase anterior es la primera de las tres. Para las otras dos, revisa los comentarios sobre voz, agencia, modalidad, implícitos o razones. Conservar un pasaje también es una decisión si confirmas que se entendió como querías.',
    'Si usaste IA durante la revisión, compara su sugerencia con el comentario de tu compañero. Explica por qué la aceptas, la ajustas o la descartas.'
   ],
    "example": "Borrador: «Los estudiantes exigimos criterios comunes». Comentario: «Entendí que hablabas por todo el curso. ¿Lo acordamos entre todos?».",
    "reading": 'La autora elige «Como estudiante, solicito criterios comunes». Mantiene la petición y cambia la voz colectiva por una individual porque solo ella firma la carta.',
    "prompt": "Retoma la decisión de presentación y justifica las otras dos con los pasajes y comentarios correspondientes.",
    "source": "calsamiglia",
    "lesson": 3
  }
 ],
 's7-e1':[
  {
    "block": 1,
    "title": "Elegir un enfoque cambia la investigación",
    "explanation": 'Cada enfoque del análisis crítico hace preguntas distintas al mismo texto. Según el que elijas, cambian las [[categoria-analisis|categorías]] que usas y los datos de contexto que necesitas.',
    "exampleFirst": true,
    "points": [
    'Fairclough estudia la [[practica|práctica discursiva]]. En el pronunciamiento de Sarayaku pregunta cómo llega un fallo judicial al debate público y qué discursos se combinan, es decir, su [[interdiscursividad|interdiscursividad]].',
    'Van Dijk pregunta qué necesita saber el destinatario, según los [[modelo-contexto|modelos de contexto]]. Wodak observa a quién atribuye el pueblo el mérito de la victoria, mediante la [[nominacion-predicacion|nominación y la predicación]].',
    'El mapa mental sobre la petición en defensa de Microsoft, titulada «Una propuesta contra la persecución de Microsoft» (Wodak y Meyer, 2003, pp. 149–170), permite ver el enfoque de van Dijk en un texto completo. Relaciona la petición, las palabras que separan a dos bandos, los destinatarios y las creencias.',
    'Para tu ensayo, elige el enfoque que mejor responda a tu pregunta. Reunir términos de los tres sin relacionarlos confunde la explicación.'
   ],
    "example": "Sarayaku recuerda que seguía el caso desde 2003 y anuncia ante la opinión pública que vigilará el cumplimiento de la sentencia.",
    "reading": 'El título nombra al público. La primera persona del plural y la firma de José Gualinga como presidente construyen una voz colectiva. Esa voz interpreta el fallo y anuncia que vigilará su cumplimiento.',
    "prompt": "¿Qué papel se atribuye el pueblo cuando relata el proceso y cuando anuncia lo que hará?",
    "source": "pardo",
    "lesson": 1,
    answer:'Al relatar el proceso, se presenta como quien siguió el caso desde 2003. Al anunciar lo que hará, se presenta como quien vigila que se cumpla la sentencia.'
  }
 ],
 's7-e2':[
  {
    "block": 1,
    "title": "Contextualizar exige fuentes y función",
    "explanation": 'Contextualizar es buscar los datos que ayudan a entender un pasaje concreto. Conviene distinguir qué aporta el propio texto y qué viene de otras fuentes.',
    "points": [
    'Las cuatro dimensiones del contexto de Goodwin y Duranti ayudan a ordenar esos datos. La fecha y la firma sitúan el lugar y el momento. El [[cotexto|cotexto]] une el cierre con la sentencia mencionada al inicio.',
    'En el comunicado escrito también puedes analizar el tamaño del título, la posición de la firma y los elementos gráficos visibles. Para describir un gesto o una mirada haría falta un registro de la intervención.',
    'Sarayaku dice «estaremos atentos». Para saber qué vigilará el pueblo hay que salir del texto, al contexto extrasituacional. El punto 3 de «Y dispone» (página 100 de la sentencia) obliga al Estado a realizar una consulta previa, adecuada y efectiva ante proyectos que afecten el territorio.'
   ],
    "example": "El pasaje de cierre enlaza la satisfacción por la victoria con el compromiso de vigilar lo que ocurra después.",
    "reading": 'El comunicado muestra cómo interpreta Sarayaku el fallo. La sentencia precisa quién debe consultar, a quién y ante qué proyectos.',
    "prompt": "¿Qué aporta la sentencia a la lectura de «estaremos atentos»?",
    "source": "guia-3",
    "lesson": 0,
    answer:'Precisa qué se vigilará. La Corte obliga al Estado a consultar al pueblo ante proyectos que afecten su territorio.'
  },
  {
    "block": 1,
    "title": "De una formulación a un problema social",
    "explanation": 'Una frase puede llevar a un conflicto social más amplio. Tres conceptos ayudan a seguir ese camino. La [[intertextualidad|intertextualidad]] muestra qué otros textos aparecen. La [[interdiscursividad|interdiscursividad]] muestra qué discursos y géneros se combinan. La [[legitimacion|legitimación]] muestra cómo se justifica una postura.',
    "points": [
    'Sarayaku comunica a la opinión pública las obligaciones del Estado. También reconoce el apoyo solidario recibido y une su victoria con la defensa de otros territorios indígenas. Así amplía el alcance político del fallo y participa en una disputa de [[hegemonia|hegemonía]].',
    'La petición sobre Microsoft que analiza van Dijk (2003, pp. 154–170) sirve de contraste. Su [[ideologia|ideología]] neoliberal separa a «nosotros», los innovadores y ciudadanos libres, de «ellos», los competidores envidiosos y los funcionarios. Lo consigue con las palabras que elige, lo que da por supuesto y lo que omite.'
   ],
    "exampleSummary": "Contraste opcional · Cómo justifica el reparto el Reglamento de Becas",
    "example": "El artículo 3 distingue dos criterios de asignación y los considerandos exponen las razones de la norma.",
    "reading": 'En los considerandos, la institución invoca inclusión y equidad para legitimar los dos criterios del artículo 3. Al comparar las dos secciones se ve cómo se fundamenta un reparto desigual de recursos.',
    "prompt": "¿Qué añade la voz de Sarayaku al comunicar la decisión de la Corte?",
    "source": "guia-3",
    "lesson": 2,
    answer:'Añade la perspectiva del pueblo. Presenta la sentencia como una victoria, reconoce a quienes lo apoyaron y anuncia que vigilará lo que ocurra después.'
  }
 ],
 's8-e1':[
  {
    "block": 1,
    "title": "Triangular para resolver una dificultad",
    "explanation": 'La [[triangulacion|triangulación]] compara fuentes distintas para comprobar una interpretación. Cada fuente responde una parte de la pregunta.',
    "exampleFirst": true,
    "points": [
    'El pronunciamiento muestra cómo interpreta Sarayaku la sentencia y qué anuncia. El punto 3 del fallo muestra una de las medidas que el Estado debe cumplir.',
    'Con estas dos fuentes puedes analizar qué dijo Sarayaku y qué ordenó la Corte en 2012. Para saber si se cumplió harían falta registros de lo que se hizo después. La [[reflexividad|reflexividad]] te ayuda a reconocer ese límite y las decisiones que tomaste al elegir las fuentes.'
   ],
    "example": "Dos fuentes en contraste: Sarayaku anuncia su vigilancia y la Corte establece una de las medidas del fallo (consulta previa).",
    "reading": 'La comparación separa tres cosas: lo que anuncia el pueblo, lo que la Corte obliga a hacer y lo que habría que averiguar con registros de lo que se hizo después.',
    "prompt": "¿Qué parte de tu interpretación puedes respaldar con cada documento?",
    "source": "wodak",
    "lesson": 3,
    answer:'El pronunciamiento respalda lo que afirmas sobre la postura de Sarayaku. La sentencia respalda lo que afirmas sobre la obligación del Estado.'
  }
 ],
 's8-e2':[
  {
    "block": 0,
    "title": "Transferir una operación a un caso nuevo",
    "explanation": 'El mismo método sirve para cualquier texto. Empieza con una pregunta, señala las palabras, aplica un concepto, documenta el contexto y di hasta dónde llega tu conclusión.',
    "points": [
    'Este ejemplo sigue esos pasos con un cartel. La pregunta es «¿Qué cambio comunica el aviso y qué permite saber sobre su duración?». El análisis se apoya en las palabras del cartel, propone dos lecturas e indica qué fuente permitiría elegir entre ellas.'
   ],
    "example": "En la entrada principal de un edificio hay un cartel que dice: «Desde el lunes, el ingreso será por la puerta lateral».",
    "reading": '«Desde el lunes» fija el comienzo, aunque hay que saber cuándo se colocó el cartel (deixis temporal). «Por la puerta lateral» indica el nuevo acceso. El aviso calla el motivo y el plazo. Quedan dos hipótesis, un cambio temporal por obras o uno permanente. Un comunicado administrativo o un aviso posterior permitiría decidir.',
    "prompt": 'Señala qué palabras sostienen cada lectura y qué fuente te ayudaría a elegir.',
    "source": "guia-3",
    "lesson": 4,
    answer:'«Desde el lunes» marca el inicio y no dice hasta cuándo. Las dos lecturas son posibles. Un comunicado administrativo o un aviso posterior permitiría elegir.'
  }
 ],
 's9-e1':[
  topic(1,'Personas y destinatarios se reconstruyen','Las palabras permiten reconocer quién habla, a quién se dirige y de quién habla. Lo muestran los pronombres y los verbos, que indican la [[persona-gramatical|persona gramatical]], y también los saludos, que nombran al [[persona|destinatario]].',
   [
    'Quien habla: en el discurso del Nobel, «considero» está en primera persona del singular. Rigoberta Menchú presenta como propia la valoración del premio.',
    'A quién se dirige: el saludo nombra al Comité Nobel, a las autoridades y a sus compatriotas guatemaltecos.',
    'De quién habla: Menchú menciona los derechos de los pueblos indígenas. Así relaciona un premio personal con una lucha colectiva.'
   ],
   'Del saludo a «Considero este Premio» · Discurso de aceptación del Nobel, 1992.','Menchú recibe el premio como persona y le da un significado colectivo ante el público de la ceremonia. El cuadrante compara formas que incluyen o excluyen a quien habla y a quien escucha.',
   '¿Qué marca permite identificar a quien habla y qué expresión identifica a las personas a las que se dirige?','calsamiglia',0,{answer:'«Considero» identifica a quien habla, porque el verbo está en primera persona del singular. El saludo identifica a los destinatarios: el Comité Nobel, las autoridades y los compatriotas guatemaltecos.'})
 ],
 's9-e2':[
  {
    "block": 1,
    "title": "Responsabilidad y perspectiva",
    "explanation": 'Una sola persona puede presentar varios puntos de vista en la misma frase, aceptar uno y rechazar otro. Ducrot estudia este fenómeno con el nombre de [[polifonia|polifonía]].',
    "exampleFirst": true,
    "points": [
    'En «Es caro, pero vale la pena», quien habla acepta que el precio es alto. Lo esperable sería renunciar a la compra. «Pero» frena esa conclusión y da más peso a la valoración positiva.',
    'Menchú hace algo parecido con el premio. Evoca una lectura habitual, la del galardón personal, la descarta y afirma otra. Ducrot llama locutor a quien asume el enunciado. La persona real que lo pronuncia queda fuera de este análisis.',
    'Busca lo mismo en la respuesta de Francia Márquez sobre el agua. Compara las condiciones de las mujeres de la capital con las de las mujeres rurales, cuyas hijas reciben agua contaminada con mercurio. Con ese contraste define qué entiende por unidad entre feminismos.'
   ],
    "example": "«Considero este Premio, no como un galardón hacia mí en lo personal, sino como una de las conquistas […]».",
    "reading": 'La primera persona identifica a Menchú como locutor que asume la valoración. La estructura «no como… sino como…» contrapone el galardón personal y la conquista colectiva. El público reconoce así qué interpretación sostiene.',
    "prompt": "¿Qué interpretación del premio propone Menchú y qué palabras permiten reconocerla?",
    "source": "caldiz",
    "lesson": 1,
    answer:'Propone entender el premio como una conquista colectiva. Se reconoce en «no como un galardón hacia mí en lo personal, sino como una de las conquistas». «Considero» muestra que ella asume esa lectura.'
  }
 ],
 's10-e1':[
  {
    "block": 1,
    "title": "La voz de Davis en la respuesta de Márquez",
    "explanation": 'Al contar lo que dijo otra persona, quien habla elige qué palabras toma, a quién las atribuye y para qué las usa. Este recurso se llama [[discurso-referido|discurso referido]].',
    "points": [
    'En la entrevista de LatFem (2021), Francia Márquez retoma una crítica de Angela Davis sobre el «techo de cristal». Según esa idea, que una mujer ascienda en la política no significa por sí solo que todas avancen. La [[atribucion|atribución]] permite saber que la crítica viene de Davis.',
    'Luego Márquez habla desde su experiencia en el territorio. Compara el acceso al agua de las mujeres de la capital con el de las mujeres rurales, cuyas hijas reciben agua con mercurio. El ejemplo explica por qué la unidad entre feminismos exige reconocer experiencias distintas. También construye su [[ethos|ethos]], la imagen de sí misma que ofrece al hablar.',
    'El verbo que introduce una cita también orienta al lector. El ejemplo cambia «aseguró» por «admitió» y mantiene la misma información.'
   ],
    "exampleSummary": "Otro ejemplo · Cómo cambia el sentido con «aseguró» y «admitió»",
    "example": "«La directora aseguró que se habían cancelado dos funciones» / «La directora admitió que se habían cancelado dos funciones».",
    "reading": 'La información atribuida a la directora es la misma. «Aseguró» la presenta como una afirmación firme. «Admitió» la presenta como un reconocimiento, quizá ante un reclamo. El resto de la noticia permite comprobarlo.',
    "prompt": "¿Para qué le sirve a Márquez incorporar la reflexión que atribuye a Davis?",
    "source": "calsamiglia",
    "lesson": 2,
    answer:'Le sirve de apoyo para su propia postura. Parte de la crítica de Davis al éxito individual y la desarrolla con el ejemplo del agua, que muestra desigualdades entre mujeres.'
  }
 ],
 's10-e2':[
  topic(1,'Revisar una atribución con marcas','Para comprobar una [[atribucion|atribución]], señala dónde empieza la voz citada y dónde vuelve a hablar quien la cita.',
   [
    'En una entrevista publicada, las preguntas separan las intervenciones. Dentro de una respuesta pueden aparecer la voz de quien responde y la de otras personas. Fíjate en los pronombres, como «ella» y «yo», y en los verbos de opinión. Así evitas atribuir a una autora la idea de la otra.'
   ],
   'En la entrevista de LatFem, Márquez presenta una idea de Davis y añade «dice ella». El párrafo siguiente empieza «Y yo creo que hoy estoy en el mismo lugar».','«Dice ella» remite a Davis. «Yo creo» indica que Márquez expresa su coincidencia con esa idea. El ejemplo del agua desarrolla después su propia postura sobre la unidad entre feminismos.',
   '¿Qué palabras indican que Márquez asume ahora la valoración?','marquez',3,{answer:'«Y yo creo». El pronombre «yo» y el verbo «creo» muestran que Márquez habla ahora por sí misma.'})
 ],
 's11-e1':[
  {
    "block": 1,
    "title": "Género, secuencia y medio",
    "explanation": 'Un mismo asunto puede aparecer en textos muy distintos. Para compararlos, mira tres cosas: el [[genero|género discursivo]], que indica qué acción social realiza el texto; las [[secuencia|secuencias]] que organizan sus partes; y el [[modo-medio-soporte|modo, el medio y el soporte]] con que llega al lector.',
    "exampleFirst": true,
    "points": [
    'La UNAE publicó una resolución y un aviso sobre las mismas ayudas. La resolución usa verbos de autoridad, como «Aprobar» y «Notifíquese». El aviso saluda e incluye los plazos y el enlace, que orientan la postulación.',
    'Haz tres preguntas a un texto de tu elección. ¿Qué acción realiza? ¿Cómo se ordenan sus partes? ¿En qué medio y soporte llega a sus lectores?'
   ],
    "example": "Comité de Becas (Resolución) y Dirección de Bienestar Universitario (Aviso): las mismas ayudas, en modo escrito, con propósitos distintos.",
    "reading": 'Los dos textos comparten el tema y el modo escrito. La resolución aprueba las bases y el cronograma. El aviso comunica la decisión y explica cómo postular.',
    "prompt": "¿Qué palabras indican quién decide y cuáles indican qué puede hacer el lector?",
    "source": "calsamiglia",
    "lesson": 0,
    answer:'«Aprobar» y «Notifíquese» muestran que decide el Comité de Becas. Los plazos y el enlace del aviso indican al lector qué puede hacer y hasta cuándo.'
  }
 ],
 's11-e2':[
  {
    "block": 1,
    "title": "Recontextualizar implica seleccionar",
    "explanation": 'La [[recontextualizacion|recontextualización]] lleva un mensaje a otro género o a otro público. Al hacerlo se elige qué información va primero, qué se dice con otras palabras y qué se espera del lector.',
    "exampleFirst": true,
    "points": [
    '«Propongo» presenta una iniciativa. «Propuse» cuenta que ya se presentó. La pregunta «¿qué ejemplos te ayudarían?» invita al estudiante a intervenir. Para saber qué resolvió la dirección haría falta su respuesta.',
    'Reformular es decir de otra manera algo ya dicho. La expansión agrega información, la reducción la condensa y la variación cambia una expresión por otra. Por ejemplo, «presentar tu comprobante de matrícula» concreta lo que significa «acreditar la matrícula».',
    'En el ejemplo, comprueba qué autoridad fija las condiciones de uso de IA y qué responsabilidades conserva el aviso para los estudiantes.'
   ],
    "example": "La misma propuesta pasa de una carta abierta a un aviso para primer semestre.",
    "reading": 'En la carta, el autor pide una decisión a la dirección («Propongo que…»). En el aviso, informa de esa gestión («Propuse…»). La pregunta «¿qué ejemplos te ayudarían?» invita al estudiante a aportar sugerencias. La respuesta de la dirección permitiría conocer su decisión.',
    "prompt": "¿Qué palabras indican quién puede decidir y quién puede responder?",
    "source": "fairclough",
    "lesson": 3,
    answer:'En la carta, «Propongo que…» deja la decisión en manos de la dirección. En el aviso, «¿qué ejemplos te ayudarían?» se dirige al estudiante, que puede responder.'
  }
 ],
 's12-e1':[
  {
    "block": 1,
    "title": "Un salto inferencial necesita un puente",
    "explanation": 'Hay un [[salto-inferencial|salto inferencial]] cuando una conclusión dice más de lo que permiten los datos. Falta explicar qué regla une el dato con la conclusión y con qué se respalda.',
    "exampleFirst": true,
    "points": [
    'Dos documentos pueden tratar el mismo asunto sin que uno venga del otro. Para demostrar el vínculo hacen falta pruebas. El aviso de la UNAE las ofrece, porque incluye el número de la resolución y el enlace para consultarla.',
    'Al revisar el texto de un compañero, haz tres preguntas. ¿Qué palabras sostienen la comparación? ¿Qué prueba une los dos textos? ¿Qué afirmaciones necesitarían respuestas de los lectores?'
   ],
    "example": "«Ambos carteles hablan del cierre del mismo parque, así que el segundo cartel actualiza al primero».",
    "reading": 'La conclusión se apoya en una regla implícita que el corpus no respalda. Para sostenerla haría falta que el segundo cartel mencionara al primero, que ambos compartieran un número de comunicación o que un registro documentara el cambio.',
    "prompt": "¿Qué pista permitiría sostener que el segundo cartel actualiza al primero?",
    "source": "guia-5",
    "lesson": 5,
    answer:'Una mención al primer cartel, un número de comunicación compartido o un registro del cambio. Que traten el mismo tema no basta.'
  },
  {
    "block": 1,
    "title": "De las evidencias al argumento parcial",
    "explanation": 'Cada parte del ensayo responde a un aspecto de tu pregunta. Un buen argumento une dos pasajes que el lector puede localizar, responde a una [[objecion|objeción]] y dice hasta dónde llegan las fuentes.',
    "exampleFirst": true,
    "points": [
    'Alguien puede objetar que los estudiantes también leen la carta abierta. Es cierto. Aun así, solo el aviso se dirige a ellos con una pregunta.',
    'Los dos pasajes muestran que cambian el destinatario y la petición. Para saber cómo entendieron el aviso los estudiantes de primer semestre haría falta recoger sus respuestas.'
   ],
    "example": "Retomamos la carta y el aviso del ejemplo de clase. En la carta: «Propongo que la carrera publique ejemplos de uso de IA». En el aviso: «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».",
    "reading": 'Una pregunta directa invita a estudiantes de primer semestre a sugerir ejemplos, aunque los estudiantes también pueden leer la carta. La comparación demuestra que cambian el destinatario y el acto de habla.',
    "prompt": "¿Qué relación sostienen estos pasajes y qué dato serviría para estudiar cómo leyeron el aviso?",
    "source": "guia-5",
    "lesson": 4,
    answer:'Los pasajes muestran el paso de una propuesta para la dirección a una pregunta para los estudiantes. Para estudiar la lectura del aviso harían falta respuestas de estudiantes de primer semestre.'
  }
 ],
 's12-e2':[
  {
    block:0,title:'Cómo se combinan la imagen y el titular',
    explanation:'La multimodalidad es la combinación de recursos como la escritura y la imagen para producir sentido. Una fotografía puede ilustrar un dato del titular, aportar una información distinta o completar una idea que solo se entiende al considerar ambos elementos.',
    points:['La jerarquía visual es el orden de importancia que sugiere la composición. El tamaño y la posición de la foto, el titular y el pie de foto orientan la lectura.', 'Al circular una noticia en redes, el recorte de una imagen puede cambiar qué personas se ven y qué acción destaca. Compara la publicación completa y la vista previa.'],
    example:'El titular dice «El campus abre sus puertas». La foto muestra mesas de orientación, estudiantes y un letrero que dice «Bienvenida».',
    reading:'La imagen precisa el sentido de «abre sus puertas». La universidad recibe a los nuevos estudiantes en una jornada de orientación. Un recorte del portón dejaría en primer plano el acceso al edificio.',
    takeawayLabel:'Lectura',takeaway:'Polanco Martínez y Yúfera Gómez, pp. 40–46. El enlace está en Recursos.'
  }
 ],
 's13-e1':[
  {
    "block": 1,
    "title": "Un texto puede combinar secuencias",
    "explanation": 'Un texto puede contar algo, describir y defender una propuesta en pocas líneas. Cada una de esas partes es una [[secuencia|secuencia textual]], y una suele dominar sobre las demás. Para separarlas, busca dónde cambia la función de las frases y qué palabras marcan el cambio.',
    "exampleFirst": true,
    "points": [
    '«En la siguiente entrega» marca el paso del tiempo en la [[narracion|narración]]. El relato parte de una dificultad, sigue con la intervención docente y termina con un cambio.',
    'La cantidad de estudiantes, los ejemplares y los márgenes forman la [[descripcion-tramo|descripción]]. Identifica el curso (anclaje) y detalla sus recursos (aspectualización).',
    '«Conviene mantener» abre la argumentación, que es la secuencia dominante. El relato aporta un indicio y la descripción muestra las condiciones del aula. Ambos preparan una propuesta que todavía hay que comprobar.'
   ],
    "example": "«En el primer taller de lectura, el grupo entregó respuestas muy breves. La docente incorporó un intercambio en parejas y, en la siguiente entrega, aparecieron más referencias al cuento. El curso reúne a treinta estudiantes y cuenta con quince ejemplares impresos, con márgenes amplios para anotar. Conviene mantener el intercambio para contrastar interpretaciones, pero habrá que comprobar quiénes participan y qué cambia en cada escrito antes de atribuirle la mejora».",
    "reading": 'El relato presenta una dificultad, una intervención docente y un cambio posterior. La descripción sitúa las condiciones materiales del grupo. Juntos preparan la propuesta y muestran a una docente que reflexiona sobre su práctica. Cada tramo adquiere función en esa intervención completa.',
    "prompt": '¿Qué palabras y qué función justifican cada división?',
    "source": "calsamiglia",
    "lesson": 0,
    answer:'«En la siguiente entrega» ordena hechos en el tiempo, así que hay narración. «Reúne a treinta estudiantes» da características, así que hay descripción. «Conviene mantener» presenta una propuesta, así que hay argumentación.'
  }
 ],
 's13-e2':[
  {
    block:0,title:'Qué sucede y cómo es el lugar',
    explanation:'La narración organiza hechos que transforman una situación. En una narración típica hay una situación inicial, una complicación que rompe el curso esperado y un desenlace. La descripción organiza lo que sabemos de una persona, un objeto o un espacio.',
    points:['El anclaje indica qué se describe. La descripción puede dividir ese referente en partes, atribuirles propiedades y situarlas en relación con otros elementos.'],
    example:'Ana llegó al aula para el examen. Las sillas estaban apiladas junto a la puerta y el aula estaba vacía. Consultó su correo y encontró el aviso de cambio de sede. Corrió al otro edificio y llegó a tiempo.',
    reading:'La llegada, el descubrimiento y la carrera hacen avanzar el relato. La descripción del aula sitúa las sillas y muestra el vacío. Esa escena hace comprensible que Ana busque el aviso.'
  }
 ],
 's14-e1':[
  {
    "block": 1,
    "title": "Explicar y justificar tienen preguntas distintas",
    "explanation": 'Una [[explicacion|explicación]] dice por qué ocurrió un hecho. Una justificación da razones para tomar una decisión. Las dos pueden usar «porque», así que conviene comprobar qué pregunta responde cada frase.',
    "exampleFirst": true,
    "points": [
    'En el ejemplo, «porque» explica la causa de la inundación. «Por eso» abre una propuesta, que depende además de que el salón esté disponible y en buenas condiciones.',
    'En la entrevista, Torres describe la infraestructura de las Unidades Educativas del Milenio. También explica por qué considera decisivo el cambio pedagógico. Observa qué aporta la descripción a su valoración.'
   ],
    "example": "«El patio se inundó porque se tapó el desagüe. Por eso, propongo trasladar el encuentro al salón».",
    "reading": 'El desagüe tapado explica la inundación. Para justificar el traslado hay que decir además qué razón sostiene la propuesta, por ejemplo que el salón esté disponible y permita realizar el encuentro.',
    "prompt": "¿Qué pregunta responde cada frase y qué razón sostiene la propuesta?",
    "source": "calsamiglia",
    "lesson": 1,
    answer:'La primera responde por qué se inundó el patio. La segunda responde qué conviene hacer. El traslado se sostiene si el salón está disponible y permite realizar el encuentro.'
  },
  {
    "block": 1,
    "title": "El argumento necesita una regla de paso",
    "explanation": 'Para entender una [[argumentacion|argumentación]], haz tres preguntas. ¿Qué se sostiene? ¿Con qué dato? ¿Por qué ese dato lleva a esa conclusión? La respuesta a la tercera es la [[ley-de-paso|ley de paso]]. Muchas veces no está escrita. Al formularla, se puede discutir.',
    "exampleFirst": true,
    "points": [
    'La premisa es que la función termina después de que sale el último autobús, y se comprueba con el horario. La ley de paso une ese dato con la propuesta. La garantía respalda esa regla con una pauta de accesibilidad. La reserva señala en qué caso habría que cambiar la medida.',
    'En la entrevista a Francia Márquez, la diferencia en el acceso al agua es la premisa. La conclusión es que una unidad feminista debe atender las desigualdades materiales. Si escribes la regla que une ambas, o [[topos|topos]], otros pueden discutir tu interpretación.',
    'Las mismas preguntas sirven para tu ensayo. ¿Qué palabras del discurso te llevan a tu interpretación? ¿Por qué la respaldan?'
   ],
    "example": "«Conviene adelantar la función porque termina después de que sale el último autobús».",
    "reading": 'La regla de paso explica por qué importa la hora del último autobús: parte del público depende de ese transporte. Si alguien señala que los sábados el último autobús sale más tarde, la objeción cuestiona la premisa. Se comprueba con el horario de ese día.',
    "prompt": "¿Bajo qué condición dejaría de ser aceptable este paso?",
    "source": "wodak",
    "lesson": 2,
    answer:'Si el público contara con otro transporte, la regla dejaría de aplicarse. Si el autobús saliera después de la función, fallaría el dato.'
  }
 ],
 's14-e2':[
  {
    "block": 1,
    "title": "Una respuesta modifica la interacción",
    "explanation": 'En un [[dialogo|diálogo]], una respuesta puede cambiar el criterio con que se habla de un asunto. A veces obliga a tener en cuenta a personas que habían quedado fuera.',
    "exampleFirst": true,
    "points": [
    'La organización dice que la inscripción es «accesible». La estudiante pregunta por quienes no tienen conexión. Con esa pregunta discute la palabra, y la organización responde con un punto presencial y un horario.',
    'Para aplicar el enfoque de Bolívar a una entrevista, analiza juntas la pregunta y la respuesta. Aclara si el diálogo fue registrado o si alguien lo representa por escrito. Si quieres estudiar un cambio en la institución, compara otros intercambios y prácticas a lo largo del tiempo.'
   ],
    "example": "A: «La inscripción al taller de lectura es accesible: se completa en línea». B: «¿Y cómo se inscribe quien no tiene conexión?». A: «Por eso ofrecemos un punto de atención en el campus, de ocho a doce».",
    "reading": 'La pregunta de B lleva la conversación hacia quienes carecen de conexión. A responde con una opción presencial. Para saber si esa opción resulta accesible, habría que estudiar el traslado y el horario.',
    "prompt": "¿Qué modifica la respuesta y dónde se observa la modificación?",
    "source": "bolivar",
    "lesson": 3,
    answer:'La pregunta de B muestra que «en línea» deja fuera a quien no tiene conexión. El cambio se observa en la segunda intervención de A, que ofrece un punto de atención en el campus.'
  }
 ],
 's15-e1':[
  {
    "block": 1,
    "title": "Contraejemplo y límite de evidencia",
    "explanation": 'Antes de cerrar el ensayo, revisa cada conclusión con dos preguntas. ¿Hay en tus textos un pasaje que la contradiga? ¿Afirma algo que tus textos no permiten saber?',
    "exampleFirst": true,
    "points": [
    'Un pasaje que contradice la conclusión es un contraejemplo y obliga a corregirla. En el ejemplo, la pregunta del aviso muestra que la dirección no es la única destinataria.',
    'Lo que tus textos no registran es un límite de evidencia. Puedes demostrar que cambian el destinatario y la petición. Para saber cómo leyeron el aviso los estudiantes de primer semestre harían falta sus respuestas.'
   ],
    "example": "Primera afirmación: «La carta y el aviso se dirigen exclusivamente a la dirección de la carrera». En el aviso leemos «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».",
    "reading": 'Ese pasaje contradice «exclusivamente». La carta propone a la dirección que publique ejemplos de uso de IA y el aviso pide sugerencias a estudiantes de primer semestre. El comentario de un compañero de clase documenta su propia lectura, pero no sustituye un estudio con los destinatarios.',
    "prompt": "¿Qué afirmación corrige el aviso y qué queda por saber sobre sus lectores?",
    "source": "guia-6",
    "lesson": 4,
    answer:'Corrige que ambos textos se dirijan solo a la dirección. Queda por saber cómo entendieron el aviso los estudiantes de primer semestre.'
  }
 ],
 's15-e2':[
  {
    "block": 0,
    "title": "Convertir el análisis en una enseñanza",
    "explanation": 'Al final del ensayo propones una pregunta para enseñar a analizar un pasaje. Esa pregunta lleva al lector desde unas palabras concretas hasta lo que hacen en su situación.',
    "exampleFirst": true,
    "points": [
    'Una buena pregunta ofrece un fragmento fácil de localizar. Pide producir una respuesta examinable, apoyada en palabras del texto, en lugar de repetir una definición.',
    'Admite interpretaciones discrepantes que se justifiquen con evidencia. Antes de usarla, comprueba que se pueda responder con el pasaje elegido.'
   ],
    "example": "Carta: «Propongo que la carrera publique ejemplos de uso de IA». Aviso: «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».",
    "reading": 'La consigna pide comparar qué se solicita a la dirección en la carta y qué se solicita a los estudiantes en el aviso. Una respuesta lograda usa una expresión de cada frase para justificar la diferencia. Probarla con alguien ayuda a mejorar la instrucción.',
    "prompt": "¿La dificultad observada procede del concepto, del material o de la instrucción?",
    "source": "guia-6",
    "lesson": 5,
    answer:'Lo muestra la prueba con un compañero. Si no sabe qué hacer, revisa la instrucción. Si el pasaje no contiene la respuesta, cambia el material. Si confunde los términos, explica el concepto.'
  }
 ],
 's16-e1':[
  {
    "block": 0,
    "title": "Defender una decisión con evidencia",
    "explanation": 'Una interpretación se sostiene cuando explicas la relación entre un pasaje y tu tesis. Esa explicación forma parte del ensayo. Si se confirma la defensa oral, puedes retomar el mismo pasaje.',
    "points": [
    'Elige una idea central del ensayo. Expón qué sostienes, muestra el pasaje que lo apoya y explica con qué concepto o dato del contexto lo interpretas.',
    'Si recibes una objeción, piensa qué pone en duda. Un contraejemplo obliga a corregir la afirmación. Un límite del material pide decir hasta dónde llega tu conclusión.'
   ],
    "example": "«Restringí mi conclusión a estos avisos porque mi selección no permite generalizar a todos los documentos».",
    "reading": 'La respuesta conserva lo que el análisis demuestra: cómo los avisos construyen a su destinatario y reparten responsabilidades. También reconoce lo que queda por estudiar.',
    "prompt": "¿Qué decisión puedes justificar con una evidencia concreta?",
    "source": "guia-6",
    "lesson": 4
  }
 ],
 's16-e2':[
  {
    "block": 0,
    "title": "Cómo concluir el ensayo",
    "explanation": 'La conclusión del ensayo responde a la pregunta inicial. Resume qué demostraste y con qué pasajes, y dice qué queda por saber.',
    "points": [
    'Vuelve a la pregunta inicial. Explica qué palabra, imagen o intervención cambia la manera de entender el discurso y cita el pasaje que apoya tu conclusión.',
    'La [[reflexividad|reflexividad]] consiste en reconocer cómo influyeron tus decisiones. Di por qué elegiste esos pasajes y qué aporta tu selección a la interpretación.'
   ],
    "example": 'Una objeción muestra que un aviso no permite saber cómo lo leyeron los estudiantes. El cierre limita esa afirmación y conserva el análisis de la redacción.',
    "reading": 'El ensayo mantiene una conclusión clara sobre cómo el aviso se dirige a su destinatario, ordena las condiciones y propone una acción. La recepción queda como pregunta abierta.',
    "prompt": "¿La conclusión responde a la pregunta con el alcance que permiten las evidencias?",
    "source": "guia-6",
    "lesson": 4
  }
 ]
};
