import { ContactReasonId } from '../types';

export const MATERNITY_BASE = '/maternidad-y-crianza';

// REVISAR (Romina): todo el copy de este archivo es propuesta y debe validarse antes de publicar.
export interface MaternityService {
  slug: string;
  path: string;
  navLabel: string;
  reasonId: ContactReasonId;
  title: string;
  metaTitle: string;
  metaDescription: string;
  cardIntro: string;
  intro: string;
  audience: string[];
  topics: string[];
  situations: string[];
  process: string[];
  modalities: string[];
  notice?: string;
  faqIds: string[];
}

const COMMON_MODALITIES = [
  'Presencial en Núñez (CABA) y Vicente López, según disponibilidad confirmada.',
  'Online, sujeto a las jurisdicciones donde puedo ejercer legalmente.',
];
const COMMON_PROCESS = [
  'Primera entrevista para conocernos y conversar sobre lo que necesitás.',
  'Acordamos juntos la frecuencia y la modalidad de los encuentros.',
  'Los encuentros se adaptan a cada persona, pareja o familia, a su ritmo y sus tiempos.',
];

export const MATERNITY_SERVICES: MaternityService[] = [
  {
    slug: 'embarazo', path: `${MATERNITY_BASE}/embarazo`, navLabel: 'Embarazo', reasonId: 'embarazo',
    title: 'Acompañamiento psicológico durante el embarazo',
    metaTitle: 'Psicóloga para el embarazo en Núñez y Vicente López | Romina Mayor',
    metaDescription: 'Acompañamiento psicológico durante el embarazo, con enfoque sistémico relacional. Presencial en Núñez y Vicente López, y online según jurisdicción. Lic. Romina Mayor, UBA.',
    cardIntro: 'Un espacio de escucha para las emociones, preguntas y cambios del embarazo.',
    intro: 'El embarazo es una etapa de transformaciones físicas, emocionales y vinculares. Cada persona lo atraviesa de manera singular, con expectativas, preguntas y emociones que merecen un espacio de escucha.',
    audience: ['Personas gestantes.', 'Parejas que esperan un hijo.', 'Personas que buscan acompañar el proceso de convertirse en madre o padre.'],
    topics: ['Miedos y preocupaciones.', 'Cambios emocionales.', 'Identidad y maternidad.', 'Historia personal y familiar.', 'Vínculo prenatal.', 'Preparación emocional para el nacimiento.', 'Red de apoyo.'],
    situations: ['Querer pensar cómo vivís los cambios del embarazo.', 'Sentir preocupación o ambivalencia frente a lo que viene.', 'Querer preparar la llegada del bebé junto a tu pareja o tu familia.', 'Necesitar un espacio propio para conversar sobre tu historia y tus expectativas.'],
    process: COMMON_PROCESS, modalities: COMMON_MODALITIES,
    notice: 'No hace falta atravesar una dificultad para consultar. Si estás pasando por una situación que requiere evaluación médica o de salud mental, se conversa y se articula con otros profesionales.',
    faqIds: ['mat-dificultad', 'mat-embarazo', 'mat-padres', 'mat-online', 'mat-entrevista'],
  },
  {
    slug: 'puerperio', path: `${MATERNITY_BASE}/puerperio`, navLabel: 'Puerperio', reasonId: 'puerperio',
    title: 'Acompañamiento emocional en el puerperio y posparto',
    metaTitle: 'Acompañamiento psicológico en el puerperio y posparto | Romina Mayor',
    metaDescription: 'Acompañamiento emocional en el puerperio y el posparto para madres, padres y parejas. Presencial en Núñez y Vicente López, y online según jurisdicción.',
    cardIntro: 'Un espacio para cuidar el bienestar emocional de quienes cuidan.',
    intro: 'Después del nacimiento comienza una etapa intensa de adaptación. Además del cuidado del bebé, también resulta importante prestar atención al bienestar emocional de quienes cuidan.',
    audience: ['Madres durante el puerperio.', 'Padres y parejas que acompañan.', 'Familias con un bebé recién nacido.'],
    topics: ['Cambios emocionales durante el posparto.', 'Adaptación a la maternidad.', 'Sobrecarga y cansancio emocional.', 'Necesidades personales.', 'Redes de apoyo.', 'Relaciones familiares.', 'Dificultades vinculares.'],
    situations: ['Sentirte cansada o desbordada y querer un espacio para hablarlo.', 'Notar que cuesta pedir ayuda o encontrar tiempo para vos.', 'Querer ordenar la nueva organización familiar.', 'Sentir que la experiencia no se parece a lo que esperabas.'],
    process: COMMON_PROCESS, modalities: COMMON_MODALITIES,
    notice: 'Determinadas situaciones requieren evaluación clínica y una eventual articulación con otros profesionales de la salud (obstetra, pediatra, psiquiatra). Este espacio no reemplaza una consulta médica. Ante una urgencia, no uses este sitio ni WhatsApp: comunicate con los servicios de emergencia.',
    faqIds: ['mat-dificultad', 'mat-padres', 'mat-online', 'mat-talleres', 'mat-entrevista'],
  },
  {
    slug: 'pareja-y-parentalidad', path: `${MATERNITY_BASE}/pareja-y-parentalidad`, navLabel: 'Pareja y parentalidad', reasonId: 'parentalidad',
    title: 'La pareja y la construcción de una nueva familia',
    metaTitle: 'Terapia de pareja y parentalidad en Núñez y Vicente López | Romina Mayor',
    metaDescription: 'Espacio para parejas que se convierten en familia: comunicación, nuevos roles y corresponsabilidad. Enfoque sistémico relacional. Lic. Romina Mayor, UBA.',
    cardIntro: 'Comunicación, roles y acuerdos cuando la pareja se convierte en familia.',
    intro: 'La llegada de un hijo transforma la dinámica de la pareja y plantea nuevas necesidades de comunicación, organización y corresponsabilidad.',
    audience: ['Parejas que esperan un hijo.', 'Parejas con hijos pequeños.', 'Familias de distintas configuraciones.'],
    topics: ['Comunicación.', 'Nuevos roles.', 'Organización familiar.', 'Corresponsabilidad.', 'Acuerdos de crianza.', 'Cambios en el vínculo.', 'Redes familiares.'],
    situations: ['Notar que cambió la forma de hablarse o de organizarse.', 'Querer repartir las tareas y los cuidados de manera más equitativa.', 'Tener diferencias en cómo criar.', 'Querer cuidar el vínculo de pareja en esta etapa.'],
    process: COMMON_PROCESS, modalities: COMMON_MODALITIES,
    faqIds: ['mat-dificultad', 'mat-padres', 'mat-online', 'mat-talleres', 'mat-entrevista'],
  },
  {
    slug: 'orientacion-en-crianza', path: `${MATERNITY_BASE}/orientacion-en-crianza`, navLabel: 'Orientación en crianza', reasonId: 'crianza',
    title: 'Orientación psicológica para madres, padres y familias',
    metaTitle: 'Orientación en crianza para madres y padres | Romina Mayor',
    metaDescription: 'Orientación psicológica en crianza para familias con hijos de 0 a 5 años: vínculos, límites y comunicación. Presencial en Núñez y Vicente López, y online según jurisdicción.',
    cardIntro: 'Orientación para adultos que crían a niños de 0 a 5 años.',
    intro: 'Criar implica acompañar el desarrollo de los hijos y, al mismo tiempo, revisar nuestras propias formas de vincularnos, comunicarnos y establecer límites.',
    audience: ['Familias con hijos de 0 a 5 años.', 'Madres, padres y adultos responsables de la crianza.'],
    topics: ['Vínculos familiares.', 'Límites y autonomía.', 'Regulación emocional.', 'Desafíos cotidianos.', 'Cambios evolutivos.', 'Comunicación familiar.', 'Corresponsabilidad.'],
    situations: ['Querer pensar cómo acompañar las emociones de tu hijo o hija.', 'Tener dudas sobre cómo poner límites.', 'Atravesar cambios en la familia (hermanos, escolarización, mudanzas).', 'Querer acordar criterios de crianza con tu pareja o tu familia.'],
    process: COMMON_PROCESS, modalities: COMMON_MODALITIES,
    notice: 'La orientación está dirigida a los adultos responsables de la crianza. No supone automáticamente psicoterapia infantil ni evaluación diagnóstica de niños.',
    faqIds: ['mat-dificultad', 'mat-crianza', 'mat-padres', 'mat-online', 'mat-entrevista'],
  },
];

export const MATERNITY_LANDING = {
  metaTitle: 'Maternidad, Crianza y Vínculos: psicóloga en Núñez y Vicente López | Romina Mayor',
  metaDescription: 'Acompañamiento psicológico en embarazo, puerperio, pareja y parentalidad y orientación en crianza, con enfoque sistémico relacional. Lic. Romina Mayor, UBA. Núñez, Vicente López y online.',
  heroTitle: 'El comienzo de una nueva vida transforma a toda la familia.',
  heroSubtitle: 'Un espacio de acompañamiento psicológico para transitar el embarazo, la maternidad, la paternidad y los primeros años de crianza con escucha, comprensión y herramientas profesionales.',
  heroCta: 'Consultar por acompañamiento',
  intro: [
    'Con la llegada de un hijo aparecen nuevas emociones, expectativas y desafíos. Cambian las rutinas, los vínculos de pareja y la manera de relacionarnos con nosotros mismos y con quienes nos rodean.',
    'Desde la psicología y una mirada sistémica relacional, ofrezco un espacio para acompañar esos cambios, comprender las necesidades emocionales de cada etapa y fortalecer los recursos personales y familiares.',
  ],
  audiences: [
    'Personas gestantes.',
    'Madres durante el puerperio.',
    'Padres y parejas.',
    'Familias con hijos de 0 a 5 años.',
    'Adultos responsables de la crianza.',
  ],
  workshopsIntro: 'Espacios grupales psicoeducativos para informarse, conversar y compartir experiencias con otras familias. Son propuestas sujetas a confirmación y no reemplazan la psicoterapia.',
  about: [
    'Psicóloga graduada de la UBA.',
    'Enfoque sistémico relacional.',
    'Más de diez años de experiencia clínica.',
    'Diplomatura en Psicología del Inicio de la Vida (Universidad de Belgrano).',
    'Experiencia en atención individual, de parejas y familias.',
  ],
  modalities: [
    { title: 'Presencial', text: 'Núñez y Vicente López, según disponibilidad confirmada.' },
    { title: 'Online', text: 'Sujeto a las jurisdicciones donde puedo ejercer legalmente.' },
  ],
  faqIds: ['mat-dificultad', 'mat-embarazo', 'mat-padres', 'mat-crianza', 'mat-online', 'mat-talleres', 'mat-entrevista'],
};

export const matServiceBySlug = (slug: string) => MATERNITY_SERVICES.find((s) => s.slug === slug);
