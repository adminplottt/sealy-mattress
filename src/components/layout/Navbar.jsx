export default function Navbar({ onClaimOffer }) {
  return (
    <header
      className="absolute top-0 left-0 right-0 z-30 w-full h-[101px] flex justify-center items-center"
      style={{
        boxSizing: 'border-box',
        background: 'rgba(255, 255, 255, 0.09)',
        borderBottom: '0.666667px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      <div
        className="w-full max-w-[1278px] h-[101px] flex flex-row items-center justify-between px-4 sm:px-8 lg:px-[57.51px]"
        style={{
          boxSizing: 'border-box',
        }}
      >
        <div className="flex-none order-0">
          <a href="/" className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded">
            <img
              src="/images/logo.png"
              alt="Sealy Posturepedic"
              className="w-[90px] sm:w-[101px] h-[58px] sm:h-[66px] object-contain select-none"
            />
          </a>
        </div>

        <div className="flex-none order-1">
          <button
            type="button"
            onClick={onClaimOffer}
            className="w-auto min-w-[138px] sm:min-w-[152px] h-[38px] sm:h-[42px] px-4 sm:px-5 py-2 bg-[#FFFFFF] hover:bg-white/90 active:bg-white/80 active:scale-[0.98] rounded-[4px] flex flex-row items-center justify-center transition-all duration-200 cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 border-0"
          >
            <span
              className="font-optima text-[14px] sm:text-[16px] leading-[18px] text-center uppercase text-[#25364A] select-none whitespace-nowrap flex items-center justify-center antialiased"
              style={{
                fontFamily: "'Optima', sans-serif",
                fontStyle: 'normal',
                fontWeight: 700,
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                color: '#25364A',
              }}
            >
              Claim offer
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
