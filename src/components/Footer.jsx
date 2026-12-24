import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
export default function Footer() {
  return (
    <footer className="flex flex-col gap-4 border-t border-gray-800 py-7 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-mono">
        © {new Date().getFullYear()} Mosaddeque Hasan. Built with care.
      </p>
      <div className="flex items-center gap-5">
        <a
          href="https://github.com/Zidanpng"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-[#FF5FA2]"
        >
          <FaGithub className="h-3.5 w-3.5 shrink-0" />
          GitHub
          <FiArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
        <a href="#top" className="hover:text-[#FF5FA2]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
