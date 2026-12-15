// Chapurring · píldoras de gramática A0–A1. Cada una: explicación breve + ejercicios.
// Tipos: orden = ordenar las palabras; hueco = escribir lo que falta (a = respuestas válidas).
// Campos en español: titulo, texto, es, pista. En inglés: titulo_en, texto_en, en, pista_en.
window.GRAMATICA = [
{id:'zijn', nivel:'A0', titulo:'Pronombres y el verbo zijn (ser/estar)', titulo_en:'Pronouns and the verb zijn (to be)',
 texto:`<p><b>zijn</b> vale para <i>ser</i> y para <i>estar</i>. Es irregular:</p>
<table><tr><td>ik <b>ben</b></td><td>wij/we <b>zijn</b></td></tr><tr><td>jij/je <b>bent</b></td><td>jullie <b>zijn</b></td></tr><tr><td>u <b>bent</b></td><td>zij/ze <b>zijn</b></td></tr><tr><td>hij/zij/het <b>is</b></td><td></td></tr></table>
<p><b>u</b> es el usted educado. <b>je</b>, <b>we</b> y <b>ze</b> son las formas cortas, las más habladas.</p>`,
 texto_en:`<p><b>zijn</b> means <i>to be</i>. It is irregular:</p>
<table><tr><td>ik <b>ben</b></td><td>wij/we <b>zijn</b></td></tr><tr><td>jij/je <b>bent</b></td><td>jullie <b>zijn</b></td></tr><tr><td>u <b>bent</b></td><td>zij/ze <b>zijn</b></td></tr><tr><td>hij/zij/het <b>is</b></td><td></td></tr></table>
<p><b>u</b> is the polite "you". <b>je</b>, <b>we</b> and <b>ze</b> are the short forms, the ones most used in speech.</p>`,
 ej:[
 {t:'hueco', es:'Estoy cansado.', en:"I'm tired.", q:'Ik ___ moe.', a:['ben'], pista:'Con ik, zijn es irregular: termina en -n.', pista_en:'With ik, zijn is irregular: it ends in -n.'},
 {t:'hueco', es:'Ella es mi hermana.', en:'She is my sister.', q:'Zij ___ mijn zus.', a:['is'], pista:'Hij, zij y het usan la misma forma corta.', pista_en:'Hij, zij and het share the same short form.'},
 {t:'hueco', es:'¿Estás en casa?', en:'Are you at home?', q:'___ je thuis?', a:['ben'], pista:'En la pregunta el verbo va primero; con je la -t desaparece.', pista_en:'In a question the verb comes first; before je the -t drops.'},
 {t:'hueco', es:'Estamos listos.', en:"We're ready.", q:'We ___ klaar.', a:['zijn'], pista:'Plural: igual que el infinitivo.', pista_en:'Plural: same as the infinitive.'},
 {t:'orden', es:'Tú eres mi amigo.', en:'You are my friend.', nl:'Jij bent mijn vriend', pista:'Sujeto, verbo y después el resto.', pista_en:'Subject, verb, then the rest.'},
 {t:'orden', es:'¿Es usted el señor De Vries?', en:'Are you Mr De Vries?', nl:'Bent u meneer De Vries', pista:'En la pregunta, el verbo empieza la frase.', pista_en:'In a question, the verb starts the sentence.'}]},
{id:'hebben', nivel:'A0', titulo:'El verbo hebben (tener)', titulo_en:'The verb hebben (to have)',
 texto:`<p><b>hebben</b> es <i>tener</i>. También es irregular:</p>
<table><tr><td>ik <b>heb</b></td><td>wij <b>hebben</b></td></tr><tr><td>jij <b>hebt</b></td><td>jullie <b>hebben</b></td></tr><tr><td>u <b>heeft</b> / <b>hebt</b></td><td>zij <b>hebben</b></td></tr><tr><td>hij/zij <b>heeft</b></td><td></td></tr></table>
<p>Ojo: hambre, sed y miedo van con <b>hebben</b>: <i>Ik heb honger</i> (tengo hambre).</p>`,
 texto_en:`<p><b>hebben</b> means <i>to have</i>. It is irregular too:</p>
<table><tr><td>ik <b>heb</b></td><td>wij <b>hebben</b></td></tr><tr><td>jij <b>hebt</b></td><td>jullie <b>hebben</b></td></tr><tr><td>u <b>heeft</b> / <b>hebt</b></td><td>zij <b>hebben</b></td></tr><tr><td>hij/zij <b>heeft</b></td><td></td></tr></table>
<p>Note: hunger and thirst go with <b>hebben</b>: <i>Ik heb honger</i> (I'm hungry, literally "I have hunger").</p>`,
 ej:[
 {t:'hueco', es:'Tengo una pregunta.', en:'I have a question.', q:'Ik ___ een vraag.', a:['heb'], pista:'Con ik: la raíz sin terminación.', pista_en:'With ik: the stem, no ending.'},
 {t:'hueco', es:'Él tiene un perro.', en:'He has a dog.', q:'Hij ___ een hond.', a:['heeft'], pista:'La forma de hij es la más irregular: hee-.', pista_en:'The hij form is the most irregular: hee-.'},
 {t:'hueco', es:'¿Tienes tiempo?', en:'Do you have time?', q:'___ je tijd?', a:['heb'], pista:'Verbo delante de je: se cae la -t.', pista_en:'Verb before je: the -t drops.'},
 {t:'hueco', es:'Tenemos hambre.', en:"We're hungry.", q:'We ___ honger.', a:['hebben'], pista:'Plural = infinitivo.', pista_en:'Plural = infinitive.'},
 {t:'orden', es:'Ella tiene dos hijos.', en:'She has two children.', nl:'Zij heeft twee kinderen', pista:'Sujeto, verbo, complemento.', pista_en:'Subject, verb, object.'}]},
{id:'presente', nivel:'A0', titulo:'El presente de los verbos regulares', titulo_en:'Present tense of regular verbs',
 texto:`<p>Quita <b>-en</b> al infinitivo y tienes la raíz: <i>werken → werk</i>.</p>
<table><tr><td>ik <b>werk</b></td><td>wij/jullie/zij <b>werken</b></td></tr><tr><td>jij/u/hij/zij <b>werkt</b></td><td></td></tr></table>
<p>Si el verbo va delante de <b>jij/je</b> (pregunta), se pierde la -t: <i>Werk je?</i></p>
<p>Ortografía: <i>wonen → ik woon</i> (vocal larga, se escribe doble), <i>zitten → ik zit</i> (sin consonante doble al final).</p>`,
 texto_en:`<p>Remove <b>-en</b> from the infinitive to get the stem: <i>werken → werk</i>.</p>
<table><tr><td>ik <b>werk</b></td><td>wij/jullie/zij <b>werken</b></td></tr><tr><td>jij/u/hij/zij <b>werkt</b></td><td></td></tr></table>
<p>When the verb comes before <b>jij/je</b> (a question), the -t drops: <i>Werk je?</i></p>
<p>Spelling: <i>wonen → ik woon</i> (long vowel, written double), <i>zitten → ik zit</i> (no double consonant at the end).</p>`,
 ej:[
 {t:'hueco', es:'Trabajo en Utrecht.', en:'I work in Utrecht.', q:'Ik ___ in Utrecht.', a:['werk'], pista:'Ik = raíz, sin terminación.', pista_en:'Ik = stem, no ending.'},
 {t:'hueco', es:'Él vive en Ámsterdam.', en:'He lives in Amsterdam.', q:'Hij ___ in Amsterdam.', a:['woont'], pista:'Raíz de wonen con vocal doble, más -t.', pista_en:'Stem of wonen with a double vowel, plus -t.'},
 {t:'hueco', es:'¿Dónde vives?', en:'Where do you live?', q:'Waar ___ je?', a:['woon'], pista:'El verbo va antes de je: sin -t.', pista_en:'The verb comes before je: no -t.'},
 {t:'hueco', es:'Bebemos té.', en:'We drink tea.', q:'We ___ thee.', a:['drinken'], pista:'Plural = infinitivo.', pista_en:'Plural = infinitive.'},
 {t:'hueco', es:'Ella habla neerlandés.', en:'She speaks Dutch.', q:'Zij ___ Nederlands.', a:['spreekt'], pista:'Spreken: vocal larga (ee) y -t.', pista_en:'Spreken: long vowel (ee) and -t.'},
 {t:'orden', es:'¿Lees el periódico?', en:'Do you read the newspaper?', nl:'Lees je de krant', pista:'Pregunta: verbo primero y sin -t.', pista_en:'Question: verb first, no -t.'}]},
{id:'dehet', nivel:'A0', titulo:'De o het: los dos artículos', titulo_en:'De or het: the two articles',
 texto:`<p>Hay dos artículos determinados: <b>de</b> y <b>het</b>. Unas 2 de cada 3 palabras son <b>de</b>.</p>
<ul><li>Siempre <b>de</b>: todos los plurales (<i>de huizen</i>) y las personas de género masculino o femenino (<i>de man, de vrouw</i>).</li>
<li>Siempre <b>het</b>: los diminutivos en -je (<i>het meisje</i>) y los infinitivos usados como nombre (<i>het eten</i>).</li></ul>
<p>Para el resto no hay regla fiable: aprende cada palabra con su artículo. El indeterminado es siempre <b>een</b>.</p>`,
 texto_en:`<p>There are two words for "the": <b>de</b> and <b>het</b>. About 2 in 3 nouns take <b>de</b>.</p>
<ul><li>Always <b>de</b>: all plurals (<i>de huizen</i>) and male or female people (<i>de man, de vrouw</i>).</li>
<li>Always <b>het</b>: diminutives in -je (<i>het meisje</i>) and infinitives used as nouns (<i>het eten</i>).</li></ul>
<p>For the rest there's no reliable rule: learn each noun with its article. "A/an" is always <b>een</b>.</p>`,
 ej:[
 {t:'hueco', es:'la casa', en:'the house', q:'___ huis', a:['het'], pista:'Es una de las palabras het más frecuentes.', pista_en:'One of the most common het words.'},
 {t:'hueco', es:'las casas', en:'the houses', q:'___ huizen', a:['de'], pista:'Todos los plurales llevan el mismo artículo.', pista_en:'All plurals take the same article.'},
 {t:'hueco', es:'la chica', en:'the girl', q:'___ meisje', a:['het'], pista:'Termina en -je: es un diminutivo.', pista_en:'It ends in -je: a diminutive.'},
 {t:'hueco', es:'la mesa', en:'the table', q:'___ tafel', a:['de'], pista:'Es del grupo mayoritario.', pista_en:'It belongs to the larger group.'},
 {t:'hueco', es:'el niño', en:'the child', q:'___ kind', a:['het'], pista:'Excepción: aunque es persona, es neutro.', pista_en:'Exception: a person, but neuter.'},
 {t:'hueco', es:'la comida (el comer)', en:'the food (eating)', q:'___ eten', a:['het'], pista:'Infinitivo usado como nombre.', pista_en:'An infinitive used as a noun.'}]},
{id:'plural', nivel:'A0', titulo:'El plural: -en y -s', titulo_en:'Plurals: -en and -s',
 texto:`<p>La mayoría añade <b>-en</b>: <i>boek → boeken</i>.</p>
<p>Añaden <b>-s</b> las palabras que acaban en -el, -em, -en, -er, -je: <i>tafel → tafels, vader → vaders, meisje → meisjes</i>. Las que acaban en vocal suelen llevar <b>'s</b>: <i>auto → auto's</i>.</p>
<p>Ortografía: <i>huis → huizen</i> (s→z), <i>brief → brieven</i> (f→v), <i>straat → straten</i>, <i>les → lessen</i>.</p>`,
 texto_en:`<p>Most nouns add <b>-en</b>: <i>boek → boeken</i>.</p>
<p>Nouns ending in -el, -em, -en, -er, -je add <b>-s</b>: <i>tafel → tafels, vader → vaders, meisje → meisjes</i>. Nouns ending in a vowel usually take <b>'s</b>: <i>auto → auto's</i>.</p>
<p>Spelling: <i>huis → huizen</i> (s→z), <i>brief → brieven</i> (f→v), <i>straat → straten</i>, <i>les → lessen</i>.</p>`,
 ej:[
 {t:'hueco', es:'los libros', en:'the books', q:'de ___', a:['boeken'], pista:'Plural más común: -en.', pista_en:'Most common plural: -en.'},
 {t:'hueco', es:'las mesas', en:'the tables', q:'de ___', a:['tafels'], pista:'Termina en -el.', pista_en:'It ends in -el.'},
 {t:'hueco', es:'los coches', en:'the cars', q:'de ___', a:["auto's"], pista:"Termina en vocal: apóstrofo y s.", pista_en:"Ends in a vowel: apostrophe and s."},
 {t:'hueco', es:'las casas', en:'the houses', q:'de ___', a:['huizen'], pista:'La s se convierte en z.', pista_en:'The s becomes z.'},
 {t:'hueco', es:'las calles', en:'the streets', q:'de ___', a:['straten'], pista:'Al añadir sílaba, la vocal larga se escribe sencilla.', pista_en:'With an extra syllable, the long vowel is written single.'}]},
{id:'v2', nivel:'A1', titulo:'El verbo en segunda posición (V2)', titulo_en:'The verb in second position (V2)',
 texto:`<p>En la frase principal, el verbo conjugado va <b>siempre en la posición 2</b>.</p>
<p>Si la frase empieza por otra cosa que no sea el sujeto (tiempo, lugar…), el sujeto pasa detrás del verbo:</p>
<p><i>Ik ga morgen naar school.</i><br><i><b>Morgen ga ik</b> naar school.</i> (no <s>Morgen ik ga</s>)</p>
<p>La posición 1 puede ser larga: <i>Volgende week maandag</i> <b>werk</b> <i>ik thuis.</i></p>`,
 texto_en:`<p>In a main clause, the conjugated verb is <b>always in position 2</b>.</p>
<p>If the sentence starts with something other than the subject (time, place…), the subject moves behind the verb:</p>
<p><i>Ik ga morgen naar school.</i><br><i><b>Morgen ga ik</b> naar school.</i> (not <s>Morgen ik ga</s>)</p>
<p>Position 1 can be long: <i>Volgende week maandag</i> <b>werk</b> <i>ik thuis.</i></p>`,
 ej:[
 {t:'orden', es:'Mañana voy al colegio.', en:"Tomorrow I'm going to school.", nl:'Morgen ga ik naar school', pista:'Empieza por el tiempo; el verbo, segundo; el sujeto, detrás.', pista_en:'Start with the time; verb second; subject after it.'},
 {t:'orden', es:'Hoy trabajo en casa.', en:"Today I'm working from home.", nl:'Vandaag werk ik thuis', pista:'Posición 1: vandaag. Posición 2: el verbo.', pista_en:'Position 1: vandaag. Position 2: the verb.'},
 {t:'orden', es:'En Ámsterdam llueve mucho.', en:'In Amsterdam it rains a lot.', nl:'In Amsterdam regent het veel', pista:'Lugar primero, luego verbo, luego het.', pista_en:'Place first, then verb, then het.'},
 {t:'orden', es:'Esta noche comemos pescado.', en:"Tonight we're having fish.", nl:'Vanavond eten we vis', pista:'Tiempo, verbo, sujeto.', pista_en:'Time, verb, subject.'},
 {t:'hueco', es:'El sábado duermo mucho.', en:'On Saturday I sleep in.', q:'Zaterdag ___ ik lang.', a:['slaap'], pista:'El verbo va justo después de zaterdag.', pista_en:'The verb comes right after zaterdag.'},
 {t:'orden', es:'Ahora no tengo tiempo.', en:"I don't have time now.", nl:'Nu heb ik geen tijd', pista:'Nu ocupa la posición 1.', pista_en:'Nu takes position 1.'}]},
{id:'preguntas', nivel:'A1', titulo:'Hacer preguntas', titulo_en:'Asking questions',
 texto:`<p><b>Pregunta de sí/no:</b> el verbo va primero. <i>Woon je hier?</i></p>
<p><b>Con palabra interrogativa:</b> la palabra, el verbo y el sujeto. <i>Waar woon je?</i></p>
<p>wat (qué), wie (quién), waar (dónde), wanneer (cuándo), waarom (por qué), hoe (cómo), hoeveel (cuánto), welk/welke (cuál).</p>`,
 texto_en:`<p><b>Yes/no question:</b> the verb comes first. <i>Woon je hier?</i></p>
<p><b>With a question word:</b> question word, verb, subject. <i>Waar woon je?</i></p>
<p>wat (what), wie (who), waar (where), wanneer (when), waarom (why), hoe (how), hoeveel (how much/many), welk/welke (which).</p>`,
 ej:[
 {t:'orden', es:'¿Dónde vives?', en:'Where do you live?', nl:'Waar woon je', pista:'Interrogativo, verbo (sin -t ante je), sujeto.', pista_en:'Question word, verb (no -t before je), subject.'},
 {t:'orden', es:'¿Hablas neerlandés?', en:'Do you speak Dutch?', nl:'Spreek je Nederlands', pista:'Sí/no: el verbo empieza.', pista_en:'Yes/no: the verb starts.'},
 {t:'orden', es:'¿Cuándo viene el tren?', en:'When is the train coming?', nl:'Wanneer komt de trein', pista:'Wanneer, verbo, sujeto.', pista_en:'Wanneer, verb, subject.'},
 {t:'hueco', es:'¿Cuánto cuesta esto?', en:'How much does this cost?', q:'___ kost dit?', a:['hoeveel'], pista:'Palabra para cantidades.', pista_en:'The word for amounts.'},
 {t:'hueco', es:'¿Por qué te ríes?', en:'Why are you laughing?', q:'___ lach je?', a:['waarom'], pista:'Pregunta por la causa.', pista_en:'Asks for the reason.'}]},
{id:'niet-geen', nivel:'A1', titulo:'Negar: niet o geen', titulo_en:'Negation: niet or geen',
 texto:`<p><b>geen</b> niega un sustantivo con <i>een</i> o sin artículo: <i>Ik heb een auto → Ik heb <b>geen</b> auto.</i> <i>Ik drink koffie → Ik drink <b>geen</b> koffie.</i></p>
<p><b>niet</b> niega todo lo demás: verbos, adjetivos, nombres con de/het: <i>Ik werk <b>niet</b>.</i> <i>Het is <b>niet</b> duur.</i></p>
<p>Posición: <b>niet</b> suele ir al final de la frase simple, pero antes de adjetivos, preposiciones y verbos separables.</p>`,
 texto_en:`<p><b>geen</b> negates a noun with <i>een</i> or with no article: <i>Ik heb een auto → Ik heb <b>geen</b> auto.</i> <i>Ik drink koffie → Ik drink <b>geen</b> koffie.</i></p>
<p><b>niet</b> negates everything else: verbs, adjectives, nouns with de/het: <i>Ik werk <b>niet</b>.</i> <i>Het is <b>niet</b> duur.</i></p>
<p>Position: <b>niet</b> usually goes at the end of a simple sentence, but before adjectives, prepositions and separable particles.</p>`,
 ej:[
 {t:'hueco', es:'No tengo tiempo.', en:"I don't have time.", q:'Ik heb ___ tijd.', a:['geen'], pista:'Niega un sustantivo sin artículo.', pista_en:'It negates a noun with no article.'},
 {t:'hueco', es:'No es caro.', en:"It isn't expensive.", q:'Het is ___ duur.', a:['niet'], pista:'Niega un adjetivo.', pista_en:'It negates an adjective.'},
 {t:'hueco', es:'No bebo leche.', en:"I don't drink milk.", q:'Ik drink ___ melk.', a:['geen'], pista:'Melk va sin artículo.', pista_en:'Melk has no article.'},
 {t:'hueco', es:'Hoy no trabajo.', en:"I'm not working today.", q:'Vandaag werk ik ___.', a:['niet'], pista:'Niega el verbo: al final.', pista_en:'It negates the verb: at the end.'},
 {t:'orden', es:'No lo sé.', en:"I don't know.", nl:'Ik weet het niet', pista:'Niet va al final, después de het.', pista_en:'Niet goes at the end, after het.'},
 {t:'orden', es:'No tengo coche.', en:"I don't have a car.", nl:'Ik heb geen auto', pista:'Geen sustituye a een.', pista_en:'Geen replaces een.'}]},
{id:'separables', nivel:'A1', titulo:'Verbos separables', titulo_en:'Separable verbs',
 texto:`<p>Muchos verbos llevan una partícula delante: <i>op·staan, af·spreken, mee·nemen</i>.</p>
<p>En el presente, el verbo va en posición 2 y la <b>partícula se va al final</b>:</p>
<p><i>Ik <b>sta</b> om zeven uur <b>op</b>.</i> · <i>We <b>spreken</b> morgen <b>af</b>.</i></p>
<p>En infinitivo (con modales) vuelven a unirse: <i>Ik moet vroeg <b>opstaan</b>.</i></p>`,
 texto_en:`<p>Many verbs have a particle in front: <i>op·staan, af·spreken, mee·nemen</i>.</p>
<p>In the present tense, the verb goes in position 2 and the <b>particle moves to the end</b>:</p>
<p><i>Ik <b>sta</b> om zeven uur <b>op</b>.</i> · <i>We <b>spreken</b> morgen <b>af</b>.</i></p>
<p>In the infinitive (with modals) they join up again: <i>Ik moet vroeg <b>opstaan</b>.</i></p>`,
 ej:[
 {t:'orden', es:'Me levanto a las siete.', en:'I get up at seven.', nl:'Ik sta om zeven uur op', pista:'Op se va al final.', pista_en:'Op goes to the end.'},
 {t:'orden', es:'Quedamos mañana.', en:"We're meeting tomorrow.", nl:'We spreken morgen af', pista:'Spreken en posición 2, af al final.', pista_en:'Spreken in position 2, af at the end.'},
 {t:'orden', es:'Te llamo mañana.', en:"I'll call you tomorrow.", nl:'Ik bel je morgen op', pista:'Opbellen: bel en posición 2, op al final.', pista_en:'Opbellen: bel in position 2, op at the end.'},
 {t:'hueco', es:'Llévate un abrigo.', en:'Take a coat with you.', q:'Neem een jas ___.', a:['mee'], pista:'Meenemen: la partícula al final.', pista_en:'Meenemen: the particle at the end.'},
 {t:'hueco', es:'El tren llega a las diez.', en:'The train arrives at ten.', q:'De trein komt om tien uur ___.', a:['aan'], pista:'Aankomen.', pista_en:'Aankomen.'},
 {t:'orden', es:'Tengo que levantarme temprano.', en:'I have to get up early.', nl:'Ik moet vroeg opstaan', pista:'Con moeten, el infinitivo junto va al final.', pista_en:'With moeten, the joined infinitive goes at the end.'}]},
{id:'modales', nivel:'A1', titulo:'Verbos modales: willen, kunnen, moeten, mogen', titulo_en:'Modal verbs: willen, kunnen, moeten, mogen',
 texto:`<p>El modal se conjuga en posición 2 y el otro verbo va <b>al final, en infinitivo</b>:</p>
<p><i>Ik <b>wil</b> koffie <b>drinken</b>.</i> · <i>Kun je me <b>helpen</b>?</i></p>
<table><tr><td>ik/jij/hij</td><td><b>wil</b> (jij wilt)</td><td><b>kan</b> (jij kunt/kan)</td><td><b>moet</b></td><td><b>mag</b></td></tr><tr><td>plural</td><td>willen</td><td>kunnen</td><td>moeten</td><td>mogen</td></tr></table>`,
 texto_en:`<p>The modal is conjugated in position 2 and the other verb goes <b>at the end, in the infinitive</b>:</p>
<p><i>Ik <b>wil</b> koffie <b>drinken</b>.</i> · <i>Kun je me <b>helpen</b>?</i></p>
<table><tr><td>ik/jij/hij</td><td><b>wil</b> (jij wilt)</td><td><b>kan</b> (jij kunt/kan)</td><td><b>moet</b></td><td><b>mag</b></td></tr><tr><td>plural</td><td>willen</td><td>kunnen</td><td>moeten</td><td>mogen</td></tr></table>`,
 ej:[
 {t:'orden', es:'Quiero beber café.', en:'I want to drink coffee.', nl:'Ik wil koffie drinken', pista:'Modal segundo, infinitivo al final.', pista_en:'Modal second, infinitive at the end.'},
 {t:'orden', es:'Tengo que trabajar mañana.', en:'I have to work tomorrow.', nl:'Ik moet morgen werken', pista:'Werken va al final.', pista_en:'Werken goes at the end.'},
 {t:'orden', es:'¿Puedes ayudarme?', en:'Can you help me?', nl:'Kun je me helpen', pista:'Pregunta: modal primero, infinitivo al final.', pista_en:'Question: modal first, infinitive at the end.'},
 {t:'hueco', es:'¿Puedo pasar?', en:'May I come in?', q:'___ ik binnenkomen?', a:['mag'], pista:'Permiso, no capacidad.', pista_en:'Permission, not ability.'},
 {t:'hueco', es:'Él quiere dormir.', en:'He wants to sleep.', q:'Hij ___ slapen.', a:['wil'], pista:'Willen con hij, sin -t.', pista_en:'Willen with hij, no -t.'}]},
{id:'posesivos', nivel:'A1', titulo:'Posesivos', titulo_en:'Possessives',
 texto:`<table><tr><td><b>mijn</b> mi</td><td><b>ons/onze</b> nuestro</td></tr><tr><td><b>jouw/je</b> tu</td><td><b>jullie</b> vuestro</td></tr><tr><td><b>uw</b> su (usted)</td><td><b>hun</b> su (de ellos)</td></tr><tr><td><b>zijn</b> su (de él), <b>haar</b> su (de ella)</td><td></td></tr></table>
<p><b>ons</b> con palabras het en singular (<i>ons huis</i>), <b>onze</b> con palabras de y plurales (<i>onze auto</i>).</p>`,
 texto_en:`<table><tr><td><b>mijn</b> my</td><td><b>ons/onze</b> our</td></tr><tr><td><b>jouw/je</b> your</td><td><b>jullie</b> your (plural)</td></tr><tr><td><b>uw</b> your (polite)</td><td><b>hun</b> their</td></tr><tr><td><b>zijn</b> his, <b>haar</b> her</td><td></td></tr></table>
<p><b>ons</b> with singular het words (<i>ons huis</i>), <b>onze</b> with de words and plurals (<i>onze auto</i>).</p>`,
 ej:[
 {t:'hueco', es:'nuestra casa', en:'our house', q:'___ huis', a:['ons'], pista:'Huis es het.', pista_en:'Huis is a het word.'},
 {t:'hueco', es:'nuestro coche', en:'our car', q:'___ auto', a:['onze'], pista:'Auto es de.', pista_en:'Auto is a de word.'},
 {t:'hueco', es:'su (de ella) hermano', en:'her brother', q:'___ broer', a:['haar'], pista:'Posesivo de zij.', pista_en:'Possessive of zij (she).'},
 {t:'hueco', es:'su (de ellos) casa', en:'their house', q:'___ huis', a:['hun'], pista:'Posesivo de zij plural.', pista_en:'Possessive of zij (they).'},
 {t:'orden', es:'Mi nombre es Marcos.', en:'My name is Marcos.', nl:'Mijn naam is Marcos', pista:'Posesivo, nombre, verbo.', pista_en:'Possessive, noun, verb.'}]},
{id:'hora', nivel:'A1', titulo:'Decir la hora', titulo_en:'Telling the time',
 texto:`<p><i>Het is drie uur</i> (son las tres). <i>kwart over drie</i> (3:15), <i>kwart voor vier</i> (3:45).</p>
<p>Ojo con <b>half</b>: se cuenta hacia la hora siguiente. <i>half vier</i> = las <b>tres</b> y media.</p>
<p>Minutos: <i>tien over drie</i> (3:10), <i>tien voor half vier</i> (3:20), <i>vijf over half vier</i> (3:35).</p>`,
 texto_en:`<p><i>Het is drie uur</i> (it's three o'clock). <i>kwart over drie</i> (3:15), <i>kwart voor vier</i> (3:45).</p>
<p>Careful with <b>half</b>: it counts towards the next hour. <i>half vier</i> = half past <b>three</b>.</p>
<p>Minutes: <i>tien over drie</i> (3:10), <i>tien voor half vier</i> (3:20), <i>vijf over half vier</i> (3:35).</p>`,
 ej:[
 {t:'hueco', es:'Son las dos y media.', en:"It's half past two.", q:'Het is half ___.', a:['drie'], pista:'Half mira a la hora siguiente.', pista_en:'Half looks at the next hour.'},
 {t:'hueco', es:'Son las cuatro y cuarto.', en:"It's quarter past four.", q:'Het is kwart ___ vier.', a:['over'], pista:'Pasado de la hora.', pista_en:'Past the hour.'},
 {t:'hueco', es:'Son las nueve menos cuarto.', en:"It's quarter to nine.", q:'Het is kwart ___ negen.', a:['voor'], pista:'Antes de la hora.', pista_en:'Before the hour.'},
 {t:'hueco', es:'Son las doce.', en:"It's twelve o'clock.", q:'Het is twaalf ___.', a:['uur'], pista:'La palabra para "en punto".', pista_en:'The word for "o\'clock".'}]}
];

// Pares mínimos: las vocales que más cuestan a un hispanohablante.
// Cada par: [nl1, es1, nl2, es2, en1, en2]
window.PARES = [
 {regla:'a / aa', p:[['man','hombre','maan','luna','man','moon'],['tak','rama','taak','tarea','branch','task'],['hal','vestíbulo','haal','(yo) recojo','hall','(I) fetch'],['mat','esterilla','maat','talla','mat','size'],['stad','ciudad','staat','estado','city','state']]},
 {regla:'e / ee', p:[['pen','boli','peen','zanahoria','pen','carrot'],['wet','ley','weet','(yo) sé','law','(I) know'],['hel','infierno','heel','muy','hell','very'],['vel','hoja','veel','mucho','sheet','a lot'],['spel','juego','speel','(yo) juego','game','(I) play']]},
 {regla:'o / oo', p:[['bom','bomba','boom','árbol','bomb','tree'],['zon','sol','zoon','hijo','sun','son'],['bot','hueso','boot','barco','bone','boat'],['kop','taza','koop','(yo) compro','cup','(I) buy'],['pot','tarro','poot','pata','jar','paw']]},
 {regla:'i / ie', p:[['lid','miembro','lied','canción','member','song'],['zit','(yo) me siento','ziet','(él) ve','(I) sit','(he) sees'],['lip','labio','liep','caminó','lip','walked'],['wit','blanco','wiet','marihuana','white','weed']]},
 {regla:'uu / oe', p:[['buur','vecino','boer','granjero','neighbour','farmer'],['muur','pared','moer','tuerca','wall','nut (bolt)'],['vuur','fuego','voer','pienso','fire','animal feed'],['uur','hora','oer','primitivo','hour','primeval']]},
 {regla:'ui / ij', p:[['ruik','(yo) huelo','rijk','rico','(I) smell','rich'],['buil','chichón','bijl','hacha','bump','axe'],['luik','escotilla','lijk','cadáver','hatch','corpse']]},
 {regla:'eu / uu', p:[['deur','puerta','duur','caro','door','expensive'],['beurt','turno','buurt','barrio','turn','neighbourhood'],['keur','sello de calidad','kuur','tratamiento','hallmark','course of treatment']]}
];
