import React, { createContext, useContext } from 'react';

// Router mínimo basado en History API (sin dependencias). El estado vive en App.
export interface RouterState {
  path: string;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterState>({ path: '/', navigate: () => {} });
export const useRouter = () => useContext(RouterContext);

export function normalizePath(p: string): string {
  const clean = p.split('#')[0].split('?')[0];
  return clean.length > 1 ? clean.replace(/\/+$/, '') : '/';
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
};
