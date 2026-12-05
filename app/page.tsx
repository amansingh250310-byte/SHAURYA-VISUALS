
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  ArrowRight,
  Sparkles,
  Instagram,
  Youtube,
  MessageCircle,
  CheckCircle2,
  Menu,
  Star,
  Quote,
} from "lucide-react";

type PortfolioItem = {
  id: string;
  title: string;
  category: string | null;
  description: string | null;
  media_url: string;
  media_type: string;
};

type CustomerReview = {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  created_at: string;
};

const instagram =
  "https://www.instagram.com/sahjanwa_editor?bql=MWI4eGI2N2EyZTI3dA";

const whatsapp =
  "https://wa.me/917007927037?text=" +
  encodeURIComponent(
    "Hello SHAURYA VISUALS! I want to order a video editing service."
  );

const services = [
  {
    slug: "reels-shorts",
    icon: "🎬",
    title: "Reels & Shorts Editing",
    desc: "Instagram Reels and YouTube Shorts Editing",
  },
  {
    slug: "youtube",
    icon: "▶️",
    title: "YouTube Video Editing",
    desc: "Professional YouTube Video Editing",
  },
  {
    slug: "wedding-events",
    icon: "💍",
    title: "Wedding & Events",
    desc: "Cinematic Wedding and Event Videos",
  },
  {
    slug: "promotional",
    icon: "📢",
    title: "Promotional Videos",
    desc: "Brand Advertisement and Promotional Videos",
  },
  {
    slug: "business-branding",
    icon: "🏢",
    title: "Business & Branding",
    desc: "Professional Business Visuals",
  },
  {
    slug: "creative-editing",
    icon: "✨",
    title: "Creative Editing",
    desc: "Custom Creative Editing Projects",
  },
];

const features = [
  "Creative and modern editing",
  "Attention to every detail",
  "Personalized editing style",
  "Customer-focused service",
];

export default function Home() {
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [portfolioLoading, setPortfolioLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // Load public portfolio projects
  useEffect(() => {
    let active = true;

    async function loadPortfolio() {
      const { data, error } = await supabase
        .from("portfolio")
        .select(
          "id, title, category, description, media_url, media_type"
        );

      if (!active) return;

      if (error) {
        console.error("Portfolio loading error:", error.message);
      } else {
        setProjects(data || []);
      }

      setPortfolioLoading(false);
    }

    loadPortfolio();

    return () => {
      active = false;
    };
  }, []);

  // Load latest 6 public customer reviews
  useEffect(() => {
    let active = true;

    async function loadReviews() {
      const { data, error } = await supabase
        .from("customer_reviews")
        .select(
          "id, customer_name, rating, review_text, created_at"
        )
        .order("created_at", { ascending: false })
        .limit(6);

      if (!active) return;

      if (error) {
        console.error("Customer reviews loading error:", error.message);
      } else {
        setReviews((data || []) as CustomerReview[]);
      }

      setReviewsLoading(false);
    }

    loadReviews();

    return () => {
      active = false;
    };
  }, []);

  // Check approved admin
  useEffect(() => {
    let active = true;

    async function checkAdmin() {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (!active) return;

      if (authError || !authData.user) {
        setIsAdmin(false);
        return;
      }

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role, approved")
          .eq("id", authData.user.id)
          .maybeSingle();

      if (!active) return;

      setIsAdmin(
        !profileError &&
          profile?.role === "admin" &&
          profile?.approved === true
      );
    }

    checkAdmin();

    return () => {
      active = false;
    };
  }, []);

  function formatReviewDate(date: string) {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <main
      style={{
        background: "#08070b",
        color: "#f8f5ed",
        overflow: "hidden",
      }}
    >
      {/* NAVBAR */}
      <nav
        className="navbar"
        style={{
          background: "rgba(5,5,9,0.96)",
          borderBottom: "1px solid rgba(212,175,55,0.35)",
        }}
      >
        <div className="container nav-inner">
          <a href="#" className="brand">
            <span
              className="brand-icon"
              style={{
                border: "1px solid #d4af37",
                color: "#f3d98b",
              }}
            >
              SV
            </span>
            <span style={{ color: "#f3d98b" }}>
              SHAURYA
              <small style={{ color: "#d4af37" }}>VISUALS</small>
            </span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#pricing">Pricing</a>
            <a href="#reviews">Reviews</a>
          </div>

          <div className="hero-actions">
            <a href="/order" className="primary-btn nav-cta">
              Order Now <ArrowRight size={17} />
            </a>

            <a href="/track" className="outline-btn nav-cta">
              Track Order
            </a>

            {isAdmin && (
              <a href="/admin" className="primary-btn nav-cta">
                Admin Dashboard <ArrowRight size={17} />
              </a>
            )}
          </div>

          <a href="#services" className="mobile-menu">
            <Menu size={25} />
          </a>
        </div>
      </nav>

      {/* ROYAL PHOTO BANNER */}
      <section
        id="home"
        style={{
          background: "#05040a",
          paddingBottom: 38,
          borderBottom: "1px solid rgba(212,175,55,0.25)",
        }}
      >
        <img
          src="/shaurya-visuals-banner.png"
          alt="SHAURYA VISUALS - Premium Video Editing Studio"
          fetchPriority="high"
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            objectFit: "cover",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 15,
            padding: "25px 15px 0",
          }}
        >
          <a
            href="#services"
            className="primary-btn"
            style={{
              background: "linear-gradient(135deg,#d4af37,#f5df9b)",
              color: "#100d06",
              border: "1px solid #f5df9b",
              boxShadow: "0 0 22px rgba(212,175,55,0.25)",
            }}
          >
            Explore Services <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className="outline-btn"
            style={{
              border: "1px solid #a855f7",
              color: "#e9c8ff",
              boxShadow: "0 0 18px rgba(147,51,234,0.2)",
            }}
          >
            <MessageCircle size={18} /> Contact Us
          </a>

          {/* INSTAGRAM BUTTON */}
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="outline-btn"
            style={{
              border: "1px solid #C13584",
              color: "#FFFFFF",
              background:
                "linear-gradient(135deg,#833AB4,#C13584,#E1306C)",
              boxShadow: "0 0 18px rgba(193,53,132,0.2)",
              textDecoration: "none",
            }}
          >
            <Instagram size={18} />
            Follow Instagram
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section
        className="section about"
        id="about"
        style={{
          background:
            "linear-gradient(135deg,#0b090d,#15101c,#08070b)",
        }}
      >
        <div className="container about-grid">
          <div
            className="about-art glass"
            style={{
              border: "1px solid rgba(212,175,55,0.5)",
              boxShadow: "0 0 35px rgba(212,175,55,0.08)",
            }}
          >
            <div
              className="about-logo"
              style={{ color: "#e7c66a" }}
            >
              SV
            </div>
            <span
              className="about-caption"
              style={{ color: "#d4af37" }}
            >
              CREATIVITY IN EVERY FRAME
            </span>
            <div className="about-decoration" />
          </div>

          <div className="about-content">
            <div className="eyebrow">
              <Sparkles size={15} color="#d4af37" /> WHO WE ARE
            </div>

            <h2 className="section-title">
              NOT JUST EDITING.
              <br />
              <span
                style={{
                  color: "#e4bd55",
                  background:
                    "linear-gradient(90deg,#f5df9b,#c49a32)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                IT'S AN ART.
              </span>
            </h2>

            <p>
              SHAURYA VISUALS is a creative video editing studio
              focused on transforming ideas into memorable
              visual stories. We believe every project deserves
              creativity, quality and attention.
            </p>

            <div className="feature-list">
              {features.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={19} color="#d4af37" />
                  {item}
                </div>
              ))}
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="outline-btn"
              style={{
                borderColor: "#d4af37",
                color: "#f3d98b",
              }}
            >
              Work With Us <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        className="section services"
        id="services"
        style={{ background: "#0b090d" }}
      >
        <div className="container">
          <div className="eyebrow centered">
            <Sparkles size={15} color="#d4af37" /> WHAT WE DO
          </div>

          <h2 className="section-title">
            OUR{" "}
            <span style={{ color: "#e4bd55" }}>SERVICES</span>
          </h2>

          <p className="section-subtitle">
            Creative solutions for every kind of visual story.
          </p>

          <div className="service-grid">
            {services.map((service, index) => (
              <div
                className="card service-card"
                key={service.title}
                style={{
                  background:
                    "linear-gradient(145deg,#19131d,#0d0b10)",
                  border: "1px solid rgba(212,175,55,0.32)",
                  boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
                }}
              >
                <div className="service-icon">{service.icon}</div>

                <span
                  className="service-number"
                  style={{ color: "#d4af37" }}
                >
                  0{index + 1}
                </span>

                <h3>{service.title}</h3>
                <p>{service.desc}</p>

                <a
                  href={`/services/${service.slug}`}
                  className="service-order-link"
                  style={{ color: "#e4bd55" }}
                >
                  View Details <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section
        className="section portfolio"
        id="portfolio"
        style={{ background: "#08070b" }}
      >
        <div className="container">
          <div className="eyebrow centered">
            <Sparkles size={15} color="#d4af37" /> OUR CREATIVE WORLD
          </div>

          <h2 className="section-title">
            SELECTED{" "}
            <span style={{ color: "#e4bd55" }}>WORK</span>
          </h2>

          <p className="section-subtitle">
            A glimpse into our latest creative projects.
          </p>

          {portfolioLoading ? (
            <p className="portfolio-note">
              Loading creative projects...
            </p>
          ) : projects.length > 0 ? (
            <div className="portfolio-grid">
              {projects.map((project) => (
                <div
                  className="portfolio-item"
                  key={project.id}
                  style={{
                    border: "1px solid rgba(212,175,55,0.3)",
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  {project.media_type?.toLowerCase() === "video" ? (
                    <video
                      src={project.media_url}
                      controls
                      playsInline
                      preload="metadata"
                      style={{
                        width: "100%",
                        height: "260px",
                        objectFit: "cover",
                        display: "block",
                        background: "#111",
                      }}
                    />
                  ) : (
                    <img
                      src={project.media_url}
                      alt={project.title}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "260px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  )}

                  <div className="portfolio-info">
                    <span style={{ color: "#d4af37" }}>
                      {(project.category || "CREATIVE PROJECT").toUpperCase()}
                    </span>

                    <h3>{project.title}</h3>

                    {project.description && (
                      <p>{project.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="portfolio-note">
              Our creative projects will appear here soon. Stay tuned!
            </p>
          )}
        </div>
      </section>

      {/* PRICING */}
      <section
        className="section pricing"
        id="pricing"
        style={{ background: "#100d12" }}
      >
        <div
          className="container pricing-box glass"
          style={{
            border: "1px solid rgba(212,175,55,0.4)",
            boxShadow: "0 0 35px rgba(212,175,55,0.08)",
          }}
        >
          <div>
            <div className="eyebrow">
              <Sparkles size={15} color="#d4af37" /> SIMPLE & FLEXIBLE
            </div>

            <h2 className="section-title">
              YOUR PROJECT.
              <br />
              <span style={{ color: "#e4bd55" }}>
                YOUR PRICE.
              </span>
            </h2>

            <p>
              Every editing project is unique. Tell us what
              you need and get a personalized quotation.
            </p>
          </div>

          <div className="pricing-action">
            <span
              className="price-label"
              style={{ color: "#d4af37" }}
            >
              CUSTOM PROJECT PRICING
            </span>

            <h3>Let's Discuss</h3>

            <p>Get a quote based on your requirements.</p>

            <a
              href="/order"
              className="primary-btn"
              style={{
                background: "linear-gradient(135deg,#d4af37,#f5df9b)",
                color: "#100d06",
              }}
            >
              Get a Free Quote <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section
        id="reviews"
        className="section"
        style={{
          background:
            "linear-gradient(145deg,#0b090d,#15101c,#08070b)",
          padding: "85px 0",
          borderTop: "1px solid rgba(212,175,55,0.2)",
          borderBottom: "1px solid rgba(212,175,55,0.2)",
        }}
      >
        <div className="container">
          <div className="eyebrow centered">
            <Sparkles size={15} color="#d4af37" />
            CUSTOMER EXPERIENCES
          </div>

          <h2
            className="section-title"
            style={{ textAlign: "center" }}
          >
            WHAT OUR{" "}
            <span style={{ color: "#e4bd55" }}>CUSTOMERS SAY</span>
          </h2>

          <p className="section-subtitle">
            Real feedback from customers of SHAURYA VISUALS.
          </p>

          {reviewsLoading ? (
            <p className="portfolio-note" style={{ textAlign: "center" }}>
              Loading customer reviews...
            </p>
          ) : reviews.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,280px),1fr))",
                gap: 22,
                marginTop: 35,
              }}
            >
              {reviews.map((item) => (
                <article
                  key={item.id}
                  style={{
                    position: "relative",
                    padding: 25,
                    borderRadius: 17,
                    background:
                      "linear-gradient(145deg,#19131d,#0d0b10)",
                    border: "1px solid rgba(212,175,55,0.3)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
                  }}
                >
                  <Quote
                    size={28}
                    color="#a855f7"
                    style={{ marginBottom: 12 }}
                  />

                  <div
                    style={{
                      display: "flex",
                      gap: 5,
                      marginBottom: 16,
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={18}
                        fill={
                          star <= item.rating
                            ? "#D4AF37"
                            : "transparent"
                        }
                        color={
                          star <= item.rating
                            ? "#D4AF37"
                            : "#625D68"
                        }
                      />
                    ))}
                  </div>

                  <p
                    style={{
                      color: "#ddd5e2",
                      fontSize: 14,
                      lineHeight: 1.8,
                      overflowWrap: "anywhere",
                      whiteSpace: "pre-wrap",
                      minHeight: 85,
                      marginBottom: 22,
                    }}
                  >
                    {item.review_text}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      borderTop: "1px solid rgba(212,175,55,0.18)",
                      paddingTop: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        flexShrink: 0,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg,#d4af37,#a855f7)",
                        color: "#08070b",
                        fontWeight: 800,
                        fontSize: 18,
                      }}
                    >
                      {item.customer_name.charAt(0).toUpperCase()}
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <h3
                        style={{
                          color: "#f3dfa5",
                          fontSize: 15,
                          margin: 0,
                          overflowWrap: "anywhere",
                        }}
                      >
                        {item.customer_name}
                      </h3>

                      <span
                        style={{
                          color: "#9993a0",
                          fontSize: 12,
                        }}
                      >
                        {formatReviewDate(item.created_at)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "35px 20px",
                border: "1px dashed rgba(212,175,55,0.3)",
                borderRadius: 16,
                marginTop: 30,
              }}
            >
              <MessageCircle
                size={30}
                color="#d4af37"
                style={{ margin: "0 auto 12px" }}
              />
              <h3 style={{ color: "#f3dfa5" }}>
                Be Our First Reviewer
              </h3>
              <p style={{ color: "#aaa3b2", fontSize: 14 }}>
                Your experience and feedback matter to us.
              </p>
            </div>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 14,
              marginTop: 35,
            }}
          >
            <a
              href="/reviews"
              className="primary-btn"
              style={{
                background: "linear-gradient(135deg,#d4af37,#f5df9b)",
                color: "#100d06",
              }}
            >
              <Star size={18} />
              Write a Review
              <ArrowRight size={18} />
            </a>

            <a
              href="/reviews"
              className="outline-btn"
              style={{
                borderColor: "#a855f7",
                color: "#e9c8ff",
              }}
            >
              View All Reviews
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        className="section contact"
        id="contact"
        style={{
          background:
            "linear-gradient(135deg,#0a080d,#17101d,#08070b)",
        }}
      >
        <div className="container contact-box">
          <div className="eyebrow centered">
            <Sparkles size={15} color="#d4af37" /> LET'S CREATE SOMETHING
          </div>

          <h2 className="section-title">
            HAVE A PROJECT
            <br />
            <span style={{ color: "#e4bd55" }}>IN MIND?</span>
          </h2>

          <p className="section-subtitle">
            Your vision deserves to be seen. Let's bring it to life.
          </p>

          <a
            href="/order"
            className="primary-btn contact-btn"
            style={{
              background: "linear-gradient(135deg,#d4af37,#f5df9b)",
              color: "#100d06",
            }}
          >
            <MessageCircle size={19} />
            ORDER NOW
            <ArrowRight size={18} />
          </a>

          <p style={{ marginTop: "18px" }}>
            Already placed an order?{" "}
            <a
              href="/track"
              style={{ color: "#e4bd55" }}
            >
              Track Your Order
            </a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="footer"
        style={{
          background: "#050408",
          borderTop: "1px solid rgba(212,175,55,0.35)",
        }}
      >
        <div className="container footer-inner">
          <a href="#" className="brand">
            <span
              className="brand-icon"
              style={{
                border: "1px solid #d4af37",
                color: "#f3d98b",
              }}
            >
              SV
            </span>

            <span style={{ color: "#f3d98b" }}>
              SHAURYA
              <small style={{ color: "#d4af37" }}>VISUALS</small>
            </span>
          </a>

          <p>
            © {new Date().getFullYear()} SHAURYA VISUALS.
            All rights reserved.
          </p>

          <div className="social-links">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={19} />
            </a>

            {/* REAL INSTAGRAM PROFILE */}
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={19} />
            </a>

            <a
              href="#contact"
              aria-label="YouTube"
            >
              <Youtube size={19} />
            </a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="whatsapp-float"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Order on WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </main>
  );
}
