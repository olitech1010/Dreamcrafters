// SAMPLE drawing packages that show how the store works. Replace with real designs.
// Leave price undefined until it is confirmed: the site then says "Price on request".
export const categories = ["Residential", "Commercial", "Industrial", "Other"] as const;

export const packages = {
  arch: {
    name: "Architectural Drawings",
    includes: ["Floor plans", "Elevations", "Sections", "Relevant architectural details"],
    excludes: "Structural, foundation and reinforcement drawings are not included.",
  },
  structural: {
    name: "Architectural + Structural Drawings",
    includes: ["Everything in Architectural Drawings", "Foundation details", "Framing and structural details", "Reinforcement details"],
    excludes: "Permit fees, site investigation and changes to the design are not included.",
  },
  complete: {
    name: "Complete Construction Documentation",
    includes: ["Architectural and structural documentation", "Additional technical documents agreed with you"],
    excludes: "The additional documents are confirmed in writing before purchase.",
  },
} as const;
export type PackageId = keyof typeof packages;

export type Plan = {
  slug: string; name: string; ref: string;
  category: (typeof categories)[number]; type: string;
  beds?: number; floors: number; area?: string;
  images: string[]; description: string;
  packages: PackageId[];
  price?: Partial<Record<PackageId, number>>; // GH₵
  featured?: boolean; added: string;
};

const all: PackageId[] = ["arch", "structural", "complete"];

export const plans: Plan[] = [
  { slug: "courtyard-family-home", name: "Courtyard Family Home", ref: "DC-D001", category: "Residential", type: "Multi-storey house", beds: 4, floors: 2, images: ["plan-1", "work-residential"], description: "A family home with living spaces that open to a private courtyard.", packages: all, featured: true, added: "2026-12-01" },
  { slug: "brick-accent-townhouse", name: "Brick Accent Townhouse", ref: "DC-D002", category: "Residential", type: "Duplex", beds: 3, floors: 2, images: ["plan-2", "work-residential"], description: "A compact two-storey house with a warm brick feature wall.", packages: all, featured: true, added: "2026-12-04" },
  { slug: "curved-corner-apartments", name: "Curved Corner Apartments", ref: "DC-D003", category: "Other", type: "Apartment building", beds: 2, floors: 3, images: ["plan-3"], description: "Three floors of two-bedroom apartments for a corner plot.", packages: all, featured: true, added: "2026-12-06" },
  { slug: "poolside-bungalow", name: "Poolside Bungalow", ref: "DC-D004", category: "Residential", type: "Bungalow", beds: 3, floors: 1, images: ["plan-4", "svc-3d"], description: "A single-storey home with wide sliding doors to the garden and pool.", packages: all, featured: true, added: "2026-12-08" },
  { slug: "modern-villa", name: "Modern Terrace Villa", ref: "DC-D005", category: "Residential", type: "Multi-storey house", beds: 5, floors: 2, images: ["svc-architecture", "svc-3d"], description: "A five-bedroom villa with stepped terraces.", packages: all, added: "2026-12-12" },
  { slug: "city-office-block", name: "City Office Block", ref: "DC-D006", category: "Commercial", type: "Office", floors: 8, images: ["work-commercial"], description: "Flexible office floors around a central core.", packages: all, added: "2026-12-15" },
  { slug: "clear-span-warehouse", name: "Clear Span Warehouse", ref: "DC-D007", category: "Industrial", type: "Warehouse", floors: 1, images: ["work-industrial"], description: "A wide-span storage building with a clear floor.", packages: ["structural", "complete"], added: "2026-12-18" },
  { slug: "pitched-roof-truss-set", name: "Pitched Roof Truss Set", ref: "DC-D008", category: "Other", type: "Roofing and truss design", floors: 1, images: ["svc-roofing"], description: "Truss layout and details for a multi-pitch roof.", packages: ["structural"], added: "2026-12-20" },
];

export const findPlan = (slug: string) => plans.find((p) => p.slug === slug);
export const money = (n?: number) => (n === undefined ? "Price on request" : `GH₵ ${n.toLocaleString("en-GH")}`);
export const fromPrice = (p: Plan) => {
  const all = p.packages.map((id) => p.price?.[id]).filter((n): n is number => n !== undefined);
  return all.length ? `From ${money(Math.min(...all))}` : money();
};
