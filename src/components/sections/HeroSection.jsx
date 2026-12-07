import Navbar from '../layout/Navbar';

export default function HeroSection({ onClaimOffer }) {
  return (
    <section className="hero-bg relative w-full min-h-[760px] h-[760px] sm:h-[851px] sm:min-h-[851px] overflow-hidden bg-[#F4F5F0]">
      <Navbar onClaimOffer={onClaimOffer} />

      <div className="relative w-full max-w-[1440px] h-full mx-auto px-4 sm:px-10 lg:px-12 pt-[112px] sm:pt-[140px] lg:pt-[150px] pb-12 sm:pb-[36px] flex flex-col items-center justify-between">
        <div className="w-full max-w-[722px] flex flex-col items-center z-10 flex-none">
          <div className="w-full flex flex-col items-center justify-center flex-none">
            <h1 className="w-full lg:w-[722px] font-gotham text-[34px] sm:text-[52px] lg:text-[64px] leading-[40px] sm:leading-[60px] lg:leading-[72px] text-center tracking-[-1px] sm:tracking-[-1.5px] lg:tracking-[-2px] select-none">
              <span
                className="text-[#25364A]"
                style={{
                  fontFamily: "'Gotham', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 325,
                  color: '#25364A',
                }}
              >
                It&apos;s Time to{' '}
              </span>
              <span
                className="relative inline-block text-[#073D7D]"
                style={{
                  fontFamily: "'Gotham', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 700,
                  color: '#073D7D',
                }}
              >
                <span className="relative z-10">Upgrade</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 lg:w-[257px] w-[105%] bottom-[-6px] sm:bottom-[-7px] lg:bottom-[-8px] h-[6px] sm:h-[7px] lg:h-[8px] pointer-events-none select-none z-0"
                  style={{
                    backgroundColor: '#FDBA14',
                    WebkitMaskImage: "url('/images/brush-stroke.png')",
                    maskImage: "url('/images/brush-stroke.png')",
                    WebkitMaskSize: '100% 100%',
                    maskSize: '100% 100%',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    transform: 'matrix(1, 0, 0, -1, 0, 0)',
                  }}
                />
              </span>
              <br />
              <span
                className="text-[#25364A]"
                style={{
                  fontFamily: "'Gotham', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 500,
                  color: '#25364A',
                }}
              >
                Your Sleep.
              </span>
            </h1>
          </div>

          <div className="w-full max-w-[595px] mt-3 sm:mt-[12px] flex flex-row flex-wrap justify-center items-center gap-x-[9px] gap-y-2 flex-none">
            <span
              className="font-optima text-[15px] sm:text-[16px] leading-[27px] text-[#25364A]"
              style={{
                fontFamily: "'Optima', sans-serif",
                fontStyle: 'normal',
                fontWeight: 500,
                color: '#25364A',
              }}
            >
              Enjoy
            </span>

            <span className="inline-flex items-center justify-center w-[116px] h-[27px] bg-[#FDBA14] rounded-[4px] flex-none">
              <span
                className="font-optima text-[20px] leading-[27px] font-bold text-[#25364A] whitespace-nowrap select-none"
                style={{
                  fontFamily: "'Optima', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 700,
                  fontSize: '20px',
                  lineHeight: '27px',
                  color: '#25364A',
                }}
              >
                30% OFF
              </span>
            </span>

            <span
              className="font-optima text-[15px] sm:text-[16px] leading-[27px] text-[#25364A]"
              style={{
                fontFamily: "'Optima', sans-serif",
                fontStyle: 'normal',
                fontWeight: 500,
                color: '#25364A',
              }}
            >
              on your new Sealy mattress.
            </span>
          </div>
        </div>

        <div className="relative z-20 flex flex-col items-center w-full max-w-[360px] flex-none mb-5 sm:mb-0">
          <div className="flex flex-row items-start justify-center gap-2 sm:gap-[7px] mb-3 sm:mb-4">
            <div className="w-[104px] sm:w-[110px] h-[104px] sm:h-[108px] flex flex-col items-center flex-none">
              <div className="w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] rounded-full bg-[#FFFFFF] flex items-center justify-center shadow-sm flex-none">
                <img
                  src="/images/Vector.png"
                  alt="Better Spine Support"
                  className="w-[42px] h-[42px] sm:w-[45px] sm:h-[45px] object-contain select-none pointer-events-none"
                />
              </div>
              <p
                className="w-full sm:w-[110px] h-[36px] mt-[10px] sm:mt-[12px] text-center select-none"
                style={{
                  fontFamily: "'Optima', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 700,
                  fontSize: '14px',
                  lineHeight: '120.46%',
                  color: '#25364A',
                }}
              >
                Better Spine Support
              </p>
            </div>

            <div className="w-[104px] sm:w-[110px] h-[104px] sm:h-[107px] flex flex-col items-center flex-none">
              <div className="w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] rounded-full bg-[#FFFFFF] flex items-center justify-center shadow-sm flex-none">
                <img
                  src="/images/wake-up_15180487 1.png"
                  alt="All Night Comfort"
                  className="w-[38px] h-[38px] sm:w-[40px] sm:h-[40px] object-contain select-none pointer-events-none"
                />
              </div>
              <p
                className="w-full sm:w-[110px] h-[36px] mt-[10px] sm:mt-[11px] text-center select-none"
                style={{
                  fontFamily: "'Optima', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 700,
                  fontSize: '14px',
                  lineHeight: '120.46%',
                  color: '#25364A',
                }}
              >
                All Night
                <br />
                Comfort
              </p>
            </div>

            <div className="w-[104px] sm:w-[110px] h-[104px] sm:h-[107px] flex flex-col items-center flex-none">
              <div className="w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] rounded-full bg-[#FFFFFF] flex items-center justify-center shadow-sm flex-none">
                <img
                  src="/images/trust_4474325 1.png"
                  alt="Trusted Global Brand"
                  className="w-[33px] h-[33px] sm:w-[35px] sm:h-[35px] object-contain select-none pointer-events-none"
                />
              </div>
              <p
                className="w-full sm:w-[110px] h-[36px] mt-[10px] sm:mt-[11px] text-center select-none"
                style={{
                  fontFamily: "'Optima', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 700,
                  fontSize: '14px',
                  lineHeight: '120.46%',
                  color: '#25364A',
                }}
              >
                Trusted
                <br />
                Global Brand
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClaimOffer}
            className="w-auto min-w-[260px] sm:min-w-[285px] max-w-full h-[54px] sm:h-[60px] py-[15px] px-[18px] bg-[#FDBA14] hover:bg-[#f0ad0a] active:scale-[0.99] rounded-[8px] flex flex-row items-center justify-center gap-[15px] transition-all duration-200 cursor-pointer shadow-lg group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25364A]/40"
          >
            <span
              className="w-auto sm:min-w-[221px] h-[22px] font-optima text-[20px] sm:text-[24px] leading-[28px] text-[#25364A] font-bold whitespace-nowrap select-none flex items-center justify-center flex-none order-0 grow-0 antialiased"
              style={{
                fontFamily: "'Optima', sans-serif",
                fontStyle: 'normal',
                fontWeight: 700,
                lineHeight: '28px',
                color: '#25364A',
              }}
            >
              Claim Your 30% Off
            </span>

            <span className="w-[18px] h-[18px] flex items-center justify-center flex-none order-1">
              <svg
                className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 9H15M10.5 4.5L15 9L10.5 13.5"
                  stroke="#25364A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 md:left-10 lg:left-12 md:translate-x-0 bottom-3 sm:bottom-[36px] z-20 flex flex-row items-center justify-center gap-[12px] w-[148px] h-[12px] select-none pointer-events-none">
          <div className="w-[35px] h-[1px] bg-white flex-none order-0" />

          <span className="w-[101px] h-[12px] font-dmsans font-normal text-[8px] leading-[12px] tracking-[1.44px] uppercase text-white flex-none order-1 whitespace-nowrap">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
