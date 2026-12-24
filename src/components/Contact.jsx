import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { FiArrowUpRight, FiMail } from "react-icons/fi";

const CONTACT_DETAILS = [
  {
    label: "EMAIL",
    spanClass: "sm:col-span-2",
    items: [
      {
        href: "mailto:zidan.mosaddeque@gmail.com",
        text: "zidan.mosaddeque@gmail.com",
        icon: FiMail,
        className:
          "inline-flex items-center gap-2 break-all text-base text-gray-100 hover:text-[#FF5FA2]",
      },
    ],
  },
  {
    label: "WHATSAPP",
    items: [
      {
        href: "https://wa.me/8801761342009",
        text: "Start a conversation",
        icon: FaWhatsapp,
        arrow: true,
        external: true,
        className:
          "inline-flex items-center gap-1.5 text-sm text-gray-200 hover:text-[#FF5FA2]",
      },
    ],
  },
  {
    label: "ELSEWHERE",
    wrapperClassName:
      "mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-300",
    items: [
      {
        href: "https://github.com/Zidanpng",
        text: "GitHub",
        icon: FaGithub,
        arrow: true,
        external: true,
        className: "inline-flex items-center gap-1.5 hover:text-[#FF5FA2]",
      },
      {
        href: "https://www.linkedin.com/in/mosaddeque-hasan-z/",
        text: "LinkedIn",
        icon: FaLinkedin,
        arrow: true,
        external: true,
        className: "inline-flex items-center gap-1.5 hover:text-[#FF5FA2]",
      },
    ],
  },
];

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
              good in mind
              <span className="text-[#FF5FA2]">?</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400">
              Whether it’s an opportunity, a collaboration, or a conversation
              about building for the web, I’d be happy to hear from you.
            </p>
            <a
              href="mailto:zidan.mosaddeque@gmail.com"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#FF5FA2] px-6 py-3 text-sm font-semibold text-[#111] transition-colors hover:bg-[#ff8cba]"
            >
              <span>Send me an email</span>
              <FiArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="flex h-full flex-col justify-between border-t border-gray-800 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div className="divide-y divide-gray-800/80">
              {CONTACT_DETAILS.map((group) => (
                <div key={group.label} className="py-4 first:pt-0 last:pb-0">
                  <p className="eyebrow">{group.label}</p>
                  <div className={group.wrapperClassName ?? "mt-2"}>
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          className={item.className}
                        >
                          {Icon && <Icon className="h-4 w-4 shrink-0" />}
                          <span>{item.text}</span>
                          {item.arrow && (
                            <FiArrowUpRight
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 font-mono text-xs text-gray-500">
              Open to full-stack &amp; MERN roles · Replies via email
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
