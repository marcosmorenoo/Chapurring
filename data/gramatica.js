// Chapurring · píldoras de gramática A0–A1. Cada una: explicación breve + ejercicios.
// Tipos: orden = ordenar las palabras; hueco = escribir lo que falta (a = respuestas válidas).
window.GRAMATICA = [
{id:'zijn', nivel:'A0', titulo:'Pronombres y el verbo zijn (ser/estar)',
 texto:`<p><b>zijn</b> vale para <i>ser</i> y para <i>estar</i>. Es irregular:</p>
<table><tr><td>ik <b>ben</b></td><td>wij/we <b>zijn</b></td></tr><tr><td>jij/je <b>bent</b></td><td>jullie <b>zijn</b></td></tr><tr><td>u <b>bent</b></td><td>zij/ze <b>zijn</b></td></tr><tr><td>hij/zij/het <b>is</b></td><td></td></tr></table>
<p><b>u</b> es el usted educado. <b>je</b>, <b>we</b> y <b>ze</b> son las formas cortas, las más habladas.</p>`,
 ej:[
 {t:'hueco', es:'Estoy cansado.', q:'Ik ___ moe.', a:['ben'], pista:'Con ik, zijn es irregular: termina en -n.'},
 {t:'hueco', es:'Ella es mi hermana.', q:'Zij ___ mijn zus.', a:['is'], pista:'Hij, zij y het usan la misma forma corta.'},
 {t:'hueco', es:'¿Estás en casa?', q:'___ je thuis?', a:['ben'], pista:'En la pregunta el verbo va primero; con je la -t desaparece.'},
 {t:'hueco', es:'Estamos listos.', q:'We ___ klaar.', a:['zijn'], pista:'Plural: igual que el infinitivo.'},
 {t:'orden', es:'Tú eres mi amigo.', nl:'Jij bent mijn vriend', pista:'Sujeto, verbo y después el resto.'},
 {t:'orden', es:'¿Es usted el señor De Vries?', nl:'Bent u meneer De Vries', pista:'En la pregunta, el verbo empieza la frase.'}]},
{id:'hebben', nivel:'A0', titulo:'El verbo hebben (tener)',
 texto:`<p><b>hebben</b> es <i>tener</i>. También es irregular:</p>
<table><tr><td>ik <b>heb</b></td><td>wij <b>hebben</b></td></tr><tr><td>jij <b>hebt</b></td><td>jullie <b>hebben</b></td></tr><tr><td>u <b>heeft</b> / <b>hebt</b></td><td>zij <b>hebben</b></td></tr><tr><td>hij/zij <b>heeft</b></td><td></td></tr></table>
<p>Ojo: hambre, sed y miedo van con <b>hebben</b>: <i>Ik heb honger</i> (tengo hambre).</p>`,
 ej:[
 {t:'hueco', es:'Tengo una pregunta.', q:'Ik ___ een vraag.', a:['heb'], pista:'Con ik: la raíz sin terminación.'},
 {t:'hueco', es:'Él tiene un perro.', q:'Hij ___ een hond.', a:['heeft'], pista:'La forma de hij es la más irregular: hee-.'},
 {t:'hueco', es:'¿Tienes tiempo?', q:'___ je tijd?', a:['heb'], pista:'Verbo delante de je: se cae la -t.'},
 {t:'hueco', es:'Tenemos hambre.', q:'We ___ honger.', a:['hebben'], pista:'Plural = infinitivo.'},
 {t:'orden', es:'Ella tiene dos hijos.', nl:'Zij heeft twee kinderen', pista:'Sujeto, verbo, complemento.'}]},
{id:'presente', nivel:'A0', titulo:'El presente de los verbos regulares',
 texto:`<p>Quita <b>-en</b> al infinitivo y tienes la raíz: <i>werken → werk</i>.</p>
<table><tr><td>ik <b>werk</b></td><td>wij/jullie/zij <b>werken</b></td></tr><tr><td>jij/u/hij/zij <b>werkt</b></td><td></td></tr></table>
<p>Si el verbo va delante de <b>jij/je</b> (pregunta), se pierde la -t: <i>Werk je?</i></p>
<p>Ortografía: <i>wonen → ik woon</i> (vocal larga, se escribe doble), <i>zitten → ik zit</i> (sin consonante doble al final).</p>`,
 ej:[
 {t:'hueco', es:'Trabajo en Utrecht.', q:'Ik ___ in Utrecht.', a:['werk'], pista:'Ik = raíz, sin terminación.'},
 {t:'hueco', es:'Él vive en Ámsterdam.', q:'Hij ___ in Amsterdam.', a:['woont'], pista:'Raíz de wonen con vocal doble, más -t.'},
 {t:'hueco', es:'¿Dónde vives?', q:'Waar ___ je?', a:['woon'], pista:'El verbo va antes de je: sin -t.'},
 {t:'hueco', es:'Bebemos té.', q:'We ___ thee.', a:['drinken'], pista:'Plural = infinitivo.'},
 {t:'hueco', es:'Ella habla neerlandés.', q:'Zij ___ Nederlands.', a:['spreekt'], pista:'Spreken: vocal larga (ee) y -t.'},
 {t:'orden', es:'¿Lees el periódico?', nl:'Lees je de krant', pista:'Pregunta: verbo primero y sin -t.'}]},
{id:'dehet', nivel:'A0', titulo:'De o het: los dos artículos',
 texto:`<p>Hay dos artículos determinados: <b>de</b> y <b>het</b>. Unas 2 de cada 3 palabras son <b>de</b>.</p>
<ul><li>Siempre <b>de</b>: todos los plurales (<i>de huizen</i>) y las personas de género masculino o femenino (<i>de man, de vrouw</i>).</li>
<li>Siempre <b>het</b>: los diminutivos en -je (<i>het meisje</i>) y los infinitivos usados como nombre (<i>het eten</i>).</li></ul>
<p>Para el resto no hay regla fiable: aprende cada palabra con su artículo. El indeterminado es siempre <b>een</b>.</p>`,
 ej:[
 {t:'hueco', es:'la casa', q:'___ huis', a:['het'], pista:'Es una de las palabras het más frecuentes.'},
 {t:'hueco', es:'las casas', q:'___ huizen', a:['de'], pista:'Todos los plurales llevan el mismo artículo.'},
 {t:'hueco', es:'la chica', q:'___ meisje', a:['het'], pista:'Termina en -je: es un diminutivo.'},
 {t:'hueco', es:'la mesa', q:'___ tafel', a:['de'], pista:'Es del grupo mayoritario.'},
 {t:'hueco', es:'el niño', q:'___ kind', a:['het'], pista:'Excepción: aunque es persona, es neutro.'},
 {t:'hueco', es:'la comida (el comer)', q:'___ eten', a:['het'], pista:'Infinitivo usado como nombre.'}]},
{id:'plural', nivel:'A0', titulo:'El plural: -en y -s',
 texto:`<p>La mayoría añade <b>-en</b>: <i>boek → boeken</i>.</p>
<p>Añaden <b>-s</b> las palabras que acaban en -el, -em, -en, -er, -je: <i>tafel → tafels, vader → vaders, meisje → meisjes</i>. Las que acaban en vocal suelen llevar <b>'s</b>: <i>auto → auto's</i>.</p>
<p>Ortografía: <i>huis → huizen</i> (s→z), <i>brief → brieven</i> (f→v), <i>straat → straten</i>, <i>les → lessen</i>.</p>`,
 ej:[
 {t:'hueco', es:'los libros', q:'de ___', a:['boeken'], pista:'Plural más común: -en.'},
 {t:'hueco', es:'las mesas', q:'de ___', a:['tafels'], pista:'Termina en -el.'},
 {t:'hueco', es:'los coches', q:'de ___', a:["auto's"], pista:"Termina en vocal: apóstrofo y s."},
 {t:'hueco', es:'las casas', q:'de ___', a:['huizen'], pista:'La s se convierte en z.'},
 {t:'hueco', es:'las calles', q:'de ___', a:['straten'], pista:'Al añadir sílaba, la vocal larga se escribe sencilla.'}]},
{id:'v2', nivel:'A1', titulo:'El verbo en segunda posición (V2)',
 texto:`<p>En la frase principal, el verbo conjugado va <b>siempre en la posición 2</b>.</p>
<p>Si la frase empieza por otra cosa que no sea el sujeto (tiempo, lugar…), el sujeto pasa detrás del verbo:</p>
<p><i>Ik ga morgen naar school.</i><br><i><b>Morgen ga ik</b> naar school.</i> (no <s>Morgen ik ga</s>)</p>
<p>La posición 1 puede ser larga: <i>Volgende week maandag</i> <b>werk</b> <i>ik thuis.</i></p>`,
 ej:[
 {t:'orden', es:'Mañana voy al colegio.', nl:'Morgen ga ik naar school', pista:'Empieza por el tiempo; el verbo, segundo; el sujeto, detrás.'},
 {t:'orden', es:'Hoy trabajo en casa.', nl:'Vandaag werk ik thuis', pista:'Posición 1: vandaag. Posición 2: el verbo.'},
 {t:'orden', es:'En Ámsterdam llueve mucho.', nl:'In Amsterdam regent het veel', pista:'Lugar primero, luego verbo, luego het.'},
 {t:'orden', es:'Esta noche comemos pescado.', nl:'Vanavond eten we vis', pista:'Tiempo, verbo, sujeto.'},
 {t:'hueco', es:'El sábado duermo mucho.', q:'Zaterdag ___ ik lang.', a:['slaap'], pista:'El verbo va justo después de zaterdag.'},
 {t:'orden', es:'Ahora no tengo tiempo.', nl:'Nu heb ik geen tijd', pista:'Nu ocupa la posición 1.'}]},
{id:'preguntas', nivel:'A1', titulo:'Hacer preguntas',
 texto:`<p><b>Pregunta de sí/no:</b> el verbo va primero. <i>Woon je hier?</i></p>
<p><b>Con palabra interrogativa:</b> la palabra, el verbo y el sujeto. <i>Waar woon je?</i></p>
<p>wat (qué), wie (quién), waar (dónde), wanneer (cuándo), waarom (por qué), hoe (cómo), hoeveel (cuánto), welk/welke (cuál).</p>`,
 ej:[
 {t:'orden', es:'¿Dónde vives?', nl:'Waar woon je', pista:'Interrogativo, verbo (sin -t ante je), sujeto.'},
 {t:'orden', es:'¿Hablas neerlandés?', nl:'Spreek je Nederlands', pista:'Sí/no: el verbo empieza.'},
 {t:'orden', es:'¿Cuándo viene el tren?', nl:'Wanneer komt de trein', pista:'Wanneer, verbo, sujeto.'},
 {t:'hueco', es:'¿Cuánto cuesta esto?', q:'___ kost dit?', a:['hoeveel'], pista:'Palabra para cantidades.'},
 {t:'hueco', es:'¿Por qué te ríes?', q:'___ lach je?', a:['waarom'], pista:'Pregunta por la causa.'}]},
{id:'niet-geen', nivel:'A1', titulo:'Negar: niet o geen',
 texto:`<p><b>geen</b> niega un sustantivo con <i>een</i> o sin artículo: <i>Ik heb een auto → Ik heb <b>geen</b> auto.</i> <i>Ik drink koffie → Ik drink <b>geen</b> koffie.</i></p>
<p><b>niet</b> niega todo lo demás: verbos, adjetivos, nombres con de/het: <i>Ik werk <b>niet</b>.</i> <i>Het is <b>niet</b> duur.</i></p>
<p>Posición: <b>niet</b> suele ir al final de la frase simple, pero antes de adjetivos, preposiciones y verbos separables.</p>`,
 ej:[
 {t:'hueco', es:'No tengo tiempo.', q:'Ik heb ___ tijd.', a:['geen'], pista:'Niega un sustantivo sin artículo.'},
 {t:'hueco', es:'No es caro.', q:'Het is ___ duur.', a:['niet'], pista:'Niega un adjetivo.'},
 {t:'hueco', es:'No bebo leche.', q:'Ik drink ___ melk.', a:['geen'], pista:'Melk va sin artículo.'},
 {t:'hueco', es:'Hoy no trabajo.', q:'Vandaag werk ik ___.', a:['niet'], pista:'Niega el verbo: al final.'},
 {t:'orden', es:'No lo sé.', nl:'Ik weet het niet', pista:'Niet va al final, después de het.'},
 {t:'orden', es:'No tengo coche.', nl:'Ik heb geen auto', pista:'Geen sustituye a een.'}]},
{id:'separables', nivel:'A1', titulo:'Verbos separables',
 texto:`<p>Muchos verbos llevan una partícula delante: <i>op·staan, af·spreken, mee·nemen</i>.</p>
<p>En el presente, el verbo va en posición 2 y la <b>partícula se va al final</b>:</p>
<p><i>Ik <b>sta</b> om zeven uur <b>op</b>.</i> · <i>We <b>spreken</b> morgen <b>af</b>.</i></p>
<p>En infinitivo (con modales) vuelven a unirse: <i>Ik moet vroeg <b>opstaan</b>.</i></p>`,
 ej:[
 {t:'orden', es:'Me levanto a las siete.', nl:'Ik sta om zeven uur op', pista:'Op se va al final.'},
 {t:'orden', es:'Quedamos mañana.', nl:'We spreken morgen af', pista:'Spreken en posición 2, af al final.'},
 {t:'orden', es:'Te llamo mañana.', nl:'Ik bel je morgen op', pista:'Opbellen: bel en posición 2, op al final.'},
 {t:'hueco', es:'Llévate un abrigo.', q:'Neem een jas ___.', a:['mee'], pista:'Meenemen: la partícula al final.'},
 {t:'hueco', es:'El tren llega a las diez.', q:'De trein komt om tien uur ___.', a:['aan'], pista:'Aankomen.'},
 {t:'orden', es:'Tengo que levantarme temprano.', nl:'Ik moet vroeg opstaan', pista:'Con moeten, el infinitivo junto va al final.'}]},
{id:'modales', nivel:'A1', titulo:'Verbos modales: willen, kunnen, moeten, mogen',
 texto:`<p>El modal se conjuga en posición 2 y el otro verbo va <b>al final, en infinitivo</b>:</p>
<p><i>Ik <b>wil</b> koffie <b>drinken</b>.</i> · <i>Kun je me <b>helpen</b>?</i></p>
<table><tr><td>ik/jij/hij</td><td><b>wil</b> (jij wilt)</td><td><b>kan</b> (jij kunt/kan)</td><td><b>moet</b></td><td><b>mag</b></td></tr><tr><td>plural</td><td>willen</td><td>kunnen</td><td>moeten</td><td>mogen</td></tr></table>`,
 ej:[
 {t:'orden', es:'Quiero beber café.', nl:'Ik wil koffie drinken', pista:'Modal segundo, infinitivo al final.'},
 {t:'orden', es:'Tengo que trabajar mañana.', nl:'Ik moet morgen werken', pista:'Werken va al final.'},
 {t:'orden', es:'¿Puedes ayudarme?', nl:'Kun je me helpen', pista:'Pregunta: modal primero, infinitivo al final.'},
 {t:'hueco', es:'¿Puedo pasar?', q:'___ ik binnenkomen?', a:['mag'], pista:'Permiso, no capacidad.'},
 {t:'hueco', es:'Él quiere dormir.', q:'Hij ___ slapen.', a:['wil'], pista:'Willen con hij, sin -t.'}]},
{id:'posesivos', nivel:'A1', titulo:'Posesivos',
 texto:`<table><tr><td><b>mijn</b> mi</td><td><b>ons/onze</b> nuestro</td></tr><tr><td><b>jouw/je</b> tu</td><td><b>jullie</b> vuestro</td></tr><tr><td><b>uw</b> su (usted)</td><td><b>hun</b> su (de ellos)</td></tr><tr><td><b>zijn</b> su (de él), <b>haar</b> su (de ella)</td><td></td></tr></table>
<p><b>ons</b> con palabras het en singular (<i>ons huis</i>), <b>onze</b> con palabras de y plurales (<i>onze auto</i>).</p>`,
 ej:[
 {t:'hueco', es:'nuestra casa', q:'___ huis', a:['ons'], pista:'Huis es het.'},
 {t:'hueco', es:'nuestro coche', q:'___ auto', a:['onze'], pista:'Auto es de.'},
 {t:'hueco', es:'su (de ella) hermano', q:'___ broer', a:['haar'], pista:'Posesivo de zij.'},
 {t:'hueco', es:'su (de ellos) casa', q:'___ huis', a:['hun'], pista:'Posesivo de zij plural.'},
 {t:'orden', es:'Mi nombre es Marcos.', nl:'Mijn naam is Marcos', pista:'Posesivo, nombre, verbo.'}]},
{id:'hora', nivel:'A1', titulo:'Decir la hora',
 texto:`<p><i>Het is drie uur</i> (son las tres). <i>kwart over drie</i> (3:15), <i>kwart voor vier</i> (3:45).</p>
<p>Ojo con <b>half</b>: se cuenta hacia la hora siguiente. <i>half vier</i> = las <b>tres</b> y media.</p>
<p>Minutos: <i>tien over drie</i> (3:10), <i>tien voor half vier</i> (3:20), <i>vijf over half vier</i> (3:35).</p>`,
 ej:[
 {t:'hueco', es:'Son las dos y media.', q:'Het is half ___.', a:['drie'], pista:'Half mira a la hora siguiente.'},
 {t:'hueco', es:'Son las cuatro y cuarto.', q:'Het is kwart ___ vier.', a:['over'], pista:'Pasado de la hora.'},
 {t:'hueco', es:'Son las nueve menos cuarto.', q:'Het is kwart ___ negen.', a:['voor'], pista:'Antes de la hora.'},
 {t:'hueco', es:'Son las doce.', q:'Het is twaalf ___.', a:['uur'], pista:'La palabra para "en punto".'}]}
];

// Pares mínimos: las vocales que más cuestan a un hispanohablante.
window.PARES = [
 {regla:'a / aa', p:[['man','hombre','maan','luna'],['tak','rama','taak','tarea'],['hal','vestíbulo','haal','(yo) recojo'],['mat','esterilla','maat','talla'],['stad','ciudad','staat','estado']]},
 {regla:'e / ee', p:[['pen','boli','peen','zanahoria'],['wet','ley','weet','(yo) sé'],['hel','infierno','heel','muy'],['vel','hoja','veel','mucho'],['spel','juego','speel','(yo) juego']]},
 {regla:'o / oo', p:[['bom','bomba','boom','árbol'],['zon','sol','zoon','hijo'],['bot','hueso','boot','barco'],['kop','taza','koop','(yo) compro'],['pot','tarro','poot','pata']]},
 {regla:'i / ie', p:[['lid','miembro','lied','canción'],['zit','(yo) me siento','ziet','(él) ve'],['lip','labio','liep','caminó'],['wit','blanco','wiet','marihuana']]},
 {regla:'uu / oe', p:[['buur','vecino','boer','granjero'],['muur','pared','moer','tuerca'],['vuur','fuego','voer','pienso'],['uur','hora','oer','primitivo']]},
 {regla:'ui / ij', p:[['ruik','(yo) huelo','rijk','rico'],['buil','chichón','bijl','hacha'],['luik','escotilla','lijk','cadáver']]},
 {regla:'eu / uu', p:[['deur','puerta','duur','caro'],['beurt','turno','buurt','barrio'],['keur','sello de calidad','kuur','tratamiento']]}
];
