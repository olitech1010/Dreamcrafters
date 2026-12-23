// Sample entries that show how the portfolio works. Replace with the company's own
// projects: real name, reference, location, status (Proposed, Ongoing or Completed),
// photographs and drawings. Images here are stock, not Dream Crafters' work.
export const categories = ["Residential", "Commercial", "Industrial", "Architectural Designs", "Structural Engineering", "Roofing and Truss", "Construction"] as const;

export type Project = {
  slug: string;
  name: string;
  ref: string;
  categories: (typeof categories)[number][];
  location?: string;
  status?: "Proposed" | "Ongoing" | "Completed";
  description: string;
  images: string[];
};

export const projects: Project[] = [
  { slug: "family-residence", name: "Family Residence", ref: "DC-S01", categories: ["Residential", "Architectural Designs"],
    description: "A two-storey family home planned around open living space and natural light.", images: ["plan-1", "work-residential", "svc-architecture"] },
  { slug: "office-towers", name: "Office Development", ref: "DC-S02", categories: ["Commercial", "Architectural Designs"],
    description: "A multi-storey commercial building with flexible office floors.", images: ["work-commercial", "cta"] },
  { slug: "warehouse", name: "Warehouse Facility", ref: "DC-S03", categories: ["Industrial", "Structural Engineering"],
    description: "A wide-span storage building designed for clear floor space and easy loading.", images: ["work-industrial"] },
  { slug: "reinforced-frame", name: "Reinforced Concrete Frame", ref: "DC-S04", categories: ["Structural Engineering", "Construction"],
    description: "Columns, beams and slabs detailed with reinforcement schedules for site use.", images: ["svc-structural", "work-structural", "svc-construction"] },
  { slug: "pitched-roof", name: "Pitched Roof and Trusses", ref: "DC-S05", categories: ["Residential", "Roofing and Truss"],
    description: "Truss layout and roof framing for a home with several roof pitches.", images: ["svc-roofing"] },
  { slug: "site-supervision", name: "Building Under Construction", ref: "DC-S06", categories: ["Construction", "Commercial"],
    description: "Supervision of structural works, with quality checks and progress monitoring.", images: ["hero-build", "svc-management"] },
];
