import { FiArrowUp } from "react-icons/fi";
export default function Footer() {
  return (
    <footer className="flex flex-col gap-4 border-t border-gray-800 py-7 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-mono">
        © {new Date().getFullYear()} Mosaddeque Hasan. Built with care.
      </p>
      <a
        href="#top"
        className="inline-flex items-center gap-2 self-end rounded-full border border-[#FF5FA2]/50 bg-[#FF5FA2]/10 px-4 py-2 font-mono text-xs font-semibold text-[#FF5FA2] transition-colors hover:bg-[#FF5FA2] hover:text-[#111] sm:self-auto"
      >
        <span>Back to top</span>
        <FiArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      </a>
    </footer>
  );
}
