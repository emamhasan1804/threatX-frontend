"use client";

import { FormEvent, useState } from "react";

export default function ReviewForm({ onAdded }: { onAdded: () => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setMessage("");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, review, rating }),
        }
      );
      if (response.status === 429) {
        setMessage("You can post only one review every 24 hours.");
      } else if (!response.ok) {
        setMessage("Could not save your review. Please check the fields.");
      } else {
        setName("");
        setReview("");
        setRating(5);
        setOpen(false);
        setMessage("Thank you for your review!");
        onAdded();
      }
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="review-form">
      <button type="button" className="toggle" onClick={() => setOpen(!open)}>
        {open ? "✕ Close" : "✎ Write a review"}
      </button>

      {open && (
        <form onSubmit={submit}>
          <h3>Share your experience</h3>
          <p className="hint">Your feedback helps others choose with confidence.</p>

          <fieldset>
            <legend>Your rating: {rating}/5</legend>
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className={n <= rating ? "star on" : "star"}>
                <input
                  type="radio"
                  name="rating"
                  checked={rating === n}
                  onChange={() => setRating(n)}
                  aria-label={`${n} out of 5`}
                />
                ★
              </label>
            ))}
          </fieldset>

          <label className="field">
            Name
            <input
              placeholder="e.g. Anik Mahmud"
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength={2}
              maxLength={100}
              required
            />
          </label>

          <label className="field">
            Review
            <textarea
              placeholder="What problem did we solve for you?"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              minLength={5}
              maxLength={1000}
              rows={4}
              required
            />
            <small>{review.length}/1000</small>
          </label>

          <button type="submit" className="send" disabled={sending}>
            {sending ? "Posting..." : "Post review"}
          </button>
        </form>
      )}

      {message && (
        <p className="status" role="status">
          {message}
        </p>
      )}

      <style jsx>{`
        .review-form {
          max-width: 560px;
          margin-bottom: 40px;
        }
        .toggle,
        .send {
          border: 0;
          border-radius: 999px;
          background: #b64542;
          color: #fff;
          font: inherit;
          font-weight: 600;
          padding: 13px 26px;
          cursor: pointer;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 18px;
          padding: clamp(20px, 5vw, 32px);
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 18px 45px rgba(140, 62, 55, 0.16);
        }
        h3 {
          margin: 0;
          font-size: 24px;
        }
        .hint {
          margin: -12px 0 0;
          color: #75625d;
          font-size: 14px;
        }
        fieldset {
          border: 0;
          margin: 0;
          padding: 0;
        }
        legend,
        .field {
          font-size: 13px;
          font-weight: 600;
          color: #4f4542;
        }
        .star {
          display: inline-block;
          position: relative;
          padding-right: 6px;
          font-size: 34px;
          color: #e5d6cf;
          cursor: pointer;
        }
        .star.on {
          color: #f0a52b;
        }
        .star input {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }
        .star:focus-within {
          outline: 2px solid #b64542;
          border-radius: 6px;
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .field input,
        textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 14px 16px;
          border: 1px solid transparent;
          border-radius: 12px;
          background: #f8f1ee;
          color: #171717;
          font: inherit;
          font-size: 16px;
          font-weight: 400;
          resize: vertical;
        }
        .field input:focus,
        textarea:focus {
          outline: none;
          background: #fff;
          border-color: #b64542;
          box-shadow: 0 0 0 4px rgba(182, 69, 66, 0.14);
        }
        small {
          align-self: flex-end;
          color: #75625d;
          font-weight: 400;
        }
        .send:disabled {
          opacity: 0.6;
          cursor: wait;
        }
        .status {
          color: #4f4542;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}