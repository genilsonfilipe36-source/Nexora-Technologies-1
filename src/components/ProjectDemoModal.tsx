import React, { useEffect } from 'react';
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import type { PortfolioProject } from '../data/nexoraData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ProjectMockup } from './ProjectMockup';

interface ProjectDemoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestQuote: (service: string) => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({
  project,
  onClose,
  onRequestQuote,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const waMessage = `Olá, NEXORA Technologies! Vi o projeto "${project.title}" no vosso portfólio e gostaria de um orçamento para uma solução semelhante.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar pré-visualização"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ProjectMockup
          variant={project.mockupVariant}
          image={project.image}
          alt={project.imageAlt}
          title={project.title}
          className="aspect-[16/9] w-full"
        />

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h3
              id="demo-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#071426]"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {project.details}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-semibold text-[#071426]">
                Principais funcionalidades
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1769FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-[#071426]">
                Entregáveis do projeto
              </h4>
              <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5 text-sm text-slate-600">
                {project.deliverables.map((deliv, i) => (
                  <span key={deliv} className="inline-flex items-center gap-2">
                    <span>{deliv}</span>
                    {i < project.deliverables.length - 1 && (
                      <span className="text-slate-300" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Solução estruturada para {project.location}. Podemos adaptar os módulos e o visual
                às necessidades do seu negócio.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row">
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1769FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e73ff]"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir orçamento semelhante
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(project.relatedService);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#071426] transition-colors hover:bg-slate-50"
            >
              Preencher formulário
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
