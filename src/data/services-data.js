const buildServiceContent = (title, category, sector, image) => ({
  metaTitle: `${title} Services in Ahmedabad | Sunway Solution`,
  metaDescription: `Professional ${title.toLowerCase()} services in Ahmedabad by Sunway Solution. Trained staff, flexible schedules, and reliable supervision.`,
  heroSubtitle: `Dedicated, trained ${title.toLowerCase()} solutions tailored for ${sector.toLowerCase()} in Ahmedabad.`,
  image,
  intro: [
    `Sunway Solution delivers dependable ${title.toLowerCase()} services designed for ${sector.toLowerCase()}. Our trained, background-verified personnel follow structured checklists to keep your premises spotless, organized, and welcoming.`,
    `With flexible shift options, modern cleaning equipment, and dedicated supervisor oversight, we ensure consistent quality every day.`,
  ],
  approach: [
    {
      title: "Requirement & Site Review",
      text: `We assess your ${sector.toLowerCase()} layout, footfall, and schedule to build a customized service plan.`,
    },
    {
      title: "Verified & Trained Staff",
      text: "Every team member is background-verified, uniformed, and trained in safety and hygiene standards.",
    },
    {
      title: "Modern Tools & Supplies",
      text: "We use commercial-grade equipment and eco-friendly cleaning agents suited to your surfaces.",
    },
    {
      title: "Regular Supervision",
      text: "Routine quality inspections and prompt replacement support keep your operations uninterrupted.",
    },
  ],
  industries: [sector, "Corporate Offices", "Commercial Buildings"],
  benefits: [
    {
      title: "Consistent Hygiene",
      text: "Structured daily and periodic checklists for reliable cleanliness.",
    },
    {
      title: "Flexible Timings",
      text: "Morning, full-day, or shift-based deployment tailored to your hours.",
    },
    {
      title: "Quick Replacement",
      text: "Prompt backup staff so your daily routine is never disrupted.",
    },
    {
      title: "Transparent Pricing",
      text: "Clear monthly or one-time packages with no hidden charges.",
    },
  ],
  faqs: [
    {
      question: `Are your ${title.toLowerCase()} staff background-verified?`,
      answer:
        "Yes, all personnel undergo identity and background verification prior to deployment.",
    },
    {
      question: "Can we customize the service schedule?",
      answer:
        "Yes, we tailor shift timings and checklists to match your exact operational requirements.",
    },
  ],
  related: ["commercial-cleaning-services-in-ahmedabad", "deep-cleaning"],
});

export const servicesData = [
  {
    slug: "commercial-cleaning-services-in-ahmedabad",
    title: "Commercial Housekeeping",
    category: "House Keeping",
    metaTitle: "Commercial Cleaning & Housekeeping Services in Ahmedabad | Sunway Solution",
    metaDescription:
      "Professional commercial cleaning and housekeeping services in Ahmedabad for offices, showrooms, malls, and commercial complexes by Sunway Solution.",
    heroSubtitle:
      "Reliable, uniformed commercial housekeeping and cleaning services in Ahmedabad for showrooms, retail spaces, and business complexes.",
    image: "/images/facility-cleaning.jpg",
    intro: [
      "Sunway Solution provides comprehensive commercial cleaning and housekeeping services in Ahmedabad tailored to high-footfall business premises, showrooms, retail outlets, and commercial complexes.",
      "Our trained, background-verified housekeeping staff maintain spotless floors, glass facades, reception areas, and washrooms so your workspace always leaves a positive impression on clients and visitors.",
    ],
    approach: [
      {
        title: "Site Assessment & Custom Plan",
        text: "We evaluate your commercial floor area, footfall, and operating hours to design a tailored cleaning checklist.",
      },
      {
        title: "Trained & Uniformed Staff",
        text: "Our verified housekeeping personnel are trained in modern cleaning techniques and workplace etiquette.",
      },
      {
        title: "Eco-Friendly Equipment & Supplies",
        text: "We use commercial-grade machines and safe, non-toxic cleaning agents suitable for every surface.",
      },
      {
        title: "Regular Supervision & Quality Checks",
        text: "Dedicated supervisors conduct routine inspections to ensure consistent cleanliness standards.",
      },
    ],
    industries: [
      "Commercial Buildings",
      "Retail Showrooms",
      "Shopping Malls",
      "Corporate Offices",
      "Hospitals & Clinics",
      "Educational Institutions",
    ],
    benefits: [
      {
        title: "Spotless First Impression",
        text: "Clean lobbies, glass partitions, and polished floors enhance your brand image.",
      },
      {
        title: "Flexible Scheduling",
        text: "Early-morning, after-hours, or continuous day-porter shifts that fit your business.",
      },
      {
        title: "Prompt Replacement Guarantee",
        text: "Uninterrupted daily operations with quick backup staff whenever needed.",
      },
      {
        title: "Cost-Effective Packages",
        text: "Transparent monthly and periodic plans without hidden charges.",
      },
    ],
    faqs: [
      {
        question: "Do you provide commercial cleaning staff on a monthly contract?",
        answer:
          "Yes, we offer flexible monthly, quarterly, and annual commercial housekeeping contracts tailored to your premises.",
      },
      {
        question: "Can cleaning be scheduled outside business hours?",
        answer:
          "Yes, our teams can operate early morning, late evening, or during business hours as day porters.",
      },
      {
        question: "Are your housekeeping staff background-verified?",
        answer:
          "Yes, every team member undergoes identity and background verification before deployment.",
      },
    ],
    related: [
      "corporate-housekeeping",
      "deep-cleaning",
      "industrial-housekeeping",
    ],
  },
  {
    slug: "corporate-housekeeping",
    title: "Corporate Housekeeping",
    category: "House Keeping",
    ...buildServiceContent(
      "Corporate Housekeeping",
      "House Keeping",
      "Corporate Offices & IT Parks",
      "/images/hero-cleaning.jpg"
    ),
  },
  {
    slug: "residential-housekeeping",
    title: "Residential Housekeeping",
    category: "House Keeping",
    ...buildServiceContent(
      "Residential Housekeeping",
      "House Keeping",
      "Apartments, Bungalows & Societies",
      "/images/facility-cleaning.jpg"
    ),
  },
  {
    slug: "showroom-housekeeping",
    title: "Showroom Housekeeping",
    category: "House Keeping",
    ...buildServiceContent(
      "Showroom Housekeeping",
      "House Keeping",
      "Retail Showrooms & Galleries",
      "/images/facility-cleaning.jpg"
    ),
  },
  {
    slug: "industrial-housekeeping",
    title: "Industrial Housekeeping",
    category: "House Keeping",
    ...buildServiceContent(
      "Industrial Housekeeping",
      "House Keeping",
      "Factories & Warehouses",
      "/images/hero-cleaning.jpg"
    ),
  },
  {
    slug: "hospital-housekeeping",
    title: "Hospital Housekeeping",
    category: "House Keeping",
    ...buildServiceContent(
      "Hospital Housekeeping",
      "House Keeping",
      "Hospitals & Healthcare Clinics",
      "/images/facility-cleaning.jpg"
    ),
  },
  {
    slug: "office-boy",
    title: "Office Boy",
    category: "Support Staff",
    ...buildServiceContent(
      "Office Boy",
      "Support Staff",
      "Corporate Offices & Workspaces",
      "/images/hero-cleaning.jpg"
    ),
  },
  {
    slug: "peon",
    title: "Peon",
    category: "Support Staff",
    ...buildServiceContent(
      "Peon",
      "Support Staff",
      "Offices & Institutions",
      "/images/hero-cleaning.jpg"
    ),
  },
  {
    slug: "deep-cleaning",
    title: "Deep Cleaning",
    category: "Specialized",
    ...buildServiceContent(
      "Deep Cleaning",
      "Specialized",
      "Homes, Offices & Commercial Spaces",
      "/images/facility-cleaning.jpg"
    ),
  },
];

/**
 * Finds a service by its URL slug.
 * @param {string} slug
 * @returns {object|undefined}
 */
export function getServiceBySlug(slug) {
  return servicesData.find((service) => service.slug === slug);
}
