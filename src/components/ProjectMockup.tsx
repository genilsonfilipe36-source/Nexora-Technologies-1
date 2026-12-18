import React from 'react';
import {
  BarChart3,
  Boxes,
  CheckSquare,
  Code2,
  Cpu,
  Network,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { PortfolioProject } from '../data/nexoraData';
import { SmartImage } from './SmartImage';

interface ProjectMockupProps {
  variant: PortfolioProject['mockupVariant'] | 'service-software' | 'service-tech';
  image?: string;
  alt: string;
  title?: string;
  className?: string;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({
  variant,
  image,
  alt,
  title,
  className = 'aspect-[4/3]',
}) => {
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-[#071426] ${className}`}>
        <SmartImage
          src={image}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          fallbackTitle={title}
        />
      </div>
    );
  }

  if (variant === 'ecommerce') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071426] via-[#0C1F3A] to-[#112A4E] p-5 text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="nexora-grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <ShoppingBag className="h-4 w-4 text-[#00C2FF]" />
            <span>ElectroLuanda Store</span>
          </div>
          <span className="text-[11px] text-slate-400">Catálogo · Carrinho</span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-3 gap-2.5 py-4">
          {[
            { label: 'Áudio', bar: 'w-4/5' },
            { label: 'Portáteis', bar: 'w-3/5' },
            { label: 'Acessórios', bar: 'w-full' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-sm"
            >
              <div className="h-10 rounded bg-gradient-to-br from-[#1769FF]/30 to-[#00C2FF]/15" />
              <span className="text-[11px] font-medium text-slate-200">{item.label}</span>
              <div className={`h-1.5 rounded-full bg-[#00C2FF]/40 ${item.bar}`} />
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between rounded-lg border border-[#00C2FF]/25 bg-[#1769FF]/20 px-3 py-2 text-[11px]">
          <span className="text-slate-200">Resumo de encomenda pronto</span>
          <span className="font-semibold text-[#00C2FF]">Finalizar</span>
        </div>
      </div>
    );
  }

  if (variant === 'erp') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071426] via-[#0B1E38] to-[#0E284B] p-5 text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="nexora-grid-pattern absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Boxes className="h-4 w-4 text-[#00C2FF]" />
            <span>Distribuidora Kilamba</span>
          </div>
          <span className="text-[11px] text-slate-400">Armazém · Fluxos</span>
        </div>

        <div className="relative z-10 my-auto space-y-2.5 py-3">
          {[
            { name: 'Entradas do mês', value: 'Registo ativo', width: 'w-[78%]' },
            { name: 'Saídas & vendas', value: 'Atualizado', width: 'w-[62%]' },
            { name: 'Itens em alerta', value: 'Reposição', width: 'w-[34%]' },
          ].map((row) => (
            <div key={row.name} className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="text-slate-200">{row.name}</span>
                <span className="text-slate-400">{row.value}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className={`h-1.5 rounded-full bg-gradient-to-r from-[#1769FF] to-[#00C2FF] ${row.width}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <BarChart3 className="h-3.5 w-3.5 text-[#00C2FF]" />
            Painel operacional
          </span>
          <span>Multi-utilizador</span>
        </div>
      </div>
    );
  }

  if (variant === 'service-software' || variant === 'software') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071426] via-[#0B1F3A] to-[#122D54] p-5 text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="nexora-grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Terminal className="h-4 w-4 text-[#00C2FF]" />
            <span>
              {variant === 'service-software' ? 'Arquitetura de Software' : 'ServiPro Angola · Operações'}
            </span>
          </div>
          <Code2 className="h-4 w-4 text-slate-400" />
        </div>

        <div className="relative z-10 my-auto grid grid-cols-2 gap-3 py-3">
          {[
            { icon: Network, title: 'APIs & Integrações', note: 'Fluxos ligados' },
            { icon: ShieldCheck, title: 'Validação', note: 'Perfis de acesso' },
            { icon: CheckSquare, title: 'Processos', note: 'Etapas claras' },
            { icon: BarChart3, title: 'Relatórios', note: 'Visão operacional' },
          ].map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.title}
                className="flex flex-col gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-3"
              >
                <Icon className="h-4 w-4 text-[#00C2FF]" />
                <span className="text-xs font-semibold text-white">{block.title}</span>
                <span className="text-[11px] text-slate-400">{block.note}</span>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
          Módulos adaptados à operação real de cada negócio
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071426] via-[#0C2140] to-[#132E56] p-5 text-white ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="nexora-grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
          <Cpu className="h-4 w-4 text-[#00C2FF]" />
          <span>Suporte & Consultoria Técnica</span>
        </div>
        <Wrench className="h-4 w-4 text-slate-400" />
      </div>

      <div className="relative z-10 my-auto space-y-3 py-3">
        {[
          { step: '01', label: 'Diagnóstico de equipamentos e sistemas' },
          { step: '02', label: 'Instalação e configuração segura' },
          { step: '03', label: 'Orientação prática ao cliente' },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
          >
            <span className="font-display text-xs font-semibold tabular-nums text-[#00C2FF]">
              {item.step}
            </span>
            <span className="text-xs text-slate-200">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="relative z-10 border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
        Apoio dedicado para empresas e particulares
      </div>
    </div>
  );
};
