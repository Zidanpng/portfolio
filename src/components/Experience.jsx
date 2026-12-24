const EXPERIENCE_ENTRIES = [
  {
    label: "PROJECT-BASED DEVELOPMENT",
    title: "Full-stack application builds",
    body: "Built and iterated on React interfaces, authentication flows, Express APIs, and MongoDB-backed features through hands-on projects including pet-care, marketplace, and parcel-delivery applications.",
    tags: ["React", "Firebase", "Node.js", "Express", "MongoDB"],
  },
  {
    label: "TECHNICAL PROBLEM-SOLVING",
    title: "Development environment & tooling",
    body: "Worked through real setup and connectivity problems involving Windows, Git, npm, HTTP proxies, and database connectivity—using small tests and command-line diagnostics to isolate issues.",
    tags: ["Git", "Node.js", "HTTP Proxy", "MongoDB Atlas"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">04 / EXPERIENCE</p>
          <h2 className="section-title">
            Built through
            <br />
            hands-on practice.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-gray-500">
          Project and learning experience, presented honestly without implying
          formal employment.
        </p>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-2">
        {EXPERIENCE_ENTRIES.map((entry) => (
          <article key={entry.title} className="panel p-6 md:p-7">
            <span className="eyebrow">{entry.label}</span>
            <h3 className="mt-4 font-display text-2xl font-semibold">
              {entry.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-gray-400">{entry.body}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <span key={tag} className="skill-chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
