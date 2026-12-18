import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/nexoraData';
import { SERVICE_DETAILS } from '../data/serviceDetails';
import type { AppRoute } from '../hooks/useRouter';
import { ServiceIcon } from './ServiceIcon';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: { hash?: string }) => void;
}

const NAV_LINKS: Array<{ label: string; route: AppRoute; hasMega?: boolean }> = [
  { label: 'Início', route: '/' },
  { label: 'Sobre nós', route: '/sobre' },
  { label: 'Serviços', route: '/servicos', hasMega: true },
  { label: 'Projetos', route: '/projetos' },
  { label: 'Contactos', route: '/contactos' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMega = () => {
    clearCloseTimer();
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const handleNavClick = (route: AppRoute, hash?: string) => {
    clearCloseTimer();
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    onNavigate(route, hash ? { hash } : undefined);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseMega}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || megaOpen
          ? 'border-b border-white/10 bg-[#040B16]/95 backdrop-blur-lg shadow-2xl shadow-black/35'
          : 'border-b border-white/[0.06] bg-[#040B16]/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040B16]"
          aria-label="NEXORA Technologies — Início"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-black">
            <img
              src={BRAND_ASSETS.logo}
              alt=""
              className="h-14 w-14 max-w-none translate-y-2 object-contain mix-blend-screen"
            />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white sm:text-[17px]">
            NEXORA <span className="font-medium text-[#00C2FF]">Technologies</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.route === '/servicos'
                ? currentRoute === '/servicos' || currentRoute.startsWith('/servicos/')
                : currentRoute === link.route;

            if (link.hasMega) {
              return (
                <div
                  key={link.route}
                  className="relative"
                  onMouseEnter={openMega}
                >
                  <button
                    type="button"
                    onClick={() => setMegaOpen((prev) => !prev)}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF] rounded ${
                      isActive || megaOpen ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        megaOpen ? 'rotate-180 text-[#00C2FF]' : 'text-slate-400'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#00C2FF] transition-transform duration-200 ${
                        isActive || megaOpen ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            }

            return (
              <a
                key={link.route}
                href={link.route}
                onMouseEnter={scheduleCloseMega}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.route);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF] rounded ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#00C2FF] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('/contactos', 'formulario-orcamento')}
            className="hidden shrink-0 whitespace-nowrap rounded-sm bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#2374ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040B16] sm:inline-flex"
          >
            Solicitar orçamento
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-white/15 text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF] lg:hidden"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#1769FF] to-[#00C2FF] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Desktop Enterprise Mega-Menu Panel for Services */}
      {megaOpen && (
        <div
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
          className="animate-mega-in hidden border-t border-white/10 bg-[#050E1C] text-white shadow-2xl shadow-black/50 lg:block"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-10 px-8 py-10">
            <div className="col-span-4 flex flex-col justify-between border-r border-white/10 pr-8">
              <div>
                <p className="text-xs font-semibold text-[#00C2FF]">O que fazemos</p>
                <h2 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-white">
                  Soluções tecnológicas completas para empresas e particulares.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Do website institucional ao software sob medida, identidade visual e instalação
                  Smart TV — cada serviço com página detalhada e orçamento direto.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNavClick('/servicos')}
                className="nexora-arrow-link mt-8 inline-flex items-center gap-2 self-start text-sm font-semibold text-[#00C2FF] transition-colors hover:text-white"
              >
                <span>Ver todos os serviços</span>
                <ArrowRight className="nexora-arrow-icon h-4 w-4" />
              </button>
            </div>

            <div className="col-span-8 grid grid-cols-2 gap-x-6 gap-y-2">
              {SERVICE_DETAILS.map((srv) => {
                const active = currentRoute === `/servicos/${srv.slug}`;
                return (
                  <button
                    key={srv.slug}
                    type="button"
                    onClick={() => handleNavClick(`/servicos/${srv.slug}`)}
                    className={`nexora-arrow-link group flex items-start gap-4 rounded-md border p-4 text-left transition-all duration-150 ${
                      active
                        ? 'border-[#00C2FF]/50 bg-[#1769FF]/15'
                        : 'border-transparent hover:border-white/10 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm transition-colors ${
                        active
                          ? 'bg-[#1769FF] text-white'
                          : 'bg-white/[0.06] text-[#00C2FF] group-hover:bg-[#1769FF] group-hover:text-white'
                      }`}
                    >
                      <ServiceIcon icon={srv.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-white group-hover:text-[#00C2FF] transition-colors">
                          {srv.index}. {srv.navTitle}
                        </span>
                        <ArrowRight className="nexora-arrow-icon h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-[#00C2FF]" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {srv.navSubtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-[#040B16] px-4 pb-6 pt-4 shadow-2xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.route === '/servicos'
                  ? currentRoute === '/servicos' || currentRoute.startsWith('/servicos/')
                  : currentRoute === link.route;

              if (link.hasMega) {
                return (
                  <div key={link.route} className="border-y border-white/[0.06] py-1">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className={`flex min-h-[44px] w-full items-center justify-between rounded px-3 text-base font-medium transition-colors ${
                        isActive ? 'text-[#00C2FF]' : 'text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180 text-[#00C2FF]' : ''
                        }`}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mt-1 space-y-1 pl-3 pb-2">
                        <button
                          type="button"
                          onClick={() => handleNavClick('/servicos')}
                          className="flex min-h-[40px] w-full items-center justify-between rounded px-3 text-sm font-semibold text-[#00C2FF] hover:bg-white/5"
                        >
                          <span>Todos os serviços</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        {SERVICE_DETAILS.map((srv) => (
                          <button
                            key={srv.slug}
                            type="button"
                            onClick={() => handleNavClick(`/servicos/${srv.slug}`)}
                            className={`flex min-h-[42px] w-full items-center gap-2.5 rounded px-3 text-left text-sm transition-colors ${
                              currentRoute === `/servicos/${srv.slug}`
                                ? 'bg-[#1769FF]/15 text-white'
                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                            }`}
                          >
                            <span className="font-display text-xs tabular-nums text-[#00C2FF]">
                              {srv.index}
                            </span>
                            <span>{srv.navTitle}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.route);
                  }}
                  className={`flex min-h-[44px] items-center rounded px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1769FF]/15 text-[#00C2FF]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('/contactos', 'formulario-orcamento')}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#1769FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2374ff]"
            >
              Solicitar orçamento
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
