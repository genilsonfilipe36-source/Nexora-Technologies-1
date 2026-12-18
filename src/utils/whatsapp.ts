export const NEXORA_WHATSAPP_NUMBER = '244972188649';
export const NEXORA_WHATSAPP_DISPLAY = '+244 972 188 649';
export const NEXORA_INSTAGRAM_URL = 'https://www.instagram.com/nexora5369/?__pwa=1';
export const NEXORA_INSTAGRAM_HANDLE = '@nexora5369';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${NEXORA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_WHATSAPP_MESSAGE =
  'Olá, NEXORA Technologies! Conheci a vossa empresa através do website e gostaria de obter mais informações sobre os vossos serviços.';

export const HERO_WHATSAPP_MESSAGE =
  'Olá, NEXORA Technologies! Gostaria de falar com um especialista sobre uma solução tecnológica para o meu negócio.';

export const CTA_WHATSAPP_MESSAGE =
  'Olá, NEXORA Technologies! Tenho uma ideia de projeto e gostaria de conversar sobre como transformá-la em realidade.';
