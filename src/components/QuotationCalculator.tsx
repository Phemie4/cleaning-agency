import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  ADDON_OPTIONS,
  CADENCE_OPTIONS,
  SERVICE_TIERS,
  calculateInstantQuote,
  type AddOnId,
  type CadenceId,
  type QuoteBreakdown,
  type QuoteRequestInput,
  type ServiceTierId,
} from '../lib/quotation';

interface QuotationCalculatorProps {
  selectedTier: ServiceTierId;
  onTierChange: (tier: ServiceTierId) => void;
  preferredSpecialist?: string | null;
  onClearSpecialist?: () => void;
}

interface BookingReceipt {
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
  quoteInput?: QuoteRequestInput;
  quoteSummary: QuoteBreakdown;
}

const SQFT_PRESETS = [
  { label: 'Studio · 650 sq ft', value: 650, rooms: 1, baths: 1 },
  { label: '2-Bed · 1,250 sq ft', value: 1250, rooms: 2, baths: 2 },
  { label: 'Loft · 2,100 sq ft', value: 2100, rooms: 3, baths: 2 },
  { label: 'Full Floor · 3,600 sq ft', value: 3600, rooms: 5, baths: 4 },
];

const TIME_WINDOWS = [
  '08:00 – 10:00 (Morning)',
  '10:30 – 13:00 (Midday)',
  '14:00 – 16:30 (Afternoon)',
  '18:30 – 21:00 (After-Hours)',
];

function getDefaultFutureDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().split('T')[0];
}

export function QuotationCalculator({
  selectedTier,
  onTierChange,
  preferredSpecialist,
  onClearSpecialist,
}: QuotationCalculatorProps) {
  const [squareFeet, setSquareFeet] = useState<number>(1400);
  const [bedroomsOrZones, setBedroomsOrZones] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [cadence, setCadence] = useState<CadenceId>('bi_weekly');
  const [addOns, setAddOns] = useState<AddOnId[]>(['stone_honing']);
  const [ecoBotanicalUpgrade, setEcoBotanicalUpgrade] = useState<boolean>(true);

  const [serverQuote, setServerQuote] = useState<QuoteBreakdown | null>(null);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  // Booking drawer state inside the ledger panel
  const [bookingStep, setBookingStep] = useState<'summary' | 'form' | 'confirmed'>('summary');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState(getDefaultFutureDate);
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const quoteInput: QuoteRequestInput = useMemo(
    () => ({
      serviceTier: selectedTier,
      squareFeet,
      bedroomsOrZones,
      bathrooms,
      cadence,
      addOns,
      ecoBotanicalUpgrade,
      ...(preferredSpecialist ? { preferredSpecialist } : {}),
    }),
    [
      selectedTier,
      squareFeet,
      bedroomsOrZones,
      bathrooms,
      cadence,
      addOns,
      ecoBotanicalUpgrade,
      preferredSpecialist,
    ]
  );

  const instantQuote = useMemo(() => calculateInstantQuote(quoteInput), [quoteInput]);
  const activeQuote = serverQuote ?? instantQuote;

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/quote/calculate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(quoteInput),
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.breakdown) {
            setServerQuote(data.breakdown);
          }
        }
      } catch {
        // Fallback smoothly to deterministic client calculation if aborted/offline
      }
    }, 140);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [quoteInput]);

  const toggleAddOn = (id: AddOnId) => {
    setAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPreset = (preset: (typeof SQFT_PRESETS)[number]) => {
    setSquareFeet(preset.value);
    setBedroomsOrZones(preset.rooms);
    setBathrooms(preset.baths);
  };

  const handleReset = () => {
    onTierChange('standard');
    setSquareFeet(1400);
    setBedroomsOrZones(2);
    setBathrooms(2);
    setCadence('bi_weekly');
    setAddOns([]);
    setEcoBotanicalUpgrade(true);
    setBookingStep('summary');
    setFormError(null);
  };

  const handleCopySummary = async () => {
    const lines = [
      `LUSTER INSTANT QUOTATION`,
      `Service: ${activeQuote.serviceLabel} (${activeQuote.cadenceLabel})`,
      `Area: ${squareFeet.toLocaleString()} sq ft · ${bedroomsOrZones} Zones · ${bathrooms} Baths`,
      `Crew & Duration: ${activeQuote.crewSize} Specialist(s) · ~${activeQuote.estimatedHours} hrs`,
      `Subtotal: $${activeQuote.subtotal}`,
      activeQuote.discountAmount > 0
        ? `Cadence Discount (${Math.round(activeQuote.discountRate * 100)}%): -$${activeQuote.discountAmount}`
        : null,
      `Estimated Total: $${activeQuote.totalPrice}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please provide a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a reachable phone number.');
      return;
    }
    if (streetAddress.trim().length < 5) {
      setFormError('Please enter the full service street address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quoteInput,
          customer: {
            fullName,
            email,
            phone,
            streetAddress,
            preferredDate,
            timeWindow,
            notes,
          },
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setFormError(payload.error || 'Unable to confirm booking. Please review your details.');
        return;
      }

      setReceipt(payload);
      setBookingStep('confirmed');
    } catch {
      setFormError('Network interruption while reserving your slot. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      className="py-14 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#666666] mb-3">
              Automated Pricing &amp; Scheduling
            </p>
            <h1 className="font-[Manrope] font-extrabold text-[#111111] text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.03em] [text-wrap:balance]">
              Instant quote &amp;{' '}
              <span className="highlight-mark">booking.</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-[15px] text-[#666666] max-w-[36ch]">
              Transparent room-by-room calculation with locked pricing—no walk-through required.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#111111]/15 bg-white text-[13px] font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Reset calculator"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* 12-Col Calculator Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Columns: Configurator */}
          <div className="lg:col-span-7 bg-white border border-[#111111]/12 p-6 sm:p-8 lg:p-10 flex flex-col gap-10">
            {/* Step 1: Service Tier */}
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-[Manrope] font-bold text-[18px] text-[#111111]">
                  01. Select cleaning discipline
                </h3>
                <span className="text-[13px] text-[#666666]">Required</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {SERVICE_TIERS.map((tier) => {
                  const active = selectedTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onTierChange(tier.id)}
                      className={`text-left p-4 border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2 ${
                        active
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-[#F8F8F5] text-[#111111] border-[#111111]/12 hover:border-[#111111]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-[Manrope] font-bold text-[15px] leading-tight">
                          {tier.label}
                        </span>
                        {active && (
                          <span className="w-2.5 h-2.5 bg-[#FFD91A] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <span
                        className={`text-[13px] leading-[1.45] ${
                          active ? 'text-white/75' : 'text-[#666666]'
                        }`}
                      >
                        {tier.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Property Dimensions */}
            <div className="pt-8 border-t border-[#111111]/10">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
                <h3 className="font-[Manrope] font-bold text-[18px] text-[#111111]">
                  02. Space dimensions
                </h3>
                <div className="font-mono text-[22px] font-medium text-[#111111] tabular-nums">
                  {squareFeet.toLocaleString()} <span className="text-[14px] text-[#666666]">sq ft</span>
                </div>
              </div>

              <label htmlFor="sqft-range" className="sr-only">
                Property square footage
              </label>
              <input
                id="sqft-range"
                type="range"
                min={400}
                max={6000}
                step={50}
                value={squareFeet}
                onChange={(e) => setSquareFeet(Number(e.target.value))}
                className="luster-slider"
              />
              <div className="flex justify-between text-[12px] font-mono text-[#666666] mt-2 tabular-nums">
                <span>400 sq ft</span>
                <span>3,200 sq ft</span>
                <span>6,000 sq ft</span>
              </div>

              {/* Quick Floorplan Presets */}
              <div className="mt-4 flex flex-wrap gap-2">
                {SQFT_PRESETS.map((preset) => {
                  const isMatch = squareFeet === preset.value;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`px-3.5 py-2 text-[13px] font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isMatch
                          ? 'bg-[#FFD91A] border-[#FFD91A] text-[#111111]'
                          : 'bg-white border-[#111111]/15 text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Bedrooms / Zones & Bathrooms Steppers */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-4 border border-[#111111]/12 bg-[#F8F8F5] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[14px] font-semibold text-[#111111]">
                      {selectedTier === 'commercial' ? 'Work Zones / Offices' : 'Bedrooms / Rooms'}
                    </div>
                    <div className="text-[12px] text-[#666666]">
                      Private rooms or closed bays
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setBedroomsOrZones((v) => Math.max(0, v - 1))}
                      disabled={bedroomsOrZones <= 0}
                      aria-label="Decrease bedrooms or zones"
                      className="w-11 h-11 rounded-full border border-[#111111]/15 bg-white flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-mono text-[17px] font-medium tabular-nums">
                      {bedroomsOrZones}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBedroomsOrZones((v) => Math.min(10, v + 1))}
                      disabled={bedroomsOrZones >= 10}
                      aria-label="Increase bedrooms or zones"
                      className="w-11 h-11 rounded-full border border-[#111111]/15 bg-white flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-4 border border-[#111111]/12 bg-[#F8F8F5] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[14px] font-semibold text-[#111111]">Bathrooms</div>
                    <div className="text-[12px] text-[#666666]">
                      Full baths & powder rooms
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setBathrooms((v) => Math.max(1, v - 1))}
                      disabled={bathrooms <= 1}
                      aria-label="Decrease bathrooms"
                      className="w-11 h-11 rounded-full border border-[#111111]/15 bg-white flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-mono text-[17px] font-medium tabular-nums">
                      {bathrooms}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBathrooms((v) => Math.min(8, v + 1))}
                      disabled={bathrooms >= 8}
                      aria-label="Increase bathrooms"
                      className="w-11 h-11 rounded-full border border-[#111111]/15 bg-white flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Visit Cadence */}
            <div className="pt-8 border-t border-[#111111]/10">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-[Manrope] font-bold text-[18px] text-[#111111]">
                  03. Service cadence
                </h3>
                <span className="text-[13px] text-[#666666]">Recurring visits unlock lower rates</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CADENCE_OPTIONS.map((option) => {
                  const active = cadence === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setCadence(option.id)}
                      className={`p-3.5 border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-[#F8F8F5] text-[#111111] border-[#111111]/12 hover:border-[#111111]/40'
                      }`}
                    >
                      <div className="font-[Manrope] font-bold text-[14px] whitespace-nowrap">
                        {option.label}
                      </div>
                      <div
                        className={`mt-1 text-[12px] font-medium ${
                          active
                            ? 'text-[#FFD91A]'
                            : option.discountRate > 0
                            ? 'text-[#111111]'
                            : 'text-[#666666]'
                        }`}
                      >
                        {option.badgeText}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Specialized Add-ons */}
            <div className="pt-8 border-t border-[#111111]/10">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h3 className="font-[Manrope] font-bold text-[18px] text-[#111111]">
                  04. Optional extra services
                </h3>
                <span className="text-[13px] text-[#666666]">Add what your space needs</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADDON_OPTIONS.map((addon) => {
                  const checked = addOns.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      aria-pressed={checked}
                      className={`p-4 border text-left transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        checked
                          ? 'bg-[#FFFDF0] border-[#111111]'
                          : 'bg-[#F8F8F5] border-[#111111]/12 hover:border-[#111111]/40'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-[14px] text-[#111111]">
                          {addon.label}
                        </div>
                        <div className="mt-1 text-[13px] leading-[1.45] text-[#666666]">
                          {addon.description}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="font-mono text-[13px] font-medium text-[#111111] tabular-nums">
                          +${addon.price}
                        </span>
                        <span
                          className={`w-5 h-5 border flex items-center justify-center ${
                            checked
                              ? 'bg-[#FFD91A] border-[#111111] text-[#111111]'
                              : 'bg-white border-[#111111]/25'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Botanical Unscented Formulation Toggle */}
              <div className="mt-4 p-4 border border-[#111111]/12 bg-[#F8F8F5] flex items-center justify-between gap-4">
                <div>
                  <div className="text-[14px] font-semibold text-[#111111]">
                    Fragrance-Free Sensitive Home Kit (+$24)
                  </div>
                  <div className="text-[13px] text-[#666666]">
                    Zero artificial scents—ideal for babies, pets, allergies, and clinics
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={ecoBotanicalUpgrade}
                  onClick={() => setEcoBotanicalUpgrade((prev) => !prev)}
                  className={`relative w-12 h-7 rounded-full transition-colors shrink-0 cursor-pointer ${
                    ecoBotanicalUpgrade ? 'bg-[#111111]' : 'bg-[#111111]/20'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full transition-transform ${
                      ecoBotanicalUpgrade
                        ? 'translate-x-6 bg-[#FFD91A]'
                        : 'translate-x-1 bg-white'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Sticky Editorial Quote Ledger & Booking Flow */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#111111]/15 p-6 sm:p-8">
            {bookingStep === 'confirmed' && receipt ? (
              <div className="flex flex-col gap-6">
                <div className="pb-5 border-b border-[#111111]/10">
                  <span className="inline-block bg-[#FFD91A] text-[#111111] text-[12px] font-semibold px-2.5 py-1 mb-3">
                    Reservation Confirmed
                  </span>
                  <h3 className="font-[Manrope] font-extrabold text-[26px] tracking-[-0.02em] text-[#111111]">
                    Dispatch scheduled.
                  </h3>
                  <p className="mt-2 text-[14px] text-[#666666]">
                    Confirmation sent to <span className="text-[#111111] font-medium">{receipt.customer.email}</span>.
                  </p>
                </div>

                <div className="space-y-3 text-[14px]">
                  <div className="flex justify-between py-2 border-b border-[#111111]/8">
                    <span className="text-[#666666]">Reference ID</span>
                    <span className="font-mono font-medium text-[#111111] tabular-nums">
                      {receipt.reference}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#111111]/8">
                    <span className="text-[#666666]">Client</span>
                    <span className="font-medium text-[#111111]">{receipt.customer.fullName}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#111111]/8">
                    <span className="text-[#666666]">Address</span>
                    <span className="font-medium text-[#111111] text-right max-w-[24ch]">
                      {receipt.customer.streetAddress}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#111111]/8">
                    <span className="text-[#666666]">Date & Window</span>
                    <span className="font-medium text-[#111111] text-right">
                      {receipt.customer.preferredDate} · {receipt.customer.timeWindow}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#111111]/8">
                    <span className="text-[#666666]">Scope</span>
                    <span className="font-medium text-[#111111]">
                      {receipt.quoteSummary.serviceLabel} ({receipt.quoteSummary.cadenceLabel})
                    </span>
                  </div>
                  {receipt.quoteInput?.preferredSpecialist && (
                    <div className="flex justify-between py-2 border-b border-[#111111]/8">
                      <span className="text-[#666666]">Assigned Lead</span>
                      <span className="font-medium text-[#111111]">
                        {receipt.quoteInput.preferredSpecialist}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between pt-3 items-baseline">
                    <span className="font-[Manrope] font-bold text-[16px] text-[#111111]">
                      Locked Rate
                    </span>
                    <span className="font-mono font-medium text-[28px] text-[#111111] tabular-nums">
                      ${receipt.quoteSummary.totalPrice}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBookingStep('summary');
                    setReceipt(null);
                  }}
                  className="w-full py-3.5 px-5 rounded-full border border-[#111111] text-[#111111] text-[14px] font-semibold hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  Create Another Quotation
                </button>
              </div>
            ) : bookingStep === 'form' ? (
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4" noValidate>
                <div className="flex items-center justify-between pb-4 border-b border-[#111111]/10">
                  <div>
                    <h3 className="font-[Manrope] font-bold text-[20px] text-[#111111]">
                      Reserve your crew
                    </h3>
                    <p className="text-[13px] text-[#666666]">
                      Locked total:{' '}
                      <span className="font-mono font-medium text-[#111111] tabular-nums">
                        ${activeQuote.totalPrice}
                      </span>{' '}
                      · {activeQuote.serviceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingStep('summary');
                      setFormError(null);
                    }}
                    className="text-[13px] font-medium text-[#666666] underline underline-offset-4 hover:text-[#111111] cursor-pointer"
                  >
                    Back to summary
                  </button>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#FFF5F5] border border-[#C53030]/35 text-[13px] text-[#9B2C2C] font-medium"
                  >
                    Error: {formError}
                  </div>
                )}

                <div>
                  <label htmlFor="bk-name" className="block text-[13px] font-medium text-[#111111] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Maya Lin"
                    className="w-full px-3.5 py-2.5 border border-[#111111]/20 bg-[#F8F8F5] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="bk-email" className="block text-[13px] font-medium text-[#111111] mb-1.5">
                      Email
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="maya@studio.com"
                      className="w-full px-3.5 py-2.5 border border-[#111111]/20 bg-[#F8F8F5] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="block text-[13px] font-medium text-[#111111] mb-1.5">
                      Phone
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(212) 555-0148"
                      className="w-full px-3.5 py-2.5 border border-[#111111]/20 bg-[#F8F8F5] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-address" className="block text-[13px] font-medium text-[#111111] mb-1.5">
                    Service Street Address & Unit
                  </label>
                  <input
                    id="bk-address"
                    type="text"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="428 Mercer St, Loft 4B"
                    className="w-full px-3.5 py-2.5 border border-[#111111]/20 bg-[#F8F8F5] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="bk-date" className="block text-[13px] font-medium text-[#111111] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      required
                      min={getDefaultFutureDate()}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#111111]/20 bg-[#F8F8F5] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-window" className="block text-[13px] font-medium text-[#111111] mb-1.5">
                      Arrival Window
                    </label>
                    <select
                      id="bk-window"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#111111]/20 bg-[#F8F8F5] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white"
                    >
                      {TIME_WINDOWS.map((win) => (
                        <option key={win} value={win}>
                          {win}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-[13px] font-medium text-[#111111] mb-1.5">
                    Surface or Entry Notes (Optional)
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Gate code, pets at home, or areas needing extra attention..."
                    className="w-full px-3.5 py-2.5 border border-[#111111]/20 bg-[#F8F8F5] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full py-3.5 px-6 rounded-full bg-[#111111] text-white text-[15px] font-semibold hover:bg-[#FFD91A] hover:text-[#111111] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Confirming Reservation...' : `Confirm Booking · $${activeQuote.totalPrice}`}
                </button>
              </form>
            ) : (
              <div>
                {/* Ledger Header */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#111111]/10">
                  <div>
                    <div className="text-[12px] font-medium text-[#666666]">
                      Live Quotation Ledger
                    </div>
                    <h3 className="mt-1 font-[Manrope] font-bold text-[22px] tracking-[-0.02em] text-[#111111]">
                      {activeQuote.serviceLabel}
                    </h3>
                    <div className="mt-1 text-[13px] text-[#666666]">
                      {activeQuote.cadenceLabel} · {squareFeet.toLocaleString()} sq ft · {bedroomsOrZones} Zones · {bathrooms} Baths
                    </div>
                    {preferredSpecialist && (
                      <div className="mt-2.5 flex items-center gap-2 text-[12px] text-[#111111]">
                        <span className="bg-[#FFD91A] px-2 py-0.5 font-semibold">
                          Lead: {preferredSpecialist}
                        </span>
                        {onClearSpecialist && (
                          <button
                            type="button"
                            onClick={onClearSpecialist}
                            className="text-[#666666] underline underline-offset-2 hover:text-[#111111] cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="bg-[#FFD91A] text-[#111111] text-[12px] font-mono font-medium px-2.5 py-1 tabular-nums shrink-0">
                    ~{activeQuote.estimatedHours} hrs
                  </span>
                </div>

                {/* Itemized Line Items */}
                <div className="py-5 space-y-3 text-[14px] border-b border-[#111111]/10">
                  <div className="flex justify-between">
                    <span className="text-[#666666]">Base protocol dispatch</span>
                    <span className="font-mono text-[#111111] tabular-nums">
                      ${activeQuote.baseServiceFee}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666]">
                      Floor area ({squareFeet.toLocaleString()} sq ft)
                    </span>
                    <span className="font-mono text-[#111111] tabular-nums">
                      ${activeQuote.areaAllocationFee}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666]">
                      Rooms & bathrooms ({bedroomsOrZones} + {bathrooms})
                    </span>
                    <span className="font-mono text-[#111111] tabular-nums">
                      ${activeQuote.roomsAndBathsFee}
                    </span>
                  </div>

                  {activeQuote.itemizedAddOns.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-[#666666]">{item.label}</span>
                      <span className="font-mono text-[#111111] tabular-nums">
                        +${item.price}
                      </span>
                    </div>
                  ))}

                  {activeQuote.ecoUpgradeFee > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Fragrance-free sensitive kit</span>
                      <span className="font-mono text-[#111111] tabular-nums">
                        +${activeQuote.ecoUpgradeFee}
                      </span>
                    </div>
                  )}

                  {activeQuote.discountAmount > 0 && (
                    <div className="flex justify-between pt-2 border-t border-dashed border-[#111111]/15 font-medium">
                      <span className="text-[#111111]">
                        {activeQuote.cadenceLabel} cadence savings (
                        {Math.round(activeQuote.discountRate * 100)}%)
                      </span>
                      <span className="font-mono text-[#111111] tabular-nums">
                        −${activeQuote.discountAmount}
                      </span>
                    </div>
                  )}
                </div>

                {/* Estimated Crew & Total */}
                <div className="py-6">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className="font-[Manrope] font-bold text-[15px] text-[#111111]">
                        Estimated Total
                      </div>
                      <div className="text-[13px] text-[#666666]">
                        {activeQuote.crewSize} vetted specialist
                        {activeQuote.crewSize > 1 ? 's' : ''} · Supplies included
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-[Manrope] font-extrabold text-[42px] leading-none tracking-[-0.03em] text-[#111111] tabular-nums">
                        ${activeQuote.totalPrice}
                      </div>
                      <div className="mt-1 text-[12px] text-[#666666]">
                        {cadence === 'one_time' ? 'Single visit rate' : 'Per scheduled visit'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setBookingStep('form')}
                    className="w-full py-3.5 px-6 rounded-full bg-[#111111] text-white text-[15px] font-semibold hover:bg-[#FFD91A] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    Book This Instant Quote
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full py-3 px-5 rounded-full border border-[#111111]/15 bg-[#F8F8F5] text-[#111111] text-[13px] font-semibold hover:border-[#111111] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Quote Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Breakdown to Clipboard</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
