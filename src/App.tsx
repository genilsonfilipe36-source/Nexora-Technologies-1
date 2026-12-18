/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { getServiceDetailBySlug } from './data/serviceDetails';
import { getServiceSlugFromRoute, useRouter, type AppRoute } from './hooks/useRouter';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';

export default function App() {
  const { route, navigate } = useRouter();
  const [selectedQuoteService, setSelectedQuoteService] = useState<string | undefined>(undefined);

  const handleNavigate = useCallback(
    (to: AppRoute, options?: { hash?: string; service?: string }) => {
      if (options?.service) {
        setSelectedQuoteService(options.service);
      }
      navigate(to, { hash: options?.hash });
    },
    [navigate],
  );

  const activeServiceSlug = getServiceSlugFromRoute(route);

  return (
    <div className="flex min-h-screen flex-col bg-[#071426] text-slate-900">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={handleNavigate} />}
        {route === '/sobre' && <AboutPage onNavigate={handleNavigate} />}
        {route === '/servicos' && <ServicesPage onNavigate={handleNavigate} />}
        {activeServiceSlug && (
          <ServiceDetailPage
            service={getServiceDetailBySlug(activeServiceSlug)}
            onNavigate={handleNavigate}
          />
        )}
        {route === '/projetos' && <PortfolioPage onNavigate={handleNavigate} />}
        {route === '/testemunhos' && <TestimonialsPage onNavigate={handleNavigate} />}
        {route === '/contactos' && <ContactPage initialService={selectedQuoteService} />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppFloat />
    </div>
  );
}
