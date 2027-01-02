// Ejemplos de lectura vinculados a los mismos pasajes y actividades del curso.
import {prose} from './glossary.js?v=lc-f16a8bea1759';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const palacio='https://www.funcionjudicial.gob.ec/resources/pdf/publicaciones/unhombremuertoapuntapies.pdf';
export function workedExampleHtml(week,n){
 let body='',source='';
 if(week===2){
  body=`<p>Para pasar de una impresión general a una comparación argumentada, sigue tres pasos sobre los pasajes que elijas en Palacio y Machado:</p><ol class="reading-sequence"><li><h5>Identificar el procedimiento</h5><p>Localiza qué hace la escritura en un pasaje concreto: cómo clasifica, enumera, narra un oficio o presenta una conjetura como certeza.</p><p class="caption">Anota edición y página o párrafo exacto en ambos relatos.</p></li><li><h5>Formular el criterio común</h5><p>Pregunta qué operación comparable aparece en los dos textos (por ejemplo, cómo justifican una agresión o construyen distancia narrativa).</p><p class="caption">Una coincidencia temática todavía no es un criterio.</p></li><li><h5>Conservar diferencia y límite</h5><p>Explica qué distingue el contexto y la forma de cada cuento, y señala una lectura rival que ponga a prueba tu tesis.</p><p class="caption">Semejanza textual no demuestra contacto histórico.</p></li></ol><p><strong>Para tu propia comparación:</strong> elige tus propios pasajes de Palacio y Machado; usa el comentario de abajo solo como referencia de razonamiento, no como lectura única.</p>`;
  source=`Palacio, <cite>Un hombre muerto a puntapiés</cite>, Consejo de la Judicatura, 2013, pp. 25–42. <a href="${palacio}#page=25" target="_blank" rel="noopener noreferrer">Abrir el cuento completo (otra pestaña)</a>.`;
 }
 if(week===7){
  body=`<dl class="reading-distinctions">
    <div><dt>1. Persona real, voz y autoría</dt><dd>
      <p>En poesía documental y crónica testimonial conviven tres posiciones distintas: la persona cuya experiencia origina el relato, la voz que dice «yo» en la página y quien edita, selecciona o firma el libro. Identifica esas tres posiciones en <cite>Señorita Primavera</cite> (Martínez) y en <cite>Ataúd en llamas</cite> (Ruiz Agila / Esparza).</p>
    </dd></div>
    <div><dt>2. Paratexto y montaje</dt><dd>
      <p>Encabezados, presentaciones y notas al pie orientan cómo leemos un testimonio. Revisa qué informa la presentación de Diosce Martínez y qué aporta la nota final de correspondencia en la p. 43 de <cite>Ataúd en llamas</cite>.</p>
    </dd></div>
    <div><dt>3. Experiencia, inferencia y comprobación</dt><dd>
      <p>Separa lo que una voz relata como vivido, lo que deduce a partir de indicios y lo que atribuye a la prensa o a terceros. Un testimonio documenta una experiencia situada; confirmar hechos externos requiere otras fuentes.</p>
    </dd></div>
    <div><dt>4. Circuito y mediadores</dt><dd>
      <p>Rastrea quién lleva cada voz a la página (autora, cronista, coeditorial, revista digital o prensa) y distingue los vínculos que puedes documentar con página o enlace de los que quedarían por investigar.</p>
    </dd></div>
  </dl>`;
  source=`Diosce Martínez, <a href="https://circulodepoesia.com/2021/03/senorita-primavera-poesia-trans-documental-de-diosce-martinez/" target="_blank" rel="noopener noreferrer">«Miriam Fredes», presentación y bloques asignados</a>. Gabriela Ruiz Agila, <cite>Ataúd en llamas</cite> (2020), <a href="./materiales/ruiz-agila-esparza-41-43.pdf?v=lc-f16a8bea1759#page=1">pieza de Nicolás Esparza, pp. 41–43</a>.`;
 }
 if(week===11){
  body=`<p>Este ejemplo resuelve un lugar de <em>Le Port</em> que no está en la tabla de tu actividad. Sigue el mismo orden con los tuyos.</p><ol class="reading-sequence"><li><h5>Diferencia localizada</h5><p>Francés: <span lang="fr">«amuser les yeux»</span>. Casal: «divertir los ojos». Díez-Canedo: «distraer los ojos».</p><p class="caption">Copia siempre las palabras exactas y di de qué versión son.</p></li><li><h5>Relación con el pasaje</h5><p>El poema empieza con un alma cansada «de las luchas de la vida». El cielo, las nubes, el mar y los faros son el prisma que divierte o distrae sus ojos «sin» cansarlos.</p><p class="caption">Lee la oración completa antes de explicar un efecto.</p></li><li><h5>Efecto y límite</h5><p>«Distraer» acerca la mirada al descanso: los ojos se apartan de esas luchas. «Divertir» destaca el gusto de mirar. Pero «divertir» también puede significar «apartar», así que la diferencia puede ser menor de lo que parece.</p><p class="caption">Duda para clase: ¿qué matices tenía <span lang="fr">amuser</span> en 1869?</p></li></ol><p><strong>Para tu comentario (350–450 palabras):</strong> elige tres de los cuatro lugares de la tabla de Baudelaire / Casal / Díez-Canedo y aplica esta secuencia con tu propia observación.</p>`;
  source=`Baudelaire, <cite>Le Port</cite> (1869), y versiones de Casal y Díez-Canedo reunidas en <a href="./materiales/el-puerto.html?v=lc-f16a8bea1759">el material local del curso</a>.`;
 }
 if(!body)return '';
 const full=n.example.map(p=>`<p>${prose(p)}</p>`).join('')+(n.walkthrough?`<ol class="theory-reasoning">${n.walkthrough.map(s=>`<li><p><strong>${esc(s.title)}.</strong> ${prose(s.text)}</p></li>`).join('')}</ol>`:'');
 return `<figure class="worked-example" data-reading-example="${week}"><figcaption>${esc(n.exampleTitle)}</figcaption>${body}<p class="caption example-source">${source}</p></figure><details class="example-development"><summary>Desarrollo del ejemplo${week===2?' y lectura rival':''}</summary>${full}</details>`;
}

export function readingDocumentHtml(id){
 const documents={
  guaman:{file:'./materiales/guaman-poma-975.jpg',alt:'Lámina de Guamán Poma: un rey sentado y el autor arrodillado, con rótulos que identifican las figuras.',caption:'Pregunta Su Magestad, responde el autor. Lámina 961 [975]. Reproducción de la Biblioteca Real de Dinamarca; manuscrito GKS 2232 4º, ca. 1615.',help:'Observa posiciones, rótulos y destinatario; contrasta después con las intervenciones escritas de la página siguiente.'},
  chikangana:{file:'./materiales/chikangana-p85.webp',alt:'Página 85 del estudio: las versiones de Takina y Poema conservan su disposición espacial original en la parte superior.',caption:'Página completa, sin anotaciones, de Brígido-Corachán y Domínguez (2019), p. 85, con la reproducción de Mallki/Chikangana (2010), pp. 60–61. Volumen de Müller y Siskind / De Gruyter, CC BY-NC-ND 4.0; se conserva el PDF íntegro.',help:'Amplía la página para observar las versiones en la parte superior. Conserva su disposición al elegir un pasaje.'}
 };
 const d=documents[id];if(!d)return '';
 return `<figure class="reading-document"><a href="${d.file}" target="_blank" rel="noopener noreferrer" aria-label="Ampliar reproducción de ${id==='guaman'?'Guamán Poma':'Takina / Poema'} (otra pestaña)"><img src="${d.file}" alt="${esc(d.alt)}" loading="lazy" decoding="async" width="${id==='guaman'?385:879}" height="${id==='guaman'?549:1304}"><span>Ampliar reproducción (otra pestaña)</span></a><figcaption>${esc(d.caption)} ${id==='guaman'?'<a href="https://permalink.kb.dk/permalink/2006/manus/253/esp/975/" target="_blank" rel="noopener noreferrer">Lámina en el archivo (otra pestaña)</a> · <a href="https://permalink.kb.dk/permalink/2006/manus/253/esp/976/" target="_blank" rel="noopener noreferrer">Intervenciones escritas, 962 [976] (otra pestaña)</a>':'<a href="./materiales/world-literature-2019.pdf?v=lc-f16a8bea1759#page=91">Cotejar p. 85 en el PDF original (visor 91)</a>'}</figcaption><p>${esc(d.help)}</p></figure>`;
}
