// Page numbers refer to the user's 394-page 2012 electronic edition, counted from 1.
// These are consultation locators, not additional required readings or public PDF links.
export const manualPassages={
 foundations:'cap. 1, §§1.1–1.2 · páginas 12–17',
 oral:'§§2.1–2.3 · páginas 29–40',
 body:'§2.6 · páginas 47–52',
 voice:'§2.7 · páginas 53–55; prosodia en §2.8.1 · página 57',
 linguistic:'§§2.8.2–2.8.4 · páginas 57–64',
 oralVariation:'§2.8.1, variación y pronunciación · páginas 55–57',
 transcription:'apéndice, §1.2 · páginas 358–361',
 writing:'§§3.1–3.2 · páginas 74–77',
 emissionRoles:'§5.1.5, papeles de emisor y receptor · páginas 147–149',
 modalityTypes:'§6.4, «La expresión de la subjetividad a través de la modalización», página impresa 164 (175 en el visor). §6.4.1, «La modalidad lógica», páginas impresas 166–167 (177–178 en el visor)',
 corpus:'apéndice, §4, establecimiento de un corpus · páginas 368–370',
 writtenLanguage:'§3.6, organización lingüístico-textual del escrito · páginas 91–98',
 processes:'§3.4 · páginas 80–85',
 politeness:'§6.3, la cortesía · páginas 162–174',
 modality:'§6.4 · páginas 175–183',
 ethos:'§6.4.3, ethos y fiabilidad del locutor · página impresa 172 / página 183 del archivo',
 implicit:'cap. 7, interpretación mediante inferencias · páginas 184–187; §7.2.1 · páginas 191–192',
 implicatures:'§7.2.3, principio de cooperación e implicaturas conversacionales · páginas 201–204',
 speechActs:'§7.2.2 · páginas 196–201',
 speechActTypes:'tipos de actos de habla según Searle, §7.2.2 · página impresa 187 (198 en el visor)',
 intentions:'cap. 7, intención e interpretación, metas y productos · páginas 184–190',
 materiality:'§3.5 · páginas 85–90',
 texture:'coherencia, §8.1 · páginas 222–230; cohesión: repeticiones, §8.2.1 · páginas 231–232; anáfora, §8.2.2 · páginas 237–238; conectores, §8.2.4 · página 246',
 themes:'la progresión temática, §8.2.3 · páginas 241–245',
 coherence:'coherencia, §8.1 · páginas 222–230',
 macrorules:'coherencia de contenido y macrorreglas, §8.1.2 · páginas 225–227',
 repetition:'procedimientos léxicos, §8.2.1 · páginas 231–236',
 anaphora:'procedimientos gramaticales, §8.2.2 · páginas 237–241',
 connectors:'marcadores y conectores, §8.2.4 · páginas 246–251',
 paratext:'paratexto, §3.5 · páginas 85–86',
 intertext:'intertextualidad, §4.2 · página 112',
 coveredQuotes:'citas encubiertas, §5.2.2 · páginas 154–156',
 thematicProgression:'§8.2.2, elipsis · páginas 238–241; §8.2.3, la progresión temática · páginas 241–245',
 context:'§4.2 · páginas 108–116; §4.3 · páginas 127–133',
 deixis:'§4.2.1 · páginas 117–126',
 cotext:'cotexto en §4.2 · página 110 y §8.2.2 · página 238',
 persons:'§5.1 · páginas 137–149',
 voices:'§§5.2–5.2.1 · páginas 149–154',
 genres:'§§9.1.2–9.1.4 · páginas 258–264',
 sequences:'§9.2.2 · páginas 266–268',
 narrative:'§10.1, estructura narrativa · páginas 270–274',
 description:'§10.2, organización descriptiva · páginas 280–282',
 argument:'§10.3, organización argumentativa · páginas 295–300',
 explanation:'§10.4, organización y procedimientos explicativos · páginas 308–312',
 dialogue:'§10.5 · páginas 319–323; turnos e intercambios en §2.2 · páginas 31–36',
 research:'apéndice, preguntas antes de obtener los datos y posición de quien investiga (punto 8) · páginas 354–356; establecimiento de un corpus, §4 · páginas 368–370',
 position:'apéndice, punto 8: quien investiga explicita sus puntos de vista y se somete a autocrítica · página 356'
};
export const lessonManualSources={
 1:[['oral','speechActs','intentions','linguistic','politeness'],['body','voice','linguistic','oralVariation','politeness'],['transcription'],['voices','context','argument','ethos'],['oral','transcription','linguistic'],['voice','voices','linguistic']],
 2:[['writing','emissionRoles','modalityTypes','modality','politeness'],['processes','implicit','implicatures','corpus'],['texture','thematicProgression','writtenLanguage','argument'],['materiality'],['persons','modalityTypes'],['writing','processes','argument','persons']],
 3:[['context','deixis'],[],[],['research'],['research']],
 4:[['persons'],['voices'],['voices'],[]],
 5:[['genres'],['sequences','narrative','description','explanation','argument','dialogue'],[],[],[],['argument']],
 6:[['sequences','narrative','description','explanation','argument','dialogue'],['explanation'],['argument'],['dialogue'],['research'],[]]
};
export const classManualSources={
 's1-e1':['foundations'],'s1-e2':['foundations','cotext'],
 's2-e1':['oral','deixis','transcription','speechActs','intentions','context','linguistic','politeness'],'s2-e2':['body','voice','linguistic','oral','oralVariation','argument','politeness'],
 's3-e1':['voice','voices','linguistic','transcription'],'s3-e2':['transcription','linguistic','voice'],
 's4-e1':['writing','emissionRoles','modalityTypes','modality','politeness','processes','argument'],'s4-e2':['persons','speechActs'],
 's5-e1':['processes','implicit','implicatures','corpus'],'s5-e2':['implicit','texture','thematicProgression','writtenLanguage','argument'],'s6-e1':['materiality'],'s6-e2':['materiality','processes','intentions','persons'],
 's7-e1':['context','deixis'],'s7-e2':['context','deixis'],'s8-e1':['research'],
 's9-e1':['persons'],'s9-e2':['voices'],'s10-e1':['voices'],'s10-e2':['voices'],
 's11-e1':['genres','sequences','narrative','description','explanation','argument','dialogue'],
 's13-e1':['sequences','narrative','description','explanation','argument','dialogue'],
 's13-e2':['narrative','description'],'s14-e1':['explanation','argument'],'s14-e2':['dialogue']
};
export const conceptManualSources={
 discurso:['foundations'],'analisis-discurso':['foundations'],enunciado:['foundations','persons'],enunciacion:['foundations','deixis'],
 multimodalidad:['foundations','materiality'],dialogismo:['voices','genres'],
 'acto-habla':['speechActs','speechActTypes'],deixis:['deixis'],cotexto:['cotext'],corpus:['corpus'],cortesia:['politeness'],modalidad:['modalityTypes','modality'],presuposicion:['implicit'],implicatura:['implicatures'],
 'cambio-turno':['dialogue'],cohesion:['repetition','anaphora','connectors'],coherencia:['coherence'],'referencia-textual':['anaphora'],'recurrencia-lexica':['repetition'],conector:['connectors'],'marcador-discursivo':['connectors'],microestructura:['macrorules'],macrorreglas:['macrorules'],paratexto:['paratext'],
 intertextualidad:['intertext','coveredQuotes'],transcripcion:['transcription'],'persona-gramatical':['persons'],atribucion:['voices'],'salto-inferencial':['argument'],'progresion-tematica':['themes'],'prominencia-visual':['materiality'],
 representacion:['persons','modality'],tesis:['argument'],'razon-argumentativa':['argument'],'apoyo-argumentativo':['argument'],objecion:['argument'],
 paraverbal:['voice'],inferencia:['processes','implicit'],macroestructura:['macrorules'],contexto:['context','deixis'],
 reflexividad:['position'],persona:['persons'],polifonia:['voices'],'discurso-referido':['voices','coveredQuotes'],
 ethos:['ethos'],genero:['genres'],secuencia:['sequences'],argumentacion:['argument'],dialogo:['dialogue'],
 'descripcion-tramo':['description'],narracion:['narrative'],explicacion:['explanation'],'ley-de-paso':['argument']
};
export const manualSelection=keys=>[...new Set(keys||[])].map(key=>manualPassages[key]).filter(Boolean).join('; ');
export const manualCitation=keys=>keys?.length?`Apoyo en Calsamiglia y Tusón, Las cosas del decir (2012; páginas del archivo, salvo indicación): ${manualSelection(keys)}. Síntesis y ejemplos propios del curso.`:'';
export function referenceForClass(resource,session){
 if(resource?.id==='calsamiglia'&&classManualSources[session.id])return {...resource,selection:'Consulta opcional. Los apartados que usa esta clase están citados al final de «Teoría».'};
 if(resource?.id==='caldiz'&&session.unit===4)return {...resource,startPage:3,url:resource.url.replace(/#page=\d+$/,'#page=3'),selection:'Consulta opcional para voces y negación: páginas 3 y 5 del archivo, presentación de la polifonía de Ducrot. La teoría de esta clase explica las definiciones necesarias; no se repite la lectura de oralidad.'};
 return resource;
}
