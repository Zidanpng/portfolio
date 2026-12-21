import React from "react";

const VideoResume = () => {
  return (
    <section id="video-resume" className="mt-28 border-t border-gray-700 pt-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">
        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-[#FF5FA2]">
            07 / VIDEO RESUME
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold">
            Designation, Journey & Next Goals
          </h2>
          <div className="mt-5 flex aspect-video w-full items-center justify-center rounded-lg border border-dashed border-gray-700 bg-[#0D0E10] p-6 text-center font-mono text-xs text-gray-400">
            will add video Later
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6 space-y-4">
          <h3 className="font-display text-xl font-semibold">Script Beats</h3>
          <div className="text-sm text-gray-300 space-y-2">
            <p>
              <span className="font-mono text-[#FF5FA2]">0:00–0:15:</span>{" "}
              Stated my designation clearly.
            </p>
            <p>
              <span className="font-mono text-[#FF5FA2]">0:15–0:45:</span>{" "}
              30-second work journey (MERN → TypeScript/Next.js/SQL/Prisma).
            </p>
            <p>
              <span className="font-mono text-[#FF5FA2]">0:45–2:00:</span> Key
              lessons learned and what I plan to learn next.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoResume;
