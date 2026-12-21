import type { BlogPost } from "@/types";
import type { Locale } from "@/i18n/config";

const esContent = `## Un lenguaje que no está hecho para mí

Esta semana Anthropic publicó [Rattle](https://github.com/anthropics/rattle). Es un lenguaje parecido a Rust, con tipos dependientes, en el que cada función lleva un contrato y una prueba formal de que lo cumple. Las pruebas no se quedan en el código fuente: llegan hasta los bytes del ejecutable que corre en un procesador x86. Si una prueba falla, el build no pasa. Y el repositorio trae dos Agent Skills para que un modelo escriba el programa y sus pruebas.

La frase que más me quedó del README es esta: la verificación formal es una tecnología crítica para desarrollar software correcto y seguro *"when LLMs write most code"*. Cuando los modelos escriban la mayor parte del código. No "si algún día". Cuando.

Rattle es un *research preview*. Anthropic lo dice sin rodeos: no está auditado, sus pruebas no han pasado revisión de pares, tiene huecos conocidos y no se debe usar en producción. No vengo a vender un lenguaje. Vengo a contar por qué, leyendo ese README un domingo, sentí que algo cambió de categoría.

### Go se diseñó pensando en juniors

En 2007, en Google, un build de un binario grande en C++ tardaba unos 45 minutos. Según el propio [Rob Pike](https://go.dev/talks/2012/splash.article), Go nació durante una de esas esperas. Lo que más me impresiona de esa charla no es la parte de los tiempos de compilación, sino esta otra: el lenguaje tenía que ser familiar, parecido a C, porque los programadores de Google *"are early in their careers"*. Están empezando su carrera. Había que volverlos productivos rápido, así que el lenguaje no podía ser demasiado radical.

Léanlo otra vez. Uno de los lenguajes más usados en backend se diseñó, entre otras cosas, para que alguien recién salido de la universidad pudiera leerlo y escribirlo sin sufrir. Menos características, menos magia, una sola forma de formatear el código. Todo pensado para el humano que lo escribe y para el humano que lo revisa después.

Rattle va en la dirección contraria. Toma algo parecido a Rust, que ya es exigente, y le suma contratos y pruebas en una teoría de tipos dependientes. Para una persona, escribir todo eso a mano es lento y agotador. A Anthropic no le importa, y tiene sentido que no le importe: quien lo va a escribir es un agente. A un agente no le pesa la sintaxis, no se cansa de probar un lema por quinta vez y no necesita que el lenguaje sea amable. Lo que necesita es que un verificador le diga, sin opiniones, si lo que hizo está bien.

Hace veinte años diseñábamos lenguajes para que el junior pudiera entrar. Hoy se diseñan para que el agente no se pueda equivocar. Esa diferencia es el tema de este post.

## Ya no construimos solo para humanos

Rattle no salió de la nada. Es el último paso de una escalera que llevo rato mirando, y que he contado en varias charlas:

- **Noviembre de 2024.** Anthropic publica el [Model Context Protocol](https://www.anthropic.com/news/model-context-protocol), una forma estándar de que un modelo use herramientas y datos. Una API, pero pensada para que la consuma un agente.
- **2025.** Llegan las Agent Skills: carpetas con instrucciones y scripts que un agente carga cuando las necesita. Documentación, pero escrita para que la lea una máquina.
- **Abril y mayo de 2026.** Claude Managed Agents y, después, la [orquestación multiagente](https://faq.com.tw/en/developer-tools/2026-05-17-code-with-claude-2026-managed-agents-en/): un agente líder que reparte trabajo a subagentes en paralelo.
- **Noviembre de 2026.** [Claude Ship](https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/): agentes que revisan pull requests, arreglan el CI que falla, resuelven conflictos y, con una política escrita en el repo, aprueban cambios. Todavía en beta, y con la recomendación de empezar en modo observador, pero la intención está clara.
- **Diciembre de 2026.** Rattle: un lenguaje entero cuyo usuario principal no es una persona.

Fíjense en el patrón. Primero le dimos herramientas al agente. Después le dimos documentación. Después le dimos compañeros. Después le dimos permiso para aprobar. Ahora le estamos dando un lenguaje. Cada paso saca a un humano de un lugar donde antes era obligatorio.

## Lo que les decía a los estudiantes

Durante años di la misma charla con pequeñas variaciones. Empezaba en la época en que escribíamos cada línea de un proyecto, lo desplegábamos a mano en un servidor y lo hacíamos crecer con equipos grandes: backend, frontend, QA, infraestructura, diseño, un PM que coordinaba a todos. Terminaba en el presente: empresas de millones de dólares donde una sola persona hace toda la parte técnica, y a veces también el marketing, con productos que salen en semanas.

El caso que siempre uso es [Base44](https://techcrunch.com/2025/06/18/6-month-old-solo-owned-vibe-coder-base44-sells-to-wix-for-80m-cash). Maor Shlomo la construyó prácticamente solo y, seis meses después, Wix la compró por unos 80 millones de dólares en efectivo. Para ser justo: cuando se cerró la venta ya tenía ocho empleados, todos contratados en las últimas semanas. Pero el producto que valía 80 millones lo levantó una persona.

Con eso les decía a los que empiezan a estudiar software, sistemas, TI o cualquier carrera afín: tienen una oportunidad que mi generación no tuvo. Pueden ganar dinero relativamente fácil mientras estudian, y quizás armar un emprendimiento desde las aulas que les permita vivir tranquilos.

Sigo creyendo una parte de eso. Pero cada vez que doy esa charla me quedo con más preguntas que respuestas.

## Lo que muestran los datos

Los números de Estados Unidos son los más completos, así que empiezo por ahí:

- En el estudio [Canaries in the Coal Mine](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/), el Stanford Digital Economy Lab usó datos de nómina de ADP y encontró que, desde que se masificó la IA generativa, los trabajadores de 22 a 25 años en las ocupaciones más expuestas tienen un 16 % menos de empleo relativo, incluso controlando por lo que pasa en cada empresa.
- Burning Glass Institute y Girls Who Code revisaron decenas de millones de avisos de empleo. Entre inicios de 2022 e inicios de 2026, la proporción de vacantes de desarrollo que piden dos años de experiencia o menos bajó de 19,3 % a 14,1 %, y el número de vacantes de entrada cayó casi 30 % desde el lanzamiento de ChatGPT ([Fortune](https://fortune.com/2026/12/08/young-workers-ai-entry-level-software-jobs-bar-going-up-burning-glass-girls-who-code/)).
- En abril de 2025, el CEO de Shopify le escribió a toda la empresa que, antes de pedir más personas, cada equipo tenía que [demostrar que la IA no podía hacer ese trabajo](https://fortune.com/2025/04/08/shopify-ceo-ai-automation-no-new-hires-tech-jobs/).
- El propio [Economic Index de Anthropic](https://www.anthropic.com/research/impact-software-development) encontró que el 79 % de las conversaciones en Claude Code eran automatización, es decir, la IA haciendo la tarea, frente al 49 % en Claude.ai. Y que las startups usaban Claude Code bastante más que las grandes empresas.

En Latinoamérica los datos públicos son más escasos, pero las señales van en la misma dirección, y vienen de empresas que conocemos de cerca:

- **Mercado Libre** tiene unos 20.000 desarrolladores usando herramientas de IA. En el segundo trimestre de 2026 reportó un aumento interanual de 110 % en entregas de código, y su CFO dijo que el código escrito por humanos ya es la excepción ([IT Masters Mag](https://www.itmastersmag.com/inteligencia-artificial/mercado-libre-gasto-desarrollo-ia-q2-2026/)). A inicios de año la prensa ya contaba que la empresa [frenaba la contratación de programadores](https://www.elfinancierocr.com/tecnologia/mercado-libre-frena-la-contratacion-de/TEVIG2G7LBGPTKWHMUVS7E4UYQ/story/) para apostar por la IA. No hablamos de despidos: hablamos de los puestos que ya no se abren.
- **Globant**, probablemente la empresa de servicios de software más grande que salió de la región, desvinculó en junio de 2025 a unas [1.000 personas](https://www.lanacion.com.ar/economia/IA/globant-despidio-a-1000-empleados-a-nivel-global-nid24062025/), el 3 % de su plantilla, dentro de un giro hacia servicios de IA. Su apuesta se llama "AI Pods": equipos de agentes supervisados por expertos, vendidos por suscripción en lugar de por horas.

Esa última parte me parece la más importante. Durante dos décadas, el modelo de servicios en Latinoamérica funcionó así: una empresa de afuera contrata horas de desarrollo, y esas horas las ponen muchísimos juniors y semi seniors que aprenden en el camino. Fue la puerta de entrada de muchos de nosotros. Si lo que se vende ya no son horas de personas sino resultados de agentes con un experto encima, esa puerta se achica justo aquí, donde más gente entraba por ella.

### Lo que los datos no dicen

Quiero ser honesto, porque esto no es un post para asustar por asustar. La caída en vacantes junior empezó antes de ChatGPT, cuando subieron las tasas de interés y las empresas tecnológicas dejaron de contratar después de haber contratado de más en 2021 y 2022. Hay economistas que creen que la IA está recibiendo la culpa de esa resaca. El mismo investigador de Burning Glass reconoce que hay algo de verdad en eso, aunque cree que no alcanza para explicar el tamaño de la caída.

Y hay otra lectura de los mismos números que me parece más útil que el pánico: la vara está subiendo. A los juniors no se les está pidiendo menos. Se les está pidiendo lo que antes se le pedía a un semi senior.

## Las preguntas que no me dejan dormir

### ¿Dónde quedan los juniors?

Para mí, este es el problema más serio, y no es solo de los juniors. Todo senior que conozco fue junior en algún equipo que le tuvo paciencia. Aprendimos rompiendo cosas pequeñas, con alguien al lado que revisaba nuestros pull requests y nos explicaba por qué no.

Si una empresa deja de contratar juniors porque un agente hace ese trabajo más barato, en cinco años no va a tener a quién ascender. Ese ahorro tiene una cuenta pendiente, y la paga toda la industria a la vez.

**Lo que creo que puede funcionar:** que el junior deje de ser "el que escribe el código fácil" y pase a ser "el que opera y verifica el trabajo de los agentes, con un senior que lo revisa a él". Es un rol más exigente, pero existe, y es justamente el tipo de trabajo que herramientas como Claude Ship todavía escalan a un humano.

### ¿Van a tener que emprender en lugar de buscar trabajo?

Muchos sí, y no lo digo como algo malo. Hoy una persona con criterio puede construir, desplegar y vender un producto en semanas. Eso antes era imposible.

Pero no quiero vender Base44 como si fuera lo normal. Por cada historia así hay miles de productos que nadie usa. Emprender no reemplaza al empleo tradicional como forma de aprender: lo complementa. **Lo que les recomiendo:** construyan productos reales mientras estudian, aunque sean pequeños, y cóbrenlos. Un cliente que paga cinco dólares les enseña más sobre software que un proyecto de fin de semestre.

### ¿Un CTO y un par de managers van a manejar un enjambre de agentes?

En empresas pequeñas, creo que ya está pasando, solo que todavía no lo llamamos así. Hablo de esto más abajo, porque es la parte que más me inquieta y la que más quiero pensar en voz alta.

### ¿Vale la pena estudiar cinco años de ingeniería?

Tiene su propia sección, porque mi respuesta es incómoda.

## El departamento de TI como enjambre

Esto es lo que imagino, y creo que está más cerca de lo que parece.

Una empresa mediana. En lugar de un departamento de TI con cuarenta personas, hay tres o cuatro humanos muy capacitados:

1. **Alguien que decide qué se construye y por qué.** Habla con negocio, entiende el costo de cada decisión y escribe la intención en un formato que un agente puede ejecutar.
2. **Alguien que diseña los límites.** Dónde vive cada tipo de trabajo, qué servicio puede hablar con cuál, qué número tiene que cumplirse. Es el arquitecto, pero sus documentos no son para humanos: son contratos que se verifican.
3. **Alguien que responde por el riesgo.** Seguridad, cumplimiento y la decisión final cuando algo sale mal. La responsabilidad no se delega a un modelo.

Debajo, un enjambre. Agentes que implementan a partir de una especificación. Agentes que escriben las pruebas. Agentes que revisan, que arreglan el CI y que aprueban según una política escrita en el repositorio. Agentes que despliegan, observan los percentiles y abren un incidente cuando el p99 se dispara. Y, si algo como Rattle madura, agentes que no solo dicen que el código funciona, sino que lo demuestran con una prueba que un verificador acepta o rechaza.

Las piezas de ese dibujo ya existen por separado. Están en beta, tienen huecos conocidos y nadie serio las usaría hoy sin un humano encima. Pero hace tres años ninguna existía.

Lo que me deja pensando es esto: en ese dibujo, los humanos que quedan son seniors. Muy seniors. Y nadie llega a ser así de senior sin haber sido junior antes.

## La responsabilidad de Anthropic

No puedo escribir este post sin mirar a quien está construyendo buena parte de estas herramientas. Las uso todos los días y me han hecho mucho más productivo. Justamente por eso creo que vale la pena hacerles preguntas.

En mayo de 2025, Dario Amodei, CEO de Anthropic, dijo a Axios que la IA podría [eliminar la mitad de los empleos de entrada de oficina](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic) y llevar el desempleo en Estados Unidos al 10–20 % en uno a cinco años. Tecnología, finanzas, derecho y consultoría, explícitamente. Un año después, su discurso [se movió hacia la paradoja de Jevons](https://fortune.com/2026/05/05/dario-amodei-jevons-paradox-will-ai-wipe-out-white-collar-jobs): si algo se vuelve más barato, la demanda crece y aparecen más trabajos, no menos. Pero en esa misma entrevista reconoce que la IA avanza más rápido que cualquier tecnología anterior, y que eso puede causar disrupciones fuertes. Jevons necesita tiempo. La persona que se queda sin su primer empleo este año no tiene veinte.

Anthropic sí ha hecho cosas. Lanzó el [Economic Futures Program](https://www.anthropic.com/news/introducing-the-anthropic-economic-futures-program) en 2025 y en 2026 lo amplió con un [fondo de investigación de 200 millones de dólares](https://www.anthropic.com/news/economic-futures-research-fund-agenda). Publica su Economic Index con datos reales de uso. Y Rattle, visto con buenos ojos, es un acto de responsabilidad: si los modelos van a escribir la mayor parte del código, más vale que alguien pueda demostrar que ese código es correcto.

Pero hay una pregunta que me sigue molestando. **Verificar el código que escribe la IA está muy bien. ¿Quién forma a las personas que van a decidir qué hay que verificar?** Una prueba formal demuestra que el programa cumple su contrato. No demuestra que el contrato era el correcto. Escribir ese contrato requiere entender el negocio, el usuario y el riesgo, y eso se aprende trabajando. Si las mismas herramientas que hacen posible el enjambre cierran la puerta por la que los juniors aprendían, no alcanza con estudiar el impacto. Hay que construir el camino de entrada con la misma seriedad con la que se construye el verificador.

## ¿Y la universidad?

Voy a decir algo que sé que va a incomodar a algunos colegas y profesores: tal como está hoy, la universidad tradicional me parece cada vez menos útil para entrar a esta industria.

No es por los fundamentos. Estructuras de datos, sistemas operativos, redes, bases de datos, matemáticas discretas: todo eso importa más que nunca. Cuando un agente te entrega mil líneas, lo único que te protege es entender qué hacen. El investigador de Burning Glass lo dice claro: con la IA, la vara sube, y el razonamiento riguroso que se aprende en ciencias de la computación vale más, no menos.

El problema es el formato. Las mallas curriculares se aprueban y se quedan años sin cambiar, en una industria que cambia cada trimestre. Y está la regla que más me frustra: "no uses IA en mi materia". Según [Gallup](https://news.gallup.com/poll/704090/routine-college-students-despite-campus-limits.aspx), en Estados Unidos el 42 % de los estudiantes universitarios dice que su institución desalienta el uso de IA y el 11 % dice que la prohíbe, mientras el 57 % la usa al menos una vez por semana. El trabajo diario de un programador hoy es exactamente lo contrario: "usa IA en mi proyecto, y hazte responsable de lo que entrega".

Prohibirla no enseña a usarla bien. Enseña a usarla a escondidas, sin criterio y sin que nadie revise.

No le digo a nadie que deje la universidad. Les digo que no esperen cinco años a que la universidad los prepare. Lo que sigue es lo que haría yo si empezara hoy.

## Cómo empezaría en tech hoy

### 1. Fundamentos, con la IA como tutor y no como atajo

Aprende a programar de verdad en un lenguaje. Usa la IA para que te explique, no para que te resuelva. Una buena regla: si no puedes explicar línea por línea lo que te entregó, todavía no es tuyo. Estructuras de datos, HTTP, SQL, Git y una terminal. Sin eso, vas a revisar código de agentes sin entenderlo.

### 2. Uso responsable de la IA como habilidad de trabajo

Esto es lo que más piden las empresas y lo que casi nadie enseña:

- Escribir especificaciones claras antes de pedirle código a un agente.
- Revisar lo que entrega como si viniera de un compañero apurado: tests, casos borde, seguridad.
- Saber cuándo no usarla: secretos, datos de clientes, decisiones que no puedes justificar.
- Entender que la responsabilidad es tuya. "Lo hizo la IA" no es una explicación válida en un incidente.

Escribí sobre los riesgos de esto en [IA y seguridad: un arma de doble filo](/blog/ai-security-double-edged-sword).

### 3. Arquitectura, diseño y soluciones empresariales

En un equipo con agentes, lo que más vale es decidir dónde vive cada tipo de trabajo, cómo se comunican los servicios y qué número dice si una decisión sigue en pie. Lee sobre sistemas distribuidos, colas, eventos, observabilidad y costos en la nube. Y aprende cómo funciona una empresa: qué es un margen, por qué importa el tiempo de salida al mercado, qué significa cumplimiento normativo. Lo conté con más detalle en [Listo para el siguiente feature](/blog/ready-for-the-next-feature).

### 4. Proyectos reales, desplegados y documentados

No otro clon de una lista de tareas. Proyectos que resuelvan algo, que estén en internet, con su README, sus decisiones de diseño escritas, sus tests y un número medido. Si usaste agentes para construirlos, dilo y explica cómo los revisaste. Eso no le quita valor a un portafolio: le suma. Es exactamente lo que vas a hacer en el trabajo.

### 5. Comunicación asertiva con stakeholders

Cuando el código se vuelve barato, lo caro es entender qué hay que construir. Practica explicar una decisión técnica en dos minutos a alguien que no es técnico. Practica decir "no" con un dato. Practica escribir. Un buen documento de diseño va a valer más que mil líneas generadas.

### 6. Buenas prácticas en todo, incluso en lo pequeño

Commits claros, ramas, pull requests revisados, CI, linters, secretos fuera del repositorio. Hazlo en tus proyectos personales como si fueran de producción. Esas costumbres son las que permiten confiar en el trabajo de un agente, y son las que una empresa revisa primero cuando abre tu GitHub.

Si quieres ver cómo se ve este camino desde el otro lado, escribí sobre lo que aprendí [de junior a senior](/blog/from-junior-to-senior-engineer).

## Para los que empiezan, y para los que ya llevamos años

A los que empiezan: no les voy a decir que todo va a estar bien. La puerta de entrada se está achicando, aquí y en Estados Unidos, y nadie tiene la solución completa. Pero la vara que está subiendo es una vara que se puede alcanzar. Fundamentos sólidos, criterio para usar la IA, proyectos reales y la capacidad de explicar lo que hacen. Eso no lo reemplaza un enjambre. Lo dirige.

A los seniors que tienen las mismas dudas que yo: nuestra responsabilidad cambió. Ya no basta con ser buenos usando agentes. Si no formamos a quienes vienen detrás, dentro de diez años no habrá nadie capaz de escribir los contratos que los agentes cumplen. Contraten juniors, aunque cueste justificarlo en una hoja de cálculo. Revisen su trabajo. Enséñenles a revisar el de los agentes.

Hace veinte años, Google diseñó un lenguaje pensando en los que recién empezaban. Esta semana, Anthropic diseñó uno pensando en los agentes. Lo que pase con la próxima generación de ingenieros depende de que alguien siga pensando en las personas.
`;

const enContent = `## A language that isn't made for me

This week Anthropic published [Rattle](https://github.com/anthropics/rattle). It's a Rust-like, dependently typed language where every function carries a contract and a formal proof that it keeps it. The proofs don't stop at the source code: they reach the bytes of the executable running on an x86 processor. If a proof fails, the build fails. And the repository ships two Agent Skills so a model can write the program and its proofs.

The line from the README that stayed with me is this one: formal verification is a critical technology for building correct and secure software *"when LLMs write most code"*. Not "if one day". When.

Rattle is a research preview. Anthropic says it plainly: it isn't audited, its proofs haven't been peer-reviewed, it has known holes and it shouldn't be used in production. I'm not here to sell a language. I'm here to explain why, reading that README on a Sunday, I felt something change category.

### Go was designed with juniors in mind

In 2007, at Google, building one large C++ binary took about 45 minutes. According to [Rob Pike](https://go.dev/talks/2012/splash.article) himself, Go was born during one of those waits. What strikes me most in that talk isn't the compile-time story, though. It's this: the language had to be familiar, roughly C-like, because Google's programmers *"are early in their careers"*. They had to become productive fast, so the language couldn't be too radical.

Read that again. One of the most widely used backend languages was designed, among other things, so that someone fresh out of university could read it and write it without suffering. Fewer features, less magic, one way to format the code. All of it built for the human who writes it and the human who reviews it later.

Rattle goes the other way. It takes something like Rust, which is already demanding, and adds contracts and proofs in a dependent type theory. For a person, writing all of that by hand is slow and exhausting. Anthropic doesn't mind, and it makes sense that it doesn't: the one writing it is an agent. An agent doesn't feel the weight of the syntax, doesn't get tired of proving a lemma for the fifth time and doesn't need the language to be friendly. What it needs is a checker that tells it, with no opinions, whether what it did is right.

Twenty years ago we designed languages so the junior could get in. Today they're designed so the agent can't get it wrong. That difference is what this post is about.

## We no longer build only for humans

Rattle didn't come out of nowhere. It's the latest step on a ladder I've been watching for a while, and that I've walked through in several talks:

- **November 2024.** Anthropic publishes the [Model Context Protocol](https://www.anthropic.com/news/model-context-protocol), a standard way for a model to use tools and data. An API, but meant to be consumed by an agent.
- **2025.** Agent Skills arrive: folders with instructions and scripts an agent loads when it needs them. Documentation, but written for a machine to read.
- **April and May 2026.** Claude Managed Agents and, later, [multi-agent orchestration](https://faq.com.tw/en/developer-tools/2026-05-17-code-with-claude-2026-managed-agents-en/): a lead agent handing work to sub-agents in parallel.
- **November 2026.** [Claude Ship](https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/): agents that review pull requests, fix failing CI, resolve conflicts and, under a policy written in the repo, approve changes. Still in beta, with the advice to start in observe-only mode, but the intent is clear.
- **December 2026.** Rattle: a whole language whose main user isn't a person.

Notice the pattern. First we gave the agent tools. Then documentation. Then teammates. Then permission to approve. Now we're giving it a language. Each step takes a human out of a place where one used to be required.

## What I used to tell students

For years I gave the same talk with small variations. It started back when we wrote every line of a project, deployed it by hand to a server and grew it with large teams: backend, frontend, QA, infrastructure, design, a PM keeping everyone in sync. It ended in the present: million-dollar companies where one person does all the technical work, and sometimes the marketing too, with products that ship in weeks.

The case I always use is [Base44](https://techcrunch.com/2025/06/18/6-month-old-solo-owned-vibe-coder-base44-sells-to-wix-for-80m-cash). Maor Shlomo built it practically alone and, six months later, Wix bought it for about 80 million dollars in cash. To be fair: by the time the deal closed it had eight employees, all hired in the last few weeks. But the product worth 80 million was built by one person.

With that, I'd tell people starting out in software, systems, IT or anything close: you have an opportunity my generation didn't. You can make money fairly easily while you study, and maybe build a business from the classroom that lets you live comfortably.

I still believe part of that. But every time I give that talk I walk away with more questions than answers.

## What the data shows

The US numbers are the most complete, so I'll start there:

- In [Canaries in the Coal Mine](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/), the Stanford Digital Economy Lab used ADP payroll data and found that, since generative AI went mainstream, workers aged 22 to 25 in the most exposed occupations have seen a 16% relative decline in employment, even after controlling for what happens inside each company.
- Burning Glass Institute and Girls Who Code went through tens of millions of job postings. Between early 2022 and early 2026, the share of developer postings asking for two years of experience or less fell from 19.3% to 14.1%, and the number of entry-level postings dropped nearly 30% since ChatGPT launched ([Fortune](https://fortune.com/2026/12/08/young-workers-ai-entry-level-software-jobs-bar-going-up-burning-glass-girls-who-code/)).
- In April 2025, Shopify's CEO told the whole company that, before asking for more people, every team had to [show why AI couldn't do that work](https://fortune.com/2025/04/08/shopify-ceo-ai-automation-no-new-hires-tech-jobs/).
- Anthropic's own [Economic Index](https://www.anthropic.com/research/impact-software-development) found that 79% of Claude Code conversations were automation, meaning the AI doing the task, against 49% on Claude.ai. And that startups used Claude Code considerably more than large enterprises.

In Latin America public data is scarcer, but the signals point the same way, and they come from companies we know up close:

- **Mercado Libre** has around 20,000 developers using AI tools. In the second quarter of 2026 it reported a 110% year-over-year increase in code submissions, and its CFO said human-written code is now the exception ([IT Masters Mag](https://www.itmastersmag.com/inteligencia-artificial/mercado-libre-gasto-desarrollo-ia-q2-2026/)). Earlier in the year, the press was already reporting that the company was [slowing its hiring of programmers](https://www.elfinancierocr.com/tecnologia/mercado-libre-frena-la-contratacion-de/TEVIG2G7LBGPTKWHMUVS7E4UYQ/story/) to bet on AI. This isn't about layoffs. It's about the roles that no longer open.
- **Globant**, probably the largest software services company to come out of the region, let go of about [1,000 people](https://www.lanacion.com.ar/economia/IA/globant-despidio-a-1000-empleados-a-nivel-global-nid24062025/) in June 2025, 3% of its workforce, as part of a turn toward AI services. Its bet is called "AI Pods": teams of agents supervised by experts, sold by subscription instead of by the hour.

That last part is the one I find most important. For two decades, the services model in Latin America worked like this: a company abroad buys development hours, and those hours are put in by a lot of juniors and mid-levels who learn along the way. It was the way in for many of us. If what's being sold is no longer people's hours but agents' output with an expert on top, that door narrows right here, where the most people used to walk through it.

### What the data doesn't say

I want to be honest, because this isn't a post meant to scare people for the sake of it. The drop in junior postings started before ChatGPT, when interest rates went up and tech companies stopped hiring after overhiring in 2021 and 2022. Some economists think AI is getting blamed for that hangover. The Burning Glass researcher himself admits there's some truth to that, though he doesn't think it explains the size of the drop.

And there's another reading of the same numbers that I find more useful than panic: the bar is going up. Juniors aren't being asked for less. They're being asked for what used to be expected of a mid-level.

## The questions that keep me up

### Where do juniors fit?

To me this is the most serious problem, and it isn't only juniors'. Every senior I know was a junior on some team that was patient with them. We learned by breaking small things, with someone next to us reviewing our pull requests and explaining why not.

If a company stops hiring juniors because an agent does that work cheaper, in five years it won't have anyone to promote. That saving comes with a bill, and the whole industry pays it at once.

**What I think can work:** the junior stops being "the one who writes the easy code" and becomes "the one who operates and checks the agents' work, with a senior checking theirs". It's a more demanding role, but it exists, and it's exactly the kind of work tools like Claude Ship still escalate to a human.

### Will they have to start companies instead of looking for jobs?

Many will, and I don't mean that as a bad thing. Today one person with judgment can build, deploy and sell a product in weeks. That used to be impossible.

But I don't want to sell Base44 as if it were normal. For every story like that there are thousands of products nobody uses. Starting a business doesn't replace a traditional job as a way to learn: it complements it. **What I recommend:** build real products while you study, even small ones, and charge for them. A customer paying five dollars teaches you more about software than an end-of-term project.

### Will a CTO and a couple of managers run a swarm of agents?

In small companies, I think it's already happening, we just don't call it that yet. I get into it below, because it's the part that unsettles me most and the one I most want to think through out loud.

### Is five years of engineering school worth it?

That gets its own section, because my answer is uncomfortable.

## The IT department as a swarm

This is what I picture, and I think it's closer than it looks.

A mid-sized company. Instead of an IT department of forty people, there are three or four highly skilled humans:

1. **Someone who decides what gets built and why.** They talk to the business, understand the cost of each decision and write the intent in a form an agent can execute.
2. **Someone who designs the boundaries.** Where each kind of work lives, which service can talk to which, what number has to hold. The architect, except their documents aren't for humans: they're contracts that get checked.
3. **Someone who answers for the risk.** Security, compliance and the final call when something goes wrong. Accountability doesn't get delegated to a model.

Underneath, a swarm. Agents that implement from a spec. Agents that write the tests. Agents that review, fix CI and approve under a policy written in the repository. Agents that deploy, watch the percentiles and open an incident when the p99 spikes. And, if something like Rattle matures, agents that don't just say the code works but prove it, with a proof a checker accepts or rejects.

The pieces of that picture already exist separately. They're in beta, they have known holes and nobody serious would use them today without a human on top. But three years ago none of them existed.

What stays with me is this: in that picture, the humans who remain are seniors. Very senior. And nobody gets that senior without having been a junior first.

## Anthropic's responsibility

I can't write this post without looking at the company building a good part of these tools. I use them every day and they've made me far more productive. That's exactly why I think they deserve hard questions.

In May 2025, Anthropic's CEO Dario Amodei told Axios that AI could [wipe out half of all entry-level white-collar jobs](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic) and push US unemployment to 10–20% within one to five years. Technology, finance, law and consulting, explicitly. A year later, his message [moved toward the Jevons paradox](https://fortune.com/2026/05/05/dario-amodei-jevons-paradox-will-ai-wipe-out-white-collar-jobs): when something gets cheaper, demand grows and more jobs appear, not fewer. But in that same interview he acknowledges AI is moving faster than any previous technology, and that this can cause serious disruption. Jevons needs time. The person who misses their first job this year doesn't have twenty years.

Anthropic has done things. It launched the [Economic Futures Program](https://www.anthropic.com/news/introducing-the-anthropic-economic-futures-program) in 2025 and in 2026 expanded it with a [200 million dollar research fund](https://www.anthropic.com/news/economic-futures-research-fund-agenda). It publishes its Economic Index with real usage data. And Rattle, read generously, is an act of responsibility: if models are going to write most of the code, someone had better be able to prove that code is correct.

But one question keeps bothering me. **Verifying the code AI writes is great. Who trains the people who will decide what needs verifying?** A formal proof shows the program keeps its contract. It doesn't show the contract was the right one. Writing that contract takes understanding the business, the user and the risk, and that's learned on the job. If the same tools that make the swarm possible close the door juniors used to learn through, studying the impact isn't enough. The way in has to be built with the same seriousness as the checker.

## And university?

I'm going to say something I know will bother some colleagues and professors: as it stands today, traditional university looks less and less useful as a way into this industry.

Not because of the fundamentals. Data structures, operating systems, networks, databases, discrete math: all of that matters more than ever. When an agent hands you a thousand lines, the only thing protecting you is understanding what they do. The Burning Glass researcher puts it clearly: with AI, the bar goes up, and the rigorous reasoning you learn in computer science is worth more, not less.

The problem is the format. Curricula get approved and then stay unchanged for years, in an industry that changes every quarter. And then there's the rule that frustrates me most: "don't use AI in my class". According to [Gallup](https://news.gallup.com/poll/704090/routine-college-students-despite-campus-limits.aspx), 42% of US college students say their school discourages AI use and 11% say it prohibits it, while 57% use it at least weekly. A programmer's day-to-day today is the exact opposite: "use AI on my project, and own what it delivers".

Banning it doesn't teach people to use it well. It teaches them to use it in secret, without judgment and without anyone reviewing.

I'm not telling anyone to drop out. I'm telling them not to wait five years for university to get them ready. What follows is what I'd do if I were starting today.

## How I'd start in tech today

### 1. Fundamentals, with AI as a tutor, not a shortcut

Learn to really program in one language. Use AI to explain, not to solve. A good rule: if you can't explain line by line what it gave you, it isn't yours yet. Data structures, HTTP, SQL, Git and a terminal. Without those, you'll be reviewing agents' code without understanding it.

### 2. Responsible AI use as a work skill

This is what companies ask for most and what almost nobody teaches:

- Write clear specs before asking an agent for code.
- Review what it delivers as if it came from a teammate in a hurry: tests, edge cases, security.
- Know when not to use it: secrets, customer data, decisions you can't justify.
- Understand that the responsibility is yours. "The AI did it" isn't a valid explanation in an incident.

I wrote about the risks in [AI security: a double-edged sword](/blog/ai-security-double-edged-sword).

### 3. Architecture, design and business solutions

On a team with agents, what's worth most is deciding where each kind of work lives, how services talk to each other and which number says whether a decision still holds. Read about distributed systems, queues, events, observability and cloud costs. And learn how a business works: what a margin is, why time to market matters, what regulatory compliance means. I went deeper on this in [Ready for the next feature](/blog/ready-for-the-next-feature).

### 4. Real projects, deployed and documented

Not another to-do list clone. Projects that solve something, live on the internet, with a README, written design decisions, tests and a measured number. If you used agents to build them, say so and explain how you reviewed them. That doesn't take value away from a portfolio: it adds to it. It's exactly what you'll do on the job.

### 5. Assertive communication with stakeholders

When code gets cheap, the expensive part is understanding what to build. Practice explaining a technical decision in two minutes to someone who isn't technical. Practice saying "no" with data. Practice writing. A good design doc will be worth more than a thousand generated lines.

### 6. Good practices everywhere, even in small things

Clear commits, branches, reviewed pull requests, CI, linters, secrets out of the repo. Do it in your personal projects as if they were production. Those habits are what let you trust an agent's work, and they're what a company looks at first when it opens your GitHub.

If you want to see this path from the other side, I wrote about what I learned going [from junior to senior](/blog/from-junior-to-senior-engineer).

## For those starting out, and for those of us who've been here a while

To those starting out: I won't tell you everything will be fine. The way in is narrowing, here and in the US, and nobody has the full answer. But the bar that's rising is one you can reach. Solid fundamentals, judgment with AI, real projects and the ability to explain what you do. A swarm doesn't replace that. It's directed by it.

To the seniors who share my doubts: our responsibility changed. Being good with agents isn't enough anymore. If we don't train the people coming after us, in ten years there won't be anyone able to write the contracts the agents keep. Hire juniors, even when it's hard to justify on a spreadsheet. Review their work. Teach them to review the agents'.

Twenty years ago, Google designed a language with beginners in mind. This week, Anthropic designed one with agents in mind. What happens to the next generation of engineers depends on someone still keeping people in mind.
`;

export const whereDoJuniorsFit: Record<Locale, BlogPost> = {
  en: {
    slug: "where-do-juniors-fit",
    title:
      "Where Do Juniors Fit Now? Rattle, Agent Swarms and a Narrowing Way In",
    date: "December 21, 2026",
    excerpt:
      "Google designed Go for engineers early in their careers. Anthropic just designed Rattle for agents. What that shift means for juniors, for seniors, for Latin America and for university, with real data and a roadmap for starting in tech today.",
    imageUrl: "/blog/where-do-juniors-fit.webp",
    imageAiHint:
      "sober dark editorial cover: a code window with a passed proof check, a narrowing ladder of job postings and a small swarm diagram; amber accent, lots of empty space, no logos",
    author: "Sebastian Alvarez",
    tags: ["AI", "Career", "Agents", "Education", "Industry"],
    content: enContent,
  },
  es: {
    slug: "where-do-juniors-fit",
    title:
      "¿Dónde quedan los juniors? Rattle, enjambres de agentes y una puerta que se achica",
    date: "December 21, 2026",
    excerpt:
      "Google diseñó Go pensando en ingenieros que recién empezaban. Anthropic acaba de diseñar Rattle pensando en agentes. Qué significa ese cambio para los juniors, los seniors, Latinoamérica y la universidad, con datos reales y una ruta para empezar en tech hoy.",
    imageUrl: "/blog/where-do-juniors-fit.es.webp",
    imageAiHint:
      "portada editorial oscura y sobria: una ventana de código con una prueba verificada, una escalera de vacantes que se angosta y un pequeño diagrama de enjambre; acento ámbar, mucho espacio vacío, sin logotipos",
    author: "Sebastian Alvarez",
    tags: [
      "Inteligencia artificial",
      "Carrera",
      "Agentes",
      "Educación",
      "Industria",
    ],
    content: esContent,
  },
};
