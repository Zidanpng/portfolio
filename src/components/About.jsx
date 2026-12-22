export default function About() {
  return <section id="about" className="section-shell">
    <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div><p className="eyebrow">01 / A LITTLE ABOUT ME</p><h2 className="section-title">Curious by nature.<br/><span className="text-gray-500">Builder by choice.</span></h2></div>
      <div className="section-copy space-y-5 text-sm md:text-base">
        <p>I began my web development journey with the MERN stack, learning how MongoDB, Express, React, and Node.js work together to power a complete application. Building projects helped me move from understanding individual technologies to seeing how the pieces connect.</p>
        <p>Since then, I have expanded my toolkit with TypeScript, Next.js, Redux, Prisma, PostgreSQL, SQL, and Mongoose. I enjoy the part of development where thoughtful UI decisions meet reliable data handling—turning requirements into interfaces that feel clear and systems that are easier to maintain.</p>
        <p>I learn best by building, breaking things, debugging, and trying again. Some of my most useful lessons have come from problems that were not strictly about writing code: configuring development environments, tracing network issues, and figuring out why a tool behaves differently across machines.</p>
        <p className="text-gray-400">Away from the editor, I value a balanced routine, exploring new places and ideas, and spending time on things that help me return to a problem with a fresh perspective.</p>
      </div>
    </div>
  </section>;
}
