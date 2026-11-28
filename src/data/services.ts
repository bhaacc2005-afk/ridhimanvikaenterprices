export interface ServiceImage {
  url: string;
  alt: string;
  tag: string;
}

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
  images: ServiceImage[];
  highlights?: { label: string; value: string }[];
  operationalDetails?: { title: string; text: string }[];
}

export const services: Service[] = [
  {
    slug: "transport-services",
    title: "Transport Services",
    shortDescription:
      "Comprehensive multi-modal transportation solutions for commercial, industrial, and institutional organizations with dependable route coordination and modern fleet support.",
    fullDescription:
      "Ridhimanvika Enterprises provides structured transportation solutions engineered to satisfy the demanding logistical requirements of corporate enterprises, industrial complexes, and institutional clients. Our transport network manages everything from recurring personnel transit and daily corporate logistics to heavy cargo and bulk consignment haulage across Telangana and southern regional corridors.\n\nWe analyze each client's specific transport parameters, cargo sensitivity, and schedule constraints to implement tailored transport schedules. Every engagement is backed by disciplined dispatch management, dedicated vehicle assignments, punctuality protocols, and responsive real-time client communication throughout the contract lifecycle.\n\nWhether your enterprise requires dedicated contract vehicles, intermittent distribution support, or specialized multi-point material supply, our firm provides flexible, transparent, and professionally managed transport execution.",
    icon: "Truck",
    image: "/images/transport/goods-carrier-heavy-cargo.jpg",
    imageAlt: "Commercial Goods Transport & Freight Cargo Truck",
    imageTag: "Commercial Goods Transport",
    images: [
      {
        url: "/images/transport/goods-carrier-heavy-cargo.jpg",
        alt: "Commercial Goods Transport & Freight Cargo Truck",
        tag: "Heavy Goods Transport",
      },
      {
        url: "/images/transport/transport-fleet-van.jpg",
        alt: "Commercial Logistics Van Fleet for Business Deliveries",
        tag: "Commercial Logistics Fleet",
      },
      {
        url: "/images/transport/goods-last-mile-distribution.jpg",
        alt: "Local Goods Cargo & Last-Mile Delivery Vehicle",
        tag: "Last-Mile Distribution",
      },
      {
        url: "/images/transport/commercial-logistics-trucks-depot.jpg",
        alt: "Commercial Logistics Terminal & Trucks Depot",
        tag: "Logistics Hub & Depot",
      },
    ],
    features: [
      "Commercial and institutional fleet transport arrangements",
      "Route planning, dispatch scheduling, and transit coordination",
      "Daily logistics support for manufacturing and corporate operations",
      "Dedicated contract vehicles and on-demand surge transport capacity",
      "Multi-point cargo pickup and regional distribution networks",
      "Rigorous vehicle safety inspections and verified driver deployment",
      "Complete transit documentation and consignment manifest tracking",
      "24x7 responsive dispatch coordination for contracted partners",
    ],
    highlights: [
      { label: "Fleet Readiness", value: "Multi-ton Commercial Vehicles & Transit Vans" },
      { label: "Coverage", value: "Intrastate, Regional Hubs & Inter-city Corridors" },
      { label: "Contract Model", value: "Dedicated Monthly Retainer / Project-Based SLAs" },
    ],
    operationalDetails: [
      {
        title: "Operational Planning",
        text: "Comprehensive route optimization, transit timing schedules, and continuous coordination to eliminate delays.",
      },
      {
        title: "Fleet Safety Standards",
        text: "All vehicles undergo periodic roadworthiness certifications, insurance verification, and driver safety checks.",
      },
    ],
  },
  {
    slug: "road-carrier-services",
    title: "Road Carrier Services",
    shortDescription:
      "Reliable commercial road carrier freight services featuring heavy container trucks, structured highway routes, and timely delivery coordination across major trade routes.",
    fullDescription:
      "Our commercial road carrier division manages long-haul and regional goods movement across designated freight corridors with a firm commitment to structured transit schedules and cargo safety. We specialize in point-to-point road haulage for manufacturers, trade houses, and infrastructure suppliers who depend on predictable logistics pipelines.\n\nFrom detailed dispatch sequencing to en-route coordination and final delivery verification, our operations team oversees every stage of highway transport. We coordinate closely with client dispatchers to align vehicle dimensions, weight capacities, and consignment handling instructions with specific cargo classifications.\n\nOur extensive road carrier solutions provide dependable capacity for full truckloads (FTL), heavy containerized freight, and scheduled bulk commodities, backed by clear service level agreements and transparent freight tracking.",
    icon: "Package",
    image: "/images/transport/road-carrier-highway-container.jpg",
    imageAlt: "Long-Haul Commercial Road Carrier Container Truck on Highway",
    imageTag: "Highway Freight & Road Carrier Transport",
    images: [
      {
        url: "/images/transport/road-carrier-highway-container.jpg",
        alt: "Long-Haul Commercial Road Carrier Container Truck on Highway",
        tag: "Highway Container Carrier",
      },
      {
        url: "/images/transport/road-carrier-dispatch.jpg",
        alt: "Road Freight Carrier Dispatch & Highway Logistics Coordination",
        tag: "Route Dispatch & Scheduling",
      },
      {
        url: "/images/transport/road-carrier-heavy-truck.jpg",
        alt: "Heavy Commercial Road Carrier Vehicle on Industrial Transit",
        tag: "Heavy Cargo Haulage",
      },
      {
        url: "/images/transport/timber-heavy-carrier.jpg",
        alt: "Heavy Industrial Goods Transport and Timber Material Hauler",
        tag: "Industrial Bulk Carrier",
      },
    ],
    features: [
      "Interstate and regional commercial road transportation of goods",
      "Long-haul containerized freight haulage and highway logistics",
      "Systematic route planning to avoid congestion and optimize transit time",
      "Heavy equipment, raw material, and finished goods carriage",
      "Full Truckload (FTL) and customized dedicated carrier dispatches",
      "Comprehensive consignment documentation, bilty (LR), and gate passes",
      "Continuous coordination between dispatch team and destination receivers",
      "Strict cargo safety, lashing, tarping, and transit security controls",
    ],
    highlights: [
      { label: "Cargo Classes", value: "Industrial Freight, Containerized Goods & Bulk Items" },
      { label: "Route Network", value: "National Highway Corridors & Industrial Expressways" },
      { label: "Delivery Assurance", value: "Time-Definite Delivery Commitments under Contract" },
    ],
    operationalDetails: [
      {
        title: "Dispatch Protocols",
        text: "Structured pre-loading inspection, weight limit adherence, and verified consignment receipt documentation.",
      },
      {
        title: "Driver Standards",
        text: "Experienced commercial heavy-vehicle operators verified with proper commercial driving licenses and safety training.",
      },
    ],
  },
  {
    slug: "goods-transport-agency",
    title: "Goods Transport Agency",
    shortDescription:
      "Registered Goods Transport Agency (GTA) delivering end-to-end cargo movement coordination, consignment notes, carrier management, and freight tracking.",
    fullDescription:
      "As a legally recognized Goods Transport Agency (GTA), Ridhimanvika Enterprises coordinates, manages, and executes freight transportation services for commercial and corporate clients. We bridge the logistical gap between shippers and destination consignees through streamlined freight brokerage, consignment consolidation, and carrier scheduling.\n\nOur GTA operations encompass the issuance of formal Consignment Notes (LRs), carrier selection, transit documentation handling, tax invoice verification, and proof-of-delivery (POD) administration. We streamline supply chain logistics for businesses seeking a single accountable agency for diverse cargo operations.\n\nWhether moving raw materials to industrial production sites or distributing packaged goods to retail warehouses, our agency coordinates transport logistics with precision, punctuality, and regulatory diligence.",
    icon: "ClipboardList",
    image: "/images/transport/goods-consignment-cargo-loading.jpg",
    imageAlt: "Commercial Cargo Consignments & Box Freight Loading",
    imageTag: "Goods Transport Agency (GTA) Cargo",
    images: [
      {
        url: "/images/transport/goods-consignment-cargo-loading.jpg",
        alt: "Commercial Cargo Consignments & Box Freight Loading",
        tag: "GTA Cargo Loading",
      },
      {
        url: "/images/transport/goods-transport-freight.jpg",
        alt: "Interstate Freight Transport & Commercial Cargo Coordination",
        tag: "Freight Coordination",
      },
      {
        url: "/images/transport/goods-carrier-heavy-cargo.jpg",
        alt: "Full Truckload Commercial Freight & Consolidated Goods Carrier",
        tag: "Consignment Logistics",
      },
      {
        url: "/images/transport/commercial-logistics-trucks-depot.jpg",
        alt: "Commercial Logistics Freight Terminal Hub",
        tag: "Terminal Hub Staging",
      },
    ],
    features: [
      "Official Goods Transport Agency (GTA) documentation and consignment notes",
      "Comprehensive cargo movement coordination from staging to delivery",
      "Consolidated freight handling and full truckload arrangement",
      "Systematic carrier vetting and performance management",
      "Strict compliance with applicable GST transport documentation standards",
      "Real-time shipment milestones and client delivery status updates",
      "Proof of Delivery (POD) collection and physical documentation return",
      "Tailored logistics agreements for regular commercial shippers",
    ],
    highlights: [
      { label: "Agency Role", value: "Authorized GTA Consignment Management & Documentation" },
      { label: "Documentation", value: "Standard LRs, E-Way Bill Compliance & Verified PODs" },
      { label: "Client Base", value: "Wholesalers, Manufacturers, Distributors & Retailers" },
    ],
    operationalDetails: [
      {
        title: "Documentation Integrity",
        text: "Immediate issuance of Consignment Notes compliant with transport regulations and client audit specifications.",
      },
      {
        title: "Delivery Verification",
        text: "Multi-tier confirmation process ensuring verified receiver sign-off upon consignment unloading.",
      },
    ],
  },
  {
    slug: "manpower-supply",
    title: "Manpower Supply",
    shortDescription:
      "Supplying certified skilled, semi-skilled, and general workforce personnel for industrial facilities, commercial operations, and project construction sites.",
    fullDescription:
      "Ridhimanvika Enterprises supplies dependable manpower across skilled, semi-skilled, and unskilled categories to support organizations during steady-state operations, seasonal peaks, and large-scale project deployments. We assist industrial plants, commercial facilities, warehouses, and project contractors in maintaining continuous operational productivity.\n\nOur workforce deployment process begins with understanding the specific skill sets, certifications, safety standards, and shifts required for the assignment. We manage screening, credential verification, attendance coordination, and on-site workforce administrative support to ensure seamless integration with your internal management.\n\nAll workforce staffing services are conducted with transparency, statutory diligence, and strict compliance with applicable labor guidelines and mutual contract terms, subject to actual availability and regulatory approvals.",
    icon: "Users",
    image: "/images/manpower/manpower-industrial-factory.jpg",
    imageAlt: "Industrial Plant & Facility Workforce Staffing",
    imageTag: "Workforce Staffing & Industrial Labor",
    images: [
      {
        url: "/images/manpower/manpower-industrial-factory.jpg",
        alt: "Industrial Plant & Facility Workforce Staffing",
        tag: "Industrial Plant Workforce",
      },
      {
        url: "/images/manpower/manpower-construction-briefing.jpg",
        alt: "Workforce Safety & Site Briefing for Construction Projects",
        tag: "Site Deployment & Safety Briefing",
      },
      {
        url: "/images/manpower/manpower-supervisors-engineers.jpg",
        alt: "Supervisors, Engineers & Technical Personnel on Site",
        tag: "Supervisory & Technical Staff",
      },
    ],
    features: [
      "Skilled workforce supply: Technicians, machine operators, electricians, and tradesmen",
      "Semi-skilled personnel: Assembly line workers, warehouse assistants, and equipment tenders",
      "General workforce: Material handlers, loading crews, helpers, and general support labor",
      "Technical & supervisory deployment: Field supervisors and site coordination staff",
      "Flexible contract staffing: Short-term project teams, seasonal surge, and long-term retainers",
      "Identity verification, background checks, and compliance documentation",
      "Shift-based attendance tracking, roster management, and replacement guarantees",
      "Strict adherence to site workplace safety protocols and operational guidelines",
    ],
    highlights: [
      { label: "Workforce Categories", value: "Skilled Technicians, Semi-Skilled Operators & General Labor" },
      { label: "Deployment Sectors", value: "Factories, Warehouses, Logistics Hubs & Construction Sites" },
      { label: "Terms", value: "Contractual Retainers with Dedicated Supervisory Oversight" },
    ],
    operationalDetails: [
      {
        title: "Workforce Readiness",
        text: "Candidates are screened for functional competence, physical suitability, and site safety readiness prior to deployment.",
      },
      {
        title: "Roster Management",
        text: "Daily muster tracking, replacement backup pool, and dedicated operational coordinators assigned to each client.",
      },
    ],
  },
  {
    slug: "housekeeping-services",
    title: "Housekeeping Services",
    shortDescription:
      "Institutional facility maintenance, corporate office cleaning, mechanized sanitation, and customized janitorial operations for pristine work environments.",
    fullDescription:
      "Our housekeeping and facility maintenance division provides comprehensive cleaning, sanitation, and hygiene upkeep for corporate offices, commercial campuses, educational institutions, transit hubs, and healthcare facilities. We ensure that our clients' premises reflect the highest standards of cleanliness, hygiene, and aesthetic appeal.\n\nWe provide tailored housekeeping schedules covering daily janitorial maintenance, high-touch disinfection, mechanized floor care, restroom hygiene programs, and periodic deep-cleaning operations. Our teams are equipped with modern cleaning machinery, specialized chemicals, and trained cleaning protocols.\n\nWith rigorous supervisory audits, quality inspection checklists, and eco-conscious cleaning practices, Ridhimanvika Enterprises delivers spotless, safe, and healthy premises that support employee productivity and visitor confidence.",
    icon: "Sparkles",
    image: "/images/housekeeping/housekeeping-corporate-facility.jpg",
    imageAlt: "Commercial Facility Housekeeping & Janitorial Staff",
    imageTag: "Commercial Housekeeping & Facility Upkeep",
    images: [
      {
        url: "/images/housekeeping/housekeeping-corporate-facility.jpg",
        alt: "Commercial Facility Housekeeping & Janitorial Staff",
        tag: "Corporate Facility Janitorial",
      },
      {
        url: "/images/housekeeping/housekeeping-transit-public-facility.jpg",
        alt: "High-Traffic Public Transit Facility Cleaning and Maintenance",
        tag: "High-Traffic Facility Care",
      },
      {
        url: "/images/housekeeping/housekeeping-outdoor-sanitation.jpg",
        alt: "Industrial Premises & Campus Sanitation Staff at Work",
        tag: "Campus Grounds & Sanitation",
      },
    ],
    features: [
      "Daily corporate office cleaning, workstation upkeep, and dusting routines",
      "Restroom sanitation, washroom hygiene maintenance, and continuous replenishments",
      "Mechanized floor scrubbing, scrubbing machines, buffing, and high-gloss polishing",
      "High-traffic public facility and commercial transit hub janitorial management",
      "Waste segregation, recycling compliance, and responsible rubbish disposal",
      "Post-construction deep cleaning and specialized event preparation cleaning",
      "Trained, uniformed, and badged housekeeping personnel with designated supervisors",
      "Structured quality inspection audits and daily compliance logbooks",
    ],
    highlights: [
      { label: "Service Scope", value: "Commercial Complexes, Tech Parks, Hospitals & Campuses" },
      { label: "Equipment", value: "Mechanized Single-Disc Scrubbers, Wet/Dry Vacuums & Steamers" },
      { label: "Supervision", value: "Dedicated Floor Supervisors & Daily Quality Checklists" },
    ],
    operationalDetails: [
      {
        title: "Standardized Protocols",
        text: "Color-coded microfibers, hospital-grade disinfectants, and systematic cross-contamination prevention guidelines.",
      },
      {
        title: "Consumables Management",
        text: "Coordination of chemical supplies, hygiene dispensers, and inventory tracking to ensure zero stockouts.",
      },
    ],
  },
  {
    slug: "security-services",
    title: "Security Services",
    shortDescription:
      "Trained security personnel deployment, gate access control, commercial premises guarding, and round-the-clock perimeter vigilance for businesses.",
    fullDescription:
      "Ridhimanvika Enterprises delivers reliable security staffing and perimeter protection services for commercial establishments, corporate offices, warehouses, manufacturing facilities, and residential complexes. Our security personnel are deployed to safeguard company assets, regulate entry/exit points, and maintain an orderly, secure environment.\n\nOur service capabilities include access control, visitor verification, materials gate-pass tracking, vehicle inspections, perimeter foot patrols, and incident logging. Each security deployment is tailored to the specific risk profile and layout of the client premises.\n\nAll security personnel undergo background verification and physical fitness assessment. All security services are provided subject to applicable licences, regulatory approvals, and statutory guidelines.",
    icon: "Shield",
    image: "/images/security/security-gate-guard-entrance.jpg",
    imageAlt: "Uniformed Security Personnel & Gate Access Management",
    imageTag: "Premises Security & Access Control",
    images: [
      {
        url: "/images/security/security-gate-guard-entrance.jpg",
        alt: "Uniformed Security Personnel & Gate Access Management",
        tag: "Gate Access Control",
      },
      {
        url: "/images/security/security-patrol-commercial-perimeter.jpg",
        alt: "Commercial Perimeter Patrol & Vigilance across Facility",
        tag: "Perimeter Patrol & Vigilance",
      },
    ],
    features: [
      "Uniformed security guards deployed for 8-hour and 12-hour shifts",
      "Main gate access management, visitor registration, and contractor logging",
      "Material inward/outward gate pass verification and dispatch logging",
      "Commercial perimeter foot patrols and boundary monitoring",
      "Emergency response coordination, fire safety vigilance, and evacuation assistance",
      "CCTV monitoring room staffing and electronic security surveillance support",
      "Regular shift briefing, turn-out inspections, and night vigilance checks",
      "Regulatory compliance with private security guidelines and verification records",
    ],
    highlights: [
      { label: "Deployment Type", value: "Static Guards, Patrol Officers & Gate Access Control Staff" },
      { label: "Facility Coverage", value: "Corporate Headquarters, Warehouses, Industrial Plants" },
      { label: "Monitoring", value: "24x7 Control Room Coordination & Supervisory Surprise Audits" },
    ],
    operationalDetails: [
      {
        title: "Access Management",
        text: "Digital or physical visitor register management, identification checks, and escort protocols for high-security areas.",
      },
      {
        title: "Emergency Readiness",
        text: "Trained in initial fire response, crisis de-escalation, and immediate alert coordination with local emergency services.",
      },
    ],
  },
  {
    slug: "electrical-contract-works",
    title: "Electrical Contract Works",
    shortDescription:
      "Commercial and industrial electrical contracting covering panel wiring, power distribution, system testing, substation maintenance, and facility cabling.",
    fullDescription:
      "Our electrical contracting division provides full-spectrum electrical installations, power distribution system setup, switchboard wiring, and ongoing maintenance for commercial buildings, factories, institutional campuses, and infrastructure projects. We execute electrical contracts with uncompromising fidelity to safety regulations, technical standards, and engineering specifications.\n\nFrom laying primary feeder cables and installing main switchboards to busbar trunking, energy distribution panel assembly, and protective earthing systems, our experienced electricians and engineers manage projects from blueprint to commissioning. We coordinate seamlessly with main project contractors, consultants, and architectural teams to guarantee timely handover.\n\nWe also perform preventative electrical maintenance, thermographic inspections, load balancing, and statutory testing to ensure system resilience and fire prevention.",
    icon: "Zap",
    image: "/images/electrical/electrical-panel-switchboard-wiring.jpg",
    imageAlt: "Industrial Switchboard Wiring & Electrical Panel Works",
    imageTag: "Electrical Contracting & Installation",
    images: [
      {
        url: "/images/electrical/electrical-panel-switchboard-wiring.jpg",
        alt: "Industrial Switchboard Wiring & Electrical Panel Works",
        tag: "Panel Wiring & Assembly",
      },
      {
        url: "/images/electrical/electrical-industrial-maintenance-panel.jpg",
        alt: "Industrial Electrical Maintenance & Substation Works",
        tag: "Substation Maintenance",
      },
      {
        url: "/images/electrical/electrical-testing-distribution-board.jpg",
        alt: "Distribution Board Testing & Safety Inspection",
        tag: "Testing & Distribution Board",
      },
    ],
    features: [
      "Main switchboard (LT/HT) installation, busbar fabrication, and cable terminations",
      "Power distribution panel assembly, circuit breaker wiring, and protective relays",
      "Internal and external electrical wiring for commercial and institutional structures",
      "Industrial cable tray installation, trench cabling, and conduit layout",
      "Comprehensive earthing systems, lightning protection, and surge suppression",
      "Illumination layout, energy-efficient commercial lighting, and emergency circuits",
      "Testing, insulation resistance checks, load verification, and commissioning",
      "Annual maintenance contracts (AMC) for commercial electrical infrastructure",
    ],
    highlights: [
      { label: "Execution Standards", value: "Indian Electricity Rules (IER) & Bureau of Indian Standards (BIS)" },
      { label: "Project Types", value: "Commercial Offices, Warehouses, Manufacturing Units & Tenders" },
      { label: "Technical Capacity", value: "Low Voltage (LV) to Medium Voltage (MV) Distribution Networks" },
    ],
    operationalDetails: [
      {
        title: "Quality & Safety Inspections",
        text: "Rigorous insulation resistance testing, phase sequence verification, and certified load balancing prior to energization.",
      },
      {
        title: "Project Coordination",
        text: "Dedicated project engineers coordinating material procurement, site drawings, and contractor schedules.",
      },
    ],
  },
  {
    slug: "civil-contract-works",
    title: "Civil Contract Works",
    shortDescription:
      "Civil contracting, structural concrete works, reinforcement steel binding, infrastructure repairs, commercial renovation, and site maintenance.",
    fullDescription:
      "Ridhimanvika Enterprises undertakes comprehensive civil contracting projects encompassing structural reinforced cement concrete (RCC) construction, structural steel reinforcement binding, masonry, plastering, building repair, and infrastructure maintenance. We serve institutional clients, public works authorities, commercial real estate developers, and industrial site owners.\n\nOur civil contracting operations combine experienced project engineers, skilled masons, steel fixers, and modern construction machinery. We approach every civil engagement with structured resource planning, material quality verification, schedule adherence, and rigorous safety oversight on site.\n\nWhether completing structural extensions, elevated bridge maintenance, industrial flooring, drainage systems, or turn-key commercial renovations, our team delivers durable, compliant construction works built to architectural specifications.",
    icon: "HardHat",
    image: "/images/civil/civil-construction-reinforcement.jpg",
    imageAlt: "Structural Steel Reinforcement & Building Civil Construction",
    imageTag: "Civil Construction & Structural Works",
    images: [
      {
        url: "/images/civil/civil-construction-reinforcement.jpg",
        alt: "Structural Steel Reinforcement & Building Civil Construction",
        tag: "RCC & Steel Reinforcement",
      },
      {
        url: "/images/civil/civil-bridge-infrastructure.jpg",
        alt: "Elevated Infrastructure, Bridge & Structural Works",
        tag: "Infrastructure & Civil Works",
      },
    ],
    features: [
      "Reinforced Cement Concrete (RCC) works, structural foundations, and slab casting",
      "Structural rebar fabrication, steel reinforcement tying, and shuttering works",
      "Commercial building maintenance, structural repairs, and exterior renovations",
      "Elevated infrastructure repairs, bridge maintenance, and culvert works",
      "Industrial flooring, epoxy coatings, machine foundation pads, and pavement works",
      "Brick masonry, cement plastering, waterproofing, and structural finishing",
      "Stormwater drainage construction, retaining walls, and perimeter boundary walls",
      "Strict compliance with project specifications, material testing, and milestone timelines",
    ],
    highlights: [
      { label: "Contract Scope", value: "Civil Construction, RCC Structures, Renovation & Maintenance" },
      { label: "Material Control", value: "Certified Steel (TMT), Grade-Verified Cement & Aggregates" },
      { label: "Supervision", value: "Civil Site Engineers & Safety Supervisors on Active Sites" },
    ],
    operationalDetails: [
      {
        title: "Material Testing",
        text: "Concrete cube compressive strength testing, rebar tensile certification, and aggregate silt analysis.",
      },
      {
        title: "Site Safety Standards",
        text: "Compulsory PPE enforcement (helmets, harnesses, safety boots) and regular toolbox safety briefings.",
      },
    ],
  },
  {
    slug: "medical-surgical-distribution",
    title: "Medical & Surgical Distribution",
    shortDescription:
      "Regulated distribution of medical supplies, surgical instruments, diagnostic equipment, and dedicated institutional emergency ambulance fleet logistics.",
    fullDescription:
      "Our medical and surgical distribution division serves as a reliable supply chain partner for hospitals, clinics, healthcare centers, and medical institutions. We coordinate the procurement, quality storage, cold-chain handling, and timely delivery of medical consumables, certified surgical instruments, disposable hospital supplies, and institutional equipment.\n\nIn addition to medical consumable distribution, we coordinate specialized institutional patient transport and emergency ambulance fleet logistics for medical centers and corporate health facilities. Our transport fleet is operated with strict attention to hygiene standards, passenger stability, and time-critical response.\n\nAll distribution activities are executed in strict accordance with healthcare regulatory standards, proper batch traceability, certified manufacturer sourcing, and institutional procurement specifications.",
    icon: "Stethoscope",
    image: "/images/medical/medical-ambulance-fleet.jpg",
    imageAlt: "Institutional Medical & Emergency Patient Transport Fleet",
    imageTag: "Medical Distribution & Patient Transport",
    images: [
      {
        url: "/images/medical/medical-ambulance-fleet.jpg",
        alt: "Institutional Medical & Emergency Patient Transport Fleet",
        tag: "Ambulance & Transport Fleet",
      },
      {
        url: "/images/medical/medical-emergency-care-interior.jpg",
        alt: "Clinical Equipment & Surgical Product Supplies Interior",
        tag: "Clinical Supplies & Equipment",
      },
      {
        url: "/images/medical/medical-patient-transport-response.jpg",
        alt: "Healthcare Patient Mobility & Medical Logistics Response",
        tag: "Healthcare Logistics Response",
      },
    ],
    features: [
      "Distribution of surgical instruments, disposables, gloves, gowns, and dressings",
      "Institutional supply of medical consumables, diagnostics, and clinical equipment",
      "Emergency patient transport fleet coordination and ambulance logistics",
      "Cold-chain temperature monitoring and sensitive product transit protocols",
      "Batch traceability, expiry validation, and manufacturer warranty tracking",
      "Regular scheduled deliveries to hospitals, nursing homes, and research centers",
      "Emergency supply replenishment services for contracted medical institutions",
      "Adherence to medical device distribution guidelines and healthcare standards",
    ],
    highlights: [
      { label: "Distribution Network", value: "Hospitals, Clinics, Diagnostic Labs & Health Campuses" },
      { label: "Fleet Capability", value: "Sanitized Medical Vans & Specialized Ambulance Logistics" },
      { label: "Traceability", value: "Verified Batch Numbers, Expiry Tracking & Quality Certifications" },
    ],
    operationalDetails: [
      {
        title: "Cold Chain & Handling",
        text: "Systematic climate-controlled packaging and handling procedures for temperature-sensitive supplies.",
      },
      {
        title: "Rapid Dispatch",
        text: "Priority handling of urgent surgical consumables and hospital emergency supplies.",
      },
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
    title: "Industrial Substation & Panel Maintenance",
    category: "Power Infrastructure AMC",
    image: "/images/electrical/electrical-industrial-maintenance-panel.jpg",
    description: "Preventative servicing, circuit breaker testing, busbar alignment, and industrial power distribution maintenance.",
  },
  {
    title: "Electrical Testing & Distribution Inspection",
    category: "Safety & Compliance Testing",
    image: "/images/electrical/electrical-testing-distribution-board.jpg",
    description: "Earth loop impedance checks, insulation resistance verification, load balancing, and statutory electrical compliance testing.",
  },
];

export const medicalGallery = [
  {
    title: "Medical & Ambulance Fleet Logistics",
    category: "Institutional Healthcare Transport",
    image: "/images/medical/medical-ambulance-fleet.jpg",
    description: "Institutional patient transport vehicles, emergency dispatch coordination, and dedicated hospital fleet logistics.",
  },
  {
    title: "Emergency Patient Care & Equipment Interior",
    category: "Clinical Product Supplies",
    image: "/images/medical/medical-emergency-care-interior.jpg",
    description: "Medical equipment setup, emergency support instruments, diagnostic tools, and clinical consumables distribution.",
  },
  {
    title: "Healthcare Mobility & Patient Dispatch Response",
    category: "Medical Logistics Support",
    image: "/images/medical/medical-patient-transport-response.jpg",
    description: "Time-critical medical transport support, clinical supply delivery, and healthcare institution logistics coordination.",
  },
];

export const manpowerGallery = [
  {
    title: "Industrial Plant & Factory Workforce",
    category: "Workforce Staffing",
    image: "/images/manpower/manpower-industrial-factory.jpg",
    description: "Skilled operators, assembly technicians, and general workers deployed in manufacturing plants and production facilities.",
  },
  {
    title: "Site Deployment & Safety Briefing",
    category: "Contract Labor Coordination",
    image: "/images/manpower/manpower-construction-briefing.jpg",
    description: "On-site toolbox talks, workplace safety protocol briefings, and structured workforce deployment for project execution.",
  },
  {
    title: "Engineers, Supervisors & Technical Staff",
    category: "Technical & Supervisory Staffing",
    image: "/images/manpower/manpower-supervisors-engineers.jpg",
    description: "Experienced site supervisors, technical foremen, and project coordination personnel for commercial and industrial works.",
  },
];

export const housekeepingGallery = [
  {
    title: "Corporate Facility Housekeeping",
    category: "Commercial Facility Maintenance",
    image: "/images/housekeeping/housekeeping-corporate-facility.jpg",
    description: "Daily office cleaning, workstation upkeep, glass cleaning, and floor care for corporate headquarters and business towers.",
  },
  {
    title: "High-Traffic Public Transit Sanitation",
    category: "Transit Facility Care",
    image: "/images/housekeeping/housekeeping-transit-public-facility.jpg",
    description: "Continuous sanitation, concourse cleaning, waste management, and hygiene maintenance for high-footfall transit centers.",
  },
  {
    title: "Premises & Campus Grounds Cleaning",
    category: "Campus Upkeep & Sanitation",
    image: "/images/housekeeping/housekeeping-outdoor-sanitation.jpg",
    description: "Outdoor pavement sweeping, grounds maintenance, peripheral drain cleaning, and industrial campus upkeep.",
  },
];
