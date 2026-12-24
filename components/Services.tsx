"use client";

import { useEffect, useState } from "react";

interface Service {
  id: number;
  title: string;
  platform: string;
  description: string;
  price: number;
  fixed: number;
  success: number;
  time: number;
  timeFormat: "minutes" | "hours" | "days";
  imageUrl?: string;
  image_url?: string;
}

function getImageUrl(url?: string): string {
  if (!url) return "";

  const driveMatch = url.match(
    /(?:\/file\/d\/|[?&]id=)([a-zA-Z0-9_-]+)/
  );

  if (url.includes("drive.google.com") && driveMatch) {
    return `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1200`;
  }

  return url;
}

function getTheme(platform = ""): string {
  const name = platform.toLowerCase();
  const themes = ["facebook", "instagram", "whatsapp", "tiktok"];
  return themes.find((theme) => name.includes(theme)) ?? "";
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/services`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }

        const data: Service[] = await response.json();
        setServices(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Services error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <div className="services-heading">
          <span>WHAT WE OFFER</span>
          <h2>
            Our <span>Services</span>
          </h2>
          <p>
            Reliable solutions for your social media account issues.
            Professional support, affordable prices.
          </p>
        </div>

        {loading ? (
  <div className="services-grid" role="status" aria-label="Loading services">
    {Array.from({ length: 3 }, (_, i) => (
      <article className="service-card skeleton" key={i} aria-hidden="true">
        <div className="service-image shimmer" />

        <div className="card-content">
          {/* title and platform */}
          <span className="shimmer line title" />
          <span className="shimmer line platform" />

          {/* description */}
          <span className="shimmer line" />
          <span className="shimmer line" />
          <span className="shimmer line short" />

          {/* stats */}
          <div className="service-stats">
            {[0, 1, 2].map((stat) => (
              <div key={stat}>
                <span className="shimmer line stat-value" />
                <span className="shimmer line stat-label" />
              </div>
            ))}
          </div>

          {/* button */}
          <div className="card-bottom">
            <span className="shimmer button" />
          </div>
        </div>
      </article>
    ))}
  </div>
) : services.length === 0 ? (
          <div className="services-message">
            No services available.
          </div>
        ) : (
          <div className="services-grid">
            {services.map((service) => {
              const imageUrl = getImageUrl(
                service.imageUrl || service.image_url
              );

              return (
                <article
                  className={`service-card ${getTheme(service.platform)}`}
                  key={service.id}
                >

                  {imageUrl && (
                    <div className="service-image">
                      <img
                        src={imageUrl}
                        alt={service.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}

                  <div className="card-content">
                    <h3>{service.title}</h3>

                    <h4>{service.platform}</h4>

                    <p className="service-description">
                      {service.description}
                    </p>

                    <div className="service-stats">
                      <div>
                        <strong>{service.fixed}+</strong>
                        <span>Accounts fixed</span>
                      </div>

                      <div>
                        <strong>{service.success}%</strong>
                        <span>Success rate</span>
                      </div>

                      <div>
                        <strong>
  {service.time} {service.timeFormat}
</strong>
<span>Avg. duration</span>
                      </div>
                    </div>

                    <div className="card-bottom">
                      <a
                        href={`/contact?service=${encodeURIComponent(
                          service.title
                        )}`}
                      >
                        Get {service.platform} support
                        <span> ↗</span>
                      </a>
                    </div>
                  </div>

                </article>
              );
            })}
          </div>
        )}
      </div>

      <style jsx>{`
        .services-section {
          background: #f2e7e2;
          color: #171717;
          padding: 110px 7%;
          font-family: "Helvetica Neue", Arial, sans-serif;
        }

        .services-container {
          max-width: 1250px;
          margin: auto;
        }

        .services-heading {
          max-width: 760px;
          margin-bottom: 65px;
        }

        .services-heading > span {
          display: block;
          color: #555;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 18px;
        }

        .services-heading h2 {
          font-size: clamp(42px, 6vw, 72px);
          font-weight: 400;
          letter-spacing: -2px;
          line-height: 1.1;
        }

        .services-heading h2 span {
          color: #c0504d;
        }

        .services-heading p {
          color: #666;
          font-size: 16px;
          line-height: 1.8;
          margin-top: 18px;
          max-width: 520px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .service-card {
          /* default theme for any other platform */
          --accent: #a8423f;
          --button: #b64542;
          --tint: #f7e9e4;
          --surface: #fffaf8;
          --line: #ead8d1;
          --glow: rgba(140, 62, 55, 0.16);
          display: flex;
          flex-direction: column;
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 12px 30px var(--glow);
          transition: transform 0.25s ease, box-shadow 0.25s ease,
            border-color 0.25s ease;
        }

        .service-card:hover {
          border-color: var(--accent);
          transform: translateY(-6px);
          box-shadow: 0 22px 44px var(--glow);
        }

        .service-card.facebook {
          --accent: #0759d6;
          --button: #0866ff;
          --tint: #e7f0ff;
          --surface: #f8faff;
          --line: #c9dcff;
          --glow: rgba(8, 102, 255, 0.2);
        }

        .service-card.instagram {
          --accent: #c1246b;
          --button: linear-gradient(90deg, #833ab4, #c13584, #e1306c);
          --tint: #fcebf3;
          --surface: #fffafc;
          --line: #f3cade;
          --glow: rgba(193, 53, 132, 0.22);
        }

        .service-card.whatsapp {
          --accent: #0b7a43;
          --button: #0b7a43;
          --tint: #e3f7ea;
          --surface: #f8fefa;
          --line: #bfe8cd;
          --glow: rgba(37, 211, 102, 0.24);
        }

        .service-card.tiktok {
          --accent: #111111;
          --button: #111111;
          --tint: #f1f1f2;
          --surface: #ffffff;
          --line: #dddddf;
          --glow: rgba(17, 17, 17, 0.16);
        }

        .service-card.tiktok:hover {
          box-shadow: -7px 10px 24px rgba(37, 244, 238, 0.45),
            7px 10px 24px rgba(254, 44, 85, 0.35);
        }

        .service-image {
          height: 200px;
          margin: 10px 10px 0;
          border-radius: 10px;
          overflow: hidden;
          background: #ead9d2;
        }

        .service-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .service-card:hover .service-image img {
          transform: scale(1.05);
        }

        .card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 22px 22px 24px;
        }

        .card-content h3 {
          font-size: 23px;
          font-weight: 600;
          letter-spacing: -0.4px;
          margin-bottom: 4px;
        }

        .card-content h4 {
          font-size: 14px;
          font-weight: 500;
          color: var(--accent);
          margin-bottom: 12px;
        }

        .service-description {
          color: #625754;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .service-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: auto;
          padding: 16px 10px;
          border-radius: 10px;
          background: var(--tint);
          text-align: center;
        }

        .service-stats div {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .service-stats strong {
          font-size: 20px;
          font-weight: 600;
          color: var(--accent);
        }

        .service-stats span {
          color: #75625d;
          font-size: 11px;
        }

        .card-bottom {
          margin-top: 20px;
        }

        .card-bottom a {
          display: block;
          background: var(--button);
          border-radius: 999px;
          color: #fff;
          text-decoration: none;
          text-align: center;
          padding: 13px 16px;
          font-size: 13px;
          font-weight: 600;
          transition: filter 0.25s ease;
        }

        .card-bottom a:hover,
        .card-bottom a:focus-visible {
          filter: brightness(0.85);
        }

        .services-message {
          text-align: center;
          padding: 70px 20px;
          color: #666;
          font-size: 15px;
        }
          .service-card.skeleton:hover {
  transform: none;
  border-color: var(--line);
  box-shadow: 0 12px 30px var(--glow);
}

.shimmer {
  display: block;
  background: linear-gradient(90deg, #ead9d2 25%, #f8efeb 50%, #ead9d2 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}

.line {
  width: 100%;
  height: 12px;
  border-radius: 6px;
  margin-bottom: 12px;
}

.line.title {
  width: 70%;
  height: 24px;
}

.line.platform {
  width: 35%;
  margin-bottom: 20px;
}

.line.short {
  width: 60%;
  margin-bottom: 24px;
}

.skeleton .service-stats div {
  align-items: center;
}

.line.stat-value {
  width: 60%;
  height: 20px;
  margin-bottom: 4px;
}

.line.stat-label {
  width: 85%;
  height: 10px;
  margin-bottom: 0;
}

.button {
  height: 42px;
  border-radius: 999px;
}

@keyframes shimmer {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .shimmer {
    animation: none;
  }
}

        @media (max-width: 1000px) {
          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .services-section {
            padding: 75px 20px;
          }

          .services-heading {
            margin-bottom: 40px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .services-heading h2 {
            letter-spacing: -1px;
          }
        }
      `}</style>
    </section>
  );
}