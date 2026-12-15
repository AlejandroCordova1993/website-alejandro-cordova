import {paperActivityAdvance,paperActivityGuide} from './paper-activities.js?v=lc-69cd586a0ccf';
// Cada entrada reúne un trabajo completo. Las sesiones orientan sus avances,
// sin crear productos, campos ni claves de almacenamiento adicionales.
export const activities=[
 {key:'1-canon',module:1,title:"Dos selecciones de lectura: personal e institucional",kind:'task',
  prompt:paperActivityGuide('1-canon').prompt,
  product:paperActivityGuide('1-canon').product,
  steps:paperActivityGuide('1-canon').steps,
  preparationGuide:'En la semana 3, formen el equipo e inicien las selecciones. En la semana 4, revisen las razones, organicen el producto y preséntenlo.',
  reviewCriteria:["Cada selección contiene cuatro obras, con autor, título, reseña breve y justificación apoyada en un detalle de lectura y su fuente.","Identificamos a quien propone cada elección personal y definimos institución, público y propósito para la selección institucional.","Aplicamos al menos tres conceptos teóricos diferentes en el conjunto: explicamos cómo ayudan a justificar o revisar decisiones y citamos las fuentes.","La comparación tiene un espacio independiente y explica cambios de criterio, coincidencias o diferencias y una decisión discutida por el equipo.","El formato permite comprender las selecciones y sus razones. Identificamos integrantes y fuentes; se valora la claridad, no el dominio de una herramienta de diseño."],
  encounters:[[3,1],[3,2],[4,1],[4,2]],label:'Notas digitales · Canon y repertorio',hint:'Reúne observaciones, ideas del equipo y sus fuentes.'},
 {key:'2-oralitura',module:2,title:'Comparar voces: Guamán Poma y Chikangana',kind:'comparison',
  prompt:'Elige un detalle de Guamán Poma y otro de Chikangana. Explica cómo sostienen, matizan o cuestionan la lectura vista en clase sobre la voz o el destinatario. Señala una diferencia de época, género o mediación. Responde una objeción que cuestione una afirmación concreta de tu argumento. Delimita las relaciones de poder o de lengua que tus pasajes permiten sostener. Rivera y Kowii apoyan la discusión, sin convertirse en nuevos objetos obligatorios de la ficha.',
  product:'Ficha 3 individual de 250–350 palabras. Elabora el borrador en la sesión 6·2; revisa y entrega una sola versión final en papel antes de la siguiente semana.',
  steps:['Interpreta la postura y el rótulo de la audiencia. Retoma la pregunta que hace Rivera al leer otras imágenes y revisa tu lectura con el inicio de 962 [976].','Incorpora Chikangana, formula un criterio común y explica una diferencia histórica o de mediación.','Redacta la comparación con evidencia de ambos objetos, objeción y respuesta; revisa los límites antes de entregar el trabajo.'],
  encounters:[[5,1],[5,2],[6,1],[6,2]],label:'Mi ficha 3 · Guamán Poma / Chikangana',hint:'Relaciona los dos objetos mediante pasajes localizados; explica una diferencia y responde una objeción dentro del argumento.'},
 {key:'2-cartografia',module:2,title:'Cartografía de circulación y escalas',kind:'task',
  prompt:'Tracen en grupo el recorrido de dos obras con flechas rotuladas y fuentes verificables (página o enlace). Distingan vínculos documentados de hipótesis «por investigar». Si ya hicieron la primera versión en S7, revísenla en S13 con dos criterios de escala; si no hubo taller en S7, construyan el mapa completo en S13.',
  product:'Cartografía grupal única (mapa en papel/esquema visual + breve comentario de escalas y fuentes). Se entrega y califica una sola vez en la semana 13.',
  steps:['Elijan dos obras y registren quién interviene en su recorrido (edición, traducción, prensa, taller o antología) con fuente comprobable.','Dibujen las flechas separando vínculos documentados de conexiones «por investigar» (indicando qué documento las probaría).','En la semana 13 apliquen dos criterios de escala (local, nacional, continental o mundial) y redacten un comentario breve sobre asimetrías y límites.'],
  reviewCriteria:['Cada flecha documentada cita fuente y localizador reales (incluso si se usó IA exploratoria para buscar ediciones).','Se distinguen con claridad los vínculos probados de las hipótesis por investigar.','El comentario explica al menos dos criterios de escala y señala una asimetría o límite de las fuentes.'],
  encounters:[[7,1],[7,2],[13,1],[13,2]],label:'Comentario de mi cartografía',hint:'Explicar dos criterios de escala, una asimetría documentada y qué vínculo queda pendiente de archivo.'},
 {key:'2-sumativa',module:2,title:'Analizar representación y proponer una condición de circulación',kind:'task',
  prompt:'Elige dos obras entre la lámina de Guamán Poma, «Takina/Poema» de Chikangana, «Miriam Fredes» de Martínez y la pieza de Nicolás Esparza en Ataúd en llamas de Ruiz Agila. Discute un problema de representación que permita compararlas. Sostén tu respuesta con pasajes localizados de ambos y una diferencia histórica o de mediación. A partir de un hallazgo de tu lectura, explica qué dificultad de circulación atenderías, quién podría hacerlo, mediante qué acción y con qué límite. Si la dificultad está documentada, cita la fuente; si no, preséntala como hipótesis e indica qué documento permitiría comprobarla, sin tener que conseguirlo para esta entrega. Distingue evidencia, interpretación y propuesta. Prepara el esquema antes de redactar en aula.',
  product:'Análisis comparativo individual en aula de 600–800 palabras. El esquema y la revisión preparan una sola entrega, independiente del ensayo final.',
  steps:['Elige dos objetos y reúne la pregunta, evidencias localizadas y diferencia pertinente.','Esboza la respuesta y la propuesta de circulación. Distingue una dificultad documentada de una hipótesis; si faltan pruebas, identifica el documento necesario sin tener que conseguirlo.','Redacta en aula, revisa fuentes y alcance, y prepara la entrega del análisis.'],
  encounters:[[8,1],[8,2]],label:'Mi análisis comparativo',hint:'Relaciona ambos objetos en un texto continuo. Explica representación, diferencia y condición futura; distingue lo documentado de tu propuesta.'},
 {key:'3-hermeneutica',module:3,title:'Revisar una interpretación: Carrington y Bierce',kind:'comparison',
  prompt:'Registra tu expectativa inicial al leer Carrington y Bierce, señala qué pasaje concreto la confirma o la pone en crisis, y compara cómo cada relato construye verosimilitud, tiempo y juicio. Incluye una lectura rival y explica qué cambias, precisas o mantienes.',
  product:'Práctica breve en cuaderno (sin entrega externa ni nota aparte; prepara la semana 10).',
  steps:['Anota tu primera lectura antes de releer y elige un pasaje localizado de cada cuento.','Contrasta qué procedimiento usa Carrington (verosimilitud y juicio) frente a Bierce (tiempo e información).','Responde a una lectura rival apoyada en un detalle y justifica qué cambia o se mantiene.'],
  reviewCriteria:['Identifica un presupuesto propio inicial antes de revisar.','Compara procedimientos con pasajes localizados de ambos cuentos.','Distingue la reacción personal de una generalización sobre todos los lectores.'],
  encounters:[[9,1],[9,2]],label:'Mi interpretación revisada',hint:'Relaciona expectativa inicial, pasajes, procedimientos, lectura rival y revisión.'},
 {key:'3-recepcion',module:3,title:'Contrastar recepción teatral: Ibsen (1879–1880)',kind:'task',
  prompt:'Contrasta el final original de Casa de muñecas (1879, I1), el final alternativo alemán (1880, I2) y la carta de Ibsen a Nationaltidende (I3). Explica el choque con el horizonte de expectativas (Jauss), la diferencia para el espectador implícito (Iser), tu respuesta personal y los límites de las fuentes (Eco). (Alternativa en Biblioteca: Avellaneda/Cervantes.)',
  product:'Ficha 4 individual de 250–350 palabras en papel. Borrador en 10·2; entrega al inicio de la primera clase de la semana 11.',
  steps:['Registra fechas, contexto y localizadores (I1, I2, I3) de los dos finales y la carta de Ibsen.','Explica qué expectativa moral/teatral motivó el final de 1880 (Jauss) y qué operación distinta pide cada cierre al espectador (Iser).','Redacta la ficha separando documento histórico, estructura escénica y opinión personal, y declara qué no prueban estas fuentes (Eco).'],
  reviewCriteria:['Localiza y contrasta I1, I2 e I3 (o los prólogos alternativos con fechas y autorías).','Distingue con claridad horizonte histórico (Jauss), espectador/lector implícito (Iser) y respuesta personal.','Declara el límite de generalización de las fuentes y cumple 250–350 palabras.'],
  encounters:[[10,1],[10,2]],label:'Mi ficha 4 · Ibsen y recepción',hint:'Contrasta I1, I2 e I3 distinguiendo horizonte histórico, operación escénica y respuesta personal.'},
 {key:'3-traduccion',module:3,title:'Un puerto, dos traducciones',kind:'translation',
  prompt:'Lee en el material local el original francés de Baudelaire (1869) y las traducciones de Díez-Canedo y Casal. Elige tres de los cuatro lugares del cotejo, explica qué efecto abre cada decisión en escena, ritmo o posición del observador, y añade una duda concreta sobre el francés.',
  product:'Comentario individual de traducción de 350–450 palabras en papel. Borrador en 11·2; entrega al inicio de la primera clase de la semana 12.',
  steps:['Anota tu primera impresión del poema y revisa los cuatro lugares de la tabla en el material local.','Elige tres diferencias, copia las palabras exactas de cada versión y explica su efecto dentro de la frase completa.','Redacta 350–450 palabras con las tres diferencias, una duda fundamentada sobre el francés y el límite sobre intenciones del traductor.'],
  reviewCriteria:['Desarrolla tres diferencias concretas con palabras exactas de Casal y Díez-Canedo.','Relaciona cada palabra con su oración completa antes de proponer un efecto.','Incluye una duda pertinente sobre el francés y cumple 350–450 palabras.'],
  encounters:[[11,1],[11,2]],label:'Mi comentario de traducción',hint:'Desarrolla tres diferencias con sus efectos en el poema y una duda para contrastar el francés.'},
 {key:'3-metodos',module:3,title:'Métodos, ensayo y auditoría crítica de IA · Woolf',kind:'task',
  prompt:'Lee «Judith Shakespeare» (Virginia Woolf, Una habitación propia, J1–J5). Aplica dos enfoques distintos (formal/retórico y hermenéutico-materialista), explica la porosidad entre ensayo y ficción especulativa, y audita la explicación generada por IA del material señalando sus errores con localizadores.',
  product:'Práctica en cuaderno (matriz breve de dos métodos + auditoría de IA de 3 puntos; sin entrega externa). Sirve para el esquema del ensayo.',
  steps:['Aplica un enfoque formal/retórico (voz, paralelismo y cruce ensayo–ficción) y uno hermenéutico-materialista (escuela, matrimonio, teatro) sobre J1–J5.','Audita el texto simulado de IA en el material de Woolf: localiza los tres errores (estatuto ficcional, generalización abusiva y cita inexacta) y corrígelos con J1–J5.','Traslada una decisión de método al esquema de tu ensayo final.'],
  reviewCriteria:['Cada enfoque formula una pregunta distinta y cita al menos un localizador J1–J5.','La auditoría identifica y corrige los errores del texto de IA con evidencia textual directa.','Reconoce la porosidad entre ensayo argumentativo y ficción especulativa.'],
  encounters:[[12,1]],label:'Mi matriz de métodos y auditoría de IA',hint:'Un párrafo por enfoque + los tres errores detectados en la respuesta de IA con sus localizadores.'},
 {key:'3-microclase',module:3,title:'Diseñar y conducir una microclase comparativa',kind:'task',
  prompt:'En grupo, diseñen una microclase donde sus compañeros comparen dos pasajes o versiones con evidencia. Conduzcan 12 minutos de actividad y 8 de discusión, y anoten un ajuste a partir de lo ocurrido en aula. Cada equipo presenta una sola vez (S12 o S15).',
  product:'Una microclase grupal (12 min actividad + 8 min discusión) con guion breve y 1 ajuste escrito. Presentación única.',
  steps:['Definan objetivo, pregunta, dos pasajes cortos, consigna clara y criterio de discusión.','En su turno (S12 o S15), conduzcan la actividad pidiendo respuestas apoyadas en los textos; en la otra jornada participen como público.','Registren una respuesta o dificultad real del aula y anoten qué ajustarían en la consigna.'],
  reviewCriteria:['La consigna es clara y hace que el público compare activamente con evidencia.','La discusión se apoya en pasajes concretos (25 % relación/consigna, 35 % comparación del público, 25 % discusión, 15 % tiempo).','El guion conserva una mejora real tras la experiencia.'],
  encounters:[[12,2],[15,2]],label:'Mi guion de microclase y revisión',hint:'Objetivo, pasajes, consigna, respuesta observada y un ajuste concreto.'},
 {key:'4-intertexto',module:4,title:'Intertextualidad y recreación: Cervantes, Montalvo y Borges',kind:'comparison',
  prompt:'Compara cómo dialogan con el Quijote (I, IX) la imitación estilística de Juan Montalvo (M1–M2) y la reescritura conceptual de Borges («Pierre Menard», cuento–ensayo), usando las categorías de Genette. Puedes elegir modalidad analítica o modalidad de micro-recreación (C9).',
  product:'Ficha 5 individual de 250–350 palabras en papel (Modalidad A: análisis comparado; o Modalidad B: micro-recreación de ~120 palabras + justificación crítica de ~150 palabras). Borrador en 14·2; entrega antes de S15.',
  steps:['Localiza los mediadores y la cita de la historia en Cervantes (A1–B2), la imitación en Montalvo (M1–M2) y el comentario del narrador en Borges.','Aplica Genette distinguiendo cita (intertextualidad), comentario (metatextualidad) e imitación/transformación (hipertextualidad) en el eje España–Ecuador–Argentina.','Redacta tu Ficha 5 (Modalidad A analítica con objeción y límite; o Modalidad B: micro-recreación de un pasaje en otro género/época + justificación con Genette).'],
  reviewCriteria:['Usa con precisión al menos dos categorías de Genette con pasajes localizados.','Sitúa el diálogo entre contextos sin afirmar influencia histórica inversa.','Si elige Modalidad B (C9), la justificación explica claramente qué operación transtextual transformó el pasaje.'],
  encounters:[[14,1],[14,2]],label:'Mi ficha 5 · Cervantes / Montalvo / Borges',hint:'Aplica Genette (modalidad analítica o micro-recreación C9) con pasajes localizados y límite explícito.'},
 {key:'4-temas',module:4,title:'Tematología y teatro: Sófocles y Watanabe',kind:'task',
  prompt:'Compara el motivo del cuerpo insepulto y el derecho al duelo en Sófocles (Antígona, vv. 446–460) y José Watanabe (Antígona, 2000). Observa el cambio de voz hacia Ismene, la porosidad entre poesía y teatro, y la variación histórica antes de continuar con Memoria y medios.',
  product:'Práctica breve en cuaderno (matriz tematológica de 4 casillas; sin ficha adicional). Prepara el cierre del ensayo.',
  steps:['Contrasta en Sófocles y Watanabe: 1) tema y motivo del duelo, 2) voz y género (tragedia vs. monólogo poético-teatral de Ismene), 3) contexto y variación histórica, 4) límite de la comparación.','Apoya cada punto en versos o pasajes localizados de tu selección (y de la copia docente de Watanabe).','Continúa en la misma sesión con el contraste entre medios (Ataúd en llamas e Historia de un oso) e identifica una mejora para tu ensayo final.'],
  reviewCriteria:['Distingue tema amplio, motivo concreto y variación formal/genérica.','Reconoce la porosidad entre poesía y teatro en Watanabe sin igualar Tebas con el Perú actual.','Conecta el motivo del duelo con el cierre intermedial de la sesión.'],
  encounters:[[15,1]],label:'Mi matriz tematológica · Sófocles / Watanabe',hint:'Cuatro apartados claros: motivo del duelo, voz y género, variación histórica y límite.'},
 {key:'4-medios',module:4,title:'Comparar memoria y ausencia entre medios',kind:'comparison',
  prompt:'Extiende el hilo del duelo y la ausencia a dos medios distintos: la crónica epistolar de Nicolás Esparza / Gabriela Ruiz Agila (Ataúd en llamas, pp. 41–43) y el cortometraje sin diálogos Historia de un oso (2014). Distingue recursos verbales, visuales y sonoros con Rajewsky.',
  product:'Práctica intermedial breve en cuaderno (junto a la matriz de S15·1; no añade otra ficha evaluada).',
  steps:['Localiza un detalle en la crónica (testimonio, correspondencia y nota final) y una secuencia por minuto en Historia de un oso (teatrillo, imagen, música y silencios).','Aplica Rajewsky distinguiendo referencia intermedial de transposición/adaptación (el corto precede a la pandemia y responde al exilio chileno).','Anota en un párrafo qué aporta este contraste de medios a la revisión de tu ensayo final.'],
  reviewCriteria:['Describe recursos específicos de escritura, imagen y sonido con localizadores.','Mantiene la diferencia histórica entre Guayaquil (2020) y la dictadura chilena sin confundir contraste con adaptación.'],
  encounters:[[15,1]],label:'Mi contraste entre medios',hint:'Relaciona un detalle de la crónica y una secuencia por minuto del corto con Rajewsky.'}
];

export const activityByKey=Object.fromEntries(activities.map(a=>[a.key,a]));
export const activityHref=key=>`#actividad/${key}`;
export function activityFromHash(hash){const m=String(hash).match(/^#actividad\/([1-4]-[a-z]+)$/);return m?activityByKey[m[1]]:undefined;}
export function activityForEncounter(e){
 if(!e||e.week<=2||e.week===16)return undefined;
 const day=e.day==='lunes'?1:2;
 return activities.find(a=>a.key!=='4-medios'&&a.encounters.some(([w,d])=>w===e.week&&d===day));
}
export function companionActivityForEncounter(e){
 if(!e||e.week!==15||e.day!=='lunes')return undefined;
 return activityByKey['4-medios'];
}
export const activityAdvance=paperActivityAdvance;
