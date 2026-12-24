import { useEffect, useState } from "react";
import { blogPosts } from "../data/posts";
import { FiArrowUpRight, FiX } from "react-icons/fi";

function StoryCard({ post, number, onRead }) {
  return (
    <article className="story-card panel flex flex-col p-6 md:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="eyebrow">{post.category}</span>
        <span className="font-mono text-[10px] text-gray-500">
          {post.date} · {post.readTime}
        </span>
      </div>

      <div className="mt-8 flex items-center gap-2 font-mono text-[10px] text-gray-600">
        <span>STORY 0{number}</span>
        <span className="h-px w-10 bg-gray-700" />
        <span>PERSONAL LOG</span>
      </div>

      <h3 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-3xl">
        {post.title}
      </h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
        {post.excerpt}
      </p>
      <Tags tags={post.tags} className="mt-5" />

      <button
        onClick={onRead}
        className="mt-7 flex cursor-pointer items-center justify-between border-t border-gray-800 pt-4 text-sm font-semibold hover:text-[#FF5FA2]"
      >
        <span>Read the story</span>
        <FiArrowUpRight
          className="h-4 w-4 shrink-0 text-[#FF5FA2]"
          aria-hidden="true"
        />
      </button>
    </article>
  );
}

function Tags({ tags, className }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <span key={tag} className="skill-chip">
          {tag}
        </span>
      ))}
    </div>
  );
}

function StoryModal({ post, onClose }) {
  // Lock page scroll and close on Escape while the story is open
  useEffect(() => {
    const overflow = document.body.style.overflow;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-label={post.title}
        className="max-h-[86svh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gray-700 bg-[#0D0E10] p-6 text-white md:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">
              {post.category} · {post.readTime}
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">
              {post.title}
            </h3>
            <p className="mt-3 font-mono text-xs text-gray-500">{post.date}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close story"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-gray-700 hover:border-[#FF5FA2] hover:text-[#FF5FA2]"
          >
            <FiX className="h-5 w-5 shrink-0" />
          </button>
        </div>

        {post.flow && (
          <p className="mt-6 rounded-xl border border-gray-800 bg-[#131518] p-4 font-mono text-xs leading-6 text-gray-300">
            {post.flow.join(" → ")}
          </p>
        )}

        {post.sections.map((section) => (
          <section key={section.heading} className="mt-6">
            <h4 className="font-display text-xl font-semibold text-white">
              {section.heading}
            </h4>
            <p className="mt-2 text-sm leading-7 text-gray-400">
              {section.body}
            </p>
          </section>
        ))}

        <Tags tags={post.tags} className="mt-8 border-t border-gray-800 pt-5" />
      </article>
    </div>
  );
}

export default function Blog() {
  const [activePost, setActivePost] = useState(null);

  return (
    <section id="blog" className="section-shell">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">06 / FIELD NOTES</p>
          <h2 className="section-title">
            Stories behind
            <br />
            the screen.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-gray-500">
          Lessons from debugging, learning new tools, and finding a way through
          the unexpected.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {blogPosts.map((post, i) => (
          <StoryCard
            key={post.slug}
            post={post}
            number={i + 1}
            onRead={() => setActivePost(post)}
          />
        ))}
      </div>

      {activePost && (
        <StoryModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </section>
  );
}
