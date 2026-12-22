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
          className="hover:text-[#FF5FA2]"
        >
          GitHub ↗
        </a>
        <a href="#top" className="hover:text-[#FF5FA2]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
