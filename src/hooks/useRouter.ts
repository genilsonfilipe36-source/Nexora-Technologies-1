import { useEffect, useState, useCallback } from 'react';

export type ServiceSlug =
  | 'desenvolvimento-web'
  | 'sistemas-gestao-crm'
  | 'desenvolvimento-software'
  | 'design-identidade-visual'
  | 'smart-tv-entretenimento'
  | 'solucoes-tecnologicas';

export type AppRoute =
  | '/'
  | '/sobre'
  | '/servicos'
  | `/servicos/${ServiceSlug}`
  | '/projetos'
  | '/testemunhos'
  | '/contactos';

export const SERVICE_SLUGS: ServiceSlug[] = [
  'desenvolvimento-web',
  'sistemas-gestao-crm',
  'desenvolvimento-software',
  'design-identidade-visual',
  'smart-tv-entretenimento',
  'solucoes-tecnologicas',
];

const VALID_ROUTES: Set<string> = new Set([
  '/',
  '/sobre',
  '/servicos',
  ...SERVICE_SLUGS.map((slug) => `/servicos/${slug}`),
  '/projetos',
  '/testemunhos',
  '/contactos',
]);

function normalizePath(pathname: string): AppRoute {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return VALID_ROUTES.has(trimmed) ? (trimmed as AppRoute) : '/';
}

export function getServiceSlugFromRoute(route: AppRoute): ServiceSlug | null {
  if (route.startsWith('/servicos/')) {
    const slug = route.replace('/servicos/', '') as ServiceSlug;
    return SERVICE_SLUGS.includes(slug) ? slug : null;
  }
  return null;
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  const navigate = useCallback((to: AppRoute, options?: { hash?: string }) => {
    if (typeof window === 'undefined') return;
    const targetUrl = options?.hash ? `${to}#${options.hash}` : to;
    if (window.location.pathname !== to || options?.hash) {
      try {
        window.history.pushState({}, '', targetUrl);
      } catch {
        // Ignore SecurityError in restricted preview contexts
      }
    }
    setRoute(to);
    if (options?.hash) {
      window.setTimeout(() => {
        const el = document.getElementById(options.hash!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return { route, navigate };
}
