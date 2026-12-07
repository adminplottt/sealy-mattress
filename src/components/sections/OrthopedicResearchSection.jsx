function CheckIcon() {
  return (
    <span className="w-[18px] h-[18px] rounded-full bg-[#D7F0FF] flex items-center justify-center flex-none">
      <svg
        className="w-[10px] h-[10px] text-[#25364A]"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2.5 6.2L4.8 8.5L9.5 3.5" />
      </svg>
    </span>
  );
}

const BULLETS = [
  'Built to Orthopaedic Advisory Board criteria',
  'Prototypes measured for correct support and comfort',
  'Covered by a 7–10 year Sealy warranty',
];

export default function OrthopedicResearchSection() {
  const handleNavigateToRange = (e) => {
    e.preventDefault();
    const rangeSection = document.getElementById('range');
    if (rangeSection) {
      rangeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-0 lg:min-h-[550px] bg-[#F4F5F0] overflow-hidden pt-3 pb-12 sm:pt-6 sm:pb-14 lg:py-0 -mt-[1px]">
      <div className="relative w-full max-w-[1440px] min-h-0 lg:min-h-[550px] mx-auto px-4 sm:px-10 lg:px-12 flex flex-col-reverse lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12 pt-0 pb-2 sm:pt-0 sm:pb-4 lg:pt-[29px] lg:pb-[65px]">
        <div className="w-full lg:max-w-[466px] flex flex-col justify-start">
          <h2 className="figma-orthopedic-heading select-none">
            Backed by
            <br className="hidden lg:inline" />
            {' '}orthopedic research
          </h2>

          <p className="mt-3 lg:mt-[10px] font-optima font-normal text-[12px] leading-[17px] text-[#000000]">
            Sealy works with orthopedic surgeons and specialists to understand the body&apos;s
            needs at rest. Every component, from foams to fabrics, is tested for long-lasting
            performance.
          </p>

          <ul className="mt-4 lg:mt-[13px] flex flex-col gap-[10px]">
            {BULLETS.map((bullet, idx) => (
              <li key={idx} className="flex items-center gap-[11px]">
                <CheckIcon />
                <span className="font-optima font-normal text-[12px] leading-[15px] text-[#000000]">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 lg:mt-[17px]">
            <a
              href="#range"
              onClick={handleNavigateToRange}
              className="w-fit min-w-[215px] sm:min-w-[235px] h-[50px] sm:h-[54px] px-6 sm:px-7 py-3 sm:py-[18px] bg-[#25364A] hover:bg-[#2d425b] active:bg-[#1c2938] rounded-[4px] flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span
                className="font-optima font-bold text-[15px] sm:text-[16px] leading-[18px] text-center tracking-[1.32px] capitalize text-white select-none whitespace-nowrap"
                style={{ fontWeight: 700 }}
              >
                Find Your Mattress
              </span>
            </a>
          </div>
        </div>

        <div className="w-full lg:w-[620px] xl:w-[650px] h-[240px] sm:h-[360px] lg:h-[452px] overflow-hidden rounded-none shadow-none bg-white/40 flex-none">
          <img
            src="/images/Orthopedic research.png"
            alt="Backed by orthopedic research"
            className="w-full h-full object-cover select-none rounded-none"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
