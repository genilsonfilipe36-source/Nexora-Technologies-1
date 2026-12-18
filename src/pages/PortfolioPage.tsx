import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/nexoraData';
import type { AppRoute } from '../hooks/useRouter';
import { ProjectDemoModal } from '../components/ProjectDemoModal';
import { ProjectMockup } from '../components/ProjectMockup';

interface PortfolioPageProps {
  onNavigate: (route: AppRoute, options?: { hash?: string; service?: string }) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'Todos') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((proj) => proj.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071426] pb-16 pt-28 text-white sm:pt-32 lg:pb-20 lg:pt-36">
        <div className="nexora-grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#00C2FF]">Portfólio</p>
          <h1 className="text-balance mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-white">
            Soluções digitais organizadas por área de atuação
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            Explore projetos de websites, lojas virtuais, sistemas de gestão, CRM, identidade visual
            e software desenvolvidos com foco em clareza, rapidez e eficiência operacional.
          </p>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="bg-[#F3F6FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6"
            role="group"
            aria-label="Filtrar projetos por categoria"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'Todos'
                  ? PORTFOLIO_PROJECTS.length
                  : PORTFOLIO_PROJECTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#040B16] text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-[#1769FF] hover:text-[#1769FF]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs tabular-nums ${isActive ? 'text-[#00C2FF]' : 'text-slate-400'}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-200 hover:border-[#1769FF]/50 hover:shadow-xl hover:shadow-[#071426]/8"
              >
                <ProjectMockup
                  variant={project.mockupVariant}
                  image={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#1769FF]">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[#071426]">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="nexora-arrow-link inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769FF] transition-colors hover:text-[#071426]"
                    >
                      <span>{project.demoLabel}</span>
                      <ArrowRight className="nexora-arrow-icon h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={(service) =>
          onNavigate('/contactos', { hash: 'formulario-orcamento', service })
        }
      />
    </div>
  );
};
