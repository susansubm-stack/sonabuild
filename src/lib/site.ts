/** Legal entity shown on enquiries, footer, and structured data */
export const company = {
  legalName: "FOSHAN CIJI TECHNOLOGY CO., LTD",
  marketingName: "SONABUILD",
  formalName: "SonaBuild",
  formalNameAlt: "SONA",
  nameZh: "豪诺",
  nameZhAlt: "苏娜",
  tagline: "Whole-House Building Materials & Project Solutions",
  taglineSecondary: "China Project Sourcing Partner",
  taglineZh: "全屋建材与工程解决方案",
  taglineSecondaryZh: "中国项目采购合作伙伴",
  summary:
    "FOSHAN CIJI TECHNOLOGY CO., LTD operates SonaBuild (SONABUILD) as a China project sourcing partner for whole-house building materials and project solutions — stone, surfaces, and coordinated finishes from specification through QC and export.",
  location: "Foshan, Guangdong · China project sourcing for homes & developments worldwide",
  capabilities: [
    {
      title: "Whole-house material programs",
      body: "Coordinate stone, surfaces, and related finishes so kitchens, baths, living spaces, and exteriors read as one project language.",
    },
    {
      title: "China project sourcing",
      body: "Source, shortlist, and negotiate factory capacity across China’s material clusters with photo approval and clear lot control.",
    },
    {
      title: "CAD, fabrication & QC",
      body: "Shop drawings, nesting, edges, cutouts, flatness, and gloss checks before labeled export crates leave China.",
    },
    {
      title: "Project solutions delivery",
      body: "From villa packages to multi-unit schedules — one partner for specification, production follow-up, and jobsite-ready packing.",
    },
  ],
} as const;

/** Dual pillars that guide the entire brand and site narrative */
export const brandPillars = [
  {
    id: "whole-house",
    title: "Whole-House Building Materials & Project Solutions",
    titleZh: "全屋建材与工程解决方案",
    body: "Home Building Materials and Construction Materials planned together — Kitchen Cabinets, Custom Cabinets, Windows and Doors, stone, and finishes for Whole House Customization and Luxury Home Design projects.",
  },
  {
    id: "china-sourcing",
    title: "China Project Sourcing Partner",
    titleZh: "中国项目采购合作伙伴",
    body: "China Building Materials Supplier and Building Materials Sourcing China under SonaBuild — Custom Cabinet Manufacturer coordination, Wholesale Building Materials lots, photo approval, QC, and export.",
  },
] as const;

export const site = {
  name: "SONABUILD",
  formalName: "SonaBuild",
  formalNameAlt: "SONA",
  nameZh: "豪诺",
  nameZhAlt: "苏娜",
  tagline: "Whole-House Building Materials & Project Solutions",
  taglineSecondary: "China Project Sourcing Partner",
  taglineZh: "全屋建材与工程解决方案",
  taglineSecondaryZh: "中国项目采购合作伙伴",
  logo: "/brand/sona-logo-light.jpg",
  description:
    "SonaBuild (SONABUILD) is a Building Materials Supplier China and Construction Materials Supplier for Home Renovation, Kitchen Cabinets, Custom Cabinets, Windows and Doors, Whole House Customization, Wholesale Building Materials, and Building Materials Sourcing China.",
  email: "sona@sonabuild.com.cn",
  phoneDisplay: "0086-13380528056",
  phoneTel: "+8613380528056",
  whatsappDisplay: "0086 13380528056",
  whatsapp: "https://wa.me/8613380528056",
  whatsappChat:
    "https://wa.me/8613380528056?text=" +
    encodeURIComponent(
      "Hello SonaBuild (SONABUILD) — I’d like whole-house building materials / China project sourcing support.",
    ),
  wechatId: "13380528056",
  wechatDisplay: "13380528056",
  location: company.location,
  companyLegalName: company.legalName,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sonabuild.com.cn",
  keywords: [
    "Building Materials",
    "Home Renovation",
    "Kitchen Cabinets",
    "Custom Cabinets",
    "Interior Design",
    "Home Remodeling",
    "Building Materials Supplier",
    "Whole House Customization",
    "Construction Materials",
    "Luxury Home Design",
    "Windows and Doors",
    "Home Building Materials",
    "China Building Materials Supplier",
    "One Stop Building Materials",
    "Building Materials Sourcing",
    "Kitchen Design",
    "Dream Home",
    "Modern Villa",
    "Building Materials Supplier China",
    "Custom Cabinet Manufacturer",
    "Wholesale Building Materials",
    "Building Materials Sourcing China",
    "Construction Materials Supplier",
    "SONABUILD",
    "SonaBuild",
    "sonabuild",
    "SONA",
    "豪诺",
    "Whole-House Building Materials & Project Solutions",
    "China Project Sourcing Partner",
  ],
} as const;

export const factoryPartner = {
  nameZh: "福建省璟灏石业有限责任公司",
  nameEn: "Fujian Jinghao Stone Industry Co., Ltd.",
  brand: "Jinghao Stone",
  brandZh: "璟灏石业",
  region: "China Stone Capital — Quanzhou / Nan'an, Fujian",
  addressZh: "福建省泉州市南安市水头镇 · 赫景石材城璟灏石业（曾庄村旁）",
  addressEn:
    "Hejing Stone City, Shuitou Town, Nan'an, Quanzhou, Fujian (near Zengzhuang Village)",
  teamSize: "60–100 people",
  philosophyZh: "匠心品质、诚信共赢",
  philosophyEn: "Craftsmanship quality · Honest partnership",
  profileImage: "/brand/jinghao-logo.png",
  logo: "/brand/jinghao-logo.png",
  channelsAvatar: "/brand/jinghao-channels-avatar.jpg",
  summary:
    "Selected China factory capacity supports SonaBuild project lots. Partner workshops are capacity only — customer-facing sourcing and branding stay with SONABUILD / SonaBuild as your China Project Sourcing Partner.",
  channels: {
    nickname: "璟灏石业",
    locationPill: "泉州市·福建省璟灏石业有限责任公司",
    url: "https://weixin.qq.com/sph/AxlNeR2ezz",
    shortUri: "AxlNeR2ezz",
    postedAt: "2026-05-24",
    coverImage: "/factory/channels-cover-2026-05-24.jpg",
    coverAlt:
      "Shop floor layout of polished exotic stone pieces for residential countertops and panels",
    insights: [
      "Official Channels account nickname: 璟灏石业",
      "Quanzhou · Fujian Jinghao Stone Industry Co., Ltd.",
      "Polished exotic slabs and special-shaped pieces suited to residential tops and panels",
      "Radius corners and curved pieces for luxury residential detailing",
      "Labeled lots on protective mats before packing",
    ],
  },
  capabilities: [
    {
      title: "Block procurement",
      body: "Source and stage natural stone blocks through Nan'an's quarry-to-yard supply chain.",
    },
    {
      title: "Residential slab finishing",
      body: "CNC cutting and mirror polishing for kitchen islands, vanities, and feature panels.",
    },
    {
      title: "Radius & curved residential shapes",
      body: "Radius corners and curved pieces for waterfall islands and sculptural home edges.",
    },
    {
      title: "Labeled lot QC",
      body: "Order-labeled piece layouts before packing for residential project batches.",
    },
  ],
  engineering: [
    {
      title: "CAD detailing & shop drawings",
      body: "Home drawings, edge profiles, and material lists for islands, vanities, and walls.",
    },
    {
      title: "Nesting & yield control",
      body: "Slab nesting to keep vein continuity across kitchen, bath, and living packages.",
    },
    {
      title: "Production coordination",
      body: "Liaison between residential drawings and the cutting floor.",
    },
    {
      title: "Traceability",
      body: "Drawings and labeled lots archived from approval to packing.",
    },
  ],
  applications: [
    "Kitchen islands & perimeter tops",
    "Bath vanity tops & wet rooms",
    "Book-matched feature walls",
    "Courtyard & patio paving",
    "Curved / radius residential edges",
  ],
  scenes: [
    {
      title: "Channels shop layout",
      body: "Official Channels frame: polished exotic slabs and special-shaped pieces for residential QC.",
      image: "/factory/channels-cover-2026-05-24.jpg",
      alt: "Polished exotic stone pieces on factory floor",
      note: "Verified from WeChat Channels · sph/AxlNeR2ezz",
    },
    {
      title: "Special-shaped residential cuts",
      body: "Curved and arched pieces alongside rectangular tops for sculptural home installs.",
      image: "/factory/channels-cover-2026-05-24.jpg",
      alt: "Curved stone piece on fabrication floor",
      note: "Detail from Channels footage",
    },
    {
      title: "CNC cutting floor",
      body: "Precision cutting for kitchen countertops, vanities, and custom residential formats.",
      image:
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80",
      alt: "Industrial CNC fabrication floor",
      note: "Process reference",
    },
    {
      title: "Residential QC & packing",
      body: "Flatness, gloss, and edge checks before export crates for home projects.",
      image:
        "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=80",
      alt: "Warehouse staging for outbound shipments",
      note: "Process reference",
    },
  ],
} as const;


export const seoPages = [
  {
    slug: "kitchen-countertops",
    title: "Kitchen Countertops",
    metaTitle: "Kitchen Cabinets & Custom Countertops",
    description:
      "American natural kitchen stone — honed limestone, soft quartzite, and marble islands with waterfall edges in an RH-inspired greige palette.",
    h1: "Kitchen stone within whole-house project solutions",
    intro:
      "SonaBuild fabricates kitchen islands and perimeter tops for residences that favor quiet, natural stone — limestone, quartzite, marble, and granite in honed or leathered finishes.",
    image: "/scenes/pin-kitchen-design.jpg",
    imageAlt: "Kitchen Design with custom cabinets and stone island",
    bullets: [
      "Waterfall islands and mitred edges",
      "Sink and cooktop cutouts to drawings",
      "Polished, honed, or leathered finishes",
      "Matched full-height splash options",
    ],
    keywords: [
      "custom kitchen countertops",
      "quartzite kitchen island",
      "waterfall island countertop",
      "marble kitchen countertops",
      "luxury kitchen stone",
    ],
  },
  {
    slug: "bathroom-vanities",
    title: "Bath Vanities",
    metaTitle: "Custom Bathroom Vanity Tops & Wet-Room Stone",
    description:
      "Custom bathroom vanity tops and wet-room stone for primary suites — quartz, marble, and quartzite with basin cutouts and moisture-ready finishes.",
    h1: "Bathroom vanity tops for luxury homes",
    intro:
      "Primary baths need quiet luxury that stands up to water. We cut vanity tops, shower panels, and spa benches coordinated to your residential drawings.",
    image: "/scenes/pin-vanity-suite.jpg",
    imageAlt: "Primary suite vanity for Home Renovation baths",
    bullets: [
      "Single and double vanity tops",
      "Basin and faucet cutouts",
      "Shower walls and spa benches",
      "Honed or polished wet-area finishes",
    ],
    keywords: [
      "bathroom vanity tops",
      "custom vanity stone",
      "quartz vanity countertop",
      "marble bathroom vanity",
      "wet room stone",
    ],
  },
  {
    slug: "courtyard-patio-stone",
    title: "Courtyard & Patio",
    metaTitle: "Courtyard Patio Stone & Outdoor Living",
    description:
      "Exterior-ready courtyard and patio stone — granite, travertine, and textured sintered paving that continues indoor stone language outdoors.",
    h1: "Courtyard and patio stone for luxury homes",
    intro:
      "Indoor–outdoor living needs stone that matches the kitchen and living rooms. SonaBuild supplies paving, steps, and seating walls for residential terraces.",
    image: "/scenes/pin-courtyard-living.jpg",
    imageAlt: "Modern Villa courtyard with stone paving and doors",
    bullets: [
      "Patio and terrace paving",
      "Pool coping and steps",
      "Slip-aware textures by climate",
      "Matched indoor–outdoor material stories",
    ],
    keywords: [
      "courtyard patio stone",
      "travertine patio",
      "outdoor kitchen stone",
      "luxury patio paving",
      "pool terrace stone",
    ],
  },
  {
    slug: "marble-granite-quartz",
    title: "Stone Materials",
    metaTitle: "Marble, Granite, Quartz & Quartzite for Homes",
    description:
      "Compare marble, granite, quartz, and quartzite for residential kitchens, baths, and living spaces — with finish and use guidance.",
    h1: "Marble, granite, quartz, and quartzite for homes",
    intro:
      "Homeowners and designers comparing materials need clear residential use cases. This guide matches each stone to kitchens, baths, living rooms, and courtyards.",
    image: "/scenes/pin-fireplace-wall.jpg",
    imageAlt: "Luxury Home Design fireplace stone wall",
    bullets: [
      "Marble for feature walls and quiet luxury",
      "Granite for durable kitchen worktops",
      "Quartz for consistent low-maintenance tops",
      "Quartzite for marble looks with higher hardness",
    ],
    keywords: [
      "marble vs quartzite",
      "granite vs quartz",
      "best countertop material for kitchen",
      "quartzite vs quartz",
      "residential stone materials",
    ],
  },
  {
    slug: "quartzite-slabs",
    title: "Quartzite Slabs",
    metaTitle: "Quartzite Slabs for Luxury Homes",
    description:
      "Premium quartzite for residential projects — Taj Mahal, Cristallo, Patagonia, Super White, and more for islands, vanities, and walls.",
    h1: "Quartzite slabs for luxury residences",
    intro:
      "Quartzite delivers marble-like drama with higher hardness for busy kitchens and spa baths. Explore SonaBuild quartzite looks with residential application imagery.",
    image: "/scenes/pin-bright-quartzite-kitchen.jpg",
    imageAlt: "Bright quartzite kitchen for Dream Home boards",
    bullets: [
      "Taj Mahal, Cristallo, Patagonia, Super White",
      "Islands, vanities, and feature walls",
      "Polished, honed, and leathered finishes",
      "Slab photo approval before cutting",
    ],
    keywords: [
      "quartzite countertops",
      "Taj Mahal quartzite",
      "Cristallo quartzite",
      "Patagonia quartzite",
      "Super White quartzite",
    ],
  },
  {
    slug: "signature-stone",
    title: "Signature Scenes",
    metaTitle: "Signature Rooms for Whole-House Project Solutions",
    description:
      "RH-inspired residential stone scenes: greige islands, waterfall tops, limestone fireplaces, spa wet rooms, and travertine courtyards.",
    h1: "Signature rooms for whole-house material programs",
    intro:
      "From design boards to villa schedules, clients save greige islands, limestone fireplaces, and spa wet rooms. SonaBuild maps those scenes to China-sourced project packages.",
    image: "/scenes/pin-modern-villa-living.jpg",
    imageAlt: "Modern Villa living room Luxury Home Design scene",
    bullets: [
      "Backlit quartzite islands",
      "Taj Mahal waterfall countertops",
      "Bookmatched feature walls",
      "Spa wet rooms and courtyard stone",
    ],
    keywords: [
      "backlit quartzite island",
      "Taj Mahal quartzite waterfall island",
      "bookmatched marble wall",
      "luxury kitchen remodel stone",
      "full height quartzite backsplash",
    ],
  },
  {
    slug: "luxury-estate-stone",
    title: "Estate Stone",
    metaTitle: "Luxury Estate & Villa Stone Packages",
    description:
      "Whole-home stone for villas and estates — foyers, stairs, kitchens, spas, feature walls, and courtyards in marble and quartzite.",
    h1: "Luxury estate stone packages",
    intro:
      "Estate projects need stone that reads as architecture. SonaBuild coordinates foyer floors, stair cladding, kitchen islands, primary spas, and courtyard paving as one residential package.",
    image: "/scenes/pin-villa-exterior.jpg",
    imageAlt: "Modern Villa exterior with Windows and Doors",
    bullets: [
      "Grand foyer flooring",
      "Floating stair cladding",
      "Primary spa wet rooms",
      "Pool terraces and courtyards",
    ],
    keywords: [
      "luxury estate stone",
      "villa stone cladding",
      "mansion marble flooring",
      "whole home stone package",
      "luxury villa kitchen stone",
    ],
  },
  {
    slug: "factory",
    title: "Fabrication & QC",
    metaTitle: "Building Materials Supplier China | SonaBuild",
    description:
      "FOSHAN CIJI TECHNOLOGY CO., LTD fabricates high-end residential stone — countertops, vanities, walls, and paving with CAD and export QC.",
    h1: "Residential stone fabrication & QC",
    intro:
      "SonaBuild is a Building Materials Supplier China and Construction Materials Supplier operated by FOSHAN CIJI TECHNOLOGY CO., LTD — Building Materials Sourcing China, Wholesale Building Materials, Custom Cabinet Manufacturer coordination, CAD, QC, and export.",
    image: "/scenes/sona-project-sourcing.jpg",
    imageAlt: "Building Materials Sourcing China project consultation",
    bullets: [
      "Legal entity: FOSHAN CIJI TECHNOLOGY CO., LTD",
      "CAD detailing for residential installs",
      "Kitchen, bath, living, and courtyard packages",
      "Labeled QC lots and export crates",
      "Contact via sona@sonabuild.com.cn and WhatsApp",
    ],
    keywords: [
      "residential stone fabrication",
      "custom home stone China",
      "luxury countertop fabrication",
      "SonaBuild stone",
      "villa stone manufacturer",
    ],
  },
] as const;

export const collections = [
  {
    id: "countertops",
    href: "/kitchen-countertops",
    title: "Kitchen Cabinets & Islands",
    blurb:
      "Custom Cabinets, stone islands, and Windows and Doors — Kitchen Design for Whole House Customization.",
    image: "/scenes/pin-custom-cabinets.jpg",
    alt: "Pinterest Custom Cabinets and Kitchen Design millwork",
  },
  {
    id: "bath",
    href: "/bathroom-vanities",
    title: "Spa Baths",
    blurb:
      "Home Renovation wet rooms and vanities — stone baths for Luxury Home Design suites.",
    image: "/scenes/pin-spa-renovation.jpg",
    alt: "Pinterest spa bathroom Home Renovation scene",
  },
  {
    id: "living",
    href: "/luxury-estate-stone",
    title: "Fireplace & Walls",
    blurb:
      "Dream Home living rooms with stone fireplaces and Interior Design feature walls.",
    image: "/scenes/pin-fireplace-wall.jpg",
    alt: "Pinterest Luxury Home Design fireplace wall",
  },
  {
    id: "courtyard",
    href: "/courtyard-patio-stone",
    title: "Courtyard Living",
    blurb:
      "Modern Villa outdoor living — paving that continues kitchen stone through Windows and Doors.",
    image: "/scenes/pin-courtyard-living.jpg",
    alt: "Pinterest Modern Villa courtyard living",
  },
] as const;

export const materials = [
  {
    name: "Limestone",
    look: "Soft greige and sand tones — RH gallery quiet",
    bestFor: "Islands, floors, fireplace surrounds",
    notes: "Honed finish preferred for American natural rooms",
    thickness: "20 / 30 mm",
  },
  {
    name: "Travertine",
    look: "Warm organic pores and sun-washed texture",
    bestFor: "Spa baths, courtyards, pool decks",
    notes: "Filled/honed for interiors; textured outdoors",
    thickness: "20 / 30 mm",
  },
  {
    name: "Quartzite",
    look: "Soft marble movement with higher hardness",
    bestFor: "Kitchen islands and full-height splash",
    notes: "Taj Mahal and Super White for greige kitchens",
    thickness: "20 / 30 mm",
  },
  {
    name: "Marble",
    look: "Quiet veins — Calacatta, Carrara, creamy neutrals",
    bestFor: "Feature walls, vanities, fireplace cladding",
    notes: "Honed or leathered for RH-soft luxury",
    thickness: "20 / 30 mm",
  },
  {
    name: "Granite / Quartz",
    look: "Durable natural or consistent engineered looks",
    bestFor: "Busy worktops and secondary baths",
    notes: "Choose muted neutrals to stay in the RH palette",
    thickness: "20 / 30 mm",
  },
] as const;

export const fabrication = [
  {
    title: "Edge profiles",
    body: "Eased, mitred, waterfall, bullnose, and custom edges for islands and vanities.",
  },
  {
    title: "Cutouts & detailing",
    body: "Sink, cooktop, faucet, and basin cutouts to residential shop drawings.",
  },
  {
    title: "Bookmatch & panels",
    body: "Book-matched walls, splash panels, and continuous-vein island packages.",
  },
  {
    title: "Finishes",
    body: "Honed, leathered, and soft-polished finishes — RH-favored matte and low-sheen stone.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Brief the project",
    body: "Share drawings, schedules, or photos — villa, remodel, or multi-unit — and target markets.",
  },
  {
    step: "02",
    title: "Whole-house proposal",
    body: "We map materials and finishes into one project solution, with China sourcing options and lead times.",
  },
  {
    step: "03",
    title: "Approve & lock production",
    body: "Confirm slabs, edges, samples, and lot photos before cutting and packing in China.",
  },
  {
    step: "04",
    title: "QC, export & handover",
    body: "Dimension and surface checks, labeled crates, and clear handover to your fabricator or job site.",
  },
] as const;

export const faqs = [
  {
    q: "What does Whole-House Building Materials & Project Solutions mean?",
    a: "SonaBuild coordinates the materials program for a residence or development — stone and related finishes planned together — so kitchens, baths, living spaces, and exteriors arrive as one project solution.",
  },
  {
    q: "How do you work as a China Project Sourcing Partner?",
    a: "FOSHAN CIJI TECHNOLOGY CO., LTD sources factories, manages photo approval, QC, and export packing under SonaBuild. You get one accountable partner in China for project procurement.",
  },
  {
    q: "Which stone is best for a busy luxury kitchen?",
    a: "Honed quartzite, limestone, or granite in quiet neutrals handle daily cooking well. Soft-polished marble suits quieter islands when sealed and cared for.",
  },
  {
    q: "Can you fabricate waterfall islands and book-matched walls?",
    a: "Yes. We fabricate waterfall ends, mitred edges, and book-matched panels for islands, TV walls, and wet rooms from the same slab batch.",
  },
  {
    q: "Do you support whole-villa or multi-unit packages?",
    a: "Yes. Foyer floors, stair cladding, kitchen islands, primary spas, feature walls, and courtyard paving — or repeating schedules for multi-unit projects — as one matched proposal.",
  },
  {
    q: "What do you need for a project quote?",
    a: "Share drawings or photos, preferred materials, thickness, edge profiles, quantities, destination city, and timeline. A whole-house / sourcing proposal follows from that brief.",
  },
  {
    q: "Quartz vs quartzite for a home kitchen?",
    a: "Quartz is engineered for consistent pattern and easy care. Quartzite is natural stone with marble-like movement and high hardness — favorites include Taj Mahal, Cristallo, and Super White.",
  },
  {
    q: "Do you support apartment and hotel project procurement?",
    a: "Yes. Repeating schedules for apartments and hotel FF&E / fit-out materials — vanities, countertops, wet-room stone, and matched finishes — with China sourcing, QC, and export packing.",
  },
  {
    q: "What is your one-stop China supply chain model?",
    a: "SonaBuild consolidates factory sourcing, photo approval, fabrication follow-up, QC, and labeled crates under FOSHAN CIJI TECHNOLOGY CO., LTD so EU/US buyers work with one project partner instead of many vendors.",
  },
  {
    q: "Do you cover Kitchen Cabinets, Custom Cabinets, and Windows and Doors?",
    a: "Yes as part of Whole House Customization and One Stop Building Materials. Stone is the flagship category today; cabinets and windows & doors are coordinated through the same China Building Materials Sourcing program for villa, apartment, and hotel projects.",
  },
] as const;

/** Internal nav helpers — not rendered as a keyword list on the homepage */
export const searchTopics = [
  { label: "Kitchens", href: "/kitchen-countertops" },
  { label: "Villas", href: "/luxury-estate-stone" },
  { label: "Scenes", href: "/signature-stone" },
  { label: "China sourcing", href: "/factory" },
  { label: "Enquiry", href: "/#enquiry" },
] as const;

/**
 * Core 15 English keywords (kept for SEO meta) + channel roles.
 */
export const coreKeywords = [
  { phrase: "Building Materials", meaningZh: "建筑材料", value: 5, tier: "traffic", channel: "seo", vertical: "eu-us-trade", href: "/#pillars" },
  { phrase: "Home Renovation", meaningZh: "房屋翻新", value: 5, tier: "traffic", channel: "social", vertical: "villa-custom", href: "/signature-stone" },
  { phrase: "Kitchen Cabinets", meaningZh: "厨房橱柜", value: 5, tier: "traffic", channel: "social", vertical: "villa-custom", href: "/kitchen-countertops" },
  { phrase: "Custom Cabinets", meaningZh: "定制柜", value: 5, tier: "traffic", channel: "social", vertical: "villa-custom", href: "/kitchen-countertops" },
  { phrase: "Interior Design", meaningZh: "室内设计", value: 5, tier: "traffic", channel: "social", vertical: "villa-custom", href: "/signature-stone" },
  { phrase: "Home Remodeling", meaningZh: "房屋改造", value: 5, tier: "traffic", channel: "seo", vertical: "villa-custom", href: "/luxury-estate-stone" },
  { phrase: "Building Materials Supplier", meaningZh: "建材供应商", value: 5, tier: "intent", channel: "seo", vertical: "project-procurement", href: "/factory" },
  { phrase: "Whole House Customization", meaningZh: "全屋定制", value: 4, tier: "brand", channel: "brand", vertical: "villa-custom", href: "/#pillars" },
  { phrase: "Construction Materials", meaningZh: "工程建筑材料", value: 5, tier: "traffic", channel: "seo", vertical: "project-procurement", href: "/factory" },
  { phrase: "Luxury Home Design", meaningZh: "高端住宅设计", value: 4, tier: "traffic", channel: "social", vertical: "villa-custom", href: "/luxury-estate-stone" },
  { phrase: "Windows and Doors", meaningZh: "门窗", value: 5, tier: "traffic", channel: "social", vertical: "villa-custom", href: "/#enquiry" },
  { phrase: "Home Building Materials", meaningZh: "住宅建材", value: 5, tier: "traffic", channel: "seo", vertical: "china-supply-chain", href: "/#pillars" },
  { phrase: "China Building Materials Supplier", meaningZh: "中国建材供应商", value: 5, tier: "intent", channel: "seo", vertical: "china-supply-chain", href: "/factory" },
  { phrase: "One Stop Building Materials", meaningZh: "一站式建材供应", value: 5, tier: "intent", channel: "seo", vertical: "china-supply-chain", href: "/#pillars" },
  { phrase: "Building Materials Sourcing", meaningZh: "建材采购整合", value: 5, tier: "intent", channel: "seo", vertical: "project-procurement", href: "/factory" },
] as const;

/** Social visual-attraction keywords — Instagram / Pinterest / TikTok / YouTube */
export const socialVisualKeywords = [
  { phrase: "Luxury Home Design", meaningZh: "高端住宅设计", platform: "Instagram · Pinterest", href: "/luxury-estate-stone" },
  { phrase: "Kitchen Design", meaningZh: "厨房设计", platform: "Instagram · TikTok", href: "/kitchen-countertops" },
  { phrase: "Dream Home", meaningZh: "梦想之家", platform: "Pinterest · YouTube", href: "/signature-stone" },
  { phrase: "Modern Villa", meaningZh: "现代别墅", platform: "Instagram · Pinterest", href: "/luxury-estate-stone" },
  { phrase: "Home Renovation", meaningZh: "房屋翻新", platform: "YouTube · TikTok", href: "/signature-stone" },
  { phrase: "Custom Cabinets", meaningZh: "定制柜", platform: "Instagram · Pinterest", href: "/kitchen-countertops" },
] as const;

/** Independent-site RFQ / Google SEO procurement keywords */
export const seoProcurementKeywords = [
  { phrase: "Building Materials Supplier China", meaningZh: "中国建材供应商", href: "/factory" },
  { phrase: "Custom Cabinet Manufacturer", meaningZh: "定制橱柜厂家", href: "/#enquiry" },
  { phrase: "Wholesale Building Materials", meaningZh: "建材批发", href: "/factory" },
  { phrase: "Building Materials Sourcing China", meaningZh: "中国建材采购整合", href: "/factory" },
  { phrase: "Construction Materials Supplier", meaningZh: "工程建材供应商", href: "/factory" },
] as const;

export const keywordVerticals = [
  { id: "eu-us-trade", label: "EU & US building materials trade", labelZh: "欧美建材外贸" },
  { id: "villa-custom", label: "Villa whole-house custom", labelZh: "别墅全屋定制" },
  { id: "apartment-hotel", label: "Apartment & hotel projects", labelZh: "公寓和酒店项目" },
  { id: "project-procurement", label: "Project materials procurement", labelZh: "工程材料采购" },
  { id: "china-supply-chain", label: "One-stop China supply chain", labelZh: "一站式中国供应链" },
] as const;

/** Hub feed combining core 15 + social + SEO RFQ + brand pillars */
export const keywordStrategy = [
  ...coreKeywords.map((item) => ({
    phrase: item.phrase,
    meaningZh: item.meaningZh,
    value: item.value,
    tier: item.tier,
    channel: item.channel,
    vertical: item.vertical,
    href: item.href,
  })),
  ...socialVisualKeywords.map((item) => ({
    phrase: item.phrase,
    meaningZh: item.meaningZh,
    value: 5,
    tier: "traffic" as const,
    channel: "social" as const,
    vertical: "villa-custom",
    href: item.href,
  })),
  ...seoProcurementKeywords.map((item) => ({
    phrase: item.phrase,
    meaningZh: item.meaningZh,
    value: 5,
    tier: "intent" as const,
    channel: "seo" as const,
    vertical: "china-supply-chain",
    href: item.href,
  })),
  {
    phrase: "SonaBuild",
    meaningZh: "品牌正式名",
    value: 5,
    tier: "brand" as const,
    channel: "brand" as const,
    vertical: "china-supply-chain",
    href: "/",
  },
  {
    phrase: "Whole-House Building Materials & Project Solutions",
    meaningZh: "全屋建材与工程解决方案",
    value: 5,
    tier: "brand" as const,
    channel: "brand" as const,
    vertical: "project-procurement",
    href: "/#pillars",
  },
  {
    phrase: "China Project Sourcing Partner",
    meaningZh: "中国项目采购合作伙伴",
    value: 5,
    tier: "brand" as const,
    channel: "brand" as const,
    vertical: "china-supply-chain",
    href: "/factory",
  },
] as const;

export const quartziteSlabs = [
  {
    name: "Taj Mahal Quartzite",
    look: "Soft ivory with taupe and gold veining — RH greige calm",
    bestFor: "Kitchen islands, vanities, quiet feature walls",
    finish: "Polished / honed / leathered",
    image: "/scenes/pin-bright-quartzite-kitchen.jpg",
    alt: "Soft ivory quartzite kitchen island",
  },
  {
    name: "Cristallo Quartzite",
    look: "Translucent crystal whites with subtle shimmer",
    bestFor: "Backlit islands, spa walls, statement bars",
    finish: "Polished",
    image: "/scenes/pin-stone-island-detail.jpg",
    alt: "Luminous quartzite edge detail",
  },
  {
    name: "Patagonia Quartzite",
    look: "Bold graphite and gold movement",
    bestFor: "Feature walls, foyer cladding, sculptural islands",
    finish: "Polished / leathered",
    image: "/scenes/pin-feature-wall-warm.jpg",
    alt: "Warm dramatic feature wall",
  },
  {
    name: "Super White Quartzite",
    look: "Crisp white with gray marble-like veins",
    bestFor: "Open kitchens, book-matched TV walls",
    finish: "Polished / honed",
    image: "/scenes/sona-waterfall-island.jpg",
    alt: "Light quartzite open kitchen",
  },
  {
    name: "Sea Pearl Quartzite",
    look: "Silvery pearls and soft coastal neutrals",
    bestFor: "Primary baths, powder rooms, spa walls",
    finish: "Honed / polished",
    image: "/scenes/sona-spa-bath.jpg",
    alt: "Soft bath vanity stone",
  },
  {
    name: "Mont Blanc Quartzite",
    look: "Alpine white with delicate linear veins",
    bestFor: "Minimal kitchens and primary suites",
    finish: "Polished / honed",
    image: "/scenes/sona-hero-kitchen.jpg",
    alt: "Minimal quartzite island",
  },
  {
    name: "White Macaubas Quartzite",
    look: "Brazilian white with flowing gray ribbons",
    bestFor: "Waterfall islands and gallery walls",
    finish: "Polished",
    image: "/scenes/pin-vanity-suite.jpg",
    alt: "Suite vanity quartzite look",
  },
  {
    name: "Fantasy Brown Quartzite",
    look: "Warm browns and cream watercolor movement",
    bestFor: "Libraries, wine rooms, warm great rooms",
    finish: "Polished / leathered",
    image: "/scenes/sona-fireplace.jpg",
    alt: "Warm fireplace stone mood",
  },
] as const;

export const signatureApplications = [
  {
    name: "Custom Kitchen Cabinets & Island",
    nameZh: "定制橱柜与岛台",
    stone: "Wood millwork + stone top",
    trend: "Pinterest · Custom Cabinets",
    blurb:
      "Floor-to-ceiling custom cabinets with a marble island — Dream Home kitchen content for Luxury Home Design boards.",
    details:
      "Cabinet layouts, stone tops, and window-wall coordination in one package.",
    image: "/scenes/sona-kitchen-cabinets.jpg",
    alt: "Custom Cabinets Kitchen Design scene",
  },
  {
    name: "Waterfall Island",
    nameZh: "瀑布式岛台",
    stone: "Taj Mahal / Super White",
    trend: "Pinterest · Kitchen Design",
    blurb:
      "Mitred waterfall ends carry vein lines from countertop to floor for a monolithic residential island.",
    details:
      "Book-matched or continuous-vein layout, sink and cooktop cutouts.",
    image: "/scenes/pin-modern-villa-living.jpg",
    alt: "Luxury Home Design living wall",
  },
  {
    name: "Full-Height Splash",
    nameZh: "全高石材灶墙",
    stone: "Taj Mahal / Cristallo",
    trend: "Pinterest · Home Renovation",
    blurb:
      "One continuous slab from counter to ceiling behind the range — no tile grout lines.",
    details:
      "Outlet nesting, heat clearance notes, matched perimeter tops.",
    image: "/scenes/pin-foyer-stair.jpg",
    alt: "Dream Home foyer stair",
  },
  {
    name: "Book-Matched Feature Wall",
    nameZh: "对纹石材背景墙",
    stone: "Patagonia / marble quartzite",
    trend: "Pinterest · Luxury Home Design",
    blurb:
      "Mirrored slab pairs create butterfly veining on fireplace, TV, or arrival walls.",
    details:
      "Sequenced slab photos, seam planning, polished or leathered finish.",
    image: "/scenes/pin-pool-terrace.jpg",
    alt: "Modern Villa pool terrace",
  },
  {
    name: "Primary Spa Wet Room",
    nameZh: "主卧湿区整装",
    stone: "Sea Pearl / Mont Blanc",
    trend: "Pinterest · Dream Home",
    blurb:
      "Vanity tops, shower walls, and benches in one matched stone language.",
    details:
      "Basin cutouts, waterproof detailing notes, honed or polished finishes.",
    image: "/scenes/pin-villa-exterior.jpg",
    alt: "Modern Villa exterior board",
  },
  {
    name: "Courtyard & Pool Deck",
    nameZh: "庭院与泳池铺装",
    stone: "Travertine / granite / sintered",
    trend: "Pinterest · Modern Villa",
    blurb:
      "Exterior paving and coping that continue the kitchen stone story outdoors.",
    details:
      "Slip-aware textures, climate notes, matched seating walls.",
    image: "/scenes/pin-vanity-suite.jpg",
    alt: "Interior Design suite stone vanity",
  },
] as const;

export const mansionApplications = [
  {
    name: "Grand Foyer Flooring",
    stone: "Large-format quartzite or marble",
    blurb:
      "Arrival floors with continuous veining that set the tone for the home.",
    image: "/scenes/sona-courtyard.jpg",
    alt: "Courtyard paving whole-house package",
  },
  {
    name: "Floating Stair Cladding",
    stone: "Quartzite treads & risers",
    blurb:
      "Precision stair stone with matching wall panels for sculptural movement.",
    image: "/scenes/sona-estate-dusk.jpg",
    alt: "Estate facade Luxury Home Design",
  },
  {
    name: "Custom Kitchen Cabinets",
    stone: "Millwork + stone island",
    blurb:
      "Kitchen Cabinets and Custom Cabinets that anchor Modern Villa renovations.",
    image: "/scenes/sona-great-room.jpg",
    alt: "Great room stone Interior Design",
  },
  {
    name: "Primary Spa Wet Room",
    stone: "Sea Pearl / Mont Blanc",
    blurb:
      "Vanity tops, shower walls, and benches in moisture-ready luxury stone.",
    image: "/scenes/sona-fireplace.jpg",
    alt: "Fireplace cladding villa package",
  },
  {
    name: "Great Room Feature Wall",
    stone: "Patagonia / book-matched quartzite",
    blurb:
      "Fireplace and media walls with dramatic veining from one slab batch.",
    image: "/scenes/pin-bright-quartzite-kitchen.jpg",
    alt: "Kitchen quartzite villa package",
  },
  {
    name: "Pool Terrace & Courtyard",
    stone: "Travertine / granite / outdoor sintered",
    blurb:
      "Non-slip paving that continues the indoor stone story outdoors.",
    image: "/scenes/pin-stone-island-detail.jpg",
    alt: "Island detail villa package",
  },
] as const;
