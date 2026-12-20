import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import net from 'net';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), '.runtime-submissions');
const SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'submissions.json');

interface StoredSubmission {
  referenceId: string;
  submissionType: 'inquiry' | 'quote';
  createdAt: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  inquiryType?: 'Import' | 'Export' | 'Both';
  product: string;
  varietyOrGrade?: string;
  requiredQuantity: string;
  packagingRequirements?: string;
  destinationCountryOrPort: string;
  preferredIncoterm?: string;
  message: string;
  customSpecs?: Array<{ label: string; value: string }>;
  webhookDispatched: boolean;
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 20;
  const entry = rateLimitMap.get(clientKey);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(clientKey, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return false;
    const ipType = net.isIP(host);
    if (ipType === 4) {
      const parts = host.split('.').map(Number);
      if (
        parts[0] === 127 ||
        parts[0] === 10 ||
        parts[0] === 0 ||
        (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
        (parts[0] === 192 && parts[1] === 168) ||
        (parts[0] === 169 && parts[1] === 254)
      ) {
        return false;
      }
    }
    if (ipType === 6 && (host === '::1' || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80'))) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function ensureDataStorage(): void {
  if (!SUBMISSIONS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(SUBMISSIONS_FILE)) {
    fs.writeFileSync(SUBMISSIONS_FILE, '[]', 'utf8');
  }
}

let writeQueue: Promise<void> = Promise.resolve();

function appendSubmission(record: StoredSubmission): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    ensureDataStorage();
    let existing: StoredSubmission[] = [];
    try {
      const raw = await fs.promises.readFile(SUBMISSIONS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.push(record);
    const tmpFile = path.resolve(DATA_DIR, `submissions.${crypto.randomUUID()}.tmp`);
    if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
      throw new Error('Invalid temporary storage path.');
    }
    await fs.promises.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
    await fs.promises.rename(tmpFile, SUBMISSIONS_FILE);
  });
  return writeQueue;
}

function generateReferenceId(prefix: string): string {
  const year = new Date().getFullYear();
  const code = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${year}-${code}`;
}

async function dispatchOptionalWebhook(record: StoredSubmission): Promise<boolean> {
  const webhookUrl = (process.env.INQUIRY_WEBHOOK_URL || '').trim();
  if (!webhookUrl || !isSafeWebhookUrl(webhookUrl)) {
    return false;
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      signal: controller.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/status', (_req, res) => {
  const webhookUrl = (process.env.INQUIRY_WEBHOOK_URL || '').trim();
  const emailRelayConfigured = Boolean(webhookUrl && isSafeWebhookUrl(webhookUrl));
  res.json({
    backendReady: true,
    emailRelayConfigured,
  });
});

app.post('/api/inquiries', async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({ error: 'Too many submissions. Please wait a few minutes or contact us via WhatsApp.' });
    return;
  }

  const body = req.body ?? {};
  const fullName = sanitizeText(body.fullName, 120);
  const companyName = sanitizeText(body.companyName, 160);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const phone = sanitizeText(body.phone, 50);
  const country = sanitizeText(body.country, 100);
  const rawType = sanitizeText(body.inquiryType, 20);
  const inquiryType: 'Import' | 'Export' | 'Both' =
    rawType === 'Import' || rawType === 'Export' || rawType === 'Both' ? rawType : 'Export';
  const product = sanitizeText(body.product, 160);
  const requiredQuantity = sanitizeText(body.requiredQuantity, 100);
  const destinationCountry = sanitizeText(body.destinationCountry, 120);
  const message = sanitizeText(body.message, 2000);

  if (!fullName || !email || !product || !country) {
    res.status(400).json({ error: 'Please complete your name, valid email address, country, and product of interest.' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please provide a valid business email address.' });
    return;
  }

  const record: StoredSubmission = {
    referenceId: generateReferenceId('GME-INQ'),
    submissionType: 'inquiry',
    createdAt: new Date().toISOString(),
    fullName,
    companyName,
    email,
    phone,
    country,
    inquiryType,
    product,
    requiredQuantity,
    destinationCountryOrPort: destinationCountry,
    message,
    webhookDispatched: false,
  };

  try {
    record.webhookDispatched = await dispatchOptionalWebhook(record);
    await appendSubmission(record);
    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      storedOnServer: true,
      emailRelayDispatched: record.webhookDispatched,
    });
  } catch {
    res.status(500).json({
      error: 'Unable to record your inquiry right now. Please reach us directly via email or WhatsApp.',
    });
  }
});

app.post('/api/quotes', async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({ error: 'Too many quote requests. Please wait a few minutes or contact us via WhatsApp.' });
    return;
  }

  const body = req.body ?? {};
  const fullName = sanitizeText(body.buyerName, 120);
  const companyName = sanitizeText(body.companyName, 160);
  const country = sanitizeText(body.country, 100);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const phone = sanitizeText(body.phone, 50);
  const product = sanitizeText(body.product, 160);
  const varietyOrGrade = sanitizeText(body.varietyOrGrade, 180);
  const requiredQuantity = sanitizeText(body.requiredQuantity, 100);
  const packagingRequirements = sanitizeText(body.packagingRequirements, 240);
  const destinationPort = sanitizeText(body.destinationPort, 160);
  const preferredIncoterm = sanitizeText(body.preferredIncoterm, 20);
  const message = sanitizeText(body.additionalRequirements, 2000);

  let customSpecs: Array<{ label: string; value: string }> | undefined;
  if (Array.isArray(body.customSpecs)) {
    customSpecs = body.customSpecs
      .slice(0, 20)
      .map((item: unknown) => {
        const entry = item as { label?: unknown; value?: unknown };
        return {
          label: sanitizeText(entry?.label, 80),
          value: sanitizeText(entry?.value, 120),
        };
      })
      .filter((s: { label: string; value: string }) => s.label && s.value);
  }

  if (!fullName || !email || !product || !country || !requiredQuantity) {
    res.status(400).json({
      error: 'Please fill in buyer name, country, business email, product, and required quantity.',
    });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please provide a valid business email address.' });
    return;
  }

  const record: StoredSubmission = {
    referenceId: generateReferenceId('GME-RFQ'),
    submissionType: 'quote',
    createdAt: new Date().toISOString(),
    fullName,
    companyName,
    email,
    phone,
    country,
    product,
    varietyOrGrade,
    requiredQuantity,
    packagingRequirements,
    destinationCountryOrPort: destinationPort,
    preferredIncoterm,
    message,
    customSpecs,
    webhookDispatched: false,
  };

  try {
    record.webhookDispatched = await dispatchOptionalWebhook(record);
    await appendSubmission(record);
    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      storedOnServer: true,
      emailRelayDispatched: record.webhookDispatched,
    });
  } catch {
    res.status(500).json({
      error: 'Unable to record your quotation request right now. Please reach us directly via email or WhatsApp.',
    });
  }
});

async function startServer(): Promise<void> {
  if (!isProduction) {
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
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Globe Meld Enterprises server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
