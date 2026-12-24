const EDUCATION_ITEMS = [
  {
    status: "UNDERGRADUATE · IN PROGRESS",
    title: "Bachelor’s in Computer Science & Technology (CST)",
    place: "Jiamusi University",
    date: "2025 – Present",
    desc: "Studying Computer Science & Technology, with a growing focus on software development, full-stack web engineering, and practical coursework.",
  },
  {
    status: "HIGHER SECONDARY",
    title: "Higher Secondary Certificate · Science",
    place: "Rajshahi Collegiate School & College",
    date: "Completed",
    desc: "Completed higher secondary studies before beginning undergraduate studies in Computer Science & Technology.",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">03 / EDUCATION</p>
          <h2 className="section-title">
            Learning is part
            <br />
            of the work.
          </h2>
        </div>
        <p className="text-sm text-gray-500">Academic background</p>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-2">
        {EDUCATION_ITEMS.map((item, index) => (
          <article key={item.place} className="panel p-6 md:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow">{item.status}</span>
              <span className="font-mono text-[10px] text-gray-500">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-tight">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-[#FF5FA2]">{item.place}</p>
            <p className="mt-1 font-mono text-[11px] text-gray-500">
              {item.date}
            </p>
            <p className="mt-5 text-sm leading-7 text-gray-400">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
