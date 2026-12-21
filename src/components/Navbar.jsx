import React from "react";
import image from "../assets/test-logo.png";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Video", href: "#video-resume" },
  { label: "Contacts", href: "#contact" },
];

const Navbar = () => {
  return (
    <div className="navbar bg-[#0D0E10] shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              aria-label="Menu"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-[#131518] border border-gray-800 rounded-box z-20 mt-3 w-52 p-2 shadow"
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="font-sans text-[#ededef]">
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-1 border-t border-gray-800 pt-1">
              <a
                href="https://github.com/Zidanpng"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-gray-300"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/mosaddeque-hasan-z/"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-gray-300"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/mosaddeque.hasan.3"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-gray-300"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
        <a
          href="#top"
          className="btn btn-ghost text-xl font-display text-[#ededef]"
        >
          <img
            src={image}
            className="w-15 h-15 text-[#FF5FA2]"
            alt="Portfolio logo"
          />
          Portfolio
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-sans text-[#ededef]">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-[#FF5FA2]">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        <a
          href="https://github.com/Zidanpng"
          target="_blank"
          rel="noreferrer"
          className="hidden xl:inline-flex btn btn-sm btn-ghost font-mono text-xs text-gray-300 hover:text-[#FF5FA2]"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/mosaddeque-hasan-z/"
          target="_blank"
          rel="noreferrer"
          className="hidden xl:inline-flex btn btn-sm btn-ghost font-mono text-xs text-gray-300 hover:text-[#FF5FA2]"
        >
          LinkedIn
        </a>
        <a
          href="#contact"
          className="btn bg-[#FF5FA2] text-black font-sans hover:bg-[#f77fb1] border-0"
        >
          Start a project
        </a>
      </div>
    </div>
  );
};

export default Navbar;
