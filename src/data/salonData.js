export const SALON_INFO = {
  name: 'ONE-100 CUT AND BEAUTY SALON',
  shortName: 'ONE-100',
  tagline: 'Your glow begins here. Welcome to ONE-100.',
  address: 'Alh. Kamaldeen Oritola Drive, Ologufe Bus Stop, Ibeju Lekki, Lagos, Nigeria.',
  phoneDisplay: '0814 307 4925',
  phoneHref: 'tel:+2348143074925',
  whatsappNumber: '2348143074925',
  hours: [
    { days: 'Monday – Saturday', time: '9:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '12:00 PM – 6:00 PM' },
  ],
  mapQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Alh.+Kamaldeen+Oritola+Drive,+Ologufe+Bus+Stop,+Ibeju+Lekki,+Lagos,+Nigeria',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Ologufe%20Bus%20Stop%20Ibeju%20Lekki%20Lagos%20Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed',
};

export const SALON_IMAGES = {
  heroPortrait: '/src/assets/images/hero_beauty_portrait_1796747014882.jpg',
  beautySkincare: '/src/assets/images/service_beauty_skincare_1796747015840.jpg',
  salonInterior: '/src/assets/images/service_salon_interior_1796747016731.jpg',
  hairTreatments: '/src/assets/images/service_hair_treatments_1796747017179.jpg',
  facialTreatment: '/src/assets/images/facial_treatment_editorial_1796747016422.jpg',
  groomingStyling: '/src/assets/images/grooming_styling_editorial_1796747017515.jpg',
};

export const SERVICE_CATEGORIES = [
  {
    id: 'all',
    label: 'ALL',
    title: 'ALL SERVICES',
    description:
      'Every treatment at ONE-100 CUT AND BEAUTY SALON is tailored through personal consultation—combining restorative haircare, luminous skincare, and precision grooming in a calm architectural studio.',
    image: SALON_IMAGES.salonInterior,
  },
  {
    id: 'hair-treatments',
    label: 'HAIR & TREATMENTS',
    title: 'HAIR & HAIR TREATMENTS',
    description:
      'Rooted in scalp wellness and lasting radiance, our hair rituals restore moisture, strength, and effortless movement for natural textures, silk presses, protective styling, and luxury extensions.',
    image: SALON_IMAGES.hairTreatments,
  },
  {
    id: 'beauty-skincare',
    label: 'BEAUTY & SKINCARE',
    title: 'BEAUTY & SKINCARE',
    description:
      'Designed to balance tone, refine texture, and restore natural luminosity, each facial and beauty session pairs clinical techniques with deeply restorative botanical formulations.',
    image: SALON_IMAGES.beautySkincare,
  },
  {
    id: 'haircuts-grooming',
    label: 'HAIRCUTS & GROOMING',
    title: 'HAIRCUTS & GROOMING',
    description:
      'Architectural cuts, tailored fades, hot-towel beard rituals, and executive grooming delivered with crisp symmetry, unhurried care, and clean modern finishing.',
    image: SALON_IMAGES.groomingStyling,
  },
];

export const SERVICES_LIST = [
  // Hair & Treatments
  {
    id: 'silk-press-hydration',
    category: 'hair-treatments',
    name: 'SIGNATURE SILK PRESS & STEAM',
    price: '₦28,000',
    duration: '90min',
    rating: '4.9',
    shortDesc: 'Deep botanical steam infusion followed by weightless thermal silk finishing.',
    idealFor: 'Natural textured hair seeking glass-like shine, fluid bounce, and humidity protection.',
    whatsInvolved: [
      {
        title: 'Clarifying & Hydrating Wash',
        detail: 'Gentle sulfate-free scalp cleanse and moisture-rich botanical mask.',
      },
      {
        title: 'Micro-Mist Steam Therapy',
        detail: 'Opens the hair cuticle to lock hydration deep into each strand.',
      },
      {
        title: 'Precision Silk Press',
        detail: 'Low-tension ceramic pass with heat-shield serum and protective wrap.',
      },
    ],
    images: [SALON_IMAGES.hairTreatments, SALON_IMAGES.salonInterior],
  },
  {
    id: 'keratin-repair-ritual',
    category: 'hair-treatments',
    name: 'KERATIN STRENGTHENING RITUAL',
    price: '₦45,000',
    duration: '120min',
    rating: '5.0',
    shortDesc: 'Restorative protein and amino-acid smoothing therapy for resilient, frizz-free hair.',
    idealFor: 'Heat-stressed, colour-treated, or breakage-prone hair requiring structural renewal.',
    whatsInvolved: [
      {
        title: 'Porosity Assessment',
        detail: 'Diagnostic strand check to calibrate protein-to-moisture balance.',
      },
      {
        title: 'Keratin Infusion',
        detail: 'Layered amino smoothing formula sealed with warm botanical mist.',
      },
      {
        title: 'Blowout & Gloss Seal',
        detail: 'Smooth tension finish leaving hair supple and luminous for weeks.',
      },
    ],
    images: [SALON_IMAGES.hairTreatments, SALON_IMAGES.beautySkincare],
  },
  {
    id: 'scalp-detox-therapy',
    category: 'hair-treatments',
    name: 'BOTANICAL SCALP DETOX',
    price: '₦18,000',
    duration: '50min',
    rating: '4.9',
    shortDesc: 'Exfoliating clay cleanse and essential-oil acupressure massage for healthy growth.',
    idealFor: 'Dry, congested, or tension-prone scalps before or after protective styles.',
    whatsInvolved: [
      {
        title: 'Gentle Exfoliation',
        detail: 'Lifts product buildup and impurities without stripping natural oils.',
      },
      {
        title: 'Acupressure Massage',
        detail: 'Stimulates micro-circulation with warm rosemary and tea tree elixir.',
      },
      {
        title: 'Nourishing Rinse & Dry',
        detail: 'Leaves scalp balanced, breathable, and deeply refreshed.',
      },
    ],
    images: [SALON_IMAGES.hairTreatments, SALON_IMAGES.facialTreatment],
  },
  {
    id: 'editorial-braids-install',
    category: 'hair-treatments',
    name: 'BESPOKE KNOTLESS BRAIDS',
    price: '₦35,000',
    duration: '180min',
    rating: '4.9',
    shortDesc: 'Featherlight, tension-free parting and seamless natural-blend protective braiding.',
    idealFor: 'Long-lasting, effortless styling with zero hairline strain.',
    whatsInvolved: [
      {
        title: 'Conditioning Prep',
        detail: 'Complimentary moisture rinse and leave-in conditioning balm.',
      },
      {
        title: 'Clean Geometric Parting',
        detail: 'Precision sectioning tailored to your crown and facial framing.',
      },
      {
        title: 'Hot-Water Seal & Mousse',
        detail: 'Supple, neat finish with soothing scalp mist.',
      },
    ],
    images: [SALON_IMAGES.hairTreatments, SALON_IMAGES.heroPortrait],
  },
  {
    id: 'luxury-wig-revamp',
    category: 'hair-treatments',
    name: 'WIG INSTALLATION & REVAMP',
    price: '₦32,000',
    duration: '90min',
    rating: '4.8',
    shortDesc: 'Seamless lace melting, custom hairline plucking, and editorial wave styling.',
    idealFor: 'Undetectable everyday elegance or special occasion red-carpet glamour.',
    whatsInvolved: [
      {
        title: 'Flat Braid Foundation',
        detail: 'Protective low-profile anchor base with breathable scalp guard.',
      },
      {
        title: 'Lace Tint & Melt',
        detail: 'Skin-matched hairline tinting and clean adhesive-free or secure hold.',
      },
      {
        title: 'Editorial Styling',
        detail: 'Sculpted waves, sleek bone-straight pass, or soft layers.',
      },
    ],
    images: [SALON_IMAGES.heroPortrait, SALON_IMAGES.hairTreatments],
  },
  {
    id: 'deep-moisture-hair-spa',
    category: 'hair-treatments',
    name: 'DEEP HYDRATION HAIR SPA',
    price: '₦22,000',
    duration: '60min',
    rating: '4.9',
    shortDesc: 'Rich shea, argan, and hyaluronic hair masque sealed under soothing warm steam.',
    idealFor: 'Monthly moisture maintenance and curl definition revival.',
    whatsInvolved: [
      {
        title: 'Cream Cleanser',
        detail: 'Detangles softly while preserving natural curl pattern.',
      },
      {
        title: 'Warm Steam Wrap',
        detail: '25-minute deep hydration absorption for softness and slip.',
      },
      {
        title: 'Defined Finish',
        detail: 'Silk diffuse or protective twist-out ready for the week.',
      },
    ],
    images: [SALON_IMAGES.hairTreatments, SALON_IMAGES.salonInterior],
  },

  // Beauty & Skincare
  {
    id: 'signature-glow-facial',
    category: 'beauty-skincare',
    name: 'THE ONE-100 GLOW FACIAL',
    price: '₦30,000',
    duration: '60min',
    rating: '5.0',
    shortDesc: 'Our signature 60-minute personalized facial that brightens tone and renews skin.',
    idealFor: 'Monthly maintenance, dullness recovery, and restoring luminous skin clarity.',
    whatsInvolved: [
      {
        title: 'Double Botanical Cleanse',
        detail: 'Dissolves urban buildup, SPF, and impurities without disrupting barrier lipids.',
      },
      {
        title: 'Skin Mapping & Exfoliation',
        detail: 'Tailored enzyme polish and gentle extractions for refined pores.',
      },
      {
        title: 'Lymphatic Sculpt & Mask',
        detail: 'Lift-enhancing facial massage under a brightening botanical veil.',
      },
    ],
    images: [SALON_IMAGES.facialTreatment, SALON_IMAGES.beautySkincare],
  },
  {
    id: 'dermaplane-radiance',
    category: 'beauty-skincare',
    name: 'DERMAPLANING RADIANCE',
    price: '₦25,000',
    duration: '45min',
    rating: '4.9',
    shortDesc: 'Precision surface resurfacing to lift dull cells and peach fuzz for glass-smooth skin.',
    idealFor: 'Before major events, flawless makeup application, and instant brightness.',
    whatsInvolved: [
      {
        title: 'Degreasing Prep',
        detail: 'Balanced botanical toner preps skin for effortless exfoliation.',
      },
      {
        title: 'Precision Feather Blade',
        detail: 'Removes dead corneocytes and fine vellus hair safely.',
      },
      {
        title: 'Peptide Recovery Serum',
        detail: 'Cools, hydrates, and shields freshly revealed skin.',
      },
    ],
    images: [SALON_IMAGES.beautySkincare, SALON_IMAGES.facialTreatment],
  },
  {
    id: 'enzyme-clarifying-facial',
    category: 'beauty-skincare',
    name: 'ENZYME CLARIFYING TREATMENT',
    price: '₦28,000',
    duration: '55min',
    rating: '4.8',
    shortDesc: 'Active fruit-enzyme pore refinement to calm congestion, uneven tone, and blemishes.',
    idealFor: 'Combination or blemish-prone skin needing gentle yet thorough detox.',
    whatsInvolved: [
      {
        title: 'Warm Botanical Steam',
        detail: 'Softens sebum congestion for comfortable manual pore clearing.',
      },
      {
        title: 'Papaya & Pumpkin Enzyme',
        detail: 'Dissolves surface debris while brightening post-blemish marks.',
      },
      {
        title: 'Soothing Cryo Finish',
        detail: 'Chilled globes reduce redness and refine skin texture.',
      },
    ],
    images: [SALON_IMAGES.facialTreatment, SALON_IMAGES.salonInterior],
  },
  {
    id: 'luxury-soft-glam-makeup',
    category: 'beauty-skincare',
    name: 'EDITORIAL SOFT GLAM MAKEUP',
    price: '₦35,000',
    duration: '75min',
    rating: '5.0',
    shortDesc: 'Skin-first complexion artistry tailored for sunlit portraits, galas, and weddings.',
    idealFor: 'Clients seeking luminous skin-like finish that photographs impeccably.',
    whatsInvolved: [
      {
        title: 'Hydrating Skin Prep',
        detail: 'Mini facial mist, barrier serum, and radiance primer.',
      },
      {
        title: 'Bespoke Complexion Match',
        detail: 'Seamless undertone layering with soft sculpting and brow architecture.',
      },
      {
        title: 'Individual Lash Styling',
        detail: 'Featherlight custom lash placement and long-wear setting mist.',
      },
    ],
    images: [SALON_IMAGES.beautySkincare, SALON_IMAGES.heroPortrait],
  },
  {
    id: 'brow-lash-architecture',
    category: 'beauty-skincare',
    name: 'BROW SCULPT & LAMINATION',
    price: '₦16,000',
    duration: '40min',
    rating: '4.9',
    shortDesc: 'Balanced brow mapping, gentle keratin lamination, tinting, and clean wax shaping.',
    idealFor: 'Natural effortless framing that opens the eyes without daily penciling.',
    whatsInvolved: [
      {
        title: 'Facial Proportions Mapping',
        detail: 'Tailors arch height and tail symmetry to your bone structure.',
      },
      {
        title: 'Keratin Lift & Tint',
        detail: 'Aligns brow hairs cleanly for fullness and rich natural colour.',
      },
      {
        title: 'Aloe Recovery Balm',
        detail: 'Calms delicate eye-area skin immediately after shaping.',
      },
    ],
    images: [SALON_IMAGES.beautySkincare, SALON_IMAGES.facialTreatment],
  },
  {
    id: 'luxury-spa-pedicure',
    category: 'beauty-skincare',
    name: 'LUXURY JELLY SPA PEDICURE',
    price: '₦18,000',
    duration: '60min',
    rating: '4.9',
    shortDesc: 'Warm mineral soak, callus refinement, botanical scrub, and chip-resistant gel polish.',
    idealFor: 'Complete foot restoration and impeccably manicured hands or toes.',
    whatsInvolved: [
      {
        title: 'Warm Botanical Soak',
        detail: 'Softens skin with mineral salts and aromatic citrus oils.',
      },
      {
        title: 'Cuticle & Callus Care',
        detail: 'Clean, hygienic detailing followed by sugar exfoliation.',
      },
      {
        title: 'Reflexology & Gel Coat',
        detail: 'Lower-leg tension release and high-gloss neutral or classic polish.',
      },
    ],
    images: [SALON_IMAGES.salonInterior, SALON_IMAGES.facialTreatment],
  },

  // Haircuts & Grooming
  {
    id: 'bespoke-precision-cut',
    category: 'haircuts-grooming',
    name: 'BESPOKE PRECISION HAIRCUT',
    price: '₦15,000',
    duration: '45min',
    rating: '5.0',
    shortDesc: 'Tailored scissor and clipper architecture designed around head shape and growth flow.',
    idealFor: 'Sharp fades, classic tapers, pixie cuts, and clean editorial silhouettes.',
    whatsInvolved: [
      {
        title: 'Style Consultation',
        detail: 'Reviews hairline geometry, texture density, and daily styling habits.',
      },
      {
        title: 'Precision Cut & Detail',
        detail: 'Clean blending, razor-sharp outline, and natural ear/neck finish.',
      },
      {
        title: 'Invigorating Rinse',
        detail: 'Warm towel refresh and matte or satin styling balm.',
      },
    ],
    images: [SALON_IMAGES.groomingStyling, SALON_IMAGES.salonInterior],
  },
  {
    id: 'executive-cut-beard-ritual',
    category: 'haircuts-grooming',
    name: 'EXECUTIVE CUT & BEARD RITUAL',
    price: '₦22,000',
    duration: '65min',
    rating: '5.0',
    shortDesc: 'Full precision haircut paired with hot-towel steam shave and beard conditioning.',
    idealFor: 'Complete executive polish with deep relaxation.',
    whatsInvolved: [
      {
        title: 'Tailored Haircut',
        detail: 'Crisp fade, crop, or scissor trim customized to your profile.',
      },
      {
        title: 'Eucalyptus Hot Towels',
        detail: 'Three-stage steam compress softens facial hair and opens pores.',
      },
      {
        title: 'Beard Sculpt & Elixir',
        detail: 'Clean cheek and neckline symmetry finished with soothing cedar beard oil.',
      },
    ],
    images: [SALON_IMAGES.groomingStyling, SALON_IMAGES.facialTreatment],
  },
  {
    id: 'womens-layered-cut-blowdry',
    category: 'haircuts-grooming',
    name: 'ARCHITECTURAL LAYERS & BLOWOUT',
    price: '₦24,000',
    duration: '60min',
    rating: '4.9',
    shortDesc: 'Movement-rich dry or wet cutting finished with a voluminous round-brush blowout.',
    idealFor: 'Bobs, face-framing layers, or refreshing shape without losing length.',
    whatsInvolved: [
      {
        title: 'Texture Wash',
        detail: 'Weightless cleansing conditioner for natural bounce.',
      },
      {
        title: 'Custom Layering',
        detail: 'Point-cut precision for seamless silhouette and movement.',
      },
      {
        title: 'Luxury Blowdry Finish',
        detail: 'Smooth root lift and glossy ends.',
      },
    ],
    images: [SALON_IMAGES.groomingStyling, SALON_IMAGES.hairTreatments],
  },
  {
    id: 'hot-towel-beard-sculpt',
    category: 'haircuts-grooming',
    name: 'HOT TOWEL BEARD SCULPT',
    price: '₦10,000',
    duration: '30min',
    rating: '4.9',
    shortDesc: 'Detailed beard shaping, straight-razor line definition, and cold-stone skin finish.',
    idealFor: 'Mid-week sharp maintenance and irritation-free beard grooming.',
    whatsInvolved: [
      {
        title: 'Steam Prep',
        detail: 'Warm essential-oil towel compress to relax beard follicles.',
      },
      {
        title: 'Linework & Fade',
        detail: 'Graduated temple blend and crisp jawline contouring.',
      },
      {
        title: 'Calming Balm',
        detail: 'Cooling post-shave serum to prevent ingrowns and razor bumps.',
      },
    ],
    images: [SALON_IMAGES.groomingStyling, SALON_IMAGES.salonInterior],
  },
  {
    id: 'gentlemen-glow-grooming',
    category: 'haircuts-grooming',
    name: 'GENTLEMAN’S EXPRESS FACIAL & CUT',
    price: '₦34,000',
    duration: '80min',
    rating: '4.9',
    shortDesc: 'Combines our precision signature haircut with a clarifying steam facial.',
    idealFor: 'Busy professionals wanting groomed hair and clear, energized skin in one visit.',
    whatsInvolved: [
      {
        title: 'Precision Haircut',
        detail: 'Custom clipper and scissor work with clean hairline detailing.',
      },
      {
        title: 'Purifying Charcoal Facial',
        detail: 'Clears clogged pores, ingrown hairs, and razor sensitivity.',
      },
      {
        title: 'SPF & Moisture Lock',
        detail: 'Lightweight matte hydration with zero grease.',
      },
    ],
    images: [SALON_IMAGES.groomingStyling, SALON_IMAGES.facialTreatment],
  },
  {
    id: 'locks-retwist-grooming',
    category: 'haircuts-grooming',
    name: 'LOCS RETWIST & SHAPE UP',
    price: '₦20,000',
    duration: '75min',
    rating: '4.9',
    shortDesc: 'Gentle botanical wash, clean palm-rolled retwist, and sharp taper hairline finish.',
    idealFor: 'Maintaining neat, healthy, residue-free locs with sculpted edges.',
    whatsInvolved: [
      {
        title: 'Detox Wash & Mist',
        detail: 'Removes lint and buildup while hydrating scalp and roots.',
      },
      {
        title: 'Botanical Gel Retwist',
        detail: 'Flake-free aloe hold twisted cleanly without excessive tension.',
      },
      {
        title: 'Clipper Shape-Up',
        detail: 'Sharp temple and nape finish for a crisp frame.',
      },
    ],
    images: [SALON_IMAGES.hairTreatments, SALON_IMAGES.groomingStyling],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01.',
    title: 'Professional Beauty Services',
    description:
      'Every haircut, silk press, protective style, and facial follows structured salon protocols designed for consistent, editorial-grade results.',
  },
  {
    number: '02.',
    title: 'Experienced Beauty Professionals',
    description:
      'Our stylists, barbers, and licensed estheticians bring years of specialized mastery across diverse hair textures and skin tones.',
  },
  {
    number: '03.',
    title: 'Clean and Comfortable Environment',
    description:
      'Hospital-grade tool sterilization, fresh linens for every guest, and a serene sunlit studio designed for unhurried relaxation.',
  },
  {
    number: '04.',
    title: 'Quality Products',
    description:
      'We curate authentic, dermatologist-tested skincare actives and nourishing haircare formulas free from harsh sulfates and fillers.',
  },
  {
    number: '05.',
    title: 'Personalized Customer Care',
    description:
      'Every appointment starts with a one-on-one consultation so your treatment fits your lifestyle, texture, and long-term beauty goals.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Sunlit Editorial Glow',
    category: 'Skincare & Beauty',
    filterKey: 'beauty-skincare',
    image: SALON_IMAGES.heroPortrait,
    caption: 'Luminous skin prep and effortless natural styling in golden daylight.',
  },
  {
    id: 'g2',
    title: 'Silk Strand Care',
    category: 'Hair & Treatments',
    filterKey: 'hair-treatments',
    image: SALON_IMAGES.hairTreatments,
    caption: 'Steam-infused moisture retention and gentle wide-tooth detangling.',
  },
  {
    id: 'g3',
    title: 'Dewy Skin Finishing',
    category: 'Skincare & Beauty',
    filterKey: 'beauty-skincare',
    image: SALON_IMAGES.beautySkincare,
    caption: 'Signature One-100 Glow Facial results with balanced tone and radiance.',
  },
  {
    id: 'g4',
    title: 'The Ibeju Lekki Sanctuary',
    category: 'Salon Space',
    filterKey: 'salon-space',
    image: SALON_IMAGES.salonInterior,
    caption: 'Warm travertine arches and calm private suites at Alh. Kamaldeen Oritola Drive.',
  },
  {
    id: 'g5',
    title: 'Botanical Facial Ritual',
    category: 'Skincare & Beauty',
    filterKey: 'beauty-skincare',
    image: SALON_IMAGES.facialTreatment,
    caption: 'Calm mask application and lymphatic facial sculpting by our skincare specialists.',
  },
  {
    id: 'g6',
    title: 'Precision Craft & Grooming',
    category: 'Haircuts & Grooming',
    filterKey: 'haircuts-grooming',
    image: SALON_IMAGES.groomingStyling,
    caption: 'Master scissor detailing and clean architectural cutting lines.',
  },
];

export function buildWhatsAppBookingUrl({ name, phone, service, date, time, message }) {
  const lines = [
    `Hello ONE-100 CUT AND BEAUTY SALON,`,
    `I would like to book an appointment:`,
    ``,
    `• Name: ${name || 'Not provided'}`,
    `• Phone: ${phone || 'Not provided'}`,
    `• Service: ${service || 'General Consultation'}`,
    `• Preferred Date: ${date || 'Flexible'}`,
    `• Preferred Time: ${time || 'Flexible'}`,
  ];
  if (message && message.trim()) {
    lines.push(`• Notes: ${message.trim()}`);
  }
  lines.push(``, `Sent via ONE-100 Website`);
  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encoded}`;
}

export function buildWhatsAppDirectUrl(customText = 'Hello ONE-100 CUT AND BEAUTY SALON, I have an enquiry about your services.') {
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(customText)}`;
}
