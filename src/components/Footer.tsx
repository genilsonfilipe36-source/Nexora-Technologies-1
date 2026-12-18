import React from 'react';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS, SERVICE_CATEGORIES } from '../data/nexoraData';
import type { AppRoute } from '../hooks/useRouter';
import {
  buildWhatsAppUrl,
  GENERAL_WHATSAPP_MESSAGE,
  NEXORA_INSTAGRAM_HANDLE,
  NEXORA_INSTAGRAM_URL,
  NEXORA_WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: { hash?: string }) => void;
}

const QUICK_LINKS: Array<{ label: string; route: AppRoute }> = [
  { label: 'Início', route: '/' },
  { label: 'Sobre nós', route: '/sobre' },
  { label: 'Serviços', route: '/servicos' },
  { label: 'Projetos', route: '/projetos' },
  { label: 'Testemunhos', route: '/testemunhos' },
  { label: 'Contactos', route: '/contactos' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-white/10 bg-[#040B16] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-black">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Logotipo NEXORA Technologies"
                  className="h-16 w-16 max-w-none translate-y-2.5 object-contain mix-blend-screen"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                NEXORA <span className="font-medium text-[#00C2FF]">Technologies</span>
              </span>
            </a>

            <p className="mt-5 max-w-xs font-display text-base font-medium leading-snug text-white">
              Tecnologia que transforma. Soluções que impulsionam.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Soluções digitais, sistemas de gestão, identidade visual e serviços tecnológicos
              desenvolvidos para empresas, empreendedores e particulares em Angola.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold text-white">Navegação</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="nexora-underline text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold text-white">Serviços</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/servicos/${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/servicos/${service.id}` as AppRoute);
                    }}
                    className="nexora-underline text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold text-white">Contactos e redes</h3>
            <div className="mt-4 space-y-3">
              <a
                href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-sm border border-white/10 bg-[#071426] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-[#00C2FF]/50 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#00C2FF]" />
                <span className="tabular-nums">{NEXORA_WHATSAPP_DISPLAY}</span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00C2FF]" />
              </a>

              <a
                href={NEXORA_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-sm border border-white/10 bg-[#071426] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-[#00C2FF]/50 hover:text-white"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#00C2FF]" />
                <span>{NEXORA_INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00C2FF]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 NEXORA Technologies. Todos os direitos reservados.</p>
          <p>Luanda, Angola · Soluções Digitais e Tecnológicas</p>
        </div>
      </div>
    </footer>
  );
};
