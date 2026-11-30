
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { Star, ArrowLeft, Send, CheckCircle } from "lucide-react";

export default function ReviewsPage() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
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
      setMessage("Review submit नहीं हुआ। कृपया दोबारा कोशिश करें।");
    } else {
      setSuccess(true);
      setMessage(
        "Thank you! आपका Review सफलतापूर्वक Submit हो गया है। Admin Approval के बाद वेबसाइट पर दिखाई देगा।"
      );
      setName("");
      setRating(5);
      setReview("");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#08090D] text-white px-5 py-12">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#F3DFA5] mb-10"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="text-center mb-10">
          <div className="text-[#D4AF37] text-sm tracking-[4px] mb-3">
            SHAURYA VISUALS
          </div>

          <h1 className="text-4xl font-bold mb-4">
            Customer <span className="text-[#D4AF37]">Reviews</span>
          </h1>

          <p className="text-gray-400">
            Your feedback helps us improve our creative services.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#111217] border border-[#D4AF37]/30 rounded-2xl p-6 md:p-8 space-y-6"
        >
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength={2}
              maxLength={60}
              required
              placeholder="Enter your name"
              className="w-full bg-[#08090D] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-3">
              Your Rating
            </label>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  aria-label={`${value} stars`}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={32}
                    fill={value <= rating ? "#D4AF37" : "transparent"}
                    color={value <= rating ? "#D4AF37" : "#777"}
                  />
                </button>
              ))}
            </div>

            <p className="text-xs text-gray-500 mt-2">
              {rating} out of 5 stars
            </p>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Your Review
            </label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              minLength={10}
              maxLength={1000}
              required
              rows={5}
              placeholder="Share your experience with us..."
              className="w-full bg-[#08090D] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-[#D4AF37] resize-y"
            />
            <p className="text-xs text-gray-500 text-right mt-1">
              {review.length}/1000
            </p>
          </div>

          {message && (
            <div
              className={`rounded-xl p-4 text-sm ${
                success
                  ? "bg-green-900/20 text-green-400 border border-green-700/40"
                  : "bg-red-900/20 text-red-400 border border-red-700/40"
              }`}
            >
              {success && <CheckCircle size={17} className="inline mr-2" />}
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] text-black font-bold py-4 rounded-xl hover:bg-[#F3DFA5] transition disabled:opacity-50"
          >
            <Send size={18} />
            {loading ? "Submitting..." : "Submit Review"}
          </button>

          <p className="text-xs text-center text-gray-500">
            Reviews are published only after Admin approval.
          </p>
        </form>
      </div>
    </main>
  );
}
