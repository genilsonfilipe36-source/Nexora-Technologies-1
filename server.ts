import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

interface QuoteSubmission {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  company: string;
  service: string;
  description: string;
  createdAt: string;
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

const DATA_DIR = path.resolve(process.cwd(), 'data');
const QUOTES_FILE = path.resolve(DATA_DIR, 'quotes.json');

function assertInsideDataDir(targetPath: string): string {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Caminho de armazenamento inválido.');
  }
  return resolved;
}

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const safeFile = assertInsideDataDir(QUOTES_FILE);
  if (!fs.existsSync(safeFile)) {
    fs.writeFileSync(safeFile, '[]', 'utf-8');
  }
}

function readQuotes(): QuoteSubmission[] {
  ensureStorage();
  const safeFile = assertInsideDataDir(QUOTES_FILE);
  try {
    const raw = fs.readFileSync(safeFile, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQuotes(records: QuoteSubmission[]): void {
  ensureStorage();
  const safeFile = assertInsideDataDir(QUOTES_FILE);
  const tmpFile = assertInsideDataDir(
    path.join(DATA_DIR, `quotes.${crypto.randomUUID()}.tmp`),
  );
  fs.writeFileSync(tmpFile, JSON.stringify(records, null, 2), 'utf-8');
  fs.renameSync(tmpFile, safeFile);
}

const rateBucket = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(ipKey);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ipKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,22}$/;

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `NXR-${year}-${suffix}`;
}

function resolvePort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--port' && args[i + 1]) {
      const cliPort = Number(args[i + 1]);
      if (Number.isInteger(cliPort) && cliPort > 0 && cliPort < 65536) {
        return cliPort;
      }
    }
    if (args[i].startsWith('--port=')) {
      const cliPort = Number(args[i].slice('--port='.length));
      if (Number.isInteger(cliPort) && cliPort > 0 && cliPort < 65536) {
        return cliPort;
      }
    }
  }
  const envPort = Number(process.env.PORT);
  if (Number.isInteger(envPort) && envPort > 0 && envPort < 65536) {
    return envPort;
  }
  return 3000;
}

function resolveHost(): string {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--host' && args[i + 1]) return args[i + 1];
    if (args[i].startsWith('--host=')) return args[i].slice('--host='.length);
  }
  return '0.0.0.0';
}

async function startServer(): Promise<void> {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const port = resolvePort();
  const host = resolveHost();

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'NEXORA Technologies API' });
  });

  app.post('/api/quotes', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Demasiados pedidos enviados. Aguarde alguns minutos e tente novamente.',
      });
      return;
    }

    const body = req.body ?? {};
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

    const submission: QuoteSubmission = {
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
      const records = readQuotes();
      records.push(submission);
      writeQuotes(records);

      res.status(201).json({
        ok: true,
        referenceId: submission.id,
        createdAt: submission.createdAt,
        message: 'Pedido registado com sucesso pela equipa da NEXORA Technologies.',
      });
    } catch {
      res.status(500).json({
        error: 'Não foi possível registar o seu pedido neste momento. Tente novamente ou fale connosco pelo WhatsApp.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, host, () => {
    console.log(`NEXORA Technologies server listening on http://${host}:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
