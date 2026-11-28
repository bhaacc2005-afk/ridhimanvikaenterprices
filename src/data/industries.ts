export interface Industry {
  name: string;
  description: string;
  icon: string;
}

export const industries: Industry[] = [
  {
    name: "Government Departments",
    description:
      "Supporting government departments with contracting, manpower, facility management  logistics services as required.",
    icon: "Landmark",
  },
  {
    name: "Corporate Offices",
    description:
      "Providing housekeeping, security, manpower  facility support services for corporate office environments.",
    icon: "Building2",
  },
  {
    name: "Manufacturing & Industrial Units",
    description:
      "Serving manufacturing facilities and industrial operations with manpower, transport  contracting services.",
    icon: "Factory",
  },
  {
    name: "Hospitals & Healthcare Institutions",
    description:
      "Supplying medical products, housekeeping  staffing support to hospitals and healthcare facilities.",
    icon: "Stethoscope",
  },
  {
    name: "Educational Institutions",
    description:
      "Offering housekeeping, security, transport  maintenance services for schools, colleges  universities.",
    icon: "GraduationCap",
  },
  {
    name: "Commercial Establishments",
    description:
      "Providing integrated facility management, security  operational support for commercial premises.",
    icon: "Store",
  },
  {
    name: "Infrastructure & Construction Projects",
    description:
      "Supporting infrastructure and construction projects with civil works, electrical contracting, manpower  logistics.",
    icon: "HardHat",
  },
];

