// ============================================================================
// picopower — Single-Source Bilingual Copy Template (English & Spanish)
// Edit any string below to update the website in both languages simultaneously.
// Note: Keep 'picopower' strictly lowercase everywhere.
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
      how: "How It Works",
      cta: "Get in Touch"
    },
    hero: {
      eyebrow: "Automated Energy Scheduling for Greenhouses & Cold Storage",
      title: "Optimizing electricity-intensive logistics for cheaper energy bills.",
      subtitle:
        "European electricity prices swing dramatically throughout the day—often jumping 3x to 7x between midday solar lows and evening peaks. picopower automatically schedules pumping, heating, lighting, and refrigeration around real-time market prices without disrupting crop targets or cold-chain temperatures.",
      primary_cta: "Request a Site & Tariff Check",
      secondary_cta: "Why Electric Price Spikes Hurt",
      curve_caption: "24-hour wholesale spot price profile vs. automated load scheduling",
      curve_low: "Midday solar trough (run pumps & pre-cool)",
      curve_peak: "Evening price spike (coast safely)"
    },
    why: {
      label: "01 / Market Reality",
      title: "Why electric price spikes are hurting your business",
      lead:
        "Running heavy equipment on a fixed daily clock used to guarantee predictable bills. Today, renewable generation and gas-fired peaks create sharp intraday price swings—and a single uncoordinated surge across overlapping equipment can trigger steep monthly capacity penalties.",
      metrics: [
        {
          value: "3x – 7x",
          text: "Typical intraday wholesale price swing between midday lows and evening peaks across European power markets."
        },
        {
          value: "15-min",
          text: "The speed with which European market settlements change—meaning manually set timers miss rapid weather-driven price drops, and activity can become cost-prohibitive in seconds."
        },
        {
          value: "15–30%",
          text: "Typical electricity cost reduction picopower provides across buffered pumping, thermal heating, and cold storage loads."
        }
      ]
    },
    optimize: {
      label: "02 / Applications",
      title: "Built for operations with thermal or water storage headroom.",
      lead:
        "Facilities that store water, heat, or cold already have built-in scheduling flexibility. picopower coordinates heavy electrical loads behind the meter so they run when electricity is cheapest—while respecting strict operational boundaries.",
      verticals: [
        {
          tag: "Controlled-Environment Agriculture",
          title: "Commercial Greenhouses",
          text: "Coordinates water pumping, desalination, hydronic heat buffers, and supplemental lighting around intraday electricity prices while keeping irrigation reserves, temperatures, and crop light targets untouched."
        },
        {
          tag: "Temperature-Controlled Logistics",
          title: "Cold Storage & Commercial Cooling",
          text: "Pre-cools cold rooms, packing houses, and refrigeration plants during low-price windows and coasts safely through expensive peak hours—maintaining strict temperature thresholds and compressor protection limits."
        }
      ]
    },
    how: {
      label: "03 / Process",
      title: "Automated scheduling with local operational safeguards.",
      steps: [
        {
          num: "01",
          title: "Audit & Peak Protection",
          text: "We map your facility’s main electrical loads, tariff structure, and peak-demand limits—preventing overlapping equipment startups from triggering costly capacity penalties."
        },
        {
          num: "02",
          title: "Daily Price-Aware Scheduling",
          text: "Each day, picopower aligns pump, heating, lighting, and compressor runtimes with the lowest-cost 15-minute electricity windows and local weather conditions."
        },
        {
          num: "03",
          title: "Local Override & Safety Limits",
          text: "Existing facility controllers remain in command. Hard temperature, tank-level, and equipment guardrails—plus an instant manual override—ensure operations stay uninterrupted."
        }
      ]
    },
    credibility: {
      label: "04 / Ecosystem & Pilots",
      title: "Partnering with pilots, operators, and clean-tech backers.",
      text: "Based in Barcelona and built for 15-minute electricity markets Europe-wide, picopower helps energy-intensive facilities lower operating costs and reduce peak grid strain—starting with low-friction, zero-CapEx pilot deployments.",
      tags: ["15-Min European Markets", "Zero-CapEx Pilots", "Universal Retrofit", "Barcelona, Spain"]
    },
    contact: {
      title: "Start a Conversation",
      subtitle:
        "Reach out to discuss a 15-minute site & tariff check, pilot deployment, or R&D partnership.",
      name_placeholder: "Your Name",
      email_placeholder: "Work Email",
      org_placeholder: "Company / Facility / Organization",
      msg_placeholder:
        "Tell us briefly about your facility (greenhouse, cold storage, main electrical loads, or partnership interest)",
      submit_btn: "Send Message"
    },
    footer: "© 2026 picopower. All rights reserved. · Barcelona, Spain"
  },

  es: {
    page_title: "picopower — Optimizamos la logística intensiva en electricidad para reducir tu factura",
    meta_description:
      "picopower programa automáticamente el bombeo, la climatización, la iluminación y la refrigeración según los precios eléctricos europeos cada 15 minutos, sin alterar tus operaciones.",
    brand: "picopower",
    nav: {
      why: "Por qué importa",
      optimize: "Qué optimizamos",
      how: "Cómo funciona",
      cta: "Contacto"
    },
    hero: {
      eyebrow: "Programación energética automatizada para invernaderos y frío industrial",
      title: "Optimizamos la logística intensiva en electricidad para facturas más baratas.",
      subtitle:
        "Los precios de la electricidad en Europa fluctúan drásticamente a lo largo del día, multiplicándose entre 3x y 7x entre las horas solares del mediodía y los picos de la tarde. picopower programa automáticamente el bombeo, la calefacción, la iluminación y la refrigeración en función del mercado en tiempo real, sin afectar los cultivos ni la cadena de frío.",
      primary_cta: "Solicitar revisión de tarifa e instalación",
      secondary_cta: "Por qué perjudican los picos",
      curve_caption: "Curva diaria del precio mayorista frente a la programación automatizada",
      curve_low: "Valle solar al mediodía (bombear y pre-enfriar)",
      curve_peak: "Pico de precio vespertino (mantener inercia)"
    },
    why: {
      label: "01 / Realidad del mercado",
      title: "Por qué los picos del precio eléctrico perjudican tu negocio",
      lead:
        "Operar maquinaria pesada con relojes fijos solía garantizar facturas predecibles. Hoy, la generación renovable y los picos térmicos provocan fuertes oscilaciones intradiarias, y un solo arranque simultáneo sin coordinar puede generar costosas penalizaciones mensuales por exceso de potencia.",
      metrics: [
        {
          value: "3x – 7x",
          text: "Variación intradiaria habitual del precio mayorista entre los valles del mediodía y los picos de la tarde en los mercados eléctricos europeos."
        },
        {
          value: "15-min",
          text: "La velocidad a la que cambian las liquidaciones del mercado europeo: los temporizadores manuales pierden bajadas bruscas por clima y operar puede volverse prohibitivo en segundos."
        },
        {
          value: "15–30%",
          text: "Reducción típica del coste eléctrico que aporta picopower en cargas con inercia de bombeo, acumulación térmica y almacenamiento en frío."
        }
      ]
    },
    optimize: {
      label: "02 / Aplicaciones",
      title: "Diseñado para operaciones con margen de acumulación térmica o hídrica.",
      lead:
        "Las instalaciones que almacenan agua, calor o frío ya cuentan con flexibilidad operativa. picopower coordina las cargas eléctricas de alto consumo detrás del contador para que funcionen cuando la electricidad es más barata, respetando siempre los límites operativos.",
      verticals: [
        {
          tag: "Agricultura en ambiente controlado",
          title: "Invernaderos comerciales",
          text: "Coordina el bombeo de agua, la desalación, los depósitos térmicos y la iluminación suplementaria según el precio intradiario, manteniendo intactas las reservas de riego, temperaturas y objetivos de luz del cultivo."
        },
        {
          tag: "Logística a temperatura controlada",
          title: "Cámaras frigoríficas y frío industrial",
          text: "Pre-enfría cámaras de conservación, centrales hortofrutícolas y plantas frigoríficas en las franjas más económicas y atraviesa las horas punta sin sobresaltos, respetando estrictos rangos térmicos y ciclos de compresor."
        }
      ]
    },
    how: {
      label: "03 / Proceso",
      title: "Programación automatizada con salvaguardas locales.",
      steps: [
        {
          num: "01",
          title: "Auditoría y protección de picos",
          text: "Analizamos las principales cargas eléctricas, la estructura tarifaria y los límites de potencia contratada para evitar que arranques simultáneos disparen penalizaciones."
        },
        {
          num: "02",
          title: "Programación diaria según precio",
          text: "Cada día, picopower alinea el funcionamiento de bombas, climatización, iluminación y compresores con las franjas de 15 minutos más baratas y la previsión meteorológica."
        },
        {
          num: "03",
          title: "Control local y límites de seguridad",
          text: "Los controladores existentes mantienen el mando. Límites físicos de temperatura, nivel de depósito y protección de equipos —junto con un selector manual instantáneo— garantizan la continuidad operativa."
        }
      ]
    },
    credibility: {
      label: "04 / Ecosistema y pilotos",
      title: "Colaborando con pilotos, operadores e inversores clean-tech.",
      text: "Con sede en Barcelona y diseñado para mercados eléctricos de 15 minutos en toda Europa, picopower ayuda a instalaciones intensivas en energía a reducir costes operativos y aliviar la red, empezando con despliegues piloto sin CapEx inicial.",
      tags: ["Mercados europeos 15-min", "Pilotos sin CapEx", "Integración universal", "Barcelona, España"]
    },
    contact: {
      title: "Hablemos",
      subtitle:
        "Escríbenos para agendar una revisión de tarifa e instalación de 15 minutos, un piloto o una colaboración de I+D.",
      name_placeholder: "Tu nombre",
      email_placeholder: "Correo profesional",
      org_placeholder: "Empresa / Instalación / Organización",
      msg_placeholder:
        "Cuéntanos brevemente sobre tu instalación (invernadero, frío industrial, cargas principales o interés de colaboración)",
      submit_btn: "Enviar mensaje"
    },
    footer: "© 2026 picopower. Todos los derechos reservados. · Barcelona, España"
  }
};
