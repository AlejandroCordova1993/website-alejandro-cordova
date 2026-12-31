// «define» marca las entradas de diccionario: sirven para definir y no cuentan como fuente académica del informe.
// «deep» marca los temas con dos ideas que se confunden: llevan más teoría y menos práctica.
export const teachingGroups = [
  {
    "id": 1,
    "session": "9/1",
    "topic": "Persona y destinatario",
    "question": "¿En nombre de quién habla quien dice «nosotros» y a quién deja fuera?",
    "theory": "Deixis personal; marcas en pronombres, verbos y posesivos; plural inclusivo, exclusivo y casos en que el texto no permite decidir.",
    "choose": "Dos fragmentos en que alguien hable por un colectivo. El de la práctica debe admitir más de una respuesta.",
    "where": "Discursos de posesión, comunicados de gremios, entrevistas a dirigentes, campañas institucionales.",
    "example": "Una profesora dice «Hoy debatiremos juntos» y luego «Los docentes enviaremos las notas». El primer plural incluye al curso; el segundo, no.",
    "boundary": "El grupo 2 trabaja los puntos de vista.",
    "reading": [
      {
        "title": "Jesús Portillo-Fernández · Usos connotativos e intencionales del discurso en español formulado en primera persona del plural",
        "selection": "Páginas 3–5 (hojas 5–7 del archivo). Localicen la distinción entre el plural inclusivo y el exclusivo.",
        "url": "https://revistas.usc.gal/index.php/moenia/article/download/9322/13848#page=5"
      },
      {
        "title": "Instituto Cervantes · Deíxis",
        "selection": "Definición inicial y deixis de persona.",
        "url": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/deixis.htm",
        "define": true
      }
    ]
  },
  {
    "id": 2,
    "session": "9/2",
    "deep": true,
    "topic": "Polifonía y puntos de vista",
    "question": "¿Qué puntos de vista caben en una sola frase y cuál defiende quien habla?",
    "theory": "Diferencia entre quien habla y los puntos de vista que presenta; aceptar, conceder y rechazar; pistas como «pero», «aunque» y «no… sino».",
    "choose": "Un fragmento con un conector que señale el contraste y otro en que la voz ajena aparezca sin conector, por ejemplo con ironía o negación.",
    "where": "Editoriales, columnas de opinión, debates, respuestas públicas a una crítica.",
    "example": "«Es caro, pero vale la pena». Quien habla reconoce el costo y da más peso a la valoración favorable.",
    "boundary": "El grupo 3 trabaja las citas de palabras ajenas.",
    "reading": [
      {
        "title": "Gustavo E. Briones Hidrovo · La libertad de expresión en conflicto",
        "selection": "Página 152, «Fenómenos polifónicos». Distingan a quien habla de los puntos de vista.",
        "url": "https://sedici.unlp.edu.ar/bitstream/handle/10915/181111/Documento_completo.pdf?isAllowed=y&sequence=1#page=152"
      },
      {
        "title": "Ana Soledad Montero · Tres grados de polemicidad y cuestionamiento del discurso ajeno",
        "selection": "Introducción y nota 6, sobre las actitudes de quien habla.",
        "url": "https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S1665-12002016000100077"
      }
    ]
  },
  {
    "id": 3,
    "session": "10/1",
    "topic": "Discurso directo e indirecto",
    "question": "¿A quién se cita con sus palabras, a quién se resume y a quién no se le da voz?",
    "theory": "Cita directa, cita indirecta y verbo introductor. Los cambios de persona, tiempo y lugar se explican en dos minutos, como apoyo.",
    "choose": "Una noticia con dos o más fuentes citadas y, para la práctica, otra sobre el mismo hecho en un medio distinto.",
    "where": "Noticias sobre un conflicto laboral, estudiantil, ambiental o judicial.",
    "example": "«La directora afirmó que se retrasaron» y «La directora admitió que se retrasaron». El segundo verbo presenta el retraso como una falta.",
    "boundary": "El grupo 1 trabaja los colectivos.",
    "reading": [
      {
        "title": "María José Gallucci · El discurso referido en los manuales sobre análisis del discurso y pragmática lingüística",
        "selection": "Páginas 201–202, apartado 1. Expliquen qué cambia en un mensaje cuando alguien lo cita.",
        "url": "https://dialnet.unirioja.es/descarga/articulo/5756921.pdf#page=2"
      },
      {
        "title": "Guillermina Piatti (coord.) · Gramática pedagógica. Manual de español con actividades de aplicación",
        "selection": "Capítulo 8, pp. 178–179, «Discurso directo y discurso indirecto». Revisen los ejemplos y el cuadro de tiempos.",
        "url": "https://www.memoria.fahce.unlp.edu.ar/libros/pm.633/pm.633.pdf#page=180"
      }
    ]
  },
  {
    "id": 4,
    "session": "11/1",
    "deep": true,
    "topic": "Género y tipo de texto",
    "question": "¿Por qué una noticia que cuenta una historia no se convierte en cuento?",
    "theory": "Género según su propósito, destinatario y convenciones; secuencia textual, secuencia dominante y secuencias insertadas.",
    "choose": "Dos textos de género distinto que usen un mismo tipo de secuencia con funciones diferentes.",
    "where": "Recetas, crónicas, noticias, entrevistas, informes, publicidad.",
    "example": "«Llegamos al refugio y repartimos agua» puede ser parte de una respuesta en una entrevista o reconstruir un operativo en una noticia.",
    "boundary": "El grupo 7 estudia por dentro la narración y la descripción.",
    "reading": [
      {
        "title": "Pablo Pierigh · Disquisiciones sobre la definición de género discursivo",
        "selection": "Capítulo 2, pp. 44–46 (hojas 13–15 del archivo).",
        "url": "https://sedici.unlp.edu.ar/bitstream/handle/10915/189982/Documento_completo.pdf?sequence=1#page=13"
      },
      {
        "title": "Instituto Cervantes · Géneros discursivos",
        "selection": "Definición, propósito comunicativo y ejemplos de géneros.",
        "url": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/generosdiscursivos.htm",
        "define": true
      },
      {
        "title": "Instituto Cervantes · Secuencia textual",
        "selection": "Definición y explicación de las combinaciones de secuencias.",
        "url": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/secuenciatextual.htm",
        "define": true
      }
    ]
  },
  {
    "id": 5,
    "session": "11/2",
    "topic": "Recontextualización",
    "question": "¿Qué se gana, qué se pierde y a quién le conviene cuando un mensaje cambia de público?",
    "theory": "Recontextualización y reformulación; expansión, reducción y variación.",
    "choose": "Un texto y su versión real para otro público. En la práctica, el curso reescribe un fragmento breve y justifica una decisión.",
    "where": "Un reglamento y su aviso, una ley y su campaña, un estudio científico y la noticia que lo divulga.",
    "example": "«Se receptarán solicitudes hasta las 16:00 del viernes» pasa a «Entrega tu solicitud hasta el viernes a las 16:00». Cambia el trato y se conserva el plazo.",
    "boundary": "El grupo 6 trabaja las imágenes.",
    "reading": [
      {
        "title": "María Leticia Móccero · Algunos aspectos de la reformulación del discurso científico",
        "selection": "Páginas 101–103 y 105–106. Identifiquen las tres estrategias y su aplicación a una entrevista de divulgación.",
        "url": "https://www.memoria.fahce.unlp.edu.ar/art_revistas/pr.3536/pr.3536.pdf#page=2"
      }
    ]
  },
  {
    "id": 6,
    "session": "12/2",
    "topic": "Multimodalidad y circulación",
    "question": "¿Qué nos lleva a pensar la imagen que el titular no dice?",
    "theory": "Modo verbal y modo visual; cuándo la imagen ilustra, cuándo añade información y cuándo solo se entiende junto al texto; qué se destaca primero.",
    "choose": "Una noticia con imagen y su publicación en redes, o la misma noticia en dos medios.",
    "where": "Portadas digitales, cuentas de medios, campañas públicas, afiches.",
    "example": "«El campus abre sus puertas» con la foto de un portón informa del acceso. Con estudiantes en una feria, sugiere una bienvenida.",
    "boundary": "El grupo 5 trabaja la reescritura.",
    "reading": [
      {
        "title": "Fernando Polanco Martínez e Irene Yúfera Gómez · Aspectos de integración multimodal en la prensa digital de tema jurídico y tema científico",
        "selection": "Páginas 40–46, apartados 4.2 y comienzo de 4.3. Elijan una figura y expliquen la relación que ilustra.",
        "url": "https://revistas.ucm.es/index.php/CLAC/es/article/download/51277/47583#page=9"
      }
    ]
  },
  {
    "id": 7,
    "session": "13/2",
    "topic": "Narración y descripción",
    "question": "¿Para qué se detiene un relato a describir?",
    "theory": "Situación inicial, complicación y desenlace; descripción como selección de partes y propiedades; función de la descripción dentro del relato.",
    "choose": "Dos pasajes de crónicas, testimonios o relatos en que la descripción cambie la forma de entender lo que ocurre.",
    "where": "Crónica periodística ecuatoriana, testimonios, cuentos que enseñarían en bachillerato.",
    "example": "«Entró al aula. Las sillas estaban apiladas junto a la puerta. Salió a pedir ayuda». La segunda frase permite entender la tercera.",
    "boundary": "El grupo 4 trabaja los géneros.",
    "reading": [
      {
        "title": "Universidad Nacional de Moreno · Taller de lectura y escritura académicas",
        "selection": "Páginas 41–42, apartados 2.5.3 y 2.5.4. Lean la secuencia narrativa y la descriptiva con sus ejemplos.",
        "url": "https://www.unmeditora.unm.edu.ar/files/Lectura_y_Escritura_academias_2019.pdf#page=42"
      },
      {
        "title": "Instituto Cervantes · Texto descriptivo",
        "selection": "Revisen las operaciones descriptivas.",
        "url": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/txtdescriptivo.htm",
        "define": true
      }
    ]
  },
  {
    "id": 8,
    "session": "14/1",
    "deep": true,
    "topic": "Explicación y argumentación",
    "question": "¿Cuándo un «porque» explica y cuándo intenta convencer?",
    "theory": "Problema y respuesta en la explicación; tesis, razón, regla de paso y objeción en la argumentación.",
    "choose": "Dos textos sobre un mismo problema, uno que lo explique y otro que defienda una medida. En la práctica conviene un caso en que las dos funciones se mezclen.",
    "where": "Reportajes, editoriales, cartas al director, exposiciones de motivos de una ley.",
    "example": "«El bus llegó tarde porque se averió» explica. «Deben devolver el pasaje porque el bus nunca llegó» defiende una medida.",
    "boundary": "El grupo 7 trabaja la sucesión de hechos.",
    "reading": [
      {
        "title": "Universidad Nacional de Tres de Febrero · Comprensión de textos académicos. Unidad 3, La explicación",
        "selection": "Páginas 1–3 y 6 del archivo. Contrasten explicación y argumentación y revisen el ejemplo de integración.",
        "url": "https://campus.untrefvirtual.edu.ar/archivos/repositorio/9500/9629/html/unidad3/archivos/pdf/unidad3.pdf#page=1"
      },
      {
        "title": "Instituto Cervantes · Texto argumentativo",
        "selection": "Estructura del razonamiento y relación entre premisas y conclusión.",
        "url": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/txtargumentativo.htm",
        "define": true
      }
    ]
  },
  {
    "id": 9,
    "session": "14/2",
    "topic": "Diálogo e interacción",
    "question": "¿Cómo se nota que alguien evita responder y qué hace la otra persona?",
    "theory": "Turno de habla, par adyacente y seguimiento en un tercer turno; quién decide el tema.",
    "choose": "Un intercambio de hasta dos minutos, transcrito por el grupo, y otro para que el curso lo analice.",
    "where": "Entrevistas en radio o televisión, ruedas de prensa, debates.",
    "example": "«¿Cuándo abren?» / «Estamos contratando personal» / «¿Hay ya una fecha?». La repregunta recupera lo que quedó sin responder.",
    "boundary": "El grupo 3 trabaja las citas.",
    "reading": [
      {
        "title": "Adriana Bolívar · Un método lingüístico, interaccional y crítico en el análisis del discurso latinoamericano",
        "selection": "Página 101, cuadro 2. Amplíen la lectura del intercambio con los roles sociales de los interlocutores.",
        "url": "https://revistas.uptc.edu.co/index.php/historia_educacion_latinamerican/article/download/17508/14047#page=9"
      },
      {
        "title": "Instituto Cervantes · Conversación",
        "selection": "Inicio de la entrada y explicación de la alternancia de turnos.",
        "url": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/conversacion.htm",
        "define": true
      },
      {
        "title": "Instituto Cervantes · Par adyacente",
        "selection": "Definición y ejemplos de pregunta–respuesta y petición–aceptación o rechazo.",
        "url": "https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/paradyacente.htm",
        "define": true
      }
    ]
  }
];
