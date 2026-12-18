import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, MessageCircle, Search, X } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/nexoraData';
import type { AppRoute } from '../hooks/useRouter';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ProjectMockup } from '../components/ProjectMockup';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServicesPageProps {
  onNavigate: (route: AppRoute, options?: { hash?: string; service?: string }) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('todos');

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter((cat) => {
      if (activeCategoryId !== 'todos' && cat.id !== activeCategoryId) return false;
      if (!q) return true;
      const haystack = [
        cat.title,
        cat.description,
        ...cat.services,
        ...cat.benefits,
        ...cat.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, activeCategoryId]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategoryId('todos');
  };

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-[#071426] pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#00C2FF]">Catálogo de serviços</p>
          <h1 className="text-balance mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-white">
            Soluções digitais e tecnológicas pensadas para cada fase do seu negócio
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            Explore as nossas seis áreas de atuação. Cada serviço inclui uma ligação direta para
            WhatsApp com mensagem pronta para agilizar o seu orçamento.
          </p>

          {/* Search & Filter Toolbar */}
          <div className="mt-9 flex flex-col gap-4 rounded-xl border border-white/10 bg-[#0C1F3A]/90 p-4 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar serviços (ex: CRM, logotipo, TV)..."
                aria-label="Pesquisar serviços"
                className="w-full rounded-lg border border-white/15 bg-[#071426] py-2.5 pl-10 pr-9 text-sm text-white placeholder-slate-400 transition-colors focus:border-[#00C2FF] focus:outline-none focus:ring-2 focus:ring-[#00C2FF]/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar pesquisa"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar por categoria">
              <button
                type="button"
                onClick={() => setActiveCategoryId('todos')}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  activeCategoryId === 'todos'
                    ? 'bg-[#1769FF] text-white'
                    : 'bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Todos ({SERVICE_CATEGORIES.length})
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    activeCategoryId === cat.id
                      ? 'bg-[#1769FF] text-white'
                      : 'bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-[#F3F6FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {filteredCategories.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <p className="font-display text-lg font-bold text-[#071426]">
                Nenhum serviço encontrado para “{searchQuery}”.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Tente pesquisar por termos mais amplos como “web”, “CRM”, “design” ou “Smart TV”.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-lg bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e73ff]"
              >
                Mostrar todos os serviços
              </button>
            </div>
          ) : (
            filteredCategories.map((category, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-24 overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg hover:shadow-[#071426]/6"
                >
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <div className={`group lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                      <ProjectMockup
                        variant={
                          category.visualVariant === 'software'
                            ? 'service-software'
                            : category.visualVariant === 'tech'
                              ? 'service-tech'
                              : 'website'
                        }
                        image={category.image}
                        alt={category.imageAlt}
                        title={category.title}
                        className="h-full min-h-[260px] w-full lg:min-h-full"
                      />
                    </div>

                    <div className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${reversed ? 'lg:order-1' : ''}`}>
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#040B16] text-[#00C2FF]">
                            <ServiceIcon icon={category.icon} className="h-5 w-5" />
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            Categoria {category.index}
                          </span>
                        </div>

                        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#071426] sm:text-3xl">
                          <a
                            href={`/servicos/${category.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/servicos/${category.id}` as AppRoute);
                            }}
                            className="transition-colors hover:text-[#1769FF]"
                          >
                            {category.title}
                          </a>
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                          {category.description}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
                          <div>
                            <h3 className="font-display text-xs font-semibold text-[#071426]">
                              Serviços incluídos
                            </h3>
                            <ul className="mt-3 space-y-2">
                              {category.services.map((srv) => (
                                <li
                                  key={srv}
                                  className="flex items-start gap-2 text-sm text-slate-700"
                                >
                                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]" />
                                  <span>{srv}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-display text-xs font-semibold text-[#071426]">
                              Principais benefícios
                            </h3>
                            <ul className="mt-3 space-y-2">
                              {category.benefits.map((ben) => (
                                <li
                                  key={ben}
                                  className="flex items-start gap-2 text-sm text-slate-600"
                                >
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C2FF]"
                                    aria-hidden="true"
                                  />
                                  <span>{ben}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:flex-wrap">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/servicos/${category.id}` as AppRoute)}
                          className="nexora-arrow-link inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#040B16] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1769FF]"
                        >
                          <span>Ver página completa</span>
                          <ArrowRight className="nexora-arrow-icon h-4 w-4" />
                        </button>
                        <a
                          href={buildWhatsAppUrl(category.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2374ff]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Solicitar este serviço
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate('/contactos', {
                              hash: 'formulario-orcamento',
                              service: category.quoteServiceOption,
                            })
                          }
                          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#071426] transition-colors hover:border-[#1769FF] hover:text-[#1769FF]"
                        >
                          Pedir orçamento
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
