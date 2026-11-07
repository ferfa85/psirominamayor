import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../lib/router';
import { Crumb } from '../routes';

export const Breadcrumbs: React.FC<{ crumbs: Crumb[] }> = ({ crumbs }) => (
  <nav aria-label="Ruta de navegación" className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 pt-6">
    <ol className="flex flex-wrap items-center gap-1 text-xs text-[#4a454d]">
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1;
        return (
          <li key={c.path} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="w-3 h-3 text-[#7b757e]" aria-hidden="true" />}
            {last ? (
              <span aria-current="page" className="font-semibold text-[#3f2a55]">{c.name}</span>
            ) : (
              <Link to={c.path} className="hover:text-[#3f2a55] hover:underline">{c.name}</Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
