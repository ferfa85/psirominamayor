import { ContactReasonId } from '../types';

export interface ContactReason {
  id: ContactReasonId;
  label: string;
  /** Mensaje breve y administrativo: sin diagnósticos ni datos sensibles. */
  whatsappMessage: string;
}

export const CONTACT_REASONS: ContactReason[] = [
  { id: 'individual', label: 'Psicoterapia individual', whatsappMessage: 'Hola Lic. Romina, quiero consultar por la terapia individual.' },
  { id: 'pareja', label: 'Psicoterapia de pareja', whatsappMessage: 'Hola Lic. Romina, quiero consultar por la terapia de pareja.' },
  { id: 'familia', label: 'Psicoterapia familiar', whatsappMessage: 'Hola Lic. Romina, quiero consultar por la terapia familiar.' },
  { id: 'supervision', label: 'Supervisión clínica', whatsappMessage: 'Hola Lic. Romina, quiero consultar por la supervisión clínica.' },
  { id: 'embarazo', label: 'Acompañamiento en embarazo', whatsappMessage: 'Hola Romina, quisiera consultar disponibilidad para acompañamiento durante el embarazo. ¿Podrías indicarme las modalidades de atención?' },
  { id: 'puerperio', label: 'Acompañamiento en puerperio', whatsappMessage: 'Hola Romina, quisiera consultar disponibilidad para acompañamiento en el puerperio. ¿Podrías indicarme las modalidades de atención?' },
  { id: 'parentalidad', label: 'Pareja y parentalidad', whatsappMessage: 'Hola Romina, quisiera consultar disponibilidad para el espacio de pareja y parentalidad. ¿Podrías indicarme las modalidades de atención?' },
  { id: 'crianza', label: 'Orientación en crianza', whatsappMessage: 'Hola Romina, quisiera consultar disponibilidad para orientación en crianza. ¿Podrías indicarme las modalidades de atención?' },
  { id: 'talleres', label: 'Consulta por talleres', whatsappMessage: 'Hola Romina, quisiera consultar por los talleres y encuentros. ¿Podrías contarme si hay novedades?' },
  { id: 'institucional', label: 'Consulta institucional', whatsappMessage: 'Hola Romina, te escribo en nombre de una institución o equipo profesional para consultar por posibles actividades en conjunto.' },
  { id: 'general', label: 'Otra consulta / admisión', whatsappMessage: 'Hola Lic. Romina, quiero consultar por un turno.' },
];

export const reasonById = (id: ContactReasonId): ContactReason =>
  CONTACT_REASONS.find((r) => r.id === id) ?? CONTACT_REASONS[CONTACT_REASONS.length - 1];
