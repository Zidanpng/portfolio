import React, { useState } from "react";
import { blogPosts } from "../data/posts";

const Blog = () => {
  const [activePost, setActivePost] = useState(null);

  return (
    <section id="blog" className="mt-28 border-t border-gray-700 pt-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[12px] text-[#FF5FA2]">06 / BLOG</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Real-Life Stories
          </h2>
        </div>
        <p className="font-mono text-[12px] text-gray-400">
          CLICK A STORY TO READ THE FULL CASE STUDY
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-xl border border-gray-800 bg-[#131518] p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-gray-400">
                <span className="text-[#FF5FA2]">{post.category}</span>
                <span>
                  {post.date} · {post.readTime}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold leading-snug">
                {post.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                {post.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gray-800 px-2.5 py-0.5 font-mono text-[11px] text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="btn btn-sm bg-[#FF5FA2] text-black hover:bg-[#f77fb1] border-0 font-sans"
              >
                Read Story
              </button>
            </div>
          </article>
        ))}
      </div>

      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gray-700 bg-[#0D0E10] p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] text-[#FF5FA2]">
                  {activePost.category.toUpperCase()} · {activePost.readTime}
                </p>
                <h3 className="mt-1 font-display text-2xl md:text-3xl font-semibold">
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="btn btn-sm btn-ghost text-gray-300"
              >
                Close
              </button>
            </div>

            {/* Architecture Flow */}
            {activePost.flow && (
              <div className="mt-6 rounded-xl border border-gray-800 bg-[#131518] p-4">
                <p className="font-mono text-[11px] text-gray-400 mb-3">
                  SETUP / FLOW
                </p>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  {activePost.flow.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="rounded-lg border border-gray-700 bg-[#0D0E10] px-3 py-1.5 text-[#ededef]">
                        {step}
                      </span>
                      {i < activePost.flow.length - 1 && (
                        <span className="text-[#FF5FA2]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 space-y-5">
              {activePost.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="font-display text-lg font-semibold text-[#ededef]">
                    {section.heading}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
