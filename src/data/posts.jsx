export const blogPosts = [
  {
    slug: "china-network-proxybridge-saga",
    title:
      "Solving My Internet Connectivity Challenges: VPNs, Proxies & ProxyBridge",
    category: "Technical Journey",
    date: "2026-11",
    readTime: "6 min read",
    tags: ["Networking", "VPN", "HTTP Proxy", "Windows", "Node.js"],
    excerpt:
      "How setting up a web dev environment in China turned into a deep dive through NetShare, Every Proxy, ProxyBridge, and per-app traffic routing.",
    flow: [
      "Phone VPN",
      "Every Proxy (HTTP)",
      "ProxyBridge",
      "Windows Dev Tools",
    ],
    sections: [
      {
        heading: "The Challenge",
        body: "While setting up my development environment in China, I needed my Windows laptop to access GitHub, Git, Node.js, and dev services through a VPN connection on my phone. Sharing a regular hotspot wasn't enough—I had to expose the VPN-protected connection through a proxy and route specific apps through it.",
      },
      {
        heading: "What I Tried",
        body: "I started with NetShare, which ran into SSTP certificate trust issues and stability drops. Moving to Every Proxy gave me an HTTP proxy with a clear IP and port, and pairing it with ProxyBridge on Windows let me redirect apps that ignored system proxy settings—even while handling changing proxy IPs.",
      },
      {
        heading: "The Breakthrough",
        body: "A huge milestone was routing Node.js traffic through the proxy and getting an HTTP 200 response on an HTTPS test, followed by confirming GitHub access with curl and Git commands. I also discovered MongoDB Atlas worked directly without the proxy, keeping my backend setup simpler.",
      },
      {
        heading: "What I Learned",
        body: "I learned how HTTP proxies, ports, and app-level routing behave differently from system-wide settings, how to isolate network failures from application bugs using curl and Git, and why persistence matters just as much as writing code.",
      },
    ],
  },
  {
    slug: "moving-from-mern-to-typed-sql",
    title: "What Changed When I Added TypeScript, SQL, and Prisma to MERN",
    category: "Learning Log",
    date: "2026-10",
    readTime: "5 min read",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Prisma"],
    excerpt:
      "Document schemas in MongoDB felt fast early on, but strict contracts and relational constraints became much clearer once I added TypeScript, SQL, and Prisma.",
    flow: [
      "Phase 01: MERN",
      "TypeScript Interfaces",
      "Prisma + SQL",
      "Next.js Apps",
    ],
    sections: [
      {
        heading: "From Flexible Documents to Strict Contracts",
        body: "Starting with MongoDB, Express.js, React, and Node.js helped me ship fast. Expanding into TypeScript, Next.js, Redux, Prisma, PostgreSQL, SQL, and Mongoose forced me to think more carefully about data shapes and query ergonomics up front.",
      },
      {
        heading: "Why It Stuck",
        body: "Instead of treating it as a brand-new world, practicing small interfaces, inheritance patterns, and async promises alongside real schemas made the jump from Phase 01 to Phase 02 feel natural.",
      },
    ],
  },
];
