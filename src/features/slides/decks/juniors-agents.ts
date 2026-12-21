import type { DeckInput } from "../schema";

/**
 * "Hecho para agentes. ¿Y los juniors?", a 40-minute talk drawn from the blog post "Where Do Juniors Fit Now?"
 * (December 2026). No venue yet: it ships as a draft with no event, so the owner can adapt it when one comes up. Every
 * figure carries its source on the slide; recheck them before the event, since hiring data moves every quarter.
 * Diagrams stick to plain rectangles (see agents-backend-gcp.ts): opening each one in the editor draws its SVG.
 */
export const juniorsAgents: DeckInput = {
  slug: "juniors-agents",
  title: "Hecho para agentes. ¿Y los juniors?",
  description:
    "Rattle, las herramientas pensadas para agentes y lo que significan para quienes empiezan en software: datos de EE. UU. y Latinoamérica, el departamento de TI como enjambre y una ruta para empezar en tech hoy.",
  lang: "es",
  status: "draft",
  accent: "#be123c",
  updatedAt: "2026-12-21T00:00:00.000Z",
  version: 1,
  slides: [
    {
      id: "cover",
      layout: "title",
      eyebrow: "Borrador de charla · 2026",
      title: "Hecho para agentes. ¿Y los juniors?",
      subtitle:
        "Rattle, enjambres de agentes y una puerta de entrada que se achica: qué significa para los que empiezan y para los que ya llevamos años.",
      notes:
        "Tiempos para 40 minutos: apertura 3, lenguajes 5, herramientas 4, datos 8, preguntas 6, enjambre 4, responsabilidad 4, universidad y ruta 6. Ajusta la portada con el evento y la fecha cuando haya lugar.",
    },
    {
      id: "speaker",
      layout: "intro",
      photo: {
        src: "/images/sebas-playing.webp",
        alt: "Sebastian Alvarez sonriendo con una guitarra eléctrica",
      },
      greeting: "Hola, soy",
      name: "Sebastian Alvarez",
      role: "Fullstack Software Engineer · GDG Quito Organizer",
      bio: "Construyo backends, infraestructura cloud y productos con IA aplicada. Uso agentes todos los días.",
      highlights: ["GDG Quito", "Quito, Ecuador"],
      handle: "@listerineh",
      notes:
        "Treinta segundos. Deja claro desde el inicio que no vengo a hablar en contra de la IA: la uso todos los días. Vengo con preguntas.",
    },
    {
      id: "hook",
      layout: "statement",
      statement:
        "Hace 20 años diseñábamos lenguajes para que el junior pudiera entrar. Hoy se diseñan para que el **agente** no se equivoque.",
      emphasis: "De eso va esta charla.",
      notes: "Pausa después de leerla. Es la tesis completa en una frase.",
    },
    {
      id: "agenda",
      layout: "bullets",
      title: "Qué vamos a ver",
      build: true,
      items: [
        "**01** Un lenguaje que no está hecho para nosotros",
        "**02** La escalera de herramientas para agentes",
        "**03** Lo que dicen los datos, en EE. UU. y Latinoamérica",
        "**04** Las preguntas que no me dejan dormir",
        "**05** El departamento de TI como enjambre",
        "**06** La responsabilidad de Anthropic",
        "**07** La universidad, y cómo empezaría hoy",
      ],
    },

    // ── 01 Lenguajes ──────────────────────────────────────────────────────────
    {
      id: "s-languages",
      layout: "section",
      number: "01",
      title: "Un lenguaje que no está hecho para nosotros",
    },
    {
      id: "go-vs-rattle",
      layout: "two-column",
      title: "Go (2007) y Rattle (2026)",
      columns: [
        {
          heading: "Go · Google",
          items: [
            "Nació esperando un build de C++ de **45 minutos**",
            "Parecido a C, para que fuera familiar",
            "Pocas características, una sola forma de formatear",
            "Pensado para quien lo escribe y quien lo revisa",
          ],
        },
        {
          heading: "Rattle · Anthropic",
          items: [
            "Parecido a Rust, con **tipos dependientes**",
            "Cada función lleva un contrato y una prueba formal",
            "Las pruebas llegan hasta los bytes del ejecutable x86",
            "Trae dos Agent Skills para que lo escriba un modelo",
          ],
        },
      ],
      notes:
        "Go: charla 'Go at Google' de Rob Pike, SPLASH 2012 (go.dev/talks/2012/splash.article). Rattle: README de github.com/anthropics/rattle. Ojo: Go se creó frente a C++, no frente a Rust.",
    },
    {
      id: "pike",
      layout: "quote",
      quote: "Programmers working at Google are early in their careers.",
      author: "Rob Pike",
      role: "Go at Google, SPLASH 2012",
      notes:
        "Traducción: los programadores de Google están empezando su carrera. Por eso el lenguaje no podía ser demasiado radical: había que volverlos productivos rápido. Uno de los lenguajes de backend más usados se diseñó pensando en juniors.",
    },
    {
      id: "rattle-why",
      layout: "statement",
      statement:
        "La verificación formal es crítica para desarrollar software correcto y seguro **cuando los LLMs escriban la mayor parte del código**.",
      emphasis: "No «si algún día». Cuando.",
      citation:
        "README de [anthropics/rattle](https://github.com/anthropics/rattle), diciembre de 2026",
      notes:
        "Al agente no le pesa la sintaxis ni se cansa de probar un lema por quinta vez. Lo que necesita es un verificador que le diga, sin opiniones, si lo que hizo está bien.",
    },
    {
      id: "rattle-limits",
      layout: "bullets",
      title: "Lo que Rattle todavía no es",
      items: [
        "Un *research preview*: no se mantiene ni acepta contribuciones",
        "No está auditado y sus pruebas no tienen revisión de pares",
        "Tiene huecos conocidos; Anthropic pide no usarlo en producción",
        "Solo x86-64 y Linux, y el modelo del procesador se prueba, no se demuestra",
      ],
      notes:
        "Ser honesto aquí da credibilidad al resto. No vengo a vender un lenguaje: vengo a contar por qué sentí que algo cambió de categoría.",
    },

    // ── 02 Herramientas ───────────────────────────────────────────────────────
    {
      id: "s-ladder",
      layout: "section",
      number: "02",
      title: "Ya no construimos solo para humanos",
    },
    {
      id: "ladder",
      layout: "diagram",
      title: "La escalera de herramientas para agentes",
      source:
        'flowchart LR\n  A["MCP · nov 2024"] --> B["Agent Skills · 2025"]\n  B --> C["Managed Agents · 2026"]\n  C --> D["Claude Ship · nov 2026"]\n  D --> E["Rattle · dic 2026"]',
      caption:
        "Herramientas, documentación, compañeros, permiso para aprobar y ahora un lenguaje.",
      notes:
        "MCP: anthropic.com/news/model-context-protocol. Claude Ship: TechCrunch, 23 nov 2026 (agentes que revisan, arreglan CI y aprueban PRs, en beta). Rattle: github.com/anthropics/rattle.",
    },
    {
      id: "ladder-steps",
      layout: "icons-grid",
      title: "Cada paso saca a un humano del circuito",
      items: [
        {
          icon: "wrench",
          title: "Herramientas",
          body: "MCP: una API pensada para que la use un agente",
        },
        {
          icon: "book-open",
          title: "Documentación",
          body: "Skills: instrucciones escritas para una máquina",
        },
        {
          icon: "users",
          title: "Compañeros",
          body: "Un agente líder reparte trabajo a subagentes",
        },
        {
          icon: "check-check",
          title: "Aprobación",
          body: "Agentes que aprueban PRs según una política",
        },
        {
          icon: "code",
          title: "Lenguaje",
          body: "Rattle: el usuario principal no es una persona",
        },
      ],
    },

    // ── 03 Datos ──────────────────────────────────────────────────────────────
    {
      id: "s-data",
      layout: "section",
      number: "03",
      title: "Lo que dicen los datos",
      subtitle: "Primero EE. UU., donde hay más datos. Después, Latinoamérica.",
    },
    {
      id: "us-stats",
      layout: "stats",
      title: "La puerta de entrada en EE. UU.",
      stats: [
        {
          value: 16,
          suffix: "%",
          label:
            "menos empleo relativo, 22 a 25 años en ocupaciones expuestas a la IA",
        },
        {
          value: 30,
          prefix: "~",
          suffix: "%",
          label: "menos vacantes de entrada en software desde ChatGPT",
        },
        {
          value: 14.1,
          suffix: "%",
          label: "de vacantes piden 2 años o menos (era 19,3 % en 2022)",
        },
      ],
      citation:
        "[Stanford Digital Economy Lab](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/), datos de ADP · Burning Glass Institute y Girls Who Code, vía [Fortune](https://fortune.com/2026/12/08/young-workers-ai-entry-level-software-jobs-bar-going-up-burning-glass-girls-who-code/), dic 2026",
    },
    {
      id: "shopify",
      layout: "statement",
      statement:
        "Antes de pedir más personas, cada equipo debe **demostrar que la IA no puede hacer ese trabajo**.",
      emphasis: "Memo del CEO de Shopify, abril de 2025",
      citation:
        "[Fortune](https://fortune.com/2025/04/08/shopify-ceo-ai-automation-no-new-hires-tech-jobs/), 8 abr 2025",
      notes:
        "No es un despido. Es un puesto que no se abre. Esa es la forma silenciosa en que desaparece el primer empleo.",
    },
    {
      id: "claude-code-stats",
      layout: "stats",
      title: "Qué hace la gente con un agente de código",
      stats: [
        {
          value: 79,
          suffix: "%",
          label: "de conversaciones en Claude Code son automatización",
        },
        { value: 49, suffix: "%", label: "en Claude.ai, el chat" },
      ],
      citation:
        "[Anthropic Economic Index: AI's impact on software development](https://www.anthropic.com/research/impact-software-development), abr 2025",
      notes:
        "Automatización: la IA hace la tarea, no solo ayuda. Las startups usaban Claude Code bastante más que las grandes empresas.",
    },
    {
      id: "latam-stats",
      layout: "stats",
      title: "Latinoamérica: las mismas señales",
      stats: [
        { value: 20000, label: "desarrolladores de Mercado Libre usando IA" },
        {
          value: 110,
          prefix: "+",
          suffix: "%",
          label: "entregas de código de Mercado Libre, interanual",
        },
        {
          value: 1000,
          prefix: "~",
          label: "personas desvinculadas por Globant (3 %) en su giro a la IA",
        },
      ],
      citation:
        "[IT Masters Mag](https://www.itmastersmag.com/inteligencia-artificial/mercado-libre-gasto-desarrollo-ia-q2-2026/), Q2 2026 · [La Nación](https://www.lanacion.com.ar/economia/IA/globant-despidio-a-1000-empleados-a-nivel-global-nid24062025/), 24 jun 2025",
      notes:
        "El CFO de Mercado Libre dijo que el código escrito por humanos ya es la excepción, y la empresa frenó la contratación de programadores (El Financiero, mar 2026). Globant apuesta por 'AI Pods': agentes supervisados por expertos, vendidos por suscripción. Datos públicos regionales sobre empleo junior casi no hay: dilo.",
    },
    {
      id: "latam-door",
      layout: "statement",
      statement:
        "Por veinte años, vender **horas** de desarrollo fue la puerta de entrada de miles de juniors en la región. Si lo que se vende es el resultado de agentes, esa puerta se achica aquí primero.",
      notes:
        "Este es el punto propio de la charla para un público latinoamericano. Pregunta a la sala cuántos entraron a la industria por una empresa de servicios.",
    },
    {
      id: "data-caveats",
      layout: "two-column",
      title: "Lo que los datos no dicen",
      columns: [
        {
          heading: "No todo es la IA",
          items: [
            "La caída empezó antes de ChatGPT",
            "Subieron las tasas y se había contratado de más en 2021–2022",
            "Algunos economistas creen que la IA carga con esa resaca",
          ],
        },
        {
          heading: "Pero la vara sube",
          items: [
            "Al junior no se le pide menos: se le pide lo de un semi senior",
            "Fundamentos rigurosos valen más, no menos",
            "La caída es más grande y más amplia que la resaca",
          ],
        },
      ],
      notes:
        "Burning Glass (Shrinidhi Rao, en Fortune): hay algo de verdad en la resaca, pero no explica el tamaño de la caída.",
    },

    // ── 04 Preguntas ──────────────────────────────────────────────────────────
    {
      id: "s-questions",
      layout: "section",
      number: "04",
      title: "Las preguntas que no me dejan dormir",
    },
    {
      id: "questions",
      layout: "bullets",
      title: "Cuatro preguntas",
      build: true,
      items: [
        "¿Dónde quedan los juniors?",
        "¿Tendrán que emprender en lugar de buscar trabajo?",
        "¿Un CTO y dos managers manejarán un enjambre de agentes?",
        "¿Vale la pena estudiar cinco años de ingeniería?",
      ],
    },
    {
      id: "junior-role",
      layout: "two-column",
      title: "¿Dónde quedan los juniors?",
      columns: [
        {
          heading: "El rol de antes",
          items: [
            "Escribir el código fácil",
            "Aprender rompiendo cosas pequeñas",
            "Un senior revisa sus PRs",
          ],
        },
        {
          heading: "El rol que propongo",
          items: [
            "Operar y verificar el trabajo de los agentes",
            "Ser el humano al que se escala la decisión",
            "Un senior lo revisa a él",
          ],
        },
      ],
      notes:
        "Es un rol más exigente, pero existe: es justo el tipo de trabajo que herramientas como Claude Ship todavía escalan a un humano.",
    },
    {
      id: "pipeline",
      layout: "statement",
      statement:
        "Si hoy no contratas juniors, en cinco años **no tendrás a quién ascender**.",
      emphasis: "Ese ahorro lo paga toda la industria a la vez.",
    },
    {
      id: "base44",
      layout: "stats",
      title: "¿Emprender? Base44",
      stats: [
        {
          value: 80,
          suffix: " M",
          prefix: "$",
          label: "en efectivo, comprada por Wix",
        },
        { value: 6, label: "meses de vida al venderse" },
        { value: 8, label: "empleados al cierre, contratados al final" },
      ],
      citation:
        "[TechCrunch](https://techcrunch.com/2025/06/18/6-month-old-solo-owned-vibe-coder-base44-sells-to-wix-for-80m-cash), 18 jun 2025",
      notes:
        "Construida prácticamente por una persona, Maor Shlomo. Pero no la vendas como lo normal: por cada historia así hay miles de productos que nadie usa. Consejo: construyan productos reales mientras estudian y cóbrenlos. Un cliente que paga cinco dólares enseña más que un proyecto de fin de semestre.",
    },

    // ── 05 Enjambre ───────────────────────────────────────────────────────────
    {
      id: "s-swarm",
      layout: "section",
      number: "05",
      title: "El departamento de TI como enjambre",
      subtitle: "Lo que imagino, y creo que está más cerca de lo que parece.",
    },
    {
      id: "swarm",
      layout: "diagram",
      title: "Tres humanos, un enjambre",
      source:
        'flowchart TB\n  H["Decide · Diseña límites · Responde por el riesgo"] --> S["Especificación y contratos"]\n  S --> I["Agentes que implementan"]\n  S --> T["Agentes que prueban"]\n  I --> R["Agentes que revisan y aprueban"]\n  T --> R\n  R --> D["Agentes que despliegan y observan"]\n  R --> V["Verificador formal"]\n  D --> H',
      caption:
        "Las piezas ya existen por separado, en beta y con huecos conocidos. Hace tres años no existía ninguna.",
    },
    {
      id: "humans",
      layout: "icons-grid",
      title: "Los humanos que quedan",
      items: [
        {
          icon: "compass",
          title: "Decide qué y por qué",
          body: "Habla con negocio y escribe la intención para un agente",
        },
        {
          icon: "layout-grid",
          title: "Diseña los límites",
          body: "Dónde vive cada trabajo y qué número debe cumplirse",
        },
        {
          icon: "shield-check",
          title: "Responde por el riesgo",
          body: "Seguridad, cumplimiento y la decisión final",
        },
      ],
      notes: "La responsabilidad no se delega a un modelo.",
    },
    {
      id: "seniors-only",
      layout: "statement",
      statement:
        "En ese dibujo, los humanos que quedan son **seniors**. Y nadie llega a senior sin haber sido junior.",
    },

    // ── 06 Responsabilidad ────────────────────────────────────────────────────
    {
      id: "s-responsibility",
      layout: "section",
      number: "06",
      title: "La responsabilidad de Anthropic",
      subtitle:
        "Uso sus herramientas todos los días. Por eso vale la pena hacerles preguntas.",
    },
    {
      id: "amodei",
      layout: "two-column",
      title: "Lo que dijo y lo que hace",
      columns: [
        {
          heading: "Lo que dijo Dario Amodei",
          items: [
            "2025: la IA podría eliminar la mitad de los empleos de entrada de oficina ([Axios](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic))",
            "2026: se mueve hacia Jevons, más demanda y más trabajos ([Fortune](https://fortune.com/2026/05/05/dario-amodei-jevons-paradox-will-ai-wipe-out-white-collar-jobs))",
            "Pero admite que la IA avanza más rápido que cualquier tecnología anterior",
          ],
        },
        {
          heading: "Lo que hace Anthropic",
          items: [
            "[Economic Futures Program](https://www.anthropic.com/news/introducing-the-anthropic-economic-futures-program), 2025",
            "Un fondo de investigación de 200 M USD, 2026",
            "El Economic Index, con datos reales de uso",
            "Rattle: demostrar que el código de la IA es correcto",
          ],
        },
      ],
      notes:
        "Jevons necesita tiempo. La persona que se queda sin su primer empleo este año no tiene veinte.",
    },
    {
      id: "contract",
      layout: "statement",
      statement:
        "Una prueba formal demuestra que el programa cumple su contrato. **No demuestra que el contrato era el correcto.**",
      emphasis:
        "¿Quién forma a las personas que deciden qué hay que verificar?",
      notes:
        "Escribir el contrato requiere entender el negocio, el usuario y el riesgo, y eso se aprende trabajando. Si las mismas herramientas cierran la puerta por la que los juniors aprendían, no alcanza con estudiar el impacto: hay que construir el camino de entrada con la misma seriedad que el verificador.",
    },

    // ── 07 Universidad y ruta ─────────────────────────────────────────────────
    {
      id: "s-university",
      layout: "section",
      number: "07",
      title: "¿Y la universidad?",
    },
    {
      id: "gallup",
      layout: "stats",
      title: "Estudiantes universitarios en EE. UU.",
      stats: [
        { value: 57, suffix: "%", label: "usa IA al menos una vez por semana" },
        {
          value: 42,
          suffix: "%",
          label: "dice que su institución la desalienta",
        },
        { value: 11, suffix: "%", label: "dice que la prohíbe" },
      ],
      citation:
        "Lumina Foundation y [Gallup](https://news.gallup.com/poll/704090/routine-college-students-despite-campus-limits.aspx), 2026",
    },
    {
      id: "ai-rule",
      layout: "two-column",
      title: "Dos reglas opuestas",
      columns: [
        {
          heading: "«No uses IA en mi materia»",
          items: [
            "Mallas que se quedan años sin cambiar",
            "Se usa igual, a escondidas y sin criterio",
            "Nadie revisa lo que entrega",
          ],
        },
        {
          heading: "«Usa IA en mi proyecto»",
          items: [
            "El trabajo diario de un programador",
            "Con especificación, revisión y tests",
            "Y responsable de lo que entrega",
          ],
        },
      ],
      notes:
        "Los fundamentos importan más que nunca: estructuras de datos, sistemas operativos, redes, bases de datos. El problema es el formato. No le digo a nadie que deje la universidad: les digo que no esperen cinco años a que los prepare.",
    },
    {
      id: "s-roadmap",
      layout: "section",
      number: "08",
      title: "Cómo empezaría en tech hoy",
    },
    {
      id: "roadmap",
      layout: "icons-grid",
      title: "Seis pasos",
      items: [
        {
          icon: "graduation-cap",
          title: "Fundamentos",
          body: "La IA como tutor, no como atajo",
        },
        {
          icon: "bot",
          title: "IA responsable",
          body: "Especifica, revisa y hazte cargo",
        },
        {
          icon: "network",
          title: "Arquitectura",
          body: "Dónde vive cada trabajo y cuánto cuesta",
        },
        {
          icon: "rocket",
          title: "Proyectos reales",
          body: "Desplegados, documentados y medidos",
        },
        {
          icon: "message-circle",
          title: "Comunicación",
          body: "Explicar una decisión en dos minutos",
        },
        {
          icon: "git-pull-request",
          title: "Buenas prácticas",
          body: "Commits, PRs, CI y secretos fuera del repo",
        },
      ],
    },
    {
      id: "responsible-ai",
      layout: "bullets",
      title: "Uso responsable de la IA en el trabajo",
      build: true,
      items: [
        "Escribe una especificación clara antes de pedirle código a un agente",
        "Revisa lo que entrega como si viniera de un compañero apurado",
        "No la uses con secretos, datos de clientes o decisiones que no puedes justificar",
        "**«Lo hizo la IA» no es una explicación válida en un incidente**",
      ],
      notes:
        "Regla para los fundamentos: si no puedes explicar línea por línea lo que te entregó, todavía no es tuyo.",
    },
    {
      id: "two-audiences",
      layout: "two-column",
      title: "Para los que empiezan, y para los que ya llevamos años",
      columns: [
        {
          heading: "Si empiezas",
          items: [
            "La puerta se achica, pero la vara se puede alcanzar",
            "Fundamentos, criterio con IA y proyectos reales",
            "Un enjambre no te reemplaza: lo diriges",
          ],
        },
        {
          heading: "Si ya eres senior",
          items: [
            "Ser bueno con agentes ya no basta",
            "Contrata juniors, aunque cueste justificarlo",
            "Enséñales a revisar el trabajo de los agentes",
          ],
        },
      ],
    },
    {
      id: "closing",
      layout: "closing",
      title: "Hecho para agentes. Pensado para personas.",
      subtitle:
        "Lo que pase con la próxima generación de ingenieros depende de que alguien siga pensando en las personas.",
      links: [
        {
          label: "El post completo",
          href: "https://listerineh.dev/blog/where-do-juniors-fit",
        },
        { label: "Rattle", href: "https://github.com/anthropics/rattle" },
        {
          label: "Canaries in the Coal Mine",
          href: "https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/",
        },
        { label: "Más charlas", href: "https://listerineh.dev/slides" },
      ],
      notes:
        "Preguntas semilla: ¿qué haría una universidad bien hecha? ¿Cómo convences a tu empresa de contratar juniors? ¿Qué rol de junior ves en tu equipo hoy?",
    },
  ],
  translations: {
    en: {
      title: "Built for Agents. And the Juniors?",
      description:
        "Rattle, agent-first tooling and what it means for people starting out in software: data from the US and Latin America, the IT department as a swarm and a roadmap for starting in tech today.",
      slides: {
        cover: {
          eyebrow: "Talk draft · 2026",
          title: "Built for agents. And the juniors?",
          subtitle:
            "Rattle, agent swarms and a narrowing way in: what it means for those starting out, and for those of us who've been here a while.",
          notes:
            "Timing for 40 minutes: opening 3, languages 5, tooling 4, data 8, questions 6, swarm 4, responsibility 4, university and roadmap 6. Add the event and date to the cover once there's a venue.",
        },
        speaker: {
          photo: {
            src: "/images/sebas-playing.webp",
            alt: "Sebastian Alvarez smiling with an electric guitar",
          },
          greeting: "Hi, I'm",
          bio: "I build backends, cloud infrastructure and products with applied AI. I use agents every day.",
          highlights: ["GDG Quito", "Quito, Ecuador"],
          notes:
            "Thirty seconds. Make it clear early that this isn't a talk against AI: I use it every day. I'm coming with questions.",
        },
        hook: {
          statement:
            "Twenty years ago we designed languages so the junior could get in. Today they're designed so the **agent** can't get it wrong.",
          emphasis: "That's what this talk is about.",
          notes: "Pause after reading it. It's the whole thesis in one line.",
        },
        agenda: {
          title: "What we'll cover",
          items: [
            "**01** A language that isn't made for us",
            "**02** The ladder of agent-first tooling",
            "**03** What the data says, in the US and Latin America",
            "**04** The questions that keep me up",
            "**05** The IT department as a swarm",
            "**06** Anthropic's responsibility",
            "**07** University, and how I'd start today",
          ],
        },
        "s-languages": { title: "A language that isn't made for us" },
        "go-vs-rattle": {
          title: "Go (2007) and Rattle (2026)",
          columns: [
            {
              heading: "Go · Google",
              items: [
                "Born waiting on a **45-minute** C++ build",
                "C-like, so it would feel familiar",
                "Few features, one way to format",
                "Built for whoever writes it and whoever reviews it",
              ],
            },
            {
              heading: "Rattle · Anthropic",
              items: [
                "Rust-like, with **dependent types**",
                "Every function carries a contract and a formal proof",
                "Proofs reach the bytes of the x86 executable",
                "Ships two Agent Skills so a model can write it",
              ],
            },
          ],
          notes:
            "Go: Rob Pike's 'Go at Google', SPLASH 2012 (go.dev/talks/2012/splash.article). Rattle: the README at github.com/anthropics/rattle. Note: Go was a response to C++, not to Rust.",
        },
        pike: {
          notes:
            "That's why the language couldn't be too radical: they had to become productive fast. One of the most widely used backend languages was designed with juniors in mind.",
        },
        "rattle-why": {
          statement:
            "Formal verification is critical for building correct and secure software **when LLMs write most code**.",
          emphasis: "Not “if one day”. When.",
          citation:
            "README of [anthropics/rattle](https://github.com/anthropics/rattle), December 2026",
          notes:
            "An agent doesn't feel the weight of the syntax or get tired of proving a lemma for the fifth time. What it needs is a checker that tells it, with no opinions, whether it got it right.",
        },
        "rattle-limits": {
          title: "What Rattle isn't yet",
          items: [
            "A *research preview*: not maintained, not taking contributions",
            "Not audited, and its proofs aren't peer-reviewed",
            "Has known holes; Anthropic asks not to use it in production",
            "x86-64 and Linux only, and the processor model is tested, not proved",
          ],
          notes:
            "Being honest here earns credibility for the rest. I'm not selling a language: I'm explaining why something changed category.",
        },
        "s-ladder": { title: "We no longer build only for humans" },
        ladder: {
          title: "The ladder of agent-first tooling",
          source:
            'flowchart LR\n  A["MCP · Nov 2024"] --> B["Agent Skills · 2025"]\n  B --> C["Managed Agents · 2026"]\n  C --> D["Claude Ship · Nov 2026"]\n  D --> E["Rattle · Dec 2026"]',
          caption:
            "Tools, documentation, teammates, permission to approve, and now a language.",
          notes:
            "MCP: anthropic.com/news/model-context-protocol. Claude Ship: TechCrunch, 23 Nov 2026 (agents that review, fix CI and approve PRs, in beta). Rattle: github.com/anthropics/rattle.",
        },
        "ladder-steps": {
          title: "Each step takes a human out of the loop",
          items: [
            {
              icon: "wrench",
              title: "Tools",
              body: "MCP: an API meant for an agent to use",
            },
            {
              icon: "book-open",
              title: "Documentation",
              body: "Skills: instructions written for a machine",
            },
            {
              icon: "users",
              title: "Teammates",
              body: "A lead agent hands work to sub-agents",
            },
            {
              icon: "check-check",
              title: "Approval",
              body: "Agents that approve PRs under a policy",
            },
            {
              icon: "code",
              title: "Language",
              body: "Rattle: its main user isn't a person",
            },
          ],
        },
        "s-data": {
          title: "What the data says",
          subtitle:
            "The US first, where there's more data. Then Latin America.",
        },
        "us-stats": {
          title: "The way in, in the US",
          stats: [
            {
              value: 16,
              suffix: "%",
              label: "lower relative employment, ages 22–25 in AI-exposed jobs",
            },
            {
              value: 30,
              prefix: "~",
              suffix: "%",
              label: "fewer entry-level software postings since ChatGPT",
            },
            {
              value: 14.1,
              suffix: "%",
              label: "of postings ask for 2 years or less (19.3% in 2022)",
            },
          ],
          citation:
            "[Stanford Digital Economy Lab](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/), ADP data · Burning Glass Institute and Girls Who Code, via [Fortune](https://fortune.com/2026/12/08/young-workers-ai-entry-level-software-jobs-bar-going-up-burning-glass-girls-who-code/), Dec 2026",
        },
        shopify: {
          statement:
            "Before asking for more people, every team must **show why AI can't do that work**.",
          emphasis: "Shopify CEO memo, April 2025",
          citation:
            "[Fortune](https://fortune.com/2025/04/08/shopify-ceo-ai-automation-no-new-hires-tech-jobs/), 8 Apr 2025",
          notes:
            "It's not a layoff. It's a role that never opens. That's the quiet way first jobs disappear.",
        },
        "claude-code-stats": {
          title: "What people do with a coding agent",
          stats: [
            {
              value: 79,
              suffix: "%",
              label: "of Claude Code conversations are automation",
            },
            { value: 49, suffix: "%", label: "on Claude.ai, the chat" },
          ],
          citation:
            "[Anthropic Economic Index: AI's impact on software development](https://www.anthropic.com/research/impact-software-development), Apr 2025",
          notes:
            "Automation: the AI does the task, not just helps. Startups used Claude Code considerably more than large enterprises.",
        },
        "latam-stats": {
          title: "Latin America: the same signals",
          stats: [
            { value: 20000, label: "Mercado Libre developers using AI" },
            {
              value: 110,
              prefix: "+",
              suffix: "%",
              label: "Mercado Libre code submissions, year over year",
            },
            {
              value: 1000,
              prefix: "~",
              label: "people Globant let go (3%) in its turn to AI",
            },
          ],
          citation:
            "[IT Masters Mag](https://www.itmastersmag.com/inteligencia-artificial/mercado-libre-gasto-desarrollo-ia-q2-2026/), Q2 2026 · [La Nación](https://www.lanacion.com.ar/economia/IA/globant-despidio-a-1000-empleados-a-nivel-global-nid24062025/), 24 Jun 2025",
          notes:
            "Mercado Libre's CFO said human-written code is now the exception, and the company slowed its hiring of programmers (El Financiero, Mar 2026). Globant bets on 'AI Pods': agents supervised by experts, sold by subscription. There's almost no public regional data on junior hiring: say so.",
        },
        "latam-door": {
          statement:
            "For twenty years, selling development **hours** was the way in for thousands of juniors in the region. If what's sold is agents' output, that door narrows here first.",
          notes:
            "This is the talk's own point for a Latin American audience. Ask the room how many got into the industry through a services company.",
        },
        "data-caveats": {
          title: "What the data doesn't say",
          columns: [
            {
              heading: "It's not all AI",
              items: [
                "The drop started before ChatGPT",
                "Rates went up after overhiring in 2021–2022",
                "Some economists think AI is blamed for that hangover",
              ],
            },
            {
              heading: "But the bar is rising",
              items: [
                "Juniors aren't asked for less: they're asked for a mid-level's work",
                "Rigorous fundamentals are worth more, not less",
                "The drop is bigger and broader than the hangover",
              ],
            },
          ],
          notes:
            "Burning Glass (Shrinidhi Rao, in Fortune): there's some truth to the hangover, but it doesn't explain the size of the drop.",
        },
        "s-questions": { title: "The questions that keep me up" },
        questions: {
          title: "Four questions",
          items: [
            "Where do juniors fit?",
            "Will they have to start companies instead of looking for jobs?",
            "Will a CTO and two managers run a swarm of agents?",
            "Is five years of engineering school worth it?",
          ],
        },
        "junior-role": {
          title: "Where do juniors fit?",
          columns: [
            {
              heading: "The role before",
              items: [
                "Write the easy code",
                "Learn by breaking small things",
                "A senior reviews their PRs",
              ],
            },
            {
              heading: "The role I propose",
              items: [
                "Operate and check the agents' work",
                "Be the human a decision escalates to",
                "A senior reviews theirs",
              ],
            },
          ],
          notes:
            "It's a more demanding role, but it exists: it's exactly the kind of work tools like Claude Ship still escalate to a human.",
        },
        pipeline: {
          statement:
            "If you don't hire juniors today, in five years you'll have **no one to promote**.",
          emphasis: "The whole industry pays for that saving at once.",
        },
        base44: {
          title: "Start a company? Base44",
          stats: [
            {
              value: 80,
              suffix: " M",
              prefix: "$",
              label: "in cash, bought by Wix",
            },
            { value: 6, label: "months old when it sold" },
            { value: 8, label: "employees at closing, hired at the end" },
          ],
          citation:
            "[TechCrunch](https://techcrunch.com/2025/06/18/6-month-old-solo-owned-vibe-coder-base44-sells-to-wix-for-80m-cash), 18 Jun 2025",
          notes:
            "Built practically by one person, Maor Shlomo. But don't sell it as normal: for every story like this there are thousands of products nobody uses. Advice: build real products while you study and charge for them. A customer paying five dollars teaches more than an end-of-term project.",
        },
        "s-swarm": {
          title: "The IT department as a swarm",
          subtitle: "What I picture, and I think it's closer than it looks.",
        },
        swarm: {
          title: "Three humans, one swarm",
          source:
            'flowchart TB\n  H["Decide · Design boundaries · Own the risk"] --> S["Spec and contracts"]\n  S --> I["Agents that implement"]\n  S --> T["Agents that test"]\n  I --> R["Agents that review and approve"]\n  T --> R\n  R --> D["Agents that deploy and observe"]\n  R --> V["Formal checker"]\n  D --> H',
          caption:
            "The pieces already exist separately, in beta and with known holes. Three years ago none of them did.",
        },
        humans: {
          title: "The humans who remain",
          items: [
            {
              icon: "compass",
              title: "Decides what and why",
              body: "Talks to the business and writes intent for an agent",
            },
            {
              icon: "layout-grid",
              title: "Designs the boundaries",
              body: "Where each kind of work lives and which number must hold",
            },
            {
              icon: "shield-check",
              title: "Owns the risk",
              body: "Security, compliance and the final call",
            },
          ],
          notes: "Accountability doesn't get delegated to a model.",
        },
        "seniors-only": {
          statement:
            "In that picture, the humans who remain are **seniors**. And nobody gets to senior without being a junior first.",
        },
        "s-responsibility": {
          title: "Anthropic's responsibility",
          subtitle:
            "I use their tools every day. That's why they deserve hard questions.",
        },
        amodei: {
          title: "What was said and what is done",
          columns: [
            {
              heading: "What Dario Amodei said",
              items: [
                "2025: AI could wipe out half of entry-level white-collar jobs ([Axios](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic))",
                "2026: moves toward Jevons, more demand and more jobs ([Fortune](https://fortune.com/2026/05/05/dario-amodei-jevons-paradox-will-ai-wipe-out-white-collar-jobs))",
                "But admits AI moves faster than any earlier technology",
              ],
            },
            {
              heading: "What Anthropic does",
              items: [
                "[Economic Futures Program](https://www.anthropic.com/news/introducing-the-anthropic-economic-futures-program), 2025",
                "A 200 million dollar research fund, 2026",
                "The Economic Index, with real usage data",
                "Rattle: proving AI-written code is correct",
              ],
            },
          ],
          notes:
            "Jevons needs time. The person who misses their first job this year doesn't have twenty years.",
        },
        contract: {
          statement:
            "A formal proof shows the program keeps its contract. **It doesn't show the contract was the right one.**",
          emphasis: "Who trains the people who decide what needs verifying?",
          notes:
            "Writing the contract takes understanding the business, the user and the risk, and that's learned on the job. If the same tools close the door juniors learned through, studying the impact isn't enough: the way in has to be built with the same seriousness as the checker.",
        },
        "s-university": { title: "And university?" },
        gallup: {
          title: "US college students",
          stats: [
            { value: 57, suffix: "%", label: "use AI at least weekly" },
            {
              value: 42,
              suffix: "%",
              label: "say their school discourages it",
            },
            { value: 11, suffix: "%", label: "say their school prohibits it" },
          ],
          citation:
            "Lumina Foundation and [Gallup](https://news.gallup.com/poll/704090/routine-college-students-despite-campus-limits.aspx), 2026",
        },
        "ai-rule": {
          title: "Two opposite rules",
          columns: [
            {
              heading: "“Don't use AI in my class”",
              items: [
                "Curricula that stay unchanged for years",
                "It gets used anyway, in secret, without judgment",
                "Nobody reviews what it delivers",
              ],
            },
            {
              heading: "“Use AI on my project”",
              items: [
                "A programmer's day-to-day",
                "With a spec, review and tests",
                "And accountable for what it delivers",
              ],
            },
          ],
          notes:
            "Fundamentals matter more than ever: data structures, operating systems, networks, databases. The problem is the format. I'm not telling anyone to drop out: I'm telling them not to wait five years for university to get them ready.",
        },
        "s-roadmap": { title: "How I'd start in tech today" },
        roadmap: {
          title: "Six steps",
          items: [
            {
              icon: "graduation-cap",
              title: "Fundamentals",
              body: "AI as a tutor, not a shortcut",
            },
            {
              icon: "bot",
              title: "Responsible AI",
              body: "Specify, review and own it",
            },
            {
              icon: "network",
              title: "Architecture",
              body: "Where each kind of work lives and what it costs",
            },
            {
              icon: "rocket",
              title: "Real projects",
              body: "Deployed, documented and measured",
            },
            {
              icon: "message-circle",
              title: "Communication",
              body: "Explain a decision in two minutes",
            },
            {
              icon: "git-pull-request",
              title: "Good practices",
              body: "Commits, PRs, CI and secrets out of the repo",
            },
          ],
        },
        "responsible-ai": {
          title: "Responsible AI use at work",
          items: [
            "Write a clear spec before asking an agent for code",
            "Review what it delivers as if it came from a teammate in a hurry",
            "Don't use it with secrets, customer data or decisions you can't justify",
            "**“The AI did it” isn't a valid explanation in an incident**",
          ],
          notes:
            "Rule for the fundamentals: if you can't explain line by line what it gave you, it isn't yours yet.",
        },
        "two-audiences": {
          title:
            "For those starting out, and for those of us who've been here a while",
          columns: [
            {
              heading: "If you're starting",
              items: [
                "The door is narrowing, but the bar can be reached",
                "Fundamentals, judgment with AI and real projects",
                "A swarm doesn't replace you: you direct it",
              ],
            },
            {
              heading: "If you're a senior",
              items: [
                "Being good with agents isn't enough anymore",
                "Hire juniors, even when it's hard to justify",
                "Teach them to review the agents' work",
              ],
            },
          ],
        },
        closing: {
          title: "Built for agents. Meant for people.",
          subtitle:
            "What happens to the next generation of engineers depends on someone still keeping people in mind.",
          links: [
            {
              label: "The full post",
              href: "https://listerineh.dev/blog/where-do-juniors-fit",
            },
            { label: "Rattle", href: "https://github.com/anthropics/rattle" },
            {
              label: "Canaries in the Coal Mine",
              href: "https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/",
            },
            { label: "More talks", href: "https://listerineh.dev/slides" },
          ],
          notes:
            "Seed questions: what would a university done right look like? How do you convince your company to hire juniors? What junior role do you see on your team today?",
        },
      },
    },
  },
};
