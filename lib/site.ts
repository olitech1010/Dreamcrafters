export const company = {
  name: "Dream Crafters Designs",
  location: "Lashibi, Tema, Greater Accra, Ghana",
  phone: "059 351 2256",
  phoneHref: "tel:+233593512256",
  whatsapp: "050 881 9351",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/233508819351?text=${encodeURIComponent(message)}`;

export const nav = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Drawing Store", "/drawing-store"],
  ["Custom Design", "/custom-design"],
  ["Construction", "/construction"],
  ["Projects", "/projects"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
] as const;

export const services = [
  ["Architectural Design", "svc-architecture", "Homes, offices and industrial buildings planned around how you will use them."],
  ["Structural Design & Engineering", "svc-structural", "Foundations, concrete and steel members analysed and detailed for safety."],
  ["Construction Drawings", "svc-drawings", "Working drawings, details and building permit packages."],
  ["Roofing & Truss Design", "svc-roofing", "Timber and steel trusses, roof framing and long-span systems."],
  ["3D Modelling & Visualization", "svc-3d", "See your building in realistic renders before a block is laid."],
  ["Bill of Quantities", "svc-boq", "Material quantities and cost estimates to plan your budget."],
  ["General Construction", "svc-construction", "From foundation to finishing, new builds and remodelling."],
  ["Project Management & Supervision", "svc-management", "Coordination, quality control and progress monitoring on site."],
] as const;

// Sample listings to show the layout. Replace with real packages and prices.
export const plans = [
  { name: "Courtyard Family Home", type: "Residential", beds: 4, floors: 2, pack: "Architectural + Structural", image: "plan-1" },
  { name: "Brick Accent Townhouse", type: "Residential", beds: 3, floors: 2, pack: "Architectural", image: "plan-2" },
  { name: "Curved Corner Apartments", type: "Apartment", beds: 2, floors: 3, pack: "Complete Documentation", image: "plan-3" },
  { name: "Poolside Bungalow", type: "Bungalow", beds: 3, floors: 1, pack: "Architectural", image: "plan-4" },
];

// Illustrative categories until the company's own project photos are supplied.
export const showcase = [
  ["Residential", "work-residential"],
  ["Commercial", "work-commercial"],
  ["Industrial", "work-industrial"],
  ["Structural works", "work-structural"],
] as const;

// Add only genuine reviews, with the client's permission. Hidden while empty.
export const testimonials: { name: string; project: string; quote: string }[] = [];

export const serviceItems: Record<string, string[]> = {
  "svc-architecture": ["Residential building design", "Commercial building design", "Office building design", "Industrial building design", "Floor plans and space planning", "Elevations and sections", "Building extensions", "Renovation and remodelling"],
  "svc-structural": ["Structural analysis and design", "Foundation and footing design", "Reinforced concrete design", "Beam and column design", "Slab design", "Steel structural design", "Structural detailing", "Reinforcement schedules"],
  "svc-drawings": ["Architectural working drawings", "Structural working drawings", "Construction details", "Technical documentation", "Building permit drawing packages"],
  "svc-roofing": ["Timber roof truss design", "Steel roof truss design", "Roof framing and detailing", "Long-span roofing systems", "Roofing material recommendations"],
  "svc-3d": ["3D architectural modelling", "Exterior rendering", "Interior rendering", "Realistic architectural visualization", "Walkthrough presentations"],
  "svc-boq": ["Building material estimates", "Concrete quantity calculations", "Reinforcement quantity schedules", "Roofing material estimates", "Project cost estimates"],
  "svc-construction": ["Residential, commercial and industrial construction", "Foundation works", "Structural works", "Roofing installation", "Building finishing", "Renovation and remodelling"],
  "svc-management": ["Construction supervision", "Project coordination", "Quality control", "Progress monitoring", "Material and workmanship checks"],
};
