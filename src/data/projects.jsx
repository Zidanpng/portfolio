export const projectsData = [
  {
    slug: "warmpaws",
    image: "/projects/warmpaws.png",
    name: "WarmPaws",
    category: "PET CARE · RESPONSIVE SPA",
    year: "2025",
    visual: "warm",
    shortDesc:
      "A winter-focused pet-care experience designed to help owners discover practical seasonal care services and guidance.",
    overview:
      "WarmPaws is a responsive single-page pet-care website built around a winter-care theme. The experience brings service information into a friendly interface and uses Firebase authentication for account-related flows.",
    stack: [
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "React Router",
      "Firebase Auth",
      "AOS",
    ],
    liveUrl: "",
    clientRepo: "https://github.com/Zidanpng/warmpaws-client",
    challenges:
      "Balancing seasonal care content with straightforward navigation on smaller screens, while keeping authentication states and route transitions understandable.",
    improvements:
      "Add appointment or clinic-booking workflows, persistent care reminders, stronger form validation, and TypeScript coverage across the application.",
    role: "Frontend development and Firebase authentication integration",
  },
  {
    slug: "app-store-interface",
    image: "/projects/app-store.png",
    name: "App Store Interface",
    category: "CATALOG · DATA VISUALIZATION",
    year: "2025",
    visual: "apps",
    shortDesc:
      "An app catalogue interface with detail views, install state, and rating visualizations.",
    overview:
      "A React application catalogue that lets visitors explore app information, inspect details, and manage a locally persisted installed-app list. Recharts is used to present rating data visually.",
    stack: [
      "React",
      "React Router",
      "Recharts",
      "Tailwind CSS",
      "localStorage",
    ],
    liveUrl: "",
    clientRepo: "https://github.com/Zidanpng/app-store-client",
    challenges:
      "Keeping installed-app state consistent between the catalogue and installed views, and presenting chart information clearly without making the interface feel crowded.",
    improvements:
      "Add search and filtering, improve accessibility of chart summaries, and move the local state model to TypeScript with a more robust persistence strategy.",
    role: "Frontend development, UI state, and data visualization",
  },
  {
    slug: "zap-shift",
    image: "/projects/zap-shift.png",
    name: "Zap Shift",
    category: "PARCEL DELIVERY · FULL STACK",
    year: "2026",
    visual: "parcel",
    shortDesc:
      "A parcel-delivery platform with parcel records, tracking identifiers, authentication, and payment workflow integration.",
    overview:
      "Zap Shift is a full-stack parcel-delivery project. Its backend uses Express and MongoDB to manage parcel records and tracking IDs, with Firebase token verification and Stripe checkout-session integration.",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Admin",
      "Stripe",
    ],
    liveUrl: "",
    clientRepo: "https://github.com/Zidanpng/zap-shift-client",
    challenges:
      "Connecting authenticated client requests to protected API routes, structuring parcel tracking data, and keeping payment-session creation separate from parcel management logic.",
    improvements:
      "Add automated API tests, richer parcel status history, role-based operational dashboards, and stronger deployment monitoring.",
    role: "Full-stack project development with a focus on API and database integration",
  },
];
