import React from 'react';
import { AlertCircle } from 'lucide-react';

// REVISAR (Romina): confirmar los números de emergencia vigentes antes de publicar.
export const EmergencyNotice: React.FC<{ className?: string }> = ({ className = '' }) => (
  <p className={`flex items-start gap-2 text-[11px] sm:text-xs text-[#4a454d] bg-[#f3eef9] border border-[#ebe6f5] rounded-xl p-3 leading-relaxed ${className}`}>
    <AlertCircle className="w-4 h-4 text-[#645787] shrink-0 mt-0.5" aria-hidden="true" />
    <span>
      Este formulario y WhatsApp no son canales de emergencia. Si vos o alguien cercano están en peligro o en crisis,
      llamá al 911 o al 107 (emergencias médicas), o al 135 (asistencia en crisis, CABA y GBA), o acudí a la guardia más cercana.
    </span>
  </p>
);
