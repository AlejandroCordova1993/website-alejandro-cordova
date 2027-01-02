// Síntesis y aplicaciones docentes. Reutilizan los productos acordados.
// Kowii es un apoyo breve de lectura en aula; no añade un objeto a la ficha 3.
// Cada bloque desarrolla una operación del Programa Analítico sin regalar las respuestas al estudiante.
import {workedExampleHtml} from './reading-examples.js?v=lc-f16a8bea1759';
import {diagramHtml} from './course-aids.js?v=lc-f16a8bea1759';
import {prose,plainText} from './glossary.js?v=lc-f16a8bea1759';
import {uiIcon} from './ui-icons.js?v=lc-f16a8bea1759';

const local=(label,href,field)=>({label,href,...(field?{field}:{})});
const sources={
 canon:local('Dossier de canon: fundamentos y fuentes','./materiales/canon.html?v=lc-f16a8bea1759'),
 repertorio:local('Even-Zohar · El sistema literario, § 2.5 (visor 14)','https://www.tau.ac.il/~itamarez/works/papers/trabajos/EZ-sistema_literario.pdf#page=14'),
 oralitura:local('Brígido-Corachán y Domínguez · estudio, pp. 76–98 (inicio en visor 82)','./materiales/world-literature-2019.pdf?v=lc-f16a8bea1759#page=82'),
 hermeneutica:local('Dossier de hermenéutica: Gadamer, explicación y fuentes','./materiales/hermeneutica.html?v=lc-f16a8bea1759'),
 recepcion:local('Dossier de recepción: Jauss, Iser y Eco','./materiales/recepcion.html?v=lc-f16a8bea1759'),
 ibsen:local('Ibsen · Casa de muñecas: dos finales y carta (1879–1880)','./materiales/ibsen.html?v=lc-f16a8bea1759'),
 documentos:local('Alternativa histórica: prólogos de Avellaneda y Cervantes (1614–1615)','./materiales/recepcion-documentos.html?v=lc-f16a8bea1759'),
 puerto:local('Baudelaire, Casal y Díez-Canedo · textos del taller de traducción','./materiales/el-puerto.html?v=lc-f16a8bea1759'),
 woolf:local('Virginia Woolf · Judith Shakespeare y auditoría de IA','./materiales/woolf-judith.html?v=lc-f16a8bea1759'),
 montalvo:local('Juan Montalvo · Capítulos que se le olvidaron a Cervantes (recorte)','./materiales/montalvo.html?v=lc-f16a8bea1759'),
 antigona:local('Sófocles y José Watanabe · Antígona (teatro, poesía y duelo)','./materiales/antigona.html?v=lc-f16a8bea1759'),
 menard:local('Borges · «Pierre Menard, autor del Quijote», cuento completo','https://ciudadseva.com/texto/pierre-menard-autor-del-quijote/'),
 rajewsky:local('Rajewsky · Intermedialidad, intertextualidad y remediación (traducción española)','https://www.vivomatografias.com/index.php/vmfs/article/download/278/314#page=9'),
 goethe:local('Goethe / Eckermann · selección y mediación de la traducción','./materiales/goethe.html?v=lc-f16a8bea1759'),
 palacio:local('Palacio · cuento del corpus, pp. 25–42','https://www.funcionjudicial.gob.ec/resources/pdf/publicaciones/unhombremuertoapuntapies.pdf#page=25'),
 ataud:local('Ruiz Agila / Esparza · selección ligera, pp. 41–43 originales (visor 1–3)','./materiales/ruiz-agila-esparza-41-43.pdf?v=lc-f16a8bea1759#page=1'),
 kowii:local('Kowii · apartado sobre rimanakuy, p. 8 (página 9 del visor)','./materiales/kowii-2012.pdf?v=lc-f16a8bea1759#page=9'),
 candido:local('Antonio Candido · Dialética da malandragem, RIEB 8 (1970), pp. 67–89. Fuente crítica en portugués para preparación docente.','https://revistas.usp.br/rieb/en/article/view/69638'),
 wellek:local('René Wellek · Comparative Literature Today (1965), pp. 329–330. Aclaración posterior a su intervención de 1958; preparación docente.','https://komparativistika.uz/storage/article_files/files/14.%20Wellek-ComparativeLiteratureToday-1965.pdf#page=6')
};

export const theoryNotes={
 1:{
  title:'Una disciplina, varias maneras de construir el problema',
  paragraphs:[
   'Comparar obras es una práctica anterior a la literatura comparada como disciplina universitaria. Su institucionalización europea en el siglo XIX se vinculó con las literaturas nacionales y con el estudio de sus intercambios. Las fronteras literarias dependen de lenguas, instituciones y relatos históricos que conviene examinar.',
   'Las etiquetas «escuela francesa» y «escuela estadounidense» orientan debates históricos, no compartimentos cerrados. La tradición francesa priorizó la [[analogia|relación histórica documentada]] (intermediarios, traducciones y contactos); la vertiente estadounidense amplió el cotejo hacia procedimientos formales y relaciones entre artes. En 1958, Wellek cuestionó que rastrear fuentes agotara el análisis, y en 1965 aclaró que eso no implicaba excluir la historia.',
   'Comparar obras escritas en una misma lengua resulta plenamente pertinente. Compartir español no equivale a compartir instituciones, públicos ni relaciones de poder. En Ecuador coexisten lenguas y prácticas literarias que desbordan el castellano.',
   'Desde América Latina y el Sur Global se pregunta quién representa, quién interpreta y cómo circula la palabra. Palacio, Montalvo, Ruiz Agila y Kowii abren diálogos desde Ecuador sin reducir el sentido de un texto a su país de origen.'
  ],
  exampleTitle:'Un mismo par, tres preguntas distintas',
  example:[
   'Ante Cervantes y Borges, una investigación de contacto busca qué edición leyó Borges y exige archivo. Un análisis formal localiza la cita del Quijote y el comentario del narrador en «Pierre Menard». Una pregunta cultural examina cómo una obra argentina interviene sobre un clásico español.',
   'Cada afirmación exige su propia prueba: una coincidencia temática o de país nunca demuestra contacto histórico por sí sola.'
  ],
  takeaway:'Comparar no consiste en acumular parecidos temáticos, sino en formular un problema verificable con evidencia textual o histórica.',
  prompt:'Piensa en dos obras que conozcas: ¿qué necesitarías probar para hablar de influencia histórica y qué bastaría para compararlas por forma?',
  application:'En el diagnóstico inicial, formula una pregunta y decide si se responde con pasajes o si exige documentos externos.',
  limit:'Una semejanza temática no prueba contacto, y una procedencia latinoamericana no determina automáticamente la posición de una obra.',
  manual:'Base: Guillén (1985), pp. 13–15; Villegas (2014); Wellek (1958/1965).',
  sources:[local('Antes de comparar · historia, referentes y perspectivas','#introduccion'),sources.wellek]
 },
 2:{
  title:'Palacio y Machado: de la observación al argumento comparado',
  paragraphs:[
   'Para relacionar forma e historia conviene mostrar una operación concreta del relato: quién habla, qué se admite como prueba y cómo se distribuye el juicio. El contexto explica condiciones posibles de escritura; no es un adorno añadido al final ni una causa mecánica.',
   'Con los [[modelos-guillen|modelos de comparación de Guillén]] (A, B y C) justificamos qué tipo de respaldo exige cada cotejo. La [[autoria-voz|distinción entre autoría y voz]] evita atribuir al autor las certezas o prejuicios del narrador.',
   'La crítica de Antonio Candido sirve como referencia docente para observar cómo una dinámica social entra en la forma narrativa. Su estudio sobre el Brasil del siglo XIX orienta preguntas, pero no se traslada automáticamente a Palacio ni a Machado.'
  ],
  exampleTitle:'Cómo estructurar una demostración comparativa',
  example:[
   'Pregunta guía: ¿mediante qué procedimientos construye cada narrador una apariencia de explicación o legitimidad frente a la violencia?'
  ],
  walkthrough:[
   {title:'1. Observar el procedimiento',text:'Localiza un pasaje exacto en Palacio y otro en Machado. Describe qué hace la escritura (clasificar, enumerar, presentar un oficio o justificar un acto) antes de resumir la trama.'},
   {title:'2. Construir el criterio común',text:'Relaciona ambos pasajes con un [[criterio-comparacion|criterio de comparación]] claro. Muestra qué hace visible el contraste que una lectura aislada dejaría pasar.'},
   {title:'3. Integrar una objeción real',text:'Plantea una lectura rival plausible (por ejemplo, el papel del humor o la distancia irónica) y respóndela con un detalle localizado.'},
   {title:'4. Delimitar la conclusión',text:'Conserva una diferencia formal o contextual relevante y declara qué no prueban los cuentos por sí solos.'}
  ],
  takeaway:'Una buena comparación articula tesis, evidencia de ambos textos bajo un mismo criterio, diferencia contextual, objeción respondida y límite.',
  prompt:'Comprueba tu pregunta: si quitas uno de los dos cuentos, ¿tu pregunta deja de tener sentido?',
  application:'Prepara la Ficha 1 con tus propios pasajes de Palacio y Machado, localizadores exactos y una diferencia formal o contextual.',
  limit:'La voz del narrador no equivale al autor. Un cuento permite analizar una representación de instituciones, no documentar toda la sociedad de su época.',
  manual:'Base: Guillén (1985), pp. 93–95; Palacio (1927); Machado de Assis (1906).',
  sources:[sources.palacio,sources.candido]
 },
 3:{
  title:'De interpretar los cuentos a justificar su elección',
  paragraphs:[
   'Argumentar un valor literario consiste en mostrar cómo está construido un pasaje, qué efecto produce y por qué merece atención. La [[canon|canonización]], en cambio, describe cómo ciertas obras adquieren autoridad y transmisión sostenida en una comunidad.',
   'Tres marcos iluminan dimensiones distintas sin confundirse. Harold Bloom defiende un valor estético ligado a la originalidad, la extrañeza y el diálogo con precursores. Pierre Bourdieu analiza la [[consagracion|consagración en el campo literario]]: editores, críticos, premios y universidades que disputan prestigio.',
   'John Guillory estudia la distribución escolar del [[capital-cultural|capital cultural]]: los saberes y prácticas interpretativas que permiten apropiarse de una obra. Distinguir tu valoración personal del reconocimiento institucional evita confundir gusto con historia.'
  ],
  exampleTitle:'Separar valoración literaria y dato editorial en Palacio',
  example:[
   'En las pp. 34–35 de Palacio, contrastar las conclusiones seguras del narrador con sus pruebas frágiles fundamenta un juicio estético basado en la escritura.',
   'La página legal del PDF (página 6 del visor) identifica al Consejo de la Judicatura y su distribución gratuita. Ese dato prueba una [[mediacion|mediación]] institucional puntual, no una consagración crítica duradera.'
  ],
  takeaway:'Valorar una obra por su escritura (Bloom), explicar su prestigio (Bourdieu) y analizar el acceso educativo a su lectura (Guillory) responden a preguntas y pruebas distintas.',
  prompt:'Piensa en un libro escolar que recuerdes: ¿llegó a tus manos por una razón estética, por una decisión editorial o por un programa educativo?',
  application:'El pasaje literario sostiene tu juicio de valor; los datos editoriales y las listas A/B y C/D permiten estudiar criterios de selección institucional.',
  limit:'Valorar un recurso estilístico no prueba que el autor lo haya inventado ni documenta por sí solo su recepción histórica.',
  manual:'Base: Dossier de canon (Bloom, 1994; Bourdieu, 1992; Guillory, 1993).',
  sources:[local('Dossier · Bloom, Bourdieu y Guillory: explicaciones, ediciones y pasajes','./materiales/canon.html?v=lc-f16a8bea1759#fundamentos'),local('Palacio · procedimiento del narrador, pp. 34–35','https://www.funcionjudicial.gob.ec/resources/pdf/publicaciones/unhombremuertoapuntapies.pdf#page=34'),local('Palacio · página legal de la edición de 2013 (página 6 del visor de PDF)','https://www.funcionjudicial.gob.ec/resources/pdf/publicaciones/unhombremuertoapuntapies.pdf#page=6')]
 },
 4:{
  title:'Elegir obras para lectores y ámbitos distintos',
  paragraphs:[
   'Los ámbitos personal, escolar, crítico y editorial distinguen quién selecciona una obra y con qué finalidad. Una selección institucional —biblioteca, colegio o editorial— articula público destinatario, propósito formativo y condiciones reales de acceso.',
   'Conviene separar el [[criterio-seleccion|criterio de selección]] (por qué entra una obra en un corpus) del [[criterio-comparacion|criterio de comparación]] (qué operación analizas entre dos textos).',
   'Para Itamar Even-Zohar, el [[repertorio|repertorio]] reúne materiales, reglas y modelos disponibles para producir y comprender textos. No es una simple lista de títulos: incluye las convenciones de género y los modos de lectura vigentes en un sistema.'
  ],
  exampleTitle:'Una misma obra, razones diferentes según el ámbito',
  example:[
   'Un lector puede elegir un cuento por la extrañeza de su narrador. Un club universitario puede seleccionarlo para debatir cómo se construye una verdad sin pruebas. Una editorial puede reeditarlo por su diálogo con el género policial.',
   'Cuando una obra aparece en ambas selecciones del equipo, comparar sus justificaciones vuelve visible qué cambia al pasar del gusto personal a un proyecto institucional.'
  ],
  takeaway:'Seleccionar para una institución obliga a articular valor literario, propósito formativo, repertorio y condiciones reales de acceso.',
  prompt:'Al elegir cuatro obras para una institución concreta, ¿qué práctica de lectura ayuda a aprender cada título y qué dejaría fuera?',
  application:'En el producto grupal de dos selecciones, aplica al menos tres conceptos teóricos al conjunto y dedica un espacio propio a comparar criterios.',
  limit:'Reconocer una convención no demuestra que sea dominante; la selección del equipo es una propuesta razonada, no una consagración histórica comprobada.',
  manual:'Base: Dossier de canon (§ Tipos de canon y repertorio); Even-Zohar (1990), § 2.5.',
  sources:[local('Dossier · ámbitos del canon y criterios de selección','./materiales/canon.html?v=lc-f16a8bea1759#tipos'),local('Dossier · repertorio y documentos C/D','./materiales/canon.html?v=lc-f16a8bea1759#repertorio'),sources.repertorio]
 },
 5:{
  title:'La autoridad del rey y la del cronista',
  paragraphs:[
   'La [[subalternidad|subalternidad]] plantea una pregunta relacional sobre el poder: en qué condiciones puede alguien intervenir en decisiones que le afectan y lograr que su palabra cuente. En una crónica dirigida al rey conviene distinguir la capacidad de escribir una propuesta de la autoridad efectiva para aplicarla.',
   'Lo canónico y lo no canónico dependen de qué referentes sostiene una comunidad a lo largo del tiempo. Hablar de periferia exige precisar respecto de qué institución, lengua o circuito editorial se define esa posición.',
   'Antonio Cornejo Polar llamó [[heterogeneidad|literaturas heterogéneas]] a aquellas donde producción, mundo representado y circuito de recepción pertenecen a universos socioculturales en tensión. Desde ahí y desde la [[colonialidad|colonialidad del poder]] podemos interrogar la crónica andina de Guamán Poma sin suponer una identidad homogénea.'
  ],
  exampleTitle:'Cómo lee Silvia Rivera Cusicanqui una imagen (y qué preguntar a la lámina 961 [975])',
  example:[
   'Silvia Rivera Cusicanqui pone en serie dos imágenes del tejido (pp. 25–26): en una, la tejedora goza de prestigio en el orden andino; en la otra, un cura impone el trabajo. Observar los cuerpos y quién dispone de la labor le permite leer una crítica visual al orden colonial.',
   'Lleva esa misma pregunta a la audiencia dibujada por Guamán Poma en la lámina 961 [975]: observa la postura del rey y del cronista, lee los rótulos que reparten quién pregunta y quién responde, y contrasta tu lectura inicial con el texto escrito del folio 962 [976].'
  ],
  takeaway:'En la crónica visual colonial se articulan autoría, voz representada y destinatario declarado; leer imagen y texto juntos evita simplificaciones.',
  prompt:'¿Qué afirma la postura de los cuerpos en la lámina 961 [975] que las palabras del folio 962 [976] confirman o matizan?',
  application:'En tu mapa de voces, distingue qué muestra la imagen, qué añade el texto escrito y qué límite histórico conserva tu lectura.',
  limit:'El manuscrito documenta cómo Guamán Poma se dirigió al rey. Saber si el monarca lo leyó exige testimonios de recepción ajenos a la crónica.',
  manual:'Base: Rivera Cusicanqui (2010), pp. 19–26; Guamán Poma, fols. 961–962 [975–976]; Cornejo Polar (1978).',
  sources:[local('Rivera Cusicanqui · Sociología de la imagen, pp. 19–26 (ejemplo del tejido, pp. 25–26)','https://tintalimon.com.ar/public/ndo9b7sk2k4fpf4v20uu7xvup6zb/pdf_978-987-25185-4-7.pdf#page=25'),local('Guamán Poma · audiencia real, 961 [975]','https://permalink.kb.dk/permalink/2006/manus/253/esp/975/'),local('Cornejo Polar · El indigenismo y las literaturas heterogéneas (1978), ficha bibliográfica','https://rcllletras.unmsm.edu.pe/index.php/content/es/article/view/160'),local('Quijano · Colonialidad del poder, eurocentrismo y América Latina, referencia para el docente','https://biblioteca-repositorio.clacso.edu.ar/items/7f3ecb3e-ebe8-40f9-a505-2de073fb0a49'),local('Brígido-Corachán y Domínguez · inclusión de «Takina/Poema» en la antología de Rocha Vivas, p. 84 (página 90 del visor de PDF)','./materiales/world-literature-2019.pdf?v=lc-f16a8bea1759#page=90')]
 },
 6:{
  title:'La oralitura de Chikangana en la página',
  paragraphs:[
   'Fredy Chikangana (Wiñay Mallki) practica la [[oralitura|oralitura]]: una creación contemporánea que articula memoria oral yanakuna, escritura y diseño de página. Escribir en dos lenguas —ruma simi y castellano— define una postura cultural frente a distintos públicos y circuitos.',
   'Brígido-Corachán y Domínguez muestran que sus poemarios ubican primero el ruma simi y después el castellano (pp. 84–85), vinculando el libro con la autotraducción. Conviene separar la historia editorial reconstruida en el estudio de los detalles observables directamente en la página.'
  ],
  exampleTitle:'Cómo observar la disposición visual y el destinatario en poesía bilingüe',
  example:[
   'En un poema visual, el espacio en blanco y el ángulo de los versos deciden qué palabras convergen y abren más de un recorrido de lectura. Si lo transcribes en columna plana, conservas el léxico pero borras esa operación formal.',
   'Abre «Takina/Poema» en la p. 85 del estudio y observa qué marcas de segunda persona aparecen y a qué [[destinatario|destinatario]] interpela la voz. Contrasta luego esa apertura con la audiencia política de Guamán Poma.'
  ],
  extra:{
   title:'La escucha en el rimanakuy según Ariruma Kowii',
   paragraphs:[
    'En la p. 8 de su ensayo, el escritor kichwa ecuatoriano Ariruma Kowii explica el rimanakuy como diálogo ligado al trabajo compartido donde se habla, se escucha y se aprende a la vez. Esa noción plantea una pregunta precisa: ¿qué lugar reserva cada obra a quien escucha?',
    'Kowii ayuda a pensar la escucha; el cotejo de esta explicación sigue entre Guamán Poma y Chikangana.'
   ]
  },
  takeaway:'Comparar Guamán Poma y Chikangana exige atender voz, destinatario, diseño de página y mediación sin borrar cuatro siglos de distancia histórica.',
  prompt:'¿Qué cambia en tu lectura de «Takina/Poema» al seguir su forma visual en la p. 85 frente a leer los versos en prosa continua?',
  application:'Para la Ficha 3 (250–350 palabras), construye tu comparación de voz y destinatario con un detalle localizado de cada obra.',
  limit:'La reproducción permite analizar el diseño y la versión castellana. Afirmar matices internos del ruma simi exige competencia lingüística o fuente acreditada.',
  manual:'Base: Brígido-Corachán y Domínguez (2019), pp. 84–87; Chikangana (2010); Kowii (2012), p. 8.',
  sources:[local('Brígido-Corachán y Domínguez · estudio, pp. 84–87 (páginas 90–93 del visor de PDF)','./materiales/world-literature-2019.pdf?v=lc-f16a8bea1759#page=90'),sources.kowii,local('Juan Diego López Fernández · entrevista a Fredy Chikangana sobre oralitura, memoria y educación (2025), apoyo docente','https://revistas.udea.edu.co/index.php/elc/article/view/359811')]
 },
 7:{
  title:'La voz en el poema documental y en la correspondencia',
  paragraphs:[
   'Diosce Martínez escribe poesía trans documental a partir de historias compartidas por mujeres trans de Quilicura (Chile). En Ataúd en llamas, Gabriela Ruiz Agila reúne correspondencia del Guayaquil pandémico, incluida la pieza de Nicolás Esparza.',
   'En ambos casos conviene separar tres instancias de la [[testimonio|voz testimonial]]: quien vivió la experiencia, la voz que habla en el texto y quien edita o firma la publicación. Esta distinción ayuda a trazar el recorrido de una obra y permite identificar [[asimetria|asimetrías]] documentadas en lugar de suponerlas.'
  ],
  exampleTitle:'Tres distinciones para leer testimonios y trazar circuitos',
  example:[],
  walkthrough:[
   {title:'Separar experiencia, inferencia y versión referida',text:'Identifica qué corresponde a observación directa de la voz, qué es deducción sobre terceros y qué atribuye a la prensa u otras fuentes.'},
   {title:'Leer el paratexto como mediación',text:'Examina el [[paratexto|paratexto]] (encabezados, presentaciones y notas): muestra cómo una correspondencia o historia oral llega a ser publicación.'},
   {title:'Distinguir red colectiva de semejanza temática',text:'Una red exige participantes, fechas y acciones documentadas (como el taller de 1997 y la prensa en Chikangana). Coincidir en un tema o aparecer en internet no prueba una red.'}
  ],
  extra:{
   title:'De una voz a un circuito compartido',
   paragraphs:[
    'El recorrido de una obra muestra desigualdades de acceso y también alianzas entre escritores, cronistas, editoriales y medios.'
   ]
  },
  takeaway:'En la escritura documental y testimonial, la mediación editorial forma parte del sentido y exige separar vínculos probados de hipótesis.',
  prompt:'En la nota de correspondencia de Ataúd en llamas (p. 43), ¿qué dato puedes confirmar y qué decisión editorial queda abierta?',
  application:'Aplica estas distinciones al comparar Martínez y Esparza/Ruiz Agila, y rotula con fuentes exactas los vínculos de la cartografía.',
  limit:'Una experiencia situada no representa a toda una ciudad ni a todo un colectivo; citar prensa dentro de un testimonio no reemplaza verificar el archivo.',
  manual:'Base: Martínez (2021); Ruiz Agila / Esparza (2020), pp. 41–43; Brígido-Corachán y Domínguez (2019), pp. 81 y 84.',
  sources:[sources.ataud,local('Martínez · muestra del corpus para el contraste','https://circulodepoesia.com/2021/03/senorita-primavera-poesia-trans-documental-de-diosce-martinez/')]
 },
 9:{
  title:'Revisar una lectura es también revisar desde dónde preguntamos',
  paragraphs:[
   'En Verdad y método (1960), Hans-Georg Gadamer sostiene que toda comprensión es histórica. Llegamos a un texto con [[presupuesto|presupuestos de lectura]] —expectativas sobre [[verosimilitud|verosimilitud]], tiempo, justicia o género— que permiten empezar a leer, pero que la obra puede poner en crisis.',
   'El [[hermeneutica|círculo hermenéutico]] describe el vaivén entre parte y conjunto. Interpretas un pasaje desde una idea global del relato y, al releer, un indicio inesperado obliga a ajustar esa idea o la pregunta inicial.'
  ],
  exampleTitle:'Cómo funciona una revisión hermenéutica (modelo de procedimiento)',
  example:[
   'Al abrir un relato de enigma o suspenso, solemos asumir que el tiempo avanza en línea recta y que el protagonista merece empatía inmediata. Al volver sobre un detalle secundario tras el cierre, advertimos que esas certezas venían de nuestro hábito lector, no de una promesa del relato.',
   'Lleva esta operación a Carrington y Bierce con tu propia mirada: anota qué esperabas antes del final, señala un pasaje que confirme o altere esa expectativa y explica qué cambia, se precisa o se mantiene.'
  ],
  takeaway:'Comprender hermenéuticamente no consiste en resumir una sorpresa final, sino en explicar qué presupuesto propio transformó un pasaje concreto.',
  prompt:'¿Qué supuesto sobre lo verosímil o sobre el paso del tiempo tuviste que revisar al releer Carrington y Bierce?',
  application:'En la práctica de aula (sin ficha evaluada), compara procedimientos de Carrington y Bierce y conserva una diferencia contextual apoyada en pasajes.',
  limit:'La sorpresa narrativa no agota la hermenéutica, y una reacción individual no prueba cómo leyó toda una época.',
  manual:'Base: Dossier de hermenéutica (Gadamer, 1960); Carrington; Bierce.',
  sources:[sources.hermeneutica,local('Carrington · La debutante (cuento completo)','https://ciudadseva.com/texto/la-debutante/'),local('Bierce · El incidente del Puente del Búho (PDF)','https://web.seducoahuila.gob.mx/biblioweb/upload/ElincidentePuenteBuho.pdf')]
 },
 10:{
  title:'Del portazo de Nora a la teoría de la recepción',
  paragraphs:[
   'La teoría de la recepción distingue tres planos que conviene no mezclar. Hans Robert Jauss llama [[horizonte|horizonte de expectativas]] al sistema de normas de género, convenciones morales y obras previas desde el cual un público histórico juzga un texto; reconstruirlo exige documentos fechados.',
   'Wolfgang Iser estudia en cambio el [[lector|lector o espectador implícito]]: los silencios, vacíos de indeterminación y operaciones inscritos en la estructura de la obra. Umberto Eco fija los [[limites-interpretacion|límites de la interpretación]]: aunque un texto admita lecturas diversas, toda hipótesis debe responder ante pruebas textuales y documentales.'
  ],
  exampleTitle:'Henrik Ibsen, Casa de muñecas (1879–1880): recepción teatral en vivo',
  example:[
   'Ningún convenio protegía en Alemania a los autores escandinavos, y el traductor de Ibsen temía que circulara otra versión con el desenlace cambiado. Ibsen le envió un cierre alternativo (I2) para usarlo solo en caso de necesidad. Poco después, en la prensa danesa (I3), calificó esa modificación de «acto de violencia bárbara» contra la obra.',
   'El público respondió de maneras distintas. En Múnich, en marzo de 1880, vio el final original (I1): la sala se agitó cuando comprendió que Nora se iba, y unos silbaron y otros aplaudieron (I4). En Berlín, en noviembre, vio un final aún más cambiado: hubo silencio, protestas y un aplauso fuerte (I5).',
   'En clase leemos también el caso Tess del manual (pp. 120–122). Allí conviene distinguir lo que ocurrió en el aula de lo que cuenta quien lo narra.'
  ],
  takeaway:'Los finales muestran qué propone cada escena al espectador; las reacciones de Múnich y Berlín, qué esperaban dos públicos; la carta, qué pensaba Ibsen. Cada fuente responde una pregunta distinta.',
  prompt:'En I1 se oye una puerta; en I2 se ve a Nora ante la habitación de los niños. ¿Qué tiene que imaginar el espectador en cada caso?',
  application:'En la Ficha 4 (250–350 palabras) explicas qué cambia al modificar el final y por qué la obra dividió al público de 1880. Usas un detalle de cada final, una reacción documentada y un límite de las fuentes.',
  limit:'Dos funciones, contadas por unos pocos testigos, no equivalen a una encuesta de todo el público europeo.',
  manual:'Base: Dossier de recepción (Jauss, 1967; Iser, 1978; Eco, 1992); Ibsen (1879–1880); Manual, pp. 120–122.',
  sources:[sources.recepcion,sources.ibsen,sources.documentos]
 },
 11:{
  title:'Del cotejo a la explicación de un efecto',
  paragraphs:[
   'Traducir es una forma de [[mediacion|mediación]]: cada versión decide léxico, ritmo, temporalidad y posición del observador. Hacer un [[cotejo|cotejo textual]] no consiste en premiar la versión que «suena mejor», sino en mostrar qué escena construye cada elección verbal.',
   'Trabaja con cuatro pasos claros: localizar la diferencia exacta → comprobar su función en la oración completa → formular el efecto interpretativo → declarar el límite de lo observable en español frente al original francés.'
  ],
  exampleTitle:'Cómo analizar una diferencia sin reducirla a gusto personal',
  example:[
   'Ante dos traducciones de una misma línea, identifica primero qué categoría gramatical cambia (adverbio temporal, sustantivo espacial o adjetivo visual). Verifica luego si el efecto percibido nace de esa palabra o de otra pieza de la oración.',
   'En el material local del curso están reunidos el original francés de Baudelaire (1869), la versión completa de Díez-Canedo (1935) y las entradas de Julián del Casal para elegir tres diferencias propias.'
  ],
  takeaway:'En el comentario de traducción, cada efecto propuesto debe apoyarse en palabras exactas, en la oración completa y en una duda verificable sobre el original.',
  prompt:'Al elegir una diferencia entre Casal y Díez-Canedo, ¿cambia el ritmo, la mirada del observador o la temporalidad de la escena?',
  application:'Redacta tu comentario de traducción (350–450 palabras) desarrollando tres diferencias de la tabla y una duda concreta sobre el francés.',
  limit:'Una diferencia entre versiones no demuestra error ni intención biográfica del traductor sin fuentes históricas que la respalden.',
  manual:'Base: Domínguez, Saussy y Villanueva (2016), pp. 133–136; Baudelaire (1869); Díez-Canedo (1935); Casal.',
  sources:[sources.puerto,local('Baudelaire · facsímil original de 1869 en Wikisource','https://fr.wikisource.org/wiki/Page:Baudelaire_-_Petits_po%C3%A8mes_en_prose_1868.djvu/128')]
 },
 12:{
  title:'Métodos contemporáneos, porosidad de géneros y auditoría de IA',
  paragraphs:[
   'Cambiar de método cambia las preguntas, las pruebas válidas y el alcance de la conclusión. Aquí contrastamos dos enfoques sobre un mismo texto: el análisis formal/retórico (voz, ironía y construcción narrativa) y la lectura hermenéutico-materialista (condiciones históricas de educación, género y acceso a la escritura).',
   'El pasaje de «Judith Shakespeare» en Una habitación propia (1929) de Virginia Woolf ilustra además la [[porosidad|porosidad de géneros]]: un ensayo argumentativo recurre a la ficción especulativa porque los archivos históricos callan sobre las mujeres del siglo XVI.'
  ],
  exampleTitle:'Un texto híbrido, dos métodos y una auditoría crítica de IA',
  example:[
   'Un enfoque formal observa cómo Woolf abre una hipótesis ficcional («Permítanme imaginar…», J1) y traza el paralelismo entre William y Judith (J1–J4) para persuadir. Un enfoque hermenéutico-materialista analiza qué instituciones —escuela, matrimonio, teatro y archivo— condicionan esos destinos sin confundir el relato con una biografía documental.',
   'El material de Woolf incluye un texto automático para practicar la [[auditoria-ia|auditoría crítica de IA]]: se comprueba, frase por frase, qué permite afirmar el pasaje y qué no.'
  ],
  takeaway:'El método define qué cuenta como prueba; la porosidad de géneros en Woolf articula argumentación y ficción; auditar una IA exige contrastar cada frase con el texto original.',
  prompt:'¿Qué descubre el enfoque formal en J1–J6 que el hermenéutico-materialista no alcanza solo, y viceversa?',
  application:'Completa en clase la matriz de dos métodos + auditoría de IA sobre «Judith Shakespeare» (J1–J6) y lleva una decisión útil al esquema de tu ensayo. En 12·2 se realiza la 1.ª jornada de microclases.',
  limit:'No confundas método con resumen de trama; en la auditoría de IA, cada corrección debe citar el localizador exacto (J1–J6).',
  manual:'Base: Virginia Woolf, Una habitación propia (1929), cap. 3 (J1–J6); dossiers de hermenéutica y recepción.',
  sources:[sources.woolf,sources.hermeneutica,sources.recepcion]
 },
 13:{
  title:'Weltliteratur y escalas de circulación: de Goethe a Borges',
  paragraphs:[
   'El concepto de [[weltliteratur|Weltliteratur]], formulado por Goethe ante Eckermann en 1827, abre el horizonte de los intercambios entre literaturas. Sin embargo, conserva jerarquías: elogia una novela china y enseguida reafirma a los antiguos griegos como modelo supremo.',
   'Desde América Latina, Jorge Luis Borges interviene en «El escritor argentino y la tradición» (1951). Rechaza el color local obligatorio y la imitación pasiva, reivindicando el derecho a apropiarse con libertad de toda la tradición occidental.',
   'Alexandra Ortiz Wallner amplía el debate hacia circuitos Sur–Sur al documentar cómo el [[testimonio|testimonio]] latinoamericano circula, se traduce y cambia de función en India (pp. 132–135).'
  ],
  exampleTitle:'Una obra cambia de escala según el criterio que documentas',
  example:[
   'Local, nacional, continental y mundial son [[escala|escalas de análisis]], no etiquetas fijas. Según el criterio que elijas —lugar de escritura, ciudad de edición, lengua de traducción o lectores comprobados—, una misma obra participa en circuitos distintos.',
   'Por ejemplo, «La oralitura», la selección que Chikangana publicó en 1997, es nacional si miras dónde apareció: un diario de Bogotá. Es continental si miras a quién reúne: poetas yanakuna, mapuches, kichwa y nahua. Puedes aplicar dos criterios como estos a cualquier obra del curso.'
  ],
  takeaway:'Literatura mundial no es una lista de clásicos famosos: es un campo de intercambios desiguales donde cada escala requiere criterios y fuentes explícitas.',
  prompt:'Si ubicas una obra del curso en escala «continental» o «mundial», ¿qué dato editorial o de traducción sostiene ese salto de escala?',
  application:'Construye o revisa con tu equipo la cartografía de circulación y escalas, declarando criterios, una asimetría documentada y vínculos pendientes de archivo.',
  limit:'Una edición digital disponible o una afinidad temática no prueban recepción mundial efectiva; toda flecha probada exige fuente.',
  manual:'Base: Goethe–Eckermann (1827); Borges (1951); Ortiz Wallner (2019), pp. 132–135.',
  sources:[sources.goethe,local('Ortiz Wallner · caso América Latina–India, pp. 132–135 (visor 138–141)','./materiales/world-literature-2019.pdf?v=lc-f16a8bea1759#page=138')]
 },
 14:{
  title:'Intertextualidad, hipertextualidad y porosidad: Cervantes, Montalvo y Borges',
  paragraphs:[
   'En el capítulo I de Palimpsestos (1982/1989), Gérard Genette organiza la [[transtextualidad|transtextualidad]] en cinco categorías: [[intertextualidad|intertextualidad]] (cita, alusión o plagio), [[paratexto|paratextualidad]] (títulos, prólogos y notas), [[metatextualidad|metatextualidad]] (comentario crítico), [[hipertextualidad|hipertextualidad]] (transformación o imitación) y [[architextualidad|architextualidad]] (género).',
   'Contrastar Cervantes (Quijote I, IX), Juan Montalvo (Capítulos que se le olvidaron a Cervantes, 1895) y Jorge Luis Borges («Pierre Menard, autor del Quijote», 1939) concreta estas categorías en un diálogo España–Ecuador–Argentina.',
   'Montalvo practica el [[pastiche|pastiche]] estilístico declarado desde su prólogo «El buscapié». Borges construye un texto con [[porosidad|porosidad entre cuento y ensayo]], donde unas mismas palabras cambian de sentido al cambiar su atribución y su época.'
  ],
  exampleTitle:'Imitación estilística frente a cambio de atribución',
  example:[
   'En Cervantes (I, IX, A1–B2), la ficción arma una cadena de mediadores: manuscrito arábigo, Cide Hamete Benengeli, traductor morisco y narrador editor. En Montalvo (M1–M2), el escritor ambateño asume abiertamente el reto de imitar la sintaxis y el léxico del siglo XVII.',
   'En Borges, el narrador cita la frase sobre la historia como «madre de la verdad» y comenta cómo su sentido se transforma al atribuirla a un escritor del siglo XX. Ese cambio de sentido no demuestra una influencia histórica inversa sobre Cervantes.'
  ],
  takeaway:'Genette permite nombrar con precisión qué hace un texto con otro: citarlo, comentarlo, imitar su estilo o reescribirlo en otro género y contexto.',
  prompt:'¿En qué se diferencia la relación de Montalvo con el Quijote (imitación estilística) de la operación que imagina Borges en «Pierre Menard»?',
  application:'En la Ficha 5 (250–350 palabras) elige la modalidad A (análisis de Cervantes, Montalvo y Borges con Genette) o la B (recreación de unas 120 palabras y explicación de unas 150).',
  limit:'Una relectura contemporánea cambia nuestra manera de leer un clásico, pero nunca demuestra influencia histórica hacia el pasado ni borra las diferencias de época.',
  manual:'Base: Genette (1982/1989), cap. I, pp. 9–17; Cervantes (1605), I, IX; Montalvo (1895); Borges (1939).',
  sources:[local('Cervantes · capítulo IX (pasajes A y B)','./materiales/cervantes.html?v=lc-f16a8bea1759'),sources.montalvo,sources.menard,local('Gérard Genette · Palimpsestos, cap. I, pp. 9–17 (selección docente)',null)]
 },
 15:{
  title:'Tematología, teatro y relaciones entre medios: el cuerpo insepulto y el derecho al duelo',
  paragraphs:[
   'La [[tematologia|tematología]] estudia cómo los temas pasan de una obra a otra y cambian; Claudio Guillén le dedica una parte de Entre lo uno y lo diverso. En este curso llamamos tema a un problema de sentido amplio, como el derecho al duelo, y motivo a la situación concreta que lo muestra, como el cuerpo insepulto.',
   'Contrastamos el enfrentamiento entre Antígona y Creonte en Sófocles (vv. 446–460) con la versión libre de José Watanabe (Antígona, Lima, 2000, escrita para Yuyachkani). En Watanabe, la voz se desplaza al monólogo de Ismene y la [[porosidad|porosidad entre poesía y teatro]] resuena con el duelo por los desaparecidos en el Perú contemporáneo.',
   'Después extendemos el contraste a otros medios con Irina Rajewsky, distinguiendo transposición, combinación y referencia dentro de la [[intermedialidad|intermedialidad]].'
  ],
  exampleTitle:'De la tragedia clásica a la crónica y el cine sin diálogos',
  example:[
   'En la primera parte comparas Sófocles y Watanabe: qué cambia en la voz (diálogo trágico frente al monólogo lírico-escénico de Ismene), en el género y en el horizonte histórico.',
   'En la segunda parte extiendes el problema del duelo y la ausencia a dos medios distintos: la crónica epistolar de Nicolás Esparza / Gabriela Ruiz Agila (Ataúd en llamas, 2020) y el cortometraje animado sin diálogos Historia de un oso (Gabriel Osorio / Punkrobot, 2014). Observa cómo palabra, imagen, música, silencios y el teatrillo mecánico (referencia intermedial) construyen ausencia sin afirmar adaptación.'
  ],
  takeaway:'Un mismo motivo —el derecho al duelo— cambia de sentido al pasar de la tragedia griega a la poesía teatral latinoamericana, la crónica epistolar y la animación sin diálogos.',
  prompt:'¿Qué puede mostrar el teatrillo de hojalata de Historia de un oso que una crónica tendría que contar con palabras?',
  application:'Completa en clase la matriz tematológica (Sófocles ↔ Watanabe) y el contraste intermedial (Ataúd en llamas ↔ Historia de un oso) para afinar tu ensayo final. En 15·2 se realiza la 2.ª jornada de microclases.',
  limit:'Compartir el motivo del duelo no iguala la Atenas clásica, el Perú de 2000, el Guayaquil de 2020 y la dictadura chilena; comparar medios distintos tampoco prueba adaptación.',
  manual:'Base: Guillén (1985), tematología; Sófocles (vv. 446–460); Watanabe (2000); Rajewsky (2005/2020).',
  sources:[sources.antigona,sources.ataud,local('Punkrobot · origen de Historia de un oso','https://punkrobot.cl/proyecto/historia-de-un-oso/'),local('Claudio Guillén · Entre lo uno y lo diverso, Crítica, 1985, sección «Los temas: tematología» (ejemplar docente)',null),sources.rajewsky]
 }
};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const reviewNotes={
 9:{
  title:'Revisar qué presupuesto orientó tu lectura',
  paragraphs:[
   'Al volver sobre Carrington y Bierce en esta segunda sesión, no busques únicamente «la sorpresa» del cierre. Pregunta qué [[presupuesto|presupuestos]] sobre [[verosimilitud|verosimilitud]], empatía o tiempo llevabas al empezar a leer.',
   'Formula una lectura rival apoyada en un detalle concreto y explica con pasajes localizados qué cambias, precisas o decides sostener.'
  ],
  takeaway:'La revisión hermenéutica justifica con pasajes por qué una hipótesis cambia, se afina o resiste una lectura rival.',
  prompt:'¿Qué pasaje exacto de Carrington o Bierce usaría otro lector para discutir tu interpretación?',
  sources:[local('Dossier de hermenéutica','./materiales/hermeneutica.html?v=lc-f16a8bea1759'),local('Carrington · La debutante','https://ciudadseva.com/texto/la-debutante/'),local('Bierce · El incidente del Puente del Búho','https://web.seducoahuila.gob.mx/biblioweb/upload/ElincidentePuenteBuho.pdf')],
  label:'Recuperar a Gadamer y el procedimiento hermenéutico'
 },
 10:{
  title:'Separar horizonte histórico, escena y opinión personal',
  paragraphs:[
   'Al redactar tu Ficha 4, comprueba qué fuente sostiene cada afirmación. Para hablar de lo que esperaba un público, su [[horizonte|horizonte de expectativas]] (Jauss), necesitas una reacción documentada, como las de Múnich (I4) o Berlín (I5).',
   'Para hablar del [[lector|espectador implícito]] (Iser), vuelve a la escena: qué se ve, qué se oye y qué queda por imaginar en I1 y en I2. Tu preferencia por uno de los finales es otra cosa. Cierra con los [[limites-interpretacion|límites]] de estas fuentes (Eco).'
  ],
  takeaway:'La escena permite hablar de lo que se pide al espectador; un testimonio fechado, de lo que esperaba un público; y ninguna de las dos cosas permite hablar de todo el mundo.',
  prompt:'¿Dice tu borrador quién cuenta la reacción que elegiste y qué final vio ese público?',
  sources:[sources.ibsen,sources.recepcion,sources.documentos],
  label:'Recuperar el desarrollo de recepción y el caso Tess'
 },
 14:{
  title:'Precisar categorías de Genette y límites de la reescritura',
  paragraphs:[
   'Antes de cerrar la Ficha 5, comprueba si nombras una cita literal ([[intertextualidad|intertextualidad]]), el comentario del narrador ([[metatextualidad|metatextualidad]]) o una imitación/transformación global ([[hipertextualidad|hipertextualidad]], como en el [[pastiche|pastiche]] de Montalvo o el proyecto atribuido a Menard).',
   'Si eliges la [[recreacion|recreación]], comprueba que tu explicación (unas 150 palabras) diga qué conservaste, qué cambiaste y qué operación de Genette realizaste.'
  ],
  takeaway:'Nombrar con exactitud las categorías de Genette evita reducir toda relación entre textos a una vaga «influencia».',
  prompt:'En tu Ficha 5, ¿se reconoce qué voz pertenece a Cervantes, cuál a Montalvo o Borges y cuál a tu propio análisis?',
  sources:[sources.menard,sources.montalvo,local('Cervantes · capítulo IX (pasajes A y B)','./materiales/cervantes.html?v=lc-f16a8bea1759')],
  label:'Volver al marco de Genette y Cervantes–Montalvo–Borges'
 },
 11:{
  title:'Verificar qué palabra sostiene realmente el efecto',
  paragraphs:[
   'Antes de entregar tu comentario de traducción (350–450 palabras), subraya cada efecto interpretativo propuesto. Comprueba en la frase completa de Casal y Díez-Canedo si depende de esa palabra o de otra estructura sintáctica.',
   'Incluye una duda concreta para el [[cotejo|cotejo]] del francés y evita atribuir intenciones biográficas no documentadas a los traductores.'
  ],
  takeaway:'Un comentario sólido vincula cada variación léxica o sintáctica con la oración completa y declara su alcance frente al francés.',
  prompt:'¿Alguna de tus tres diferencias se apoya todavía en «suena más poético» en lugar de un efecto verificable en la escena?',
  sources:[sources.puerto,local('Baudelaire · facsímil original de 1869 en Wikisource','https://fr.wikisource.org/wiki/Page:Baudelaire_-_Petits_po%C3%A8mes_en_prose_1868.djvu/128')],label:'Recuperar los pasos del cotejo de traducción'
 },
 5:{
  title:'Qué cambia al leer la imagen junto al texto',
  paragraphs:[
   'Al leer el inicio de 962 [976] junto a la lámina 961 [975], pon a prueba tu primera hipótesis visual. Comprueba qué confirma, matiza o corrige la palabra escrita respecto del reparto de autoridad en el dibujo.',
   'Distingue siempre lo que muestra el manuscrito de Guamán Poma de lo que requeriría documentación sobre la respuesta efectiva de la Corona ([[destinatario|destinatario vs. público]]).'
  ],
  takeaway:'Contrastar lámina y prosa escrita obliga a revisar las primeras impresiones sobre la autoridad en la crónica colonial.',
  prompt:'¿Qué expresión exacta del folio 962 [976] afina o contradice tu lectura inicial del dibujo?',
  label:'Volver al análisis de Rivera Cusicanqui y de la audiencia real'
 },
 6:{
  title:'Hasta dónde llega la comparación',
  paragraphs:[
   'Una objeción seria pone a prueba una afirmación concreta. Si sostienes que dirigirse a un interlocutor vuelve equivalentes ambas obras, revisa cómo cambian [[destinatario|destinatario]], [[oralitura|oralitura]] y [[mediacion|mediación]] entre la crónica colonial y el poema bilingüe.',
   'Apóyate en un detalle localizado de cada obra, precisa tu tesis y declara el alcance de tu lectura del castellano.'
  ],
  takeaway:'Responder una objeción con evidencia de ambos textos fortalece la comparación sin borrar sus cuatro siglos de distancia.',
  prompt:'¿Declaraste explícitamente qué puedes observar en castellano y qué requeriría apoyo lingüístico en ruma simi?',
  label:'Volver a la lectura de «Takina/Poema» y al pasaje de Kowii'
 },
 2:{
  title:'Del comentario de procedimiento a tu argumento',
  paragraphs:[
   'Recupera tus pasajes de Palacio y Machado. Explica qué [[criterio-comparacion|criterio]] sostiene el contraste, responde una objeción concreta y conserva una diferencia formal o contextual.',
   'Verifica que tu Ficha 1 (250–350 palabras) reúna tesis, análisis relacionado de ambos cuentos, diferencia, objeción con respuesta y límite, con tus propias citas.'
  ],
  takeaway:'Una ficha comparativa no yuxtapone dos resúmenes: hace dialogar dos pasajes alrededor de una sola pregunta crítica.',
  prompt:'¿Tu conclusión evita afirmar un contacto histórico que los cuentos por sí solos no demuestran?',
  label:'Consultar los cuatro pasos de demostración'
 },
 3:{
  title:'De la disponibilidad a las oportunidades de lectura',
  paragraphs:[
   'John Guillory destaca la distribución desigual del [[capital-cultural|capital cultural]]: saberes valorados socialmente como argumentar una interpretación o usar una edición crítica. Tener acceso a un archivo ayuda, pero apropiarse de esas prácticas requiere acompañamiento educativo.',
   'Contrasta las intervenciones editoriales documentadas en C (RAE/ASALE) y D (CLACSO/Ayacucho): qué ofrecen al lector y qué no prueban sin registros reales de lectura.'
  ],
  exampleTitle:'Qué documentan C y D',
  example:[
   'C: RAE/ASALE presenta la edición conmemorativa del Quijote (2004) con texto crítico y estudios; documenta una intervención académica y editorial.',
   'D: Biblioteca Ayacucho en CLACSO destaca el acceso abierto a una selección latinoamericana. Sus presentaciones documentan qué ofrecen, no cómo leyeron esos libros distintos estudiantes.'
  ],
  takeaway:'Disponer gratuitamente de un libro (acceso material) y aprender a interpretarlo críticamente (transmisión escolar) requieren condiciones distintas.',
  prompt:'¿Qué ayuda concreta necesitaste en clase para leer la ironía de Palacio que el solo archivo PDF no te daba?',
  sources:[local('Dossier · Guillory y capital cultural','./materiales/canon.html?v=lc-f16a8bea1759#transmision'),local('Trujillo · Reseña crítica (opcional)','./materiales/canon.html?v=lc-f16a8bea1759#resena-trujillo'),local('C · RAE/ASALE','https://www.asale.org/obras-academicas/ediciones-conmemorativas/el-quijote'),local('D · CLACSO/Ayacucho','https://libreria.clacso.org/biblioteca_ayacucho/')],
  label:'Recuperar valor, selección y canonización'
 },
 4:{
  title:'Una obra en dos selecciones',
  paragraphs:['El ejemplo ilustra razones distintas para incluir una misma obra; no resuelve todo el trabajo. Cada selección contiene cuatro obras y el producto completo aplica al menos tres conceptos.'],
  exampleTitle:'Ejemplo parcial con Palacio',
  example:[
   'Reseña breve: Un hombre muerto a puntapiés presenta una pesquisa construida con información insuficiente donde el narrador mezcla conjetura y certeza.',
   'Elección personal (ficticia): la extrañeza de una voz segura con razones débiles (Bloom), apoyada en pp. 34–35.',
   'Propuesta institucional: taller de biblioteca universitaria para practicar la distinción entre narrador y autor y el análisis de evidencias ([[capital-cultural|capital cultural]], Guillory).'
  ],
  explanation:'En el apartado independiente de comparación se explica qué cambia al pasar del gusto personal al público y propósito institucionales.',
  takeaway:'Comparar la selección personal con la institucional hace visibles las reglas, destinatarios y límites de cada canon.',
  prompt:'En el espacio independiente de comparación, ¿explicaron qué criterio cambió o qué desacuerdo resolvió el equipo?',
  sources:[local('Dossier · consigna y comparación independiente','./materiales/canon.html?v=lc-f16a8bea1759#ficha2'),local('Palacio · pp. 34–35','https://www.funcionjudicial.gob.ec/resources/pdf/publicaciones/unhombremuertoapuntapies.pdf#page=34')],
  label:'Recuperar tipos de canon y repertorio'
 },
 7:{
  title:'Del testimonio a los registros de circulación',
  paragraphs:[
   'Recupera tus notas sobre Martínez y Esparza/Ruiz Agila distinguiendo [[testimonio|voz testimonial]], [[paratexto|paratexto]] y circuito. Cada flecha documentada de la [[cartografia|cartografía]] debe incluir su fuente y página o enlace.',
   'Conserva el mapa y su comentario para retomarlos o ampliarlos con escalas en la semana 13.'
  ],
  takeaway:'En una cartografía rigurosa, las relaciones comprobadas llevan fuente exacta y las conexiones por investigar quedan marcadas como hipótesis.',
  prompt:'¿Cada flecha de su mapa distingue con claridad un vínculo editorial probado de una afinidad temática?',
  label:'Consultar las distinciones de la sesión 1'
 },
 13:{
  title:'Precisar escalas y fuentes en la cartografía',
  paragraphs:[
   'Antes de cerrar la cartografía grupal, comprueba que cada afirmación de [[escala|escala]] (local, nacional, continental o mundial) declare su criterio: lugar de experiencia, ciudad de edición, lengua o recepción comprobada.',
   'Separa con claridad los vínculos verificados en fuente real de las conexiones marcadas «por investigar».'
  ],
  takeaway:'Definir criterios de escala y verificar cada fuente convierte un esquema gráfico en una cartografía crítica.',
  prompt:'¿Qué asimetría concreta de edición, lengua o acceso hace visible el mapa de su equipo?',
  sources:[sources.goethe,local('Ruiz Agila · nota de correspondencia, p. 43','./materiales/ruiz-agila-esparza-41-43.pdf?v=lc-f16a8bea1759#page=3'),local('Ortiz Wallner · caso América Latina–India, pp. 132–135','./materiales/world-literature-2019.pdf?v=lc-f16a8bea1759#page=138')],
  label:'Volver a Goethe, Borges y Ortiz Wallner'
 }
};

export function recapItemsFor(week,{review=false}={}){
 const src=review&&reviewNotes[week]?reviewNotes[week]:theoryNotes[week];
 if(!src)return [];
 const out=[];
 if(src.title)out.push([src.title,plainText(src.takeaway||src.paragraphs?.[0]||'')]);
 if(src.application)out.push(['Aplicación',plainText(src.application)]);
 if(src.limit)out.push(['Precisión metodológica',plainText(src.limit)]);
 return out;
}

export function theoryNoteHtml(week,{review=false,tema=false}={}){
 const diagram=diagramHtml(week);
 if(review&&reviewNotes[week]){
  const r=reviewNotes[week];
  return `<section class="theory-review"><h3>${esc(r.title)}</h3>${r.paragraphs.map(p=>`<p>${prose(p)}</p>`).join('')}${r.example?`<h4>${esc(r.exampleTitle)}</h4>${r.example.map(p=>`<p>${prose(p)}</p>`).join('')}`:''}${r.explanation?`<p>${prose(r.explanation)}</p>`:''}${r.takeaway?`<p class="theory-takeaway"><strong>Idea central:</strong> ${prose(r.takeaway)}</p>`:''}${r.prompt?`<p class="theory-prompt">${uiIcon('question')}<span><strong>Para comprobar tu lectura:</strong> ${prose(r.prompt)}</span></p>`:''}${r.sources?`<details class="theory-sources"><summary>Fuentes y alcance de esta explicación</summary><p class="caption">Síntesis y aplicación docente; los ejemplos orientan el método sin sustituir tu propia lectura.</p><ul>${r.sources.map(s=>`<li><a href="${esc(s.href)}"${s.href.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>${esc(s.label)}</a></li>`).join('')}</ul></details>`:''}<details class="theory-recovery"><summary>${esc(r.label)}</summary>${theoryNoteHtml(week)}</details></section>`;
 }
 const n=theoryNotes[week];if(!n)return diagram;
 const paragraphs=items=>items.map(p=>`<p>${prose(p)}</p>`).join('');
 const example=workedExampleHtml(week,n);
 const walkthrough=n.walkthrough?`<ol class="theory-reasoning">${n.walkthrough.map(s=>`<li><p><strong>${esc(s.title)}.</strong> ${prose(s.text)}</p></li>`).join('')}</ol>`:'';
 return `<section class="theory-development" aria-label="Desarrollo y aplicación teórica"><h3>${esc(n.title)}</h3>${paragraphs(n.paragraphs)}${diagram}${example||`<h4>${esc(n.exampleTitle)}</h4>${paragraphs(n.example)}${walkthrough}`}${n.extra?`<h4>${esc(n.extra.title)}</h4>${paragraphs(n.extra.paragraphs)}`:''}${n.takeaway?`<p class="theory-takeaway"><strong>Idea central:</strong> ${prose(n.takeaway)}</p>`:''}${n.prompt?`<p class="theory-prompt">${uiIcon('question')}<span><strong>Para comprobar tu lectura:</strong> ${prose(n.prompt)}</span></p>`:''}${tema?'':`<p class="theory-application"><strong>${[3,4].includes(week)?'Relación entre los conceptos.':'Aplicación al trabajo de esta clase.'}</strong> ${prose(n.application)}</p>`}<p><strong>Límite de la interpretación.</strong> ${prose(n.limit)}</p>${n.manual?`<p class="manual-source">${esc(n.manual)}</p>`:''}<details class="theory-sources"><summary>Fuentes y alcance de esta explicación</summary><p class="caption">Síntesis docente y orientaciones de método. ${tema?'Las selecciones de trabajo están en «Lecturas y fuentes», al final de esta página.':'En la pestaña Lecturas encontrarás las selecciones de trabajo.'}</p><ul>${n.sources.map(s=>s.href?`<li><a href="${esc(s.href)}"${s.field?` data-goto-field="${esc(s.field)}"`:''}${s.href.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>${esc(s.label)}</a></li>`:`<li>${esc(s.label)}</li>`).join('')}</ul></details></section>`;
}
