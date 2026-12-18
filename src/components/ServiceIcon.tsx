import React from 'react';
import { Code2, Cpu, Globe, Layers, Palette, Tv } from 'lucide-react';
import type { ServiceIconKey } from '../data/nexoraData';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ icon, className = 'h-5 w-5' }) => {
  switch (icon) {
    case 'globe':
      return <Globe className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'tv':
      return <Tv className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
  }
};
