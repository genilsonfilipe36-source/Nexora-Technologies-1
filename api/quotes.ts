import type { IncomingMessage, ServerResponse } from 'http';
import crypto from 'crypto';

interface MinimalRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
}

interface MinimalResponse extends ServerResponse {
  status: (code: number) => MinimalResponse;
  json: (payload: unknown) => void;
}

const ALLOWED_SERVICES = new Set([
  'Desenvolvimento Web',
  'Lojas Virtuais (E-commerce)',
  'Sistemas de Gestão e CRM',
  'Desenvolvimento de Software',
  'Design e Identidade Visual',
  'Smart TV e Entretenimento',
  'Soluções Tecnológicas',
  'Outro / Consultoria Geral',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,22}$/;

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `NXR-${year}-${suffix}`;
}

export default async function handler(req: MinimalRequest, res: MinimalResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método não permitido.' });
    return;
  }

  let body: Record<string, unknown> = {};
  if (req.body && typeof req.body === 'object') {
    body = req.body as Record<string, unknown>;
  }

  const fullName = cleanText(body.fullName, 120);
  const phone = cleanText(body.phone, 30);
  const email = cleanText(body.email, 160).toLowerCase();
  const company = cleanText(body.company, 120);
  const service = cleanText(body.service, 80);
  const description = cleanMultiline(body.description, 2000);

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 3) {
    fieldErrors.fullName = 'Indique o seu nome completo (mínimo 3 caracteres).';
  }
  if (!PHONE_RE.test(phone)) {
    fieldErrors.phone = 'Indique um número de telefone ou WhatsApp válido.';
  }
  if (!EMAIL_RE.test(email)) {
    fieldErrors.email = 'Indique um endereço de e-mail válido.';
  }
  if (!ALLOWED_SERVICES.has(service)) {
    fieldErrors.service = 'Selecione um serviço válido da lista.';
  }
  if (description.length < 15) {
    fieldErrors.description = 'Descreva o projeto com pelo menos 15 caracteres.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      error: 'Verifique os campos assinalados antes de enviar.',
      fieldErrors,
    });
    return;
  }

  const webhookUrl = process.env.QUOTE_WEBHOOK_URL;
  if (!webhookUrl) {
    res.status(503).json({
      error:
        'O envio por formulário ainda não está configurado neste alojamento. Use o botão de WhatsApp abaixo para enviar o seu pedido diretamente à NEXORA Technologies.',
    });
    return;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      throw new Error('Invalid protocol');
    }
  } catch {
    res.status(500).json({
      error: 'Configuração de envio inválida. Utilize o WhatsApp para falar connosco.',
    });
    return;
  }

  const submission = {
    id: generateReferenceId(),
    fullName,
    phone,
    email,
    company,
    service,
    description,
    createdAt: new Date().toISOString(),
  };

  try {
    const upstream = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submission),
    });

    if (!upstream.ok) {
      res.status(502).json({
        error:
          'Não foi possível encaminhar o pedido neste momento. Tente novamente ou fale connosco pelo WhatsApp.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId: submission.id,
      createdAt: submission.createdAt,
      message: 'Pedido enviado com sucesso para a equipa da NEXORA Technologies.',
    });
  } catch {
    res.status(502).json({
      error:
        'Não foi possível contactar o serviço de envio. Use o WhatsApp para garantir o contacto imediato.',
    });
  }
}
