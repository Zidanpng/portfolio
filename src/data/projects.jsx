// Check each "challenges" and "improvements" line and change it to match your own experience.
export const projectsData = [
  {
    slug: "paw-mart",
    image: "/projects/paw-mart.webp",
    name: "PAW MART",
    category: "PET ADOPTION & SUPPLIES",
    year: "FULL STACK",
    visual: "warm",
    shortDesc:
      "A place to find pets for adoption and pet supplies, with user listings and orders.",
    overview:
      "PAW MART connects loving homes with pets in need of adoption. Visitors can browse pets and supplies, and users can add listings, manage them and view their orders.",
    stack: [
      "React",
      "React Router",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Auth",
      "Tailwind CSS",
    ],
    liveUrl: "https://paw-mart.zidanbot3286.workers.dev/",
    clientRepo: "https://github.com/Zidanpng/assignment-10-client",
    challenges:
      "Keeping each user's listings and orders linked to the right account across the client, server and database.",
    improvements:
      "Add search and filtering, stronger server-side authorization checks and order status updates.",
    role: "Full-stack development",
  },
  {
    slug: "pet-care",
    image: "/projects/pet-care.webp",
    name: "Pet Care",
    category: "WINTER PET CARE",
    year: "FRONTEND",
    visual: "warm",
    shortDesc:
      "Winter care services for pets, with service details and account sign-in.",
    overview:
      "Pet Care presents winter care services for pets in a simple interface with an image slider, service cards, a service details page, and login and registration.",
    stack: [
      "React",
      "React Router",
      "Firebase Auth",
      "Tailwind CSS",
      "DaisyUI",
    ],
    liveUrl: "https://pet-care09.zidanbot3286.workers.dev/",
    clientRepo: "https://github.com/Zidanpng/assignment-9",
    challenges:
      "Handling signed-in and signed-out states cleanly while moving between pages.",
    improvements:
      "Add service booking and better layouts for loading and error states.",
    role: "Frontend development",
  },
  {
    slug: "hero-io",
    image: "/projects/hero-io.webp",
    name: "HERO.IO",
    category: "APP SHOWCASE",
    year: "FRONTEND",
    visual: "apps",
    shortDesc:
      "A site for exploring productivity apps and keeping track of installed ones.",
    overview:
      "HERO.IO showcases productivity apps, with a home page, an apps page to explore them and an installations page.",
    stack: ["React", "React Router", "Recharts", "Tailwind CSS", "DaisyUI"],
    liveUrl: "https://hero-io.zidanbot3286.workers.dev/",
    clientRepo: "https://github.com/Zidanpng/assignment-8",
    challenges: "Keeping the installed apps list consistent between pages.",
    improvements: "Add sorting and filtering, and improve accessibility.",
    role: "Frontend development",
  },
];
