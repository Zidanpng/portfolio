// Put your video at public/video-resume.mp4, then set this to "/video-resume.mp4"
const videoUrl = "";

export default function VideoResume() {
  return <section id="video-resume" className="section-shell">
    <p className="eyebrow">07 / VIDEO INTRODUCTION</p>
    <h2 className="section-title">A face, a voice,<br/>and the journey.</h2>
    <div className="mt-8 flex aspect-video max-w-3xl items-center justify-center overflow-hidden rounded-2xl border border-gray-700 bg-[#131518]">
      {videoUrl ? <video src={videoUrl} controls preload="metadata" className="h-full w-full" /> : <p className="font-display text-xl">Video introduction coming soon</p>}
    </div>
  </section>;
}
