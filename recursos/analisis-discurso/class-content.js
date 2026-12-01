import {foundations,distinctions} from './foundations.js';
import {questionExamples} from './activities.js';
// Exposition accompanies an existing agenda block; it adds no assignments or minutes.
// Examples identify their source; explanations accompany the existing course corpus.
const topic=(block,title,explanation,points,example,reading,prompt,source,lesson)=>({block,title,explanation,points,example,reading,prompt,source,lesson});
export const classContent={
 's1-e1':[
  ...foundations.map(item=>({...item,block:0})),
  {block:0,title:'El concepto de discurso en cinco autores',explanation:'Estas perspectivas construyen problemas distintos: enunciación, diálogo, formación histórica del saber y relaciones entre discurso y sociedad. Las paráfrasis introductorias presentan el aporte específico de cada enfoque.',perspectives:true,points:[],source:'guia-fundamentos'},
  topic(2,'Observar antes de atribuir intención','Una descripción identifica una forma que otro lector puede comprobar. La interpretación propone qué permite entender esa forma en una situación. El motivo de quien escribe constituye una hipótesis adicional. La descripción también usa categorías: separar sus fundamentos ayuda a revisarlas, sin suponer una observación libre de teoría.',
   ['Distingue palabras presentes, información recuperada y explicación propuesta.',
    'Una hipótesis es una explicación posible que se contrasta con datos. En otro aviso, «Se cerró el gimnasio», una hipótesis es que el encabezado ya nombra a quien decidió el cierre. Para comprobarla, lee el encabezado.',
    'Otra hipótesis es que los avisos breves del polideportivo siguen un formato que destaca qué servicio se interrumpe en una sola línea. Para comprobarla, compara otros avisos del mismo lugar. Son dos explicaciones de la misma omisión y cada una orienta una búsqueda distinta.'],
   '«Se canceló la reunión».','La oración presenta la cancelación como un hecho pasado y coloca en primer plano la reunión afectada. Deja sin nombrar a quien canceló. Así organiza la representación del acontecimiento; el texto circundante permitirá saber si el responsable ya estaba identificado y explicar esa elección.',
   '¿Qué parte de nuestra afirmación puede verificar otro lector en la oración?','guia-2',4)
 ],
 's1-e2':[
  {...distinctions,block:1,example:null,cafeExample:true},
  topic(1,'Cuatro operaciones del análisis','Estas cuatro operaciones ayudan a distinguir qué afirmas y en qué te apoyas. Pueden combinarse: al proponer una explicación también hacemos inferencias. El ejemplo retoma el aviso B del diagnóstico.',
   ['Observar: señalar palabras presentes o información ausente. Inferir: llegar a una conclusión relacionando esas palabras con conocimientos pertinentes.','Explicar: proponer por qué se usó esa formulación en esa situación y buscar datos que apoyen la explicación. Valorar: juzgar si el aviso cumple un propósito, indicando el criterio utilizado.'],
   'Aviso B del diagnóstico: «Se suspendieron las becas de cuarenta estudiantes».','Observar: el aviso dice «Se suspendieron» y no nombra a quien tomó la decisión. Inferir: entiendo que esos estudiantes tenían una ayuda y que ahora se interrumpe; la resolución permitiría comprobar su alcance. Explicar: quizá se omite al responsable porque ya aparece en otra parte del documento; habría que leerlo completo. Valorar: como aviso aislado para saber ante quién reclamar, ofrece información insuficiente; el criterio es que identifique al órgano al que dirigirse.',
   'Distingue lo que puedes comprobar en el aviso, lo que interpretas y los datos que necesitas para sostenerlo.','guia-3',0),
  topic(4,'El contexto pone a prueba una lectura','Una interpretación puede ganar apoyo cuando el cotexto identifica un participante omitido. También puede debilitarse si esa información no aparece. La información adicional modifica el alcance de lo que podemos afirmar.',
   ['[[cotexto|Cotexto]]: palabras e intervenciones que rodean el segmento.','El contexto también incluye situación, institución, conocimientos e indicios de la propia actuación. En el manual, el entorno verbal forma parte del contexto; distinguimos su procedencia para analizarlo.'],
   'Versión 1: «El comité adoptó la medida. Se canceló la reunión». Versión 2: «Se canceló la reunión» como aviso aislado.','En la primera versión hay un candidato recuperable en el cotexto. En la segunda falta ese dato. Ninguna de las dos demuestra por sí sola una finalidad de ocultamiento.',
   '¿Qué cambió en la evidencia y qué sigue siendo una hipótesis?','guia-3',0)
 ],
 's2-e1':[
  {
    "block": 0,
    "title": "Enunciar construye una situación",
    "explanation": "Enunciar establece una relación entre quien habla, sus destinatarios y el aquí y ahora de la intervención. El género organiza las acciones esperables y las posibilidades de participar. La planificación, las palabras elegidas y el modo de dirigirse al público contribuyen a construir esa relación.",
    "points": [
      "La conferencia presente, el diálogo pasado que relata y la publicación digital son escenas diferentes, con participantes y condiciones de acceso propias.",
      "Situar el episodio requiere relacionar lugar y momento, actividad y participantes, convenciones pertinentes y conocimientos tratados como compartidos. Las palabras próximas aportan el cotexto; las respuestas ayudan a contrastar qué se comprendió.",
      "[[acto-habla|Actos de habla]]: distingue lo dicho, la acción realizada al decirlo —pedir, proponer, prometer— y sus efectos observados. La respuesta y la situación ayudan a reconocer la acción.",
      "Asunto e idea principal: «nuestra primera explicación» nombra aquello sobre lo que se propone trabajar; «revisarla» expresa la acción propuesta. Seguir qué se dice sobre el asunto permite reconocer su desarrollo."
    ],
    "example": "En un taller: «Hoy les propongo revisar nuestra primera explicación».",
    "reading": "«Hoy», «les» y «nuestra» construyen tiempo, destinatario y pertenencia. Para identificar sus referencias necesitamos esa situación de aula. «Propongo» presenta lo dicho como una propuesta; su aceptación se comprueba en la respuesta.",
    "prompt": "¿Qué participantes podemos identificar en la escena observada y cuáles aparecen solo en el relato?",
    "source": "calsamiglia",
    "lesson": 0
  },
  {
    "block": 2,
    "title": "Transcribir implica seleccionar",
    "explanation": "Una transcripción conserva dimensiones de la realización oral seleccionadas según una pregunta. El registro original permite comprobarlas y la leyenda explica cómo se representan. La función discursiva se argumenta después relacionando esas marcas con la secuencia.",
    "points": [
      "La pausa es una interrupción audible del habla. Para registrar la [[prominencia|prominencia]], anota con «énfasis» la sílaba o palabra que destaca y describe qué oíste, por ejemplo una mayor duración.",
      "En esta práctica puedes usar [pausa], [énfasis: palabra] e [inaudible]. La leyenda precisa qué representa cada marca y la escucha decide dónde corresponde. La puntuación de un subtítulo es una decisión de escritura que debe contrastarse con el audio.",
      "Anotar qué parámetro se percibe —por ejemplo, una mayor duración— permite revisar con más precisión la etiqueta «énfasis». Una marca conserva una observación seleccionada; su posible función requiere las palabras próximas y la continuación."
    ],
    "example": "Representación didáctica: «No [pausa] aceptamos esa explicación». Se estipula una interrupción del habla después de «no».",
    "reading": "La marca representa la interrupción descrita y la distingue de una emisión continua. Explicar si separa una respuesta, prepara una precisión o cumple otra función exige el entorno de la intervención. En el episodio real, cada marca se contrasta con el audio.",
    "prompt": "¿Qué dimensión necesita nuestra pregunta y qué dimensión no registra esta transcripción?",
    "source": "calsamiglia",
    "lesson": 2
  }
],
 's2-e2':[
  {
    "block": 1,
    "title": "Palabras, voz y cuerpo",
    "explanation": "Palabras, voz y cuerpo se coordinan para señalar referentes, organizar información y relacionarse con el público. La lectura previa desarrolla cómo reconocerlos; al escuchar o mirar importa describir el cambio concreto y su coincidencia con las palabras.",
    "points": [
      "Al escuchar, distingue la [[nivel-tonal|altura tonal]] (grave o aguda), el [[contorno-entonativo|contorno entonativo]] (cómo cambia la altura) y la [[intensidad|intensidad]] (qué tan fuerte o suave suena). El timbre es la calidad de la voz, como una voz más aireada.",
      "Rapidez es la velocidad de articulación; ritmo es la organización de duraciones, prominencias y pausas. Una pausa interrumpe el habla. Risa y suspiro son vocalizaciones que se sitúan respecto de las palabras y las respuestas. Modulación reúne variaciones de la voz a lo largo de la intervención.",
      "En el cuerpo se describe forma y dirección del gesto, orientación visible de la mirada, postura y disposición espacial. «Extiende el índice hacia el dibujo mientras dice “esa”» permite relacionar gesto y referencia. Para identificar las palabras, toma en cuenta la articulación, la familiaridad con la variedad y las condiciones del registro.",
      "Las elecciones de persona, tiempo, léxico, marcadores y reparaciones organizan lo dicho. Un relato, ejemplo o cita puede apoyar una idea: explicar esa relación es distinto de demostrar que persuadió al público. Son dimensiones lingüísticas, semióticas y retóricas de la misma intervención."
    ],
    "example": "«Esa es mi propuesta» puede acompañarse de una pausa y de una mirada al público. En esta demostración escrita se estipula una pausa después de «propuesta» y una orientación del rostro hacia la audiencia al terminar la frase.",
    "reading": "La transcripción de palabras permite examinar la formulación. El audio permitiría comprobar la pausa; el video, la mirada. Su coordinación se estudia conservando intervalos. En este ejemplo pueden ofrecer una ocasión de respuesta; solo la continuación permitiría saber si alguien la toma.",
    "prompt": "¿Qué observación cambia si disponemos solo de audio?",
    "source": "calsamiglia",
    "lesson": 1
  },
  {
    "block": 5,
    "title": "El género organiza la intervención",
    "explanation": "Una intervención larga puede ser esperable en una conferencia. En una conversación, los turnos se relacionan con respuestas y oportunidades de intervención más frecuentes. Para explicar la participación interesa la secuencia completa y las posibilidades de responder.",
    "points": [
      "Heteroselección: quien habla elige al siguiente, por ejemplo mediante un nombre o una pregunta dirigida. Autoselección: alguien empieza sin ser elegido. La mirada y la pausa pueden acompañar el relevo; la continuación permite reconocer qué sucede.",
      "Una respuesta puede mantener el asunto, introducir una objeción o pedir una aclaración. Esa construcción conjunta forma parte de la organización textual del intercambio.",
      "El público presente y el público digital no participan del mismo modo. También se distingue el intercambio efectivo de la conferencia del diálogo pasado representado dentro del relato."
    ],
    "example": "Un docente explica durante cinco minutos; después abre preguntas y retoma una objeción.",
    "reading": "La apertura de preguntas permite respuestas y la objeción recibe una continuación. Eso aporta información sobre la participación. Una hipótesis de restricción tendría que examinar oportunidades negadas o intervenciones que se impiden, además de la duración del turno.",
    "prompt": "¿Qué evidencia mostraría una restricción de participación en este género?",
    "source": "guia-1",
    "lesson": 4
  }
],
 's3-e1':[
  {
    "block": 1,
    "title": "Una marca de voz necesita contraste",
    "explanation": "Una función vocal se explica relacionando la realización, su posición y lo dicho antes y después. La leyenda responde cómo se anota lo oído; el análisis responde qué relación organiza. Caldiz ofrece una investigación para pensar ese segundo problema y revisar hipótesis.",
    "points": [
      "«El café está bueno» atribuye una cualidad. «Bueno, pasemos al siguiente punto» usa la misma palabra como [[marcador-discursivo|marcador discursivo]] para anunciar una transición.",
      "En el ejemplo 18, Caldiz registra un cambio de [[nivel-tonal|nivel o altura tonal]] al pasar de «bueno» al grupo siguiente. Ubica cada [[unidad-tonal|unidad tonal]] y sigue el [[contorno-entonativo|contorno]] dentro de cada tramo.",
      "En este ejemplo de realización oral, en «ESTA es mi propuesta», la sílaba inicial de «esta» dura más y alcanza mayor altura que las próximas, sin aumentar apreciablemente el volumen. Si se acaba de mencionar otra propuesta, la prominencia ayuda a seleccionar la presente. También podría acompañar su presentación inicial; el cotexto permite decidir cuál lectura tiene apoyo.",
      "Las mayúsculas representan el destaque descrito en esta demostración. Para el episodio real hacen falta escucha, palabras próximas e intervalo. La lectura teórica orienta la explicación; la leyenda justifica la notación."
    ],
    "example": "En la demostración escrita, «bueno» puede preceder «pasemos al siguiente punto» o «volvamos a la propuesta».",
    "reading": "En este ejemplo didáctico, las expresiones siguientes distinguen avanzar a otro punto de retomar uno anterior. En la ficha, vuelve al registro y escucha cómo se realiza esa transición.",
    "prompt": "¿Qué caso obligaría a modificar nuestra interpretación del marcador?",
    "source": "caldiz",
    "lesson": 2
  }
],
 's3-e2':[
  {
    "block": 1,
    "title": "Revisar es cambiar una afirmación con razones",
    "explanation": "La revisión compara la interpretación inicial con el registro y con un criterio explícito de análisis. Puede corregir la categoría empleada, restringir una función propuesta o mantenerla con mejor fundamento. Una expresión técnica como «cambio de tema» también necesita justificación.",
    "points": [
      "Revisar la descripción: comprueba qué se oye y cómo lo nombraste. Si «sube el tono» describía una voz más fuerte, corresponde «aumenta la intensidad», siempre que lo sostenga la escucha.",
      "Revisar la función: relaciona la marca de voz con las palabras anteriores y posteriores. Un cambio de subtema se reconoce comparando el contenido. La pausa puede contribuir a organizar ese paso y cumplir otras funciones compatibles.",
      "Revisar el fundamento: explica qué dato o distinción cambió tu interpretación, qué mantienes y qué falta contrastar. Conserva el borrador para poder reconstruir esa revisión."
    ],
    "example": "Registro: «La propuesta tiene dos ventajas: reduce el costo y acorta el plazo. [pausa] En cuanto a sus límites, requiere personal especializado». Primera lectura: «la pausa expresa inseguridad». Revisión: «la pausa coincide con el paso de ventajas a límites y puede ayudar a delimitarlo».",
    "reading": "La nueva explicación distingue las palabras y la pausa, el criterio con que se reconoce el cambio de subtema y la función propuesta. Conserva abierta la posibilidad de respirar y declara qué contraste falta. En el episodio real, las palabras y la realización deben comprobarse en el registro.",
    "prompt": "¿Qué dato justificó el cambio y qué evidencia todavía falta?",
    "source": "guia-1",
    "lesson": 4
  }
],
 's4-e1':[
  topic(1,'Escribir y representar una posición','La enunciación escrita es el acto de dirigirse a otros por medio de un texto en una situación concreta. Quien escribe «Como estudiante, propongo que la dirección acuerde criterios para usar IA en los trabajos universitarios» asume la propuesta y señala quién puede actuar. Al planificar, escribir y revisar la carta, eliges desde qué posición hablas y qué papel atribuyes a los demás.',
   ['El tema es el asunto; la [[tesis|tesis]] es la posición que se defiende. Una [[razon-argumentativa|razón]] explica por qué sostenerla; un [[apoyo-argumentativo|apoyo]] aporta un dato, fuente o ejemplo pertinente. Una [[objecion|objeción]] plantea una dificultad a la que el autor responde.','La [[representacion|representación discursiva]] incluye cómo se presenta a personas, grupos y hechos. «Como estudiante» sitúa una voz individual; «los estudiantes exigimos» construye una voz colectiva que debe situarse en su relación con el grupo.'],
   'En el ejemplo de la lectura, un estudiante propone permitir la IA para revisar borradores si el autor justifica sus cambios. Da dos razones. Comparar formulaciones ayuda a elegir la más clara para el lector. Explicar la elección permite al docente valorar el criterio del estudiante. La UNESCO propone un uso educativo de la IA centrado en las personas. El autor retoma esa orientación para defender que sea el estudiante quien decida qué sugerencias acepta. Ante el riesgo de aceptarlas sin comprenderlas, propone conservar el borrador y explicar tres decisiones.',
   'La primera razón explica qué se gana al revisar el borrador. La segunda explica por qué conviene pedir que el autor justifique los cambios. La lectura previa contiene el párrafo completo y la referencia. El autor puede defender otra posición y fundamentarla.',
   'Reconoce en el ejemplo la propuesta, sus razones y las responsabilidades que atribuye a cada participante.','calsamiglia',5),
  {
    "block": 1,
    "title": "La modalidad en una carta abierta",
    "explanation": "«La dirección debería acordar criterios para usar IA en los trabajos universitarios». Con «debería», quien firma recomienda una medida a la dirección. Si escribe «Es posible que la dirección ya haya acordado esos criterios», expresa una duda sobre una decisión que quizá ya se tomó.",
    "points": [
      "La [[modalidad|modalidad]] indica cómo se sitúa quien escribe ante lo que dice. Cuando presenta una acción como obligatoria, permitida o recomendable, el valor es deóntico. Cuando indica con cuánta certeza presenta un hecho, el valor es epistémico."
    ],
    "exampleSummary": "Ejemplo de contraste · Cómo expresa una obligación el Reglamento de Becas de la UCE",
    "example": "«Se deberá destinar el 65% de las becas para excelencia académica y el 35 % por vulnerabilidad».",
    "reading": "«Se deberá destinar» expresa una obligación: modalidad deóntica. El reparto reserva una proporción mayor para excelencia académica y otra para vulnerabilidad. La formulación establece cómo debe distribuir la institución las ayudas y clasifica a sus posibles beneficiarios mediante esos criterios. El encabezado y los artículos 1–2 permiten reconstruir la autoridad y los responsables de la disposición.",
    "prompt": "Compara «debería acordar» en la carta con «se deberá destinar» en la norma. ¿Quién recomienda una medida y quién tiene autoridad para exigirla?",
    "source": "calsamiglia",
    "lesson": 0
  }
 ],
 's4-e2':[
  {
    "block": 1,
    "title": "Agencia y representación de participantes",
    "explanation": "«La comisión revisó las solicitudes» es una cláusula. Una cláusula es una unidad gramatical en la que se dice algo de alguien o de algo, normalmente mediante un verbo. Aquí «revisó» nombra la acción, «la comisión» indica quién la realizó y «las solicitudes» indica qué se revisó.",
    "points": [
      "El sujeto concuerda con el verbo. El agente es quien realiza la acción. En «Las solicitudes fueron revisadas por la comisión», el verbo concuerda con «las solicitudes», pero el agente sigue siendo la comisión. En «Se revisaron las solicitudes» el lector tendría que buscar en el resto del escrito quién las revisó.",
      "Una [[nominalizacion|nominalización]] permite presentar una acción o una cualidad mediante un sustantivo. Compara «La comisión revisó las solicitudes» con «La revisión de las solicitudes duró dos días». «Revisó» cuenta qué hizo la comisión. «La revisión» nombra esa misma acción y permite hablar de su duración. La segunda frase deja abierta la identidad de quien revisó.",
      "«Solicito que la dirección publique los criterios de uso de IA» es una petición. Quien escribe pide que actúe la dirección. «Me comprometo a indicar cómo usé la IA en mi borrador» es un compromiso. Quien firma asume la acción. En ambos casos, las palabras realizan un [[acto-habla|acto de habla]].",
      "Los actores sociales son las personas, grupos o instituciones que intervienen. La dirección puede decidir una medida y el profesorado aplicarla. Nombrar al estudiantado como «quienes usan IA» destaca una práctica. Llamarlo «quienes necesitan orientación» lo presenta desde una necesidad de apoyo."
    ],
    "example": "«La comisión revisó las solicitudes» / «Se revisaron las solicitudes».",
    "reading": "La primera versión vincula una actuación con la comisión; la segunda centra la atención en el trámite realizado. Si la comisión ya está identificada, el lector puede recuperar ese vínculo. Si aparece aislada, la segunda versión deja pendiente a quién atribuir la actuación. La diferencia permite analizar la representación de la responsabilidad en cada situación.",
    "prompt": "Explica quién aparece actuando, quién recibe la acción y qué responsabilidad se reconstruye con el resto del texto.",
    "source": "fairclough",
    "lesson": 0
  }
],
 's5-e1':[
  topic(1,'El lector aporta conocimientos','Cuando alguien dice «Marta volvió a cantar en el coro», comunica su regreso y da por sabido que Marta ya cantaba allí. En una conversación también entendemos cosas que el hablante sugiere por la manera en que responde.',
   ['Una [[presuposicion|presuposición]] es información que quien habla presenta como ya compartida. La pista aquí es «volvió a». Incluso si decimos «Marta no volvió a cantar en el coro», seguimos dando por sentado que antes cantaba allí.',
    'Una [[implicatura|implicatura conversacional]] es algo que el hablante da a entender y que el oyente reconstruye en esa situación. Si invitas a cenar a alguien y responde «Mañana madrugo», puedes entender que prefiere quedarse en casa. Si añade «pero iré un rato», retira esa sugerencia y sigue siendo cierto que madruga.',
    'En la carta, «mantengamos el permiso» presenta el permiso como existente. Al comentar ese pasaje puedes precisar «entendí que ya teníamos permiso por la palabra “mantengamos”». Para localizar tu comentario en el [[corpus|corpus]] de la actividad basta indicar de quién es la carta y en qué párrafo aparece.'],
   '«Adjunte nuevamente el certificado».','En la viñeta, «nuevamente» presenta una entrega anterior como información compartida. La persona que recibe la indicación puede aceptarla o aclarar que es su primer trámite. En la segunda escena, «algunos grupos» puede sugerir que quedan entregas pendientes. «De hecho, todos» retira esa sugerencia.',
   'Distingue qué información presenta el hablante como compartida y qué te lleva a entender su respuesta en esa situación.','escandell',1)
 ],
 's5-e2':[
  {
    "block": 1,
    "title": "Poner a prueba una inferencia",
    "explanation": "Leer una carta implica reconstruir qué propone el autor, para quién y bajo qué condiciones. Sus palabras y la situación orientan las inferencias del lector. El comentario del compañero permite comprobar qué propuesta entendió y qué información utilizó.",
    "points": [
      "Señala las palabras que permiten identificar la propuesta y sus condiciones.",
      "Comprueba tu lectura con el resto de la carta: una condición posterior puede precisar el alcance de la propuesta.",
      "En «el próximo semestre», la [[deixis|deixis temporal]] exige situar la fecha desde la que se escribe. Para interpretar «esta asignatura», identifica el curso al que se refiere la carta."
    ],
    "example": "«A partir del próximo semestre, propongo permitir IA para revisar los ensayos de esta asignatura».",
    "reading": "«Propongo» presenta una iniciativa del autor. «Para revisar» y «los ensayos» delimitan el uso de IA y los textos previstos. La fecha de la carta y el curso al que se refiere permiten situar el semestre y la asignatura. Con esas pistas, el lector reconstruye el alcance de la propuesta.",
    "prompt": "Señala qué información permite precisar la lectura de una condición.",
    "source": "brown-yule",
    "lesson": 1
  },
  {
    "block": 1,
    "title": "Del significado local al tema global",
    "explanation": "Al leer se pueden distinguir tres escalas. Una frase se enlaza con la que la precede. Varias frases desarrollan juntas una razón o una explicación. Al relacionar esos pasajes, el lector reconstruye qué sostiene el texto en su conjunto.",
    "points": [
      "La [[microestructura|microestructura]] se aprecia en los enlaces cercanos. En «Pedimos criterios comunes. Necesitamos conocerlos antes de escribir», el pronombre «los» remite a «criterios comunes». Esa referencia permite saber qué necesitan conocer los estudiantes.",
      "En el nivel intermedio o [[mesoestructura|mesoestructura]], interesa qué hacen juntas varias frases. Si un párrafo describe las dificultades que crean las indicaciones distintas y el siguiente propone un acuerdo, el primero explica el problema y el segundo presenta una respuesta.",
      "La [[macroestructura|macroestructura]] es la organización del significado global. En esta carta podría resumirse así: «Los estudiantes piden acordar criterios de uso de IA para saber cómo revisar sus trabajos». Una síntesis fiel conserva las condiciones que limitan la propuesta.",
      "Usa las [[macrorreglas|macrorreglas]] de la lectura para decidir qué puedes abreviar. Si la carta autoriza únicamente revisar la ortografía y la puntuación, «aspectos de la escritura» ampliaría el permiso. Para comunicar bien la tesis, conserva los dos usos.",
      "En «La IA responde rápido. Por tanto, su respuesta es correcta», el conector enlaza las frases y el lector puede seguir la conclusión. Para sostenerla haría falta mostrar que la respuesta es correcta. La rapidez por sí sola aporta otra clase de información."
    ],
    "example": "Una carta dice «Propongo permitir IA para revisar borradores cuando podamos justificar los cambios». El compañero resume «Propone permitir la IA».",
    "reading": "El resumen amplía la propuesta a cualquier uso de IA. «Propone permitir IA para revisar borradores, siempre que el autor justifique los cambios» conserva el uso permitido y su condición.",
    "prompt": "Conserva en la síntesis la propuesta, sus razones y las condiciones que delimitan su alcance.",
    "source": "van-dijk",
    "lesson": 2
  }
],
 's6-e1':[
  {
    "block": 1,
    "title": "La composición orienta la lectura",
    "explanation": "Imagina que alguien va al ensayo del coro y suele acudir a la sala habitual. Los dos avisos del cuadro comunican el mismo cambio de sala con las mismas palabras. Fíjate en dónde aparece «Esta vez ensayamos en el auditorio» en cada versión.",
    "points": [
      "El título «Ensayo del coro» forma parte del [[paratexto|paratexto]] que presenta el aviso. La posición indica por dónde puede empezar la lectura. En el primer aviso aparece arriba «Ensayo del coro». En el segundo, el cambio de sala ocupa ese lugar. En este contexto, verlo al principio puede ayudar a quien ya conoce la hora y busca dónde ir.",
      "La prominencia es lo que hace que algo destaque a la vista, por ejemplo el tamaño y el grosor de las letras. El encuadre es lo que agrupa o separa la información. En el segundo aviso, un recuadro separa el nuevo lugar del resto.",
      "En tu carta, conserva las palabras del título y del pasaje. Si el pasaje dice «Propongo permitir la IA solo para revisar borradores», puedes destacar únicamente la propuesta en una presentación y destacar también la condición en la otra. Así puedes observar qué parte se lee primero y cómo se entiende el alcance de la propuesta."
    ],
    "example": "En el primer aviso, el nuevo lugar de ensayo aparece al pie. En el segundo, «Esta vez ensayamos en el auditorio» aparece al comienzo.",
    "reading": "Destacar el cambio de sala propone un recorrido de lectura. Lo que encontró primero una persona concreta se conoce al escuchar su respuesta.",
    "prompt": "Relaciona una decisión de presentación de la carta con lo que el compañero identifica al leerla.",
    "source": "kress",
    "lesson": 3
  }
],
 's6-e2':[
  topic(1,'Revisar la carta a partir de la lectura del compañero','Un comentario permite comparar lo que querías comunicar con lo que alguien entendió de un pasaje. La decisión de presentación de la clase anterior ya cuenta. Para explicar las otras dos decisiones, vuelve a las palabras de tu borrador que comentó tu compañero.',
   ['Una decisión puede precisar quién habla. Si el borrador dice «los estudiantes exigimos» y el compañero pregunta a quiénes representa esa voz, quien firma puede elegir «como estudiante, solicito» para asumir la petición a título personal.',
    'También se puede conservar una formulación. Si el lector identifica que «solo para revisar borradores» delimita el permiso, su comentario explica por qué esas palabras conviene mantenerlas.',
    'Si consultaste IA, puedes contrastar su sugerencia con el pasaje y el comentario recibido para explicar tu decisión.'],
   'Borrador: «Los estudiantes exigimos criterios comunes». Comentario: «Entendí que hablabas por todo el curso. ¿Lo acordamos entre todos?».','La autora elige «Como estudiante, solicito criterios comunes». Mantiene la petición de criterios y cambia la voz colectiva por una individual, porque solo ella firma la carta.',
   'Retoma la decisión de presentación y justifica las otras dos con los pasajes y comentarios correspondientes.','calsamiglia',3)
 ],
 's7-e1':[
  {
    "block": 1,
    "title": "Elegir un enfoque cambia la investigación",
    "explanation": "En el primer párrafo, Sarayaku cuenta que la Corte le comunicó el fallo. También recuerda que su pueblo seguía el caso desde 2003. Al final habla ante la opinión pública en nombre de quienes defenderán que la sentencia se cumpla.",
    "points": [
      "La categoría «primera persona del plural» permite seguir a quien habla. En «nos ha comunicado», el pueblo recibe la noticia. En «estaremos atentos», el mismo pueblo anuncia lo que hará.",
      "La matriz muestra tres formas de leer esos pasajes. Fairclough ayuda a seguir el paso de una decisión judicial a un pronunciamiento público. Van Dijk permite examinar qué necesita saber el destinatario. Wodak ayuda a reconocer a quién atribuye el pueblo el mérito de la victoria."
    ],
    "example": "Sarayaku recuerda el proceso que siguió y anuncia ante sus lectores que vigilará el cumplimiento de la sentencia.",
    "reading": "El título identifica a los destinatarios. El plural y la firma de José Gualinga como presidente muestran cómo se presenta la voz colectiva.",
    "prompt": "¿Qué papel se atribuye el pueblo cuando relata el proceso y cuando anuncia lo que hará?",
    "source": "pardo",
    "lesson": 1
  }
],
 's7-e2':[
  {
    "block": 1,
    "title": "Contextualizar exige fuentes y función",
    "explanation": "Para entender qué vigilará el pueblo, podemos empezar por las palabras que siguen a «estaremos atentos». El quinto párrafo menciona el cumplimiento de la sentencia y el respeto a los territorios indígenas frente a actividades extractivas.",
    "points": [
      "Goodwin y Duranti distinguen cuatro dimensiones del contexto. El cuadro muestra qué pistas aporta el escrito y qué dimensión requeriría observar a las personas mientras intervienen.",
      "Para precisar una de las medidas del fallo, consulta el punto 3 de «Y dispone», página 100. El Estado debe consultar previamente al pueblo ante los proyectos previstos allí que puedan afectar su territorio. La consulta debe ser adecuada y efectiva."
    ],
    "example": "El párrafo 5 enlaza la satisfacción por la victoria con el compromiso de vigilar lo que ocurra después.",
    "reading": "El comunicado permite reconocer cómo interpreta Sarayaku la decisión. La sentencia permite identificar a quién corresponde consultar, a quién se debe consultar y ante qué proyectos.",
    "prompt": "¿Qué aporta la sentencia a la lectura de «estaremos atentos»?",
    "source": "guia-3",
    "lesson": 0
  },
  {
    "block": 1,
    "title": "De una formulación a un problema social",
    "explanation": "Al recoger la decisión de la Corte en un escrito dirigido a la opinión pública, Sarayaku la sitúa en la historia de su lucha. Esta relación entre textos se llama intertextualidad. Podemos observar qué conserva el pueblo del fallo y qué añade al tomar la palabra.",
    "points": [
      "La Corte establece obligaciones para el Estado. En el quinto párrafo, Sarayaku reconoce el apoyo de otras personas y organizaciones y vincula su victoria con la defensa de los territorios de otros pueblos indígenas. Así amplía el alcance público de su mensaje."
    ],
    "exampleSummary": "Contraste opcional · Cómo justifica el reparto el Reglamento de Becas",
    "example": "El artículo 3 distingue dos criterios de asignación y los considerandos exponen las razones de la norma.",
    "reading": "En los considerandos, la institución invoca inclusión y equidad. El artículo distribuye las ayudas según dos criterios. Comparar ambas partes permite examinar cómo justifica esa decisión.",
    "prompt": "¿Qué añade la voz de Sarayaku al comunicar la decisión de la Corte?",
    "source": "guia-3",
    "lesson": 2
  }
],
 's8-e1':[
  {
    "block": 1,
    "title": "Triangular para resolver una dificultad",
    "explanation": "Las dos fuentes responden a preguntas distintas. El pronunciamiento muestra cómo explica Sarayaku la victoria y qué se compromete a vigilar. La sentencia precisa qué medidas dispuso la Corte y quién debía adoptarlas.",
    "points": [
      "En el quinto párrafo, la defensa de los territorios frente a actividades extractivas sitúa la vigilancia en un problema que también concierne a otros pueblos indígenas.",
      "El punto 3 documenta una de las medidas del fallo. Para estudiar su cumplimiento posterior, harían falta registros de lo que se hizo después de la sentencia."
    ],
    "example": "Sarayaku anuncia su vigilancia. La Corte establece una obligación de consulta para el Estado.",
    "reading": "Comparar los dos documentos permite distinguir el compromiso público del pueblo, la obligación estatal y la pregunta sobre lo que ocurrió después.",
    "prompt": "¿Qué parte de tu interpretación puedes respaldar con cada documento?",
    "source": "wodak",
    "lesson": 3
  }
],
 's8-e2':[
  {
    "block": 0,
    "title": "Transferir una operación a un caso nuevo",
    "explanation": "Transferir consiste en usar con otro caso una forma de analizar que ya conoces. En Sarayaku, el plural ayudaba a reconocer quién tomaba la palabra. En la conversación del café, «perdón» introduce una reparación en el modo de dirigirse a Cristina. En el aviso siguiente, la pregunta orienta la atención hacia otras palabras.",
    "points": [
      "Pregunta de análisis. ¿Qué cambio comunica el aviso y qué permite saber sobre su duración?"
    ],
    "example": "En la entrada principal de un edificio hay un cartel que dice «Desde el lunes, el ingreso será por la puerta lateral».",
    "reading": "«Desde el lunes» fija el inicio y «por la puerta lateral» indica a los visitantes dónde entrar. El cambio podría ser temporal, por ejemplo, durante unas obras. Otra lectura es que la puerta lateral será la entrada habitual. El aviso permite fijar el comienzo y deja abierta la duración. Para distinguir ambas lecturas, buscaría el plazo del cambio en un comunicado de administración o en un aviso posterior.",
    "prompt": "Señala qué marcas sostienen tu lectura y qué fuente te ayudaría a distinguirla de la alternativa.",
    "source": "guia-3",
    "lesson": 4
  }
],
 's9-e1':[
  topic(1,'Personas y destinatarios se reconstruyen','En el discurso del Nobel, Rigoberta Menchú Tum habla ante el Comité, las autoridades, sus compatriotas y el resto del público de la ceremonia. El saludo y las palabras con que valora el premio permiten distinguir a quién se dirige y de quién habla.',
   ['Quien habla. La forma «considero» está en primera persona. Menchú presenta la valoración del premio como suya.','A quién se dirige. El saludo nombra al Comité Nobel y a sus compatriotas guatemaltecos entre los destinatarios.','De quién habla. Al mencionar los derechos de los pueblos indígenas, Menchú presenta al público la lucha colectiva con la que vincula el premio.'],
   'Del saludo a «Considero este Premio» · Discurso de aceptación del Nobel, 1992.','Menchú recibe el premio a título personal y usa su intervención ante ese público para dar al premio un sentido colectivo. En el cuadro puedes comparar cómo cambian las referencias a quien habla y a quien escucha en otras situaciones.',
   '¿Qué marca permite identificar a quien habla y qué expresión identifica a las personas a las que se dirige?','calsamiglia',0)
 ],
 's9-e2':[
  {
    "block": 1,
    "title": "Responsabilidad y perspectiva",
    "explanation": "Menchú expresa la emoción de recibir el Nobel y después propone una manera de entenderlo ante su público. En el párrafo que comienza «Considero este Premio», contrapone el galardón personal y la conquista colectiva.",
    "points": [
      "Al decir «no como… sino como…», rechaza leer el premio como distinción exclusivamente personal y sostiene que reconoce una lucha colectiva. El cuadro separa esas dos perspectivas y muestra quién asume la segunda.",
      "En el pasaje del agua, Márquez menciona a dos grupos y ella misma compara sus condiciones de vida. La comparación explica por qué el acceso al agua importa para su propuesta de unidad."
    ],
    "example": "«Considero este Premio, no como un galardón hacia mí en lo personal, sino como una de las conquistas […]».",
    "reading": "La primera persona identifica a Menchú como quien valora el premio. La construcción con «sino» muestra qué interpretación sostiene ante su público.",
    "prompt": "¿Qué interpretación del premio propone Menchú y qué palabras permiten reconocerla?",
    "source": "caldiz",
    "lesson": 1
  }
],
 's10-e1':[
  {
    "block": 1,
    "title": "La voz de Davis en la respuesta de Márquez",
    "explanation": "En la entrevista de LatFem de 2021, las periodistas preguntan a Francia Márquez por su candidatura y por la posibilidad de construir unidad entre los feminismos. Márquez propone reconocer las diferencias que afectan a las mujeres y retoma una reflexión de Angela Davis para explicarlo.",
    "points": [
      "Qué idea recupera. Márquez presenta como de Davis una crítica a tomar el avance de una figura política como medida del avance de todas las mujeres. La imagen del «techo de cristal» nombra las barreras poco visibles para acceder a puestos de poder.",
      "Qué aporta Márquez. Al decir que está en el mismo lugar, se reconoce en esa orientación. Luego compara la experiencia de mujeres de la capital que abren el grifo con la de mujeres de una zona rural cuyas hijas reciben agua con mercurio.",
      "Para qué le sirve esa voz. Márquez se apoya en la reflexión que atribuye a Davis y, con la comparación del agua, sostiene que una lucha común necesita reconocer esas diferencias."
    ],
    "exampleSummary": "Otro ejemplo · Cómo cambia el sentido con «aseguró» y «admitió»",
    "example": "«La directora aseguró que se habían cancelado dos funciones» / «La directora admitió que se habían cancelado dos funciones».",
    "reading": "La información atribuida a la directora es la misma. «Aseguró» la presenta como una afirmación firme y «admitió» como un reconocimiento. El resto de la noticia ayudaría a entender ante qué preguntas o reclamos se produjo.",
    "prompt": "¿Para qué le sirve a Márquez incorporar la reflexión que atribuye a Davis?",
    "source": "calsamiglia",
    "lesson": 2
  }
 ],
 's10-e2':[
  topic(1,'Revisar una atribución con marcas','Cuando revises a quién se atribuye una idea, localiza la expresión que presenta su fuente. Lee también lo que viene después para reconocer dónde interviene quien relata o responde.',
   ['En una entrevista publicada, las preguntas introducen el asunto y cada respuesta puede retomar palabras de otras personas. Las expresiones que introducen esas voces ayudan a seguir quién sostiene cada idea.'],
   'En la entrevista de LatFem, Márquez presenta una idea de Davis y añade «dice ella». El párrafo siguiente empieza «Y yo creo que hoy estoy en el mismo lugar».','«Dice ella» remite a Davis. Con «yo creo», Márquez expresa su coincidencia con esa orientación. El ejemplo del agua muestra cómo desarrolla su propia postura sobre la unidad entre feminismos.',
   '¿Qué palabras indican que Márquez asume ahora la valoración?','marquez',4)
 ],
 's11-e1':[
  {
    "block": 1,
    "title": "Género, secuencia y medio",
    "explanation": "En la UNAE, el Comité de Becas aprueba las bases y el cronograma en una resolución. La Dirección de Bienestar Universitario presenta esa decisión en un aviso dirigido al estudiantado. Las dos piezas tratan de las mismas ayudas y cada una hace algo distinto.",
    "points": [
      "En la resolución, «Aprobar» y «Notifíquese» permiten reconocer a una autoridad que toma una decisión y dispone su publicación. En el aviso, el saludo sitúa a los estudiantes como destinatarios. Las fechas y el enlace a las bases orientan la postulación.",
      "Su género se reconoce por la acción de cada pieza. Para estudiar una secuencia, mira cómo se relacionan las frases de un tramo. Por ejemplo, las razones que da un documento pueden sostener una decisión. Para reconocer su medio y su soporte, fíjate en cómo se difunde y dónde se lee."
    ],
    "example": "La resolución aprueba bases y cronograma. El aviso comunica la decisión y orienta la postulación.",
    "reading": "La resolución y el aviso comparten el tema y el modo escrito. Su propósito y su destinatario explican qué información aparece primero y qué palabras se usan.",
    "prompt": "¿Qué palabras indican quién decide y cuáles indican qué puede hacer el lector?",
    "source": "calsamiglia",
    "lesson": 0
  }
],
 's11-e2':[
  topic(1,'Recontextualizar implica seleccionar','Al pasar de una carta abierta a un aviso, cambia la acción que se espera del destinatario. Quien lee la carta como parte de la comunidad universitaria puede pasar a ser la persona a quien se dirige la pregunta del aviso.',
   ['En la carta, el autor pide una decisión a la dirección. En el aviso, cuenta lo que propuso e invita al estudiantado de primer semestre a sugerir ejemplos. En ambas piezas, la decisión está pendiente.','Si adaptas una decisión ya aprobada, conserva a quién se atribuye y las condiciones que importan al lector. En el caso de la UNAE, el aviso enlaza la resolución del comité y destaca las fechas en que se puede postular.'],
   'La misma propuesta pasa de una carta abierta a un aviso para primer semestre.','«Propongo que» pide una decisión a la dirección. «Propuse» informa de la petición. La pregunta «¿qué ejemplos te ayudarían?» invita al estudiante a responder.',
   '¿Qué palabras indican quién puede decidir y quién puede responder?','fairclough',3)
 ],
 's12-e1':[
  topic(1,'De las evidencias al argumento parcial','Un argumento parcial responde a una parte de la pregunta del expediente. La explicación une dos pasajes y dice qué permite ver su comparación.',
   ['Retomamos la carta y el aviso de la semana 11. En la carta, «propongo que» presenta a la dirección una decisión por tomar. En el aviso, una pregunta directa invita a estudiantes de primer semestre a sugerir ejemplos.','Una objeción posible es que los estudiantes también pueden leer la carta. Pueden hacerlo. La afirmación más precisa es que el aviso les pide responder de manera directa. El límite aparece al hablar del efecto. Para saber cómo entendieron la pregunta, harían falta respuestas de quienes leyeron el aviso.'],
   'En la carta, «Propongo que la carrera publique ejemplos de uso de IA». En el aviso de aula, «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».','Los dos textos comparten el tema y se dirigen de manera directa a personas distintas. La carta pide a la dirección que publique ejemplos y el aviso pide al estudiantado que sugiera cuáles le ayudarían.',
   '¿Qué relación sostienen estos pasajes y qué dato serviría para estudiar cómo leyeron el aviso?','guia-5',4)
 ],
 's12-e2':[
  topic(1,'Un salto inferencial necesita un puente','Para afirmar que una pieza retoma otra, busca la marca que las vincula. En el aviso de la UNAE, el número de la resolución y el enlace permiten identificar qué decisión comunica Bienestar Universitario.',
   ['Fíjate en el paso entre lo que observas y lo que concluyes. Dos carteles sobre el cierre del mismo parque comparten tema. Una nota identificada como actualización de la primera versión aportaría evidencia de que uno modifica al otro.','Para revisar una comparación, distingue las palabras que sustentan lo que afirmas, la fuente del vínculo y los datos de lo que hizo el lector. Cada uno responde a una pregunta.'],
   '«Ambos carteles hablan del cierre del parque, así que uno actualiza al otro».','La conclusión se apoya en una regla implícita. Para sostenerla, hace falta una referencia a la primera versión, un número compartido que identifique la misma comunicación o un registro del cambio.',
   '¿Qué pista permitiría sostener que el segundo cartel actualiza al primero?','guia-5',5)
 ],
 's13-e1':[
  {
    "block": 1,
    "title": "Un texto puede combinar secuencias",
    "explanation": "En el ejemplo del taller de lectura, el texto cuenta un cambio, describe las condiciones del grupo y termina con una propuesta. El paso entre tramos se reconoce cuando cambia lo que hacen las frases.",
    "points": [
      "«En la siguiente entrega» ayuda a seguir el cambio en el tiempo. Cuando el texto indica cuántos estudiantes y ejemplares hay, pasa del relato a describir las condiciones del taller.",
      "«Conviene mantener» introduce la propuesta. El relato aporta un resultado que vale la pena examinar y la descripción sitúa los recursos para llevarla a cabo. Para saber qué produjo el cambio en las entregas, habría que comparar qué hicieron los estudiantes y cómo cambiaron sus escritos."
    ],
    "example": "«En el primer taller de lectura, el grupo entregó respuestas muy breves. La docente incorporó un intercambio en parejas y, en la siguiente entrega, aparecieron más referencias al cuento. El curso reúne a treinta estudiantes y cuenta con quince ejemplares impresos, con márgenes amplios para anotar. Conviene mantener el intercambio para contrastar interpretaciones, pero habrá que comprobar quiénes participan y qué cambia en cada escrito antes de atribuirle la mejora».",
    "reading": "El relato selecciona una dificultad, una intervención docente y un cambio posterior. La descripción presenta las condiciones del grupo. Juntos preparan la propuesta de mantener el intercambio y construyen una imagen de docencia que interviene y revisa sus decisiones. El texto ofrece una justificación provisional; establecer una relación causal requiere contrastar los resultados. Cada tramo adquiere función en esa intervención completa.",
    "prompt": "¿Qué marca y qué función justifican cada segmentación?",
    "source": "calsamiglia",
    "lesson": 0
  }
],
 's13-e2':[
  {
    "block": 1,
    "title": "Explicar y justificar tienen preguntas distintas",
    "explanation": "La primera frase del ejemplo explica por qué se inundó un patio. La segunda usa esa información para justificar el traslado de un encuentro. Cada una responde a una pregunta distinta.",
    "points": [
      "La frase con «porque» responde qué causó la inundación. La frase con «Por eso» propone una respuesta. La razón para trasladar el encuentro depende de que el salón esté disponible y permita realizarlo en condiciones adecuadas.",
      "Un texto expositivo organiza conocimiento. Dentro de él, una secuencia explicativa ayuda a resolver una duda concreta. En la lectura previa, «es decir» enlaza un término con su reformulación.",
      "Otro paso posible va del relato a la descripción. «Ayer falló una tubería» cuenta qué pasó. «El piso del pasillo está húmedo y resbaladizo» describe la situación que dejó la avería. La descripción permite entender por qué el incidente todavía importa."
    ],
    "example": "«El patio se inundó porque se tapó el desagüe. Por eso, propongo trasladar el encuentro al salón».",
    "reading": "El desagüe tapado explica la inundación. Para justificar el traslado, se toma en cuenta que el salón permite realizar el encuentro en condiciones adecuadas.",
    "prompt": "¿Qué pregunta responde cada frase y qué razón sostiene la propuesta?",
    "source": "calsamiglia",
    "lesson": 2
  }
],
 's14-e1':[
  {
    "block": 1,
    "title": "El argumento necesita una regla de paso",
    "explanation": "Para justificar una lectura, empieza por tres preguntas. ¿Qué sostienes? ¿Qué palabras te llevan a pensarlo? ¿Por qué esas palabras respaldan tu lectura? Considera después una objeción que te obligue a precisar lo que afirmas.",
    "points": [
      "Para reconstruir el argumento del ejemplo, ubica la hora del último autobús y la propuesta de adelantar la función. La ley de paso conecta ambas. La garantía respalda esa regla y la reserva indica una circunstancia en que habría que reconsiderar su aplicación.",
      "Al justificar tu lectura de un texto, usa la misma lógica. Márquez compara el acceso al agua en dos lugares y vincula el reconocimiento de esa diferencia con la posibilidad de actuar juntas. Ambas marcas respaldan la lectura de una unidad construida a partir de condiciones distintas."
    ],
    "example": "«Conviene adelantar la función porque termina después de que sale el último autobús».",
    "reading": "La regla de paso explica por qué el horario del autobús es pertinente para la propuesta. Parte del público depende de ese servicio para volver a casa. Si alguien señala que los sábados el último autobús sale más tarde, la objeción se comprueba revisando el horario de ese día.",
    "prompt": "¿Bajo qué condición dejaría de ser aceptable este paso?",
    "source": "wodak",
    "lesson": 1
  }
],
 's14-e2':[
  {
    "block": 1,
    "title": "Una respuesta modifica la interacción",
    "explanation": "Para analizar qué cambia en el diálogo ilustrado, sigue la palabra «accesible». La organización la usa para valorar la inscripción en línea. La estudiante introduce una condición que ese criterio deja fuera: disponer de conexión.",
    "points": [
      "La respuesta de la organización retoma la pregunta y ofrece un lugar y un horario de atención. El cambio que podemos ver está en lo que se ofrece y en el criterio con que se discute el acceso.",
      "Si analizas una conversación registrada, identifica cuándo y cómo se produjo. La viñeta muestra una situación representada que permite ensayar esa lectura."
    ],
    "example": "A: «La inscripción al taller de lectura es accesible: se completa en línea». B: «¿Y cómo se inscribe quien no tiene conexión?». A: «Por eso ofrecemos un punto de atención en el campus, de ocho a doce».",
    "reading": "La pregunta de B desplaza la discusión hacia quienes carecen de conexión. La respuesta de A ofrece atención presencial. Para estudiar si esa opción resulta accesible, examina el traslado y la disponibilidad en ese horario. Para estudiar un cambio en la atención institucional, compara otros intercambios y prácticas a lo largo del tiempo.",
    "prompt": "¿Qué modifica la respuesta y dónde se observa la modificación?",
    "source": "bolivar",
    "lesson": 3
  }
],
 's15-e1':[
  topic(1,'Contraejemplo y límite de evidencia','Al revisar una conclusión, conviene distinguir dos situaciones. A veces encontramos un pasaje que contradice lo que afirmamos. Otras veces la pregunta va más allá de lo que los documentos registran.',
   ['Un contraejemplo es un caso que contradice una afirmación general y obliga a corregirla.','Un límite de evidencia indica hasta dónde llega la conclusión con los datos disponibles.'],
   'Primera afirmación: «La carta y el aviso se dirigen exclusivamente a la dirección de la carrera». En el aviso leemos «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».',
   'Ese pasaje contradice «exclusivamente». La carta propone a la dirección que publique ejemplos de uso de IA y el aviso pide sugerencias a estudiantes de primer semestre. Para saber cómo entendieron el aviso sus destinatarios, harían falta respuestas de quienes lo leyeron. El comentario de un compañero de clase documenta su propia lectura.',
   '¿Qué afirmación corrige el aviso y qué queda por saber sobre sus lectores?','guia-6',4)
 ],
 's15-e2':[
  topic(0,'Convertir el análisis en una enseñanza','Enseñar análisis del discurso implica ayudar a relacionar una elección expresiva con lo que hace en una situación. Una consigna breve puede llevar desde observar una marca hasta explicar una responsabilidad, una posición o una acción. Material accesible y criterios claros hacen examinable ese razonamiento.',
   ['El lector debe poder localizar el segmento y producir una respuesta examinable.','Admite interpretaciones discrepantes que se justifiquen con evidencia.'],
   'Carta: «Propongo que la carrera publique ejemplos de uso de IA». Aviso: «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».','Pide al lector que señale qué se le pide a la dirección en la carta y qué se les pide a los estudiantes en el aviso. Una respuesta lograda usa una expresión de cada frase para explicar esa diferencia. Pregunta al lector qué parte de la consigna le ayudó a reconocerla.',
   '¿La dificultad observada procede del concepto, del material o de la instrucción?','guia-6',4)
 ],
 's16-e1':[
  topic(0,'Defender una decisión con evidencia','Una defensa hace comprensible la interpretación lograda: qué relación entre discurso y práctica permite explicar, qué segmentos la sostienen y por qué esas categorías ayudan. La objeción permite precisar o revisar ese razonamiento dentro del alcance de los datos.',
   ['Dos minutos: decisión y evidencia. Un minuto: pregunta y respuesta breve.','El último minuto permite registrar y cambiar de turno; no es otra exposición.'],
   '«Restringí mi conclusión a estos avisos porque mi selección no permite generalizar a todos los documentos».','La delimitación acompaña la explicación de lo encontrado: cómo esos avisos presentan una decisión o distribuyen información para sus destinatarios. El localizador y las categorías permiten reconstruir esa relación. Así se defiende tanto la interpretación como el alcance que tiene.',
   '¿Qué decisión puedes justificar con una evidencia concreta?','guia-6',4)
 ],
 's16-e2':[
  topic(0,'Cerrar un expediente conserva sus límites','El informe responde al problema mostrando cómo el discurso interviene en la situación estudiada. Pregunta, método, evidencias y categorías deben conducir a esa explicación. La autoevaluación permite reconocer qué se comprendió y qué decisión del análisis necesita todavía fundamento.',
   ['Los anexos pertinentes apoyan el argumento; no sustituyen su desarrollo.','Conserva el registro de cambios y distingue el archivo de entrega del respaldo editable.'],
   'Una objeción muestra que un aviso no acredita recepción; el cierre restringe esa afirmación y conserva el análisis de su formulación.','El cierre puede explicar cómo el aviso define a su destinatario, jerarquiza condiciones y propone una acción. Deja la recepción efectiva como investigación pendiente. La revisión conserva una interpretación sustantiva y precisa qué evidencia sostiene cada parte.',
   '¿La conclusión responde a la pregunta con el alcance que permiten las evidencias?','guia-6',4)
 ]
};

