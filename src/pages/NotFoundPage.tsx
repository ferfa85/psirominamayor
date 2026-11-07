import React from 'react';
import { PageHero } from '../components/PageParts';
import { Link } from '../lib/router';

export const NotFoundPage: React.FC = () => (
  <PageHero title="No encontramos esa página" intro="La dirección que buscás no existe o cambió de lugar.">
    <Link to="/" className="self-start px-6 py-3 rounded-full bg-[#3f2a55] text-white font-semibold text-sm">Volver al inicio</Link>
  </PageHero>
);
