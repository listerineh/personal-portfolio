import type { BlogPost } from "@/types";
import type { Locale } from "@/i18n/config";

const enContent = `## Three things broke, and none of them was the model

For the past few months, outside of work, I've been building personal projects meant to teach, me first and then whoever reads the code: small systems about performance, AI, optimization and good engineering practices, each one with its numbers written down and its tests in the repo. Three of them show up a lot in this post. [ticketmesh](/projects/ticketmesh) is a ticketing backend for the minute a show goes on sale, [ledger](/projects/ledger-go) is a payments ledger where money can't move twice, and [CodeSentry Swarm](https://github.com/listerineh/codesentry-swarm) is a set of agents that review pull requests. None of them is a company's production system. They're where I test, on purpose and with measurements, the ideas I bring to the teams I work with.

Before my talk at Universidad Indoamérica, I deployed CodeSentry to Google Cloud for the demo. It's three agents that read a pull request, try to prove the bug with a failing test inside a sandbox with no network, and comment a fix. A person still merges, and deterministic code makes the final call.

I expected the models to be the hard part. They weren't. The first rollout broke in three places no test double had caught: an Eventarc trigger kept answering 403 while permissions were still propagating, Terraform quietly wiped a field off the Cloud Run job, and the trace split in two. The third one is the one that matters for this post. The \`traceparent\` wasn't traveling on the message, so the result that came back through Eventarc opened a brand-new trace, and the second half of the work simply disappeared from view.

None of that is about AI. It's about where work lives, and whether you can still see it when it moves. When I gave the talk on November 13, 2026, [De APIs REST a Sistemas Autónomos](https://listerineh.dev/slides/agents-backend-gcp), most questions were about the models. What I really wanted people to take home was older than any model:

> A web system is ready for the next feature when someone has already decided where each kind of work is allowed to live, and written down the number that says whether that decision still holds.

An agent, a new screen, a payment provider. Drop it inside a request you already proved and you'll end up rebuilding that path. Put it behind a boundary and the path that already worked keeps working. This post is how I make that call, on the backend and on the page, and how I let a percentile settle the argument instead of a hunch.

## Two companies, the same gap

I've kept very large distributed systems running in companies that were already far along. A request came in at the edge and left with a trace id. Monitoring, traces and logs were designed flows, not a folder someone opened after the incident. Every metric had an owner. When something got slow, the percentile and the trace pointed at the service, and nobody had to guess.

I've also worked in companies that were growing and missing exactly that. The product worked fine. But the next step (more users, a new payment method, a feature that calls a model) kept stalling, because nobody could say which part of the path had gotten slow. There was a log file and a feeling.

The practices were the same in both places. What changed was timing. In the mature company, that floor was simply how you kept moving. In the growing one, building it turned out to be the step before the feature they actually wanted to announce. Without a trace that crosses services, a p95 written down somewhere and someone watching saturation, every new feature is a bet.

## Where the work goes

When a feature lands on my desk, the first question isn't which framework to use. It's which of four places the work belongs in.

**REST, when the client knows what it wants.** Create a hold, fetch an order, update a profile. One name, one action, a latency you can budget and a response you can cache. This is where I start, and honestly, most web backends should stay here longer than they do. A stable resource is easy to test, easy to document and easy to put a deadline on.

**GraphQL, when the screen is the client.** A dashboard that ends up firing six REST calls, fetching too much on a phone and too little on a desktop, has a view problem, and GraphQL lets that view ask for the shape it needs. What it isn't is a reward for picking something newer. I've turned down "let's use GraphQL, it's modern" in design reviews, and the question is always the same: is that flexibility worth what the team will have to maintain? If the screen is stable and the resources are obvious, REST is cheaper to own.

**Events, when more than the caller cares that something happened.** ticketmesh is the clearest example. When a show goes on sale, thousands of people want the same seats, and each seat can be sold exactly once, across seven services in Go, Python and TypeScript. The hold stays synchronous, one conditional update in Postgres, because two buyers can't both win. The payment is a different story. Charging a card and telling the buyer aren't one transaction, so that part is a saga: each producer writes an outbox in the same transaction as its own change, each consumer keeps an inbox, retries back off, and a dead letter catches whatever never lands. The buyer finds out over a WebSocket. The HTTP request that started it all was never going to be where all of that finished.

**A queue, when you don't know how long it'll take.** This was the first pattern in the talk, and it's the one I'd like every web team to have before adding anything that "thinks". The client posts, the API answers \`202\` with a task id, the work goes on a bus, and progress comes back over server-sent events. Nobody holds a worker hostage while a model, a transcode or a report runs.

The reason is the contract. A normal request promises one input, one output and a time you can predict. A loop that reasons, acts and checks the result promises none of those. The number of turns sets both the latency and the bill, and you don't know it up front. Put that loop on the request path and the proxy cuts it, the worker pool starves, a retry charges you twice, and the page that was fast last week is slow because of a feature that isn't even on screen yet.

"At least once" also means twice on a bad day. In CodeSentry the task id comes from the work, not from the delivery: repo, pull request and commit. A second webhook for the same commit finds the claim already taken and does nothing. Transient failures (timeouts, 429s, 5xx) release the claim so the bus can retry with backoff, and after a fixed number of deliveries the message lands in a dead letter. Terminal failures don't retry at all: the budget ran out, the schema broke twice, three iterations produced no fix. Retrying those is just spending money in a circle, so a person takes the task.

### The platform already has opinions

This is where infrastructure stops being someone else's job. On Cloud Run a request waits 5 minutes by default, with a ceiling of 60. A Pub/Sub push subscription acks within 600 seconds at most. People love quoting the load balancer's 30-second default backend timeout at me, but on Cloud Run, behind a serverless network endpoint group, that isn't the limit that applies: the request can run the full hour. Which is still no reason to block a worker for an hour.

The same goes for how events get consumed. On Cloud Run I use Pub/Sub push, not a worker sitting on a pull subscription, because services scale to zero and a pull consumer dies with its instance. Get that wrong and the diagram says "event-driven" while production says "always on, just in case". If nobody on the team knows which limit is the real one, the architecture diagram is fiction.

## Averages lie

If nine requests take 20 ms and one takes 2 seconds, the average looks healthy. The tenth user would disagree.

I follow what Google's [SRE book](https://sre.google/sre-book/monitoring-distributed-systems/) recommends: treat latency as a distribution, and watch four signals together, which are latency, traffic, errors and saturation. A percentile on its own will happily congratulate you for getting faster by failing the slow requests. Saturation is how you see the wall before the percentile hits it.

Each percentile answers a different question for me:

- **p50** is the typical request. It shows me the happy path, and it's far too kind to ship on.
- **p90** is what I watch while I'm still building, before there's enough traffic for a stable tail. It already shows what the median hides.
- **p95** is the line I usually write into the SLO of a user-facing API: ninety-five calls out of a hundred, under a number the product can defend.
- **p99** is the tail I still owe people. One in a hundred sounds small until it's a ticket sale. It's also where lock contention, cold starts, retry storms and garbage-collection pauses show up.

p99.9 earns its place when one screen calls many services, because tails multiply: a page that talks to ten backends, each one "fine" on average, is slow for far more than one percent of users. I don't launch a product demanding p99.9, but I do push back on any dashboard that only shows the mean.

One more thing gets mixed up all the time. For an API, the SLO lives on the server's p95 or p99. For the page, the bar is [Core Web Vitals](https://web.dev/articles/vitals), and Google scores those on field data at the **75th** percentile: largest contentful paint within 2.5 seconds, interaction to next paint within 200 ms, cumulative layout shift at 0.1 or less. A fast API can still miss INP if the main thread is busy, and a lovely LCP can hide an API whose p99 is a timeout. I measure both, and I don't let one stand in for the other.

## Letting a number say no

On ticketmesh we wrote the rule before running the test: Redis would only go in if 200 holds a second pushed the p99 past 300 ms. The run came back at **3.59 ms p99**, zero errors over 60 seconds, with Postgres sitting at 21% CPU. Redis stayed out. That was measured on a laptop, and the free cloud VM is smaller, so the same test still has to run there before a real sale. But the rule did its job: a new component had to beat a number, not a mood.

It works in the other direction too. [ledger](/projects/ledger-go) is a double-entry payments ledger in Go and Postgres, where each transfer posts once per idempotency key, so a retry never moves money twice. The median post across 1,000 accounts with 8 clients was 2.4 ms. When 32 clients fought over 10 hot accounts, more concurrency bought no extra throughput and the **p99 jumped to 207 ms**. The locks were correct. They were also the ceiling. Without the percentile, I would have "fixed" it by adding more clients.

Then there's CodeSentry, measured on real Google Cloud on November 4, 2026, with three pull requests: the fastest finished in 106 seconds, the slowest in 262, the most expensive cost $0.016, and one trace held 15 spans. Three pull requests are an anecdote, not a benchmark, and I said so in the talk. What they were good for was showing where the time went. The model answered in seconds; waiting for the Cloud Run job dominated the trace. So the next optimization is the job's startup, not a smarter prompt.

That trace only told the truth once I fixed the split from the beginning of this post: the \`traceparent\` travels on the message, and it's stored before the sandbox starts. A path you can't see end to end is a path you shouldn't extend. I wrote about the tooling in [Observability When Code Ships Faster Than You Can Read It](/blog/controlled-observability-modern-development). The rule here is stricter than any tool: no new step on a path whose tail you can't plot.

## Tests that guard the number

A unit test has no idea what your p99 is. I keep the other layers apart because each one answers a different question, and blurring them is how a suite gets slower without getting any more honest.

- **Integration** tests check two real pieces and the contract between them: the idempotency claim, the webhook signature, the schema a model has to satisfy. Deliver the message twice and prove the side effect happened once. That's the test that protects the queue.
- **End-to-end** tests follow a path a person actually takes, in a browser or against the deployed API. Keep them few, and put them on the flows that move money or trust. They're a poor place to discover that the p99 moved.
- **Load** tests run the traffic you promised, for long enough to mean it. ticketmesh's line was 200 holds a second for 60 seconds, and a heavier run held 600 a second with zero failures across 109,497 requests. Passing means the SLO held and errors stayed at zero, not "it didn't crash".
- **Stress** tests go past the promise on purpose, to find out what bends first: the pool, the lock or the budget.
- **Soak** tests catch the bugs that need time, like a leaking pool or a token that dies at minute forty. A five-minute load test will applaud a system that falls over at hour two.

Next to every critical path, before the feature, I want a contract short enough to fit in a test name:

\`\`\`text
hold: p99 < 300ms at 200/s for 60s, 0 errors, k6 owns it
\`\`\`

A new feature either fits that contract or doesn't ship on that path. That's what "don't build a bottleneck" means in practice: unbounded work gets its own queue, its own budget and its own number. It doesn't get to live inside the hold.

And as the rollout at the top of this post showed, test doubles won't save the deploy. Load tests and a real deploy do different jobs, and you need both before your users are the ones who find the tail.

## When a model shows up on the page

The page already had a budget. A model just spends it in new ways: a reply that keeps going, a component nobody designed, a main thread busy painting tokens. Core Web Vitals are still the bar. What changes is where the slowness comes from, and a few habits keep it in check:

- **Keep generation off the first paint.** The HTML people see first comes from the server, the page you already measured. The agent panel is a client island that starts empty. If the model sits on the path to the largest paint, the budget is gone before anyone reads the title.
- **Show long work as state.** Queued, running, done, arriving over server-sent events or a small read of the task id. The button starts the job and the page stays responsive. A spinner that blocks hydration is an interaction you gave away.
- **One request per view.** Six fetches in a row blow the interaction budget even when each looks fast on average. If the screen needs a shape the resources don't have, give it a small backend for that screen, or GraphQL, and stop the waterfall.
- **Don't let tokens grow the DOM forever.** Virtualize long replies or collapse them as they grow. Otherwise your 75th-percentile interaction ends up tracking the length of the text instead of your code.
- **Don't cache what the model just made up.** Cache the page, the images, the fonts and the next route. A generation is a side effect; caching it is a bug, and a bill you pay twice.
- **Generated components join the design system, or they don't ship.** A button the model invented, with its own CSS and its own fetch, throws away performance work you already measured. A typed client makes a contract change fail the build instead of failing a user. I reworked this site once without that discipline and once with it, and I wrote up the second time in [Your Portfolio Speaks Before You Do](/blog/visual-language-design-systems).

## Who makes the call

None of this gets decided by a framework or a ticket. Someone on the team has to look at a feature and say where it goes, what it's allowed to wait on, and what would make them reverse the decision later. I do that as part of designing the system, not as a title I wait to be handed.

That person needs enough infrastructure to know what the platform will cut, kill or bill, enough monitoring to see a distribution instead of a vibe, and the standing to say "this goes on the queue" or "we're not adding Redis". With new tools showing up every few months, that role matters more, not less. The shiny new feature is often unbounded (an unknown number of steps, a cost on each one, code you didn't write), and dropped into the request that renders the page, it becomes a bottleneck built out of enthusiasm.

Next to that person I want someone who came up through security, or is studying it right now. The systems coming next will have queues, agents, code nobody wrote by hand and data crossing several services, and the feature that doesn't fit in a request is usually the one running code you didn't write, on a budget nobody capped. Reading the percentile and reading the attack turn out to be the same conversation: what is this feature allowed to do, with which credentials, and what happens if it runs twice? If you're studying cybersecurity engineering, that seat already exists on the teams that ship product, and we need more people in it. I wrote about that side in [AI and Security: The Same Tool on Both Sides](/blog/ai-security-double-edged-sword).

Limits are also how you control cost. CodeSentry stops a task at 20,000 tokens and three iterations, then hands it to a person. A circuit breaker stops calling the main model after repeated failures and falls back to a smaller one. Pull requests from forks are ignored, because a public repo shouldn't be an open tab. Without those limits, an agent that "almost" has the answer will happily spend the afternoon confirming it.

Maintenance is the quieter win. An idempotent consumer, a schema at the boundary and a trace that crosses the queue mean the next person can change one stage without re-proving the whole path. I've split a payment into events when the request couldn't hold it, and I've folded services back together when the split wasn't earning its latency. Both times the percentile was the argument, and both times the work that was already green stayed green.

## The one thing to take home

New things will keep arriving: a model, a protocol, a client that wants a different shape. A system that already knows its p95, its p99 and which work is allowed to be slow can take them one at a time, and the work you already validated stays where it is.

So if you take one thing from the talk back to an ordinary web codebase, take the contract. Write down the percentile and the line before you build the feature. Then let that number say no.

## References and further reading

- **The talk, "De APIs REST a Sistemas Autónomos" (Universidad Indoamérica, November 13, 2026).** [listerineh.dev/slides/agents-backend-gcp](https://listerineh.dev/slides/agents-backend-gcp)
- **CodeSentry Swarm and the demo shop the traces came from.** [github.com/listerineh/codesentry-swarm](https://github.com/listerineh/codesentry-swarm) · [github.com/listerineh/codesentry-demo-shop](https://github.com/listerineh/codesentry-demo-shop)
- **Cloud Run request timeouts, Pub/Sub ack deadlines, backend service timeouts.** [Cloud Run](https://docs.cloud.google.com/run/docs/configuring/request-timeout) · [Pub/Sub](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.subscriptions) · [Load balancing](https://docs.cloud.google.com/load-balancing/docs/backend-service)
- **Google SRE book, monitoring distributed systems: latency as a distribution, and the four signals.** [sre.google](https://sre.google/sre-book/monitoring-distributed-systems/)
- **Core Web Vitals, including the 75th-percentile field thresholds.** [web.dev/articles/vitals](https://web.dev/articles/vitals)
- **The security half of this, written earlier.** [AI and Security: The Same Tool on Both Sides](/blog/ai-security-double-edged-sword)
`;

const esContent = `## Se rompieron tres cosas, y ninguna fue el modelo

Estos últimos meses, fuera del trabajo, he estado construyendo proyectos personales con fines educativos, primero para mí y después para quien lea el código: sistemas pequeños sobre rendimiento, IA, optimización y buenas prácticas, cada uno con sus números anotados y sus pruebas en el repo. Tres de ellos aparecen bastante en este post. [ticketmesh](/projects/ticketmesh) es un backend de boletería para el minuto en que sale a la venta un show, [ledger](/projects/ledger-go) es un libro contable donde la plata no se puede mover dos veces, y [CodeSentry Swarm](https://github.com/listerineh/codesentry-swarm) es un conjunto de agentes que revisan pull requests. Ninguno es el sistema en producción de una empresa. Son el lugar donde pruebo, a propósito y midiendo, las ideas que después llevo a los equipos con los que trabajo.

Antes de mi charla en la Universidad Indoamérica desplegué CodeSentry en Google Cloud para la demo. Son tres agentes que leen un pull request, intentan demostrar el bug con un test que falla dentro de un sandbox sin red, y comentan un fix. El merge lo sigue haciendo una persona, y la decisión final la toma código determinista.

Pensé que lo difícil iban a ser los modelos. No lo fueron. El primer despliegue se rompió en tres lugares que ningún doble de prueba había detectado: un trigger de Eventarc respondía 403 mientras los permisos todavía se propagaban, Terraform borró en silencio un campo del job de Cloud Run, y la traza se partió en dos. La tercera es la que importa para este post. El \`traceparent\` no viajaba en el mensaje, así que el resultado que volvía por Eventarc abría una traza nueva y la segunda mitad del trabajo simplemente desaparecía.

Nada de eso tiene que ver con IA. Tiene que ver con dónde vive el trabajo, y con si lo sigues viendo cuando se mueve. Cuando di la charla, el 13 de noviembre de 2026, [De APIs REST a Sistemas Autónomos](https://listerineh.dev/slides/agents-backend-gcp), casi todas las preguntas fueron sobre los modelos. Lo que yo de verdad quería que la gente se llevara era más viejo que cualquier modelo:

> Un sistema web está listo para el siguiente feature cuando alguien ya decidió dónde puede vivir cada tipo de trabajo, y dejó escrito el número que dice si esa decisión sigue en pie.

Un agente, una pantalla nueva, un proveedor de pagos. Si lo metes dentro de una petición que ya habías demostrado, vas a terminar reconstruyendo ese camino. Si lo pones detrás de una frontera, lo que ya funcionaba sigue funcionando. Este post es cómo tomo esa decisión, en el backend y en la página, y cómo dejo que un percentil resuelva la discusión en vez de una corazonada.

## Dos empresas, el mismo hueco

He mantenido sistemas distribuidos enormes en empresas que ya habían recorrido este camino. Una petición entraba por el borde y salía con un id de traza. El monitoreo, las trazas y los logs eran flujos diseñados, no una carpeta que alguien abría después del incidente. Cada métrica tenía dueño. Cuando algo se ponía lento, el percentil y la traza señalaban el servicio, y nadie tenía que adivinar.

También he trabajado en empresas que estaban creciendo y les faltaba justo eso. El producto funcionaba bien. Pero el siguiente paso (más usuarios, un medio de pago nuevo, un feature que llama a un modelo) se trababa una y otra vez, porque nadie podía decir qué parte del camino se había puesto lenta. Había un archivo de logs y una sensación.

Las prácticas eran las mismas en los dos lugares. Lo que cambiaba era el momento. En la empresa madura, ese piso era simplemente la forma de seguir avanzando. En la que crecía, construirlo resultó ser el paso previo al feature que de verdad querían anunciar. Sin una traza que cruce los servicios, un p95 escrito en algún lado y alguien mirando la saturación, cada feature nuevo es una apuesta.

## Dónde va cada trabajo

Cuando me llega un feature, la primera pregunta no es qué framework usar. Es en cuál de cuatro lugares tiene que vivir ese trabajo.

**REST, cuando el cliente sabe lo que quiere.** Crear una reserva, leer una orden, actualizar un perfil. Un nombre, una acción, una latencia que puedes presupuestar y una respuesta que puedes cachear. Ahí empiezo, y la verdad es que la mayoría de los backends web deberían quedarse en REST más tiempo del que se quedan. Un recurso estable es fácil de probar, fácil de documentar y fácil de ponerle un deadline.

**GraphQL, cuando el cliente es la pantalla.** Un dashboard que termina disparando seis llamadas REST, trayendo de más en el teléfono y de menos en el escritorio, tiene un problema de vista, y GraphQL le permite pedir la forma que necesita. Lo que no es, es un premio por elegir algo más nuevo. He dicho que no a "usemos GraphQL, es moderno" en revisiones de diseño, y la pregunta siempre es la misma: ¿esa flexibilidad vale lo que el equipo va a tener que mantener? Si la pantalla es estable y los recursos son obvios, REST sale más barato.

**Eventos, cuando a alguien más que a quien llamó le importa que algo pasó.** ticketmesh es el ejemplo más claro. Cuando sale a la venta un show, miles de personas quieren los mismos asientos, y cada asiento se puede vender una sola vez, entre siete servicios en Go, Python y TypeScript. La reserva se queda síncrona, un update condicional en Postgres, porque dos compradores no pueden ganar el mismo asiento. El pago es otra historia. Cobrar la tarjeta y avisarle a quien compró no son una sola transacción, así que esa parte es una saga: cada productor escribe un outbox en la misma transacción que su propio cambio, cada consumidor lleva un inbox, los reintentos esperan cada vez más, y una dead letter guarda lo que nunca llega. Quien compró se entera por un WebSocket. La petición HTTP que empezó todo nunca iba a ser el lugar donde todo eso terminara.

**Una cola, cuando no sabes cuánto va a tardar.** Fue el primer patrón de la charla, y es el que me gustaría ver en cualquier equipo web antes de sumar algo que "piensa". El cliente hace POST, la API responde \`202\` con un id de tarea, el trabajo se va a un bus y el progreso vuelve por server-sent events. Nadie deja un worker secuestrado mientras corre un modelo, una transcodificación o un reporte.

La razón es el contrato. Una petición normal promete una entrada, una salida y un tiempo que puedes estimar. Un bucle que razona, actúa y revisa el resultado no promete ninguna de las tres. La cantidad de vueltas define la latencia y la cuenta, y no la conoces de antemano. Si ese bucle vive en la petición, el proxy la corta, el pool de workers se queda sin aire, un reintento te cobra dos veces, y la página que la semana pasada cargaba rápido hoy está lenta por un feature que ni siquiera se ve todavía.

Además, "al menos una vez" significa dos veces el día que algo sale mal. En CodeSentry el id de la tarea sale del trabajo, no de la entrega: repo, pull request y commit. Un segundo webhook del mismo commit encuentra el claim tomado y no hace nada. Los fallos pasajeros (timeouts, 429, 5xx) sueltan el claim para que el bus reintente con backoff, y después de un número fijo de entregas el mensaje cae en una dead letter. Los fallos terminales no se reintentan: se acabó el presupuesto, el schema se rompió dos veces, tres vueltas no dejaron un fix. Reintentar eso es quemar plata en círculos, así que la tarea pasa a una persona.

### La plataforma ya tiene sus reglas

Aquí la infraestructura deja de ser trabajo de otro. En Cloud Run una petición espera 5 minutos por defecto, con un techo de 60. Una suscripción push de Pub/Sub confirma como máximo a los 600 segundos. Mucha gente me cita el timeout por defecto de 30 segundos del balanceador, pero en Cloud Run, detrás de un grupo de endpoints serverless, ese no es el límite que aplica: la petición puede durar la hora completa. Lo cual igual no es razón para bloquear un worker durante una hora.

Lo mismo pasa con cómo se consumen los eventos. En Cloud Run uso Pub/Sub en push, no un worker sentado en una suscripción pull, porque los servicios bajan a cero y un consumidor pull se muere con su instancia. Si te equivocas, el diagrama dice "orientado a eventos" y producción dice "siempre prendido, por si acaso". Si nadie del equipo sabe cuál de esos límites es el real, el diagrama de arquitectura es ficción.

## El promedio miente

Si nueve peticiones tardan 20 ms y una tarda 2 segundos, el promedio se ve sano. La décima persona no estaría de acuerdo.

Sigo lo que recomienda el [libro de SRE de Google](https://sre.google/sre-book/monitoring-distributed-systems/): mirar la latencia como una distribución y vigilar cuatro señales juntas, que son latencia, tráfico, errores y saturación. Un percentil solo te puede felicitar por ir más rápido justo porque estás fallando las peticiones lentas. La saturación es la forma de ver la pared antes de que el percentil se estrelle con ella.

Cada percentil me responde una pregunta distinta:

- **p50** es la petición típica. Me muestra el camino feliz, y es demasiado amable para decidir un release.
- **p90** es lo que miro mientras todavía estoy construyendo, cuando aún no hay tráfico para un extremo estable. Ahí ya aparece lo que la mediana esconde.
- **p95** es la línea que suelo escribir en el SLO de una API que usa una persona: noventa y cinco de cada cien llamadas, bajo un número que el producto puede defender.
- **p99** es el extremo que igual le debo a la gente. Uno de cada cien suena poco hasta que es una preventa. También es donde aparecen la pelea por los locks, los arranques en frío, las tormentas de reintentos y las pausas del recolector de basura.

El p99.9 se justifica cuando una pantalla llama a varios servicios, porque los extremos se multiplican: una página que habla con diez backends, cada uno "bien" en promedio, es lenta para bastante más que el uno por ciento. No lanzo un producto exigiendo p99.9, pero sí rechazo cualquier dashboard que solo muestre la media.

Hay otra cosa que se mezcla todo el tiempo. Para una API, el SLO vive en el p95 o el p99 del servidor. Para la página, la barra son las [Core Web Vitals](https://web.dev/articles/vitals), y Google las califica con datos reales en el **percentil 75**: largest contentful paint dentro de 2,5 segundos, interaction to next paint dentro de 200 ms y cumulative layout shift en 0,1 o menos. Una API rápida puede fallar el INP si el hilo principal está ocupado, y un LCP precioso puede esconder una API cuyo p99 es un timeout. Mido las dos, y no dejo que una reemplace a la otra.

## Dejar que un número diga que no

En ticketmesh escribimos la regla antes de correr la prueba: Redis entraba solo si, a 200 reservas por segundo, el p99 pasaba de 300 ms. La corrida volvió con **3,59 ms de p99**, cero errores en 60 segundos, y Postgres al 21% de CPU. Redis se quedó afuera. Eso se midió en una laptop, y la VM gratis de la nube es más chica, así que la misma prueba todavía tiene que correr ahí antes de una venta real. Pero la regla cumplió su trabajo: un componente nuevo tenía que ganarle a un número, no a un estado de ánimo.

También funciona en la otra dirección. [ledger](/projects/ledger-go) es un libro contable de doble entrada en Go y Postgres, donde cada transferencia se asienta una sola vez por clave de idempotencia, así un reintento nunca mueve la plata dos veces. La mediana de un asiento, con 1.000 cuentas y 8 clientes, fue 2,4 ms. Cuando 32 clientes se pelearon 10 cuentas calientes, más concurrencia no dio más rendimiento y el **p99 saltó a 207 ms**. Los locks estaban bien. También eran el techo. Sin el percentil, lo habría "arreglado" sumando más clientes.

Y está CodeSentry, medido en Google Cloud de verdad el 4 de noviembre de 2026, con tres pull requests: el más rápido terminó en 106 segundos, el más lento en 262, el más caro costó 0,016 dólares, y una traza tuvo 15 spans. Tres pull requests son una anécdota, no un benchmark, y lo dije en la charla. Para lo que sí sirvieron fue para ver a dónde se iba el tiempo. El modelo respondía en segundos; lo que dominaba la traza era esperar el job de Cloud Run. Así que lo siguiente que hay que optimizar es el arranque del job, no un prompt más inteligente.

Esa traza solo dijo la verdad cuando arreglé el corte del principio del post: el \`traceparent\` viaja en el mensaje y se guarda antes de lanzar el sandbox. Un camino que no puedes ver de punta a punta es un camino que no deberías extender. De las herramientas escribí en [Observabilidad cuando el código sale más rápido de lo que alcanzas a leerlo](/blog/controlled-observability-modern-development). La regla aquí es más estricta que cualquier herramienta: ningún paso nuevo en un camino cuyo extremo no puedes graficar.

## Las pruebas que cuidan ese número

Una prueba unitaria no tiene idea de cuál es tu p99. Las otras capas las mantengo separadas porque cada una responde una pregunta distinta, y mezclarlas es la forma de tener una suite más lenta sin que sea más honesta.

- **Las de integración** revisan dos piezas reales y el contrato entre ellas: el claim de idempotencia, la firma del webhook, el schema que el modelo tiene que cumplir. Entregas el mensaje dos veces y demuestras que el efecto ocurrió una sola. Esa es la prueba que cuida la cola.
- **Las de punta a punta** siguen un camino que de verdad recorre una persona, en el navegador o contra la API desplegada. Pocas, y en los flujos que mueven plata o confianza. Son un mal lugar para descubrir que el p99 se movió.
- **Las de carga** corren el tráfico que prometiste, el tiempo suficiente para que valga. En ticketmesh la línea era 200 reservas por segundo durante 60 segundos, y una corrida más pesada sostuvo 600 por segundo con cero fallos en 109.497 peticiones. Pasar significa que el SLO se cumplió y los errores se quedaron en cero, no que "no se cayó".
- **Las de estrés** pasan la promesa a propósito, para saber qué cede primero: el pool, el lock o el presupuesto.
- **Las de aguante** atrapan los bugs que necesitan tiempo, como un pool que pierde conexiones o un token que muere al minuto cuarenta. Una prueba de carga de cinco minutos le aplaude a un sistema que se cae a las dos horas.

Al lado de cada camino crítico, antes del feature, quiero un contrato tan corto que quepa en el nombre de la prueba:

\`\`\`text
reserva: p99 < 300ms a 200/s durante 60s, 0 errores, la corre k6
\`\`\`

Un feature nuevo cabe en ese contrato o no sale por ese camino. Eso es, en la práctica, no construir un cuello de botella: el trabajo sin techo tiene su propia cola, su propio presupuesto y su propio número. No vive dentro de la reserva.

Y como mostró el despliegue del inicio, los dobles de prueba no salvan un deploy. Las pruebas de carga y un despliegue real hacen trabajos distintos, y necesitas los dos antes de que sean tus usuarios quienes encuentren el extremo.

## Cuando un modelo llega a la página

La página ya tenía un presupuesto. Un modelo solo lo gasta de formas nuevas: una respuesta que no termina, un componente que nadie diseñó, un hilo principal ocupado pintando tokens. Las Core Web Vitals siguen siendo la barra. Lo que cambia es de dónde sale la lentitud, y unos pocos hábitos la mantienen a raya:

- **La generación no va en la primera pintura.** El HTML que la gente ve primero sale del servidor, de la página que ya mediste. El panel del agente es una isla de cliente que arranca vacía. Si el modelo está en el camino de la pintura más grande, el presupuesto se fue antes de que alguien lea el título.
- **El trabajo largo se muestra como estado.** En cola, corriendo, listo, por server-sent events o con una lectura chica del id de la tarea. El botón arranca el trabajo y la página sigue respondiendo. Un spinner que traba la hidratación es una interacción que regalaste.
- **Una sola petición por vista.** Seis fetches seguidos se comen el presupuesto de interacción aunque cada uno se vea rápido en promedio. Si la pantalla necesita una forma que los recursos no tienen, dale un backend chico para esa pantalla, o GraphQL, y corta la cascada.
- **Los tokens no inflan el DOM para siempre.** Las respuestas largas se virtualizan o se colapsan mientras crecen. Si no, el percentil 75 de la interacción termina siguiendo el largo del texto y no tu código.
- **No se cachea lo que el modelo acaba de inventar.** Se cachea la página, las imágenes, las fuentes y la ruta siguiente. Una generación es un efecto; cachearla es un bug, y una cuenta que pagas dos veces.
- **Un componente generado entra al design system, o no sale.** Un botón que inventó el modelo, con su propio CSS y su propio fetch, bota el trabajo de rendimiento que ya habías medido. Un cliente tipado hace que un cambio de contrato rompa el build en vez de romperle la experiencia a alguien. Este sitio lo rehice una vez sin esa disciplina y otra con ella, y de la segunda escribí en [Tu portafolio habla antes que tú](/blog/visual-language-design-systems).

## Quién toma la decisión

Nada de esto lo decide un framework ni un ticket. Alguien del equipo tiene que mirar un feature y decir dónde va, qué tiene permitido esperar y qué dato le haría cambiar de opinión después. Yo lo hago como parte de diseñar el sistema, no como un cargo que me quedo esperando.

Esa persona necesita saber suficiente de infraestructura para conocer qué corta, qué mata y qué cobra la plataforma, suficiente de monitoreo para ver una distribución y no una sensación, y el respaldo para decir "esto va a la cola" o "Redis no entra". Ahora que cada pocos meses aparece una herramienta nueva, ese rol pesa más, no menos. El feature brillante muchas veces no tiene techo (no sabes cuántos pasos va a dar, cada uno cuesta, y el código no lo escribiste tú), y metido en la petición que pinta la página, se vuelve un cuello de botella hecho de entusiasmo.

Al lado de esa persona quiero a alguien que venga de seguridad, o que la esté estudiando ahora. Los sistemas que vienen van a tener colas, agentes, código que nadie escribió a mano y datos que cruzan varios servicios, y el feature que no cabe en una petición suele ser el que corre código que no escribiste, con un presupuesto que nadie limitó. Leer el percentil y leer el ataque terminan siendo la misma conversación: ¿qué puede hacer este feature, con qué credenciales, y qué pasa si corre dos veces? Si estás estudiando ingeniería en ciberseguridad, ese puesto ya existe en los equipos que sacan producto, y hace falta más gente ahí. De ese lado escribí en [IA y seguridad: la misma herramienta en los dos lados](/blog/ai-security-double-edged-sword).

Los límites también son la forma de controlar el costo. CodeSentry corta una tarea a los 20.000 tokens y a las tres vueltas, y se la pasa a una persona. Un circuit breaker deja de llamar al modelo principal después de varios fallos y cae a uno más chico. Los pull requests que vienen de un fork se ignoran, porque un repo público no puede ser una cuenta abierta. Sin esos límites, un agente que "casi" tiene la respuesta se pasa la tarde entera confirmándola.

El mantenimiento es la ganancia más silenciosa. Un consumidor idempotente, un schema en la frontera y una traza que cruza la cola le permiten a la siguiente persona cambiar una etapa sin volver a demostrar todo el camino. He separado un pago en eventos cuando la petición no lo aguantaba, y he vuelto a juntar servicios cuando la separación no se ganaba su latencia. Las dos veces el argumento fue el percentil, y las dos veces lo que ya estaba en verde se quedó en verde.

## Lo único que te llevaría

Van a seguir llegando cosas: un modelo, un protocolo, un cliente que quiere otra forma. Un sistema que ya conoce su p95, su p99 y qué trabajo tiene permitido ser lento las puede recibir de una en una, y lo que ya validaste se queda donde está.

Así que si de la charla te llevas una sola cosa a un codebase web común, llévate el contrato. Escribe el percentil y la línea antes de construir el feature. Y después deja que ese número diga que no.

## Referencias y lecturas

- **La charla, "De APIs REST a Sistemas Autónomos" (Universidad Indoamérica, 13 de noviembre de 2026).** [listerineh.dev/slides/agents-backend-gcp](https://listerineh.dev/slides/agents-backend-gcp)
- **CodeSentry Swarm y la tienda de demo de donde salieron las trazas.** [github.com/listerineh/codesentry-swarm](https://github.com/listerineh/codesentry-swarm) · [github.com/listerineh/codesentry-demo-shop](https://github.com/listerineh/codesentry-demo-shop)
- **Timeouts de Cloud Run, plazos de confirmación de Pub/Sub y timeouts de backend.** [Cloud Run](https://docs.cloud.google.com/run/docs/configuring/request-timeout) · [Pub/Sub](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.subscriptions) · [Balanceo de carga](https://docs.cloud.google.com/load-balancing/docs/backend-service)
- **Libro de SRE de Google, monitoreo de sistemas distribuidos: la latencia como distribución y las cuatro señales.** [sre.google](https://sre.google/sre-book/monitoring-distributed-systems/)
- **Core Web Vitals, con los umbrales de campo en el percentil 75.** [web.dev/articles/vitals](https://web.dev/articles/vitals)
- **La mitad de seguridad, escrita antes.** [IA y seguridad: la misma herramienta en los dos lados](/blog/ai-security-double-edged-sword)`;

export const readyForTheNextFeature: Record<Locale, BlogPost> = {
  en: {
    slug: "ready-for-the-next-feature",
    title:
      "Ready for the Next Feature: Where Work Lives and the Number That Can Say No",
    date: "December 3, 2026",
    excerpt:
      "Before you add an agent, a payment or a new screen, decide where that work is allowed to live and write down the p95 or p99 that can veto it. What I took from my talk, from ticketmesh, and from companies that had that floor and ones that didn't.",
    imageUrl: "/blog/ready-for-the-next-feature.webp",
    imageAiHint:
      "quiet editorial cover on warm paper: a small latency bar chart with one amber spike and a short checklist of REST, queue, events and GraphQL; plenty of empty space, amber accent, no logos",
    author: "Sebastian Alvarez",
    tags: [
      "Architecture",
      "Backend",
      "Frontend",
      "Performance",
      "Observability",
      "Web Development",
      "Cybersecurity",
    ],
    content: enContent,
  },
  es: {
    slug: "ready-for-the-next-feature",
    title:
      "Listo para el siguiente feature: dónde vive el trabajo y el número que puede decir que no",
    date: "December 3, 2026",
    excerpt:
      "Antes de sumar un agente, un pago o una pantalla nueva, decide dónde puede vivir ese trabajo y escribe el p95 o el p99 que lo puede vetar. Lo que me dejó mi charla, ticketmesh, y empresas que ya tenían ese piso y otras a las que les faltaba.",
    imageUrl: "/blog/ready-for-the-next-feature.es.webp",
    imageAiHint:
      "portada editorial sobria sobre papel cálido: un gráfico pequeño de barras de latencia con un pico ámbar y una lista corta de REST, cola, eventos y GraphQL; mucho espacio vacío, acento ámbar, sin logotipos",
    author: "Sebastian Alvarez",
    tags: [
      "Arquitectura",
      "Backend",
      "Frontend",
      "Rendimiento",
      "Observabilidad",
      "Desarrollo web",
      "Ciberseguridad",
    ],
    content: esContent,
  },
};
