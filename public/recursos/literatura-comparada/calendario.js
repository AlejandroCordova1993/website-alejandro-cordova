// Calendario de las clases que quedan. Para cambiar una fecha, edita solo este archivo.
// «fecha» va en formato año-mes-día. «tema» es el número del tema; «ruta» se usa cuando la clase no abre un tema.
export const sesiones=[
 {fecha:'2027-01-04',tema:9,titulo:'Qué ocurre cuando comprendemos',guia:'Docente',trae:'Los dos cuentos que ya leíste: «La debutante» y «El incidente del Puente del Búho».',hace:'Escribes la página 1 del cuaderno. Tu grupo elige su tema.'},
 {fecha:'2027-01-06',tema:9,titulo:'Cómo se defiende una interpretación',guia:'Docente',trae:'Tu página 1 y los dos cuentos.',hace:'Escribes la página 2 del cuaderno. Tu grupo decide su pregunta, una fuente académica y una obra.'},
 {fecha:'2027-01-11',tema:12,titulo:'Taller con un cuento conocido y revisión de esquemas',guia:'Taller',trae:'«La debutante» y el esquema de una página de tu grupo. No hay lectura nueva.',hace:'Lees el mismo cuento de dos maneras y escribes una página. Después, el docente revisa el esquema con cada grupo.'},
 {fecha:'2027-01-13',tema:10,titulo:'Clase del grupo 1',guia:'Grupo 1',trae:'Tu cuaderno.',hace:'Haces la actividad del grupo y escribes una página.'},
 {fecha:'2027-01-18',tema:11,titulo:'Clase del grupo 2',guia:'Grupo 2',trae:'Tu cuaderno.',hace:'Haces la actividad del grupo y escribes una página.'},
 {fecha:'2027-01-20',tema:13,titulo:'Clase del grupo 3',guia:'Grupo 3',trae:'Tu cuaderno.',hace:'Haces la actividad del grupo y escribes una página.'},
 {fecha:'2027-01-25',tema:14,titulo:'Clase del grupo 4',guia:'Grupo 4',trae:'Tu cuaderno.',hace:'Haces la actividad del grupo y escribes una página.'},
 {fecha:'2027-01-27',tema:15,tambien:16,titulo:'Clase del grupo 5',guia:'Grupo 5',trae:'Tu cuaderno.',hace:'Haces la actividad del grupo y escribes una página.'},
 {fecha:'2027-02-01',tema:16,titulo:'Taller de temas que viajan',guia:'Taller',trae:'Tu cuaderno.',hace:'Sigues un tema en dos obras y escribes una página. Si quedó una exposición pendiente, se da este día.'},
 {fecha:'2027-02-03',ruta:'#comparacion',titulo:'Taller de la comparación final',guia:'Taller',trae:'Tu cuaderno y las dos obras que piensas comparar.',hace:'Escribes tu pregunta y eliges los pasajes.'},
 {fecha:'2027-02-10',ruta:'#comparacion',titulo:'Ensayo de la comparación final',guia:'Taller',trae:'Tu pregunta y tus pasajes.',hace:'Escribes un párrafo completo y lo revisas con otra persona.'},
 {fecha:'2027-02-15',ruta:'#comparacion',titulo:'Comparación final',guia:'Evaluación',trae:'Tu cuaderno y las dos obras.',hace:'Escribes tu comparación en clase.',aviso:'Será entre el 15 y el 19 de febrero. El docente confirma el día.'}
];
export const hoyISO=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const proximaSesion=(hoy=hoyISO())=>sesiones.find(s=>s.fecha>=hoy)||null;
// Clase propia del tema: tiene prioridad sobre la clase en la que solo se menciona.
export const sesionPrincipal=n=>sesiones.find(s=>s.tema===n)||sesiones.find(s=>s.tambien===n);
export const sesionesDelTema=n=>sesiones.filter(s=>s.tema===n||s.tambien===n);
export const rutaSesion=s=>s.ruta||'#tema/'+s.tema;
const partes=iso=>{const [y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d);};
export const fechaLarga=iso=>partes(iso).toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});
export const fechaCorta=iso=>partes(iso).toLocaleDateString('es',{day:'numeric',month:'short'}).replace('.','');
