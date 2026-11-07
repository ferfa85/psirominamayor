import { ContactReasonId } from '../types';
import { PHONE_NUMBER_RAW } from '../data';
import { reasonById } from '../content/contactReasons';

export const waUrl = (id: ContactReasonId): string =>
  `https://wa.me/${PHONE_NUMBER_RAW}?text=${encodeURIComponent(reasonById(id).whatsappMessage)}`;
