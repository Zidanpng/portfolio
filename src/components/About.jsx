import React from "react";

const About = () => {
  return (
    <section id="about" className="mt-28 border-t border-gray-700 pt-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-[12px] text-[#FF5FA2]">01 / ABOUT ME</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Journey, craft, and what happens off-screen.
          </h2>
        </div>

        <div className="space-y-5 font-sans text-gray-300 leading-relaxed">
          <p>
            I started my programming journey with the MERN stack—learning how
            MongoDB, Express.js, React, and Node.js fit together—before
            expanding in a second phase into TypeScript, Next.js, Redux, Prisma,
            PostgreSQL, SQL, and Mongoose. After a pause in practice, I rebuilt
            momentum through hands-on shipping rather than passive notes.
          </p>
          <p>
            The work I enjoy most sits at the seam between clean interfaces and
            predictable data: turning rough specs into responsive layouts, clear
            state transitions, and maintainable APIs.
          </p>
          <p className="text-gray-400">
            Outside of coding, I keep a grounded, iterative routine—favoring
            lightweight tools, tidy desk setups, and quiet resets away from the
            editor.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
