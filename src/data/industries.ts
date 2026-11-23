export interface Industry {
  name: string;
  description: string;
  icon: string;
}

export const industries: Industry[] = [
  {
    name: "Government Departments",
    description:
      "Supporting government departments with contracting, manpower, facility management, and logistics services as required.",
    icon: "Landmark",
  },
  {
    name: "Corporate Offices",
    description:
      "Providing housekeeping, security, manpower, and facility support services for corporate office environments.",
    icon: "Building2",
  },
  {
    name: "Manufacturing & Industrial Units",
    description:
      "Serving manufacturing facilities and industrial operations with manpower, transport, and contracting services.",
    icon: "Factory",
  },
  {
    name: "Hospitals & Healthcare Institutions",
    description:
      "Supplying medical products, housekeeping, and staffing support to hospitals and healthcare facilities.",
    icon: "Stethoscope",
  },
  {
    name: "Educational Institutions",
    description:
      "Offering housekeeping, security, transport, and maintenance services for schools, colleges, and universities.",
    icon: "GraduationCap",
  },
  {
    name: "Commercial Establishments",
    description:
      "Providing integrated facility management, security, and operational support for commercial premises.",
    icon: "Store",
  },
  {
    name: "Infrastructure & Construction Projects",
    description:
      "Supporting infrastructure and construction projects with civil works, electrical contracting, manpower, and logistics.",
    icon: "HardHat",
  },
];

