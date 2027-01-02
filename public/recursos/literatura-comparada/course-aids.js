// Política de uso de IA en 3 niveles y esquemas conceptuales accesibles en HTML/CSS (sin texto en SVG).
import {uiIcon} from './ui-icons.js?v=lc-f16a8bea1759';

export const aiLevels={
 1:{level:1,icon:'ai1',short:'Nivel 1 · Sin IA',title:'Trabajo artesanal (sin IA)',detail:'Lectura, análisis textual y redacción propios en papel o en el editor. No uses IA para interpretar pasajes ni redactar el texto.'},
 2:{level:2,icon:'ai2',short:'Nivel 2 · IA acotada con verificación',title:'Apoyo instrumental verificado',detail:'Puedes usar IA solo para rastrear datos editoriales, organizar logística o revisar ortografía, verificando siempre cada dato en la fuente real y declarando su uso.'},
 3:{level:3,icon:'ai3',short:'Nivel 3 · Auditoría crítica de IA',title:'Auditoría crítica de IA',detail:'Único ejercicio donde examinas una explicación generada por IA. Compruebas cada afirmación en el texto y corriges lo que no se sostiene.'}
};

const keyLevel={
 intro:1,'1-A':1,'1-canon':2,'2-oralitura':1,'2-ampliacion':1,'2-B':1,
 '2-cartografia':2,'2-sumativa':1,'3-hermeneutica':1,'3-recepcion':1,
 '3-traduccion':1,'3-metodos':3,'3-microclase':2,'4-intertexto':1,
 '4-temas':1,'4-medios':1,ensayo:1
};

export function aiPolicyForKey(key){
 const level=keyLevel[key]||1;
 const base=aiLevels[level];
 if(key==='ensayo')return {...base,detail:'La tesis, el análisis y la redacción del ensayo son de autoría propia (Nivel 1). Se admite apoyo puntual de revisión ortotipográfica declarada (Nivel 2), nunca redacción ni interpretación generada.'};
 if(key==='2-cartografia')return {...base,detail:'Puedes usar IA para explorar ediciones o traducciones, pero cada vínculo del mapa debe verificarse en una fuente real citada con página o enlace.'};
 if(key==='1-canon')return {...base,detail:'La selección y las justificaciones son del equipo; puedes usar IA solo para consultar datos editoriales o afinar redacción, verificando siempre las fuentes.'};
 if(key==='3-microclase')return {...base,detail:'El diseño pedagógico y los pasajes son del equipo; la IA solo se admite como apoyo logístico o de revisión formal declarada.'};
 return base;
}

export function aiPolicyForSession(week,day){
 if(week===12&&day==='lunes')return aiLevels[3];
 if([3,4,7,13].includes(week))return aiPolicyForKey(week<=4?'1-canon':'2-cartografia');
 if([12,15].includes(week)&&day==='miercoles')return aiPolicyForKey('3-microclase');
 if(week===16)return aiPolicyForKey('ensayo');
 return aiLevels[1];
}

export function aiBadgeHtml(policy){
 return `<span class="ai-badge" data-ai="${policy.level}">${uiIcon(policy.icon)}<span>${policy.short}</span></span>`;
}

export function aiRuleBoxHtml(policy){
 return `<div class="ai-rule-box" role="note" aria-label="Política de uso de inteligencia artificial">${aiBadgeHtml(policy)}<p>${policy.detail}</p></div>`;
}

export function aiPolicyOverviewHtml(){
 return `<section class="ai-policy-overview" aria-labelledby="ai-policy-title"><h3 id="ai-policy-title">Política de IA en tres niveles</h3><div class="ai-policy-grid">${[1,2,3].map(n=>{const l=aiLevels[n];return `<article class="ai-policy-card">${aiBadgeHtml(l)}<p>${l.detail}</p></article>`;}).join('')}</div></section>`;
}

const schema=(id,kind,title,cols,cards,limit,source)=>`<figure class="visual-schema concept-diagram" data-schema="${id}" aria-label="${title}"><div class="vs-head"><span class="vs-kind">${kind}</span><p class="vs-title">${title}</p></div><ol class="vs-grid cols-${cols}" role="list">${cards.map(c=>`<li class="vs-card${c.accent?' is-accent':''}">${c.step?`<span class="vs-card-step">${c.step}</span>`:''}<p class="vs-card-title">${c.title}</p>${c.text?`<p>${c.text}</p>`:''}${c.items?`<ul>${c.items.map(i=>`<li>${i}</li>`).join('')}</ul>`:''}</li>`).join('')}</ol><figcaption class="vs-caption">${limit?`<strong>Límite:</strong> ${limit} · `:''}${source}</figcaption></figure>`;

export function diagramHtml(week){
 if(week===2)return schema(
  'modelos-guillen','Marco comparativo','Tres modelos de comparación supranacional (Guillén)',3,
  [
   {step:'Modelo A',title:'Vínculos o premisas comunes',text:'Obras con un contacto histórico o con una base cultural compartida. <strong>Prueba:</strong> ediciones, traducciones, cartas o una tradición común identificada.'},
   {step:'Modelo B',title:'Condiciones sociohistóricas',text:'Fenómenos independientes con condiciones sociohistóricas comunes. <strong>Prueba:</strong> fuentes sobre esas condiciones en cada caso.'},
   {step:'Modelo C',title:'Problema teórico',accent:true,text:'La teoría literaria plantea la pregunta, y las obras permiten corregirla. <strong>Prueba:</strong> pasajes y criterio común (caso Palacio ↔ Machado).'}
  ],
  'Son modos de justificar una relación, no casillas obligatorias; una semejanza temática nunca demuestra contacto.',
  'Síntesis de Claudio Guillén, Entre lo uno y lo diverso (1985), pp. 93–95.'
 );
 if(week===3||week===4)return schema(
  'enfoques-canon','Cuatro lentes','Valor, consagración, acceso y repertorio',4,
  [
   {step:'Valor estético',title:'Harold Bloom',text:'Pregunta por la originalidad y la extrañeza en la escritura. <strong>Prueba:</strong> lectura de pasajes y diálogo con precursores.'},
   {step:'Campo y poder',title:'Pierre Bourdieu',text:'Examina quién consagra una obra (crítica, premios, editoriales). <strong>Prueba:</strong> agentes y datos institucionales.'},
   {step:'Transmisión',title:'John Guillory',text:'Investiga cómo la escuela distribuye el capital cultural. <strong>Prueba:</strong> programas, acceso y prácticas de lectura.'},
   {step:'Sistema',title:'Itamar Even-Zohar',accent:true,text:'Define el repertorio de modelos y convenciones disponibles para escribir y leer. <strong>Prueba:</strong> normas y géneros en uso.'}
  ],
  'Tu gusto personal no equivale a consagración histórica ni la disponibilidad de un PDF garantiza su aprendizaje.',
  'Síntesis docente sobre Bloom (1994), Bourdieu (1992), Guillory (1993) y Even-Zohar (1990).'
 );
 if(week===5||week===6)return schema(
  'posiciones-enunciacion','Recorrido de análisis','Posiciones de enunciación y mediación',4,
  [
   {step:'01 · Producción',title:'Autoría histórica',text:'Persona o colectivo que escribe, dibuja o firma la obra en un momento situado.'},
   {step:'02 · Texto / imagen',title:'Voz representada',accent:true,text:'Quién habla o aparece en la escena (el cronista ante el rey, la voz bilingüe del poema).'},
   {step:'03 · Interlocución',title:'Destinatario',text:'A quién se dirige explícitamente el discurso; distinto del público lector efectivo.'},
   {step:'04 · Circuito',title:'Mediación editorial',text:'Edición, archivo, traducción o soporte que permite o limita que esa voz circule.'}
  ],
  'No igualar autoría, voz representada y destinatario ni confundir una escena dibujada con recepción histórica comprobada.',
  'Esquema operativo para Guamán Poma, Rivera Cusicanqui, Chikangana y Kowii.'
 );
 if(week===9||week===10)return schema(
  'instancias-recepcion','Cuatro planos','Comprensión hermenéutica e instancias de lectura',4,
  [
   {step:'Comprensión',title:'Gadamer',text:'Círculo parte ↔ conjunto: leer revisa presupuestos históricos propios frente al texto.'},
   {step:'Público histórico',title:'Jauss',accent:true,text:'Horizonte de expectativas de una época. <strong>Caso:</strong> los públicos de Múnich y Berlín ante Casa de muñecas en 1880 (I4–I5).'},
   {step:'Estructura textual',title:'Iser',text:'Lector o espectador implícito: silencios y vacíos inscritos en la escena (el portazo en I1).'},
   {step:'Límites',title:'Eco',text:'La apertura no es arbitrariedad: cada lectura debe rendir cuentas ante texto y archivo.'}
  ],
  'Tu reacción personal es un punto de partida legítimo, pero no sustituye un documento histórico ni la estructura de la obra.',
  'Síntesis de Gadamer (1960), Jauss (1967), Iser (1978) y Eco (1992) aplicada a Ibsen (1879–1880).'
 );
 if(week===12)return schema(
  'metodos-porosidad','Contraste de métodos','Porosidad de géneros y auditoría crítica de IA (Woolf)',3,
  [
   {step:'Enfoque 1',title:'Formal / retórico',text:'Analiza el cruce ensayo ↔ ficción especulativa («Permítanme imaginar…», J1) y el paralelismo narrativo entre William y Judith.'},
   {step:'Enfoque 2',title:'Hermenéutico-materialista',text:'Examina las condiciones históricas de escuela, matrimonio, acceso al teatro y archivo que problematiza el pasaje (J1–J6).'},
   {step:'Nivel 3 · IA',title:'Auditoría crítica',accent:true,items:['¿Qué frases puedes comprobar en el pasaje?','¿Cuáles dicen más de lo que dice el pasaje?','¿Qué localizador lo muestra?']}
  ],
  'Cambiar de método cambia pregunta, evidencia y alcance; auditar una IA exige siempre refutar con localizadores reales (J1–J6).',
  'Virginia Woolf, Una habitación propia (1929), cap. 3 («Judith Shakespeare»).'
 );
 if(week===13)return schema(
  'escalas-circulacion','Escalas de análisis','Una obra cambia de escala según el criterio que documentas',4,
  [
   {step:'Escala 1',title:'Local',text:'Ciudad, taller o prensa cercana donde emerge la voz (p. ej., Guayaquil en Ataúd en llamas).'},
   {step:'Escala 2',title:'Nacional',text:'Debates de tradición, programas educativos o instituciones de un país (Borges, 1951).'},
   {step:'Escala 3',title:'Continental / Sur–Sur',accent:true,text:'Redes y circulaciones entre regiones periféricas (América Latina ↔ India en Ortiz Wallner).'},
   {step:'Escala 4',title:'Weltliteratur',text:'Intercambios transnacionales con apertura y jerarquías (Goethe–Eckermann, 1827).'}
  ],
  'El lugar donde se escribe, donde se edita y donde se lee pueden diferir; ninguna escala se prueba sin fuente verificable.',
  'Goethe–Eckermann (1827), Borges (1951) y Ortiz Wallner (2019), pp. 132–135.'
 );
 if(week===14||week===15)return schema(
  'genette-rajewsky','Frontera conceptual','Transtextualidad (Genette) frente a Intermedialidad (Rajewsky)',2,
  [
   {step:'Relaciones entre textos',title:'Gérard Genette (Palimpsestos, cap. I)',accent:true,items:['<strong>Intertextualidad:</strong> copresencia efectiva (cita, alusión, plagio).','<strong>Metatextualidad:</strong> comentario crítico sobre otro texto.','<strong>Hipertextualidad:</strong> imitación (Montalvo) o transformación (Borges, Watanabe).','<strong>Paratextualidad y architextualidad:</strong> títulos, prólogos, notas y género.']},
   {step:'Relaciones entre medios',title:'Irina Rajewsky (Intermedialidad)',items:['<strong>Transposición medial:</strong> adaptación documentada a otro medio.','<strong>Combinación de medios:</strong> dos medios coexisten en una misma obra.','<strong>Referencia intermedial:</strong> un medio evoca recursos de otro (teatrillo de hojalata en Historia de un oso).','<strong>Tematología (Guillén):</strong> el motivo del cuerpo insepulto en Sófocles ↔ Watanabe.']}
  ],
  'Compartir motivo no iguala contextos históricos, y comparar crónica y cine animado no demuestra adaptación.',
  'Genette (1982/1989), Guillén (1985) y Rajewsky (2005/2020).'
 );
 return '';
}
