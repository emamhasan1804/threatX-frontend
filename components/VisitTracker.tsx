"use client";

import { useEffect } from "react";

export default function VisitTracker() {
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/track-visit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        page: window.location.pathname,
      }),
      keepalive: true,
    }).catch((error) => {
      console.error("Visit tracking failed:", error);
    });
  }, []);

  return null;
}