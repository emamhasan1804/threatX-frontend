export default function Footer() {
  return (
    <footer className="flex w-full flex-col justify-end overflow-hidden bg-black px-4 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">
          {/* Brand */}
          <div className="flex w-full flex-col items-start text-left md:w-[45%] lg:w-[35%]">
            <div className="flex h-10 items-center gap-[10px]">
              <img
                src="/logo.jpg"
                alt="ThreatX Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="font-['Geist',sans-serif] text-2xl font-bold text-white">
                ThreatX
              </span>
            </div>

            <div className="mt-8 h-0.5 w-full max-w-52 bg-gradient-to-r from-[#24212D] to-transparent" />

            <p className="mt-6 w-full max-w-[350px] text-sm leading-relaxed text-white/60">
              ThreatX is a social media agency that helps you fix your social
              media account issues and provides consultancy.
            </p>
          </div>

          {/* Important links */}
          <div className="flex w-[45%] flex-col items-start text-left md:w-[45%] lg:w-[15%]">
            <h3 className="text-sm font-medium text-white">Important Links</h3>
            <div className="mt-6 flex flex-col gap-2">
              <a href="#mainContent" className="text-sm text-white/60 transition-colors hover:text-white">Home</a>
              <a href="#about" className="text-sm text-white/60 transition-colors hover:text-white">About</a>
              <a href="#portfolio" className="text-sm text-white/60 transition-colors hover:text-white">Portfolio</a>
              <a href="https://wa.me/8801620779012" target="_blank" className="text-sm text-white/60 transition-colors hover:text-white">Whatsapp</a>
              <a href="#faq" className="text-sm text-white/60 transition-colors hover:text-white">FAQ</a>
            </div>
          </div>

          {/* Social links */}
          <div className="flex w-[45%] flex-col items-start text-left md:w-[45%] lg:w-[15%]">
            <h3 className="text-sm font-medium text-white">Social Links</h3>
            <div className="mt-6 flex flex-col gap-2">
              <a href="https://web.facebook.com/threatxbd" target="_blank" className="text-sm text-white/60 transition-colors hover:text-white">Facebook</a>
              <a href="https://t.me/threatxbd" target="_blank" className="text-sm text-white/60 transition-colors hover:text-white">Telegram</a>
              <a href="#" className="text-sm text-white/60 transition-colors hover:text-white">Imo</a>
              <a href="#" className="text-sm text-white/60 transition-colors hover:text-white">Instagram</a>
              <a href="https://www.tiktok.com/@threatxbd0" target="_blank" className="text-sm text-white/60 transition-colors hover:text-white">Tiktok</a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mt-4 flex w-full flex-col items-start text-left md:mt-0 md:w-[45%] lg:w-[25%]">
            <h3 className="text-sm font-medium text-white">Subscribe for tech news</h3>

            <div className="mt-4 flex h-[52px] w-full max-w-80 items-center gap-2 overflow-hidden rounded-full border border-white/20">
              <input
                type="email"
                placeholder="Enter your email.."
                aria-label="Email address"
                required
                className="h-full w-full bg-transparent pl-6 text-sm text-white outline-none placeholder:text-xs placeholder:text-white/60"
              />
              <button
                type="button"
                className="mr-1.5 h-10 w-56 shrink-0 rounded-full bg-gradient-to-b from-[#5623D8] to-[#7B53E2] text-sm text-white transition hover:opacity-90 active:scale-95 focus:outline-none"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mb-4 mt-16 h-0.5 w-full bg-gradient-to-r from-transparent via-[#24212D] to-transparent" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-2 gap-y-4 sm:flex-row">
          <p className="text-xs text-white/60">© 2026 ThreatX</p>

          <div className="flex items-center gap-6 text-right">
            <a
              href="https://www.facebook.com/mdemamhasan.himu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/60 transition-colors hover:text-white"
            >
              Developed by Emam Hasan
            </a>
            <div className="h-4 w-px bg-white/20" />
            <a href="#" className="text-xs text-white/60 transition-colors hover:text-white">
              Privacy Policy
            </a>
          </div>
        </div>

        <div className="mt-6 flex w-full justify-center md:mb-[-0.5%] md:mt-12">
          <h1 className="pointer-events-none select-none text-center text-[clamp(4.5rem,19.5vw,25rem)] font-extrabold leading-[0.70] tracking-tighter text-zinc-900">
            <big>T</big>HREAT<big>X</big>
          </h1>
        </div>
      </div>
    </footer>
  );
}