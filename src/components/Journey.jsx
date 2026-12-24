const JOURNEY_MOMENTS = [
  {
    number: "01",
    title: "The build mindset",
    text: "I learn by making things. Each project has helped me connect concepts across the frontend, backend, and database instead of treating them as separate topics.",
  },
  {
    number: "02",
    title: "Debugging beyond the code",
    text: "A development setup problem became a lesson in HTTP proxies, routing, Git, npm, and testing network connectivity. It reminded me that engineering is also about methodical investigation.",
  },
  {
    number: "03",
    title: "Growing the toolkit",
    text: "Moving from MERN into TypeScript and relational data has changed how I think about structure, contracts, and maintainability—and there is still plenty more to explore.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">A DIFFERENT KIND OF SECTION / 07</p>
          <h2 className="section-title">
            Beyond
            <br />
            <span className="text-[#FF5FA2]">the code.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
            The most useful lessons often happen outside the tutorial. Here are
            a few things that shaped the way I approach development.
          </p>
        </div>

        <div className="space-y-0">
          {JOURNEY_MOMENTS.map((item) => (
            <article
              key={item.number}
              className="grid gap-4 border-t border-gray-800 py-6 sm:grid-cols-[50px_1fr]"
            >
              <span className="font-mono text-xs text-[#FF5FA2]">
                {item.number}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
