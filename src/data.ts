/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import luxuryGypsum from './assets/images/luxury_gypsum_ceiling_1783013145776.jpg';
import bedroomPop from './assets/images/bedroom_pop_ceiling_1783013159977.jpg';
import officeGrid from './assets/images/office_grid_ceiling_1783013175374.jpg';

import { CeilingService, PortfolioItem } from './types';

export const services: CeilingService[] = [
  {
    id: 'gypsum',
    title: 'Gypsum False Ceiling',
    description: 'Ultra-smooth, seamless finish ceilings utilizing premium lightweight Saint-Gobain Gyproc plasterboards. Excellent thermal insulation and flame-retardant properties.',
    image: luxuryGypsum,
    features: [
      'Perfectly seamless and smooth joint finish',
      'High thermal and sound insulation',
      'Quick installation process',
      'Fire-resistant properties'
    ],
    materials: ['Saint-Gobain Gyproc board', 'G.I. metal framework', 'Joint filler', 'Fiber glass tape'],
    avgPricePerSqFt: 95,
    durability: '15+ Years',
    bestFor: 'Living Rooms, Luxury Bedrooms, Main Lobbies'
  },
  {
    id: 'pop',
    title: 'POP (Plaster of Paris) Ceiling',
    description: 'Highly craftable and custom-molded designs. POP allows for exquisite curves, complex shapes, double tray details, and ornamental floral borders.',
    image: bedroomPop,
    features: [
      'High design flexibility for curves and custom shapes',
      'Extremely durable and crack-resistant when set',
      'No visible seams or joints',
      'Adds a luxurious, hand-crafted feel'
    ],
    materials: ['Premium POP powder', 'Mesh binding', 'Reinforced G.I. channels', 'Primer coating'],
    avgPricePerSqFt: 110,
    durability: '20+ Years',
    bestFor: 'Decorative Accent Ceilings, Custom Tray Designs, Master Bedrooms'
  },
  {
    id: 'pvc',
    title: 'PVC Ceiling Panels',
    description: '100% waterproof, termite-proof, and low-maintenance panels available in wood, laminate, and textured styles. Best for areas with moisture.',
    image: 'https://images.unsplash.com/photo-1615529182906-134d823c1357?auto=format&fit=crop&q=80&w=800',
    features: [
      '100% waterproof and moisture-proof',
      'Termite and pest-proof',
      'No painting or finishing required',
      'Zero maintenance, easy to wipe clean'
    ],
    materials: ['Interlocking PVC hollow core profiles', 'Anodized aluminum edge trims', 'Premium heavy duty adhesive'],
    avgPricePerSqFt: 85,
    durability: '12+ Years',
    bestFor: 'Kitchens, Bathrooms, Balconies, Commercial Stores'
  },
  {
    id: 'grid',
    title: 'Modular Grid Ceiling',
    description: 'Functional, 2x2 lay-in acoustic or metal tile systems with pre-finished grids. Provides instant ceiling void access for wiring and HVAC maintenance.',
    image: officeGrid,
    features: [
      'Extremely easy to access structural void',
      'Excellent acoustic damping / noise reduction',
      'Pre-finished tiles for zero-delay installations',
      'Uniform neat grids with structural integrity'
    ],
    materials: ['Acoustic mineral fiber tiles / metal panels', 'Powder-coated T-grid framework', 'Suspension rods'],
    avgPricePerSqFt: 75,
    durability: '10+ Years',
    bestFor: 'Corporate Offices, Conference Rooms, IT Server Rooms, Schools'
  },
  {
    id: 'led-lighting',
    title: 'LED Ceiling Lighting',
    description: 'Strategic lighting design featuring ambient LED strip coves, direct downlights, smart RGB controllers, and profile tracks to accentuate geometric layouts.',
    image: 'https://images.unsplash.com/photo-1565538810643-b5abd7c5c39c?auto=format&fit=crop&q=80&w=800',
    features: [
      'Dimmable dynamic ambient glow options',
      'Extremely energy efficient long-lasting chips',
      'Accent coves that make rooms feel double-height',
      'Smart home and voice integration support'
    ],
    materials: ['COB strip lights', 'High-power LED downlights', 'Aluminium profile diffusers', 'MeanWell SMPS drivers'],
    avgPricePerSqFt: 45,
    durability: '50,000 Working Hours',
    bestFor: 'Accent lighting for Gypsum and POP trays, Modern Dining'
  }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Modern Minimalist Living Room',
    category: 'Gypsum',
    image: luxuryGypsum,
    description: 'Double tray ceiling with warm white concealed LED cove lighting and central spotlight patterns.'
  },
  {
    id: 'p2',
    title: 'Royal Master Bedroom',
    category: 'POP',
    image: bedroomPop,
    description: 'Circular central custom POP mold with perimeter light slots and luxury bronze finish tracks.'
  },
  {
    id: 'p3',
    title: 'Executive Conference Room',
    category: 'Grid',
    image: officeGrid,
    description: 'Professional linear light-integrated modular mineral fiber acoustic tiles for peak voice clarity.'
  },
  {
    id: 'p4',
    title: 'Elegant Kitchen Ceiling',
    category: 'PVC',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    description: 'Water-resistant PVC wooden-textured interlocking ceiling boards with recessed rust-proof slim downlights.'
  },
  {
    id: 'p5',
    title: 'High-Lobby Architectural Tray',
    category: 'Gypsum',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800',
    description: 'Architectural dynamic hanging ceiling with perimeter glass bead diffusers and smart automation panels.'
  },
  {
    id: 'p6',
    title: 'Premium Home Theatre Concept',
    category: 'POP',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    description: 'Starry-night optic fiber integration on dark-painted acoustics bordered with POP molding.'
  }
];

export const faqs = [
  {
    q: 'How long does it take to install a false ceiling for a standard room?',
    a: 'For a standard 12x12 room, installation of Gypsum or PVC false ceiling takes approximately 2 to 4 days, which includes metal framework suspension, boarding, taping, filling, and final sanding/finishing.'
  },
  {
    q: 'What is the main difference between Gypsum and POP false ceilings?',
    a: 'Gypsum comes as pre-manufactured boards that are mounted and finished seamlessly, leading to quick, clean installation. Plaster of Paris (POP) is a powder mixed on-site, requiring hand-crafting on a metal mesh, which allows for custom curved structures but takes longer and is more labor-intensive.'
  },
  {
    q: 'Are PVC ceilings safe and durable for bathrooms and kitchens?',
    a: 'Yes! PVC (Polyvinyl Chloride) ceiling panels are 100% waterproof, rot-proof, and steam-proof, making them the absolute best and most maintenance-free ceiling material for wet areas like bathrooms, kitchens, and open balconies.'
  },
  {
    q: 'Does a false ceiling decrease the height of the room?',
    a: 'Yes, false ceilings require space for the metal channels and lighting. Typically, they lower the room height by about 4 to 6 inches. If your room already has low ceilings (less than 8.5 feet), we recommend slim perimeter borders instead of full drop-ceilings.'
  },
  {
    q: 'Do you provide a warranty on your installations?',
    a: 'Yes, F K False Ceiling Decorators provides a 5-year warranty on our structural metal suspensions and gypsum workmanship. We only use certified premium materials like Saint-Gobain Gyproc plasterboards and heavy gauge G.I. channels.'
  },
  {
    q: 'Can you install false ceilings over existing wiring or AC ducting?',
    a: 'Absolutely. One of the main advantages of a false ceiling is to elegant conceal clutter. We coordinate with electricians and HVAC contractors to cleanly route cables, copper pipes, and AC ducts inside the structural ceiling void, with neat cutout access hatches.'
  }
];

export const designTemplates = [
  {
    name: 'Circular Glow Tray',
    description: 'An elegant circular recessed tray centered in the room. Accentuates hanging chandeliers and projects a wide circular halo.',
    lights: 'LED Strips inside circular rim + 4 peripheral COB spots',
    complexity: 'High (POP Recommended)'
  },
  {
    name: 'Double Layer Architectural Steps',
    description: 'Multi-level rectangular drops framing the walls. Creates deep geometric dimensions and height illusion.',
    lights: 'Dual-circuit LED strip channels + 8 central recessed panels',
    complexity: 'Medium-High (Gypsum/POP)'
  },
  {
    name: 'Wooden Acoustic Rafter Blend',
    description: 'A blend of gypsum drywalls with horizontal wood-finished PVC boards or rafters. Adds warm organic texture.',
    lights: 'Track light spot bars + subtle warm LED cove',
    complexity: 'Medium (Gypsum + PVC Rafters)'
  },
  {
    name: 'Perimeter Slim Floating Border',
    description: 'A minimal perimeter board running along the walls with a hollow back. Keeps the central ceiling untouched.',
    lights: 'Concealed LED strip casting a beautiful drop shadow effect',
    complexity: 'Easy (Quick Installation)'
  }
];
