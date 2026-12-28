import type { BlogPost } from "@/types";
import type { Locale } from "@/i18n/config";

const esContent = `## Una madrugada sin Registro Civil

En la madrugada del sábado 26 de diciembre, alguien atacó la infraestructura tecnológica del Registro Civil del Ecuador. Al día siguiente la institución lo confirmó y [suspendió la emisión de cédulas y pasaportes](https://www.larepublica.ec/blog/2026/12/27/registro-civil-suspende-emision-de-cedulas-y-pasaportes-tras-ataque-cibernetico/) en todo el país y en los consulados. Mientras escribo esto, el 28 de diciembre, no hay fecha para que todo vuelva a funcionar.

En mayo ya había escrito sobre [otra filtración atribuida al Registro Civil](/blog/ai-security-double-edged-sword). Siete meses después vuelvo al mismo tema, y esta vez no quiero hablar solo del ataque. Quiero hablar de lo que dejó a la vista: un país que no sabe bien dónde están los datos de su gente, y que puede hacerlo mucho mejor.

### Lo confirmado, lo que se afirma y lo que no sabemos

**Confirmado por el Registro Civil:**

- hubo un ataque y afectó sus sistemas a escala nacional
- solo siguieron habilitadas las inscripciones de nacimientos y defunciones
- las cédulas caducadas valen hasta el 31 de enero de 2027, sin una prórroga equivalente para los pasaportes
- hay una denuncia en la Fiscalía

**Afirmado por el supuesto atacante, sin verificar:**

- que tiene [16,7 millones de imágenes faciales y unos 166,7 millones de registros de huellas](https://www.extra.ec/noticia/tecnologia/hackeo-registro-civil-confirma-robo-datos-biometricos-seria-grave-172109.html)
- que entró por una [vulnerabilidad de 2021](https://www.primicias.ec/sociedad/ciberataque-registro-civil-ecuador-suspension-servicios-riesgos-140411/) y que borró parte de los sistemas

**Lo que no sabemos:** si se llevaron datos, cuáles y de quién. El Registro Civil [no ha confirmado ninguna extracción](https://www.eltelegrafo.com.ec/noticias/nacionales/210/ataque-cibernetico-paraliza-registro-civil-tramites-pueden-realizar-ecuador). Esa diferencia importa. Un sistema caído no prueba un robo, y un post en un foro tampoco.

## Se cayó uno y se cayeron muchos

Lo que sí pudimos ver todos fue el efecto dominó. El Banco Central [suspendió la atención presencial para firma electrónica](https://www.elcomercio.com/actualidad/negocios/banco-central-suspende-tramites-de-firma-electronica-tras-ciberataque-a-registro-civil/). La app Data593 dejó de mostrar cédulas y licencias. Hubo problemas con [matrimonios civiles ya agendados, citas médicas en línea y reclamos en Arcotel](https://www.primicias.ec/sociedad/ciberataque-registro-civil-tramites-cedulas-firma-electronica-matrimonios-140401/).

Para quien construye software, la lectura es directa: el Registro Civil es una dependencia crítica de medio país, y muchos de los servicios que la usan no tienen un plan para cuando no responde.

Desconectar para contener un ataque es correcto. Lo que no es normal es que nadie haya diseñado qué pasa después. Una clínica no debería dejar de agendar citas porque una consulta de identidad no responde.

## No puedes cambiar tu huella

Si te roban una contraseña, la cambias. Si te clonan la tarjeta, la anulas. Con tu huella y tu cara no puedes hacer ninguna de las dos cosas.

No es un miedo teórico. En 2015, la oficina de personal del gobierno de Estados Unidos reconoció el robo de las huellas de [5,6 millones de personas](https://opm.gov/news/releases/2015/09/cyber-statement-923). En ese momento dijo que la posibilidad de usarlas mal era limitada, y advirtió que eso podía cambiar con la tecnología. Once años después tenemos clonación de voz, deepfakes en tiempo real y bancos que abren cuentas con una selfie.

Por eso, para mí, el futuro de la biometría pasa por tres reglas:

1. **Tu cara no es una contraseña.** Sirve para decir quién eres, no para probarlo sola. Siempre debe ir acompañada de algo que se pueda revocar: un dispositivo, una llave criptográfica, un PIN.
2. **Quien pregunta no se lleva el dato.** Si un banco necesita saber si soy yo, la respuesta debe ser sí o no. Nunca mi foto ni mi huella.
3. **Se diseña suponiendo que ya se filtró.** Aunque la filtración de diciembre no se confirme, un sistema de identidad serio tiene que seguir siendo seguro el día que ocurra.

## ¿Dónde están tus datos?

Haz la prueba. Intenta escribir la lista de instituciones que tienen tu dirección, tu teléfono, tu estado civil, tu historial médico o tus ingresos. Después intenta averiguar quién los consultó este año y para qué.

Yo no puedo completar esa lista, y me dedico a esto.

La [política de transformación digital 2025-2030](https://www.gobiernoelectronico.gob.ec/wp-content/uploads/2025/03/INSTRUMENTO-Politica-Publica-para-la-Transformacion-Digital-Ecuador-2025-2030-MINTEL-signed_f.pdf) del propio Estado ayuda a entender el tamaño del problema:

- **46 instituciones** son fuente de datos del Sistema Nacional de Registros Públicos: Registro Civil, SRI, IESS, ANT, Policía, ministerios, registros de la propiedad y muchas más.
- **4.436 millones de consultas** pasaron por la interoperabilidad desde que existe el servicio hasta octubre de 2024.
- La entidad que administra ese intercambio hace **controles planificados cada año**, y el documento reconoce que no controla a diario cómo se maneja la información personal que circula entre privados.

O sea que los datos sí se mueven, y muchísimo. Lo que falta es que el dueño de esos datos, que eres tú, pueda verlo.

### El mal uso no empezó este año

En 2019 apareció un servidor sin protección en Miami con datos de [unos 20 millones de personas](https://www.vpnmentor.com/blog/report-ecuador-leak/), según quienes lo encontraron, incluidas personas fallecidas. Se lo vinculó a Novaestrat, una consultora ecuatoriana. El ministro de Telecomunicaciones de entonces dijo que [no hubo un hackeo, sino una posible venta](https://planv.com.ec/historias/sociedad/la-peor-filtracion-datos-la-historia-del-ecuador-al-descubierto/) de bases de datos. Ese mismo año, GK contó que el Registro Civil tenía un sistema para [comercializar datos por entre 8 y 30 centavos](https://gk.city/2019/09/22/filtracion-de-datos-en-ecuador/).

Este diciembre, un exfuncionario de ciberseguridad de la Presidencia dijo que hay [APIs del Registro Civil expuestas en internet](https://www.primicias.ec/sociedad/ciberataque-registro-civil-ecuador-suspension-servicios-riesgos-140411/), sin control de cuántas consultas reciben, y que cuando lo advirtió no tuvo respuesta. Es su versión y la institución debería contestarla. Pero describe algo que cualquiera que haya integrado sistemas antiguos reconoce: servicios que nadie inventarió, que nadie apaga y que nadie vigila.

### Por eso los trámites son como son

Un dato justo primero: no somos los peores. El BID calculó que un trámite toma en Ecuador [4,2 horas, contra 5,4 de promedio en la región](https://www.elcomercio.com/actualidad/ecuador-tramites-estudio-bid-latinoamerica/). Es un estudio de 2018 y no encontré una medición oficial más nueva.

El problema es lo poco que hemos avanzado desde ahí. Según la misma política digital, en 2023 solo el **28 %** de los trámites de la Función Ejecutiva se podía hacer completamente en línea. La meta es llegar al 70 % en 2030.

Y cada vez que una institución te pide una copia de la cédula, te está pidiendo que hagas a mano el trabajo que sus sistemas no hacen entre ellos. Tú eres la integración.

## Leyes no nos faltan

- La [ley de optimización de trámites](https://www.tce.gob.ec/wp-content/uploads/2022/01/Ley-Organica-para-la-optimizacion-de-tramites-administrativos.pdf) dice desde 2018, en su artículo 11, que las entidades no pueden exigirte documentos con información que ya está en las bases del sistema de registros públicos.
- La ley de protección de datos existe desde 2021, y este año se aprobó una norma que obliga a [notificar una vulneración en cinco días término](https://mundocalidad.com/index.php/2026/11/27/ecuador-notificacion-brechas-datos-spdp/).
- La [ley de ciberseguridad](https://www.eldiario.ec/ecuador/en-vigencia-la-ley-organica-para-el-fortalecimiento-de-la-ciberseguridad-22052026/) está vigente desde el 22 de mayo.

Las primeras sanciones por protección de datos fueron contra la LigaPro y la Federación de Fútbol, por sus aplicaciones para hinchas. Está bien que existan. Pero no encontré ninguna contra una institución pública, y el Estado es quien más datos nuestros tiene.

Nos falta ejecutar, medir y responder.

## Lo que yo haría, como ingeniero

### Un solo sistema para todo el país

Lo más adecuado, para mí, es que el Ecuador funcione sobre **un mismo macrosistema**. Un solo lugar donde se maneje el país completo: identidad, salud, impuestos, tránsito, educación, propiedades, justicia. Que no sea de un ministerio ni del gobierno de turno, sino de todas las entidades, que lo controlan y lo gestionan juntas.

Hoy cada institución compra su sistema, contrata a su proveedor, define sus formatos y guarda su propia copia de ti. Son decenas de versiones de la misma persona, y la seguridad del conjunto es la de la institución más débil. Con un macrosistema:

- **Existes una sola vez.** Cambias tu dirección en un lugar y cambia para todos.
- **Hay una sola puerta.** Un portal, una identidad, un historial de tus trámites.
- **Hay un solo estándar de seguridad.** El municipio más pequeño queda protegido igual que el SRI.
- **El gasto se junta.** En lugar de decenas de equipos resolviendo lo mismo con poco presupuesto, un equipo fuerte y permanente.

La objeción obvia es la que acabamos de vivir: si todo está en un mismo lugar, ¿no se cae todo junto? Sí, si se construye mal. Por eso **un solo sistema no puede ser una sola base de datos gigante**. Tiene que ser una plataforma común por fuera y compartimentos separados por dentro:

- cada entidad es responsable de sus datos, con sus propias llaves de cifrado
- si cae un compartimento, los demás siguen funcionando
- ningún administrador, de ninguna institución, puede verlo todo
- los cambios importantes necesitan la aprobación de varias entidades, y la auditoría es independiente

Ese último punto no es solo técnico. Un sistema que lo sabe todo de todos también puede servir para vigilar. Que lo gobiernen todas las entidades, con reglas públicas, es lo que evita que termine siendo de una.

### Lo que el país puede empezar ya

1. **Inventariar.** Qué sistemas existen, qué APIs están expuestas, qué versión corre cada servidor y quién responde por cada uno. No se puede proteger lo que nadie sabe que existe.
2. **Cumplir el artículo 11.** Pedir cada dato una sola vez. Es ley hace ocho años.
3. **Mostrar quién miró tus datos.** Una pantalla donde cada ciudadano vea qué institución consultó su información, cuándo y para qué.
4. **Dejar de repartir biometría.** Respuestas de sí o no, plantillas cifradas en lugar de imágenes, llaves en hardware dedicado y límites de consulta en cada API.
5. **Ensayar la caída.** Respaldos fuera de línea, restauraciones probadas con cronómetro y un modo de contingencia para cada servicio que dependa de la identidad.
6. **Contar la verdad rápido.** Un informe técnico público después de cada incidente: qué pasó, qué se perdió y qué cambió.
7. **Planificar a diez años.** Un equipo técnico de carrera y un presupuesto que sobrevivan al cambio de gobierno.

### Lo que nos toca a los profesionales

Los sistemas del Estado también los construimos nosotros, como funcionarios, como proveedores o como consultores. Así que esto también va para mí:

- No aceptes un proyecto público sin presupuesto para mantenimiento y seguridad. El día del lanzamiento es el comienzo.
- No uses datos reales de ciudadanos en ambientes de prueba. Nunca.
- No guardes un dato solo "por si acaso". Lo que no guardas no se puede filtrar.
- Deja documentación y estándares abiertos, para que el siguiente equipo no dependa de ti.
- Si encuentras una falla, repórtala por escrito. Y si diriges una institución, contesta esos reportes.

## La utopía necesaria: Ecuador, 2035

Nace una niña en Macas. El hospital registra el nacimiento y con eso ya existe para el país: tiene identidad, tiene pediatra, tiene cupo en la escuela cuando le toque. Sus padres no llenaron un formulario ni hicieron una fila.

A los 18 abre un negocio en una tarde, desde su celular. Nadie le pide una copia de nada. Cuando su banco verifica quién es, recibe un sí y nada más. Una vez al mes revisa quién consultó sus datos, y si algo no cuadra, lo reclama ahí mismo.

Un sábado de madrugada alguien ataca uno de los compartimentos. Se aísla en minutos. El lunes hay un informe público. El resto del país casi no se entera.

Suena lejano, pero las piezas existen. En Estonia, un país con menos habitantes que Guayaquil, cada autoridad opera sus propios sistemas y todos se conectan por [X-Road](https://e-estonia.com/service/interoperability-services/) desde 2001. Sus ciudadanos tienen un [registro](https://ria.ee/en/state-information-system/people-centred-data-exchange/data-tracker) de lo que se hace con sus datos.

Tampoco es perfecta. En 2021 alguien aprovechó una falla y [descargó 286.438 fotos de documentos](https://therecord.media/estonia-says-a-hacker-downloaded-286000-id-photos-from-government-database). La diferencia está en lo que pasó después: lo detectaron, detuvieron a un sospechoso en cuestión de días y avisaron a cada persona afectada. Esa es la meta real. No un sistema que nunca falla, sino uno que falla poco, se da cuenta rápido y te lo dice.

## Qué puedes hacer tú hoy

El país que describí arriba va a tardar años. Mientras tanto, hay cosas que dependen solo de nosotros, y la mayoría toma menos de una tarde.

### Protege lo que todavía puedes cambiar

- **Desconfía de la urgencia.** Si una llamada o un mensaje usa el ataque como excusa para pedirte datos, claves o un pago, cuelga y llama tú al número oficial de la institución.
- **Activa el segundo factor** en tu banco, tu correo y tu WhatsApp. Cuando te den la opción, usa una app y no SMS. Empieza por el correo: con él se recuperan casi todas tus otras cuentas.
- **No repitas contraseñas.** Un gestor de contraseñas las crea y las recuerda por ti.
- **Acuerda una palabra clave con tu familia.** Si alguien llama con la voz de tu hijo pidiendo dinero, la palabra vale más que la voz.
- **Marca las copias de tu cédula.** Si tienes que enviar una foto, escribe encima para quién es, para qué y la fecha. Así cuesta más usarla para otra cosa.
- **No busques tus datos en páginas que prometen decirte si te filtraron** a cambio de tu número de cédula. Muchas veces la trampa es esa.

### Vigila lo que se hace con tu nombre

- **Pide tu reporte de crédito.** La Superintendencia de Bancos lo entrega [gratis y en línea](https://www.primicias.ec/economia/tutorial-score-buro-credito-puntaje-reporte-gratis-superintendencia-bancos-116017/). Revísalo cada cierto tiempo durante el próximo año, no solo esta semana.
- **Activa las notificaciones de tu banco** para cada movimiento, aunque sea de un dólar.
- **Si aparece algo que no hiciste, actúa el mismo día.** Reclama por escrito a la entidad, guarda capturas y números de trámite, y denuncia en la Fiscalía.

### Pregunta y reclama

- **Antes de entregar un dato, haz tres preguntas:** para qué lo necesitan, cuánto tiempo lo guardan y con quién lo comparten. Si no saben responder, ya tienes una respuesta.
- **Pide una alternativa a tu huella.** Un gimnasio o un edificio casi nunca la necesita: una tarjeta o un código hacen lo mismo, y se pueden cambiar.
- **Ejerce tu derecho de acceso.** La ley te permite saber qué datos tuyos tiene una institución y para qué los usa. Pídelo por escrito.
- **Si no te responden, denuncia.** Primero se reclama a quien tiene tus datos. Si en 15 días no hay una respuesta satisfactoria, puedes llevar el caso a la Superintendencia de Protección de Datos, que tiene un [formulario en línea](https://www.elcomercio.com/actualidad/asi-puedes-denunciar-en-linea-el-uso-indebido-de-tus-datos-personales-en-ecuador/) desde julio.

### Cuida a los demás

- **Siéntate diez minutos con tus padres y tus abuelos.** Explícales qué pasó, qué estafas pueden venir y que siempre pueden colgar y llamarte.
- **No compartas la base ni capturas con datos de otras personas**, aunque sea para demostrar que la filtración es real. Cada reenvío le hace daño a alguien.
- **Comparte información confirmada.** El miedo también es una herramienta para los estafadores.
- **Haz que importe.** Pregúntales a tus autoridades y a los próximos candidatos cuál es su plan para proteger tus datos, con qué presupuesto y en qué plazo. Lo que nadie pregunta, nadie lo prioriza.

Nada de esto reemplaza lo que le toca al Estado. Pero un país que pregunta es mucho más difícil de ignorar.

## Lo pequeño como ventaja

Siempre decimos que somos un país pequeño, como si fuera una disculpa. En esto es una ventaja. Dieciocho millones de personas caben en un sistema bien hecho. Hay empresas que atienden a muchas más todos los días.

Tenemos las leyes, tenemos profesionales capaces y ahora tenemos una razón que nadie puede ignorar. Lo que pasó el 26 de diciembre puede ser otra noticia que olvidamos en febrero, o el momento en que decidimos construir el país digital que necesitamos.

Tu huella no se puede cambiar. La forma en que el país la cuida, sí.

*Este post refleja lo que se sabía el 28 de diciembre de 2026. La investigación sigue abierta y voy a actualizarlo si algo importante cambia.*
`;

const enContent = `## A morning without a civil registry

In the early hours of Saturday, December 26, someone attacked the technology infrastructure of Ecuador's civil registry, the Registro Civil. The next day the institution confirmed it and [suspended ID cards and passports](https://www.larepublica.ec/blog/2026/12/27/registro-civil-suspende-emision-de-cedulas-y-pasaportes-tras-ataque-cibernetico/) nationwide and at its consulates. As I write this, on December 28, there's no date for everything to be back.

In May I had already written about [another leak attributed to the Registro Civil](/blog/ai-security-double-edged-sword). Seven months later I'm back on the same subject, and this time I don't want to talk only about the attack. I want to talk about what it exposed: a country that doesn't really know where its people's data is, and that can do much better.

### What's confirmed, what's claimed and what we don't know

**Confirmed by the Registro Civil:**

- there was an attack and it affected its systems nationwide
- only birth and death registrations stayed available
- expired ID cards are valid until January 31, 2027, with no equivalent extension for passports
- a complaint was filed with the prosecutor's office

**Claimed by the alleged attacker, unverified:**

- having [16.7 million face images and about 166.7 million fingerprint records](https://www.extra.ec/noticia/tecnologia/hackeo-registro-civil-confirma-robo-datos-biometricos-seria-grave-172109.html)
- getting in through a [vulnerability from 2021](https://www.primicias.ec/sociedad/ciberataque-registro-civil-ecuador-suspension-servicios-riesgos-140411/) and wiping part of the systems

**What we don't know:** whether data was taken, which data and whose. The Registro Civil [hasn't confirmed any extraction](https://www.eltelegrafo.com.ec/noticias/nacionales/210/ataque-cibernetico-paraliza-registro-civil-tramites-pueden-realizar-ecuador). That difference matters. A system that's down doesn't prove a theft, and neither does a forum post.

## One went down and took many with it

What we could all see was the domino effect. The Central Bank [suspended in-person service for electronic signatures](https://www.elcomercio.com/actualidad/negocios/banco-central-suspende-tramites-de-firma-electronica-tras-ciberataque-a-registro-civil/). Data593, the government's app, stopped showing ID cards and driver's licenses. There were problems with [civil weddings already booked, online medical appointments and complaints to the telecom regulator](https://www.primicias.ec/sociedad/ciberataque-registro-civil-tramites-cedulas-firma-electronica-matrimonios-140401/).

If you build software, the reading is straightforward: the Registro Civil is a critical dependency for half the country, and many of the services that use it have no plan for when it doesn't answer.

Disconnecting to contain an attack is the right call. What isn't normal is that nobody designed what happens next. A clinic shouldn't stop booking appointments because an identity lookup times out.

## You can't change your fingerprint

If someone steals your password, you change it. If they clone your card, you cancel it. With your fingerprint and your face you can do neither.

This isn't a theoretical fear. In 2015, the US government's personnel office acknowledged the theft of [5.6 million people's fingerprints](https://opm.gov/news/releases/2015/09/cyber-statement-923). At the time it said the potential for misuse was limited, and warned that technology could change that. Eleven years later we have voice cloning, real-time deepfakes and banks that open accounts with a selfie.

So, for me, the future of biometrics comes down to three rules:

1. **Your face is not a password.** It can say who you are, but it can't prove it alone. It always has to come with something that can be revoked: a device, a cryptographic key, a PIN.
2. **Whoever asks doesn't get to keep the data.** If a bank needs to know whether it's me, the answer should be yes or no. Never my photo or my fingerprint.
3. **Design as if it already leaked.** Even if December's leak is never confirmed, a serious identity system has to stay secure on the day it happens.

## Where is your data?

Try this. Write down every institution that has your address, your phone number, your marital status, your medical history or your income. Then try to find out who looked at it this year, and why.

I can't complete that list, and this is what I do for a living.

The state's own [2025-2030 digital transformation policy](https://www.gobiernoelectronico.gob.ec/wp-content/uploads/2025/03/INSTRUMENTO-Politica-Publica-para-la-Transformacion-Digital-Ecuador-2025-2030-MINTEL-signed_f.pdf) helps show the size of the problem:

- **46 institutions** are data sources for the National System of Public Registries: the civil registry, the tax authority, social security, the transit agency, the police, ministries, property registries and many more.
- **4.436 billion queries** went through the interoperability service from its start until October 2024.
- The body that runs that exchange does **planned checks once a year**, and the document acknowledges it doesn't oversee day to day how personal information moving between private parties is handled.

So the data does move, a lot. What's missing is a way for its owner, which is you, to see it.

### The misuse didn't start this year

In 2019 an unprotected server turned up in Miami with data on [about 20 million people](https://www.vpnmentor.com/blog/report-ecuador-leak/), according to the researchers who found it, including some who had died. It was linked to Novaestrat, an Ecuadorian consultancy. The telecommunications minister at the time said there was [no hack, but a possible sale](https://planv.com.ec/historias/sociedad/la-peor-filtracion-datos-la-historia-del-ecuador-al-descubierto/) of databases. That same year, the outlet GK reported that the Registro Civil had a system for [selling data at 8 to 30 cents](https://gk.city/2019/09/22/filtracion-de-datos-en-ecuador/).

This December, a former cybersecurity official from the Presidency said there are [Registro Civil APIs exposed on the internet](https://www.primicias.ec/sociedad/ciberataque-registro-civil-ecuador-suspension-servicios-riesgos-140411/), with no control over how many queries they take, and that he got no answer when he raised it. That's his account, and the institution should respond to it. But it describes something anyone who has integrated old systems will recognize: services nobody inventoried, nobody turns off and nobody watches.

### That's why paperwork is the way it is

A fair point first: we aren't the worst. The Inter-American Development Bank estimated that a government procedure takes [4.2 hours in Ecuador, against a regional average of 5.4](https://www.elcomercio.com/actualidad/ecuador-tramites-estudio-bid-latinoamerica/). That study is from 2018, and I couldn't find a newer official measurement.

The problem is how little we've moved since. According to the same digital policy, in 2023 only **28%** of the executive branch's procedures could be done entirely online. The goal is 70% by 2030.

And every time an institution asks you for a copy of your ID card, it's asking you to do by hand what its systems don't do between themselves. You are the integration.

## We're not short on laws

- The [administrative procedures law](https://www.tce.gob.ec/wp-content/uploads/2022/01/Ley-Organica-para-la-optimizacion-de-tramites-administrativos.pdf) has said since 2018, in article 11, that agencies can't demand documents containing information already held in the public registry system.
- The data protection law has existed since 2021, and this year a rule was approved that requires [reporting a breach within five working days](https://mundocalidad.com/index.php/2026/11/27/ecuador-notificacion-brechas-datos-spdp/).
- The [cybersecurity law](https://www.eldiario.ec/ecuador/en-vigencia-la-ley-organica-para-el-fortalecimiento-de-la-ciberseguridad-22052026/) has been in force since May 22.

The first data protection fines went to the professional football league and the football federation, over their fan apps. I'm glad they exist. But I found none against a public institution, and the state is the one holding most of our data.

What we lack is execution, measurement and accountability.

## What I would do, as an engineer

### One system for the whole country

The best option, in my view, is for Ecuador to run on **a single macro-system**. One place where the entire country is managed: identity, health, taxes, transit, education, property, justice. It wouldn't belong to a ministry or to whichever government is in office, but to all the institutions, which control it and run it together.

Today each institution buys its own system, hires its own vendor, defines its own formats and keeps its own copy of you. That's dozens of versions of the same person, and the whole is only as secure as its weakest institution. With one macro-system:

- **You exist once.** You change your address in one place and it changes for everyone.
- **There's one door.** One portal, one identity, one history of your procedures.
- **There's one security standard.** The smallest municipality is protected as well as the tax authority.
- **Spending adds up.** Instead of dozens of teams solving the same thing on small budgets, one strong, permanent team.

The obvious objection is what we just lived through: if everything is in one place, doesn't it all go down together? Yes, if it's built badly. That's why **one system can't mean one giant database**. It has to be a common platform on the outside and separate compartments on the inside:

- each institution is responsible for its data, with its own encryption keys
- if one compartment goes down, the others keep working
- no administrator, from any institution, can see everything
- major changes need approval from several institutions, and auditing is independent

That last point isn't only technical. A system that knows everything about everyone can also be used for surveillance. Having every institution govern it, under public rules, is what keeps it from ending up in the hands of one.

### What the country can start now

1. **Take inventory.** Which systems exist, which APIs are exposed, which version each server runs and who answers for each one. You can't protect what nobody knows is there.
2. **Comply with article 11.** Ask for each piece of data once. It's been the law for eight years.
3. **Show who looked at your data.** One screen where each citizen sees which institution queried their information, when and why.
4. **Stop handing out biometrics.** Yes-or-no answers, encrypted templates instead of images, keys in dedicated hardware and rate limits on every API.
5. **Rehearse the outage.** Offline backups, restores tested against the clock and a fallback mode for every service that depends on identity.
6. **Tell the truth quickly.** A public technical report after each incident: what happened, what was lost and what changed.
7. **Plan for ten years.** A career technical team and a budget that outlive a change of government.

### What's on us, the professionals

We build the state's systems too, as public servants, vendors or consultants. So this is also for me:

- Don't take on a public project with no budget for maintenance and security. Launch day is the beginning.
- Don't use real citizens' data in test environments. Ever.
- Don't store something "just in case". What you don't keep can't leak.
- Leave documentation and open standards behind, so the next team doesn't depend on you.
- If you find a flaw, report it in writing. And if you run an institution, answer those reports.

## The necessary utopia: Ecuador, 2035

A girl is born in Macas, in the Amazon. The hospital records the birth, and with that she exists for the country: she has an identity, a pediatrician and a place at school when the time comes. Her parents didn't fill in a form or stand in a line.

At 18 she opens a business in an afternoon, from her phone. Nobody asks her for a copy of anything. When her bank checks who she is, it gets a yes and nothing else. Once a month she looks at who queried her data, and if something doesn't add up, she disputes it right there.

One Saturday before dawn, someone attacks one of the compartments. It's isolated in minutes. On Monday there's a public report. The rest of the country barely notices.

It sounds far away, but the pieces exist. In Estonia, a country with fewer people than Guayaquil, each authority runs its own systems and they've all connected through [X-Road](https://e-estonia.com/service/interoperability-services/) since 2001. Its citizens have a [record](https://ria.ee/en/state-information-system/people-centred-data-exchange/data-tracker) of what is done with their data.

It isn't perfect either. In 2021 someone exploited a flaw and [downloaded 286,438 ID photos](https://therecord.media/estonia-says-a-hacker-downloaded-286000-id-photos-from-government-database). The difference is what happened next: they detected it, arrested a suspect within days and notified every person affected. That's the real goal. Not a system that never fails, but one that fails rarely, notices fast and tells you.

## What you can do today

The country I described above will take years. In the meantime, some things depend only on us, and most of them take less than an afternoon.

### Protect what you can still change

- **Distrust urgency.** If a call or message uses the attack as an excuse to ask for data, passwords or a payment, hang up and call the institution's official number yourself.
- **Turn on two-factor authentication** for your bank, your email and WhatsApp. When you have the choice, use an app rather than SMS. Start with email: it's how almost all your other accounts are recovered.
- **Don't reuse passwords.** A password manager creates them and remembers them for you.
- **Agree on a code word with your family.** If someone calls with your son's voice asking for money, the word is worth more than the voice.
- **Mark copies of your ID card.** If you have to send a photo, write on it who it's for, what it's for and the date. That makes it harder to use for anything else.
- **Don't look yourself up on pages that promise to tell you whether you were leaked** in exchange for your ID number. Often, that is the trap.

### Watch what's done in your name

- **Request your credit report.** In Ecuador, the banking regulator provides it [free and online](https://www.primicias.ec/economia/tutorial-score-buro-credito-puntaje-reporte-gratis-superintendencia-bancos-116017/). Check it every so often over the next year, not just this week.
- **Turn on your bank's notifications** for every transaction, even a one-dollar one.
- **If something shows up that you didn't do, act the same day.** Complain in writing to the institution, keep screenshots and case numbers, and report it to the prosecutor's office.

### Ask and complain

- **Before handing over data, ask three questions:** what they need it for, how long they keep it and who they share it with. If they can't answer, you have your answer.
- **Ask for an alternative to your fingerprint.** A gym or an apartment building almost never needs it: a card or a code does the same job, and can be changed.
- **Use your right of access.** The law lets you find out what data an institution holds on you and what it uses it for. Ask in writing.
- **If they don't answer, report it.** You complain first to whoever holds your data. If there's no satisfactory answer within 15 days, you can take the case to the data protection authority, which has had an [online form](https://www.elcomercio.com/actualidad/asi-puedes-denunciar-en-linea-el-uso-indebido-de-tus-datos-personales-en-ecuador/) since July.

### Look after others

- **Sit down for ten minutes with your parents and grandparents.** Explain what happened, which scams may follow, and that they can always hang up and call you.
- **Don't share the database or screenshots with other people's data**, even to prove the leak is real. Every forward hurts someone.
- **Share confirmed information.** Fear is a tool for scammers too.
- **Make it matter.** Ask your authorities and the next candidates what their plan is for protecting your data, with what budget and by when. What nobody asks about, nobody prioritizes.

None of this replaces what the state has to do. But a country that asks questions is much harder to ignore.

## Small as an advantage

We always say we're a small country, as if it were an apology. Here it's an advantage. Eighteen million people fit in one well-built system. There are companies that serve many more every day.

We have the laws, we have capable professionals and now we have a reason nobody can ignore. What happened on December 26 can be one more headline we forget by February, or the moment we decided to build the digital country we need.

You can't change your fingerprint. You can change how a country looks after it.

*This post reflects what was known on December 28, 2026. The investigation is still open and I'll update it if something important changes.*
`;

export const yourFingerprintCantBeChanged: Record<Locale, BlogPost> = {
  en: {
    slug: "your-fingerprint-cant-be-changed",
    title:
      "You Can't Change Your Fingerprint: the Civil Registry Attack and the Digital Country Ecuador Needs",
    date: "December 28, 2026",
    excerpt:
      "An attack on Ecuador's civil registry stopped ID cards, passports and half a dozen services that depend on it. What's confirmed, what it means for biometrics, why nobody knows where their data is, and what I would build instead.",
    imageUrl: "/blog/your-fingerprint-cant-be-changed.webp",
    imageAiHint:
      "sober dark editorial cover: a diagram of public services all connected to one failed identity node in amber, a fingerprint badge and a notice panel; lots of empty space, no logos",
    author: "Sebastian Alvarez",
    tags: [
      "Cybersecurity",
      "Ecuador",
      "Data Protection",
      "Digital Government",
      "Architecture",
    ],
    content: enContent,
  },
  es: {
    slug: "your-fingerprint-cant-be-changed",
    title:
      "Tu huella no se puede cambiar: el ataque al Registro Civil y el país digital que Ecuador necesita",
    date: "December 28, 2026",
    excerpt:
      "Un ataque al Registro Civil detuvo cédulas, pasaportes y varios servicios que dependen de él. Qué está confirmado, qué significa para la biometría, por qué nadie sabe dónde están sus datos y qué construiría yo en su lugar.",
    imageUrl: "/blog/your-fingerprint-cant-be-changed.es.webp",
    imageAiHint:
      "portada editorial oscura y sobria: un diagrama de servicios públicos conectados a un único nodo de identidad caído en ámbar, una huella y un panel de aviso; mucho espacio vacío, sin logotipos",
    author: "Sebastian Alvarez",
    tags: [
      "Ciberseguridad",
      "Ecuador",
      "Protección de Datos",
      "Gobierno Digital",
      "Arquitectura",
    ],
    content: esContent,
  },
};
