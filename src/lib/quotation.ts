export type ServiceTierId =
  | 'standard'
  | 'deep'
  | 'commercial'
  | 'post_renovation'
  | 'move_turnover';

export type CadenceId = 'one_time' | 'monthly' | 'bi_weekly' | 'weekly';

export type AddOnId =
  | 'interior_glass'
  | 'stone_honing'
  | 'appliance_detail'
  | 'upholstery_steam'
  | 'hepa_sweep'
  | 'linen_turnover';

export interface ServiceTier {
  id: ServiceTierId;
  label: string;
  shortDesc: string;
  baseRate: number;
  sqFtRate: number;
  roomRate: number;
  bathRate: number;
  baseHours: number;
}

export interface CadenceOption {
  id: CadenceId;
  label: string;
  discountRate: number;
  badgeText: string;
}

export interface AddOnOption {
  id: AddOnId;
  label: string;
  description: string;
  price: number;
  extraHours: number;
}

export interface QuoteRequestInput {
  serviceTier: ServiceTierId;
  squareFeet: number;
  bedroomsOrZones: number;
  bathrooms: number;
  cadence: CadenceId;
  addOns: AddOnId[];
  ecoBotanicalUpgrade: boolean;
  preferredSpecialist?: string;
}

export interface QuoteBreakdown {
  serviceLabel: string;
  cadenceLabel: string;
  baseServiceFee: number;
  areaAllocationFee: number;
  roomsAndBathsFee: number;
  addOnsTotal: number;
  itemizedAddOns: Array<{ id: AddOnId; label: string; price: number }>;
  ecoUpgradeFee: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  totalPrice: number;
  estimatedHours: number;
  crewSize: number;
  recurringVisitRate: number;
}

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'standard',
    label: 'Standard Home',
    shortDesc: 'Routine dusting, vacuuming, mopping, kitchens, and baths',
    baseRate: 95,
    sqFtRate: 0.08,
    roomRate: 22,
    bathRate: 30,
    baseHours: 2.0,
  },
  {
    id: 'deep',
    label: 'Deep Clean',
    shortDesc: 'Baseboards, tile grout, vents, fixtures, and cabinet fronts',
    baseRate: 155,
    sqFtRate: 0.12,
    roomRate: 32,
    bathRate: 45,
    baseHours: 3.5,
  },
  {
    id: 'commercial',
    label: 'Office & Commercial',
    shortDesc: 'Offices, retail storefronts, clinics, and shared workspaces',
    baseRate: 145,
    sqFtRate: 0.10,
    roomRate: 26,
    bathRate: 38,
    baseHours: 3.0,
  },
  {
    id: 'post_renovation',
    label: 'Post-Renovation',
    shortDesc: 'Fine dust removal, paint specks, and sticker cleanup',
    baseRate: 240,
    sqFtRate: 0.17,
    roomRate: 42,
    bathRate: 55,
    baseHours: 4.5,
  },
  {
    id: 'move_turnover',
    label: 'Move-In / Out',
    shortDesc: 'Empty home or apartment top-to-bottom inspection clean',
    baseRate: 195,
    sqFtRate: 0.14,
    roomRate: 36,
    bathRate: 48,
    baseHours: 4.0,
  },
];

export const CADENCE_OPTIONS: CadenceOption[] = [
  { id: 'one_time', label: 'One-Time', discountRate: 0, badgeText: 'Standard' },
  { id: 'monthly', label: 'Monthly', discountRate: 0.10, badgeText: 'Save 10%' },
  { id: 'bi_weekly', label: 'Bi-Weekly', discountRate: 0.15, badgeText: 'Save 15%' },
  { id: 'weekly', label: 'Weekly', discountRate: 0.22, badgeText: 'Save 22%' },
];

export const ADDON_OPTIONS: AddOnOption[] = [
  {
    id: 'interior_glass',
    label: 'Interior Windows & Glass',
    description: 'Streak-free windows, sliding doors, and mirrors',
    price: 65,
    extraHours: 0.75,
  },
  {
    id: 'stone_honing',
    label: 'Countertop & Tile Polish',
    description: 'Safe pH-neutral buffing for stone, quartz, and tile',
    price: 95,
    extraHours: 1.0,
  },
  {
    id: 'appliance_detail',
    label: 'Inside Oven & Fridge Clean',
    description: 'Full rack degreasing, shelves, and door seals',
    price: 55,
    extraHours: 0.75,
  },
  {
    id: 'upholstery_steam',
    label: 'Sofa & Rug Steam Refresh',
    description: 'Low-moisture fabric refresh for couches and area rugs',
    price: 80,
    extraHours: 0.75,
  },
  {
    id: 'hepa_sweep',
    label: 'Air Vent & Ceiling Fan Detail',
    description: 'High-reach dust removal for vents, fans, and window tracks',
    price: 45,
    extraHours: 0.5,
  },
  {
    id: 'linen_turnover',
    label: 'Bed Linen Change & Laundry',
    description: 'Fresh sheet replacement and crisp bed making',
    price: 50,
    extraHours: 0.5,
  },
];

export function calculateInstantQuote(input: QuoteRequestInput): QuoteBreakdown {
  const tier = SERVICE_TIERS.find((t) => t.id === input.serviceTier) ?? SERVICE_TIERS[0];
  const cadence = CADENCE_OPTIONS.find((c) => c.id === input.cadence) ?? CADENCE_OPTIONS[0];

  const clampedSqFt = Math.min(Math.max(Number(input.squareFeet) || 400, 400), 6000);
  const clampedRooms = Math.min(Math.max(Number(input.bedroomsOrZones) || 0, 0), 10);
  const clampedBaths = Math.min(Math.max(Number(input.bathrooms) || 1, 1), 8);

  const baseServiceFee = tier.baseRate;
  const areaAllocationFee = Math.round(clampedSqFt * tier.sqFtRate);
  const roomsAndBathsFee = clampedRooms * tier.roomRate + clampedBaths * tier.bathRate;

  const uniqueAddOnIds = Array.from(new Set(input.addOns));
  const itemizedAddOns = uniqueAddOnIds
    .map((id) => ADDON_OPTIONS.find((a) => a.id === id))
    .filter((a): a is AddOnOption => Boolean(a))
    .map((a) => ({ id: a.id, label: a.label, price: a.price, extraHours: a.extraHours }));

  const addOnsTotal = itemizedAddOns.reduce((sum, item) => sum + item.price, 0);
  const ecoUpgradeFee = input.ecoBotanicalUpgrade ? 24 : 0;

  const subtotal = baseServiceFee + areaAllocationFee + roomsAndBathsFee + addOnsTotal + ecoUpgradeFee;
  const discountAmount = Math.round(subtotal * cadence.discountRate);
  const totalPrice = Math.max(95, subtotal - discountAmount);

  const rawHours =
    tier.baseHours +
    (clampedSqFt - 500) / 700 +
    clampedRooms * 0.35 +
    clampedBaths * 0.45 +
    itemizedAddOns.reduce((sum, item) => sum + item.extraHours, 0);

  const crewSize = rawHours >= 6.5 || clampedSqFt >= 2800 ? 3 : rawHours >= 3.8 || clampedSqFt >= 1400 ? 2 : 1;
  const estimatedHours = Math.max(1.5, Math.round((rawHours / crewSize) * 2) / 2);

  return {
    serviceLabel: tier.label,
    cadenceLabel: cadence.label,
    baseServiceFee,
    areaAllocationFee,
    roomsAndBathsFee,
    addOnsTotal,
    itemizedAddOns: itemizedAddOns.map(({ id, label, price }) => ({ id, label, price })),
    ecoUpgradeFee,
    subtotal,
    discountRate: cadence.discountRate,
    discountAmount,
    totalPrice,
    estimatedHours,
    crewSize,
    recurringVisitRate: totalPrice,
  };
}
