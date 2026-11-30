
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import {
  ArrowRight,
  MessageCircle,
  Instagram,
  Play,
  Sparkles,
  Crown,
  CheckCircle2,
} from "lucide-react";

type PriceData = {
  service_key: string;
  service_name: string;
  one_video: string;
  seven_days: string;
  monthly: string;
  yearly: string;
  ten_video_package: string;
  discount_percent: number;
};

type Project = {
  id: string;
  title: string;
  category: string;
  description: string | null;
  media_url: string;
  media_type: string;
};

const serviceDetails: Record<
  string,
  { title: string; description: string }
> = {
  "reels-shorts": {
    title: "Reels & Shorts Editing",
    description:
      "Creative Instagram Reels and YouTube Shorts editing.",
  },
  youtube: {
    title: "YouTube Video Editing",
    description:
      "Professional editing for engaging YouTube videos.",
  },
  "wedding-events": {
    title: "Wedding & Events",
    description:
      "Cinematic editing for weddings and special events.",
  },
  promotional: {
    title: "Promotional Videos",
    description:
      "Creative promotional videos for brands and products.",
  },
  "business-branding": {
    title: "Business & Branding",
    description:
      "Professional video editing for businesses and brands.",
  },
  "creative-editing": {
    title: "Creative Editing",
    description:
      "Custom creative editing for your unique ideas.",
  },
};

const instagramUrl = "https://www.instagram.com/";

const gold = "#D4AF37";
const champagne = "#F3DFA5";
const purple = "#A855F7";
const royalBlack = "#08070B";
const cardBackground = "#151119";

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = String(params.slug || "");

  const [price, setPrice] = useState<PriceData | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const service = serviceDetails[slug];

  useEffect(() => {
    let active = true;

    async function loadService() {
      if (!service) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      const [priceResult, projectResult] = await Promise.all([
        supabase
          .from("service_prices")
          .select(
            "service_key, service_name, one_video, seven_days, monthly, yearly, ten_video_package, discount_percent"
          )
          .eq("service_key", slug)
          .eq("active", true)
          .maybeSingle(),

        supabase
          .from("portfolio")
          .select(
            "id, title, category, description, media_url, media_type"
          )
          .eq("category", slug)
          .eq("media_type", "video")
          .order("id", { ascending: false }),
      ]);

      if (!active) return;

      if (priceResult.error) {
        setError(
          "Price List load नहीं हुई: " + priceResult.error.message
        );
      } else {
        setPrice(priceResult.data as PriceData | null);
      }

      if (projectResult.error) {
        setError(
          "Video Gallery load नहीं हुई: " +
            projectResult.error.message
        );
      } else {
        setProjects((projectResult.data || []) as Project[]);
      }

      setLoading(false);
    }

    loadService();

    return () => {
      active = false;
    };
  }, [slug, service]);

  const whatsappLink =
    "https://wa.me/917007927037?text=" +
    encodeURIComponent(
      `Hello SHAURYA VISUALS! I am interested in ${
        service?.title || "your service"
      }. Please share more details.`
    );

  const cardStyle = {
    background: `linear-gradient(145deg,${cardBackground},#0d0b10)`,
    border: "1px solid rgba(212,175,55,0.35)",
    borderRadius: 17,
    padding: 22,
    boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
  };

  const primaryButton = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    background: "linear-gradient(135deg,#D4AF37,#F3DFA5)",
    color: "#100d06",
    padding: "13px 22px",
    borderRadius: 9,
    textDecoration: "none",
    fontWeight: "bold" as const,
    border: "1px solid #F3DFA5",
    boxShadow: "0 4px 18px rgba(212,175,55,0.2)",
  };

  const secondaryButton = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    border: "1px solid #A855F7",
    color: "#E9C8FF",
    padding: "13px 22px",
    borderRadius: 9,
    textDecoration: "none",
    fontWeight: "bold" as const,
    background: "rgba(168,85,247,0.07)",
  };

  if (!service) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: royalBlack,
          color: "white",
          display: "grid",
          placeItems: "center",
          padding: 20,
          textAlign: "center",
        }}
      >
        <div style={cardStyle}>
          <Crown size={40} color={gold} />
          <h1 style={{ color: champagne }}>Service Not Found</h1>
          <p style={{ color: "#aaa" }}>
            यह Service उपलब्ध नहीं है।
          </p>
          <Link href="/" style={primaryButton}>
            Go to Home <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: royalBlack,
          color: champagne,
          display: "grid",
          placeItems: "center",
          textAlign: "center",
        }}
      >
        <div>
          <Crown size={40} color={gold} />
          <p style={{ letterSpacing: 2, marginTop: 15 }}>
            LOADING YOUR EXPERIENCE...
          </p>
        </div>
      </main>
    );
  }

  const discountValue = Number(price?.discount_percent ?? 70);

  const discount =
    Number.isFinite(discountValue) &&
    discountValue >= 0 &&
    discountValue < 100
      ? discountValue
      : 70;

  const formatINR = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const packages: { label: string; amount: string }[] = price
    ? [
        { label: "One Video", amount: price.one_video },
        { label: "7 Days", amount: price.seven_days },
        { label: "Monthly", amount: price.monthly },
        { label: "Yearly", amount: price.yearly },
        {
          label: "10 Video Package",
          amount: price.ten_video_package,
        },
      ]
    : [];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: royalBlack,
        color: "#F8F5ED",
        padding: "25px 16px 60px",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "auto" }}>

        {/* SERVICE INTRO */}
        <section
          style={{
            textAlign: "center",
            padding: "65px 15px 55px",
            background:
              "radial-gradient(ellipse at top,rgba(168,85,247,0.14),transparent 65%)",
            borderBottom: "1px solid rgba(212,175,55,0.2)",
          }}
        >
          <Crown
            color={gold}
            size={37}
            style={{ marginBottom: 12 }}
          />

          <p
            style={{
              color: gold,
              letterSpacing: 5,
              fontSize: 12,
              fontWeight: "bold",
            }}
          >
            SHAURYA VISUALS
          </p>

          <h1
            style={{
              fontSize: "clamp(30px,6vw,54px)",
              margin: "18px 0",
              background:
                "linear-gradient(90deg,#F3DFA5,#D4AF37,#A855F7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 900,
              lineHeight: 1.2,
            }}
          >
            {service.title}
          </h1>

          <div
            style={{
              width: 90,
              height: 3,
              background: `linear-gradient(90deg,${gold},${purple})`,
              margin: "auto",
              borderRadius: 10,
            }}
          />

          <p
            style={{
              color: "#BDB5C5",
              maxWidth: 650,
              margin: "22px auto 0",
              lineHeight: 1.9,
              fontSize: 16,
            }}
          >
            {service.description}
          </p>

          <div
            style={{
              display: "flex",
              gap: 13,
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: 30,
            }}
          >
            <Link href="/order" style={primaryButton}>
              Place Your Order <ArrowRight size={17} />
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              style={{
                ...secondaryButton,
                borderColor: "#25D366",
                color: "#25D366",
              }}
            >
              <MessageCircle size={17} /> WhatsApp
            </a>
          </div>
        </section>

        {/* PRICE LIST */}
        <section style={{ marginTop: 55 }}>
          <div style={{ textAlign: "center", marginBottom: 30 }}>
            <Sparkles
              color={gold}
              size={24}
              style={{ marginBottom: 10 }}
            />

            <h2
              style={{
                fontSize: "clamp(26px,4vw,36px)",
                margin: 0,
              }}
            >
              Our{" "}
              <span style={{ color: champagne }}>Price List</span>
            </h2>

            <p style={{ color: "#999", marginTop: 12 }}>
              Choose a package that suits your project.
            </p>
          </div>

          {error && (
            <p
              style={{
                color: "#f87171",
                textAlign: "center",
                overflowWrap: "anywhere",
              }}
            >
              {error}
            </p>
          )}

          {price ? (
            <>
              <div
                style={{
                  textAlign: "center",
                  marginBottom: 28,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background:
                      "linear-gradient(135deg,#D4AF37,#F3DFA5)",
                    color: "#100d06",
                    padding: "11px 23px",
                    borderRadius: 30,
                    fontSize: 14,
                    fontWeight: "bold",
                    boxShadow: "0 0 24px rgba(212,175,55,0.22)",
                  }}
                >
                  <Sparkles size={17} />
                  SPECIAL OFFER - {discount}% OFF
                </span>

                <p
                  style={{
                    color: purple,
                    fontSize: 11,
                    letterSpacing: 3,
                    fontWeight: "bold",
                    marginTop: 13,
                  }}
                >
                  SHAURYA VISUALS SPECIAL PRICING
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(185px,1fr))",
                  gap: 17,
                }}
              >
                {packages.map(({ label, amount }) => {
                  const numericPrice = Number(
                    String(amount).replace(/[^\d.]/g, "")
                  );

                  const validPrice =
                    Number.isFinite(numericPrice) &&
                    numericPrice > 0;

                  const originalPrice = validPrice
                    ? Math.round(
                        numericPrice / (1 - discount / 100)
                      )
                    : 0;

                  return (
                    <div
                      key={label}
                      style={{
                        ...cardStyle,
                        position: "relative",
                        textAlign: "center",
                        overflow: "hidden",
                        transition: "transform 0.2s ease",
                      }}
                    >
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: "50%",
                          display: "grid",
                          placeItems: "center",
                          margin: "0 auto 14px",
                          background: "rgba(212,175,55,0.1)",
                          border: "1px solid rgba(212,175,55,0.45)",
                        }}
                      >
                        <Crown size={21} color={gold} />
                      </div>

                      <p
                        style={{
                          color: champagne,
                          fontSize: 15,
                          fontWeight: "bold",
                          minHeight: 22,
                        }}
                      >
                        {label}
                      </p>

                      {validPrice ? (
                        <>
                          {discount > 0 && (
                            <p
                              style={{
                                color: "#89818D",
                                textDecoration: "line-through",
                                fontSize: 16,
                                margin: "12px 0 5px",
                              }}
                            >
                              {formatINR(originalPrice)}
                            </p>
                          )}

                          <h2
                            style={{
                              color: "#F3DFA5",
                              fontSize: 31,
                              margin: "7px 0",
                              fontWeight: 900,
                            }}
                          >
                            {amount}
                          </h2>
                        </>
                      ) : (
                        <h2
                          style={{
                            color: champagne,
                            fontSize: 23,
                          }}
                        >
                          Contact Us
                        </h2>
                      )}

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 6,
                          color: "#BFA6D7",
                          fontSize: 11,
                          marginTop: 12,
                        }}
                      >
                        <CheckCircle2 size={14} color={gold} />
                        SHAURYA VISUALS PACKAGE
                      </div>

                      <Link
                        href="/order"
                        style={{
                          ...primaryButton,
                          width: "100%",
                          boxSizing: "border-box",
                          marginTop: 20,
                          padding: "11px 12px",
                          fontSize: 13,
                        }}
                      >
                        Order Now <ArrowRight size={15} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div
              style={{
                ...cardStyle,
                textAlign: "center",
                color: "#aaa",
              }}
            >
              <Crown color={gold} size={30} />
              <p>
                Price information is currently unavailable.
                Please contact us for a quotation.
              </p>

              <a href={whatsappLink} style={primaryButton}>
                Contact Us <ArrowRight size={16} />
              </a>
            </div>
          )}
        </section>

        {/* VIDEO GALLERY */}
        <section style={{ marginTop: 75 }}>
          <div style={{ textAlign: "center", marginBottom: 30 }}>
            <Play
              color={gold}
              size={26}
              style={{ marginBottom: 10 }}
            />

            <h2
              style={{
                fontSize: "clamp(26px,4vw,36px)",
                margin: 0,
              }}
            >
              Our{" "}
              <span style={{ color: champagne }}>
                Creative Work
              </span>
            </h2>

            <p style={{ color: "#999", marginTop: 12 }}>
              Watch videos edited under {service.title}.
            </p>
          </div>

          {projects.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(260px,1fr))",
                gap: 20,
              }}
            >
              {projects.map((project) => (
                <article
                  key={project.id}
                  style={{
                    ...cardStyle,
                    padding: 13,
                    overflow: "hidden",
                  }}
                >
                  <video
                    src={project.media_url}
                    controls
                    playsInline
                    preload="metadata"
                    style={{
                      width: "100%",
                      maxHeight: 350,
                      borderRadius: 10,
                      background: "#000",
                      display: "block",
                    }}
                  />

                  <h3
                    style={{
                      color: champagne,
                      margin: "15px 5px 8px",
                    }}
                  >
                    {project.title}
                  </h3>

                  {project.description && (
                    <p
                      style={{
                        color: "#aaa",
                        fontSize: 14,
                        lineHeight: 1.7,
                        margin: "0 5px 8px",
                      }}
                    >
                      {project.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div
              style={{
                ...cardStyle,
                textAlign: "center",
                color: "#aaa",
              }}
            >
              <Play
                size={35}
                color={gold}
                style={{ margin: "auto" }}
              />
              <p>
                Videos for this service will appear here soon.
              </p>
            </div>
          )}
        </section>

        {/* CONTACT */}
        <section
          style={{
            ...cardStyle,
            textAlign: "center",
            marginTop: 75,
            padding: "45px 20px",
            background:
              "radial-gradient(ellipse at top,rgba(168,85,247,0.15),transparent 75%),linear-gradient(145deg,#17121b,#0d0b10)",
          }}
        >
          <Crown
            color={gold}
            size={35}
            style={{ marginBottom: 12 }}
          />

          <p
            style={{
              color: gold,
              letterSpacing: 3,
              fontSize: 12,
              fontWeight: "bold",
            }}
          >
            SHAURYA VISUALS
          </p>

          <h2
            style={{
              fontSize: "clamp(25px,4vw,36px)",
              color: champagne,
            }}
          >
            Ready to Start Your Project?
          </h2>

          <p style={{ color: "#aaa", lineHeight: 1.8 }}>
            Contact SHAURYA VISUALS and let's create something amazing.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 25,
            }}
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#25D366",
                color: "#07120a",
                padding: "13px 20px",
                borderRadius: 9,
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              style={secondaryButton}
            >
              <Instagram size={18} /> Instagram
            </a>

            <Link href="/order" style={primaryButton}>
              Place Your Order <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          style={{
            textAlign: "center",
            borderTop: "1px solid rgba(212,175,55,0.25)",
            marginTop: 55,
            paddingTop: 25,
          }}
        >
          <Crown color={gold} size={24} />

          <p
            style={{
              color: champagne,
              letterSpacing: 3,
              fontWeight: "bold",
              margin: "10px 0",
            }}
          >
            SHAURYA VISUALS
          </p>

          <p
            style={{
              color: "#777",
              fontSize: 13,
            }}
          >
            © {new Date().getFullYear()} SHAURYA VISUALS.
            All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
