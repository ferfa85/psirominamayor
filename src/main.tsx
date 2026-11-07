import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import {findRoute} from './routes.ts';
import './index.css';

const root = document.getElementById('root')!;
const path = window.location.pathname;

// El build deja HTML prerenderizado por ruta: hidratar si la ruta es conocida.
// Una ruta desconocida (p. ej. servida por el 404) se renderiza desde cero.
if (root.hasChildNodes() && findRoute(path)) {
  hydrateRoot(root, <App initialPath={path} />);
} else {
  root.innerHTML = '';
  createRoot(root).render(<App initialPath={path} />);
}
