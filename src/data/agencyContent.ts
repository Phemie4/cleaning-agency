import type { ServiceTierId } from '../lib/quotation';

export interface ExpertiseDiscipline {
  number: string;
  id: ServiceTierId;
  title: string;
  summary: string;
  deliverables: string[];
  recommendedFrequency: string;
}

export interface BlogArticle {
  slug: string;
  category: 'Home Care' | 'Office Hygiene' | 'Safe Chemistry';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  body: string[];
}

export interface TeamSpecialist {
  id: string;
  name: string;
  role: string;
  specialtyTier: ServiceTierId;
  specialtyLabel: string;
  experienceYears: number;
  completedSpaces: number;
  portrait: string;
  bio: string;
  languages: string;
}

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_architectural_living_1796051957539.jpg',
  heroMarble: '/src/assets/images/hero_marble_detail_1796051958178.jpg',
  expertiseKitchen: '/src/assets/images/expertise_kitchen_stone_1796051958653.jpg',
  aboutTools: '/src/assets/images/about_studio_tools_1796051958812.jpg',
  blogTerrazzo: '/src/assets/images/blog_terrazzo_care_1796051959647.jpg',
  blogWorkspace: '/src/assets/images/blog_workspace_clarity_1796051960332.jpg',
  teamElena: '/src/assets/images/team_elena_rostova_1796052597828.jpg',
  teamMarcus: '/src/assets/images/team_marcus_chen_1796052596509.jpg',
  teamAmara: '/src/assets/images/team_amara_osei_1796052597620.jpg',
  teamDavid: '/src/assets/images/team_david_novak_1796052598139.jpg',
  teamSofia: '/src/assets/images/team_sofia_morales_1796052598853.jpg',
  teamThomas: '/src/assets/images/team_thomas_bennett_1796052598387.jpg',
} as const;

export const TEAM_SPECIALISTS: TeamSpecialist[] = [
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Lead Deep Clean & Surface Specialist',
    specialtyTier: 'deep',
    specialtyLabel: 'Kitchens, Baths, Tile & Deep Cleaning',
    experienceYears: 9,
    completedSpaces: 940,
    portrait: IMAGES.teamElena,
    bio: 'Expert in deep kitchen degreasing, bathroom tile restoration, and safe care for marble, quartz, and granite counters.',
    languages: 'English, Russian',
  },
  {
    id: 'marcus-chen',
    name: 'Marcus Chen',
    role: 'Post-Renovation & HEPA Lead',
    specialtyTier: 'post_renovation',
    specialtyLabel: 'Post-Remodel Dust & Residue Cleanup',
    experienceYears: 8,
    completedSpaces: 760,
    portrait: IMAGES.teamMarcus,
    bio: 'Specializes in thorough HEPA fine-dust extraction, floor scrubbing, and adhesive cleanup after home or office renovations.',
    languages: 'English, Mandarin',
  },
  {
    id: 'amara-osei',
    name: 'Amara Osei',
    role: 'Senior Home Care Lead',
    specialtyTier: 'standard',
    specialtyLabel: 'Homes, Apartments & Weekly Upkeep',
    experienceYears: 7,
    completedSpaces: 1120,
    portrait: IMAGES.teamAmara,
    bio: 'Leads recurring residential teams for busy families and professionals, keeping bedrooms, kitchens, and living rooms spotless.',
    languages: 'English, French',
  },
  {
    id: 'david-novak',
    name: 'David Novak',
    role: 'Commercial & Office Care Lead',
    specialtyTier: 'commercial',
    specialtyLabel: 'Offices, Retail Shops & Clinics',
    experienceYears: 10,
    completedSpaces: 830,
    portrait: IMAGES.teamDavid,
    bio: 'Manages after-hours and weekend teams for offices, storefronts, and clinics with streak-free glass and workstation sanitizing.',
    languages: 'English, Czech',
  },
  {
    id: 'sofia-morales',
    name: 'Sofia Morales',
    role: 'Move-Out & Upholstery Lead',
    specialtyTier: 'move_turnover',
    specialtyLabel: 'Move-In / Out & Sofa Refresh',
    experienceYears: 6,
    completedSpaces: 680,
    portrait: IMAGES.teamSofia,
    bio: 'Oversees empty-home move-out inspections, inside-cabinet detailing, and gentle steam care for sofas, rugs, and mattresses.',
    languages: 'English, Spanish',
  },
  {
    id: 'thomas-bennett',
    name: 'Thomas Bennett',
    role: 'Hardwood & Whole-Home Director',
    specialtyTier: 'standard',
    specialtyLabel: 'Hardwood Floors & Family Homes',
    experienceYears: 12,
    completedSpaces: 1290,
    portrait: IMAGES.teamThomas,
    bio: 'Twelve years leading whole-home cleaning teams with streak-free care for hardwood, laminate, and high-traffic family spaces.',
    languages: 'English',
  },
];

export const EXPERTISE_DISCIPLINES: ExpertiseDiscipline[] = [
  {
    number: '01.',
    id: 'standard',
    title: 'Homes & Apartments',
    summary:
      'Reliable weekly, bi-weekly, or monthly cleaning for houses, apartments, and condos—keeping kitchens, bathrooms, bedrooms, and living areas consistently fresh.',
    deliverables: [
      'Family- and pet-safe plant-derived cleaning solutions',
      'Color-coded cloths separating bathrooms from kitchen prep zones',
      'HEPA vacuuming and damp mopping for hardwood, tile, and carpets',
      'Same trusted cleaning team assigned to your home each visit',
    ],
    recommendedFrequency: 'Weekly or Bi-Weekly',
  },
  {
    number: '02.',
    id: 'commercial',
    title: 'Offices & Local Businesses',
    summary:
      'Dependable after-hours and weekend cleaning for offices, medical clinics, salons, and retail storefronts where a spotless space welcomes every visitor.',
    deliverables: [
      'Streak-free glass doors, display windows, and conference tables',
      'Sanitized desks, breakrooms, restrooms, and high-touch handles',
      'Flexible evening or early-morning arrival before staff arrive',
      'Fragrance-free formulas comfortable for every employee and guest',
    ],
    recommendedFrequency: 'Weekly or 3x Weekly',
  },
  {
    number: '03.',
    id: 'post_renovation',
    title: 'Post-Renovation Cleanup',
    summary:
      'Detailed drywall dust, sawdust, and paint-speck removal conducted right after remodeling, painting, or contractor work wraps up.',
    deliverables: [
      'Multi-pass True-HEPA vacuuming from ceiling trim down to floors',
      'Safe removal of painter tape residue, smudges, and window stickers',
      'Inside drawer, closet shelf, and light fixture wipe-down',
      'Vent grille, baseboard, and window sill track detailing',
    ],
    recommendedFrequency: 'Single Handover Clean',
  },
  {
    number: '04.',
    id: 'deep',
    title: 'Deep Clean & Move-In / Out',
    summary:
      'Top-to-bottom intensive scrubbing for seasonal refreshes, landlord inspections, or preparing a home for new residents.',
    deliverables: [
      'Hand-scrubbed bathroom tile grout and hard-water scale removal',
      'Inside oven, range hood filter, and refrigerator shelf detailing',
      'Baseboards, door frames, light switches, and cabinet exteriors',
      'Optional sofa steam refresh and interior window polishing',
    ],
    recommendedFrequency: 'Seasonal or Move Turnover',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'keeping-counters-and-floors-streak-free',
    category: 'Home Care',
    date: 'November 18, 2026',
    readTime: '4 min read',
    title: 'How to Clean Stone, Quartz, and Tile Without Dulling the Finish',
    excerpt:
      'Why vinegar and harsh sprays wear down kitchen counters and floors over time, and the simple pH-neutral routine our crews use daily.',
    image: IMAGES.blogTerrazzo,
    imageAlt: 'Bright freshly mopped hallway floor with clean plaster walls in morning sunlight',
    body: [
      'Many everyday DIY recipes recommend lemon juice or white vinegar for countertops and floors. While they cut grease quickly, acidic liquids slowly etch natural marble, limestone, and unsealed tile—leaving dull rings and hazy spots behind.',
      'At Luster, our home and commercial teams use neutral pH-7.0 plant-based cleaners mixed with filtered water. Because there are no harsh minerals or acids in the bottle, counters and floors dry completely clear without cloudy streaks.',
      'Before mopping any hard floor, we always dry-dust or HEPA-vacuum first to pick up grit and sand. Wiping moisture over loose grit acts like fine sandpaper and gradually scratches wood and tile finishes.',
      'A quick daily dry sweep paired with a gentle neutral damp mop once a week keeps kitchens, hallways, and entryways looking freshly finished for years.',
    ],
  },
  {
    slug: 'cleaner-air-and-focus-in-busy-offices',
    category: 'Office Hygiene',
    date: 'November 04, 2026',
    readTime: '5 min read',
    title: 'Simple Habits That Keep Offices Dust-Free and Comfortable for Teams',
    excerpt:
      'Why cleaning from ceiling vents down to desks cuts indoor dust and keeps shared workspaces noticeably fresher all week.',
    image: IMAGES.blogWorkspace,
    imageAlt: 'Clean modern open office workspace with wood desks, indoor plants, and bright windows',
    body: [
      'Shared offices collect dust fast across monitors, desk corners, breakroom counters, and high-traffic floors. Standard cleaning crews often mop floors first and wipe desks last—kicking dust right back into the room.',
      'Our commercial teams follow a strict top-to-bottom sequence. High shelves, vents, and glass partitions are dusted and wiped first using sealed HEPA vacuums before a single desk or floor is touched.',
      'We avoid heavy synthetic sprays near keyboards, screens, and shared lunch tables. Lightly dampened microfiber cloths trap fine dust cleanly without leaving sticky film or strong perfume behind.',
      'Employees walking into a clean, odor-free workspace consistently notice fewer allergies and a calmer start to the workday.',
    ],
  },
  {
    slug: 'why-plant-based-cleaners-beat-harsh-bleach',
    category: 'Safe Chemistry',
    date: 'October 22, 2026',
    readTime: '3 min read',
    title: 'Why Plant-Derived Cleaners Are Safer for Kids, Pets, and Surfaces',
    excerpt:
      'Harsh bleach fumes linger in bedrooms and fade cabinet finishes. Modern plant-based surfactants lift grease thoroughly without toxic residue.',
    body: [
      'Traditional chlorine bleach and strong ammonia cleaners became common because they are cheap—not because they belong in family kitchens, nurseries, or busy offices. Repeated use dries out wood finishes, corrodes faucets, and leaves irritating fumes in closed rooms.',
      'Plant-derived surfactants work by surrounding cooking oils and everyday grime in microscopic bubbles so a single microfiber wipe lifts dirt completely off the surface—no harsh fumes or surface corrosion required.',
      'Just as important is what stays in the air after we leave. Our unscented and gentle botanical options leave bathrooms, bedrooms, and playrooms truly fresh and safe for children and pets right away.',
    ],
  },
];
