
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { ShieldCheck, LockKeyhole, Mail, ArrowLeft, Crown } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error || !data.user) {
      setMessage("गलत Email या Password। दोबारा कोशिश करें।");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role, approved")
      .eq("id", data.user.id)
      .single();

    if (
      profileError ||
      profile?.role !== "admin" ||
      profile?.approved !== true
    ) {
      await supabase.auth.signOut();
      setMessage("Access Denied! केवल Approved Admin Login कर सकता है।");
      setLoading(false);
      return;
    }

    router.replace("/admin");
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at top, #292016 0%, #100e0c 42%, #08090d 100%)",
        color: "#f8f4e9",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "320px",
          height: "320px",
          background: "rgba(212,175,55,0.08)",
          filter: "blur(100px)",
          top: "-100px",
          left: "-100px",
          borderRadius: "50%",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          background:
            "linear-gradient(145deg, rgba(35,30,23,0.97), rgba(13,13,15,0.98))",
          border: "1px solid rgba(212,175,55,0.45)",
          borderRadius: "24px",
          padding: "32px",
          boxSizing: "border-box",
          boxShadow: "0 25px 80px rgba(0,0,0,0.65)",
          position: "relative",
        }}
      >
        <Link
          href="/"
          style={{
            color: "#e5c76b",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div style={{ textAlign: "center", marginTop: "32px" }}>
          <div
            style={{
              width: "76px",
              height: "76px",
              margin: "0 auto 18px",
              borderRadius: "22px",
              display: "grid",
              placeItems: "center",
              background:
                "linear-gradient(145deg, #f3dfa5, #b58a24)",
              boxShadow: "0 8px 30px rgba(212,175,55,0.2)",
            }}
          >
            <Crown size={38} color="#17120a" strokeWidth={1.8} />
          </div>

          <h1
            style={{
              fontSize: "29px",
              fontWeight: "900",
              letterSpacing: "1.5px",
              margin: "0",
              color: "#f8f4e9",
            }}
          >
            SHAURYA{" "}
            <span style={{ color: "#d4af37" }}>VISUALS</span>
          </h1>

          <div
            style={{
              width: "75px",
              height: "2px",
              background: "linear-gradient(90deg, transparent, #d4af37, transparent)",
              margin: "16px auto",
            }}
          />

          <h2
            style={{
              fontSize: "22px",
              color: "#f3dfa5",
              margin: "0 0 8px",
            }}
          >
            Admin Login
          </h2>

          <p
            style={{
              color: "#aaa39a",
              fontSize: "14px",
              margin: "0 0 30px",
            }}
          >
            Secure access to your Admin Dashboard
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <label
            style={{
              display: "block",
              color: "#e5d6ae",
              fontSize: "14px",
              fontWeight: "600",
              marginBottom: "9px",
            }}
          >
            Email Address
          </label>

          <div style={{ position: "relative", marginBottom: "22px" }}>
            <Mail
              size={18}
              color="#c5a64e"
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin Email"
              required
              autoComplete="username"
              style={{
                width: "100%",
                padding: "15px 14px 15px 44px",
                background: "#111113",
                color: "#fff",
                border: "1px solid #51452c",
                borderRadius: "12px",
                boxSizing: "border-box",
                outline: "none",
                fontSize: "15px",
              }}
            />
          </div>

          <label
            style={{
              display: "block",
              color: "#e5d6ae",
              fontSize: "14px",
              fontWeight: "600",
              marginBottom: "9px",
            }}
          >
            Password
          </label>

          <div style={{ position: "relative", marginBottom: "25px" }}>
            <LockKeyhole
              size={18}
              color="#c5a64e"
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password"
              required
              autoComplete="current-password"
              style={{
                width: "100%",
                padding: "15px 14px 15px 44px",
                background: "#111113",
                color: "#fff",
                border: "1px solid #51452c",
                borderRadius: "12px",
                boxSizing: "border-box",
                outline: "none",
                fontSize: "15px",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              background: loading
                ? "#8c763c"
                : "linear-gradient(100deg, #b58a24, #f3dfa5, #c49b35)",
              border: "1px solid #f3dfa5",
              borderRadius: "12px",
              color: "#17120a",
              fontWeight: "900",
              fontSize: "15px",
              letterSpacing: "1px",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 8px 25px rgba(212,175,55,0.16)",
            }}
          >
            {loading ? "LOGGING IN..." : "LOGIN TO DASHBOARD"}
          </button>
        </form>

        {message && (
          <div
            style={{
              color: "#ff9b9b",
              background: "rgba(127,29,29,0.16)",
              border: "1px solid rgba(248,113,113,0.35)",
              borderRadius: "10px",
              padding: "13px",
              textAlign: "center",
              marginTop: "20px",
              fontSize: "13px",
              lineHeight: "1.6",
            }}
          >
            {message}
          </div>
        )}

        <div
          style={{
            borderTop: "1px solid rgba(212,175,55,0.2)",
            marginTop: "28px",
            paddingTop: "20px",
            textAlign: "center",
          }}
        >
          <ShieldCheck
            size={21}
            color="#d4af37"
            style={{ margin: "0 auto 8px" }}
          />
          <p
            style={{
              color: "#b9aa83",
              fontSize: "12px",
              margin: "0",
              letterSpacing: "0.5px",
            }}
          >
            AUTHORIZED ADMIN ACCESS ONLY
          </p>
          <p
            style={{
              color: "#77716a",
              fontSize: "11px",
              margin: "8px 0 0",
            }}
          >
            SHAURYA VISUALS © 2026
          </p>
        </div>
      </div>
    </main>
  );
}
