
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ArrowLeft } from "lucide-react";

export default function BackToHome() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <Link
      href="/"
      aria-label="Back to Home"
      style={{
        position: "fixed",
        bottom: "22px",
        left: "20px",
        zIndex: 9999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "9px",
        padding: "12px 19px",
        borderRadius: "50px",
        background: "linear-gradient(135deg,#9333ea,#c026d3)",
        color: "#ffffff",
        textDecoration: "none",
        fontSize: "14px",
        fontWeight: "bold",
        border: "1px solid #d8b4fe",
        boxShadow: "0 5px 25px #9333ea66",
      }}
    >
      <ArrowLeft size={17} />
      <Home size={17} />
      Back to Home
    </Link>
  );
}
