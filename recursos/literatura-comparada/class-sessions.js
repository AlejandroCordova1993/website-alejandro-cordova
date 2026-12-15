import {weeks} from './schedule.js?v=lc-69cd586a0ccf';
import {unitActivities} from './curriculum.js?v=lc-69cd586a0ccf';
import {translationRows} from './corpus.js?v=lc-69cd586a0ccf';
import {activityTitle} from './teaching.js?v=lc-69cd586a0ccf';
import {encounterById,dayLabel} from './encounters.js?v=lc-69cd586a0ccf';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Teaching prompts are original syntheses. Texts and attributions are in Leer.
const lessons={
 1:[
  ['Una relación necesita una pregunta','La literatura comparada estudia relaciones entre obras, lenguas, culturas y medios. Define qué observas y conserva las diferencias entre los objetos.','¿Qué permite ver el contraste Palacio–Machado que una lectura aislada dejaría sin explicar?'],
  ['Analogía y relación histórica','Compartir un tema permite construir una comparación; demostrar influencia requiere fuentes que documenten el contacto o la mediación.','Separa una semejanza observable de una relación histórica comprobada.'],
  ['Elegir también es interpretar','Un corpus responde a una pregunta y a condiciones de acceso. Explica por qué elegimos estos relatos y qué dejan fuera.','Diagnóstico inicial sin nota.']
 ],
 2:[
  ['Unidad de comparación','Compara narrador, violencia y empatía con pasajes de Palacio y Machado. Una unidad precisa evita que dos resúmenes sustituyan la comparación.','Elige un indicio en cada relato y explica una diferencia.'],
  ['Tres modelos en Guillén','Distingue relaciones históricas, condiciones sociohistóricas comparables y problemas teóricos que justifican el contraste. Recupera el comentario de Palacio para explicar cómo una conjetura adquiere autoridad.','Guillén, pp. 93–95: detenerse al cierre del modelo C.'],
  ['De la matriz a la ficha 1','Pregunta → evidencia de cada texto → diferencia formal o contextual → conclusión y límite.','Ficha individual de 250–350 palabras.']
 ],
 3:[
  ['Bloom: defender un juicio de valor','Para argumentar un valor literario, localiza cómo está escrito un pasaje, explica qué efecto produce y por qué ese efecto merece atención. Demostrar originalidad histórica requiere compararlo con una tradición.','Palacio, pp. 34–35: contrasta las conclusiones del narrador con sus apoyos y explica por qué esa tensión resulta significativa.'],
  ['Bourdieu: estudiar la consagración','Relaciona posiciones de autores, editoriales, crítica y enseñanza. Una intervención editorial documentada permite reconocer a un agente; la consagración duradera exige estudiar un proceso más amplio.','Página legal de Palacio (página 6 del visor de PDF): identifica al Consejo de la Judicatura y la distribución gratuita. Distingue esa intervención de tu valoración del cuento.'],
  ['Guillory: acceso y transmisión escolar','La enseñanza distribuye prácticas y saberes que permiten leer. Ofrecer un libro y aprender a interpretarlo son logros relacionados, pero distintos.','Compara una intervención de C/D y recupera qué aprendiste al trabajar Palacio y qué ayuda te permitió hacerlo.'],
  ['De las observaciones a dos selecciones','La valoración del pasaje, el dato editorial y los casos A/B y C/D permiten distinguir razones de elección. En la selección personal cuentan las trayectorias lectoras; en la institucional, también las funciones y condiciones de lectura.','Trabaja en el mismo cuaderno durante ambas sesiones: Bloom/Bourdieu y A/B en la primera; Guillory y C/D en la segunda.']
 ],
 4:[
  ['Tipos de canon','Compara selecciones personales, escolares, críticas y editoriales. Sus agentes, destinatarios y criterios pueden coincidir parcialmente.','No conviertas una lista individual en prueba de todo el canon de una institución.'],
  ['Repertorio y canonización','El repertorio comprende posibilidades compartidas de escritura y lectura. En un pasaje, relaciona una convención con su realización concreta, su efecto y el valor que argumentas. Esa valoración puede sostener una preferencia personal o una elección para una institución y sus lectores.','Distingue valoración y criterio de selección: una misma obra puede incluirse por razones distintas según público y propósito.'],
  ['Dos selecciones argumentadas','La selección personal y la institucional pueden compartir obras con razones diferentes. Los conceptos permiten explicar cómo cambian los criterios.','El trabajo grupal reúne cuatro obras por selección, reseñas, justificaciones y al menos tres conceptos aplicados. La comparación ocupa su propio espacio; el formato es libre.']
 ],
 5:[
  ['Centro y periferia son relaciones','Indica respecto de qué institución, lengua, mercado o circuito una posición es central o periférica. La identidad de un autor no demuestra automáticamente subalternidad.','¿Qué acceso o reconocimiento está en disputa?'],
  ['Palabra e imagen en Guamán Poma','Examina autoría, destinatario, voces y composición visual. Su condición de crónica permite estudiar operaciones discursivas y relaciones culturales.','Lámina y recorte escrito del manuscrito.'],
  ['Poner a prueba una interpretación','Rivera lee imágenes del tejido. Aplica su pregunta sobre la autoridad a otra escena, la audiencia real. Vuelve al inicio de 962 [976] para revisar tu lectura del dibujo.','Mapa de voces y mediaciones; Rivera, pp. 19–26.']
 ],
 6:[
  ['Oralitura y contemporaneidad','La relación entre oralidad y escritura incluye decisiones actuales de autoría, edición y circulación. Evita tratarla solo como supervivencia del pasado.','Brígido-Corachán y Domínguez, pp. 84–87.'],
  ['Takina / Poema: versiones y disposición','Observa voz, destinatario y organización del poema en sus dos versiones. Kowii permite preguntar por escucha y diálogo; su fragmento apoya el mismo cotejo.','Conserva la reproducción visual de p. 85. Kowii: p. 8, apartado sobre rimanakuy, leído en aula.'],
  ['Ficha 3: voces y destinatarios','Compara un detalle de Guamán Poma con uno de «Takina/Poema». Explica la diferencia que encuentras y responde a una objeción a tu interpretación.','Ficha 3 individual de 250–350 palabras. La cartografía grupal empieza en la semana 7.']
 ],
 7:[
  ['Autor, voz y movimiento','Distingue autoría literaria, persona representada e iniciativa colectiva. Una red necesita participantes, prácticas o publicaciones documentadas.','Guía local de iniciativa colectiva y capítulo de oralitura.'],
  ['Globalización y medios','Compara Chikangana, Martínez y Ruiz Agila: lenguas, soportes, mediadores y accesos. En la pieza de Esparza distingue secuencia, voz y nota de correspondencia.','Registra dos circuitos de circulación y el alcance de cada fuente; disponibilidad digital no demuestra recepción mundial.'],
  ['Una selección de poemas en la prensa','Chikangana presenta en El Espectador cantos de distintos pueblos bajo el nombre de oralitura. El estudio recoge cómo explica esa elección (p. 81).','Cartografía grupal inicial; se revisa en la semana 13 y se califica una vez.']
 ],
 8:[
  ['Problemas de representación','Pon a prueba categorías como apropiación, homogeneización y visibilidad con casos concretos del curso.','¿Qué evidencia te obliga a matizar la categoría de literatura subalterna?'],
  ['Pensar una circulación futura','Justifica una condición que podría cambiar acceso o reconocimiento: traducción, archivo, edición o distribución. Explica su alcance.','Una proyección razonada necesita datos del caso y límites explícitos.'],
  ['Sumativa 1 en aula','Compara dos objetos, discute un problema de representación y argumenta una condición de circulación futura.','600–800 palabras; textos y notas del curso, sin lectura nueva.']
 ],
 9:[
  ['Gadamer: comprender desde una historia','Los presupuestos permiten empezar a comprender y pueden revisarse en el encuentro con el texto. Identifica una expectativa propia y su efecto en la lectura.','Dossier local de hermenéutica, p. 1.'],
  ['Partes y conjunto','El sentido de un indicio depende de la lectura del relato, y un indicio puede transformar esa lectura. Explica el movimiento mediante pasajes.','Círculo hermenéutico; no basta afirmar que cambiaste de opinión.'],
  ['Carrington / Bierce: poner a prueba la interpretación','En Carrington examina desde cuándo se acepta lo extraordinario y cómo se juzga la violencia; en Bierce, qué cambia al releer el tiempo y la información. Explica qué mantienes, precisas o cambias. Conserva las diferencias de narrador, tiempo, verosimilitud y contexto.','Ejercicio de la semana 9; la ficha 4 tiene su propio espacio en la semana 10.']
 ],
 10:[
  ['Jauss: horizonte de expectativas en teatro','Reconstruye qué convenciones morales y teatrales chocaron con el portazo de Casa de muñecas (1879) y motivaron el final alemán (1880).','Dos finales (I1–I2) y carta a Nationaltidende (I3); alternativa en Biblioteca: Avellaneda/Cervantes.'],
  ['Iser: espectador implícito e indeterminación','Estudia qué operaciones propone cada cierre escénico: el silencio del portazo fuera de escena frente al regreso junto a los hijos.','Distingue la estructura escénica del texto de tu reacción personal.'],
  ['Eco: límites de la interpretación','Contrasta explicaciones rivales mediante coherencia y evidencias. Indica qué dato debilitaría tu afirmación sobre el público de 1880.','Dossier local de recepción; síntesis docente con referencias.'],
  ['Ibsen y el caso Tess','Coteja I1–I3 con sus fechas y contexto teatral; después discute el relato mediado de Tess (manual, pp. 120–122).','Ficha 4 (Nivel 1 · Sin IA): 250–350 palabras. Entrega al inicio de la semana 11.']
 ],
 11:[
  ['Un puerto, dos traducciones','Coteja Le Port (1869) con Casal y Díez-Canedo en el material local. Explica efectos de léxico, ritmo, temporalidad o posición del observador.','Lectura 8 min · Cotejo 15 min · Discusión 7 min · Inicio del comentario 10 min.'],
  ...translationRows.map(row=>({title:row.question,html:`<div class="class-pair class-translations"><section><h3>Francés</h3><p lang="fr">${esc(row.original)}</p></section><section><h3>Julián del Casal</h3><p>${esc(row.casal)}</p></section><section><h3>Enrique Díez-Canedo</h3><p>${esc(row.diez)}</p></section></div>`,detail:'Declara qué sostienes en español y qué necesita control del francés.'})),
  ['Comentario de traducción','Organiza tres decisiones, sus efectos y una duda concreta sobre el francés. Identifica traductores y versiones.','350–450 palabras (Nivel 1 · Sin IA); manual, pp. 133–136, hasta antes de Transducción.']
 ],
 12:[
  ['Métodos contemporáneos y porosidad de géneros','Lee «Judith Shakespeare» (Virginia Woolf, Una habitación propia, cap. 3, J1–J5) desde dos enfoques: formal/retórico y hermenéutico-materialista.','Observa cómo Woolf cruza ensayo argumentativo y ficción especulativa.'],
  ['Auditoría crítica de IA (Nivel 3)','Revisa el texto simulado de IA incluido en el material local: identifica tres fallos concretos (estatuto ficcional, generalización abusiva y cita inexacta) con J1–J5.','Única actividad de Nivel 3 del curso; cada corrección exige localizador.'],
  ['Primera jornada de microclases','Cada grupo propone una comparación realizada por el público y discute sus respuestas.','12 min de actividad + 8 min de discusión. Consolidar también el esquema del ensayo.']
 ],
 13:[
  ['Weltliteratur y tradición desde América Latina','Contrasta la conversación de Goethe y Eckermann (1827) con «El escritor argentino y la tradición» de Borges (1951).','Apertura al intercambio, jerarquías clásicas e irreverencia latinoamericana.'],
  ['Escalas que debemos definir','Define criterios claros para lo local, nacional, continental y mundial. Distingue lugar de escritura, lugar de edición y circulación documentada.','Una obra puede estudiarse en varias escalas; indica qué cambia al elegirlas.'],
  ['Circulación Sur–Sur','El caso América Latina–India permite examinar mediadores y transformaciones del testimonio.','Ortiz Wallner, pp. 132–135, lectura guiada de 20–25 min.'],
  ['Cartografía grupal (S7 → S13 o nueva en S13)','Si el equipo hizo el mapa en S7, revísalo con dos escalas; si inicia en S13, constrúyelo completo con fuentes verificables (Nivel 2).','Una sola cartografía grupal; inicia también la lectura de «Pierre Menard».']
 ],
 14:[
  ['Genette: precisar la relación','Distingue cita (intertextualidad), comentario (metatextualidad) e imitación/transformación (hipertextualidad).','Palimpsestos, capítulo I, pp. 9–17.'],
  ['Cervantes, Montalvo y Borges','Contrasta los mediadores del Quijote (I, IX, A1–B2), la imitación estilística ecuatoriana de Juan Montalvo (M1–M2) y el cuento–ensayo «Pierre Menard».','La relectura posterior no demuestra influencia histórica inversa.'],
  ['Ficha 5: analizar o recrear (C9)','Elige Modalidad A (análisis comparado) o Modalidad B (micro-recreación de ~120 palabras + ~150 palabras de justificación con Genette).','Ficha 5 (Nivel 1 · Sin IA): 250–350 palabras; España–Ecuador–Argentina.']
 ],
 15:[
  ['Tematología y teatro: Sófocles ↔ José Watanabe','Compara el motivo del cuerpo insepulto y el derecho al duelo en Sófocles (vv. 446–460) y la versión poético-teatral de Watanabe (2000).','Voz de Ismene, porosidad poesía/teatro y variación histórica.'],
  ['Una extensión entre medios','Coteja Ataúd en llamas (pp. 41–43) e Historia de un oso (2014): duelo y ausencia en crónica epistolar y cine animado sin diálogos (Rajewsky).','El cortometraje no adapta la crónica; delimita la comparación.'],
  ['Microclases y revisión del ensayo','Segunda jornada de microclases y revisión del borrador: tesis, evidencias, objeción y consigna didáctica.','Sesión 1: tematología, extensión intermedial y borrador. Sesión 2: microclases y revisión del ensayo.']
 ],
 16:[
  ['Defender una relación','Presenta tesis, evidencia decisiva y límite del contraste. Responde una pregunta vinculada con tu método o interpretación.','Defensa individual: 4 min de exposición + 1 min para responder una pregunta del docente.'],
  ['Ensayo final y consigna didáctica','Explica las mediaciones, responde una objeción e incorpora una consigna para que otro público compare pasajes.','Ensayo de 1500–1800 palabras; consigna y referencias por separado. Selecciona los anexos pertinentes.'],
  ['Recuperar las revisiones','Identifica qué cambió en tu manera de comparar y qué evidencias produjeron esa revisión.','Síntesis de canon, mediación y escalas; sin corpus nuevo.']
 ]
};
export function sessionSlides(week,day=null){
 const encounter=day&&encounterById[week+'-'+day];
 if(encounter)return [{title:encounter.title,text:encounter.aim,detail:`Semana ${week} · ${dayLabel(day)}`},...encounter.stages.map(s=>({title:s.title,text:s.student,detail:`${s.minutes} min · Orientación docente: ${s.teacher}`})),{title:'Qué conservamos y cómo continuamos',text:encounter.output,detail:'Conserva evidencias, localizadores y decisiones en tus apuntes. El ensayo final se trabaja en su mesa digital.'}];
 const w=weeks.find(w=>w.week===week);if(!w)return [];
 const slides=lessons[week].map(s=>Array.isArray(s)?{title:s[0],text:s[1],detail:s[2]}:s);
 const activities=unitActivities.filter(a=>a.module===Math.ceil(week/4)&&a.weeks.includes(week));
 return [{title:w.title,text:'¿Qué pregunta y qué evidencia orientarán esta sesión?',detail:''},...slides,{title:'Del trabajo en clase al cuaderno',text:activities.map(activityTitle).join(' · '),detail:'Identifica las fuentes, localiza la evidencia y explica el límite de tu conclusión.'}];
}
