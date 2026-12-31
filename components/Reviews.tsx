"use client";

import { useEffect, useState } from "react";
import ReviewForm from "./ReviewForm";
import ReviewCard from "./ReviewCard";

// Covers both tagged (lowercase) and untagged (capitalised) Go fields
interface ApiReview {
  id?: number;
  ID?: number;
  name?: string;
  Name?: string;
  review?: string;
  Review?: string;
  date?: string;
  time?: string;
  Time?: string;
  rating?: number;
  Rating?: number;
}

function formatDate(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", {
        month: "long",
        day: "numeric",
        // show the year only for older reviews
        year:
          date.getFullYear() === new Date().getFullYear()
            ? undefined
            : "numeric",
      });
}

export default function Reviews() {
  const [reviews, setReviews] = useState<ApiReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [version, setVersion] = useState(0);
  const [page, setPage] = useState(0);
  const [columns, setColumns] = useState(3);

  // matches the grid breakpoints in the CSS below
  useEffect(() => {
    const update = () =>
      setColumns(window.innerWidth <= 650 ? 1 : window.innerWidth <= 1000 ? 2 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const perPage = columns * 3; // 3 rows
  const totalPages = Math.max(1, Math.ceil(reviews.length / perPage));
  const current = Math.min(page, totalPages - 1);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/reviews`
        );
        if (!response.ok) throw new Error("Failed to fetch reviews");
        const data = await response.json();
        setReviews(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Reviews error:", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [version]);

  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-container">
        <span className="eyebrow">CLIENT REVIEWS</span>
        <h2>
          What clients <em>say</em>
        </h2>

        <ReviewForm onAdded={() => {
          setPage(0); // show the newest review
          setVersion((v) => v + 1);
        }} />

        {loading ? (
          <div className="reviews-grid" role="status" aria-label="Loading reviews">
            {[1, 2, 3].map((n) => (
              <div className="review-card" key={n} aria-hidden="true">
                <div className="bone line medium" />
                <div className="bone line short" />
                <div className="bone line" />
              </div>
            ))}
          </div>
        ) : failed ? (
          <p className="message">Could not load reviews.</p>
        ) : reviews.length === 0 ? (
          <p className="message">No reviews yet.</p>
        ) : (
          <div className="reviews-grid">
            {reviews.slice(current * perPage, (current + 1) * perPage).map((item, index) => {
              const name = item.name ?? item.Name ?? "Anonymous";
              const rating = item.rating ?? item.Rating ?? 0;

              return (
                <ReviewCard
                  key={item.id ?? item.ID ?? `${current}-${index}`}
                  name={name}
                  rating={rating}
                  date={formatDate(item.date ?? item.time ?? item.Time)}
                  text={item.review ?? item.Review ?? ""}
                />
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="pager" aria-label="Review pages">
            <button
              type="button"
              aria-label="Previous page"
              disabled={current === 0}
              onClick={() => setPage(current - 1)}
            >
              ←
            </button>
            <span>
              {current + 1} / {totalPages}
            </span>
            <button
              type="button"
              aria-label="Next page"
              disabled={current === totalPages - 1}
              onClick={() => setPage(current + 1)}
            >
              →
            </button>
          </nav>
        )}
      </div>

      <style jsx>{`
        .reviews-section {
          background: #f2e7e2;
          color: #171717;
          padding: 100px 7%;
          font-family: "Helvetica Neue", Arial, sans-serif;
        }
        .reviews-container {
          max-width: 1250px;
          margin: auto;
        }
        .eyebrow {
          color: #555;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 2px;
        }
        h2 {
          font-size: clamp(38px, 5vw, 64px);
          font-weight: 400;
          margin: 16px 0 48px;
        }
        h2 em {
          color: #c0504d;
          font-style: normal;
        }
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }
        .review-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          height: 240px;
          padding: 18px;
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 8px 24px rgba(140, 62, 55, 0.12);
        }
        .message {
          color: #75625d;
        }
        .line {
          height: 13px;
          margin: 4px 0;
          border-radius: 6px;
        }
        .medium {
          width: 70%;
        }
        .short {
          width: 35%;
        }
        .bone {
          background: linear-gradient(90deg, #eee3df 25%, #f9f3f1 50%, #eee3df 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s linear infinite;
        }
        @keyframes shimmer {
          to {
            background-position: -200% 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .bone {
            animation: none;
          }
        }
        @media (max-width: 1000px) {
          .reviews-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 650px) {
          .reviews-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        .pager {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 18px;
          margin-top: 32px;
          color: #4f4542;
        }
        .pager button {
          width: 46px;
          height: 46px;
          border: 0;
          border-radius: 50%;
          background: #b64542;
          color: #fff;
          font-size: 20px;
          cursor: pointer;
        }
        .pager button:disabled {
          opacity: 0.35;
          cursor: default;
        }
      `}</style>
    </section>
  );
}