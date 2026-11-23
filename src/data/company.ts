export const companyInfo = {
  name: "Ridhimanvika Enterprises",
  registeredName: "M/S RIDHIMANVIKA ENTERPRISES",
  registrationNumber: "1744 of 2024",
  registrationAuthority: "Registrar of Firms, Ranga Reddy, Telangana",
  firmType: "Partnership Firm",
  commencementDate: "15 May 2024",
  address: {
    full: "H.No. 7-3-169, Gangamma Nilayam, Thirumala Garden, Bandlaguda, Rajendranagar, Ranga Reddy, Telangana, India",
    line1: "H.No. 7-3-169, Gangamma Nilayam",
    line2: "Thirumala Garden, Bandlaguda",
    line3: "Rajendranagar, Ranga Reddy",
    state: "Telangana",
    country: "India",
  },
  partners: [
    { name: "Bhookya Ganapathi", share: "50%" },
    { name: "Eslavath Sumalatha", share: "50%" },
  ],
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "+91 94918 35555",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+91 94918 35555",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "ridhimanvikaenterprises@gmail.com",
};

export function getWhatsAppUrl(phone = companyInfo.whatsapp, message = "Hello M/S Ridhimanvika Enterprises, I would like to enquire about your services.") {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export const businessApproachSteps = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "We begin by carefully understanding your specific needs, operational context, and expected outcomes to ensure clarity from the outset.",
  },
  {
    number: "02",
    title: "Plan the Service",
    description:
      "Based on the requirements, we develop a structured plan covering resource allocation, timelines, and coordination strategy.",
  },
  {
    number: "03",
    title: "Coordinate Execution",
    description:
      "Our team coordinates the delivery of services with attention to quality, timelines, and professional standards.",
  },
  {
    number: "04",
    title: "Maintain Communication",
    description:
      "We maintain open and regular communication throughout the engagement to ensure alignment and address any evolving needs.",
  },
];

export const whyChooseUs = [
  {
    title: "Multiple Service Capabilities",
    description:
      "Access a broad range of services — from transportation and manpower to construction and medical supply — through a single firm.",
  },
  {
    title: "Broad Service Range",
    description:
      "Our registered activities span contracting, staffing, facility management, logistics, and distribution across multiple sectors.",
  },
  {
    title: "Flexible Engagement",
    description:
      "We offer adaptable engagement models to match the specific requirements, scale, and timelines of each project or contract.",
  },
  {
    title: "Professional Coordination",
    description:
      "Every engagement is managed with structured coordination, clear accountability, and consistent follow-through.",
  },
  {
    title: "Responsible Delivery",
    description:
      "We are committed to delivering services responsibly, with attention to applicable standards and professional practices.",
  },
  {
    title: "Client Understanding",
    description:
      "We invest time in understanding the unique operational context and requirements of each organization we work with.",
  },
];

