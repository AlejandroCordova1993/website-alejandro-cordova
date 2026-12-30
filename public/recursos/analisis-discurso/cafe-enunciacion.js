import {esc} from './export.js';

// One explanatory example in class 1·2. The dialogue is shared; the visual readings differ.
export const cafeExample={
 title:'Un café, dos versiones',
 introduction:'Las dos historietas repiten exactamente las mismas palabras. Sin embargo, el escenario, los gestos y los signos gráficos del dibujo orientan de manera muy distinta nuestra lectura sobre la relación entre ambos personajes.',
 transcript:[
  {speaker:'Cristina · hablante 1',text:'Mañana iremos a tomar café juntos.'},
  {speaker:'Hablante 2 · respuesta a Cristina',text:'Bueno, mi amor, perdón, Cristina.'},
  {speaker:'Hablante 2 · pensamiento representado',text:'Uy, no, ¿por qué le dije «mi amor»?'}
 ],
 concepts:'La frase «Mañana iremos a tomar café juntos» es un enunciado; el acto de Cristina al dirigírsela a su interlocutor es su enunciación. Esa primera intervención funciona además como cotexto de la respuesta «Bueno, mi amor, perdón, Cristina», porque ayuda a entender a qué reacciona el segundo hablante. Cada historieta completa constituye un texto multimodal, ya que combina palabras e imágenes en una sola unidad de sentido.',
 reference:'Para interpretar «mañana» necesitamos saber cuándo habla Cristina. La forma verbal «iremos» la incluye a ella, mientras «juntos» y la escena muestran que invita a su interlocutor. En el turno siguiente los papeles se invierten: el segundo personaje asume la posición de locutor y Cristina pasa a ser su destinataria.',
 versions:[
  {
   number:1,file:'img/cafe-version-1.webp',width:1448,height:1086,
   alt:'Cómic de cuatro viñetas en un café. Cristina propone tomar café juntos; el otro personaje la llama «mi amor», se corrige y después se pregunta por qué lo dijo. En la última viñeta, ella sonríe con la cabeza apoyada en la mano y aparece un corazón.',
   caption:'La mirada, la postura relajada y el corazón de la última viñeta orientan hacia una lectura afectiva.',
   interpretation:[
    'Cristina propone verse al día siguiente para tomar un café. Al responder, al otro personaje se le escapa un trato afectivo («mi amor») y se corrige enseguida («perdón, Cristina») para volver al nombre de pila y reajustar la distancia con su interlocutora.',
    'La sonrisa, la postura y el corazón dibujado inclinan la escena hacia una lectura de complicidad afectiva. Mientras las marcas de enunciación muestran cómo se negocia el trato mediante las palabras, el dibujo aporta pistas decisivas sobre la reacción. Aun así, la interpretación queda abierta: una sola secuencia no revela toda la historia de la relación.'
   ]
  },
  {
   number:2,file:'img/cafe-version-2.webp',width:1448,height:1086,
   alt:'Cómic de cuatro viñetas con el mismo diálogo y el mismo pensamiento. Los personajes llevan credenciales y sostienen tazas con mensajes de trabajo. En la última viñeta, Cristina se ríe con los ojos cerrados y una mano cerca de la boca.',
   caption:'Las credenciales, los carteles y las tazas sitúan un ambiente laboral; al final, Cristina se ríe del desliz.',
   interpretation:[
    'Aunque el diálogo no cambia una sola letra, las credenciales y los objetos de oficina convierten la invitación en un plan entre compañeros de trabajo. En ese entorno, «mi amor» se lee como un lapsus en el trato cotidiano, seguido de una corrección rápida («perdón, Cristina») para restablecer el registro laboral.',
    'La risa de la última viñeta desplaza la escena hacia el humor y sugiere confianza entre colegas. Precisar el matiz exacto de esa risa —si expresa solo diversión, cercanía o cierta complicidad— exigiría conocer cómo continúa la conversación y cuál es su vínculo previo.'
   ]
  }
 ],
 innerDialogue:'En la tercera viñeta de ambas versiones, el personaje se pregunta en silencio por lo que acaba de decir. Benveniste describe el monólogo precisamente como un diálogo interiorizado: una misma persona ocupa a la vez la posición de locutor y de destinatario para evaluar sus propias palabras. El globo de pensamiento nos permite leer ese comentario interior, aunque Cristina no lo escuche.',
 comparison:'Al contrastar ambas versiones, el cambio no está en el diálogo, sino en el escenario y los gestos. Identificar qué rasgo visual respalda cada hipótesis evita atribuir significados sin apoyo observable.',
 source:'Benveniste, «El aparato formal de la enunciación», en Problemas de lingüística general II. páginas 2–3 del archivo: locutor, destinatario, persona y tiempo; página 4 del archivo: diálogo y monólogo. Interpretaciones elaboradas para el curso.',
 sourceUrl:'https://semioticaderedes-carlon.com/wp-content/uploads/2024/03/El-aparato-formal-de-la-enunciaci%C3%B3n-Benveniste.pdf#page=4',
 credit:'Imágenes aportadas por el docente · generadas con IA.'
};

export function cafeExampleHtml(){
 const c=cafeExample;
 return `<section class="cafe-example" data-example="cafe-enunciacion" aria-labelledby="cafe-example-title"><h4 id="cafe-example-title">${esc(c.title)}</h4><p>${esc(c.introduction)}</p><div class="cafe-transcript"><h5>Transcripción común</h5><dl>${c.transcript.map(t=>`<div><dt>${esc(t.speaker)}</dt><dd>${esc(t.text)}</dd></div>`).join('')}</dl></div><p>${esc(c.concepts)}</p><p>${esc(c.reference)}</p>${c.versions.map(v=>`<section class="cafe-version" aria-labelledby="cafe-version-${v.number}"><h4 id="cafe-version-${v.number}">Versión ${v.number}</h4><figure class="visual-image"><div class="vi-frame"><details class="cafe-zoom"><summary class="cafe-thumbnail" aria-label="Ampliar o reducir versión ${v.number}"><span class="vi-document-link cafe-expand-label">Ampliar versión ${v.number}</span><span class="vi-document-link cafe-reduce-label">Reducir versión ${v.number}</span><img src="${esc(v.file)}" alt="${esc(v.alt)}" width="${v.width}" height="${v.height}" loading="lazy" decoding="async"></summary></details></div><figcaption class="caption">${esc(v.caption)}</figcaption></figure>${v.interpretation.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}<h4>Diálogo interior en ambas versiones</h4><p>${esc(c.innerDialogue)}</p><p>${esc(c.comparison)}</p><p class="caption">${esc(c.credit)}</p><p class="caption">${esc(c.source)} <a class="source-link" href="${esc(c.sourceUrl)}" target="_blank" rel="noopener noreferrer">Consultar Benveniste en español · página 4 del archivo<span class="sr-only"> (otra pestaña)</span></a></p></section>`;
}
