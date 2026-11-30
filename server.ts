import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  calculateInstantQuote,
  type QuoteRequestInput,
  type ServiceTierId,
  type CadenceId,
  type AddOnId,
} from './src/lib/quotation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface BookingRecord {
  reference: string;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    streetAddress: string;
    preferredDate: string;
    timeWindow: string;
    notes: string;
  };
  quoteInput: QuoteRequestInput;
  quoteSummary: ReturnType<typeof calculateInstantQuote>;
}

interface ContactRecord {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  spaceType: string;
  message: string;
}

const bookingsStore: BookingRecord[] = [];
const contactsStore: ContactRecord[] = [];

const VALID_TIERS: ServiceTierId[] = [
  'standard',
  'deep',
  'commercial',
  'post_renovation',
  'move_turnover',
];
const VALID_CADENCES: CadenceId[] = ['one_time', 'monthly', 'bi_weekly', 'weekly'];
const VALID_ADDONS: AddOnId[] = [
  'interior_glass',
  'stone_honing',
  'appliance_detail',
  'upholstery_steam',
  'hepa_sweep',
  'linen_turnover',
];

function sanitizeQuoteInput(body: Record<string, unknown>): QuoteRequestInput {
  const serviceTier = VALID_TIERS.includes(body.serviceTier as ServiceTierId)
    ? (body.serviceTier as ServiceTierId)
    : 'standard';
  const cadence = VALID_CADENCES.includes(body.cadence as CadenceId)
    ? (body.cadence as CadenceId)
    : 'one_time';
  const rawAddOns = Array.isArray(body.addOns) ? body.addOns : [];
  const addOns = rawAddOns.filter((id): id is AddOnId =>
    VALID_ADDONS.includes(id as AddOnId)
  );

  const preferredSpecialist =
    typeof body.preferredSpecialist === 'string'
      ? body.preferredSpecialist.trim().slice(0, 80)
      : undefined;

  return {
    serviceTier,
    squareFeet: Math.min(Math.max(Number(body.squareFeet) || 1200, 400), 6000),
    bedroomsOrZones: Math.min(Math.max(Number(body.bedroomsOrZones) || 2, 0), 10),
    bathrooms: Math.min(Math.max(Number(body.bathrooms) || 2, 1), 8),
    cadence,
    addOns,
    ecoBotanicalUpgrade: Boolean(body.ecoBotanicalUpgrade),
    ...(preferredSpecialist ? { preferredSpecialist } : {}),
  };
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.post('/api/quote/calculate', (req, res) => {
    const input = sanitizeQuoteInput(req.body ?? {});
    const breakdown = calculateInstantQuote(input);
    res.json({ input, breakdown });
  });

  app.post('/api/bookings', (req, res) => {
    const body = req.body ?? {};
    const customer = body.customer ?? {};

    const fullName = String(customer.fullName ?? '').trim();
    const email = String(customer.email ?? '').trim();
    const phone = String(customer.phone ?? '').trim();
    const streetAddress = String(customer.streetAddress ?? '').trim();
    const preferredDate = String(customer.preferredDate ?? '').trim();
    const timeWindow = String(customer.timeWindow ?? '09:00 – 12:00').trim();
    const notes = String(customer.notes ?? '').trim().slice(0, 500);

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }
    if (streetAddress.length < 5) {
      res.status(400).json({ error: 'Please provide the service street address.' });
      return;
    }
    if (!preferredDate) {
      res.status(400).json({ error: 'Please choose a preferred service date.' });
      return;
    }

    const quoteInput = sanitizeQuoteInput(body.quoteInput ?? {});
    const quoteSummary = calculateInstantQuote(quoteInput);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const reference = `LST-${new Date().getFullYear()}-${randomCode}`;

    const record: BookingRecord = {
      reference,
      createdAt: new Date().toISOString(),
      customer: {
        fullName,
        email,
        phone,
        streetAddress,
        preferredDate,
        timeWindow,
        notes,
      },
      quoteInput,
      quoteSummary,
    };

    bookingsStore.unshift(record);
    res.status(201).json(record);
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body ?? {};
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const spaceType = String(body.spaceType ?? 'Residential').trim();
    const message = String(body.message ?? '').trim();

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ error: 'Please share at least a brief note about your space.' });
      return;
    }

    const record: ContactRecord = {
      id: `INQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      name,
      email,
      spaceType,
      message,
    };

    contactsStore.unshift(record);
    res.status(201).json({
      id: record.id,
      message: 'Inquiry received by our dispatch desk. Expect a reply within 2 business hours.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Luster server listening on port ${port}`);
  });
}

startServer();
