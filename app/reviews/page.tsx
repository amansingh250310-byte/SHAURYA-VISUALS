
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import {
  Star,
  ArrowLeft,
  Send,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  MessageSquare,
  Heart,
  Award,
} from "lucide-react";

import "./reviews.css";

export default function ReviewsPage() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const ratingLabels = [
    "",
    "Poor",
    "Fair",
    "Good",
    "Very Good",
    "Excellent!",
  ];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (name.trim().length < 2 || review.trim().length < 10) {
      setMessage("Please enter a valid name and review.");
      setSuccess(false);
      return;
    }

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const { error } = await supabase
        .from("customer_reviews")
        .insert({
          customer_name: name.trim(),
          rating,
          review_text: review.trim(),
        });

if (error) {
  console.error("Review Submission Error:", error);
  setMessage(error.message);
  setSuccess(false);
} else {
        setSuccess(true);
        setMessage(
          "Your review has been submitted successfully. It will appear on our website after admin approval."
        );
        setName("");
        setRating(5);
        setHoverRating(0);
        setReview("");
      }
    } catch (err) {
  console.error("Review Submission Error:", err);
  setMessage(
    err instanceof Error ? err.message : "Unknown submission error"
  );
  setSuccess(false);
} finally {
      setLoading(false);
    }
  }

  return (
    <main className="rv-page">
      <div className="rv-glow rv-glow-one" />
      <div className="rv-glow rv-glow-two" />
      <div className="rv-glow rv-glow-three" />

      <div className="rv-container">
        <nav className="rv-nav">
          <Link href="/" className="rv-back-link">
            <ArrowLeft size={17} />
            <span>Back to Home</span>
          </Link>

          <span className="rv-brand-small">
            SHAURYA <b>VISUALS</b>
          </span>
        </nav>

        <section className="rv-hero">
          <div className="rv-eyebrow">
            <Sparkles size={15} />
            YOUR FEEDBACK MATTERS
          </div>

          <h1>
            Your Experience,
            <br />
            <span>Our Inspiration.</span>
          </h1>

          <p>
            Every review helps us create better videos, deliver better
            experiences and improve our creative services. Share your
            experience with SHAURYA VISUALS.
          </p>

          <div className="rv-trust-row">
            <span>
              <ShieldCheck size={17} />
              Admin Reviewed
            </span>
            <span>
              <Heart size={17} />
              Your Feedback Matters
            </span>
          </div>
        </section>

        <section className="rv-layout">
          <aside className="rv-sidebar">
            <div className="rv-feature-card">
              <div className="rv-feature-icon">
                <Award size={30} />
              </div>

              <span className="rv-kicker">WE VALUE YOUR VOICE</span>

              <h2>
                Help Us Make <strong>Better</strong> Creative Work.
              </h2>

              <p>
                Whether you ordered a Reel, YouTube video, promotional edit
                or any other service, we would love to hear about your
                experience.
              </p>

              <div className="rv-feature-decoration">SV</div>
            </div>

            <div className="rv-process-card">
              <h3>How it works</h3>

              <div className="rv-process-item">
                <div className="rv-process-icon purple">
                  <MessageSquare size={19} />
                </div>
                <div>
                  <h4>01. Write Your Review</h4>
                  <p>Share your honest experience and rating.</p>
                </div>
              </div>

              <div className="rv-process-item">
                <div className="rv-process-icon gold">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <h4>02. Admin Review</h4>
                  <p>Your submission is checked by our admin.</p>
                </div>
              </div>

              <div className="rv-process-item">
                <div className="rv-process-icon green">
                  <CheckCircle2 size={19} />
                </div>
                <div>
                  <h4>03. Published</h4>
                  <p>Approved reviews become visible on our website.</p>
                </div>
              </div>
            </div>
          </aside>

          <section className="rv-form-card">
            <div className="rv-form-topline" />

            <div className="rv-form-inner">
              <div className="rv-form-heading">
                <span className="rv-kicker">
                  <Sparkles size={15} />
                  CUSTOMER FEEDBACK
                </span>

                <h2>Share Your Review</h2>
                <p>Fill in the details below to submit your feedback.</p>
              </div>

              <form onSubmit={handleSubmit} className="rv-form">
                <div className="rv-field">
                  <label htmlFor="customer-name">
                    Your Name <span>*</span>
                  </label>

                  <input
                    id="customer-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    minLength={2}
                    maxLength={60}
                    required
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />
                </div>

                <div className="rv-field">
                  <label>
                    Your Rating <span>*</span>
                  </label>

                  <div className="rv-rating-box">
                    <div
                      className="rv-stars"
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          aria-label={`Rate ${value} out of 5 stars`}
                          aria-pressed={rating === value}
                        >
                          <Star
                            size={30}
                            strokeWidth={1.8}
                            fill={
                              value <= (hoverRating || rating)
                                ? "#D4AF37"
                                : "transparent"
                            }
                            color={
                              value <= (hoverRating || rating)
                                ? "#D4AF37"
                                : "#625D68"
                            }
                          />
                        </button>
                      ))}
                    </div>

                    <span className="rv-rating-label">
                      {ratingLabels[hoverRating || rating]}
                    </span>

                    <p>Select a star to rate your experience.</p>
                  </div>
                </div>

                <div className="rv-field">
                  <div className="rv-label-row">
                    <label htmlFor="customer-review">
                      Your Experience <span>*</span>
                    </label>

                    <span
                      className={
                        review.length > 950
                          ? "rv-counter rv-counter-warning"
                          : "rv-counter"
                      }
                    >
                      {review.length}/1000
                    </span>
                  </div>

                  <textarea
                    id="customer-review"
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    minLength={10}
                    maxLength={1000}
                    required
                    rows={6}
                    placeholder="Tell us what you liked about our service..."
                  />
                </div>

                {message && (
                  <div
                    role="status"
                    className={`rv-message ${
                      success ? "rv-message-success" : "rv-message-error"
                    }`}
                  >
                    {success && <CheckCircle2 size={19} />}
                    <span>{message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="rv-submit"
                >
                  {loading ? (
                    "Submitting Your Review..."
                  ) : (
                    <>
                      <Send size={18} />
                      Submit Your Review
                    </>
                  )}
                </button>

                <p className="rv-disclaimer">
                  By submitting, you confirm that this feedback reflects
                  your honest experience. Reviews are published only after
                  admin approval.
                </p>
              </form>
            </div>
          </section>
        </section>

        <footer className="rv-footer">
          <p className="rv-footer-brand">
            SHAURYA <span>VISUALS</span>
          </p>
          <p>Creative Studio · Your Feedback Inspires Us</p>
          <small>
            © {new Date().getFullYear()} SHAURYA VISUALS. All rights reserved.
          </small>
        </footer>
      </div>
    </main>
  );
}
