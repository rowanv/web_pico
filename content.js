// ============================================================================
// picopower — Single-Source Bilingual Copy Template (English & Spanish)
// Edit any string below to update both languages simultaneously.
// Guidelines:
//   1. Keep 'picopower' strictly lowercase everywhere.
//   2. In Spanish, never use 'pico/picos' for negative price surges (use
//      'subidas del precio de la luz', 'franjas más caras', or 'horas con mayor coste').
// ============================================================================

const SITE_COPY = {
  en: {
    page_title: "picopower — Optimizing electricity-intensive logistics for cheaper energy bills",
    meta_description:
      "picopower automatically schedules pumping, heating, lighting, and refrigeration around 15-minute European electricity market prices without disrupting operations.",
    brand: "picopower",
    nav: {
      why: "Why It Matters",
      optimize: "What We Optimize",
      now: "The Time Is Now",
      how: "How It Works",
      numbers: "Example",
      cta: "Get in Touch"
    },
    hero: {
      eyebrow: "Automated Energy Scheduling · Greenhouses & Cold Storage",
      title: "Optimizing electricity-intensive logistics for cheaper energy bills.",
      subtitle_html:
        'European wholesale electricity prices swing <strong class="hero-stat-emphasis">3x to 7x</strong> within a single day. picopower automatically aligns pumping, heating, lighting, and cooling with real-time 15-minute prices—keeping crop targets and cold-chain temperatures untouched.',
      pills: [
        "15-min European spot sync",
        "Zero disruption to crops or cold chain",
        "Universal retrofit"
      ],
      primary_cta: "Request a Site & Tariff Check",
      secondary_cta: "Why Price Swings Hurt",
      curve_header_left: "24H SPOT PRICE CURVE · 15-MIN INTERVALS",
      curve_header_right: "€/MWh",
      curve_low: "Midday solar trough — run pumps & pre-cool",
      curve_peak: "Evening price surge — coast safely on stored inertia"
    },
    why: {
      label: "01 / Market Reality",
      title: "Why electric price spikes are hurting your business",
      thesis: "Static timers were built for a predictable grid that no longer exists.",
      contrast: [
        {
          badge: "Before",
          title: "Predictable Night-Time Discounts",
          text: "Running heavy equipment on a fixed overnight clock once guaranteed low electricity bills."
        },
        {
          badge: "Today",
          title: "Rapid 15-Minute Weather & Demand Swings",
          text: "Renewable surges and gas-fired evening ramps flip the cheapest hours daily—while overlapping equipment startups trigger steep monthly capacity penalties."
        }
      ],
      metrics: [
        {
          value: "3x – 7x",
          label: "Intraday Price Spread",
          text: "Typical swing between midday solar lows and evening surges across European wholesale power markets."
        },
        {
          value: "15-min",
          label: "Settlement Speed",
          text: "The speed with which European market prices change—meaning manually set timers miss rapid weather-driven price drops, and activity can become cost-prohibitive in seconds."
        },
        {
          value: "15–30%",
          label: "Typical Cost Reduction",
          text: "Typical electricity cost reduction picopower provides across buffered pumping, thermal heating, and cold storage loads."
        }
      ]
    },
    optimize: {
      label: "02 / What We Optimize",
      title: "Built for operations with thermal or water storage headroom.",
      lead:
        "Facilities that store water, heat, or cold already have built-in scheduling flexibility. picopower coordinates heavy loads behind the meter while respecting strict operational boundaries.",
      verticals: [
        {
          tag: "Controlled-Environment Agriculture",
          title: "Commercial Greenhouses",
          summary: "Shift high-draw utilities into cheap power windows without touching agronomic setpoints.",
          bullets: [
            {
              lead: "Water & Desalination:",
              body: "Schedules deep-well pumping and reverse osmosis into holding reservoirs during low-price windows."
            },
            {
              lead: "Thermal Buffers:",
              body: "Charges hydronic heat storage ahead of cold nights while preserving climate stability."
            },
            {
              lead: "Supplemental Lighting:",
              body: "Aligns grow-light blocks with favorable market intervals while meeting full daily light targets."
            }
          ]
        },
        {
          tag: "Temperature-Controlled Logistics",
          title: "Cold Storage & Commercial Cooling",
          summary: "Use existing thermal mass to ride through expensive tariff hours effortlessly.",
          bullets: [
            {
              lead: "Automated Pre-Cooling:",
              body: "Lowers cold-room and packing-house temperatures safely during low-cost solar or wind windows."
            },
            {
              lead: "Peak-Window Coasting:",
              body: "Rides through high-cost evening hours within strict pulp and air temperature ceilings."
            },
            {
              lead: "Compressor Protection:",
              body: "Enforces anti-short-cycle timers and staggered starts so high-energy processes don't kick in simultaneously—avoiding steep capacity penalties."
            }
          ]
        }
      ]
    },
    now: {
      label: "03 / The Time Is Now",
      title: "Has your business adapted to a grid that flips in 96 hours?",
      intro:
        "Geopolitical shocks, rapid renewable growth, and new European market rules mean tomorrow’s electricity curve can look nothing like last week’s. Look at a single week in October 2026:",
      timeline: [
        {
          badge: "Oct 24–25, 2026 · High Wind & Solar",
          price: "-€1.46 / MWh",
          sub: "Midday wholesale prices in Spain dropped below zero, with European daily averages around €13–€30/MWh.",
          tone: "low"
        },
        {
          badge: "96 Hours Later · Oct 29–30, 2026",
          price: "€231–€245 / MWh",
          sub: "Calm weather and gas-set evening margins triggered nearly a 10× jump in four days.",
          tone: "high"
        }
      ],
      question_html:
        'Does your business redo its entire operations within 96 hours to capture negative prices and dodge €240+/MWh surges—or do you want <strong>picopower</strong> constantly working in the background to run your processes when power is cheapest?',
      forces_heading: "Why these swings are the permanent new normal",
      forces: [
        {
          title: "Green Markets Are Bimodal (5x to 7x Daily Jumps)",
          text: "Rapid solar and wind growth created record zero- and negative-price hours during the day (nearly 1,000 hours in Spain in 2026, or ~12% of the year), before the grid switches back to natural gas in the evening—driving 5x to 7x price jumps within the same day.",
          source: "Source: Eurelectric Power Barometer (2026) · ENGIE EnergyScan (2026) · OMIE"
        },
        {
          title: "15-Minute Market Speed (As of October 2025)",
          text: "As of October 2025, Europe shifted day-ahead electricity trading from hourly blocks to 15-minute intervals—now accounting for almost 90% of all EU day-ahead power traded. Manual timers and static rules simply cannot keep pace.",
          source: "Source: ACER Market Monitoring Report (2026) · ENTSO-E"
        },
        {
          title: "Geopolitical & Global LNG Shocks",
          text: "Replacing pipeline gas with global LNG imports left European electricity prices directly exposed to global shipping and geopolitical events—from the war in Ukraine to global supply disruptions—meaning tomorrow’s power curve can shift overnight.",
          source: "Source: IEA Electricity Mid-Year Update (2026) · Ember European Electricity Review (2026)"
        },
        {
          title: "Sudden Multi-Day Weather Flips",
          text: "Extended wind and solar lulls happen regularly across Europe—not as rare freak events. When renewable output drops for a few days, the grid falls back on expensive natural gas plants, flipping the cheapest hours between midday and night without warning.",
          source: "Source: Uniper European Generation Study (2026) · OMIE Market Data (2026)"
        }
      ],
      closing: "We understand the energy markets so you don’t have to—letting you focus on what matters: your business."
    },
    how: {
      label: "04 / How It Works",
      title: "Automated scheduling with local operational safeguards.",
      steps: [
        {
          num: "01",
          tag: "Protection First",
          title: "Audit & Peak-Demand Guard",
          text: "We map your electrical loads, tariff rules, and contracted power limits—preventing overlapping equipment startups from triggering monthly capacity penalties."
        },
        {
          num: "02",
          tag: "Automated Dispatch",
          title: "Daily 15-Minute Price Scheduling",
          text: "Each day, picopower aligns pump, heating, lighting, and compressor runtimes with the lowest-cost 15-minute electricity windows and local weather forecasts."
        },
        {
          num: "03",
          tag: "Fail-Safe Control",
          title: "Local Guardrails & Manual Override",
          text: "Existing facility controllers stay in command. Hard temperature, tank-level, and equipment limits—plus a physical cabinet bypass—keep operations uninterrupted."
        }
      ]
    },
    numbers: {
      label: "05 / Real-World Numbers",
      title: "What automated scheduling looks like on a real electricity bill.",
      lead: "Illustrative benchmarks for mid-sized European facilities operating on dynamic wholesale or time-of-use tariffs.",
      cases: [
        {
          tag: "Example A · Commercial Greenhouse (3 ha)",
          title: "Desalination & Thermal Buffer",
          savings_value: "~€36,000 / yr",
          savings_badge: "~20% estimated savings",
          rows: [
            { label: "Flexible Load", value: "~250 kW (well/RO pumps + heat buffer)" },
            { label: "Annual Electricity Spend", value: "~€180,000 / yr" },
            { label: "Operational Strategy", value: "Shifts pumping & thermal charging into midday solar lows without touching crop climate targets." }
          ]
        },
        {
          tag: "Example B · Regional Cold Storage (20,000 m³)",
          title: "Industrial Refrigeration & Packing",
          savings_value: "~€52,800 / yr",
          savings_badge: "~22% estimated savings",
          rows: [
            { label: "Flexible Load", value: "~350 kW (24/7 refrigeration compressors)" },
            { label: "Annual Electricity Spend", value: "~€240,000 / yr" },
            { label: "Operational Strategy", value: "Pre-cools during cheap windows, coasts through expensive hours, and staggers starts to avoid capacity penalties." }
          ]
        }
      ]
    },
    credibility: {
      label: "06 / Team, Ecosystem & Contact",
      title: "Cutting-edge optimization, built by seasoned engineers.",
      text: "picopower is built using cutting-edge optimization technology by an MIT-educated founder alongside a team that has solved large-scale optimization problems at Pinterest, Twitter, the Inter-American Development Bank, and Amazon.",
      subtext: "Based in Barcelona and built for 15-minute electricity markets Europe-wide, we partner with commercial operators, cooperatives, and clean-tech backers—starting with low-friction, zero-CapEx pilot deployments.",
      pedigree: ["MIT", "Pinterest", "Twitter", "Inter-American Development Bank", "Amazon"],
      tags: [
        "15-Min European Markets",
        "Zero-CapEx Pilots",
        "Universal Retrofit",
        "Barcelona, Spain"
      ]
    },
    contact: {
      title: "Start a Conversation",
      subtitle:
        "Reach out for a 15-minute site & tariff check, pilot deployment, or R&D collaboration.",
      direct_label: "Direct email:",
      obfuscated_email: "hello [at] picopower [dot] co",
      email_btn: "Email Us",
      copy_btn: "Copy",
      copied_btn: "Copied",
      name_placeholder: "Your Name",
      email_placeholder: "Work Email",
      org_placeholder: "Company / Facility / Organization",
      msg_placeholder:
        "Tell us briefly about your facility (greenhouse, cold storage, main electrical loads, or partnership interest)",
      submit_btn: "Send Message"
    },
    footer: "© 2026 picopower · Barcelona, Spain"
  },

  es: {
    page_title: "picopower — Optimizamos tus procesos intensivos en electricidad para reducir la factura de la luz",
    meta_description:
      "picopower programa automáticamente el bombeo, la climatización, la iluminación y la refrigeración según los precios eléctricos europeos cada 15 minutos, sin alterar tus operaciones.",
    brand: "picopower",
    nav: {
      why: "Por qué importa",
      optimize: "Qué optimizamos",
      now: "El momento es ahora",
      how: "Cómo funciona",
      numbers: "Cifras reales",
      cta: "Contacto"
    },
    hero: {
      eyebrow: "Gestión energética automatizada · Invernaderos y frío industrial",
      title: "Optimizamos tus procesos intensivos en electricidad para reducir la factura de la luz.",
      subtitle_html:
        'El precio mayorista de la electricidad en Europa oscila entre <strong class="hero-stat-emphasis">3x y 7x</strong> dentro de un mismo día. picopower coordina automáticamente el bombeo, la calefacción, la iluminación y la refrigeración con los precios cada 15 minutos, sin alterar los cultivos ni la cadena de frío.',
      pills: [
        "Sincronización cada 15 min",
        "Sin impacto en cultivos ni frío",
        "Integración universal"
      ],
      primary_cta: "Solicitar revisión de tarifa e instalación",
      secondary_cta: "Por qué afectan las subidas",
      curve_header_left: "CURVA DIARIA DEL MERCADO · INTERVALOS DE 15 MIN",
      curve_header_right: "€/MWh",
      curve_low: "Horas solares baratas — bombear y pre-enfriar",
      curve_peak: "Subida vespertina del precio — mantener inercia sin consumir"
    },
    why: {
      label: "01 / Realidad del mercado",
      title: "Por qué las subidas del precio de la luz perjudican tu negocio",
      thesis: "Los temporizadores fijos se diseñaron para un sistema eléctrico estable que ya no existe.",
      contrast: [
        {
          badge: "Antes",
          title: "Tarifas nocturnas predecibles",
          text: "Programar los equipos pesados con un reloj fijo por la noche bastaba para asegurar una factura baja."
        },
        {
          badge: "Hoy",
          title: "Oscilaciones cada 15 minutos por clima y demanda",
          text: "La generación renovable y el encarecimiento vespertino cambian cada día las franjas más baratas, mientras los arranques simultáneos de equipos disparan penalizaciones por exceso de potencia."
        }
      ],
      metrics: [
        {
          value: "3x – 7x",
          label: "Diferencia horaria",
          text: "Variación habitual en un mismo día entre las horas solares más baratas y las franjas más caras en los mercados eléctricos europeos."
        },
        {
          value: "15-min",
          label: "Velocidad del mercado",
          text: "El ritmo al que cambian las liquidaciones eléctricas en Europa: los temporizadores manuales pierden bajadas bruscas por clima y operar puede volverse prohibitivo en segundos."
        },
        {
          value: "15–30%",
          label: "Ahorro habitual",
          text: "Reducción típica en el coste eléctrico que logra picopower en instalaciones con margen de bombeo, acumulación térmica y almacenamiento en frío."
        }
      ]
    },
    optimize: {
      label: "02 / Qué optimizamos",
      title: "Diseñado para instalaciones con margen de acumulación térmica o hídrica.",
      lead:
        "Las operaciones que almacenan agua, calor o frío ya disponen de flexibilidad energética. picopower coordina los consumos principales detrás del contador respetando siempre los límites operativos.",
      verticals: [
        {
          tag: "Agricultura en ambiente controlado",
          title: "Invernaderos comerciales",
          summary: "Desplaza los consumos intensivos a las horas más económicas sin tocar las consignas agronómicas.",
          bullets: [
            {
              lead: "Bombeo y desalación:",
              body: "Programa pozos y equipos de ósmosis inversa hacia balsas de acumulación en las franjas más baratas."
            },
            {
              lead: "Depósitos térmicos:",
              body: "Acumula calor antes de las noches frías manteniendo estable el clima del invernadero."
            },
            {
              lead: "Iluminación suplementaria:",
              body: "Ajusta los bloques de luz artificial a las horas de menor coste cumpliendo la integral diaria."
            }
          ]
        },
        {
          tag: "Logística a temperatura controlada",
          title: "Cámaras frigoríficas y frío industrial",
          summary: "Aprovecha la inercia térmica existente para atravesar las horas con mayor coste sin sobresaltos.",
          bullets: [
            {
              lead: "Pre-enfriamiento inteligente:",
              body: "Baja la temperatura de cámaras y centrales hortofrutícolas de forma segura en las franjas más baratas."
            },
            {
              lead: "Travesía de franjas más caras:",
              body: "Mantiene la conservación durante las horas con mayor coste sin superar los límites térmicos del producto."
            },
            {
              lead: "Protección de compresores:",
              body: "Aplica tiempos mínimos de ciclo y arranques escalonados para evitar que varios procesos de alto consumo entren a la vez, evitando fuertes penalizaciones por exceso de potencia."
            }
          ]
        }
      ]
    },
    now: {
      label: "03 / El momento es ahora",
      title: "¿Se ha adaptado tu negocio a una red eléctrica que cambia por completo en 96 horas?",
      intro:
        "Las tensiones geopolíticas, el rápido despliegue renovable y las nuevas reglas europeas hacen que la curva de precios de mañana no se parezca en nada a la de la semana pasada. Mira lo ocurrido en una sola semana de octubre de 2026:",
      timeline: [
        {
          badge: "24–25 oct 2026 · Fuerte viento y sol",
          price: "-1,46 € / MWh",
          sub: "Los precios mayoristas al mediodía en España cayeron por debajo de cero, con medias diarias europeas en torno a 13–30 €/MWh.",
          tone: "low"
        },
        {
          badge: "96 horas después · 29–30 oct 2026",
          price: "231–245 € / MWh",
          sub: "Varios días sin viento junto con generación a gas dispararon el precio casi 10 veces en solo cuatro días.",
          tone: "high"
        }
      ],
      question_html:
        '¿Reorganiza tu empresa toda su operativa en 96 horas para aprovechar precios negativos y esquivar subidas de más de 240 €/MWh, o prefieres que <strong>picopower</strong> trabaje continuamente en segundo plano para ejecutar tus procesos cuando la luz es más barata?',
      forces_heading: "Por qué estas oscilaciones son la nueva normalidad",
      forces: [
        {
          title: "Los mercados verdes son bimodales (saltos diarios de 5x a 7x)",
          text: "El crecimiento solar y eólico ha multiplicado las horas con precio cero o negativo durante el día (casi 1.000 horas en España en 2026, ~12% del año), antes de que el sistema vuelva a depender del gas natural por la tarde, provocando subidas de 5x a 7x en el mismo día.",
          source: "Fuente: Eurelectric Power Barometer (2026) · ENGIE EnergyScan (2026) · OMIE"
        },
        {
          title: "Velocidad de mercado de 15 minutos (desde octubre de 2025)",
          text: "Desde octubre de 2025, Europa trasladó la negociación diaria de bloques horarios a intervalos de 15 minutos, que ya concentran casi el 90% de la electricidad negociada en el mercado diario europeo. Los relojes manuales y reglas fijas han quedado obsoletos.",
          source: "Fuente: Informe de Seguimiento de Mercados ACER (2026) · ENTSO-E"
        },
        {
          title: "Tensiones geopolíticas y dependencia global del GNL",
          text: "Sustituir el gas por gasoducto por importaciones globales de GNL expone directamente los precios eléctricos europeos a disrupciones marítimas y conflictos internacionales —desde la guerra de Ucrania hasta crisis de suministro—, alterando la curva eléctrica de un día para otro.",
          source: "Fuente: IEA Electricity Mid-Year Update (2026) · Ember European Electricity Review (2026)"
        },
        {
          title: "Giros meteorológicos bruscos de varios días",
          text: "Los episodios prolongados de poco viento y sol ocurren de forma habitual en Europa, no como anomalías aisladas. Cuando cae la producción renovable, el sistema recurre a centrales de gas más caras e invierte las franjas más baratas entre el mediodía y la noche sin previo aviso.",
          source: "Fuente: Estudio de Generación Europea Uniper (2026) · Datos de mercado OMIE (2026)"
        }
      ],
      closing: "Nosotros entendemos los mercados energéticos para que tú no tengas que hacerlo y puedas centrarte en lo importante: tu negocio."
    },
    how: {
      label: "04 / Cómo funciona",
      title: "Programación automatizada con salvaguardas locales.",
      steps: [
        {
          num: "01",
          tag: "Protección inicial",
          title: "Auditoría y control de potencia",
          text: "Analizamos tus cargas eléctricas, tarifa y límites contratados, evitando que el arranque simultáneo de equipos genere penalizaciones mensuales por exceso de potencia."
        },
        {
          num: "02",
          tag: "Operación diaria",
          title: "Planificación cada 15 minutos",
          text: "Cada día, picopower alinea el funcionamiento de bombas, climatización, iluminación y compresores con las franjas más baratas y la previsión meteorológica."
        },
        {
          num: "03",
          tag: "Seguridad local",
          title: "Límites físicos y selector manual",
          text: "Tus controladores actuales mantienen el mando. Límites estrictos de temperatura, nivel y equipos —junto con un bypass manual— garantizan continuidad total."
        }
      ]
    },
    numbers: {
      label: "05 / Cifras reales",
      title: "Qué supone la programación automatizada en una factura real.",
      lead: "Ejemplos orientativos de instalaciones europeas de tamaño medio operando con tarifas dinámicas o indexadas al mercado mayorista.",
      cases: [
        {
          tag: "Ejemplo A · Invernadero comercial (3 ha)",
          title: "Desalación y depósito térmico",
          savings_value: "~36.000 € / año",
          savings_badge: "~20% de ahorro estimado",
          rows: [
            { label: "Carga flexible", value: "~250 kW (pozos/ósmosis + acumulación térmica)" },
            { label: "Gasto eléctrico anual", value: "~180.000 € / año" },
            { label: "Estrategia operativa", value: "Desplaza el bombeo y la carga térmica a las horas solares más baratas sin alterar las consignas del cultivo." }
          ]
        },
        {
          tag: "Ejemplo B · Central frigorífica regional (20.000 m³)",
          title: "Refrigeración industrial y confección",
          savings_value: "~52.800 € / año",
          savings_badge: "~22% de ahorro estimado",
          rows: [
            { label: "Carga flexible", value: "~350 kW (compresores frigoríficos 24/7)" },
            { label: "Gasto eléctrico anual", value: "~240.000 € / año" },
            { label: "Estrategia operativa", value: "Pre-enfría en las franjas más baratas, mantiene la inercia en las horas con mayor coste y escalona arranques para evitar excesos de potencia." }
          ]
        }
      ]
    },
    credibility: {
      label: "06 / Equipo, ecosistema y contacto",
      title: "Tecnología de optimización de vanguardia, construida por ingenieros expertos.",
      text: "picopower emplea tecnología de optimización puntera desarrollada por un fundador formado en el MIT junto a profesionales que han resuelto problemas de optimización a gran escala en Pinterest, Twitter, el Banco Interamericano de Desarrollo y Amazon.",
      subtext: "Con sede en Barcelona y diseñado para los mercados eléctricos de 15 minutos en toda Europa, colaboramos con operadores, cooperativas e inversores clean-tech empezando con pilotos sin CapEx inicial.",
      pedigree: ["MIT", "Pinterest", "Twitter", "Banco Interamericano de Desarrollo", "Amazon"],
      tags: [
        "Mercados europeos 15-min",
        "Pilotos sin CapEx",
        "Integración universal",
        "Barcelona, España"
      ]
    },
    contact: {
      title: "Hablemos",
      subtitle:
        "Escríbenos para agendar una revisión de tarifa e instalación de 15 minutos, un piloto o una colaboración de I+D.",
      direct_label: "Correo directo:",
      obfuscated_email: "hello [at] picopower [dot] co",
      email_btn: "Escribir correo",
      copy_btn: "Copiar",
      copied_btn: "Copiado",
      name_placeholder: "Tu nombre",
      email_placeholder: "Correo profesional",
      org_placeholder: "Empresa / Instalación / Organización",
      msg_placeholder:
        "Cuéntanos brevemente sobre tu instalación (invernadero, frío industrial, cargas principales o interés de colaboración)",
      submit_btn: "Enviar mensaje"
    },
    footer: "© 2026 picopower · Barcelona, España"
  }
};
