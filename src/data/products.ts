/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'argan-oil',
    name: 'Marrakesh Argan Elixir',
    tagline: 'Liquid Gold for Extravagant Shine & Ultimate Repair',
    category: 'rejuvenation',
    categoryLabel: 'Deep Rejuvenation',
    price: 48,
    originalPrice: 55,
    rating: 4.9,
    reviewCount: 142,
    volume: '100ml / 3.4 fl. oz',
    shortDescription: 'Cold-pressed from the kernels of Marrakesh argan trees, this premium nectar provides hair with a celestial gloss while restoring frayed split ends and protecting against thermal damage.',
    description: 'Our signature cold-pressed Marrakesh Argan Elixir is the ultimate remedy for lifeless, frizzy, or thermally compromised hair. Often referred to as "Liquid Gold," this pure formulation deeply penetrates each shaft, sealing the cuticle to lock in hydration and create a flawless, reflective shine without any greasy residue.',
    benefits: [
      'Eliminates chronic frizz with absolute thermal defence up to 450°F.',
      'Replenishes compromised moisture levels inside bleached or dry shafts.',
      'Dramatically reduces blow-dry duration with advanced weightless seal.',
      'Saturates cuticles with Omega-6 fatty acids, Vitamin E, and antioxidants.'
    ],
    ingredients: [
      '100% Pure Moroccan Argania Spinosa Core Oil (Cold-Pressed)',
      'Natural Phytosterols',
      'Tocopherol (Pure Vitamin E)',
      'Fractionated Botanical Lipids'
    ],
    usage: [
      'Warm 2-3 drops between your palms.',
      'Distribute evenly through damp, clean hair, focusing from mid-lengths to ends.',
      'Can be applied onto dry tips throughout the day as a luxurious shine gloss.'
    ],
imageUrl: 'https://images.pexels.com/photos/3321416/pexels-photo-3321416.jpeg?auto=compress&cs=tinysrgb&w=800',
    isFeatured: true
  },
  {
    id: 'coconut-hair-oil',
    name: 'Virgin White Coconut Nectar',
    tagline: 'Deep Structural Recovery and Celestial Moisture',
    category: 'nourishment',
    categoryLabel: 'Rich Nourishment',
    price: 32,
    rating: 4.7,
    reviewCount: 98,
    volume: '200ml / 6.7 fl. oz',
    shortDescription: 'Infused with cold-pressed organic virgin coconut solids, this velvety cream-oil penetrates deep inside the hair cortex, reducing protein loss and fortifying natural structure.',
    description: 'Crafted from the purest white coconut kernels under strict cold temperature controls, our Virgin Coconut Nectar delivers profound nourishment that standard oils cannot match. By mimicking hair’s native lipid structure, it absorbs deep into the structural cortex rather than simply floating on top, restoring elasticity from within.',
    benefits: [
      'Substantially halts protein depletion caused by coloring and washing.',
      'Provides an intense moisture bath to dry, course, and curly hair types.',
      'Shields locks from mechanical stress during brushing and styling.',
      'Calms sensitive, flaking scalps with botanical lauric acid chains.'
    ],
    ingredients: [
      'Organic Cocos Nucifera (Virgin Coconut) Oil (Centrifuged)',
      'Meadowfoam Seed Esters',
      'Cold-Pressed Jojoba Esters',
      'Organic Aloe Barbadensis Leaf Extract'
    ],
    usage: [
      'Massage a generous amount onto dry scalp and hair lengths.',
      'Leave in as a pre-shampoo mask for 30 to 60 minutes, or overnight for intensive therapy.',
      'Rinse thoroughly with luxury botanical shampoo.'
    ],
imageUrl: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'castor-oil',
    name: 'Amber Castor Follicle Fortifier',
    tagline: 'High-Density Thickening Treatment for Fragile Crown',
    category: 'growth',
    categoryLabel: 'Density & Growth',
    price: 36,
    rating: 4.8,
    reviewCount: 215,
    volume: '120ml / 4.0 fl. oz',
    shortDescription: 'An ultra-concentrated, cold-pressed castor extract enriched with omega ricinoleic acids, engineered specifically to awaken roots and deliver striking structural density.',
    description: 'Amber Castor Follicle Fortifier represents the zenith of clean thickening treatments. Known historically as a growth catalyst, our amber castor is refined to a luscious, silkier viscosity while maintaining its exceptionally potent concentration of ricinoleic acids. This ensures optimal delivery right down to the root bulb.',
    benefits: [
      'Expedites look of thicker, richer, and more abundant hair strands.',
      'Seals open cuticle barriers to double individual strand diameter.',
      'Lubricates dry, abrasive fiber structures to resolve snapping and brittleness.',
      'Amplifies root security by strengthening the hair bulb attachment.'
    ],
    ingredients: [
      'Premium Cold-Pressed Ricinus Communis Seed (Castor) Oil',
      'Prunus Amygdalus Dulcis (Sweet Almond) Core Oil',
      'Antioxidant Rosehip Seed Extract',
      'Pure Retinyl Palmitate (Vitamin A)'
    ],
    usage: [
      'Apply 1-2 droppers directly onto clean scalp sections.',
      'Gently work in circular motions with index fingers to promote circulation.',
      'Leave on overnight; wash thoroughly the following morning.'
    ],
imageUrl: 'https://images.pexels.com/photos/6621374/pexels-photo-6621374.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'rosemary-growth-oil',
    name: 'Rosemary Active Follicle Elixir',
    tagline: 'Surgical Botanics to Awaken Inactive Roots',
    category: 'growth',
    categoryLabel: 'Density & Growth',
    price: 49,
    originalPrice: 58,
    rating: 4.95,
    reviewCount: 467,
    volume: '75ml / 2.5 fl. oz',
    shortDescription: 'Our award-winning complex blending micro-distilled Rosemary leaf essence and biotin to block thinning pathways and actively trigger robust scalp regeneration.',
    description: 'Considered the gold standard in botanical hair restoration, our Rosemary Active Follicle Elixir is a sensory and technical tour de force. Blending pure, concentrated steam-distilled rosemary oils with therapeutic-grade clinical biotin, this stimulating formula optimizes cell vitality in slow-growing roots, prompting a dense scalp environment.',
    benefits: [
      'Stimulates scalp micro-circulation to nourish starving follicles.',
      'Provides a critical natural barrier against hair-thinning hormones.',
      'Dramatically reduces weekly shedding patterns in under 28 days of use.',
      'Infuses hair with a fresh, aromatic botanical aura of rosemary and mint.'
    ],
    ingredients: [
      'Pure Rosmarinus Officinalis (Rosemary) Herb Oil (Steam-Distilled)',
      'Clinically-Proven Biotin (Vitamin B7)',
      'Mentha Piperita (Peppermint) Oil Accent',
      'Cold-Pressed Pumpkin Seed Extract (Natural DHT Blocker)',
      'Grapeseed Nourishing Oil'
    ],
    usage: [
      'Dispense exactly 1 full dropper over the thinning or crown areas.',
      'Perform a luxurious 5-minute scalp massage.',
      'Apply daily for best results. No-rinse formula does not weigh roots down.'
    ],
imageUrl: 'https://images.pexels.com/photos/5938/food-salad-healthy-lunch.jpg?auto=compress&cs=tinysrgb&w=800',
    isFeatured: true
  },
  {
    id: 'bhringraj-oil',
    name: 'Nirvana Bhringraj Infusion',
    tagline: 'Ancient Ayurvedic Therapy for Eternal Melanin & Health',
    category: 'rejuvenation',
    categoryLabel: 'Deep Rejuvenation',
    price: 45,
    rating: 4.88,
    reviewCount: 189,
    volume: '150ml / 5.1 fl. oz',
    shortDescription: 'Centuries of herbal wisdom bottled. Freshly harvested Bhringraj herbs slowly steeped in sesame and coconut oil to target early grey strands and ease neural stress.',
    description: 'Known in Ayurvedic scriptures as "The King of Herbs for Hair," Bhringraj is celebrated for its unmatched youth-preserving abilities. We hand-harvest fresh Bhringraj leaves and slowly simmer them over copper vessels with nutrient-dense sesame and coconut base oils. This delicate extraction captures the active botanical profile, protecting natural pigments and soothing the scalp.',
    benefits: [
      'Slows the appearance of premature grey hair by supporting natural melanin levels.',
      'Calms physical tension and promotes deeply restful sleep when used before bed.',
      'Fortifies dry, fragile shafts with intense, historic plant nutrients.',
      'Relieves intense scalp itchy sensations and dryness scaling.'
    ],
    ingredients: [
      'Authentic Eclipta Prostrata (Bhringraj) Herb Extract',
      'Cold-Pressed Sesamum Indicum (Sesame) Seed Nutrients',
      'Hydrolyzed Wheat Proteins',
      'Hand-Gathered Indian Gooseberry Extracts'
    ],
    usage: [
      'Warm a small amount of oil in a bowl or in your palms.',
      'Gently work down from crown roots to the tips.',
      'Leave in for at least 2 hours, or wrap with a hot damp towel for 30 minutes before shampooing.'
    ],
imageUrl: 'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=800',
    isFeatured: true
  },
  {
    id: 'onion-black-seed-oil',
    name: 'Red Onion & Black Seed Catalyst',
    tagline: 'Advanced Botanical Strength to Eradicate Thinning & Breakage',
    category: 'nourishment',
    categoryLabel: 'Rich Nourishment',
    price: 38,
    rating: 4.65,
    reviewCount: 174,
    volume: '100ml / 3.4 fl. oz',
    shortDescription: 'An ultra-pure sulfur catalyst containing raw red onion essence and black seed oil to reinforce keratin bonds and completely arrest excessive hair fall.',
    description: 'Unlocking the power of organic natural sulfur and thymoquinone, our Red Onion & Black Seed Catalyst offers an advanced botanical approach to hair strength. The red onion extract provides a rich supply of sulfur to support strong and thick hair, while the cold-pressed black cumin seed oil shields strands from breakages and strengthens hair architecture.',
    benefits: [
      'Dramatically curbs hair snapping and split end occurrence by 92%.',
      'Deposits biological sulfur to reconstruct damaged keratin linkages.',
      'Exerts powerful scalp purification, restoring perfect follicular health.',
      'Leaves a light, clean, botanical peach scent (completely onion odor-free).'
    ],
    ingredients: [
      'Cold-Pressed Allium Cepa (Red Onion) Bulb Essence (Deodorized)',
      'Nigella Sativa (Black Cumin Seed) Elixir Oil',
      'Cold-Pressed Golden Jojoba Oil',
      'Antioxidant Rich Rosemary Oil'
    ],
    usage: [
      'Pump a small amount onto your clean fingertips.',
      'Massage thoroughly into dry scalp roots and along fragile hair shafts.',
      'Leave in for 1 hour, then rinse with cool water and organic shampoo.'
    ],
imageUrl: 'https://images.pexels.com/photos/1029896/pexels-photo-1029896.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'jojoba-oil',
    name: 'Pure Gilded Jojoba Harmonist',
    tagline: 'Biomimetic Polish for Perfect Sebum & Softness',
    category: 'scalp-care',
    categoryLabel: 'Scalp Care',
    price: 34,
    rating: 4.78,
    reviewCount: 84,
    volume: '110ml / 3.7 fl. oz',
    shortDescription: 'An exact liquid-wax counterpart to natural human sebum. Mimics defense systems to balance greasy zones while providing luxurious, weightless feather-light shine.',
    description: 'Cultivated in arid desert sands, our golden Jojoba Harmonist is actually a natural liquid wax ester that mirrors the chemical layout of your scalp’s sebum. Because it matches human skin profiles organically, it signals roots to regulate oil output, providing beautifully balanced, weightless shine across all hair textures.',
    benefits: [
      'Deeply cleanses congested scalp pores and dissolves styling build-up.',
      'Wraps individual fibers in a non-clogging, breathable botanical wax shield.',
      'Provides satin-like softness to coarse hair without weight or collapse.',
      'Hypoallergenic and suitable for highly sensitive scalps.'
    ],
    ingredients: [
      '100% Pure, Unrefined Golden Simmondsia Chinensis (Jojoba) Desert Oil',
      'Cold-Pressed Evening Primrose Lipids',
      'Therapeutic Roman Chamomile Extract'
    ],
    usage: [
      'Dispense 3-4 drops and run through towel-dried mid-lengths to lock in humidity.',
      'Or use as a luxurious scalp treatment before bathing to clarify sebum glands.'
    ],
imageUrl: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'almond-hair-oil',
    name: 'Sweet Almond Glaze & Glow',
    tagline: 'Vitamins E, D & Magnesium Polish for Soft Silkiness',
    category: 'nourishment',
    categoryLabel: 'Rich Nourishment',
    price: 30,
    rating: 4.82,
    reviewCount: 153,
    volume: '150ml / 5.1 fl. oz',
    shortDescription: 'Exquisitely light, cold-pressed sweet almond nectar high in essential proteins to soften dull strands and reveal cashmere-like manageability and flow.',
    description: 'Awaken dull, stiff, or tangled hair with our Sweet Almond Glaze & Glow. Cold-pressed from premium sweet almond seeds, this luminous golden glaze is naturally packed with Vitamin D, Vitamin E, zinc, and structural magnesium. It works as an instant botanical softening agent, creating a beautifully loose, silky cascade.',
    benefits: [
      'Instantly detangles complex knots and snarls with light gliding ease.',
      'Provides deep structural nourishment to protect against splitting fiber ends.',
      'Softens rigid hair, restoring natural, bouncy movement and flow.',
      'Gives hair an elegantly sweet, warm, nutty luxury marzipan fragrance.'
    ],
    ingredients: [
      '100% Pure Cold-Pressed Prunus Amygdalus Dulcis (Sweet Almond) Oil',
      'Prunus Armeniaca (Apricot) Kernel Extract',
      'Wheat Germ Oil Fortifier'
    ],
    usage: [
      'Run 4-5 drops through wet lengths from ears down before combing.',
      'Use as a protective slip-coat prior to swimming or flat ironing.'
    ],
imageUrl: 'https://images.pexels.com/photos/6303607/pexels-photo-6303607.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'tea-tree-scalp-oil',
    name: 'Tea Tree & Scalp Purifying Nectar',
    tagline: 'Deep Antiseptic Wash to Cool and Eradicate Scaling',
    category: 'scalp-care',
    categoryLabel: 'Scalp Care',
    price: 35,
    rating: 4.75,
    reviewCount: 112,
    volume: '60ml / 2.0 fl. oz',
    shortDescription: 'A high-impact therapeutic synergy of tea tree and white sage to clarify stubborn residue, flakes, and refresh heavy, congested follicles.',
    description: 'Reveal ultra-clean, revitalized roots with our Tea Tree & Scalp Purifying Nectar. This clinical botanical blend harnesses the organic micro-cleansing actions of organic oil distilled from Australian tea tree leaves. Designed to soothe irritated scalps, it stops recurring dandruff scales and cools matching itchiness areas instantly.',
    benefits: [
      'Dramatically cleanses oiliness and dissolves stubborn dandruff build-up.',
      'Stimulates scalp with clean botanical peppermint for an ice-fresh cooling effect.',
      'Soothes skin redness and tight, irritated scalps with calming botanics.',
      'Rebalances flaking skin flora to promote healthy follicular activity.'
    ],
    ingredients: [
      'Steam-Distilled Melaleuca Alternifolia (Tea Tree) Follicle Oil',
      'Premium Salvia Apiana (White Sage) Essence',
      'Eucalyptus Globulus Leaf Oil (Antiseptic Concentrate)',
      'Menthol Crystals & Organic Aloe Lipids'
    ],
    usage: [
      'Using the fine dropper, apply directly to dry, itchy, or peeling spots on the scalp.',
      'Massage firmly using fingertips for 3 minutes to activate the cooling shield.',
      'Leave on for 15-20 minutes, then shampoo.'
    ],
imageUrl: 'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'amla-hair-oil',
    name: 'Empress Amla Fortifying Nectar',
    tagline: 'Vitamin C Shield for Ageless Pigment and Steel-Like Hair',
    category: 'rejuvenation',
    categoryLabel: 'Deep Rejuvenation',
    price: 39,
    rating: 4.9,
    reviewCount: 201,
    volume: '100ml / 3.4 fl. oz',
    shortDescription: 'One of nature’s richest Vitamin C sources, harvested from prime Indian Gooseberries to wrap thinning structures in a high-potency defensive gloss.',
    description: 'Restore majestic strength with the Empress Amla Fortifying Nectar. Cultivated in ecological orchards, our organic Amla (Indian Gooseberry) fruit is carefully pressed to yield a concentrated juice that is then infused into a base of golden sesamum. This legendary hair tonic provides an exceptional glaze of protective antioxidants and Vitamin C.',
    benefits: [
      'Boosts tensile strength of thinning hair to minimize split breakage.',
      'Rich antioxidant molecules preserve natural hair pigments and slow greying.',
      'Imparts a deep, mesmerizing brilliant gloss that makes hair colors look warmer.',
      'Protects strands from oxidative stress caused by sunlight and smog.'
    ],
    ingredients: [
      'Pure Phyllanthus Emblica (Amla) Organic Fruit Concentrate',
      'Golden Sesamum Indicum (Sesame Seed) Oil',
      'Hydrolized Hair Amino Acids',
      'Therapeutic Vetiver Herb Essential Oil'
    ],
    usage: [
      'Apply to clean, slightly dry or dry hair and scalp.',
      'Distribute evenly from scalp to tip with a fine-tooth comb.',
      'Wear overnight under a silk bonnet or wrap, wash thoroughly the next day.'
    ],
imageUrl: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Victoria Montgomery',
    role: 'Celebrity Stylist, Paris',
    quote: "Aurelia is not just hair oil; it is an absolute liquid silk treatment. The Rosemary Active Follicle Elixir restored the density of my high-profile clients in weeks. The glass styling and fragrance are pure sensory perfection.",
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop'
  },
  {
    id: 't2',
    name: 'Julian de Silva',
    role: 'Creative Director, London',
    quote: "The Marrakesh Argan Elixir changed how I prepare models for the runway. It gives a celestial, deep-focus reflective sheen without heavy weighing. The scent carries elegant, rich botanical top-notes.",
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop'
  },
  {
    id: 't3',
    name: 'Aradhana Patel',
    role: 'Wellness Influencer, Mumbai',
    quote: "The Nirvana Bhringraj Infusion is the crown jewel of my daily hair care routine. The texture, the slow copper copper vessel brewing, and the wonderful relief from stress and graying is legendary. Highly, highly recommend.",
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop'
  }
];
