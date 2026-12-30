import {foundations,distinctions} from './foundations.js';
// Exposition accompanies an existing agenda block; it adds no assignments or minutes.
// Examples identify their source; explanations accompany the existing course corpus.
const topic=(block,title,explanation,points,example,reading,prompt,source,lesson)=>({block,title,explanation,points,example,reading,prompt,source,lesson});
export const classContent={
 's1-e1':[
  ...foundations.map(item=>({...item,block:0})),
  {block:0,title:'El concepto de discurso en cinco autores',explanation:'Estas cinco tradiciones enfocan el [[discurso|discurso]] desde preguntas distintas: la enunciación, el diálogo, la formación histórica del saber, la práctica social y la mediación sociocognitiva. Revisa primero la tabla comparativa y despliega cada autor cuando necesites su definición y ejemplo.',perspectives:true,points:[],source:'guia-fundamentos'},
  topic(2,'Observar antes de atribuir intención','Un análisis riguroso separa lo que dicen las palabras, lo que aporta el contexto y las hipótesis sobre por qué el texto se formuló así.',
   ['Al tomar notas, mantén visibles tres planos distintos: qué palabras aparecen (o faltan), qué datos conoces sobre la situación y qué explicación propones.',
    'Una hipótesis analítica no cierra el caso; orienta qué datos conviene buscar. Ante «Se canceló la reunión», cabe pensar que el responsable ya figuraba en el encabezado del correo, lo que se comprueba en el [[cotexto|cotexto]]. Otra opción es que los avisos breves prioricen el hecho sobre quien decidió, hipótesis que se contrasta comparando otros avisos de la misma oficina.',
    'Recuerda que toda descripción parte de categorías explícitas: declarar qué rasgo observas te permitirá corregir tu lectura si aparecen datos nuevos.'],
   '«Se canceló la reunión».','La frase comunica la cancelación como un hecho consumado y pone la reunión en primer plano, sin nombrar a quien tomó la decisión. Para explicar esa omisión —en lugar de dar por hecho que se quiso ocultar algo— hace falta revisar el documento completo y las costumbres de ese género.',
   '¿Qué parte de tu afirmación puede comprobar otro lector directamente en la oración?','guia-2',4)
 ],
 's1-e2':[
  {...distinctions,block:1,example:null,cafeExample:true},
  topic(1,'Cuatro operaciones del análisis','Separar cuatro operaciones —observar, inferir, explicar y valorar— deja a la vista en qué se apoya cada afirmación del análisis y facilita revisarla con otros.',
   ['Observar señala palabras presentes o ausentes que cualquier lector puede comprobar; inferir deduce algo nuevo al cruzar esas marcas con lo que se sabe sobre la situación.',
    'Explicar propone por qué opera esa formulación en su contexto y qué pruebas la respaldan; valorar juzga si el texto cumple su propósito comunicativo declarando explícitamente el criterio.'],
   'Aviso B del diagnóstico: «Se suspendieron las becas de cuarenta estudiantes».','Observar: el aviso dice «Se suspendieron» y no nombra a quien tomó la decisión. Inferir: entiendo que esos estudiantes tenían una ayuda y que ahora se interrumpe; la resolución permitiría comprobar su alcance. Explicar: quizá se omite al responsable porque ya aparece en otra parte del documento; habría que leerlo completo. Valorar: como aviso aislado para saber ante quién reclamar, ofrece información insuficiente; el criterio es que identifique al órgano al que dirigirse.',
   'Distingue lo que puedes comprobar en el aviso, lo que interpretas y los datos que necesitas para sostenerlo.','guia-3',0),
  topic(4,'El contexto pone a prueba una lectura','Sumar el [[cotexto|cotexto]] o nuevos datos de la situación cambia el peso de una hipótesis: puede recuperar al actor omitido o dejar claro qué prueba sigue faltando.',
   ['El [[cotexto|cotexto]] reúne las palabras e intervenciones inmediatas que rodean al fragmento dentro del mismo documento.',
    'El [[contexto|contexto]] suma además las condiciones institucionales, la situación comunicativa y los conocimientos compartidos. Distinguir si una pista viene del propio texto o de una fuente externa vuelve más verificable tu explicación.'],
   'Versión 1: «El comité adoptó la medida. Se canceló la reunión». Versión 2: «Se canceló la reunión» como aviso aislado.','En la primera versión hay un candidato recuperable en el cotexto; en la segunda falta ese dato. Ninguna de las dos demuestra por sí sola una finalidad de ocultamiento.',
   '¿Qué cambió en la evidencia y qué sigue siendo una hipótesis?','guia-3',0)
 ],
 's2-e1':[
  {
    "block": 0,
    "title": "Enunciar construye una situación",
    "explanation": "La [[enunciacion|enunciación]] oral sitúa en tiempo real a quien habla, a sus destinatarios y al aquí y ahora del intercambio, siempre dentro de las reglas de un género.",
    "points": [
      "Al trabajar con la charla de Jorge Drexler, separa tres planos que conviven en la grabación: la conferencia presencial ante el público de TED, el diálogo pasado que relata y la difusión posterior del video.",
      "Localiza las marcas de [[deixis|deixis]] (persona, tiempo y lugar) y el [[acto-habla|acto de habla]] que realiza la intervención; luego comprueba en la continuación qué respuesta provoca.",
      "Antes de transcribir, identifica el asunto del fragmento y la idea principal que sostiene el orador para no perder el hilo al recortar."
    ],
    "example": "En un taller: «Hoy les propongo revisar nuestra primera explicación».",
    "reading": "«Hoy», «les» y «nuestra» construyen tiempo, destinatario y pertenencia; identificar sus referentes requiere conocer esa escena de aula. «Propongo» formula una invitación cuya aceptación solo se comprueba en la respuesta del grupo.",
    "prompt": "¿Qué participantes pertenecen a la escena observada y cuáles aparecen solo dentro del relato?",
    "source": "calsamiglia",
    "lesson": 0
  },
  {
    "block": 2,
    "title": "Transcribir implica seleccionar",
    "explanation": "Transcribir es una primera decisión analítica: eliges qué rasgos de la oralidad registrar según tu pregunta y los vuelves comprobables con una leyenda breve.",
    "points": [
      "Contrasta siempre cualquier subtítulo con la grabación. La puntuación de un subtítulo es una decisión de escritura que debe contrastarse con el audio.",
      "La leyenda precisa qué representa cada marca y la escucha decide dónde corresponde. En el taller usamos [pausa], [énfasis: palabra] (indicando si percibes mayor duración, altura o fuerza) e [inaudible].",
      "Una marca deja constancia de lo audible; su posible función requiere las palabras próximas y la continuación del intercambio."
    ],
    "example": "«No [pausa] aceptamos esa explicación».",
    "reading": "La marca [pausa] señala una interrupción breve después de «no» y la distingue de una emisión continua. Determinar si marca contraste, énfasis o respiración requiere examinar el cotexto y el audio real.",
    "prompt": "¿Qué dimensión necesita tu pregunta y qué queda fuera de esta transcripción?",
    "source": "calsamiglia",
    "lesson": 2
  }
 ],
 's2-e2':[
  {
    "block": 1,
    "title": "Palabras, voz y cuerpo",
    "explanation": "Al hablar en público, palabras, voz y cuerpo actúan de manera coordinada para señalar referencias, destacar ideas y regular el vínculo con la audiencia.",
    "exampleFirst": true,
    "points": [
      "Toma esta partitura como referencia para tu ficha 1: conservar intervalos exactos permite comprobar qué pausa o gesto coincide con qué palabras, en lugar de apoyarse en impresiones generales.",
      "Al describir la voz, nombra el rasgo audible concreto —[[nivel-tonal|altura tonal]], [[contorno-entonativo|contorno entonativo]], [[intensidad|intensidad]], timbre o pausa— y evita etiquetas imprecisas como «tono seguro».",
      "Al describir el cuerpo, separa el movimiento visible (mirada, gesto o postura) de la función comunicativa que propones, comprobando siempre qué ocurre después en el registro."
    ],
    "example": "«Esa es mi propuesta», acompañada de una pausa y de una mirada al público al cerrar la frase.",
    "reading": "La transcripción de palabras permite examinar la formulación; el audio comprueba la pausa y el video, la mirada. Su coordinación se estudia conservando intervalos, y solo la continuación muestra si alguien toma la ocasión de respuesta.",
    "prompt": "¿Qué observación cambia si dispones solo de audio?",
    "source": "calsamiglia",
    "lesson": 1
  },
  {
    "block": 5,
    "title": "El género organiza la intervención",
    "explanation": "Cómo se reparten los turnos y quién puede responder depende del género discursivo: una conferencia privilegia exposiciones largas, mientras que un seminario o una conversación abren relevos frecuentes.",
    "points": [
      "Heteroselección: quien habla elige al siguiente mediante un nombre o una pregunta dirigida. Autoselección: alguien empieza sin ser elegido. La mirada y las pausas suelen abrir el relevo, y la continuación muestra cómo se resuelve.",
      "Para explicar la participación interesa la secuencia completa y las posibilidades de responder: examinar oportunidades negadas o intervenciones que se impiden, además de la duración del turno.",
      "Mantén siempre separados el intercambio efectivo de la sala y el diálogo pasado que el conferencista reconstruye dentro de su relato."
    ],
    "example": "Un docente explica durante cinco minutos; después abre preguntas y retoma una objeción.",
    "reading": "Abrir un turno de preguntas habilita respuestas y la objeción recibe continuidad. Para sostener una hipótesis de restricción habría que examinar intervenciones impedidas u oportunidades negadas, no solo cuánto habló el docente.",
    "prompt": "¿Qué evidencia mostraría una restricción de participación en este género?",
    "source": "guia-1",
    "lesson": 4
  }
 ],
 's3-e1':[
  {
    "block": 1,
    "title": "Una marca de voz necesita contraste",
    "explanation": "La función discursiva de un rasgo prosódico nunca reside en una palabra suelta, sino en su contraste con las unidades tonales vecinas y el cotexto inmediato.",
    "points": [
      "Traslada la lógica del ejemplo 18 de Caldiz a tu grabación: ubica la [[unidad-tonal|unidad tonal]] del [[marcador-discursivo|marcador discursivo]] o del tramo elegido, describe su [[contorno-entonativo|contorno]] interno y compara el [[nivel-tonal|nivel tonal]] con que arranca el segmento siguiente.",
      "Observa cómo opera la [[prominencia|prominencia]] en contexto: en «ESTA es mi propuesta», alargar y elevar la primera sílaba puede contrastar una opción con otras ya dichas o destacarla al presentarla. El cotexto decide qué lectura tiene apoyo.",
      "Separa el papel de cada respaldo en tu ficha: la leyenda explica cómo anotaste lo oído, mientras que el estudio de Caldiz fundamenta qué función organizadora atribuyes a la voz."
    ],
    "example": "«Bueno, pasemos al siguiente punto» frente a «Bueno, volvamos a la propuesta».",
    "reading": "Las palabras que siguen al marcador diferencian avanzar hacia un tema nuevo de retomar uno anterior. Escuchar el salto de nivel tonal entre ambos tramos muestra cómo la voz acompaña esa transición.",
    "prompt": "¿Qué hallazgo en el audio te obligaría a cambiar tu interpretación del marcador?",
    "source": "caldiz",
    "lesson": 5
  }
 ],
 's3-e2':[
  {
    "block": 1,
    "title": "Revisar es cambiar una afirmación con razones",
    "explanation": "Revisar un análisis oral significa volver a la grabación y a las categorías teóricas para afinar descripciones, corregir saltos interpretativos y delimitar el alcance de tus conclusiones.",
    "exampleFirst": true,
    "points": [
      "Empieza comprobando la descripción misma: si anotaste «sube el tono» cuando la voz en realidad sonaba más fuerte, corrige a «aumenta la intensidad» apoyándote en la escucha.",
      "Para justificar una función organizadora, apóyate en las marcas verbales cercanas (como el contraste léxico o un conector temático) en vez de atribuir estados psicológicos sin indicios. Conserva tu borrador original para mostrar qué dato motivó el cambio."
    ],
    "example": "Registro: «La propuesta tiene dos ventajas: reduce el costo y acorta el plazo. [pausa] En cuanto a sus límites, requiere personal especializado». Primera lectura: «la pausa expresa inseguridad». Revisión: «la pausa coincide con el paso de ventajas a límites y puede ayudar a delimitarlo».",
    "reading": "La revisión distingue las palabras observables y la pausa, respalda el cambio de subtema con marcas léxicas, deja abierta la coexistencia con la respiración y declara qué contraste faltaría.",
    "prompt": "¿Qué dato justificó el cambio y qué evidencia todavía falta?",
    "source": "guia-1",
    "lesson": 4
  }
 ],
 's4-e1':[
  topic(1,'Escribir y representar una posición','Al planificar, escribir y revisar la carta abierta, quien firma asume la propuesta y señala quién puede actuar, configurando a la vez su postura argumentativa y la [[representacion|representación discursiva]] de los actores.',
   ['Organiza tu plan de carta alrededor de los cinco elementos trabajados en la lectura previa: destinatario, [[tesis|tesis]] acotada, dos [[razon-argumentativa|razones]] enlazadas a ella, un [[apoyo-argumentativo|apoyo]] verificable (como la guía de la UNESCO) y una [[objecion|objeción]] respondida.',
    'Elige conscientemente desde qué voz firmas: «Como estudiante, propongo…» asume una iniciativa individual; «Los estudiantes exigimos…» proyecta una voz colectiva cuya representatividad conviene justificar.'],
   'En el ejemplo integrado de la lectura previa, un estudiante propone autorizar la IA únicamente para revisar borradores cuando pueda justificar los cambios, respalda sus razones con la orientación de la UNESCO centrada en las personas y responde a la objeción del uso acrítico proponiendo conservar el borrador y documentar tres decisiones.',
   'Cada razón vincula la medida con un propósito formativo concreto, y la respuesta a la objeción acota las condiciones de la tesis en lugar de pasar por alto el riesgo. Puedes defender otra postura siempre que la fundamentes con el mismo cuidado.',
   'Reconoce en el ejemplo la propuesta, sus razones y las responsabilidades que atribuye a cada participante.','calsamiglia',5),
  {
    "block": 1,
    "title": "La modalidad en una carta abierta",
    "explanation": "La [[modalidad|modalidad]] manifiesta la postura de quien escribe ante lo que dice: con valor deóntico regula acciones (obligación, permiso o recomendación), con valor epistémico expresa grados de certeza y con valor apreciativo o valorativo califica un hecho.",
    "points": [
      "En tu propia carta, distingue recomendar una medida («La dirección debería acordar criterios para usar IA», deóntica y atenuada mediante [[cortesia|cortesía verbal]]), plantear una hipótesis («Es posible que ya exista un borrador», epistémica) y valorar una situación («criterios arbitrarios» o «pautas necesarias», valorativa).",
      "Observa cómo estas formas reflejan relaciones de [[poder-discursivo|poder]] institucional: una estudiante solicita o recomienda cuidando el trato, mientras que un reglamento impone obligaciones."
    ],
    "exampleSummary": "Ejemplo de contraste · Cómo expresa una obligación el Reglamento de Becas de la UCE",
    "example": "«Se deberá destinar el 65% de las becas para excelencia académica y el 35 % por vulnerabilidad».",
    "reading": "«Se deberá destinar» establece una obligación institucional (modalidad deóntica). El artículo fija dos criterios de asignación —excelencia académica y vulnerabilidad— que clasifican a los posibles beneficiarios, mientras el encabezado y los artículos 1–2 identifican al Consejo Universitario y a los órganos encargados de aplicarlo.",
    "prompt": "Compara «debería acordar» en la carta con «se deberá destinar» en la norma. ¿Quién recomienda una medida y quién tiene autoridad para exigirla?",
    "source": "calsamiglia",
    "lesson": 0
  }
 ],
 's4-e2':[
  {
    "block": 1,
    "title": "Agencia y representación de participantes",
    "explanation": "Las elecciones de [[clausula|cláusula]], [[agencia|agencia]] y [[nominalizacion|nominalización]] deciden qué actores aparecen como responsables de una acción y cuáles quedan desplazados o fuera de escena.",
    "exampleFirst": true,
    "points": [
      "Observa el desplazamiento progresivo de estas cuatro versiones: las dos primeras mantienen visible a la comisión, aunque cambian qué elemento abre la frase; en las dos últimas, el agente sale de la cláusula y el trámite pasa al primer plano. Antes de hablar de ocultamiento, comprueba siempre si el responsable aparece en el cotexto.",
      "Revisa en tu borrador cómo repartes papeles mediante [[acto-habla|actos de habla]] y denominaciones. «Solicito que la dirección publique criterios» (directivo) interpela a la autoridad, mientras «Me comprometo a documentar mis ajustes» (compromisorio) asume tu propia responsabilidad. Del mismo modo, llamar al estudiantado «quienes buscan atajos» o «quienes necesitan orientación» proyecta imágenes opuestas del mismo grupo."
    ],
    "example": "«La comisión revisó las solicitudes» / «Las solicitudes fueron revisadas por la comisión» / «Se revisaron las solicitudes» / «La revisión de las solicitudes duró dos días».",
    "reading": "La voz activa y la pasiva con agente mantienen explícita a la comisión; la pasiva con «se» y la nominalización priorizan el trámite realizado y omiten al agente dentro de esa cláusula.",
    "prompt": "Explica quién aparece actuando, quién recibe la acción y qué responsabilidad se reconstruye con el resto del texto.",
    "source": "fairclough",
    "lesson": 4
  }
 ],
 's5-e1':[
  {
    "block": 1,
    "title": "El lector aporta conocimientos",
    "explanation": "Comprender una carta exige cruzar lo dicho literalmente con [[inferencia|inferencias]] activadas por el texto —en especial [[presuposicion|presuposiciones]] e [[implicatura|implicaturas conversacionales]]— y con lo que sabes de la vida universitaria.",
    "exampleFirst": true,
    "points": [
      "Fíjate en la diferencia práctica entre ambas escenas: la presuposición («nuevamente») instala un supuesto de fondo que el interlocutor solo puede desmontar cuestionándolo de frente; la implicatura («algunos grupos»), en cambio, puede retirarse con una aclaración inmediata sin contradecir lo dicho.",
      "Al analizar la carta de tu compañero dentro de este [[corpus|corpus]] de aula, anota siempre el párrafo y la expresión concreta que activa cada lectura: por ejemplo, «mantengamos el permiso» da por sentado un permiso vigente, mientras «propongo autorizar» plantea algo nuevo."
    ],
    "example": "«Adjunte nuevamente el certificado». / «Algunos grupos entregaron». «De hecho, todos».",
    "reading": "En la primera escena, «nuevamente» presenta una entrega anterior como información compartida; en la segunda, «algunos grupos» puede sugerir que quedan entregas pendientes, pero «De hecho, todos» retira esa sugerencia sin contradicción.",
    "prompt": "Distingue qué información presenta el hablante como compartida y qué te lleva a entender su respuesta en esa situación.",
    "source": "escandell",
    "lesson": 1
  }
 ],
 's5-e2':[
  {
    "block": 1,
    "title": "Poner a prueba una inferencia",
    "explanation": "Al analizar el borrador de un compañero, toda inferencia sobre qué propone, a quién se dirige y bajo qué condiciones debe contrastarse con marcas verificables del texto completo.",
    "points": [
      "Revisa las expresiones de [[deixis|deixis]] temporal y situacional: referencias como «el próximo semestre» o «esta asignatura» solo cobran sentido preciso desde la fecha y el curso en que se escribe.",
      "Comprueba siempre tu lectura parcial contra los párrafos siguientes: una condición agregada más adelante puede acotar el alcance de la tesis inicial."
    ],
    "example": "«A partir del próximo semestre, propongo permitir IA para revisar los ensayos de esta asignatura».",
    "reading": "«Propongo» señala una iniciativa individual; «para revisar» y «los ensayos» acotan el uso y el género previstos; la fecha y el curso fijan los deícticos. Juntas, esas marcas delimitan el alcance real de la propuesta.",
    "prompt": "Señala qué información permite precisar la lectura de una condición.",
    "source": "brown-yule",
    "lesson": 1
  },
  {
    "block": 1,
    "title": "Del significado local al tema global",
    "explanation": "Resumir fielmente la tesis de un texto requiere articular su [[microestructura|microestructura]], su [[mesoestructura|mesoestructura]] y su [[macroestructura|macroestructura]] aplicando las [[macrorreglas|macrorreglas]] sin borrar las condiciones que restringen el argumento.",
    "exampleFirst": true,
    "points": [
      "Observa qué ocurre cuando una síntesis omite las restricciones de la tesis: el resumen suena más breve, pero termina atribuyendo al autor una postura más amplia de la que realmente defiende. Al responder las cinco preguntas de la ficha, comprueba que tu resumen conserve tanto el uso propuesto como su condición.",
      "Vigila también los enlaces de [[cohesion|cohesión]] local y la [[progresion-tematica|progresión temática]]: además de la anáfora y la elipsis, los conectores proponen relaciones lógicas que siempre hay que evaluar. Si un texto afirma «La IA responde rápido; por tanto, su respuesta es correcta», el [[conector|conector]] enlaza ambas frases en la superficie, pero la rapidez no demuestra validez."
    ],
    "example": "Una carta dice «Propongo permitir IA para revisar borradores cuando podamos justificar los cambios». El compañero resume «Propone permitir la IA».",
    "reading": "El resumen amplía la propuesta a cualquier uso de IA; en cambio, «Propone permitir IA para revisar borradores, siempre que el autor justifique los cambios» conserva el uso permitido y su condición.",
    "prompt": "Conserva en la síntesis la propuesta, sus razones y las condiciones que delimitan su alcance.",
    "source": "van-dijk",
    "lesson": 2
  }
 ],
 's6-e1':[
  {
    "block": 1,
    "title": "La composición orienta la lectura",
    "explanation": "La [[composicion|composición visual]] organiza jerarquías y recorridos de lectura mediante la ubicación, la [[prominencia-visual|prominencia visual]] y el encuadre, incluso cuando no cambia ni una sola palabra.",
    "exampleFirst": true,
    "points": [
      "Este contraste muestra que el diseño no es mero adorno: el [[paratexto|paratexto]] («Ensayo del coro») identifica la actividad, mientras la posición, el tamaño y el recuadro deciden qué dato salta a la vista según lo que más necesita el destinatario.",
      "Al ensayar dos versiones de tu carta con las mismas palabras, prueba qué cambia si destacas solo la propuesta frente a destacar juntas la propuesta y su condición. Escuchar qué vio primero tu compañero te dará evidencia concreta para tu primera decisión de revisión."
    ],
    "example": "En el primer aviso, el nuevo lugar de ensayo aparece al pie. En el segundo, «Esta vez ensayamos en el auditorio» aparece al comienzo.",
    "reading": "En el modelo de Kress y van Leeuwen, la posición indica por dónde puede empezar la lectura, la prominencia es lo que hace que algo destaque y el encuadre es lo que agrupa o separa la información. Qué capta primero un lector real se comprueba escuchando su respuesta.",
    "prompt": "Relaciona una decisión de presentación de la carta con lo que el compañero identifica al leerla.",
    "source": "kress",
    "lesson": 3
  }
 ],
 's6-e2':[
  {
    "block": 1,
    "title": "Revisar la carta a partir de la lectura del compañero",
    "explanation": "Revisar con criterio implica contrastar lo que quisiste decir con lo que otro lector entendió a partir de tus palabras, justificando tanto lo que cambias como lo que decides conservar.",
    "exampleFirst": true,
    "points": [
      "La decisión de presentación de la clase anterior ya cuenta como la primera de las tres. Para las decisiones 2 y 3, revisa los comentarios recibidos sobre voz, agencia, modalidad, implícitos o razones; conservar un pasaje también es una decisión válida si confirmas que comunicó el matiz buscado.",
      "Si consultaste una herramienta de IA durante la revisión, contrasta su sugerencia con el comentario de tu compañero y explica por qué decidiste aceptarla, ajustarla o descartarla."
    ],
    "example": "Borrador: «Los estudiantes exigimos criterios comunes». Comentario: «Entendí que hablabas por todo el curso. ¿Lo acordamos entre todos?».",
    "reading": "La autora elige «Como estudiante, solicito criterios comunes»: mantiene la petición y sustituye la voz colectiva por una individual porque solo ella firma la carta.",
    "prompt": "Retoma la decisión de presentación y justifica las otras dos con los pasajes y comentarios correspondientes.",
    "source": "calsamiglia",
    "lesson": 3
  }
 ],
 's7-e1':[
  {
    "block": 1,
    "title": "Elegir un enfoque cambia la investigación",
    "explanation": "Escoger un enfoque del análisis crítico del discurso orienta qué preguntas se plantean sobre un texto, qué [[categoria-analisis|categorías]] se activan y qué datos de contexto hacen falta.",
    "exampleFirst": true,
    "points": [
      "Las tres filas parten del mismo pronunciamiento de Sarayaku y cada enfoque selecciona indicios distintos. Fairclough rastrea la [[practica|práctica discursiva]] y la [[interdiscursividad|interdiscursividad]] que llevan un fallo judicial al debate público. Van Dijk indaga qué necesita saber el destinatario según los [[modelo-contexto|modelos de contexto]], y Wodak examina mediante [[nominacion-predicacion|nominación y predicación]] a quién atribuye el pueblo el mérito de la victoria.",
      "Para ver el enfoque sociocognitivo de van Dijk en acción sobre un texto completo, la lectura y el mapa mental de la actividad asincrónica sobre «Una petición en defensa de Microsoft» (Wodak y Meyer, 2003, pp. 149–170) muestran paso a paso cómo se conectan la macroestructura (la petición), la polarización léxica (las palabras), los destinatarios diferenciados (el contexto) y las creencias ideológicas.",
      "Para tu ensayo, selecciona el enfoque que ilumine mejor tu pregunta en lugar de acumular términos de los tres sin hilo conductor."
    ],
    "example": "Sarayaku recuerda que seguía el caso desde 2003 y anuncia ante la opinión pública que vigilará el cumplimiento de la sentencia.",
    "reading": "El título identifica al público; la primera persona plural y la firma de José Gualinga como presidente construyen una voz colectiva que interpreta el fallo y proyecta su vigilancia futura.",
    "prompt": "¿Qué papel se atribuye el pueblo cuando relata el proceso y cuando anuncia lo que hará?",
    "source": "pardo",
    "lesson": 1
  }
 ],
 's7-e2':[
  {
    "block": 1,
    "title": "Contextualizar exige fuentes y función",
    "explanation": "Contextualizar en análisis del discurso supone incorporar únicamente los datos situacionales, verbales o documentales que aclaran una dificultad concreta del pasaje, separando lo que aporta el texto de lo que proviene de fuentes externas.",
    "points": [
      "Las cuatro dimensiones del contexto de Goodwin y Duranti ayudan a ordenar tus pruebas. La fecha y la firma fijan la localización socioespacial, y el [[cotexto|cotexto]] enlaza el cierre con la sentencia del inicio. En el comunicado escrito también puedes analizar el tamaño del título, la posición de la firma y los elementos gráficos visibles. Para describir un gesto o una mirada, haría falta un registro de la intervención.",
      "Para entender qué vigilará el pueblo al decir «estaremos atentos», hace falta acudir al contexto extrasituacional. El punto 3 de «Y dispone» (página 100 de la sentencia) obliga al Estado a realizar una consulta previa, adecuada y efectiva ante proyectos que afecten el territorio."
    ],
    "example": "El pasaje de cierre enlaza la satisfacción por la victoria con el compromiso de vigilar lo que ocurra después.",
    "reading": "El comunicado documenta cómo interpreta Sarayaku el fallo, mientras que la sentencia precisa quién está obligado a consultar, a quién y ante qué proyectos.",
    "prompt": "¿Qué aporta la sentencia a la lectura de «estaremos atentos»?",
    "source": "guia-3",
    "lesson": 0
  },
  {
    "block": 1,
    "title": "De una formulación a un problema social",
    "explanation": "Mediante la [[intertextualidad|intertextualidad]], la [[interdiscursividad|interdiscursividad]] y la [[legitimacion|legitimación]], un texto enlaza decisiones puntuales con conflictos sociales, disputas de [[hegemonia|hegemonía]] y marcos ideológicos más amplios.",
    "points": [
      "Al llevar la sentencia de la Corte al espacio de la opinión pública, Sarayaku comunica las obligaciones del Estado, reconoce el apoyo solidario recibido y enlaza su victoria con la defensa de otros territorios indígenas, ampliando el alcance político del fallo.",
      "El análisis de van Dijk (2003, pp. 154–170) sobre la petición de Microsoft ofrece un contraste revelador: allí la [[ideologia|ideología]] neoliberal polariza a «nosotros» (innovadores y ciudadanos libres) frente a «ellos» (competidores envidiosos y funcionarios) mediante selecciones léxicas, implícitos y omisiones estratégicas."
    ],
    "exampleSummary": "Contraste opcional · Cómo justifica el reparto el Reglamento de Becas",
    "example": "El artículo 3 distingue dos criterios de asignación y los considerandos exponen las razones de la norma.",
    "reading": "En los considerandos, la institución invoca inclusión y equidad para legitimar los dos criterios de asignación del artículo 3. Comparar ambas secciones deja ver cómo se fundamenta una distribución desigual de recursos.",
    "prompt": "¿Qué añade la voz de Sarayaku al comunicar la decisión de la Corte?",
    "source": "guia-3",
    "lesson": 2
  }
 ],
 's8-e1':[
  {
    "block": 1,
    "title": "Triangular para resolver una dificultad",
    "explanation": "La [[triangulacion|triangulación]] cruza fuentes con papeles distintos para poner a prueba una hipótesis y precisar hasta dónde alcanzan las evidencias disponibles.",
    "exampleFirst": true,
    "points": [
      "Cada fuente cumple un papel distinto y no intercambiable: el pronunciamiento documenta cómo Sarayaku interpreta la sentencia y anuncia su vigilancia, mientras el punto 3 del fallo respalda una de las medidas exigibles al Estado.",
      "Aplica la [[reflexividad|reflexividad]] al interpretar el ejemplo de Sarayaku: estas dos fuentes sostienen el análisis del posicionamiento público y del mandato jurídico en 2012, pero evaluar su cumplimiento efectivo exigiría registros de lo que se hizo después."
    ],
    "example": "Dos fuentes en contraste: Sarayaku anuncia su vigilancia y la Corte establece una de las medidas del fallo (consulta previa).",
    "reading": "Contrastar ambos documentos permite separar el posicionamiento público del pueblo, la obligación estatal establecida por la Corte y la pregunta empírica sobre los registros de lo que se hizo después.",
    "prompt": "¿Qué parte de tu interpretación puedes respaldar con cada documento?",
    "source": "wodak",
    "lesson": 3
  }
 ],
 's8-e2':[
  {
    "block": 0,
    "title": "Transferir una operación a un caso nuevo",
    "explanation": "Transferir el método a un caso nuevo pone en juego todo el recorrido del curso: partir de una pregunta precisa, señalar marcas observables, aplicar categorías pertinentes, documentar el contexto y acotar las conclusiones.",
    "points": [
      "Toma este ejemplo breve como modelo para tu Sumativa 1. Formula primero qué quieres averiguar («¿Qué cambio comunica el aviso y qué permite saber sobre su duración?»), apóyate en palabras localizables, plantea una lectura alternativa razonable e indica qué fuente permitiría decidir entre ambas."
    ],
    "example": "En la entrada principal de un edificio hay un cartel que dice: «Desde el lunes, el ingreso será por la puerta lateral».",
    "reading": "«Desde el lunes» fija el comienzo mediante deixis temporal (requiere saber cuándo se colocó el cartel) y «por la puerta lateral» reorienta el acceso. Como el aviso calla el motivo y el plazo, deja abiertas dos hipótesis —cambio temporal por obras o modificación permanente— que solo se resolverían consultando un comunicado administrativo o un aviso posterior.",
    "prompt": "Señala qué marcas sostienen tu lectura y qué fuente te ayudaría a distinguirla de la alternativa.",
    "source": "guia-3",
    "lesson": 4
  }
 ],
 's9-e1':[
  topic(1,'Personas y destinatarios se reconstruyen','Las marcas de [[persona-gramatical|persona gramatical]], los saludos y las formas de referencia permiten reconstruir quién asume la palabra, a qué [[persona|destinatario]] interpela y qué colectivos entran en escena.',
   ['Quien habla: en el discurso del Nobel, «considero» está en primera persona singular y presenta la valoración del premio como asumida por Rigoberta Menchú.',
    'A quién se dirige: el saludo nombra al Comité Nobel, a las autoridades y a sus compatriotas guatemaltecos como destinatarios directos del acto.',
    'De quién habla: al mencionar los derechos de los pueblos indígenas, Menchú vincula el reconocimiento individual con una lucha colectiva más amplia.'],
   'Del saludo a «Considero este Premio» · Discurso de aceptación del Nobel, 1992.','Menchú recibe el premio a título individual, pero aprovecha su intervención ante el público de la ceremonia para darle un significado colectivo. En el cuadrante siguiente puedes comparar cómo distintas formas de referencia incluyen o excluyen a quien habla y a quien escucha.',
   '¿Qué marca permite identificar a quien habla y qué expresión identifica a las personas a las que se dirige?','calsamiglia',0)
 ],
 's9-e2':[
  {
    "block": 1,
    "title": "Responsabilidad y perspectiva",
    "explanation": "La [[polifonia|polifonía]] enunciativa (Ducrot) muestra cómo un solo hablante pone en escena varios puntos de vista dentro del mismo enunciado y marca cuál asume o rechaza.",
    "exampleFirst": true,
    "points": [
      "En «Es caro, pero vale la pena», el locutor acepta el precio alto. La palabra «pero» frena la conclusión esperable de renunciar a la compra y favorece la valoración positiva. Lo decisivo en este esquema es distinguir dos niveles: la persona real queda fuera de la escena enunciativa, mientras que dentro del enunciado el locutor evoca una lectura habitual del premio para descartarla y afirmar otra en su lugar.",
      "Lleva esa misma atención a la responsabilidad enunciativa al pasaje del agua de Francia Márquez: observa cómo contrasta las condiciones de las mujeres de la capital con las de las mujeres rurales, cuyas hijas reciben agua contaminada con mercurio para definir su propia idea de unidad entre feminismos."
    ],
    "example": "«Considero este Premio, no como un galardón hacia mí en lo personal, sino como una de las conquistas […]».",
    "reading": "La primera persona identifica a Menchú como locutor que asume la valoración, mientras la estructura «no como… sino como…» contrapone el galardón personal y la conquista colectiva para dejar claro qué interpretación sostiene ante su público.",
    "prompt": "¿Qué interpretación del premio propone Menchú y qué palabras permiten reconocerla?",
    "source": "caldiz",
    "lesson": 1
  }
 ],
 's10-e1':[
  {
    "block": 1,
    "title": "La voz de Davis en la respuesta de Márquez",
    "explanation": "Al traer palabras o ideas ajenas mediante el [[discurso-referido|discurso referido]], quien habla decide qué recorte atribuir, con qué marca encuadrarlo y cómo enlazarlo con su propio [[ethos|ethos]] y argumento.",
    "points": [
      "En la entrevista de LatFem (2021), Francia Márquez acude a la [[atribucion|atribución]] para retomar una crítica de Angela Davis: cuestionar que el ascenso individual de una mujer en la política (el «techo de cristal») represente por sí solo el avance de todas.",
      "A partir de esa cita construye su propio [[ethos|ethos]] desde la experiencia territorial. Al comparar el acceso al agua de las mujeres de la capital con las condiciones de las mujeres rurales, cuyas hijas reciben agua con mercurio, Márquez explica por qué la unidad entre feminismos exige reconocer experiencias distintas.",
      "El verbo que introduce una cita también orienta al lector: despliega el ejemplo siguiente para observar cómo cambiar «aseguró» por «admitió» transforma el encuadre de la misma declaración sin alterar el hecho informado."
    ],
    "exampleSummary": "Otro ejemplo · Cómo cambia el sentido con «aseguró» y «admitió»",
    "example": "«La directora aseguró que se habían cancelado dos funciones» / «La directora admitió que se habían cancelado dos funciones».",
    "reading": "La información atribuida a la directora es exactamente la misma, pero «aseguró» la encuadra como una afirmación firme y «admitió» como un reconocimiento, quizá ante un reclamo. El cotexto de la noticia permite precisar esa relación.",
    "prompt": "¿Para qué le sirve a Márquez incorporar la reflexión que atribuye a Davis?",
    "source": "calsamiglia",
    "lesson": 2
  }
 ],
 's10-e2':[
  topic(1,'Revisar una atribución con marcas','Comprobar una [[atribucion|atribución]] exige señalar con precisión dónde comienza la voz citada y qué marcas indican el momento en que retoma la palabra quien relata o responde.',
   ['En una entrevista publicada, las preguntas marcan el marco del diálogo y cada respuesta puede entrelazar voces ajenas con la postura propia. Rastrear el paso entre pronombres («ella» frente a «yo») y los verbos de opinión evita adjudicar a una autora el ejemplo o la tesis de la otra.'],
   'En la entrevista de LatFem, Márquez presenta una idea de Davis y añade «dice ella». El párrafo siguiente empieza «Y yo creo que hoy estoy en el mismo lugar».','«Dice ella» remite a Davis, mientras «yo creo» indica que Márquez expresa su coincidencia con esa orientación. El ejemplo del agua muestra cómo desarrolla su propia postura sobre la unidad entre feminismos.',
   '¿Qué palabras indican que Márquez asume ahora la valoración?','marquez',3)
 ],
 's11-e1':[
  {
    "block": 1,
    "title": "Género, secuencia y medio",
    "explanation": "Seguir cómo circula un asunto público requiere distinguir tres planos: el [[genero|género discursivo]] (la acción social del texto), las [[secuencia|secuencias]] que organizan sus bloques internos y las condiciones de [[modo-medio-soporte|modo, medio y soporte]].",
    "exampleFirst": true,
    "points": [
      "El caso UNAE muestra cómo el cambio de género transforma la redacción aunque se trate de las mismas ayudas y del mismo modo escrito. En la resolución predominan verbos de autoridad normativa («Aprobar», «Notifíquese»), mientras el aviso prioriza el saludo, los plazos y el enlace que orientan la postulación.",
      "Lleva estas tres preguntas a un texto de tu elección: qué acción institucional o pública ejecuta (género), cómo se ordenan sus tramos internos (secuencias) y en qué medio y soporte llega a sus lectores."
    ],
    "example": "Comité de Becas (Resolución) y Dirección de Bienestar Universitario (Aviso): las mismas ayudas, en modo escrito, con propósitos distintos.",
    "reading": "Aunque comparten tema y modo escrito, la resolución aprueba bases y cronograma mientras el aviso comunica la decisión y orienta la postulación.",
    "prompt": "¿Qué palabras indican quién decide y cuáles indican qué puede hacer el lector?",
    "source": "calsamiglia",
    "lesson": 0
  }
 ],
 's11-e2':[
  {
    "block": 1,
    "title": "Recontextualizar implica seleccionar",
    "explanation": "La [[recontextualizacion|recontextualización]] transforma un mensaje al trasladarlo a otro género o destinatario, reordenando qué información pasa al frente, qué se reformula y qué acción se espera del lector.",
    "exampleFirst": true,
    "points": [
      "«Propongo» formula una iniciativa. «Propuse» cuenta que se presentó antes. La pregunta «¿qué ejemplos te ayudarían?» invita al estudiante a intervenir. Para saber qué resolvió la dirección haría falta su respuesta.",
      "La reformulación expresa de otra manera un contenido previo. Al adaptar un texto, la expansión agrega información, la reducción condensa y la variación sustituye una expresión por otra. Un aviso que cambia «acreditar la matrícula» por «presentar tu comprobante de matrícula» concreta la acción para quien lee.",
      "En el ejemplo, comprueba qué autoridad fija las condiciones de uso de IA y qué responsabilidades conserva el aviso al dirigirse al estudiantado."
    ],
    "example": "La misma propuesta pasa de una carta abierta a un aviso para primer semestre.",
    "reading": "En la carta, el autor pide una decisión a la dirección («Propongo que…»); en el aviso, informa esa gestión («Propuse…»). La pregunta «¿qué ejemplos te ayudarían?» invita al estudiante a aportar sugerencias. La respuesta de la dirección permitiría conocer su decisión.",
    "prompt": "¿Qué palabras indican quién puede decidir y quién puede responder?",
    "source": "fairclough",
    "lesson": 3
  }
 ],
 's12-e1':[
  {
    "block": 1,
    "title": "Un salto inferencial necesita un puente",
    "explanation": "Detectar un [[salto-inferencial|salto inferencial]] permite comprobar si el paso entre los datos observados y la conclusión propuesta descansa en una regla implícita sin respaldo en el corpus.",
    "exampleFirst": true,
    "points": [
      "Compartir el mismo asunto nunca prueba por sí solo que un documento derive de otro. Para acreditar un vínculo real hacen falta marcas verificables, como el número de la resolución y el enlace que incluye el aviso de la UNAE.",
      "Cuando revises el desarrollo de un compañero, separa siempre tres elementos: qué palabras exactas sostienen la comparación, qué prueba respalda el vínculo entre piezas y qué afirmaciones requerirían datos de recepción."
    ],
    "example": "«Ambos carteles hablan del cierre del mismo parque, así que el segundo cartel actualiza al primero».",
    "reading": "La conclusión se apoya en una regla implícita sin respaldo textual. Sostenerla exigiría una referencia explícita a la primera versión, un número compartido de comunicación o un registro institucional del cambio.",
    "prompt": "¿Qué pista permitiría sostener que el segundo cartel actualiza al primero?",
    "source": "guia-5",
    "lesson": 5
  },
  {
    "block": 1,
    "title": "De las evidencias al argumento parcial",
    "explanation": "Un argumento parcial del ensayo enlaza dos pasajes localizables para responder una parte de tu pregunta, incorporando al mismo tiempo una [[objecion|objeción]] seria y el límite real de tus fuentes.",
    "exampleFirst": true,
    "points": [
      "Al retomar la carta y el aviso del ejemplo de clase, observa cómo se afina la conclusión frente a una objeción razonable: aunque los estudiantes también pueden leer la carta abierta, solo el aviso los interpela con una pregunta directa.",
      "La frontera con el límite de evidencia es igual de nítida: comparar ambos pasajes demuestra el desplazamiento de destinatario y de petición, pero afirmar cómo entendieron el aviso los estudiantes de primer semestre exigiría recoger sus respuestas reales."
    ],
    "example": "Retomamos la carta y el aviso del ejemplo de clase. En la carta: «Propongo que la carrera publique ejemplos de uso de IA». En el aviso: «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».",
    "reading": "Una pregunta directa invita a estudiantes de primer semestre a sugerir ejemplos, aunque los estudiantes también pueden leer la carta. Comparar ambas piezas demuestra el cambio de destinatario y de acto de habla sin exceder lo que acreditan los textos.",
    "prompt": "¿Qué relación sostienen estos pasajes y qué dato serviría para estudiar cómo leyeron el aviso?",
    "source": "guia-5",
    "lesson": 4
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
    "explanation": "Los textos complejos suelen articular varias [[secuencia|secuencias textuales]] subordinadas a una dominante; segmentarlos requiere ubicar dónde cambia la función comunicativa de las frases y qué marcas señalan el paso.",
    "exampleFirst": true,
    "points": [
      "Las marcas de transición ayudan a justificar cada corte con precisión: «en la siguiente entrega» marca el paso temporal de la [[narracion|narración]] (de la situación inicial a la resolución tras la intervención docente), la enumeración de estudiantes, ejemplares y márgenes desarrolla la [[descripcion-tramo|descripción]] (anclaje y aspectualización de recursos) y «Conviene mantener» inicia la secuencia argumentativa dominante.",
      "Al analizar el pasaje, explica qué tipo de secuencia aparece en cada tramo y qué función cumple dentro del texto completo. Aquí el relato aporta un indicio y la descripción sitúa las condiciones del aula para sostener una propuesta todavía abierta a comprobación."
    ],
    "example": "«En el primer taller de lectura, el grupo entregó respuestas muy breves. La docente incorporó un intercambio en parejas y, en la siguiente entrega, aparecieron más referencias al cuento. El curso reúne a treinta estudiantes y cuenta con quince ejemplares impresos, con márgenes amplios para anotar. Conviene mantener el intercambio para contrastar interpretaciones, pero habrá que comprobar quiénes participan y qué cambia en cada escrito antes de atribuirle la mejora».",
    "reading": "El relato selecciona una dificultad, una intervención docente y un cambio posterior; la descripción sitúa las condiciones materiales del grupo; juntos preparan la propuesta y construyen una imagen de docencia reflexiva. Cada tramo adquiere función en esa intervención completa.",
    "prompt": "¿Qué marca y qué función justifican cada segmentación?",
    "source": "calsamiglia",
    "lesson": 0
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
    "explanation": "Diferenciar una [[explicacion|secuencia explicativa]] de una justificación argumentativa evita confundir la causa de un hecho («¿por qué ocurrió?») con las razones que respaldan una decisión («¿por qué conviene actuar así?»).",
    "exampleFirst": true,
    "points": [
      "Un conector causal y uno consecutivo pueden aparecer contiguos y cumplir papeles distintos: «porque» cierra la explicación física del problema, mientras «Por eso» abre una recomendación cuya viabilidad depende además de que el salón esté disponible y en condiciones adecuadas.",
      "En la entrevista, Torres describe la infraestructura de las Unidades Educativas del Milenio y explica por qué considera decisivo el cambio pedagógico. Observa qué aporta esa descripción a su valoración."
    ],
    "example": "«El patio se inundó porque se tapó el desagüe. Por eso, propongo trasladar el encuentro al salón».",
    "reading": "El desagüe tapado explica la inundación; justificar el traslado exige además explicitar qué razón sostiene la propuesta, por ejemplo que el salón esté disponible y permita realizar el encuentro en condiciones adecuadas.",
    "prompt": "¿Qué pregunta responde cada frase y qué razón sostiene la propuesta?",
    "source": "calsamiglia",
    "lesson": 1
  },
  {
    "block": 1,
    "title": "El argumento necesita una regla de paso",
    "explanation": "Reconstruir una [[argumentacion|argumentación]] —o fundamentar tu propia lectura— parte de tres preguntas: ¿Qué sostienes? ¿Qué palabras te llevan a pensarlo? ¿Por qué esas palabras respaldan tu lectura? Contestar la tercera hace explícita la [[ley-de-paso|ley de paso]] y permite someterla a objeción.",
    "exampleFirst": true,
    "points": [
      "Distingue bien qué respaldo necesita cada pieza: la hora del último autobús sostiene la premisa. La ley de paso conecta ambas. La garantía respalda esa regla mediante una pauta de accesibilidad, y la reserva señala la excepción en que tocaría replantear la medida.",
      "Como repaso de la unidad 4, en la entrevista a Francia Márquez, el contraste sobre el acceso al agua opera como premisa para concluir que una unidad feminista debe atender desigualdades materiales. Explicitar ese puente —o [[topos|topos]]— vuelve discutible y verificable tu interpretación."
    ],
    "example": "«Conviene adelantar la función porque termina después de que sale el último autobús».",
    "reading": "La regla de paso explica por qué la hora del último autobús resulta pertinente para adelantar la función, ya que parte del público depende de ese transporte. Si alguien señala que los sábados el último autobús sale más tarde, esa objeción ataca la premisa y se comprueba verificando el horario de ese día.",
    "prompt": "¿Bajo qué condición dejaría de ser aceptable este paso?",
    "source": "wodak",
    "lesson": 2
  }
 ],
 's14-e2':[
  {
    "block": 1,
    "title": "Una respuesta modifica la interacción",
    "explanation": "En el [[dialogo|diálogo]], responder puede cuestionar el criterio evaluativo de la intervención anterior y desplazar la conversación hacia condiciones que antes habían quedado fuera.",
    "exampleFirst": true,
    "points": [
      "Observa cómo se negocia aquí la valoración «accesible»: la pregunta de la estudiante desarma el supuesto de que toda persona tiene conexión y obliga a la organización a ajustar su propuesta hacia un punto presencial con horario acotado.",
      "Al aplicar el enfoque de Bolívar en una entrevista, analiza juntos el turno inicial y su respuesta y aclara si trabajas con un diálogo representado o con una interacción registrada. Delimita además el alcance: para estudiar cambios institucionales sostenidos, compara otros intercambios y prácticas a lo largo del tiempo."
    ],
    "example": "A: «La inscripción al taller de lectura es accesible: se completa en línea». B: «¿Y cómo se inscribe quien no tiene conexión?». A: «Por eso ofrecemos un punto de atención en el campus, de ocho a doce».",
    "reading": "La pregunta de B desplaza el criterio de accesibilidad hacia quienes carecen de conexión y la respuesta de A introduce una alternativa presencial. Para estudiar si esa opción resulta accesible, examina el traslado y la disponibilidad en ese horario; para estudiar un cambio en la atención institucional, compara otros intercambios y prácticas a lo largo del tiempo.",
    "prompt": "¿Qué modifica la respuesta y dónde se observa la modificación?",
    "source": "bolivar",
    "lesson": 3
  }
 ],
 's15-e1':[
  {
    "block": 1,
    "title": "Contraejemplo y límite de evidencia",
    "explanation": "Al revisar las conclusiones de una investigación conviene separar dos hallazgos distintos: un contraejemplo que obliga a corregir una generalización y un límite de evidencia que acota qué preguntas exceden el corpus.",
    "exampleFirst": true,
    "points": [
      "Un contraejemplo aparece dentro de tus propios textos y exige reformular la conclusión: en este caso, la pregunta directa del aviso contradice cualquier afirmación que restrinja el destinatario exclusivamente a la dirección.",
      "Un límite de evidencia señala lo que tus documentos no registran: puedes demostrar el cambio de destinatario y de petición, pero estudiar cómo leyeron el aviso los estudiantes de primer semestre requeriría recoger sus respuestas."
    ],
    "example": "Primera afirmación: «La carta y el aviso se dirigen exclusivamente a la dirección de la carrera». En el aviso leemos «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».",
    "reading": "Ese pasaje refuta «exclusivamente». La carta propone a la dirección que publique ejemplos de uso de IA y el aviso pide sugerencias a estudiantes de primer semestre. El comentario de un compañero de clase documenta su propia lectura, pero no sustituye un estudio de recepción del grupo destinatario.",
    "prompt": "¿Qué afirmación corrige el aviso y qué queda por saber sobre sus lectores?",
    "source": "guia-6",
    "lesson": 4
  }
 ],
 's15-e2':[
  {
    "block": 0,
    "title": "Convertir el análisis en una enseñanza",
    "explanation": "Enseñar análisis del discurso supone diseñar consignas que acompañen al lector desde una marca observable hasta la explicación de qué posición, responsabilidad o acción construye en contexto.",
    "exampleFirst": true,
    "points": [
      "Una microconsigna lograda ofrece un fragmento localizable y pide producir una respuesta examinable apoyada en palabras concretas, en lugar de repetir definiciones de memoria.",
      "Admite interpretaciones discrepantes que se justifiquen con evidencia y comprueba que la pregunta pueda responderse con el pasaje elegido."
    ],
    "example": "Carta: «Propongo que la carrera publique ejemplos de uso de IA». Aviso: «Si estás en primer semestre, ¿qué ejemplos te ayudarían?».",
    "reading": "Pide al lector contrastar qué se solicita a la dirección en la carta y qué se solicita al estudiantado en el aviso. Una respuesta lograda usa una expresión de cada frase para justificar la diferencia; comentar la prueba permite ajustar la instrucción.",
    "prompt": "¿La dificultad observada procede del concepto, del material o de la instrucción?",
    "source": "guia-6",
    "lesson": 5
  }
 ],
 's16-e1':[
  {
    "block": 0,
    "title": "Defender una decisión con evidencia",
    "explanation": "Defender un análisis en voz alta vuelve verificable el hilo entre pregunta, marcas observables, categorías teóricas y alcance de la conclusión, acogiendo las objeciones como oportunidad de ajuste.",
    "points": [
      "Organiza tu turno de hasta tres minutos alrededor de una decisión central del ensayo: qué sostienes, en qué pasaje localizable se apoya y qué categoría o dato contextual sustenta esa lectura.",
      "Ante una pregunta u objeción del docente, distingue si obliga a corregir una afirmación frente a un contraejemplo o a acotar el alcance de tu conclusión dentro de los límites del corpus."
    ],
    "example": "«Restringí mi conclusión a estos avisos porque mi selección no permite generalizar a todos los documentos».",
    "reading": "La conclusión explica lo hallado —cómo los avisos construyen a su destinatario y reparten responsabilidades— y muestra rigor metodológico al separar lo probado de lo pendiente.",
    "prompt": "¿Qué decisión puedes justificar con una evidencia concreta?",
    "source": "guia-6",
    "lesson": 4
  }
 ],
 's16-e2':[
  {
    "block": 0,
    "title": "Cómo concluir el ensayo",
    "explanation": "Cerrar una investigación discursiva integra pregunta, método, evidencias y revisión en una conclusión coherente que declara con claridad tanto sus hallazgos como sus límites metodológicos.",
    "points": [
      "Vuelve a la pregunta inicial. Explica qué palabra, imagen o intervención cambia la manera de entender el discurso y cita el pasaje que apoya tu conclusión.",
      "La [[reflexividad|reflexividad]] te ayuda a precisar cómo influyó en la interpretación tu elección de pasajes."
    ],
    "example": "Una objeción muestra que un aviso no acredita recepción; el cierre restringe esa afirmación y conserva el análisis de su formulación.",
    "reading": "El ensayo mantiene una conclusión sustantiva sobre cómo el aviso configura a su destinatario, jerarquiza condiciones y propone una acción, y deja documentada la recepción efectiva como pregunta abierta.",
    "prompt": "¿La conclusión responde a la pregunta con el alcance que permiten las evidencias?",
    "source": "guia-6",
    "lesson": 4
  }
 ]
};
