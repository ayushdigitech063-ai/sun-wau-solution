export const mainNavItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  {
    label: "Services",
    href: "/services/",
    children: [
      {
        label: "Housekeeping",
        href: "/services/",
        children: [
          { label: "Corporate", href: "/service/corporate-housekeeping/" },
          { label: "Residential", href: "/service/residential-housekeeping/" },
          { label: "Showroom", href: "/service/showroom-housekeeping/" },
          {
            label: "Commercial",
            href: "/service/commercial-cleaning-services-in-ahmedabad/",
          },
          { label: "Industrial", href: "/service/industrial-housekeeping/" },
          { label: "Hospital", href: "/service/hospital-housekeeping/" },
        ],
      },
      { label: "Office Boy", href: "/service/office-boy/" },
      { label: "Peon", href: "/service/peon/" },
      { label: "Deep Cleaning", href: "/service/deep-cleaning/" },
    ],
  },
  { label: "Contact", href: "/contact/" },
  { label: "Blog", href: "/blog/" },
];
