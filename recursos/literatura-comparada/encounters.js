// Reusable sequence. Legacy day identifiers preserve links and notebook compatibility; labels use sessions.
const stage=(minutes,title,teacher,student)=>({minutes,title,teacher,student});
const meeting=(week,day,title,aim,output,stages)=>({id:week+'-'+day,week,day,title,aim,output,stages});
const regular=(opening,frame,work,discussion,closing)=>[
 stage(10,'Abrir la pregunta',opening[0],opening[1]),
 stage(20,'Encuadre y diálogo',frame[0],frame[1]),
 stage(35,'Trabajar con evidencia',work[0],work[1]),
 stage(45,'Contrastar, discutir y escribir',discussion[0],discussion[1]),
 stage(10,'Cerrar y preparar la continuidad',closing[0],closing[1])
];
export const encounters=[
 meeting(1,'lunes','Orígenes, perspectivas y primera pregunta','Distinguir la práctica de comparar de la institucionalización de la disciplina.','Primera pregunta comparativa, después del diagnóstico sin nota de «Antes de comparar».',regular(
 ['Presenta el propósito del seminario y recoge experiencias lectoras.','Comparte una relación posible entre dos lecturas que conozcas; puede quedar como pregunta por investigar.'],
 ['Sitúa los orígenes y contrasta las dos tradiciones históricas con las perspectivas del Sur Global.','Formula una pregunta sobre evidencia o método; reconoce que los enfoques se cruzan.'],
 ['Facilita un pasaje de Palacio y modela cómo localizar una afirmación del narrador.','Distingue observación, conjetura y reconstrucción en el pasaje.'],
 ['Acompaña el diagnóstico y discute comparaciones temáticas demasiado amplias.','En parejas, convierte una semejanza temática en una pregunta sobre un procedimiento; registra un límite.'],
 ['Delimita Palacio completo y Guillén, pp. 13–15, para la continuidad.','Guarda tu pregunta inicial y anota qué necesitas comprobar al leer.'])),
 meeting(1,'miercoles','Del pasaje a una relación comparativa','Construir una relación sin confundir semejanza e influencia.','Pregunta revisable y dos indicios iniciales para Palacio–Machado.',regular(
 ['Recupera dificultades de Palacio y de las definiciones de Guillén.','Comparte un pasaje que cambie tu lectura inicial.'],
 ['Explica criterio común, diferencia contextual y prueba del contacto.','Distingue lo que observas de lo que requeriría documentación histórica.'],
 ['Presenta fragmentos guiados de Machado, con sus datos de edición.','Contrasta la explicación de la violencia en ambos narradores.'],
 ['Discute relaciones plausibles y pide que cada conclusión conserve una diferencia.','Construye una pequeña matriz de indicios e identifica una objeción posible.'],
 ['Precisa la lectura de Machado y los modelos de Guillén que se desarrollarán en la semana 2.','Reformula la pregunta sin dar por concluida la comparación.'])),
 meeting(2,'lunes','Criterio, corpus y modelos de comparación','Justificar qué relación permite comparar Palacio y Machado.','Matriz de pasajes y criterio provisional para la Ficha 1.',regular(
 ['Recupera la pregunta de la semana anterior.','Explica qué cambió tras leer Machado completo.'],
 ['Sitúa los tres modelos de Guillén y sus distintos apoyos.','Relaciona una propuesta con el tipo de evidencia que necesita.'],
 ['Acompaña la selección y el cotejo de pasajes.','Registra indicios de narrador, violencia y empatía con localizador.'],
 ['Pide explicar una diferencia formal o contextual relevante para el criterio; confronta inferencias.','Contrasta resultados en parejas e inicia una conclusión argumentada.'],
 ['Delimita la Ficha 1 y sus criterios.','Elige los dos pasajes que desarrollarás y una duda por resolver.'])),
 meeting(2,'miercoles','Taller de la primera ficha','Transformar la matriz en un argumento que pueda discutirse.','Ficha 1 · borrador de 250–350 palabras, para entregar revisado en papel al inicio de la primera clase de la semana 3.',regular(
 ['Recoge dudas sobre ediciones y localizadores.','Comprueba tus pasajes y tu criterio común.'],
 ['Trabaja el argumento comentado de Teoría y modela el vínculo entre tesis, evidencia, explicación y respuesta a una objeción.','Examina el modelo comentado de Teoría: identifica tesis, análisis de ambos relatos, diferencia, objeción, respuesta y límite.'],
 ['Acompaña la escritura y plantea preguntas a cada pareja.','Escribe el núcleo de la ficha, conservando diferencias contextuales.'],
 ['Facilita revisión entre pares con criterios; interviene sobre inferencias débiles.','Formula una objeción al argumento de otro lector y revisa el tuyo.'],
 ['Aclara el cierre de la ficha y la próxima lectura de canon.','Registra qué cambiaste y qué revisión finalizarás en el trabajo autónomo.'])),
 meeting(3,'lunes','Valoración y consagración','Distinguir una defensa del valor de la explicación de su reconocimiento.','Inicio del trabajo grupal: primeras obras y razones para las dos selecciones.',regular(
 ['Recupera la lectura de Palacio de las sesiones anteriores.','Relee las pp. 34–35: señala una conclusión del narrador y comprueba qué la sostiene.'],
 ['Explica con Bloom cómo pasar del procedimiento y su efecto a un juicio de valor.','Explica cómo el tono de certeza contrasta con los apoyos de la pesquisa y por qué ese contraste merece atención.'],
 ['Distingue, con Bourdieu, la valoración del cuento de las intervenciones que le dan reconocimiento.','Consulta la página legal (página 6 del visor de PDF). Anota quién edita y cómo se distribuye; conserva la fuente.'],
 ['Guía el contraste de las listas simuladas A/B.','Compara sus razones de selección: propósito, disponibilidad e inclusión de escritoras. Las listas no permiten juzgar cuentos que no has leído.'],
 ['Presenta el trabajo de dos selecciones y anticipa la diferencia entre ofrecer un libro y acompañar su lectura.','Formen el equipo y propongan las primeras obras para las selecciones personal e institucional. Conserven las razones iniciales junto a las observaciones del cuento y las listas.'])),
 meeting(3,'miercoles','Acceso, transmisión y difusión','Relacionar selección, instituciones y oportunidades de lectura.','Notas de preparación revisadas y contraste de los registros C/D.',regular(
 ['Recupera la valoración y el dato editorial de la primera sesión.','Explica qué aprendiste al contrastar las afirmaciones del narrador con sus apoyos.'],
 ['Desarrolla Guillory y la diferencia entre disponibilidad y aprendizaje.','Identifica qué ayuda necesitaste para leer el pasaje: por ejemplo, distinguir narrador y autor o contrastar afirmaciones y apoyos.'],
 ['Orienta la consulta de ASALE y CLACSO/Ayacucho.','Compara una intervención de C y D: qué seleccionan y qué ofrecen al lector. Apoya una diferencia con una frase de cada presentación.'],
 ['Relaciona las condiciones de acceso con la experiencia de aprendizaje del grupo.','Recupera el trabajo con Palacio: explica qué aprendiste a observar y qué explicación, relectura o discusión te ayudó. C/D documentan intervenciones editoriales, no ese aprendizaje.'],
 ['Conecta estos resultados con tipos de canon y repertorio.','Con el equipo, definan institución, público y propósito para la segunda selección. Revisen las primeras obras y sus condiciones de lectura. Continúen el mismo trabajo.'])),
 meeting(4,'lunes','Tipos de canon y repertorio','Precisar quién selecciona, con qué función y qué oportunidades de lectura ofrece.','Borrador del producto grupal y comparación independiente; pregunta individual del ensayo por separado.',regular(
 ['Recupera una selección y su agente.','Explica por qué no basta identificar el soporte del documento.'],
 ['Distingue canon personal, escolar, crítico y editorial; explica repertorio con Even-Zohar.','Asocia una selección con su función y una convención concreta.'],
 ['Acompaña el análisis de las obras elegidas y la aplicación de conceptos.','Completen cuatro obras por selección, sus reseñas y justificaciones. Relacionen al menos tres conceptos con decisiones concretas del conjunto.'],
 ['Discute criterios, acceso y razones de las dos selecciones.','Organicen el producto en el formato elegido y preparen la comparación en un apartado independiente. Expliquen qué cambió al elegir para una institución.'],
 ['Aclara la presentación grupal y separa el hito del ensayo.','Conserven el borrador y sus fuentes. Guarden aparte, en Proyecto, su pregunta individual del ensayo.'])),
 meeting(4,'miercoles','Presentar y comparar las selecciones','Sostener decisiones de selección con conceptos, lecturas y fuentes.','Producto visual grupal de formato libre con cuatro obras por selección, tres conceptos aplicados y comparación independiente.',regular(
 ['Recoge dudas sobre los cuatro tipos y sus superposiciones.','Comprueba agente, función y evidencia de tu selección.'],
 ['Recupera el ejemplo parcial y aclara los criterios de revisión.','Revisen reseñas, justificaciones, tres conceptos aplicados y fuentes; comprueben que la comparación tenga su propio espacio.'],
 ['Acompaña las presentaciones y solicita apoyos en las obras.','Presenten su producto y expliquen los criterios de las dos selecciones con detalles de lectura y conceptos.'],
 ['Orienta las preguntas y la discusión de decisiones.','Expliquen en la comparación qué cambió al elegir para otros, las coincidencias o diferencias y una decisión discutida por el equipo. Respondan las preguntas.'],
 ['Conecta el canon con las relaciones de poder de la siguiente unidad.','Conserven el producto y sus fuentes. Es una sola presentación grupal. La pregunta individual del ensayo permanece aparte en Proyecto.'])),
 meeting(5,'lunes','Leer relaciones verbales y visuales','Examinar voz, destinatario y posición de los cuerpos en Guamán Poma.','Mapa inicial de voces, destinatarios y mediaciones.',regular(
 ['Muestra las dos versiones de «Takina/Poema» en la p. 85 del estudio (página 91 del visor de PDF). Por ejemplo, un grupo que quería poner dos lenguas en diálogo puede fijarse en cómo se disponen los versos en la página. Después, pasa a la lámina de Guamán Poma.','Recuerden para quién eligieron las obras de su selección institucional en la unidad 1 y con qué criterio. Si aplicaran ese criterio a «Takina/Poema», ¿lo incluirían o lo dejarían fuera? Expliquen su decisión en voz alta con un detalle de la página.'],
 ['Sitúa manuscrito, contexto colonial y la diferencia entre escena figurada y acontecimiento probado.','Distingue lo que muestra el archivo de una conclusión histórica que requiere otra fuente.'],
 ['Acompaña la lectura de la lámina 961 [975] y el recorte 962 [976].','En la lámina 961 [975], observa la postura de las figuras y lee el rótulo. Explica cómo se reparten la autoridad de preguntar y la de responder.'],
 ['Interroga explicaciones de centro/periferia y solicita evidencia.','Construye el mapa de voces y compara dos lecturas del mismo detalle.'],
 ['Retoma el detalle elegido por el estudiante.','Anota qué crees que afirma el dibujo sobre la autoridad y qué detalle sostiene tu lectura.'])),
 meeting(5,'miercoles','Poner a prueba una lectura de la colonialidad','Contrastar una interpretación con palabras e imágenes del archivo.','Mapa de voces revisado y una afirmación con su límite.',regular(
 ['Recupera las hipótesis visuales de la primera sesión.','Muestra un detalle que confirma o dificulta tu explicación.'],
 ['Precisa representación, heterogeneidad y condiciones de interlocución.','Distingue voz representada, autoría y destinatario.'],
 ['Explica cómo Rivera lee otras imágenes en las pp. 25–26.','Retoma su pregunta por lo que argumenta una imagen. Relee el inicio de 962 [976] para ver qué confirma o matiza tu interpretación de la audiencia.'],
 ['Discute interpretaciones rivales y diferencias de escala.','Revisa tu interpretación con un detalle de la página escrita y explica el alcance de tu conclusión.'],
 ['Anticipa el contraste con oralitura contemporánea.','Anota qué diferencia histórica no debe borrarse al comparar.'])),
 meeting(6,'lunes','Oralitura y versiones lingüísticas','Leer Chikangana en su disposición original y sus mediaciones.','Pasajes y criterios para comparar Guamán Poma–Chikangana.',regular(
 ['Recupera las mediaciones de la crónica.','Explica qué esperas que cambie en un poema contemporáneo.'],
 ['Sitúa oralitura y el estudio de Brígido-Corachán y Domínguez; presenta a Kowii como una intervención situada desde Ecuador.','Distingue práctica contemporánea y explicación automática por procedencia.'],
 ['Guía la lectura de pp. 84–87 y las versiones de Takina/Poema. Dentro del mismo tiempo de lectura, lee el apartado de Kowii sobre rimanakuy.','Examina voz, destinatario y disposición; usa la pregunta por escucha y diálogo como apoyo y declara el alcance de tu lectura del castellano.'],
 ['Confronta los procedimientos con la crónica colonial.','Elige un detalle de cada obra y explica cómo una diferencia de época, género o mediación afecta a tu comparación.'],
 ['Si la identidad del destinatario queda abierta, ayuda al grupo a precisar qué pistas ofrece el pasaje.','Elige un detalle de la crónica de Guamán Poma y otro de «Takina/Poema». Apóyate en cada detalle para explicar a quién se dirige la voz en esa obra.'])),
 meeting(6,'miercoles','Comparar sin homogeneizar las voces','Argumentar diferencias entre la crónica y el poema.','Ficha 3 · borrador de 250–350 palabras; entrega revisada en papel al inicio de la primera clase de la semana 7.',regular(
 ['Recupera límites lingüísticos y preguntas de la primera sesión.','Comprueba atribuciones y localizadores de ambos objetos.'],
 ['Explica cómo sostener una relación de poder sin reducir las obras a identidades.','Pon a prueba una afirmación general con un pasaje.'],
 ['Acompaña la escritura de la Ficha 3.','Desarrolla una comparación de voz y destinatario con una diferencia relevante.'],
 ['Facilita el intercambio de objeciones entre pares.','Escucha qué afirmación tuya cuestiona otro lector y responde con un detalle del texto o de la imagen.'],
 ['Aclara los materiales de la semana 7.','Guarda la revisión y conserva los datos de la mediación consultada.'])),
 meeting(7,'lunes','Autoría, testimonio y redes contemporáneas','Distinguir voces, autoría y mediación en poesía trans documental y crónica.','Comparación inicial y registros para la cartografía.',regular(
 ['Recupera Chikangana y sus condiciones de publicación.','Distingue un autor individual de una iniciativa colectiva.'],
 ['Sitúa Martínez/Fredes y Ruiz Agila/Esparza sin equiparar sus experiencias.','Identifica quién escribe, quién es representado y cómo se presenta la mediación.'],
 ['Guía las selecciones de Miriam Fredes y Ataúd en llamas; recupera el comentario sobre secuencia, voz testimonial y nota de correspondencia.','Localiza un procedimiento de construcción de voz en cada objeto y distingue observación, inferencia y mediación editorial.'],
 ['Discute edición, medios y alcance de las redes descritas.','Relaciona las formas con un circuito y conserva las diferencias históricas.'],
 ['Delimita fuentes, fechas y mediadores de la cartografía.','Selecciona dos registros verificables para trabajar la segunda sesión.'])),
 meeting(7,'miercoles','Taller de cartografía de circulación','Documentar vínculos y explicar sus asimetrías.','Cartografía inicial grupal; se revisará en la semana 13 y tendrá una sola calificación.',regular(
 ['Recoge fuentes y dificultades de acceso.','Distingue un vínculo histórico documentado de una comparación entre dos casos.'],
 ['Lee con el grupo cómo explica Chikangana su selección en El Espectador (estudio, p. 81).','Comenta qué vínculo propone entre los cantos de los pueblos representados en su selección.'],
 ['Acompaña el mapa de obras y mediadores.','Cita la página que acredita cada vínculo comprobado. Para una conexión por investigar, indica qué documento permitiría comprobarla. Los casos independientes pueden quedar separados.'],
 ['Contrasta mapas y pregunta por acceso, edición y traducción.','Explica una asimetría y qué información falta para afirmaciones de circulación global.'],
 ['Establece la continuidad hacia la sumativa.','Conserva la cartografía y una pregunta de representación para la semana 8.'])),
 meeting(8,'lunes','Límites y futuros posibles de la categoría','Revisar apropiación, homogeneización y visibilidad con evidencia.','Esquema de la comparación individual; relecturas, sin corpus nuevo.',regular(
 ['Recupera problemas observados en las cartografías.','Identifica un límite de tu explicación de circulación.'],
 ['Discute futuros posibles vinculados con condiciones concretas.','A partir de un detalle analizado, explica qué debería cuidar quien edite o difunda la obra y por qué.'],
 ['Acompaña la elección de dos obras entre las cuatro trabajadas.','Localiza un detalle en cada obra y explica qué problema de representación permiten comparar.'],
 ['Aclara criterios de la sumativa y plantea objeciones a los esquemas.','Organiza tesis, evidencias, diferencia y condición futura sin redactar una respuesta prefabricada.'],
 ['Confirma formato, fuentes permitidas y carácter individual.','Prepara textos y notas con localizadores para la segunda sesión.'])),
 meeting(8,'miercoles','Análisis comparativo individual en aula','Argumentar una relación sustentada y reconocer sus límites.','Sumativa individual · 600–800 palabras, realizada y cerrada en clase.',[
 stage(10,'Consigna y organización','Explicita criterios y resuelve dudas de procedimiento.','Organiza los dos objetos elegidos, notas y fuentes del curso.'),
 stage(90,'Escritura individual','Acompaña el procedimiento sin construir el argumento del estudiante.','Redacta 600–800 palabras. Sostén la comparación con pasajes y explica qué hallazgo de tu lectura justifica la propuesta de circulación.'),
 stage(15,'Revisión individual','Recuerda criterios y tiempo disponible.','Comprueba localizadores, diferencias y alcance de las conclusiones.'),
 stage(5,'Entrega y cierre','Recoge el producto e identifica la continuidad del curso.','Entrega el análisis y conserva tus materiales para las relecturas posteriores.')]),
 meeting(9,'lunes','Presupuestos y comprensión','Relacionar partes y conjunto desde supuestos que pueden revisarse.','Hipótesis inicial y pasajes de Carrington–Bierce.',regular(
 ['Recupera una interpretación que hayas puesto a prueba durante el curso.','Identifica qué evidencia te llevó a cambiarla, precisarla o mantenerla.'],
 ['Sitúa Gadamer, historicidad y círculo hermenéutico.','Distingue un presupuesto propio de una propiedad demostrada del texto.'],
 ['Orienta la lectura de Carrington y Bierce con el dossier.','En Carrington localiza cómo se acepta lo extraordinario y se orienta el juicio; en Bierce relee tiempo e información a partir del cierre.'],
 ['Discute cómo cambia la relación entre parte y conjunto.','Contrasta los procedimientos e inicia una explicación con dos pasajes.'],
 ['Delimita la revisión de hipótesis.','Elige uno de tus dos pasajes y marca el detalle que volverás a examinar.'])),
 meeting(9,'miercoles','Revisar una interpretación con evidencia','Responder una objeción y justificar qué cambia, se precisa o se mantiene en la comprensión.','Interpretación comparada y revisión argumentada del taller.',regular(
 ['Recupera hipótesis iniciales y dificultades del relato.','Muestra un pasaje que hayas usado para cambiar, precisar o sostener tu interpretación.'],
 ['Precisa justificación, coherencia y resistencia del texto.','Distingue una revisión sustentada de una preferencia por otro desenlace.'],
 ['Acompaña el cotejo de presupuestos y evidencias.','Formula una objeción que explique el mismo indicio de otra manera.'],
 ['Facilita intercambio y revisión escrita.','Responde la objeción y registra tu hipótesis final: qué cambias, precisas o mantienes y por qué.'],
 ['Conecta comprensión y recepción sin confundir sus objetos.','Guarda el desarrollo para recuperarlo al contrastar métodos.'])),
 meeting(10,'lunes','Recepción teatral: Ibsen y el horizonte de expectativas','Distinguir respuesta personal, espectador implícito y recepción histórica con Casa de muñecas.','Detalles de los dos finales y una reacción documentada para la Ficha 4.',regular(
 ['Recupera expectativas de Carrington–Bierce.','Distingue tu reacción personal de una señal del texto.'],
 ['Sitúa Jauss, Iser y Eco con preguntas y evidencias distintas.','Identifica qué fuente exige cada afirmación sobre un público o un lector.'],
 ['Guía la lectura de los dos finales (I1–I2), la carta (I3) y las reacciones de Múnich y Berlín (I4–I5). Ayuda a ver qué final vio cada público.','Anota un detalle de cada final y una reacción: qué ve o escucha el espectador, quién cuenta la reacción y dónde ocurrió.'],
 ['Acompaña el caso Tess, pp. 120–122 del manual, leído en aula.','Distingue relato mediado y documento directo; contrasta su alcance con Ibsen.'],
 ['Delimita la Ficha 4 (Nivel 1 · Sin IA).','Elige los dos detalles y la reacción que usarás, con sus localizadores.'])),
 meeting(10,'miercoles','Argumentar una recepción situada','Explicar qué cambia al modificar el final de Nora y por qué la obra dividió al público de 1880.','Ficha 4 · borrador de 250–350 palabras. Entrega revisada en papel al inicio de la primera clase de la semana 11.',regular(
 ['Recupera los dos finales y las reacciones (o la alternativa Avellaneda/Cervantes).','Comprueba qué final vio el público de la reacción que elegiste.'],
 ['Muestra con un ejemplo cómo pasar de un detalle de la escena a lo que el espectador debe imaginar.','Explica con tus palabras qué cambia para el espectador entre oír la puerta y ver a Nora ante la habitación de los niños.'],
 ['Acompaña la escritura en papel de la Ficha 4 (Sin IA).','Responde la pregunta con un detalle de cada final y una reacción documentada, con sus localizadores.'],
 ['Discute objeciones sobre representatividad (Eco).','Escribe una afirmación que estas fuentes no permiten hacer.'],
 ['Anticipa el taller de traducción local de la semana 11 y presenta la consigna de la microclase.','Guarda el borrador para entregarlo en limpio al inicio de la primera clase de la semana 11.'])),
 meeting(11,'lunes','Versiones, testimonio y decisiones de traducción','Cotejar lugares precisos de Baudelaire, Díez-Canedo y Casal en el material local.','Tres diferencias observables y una duda sobre el francés.',regular(
 ['Recupera la entrega de la Ficha 4 y presenta el material local de El puerto.','Describe la escena y el observador que imaginas en tu primera lectura.'],
 ['Sitúa mediación, invisibilidad del traductor y alcance del control del francés.','Distingue lo observable en español de lo que necesita cotejo guiado del francés.'],
 ['Guía el cotejo de los cuatro lugares en el material local.','Elige tres diferencias y examina su relación con la frase completa.'],
 ['Discute efectos en escena, ritmo u observador.','Anota una duda concreta sobre el francés para comprobar en clase.'],
 ['Delimita el comentario de 350–450 palabras (Sin IA).','Conserva tus tres diferencias y localizadores para la sesión 2.'])),
 meeting(11,'miercoles','Comentario de traducción y revisión','Transformar el cotejo en un comentario claro de decisiones y efectos.','Borrador del comentario de 350–450 palabras. Entrega revisada en papel al inicio de la primera clase de la semana 12.',regular(
 ['Recupera tus tres diferencias y tu duda sobre el francés.','Verifica cada palabra exacta en Casal y Díez-Canedo.'],
 ['Discute variante, decisión y error sin atribuir intenciones no documentadas.','Revisa qué parte de la oración sostiene realmente el efecto que propones.'],
 ['Acompaña la redacción en papel con apoyo del manual, pp. 133–136.','Desarrolla las tres diferencias con localizadores, efectos y tu duda fundamentada.'],
 ['Guía revisión por pares sobre claridad y precisión.','Comprueba qué cambió respecto de tu primera impresión del poema.'],
 ['Anticipa Virginia Woolf y la auditoría crítica de IA de la semana 12, y confirma los turnos de microclase.','Guarda el borrador para entregarlo en limpio al inicio de la primera clase de la semana 12.'])),
 meeting(12,'lunes','Métodos contemporáneos, ensayo y auditoría de IA','Contrastar dos métodos sobre «Judith Shakespeare» (Woolf) y auditar una explicación de IA.','Un párrafo por enfoque, tres problemas comentados de la explicación automática (Nivel 3) y una decisión para el ensayo.',regular(
 ['Recoge el comentario de traducción e introduce Una habitación propia (1929).','Comenta cómo cruza Woolf ensayo argumentativo y ficción especulativa (porosidad de géneros).'],
 ['Sitúa el contraste entre enfoque formal/retórico y lectura hermenéutico-materialista.','Identifica objeto, procedimiento, evidencia y límite de cada enfoque.'],
 ['Guía la lectura de J1–J6 en el material local.','Aplica ambos enfoques a «Judith Shakespeare» citando localizadores exactos.'],
 ['Coordina la única auditoría crítica de IA del curso (Nivel 3).','Encuentra al menos tres problemas en la explicación automática y justifica cada uno con J1–J6.'],
 ['Conecta el ejercicio con el esquema del ensayo y la 1.ª jornada de microclases.','Registra tu tesis provisional y tres evidencias en el hito Esquema del ensayo.'])),
 meeting(12,'miercoles','Microclases: comparar para enseñar','Hacer que el público compare evidencias y discuta sus interpretaciones.','1.ª jornada de microclases según turnos y guion revisado.',[
 stage(8,'Abrir la jornada','Recuerda criterios (25/35/25/15) y distribución de turnos.','Identifica qué evidencia observarás al participar como público.'),
 stage(80,'Microclases y discusión','Observa, registra criterios y facilita transiciones.','Los grupos asignados conducen 12 minutos de actividad comparativa y 8 de discusión; el público argumenta con pasajes.'),
 stage(24,'Revisar método y mediación','Relaciona la consigna didáctica con la evidencia producida en aula.','Registra una respuesta observada y un ajuste al guion o al esquema del ensayo.'),
 stage(8,'Cerrar la continuidad','Recuerda que cada grupo presenta una sola vez (S12 o S15) y anticipa Goethe y Borges.','Guarda las mejoras para el ensayo y la semana 13.')]),
 meeting(13,'lunes','Weltliteratur, tradición y escalas de lectura','Articular Goethe (1827), Borges (1951) y Ortiz Wallner para definir escalas literarias.','Criterios de escala y fuentes verificables para la cartografía grupal.',regular(
 ['Introduce la tensión entre lo local, nacional, continental y mundial.','Distingue lugar de escritura, lugar de edición y lectores documentados.'],
 ['Contrasta Goethe/Eckermann (1827) con Borges («El escritor argentino y la tradición», 1951).','Examina apertura, jerarquías clásicas e irreverencia desde América Latina.'],
 ['Guía Ortiz Wallner, pp. 132–135, como circuito Sur–Sur (América Latina–India).','Registra mediadores, fechas y cambios de función del testimonio.'],
 ['Devuelve a cada grupo su mapa de la semana 7 o ayuda a empezarlo. Muestra con un ejemplo cómo cambia la escala al cambiar el criterio.','Elijan dos obras del mapa y dos criterios de escala. Comprueben cada dato en una fuente (Nivel 2).'],
 ['Delimita el cierre de la cartografía en la sesión 2.','Conserven los vínculos documentados y las conexiones «por investigar».'])),
 meeting(13,'miercoles','Cartografía de circulación y escalas','Cerrar un mapa verificable con escalas, asimetrías y límites.','Cartografía grupal única con mapa, comentario y fuentes.',regular(
 ['Recupera criterios de escala y fuentes de la sesión 1.','Comprueba que ningún dato sin fuente figure como vínculo probado.'],
 ['Discute asimetrías de edición, traducción y acceso.','Formula con precisión qué mediador interviene y qué alcance tienen sus pruebas.'],
 ['Acompaña el armado y cierre del mapa grupal en papel o esquema visual.','Rotulen cada flecha documentada con su fuente y separen las hipótesis pendientes.'],
 ['Facilita contraste rápido entre equipos.','Redacten el comentario final explicando dos criterios de escala y una asimetría.'],
 ['Recoge la cartografía única y anticipa Cervantes, Montalvo y Borges.','Entreguen una sola cartografía por grupo y continúen la lectura de «Pierre Menard».'])),
 meeting(14,'lunes','Intertextualidad, imitación y porosidad','Distinguir cita, comentario, imitación estilística y reescritura con Genette.','Pasajes de Cervantes, Montalvo y Borges para la Ficha 5.',regular(
 ['Recupera las primeras impresiones de «Pierre Menard, autor del Quijote».','Observa cómo el cuento adopta el formato de nota crítica (porosidad cuento–ensayo).'],
 ['Explica las cinco relaciones transtextuales de Genette (cap. I).','Distingue intertextualidad, metatextualidad e hipertextualidad con ejemplos concretos.'],
 ['Guía el contraste Cervantes (A1–B2), Montalvo (M1–M2) y Borges.','Contrasta la imitación estilística de Montalvo con el cambio de atribución en Borges.'],
 ['Presenta las dos modalidades de la Ficha 5 (análisis o recreación con explicación).','Elige tu modalidad y selecciona pasajes y localizadores.'],
 ['Delimita la redacción de la sesión 2 (Nivel 1 · Sin IA).','Guarda tus citas y una objeción posible para la Ficha 5.'])),
 meeting(14,'miercoles','Argumentar o recrear el diálogo entre textos','Redactar la Ficha 5 (análisis, o recreación con explicación).','Ficha 5 · borrador de 250–350 palabras; entrega revisada en papel al inicio de la primera clase de la semana 15.',regular(
 ['Recupera localizadores y categorías de Genette.','Comprueba a qué voz pertenece cada afirmación en Cervantes, Montalvo y Borges.'],
 ['Modela cómo justificar una operación transtextual sin afirmar influencia inversa.','Revisa qué cambia al trasladar palabras o convenciones a otra época o género.'],
 ['Acompaña la redacción en papel de la Ficha 5 (Sin IA).','Redacta la modalidad que elegiste: A, análisis comparado; o B, recreación de unas 120 palabras y explicación de unas 150.'],
 ['Facilita revisión entre pares sobre precisión conceptual y límites.','Verifica que las referencias y el límite de la relación queden claros.'],
 ['Anticipa Antígona (Sófocles y Watanabe) para la semana 15.','Guarda el borrador para entregarlo en limpio al inicio de la próxima clase.'])),
 meeting(15,'lunes','Tematología, teatro y relaciones entre medios','Comparar el derecho al duelo en Sófocles–Watanabe y extender el contraste a crónica y cine.','Matriz tematológica Sófocles–Watanabe, contraste entre medios y ajuste al ensayo.',[
 stage(10,'Abrir el motivo del duelo','Sitúa el hilo temático: el cuerpo insepulto y el derecho al duelo en teatro, crónica y cine.','Distingue el tema amplio, el motivo concreto y lo que cambia en cada obra.'),
 stage(20,'Sófocles y Watanabe','Contrasta el enfrentamiento Antígona–Creonte (vv. 446–460) con la versión poético-teatral de José Watanabe (2000).','Observa el giro hacia la voz de Ismene y la porosidad entre poesía y teatro.'),
 stage(35,'Matriz tematológica','Acompaña la matriz de 4 puntos en el cuaderno.','Registra motivo, voz/género, variación histórica y límite sin equiparar Tebas y el Perú actual.'),
 stage(35,'Extensión entre medios','Proyecta Historia de un oso (10 min 30 s) y guía el contraste con Ataúd en llamas (pp. 41–43) bajo Rajewsky.','Compara palabra, imagen, música, silencios y teatrillo mecánico sin afirmar adaptación.'),
 stage(20,'Taller del borrador y cierre','Orienta una mejora puntual en el ensayo digital.','Identifica un ajuste para tu borrador y prepara la 2.ª jornada de microclases.')]),
 meeting(15,'miercoles','Microclases y revisión del ensayo','Revisar la mediación didáctica y fortalecer el argumento propio.','Segunda jornada según turnos y borrador revisado; cada microclase se presenta una sola vez.',[
 stage(10,'Abrir con criterios','Recupera los criterios de microclase y las dificultades del borrador.','Identifica qué observarás en la comparación realizada por el público.'),
 stage(80,'Microclases y discusión','Acompaña los turnos pendientes y registra evidencia de aprendizaje.','Los grupos asignados realizan 12 minutos de actividad y 8 de discusión; el público compara, objeta y revisa. Se reserva margen para transiciones.'),
 stage(20,'Revisión focalizada del ensayo','Orienta la relación entre tesis, pasajes y consigna didáctica.','Revisa un nudo argumental y anota el cambio que completarás en el trabajo autónomo.'),
 stage(10,'Preparar la defensa y cerrar','Aclara los criterios de ensayo, consigna y defensa de la semana 16.','Identifica dos evidencias decisivas y un límite; prepara la versión que defenderás.')]),
 meeting(16,'lunes','Defensas y revisión del recorrido','Defender una tesis comparativa y responder una pregunta con evidencia.','Defensas según turnos y revisión de ensayo, consigna y autoevaluación.',[
 stage(4,'Organizar el encuentro','Recuerda criterios y turnos; precisa el trabajo del público.','Prepara tesis, dos evidencias y un límite para intervenir.'),
  stage(108,'Defensas y trabajo de revisión','Escucha las defensas y plantea una pregunta; organiza transiciones.','Cada estudiante dispone de 4 minutos de exposición y 1 minuto adicional para responder una pregunta del docente, con margen de transición. Quienes escuchan identifican argumento y evidencia y revisan su propio trabajo.'),
 stage(8,'Síntesis y continuidad','Recupera un problema común de método y explica el cierre de la segunda sesión.','Registra una revisión o un límite y conserva el guion de tu defensa.')]),
 meeting(16,'miercoles','Defensas y cierre del seminario','Integrar canon, interpretación, mediación y escalas en una reflexión sustentada.','Defensas pendientes, ensayo final de 1500–1800 palabras, consigna y respaldo del cuaderno.',[
 stage(4,'Organizar el cierre','Recuerda criterios y turnos pendientes.','Prepara fuentes y evidencias para la intervención o la revisión.'),
 stage(108,'Defensas y cierre de los escritos','Escucha las intervenciones y orienta las preguntas; conserva evidencia individual.','Los turnos pendientes defienden su tesis; el público revisa coherencia, atribuciones y consigna didáctica. No se incorpora corpus nuevo.'),
 stage(8,'Cerrar y conservar el trabajo','Sintetiza aprendizajes y explica la entrega por el canal institucional.','Cierra el ensayo y la reflexión, prepara la entrega PDF y descarga el respaldo JSON. La web no envía el trabajo al docente.')])
];
export const encounterById=Object.fromEntries(encounters.map(e=>[e.id,e]));
export const dayLabel=day=>day==='lunes'?'Sesión 1':'Sesión 2';
const a=(before,between,after)=>[
 {moment:'Antes de la primera sesión',minutes:before[0],task:before[1]},
 {moment:'Entre ambas sesiones',minutes:between[0],task:between[1]},
 {moment:'Después de la segunda sesión',minutes:after[0],task:after[1]}
];
export const autonomousPlan={
 1:a([0,'La introducción y el diagnóstico comienzan en clase; no exigen una lectura previa.'],[70,'Lee Palacio completo y Guillén, pp. 13–15; selecciona dos indicios.'],[50,'Consolida tu pregunta y tus localizadores a partir del contraste realizado.']),
 2:a([75,'Lee Machado completo y Guillén, pp. 93–95 hasta cerrar el modelo C; recupera Palacio.'],[20,'Relee los pasajes elegidos y prepara una objeción.'],[25,'Revisa la Ficha 1 para entregarla en papel al inicio de la primera clase de la semana 3.']),
 3:a([70,'Trae la ficha 1 en papel al inicio de la clase. Lee los fundamentos sobre Bloom y Bourdieu y las listas A/B del dossier.'],[20,'Lee la explicación de Guillory y consulta los registros C/D del dossier.'],[30,'Conserven las primeras obras y razones del equipo. Recuperen lecturas conocidas y detalles para justificar las elecciones; definan institución, público y propósito. No se exigen ocho libros nuevos completos en estas dos semanas.']),
 4:a([40,'Lee tipos de canon y repertorio; recupera tus notas y revisa los pasajes de las obras elegidas.'],[35,'Revisen la consigna y el ejemplo parcial de la sesión 4·2. Preparen reseñas, justificaciones y tres conceptos aplicados; organicen la comparación en un espacio propio.'],[45,'Conserven el producto presentado y sus fuentes. Recupera individualmente las decisiones útiles para tu ensayo, que es otro trabajo.']),
 5:a([75,'Examina los dos testimonios de Guamán Poma y lee Rivera, pp. 19–26.'],[20,'Relee el inicio de 962 [976]. Localiza un detalle que te ayude a revisar tu lectura del dibujo de la audiencia.'],[25,'Consolida el mapa de voces y su límite.']),
 6:a([60,'Lee el estudio, pp. 84–87, que ya incluye Takina/Poema y ambas versiones.'],[30,'Relee el contraste con Guamán Poma y prepara tus localizadores.'],[30,'Revisa la ficha 3 para entregarla en papel al inicio de la primera clase de la semana 7.']),
 7:a([60,'Trae la ficha 3 en papel al inicio de la clase. Lee la presentación y bloques delimitados de Martínez y la pieza de Esparza, pp. 41–43.'],[30,'Recuperen los registros de Miriam y Esparza. Vuelvan a la introducción de Martínez para el primero y a la nota de correspondencia del libro de Ruiz Agila para el segundo. Anoten qué vínculo acredita cada fuente.'],[30,'Conserva la cartografía inicial y explica sus límites.']),
 8:a([45,'Elige dos objetos ya trabajados y recupera sus pasajes; no hay lectura nueva.'],[30,'Ordena las notas y localizadores para la sumativa en aula.'],[45,'Revisa el procedimiento utilizado y organiza tus materiales para las siguientes relecturas.']),
 9:a([80,'Durante la primera lectura de Carrington y Bierce registra tus expectativas antes del desenlace y los indicios que las ponen a prueba. Después lee el dossier de hermenéutica.'],[15,'Relee uno de tus pasajes. Anota otra manera de interpretarlo y señala qué detalle del cuento apoya esa lectura.'],[25,'Consolida la hipótesis revisada y justifica qué cambias, precisas o mantienes.']),
 10:a([55,'Lee el dossier de recepción y la selección de Ibsen: los dos finales, la carta y las reacciones de Múnich y Berlín (I1–I5).'],[25,'Elige un detalle de cada final y la reacción que usarás en la Ficha 4. Comprueba sus localizadores.'],[40,'Revisa la Ficha 4 (250–350 palabras, a mano y sin IA) para entregarla en papel al inicio de la primera clase de la semana 11.']),
 11:a([40,'Trae la ficha 4 en papel al inicio de la clase. Lee en el material local las versiones de El puerto y el manual, pp. 133–136 (antes de «Transducción»).'],[40,'Desarrolla tres diferencias con sus efectos en el poema y una duda sobre el francés.'],[40,'Revisa el comentario de traducción (350–450 palabras, Sin IA) para entregarlo en papel al inicio de la primera clase de la semana 12.']),
 12:a([45,'Trae el comentario de traducción en papel al inicio de la clase. Lee «Judith Shakespeare» (Virginia Woolf, J1–J6) en el material local.'],[40,'Prepara o revisa la microclase según tu turno.'],[35,'Consolida el esquema de tu ensayo final en el espacio digital.']),
 13:a([45,'Lee la selección de Goethe (1827) y el recorte de Borges («El escritor argentino y la tradición»).'],[20,'Reúne las fuentes verificables de tu cartografía grupal; Ortiz Wallner se trabaja en aula.'],[55,'Empieza a leer «Pierre Menard, autor del Quijote» y anota quién habla y qué opina de Menard (30 min). Escribe el primer párrafo de tu ensayo en el borrador digital: tu tesis y un pasaje que la apoye (25 min).']),
 14:a([60,'Termina «Pierre Menard», lee los recortes locales de Cervantes y Montalvo y el cap. I de Genette (pp. 9–17).'],[25,'Confirma tu modalidad (análisis o recreación) y ordena tus localizadores. Añade al borrador del ensayo un segundo párrafo, breve, con un pasaje de tu otro objeto.'],[35,'Revisa la Ficha 5 (250–350 palabras, a mano y sin IA) para entregarla en papel al inicio de la primera clase de la semana 15.']),
 15:a([45,'Trae la ficha 5 en papel al inicio de la clase. Lee Sófocles (Antígona, vv. 446–460) y la selección docente de José Watanabe; retoma Ataúd en llamas (pp. 41–43).'],[40,'Avanza el borrador del ensayo y prepara la microclase solo si corresponde a tu turno.'],[35,'Revisa tesis, evidencia y objeción en tu borrador digital antes de la defensa.']),
 16:a([70,'Revisa ensayo, referencias y consigna; organiza la defensa con pasajes ya trabajados.'],[35,'Completa atribuciones, autoevaluación y revisiones para el cierre.'],[15,'Conserva la entrega y el respaldo del cuaderno; no hay corpus nuevo.'])
};
// Reservation only: assigning actual turns waits for the lecturer's cohort information.
export const presentationCapacity={microclass:{reservedMinutes:160,duration:23,teaching:12,discussion:8,transition:3},defense:{reservedMinutes:216,duration:6,presentation:4,question:1,transition:1}};
