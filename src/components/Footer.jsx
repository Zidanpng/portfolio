import React from "react";

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-gray-800 py-8 text-sm text-gray-400 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-mono text-xs">
        Portfolio · Built with React & Tailwind
      </p>
      <a href="#top" className="font-mono text-xs hover:text-[#FF5FA2]">
        Back to top ↑
      </a>
    </footer>
  );
};

export default Footer;
