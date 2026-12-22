export default function Contact() {
  return (
    <section id="contact" className="section-shell pb-10">
      <div className="rounded-2xl border border-gray-800 bg-[#131518] p-6 md:p-10 lg:p-14">
        <p className="eyebrow">08 / CONTACT</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-.04em] md:text-6xl">
              Have something
              <br />
              good in mind<span className="text-[#FF5FA2]">?</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400">
              Whether it’s an opportunity, a collaboration, or a conversation
              about building for the web, I’d be happy to hear from you.
            </p>
            <a
              href="mailto:zidan.mosaddeque@gmail.com"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#FF5FA2] px-6 py-3 text-sm font-semibold text-[#111] hover:bg-[#ff8cba]"
            >
              Send me an email ↗
            </a>
          </div>
          <div className="grid gap-5 border-t border-gray-800 pt-6 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="eyebrow">EMAIL</p>
              <a
                href="mailto:zidan.mosaddeque@gmail.com"
                className="mt-2 block break-all text-sm text-gray-200 hover:text-[#FF5FA2]"
              >
                zidan.mosaddeque@gmail.com
              </a>
            </div>
            <div>
              <p className="eyebrow">PHONE</p>
              <a
                href="tel:+8801761342009"
                className="mt-2 block text-sm text-gray-200 hover:text-[#FF5FA2]"
              >
                +880 1761 342009
              </a>
              <a
                href="tel:+8615045409405"
                className="mt-1 block text-sm text-gray-400 hover:text-[#FF5FA2]"
              >
                +86 150 4540 9405
              </a>
            </div>
            <div>
              <p className="eyebrow">WHATSAPP</p>
              <a
                href="https://wa.me/8801761342009"
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-sm text-gray-200 hover:text-[#FF5FA2]"
              >
                Start a conversation ↗
              </a>
            </div>
            <div>
              <p className="eyebrow">ELSEWHERE</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-300">
                <a
                  href="https://github.com/Zidanpng"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FF5FA2]"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/mosaddeque-hasan-z/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FF5FA2]"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
