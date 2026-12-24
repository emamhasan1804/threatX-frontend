import Script from "next/script";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ThreatX",
};

const pageStyles = String.raw`
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background: url("background.jpg") center / cover no-repeat fixed;
      color: white;
      font-family: Arial, sans-serif;
      min-width: 320px;
      overflow-x: hidden;
      scroll-behavior: smooth;
    }

    /* ============================================================
       SCROLL GATE SECTION
       ============================================================ */

    .gate-section {
      height: 200vh;
    }

    .gate-container {
      position: sticky;
      top: 0;
      height: 100vh;
      overflow: hidden;
      isolation: isolate;
    }

    .grid-overlay {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.15) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.15) 1px, transparent 1px);
      background-size: 250px 300px;
      -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 200%);
      mask-image: radial-gradient(circle at center, black 40%, transparent 200%);
      pointer-events: none;
      z-index: 0;
    }

    .content {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1;
    }

    /* ---- Hero text ---- */

    .hero-text {
      text-align: center;
      padding: 0 24px;
    }

    .line {
      display: flex;
      justify-content: center;
      align-items: baseline;
      font-family: 'Outfit', Arial, sans-serif;
      font-weight: 300;
      font-size: 3rem;
      color: #f5f1e8;
      line-height: 1.15;
      letter-spacing: -1px;
      white-space: nowrap;
    }

    .word {
      display: inline-block;
    }

    .accent {
      background: linear-gradient(90deg,
          #ee5a3c 0%,
          #4a7fe0 50%,
          #f5a623 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    /* "Your" on the gate page */
    .gate-container #yourWord {
      transform: translate(-250px, -75px);
    }

    @media (max-width: 900px) {
      .line {
        font-size: 2.6rem;
        white-space: normal;
        flex-wrap: wrap;
        gap: 0.3em;
      }

      .gate-container #yourWord {
        transform: none;
        margin-right: 20px;
      }
    }

    /* ---- Gate doors ---- */

    .gate {
      position: absolute;
      inset: 0;
      display: flex;
      z-index: 10;
      pointer-events: none;
    }

    .door {
      width: 50%;
      height: 100%;
      background: black;
      position: relative;
      overflow: hidden;
      will-change: transform;
    }

    .door img {
      position: absolute;
      top: 50%;
      width: 400px;
      max-width: 80vw;
      transform: translateY(-50%);
    }

    .left img {
      left: 100%;
      transform: translate(-50%, -50%);
    }

    .right img {
      right: 100%;
      transform: translate(50%, -50%);
    }

    /* ---- Scroll indicator ---- */

    .scroll-indicator {
      position: absolute;
      left: 50%;
      bottom: 40px;
      transform: translateX(-50%);
      z-index: 20;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.2rem;
      color: white;
      font-size: clamp(1rem, 1.6vw, 1.35rem);
      font-weight: 400;
      letter-spacing: 0.12em;
      cursor: pointer;
      user-select: none;
      appearance: none;
      border: 0;
      background: transparent;
      font-family: inherit;
      transition: opacity 0.3s ease;
      animation: fadeIn 1s ease forwards;
    }

    .scroll-indicator:hover {
      opacity: 0.7;
    }

   .scroll-arrow {
  position: relative;
  width: 32px;
  height: 32px;
  animation: scrollBounce 1.8s ease-in-out infinite;
}

.scroll-arrow::before {
  content: "";
  position: absolute;
  top: 4px;
  left: 50%;
  width: 18px;
  height: 18px;
  border-right: 2px solid white;
  border-bottom: 2px solid white;
  transform: translateX(-50%) rotate(45deg);
}

.scroll-indicator:hover .scroll-arrow {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(255, 255, 255, 0.8);
  box-shadow:
    0 6px 25px rgba(0, 0, 0, 0.2),
    0 0 20px rgba(255, 255, 255, 0.12);
}

    @keyframes scrollBounce {

      0%,
      100% {
        transform: translateY(0);
        opacity: 0.5;
      }

      50% {
        transform: translateY(7px);
        opacity: 1;
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }

      to {
        opacity: 1;
      }
    }

    /* ============================================================
       GLASS NAV BAR
       ============================================================ */

    .glass-nav {
      position: fixed;
      top: 24px;
      left: 0;
      right: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 32px;
      opacity: 0;
      transform: translateY(-16px);
      pointer-events: none;
      transition: opacity 0.5s ease, transform 0.5s ease;
    }

    .glass-nav.visible {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }

    .glass-nav__logo {
      display: flex;
      align-items: center;
      height: 44px;
      padding: 6px 18px;
      background: rgba(255, 255, 255, 0.35);
      backdrop-filter: blur(18px) saturate(180%);
      -webkit-backdrop-filter: blur(18px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.5);
      border-radius: 999px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    }

    .glass-nav__logo img {
      display: block;
      height: 22px;
      width: auto;
    }

    .glass-nav__pill {
      display: flex;
      align-items: center;
      gap: 4px;
      height: 48px;
      padding: 6px;
      background: rgba(255, 255, 255, 0.35);
      backdrop-filter: blur(18px) saturate(180%);
      -webkit-backdrop-filter: blur(18px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.5);
      border-radius: 999px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    }

    .glass-nav__pill a {
      font-family: 'Outfit', Arial, sans-serif;
      font-size: 14px;
      font-weight: 500;
      color: #171717;
      text-decoration: none;
      padding: 9px 18px;
      border-radius: 999px;
      white-space: nowrap;
      transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
    }

    .glass-nav__pill a:hover {
      background: rgba(255, 255, 255, 0.6);
      transform: translateY(-1px);
    }

    .glass-nav__pill a.active {
      background: #171717;
      color: #f5efe7;
    }

    @media (max-width: 900px) {
      .glass-nav {
        top: 14px;
        padding: 0 16px;
      }

      .glass-nav__pill {
        gap: 0;
      }

      .glass-nav__pill a {
        padding: 8px 10px;
        font-size: 12px;
      }

      .glass-nav__logo {
        height: 38px;
        padding: 4px 12px;
      }
    }

    /* ============================================================
       MAIN WEBSITE CONTENT
       ============================================================ */

    .main-content {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 100px;
      flex-direction: column;
      background-color: #f2e7e2;
      padding: 120px 80px 48px;
      font-family: "Helvetica Neue", Arial, sans-serif;
      overflow: hidden;
    }

    .main-content #yourWordMain {
      margin-right: 60px;
    }

    .wwd {
      width: min(70%, 960px);
    }

    .wwd__label {
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 1.5px;
      color: #444444;
      text-transform: uppercase;
      margin: 0 0 18px;
    }

    .wwd__heading {
      margin: 0;
      font-weight: 400;
      font-size: 76px;
      line-height: 1.18;
      letter-spacing: -0.5px;
      color: #171717;
    }

    .wwd__heading .c-red {
      color: #c0504d;
    }

    .wwd__heading .c-blue {
      color: #4a86e8;
    }

    .wwd__heading .c-orange {
      color: #d99a3f;
    }

    .people-strip {
      display: flex;
      justify-content: flex-end;
      align-items: flex-end;
      margin-top: 60px;
      line-height: 0;
    }

    .people-strip__img {
      display: block;
      width: 100%;
      max-width: 950px;
      height: auto;
    }

    .social-links {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: min(80%, 860px);
      gap: clamp(14px, 4vw, 54px);
    }

    .social-links img {
      width: 3rem;
      height: 3rem;
      object-fit: contain;
      transition: transform 0.25s ease;
    }

    .social-links img:hover {
      transform: translateY(-5px) scale(1.06);
    }

    @media (max-width: 900px) {
      .main-content {
        padding: 60px 24px 0;
      }

      .wwd {
        width: 100%;
      }

      .wwd__heading {
        font-size: 40px;
      }

      .social-links {
        width: min(100%, 620px);
      }
    }

    /* ============================================================
       RESPONSIVE CSS ONLY
       Original scrolling/animation behavior is unchanged.
       ============================================================ */

    @media (max-width: 900px) {

      .content {
        padding: 20px;
      }

      .line {
        font-size: clamp(2rem, 5vw, 2.6rem);
        white-space: normal;
        flex-wrap: wrap;
        gap: 0.25em;
      }

      .glass-nav {
        width: calc(100% - 24px);
        padding: 0 12px;
        gap: 10px;
      }

      .glass-nav__logo {
        flex-shrink: 0;
        max-width: 180px;
        height: 38px;
        padding: 4px 12px;
      }

      .glass-nav__logo img {
        max-width: 100%;
        height: 20px;
      }

      .glass-nav__pill {
        min-width: 0;
        max-width: 100%;
        overflow-x: auto;
        scrollbar-width: none;
      }

      .glass-nav__pill::-webkit-scrollbar {
        display: none;
      }

      .glass-nav__pill a {
        flex-shrink: 0;
        padding: 8px 10px;
        font-size: 12px;
      }

      .main-content {
        padding: 60px 24px 30px;
        gap: 50px;
      }

      .wwd {
        width: 100%;
      }

      .wwd__heading {
        font-size: clamp(40px, 7vw, 60px);
      }

      .main-content>div:last-child {
        width: 90% !important;
        max-width: 700px;
        height: auto !important;
        min-height: 3rem;
        align-items: center;
        gap: 20px;
      }

      .main-content>div:last-child img {
        width: clamp(2.25rem, 6vw, 3rem) !important;
        height: clamp(2.25rem, 6vw, 3rem) !important;
        object-fit: contain;
        flex-shrink: 0;
      }
    }

    @media (max-width: 600px) {

      .gate-section {
        height: 165vh;
      }

      .gate-container #yourWord,
      .hero-text .word {
        transform: none !important;
        margin: 0 !important;
      }

      .content {
        padding: 16px;
      }

      .line {
        font-size: clamp(1.5rem, 7vw, 2.1rem);
        line-height: 1.2;
        gap: 0.15em 0.2em;
      }

      .glass-nav {
        top: 10px;
        width: calc(100% - 16px);
        padding: 0 8px;
        gap: 6px;
        justify-content: center;
      }

      .glass-nav__logo {
        display: none;
      }

      .glass-nav__pill {
        height: 40px;
        padding: 4px;
        gap: 0;
        max-width: 100%;
      }

      .glass-nav__pill a {
        font-size: 10px;
        padding: 7px 8px;
      }

      .main-content {
        min-height: 100vh;
        padding: 70px 20px 30px;
        gap: 35px;
      }

      .wwd {
        width: 100%;
      }

      .wwd__label {
        font-size: 12px;
        margin-bottom: 12px;
      }

      .wwd__heading {
        font-size: clamp(2rem, 9.5vw, 3rem);
        line-height: 1.1;
        letter-spacing: -1px;
      }

      .main-content>div:last-child {
        width: 100%;
        justify-content: space-around !important;
        gap: 10px;
      }

      .main-content>div:last-child img {
        width: clamp(2rem, 10vw, 2.75rem) !important;
        height: clamp(2rem, 10vw, 2.75rem) !important;
        object-fit: contain;
      }

      .scroll-indicator {
        bottom: 20px;
      }

      .scroll-arrow {
        font-size: 26px;
      }
    }

    @media (prefers-reduced-motion: reduce) {

      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
      }
    }

    @media (max-width: 380px) {

      .line {
        font-size: 1.35rem;
      }

      .glass-nav {
        width: calc(100% - 10px);
        padding: 0 5px;
      }

      .glass-nav__pill a {
        font-size: 9px;
        padding: 7px 6px;
      }

      .wwd__heading {
        font-size: 1.8rem;
      }

      .main-content>div:last-child img {
        width: 2rem !important;
        height: 2rem !important;
      }
    }
  


    /* Use the standard arrow cursor throughout the page. */
    *,
    *::before,
    *::after {
      cursor: default !important;
    }
  `;

const pageMarkup = String.raw`

  <!-- ================================================================
       GLASS NAV BAR
       ================================================================ -->

  <nav class="glass-nav" id="glassNav">

    <div class="glass-nav__logo">
      <img src="logo.jpg" alt="Logo">
    </div>

    <div class="glass-nav__pill">
      <a href="#" class="active">Home</a>
      <a href="#services">Services</a>
      <a href="#reviews">Reviews</a>
      <a href="#reviews">Feed</a>
      <a href="#team">Our Team</a>
      <a href="https://wa.me/8801620779012" target="_blank" >Contact</a>
    </div>

  </nav>


  <!-- ================================================================
       SCROLL GATE
       ================================================================ -->

  <section class="gate-section">

    <div class="gate-container">

      <div class="grid-overlay"></div>


      <div class="content">

        <div class="hero-text">

          <h1 class="line">

            <span class="word" id="yourWord">
              Your
            </span>

            <span class="word" style="transform: translate(-150px, -75px);">
              Trusted
            </span>

          </h1>


          <h1 class="line">

            <span class="word" style="transform: translateY(-75px);">

              <span style="color: #1877F2;">S</span>

              <span style="
                  background: linear-gradient(
                    45deg,
                    #FEDA75 0%,
                    #FA7E1E 25%,
                    #D62976 50%,
                    #962FBF 75%,
                    #4F5BD5 100%
                  );
                  -webkit-background-clip: text;
                  background-clip: text;
                  -webkit-text-fill-color: transparent;
                  color: transparent;
                ">
                o
              </span>

              <span style="
                  background: linear-gradient(
                    45deg,
                    #00B2FF 0%,
                    #A033FF 50%,
                    #FF5280 75%,
                    #FF7061 100%
                  );
                  -webkit-background-clip: text;
                  background-clip: text;
                  -webkit-text-fill-color: transparent;
                  color: transparent;
                ">
                c
              </span>

              <span style="color: #25D366;">i</span>

              <span style="color: #FE2C55;">a</span>

              <span style="color: #FFFFFF;">l</span>

            </span>


            <span class="word" style="transform: translate(50px, -75px);">
              Media
            </span>


            <span class="word" style="transform: translate(100px, -75px);">
              Agency
            </span>

          </h1>

        </div>

      </div>


      <div class="gate">

        <div class="door left">
          <img src="logo.jpg" alt="Logo">
        </div>

        <div class="door right">
          <img src="logo.jpg" alt="Logo">
        </div>

      </div>


      <button class="scroll-indicator" id="scrollIndicator" type="button" aria-label="Scroll to our services">

        <span>
          SCROLL
        </span>

        <span class="scroll-arrow" aria-hidden="true"></span>

      </button>

    </div>

  </section>


  <!-- ================================================================
       MAIN WEBSITE CONTENT
       ================================================================ -->

  <section class="main-content" id="mainContent">

    <div class="wwd">

      <p class="wwd__label">
        What we do
      </p>

      <h1 class="wwd__heading">

        We help you fixing your

        <span class="c-red">s</span><span class="c-blue">ocial media</span>

        <span class="c-orange">
          account
        </span>

        <span class="c-blue">
          Issues
        </span>

        with low cost &

        <span class="c-red">
          100%
        </span>

        precesion

      </h1>

    </div>


    <div class="social-links" aria-label="Platforms we support">

      <img src="facebook.png" alt="facebook logo">

      <img src="instagram.png" alt="instagram logo">

      <img src="whatsapp.png" alt="whatsapp logo">

      <img src="toktok.png" alt="tiktok logo">

      <img src="gmail.png" alt="gmail logo">

    </div>

  </section>`;

export default function Page() {
  return (
    <>
      <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/logo.jpg" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <style dangerouslySetInnerHTML={{ __html: pageStyles }} />
      <div dangerouslySetInnerHTML={{ __html: pageMarkup }} />
      <Services />
      <Footer />
      <Script id="gate-motion" strategy="afterInteractive">
        {`
          (() => {
            const gateSection = document.querySelector(".gate-section");
            const leftDoor = document.querySelector(".door.left");
            const rightDoor = document.querySelector(".door.right");
            const glassNav = document.querySelector("#glassNav");
            const yourWord = document.querySelector("#yourWord");
            const scrollIndicator = document.querySelector("#scrollIndicator");
            const mainContent = document.querySelector("#mainContent");

            if (!gateSection || !leftDoor || !rightDoor) return;

            const clamp = (value, min, max) =>
              Math.min(Math.max(value, min), max);

            const updateMotion = () => {
              const rect = gateSection.getBoundingClientRect();
              const scrollDistance = gateSection.offsetHeight - window.innerHeight;
              const progress = scrollDistance > 0
                ? clamp(-rect.top / scrollDistance, 0, 1)
                : 0;

              leftDoor.style.transform = \`translateX(-\${progress * 100}%)\`;
              rightDoor.style.transform = \`translateX(\${progress * 100}%)\`;

              if (yourWord) {
                const isPhone = window.matchMedia("(max-width: 600px)").matches;
                const currentX = -250 + 50 * progress;
                yourWord.style.transform = isPhone
                  ? "none"
                  : \`translate(\${currentX}px, -75px)\`;
              }

              glassNav?.classList.toggle("visible", progress >= 1);
            };

            const handleScrollClick = () => {
              mainContent?.scrollIntoView({ behavior: "smooth", block: "start" });
            };

            window.addEventListener("scroll", updateMotion, { passive: true });
            window.addEventListener("resize", updateMotion);
            scrollIndicator?.addEventListener("click", handleScrollClick);
            updateMotion();
          })();
        `}
      </Script>
    </>
  );
}
