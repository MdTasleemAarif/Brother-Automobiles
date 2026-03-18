import type { IconName } from "@/lib/icon-map";

const createMapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const siteContent = {
  business: {
    name: "Brothers Automobiles",
    tagline: "Multi Brand Car Service Center",
    subtagline: "Exclusive Body & Paint Multi Brand Cars Service Centre",
    email: "brothersautomobilesvsp@gmail.com",
    primaryPhone: "9666650584",
    whatsappPhone: "9666650584",
    alternatePhones: ["9666572795", "9652414182", "9840581329"],
    city: "Visakhapatnam",
    region: "Andhra Pradesh",
    country: "India",
    primaryAddress:
      "#92/A1, D Block, Autonagar, Beside Wallmart, Srinagar Junction, Visakhapatnam - 530012",
    workingHours: [
      "Monday to Saturday: 8:30 AM to 7:30 PM",
      "Sunday: Breakdown and accident support on call",
    ],
    serviceAreas: [
      "Visakhapatnam",
      "Autonagar",
      "Gajuwaka",
      "Dwaraka Nagar",
      "Srinagar Junction",
      "Chinagantyada",
      "Vizag",
    ],
    seo: {
      // Replace this with the final production domain before deployment.
      siteUrl: "https://www.brothersautomobiles.in",
      title:
        "Brothers Automobiles | Multi-Brand Car Service & Accident Repair in Visakhapatnam",
      description:
        "Brothers Automobiles offers multi-brand car service, accident repair, body and paint work, insurance claim support, mechanical repairs, and original spare parts in Visakhapatnam.",
      keywords: [
        "car service in Visakhapatnam",
        "multi brand car service center in Visakhapatnam",
        "accident repair in Visakhapatnam",
        "car painting in Visakhapatnam",
        "body shop in Visakhapatnam",
        "insurance claim car repair Visakhapatnam",
        "car garage in Visakhapatnam",
        "original spare parts Visakhapatnam",
      ],
    },
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Insurance Claims", href: "/insurance-claims" },
    { label: "Spare Parts", href: "/spare-parts" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    eyebrow: "Visakhapatnam multi-brand garage",
    title: "Multi-Brand Car Service & Accident Repair in Visakhapatnam",
    description:
      "Brothers Automobiles provides accident repairs, body and paint work, mechanical services, original spare parts, insurance claim assistance, and breakdown support for car owners across Visakhapatnam.",
    supportingText:
      "Built for quick action from mobile search, Google Maps, and WhatsApp enquiries.",
    trustBadges: [
      "Multi-brand service",
      "Insurance claims support",
      "Cashless facility",
      "Fast response",
      "Experienced technicians",
    ],
    stats: [
      { value: "3", label: "Workshop and support touchpoints in Vizag" },
      { value: "4", label: "Direct contact numbers for quick response" },
      { value: "1", label: "Dedicated team for accident and claim coordination" },
    ],
    quickHighlights: [
      "Insurance claims are done here",
      "Cashless facility available",
      "Accident repairs, painting, mechanical work, and original spare parts",
    ],
  },
  about: {
    eyebrow: "About Brothers Automobiles",
    title: "A practical, trustworthy garage setup for servicing, repairs, and claims support",
    description:
      "From routine service to accident repair, Brothers Automobiles supports car owners with a multi-brand workshop approach, transparent communication, and branch-level convenience across Visakhapatnam.",
    paragraphs: [
      "Customers come to Brothers Automobiles for one reason: they need a garage that can handle the full job, not just a part of it. That includes mechanical repairs, denting and painting, body work, claim coordination, and spare parts support.",
      "The business materials show multiple Visakhapatnam locations, so this website is structured to support a main workshop plus additional branches and support desks. That keeps enquiries clear for customers and manageable for the team.",
    ],
    highlights: [
      {
        title: "Multi-brand workshop support",
        description:
          "Service, diagnostics, repair, and accident recovery support for multiple car brands under one roof.",
        icon: "carFront",
      },
      {
        title: "Body, paint, and accident repair",
        description:
          "Repair coordination for dents, bumper damage, accident impact work, panel alignment, and paint finish restoration.",
        icon: "paintBucket",
      },
      {
        title: "Claims and cashless guidance",
        description:
          "Support with estimation, insurer communication, and repair flow for claim-related jobs where applicable.",
        icon: "shieldCheck",
      },
      {
        title: "Quick-response local contact",
        description:
          "Designed for customers who prefer calling or WhatsApp rather than waiting on long web forms.",
        icon: "headset",
      },
    ] as Array<{
      title: string;
      description: string;
      icon: IconName;
    }>,
    visualImage: {
      src: "/images/garage/workshop-main.jpg",
      alt: "A car lifted inside a clean auto repair workshop.",
    },
    visualNote:
      "Representative free-source workshop image. Replace this with your real workshop, team, storefront, or repair-bay photography when available.",
  },
  services: [
    {
      title: "General Car Service",
      description:
        "Periodic service, fluid checks, filter replacement, preventive maintenance, and workshop inspection for daily-use vehicles.",
      icon: "wrench",
    },
    {
      title: "Mechanical Repairs",
      description:
        "Engine, suspension, brake, steering, cooling, and drivability issue diagnosis for multi-brand cars.",
      icon: "gauge",
    },
    {
      title: "Accident Repairs",
      description:
        "End-to-end accident repair support, including damage inspection, estimation, body repair, and coordination.",
      icon: "hammer",
    },
    {
      title: "Denting & Painting",
      description:
        "Panel correction, dent removal, paint prep, colour match support, and finish restoration.",
      icon: "paintBucket",
    },
    {
      title: "Body Repair",
      description:
        "Structural correction, bumper repair, panel replacement, and finishing work for damaged vehicles.",
      icon: "carFront",
    },
    {
      title: "Insurance Claim Assistance",
      description:
        "Guidance through accident claim documentation, repair estimates, and workshop-side support.",
      icon: "fileText",
    },
    {
      title: "Cashless Claim Support",
      description:
        "Cashless process support where applicable, with repair flow aligned to insurer requirements.",
      icon: "walletCards",
    },
    {
      title: "Breakdown Recovery",
      description:
        "Quick-response recovery coordination for vehicles that need workshop support after a breakdown or accident.",
      icon: "truck",
    },
    {
      title: "Original Spare Parts",
      description:
        "Original or genuine-fit spare parts sourcing support for repairs, replacements, and workshop jobs.",
      icon: "package",
    },
    {
      title: "Multi-brand Diagnostics",
      description:
        "System checks and fault tracing for multiple car brands before recommending the next repair step.",
      icon: "clipboardCheck",
    },
  ] as Array<{
    title: string;
    description: string;
    icon: IconName;
  }>,
  whyChooseUs: [
    {
      title: "Multi-brand expertise",
      description:
        "A practical workshop option for owners who need service or repair support for more than one car brand.",
      icon: "carFront",
    },
    {
      title: "Experienced technicians",
      description:
        "A repair-focused team that understands accident jobs, paint correction, body repair, and mechanical issues.",
      icon: "users",
    },
    {
      title: "Insurance claim help",
      description:
        "Support with accident estimation, repair workflow, and insurer-side coordination where needed.",
      icon: "shieldCheck",
    },
    {
      title: "Cashless facility support",
      description:
        "Clear guidance for claim-based repairs with cashless handling support where applicable.",
      icon: "walletCards",
    },
    {
      title: "Original spare parts",
      description:
        "Spare parts sourcing focused on correct fit, dependable replacement, and workshop repair quality.",
      icon: "package",
    },
    {
      title: "Quality body and paint work",
      description:
        "Repair presentation matters. The finish, alignment, and paint outcome should look right when the car leaves the shop.",
      icon: "sparkles",
    },
    {
      title: "Quick local response",
      description:
        "Ideal for customers who search on mobile, need fast answers, and want direct contact with the workshop.",
      icon: "phoneCall",
    },
    {
      title: "Customer-first communication",
      description:
        "Practical updates, branch clarity, and simple next steps from estimate to handover.",
      icon: "badgeCheck",
    },
  ] as Array<{
    title: string;
    description: string;
    icon: IconName;
  }>,
  insuranceClaims: {
    eyebrow: "Insurance claims support",
    title: "Accident repair and insurance claim assistance without confusing next steps",
    description:
      "After an accident, customers usually need inspection, estimate support, claim coordination, and repair progress updates quickly. Brothers Automobiles is positioned to help with each part of that process.",
    bullets: [
      "Accident inspection and damage estimation support",
      "Workshop coordination for repair approval and execution",
      "Help with insurer communication and claim progress follow-up",
      "Cashless facility support where applicable",
    ],
    steps: [
      {
        title: "Call or WhatsApp your issue",
        description:
          "Share the accident details, branch preference, and vehicle photos for a faster first response.",
      },
      {
        title: "Get inspection and estimate support",
        description:
          "The team can review the visible damage and guide the next workshop and claim steps.",
      },
      {
        title: "Coordinate repair and claim flow",
        description:
          "Repairs, approvals, and insurer communication can be aligned more smoothly from the workshop side.",
      },
      {
        title: "Collect your vehicle with clear updates",
        description:
          "The goal is a well-managed repair journey, not a vague handoff or repeated follow-ups.",
      },
    ],
  },
  spareParts: {
    eyebrow: "Original spare parts support",
    title: "Original spare parts and fitment support for workshop repairs and replacements",
    description:
      "Spare parts availability often decides how quickly a repair can move. Brothers Automobiles can support original spare parts enquiries for accident work, wear-and-tear replacements, and multi-brand service jobs.",
    categories: [
      "Body panels, bumpers, lights, and trims",
      "Service parts, filters, and consumables",
      "Brake, suspension, and steering components",
      "Cooling, electrical, and engine-bay replacement items",
    ],
    benefits: [
      {
        title: "Correct fit for multi-brand vehicles",
        description:
          "Parts support is aligned to the actual repair requirement rather than generic catalog advice.",
        icon: "package",
      },
      {
        title: "Workshop-linked requirement checks",
        description:
          "Spare part enquiries can be matched with service, body, or accident repair needs before ordering.",
        icon: "clipboardCheck",
      },
      {
        title: "Fast WhatsApp-based availability enquiries",
        description:
          "Customers can quickly ask about model, part name, and urgency instead of visiting first.",
        icon: "messageCircle",
      },
    ] as Array<{
      title: string;
      description: string;
      icon: IconName;
    }>,
  },
  brands: [
    "Maruti Suzuki",
    "Hyundai",
    "Toyota",
    "Tata",
    "Honda",
    "Mahindra",
    "Ford",
    "Nissan",
    "Chevrolet",
    "Audi",
    "Skoda",
  ],
  gallery: [
    {
      title: "Accident Repair",
      description:
        "Front-end and side-panel accident damage restored with body correction, parts replacement, and finishing work.",
      beforeLabel: "Damaged panels",
      afterLabel: "Repaired and aligned finish",
      image: "/images/garage/workshop-main.jpg",
      alt: "A vehicle positioned on a lift inside an auto repair workshop.",
    },
    {
      title: "Dent Removal",
      description:
        "Door dents and quarter-panel damage repaired to improve line, fit, and visual finish.",
      beforeLabel: "Visible dent and crease",
      afterLabel: "Smoothed and reworked surface",
      image: "/images/garage/mechanical-service.jpg",
      alt: "A mechanic working closely on a car during service and repair.",
    },
    {
      title: "Full Body Paint",
      description:
        "Vehicle paint restoration jobs with prep, correction, and a cleaner final presentation.",
      beforeLabel: "Faded or scratched paint",
      afterLabel: "Fresh paint finish",
      image: "/images/garage/paint-booth.jpg",
      alt: "A painter spray-finishing a car body inside a workshop.",
    },
    {
      title: "Bumper Work",
      description:
        "Cracked, scraped, or misaligned bumper sections repaired or replaced with matching finishing support.",
      beforeLabel: "Scuffed bumper",
      afterLabel: "Refinished bumper",
      image: "/images/garage/oil-check.jpg",
      alt: "A technician working on a vehicle during hands-on service.",
    },
    {
      title: "Scratch Correction",
      description:
        "Cosmetic paint correction work for visible scratches, surface marks, and touch-up restoration.",
      beforeLabel: "Marked paint surface",
      afterLabel: "Refined paint appearance",
      image: "/images/garage/detailing.jpg",
      alt: "A detailed close-up of paint correction and car detailing work.",
    },
    {
      title: "Workshop Delivery Finish",
      description:
        "A final-ready look matters after service or repair. This is where detailing and presentation improve handover.",
      beforeLabel: "Repair in progress",
      afterLabel: "Delivery-ready vehicle",
      image: "/images/garage/paint-finish.jpg",
      alt: "A finished car with restored paint and showroom-like finish.",
    },
  ],
  testimonials: [
    {
      name: "Tumpala Santhosh",
      location: "Visakhapatnam",
      service: "Full body painting",
      timeline: "7 months ago",
      quote:
        "Good service from Brothers Automobiles. My Innova was handled at a fair price with good communication, and the full body painting work came out very well.",
      rating: 5,
    },
    {
      name: "Nithya M",
      location: "Visakhapatnam",
      service: "Service coordination",
      timeline: "7 months ago",
      quote:
        "Devayani was prompt in responding and coordinating. Firoz, Teja, Nagamani, Pavan, and Khaja handled the work with patience and expertise. Overall, it was a good experience.",
      rating: 5,
    },
    {
      name: "Satya Sai",
      location: "Visakhapatnam",
      service: "General service",
      timeline: "2 months ago",
      quote: "Service is very good. Thank you Brothers Automobiles team.",
      rating: 5,
    },
    {
      name: "Ramawant Singh",
      location: "Visakhapatnam",
      service: "Skoda Rapid service",
      timeline: "7 months ago",
      quote:
        "My Skoda Rapid received excellent service with good communication and affordable pricing. Pickup and drop support was also available, which made the experience easier.",
      rating: 5,
    },
    {
      name: "Gudla Anilkumar",
      location: "Visakhapatnam",
      service: "Workshop service support",
      timeline: "1 year ago",
      quote:
        "I am happy with the service. Khaja Garu kept me updated on what was needed, and the team was knowledgeable and easy to work with.",
      rating: 5,
    },
    {
      name: "Venkatesh Reddy",
      location: "Visakhapatnam",
      service: "Painting works",
      timeline: "2 weeks ago",
      quote: "Excellent service and a good response for painting works.",
      rating: 5,
    },
    {
      name: "Ramkrishna Tarini",
      location: "Visakhapatnam",
      service: "Multi-brand workshop support",
      timeline: "Edited a month ago",
      quote: "Good hospitality and a one-stop solution for all vehicles.",
      rating: 5,
    },
  ],
  branches: [
    {
      name: "Autonagar Branch",
      address:
        "#92/A1, D Block, Autonagar, Beside Wallmart, Srinagar Junction, Visakhapatnam - 530012",
      postalCode: "530012",
      phone: "9666650584",
      focus: "Main multi-brand service, body work, and accident repair enquiries",
      timing: "Mon to Sat | 8:30 AM to 7:30 PM",
      image: "/images/garage/workshop-main.jpg",
      alt: "Representative workshop image for the Autonagar branch.",
      mapsUrl: createMapsUrl(
        "#92/A1, D Block, Autonagar, Beside Wallmart, Srinagar Junction, Visakhapatnam 530012"
      ),
    },
    {
      name: "Gajuwaka Branch",
      address:
        "#6-60-9/1, Chinagantyada, Opp. R.K. Hospital, Gajuwaka, Visakhapatnam - 530026",
      postalCode: "530026",
      phone: "9666572795",
      focus: "Accident inspection, paint work, mechanical support, and claim coordination",
      timing: "Mon to Sat | 8:30 AM to 7:30 PM",
      image: "/images/garage/mechanical-service.jpg",
      alt: "Representative service image for the Gajuwaka branch.",
      mapsUrl: createMapsUrl(
        "#6-60-9/1, Chinagantyada, Opp. R.K. Hospital, Gajuwaka, Visakhapatnam 530026"
      ),
    },
    {
      name: "Dwaraka Nagar Spare Parts Desk",
      address: "D.No.47-10-3/3, G4, Diamond Park, Dwaraka Nagar, Visakhapatnam",
      postalCode: "",
      phone: "9840581329",
      focus: "Spare parts support, part enquiries, and city-side customer assistance",
      timing: "Mon to Sat | Business hours by phone",
      image: "/images/garage/engine-detail.jpg",
      alt: "Representative spare parts and engine image for the Dwaraka Nagar desk.",
      mapsUrl: createMapsUrl(
        "D.No.47-10-3/3, G4, Diamond Park, Dwaraka Nagar, Visakhapatnam"
      ),
    },
  ],
  faq: [
    {
      question: "Do you service all car brands?",
      answer:
        "Brothers Automobiles is positioned as a multi-brand car service center, so the workshop is structured to support a wide range of car brands and repair requirements.",
    },
    {
      question: "Do you help with insurance claims?",
      answer:
        "Yes. Insurance claim assistance is one of the highlighted services, including accident estimate support and workshop-side claim coordination.",
    },
    {
      question: "Is cashless facility available?",
      answer:
        "Yes, cashless facility support is highlighted in the business materials, where applicable to the repair and insurer process.",
    },
    {
      question: "Do you provide body and paint work?",
      answer:
        "Yes. Denting, painting, body repair, bumper work, and accident damage restoration are core service areas on the site.",
    },
    {
      question: "Can I get original spare parts?",
      answer:
        "Yes. The website includes original spare parts support for repair-linked requirements and customer part enquiries.",
    },
    {
      question: "How do I request an estimate?",
      answer:
        "You can call, send a WhatsApp message, or submit the lead form with your car details, service requirement, and issue description.",
    },
    {
      question: "Do you handle accident repair?",
      answer:
        "Yes. Accident repair is one of the main lead-generation services, including claim help, body repair, and paint restoration.",
    },
    {
      question: "Which areas in Visakhapatnam do you serve?",
      answer:
        "The site is written for customers across Visakhapatnam, including Autonagar, Gajuwaka, Dwaraka Nagar, and nearby localities.",
    },
  ],
  contact: {
    title: "Talk to the workshop team and choose the fastest way to get help",
    description:
      "If your car needs service, repair, body work, paint work, claim help, or spare parts support, call or WhatsApp the team or send an enquiry below.",
    emergencyNote:
      "For accident cases and urgent inspections, calling or WhatsApp usually gets the fastest response.",
    mapPlaceholderTitle: "Map and workshop location placeholder",
    mapPlaceholderDescription:
      "Replace this panel with a Google Maps embed or branch-specific map once the preferred embed links are confirmed.",
  },
  footer: {
    about:
      "Brothers Automobiles is a Visakhapatnam-based multi-brand car service center for servicing, mechanical repairs, accident work, paint and body repairs, insurance claim assistance, and original spare parts support.",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Insurance Claims", href: "/insurance-claims" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact", href: "/contact" },
    ],
    serviceLinks: [
      { label: "Accident Repairs", href: "/services" },
      { label: "Denting & Painting", href: "/services" },
      { label: "Mechanical Repairs", href: "/services" },
      { label: "Original Spare Parts", href: "/spare-parts" },
    ],
    socials: [
      { label: "Google Business", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
    ],
  },
  pageContent: {
    about: {
      title: "About Brothers Automobiles",
      description:
        "Learn how Brothers Automobiles supports car owners in Visakhapatnam with multi-brand repairs, body and paint work, insurance claim assistance, and spare parts support.",
    },
    services: {
      title: "Multi-brand garage services for routine work, repairs, and accident support",
      description:
        "Explore the workshop services offered by Brothers Automobiles, including car service, mechanical repairs, body work, denting and painting, and claim-related repair support in Visakhapatnam.",
    },
    insuranceClaims: {
      title: "Insurance claim assistance for accident repair jobs in Visakhapatnam",
      description:
        "Get a clearer repair path after an accident with claim support, estimate help, cashless guidance, and workshop coordination from Brothers Automobiles.",
    },
    spareParts: {
      title: "Original spare parts support for multi-brand car owners",
      description:
        "Check original spare parts support, workshop-linked part sourcing, and quick enquiry options for your car in Visakhapatnam.",
    },
    gallery: {
      title: "Repair, paint, and workshop result gallery",
      description:
        "Review the kinds of accident repairs, paint jobs, dent correction, bumper work, and delivery-ready finishing that Brothers Automobiles is set up to handle.",
    },
    contact: {
      title: "Contact Brothers Automobiles",
      description:
        "Call, WhatsApp, or send an enquiry to Brothers Automobiles for multi-brand car service, accident repair, insurance claim support, spare parts, and workshop assistance in Visakhapatnam.",
    },
  },
} as const;
