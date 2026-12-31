"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function WhatsAppButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      // only the homepage has the opening gate
      const gate = document.querySelector(".gate-section");
      setVisible(!gate || gate.getBoundingClientRect().bottom <= window.innerHeight + 2);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <a
      href="https://wa.me/8801620779012"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      style={{
        position: "fixed",
        right: "calc(20px + env(safe-area-inset-right, 0px))",
        bottom: "calc(20px + env(safe-area-inset-bottom, 0px))",
        zIndex: 1000,
        width: 58,
        height: 58,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        // background: "#fff",
        // boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
        cursor: "pointer",
      }}
    >
      <img src="/whatsapp.png" alt="" style={{ width: 36, cursor:"pointer", height: 36, objectFit: "contain" }} />
    </a>
  );
}