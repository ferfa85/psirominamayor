import React from 'react';
import { Brain, Baby } from 'lucide-react';
import { Link } from '../lib/router';
import { MATERNITY_BASE } from '../content/maternity';
import { CONTINUING_EDUCATION } from '../content/formation';

// F02: dos accesos destacados + presentación breve de la nueva línea y la formación perinatal.
export const HomeAreas: React.FC<{ onGoServices: () => void }> = ({ onGoServices }) => (
  <>
    <section className="py-10 bg-[#faf8fd]" aria-label="Áreas de trabajo">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <button type="button" onClick={onGoServices} className="text-left p-6 rounded-2xl bg-white border border-[#ebe6f5] shadow-xs hover:shadow-md transition-shadow flex gap-4">
          <Brain className="w-8 h-8 text-[#3f2a55] shrink-0" aria-hidden="true" />
          <span><span className="block font-serif text-xl font-bold text-[#3f2a55]">Psicología Clínica</span>
            <span className="text-sm text-[#4a454d]">Terapia individual, de pareja, familiar y supervisión clínica.</span></span>
        </button>
        <Link to={MATERNITY_BASE} className="p-6 rounded-2xl bg-[#f3eef9] border border-[#ebe6f5] shadow-xs hover:shadow-md transition-shadow flex gap-4">
          <Baby className="w-8 h-8 text-[#645787] shrink-0" aria-hidden="true" />
          <span><span className="block font-serif text-xl font-bold text-[#3f2a55]">Maternidad y Crianza</span>
            <span className="text-sm text-[#4a454d]">Embarazo, puerperio, pareja y parentalidad, y orientación en crianza.</span></span>
        </Link>
      </div>
    </section>
    <section className="py-14 bg-white" aria-labelledby="home-maternidad">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-4">
          <span className="text-xs uppercase font-bold tracking-wider text-[#645787]">Nueva línea de acompañamiento</span>
          <h2 id="home-maternidad" className="font-serif text-2xl sm:text-3xl text-[#3f2a55] font-bold">Maternidad, Crianza y Vínculos</h2>
          <p className="text-sm sm:text-base text-[#4a454d] leading-relaxed">
            La llegada de un hijo transforma a toda la familia. Ofrezco un espacio de escucha para el embarazo, el puerperio, la pareja que se convierte en familia y los primeros años de crianza.
          </p>
          <Link to={MATERNITY_BASE} className="self-start px-6 py-3 rounded-full bg-[#3f2a55] text-white font-semibold text-sm">Conocer Maternidad y Crianza</Link>
        </div>
        <div className="rounded-2xl bg-[#faf8fd] border border-[#ebe6f5] p-5 sm:p-6 flex flex-col gap-2">
          <h3 className="font-serif text-lg font-bold text-[#3f2a55]">Formación en psicología perinatal</h3>
          <div className="flex items-center gap-4">
            {CONTINUING_EDUCATION[0].logo && (
              <img src={CONTINUING_EDUCATION[0].logo} alt="Logo de la Universidad de Belgrano" width={64} height={52} loading="lazy" decoding="async" className="h-[52px] w-16 object-contain shrink-0 mix-blend-multiply" />
            )}
            <p className="text-sm text-[#4a454d] leading-relaxed">
              {CONTINUING_EDUCATION[0].title.split(':')[0]} ({CONTINUING_EDUCATION[0].institution.split(' · ')[0]}).
            </p>
          </div>
          <a href="/#sobre-mi" className="text-xs font-semibold text-[#645787] hover:underline">Ver trayectoria y formación</a>
        </div>
      </div>
    </section>
  </>
);
