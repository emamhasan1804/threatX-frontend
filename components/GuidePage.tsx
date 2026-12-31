import Script from "next/script";
import Footer from "@/components/Footer";
import VisitTracker from "@/components/VisitTracker";

type Section = { heading: string; text?: string; points?: string[] };

export default function GuidePage({
  title,
  highlight,
  image,
  sections,
}: {
  title: string;
  highlight: string;
  image?: string;
  sections: Section[];
}) {
  return (
    <>
      <VisitTracker />
      {/* the homepage loads Tailwind this way, so the footer may need it */}
      <Script src="https://cdn.tailwindcss.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @layer base { * { box-sizing: border-box; margin: 0; padding: 0; } }
        body { background: url("/background.jpg") center / cover no-repeat fixed; color: white;
          font-family: Arial, sans-serif; overflow-x: hidden; }
        .glass-nav { position: fixed; top: 24px; left: 0; right: 0; z-index: 100; display: flex;
          align-items: center; justify-content: space-between; gap: 10px; max-width: 1200px;
          margin: 0 auto; padding: 0 32px; }
        .glass-nav__logo, .glass-nav__pill { display: flex; align-items: center;
          background: rgba(255,255,255,.55); backdrop-filter: blur(18px) saturate(180%);
          -webkit-backdrop-filter: blur(18px) saturate(180%); border: 1px solid rgba(255,255,255,.6);
          border-radius: 999px; box-shadow: 0 8px 24px rgba(0,0,0,.08); }
        .glass-nav__logo { height: 44px; padding: 6px 18px; }
        .glass-nav__logo img { display: block; height: 22px; width: auto; }
        .glass-nav__pill { height: 48px; padding: 6px; gap: 4px; min-width: 0; overflow-x: auto;
          scrollbar-width: none; }
        .glass-nav__pill a { flex-shrink: 0; font-family: "Outfit", Arial, sans-serif; font-size: 14px;
          font-weight: 500; color: #171717; text-decoration: none; padding: 9px 18px;
          border-radius: 999px; }
        .glass-nav__pill a:hover { background: rgba(255,255,255,.8); }
        @media (max-width: 900px) {
          .glass-nav { top: 12px; padding: 0 12px; }
          .glass-nav__pill a { padding: 8px 10px; font-size: 12px; }
        }
        @media (max-width: 600px) {
          .glass-nav { justify-content: center; padding: 0 8px; }
          .glass-nav__logo { display: none; }
          .glass-nav__pill a { padding: 7px 8px; font-size: 10px; }
        }
        .guide { background: #f2e7e2; color: #171717; padding: 130px 20px 90px; line-height: 1.75;
          font-family: "Helvetica Neue", Arial, sans-serif; }
        .guide-inner { max-width: 820px; margin: auto; }
        .guide h1 { font-size: clamp(36px, 6vw, 64px); font-weight: 400; letter-spacing: -1px;
          line-height: 1.15; margin: 0 0 32px; }
        .guide h1 span { color: #c0504d; }
        .guide section { background: #fffaf8; border: 1px solid #ead8d1; border-radius: 16px;
          box-shadow: 0 12px 30px rgba(140, 62, 55, 0.14); padding: 24px 28px; margin-bottom: 22px; }
        .guide h2 { font-size: 23px; color: #a8423f; margin: 0 0 10px; }
        .guide p { margin: 0; color: #4f4542; }
        .guide ol, .guide ul { margin: 0; padding-left: 22px; color: #4f4542; }
        .guide ol { list-style: decimal; }
        .guide ul { list-style: disc; }
        .guide a { display: inline-block; margin-top: 18px; padding: 13px 28px; border-radius: 999px;
          background: #b64542; color: #fff; font-weight: 600; text-decoration: none; }
        .guide a:hover { background: #8f3230; }
      `,
        }}
      />

      <nav className="glass-nav">
        <a className="glass-nav__logo" href="/">
          <img src="/logo.jpg" alt="ThreatX" />
        </a>
        <div className="glass-nav__pill">
          <a href="/">Home</a>
          <a href="/#services">Services</a>
          <a href="/#reviews">Reviews</a>
          <a href="/#reviews">Feed</a>
          <a href="/#team">Our Team</a>
          <a href="https://wa.me/8801620779012" target="_blank" rel="noopener noreferrer">
            Contact
          </a>
        </div>
      </nav>

      <main className="guide">
        <div className="guide-inner">
          <h1>
            {title} <span>{highlight}</span>
          </h1>

          {image && (
            <img
              src={image}
              alt={`${title} ${highlight}`}
              referrerPolicy="no-referrer"
              width={1200}
              height={600}
              style={{ display: "block", width: "100%", height: "auto", aspectRatio: "2 / 1",
                objectFit: "cover", borderRadius: 16, marginBottom: 22 }}
            />
          )}

          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.text && <p>{section.text}</p>}
              {section.points && (
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section>
            <h2>Need help?</h2>
            <p>
              ThreatX can help you understand your notice and explore your
              available options. We are an independent service and are not
              affiliated with Facebook or Meta.
            </p>
            <a href="https://wa.me/8801620779012">Get help from us</a>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}