import { useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stories", href: "#blog" },
  { label: "Journey", href: "#journey" },
  { label: "Video", href: "#video-resume" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav-glass sticky top-0 z-40">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4"
      >
        <a
          href="#top"
          onClick={close}
          className="flex items-center gap-3"
          aria-label="Go to homepage"
        >
          <span className="font-display text-xl font-semibold tracking-tight">
            zidan<span className="text-[#FF5FA2]">.</span>
          </span>
        </a>
        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-gray-400 hover:bg-white/[.04] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Zidanpng"
            target="_blank"
            rel="noreferrer"
            className="hidden text-xs text-gray-400 hover:text-[#FF5FA2] sm:inline"
          >
            GITHUB ↗
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-[#FF5FA2] px-4 py-2.5 text-xs font-semibold text-[#111] hover:bg-[#ff8cba] sm:inline-flex"
          >
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-gray-700 text-xl text-white xl:hidden"
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-gray-800 pb-5 pt-3 xl:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className="rounded-lg px-3 py-3 text-sm text-gray-300 hover:bg-white/[.05] hover:text-[#FF5FA2]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex gap-4 border-t border-gray-800 pt-4 text-xs text-gray-400">
            <a
              href="https://www.linkedin.com/in/mosaddeque-hasan-z/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://www.facebook.com/mosaddeque.hasan.3"
              target="_blank"
              rel="noreferrer"
            >
              Facebook ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
