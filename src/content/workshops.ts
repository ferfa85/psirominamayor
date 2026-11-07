// Talleres y encuentros. Para publicar uno: agregar un objeto con su estado real.
// No inventar fechas, cupos, sedes ni precios: dejar `undefined` hasta confirmarlos con Romina.
export type WorkshopStatus = 'proximamente' | 'inscripcion-abierta' | 'cupos-completos' | 'finalizado';

export const WORKSHOP_STATUS_LABEL: Record<WorkshopStatus, string> = {
  proximamente: 'Próximamente',
  'inscripcion-abierta': 'Inscripción abierta',
  'cupos-completos': 'Cupos completos',
  finalizado: 'Finalizado',
};

export interface Workshop {
  id: string;
  title: string;
  summary: string;
  audience: string;
  status: WorkshopStatus;
  modality?: string;
  duration?: string;
  quota?: string;
  date?: string;
}

// REVISAR (Romina): descripciones redactadas como propuesta; todas sujetas a confirmación.
export const WORKSHOPS: Workshop[] = [
  { id: 'llegada-del-bebe', title: 'Preparándonos emocionalmente para la llegada del bebé', summary: 'Un espacio para conversar sobre expectativas, preguntas y cambios que trae la llegada de un hijo.', audience: 'Personas gestantes y sus parejas', status: 'proximamente' },
  { id: 'puerperio', title: 'El puerperio que no siempre nos cuentan', summary: 'Un encuentro para hablar de lo que ocurre después del nacimiento y de la importancia de las redes de apoyo.', audience: 'Madres, padres y personas que acompañan el puerperio', status: 'proximamente' },
  { id: 'pareja-familia', title: 'Cuando la pareja se convierte en familia', summary: 'Un espacio para pensar la comunicación, los nuevos roles y la organización en la pareja que cría.', audience: 'Parejas con hijos o en espera', status: 'proximamente' },
  { id: 'limites-emociones', title: 'Límites y emociones en primera infancia', summary: 'Un encuentro psicoeducativo para pensar el acompañamiento emocional y los límites en los primeros años.', audience: 'Adultos responsables de la crianza de niños de 0 a 5 años', status: 'proximamente' },
  { id: 'cuidar-a-quien-cuida', title: 'Cuidar a quien cuida', summary: 'Un espacio para registrar las propias necesidades mientras se cuida a otros.', audience: 'Madres, padres y adultos que crían', status: 'proximamente' },
];
