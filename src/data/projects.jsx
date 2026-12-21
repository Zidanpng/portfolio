import heroImg from "../assets/hero.png";

export const projectsData = [
  {
    slug: "warmpaws",
    name: "WarmPaws",
    image: heroImg,
    shortDesc:
      "Responsive winter pet care single-page web application with authentication.",
    stack: [
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "React Router",
      "Firebase Auth",
    ],
    liveUrl: "https://example.com/warmpaws",
    clientRepo: "https://github.com/Zidanpng/warmpaws-client",
    challenges:
      "Balancing dense seasonal care guides with fast mobile navigation while keeping auth-gated states clean.",
    improvements:
      "Add clinic booking slots, persistent care reminders, and TypeScript strictness across route loaders.",
  },
  {
    slug: "react-app-store",
    name: "App Store Interface",
    image: heroImg,
    shortDesc:
      "Catalog UI featuring client-side routing, Recharts rating visuals, and localStorage installs.",
    stack: [
      "React",
      "React Router",
      "Recharts",
      "Tailwind CSS",
      "localStorage",
    ],
    liveUrl: "https://example.com/app-store",
    clientRepo: "https://github.com/Zidanpng/app-store-client",
    challenges:
      "Synchronizing installed-app state across views and chart tooltips without unnecessary re-renders.",
    improvements:
      "Migrate client state to Redux/TypeScript and support side-by-side version comparison.",
  },
  {
    slug: "zap-shift-schemas",
    name: "Parcel & Platform Schemas",
    image: heroImg,
    shortDesc:
      "Backend & schema work covering zap_shift_db tracking plus listings, orders, and clubsphere models.",
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
    liveUrl: "https://example.com/schemas-demo",
    clientRepo: "https://github.com/Zidanpng/zap-shift-client",
    challenges:
      "Structuring status histories and relational references across adoption listings, orders, and member clubs.",
    improvements:
      "Benchmark an equivalent PostgreSQL + Prisma schema to compare query ergonomics.",
  },
];
