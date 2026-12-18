import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, GENERAL_WHATSAPP_MESSAGE } from '../utils/whatsapp';

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar connosco pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#1769FF] px-4 text-sm font-semibold text-white shadow-xl shadow-[#071426]/40 ring-1 ring-[#00C2FF]/40 transition-all duration-150 hover:bg-[#1e73ff] hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2FF] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
};
