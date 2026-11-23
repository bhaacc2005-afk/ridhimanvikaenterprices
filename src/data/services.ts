export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
  image?: string;
  imageAlt?: string;
  imageTag?: string;
}

export const services: Service[] = [
  {
    slug: "transport-services",
    title: "Transport Services",
    shortDescription:
      "Comprehensive transportation solutions for businesses and institutions, covering operational transport requirements with reliable coordination.",
    fullDescription:
      "Ridhimanvika Enterprises provides transportation solutions designed to meet the varied needs of businesses and institutional clients. Our transport services cover operational requirements ranging from routine business transportation to coordinated logistics support for organizations.\n\nWe focus on understanding the specific transport needs of each client and planning the appropriate resources and schedules to ensure consistent, dependable service delivery. Our approach emphasises coordination, punctuality, and clear communication with clients throughout the engagement.",
    icon: "Truck",
    image: "/images/transport/goods-carrier-heavy-cargo.jpg",
    imageAlt: "Commercial Goods Transport & Freight Cargo Truck",
    imageTag: "Commercial Goods Transport",
    features: [
      "Business and institutional transport arrangements",
      "Transport coordination and scheduling",
      "Logistics support for organizational operations",
      "Flexible transport solutions for varying requirements",
      "Reliable service planning and execution",
    ],
  },
  {
    slug: "road-carrier-services",
    title: "Road Carrier Services",
    shortDescription:
      "Road transportation of goods with structured planning, timely dispatches, and dependable delivery coordination across routes.",
    fullDescription:
      "Our road carrier services support the movement of goods across designated routes with a focus on structured planning and dependable execution. We provide commercial road carrier solutions for businesses that require consistent goods transportation.\n\nFrom dispatch planning to delivery coordination, our team manages the operational details to ensure goods reach their destination as planned. We work with clients to understand their cargo requirements, preferred timelines, and delivery expectations.",
    icon: "Package",
    image: "/images/transport/road-carrier-highway-container.jpg",
    imageAlt: "Long-Haul Commercial Road Carrier Container Truck on Highway",
    imageTag: "Highway Freight & Road Carrier Transport",
    features: [
      "Commercial road transportation of goods",
      "Route planning and dispatch coordination",
      "Timely goods movement and delivery",
      "Cargo handling and transportation management",
      "Coordination with clients on delivery schedules",
    ],
  },
  {
    slug: "goods-transport-agency",
    title: "Goods Transport Agency",
    shortDescription:
      "Goods transportation arrangements and cargo movement coordination, connecting businesses with reliable delivery solutions.",
    fullDescription:
      "As a registered goods transport agency, Ridhimanvika Enterprises arranges and coordinates the transportation of goods for business clients. We manage the logistics of cargo movement, ensuring that goods are transported efficiently from origin to destination.\n\nOur agency services include arranging transportation, coordinating with carriers, managing documentation, and providing delivery updates to clients. We serve businesses that need a dependable partner for their goods transportation requirements.",
    icon: "ClipboardList",
    image: "/images/transport/goods-consignment-cargo-loading.jpg",
    imageAlt: "Commercial Cargo Consignments & Box Freight Loading",
    imageTag: "Goods Transport Agency (GTA) Cargo",
    features: [
      "Goods transportation arrangements",
      "Cargo movement and delivery coordination",
      "Transportation documentation management",
      "Delivery tracking and client updates",
      "Support for business logistics requirements",
    ],
  },
  {
    slug: "manpower-supply",
    title: "Manpower Supply",
    shortDescription:
      "Supplying skilled, semi-skilled, and unskilled manpower for organizations, subject to actual availability and applicable requirements.",
    fullDescription:
      "Ridhimanvika Enterprises provides manpower supply services to organizations that require additional workforce support. We supply skilled, semi-skilled, and unskilled personnel based on actual availability and the specific requirements of each engagement.\n\nOur manpower services are designed to support businesses, institutions, and project sites that need reliable staffing support. We coordinate the deployment of personnel, manage workforce logistics, and maintain communication with clients to ensure staffing needs are met professionally.\n\nAll manpower supply is subject to actual availability and applicable regulatory requirements.",
    icon: "Users",
    image: "/images/manpower/manpower-industrial-factory.jpg",
    imageAlt: "Industrial Plant & Facility Workforce Staffing",
    imageTag: "Workforce Staffing & Industrial Labor",
    features: [
      "Skilled, semi-skilled, and unskilled manpower supply",
      "Workforce staffing for businesses and institutions",
      "Contract-based manpower deployment",
      "Personnel coordination and management",
      "Flexible staffing to match project requirements",
    ],
  },
  {
    slug: "housekeeping-services",
    title: "Housekeeping Services",
    shortDescription:
      "Professional housekeeping and facility cleaning services for offices, commercial buildings, and institutional premises.",
    fullDescription:
      "We provide professional housekeeping services for offices, commercial buildings, institutional premises, and other facilities that require regular cleaning and maintenance. Our housekeeping teams are coordinated to deliver consistent cleaning standards.\n\nOur services cover daily housekeeping operations, periodic deep cleaning, and facility maintenance support. We work with clients to understand their specific cleanliness standards and scheduling requirements, ensuring that premises are maintained to a professional standard.",
    icon: "Sparkles",
    image: "/images/housekeeping/housekeeping-corporate-facility.jpg",
    imageAlt: "Commercial Facility Housekeeping & Janitorial Staff",
    imageTag: "Commercial Housekeeping & Facility Upkeep",
    features: [
      "Office and commercial building cleaning",
      "Institutional housekeeping support",
      "Facility maintenance and cleaning staff deployment",
      "Scheduled cleaning operations",
      "Customised housekeeping plans for different premises",
    ],
  },
  {
    slug: "security-services",
    title: "Security Services",
    shortDescription:
      "Security personnel deployment for commercial premises and establishments, subject to applicable licences and regulatory approvals.",
    fullDescription:
      "Ridhimanvika Enterprises provides security staffing services for commercial premises, offices, and establishments. We deploy security personnel to support the safety and access management requirements of our clients.\n\nOur security services include the supply of trained security staff for commercial premises, institutional facilities, and project sites. All security services are provided subject to applicable licences, regulatory approvals, and legal requirements.\n\nWe coordinate with clients to understand their specific security requirements and deploy appropriate personnel accordingly.",
    icon: "Shield",
    image: "/images/security/security-gate-guard-entrance.jpg",
    imageAlt: "Uniformed Security Personnel & Gate Access Management",
    imageTag: "Premises Security & Access Control",
    features: [
      "Security personnel supply for establishments",
      "Commercial premises security staffing",
      "Access management support",
      "Security coordination for facilities",
      "Subject to applicable licences and approvals",
    ],
  },
  {
    slug: "electrical-contract-works",
    title: "Electrical Contract Works",
    shortDescription:
      "Electrical installation, wiring, maintenance, and contracting services for buildings, facilities, and project sites.",
    fullDescription:
      "Our electrical contract works division handles electrical installation, wiring, and maintenance projects for commercial buildings, institutional facilities, and construction sites. We undertake electrical contracting assignments with attention to safety standards and professional workmanship.\n\nFrom new installations to maintenance and repair works, our electrical services cover a range of project requirements. We coordinate with clients and project teams to plan and execute electrical works within agreed timelines and specifications.",
    icon: "Zap",
    image: "/images/electrical/electrical-panel-switchboard-wiring.jpg",
    imageAlt: "Industrial Switchboard Wiring & Electrical Panel Works",
    imageTag: "Electrical Contracting & Installation",
    features: [
      "Electrical installation for buildings and facilities",
      "Wiring and electrical system setup",
      "Electrical maintenance and repair works",
      "Electrical contracting for construction projects",
      "Coordination with project teams on electrical requirements",
    ],
  },
  {
    slug: "civil-contract-works",
    title: "Civil Contract Works",
    shortDescription:
      "Civil construction, building repair, maintenance, and infrastructure-related contracting works for various project requirements.",
    fullDescription:
      "Ridhimanvika Enterprises undertakes civil contract works including construction, building repair, maintenance, and infrastructure-related projects. Our civil works services are designed to support organisations and project owners who require reliable contracting support.\n\nWe handle civil construction assignments with structured planning, resource coordination, and attention to project specifications. Our approach focuses on clear communication with clients, adherence to agreed timelines, and responsible execution of construction and maintenance works.",
    icon: "HardHat",
    image: "/images/civil/civil-construction-reinforcement.jpg",
    imageAlt: "Structural Steel Reinforcement & Building Civil Construction",
    imageTag: "Civil Construction & Structural Works",
    features: [
      "Civil construction and building works",
      "Building repair and renovation",
      "Infrastructure maintenance and upkeep",
      "Civil contracting for institutional and commercial projects",
      "Project planning and execution coordination",
    ],
  },
  {
    slug: "medical-surgical-distribution",
    title: "Medical & Surgical Distribution",
    shortDescription:
      "Distribution of medical supplies, surgical equipment, and instruments to eligible institutions and healthcare organisations.",
    fullDescription:
      "Our medical and surgical distribution services cover the supply of medical products, surgical equipment, and instruments to eligible institutions and healthcare organisations. We serve as a distribution partner for hospitals, clinics, and other healthcare facilities.\n\nWe coordinate the procurement, storage, and delivery of medical and surgical products with attention to handling requirements and delivery timelines. All distribution activities are conducted in accordance with applicable regulations and institutional procurement standards.",
    icon: "Stethoscope",
    image: "/images/medical/medical-ambulance-fleet.jpg",
    imageAlt: "Institutional Medical & Emergency Patient Transport Fleet",
    imageTag: "Medical Distribution & Patient Transport",
    features: [
      "Medical supplies & surgical product distribution",
      "Institutional healthcare transport and fleet support",
      "Supply to hospitals, clinics, and health institutions",
      "Emergency medical equipment coordination",
      "Compliance with applicable healthcare standards",
    ],
  },
];

export const transportGallery = [
  {
    title: "Highway Container Road Carriers",
    category: "Road Carrier Services",
    image: "/images/transport/road-carrier-highway-container.jpg",
    description: "Long-haul interstate road carriage, container goods transportation, and scheduled highway freight movement.",
  },
  {
    title: "Commercial Cargo & Freight Loading",
    category: "Goods Transport Agency (GTA)",
    image: "/images/transport/goods-consignment-cargo-loading.jpg",
    description: "Commercial box freight, consolidated cartons, warehouse dispatches, and multi-truck cargo logistics coordination.",
  },
  {
    title: "Heavy Goods Transport & Bulk Haulage",
    category: "Commercial Road Carriers",
    image: "/images/transport/goods-carrier-heavy-cargo.jpg",
    description: "Full truckload (FTL) commercial cargo transport, bulk packaging shipments, and interstate material delivery.",
  },
  {
    title: "Local Goods Delivery & Last-Mile Dispatch",
    category: "Transport Services",
    image: "/images/transport/goods-last-mile-distribution.jpg",
    description: "Prompt city cargo dispatches, secondary freight distribution, and commercial goods delivery to distribution points.",
  },
];

export const civilGallery = [
  {
    title: "Structural Concrete & Rebar Reinforcement",
    category: "Civil Construction & RCC",
    image: "/images/civil/civil-construction-reinforcement.jpg",
    description: "Heavy reinforcement steel binding, column rebar cages, concrete shuttering, and structural building framework.",
  },
  {
    title: "Bridge & Elevated Infrastructure Maintenance",
    category: "Infrastructure Contracting",
    image: "/images/civil/civil-bridge-infrastructure.jpg",
    description: "Structural maintenance, elevated girder cabling, bridge inspection, and civil works on public transport corridors.",
  },
];

export const securityGallery = [
  {
    title: "Premises Access Control & Gate Security",
    category: "Access Management",
    image: "/images/security/security-gate-guard-entrance.jpg",
    description: "Uniformed security personnel stationed at entry gates, visitor logging, barrier monitoring, and access verification for facilities.",
  },
  {
    title: "Commercial Perimeter Patrol & Vigilance",
    category: "Commercial Security Staffing",
    image: "/images/security/security-patrol-commercial-perimeter.jpg",
    description: "Routine perimeter rounds, property vigilance, incident deterrence, and facility security coordination across commercial establishments.",
  },
];

export const electricalGallery = [
  {
    title: "Switchboard & Distribution Panel Wiring",
    category: "Commercial Electrical Contracting",
    image: "/images/electrical/electrical-panel-switchboard-wiring.jpg",
    description: "Industrial main switchboard setup, power distribution wiring, busbar connections, and circuit breaker installations.",
  },
  {
    title: "Circuit Testing & Distribution Board Maintenance",
    category: "Testing & Commissioning",
    image: "/images/electrical/electrical-testing-distribution-board.jpg",
    description: "Multimeter testing, line diagnostic inspections, breaker calibration, and electrical distribution upkeep.",
  },
  {
    title: "Industrial Electrical Upkeep & Control Systems",
    category: "Preventative Maintenance",
    image: "/images/electrical/electrical-industrial-maintenance-meter.jpg",
    description: "Voltage load testing, equipment control panel troubleshooting, and periodic safety audits for commercial premises.",
  },
];

export const manpowerGallery = [
  {
    title: "Industrial & Manufacturing Staffing",
    category: "Skilled & Semi-Skilled Workforce",
    image: "/images/manpower/manpower-industrial-factory.jpg",
    description: "Workforce mobilization for industrial complexes, manufacturing factories, assembly units, and production lines.",
  },
  {
    title: "Construction & Site Operations Labor",
    category: "Site Crews & Construction",
    image: "/images/manpower/manpower-construction-briefing.jpg",
    description: "Safety-equipped on-site construction workers, daily wage workforce, masonry assistants, and material handlers.",
  },
  {
    title: "Technical Supervisors & Project Engineers",
    category: "Supervisory & Quality Control",
    image: "/images/manpower/manpower-supervisors-engineers.jpg",
    description: "Experienced site engineers, safety officers, and field supervisors overseeing timely execution and statutory standards.",
  },
];

export const housekeepingGallery = [
  {
    title: "Commercial & Office Housekeeping",
    category: "Corporate & Hospitality",
    image: "/images/housekeeping/housekeeping-corporate-facility.jpg",
    description: "Daily office cleaning, floor polishing, janitorial staff deployment, and corporate facility upkeep.",
  },
  {
    title: "Facility Maintenance & Deep Sanitation",
    category: "Deep Cleaning & Maintenance",
    image: "/images/housekeeping/housekeeping-outdoor-sanitation.jpg",
    description: "Heavy-duty facility sanitization, outdoor premises upkeep, waste management, and periodic deep cleaning.",
  },
  {
    title: "Institutional & Transit Premises Cleaning",
    category: "Institutional Support",
    image: "/images/housekeeping/housekeeping-transit-public.jpg",
    description: "Scheduled cleaning crews for transit hubs, educational institutions, government campuses, and public premises.",
  },
];

export const medicalGallery = [
  {
    title: "Institutional Ambulance & Medical Fleet",
    category: "Healthcare Fleet Logistics",
    image: "/images/medical/medical-ambulance-fleet.jpg",
    description: "Dedicated institutional ambulance vehicles, hospital fleet coordination, and patient transfer logistics.",
  },
  {
    title: "Critical Care & Patient Monitoring Equipment",
    category: "Medical Equipment Support",
    image: "/images/medical/medical-emergency-care-interior.jpg",
    description: "On-board life support instruments, vitals monitoring systems, oxygen delivery apparatus, and diagnostic equipment.",
  },
  {
    title: "Emergency Patient Transfer & Healthcare Response",
    category: "Healthcare Logistics",
    image: "/images/medical/medical-patient-transport-response.jpg",
    description: "Emergency gurney mobilization, rapid transit response, and coordinated healthcare transfer support.",
  },
];
