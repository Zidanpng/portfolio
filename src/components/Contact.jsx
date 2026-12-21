import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="mt-28 border-t border-gray-700 pt-14">
      <p className="font-mono text-[12px] text-[#FF5FA2]">08 / CONTACT</p>
      <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
        Get in touch.
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-gray-400">EMAIL</p>
          <a
            href="mailto:zidan.mosaddeque@gmail.com"
            className="mt-2 block font-sans text-lg text-[#ededef] hover:text-[#FF5FA2]"
          >
            zidan.mosaddeque@gmail.com
          </a>
        </div>
        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-gray-400">PHONE</p>
          <p className="mt-2 font-sans text-lg text-[#ededef]">
            +8801761342009 (Bangladesh)
          </p>
          <p className="mt-2 font-sans text-lg text-[#ededef]">
            +8615045409405 (China)
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-gray-400">
            WHATSAPP (OPTIONAL)
          </p>
          <a
            href="https://wa.me/8801761342009"
            target="_blank"
            rel="noreferrer"
            className="mt-2 block font-sans text-lg text-[#FF5FA2] hover:underline"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs">
        <a
          href="https://github.com/Zidanpng"
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-outline border-gray-700 text-[#ededef]"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/mosadddeque-hasan-z/"
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-outline border-gray-700 text-[#ededef]"
        >
          LinkedIn
        </a>
        <a
          href="https://www.facebook.com/mosaddeque.hasan.3"
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-outline border-gray-700 text-[#ededef]"
        >
          Facebook
        </a>
      </div>
    </section>
  );
};

export default Contact;
