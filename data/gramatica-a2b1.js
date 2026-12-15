// Chapurring · píldoras de gramática A2–B1. Mismo esquema que GRAMATICA (gramatica.js).
// Tipos: orden = ordenar las palabras (nl); hueco = escribir lo que falta (a = respuestas válidas).
// Campos en español: titulo, texto, es, pista. En inglés: titulo_en, texto_en, en, pista_en.
// Referencias de programa: niveles MCER del Consejo de Europa y temas de NT2 A2/B1 (Inburgering, Staatsexamen NT2 I).
window.GRAMATICA_A2B1 = [
{id:'pronombres-objeto', nivel:'A2', titulo:'Pronombres de objeto: me, je, hem, haar…', titulo_en:'Object pronouns: me, je, hem, haar…',
 texto:`<table><tr><td>ik → <b>me / mij</b></td><td>wij → <b>ons</b></td></tr><tr><td>jij → <b>je / jou</b></td><td>jullie → <b>jullie</b></td></tr><tr><td>u → <b>u</b></td><td>zij → <b>ze / hen / hun</b></td></tr><tr><td>hij → <b>hem</b>, zij → <b>haar</b>, het → <b>het</b></td><td></td></tr></table>
<p>Las formas cortas (<b>me, je, ze</b>) son las normales; las largas (<b>mij, jou</b>) se usan para dar énfasis o tras preposición: <i>Dit is voor <b>jou</b>.</i></p>`,
 texto_en:`<table><tr><td>ik → <b>me / mij</b></td><td>wij → <b>ons</b></td></tr><tr><td>jij → <b>je / jou</b></td><td>jullie → <b>jullie</b></td></tr><tr><td>u → <b>u</b></td><td>zij → <b>ze / hen / hun</b></td></tr><tr><td>hij → <b>hem</b>, zij → <b>haar</b>, het → <b>het</b></td><td></td></tr></table>
<p>The short forms (<b>me, je, ze</b>) are the normal ones; the long forms (<b>mij, jou</b>) are for emphasis or after a preposition: <i>Dit is voor <b>jou</b>.</i></p>`,
 ej:[
 {t:'hueco', es:'Te veo mañana.', en:'See you tomorrow.', q:'Ik zie ___ morgen.', a:['je','jou'], pista:'Objeto de jij, forma corta.', pista_en:'Object form of jij, short.'},
 {t:'hueco', es:'Le llamo (a él) esta noche.', en:"I'll call him tonight.", q:'Ik bel ___ vanavond.', a:['hem'], pista:'Objeto de hij.', pista_en:'Object form of hij.'},
 {t:'hueco', es:'¿Puedes ayudarnos?', en:'Can you help us?', q:'Kun je ___ helpen?', a:['ons'], pista:'Objeto de wij.', pista_en:'Object form of wij.'},
 {t:'hueco', es:'Este regalo es para ella.', en:'This present is for her.', q:'Dit cadeau is voor ___.', a:['haar'], pista:'Objeto de zij (singular).', pista_en:'Object form of zij (she).'},
 {t:'orden', es:'Él me da un libro.', en:'He gives me a book.', nl:'Hij geeft me een boek', pista:'Verbo, luego el pronombre, luego la cosa.', pista_en:'Verb, then the pronoun, then the thing.'}]},
{id:'perfecto', nivel:'A2', titulo:'El pasado compuesto (perfectum)', titulo_en:'The present perfect (perfectum)',
 texto:`<p>Es el pasado más usado al hablar: <b>hebben/zijn</b> en posición 2 + <b>participio al final</b>.</p>
<p>Participio regular: <b>ge- + raíz + -t/-d</b>. Lleva <b>-t</b> si la raíz acaba en una consonante de <i>'t kofschip</i> (t, k, f, s, ch, p): <i>werken → gewerkt</i>, <i>wonen → gewoond</i>.</p>
<p>La mayoría usa <b>hebben</b>. Usan <b>zijn</b> los verbos de cambio de lugar o estado: <i>Ik <b>ben</b> naar huis gegaan. Hij <b>is</b> ziek geworden.</i></p>`,
 texto_en:`<p>This is the most common past tense in speech: <b>hebben/zijn</b> in position 2 + <b>past participle at the end</b>.</p>
<p>Regular participle: <b>ge- + stem + -t/-d</b>. It takes <b>-t</b> if the stem ends in one of the consonants of <i>'t kofschip</i> (t, k, f, s, ch, p): <i>werken → gewerkt</i>, <i>wonen → gewoond</i>.</p>
<p>Most verbs use <b>hebben</b>. Verbs of change of place or state use <b>zijn</b>: <i>Ik <b>ben</b> naar huis gegaan. Hij <b>is</b> ziek geworden.</i></p>`,
 ej:[
 {t:'hueco', es:'He trabajado mucho.', en:"I've worked a lot.", q:'Ik heb veel ___.', a:['gewerkt'], pista:'Raíz werk: la k está en kofschip, así que -t.', pista_en:'Stem werk: k is in kofschip, so -t.'},
 {t:'hueco', es:'Hemos vivido en Utrecht.', en:"We've lived in Utrecht.", q:'We hebben in Utrecht ___.', a:['gewoond'], pista:'Raíz woon: la n no está en kofschip, así que -d.', pista_en:'Stem woon: n is not in kofschip, so -d.'},
 {t:'hueco', es:'Ella ha ido a la tienda.', en:'She went to the shop.', q:'Ze ___ naar de winkel gegaan.', a:['is'], pista:'Movimiento a un lugar: zijn.', pista_en:'Movement to a place: zijn.'},
 {t:'hueco', es:'¿Has comido?', en:'Have you eaten?', q:'___ je gegeten?', a:['heb'], pista:'Pregunta: el auxiliar primero, sin -t ante je.', pista_en:'Question: auxiliary first, no -t before je.'},
 {t:'orden', es:'Ayer vi una película.', en:'Yesterday I saw a film.', nl:'Gisteren heb ik een film gezien', pista:'V2: heb en posición 2; el participio al final.', pista_en:'V2: heb in position 2; the participle at the end.'},
 {t:'orden', es:'Me he levantado temprano.', en:'I got up early.', nl:'Ik ben vroeg opgestaan', pista:'Verbo separable: la partícula va delante de ge-.', pista_en:'Separable verb: the particle goes before ge-.'}]},
{id:'participios-irregulares', nivel:'A2', titulo:'Participios irregulares frecuentes', titulo_en:'Common irregular participles',
 texto:`<p>Los verbos fuertes acaban en <b>-en</b> y a menudo cambian la vocal. Apréndelos de memoria:</p>
<table><tr><td>zijn → <b>geweest</b></td><td>hebben → <b>gehad</b></td></tr><tr><td>gaan → <b>gegaan</b></td><td>komen → <b>gekomen</b></td></tr><tr><td>eten → <b>gegeten</b></td><td>drinken → <b>gedronken</b></td></tr><tr><td>zien → <b>gezien</b></td><td>doen → <b>gedaan</b></td></tr><tr><td>schrijven → <b>geschreven</b></td><td>lezen → <b>gelezen</b></td></tr><tr><td>nemen → <b>genomen</b></td><td>vinden → <b>gevonden</b></td></tr></table>
<p>Sin <b>ge-</b>: verbos que empiezan por <b>be-, ge-, her-, ver-, ont-</b>: <i>betalen → betaald, vergeten → vergeten</i>.</p>`,
 texto_en:`<p>Strong verbs end in <b>-en</b> and often change their vowel. Learn them by heart:</p>
<table><tr><td>zijn → <b>geweest</b></td><td>hebben → <b>gehad</b></td></tr><tr><td>gaan → <b>gegaan</b></td><td>komen → <b>gekomen</b></td></tr><tr><td>eten → <b>gegeten</b></td><td>drinken → <b>gedronken</b></td></tr><tr><td>zien → <b>gezien</b></td><td>doen → <b>gedaan</b></td></tr><tr><td>schrijven → <b>geschreven</b></td><td>lezen → <b>gelezen</b></td></tr><tr><td>nemen → <b>genomen</b></td><td>vinden → <b>gevonden</b></td></tr></table>
<p>No <b>ge-</b> for verbs starting with <b>be-, ge-, her-, ver-, ont-</b>: <i>betalen → betaald, vergeten → vergeten</i>.</p>`,
 ej:[
 {t:'hueco', es:'¿Has estado alguna vez en Groninga?', en:'Have you ever been to Groningen?', q:'Ben je ooit in Groningen ___?', a:['geweest'], pista:'Participio de zijn.', pista_en:'Participle of zijn.'},
 {t:'hueco', es:'He bebido demasiado café.', en:"I've drunk too much coffee.", q:'Ik heb te veel koffie ___.', a:['gedronken'], pista:'drinken: la i cambia a o.', pista_en:'drinken: the i becomes o.'},
 {t:'hueco', es:'Lo he hecho yo.', en:'I did it.', q:'Ik heb het ___.', a:['gedaan'], pista:'Participio de doen.', pista_en:'Participle of doen.'},
 {t:'hueco', es:'Ya he pagado.', en:"I've already paid.", q:'Ik heb al ___.', a:['betaald'], pista:'Empieza por be-: sin ge-.', pista_en:'Starts with be-: no ge-.'},
 {t:'hueco', es:'He encontrado mis llaves.', en:"I've found my keys.", q:'Ik heb mijn sleutels ___.', a:['gevonden'], pista:'vinden → la i pasa a o.', pista_en:'vinden: the i becomes o.'}]},
{id:'imperfecto', nivel:'A2', titulo:'El pasado simple (imperfectum)', titulo_en:'The simple past (imperfectum)',
 texto:`<p>Se usa para contar historias y describir el pasado. Verbos regulares: raíz + <b>-te(n)</b> o <b>-de(n)</b> (de nuevo <i>'t kofschip</i>):</p>
<p><i>werken → ik werk<b>te</b>, wij werk<b>ten</b></i> · <i>wonen → ik woon<b>de</b>, wij woon<b>den</b></i></p>
<p>Irregulares muy frecuentes: <b>was/waren</b> (zijn), <b>had/hadden</b> (hebben), <b>ging</b> (gaan), <b>kwam</b> (komen), <b>zag</b> (zien), <b>at</b> (eten), <b>deed</b> (doen), <b>kon</b> (kunnen), <b>moest</b> (moeten), <b>wilde</b> (willen).</p>`,
 texto_en:`<p>Used to tell stories and describe the past. Regular verbs: stem + <b>-te(n)</b> or <b>-de(n)</b> (<i>'t kofschip</i> again):</p>
<p><i>werken → ik werk<b>te</b>, wij werk<b>ten</b></i> · <i>wonen → ik woon<b>de</b>, wij woon<b>den</b></i></p>
<p>Very common irregulars: <b>was/waren</b> (zijn), <b>had/hadden</b> (hebben), <b>ging</b> (gaan), <b>kwam</b> (komen), <b>zag</b> (zien), <b>at</b> (eten), <b>deed</b> (doen), <b>kon</b> (kunnen), <b>moest</b> (moeten), <b>wilde</b> (willen).</p>`,
 ej:[
 {t:'hueco', es:'Antes vivía en Madrid.', en:'I used to live in Madrid.', q:'Vroeger ___ ik in Madrid.', a:['woonde'], pista:'Raíz woon + -de.', pista_en:'Stem woon + -de.'},
 {t:'hueco', es:'Trabajaba en un hotel.', en:'I worked in a hotel.', q:'Ik ___ in een hotel.', a:['werkte'], pista:'La k está en kofschip: -te.', pista_en:'k is in kofschip: -te.'},
 {t:'hueco', es:'Hacía frío.', en:'It was cold.', q:'Het ___ koud.', a:['was'], pista:'Pasado de is.', pista_en:'Past of is.'},
 {t:'hueco', es:'Teníamos poco dinero.', en:'We had little money.', q:'We ___ weinig geld.', a:['hadden'], pista:'Plural de had.', pista_en:'Plural of had.'},
 {t:'hueco', es:'Ayer fue al médico.', en:'Yesterday he went to the doctor.', q:'Gisteren ___ hij naar de dokter.', a:['ging'], pista:'Pasado irregular de gaan.', pista_en:'Irregular past of gaan.'},
 {t:'orden', es:'Cuando era pequeño, jugaba fuera.', en:'When I was little, I played outside.', nl:'Toen ik klein was speelde ik buiten', pista:'Toen + subordinada (verbo al final), luego verbo principal.', pista_en:'Toen + clause (verb at the end), then the main verb.'}]},
{id:'subordinadas', nivel:'A2', titulo:'Frases subordinadas: el verbo al final', titulo_en:'Subordinate clauses: verb at the end',
 texto:`<p>Tras <b>omdat, dat, als, of, wanneer, toen, terwijl, voordat, hoewel</b>… todos los verbos van <b>al final</b>:</p>
<p><i>Ik blijf thuis, <b>omdat</b> ik ziek <b>ben</b>.</i> · <i>Ik denk <b>dat</b> hij morgen <b>komt</b>.</i></p>
<p>Compara: <b>want</b> no cambia el orden: <i>Ik blijf thuis, want ik <b>ben</b> ziek.</i></p>
<p>Si la subordinada va delante, cuenta como posición 1 y el verbo principal va justo después: <i>Als het regent, <b>blijf</b> ik thuis.</i></p>`,
 texto_en:`<p>After <b>omdat, dat, als, of, wanneer, toen, terwijl, voordat, hoewel</b>… all verbs go <b>to the end</b>:</p>
<p><i>Ik blijf thuis, <b>omdat</b> ik ziek <b>ben</b>.</i> · <i>Ik denk <b>dat</b> hij morgen <b>komt</b>.</i></p>
<p>Compare: <b>want</b> doesn't change the order: <i>Ik blijf thuis, want ik <b>ben</b> ziek.</i></p>
<p>If the subordinate clause comes first, it counts as position 1 and the main verb follows straight after: <i>Als het regent, <b>blijf</b> ik thuis.</i></p>`,
 ej:[
 {t:'orden', es:'Me quedo en casa porque estoy cansado.', en:"I'm staying home because I'm tired.", nl:'Ik blijf thuis omdat ik moe ben', pista:'Omdat manda el verbo al final.', pista_en:'Omdat sends the verb to the end.'},
 {t:'orden', es:'Creo que tiene razón.', en:"I think he's right.", nl:'Ik denk dat hij gelijk heeft', pista:'Dat: verbo al final.', pista_en:'Dat: verb at the end.'},
 {t:'orden', es:'Si llueve, voy en autobús.', en:"If it rains, I'll take the bus.", nl:'Als het regent ga ik met de bus', pista:'Subordinada primero; luego verbo + sujeto.', pista_en:'Clause first; then verb + subject.'},
 {t:'hueco', es:'No sé si viene.', en:"I don't know if he's coming.", q:'Ik weet niet ___ hij komt.', a:['of'], pista:'"Si" en pregunta indirecta.', pista_en:'"If/whether" in an indirect question.'},
 {t:'hueco', es:'Estoy contento porque es viernes.', en:"I'm happy because it's Friday.", q:'Ik ben blij omdat het vrijdag ___.', a:['is'], pista:'El verbo va al final.', pista_en:'The verb goes to the end.'}]},
{id:'comparativo', nivel:'A2', titulo:'Comparativo y superlativo', titulo_en:'Comparatives and superlatives',
 texto:`<p>Comparativo: <b>-er</b> + <b>dan</b>: <i>groot → groter dan</i>. Si acaba en -r, se añade <b>-der</b>: <i>duur → duurder</i>.</p>
<p>Superlativo: <b>-st</b>, con <b>het</b> o <b>de</b>: <i>het grootst, de grootste stad</i>.</p>
<p>Irregulares: <b>goed → beter → best</b>, <b>veel → meer → meest</b>, <b>weinig → minder → minst</b>, <b>graag → liever → liefst</b>.</p>
<p>Igualdad: <b>even … als</b>: <i>Hij is even oud als ik.</i></p>`,
 texto_en:`<p>Comparative: <b>-er</b> + <b>dan</b>: <i>groot → groter dan</i>. If it ends in -r, add <b>-der</b>: <i>duur → duurder</i>.</p>
<p>Superlative: <b>-st</b>, with <b>het</b> or <b>de</b>: <i>het grootst, de grootste stad</i>.</p>
<p>Irregular: <b>goed → beter → best</b>, <b>veel → meer → meest</b>, <b>weinig → minder → minst</b>, <b>graag → liever → liefst</b>.</p>
<p>Equality: <b>even … als</b>: <i>Hij is even oud als ik.</i></p>`,
 ej:[
 {t:'hueco', es:'Ámsterdam es más grande que Utrecht.', en:'Amsterdam is bigger than Utrecht.', q:'Amsterdam is ___ dan Utrecht.', a:['groter'], pista:'groot + -er (vocal larga: se escribe sencilla).', pista_en:'groot + -er (long vowel written single).'},
 {t:'hueco', es:'El tren es más caro que el autobús.', en:'The train is more expensive than the bus.', q:'De trein is ___ dan de bus.', a:['duurder'], pista:'Acaba en -r: -der.', pista_en:'Ends in -r: -der.'},
 {t:'hueco', es:'Prefiero el té.', en:'I prefer tea.', q:'Ik drink ___ thee.', a:['liever'], pista:'Comparativo de graag.', pista_en:'Comparative of graag.'},
 {t:'hueco', es:'Este es el mejor restaurante.', en:'This is the best restaurant.', q:'Dit is het ___ restaurant.', a:['beste'], pista:'Superlativo de goed, con -e delante del nombre.', pista_en:'Superlative of goed, with -e before the noun.'},
 {t:'orden', es:'Ella es tan alta como su hermano.', en:'She is as tall as her brother.', nl:'Ze is even lang als haar broer', pista:'even … als.', pista_en:'even … als.'}]},
{id:'adjetivo-e', nivel:'A2', titulo:'El adjetivo: ¿con -e o sin -e?', titulo_en:'Adjectives: with -e or without?',
 texto:`<p>Delante de un nombre, el adjetivo lleva casi siempre <b>-e</b>: <i>de <b>grote</b> stad, een <b>mooie</b> dag, <b>rode</b> appels</i>.</p>
<p>Única excepción: palabra <b>het</b> en singular con <b>een</b>, <b>geen</b> o sin artículo: <i>een <b>groot</b> huis</i> (pero <i>het <b>grote</b> huis</i>).</p>
<p>Detrás del verbo, nunca -e: <i>Het huis is <b>groot</b>.</i></p>`,
 texto_en:`<p>Before a noun, the adjective almost always takes <b>-e</b>: <i>de <b>grote</b> stad, een <b>mooie</b> dag, <b>rode</b> appels</i>.</p>
<p>The only exception: a singular <b>het</b> word with <b>een</b>, <b>geen</b> or no article: <i>een <b>groot</b> huis</i> (but <i>het <b>grote</b> huis</i>).</p>
<p>After the verb, never -e: <i>Het huis is <b>groot</b>.</i></p>`,
 ej:[
 {t:'hueco', es:'una casa grande', en:'a big house', q:'een ___ huis', a:['groot'], pista:'Huis es het + een: sin -e.', pista_en:'Huis is het + een: no -e.'},
 {t:'hueco', es:'la casa grande', en:'the big house', q:'het ___ huis', a:['grote'], pista:'Con het delante: -e.', pista_en:'With het in front: -e.'},
 {t:'hueco', es:'un día bonito', en:'a nice day', q:'een ___ dag', a:['mooie'], pista:'Dag es de: siempre -e.', pista_en:'Dag is a de word: always -e.'},
 {t:'hueco', es:'El café está caliente.', en:'The coffee is hot.', q:'De koffie is ___.', a:['warm'], pista:'Detrás del verbo: sin -e.', pista_en:'After the verb: no -e.'},
 {t:'hueco', es:'zapatos nuevos', en:'new shoes', q:'___ schoenen', a:['nieuwe'], pista:'Plural: siempre -e.', pista_en:'Plural: always -e.'}]},
{id:'futuro', nivel:'A2', titulo:'Hablar del futuro: presente, gaan y zullen', titulo_en:'Talking about the future: present, gaan and zullen',
 texto:`<p>Lo más normal es el <b>presente</b> con una palabra de tiempo: <i>Morgen <b>werk</b> ik thuis.</i></p>
<p><b>gaan + infinitivo</b> para planes: <i>Ik <b>ga</b> volgend jaar <b>verhuizen</b>.</i></p>
<p><b>zullen</b> para promesas, propuestas o algo más formal: <i>Ik <b>zal</b> je helpen. <b>Zullen</b> we gaan?</i></p>`,
 texto_en:`<p>The most common way is the <b>present tense</b> with a time word: <i>Morgen <b>werk</b> ik thuis.</i></p>
<p><b>gaan + infinitive</b> for plans: <i>Ik <b>ga</b> volgend jaar <b>verhuizen</b>.</i></p>
<p><b>zullen</b> for promises, suggestions or more formal statements: <i>Ik <b>zal</b> je helpen. <b>Zullen</b> we gaan?</i></p>`,
 ej:[
 {t:'orden', es:'El año que viene me mudo.', en:"I'm moving next year.", nl:'Volgend jaar ga ik verhuizen', pista:'Tiempo, gaan, sujeto, infinitivo al final.', pista_en:'Time, gaan, subject, infinitive at the end.'},
 {t:'hueco', es:'¿Vamos al cine?', en:'Shall we go to the cinema?', q:'___ we naar de bioscoop gaan?', a:['zullen'], pista:'Propuesta: zullen con we.', pista_en:'Suggestion: zullen with we.'},
 {t:'hueco', es:'Te ayudaré.', en:'I will help you.', q:'Ik ___ je helpen.', a:['zal'], pista:'Promesa: zullen con ik.', pista_en:'Promise: zullen with ik.'},
 {t:'orden', es:'Mañana voy a cocinar.', en:"I'm going to cook tomorrow.", nl:'Morgen ga ik koken', pista:'V2: ga en posición 2.', pista_en:'V2: ga in position 2.'}]},
{id:'reflexivos', nivel:'A2', titulo:'Verbos reflexivos', titulo_en:'Reflexive verbs',
 texto:`<p>Algunos verbos llevan pronombre reflexivo: <b>zich voelen, zich haasten, zich vergissen, zich herinneren</b>.</p>
<table><tr><td>ik <b>me</b></td><td>wij <b>ons</b></td></tr><tr><td>jij <b>je</b></td><td>jullie <b>je</b></td></tr><tr><td>u <b>zich/u</b></td><td>zij <b>zich</b></td></tr><tr><td>hij/zij <b>zich</b></td><td></td></tr></table>
<p><i>Ik voel <b>me</b> goed. Hij haast <b>zich</b>. Herinner je <b>je</b> dat?</i></p>`,
 texto_en:`<p>Some verbs take a reflexive pronoun: <b>zich voelen, zich haasten, zich vergissen, zich herinneren</b>.</p>
<table><tr><td>ik <b>me</b></td><td>wij <b>ons</b></td></tr><tr><td>jij <b>je</b></td><td>jullie <b>je</b></td></tr><tr><td>u <b>zich/u</b></td><td>zij <b>zich</b></td></tr><tr><td>hij/zij <b>zich</b></td><td></td></tr></table>
<p><i>Ik voel <b>me</b> goed. Hij haast <b>zich</b>. Herinner je <b>je</b> dat?</i></p>`,
 ej:[
 {t:'hueco', es:'Me encuentro bien.', en:'I feel good.', q:'Ik voel ___ goed.', a:['me'], pista:'Reflexivo de ik.', pista_en:'Reflexive of ik.'},
 {t:'hueco', es:'Ella se da prisa.', en:"She's hurrying.", q:'Ze haast ___.', a:['zich'], pista:'Reflexivo de zij singular.', pista_en:'Reflexive of zij (she).'},
 {t:'hueco', es:'Nos equivocamos.', en:'We were mistaken.', q:'We vergissen ___.', a:['ons'], pista:'Reflexivo de wij.', pista_en:'Reflexive of wij.'},
 {t:'orden', es:'¿Te acuerdas de él?', en:'Do you remember him?', nl:'Herinner je je hem', pista:'Verbo, sujeto je, reflexivo je, objeto.', pista_en:'Verb, subject je, reflexive je, object.'}]},
{id:'er', nivel:'A2', titulo:'La palabra er', titulo_en:'The word er',
 texto:`<p><b>er</b> tiene varios usos frecuentes:</p>
<ul><li><b>hay</b>: <i><b>Er</b> is een probleem. <b>Er</b> zijn veel fietsen.</i></li>
<li><b>allí</b> (sin énfasis): <i>Ik woon <b>er</b> al jaren.</i></li>
<li>con números (<b>de ellos</b>): <i>Ik heb <b>er</b> twee.</i> (tengo dos)</li>
<li>+ preposición en vez de <i>het</i> para cosas: <i>Ik denk <b>erover</b> na.</i> (lo pienso)</li></ul>`,
 texto_en:`<p><b>er</b> has several common uses:</p>
<ul><li><b>there is/are</b>: <i><b>Er</b> is een probleem. <b>Er</b> zijn veel fietsen.</i></li>
<li><b>there</b> (unstressed): <i>Ik woon <b>er</b> al jaren.</i></li>
<li>with numbers (<b>of them</b>): <i>Ik heb <b>er</b> twee.</i> (I have two)</li>
<li>+ preposition instead of <i>het</i> for things: <i>Ik denk <b>erover</b> na.</i> (I'll think about it)</li></ul>`,
 ej:[
 {t:'hueco', es:'Hay mucha gente.', en:'There are a lot of people.', q:'___ zijn veel mensen.', a:['er'], pista:'"Hay" en neerlandés.', pista_en:'"There are" in Dutch.'},
 {t:'hueco', es:'¿Cuántos tienes? Tengo tres.', en:'How many have you got? I have three.', q:'Ik heb ___ drie.', a:['er'], pista:'Con números: "de ellos".', pista_en:'With numbers: "of them".'},
 {t:'orden', es:'Hay un problema.', en:"There's a problem.", nl:'Er is een probleem', pista:'Er en posición 1.', pista_en:'Er in position 1.'},
 {t:'hueco', es:'Lo pensaré (sobre ello).', en:"I'll think about it.", q:'Ik denk ___over na.', a:['er'], pista:'er + over = sobre ello.', pista_en:'er + over = about it.'}]},
{id:'relativas', nivel:'B1', titulo:'Oraciones de relativo: die, dat, waar', titulo_en:'Relative clauses: die, dat, waar',
 texto:`<p><b>die</b> para palabras de y plurales; <b>dat</b> para palabras het en singular. El verbo va <b>al final</b>:</p>
<p><i>De man <b>die</b> daar staat, is mijn buurman.</i> · <i>Het huis <b>dat</b> ik huur, is klein.</i></p>
<p>Con preposición: personas <b>prep. + wie</b> (<i>de vrouw met wie ik werk</i>), cosas <b>waar + prep.</b> (<i>de stad waar ik woon, het boek waarover ik praat</i>).</p>`,
 texto_en:`<p><b>die</b> for de words and plurals; <b>dat</b> for singular het words. The verb goes <b>to the end</b>:</p>
<p><i>De man <b>die</b> daar staat, is mijn buurman.</i> · <i>Het huis <b>dat</b> ik huur, is klein.</i></p>
<p>With a preposition: people <b>prep. + wie</b> (<i>de vrouw met wie ik werk</i>), things <b>waar + prep.</b> (<i>de stad waar ik woon, het boek waarover ik praat</i>).</p>`,
 ej:[
 {t:'hueco', es:'La mujer que vive ahí es médica.', en:'The woman who lives there is a doctor.', q:'De vrouw ___ daar woont, is arts.', a:['die'], pista:'Vrouw es una palabra de.', pista_en:'Vrouw is a de word.'},
 {t:'hueco', es:'El libro que estoy leyendo es bueno.', en:"The book I'm reading is good.", q:'Het boek ___ ik lees, is goed.', a:['dat'], pista:'Boek es het, singular.', pista_en:'Boek is a singular het word.'},
 {t:'hueco', es:'Los niños que juegan fuera…', en:'The children who are playing outside…', q:'De kinderen ___ buiten spelen…', a:['die'], pista:'Plural: siempre die.', pista_en:'Plural: always die.'},
 {t:'hueco', es:'La ciudad donde vivo es pequeña.', en:'The city where I live is small.', q:'De stad ___ ik woon, is klein.', a:['waar'], pista:'Lugar: waar.', pista_en:'Place: waar.'},
 {t:'orden', es:'Esa es la bici que he comprado.', en:"That's the bike I bought.", nl:'Dat is de fiets die ik heb gekocht', pista:'Die + sujeto + verbos al final.', pista_en:'Die + subject + verbs at the end.'}]},
{id:'pasiva', nivel:'B1', titulo:'La voz pasiva: worden y zijn', titulo_en:'The passive: worden and zijn',
 texto:`<p>Presente pasivo: <b>worden + participio</b>: <i>Het huis <b>wordt</b> verkocht.</i> (se vende / está siendo vendida)</p>
<p>Pasado pasivo: <b>werd/werden</b> o <b>is/zijn + participio</b>: <i>Mijn fiets <b>is</b> gestolen.</i></p>
<p>El agente va con <b>door</b>: <i>Het boek is geschreven <b>door</b> Mulisch.</i></p>
<p>Muy común en noticias y textos oficiales: <i>Er wordt veel gefietst.</i></p>`,
 texto_en:`<p>Present passive: <b>worden + participle</b>: <i>Het huis <b>wordt</b> verkocht.</i> (the house is being sold)</p>
<p>Past passive: <b>werd/werden</b> or <b>is/zijn + participle</b>: <i>Mijn fiets <b>is</b> gestolen.</i></p>
<p>The agent goes with <b>door</b>: <i>Het boek is geschreven <b>door</b> Mulisch.</i></p>
<p>Very common in news and official texts: <i>Er wordt veel gefietst.</i></p>`,
 ej:[
 {t:'hueco', es:'La carta se envía hoy.', en:'The letter is being sent today.', q:'De brief ___ vandaag verstuurd.', a:['wordt'], pista:'Presente pasivo: worden.', pista_en:'Present passive: worden.'},
 {t:'hueco', es:'Me han robado la bici.', en:'My bike has been stolen.', q:'Mijn fiets ___ gestolen.', a:['is'], pista:'Pasado terminado: zijn + participio.', pista_en:'Completed past: zijn + participle.'},
 {t:'hueco', es:'El cuadro fue pintado por Rembrandt.', en:'The painting was painted by Rembrandt.', q:'Het schilderij is geschilderd ___ Rembrandt.', a:['door'], pista:'El agente.', pista_en:'The agent.'},
 {t:'orden', es:'Las casas se están renovando.', en:'The houses are being renovated.', nl:'De huizen worden gerenoveerd', pista:'Plural: worden + participio al final.', pista_en:'Plural: worden + participle at the end.'}]},
{id:'om-te', nivel:'B1', titulo:'om … te + infinitivo', titulo_en:'om … te + infinitive',
 texto:`<p><b>om … te</b> expresa finalidad (<i>para</i>): <i>Ik ga naar de winkel <b>om</b> brood <b>te</b> kopen.</i></p>
<p>Muchos verbos y adjetivos van con <b>te</b> + infinitivo: <i>Ik probeer <b>te</b> slapen. Het is moeilijk <b>om te</b> leren.</i></p>
<p>Sin <b>te</b>: los modales (kunnen, moeten, willen, mogen) y <i>gaan, laten, blijven, zien, horen</i>.</p>`,
 texto_en:`<p><b>om … te</b> expresses purpose (<i>in order to</i>): <i>Ik ga naar de winkel <b>om</b> brood <b>te</b> kopen.</i></p>
<p>Many verbs and adjectives take <b>te</b> + infinitive: <i>Ik probeer <b>te</b> slapen. Het is moeilijk <b>om te</b> leren.</i></p>
<p>No <b>te</b> with modals (kunnen, moeten, willen, mogen) or <i>gaan, laten, blijven, zien, horen</i>.</p>`,
 ej:[
 {t:'orden', es:'Ahorro para comprarme un coche.', en:"I'm saving to buy a car.", nl:'Ik spaar om een auto te kopen', pista:'om + objeto + te + infinitivo.', pista_en:'om + object + te + infinitive.'},
 {t:'hueco', es:'Intento dormir.', en:"I'm trying to sleep.", q:'Ik probeer ___ slapen.', a:['te'], pista:'Proberen va con te.', pista_en:'Proberen takes te.'},
 {t:'hueco', es:'Es divertido aprender idiomas.', en:"It's fun to learn languages.", q:'Het is leuk ___ talen te leren.', a:['om'], pista:'Adjetivo + om … te.', pista_en:'Adjective + om … te.'},
 {t:'hueco', es:'Tengo que trabajar.', en:'I have to work.', q:'Ik moet ___.', a:['werken'], pista:'Con modal: sin te.', pista_en:'With a modal: no te.'},
 {t:'orden', es:'Ha olvidado llamarme.', en:'He forgot to call me.', nl:'Hij is vergeten me te bellen', pista:'Vergeten + te + infinitivo al final.', pista_en:'Vergeten + te + infinitive at the end.'}]},
{id:'condicional', nivel:'B1', titulo:'El condicional: zou / zouden', titulo_en:'The conditional: zou / zouden',
 texto:`<p><b>zou/zouden + infinitivo</b> = <i>-ría</i>: <i>Ik <b>zou</b> graag een kamer <b>reserveren</b>.</i></p>
<p>Para cortesía: <i><b>Zou</b> u dat kunnen herhalen?</i> (¿Podría repetirlo?)</p>
<p>Para hipótesis: <i>Als ik rijk <b>was</b>, <b>zou</b> ik een boot kopen.</i> (pasado simple en la parte con <b>als</b>)</p>
<p>Para consejos: <i>Ik <b>zou</b> het niet doen.</i> (yo no lo haría)</p>`,
 texto_en:`<p><b>zou/zouden + infinitive</b> = <i>would</i>: <i>Ik <b>zou</b> graag een kamer <b>reserveren</b>.</i></p>
<p>For politeness: <i><b>Zou</b> u dat kunnen herhalen?</i> (Could you repeat that?)</p>
<p>For hypotheses: <i>Als ik rijk <b>was</b>, <b>zou</b> ik een boot kopen.</i> (simple past in the <b>als</b> part)</p>
<p>For advice: <i>Ik <b>zou</b> het niet doen.</i> (I wouldn't do it)</p>`,
 ej:[
 {t:'hueco', es:'Me gustaría reservar una mesa.', en:"I'd like to book a table.", q:'Ik ___ graag een tafel reserveren.', a:['zou'], pista:'Condicional con ik.', pista_en:'Conditional with ik.'},
 {t:'hueco', es:'¿Podrían ayudarme?', en:'Could you help me?', q:'___ jullie me kunnen helpen?', a:['zouden'], pista:'Plural de zou.', pista_en:'Plural of zou.'},
 {t:'hueco', es:'Si tuviera tiempo, vendría.', en:'If I had time, I would come.', q:'Als ik tijd ___, zou ik komen.', a:['had'], pista:'Parte con als: pasado simple.', pista_en:'Als part: simple past.'},
 {t:'orden', es:'Yo no lo haría.', en:"I wouldn't do it.", nl:'Ik zou het niet doen', pista:'zou en posición 2, infinitivo al final.', pista_en:'zou in position 2, infinitive at the end.'}]},
{id:'pluscuamperfecto', nivel:'B1', titulo:'El pluscuamperfecto: had / was + participio', titulo_en:'The past perfect: had / was + participle',
 texto:`<p>Para algo anterior a otro hecho pasado: <b>had/hadden</b> o <b>was/waren</b> + participio.</p>
<p><i>Toen ik aankwam, <b>was</b> de trein al <b>vertrokken</b>.</i> · <i>Ik <b>had</b> het al <b>gezien</b>.</i></p>
<p>Se elige hebben o zijn igual que en el perfectum.</p>`,
 texto_en:`<p>For something that happened before another past event: <b>had/hadden</b> or <b>was/waren</b> + participle.</p>
<p><i>Toen ik aankwam, <b>was</b> de trein al <b>vertrokken</b>.</i> · <i>Ik <b>had</b> het al <b>gezien</b>.</i></p>
<p>Choose hebben or zijn just as in the perfectum.</p>`,
 ej:[
 {t:'hueco', es:'Ya lo había visto.', en:'I had already seen it.', q:'Ik ___ het al gezien.', a:['had'], pista:'Pasado de heb.', pista_en:'Past of heb.'},
 {t:'hueco', es:'El tren ya había salido.', en:'The train had already left.', q:'De trein ___ al vertrokken.', a:['was'], pista:'Vertrekken usa zijn.', pista_en:'Vertrekken takes zijn.'},
 {t:'orden', es:'Habíamos comido antes.', en:'We had eaten before.', nl:'We hadden eerder gegeten', pista:'hadden + participio al final.', pista_en:'hadden + participle at the end.'}]},
{id:'conectores', nivel:'B1', titulo:'Conectores: daarom, toch, bovendien, hoewel', titulo_en:'Linking words: daarom, toch, bovendien, hoewel',
 texto:`<p>Adverbios que ocupan la <b>posición 1</b> (inversión: verbo y luego sujeto): <b>daarom</b> (por eso), <b>toch</b> (aun así), <b>bovendien</b> (además), <b>daarna</b> (después), <b>dus</b> (así que, también puede ir sin inversión).</p>
<p><i>Het regent. <b>Daarom blijf ik</b> thuis.</i></p>
<p>Conjunciones subordinantes (verbo al final): <b>hoewel</b> (aunque), <b>doordat</b> (debido a que), <b>zodat</b> (para que), <b>tenzij</b> (a menos que).</p>
<p><i><b>Hoewel</b> het regent, <b>ga</b> ik fietsen.</i></p>`,
 texto_en:`<p>Adverbs that take <b>position 1</b> (inversion: verb then subject): <b>daarom</b> (that's why), <b>toch</b> (still), <b>bovendien</b> (moreover), <b>daarna</b> (afterwards), <b>dus</b> (so, also used without inversion).</p>
<p><i>Het regent. <b>Daarom blijf ik</b> thuis.</i></p>
<p>Subordinating conjunctions (verb at the end): <b>hoewel</b> (although), <b>doordat</b> (because of the fact that), <b>zodat</b> (so that), <b>tenzij</b> (unless).</p>
<p><i><b>Hoewel</b> het regent, <b>ga</b> ik fietsen.</i></p>`,
 ej:[
 {t:'orden', es:'Por eso me quedo en casa.', en:"That's why I'm staying home.", nl:'Daarom blijf ik thuis', pista:'Daarom, verbo, sujeto.', pista_en:'Daarom, verb, subject.'},
 {t:'orden', es:'Aun así voy.', en:"I'm going anyway.", nl:'Toch ga ik', pista:'Toch en posición 1.', pista_en:'Toch in position 1.'},
 {t:'orden', es:'Aunque está cansado, trabaja.', en:"Although he's tired, he's working.", nl:'Hoewel hij moe is werkt hij', pista:'Subordinada con verbo al final, luego verbo + sujeto.', pista_en:'Clause with verb at the end, then verb + subject.'},
 {t:'hueco', es:'Llegué tarde porque el tren se retrasó.', en:'I was late because the train was delayed.', q:'Ik was te laat, ___ de trein vertraging had.', a:['doordat','omdat'], pista:'Causa: verbo al final.', pista_en:'Cause: verb at the end.'},
 {t:'hueco', es:'Es barato y además está cerca.', en:"It's cheap and it's also close by.", q:'Het is goedkoop en ___ is het dichtbij.', a:['bovendien'], pista:'"Además", con inversión.', pista_en:'"Moreover", with inversion.'}]},
{id:'preposiciones-fijas', nivel:'B1', titulo:'Verbos con preposición fija', titulo_en:'Verbs with fixed prepositions',
 texto:`<p>Muchos verbos van siempre con la misma preposición. Apréndelos juntos:</p>
<table><tr><td>wachten <b>op</b></td><td>esperar a</td></tr><tr><td>denken <b>aan</b></td><td>pensar en</td></tr><tr><td>houden <b>van</b></td><td>querer, gustar</td></tr><tr><td>zorgen <b>voor</b></td><td>cuidar de</td></tr><tr><td>praten <b>over</b></td><td>hablar de</td></tr><tr><td>luisteren <b>naar</b></td><td>escuchar</td></tr><tr><td>zich ergeren <b>aan</b></td><td>molestarse por</td></tr><tr><td>afhangen <b>van</b></td><td>depender de</td></tr></table>
<p>Para cosas, <i>het</i> + preposición se convierte en <b>er + prep.</b>: <i>Ik wacht <b>erop</b>.</i> En preguntas: <b>waar + prep.</b>: <i><b>Waar</b> wacht je <b>op</b>?</i></p>`,
 texto_en:`<p>Many verbs always go with the same preposition. Learn them together:</p>
<table><tr><td>wachten <b>op</b></td><td>to wait for</td></tr><tr><td>denken <b>aan</b></td><td>to think of</td></tr><tr><td>houden <b>van</b></td><td>to love, to like</td></tr><tr><td>zorgen <b>voor</b></td><td>to take care of</td></tr><tr><td>praten <b>over</b></td><td>to talk about</td></tr><tr><td>luisteren <b>naar</b></td><td>to listen to</td></tr><tr><td>zich ergeren <b>aan</b></td><td>to be annoyed by</td></tr><tr><td>afhangen <b>van</b></td><td>to depend on</td></tr></table>
<p>For things, <i>het</i> + preposition becomes <b>er + prep.</b>: <i>Ik wacht <b>erop</b>.</i> In questions: <b>waar + prep.</b>: <i><b>Waar</b> wacht je <b>op</b>?</i></p>`,
 ej:[
 {t:'hueco', es:'Espero el autobús.', en:"I'm waiting for the bus.", q:'Ik wacht ___ de bus.', a:['op'], pista:'wachten …', pista_en:'wachten …'},
 {t:'hueco', es:'Pienso en ti.', en:"I'm thinking of you.", q:'Ik denk ___ jou.', a:['aan'], pista:'denken …', pista_en:'denken …'},
 {t:'hueco', es:'Escucho la radio.', en:"I'm listening to the radio.", q:'Ik luister ___ de radio.', a:['naar'], pista:'luisteren …', pista_en:'luisteren …'},
 {t:'hueco', es:'¿De qué habláis?', en:'What are you talking about?', q:'___ praten jullie over?', a:['waar'], pista:'Pregunta sobre una cosa: waar … over.', pista_en:'Question about a thing: waar … over.'},
 {t:'orden', es:'Depende del tiempo.', en:'It depends on the weather.', nl:'Het hangt af van het weer', pista:'Afhangen es separable: af va detrás del verbo.', pista_en:'Afhangen is separable: af follows the verb.'}]},
{id:'estilo-indirecto', nivel:'B1', titulo:'Preguntas y estilo indirecto', titulo_en:'Indirect questions and reported speech',
 texto:`<p>Al contar lo que alguien dijo o preguntó, se usa una subordinada (verbo al final):</p>
<p><i>Hij zegt: "Ik ben ziek." → Hij zegt <b>dat</b> hij ziek <b>is</b>.</i></p>
<p>Pregunta de sí/no → <b>of</b>: <i>Ze vraagt <b>of</b> je komt.</i></p>
<p>Pregunta con interrogativo → el mismo interrogativo: <i>Weet jij <b>waar</b> het station <b>is</b>?</i> (forma educada de preguntar)</p>`,
 texto_en:`<p>When you report what someone said or asked, use a subordinate clause (verb at the end):</p>
<p><i>Hij zegt: "Ik ben ziek." → Hij zegt <b>dat</b> hij ziek <b>is</b>.</i></p>
<p>Yes/no question → <b>of</b>: <i>Ze vraagt <b>of</b> je komt.</i></p>
<p>Question-word question → the same question word: <i>Weet jij <b>waar</b> het station <b>is</b>?</i> (a polite way to ask)</p>`,
 ej:[
 {t:'orden', es:'¿Sabes dónde está la estación?', en:'Do you know where the station is?', nl:'Weet jij waar het station is', pista:'Waar + sujeto + verbo al final.', pista_en:'Waar + subject + verb at the end.'},
 {t:'hueco', es:'Pregunta si vienes.', en:"She's asking whether you're coming.", q:'Ze vraagt ___ je komt.', a:['of'], pista:'Pregunta de sí/no indirecta.', pista_en:'Indirect yes/no question.'},
 {t:'orden', es:'Dice que está enfermo.', en:"He says he's ill.", nl:'Hij zegt dat hij ziek is', pista:'Dat + verbo al final.', pista_en:'Dat + verb at the end.'},
 {t:'hueco', es:'No sé cuándo empieza.', en:"I don't know when it starts.", q:'Ik weet niet ___ het begint.', a:['wanneer','hoe laat'], pista:'Interrogativo de tiempo.', pista_en:'Question word for time.'}]}
];
