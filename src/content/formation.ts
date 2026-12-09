// Formación continua. Para actualizar el estado, cambiar solo `status`.
export type FormationStatus = 'en-curso' | 'finalizada' | 'acreditada';

export const FORMATION_STATUS_LABEL: Record<FormationStatus, string> = {
  'en-curso': 'En curso',
  finalizada: 'Finalizada',
  acreditada: 'Finalizada y acreditada',
};

export interface Formation {
  id: string;
  title: string;
  institution: string;
  status: FormationStatus;
  url: string;
  logo?: string;
  axes: string[];
}

export const CONTINUING_EDUCATION: Formation[] = [
  {
    id: 'inicio-de-la-vida',
    title: 'Diplomatura en Psicología del Inicio de la Vida: Reproducción, Perinatal, Desarrollo, Infancia y Crianza',
    institution: 'Universidad de Belgrano · BA Educación Ejecutiva',
    // Romina confirmó (2026-12) que egresó. Pasar a 'acreditada' solo con la acreditación en mano.
    status: 'finalizada',
    logo: '/img/universidad-de-belgrano.png',
    url: 'https://ub.edu.ar/sites/default/files/psicologia_inicio_vida_final.pdf',
    axes: ['Reproducción', 'Perinatal', 'Maternidad y paternidad', 'Desarrollo', 'Infancia', 'Crianza'],
  },
];

/** Aclaración obligatoria mientras la formación no esté acreditada. */
export const FORMATION_DISCLAIMER =
  'Es una formación de posgrado complementaria. No constituye un título de especialidad ni una especialización reconocida.';
