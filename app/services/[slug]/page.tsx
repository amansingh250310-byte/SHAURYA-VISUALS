
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Instagram,
  Play,
  Sparkles,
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

  const inputCard = {
    background: "#15121d",
    border: "1px solid #39264d",
    borderRadius: "15px",
    padding: "20px",
  };

  if (!service) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#08080d",
          color: "white",
          display: "grid",
          placeItems: "center",
          padding: 20,
          textAlign: "center",
        }}
      >
        <div>
          <h1>Service Not Found</h1>
          <p style={{ color: "#aaa" }}>
            यह Service उपलब्ध नहीं है।
          </p>
          <Link href="/" style={{ color: "#c084fc" }}>
            Back to Home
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
          background: "#08080d",
          color: "white",
          display: "grid",
          placeItems: "center",
        }}
      >
        Loading Service...
      </main>
    );
  }

  // Automatic discount calculation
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
        background: "#08080d",
        color: "white",
        padding: "25px 16px 60px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "auto" }}>
        <Link
          href="/"
          style={{
            color: "#c084fc",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {/* SERVICE INTRO */}
        <section
          style={{
            textAlign: "center",
            padding: "65px 15px 45px",
          }}
        >
          <Sparkles color="#c084fc" size={30} />

          <p
            style={{
              color: "#c084fc",
              letterSpacing: 3,
              fontSize: 13,
              fontWeight: "bold",
            }}
          >
            SHAURYA VISUALS
          </p>

          <h1
            style={{
              fontSize: "clamp(30px, 6vw, 52px)",
              margin: "15px 0",
              background: "linear-gradient(90deg,#c084fc,#e879f9)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {service.title}
          </h1>

          <p
            style={{
              color: "#aaa",
              maxWidth: 650,
              margin: "auto",
              lineHeight: 1.8,
            }}
          >
            {service.description}
          </p>

          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: 25,
            }}
          >
            <Link
              href="/order"
              style={{
                background: "linear-gradient(90deg,#9333ea,#c026d3)",
                color: "white",
                padding: "13px 22px",
                borderRadius: 9,
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Place Your Order <ArrowRight size={17} />
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              style={{
                border: "1px solid #25D366",
                color: "#25D366",
                padding: "13px 22px",
                borderRadius: 9,
                textDecoration: "none",
              }}
            >
              <MessageCircle size={17} /> WhatsApp
            </a>
          </div>
        </section>

        {/* PRICE LIST */}
        <section style={{ marginTop: 25 }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: 29,
              marginBottom: 10,
            }}
          >
            Our <span style={{ color: "#c084fc" }}>Price List</span>
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "#999",
              marginBottom: 25,
            }}
          >
            Choose a package that suits your project.
          </p>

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
                  marginBottom: 22,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    background:
                      "linear-gradient(90deg,#9333ea,#db2777)",
                    color: "white",
                    padding: "10px 22px",
                    borderRadius: 30,
                    fontSize: 15,
                    fontWeight: "bold",
                    boxShadow: "0 0 20px #9333ea66",
                  }}
                >
                  🔥 MEGA SALE - {discount}% OFF
                </span>

                <p
                  style={{
                    color: "#c084fc",
                    fontSize: 12,
                    letterSpacing: 2,
                    fontWeight: "bold",
                    marginTop: 12,
                  }}
                >
                  LIMITED TIME OFFER
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(170px,1fr))",
                  gap: 15,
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
                    ? Math.round(numericPrice / (1 - discount / 100))
                    : 0;

                  return (
                    <div
                      key={label}
                      style={{
                        ...inputCard,
                        position: "relative",
                        textAlign: "center",
                        border: "1px solid #9333ea",
                        overflow: "hidden",
                        boxShadow: "0 5px 25px #9333ea18",
                      }}
                    >
                      <div
                        style={{
                          display: "inline-block",
                          background:
                            "linear-gradient(90deg,#9333ea,#db2777)",
                          color: "white",
                          padding: "7px 13px",
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: "bold",
                          marginBottom: 12,
                        }}
                      >
                        🔥 {discount}% OFF
                      </div>

                      <p
                        style={{
                          color: "#aaa",
                          fontSize: 14,
                          minHeight: 22,
                        }}
                      >
                        {label}
                      </p>

                      {validPrice ? (
                        <>
                          <p
                            style={{
                              color: "#888",
                              textDecoration: "line-through",
                              fontSize: 17,
                              margin: "8px 0",
                            }}
                          >
                            {formatINR(originalPrice)}
                          </p>

                          <h2
                            style={{
                              color: "#e879f9",
                              fontSize: 30,
                              margin: "5px 0",
                            }}
                          >
                            {amount}
                          </h2>
                        </>
                      ) : (
                        <h2
                          style={{
                            color: "#e879f9",
                            fontSize: 24,
                          }}
                        >
                          Contact Us
                        </h2>
                      )}

                      <p
                        style={{
                          color: "#c084fc",
                          fontSize: 11,
                          fontWeight: "bold",
                          letterSpacing: 1,
                          marginTop: 12,
                        }}
                      >
                        LIMITED TIME OFFER
                      </p>

                      <Link
                        href="/order"
                        style={{
                          display: "inline-block",
                          marginTop: 12,
                          background:
                            "linear-gradient(90deg,#9333ea,#c026d3)",
                          color: "white",
                          padding: "9px 16px",
                          borderRadius: 8,
                          textDecoration: "none",
                          fontSize: 13,
                          fontWeight: "bold",
                        }}
                      >
                        Order Now <ArrowRight size={14} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div
              style={{
                ...inputCard,
                textAlign: "center",
                color: "#aaa",
              }}
            >
              Price information is currently unavailable.
              Please contact us for a quotation.
            </div>
          )}
        </section>

        {/* VIDEO GALLERY */}
        <section style={{ marginTop: 65 }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: 29,
              marginBottom: 10,
            }}
          >
            Our <span style={{ color: "#c084fc" }}>Creative Work</span>
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "#999",
              marginBottom: 25,
            }}
          >
            Watch videos edited under {service.title}.
          </p>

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
                    ...inputCard,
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
                    }}
                  />

                  <h3>{project.title}</h3>

                  {project.description && (
                    <p
                      style={{
                        color: "#aaa",
                        fontSize: 14,
                        lineHeight: 1.6,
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
                ...inputCard,
                textAlign: "center",
                color: "#aaa",
              }}
            >
              <Play size={30} color="#c084fc" />
              <p>
                Videos for this service will appear here soon.
              </p>
            </div>
          )}
        </section>

        {/* CONTACT */}
        <section
          style={{
            ...inputCard,
            textAlign: "center",
            marginTop: 65,
            padding: "35px 20px",
          }}
        >
          <h2>Ready to Start Your Project?</h2>

          <p style={{ color: "#aaa" }}>
            Contact SHAURYA VISUALS and let's create something amazing.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 22,
            }}
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#25D366",
                color: "#08080d",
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
              style={{
                background:
                  "linear-gradient(90deg,#9333ea,#db2777)",
                color: "white",
                padding: "13px 20px",
                borderRadius: 9,
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              <Instagram size={18} /> Instagram
            </a>

            <Link
              href="/order"
              style={{
                border: "1px solid #a855f7",
                color: "#d8b4fe",
                padding: "13px 20px",
                borderRadius: 9,
                textDecoration: "none",
              }}
            >
              Place Your Order
            </Link>
          </div>
        </section>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginTop: 35,
            fontSize: 13,
          }}
        >
          © {new Date().getFullYear()} SHAURYA VISUALS. All rights reserved.
        </p>
      </div>
    </main>
  );
}
