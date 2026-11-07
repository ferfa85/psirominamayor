export type ServiceType = 'individual' | 'pareja' | 'familia' | 'supervision';

// Motivos de consulta del formulario y de los mensajes de WhatsApp.
export type ContactReasonId =
  | ServiceType
  | 'embarazo'
  | 'puerperio'
  | 'parentalidad'
  | 'crianza'
  | 'talleres'
  | 'institucional'
  | 'general';

export interface ServiceDetail {
  id: ServiceType;
  title: string;
  shortDesc: string;
  tags: string[];
  fullDesc: string;
  symptoms: string[];
  frequency: string;
  duration: string;
  whatsappMessage: string;
}

export interface FaqItem {
  id: string;
  category: 'general' | 'honorarios' | 'modalidad' | 'supervision' | 'maternidad';
  question: string;
  answer: string;
}
