import { useRef } from "react";

// Put video at public/video-resume.mp4
// const videoUrl = "/video-resume.mp4";

// Change "at" (seconds) to match my recording
const videoUrl = null;

const chapters = [
  { at: 0, label: "Who I am" },
  { at: 15, label: "My journey" },
  { at: 45, label: "What I’ve learned" },
  { at: 80, label: "What’s next" },
];

const time = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function VideoResume() {
  const video = useRef(null);
  const jump = (at) => {
    if (!video.current) return;
    video.current.currentTime = at;
    video.current.play().catch(() => {});
  };

  return (
    <section id="video-resume" className="section-shell">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_2.4fr]">
        <div className="relative z-10">
          <p className="font-mono text-sm text-[#FF5FA2]">
            07 / VIDEO INTRODUCTION
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-none lg:-mr-16 lg:text-5xl lg:drop-shadow-lg">
            A face, a voice,
            <br />
            <span className="text-[#FF5FA2]">and the journey.</span>
          </h2>
          <ol className="mt-8 ml-1.5 border-l border-gray-700">
            {chapters.map((c, i) => (
              <li
                key={c.at}
                className={`relative py-3 ${i % 2 ? "pl-10" : "pl-5"}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-[#FF5FA2]"
                />
                <button
                  type="button"
                  disabled={!videoUrl}
                  onClick={() => jump(c.at)}
                  className="text-left enabled:cursor-pointer enabled:hover:text-[#FF5FA2] disabled:cursor-default disabled:opacity-60"
                >
                  <span className="block font-mono text-xs text-[#FF5FA2]">
                    {time(c.at)}
                  </span>
                  <span className="font-display text-lg">{c.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative mr-3 w-[calc(100%-12px)] max-w-[calc((100svh-160px)*16/9)] justify-self-end">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem_.75rem] border border-[#FF5FA2]/60"
          />
          {videoUrl ? (
            <video
              ref={video}
              src={videoUrl}
              controls
              playsInline
              preload="metadata"
              className="relative aspect-video w-full rounded-[2.5rem_.75rem] bg-[#131518]"
            />
          ) : (
            <div className="relative flex aspect-video w-full flex-col items-center justify-center rounded-[2.5rem_.75rem] bg-[#131518] p-6 text-center">
              <span className="font-mono text-xs text-[#FF5FA2]">
                IN PROGRESS
              </span>
              <p className="mt-2 font-display text-2xl font-semibold">
                Working on video
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
