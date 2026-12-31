"use client";

import { useEffect, useRef, useState } from "react";

export default function ReviewCard({
  name,
  rating,
  date,
  text,
}: {
  name: string;
  rating: number;
  date: string;
  text: string;
}) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [cut, setCut] = useState(false);

  // show "See more" only when the text does not fit
  useEffect(() => {
    const element = textRef.current;
    if (!element) return;
    const check = () => setCut(element.scrollHeight > element.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(element);
    return () => observer.disconnect();
  }, [text]);

  const header = (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <strong style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {name}
        </strong>
        <span style={{ color: "#a8423f", fontWeight: 700 }}>{rating}/5</span>
      </div>
      <small style={{ color: "#65676b" }}>{date}</small>
    </div>
  );

  return (
    <article className="card">
      {header}
      <p className="text" ref={textRef}>
        {text}
      </p>
      {cut && (
        <button type="button" className="more" onClick={() => dialogRef.current?.showModal()}>
          See more
        </button>
      )}

      <dialog ref={dialogRef} aria-label={`Review by ${name}`}>
        {header}
        <p className="full">{text}</p>
        <button type="button" className="close" onClick={() => dialogRef.current?.close()}>
          Close
        </button>
      </dialog>

      <style jsx>{`
        .card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          height: 160px;
          min-width: 0;
          padding: 18px;
          background: #fff;
          color: #050505;
          border-radius: 14px;
          box-shadow: 0 8px 24px rgba(140, 62, 55, 0.12);
        }
        .text {
          margin: 0;
          font-size: 17px;
          line-height: 1.5;
          overflow: hidden;
          overflow-wrap: anywhere;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 4;
        }
        .more {
          align-self: flex-start;
          margin-top: auto;
          border: 0;
          background: none;
          color: #a8423f;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
        }
        dialog {
          margin: auto;
          width: min(560px, calc(100% - 32px));
          max-height: 80vh;
          overflow-y: auto;
          padding: 24px;
          border: 0;
          border-radius: 16px;
          background: #fff;
          color: #050505;
        }
        dialog::backdrop {
          background: rgba(0, 0, 0, 0.55);
        }
        .full {
          margin: 16px 0 20px;
          line-height: 1.6;
          white-space: pre-line;
          overflow-wrap: anywhere;
        }
        .close {
          border: 0;
          border-radius: 999px;
          background: #b64542;
          color: #fff;
          padding: 10px 24px;
          font-weight: 600;
          cursor: pointer;
        }
      `}</style>
    </article>
  );
}