import React from "react";

const Hero = () => {
  return (
    <div className="mt-26">
      <div className="border-b-2 border-gray-700">
        <p className="font-mono text-[12px]">
          <img src="" alt="" />
          INDEPENDENT FRONT-END DEVELOPER, JIAMUSI
        </p>
        <h2 className="mt-10 mb-16 text-7xl leading-[0.9] font-display font-semibold tracking-[-0.04em] md:text-8xl xl:text-9xl">
          I design products <br />
          and build them.
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-80 md:grid-cols-[1fr_1.2fr]">
        {/* experience */}
        <div>
          <div className="text-gray-400 mt-6 max-w-100  font-semibold">
            For years I've helped software teams turn rough ideas into products
            people use:{" "}
            <span className="text-white">
              product design,design system and websites, shipped in production
              code
            </span>{" "}
            by the same person, so nothing gets lost in the handover.
          </div>
          {/* buttons */}
          <div className="justify-end mt-5">
            <a className="btn bg-[#FF5FA2] hover:bg-[#f77fb1] text-black font-sans mr-3">
              Selected Work{" "}
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8h12M9 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button className="btn py-4 bg-transparent">
              Services and prices
            </button>
          </div>
        </div>
        {/* Availability */}
        <div className="grid grid-cols-2 gap-x-8 mt-4 ">
          {/* Now */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="relative h-2 w-2 items-center justify-center rounded-full bg-[#FF5FA2]"></div>
              <p className="text-[12px] font-mono">NOW</p>
            </div>

            <div>
              Designing and building a booking flow for a clinic group in Porto
            </div>
          </div>
          {/* Next */}
          <div className="flex flex-col gap-3">
            <p className="text-[12px] font-mono">NEXT</p>
            <div>2 February 2027, for one new project</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
