
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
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
  Trash2,
} from "lucide-react";

import "./reviews.css";

type CustomerReview = {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  created_at: string;
};

export default function ReviewsPage() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const ratingLabels = [
    "",
    "Poor",
    "Fair",
    "Good",
    "Very Good",
    "Excellent!",
  ];

  const fetchReviews = useCallback(async () => {
    setReviewsLoading(true);

    const { data, error } = await supabase
      .from("customer_reviews")
      .select("id, customer_name, rating, review_text, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch Reviews Error:", error);
    } else {
      setReviews((data || []) as CustomerReview[]);
    }

    setReviewsLoading(false);
  }, []);

  const checkAdmin = useCallback(async () => {
    const { data, error } = await supabase.rpc("is_admin");

    if (error) {
      console.error("Admin Check Error:", error);
      setIsAdmin(false);
      return;
    }

    setIsAdmin(data === true);
  }, []);

  useEffect(() => {
    void fetchReviews();
    void checkAdmin();
  }, [fetchReviews, checkAdmin]);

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
          "Your review has been published successfully. Thank you for your feedback!"
        );

        setName("");
        setRating(5);
        setHoverRating(0);
        setReview("");

        await fetchReviews();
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

  async function handleDelete(id: string) {
    if (!isAdmin || deletingId) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this review?"
    );

    if (!confirmed) return;

    setDeletingId(id);

    const { error } = await supabase
      .from("customer_reviews")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete Review Error:", error);
      alert("Unable to delete review: " + error.message);
    } else {
      setReviews((current) => current.filter((item) => item.id !== id));
    }

    setDeletingId(null);
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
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
              Public Customer Reviews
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
                  <Send size={19} />
                </div>
                <div>
                  <h4>02. Submit Your Feedback</h4>
                  <p>Your review is published immediately.</p>
                </div>
              </div>

              <div className="rv-process-item">
                <div className="rv-process-icon green">
                  <CheckCircle2 size={19} />
                </div>
                <div>
                  <h4>03. Visible to Everyone</h4>
                  <p>Visitors can read your public review.</p>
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
                  your honest experience. Your review will be visible
                  publicly after submission.
                </p>
              </form>
            </div>
          </section>
        </section>

        <section className="rv-reviews-section">
          <div className="rv-reviews-heading">
            <span className="rv-kicker">
              <Heart size={15} />
              CUSTOMER EXPERIENCES
            </span>
            <h2>What Our Customers Say</h2>
            <p>
              Real feedback shared by customers of SHAURYA VISUALS.
            </p>
            <span className="rv-review-count">
              {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
            </span>
          </div>

          {reviewsLoading ? (
            <div className="rv-reviews-empty">Loading customer reviews...</div>
          ) : reviews.length === 0 ? (
            <div className="rv-reviews-empty">
              <MessageSquare size={28} />
              <h3>No reviews yet</h3>
              <p>Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="rv-reviews-grid">
              {reviews.map((item) => (
                <article className="rv-review-card" key={item.id}>
                  <div className="rv-review-card-top">
                    <div className="rv-review-avatar">
                      {item.customer_name.charAt(0).toUpperCase()}
                    </div>

                    <div className="rv-review-person">
                      <h3>{item.customer_name}</h3>
                      <span>{formatDate(item.created_at)}</span>
                    </div>

                    {isAdmin && (
                      <button
                        type="button"
                        className="rv-delete-button"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                        aria-label="Delete review"
                        title="Delete review"
                      >
                        <Trash2 size={17} />
                        {deletingId === item.id ? "Deleting..." : "Delete"}
                      </button>
                    )}
                  </div>

                  <div
                    className="rv-review-stars"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={17}
                        fill={star <= item.rating ? "#D4AF37" : "transparent"}
                        color={star <= item.rating ? "#D4AF37" : "#625D68"}
                      />
                    ))}
                  </div>

                  <p className="rv-review-text">{item.review_text}</p>
                </article>
              ))}
            </div>
          )}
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
