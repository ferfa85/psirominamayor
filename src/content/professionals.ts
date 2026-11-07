// F12: modelo para futuros profesionales/colaboradores. VACÍO a propósito:
// no se muestra ningún equipo ni alianza hasta que esté formalizado y autorizado.
export interface Professional {
  id: string;
  name: string;
  role: string;
  bio: string;
  authorized: boolean; // solo se publica si es true
}
export const PROFESSIONALS: Professional[] = [];
export const PUBLIC_PROFESSIONALS = PROFESSIONALS.filter((p) => p.authorized);
