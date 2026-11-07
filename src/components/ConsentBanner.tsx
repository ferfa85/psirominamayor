import React, { useEffect, useState } from 'react';
import { analyticsConfigured, getConsent, setConsent } from '../lib/analytics';

// Solo se muestra si hay analítica configurada. Sin ID no hay nada que consentir.
export const ConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (analyticsConfigured() && getConsent() === null) setVisible(true);
  }, []);
  if (!visible) return null;
  const choose = (v: 'granted' | 'denied') => { setConsent(v); setVisible(false); };
  return (
    <div role="region" aria-label="Preferencias de privacidad" className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#ebe6f5] shadow-xl p-4">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="text-xs sm:text-sm text-[#4a454d] flex-1">
          Usamos analítica básica y anónima para entender qué secciones se visitan. Nunca incluye tus datos personales ni los de tu consulta. ¿Aceptás?
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose('denied')} className="px-4 py-2 rounded-full border border-[#ebe6f5] text-xs font-semibold text-[#3f2a55]">Rechazar</button>
          <button type="button" onClick={() => choose('granted')} className="px-4 py-2 rounded-full bg-[#3f2a55] text-white text-xs font-semibold">Aceptar</button>
        </div>
      </div>
    </div>
  );
};
