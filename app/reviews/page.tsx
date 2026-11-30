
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

    const { error } = await supabase
      .from("customer_reviews")
      .insert({
        customer_name: name.trim(),
        rating,
        review_text: review.trim(),
      });

    if (error) {
      setMessage(
        "Something went wrong. Please try again later."
      );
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

    setLoading(false);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08070B] text-white">

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-700/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-yellow-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 py-8 md:py-12">

        {/* Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* Hero */}
        <section className="text-center pt-14 pb-12 md:pt-20 md:pb-16">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs tracking-[2px] uppercase mb-7">
            <Sparkles size={14} />
            Your Feedback Matters
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
            Your Experience,
            <br />
            <span className="bg-gradient-to-r from-[#F3DFA5] via-[#D4AF37] to-purple-400 bg-clip-text text-transparent">
              Our Inspiration.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-gray-400 text-base md:text-lg leading-8">
            Every review helps us create better videos, deliver
            better experiences and improve our creative services.
            Share your experience with SHAURYA VISUALS.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#D4AF37]" />
              Admin Reviewed
            </div>
            <div className="flex items-center gap-2">
              <Heart size={17} className="text-purple-400" />
              Your Feedback Matters
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">

          {/* Left Information Panel */}
          <aside className="space-y-5">

            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#17130C] via-[#111116] to-[#151020] p-7 md:p-9">
              <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-[#D4AF37]/10 blur-3xl" />

              <div className="relative">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
                  <Award size={29} className="text-[#D4AF37]" />
                </div>

                <p className="text-[#D4AF37] text-xs tracking-[3px] uppercase mb-3">
                  We Value Your Voice
                </p>

                <h2 className="text-2xl md:text-3xl font-bold leading-snug">
                  Help Us Make
                  <span className="text-[#D4AF37]"> Better </span>
                  Creative Work.
                </h2>

                <p className="text-gray-400 leading-7 mt-5 text-sm">
                  Whether you ordered a Reel, YouTube video,
                  promotional edit or any other service,
                  we would love to hear about your experience.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-6">

              <h3 className="font-semibold text-lg">
                How it works
              </h3>

              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-300">
                  <MessageSquare size={19} />
                </div>
                <div>
                  <h4 className="font-medium">01. Write Your Review</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Share your honest experience and rating.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <h4 className="font-medium">02. Admin Review</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Your submission is checked by our admin.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                  <CheckCircle2 size={19} />
                </div>
                <div>
                  <h4 className="font-medium">03. Published</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Approved reviews become visible on our website.
                  </p>
                </div>
              </div>

            </div>
          </aside>

          {/* Review Form */}
          <section className="rounded-3xl border border-[#D4AF37]/25 bg-[#111116]/95 shadow-[0_20px_80px_rgba(0,0,0,0.4)] overflow-hidden">

            <div className="h-1.5 bg-gradient-to-r from-purple-600 via-[#D4AF37] to-purple-400" />

            <div className="p-6 sm:p-8 md:p-10">

              <div className="mb-8">
                <div className="flex items-center gap-2 text-[#D4AF37] text-xs tracking-[2px] uppercase mb-3">
                  <Sparkles size={15} />
                  Customer Feedback
                </div>

                <h2 className="text-2xl md:text-3xl font-bold">
                  Share Your Review
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Fill in the details below to submit your feedback.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">

                {/* Name */}
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-medium text-gray-300 mb-3"
                  >
                    Your Name <span className="text-[#D4AF37]">*</span>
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
                    className="w-full rounded-xl bg-[#08090D] border border-white/10 px-5 py-4 text-white placeholder:text-gray-600 outline-none transition focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/10"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-4">
                    Your Rating <span className="text-[#D4AF37]">*</span>
                  </label>

                  <div className="rounded-2xl bg-[#08090D] border border-white/10 p-5">
                    <div className="flex flex-wrap items-center gap-3">

                      <div
                        className="flex items-center gap-2"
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
                            className="transition-transform hover:scale-125 active:scale-95"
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
                                  : "#555"
                              }
                            />
                          </button>
                        ))}
                      </div>

                      <span className="text-sm text-[#D4AF37] font-semibold">
                        {ratingLabels[hoverRating || rating]}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 mt-3">
                      Select a star to rate your experience.
                    </p>
                  </div>
                </div>

                {/* Review */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label
                      htmlFor="customer-review"
                      className="text-sm font-medium text-gray-300"
                    >
                      Your Experience <span className="text-[#D4AF37]">*</span>
                    </label>

                    <span className={`text-xs ${
                      review.length > 950
                        ? "text-yellow-400"
                        : "text-gray-600"
                    }`}>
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
                    className="w-full rounded-xl bg-[#08090D] border border-white/10 px-5 py-4 text-white placeholder:text-gray-600 outline-none transition focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/10 resize-y leading-7"
                  />
                </div>

                {/* Message */}
                {message && (
                  <div
                    role="status"
                    className={`rounded-xl p-4 text-sm leading-6 border ${
                      success
                        ? "bg-green-500/10 border-green-500/30 text-green-300"
                        : "bg-red-500/10 border-red-500/30 text-red-300"
                    }`}
                  >
                    {success ? (
                      <CheckCircle2 size={19} className="inline mr-2" />
                    ) : null}
                    {message}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3DFA5] text-black font-bold py-4 px-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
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

                <p className="text-center text-xs text-gray-600 leading-6">
                  By submitting, you confirm that this feedback reflects
                  your honest experience. Reviews are published only
                  after admin approval.
                </p>

              </form>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="text-center border-t border-white/10 mt-16 pt-8 pb-5">
          <p className="text-[#D4AF37] font-bold tracking-[3px] text-sm">
            SHAURYA VISUALS
          </p>
          <p className="text-gray-600 text-xs mt-3">
            Creative Studio · Your Feedback Inspires Us
          </p>
          <p className="text-gray-700 text-xs mt-2">
            © {new Date().getFullYear()} SHAURYA VISUALS. All rights reserved.
          </p>
        </footer>

      </div>
    </main>
  );
}
