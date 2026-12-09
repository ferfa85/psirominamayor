import { ContactReasonId } from '../types';

// REVISAR (Romina): todo el copy de este archivo es propuesta y debe validarse antes de publicar.
// Páginas con URL propia para búsquedas de servicio ("terapia de pareja") y locales ("psicóloga en Núñez").
// Agregar una entrada acá crea la ruta, el sitemap, el JSON-LD y el enlace del pie de página.

export interface SeoSection { title: string; paragraphs?: string[]; bullets?: string[] }

export interface SeoPage {
  slug: string;
  path: string;
  type: 'service' | 'local';
  navLabel: string;
  reasonId: ContactReasonId;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: SeoSection[];
  /** Paths de otras páginas del sitio para enlazar al final. */
  related: string[];
  faqs: { question: string; answer: string }[];
}

const PROCESS: SeoSection = {
  title: 'Cómo es el primer encuentro',
  paragraphs: [
    'Empezamos con una entrevista de admisión: una conversación para conocernos, entender qué te trae y acordar juntos la frecuencia y la modalidad que mejor se ajusten a tu situación. Coordinamos por WhatsApp o por el formulario de contacto.',
  ],
};

export const SEO_PAGES: SeoPage[] = [
  {
    slug: 'terapia-individual', path: '/terapia-individual', type: 'service', navLabel: 'Terapia individual', reasonId: 'individual',
    eyebrow: 'Psicoterapia sistémica',
    title: 'Terapia individual en Núñez y Vicente López',
    metaTitle: 'Terapia individual en Núñez y Vicente López | Romina Mayor',
    metaDescription: 'Psicoterapia individual con enfoque sistémico para ansiedad, duelos, crisis vitales y autoestima. Presencial en Núñez y Vicente López, u online. Lic. Romina Mayor, UBA.',
    intro: 'Un espacio confidencial para comprender qué te está pasando, cómo se relaciona con tu historia y tus vínculos, y desarrollar recursos propios para transitarlo.',
    sections: [
      {
        title: 'Qué es la terapia individual sistémica',
        paragraphs: [
          'La mirada sistémica entiende que lo que sentimos y pensamos no ocurre en el vacío: se entrama con nuestra familia, nuestra pareja, el trabajo y las etapas de la vida. En la terapia exploramos esas conexiones para entender los patrones que se repiten y abrir alternativas nuevas.',
          'No se trata de etiquetarte, sino de acompañarte a pensar tu situación con otra perspectiva y a incorporar herramientas concretas para el día a día.',
        ],
      },
      {
        title: 'Motivos frecuentes de consulta',
        bullets: [
          'Ansiedad, estrés sostenido o preocupaciones constantes.',
          'Sensación de estancamiento personal, laboral o vocacional.',
          'Dificultad para poner límites en las relaciones.',
          'Duelos, rupturas y transiciones importantes de la vida.',
          'Irritabilidad, angustia o baja autoestima.',
          'Toma de decisiones difíciles.',
        ],
      },
      {
        title: 'Cómo trabajamos',
        bullets: [
          'Sesiones de 45 a 50 minutos.',
          'Frecuencia semanal al inicio y, más adelante, quincenal si el proceso lo permite.',
          'Presencial en Núñez (CABA) y Vicente López, según disponibilidad confirmada, u online.',
        ],
      },
      PROCESS,
    ],
    related: ['/terapia-de-pareja', '/terapia-online', '/psicologa-en-nunez', '/psicologa-en-vicente-lopez'],
    faqs: [
      {
        question: '¿Cuándo conviene empezar una terapia individual?',
        answer: 'No hace falta esperar a una crisis. Podés consultar cuando algo te genera malestar sostenido, cuando sentís que una situación te desborda o simplemente cuando querés pensarte con acompañamiento. En la primera entrevista vemos juntos si el espacio es lo que necesitás.',
      },
      {
        question: '¿Cuánto dura una terapia individual?',
        answer: 'Depende de cada persona y de lo que se quiera trabajar; no hay un plazo fijo. La frecuencia y la duración del proceso se revisan a lo largo del camino, de común acuerdo.',
      },
      {
        question: '¿Se puede hacer terapia individual online?',
        answer: 'Sí, existe la modalidad online, sujeta a las jurisdicciones donde puedo ejercer legalmente. Necesitás conexión estable, cámara, micrófono y un lugar privado.',
      },
    ],
  },
  {
    slug: 'terapia-de-pareja', path: '/terapia-de-pareja', type: 'service', navLabel: 'Terapia de pareja', reasonId: 'pareja',
    eyebrow: 'Psicoterapia sistémica',
    title: 'Terapia de pareja en Núñez y Vicente López',
    metaTitle: 'Terapia de pareja en Núñez y Vicente López | Romina Mayor',
    metaDescription: 'Terapia de pareja con enfoque sistémico: comunicación, crisis, distancia afectiva y decisiones compartidas. Presencial en Núñez y Vicente López, u online. Lic. Romina Mayor.',
    intro: 'Un espacio neutral y seguro para que ambos puedan ser escuchados, entender cómo se enredan en las mismas discusiones y construir acuerdos que les sirvan.',
    sections: [
      {
        title: 'Qué es la terapia de pareja sistémica',
        paragraphs: [
          'Desde la mirada sistémica, los conflictos de pareja no son responsabilidad de uno solo: son circuitos en los que cada uno responde a lo que hace el otro. En terapia miramos esa "danza" entre ambos para interrumpir las escaladas y abrir otras formas de relacionarse.',
          'El espacio es imparcial: no está para dar la razón a uno ni al otro, sino para que puedan conversar de manera distinta.',
        ],
      },
      {
        title: 'Motivos frecuentes de consulta',
        bullets: [
          'Discusiones que se repiten y terminan en desgaste.',
          'Distancia afectiva o pérdida de complicidad e intimidad.',
          'Crisis por infidelidad o ruptura de la confianza.',
          'Desacuerdos sobre proyectos compartidos, dinero o familias de origen.',
          'Llegada de un hijo y cambios en la dinámica de pareja.',
          'Acompañamiento en procesos de separación de manera respetuosa.',
        ],
      },
      {
        title: 'Cómo trabajamos',
        bullets: [
          'Encuentros de 50 a 60 minutos.',
          'Frecuencia semanal o quincenal, según lo que acordemos.',
          'Presencial en Núñez (CABA) y Vicente López, según disponibilidad confirmada, u online.',
        ],
      },
      PROCESS,
    ],
    related: ['/terapia-familiar', '/maternidad-y-crianza/pareja-y-parentalidad', '/terapia-online', '/psicologa-en-nunez'],
    faqs: [
      {
        question: '¿Tienen que venir los dos a la primera sesión?',
        answer: 'Lo ideal es que participen ambos, ya que el trabajo es sobre el vínculo. Si por alguna razón no es posible, podemos conversarlo antes de coordinar el primer encuentro.',
      },
      {
        question: '¿La terapia de pareja es solo para parejas en crisis?',
        answer: 'No. También consultan parejas que atraviesan una transición (mudanza, hijos, cambios laborales), que quieren mejorar la comunicación o que están pensando en separarse y buscan hacerlo con cuidado.',
      },
      {
        question: '¿Se puede hacer terapia de pareja online?',
        answer: 'Sí, existe la modalidad online, sujeta a las jurisdicciones donde puedo ejercer legalmente. Conviene conectarse desde un lugar privado y con buena conexión.',
      },
    ],
  },
  {
    slug: 'terapia-familiar', path: '/terapia-familiar', type: 'service', navLabel: 'Terapia familiar', reasonId: 'familia',
    eyebrow: 'Psicoterapia sistémica',
    title: 'Terapia familiar en Núñez y Vicente López',
    metaTitle: 'Terapia familiar en Núñez y Vicente López | Romina Mayor',
    metaDescription: 'Terapia familiar sistémica: crianza, adolescencia, familias ensambladas, duelos y cambios de etapa. Presencial en Núñez y Vicente López, u online. Lic. Romina Mayor, UBA.',
    intro: 'Un espacio para que la familia pueda conversar de otra manera, ordenar roles y encontrar nuevas formas de acompañarse en los momentos de cambio.',
    sections: [
      {
        title: 'Qué es la terapia familiar sistémica',
        paragraphs: [
          'El enfoque sistémico nació del trabajo con familias. Parte de la idea de que lo que le pasa a uno de sus integrantes suele expresar algo del conjunto de vínculos. Por eso, en lugar de centrarse en "quién tiene el problema", trabajamos sobre las pautas de comunicación y los roles que organizan la vida familiar.',
        ],
      },
      {
        title: 'Motivos frecuentes de consulta',
        bullets: [
          'Conflictos en la crianza o dificultades con hijos adolescentes.',
          'Integración en familias ensambladas.',
          'Impacto de una enfermedad, una pérdida o un cambio de etapa familiar.',
          'Roles rígidos o dificultades en la autonomía de los hijos jóvenes.',
          'Falta de límites claros o silencios que generan tensión en el hogar.',
        ],
      },
      {
        title: 'Cómo trabajamos',
        bullets: [
          'Encuentros de 60 minutos.',
          'Frecuencia quincenal o mensual, según se acuerde.',
          'Pueden participar todos los integrantes o algunos, según el caso.',
          'Presencial en Núñez (CABA) y Vicente López, según disponibilidad confirmada, u online.',
        ],
      },
      PROCESS,
    ],
    related: ['/terapia-de-pareja', '/terapia-individual', '/maternidad-y-crianza', '/psicologa-en-vicente-lopez'],
    faqs: [
      {
        question: '¿Tiene que venir toda la familia?',
        answer: 'No necesariamente. Se define en la primera entrevista quiénes participan según el motivo de consulta. A veces se trabaja con toda la familia y otras con una parte, siempre pensando en el conjunto.',
      },
      {
        question: '¿Pueden participar los hijos adolescentes?',
        answer: 'Sí, y su voz es parte importante del trabajo. Se conversa con la familia cómo invitarlos para que se sientan escuchados y no juzgados.',
      },
      {
        question: '¿Atendés a niños?',
        answer: 'El espacio está orientado a adultos y familias. En crianza de 0 a 5 años ofrezco orientación a los adultos responsables, que no es psicoterapia infantil ni evaluación diagnóstica. Si conviene otro abordaje, lo conversamos y se orienta hacia el profesional adecuado.',
      },
    ],
  },
  {
    slug: 'terapia-online', path: '/terapia-online', type: 'service', navLabel: 'Terapia online', reasonId: 'general',
    eyebrow: 'Modalidad virtual',
    title: 'Terapia psicológica online',
    metaTitle: 'Terapia online: psicóloga sistémica por videollamada | Romina Mayor',
    metaDescription: 'Psicoterapia online individual, de pareja y familiar por videollamada, con enfoque sistémico. Sujeta a la jurisdicción donde puedo ejercer. Lic. Romina Mayor, UBA.',
    intro: 'La misma calidad de escucha y el mismo encuadre profesional que en el consultorio, desde un lugar cómodo para vos.',
    sections: [
      {
        title: 'Para quién es útil la modalidad online',
        bullets: [
          'Personas con agenda ajustada o que viven lejos del consultorio.',
          'Parejas o familias cuyos integrantes están en lugares distintos.',
          'Quienes se sienten más cómodos conversando desde su casa.',
          'Quienes combinan encuentros presenciales y virtuales.',
        ],
      },
      {
        title: 'Qué necesitás',
        bullets: [
          'Un teléfono, tablet o computadora con cámara y micrófono.',
          'Una conexión a internet estable.',
          'Un lugar cerrado y privado donde puedas hablar con tranquilidad, sin interrupciones.',
        ],
      },
      {
        title: 'Jurisdicciones y alcance',
        paragraphs: [
          'La modalidad online está sujeta a las jurisdicciones donde puedo ejercer legalmente. Si vivís fuera de Argentina o en otra provincia, consultá disponibilidad antes de coordinar.',
          'Esta modalidad no es adecuada para situaciones de urgencia o emergencia. Ante una crisis, comunicate con los servicios de emergencia de tu zona.',
        ],
      },
      PROCESS,
    ],
    related: ['/terapia-individual', '/terapia-de-pareja', '/terapia-familiar', '/psicologa-en-nunez'],
    faqs: [
      {
        question: '¿La terapia online es igual de efectiva que la presencial?',
        answer: 'Para muchas consultas, la modalidad online permite un trabajo muy similar al presencial. Se evalúa en cada caso y, si en algún momento conviene pasar a encuentros presenciales, lo conversamos.',
      },
      {
        question: '¿Por qué plataforma son las sesiones?',
        answer: 'Se acuerda al coordinar el primer encuentro, buscando una opción simple y segura para vos.',
      },
      {
        question: '¿Puedo alternar entre sesiones presenciales y online?',
        answer: 'Sí, se puede combinar según tu disponibilidad. Lo acordamos juntos al coordinar los encuentros.',
      },
    ],
  },
  {
    slug: 'psicologa-en-nunez', path: '/psicologa-en-nunez', type: 'local', navLabel: 'Psicóloga en Núñez', reasonId: 'general',
    eyebrow: 'Atención presencial en CABA',
    title: 'Psicóloga en Núñez, Ciudad de Buenos Aires',
    metaTitle: 'Psicóloga en Núñez (CABA) | Terapia sistémica | Romina Mayor',
    metaDescription: 'Lic. Romina Mayor, psicóloga UBA (M.N. 62.507) con atención en Núñez, CABA: terapia individual, de pareja y familiar con enfoque sistémico, y acompañamiento en maternidad.',
    intro: 'Atiendo en Núñez, Ciudad de Buenos Aires, con terapia individual, de pareja y familiar, y acompañamiento en embarazo, puerperio y crianza.',
    sections: [
      {
        title: 'Atención presencial en Núñez',
        paragraphs: [
          'Soy Romina Natalia Mayor, psicóloga graduada de la UBA (M.N. 62.507), con enfoque sistémico relacional y más de diez años de experiencia clínica. Atiendo de manera presencial en Núñez, según disponibilidad confirmada.',
          'Es una opción práctica para quienes viven o trabajan en Núñez y barrios cercanos como Belgrano y Saavedra. Al coordinar el primer encuentro te confirmo la dirección y cómo llegar.',
        ],
      },
      {
        title: 'Qué puedo acompañar',
        bullets: [
          'Terapia individual: ansiedad, duelos, crisis vitales, autoestima.',
          'Terapia de pareja: comunicación, crisis, distancia afectiva, decisiones compartidas.',
          'Terapia familiar: crianza, adolescencia, familias ensambladas.',
          'Maternidad, crianza y vínculos: embarazo, puerperio y primeros años.',
        ],
      },
      {
        title: 'Cómo pedir turno',
        paragraphs: [
          'Podés escribirme por WhatsApp o completar el formulario de contacto. Coordinamos día, horario y modalidad, y empezamos con una entrevista de admisión para conocernos.',
        ],
      },
    ],
    related: ['/terapia-individual', '/terapia-de-pareja', '/terapia-familiar', '/maternidad-y-crianza', '/psicologa-en-vicente-lopez'],
    faqs: [
      {
        question: '¿Dónde atendés en Núñez?',
        answer: 'La atención presencial es en Núñez, Ciudad de Buenos Aires. Al coordinar el primer encuentro te confirmo la dirección exacta y cómo llegar.',
      },
      {
        question: '¿Qué días y horarios hay disponibles?',
        answer: 'La disponibilidad cambia con el tiempo. Escribime por WhatsApp o por el formulario y te propongo horarios para la primera entrevista.',
      },
      {
        question: '¿Puedo hacer la terapia online si vivo en Núñez?',
        answer: 'Sí. Podés elegir encuentros presenciales, online o combinarlos, según tu comodidad y disponibilidad.',
      },
    ],
  },
  {
    slug: 'psicologa-en-vicente-lopez', path: '/psicologa-en-vicente-lopez', type: 'local', navLabel: 'Psicóloga en Vicente López', reasonId: 'general',
    eyebrow: 'Atención presencial en zona norte',
    title: 'Psicóloga en Vicente López, zona norte',
    metaTitle: 'Psicóloga en Vicente López | Terapia sistémica | Romina Mayor',
    metaDescription: 'Lic. Romina Mayor, psicóloga UBA (M.N. 62.507) con atención en Vicente López: terapia individual, de pareja y familiar con enfoque sistémico, y acompañamiento en maternidad.',
    intro: 'Atiendo en Vicente López, zona norte del Gran Buenos Aires, con terapia individual, de pareja y familiar, y acompañamiento en embarazo, puerperio y crianza.',
    sections: [
      {
        title: 'Atención presencial en Vicente López',
        paragraphs: [
          'Soy Romina Natalia Mayor, psicóloga graduada de la UBA (M.N. 62.507), con enfoque sistémico relacional y más de diez años de experiencia clínica. Atiendo de manera presencial en Vicente López, según disponibilidad confirmada.',
          'Es una alternativa cercana para quienes viven o trabajan en el partido de Vicente López y zonas aledañas. Al coordinar el primer encuentro te confirmo la dirección y cómo llegar.',
        ],
      },
      {
        title: 'Qué puedo acompañar',
        bullets: [
          'Terapia individual: ansiedad, duelos, crisis vitales, autoestima.',
          'Terapia de pareja: comunicación, crisis, distancia afectiva, decisiones compartidas.',
          'Terapia familiar: crianza, adolescencia, familias ensambladas.',
          'Maternidad, crianza y vínculos: embarazo, puerperio y primeros años.',
        ],
      },
      {
        title: 'Cómo pedir turno',
        paragraphs: [
          'Podés escribirme por WhatsApp o completar el formulario de contacto. Coordinamos día, horario y modalidad, y empezamos con una entrevista de admisión para conocernos.',
        ],
      },
    ],
    related: ['/terapia-individual', '/terapia-de-pareja', '/terapia-familiar', '/maternidad-y-crianza', '/psicologa-en-nunez'],
    faqs: [
      {
        question: '¿Dónde atendés en Vicente López?',
        answer: 'La atención presencial es en Vicente López. Al coordinar el primer encuentro te confirmo la dirección exacta y cómo llegar.',
      },
      {
        question: '¿Qué días y horarios hay disponibles?',
        answer: 'La disponibilidad cambia con el tiempo. Escribime por WhatsApp o por el formulario y te propongo horarios para la primera entrevista.',
      },
      {
        question: '¿Atendés también a familias y parejas en Vicente López?',
        answer: 'Sí. Además de terapia individual, atiendo parejas y familias, y ofrezco acompañamiento en embarazo, puerperio y crianza.',
      },
    ],
  },
];

export const seoPageBySlug = (slug: string) => SEO_PAGES.find((p) => p.slug === slug);
