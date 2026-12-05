
"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";
import {
  Copy,
  CheckCircle2,
  Crown,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = "917007927037";

type OrderForm = {
  customer_name: string;
  email: string;
  phone: string;
  service_name: string;
  details: string;
  reference_url: string;
  budget: string;
};

type TrackingDetails = {
  id: string;
  token: string;
};

export default function OrderPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const [trackingDetails, setTrackingDetails] =
    useState<TrackingDetails | null>(null);

  const [submittedOrder, setSubmittedOrder] =
    useState<OrderForm | null>(null);

  const [form, setForm] = useState<OrderForm>({
    customer_name: "",
    email: "",
    phone: "",
    service_name: "",
    details: "",
    reference_url: "",
    budget: "",
  });

  function updateField(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setTrackingDetails(null);
    setSubmittedOrder(null);
    setCopied(false);

    const submittedForm = { ...form };

    const orderId = crypto.randomUUID();
    const trackingToken = crypto.randomUUID();

    const { error } = await supabase.from("orders").insert([
      {
        id: orderId,
        tracking_token: trackingToken,
        customer_name: submittedForm.customer_name.trim(),
        email: submittedForm.email.trim(),
        phone: submittedForm.phone.trim(),
        service_name: submittedForm.service_name,
        details: submittedForm.details.trim(),
        reference_url:
          submittedForm.reference_url.trim() || null,
        budget: submittedForm.budget.trim() || null,
      },
    ]);

    setLoading(false);

    if (error) {
      setMessage("Order submit नहीं हुआ। कृपया दोबारा कोशिश करें।");
      console.error("Order Error:", error);
      return;
    }

    setTrackingDetails({
      id: orderId,
      token: trackingToken,
    });

    setSubmittedOrder(submittedForm);

    setMessage("आपका Order सफलतापूर्वक Submit हो गया!");

    setForm({
      customer_name: "",
      email: "",
      phone: "",
      service_name: "",
      details: "",
      reference_url: "",
      budget: "",
    });
  }

  const inputStyle = {
    width: "100%",
    padding: "14px 15px",
    borderRadius: "10px",
    border: "1px solid #514329",
    background: "#111116",
    color: "#F3DFA5",
    fontSize: "15px",
    marginTop: "8px",
    boxSizing: "border-box" as const,
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    color: "#E8D5A0",
    fontSize: "14px",
    fontWeight: 600 as const,
    marginBottom: "18px",
  };

  async function copyTrackingDetails() {
    if (!trackingDetails) return;

    const details =
      `Order ID: ${trackingDetails.id}\n` +
      `Tracking Code: ${trackingDetails.token}`;

    try {
      await navigator.clipboard.writeText(details);
      setCopied(true);
      setMessage("Tracking Details successfully copied!");
    } catch {
      setMessage("Copy नहीं हुआ। Codes manually save करें।");
    }
  }

  function getWhatsAppLink() {
    if (!trackingDetails || !submittedOrder) return "#";

    const budgetText = submittedOrder.budget.trim()
      ? `₹${submittedOrder.budget.trim()}`
      : "Not specified";

    const whatsappMessage = `
SHAURYA VISUALS - NEW ORDER NOTIFICATION

New customer order received!

CUSTOMER DETAILS
Name: ${submittedOrder.customer_name}
Email: ${submittedOrder.email}
Phone: ${submittedOrder.phone}

PROJECT DETAILS
Service Section: ${submittedOrder.service_name}
Customer Budget: ${budgetText}

Project Description:
${submittedOrder.details}

Reference Video:
${submittedOrder.reference_url || "Not provided"}

ORDER INFORMATION
Order ID: ${trackingDetails.id}
Tracking Code: ${trackingDetails.token}

Please review this order and contact the customer.

SHAURYA VISUALS
Premium Creative Video Editing Studio
    `.trim();

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at top, #29200F 0%, #100F12 38%, #08090D 75%)",
        color: "#F5F0E5",
        padding: "45px 16px",
      }}
    >
      <div style={{ maxWidth: "680px", margin: "auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div
            style={{
              width: "65px",
              height: "65px",
              borderRadius: "50%",
              margin: "0 auto 15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(145deg,#F3DFA5,#B8860B)",
              boxShadow: "0 0 30px #D4AF3740",
            }}
          >
            <Crown size={31} color="#17120A" />
          </div>

          <p
            style={{
              color: "#D4AF37",
              letterSpacing: "4px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            SHAURYA VISUALS
          </p>

          <h1
            style={{
              fontSize: "clamp(30px,6vw,42px)",
              fontWeight: 800,
              margin: "12px 0 10px",
              background: "linear-gradient(90deg,#FFF1B8,#D4AF37,#FFF1B8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Place Your Order
          </h1>

          <p style={{ color: "#B5AA96", fontSize: "14px", lineHeight: 1.7 }}>
            Tell us about your project. Let's create something amazing!
          </p>
        </div>

        {/* Order Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            background:
              "linear-gradient(145deg,rgba(32,29,24,0.98),rgba(14,14,18,0.98))",
            border: "1px solid #715B2B",
            borderRadius: "20px",
            padding: "clamp(18px,5vw,30px)",
            boxShadow: "0 15px 50px #00000070",
          }}
        >
          <div
            style={{
              borderBottom: "1px solid #514329",
              paddingBottom: "17px",
              marginBottom: "24px",
            }}
          >
            <h2 style={{ color: "#F3DFA5", fontSize: "20px", margin: 0 }}>
              Project Information
            </h2>
            <p style={{ color: "#938978", fontSize: "12px", marginTop: "6px" }}>
              Please fill in the details below.
            </p>
          </div>

          <label style={labelStyle}>
            Full Name *
            <input
              style={inputStyle}
              name="customer_name"
              value={form.customer_name}
              onChange={updateField}
              placeholder="Enter your name"
              required
              maxLength={100}
            />
          </label>

          <label style={labelStyle}>
            Email Address *
            <input
              style={inputStyle}
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              placeholder="Enter your email"
              required
            />
          </label>

          <label style={labelStyle}>
            WhatsApp / Mobile Number *
            <input
              style={inputStyle}
              type="tel"
              name="phone"
              value={form.phone}
              onChange={updateField}
              placeholder="Enter mobile number"
              required
              maxLength={20}
            />
          </label>

          <label style={labelStyle}>
            Select Service *
            <select
              style={inputStyle}
              name="service_name"
              value={form.service_name}
              onChange={updateField}
              required
            >
              <option value="">Choose a service</option>
              <option value="Instagram Reels Editing">
                Instagram Reels Editing
              </option>
              <option value="YouTube Video Editing">
                YouTube Video Editing
              </option>
              <option value="Wedding Video Editing">
                Wedding Video Editing
              </option>
              <option value="Promotional Video">Promotional Video</option>
              <option value="Business Video">Business Video</option>
              <option value="Other Creative Editing">
                Other Creative Editing
              </option>
            </select>
          </label>

          <label style={labelStyle}>
            Project Details *
            <textarea
              style={{
                ...inputStyle,
                minHeight: "125px",
                resize: "vertical",
                fontFamily: "inherit",
              }}
              name="details"
              value={form.details}
              onChange={updateField}
              placeholder="Describe your video editing requirements..."
              required
              maxLength={3000}
            />
          </label>

          <label style={labelStyle}>
            Reference Video Link (Optional)
            <input
              style={inputStyle}
              type="url"
              name="reference_url"
              value={form.reference_url}
              onChange={updateField}
              placeholder="YouTube / Google Drive link"
            />
          </label>

          <label style={labelStyle}>
            Your Budget (Optional)
            <input
              style={inputStyle}
              name="budget"
              value={form.budget}
              onChange={updateField}
              placeholder="Enter your budget (e.g. 500)"
            />
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "8px",
              border: "1px solid #F3DFA5",
              borderRadius: "11px",
              background: loading
                ? "#806A36"
                : "linear-gradient(90deg,#B8860B,#F3DFA5,#D4AF37)",
              color: "#17120A",
              fontSize: "15px",
              fontWeight: 800,
              letterSpacing: "1px",
              cursor: loading ? "wait" : "pointer",
              boxShadow: "0 5px 25px #D4AF3730",
            }}
          >
            {loading ? "SUBMITTING YOUR ORDER..." : "SUBMIT YOUR ORDER"}
          </button>

          {/* Message */}
          {message && (
            <p
              role="status"
              style={{
                marginTop: "20px",
                textAlign: "center",
                color: trackingDetails ? "#E8D5A0" : "#F0B7A8",
                fontSize: "14px",
              }}
            >
              {message}
            </p>
          )}

          {/* Tracking Details */}
          {trackingDetails && submittedOrder && (
            <div
              style={{
                marginTop: "25px",
                padding: "20px",
                borderRadius: "15px",
                border: "1px solid #D4AF37",
                background: "linear-gradient(145deg,#29200F,#17140F)",
                boxShadow: "0 5px 25px #D4AF3715",
              }}
            >
              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <CheckCircle2
                  size={38}
                  color="#D4AF37"
                  style={{ margin: "0 auto 10px" }}
                />
                <h2 style={{ color: "#F3DFA5", fontSize: "21px", margin: 0 }}>
                  Order Confirmed!
                </h2>
                <p style={{ color: "#B5AA96", fontSize: "12px", marginTop: "8px" }}>
                  आपके Order की जानकारी सफलतापूर्वक सुरक्षित हो गई है।
                </p>
              </div>

              <div
                style={{
                  padding: "13px",
                  borderRadius: "10px",
                  background: "#0D0D10",
                  marginBottom: "12px",
                }}
              >
                <p style={{ color: "#D4AF37", fontSize: "11px", fontWeight: "bold" }}>
                  ORDER ID
                </p>
                <p
                  style={{
                    color: "#F3DFA5",
                    fontSize: "13px",
                    overflowWrap: "anywhere",
                    marginTop: "8px",
                  }}
                >
                  {trackingDetails.id}
                </p>
              </div>

              <div
                style={{
                  padding: "13px",
                  borderRadius: "10px",
                  background: "#0D0D10",
                }}
              >
                <p style={{ color: "#D4AF37", fontSize: "11px", fontWeight: "bold" }}>
                  PRIVATE TRACKING CODE
                </p>
                <p
                  style={{
                    color: "#F3DFA5",
                    fontSize: "13px",
                    overflowWrap: "anywhere",
                    marginTop: "8px",
                  }}
                >
                  {trackingDetails.token}
                </p>
              </div>

              <p
                style={{
                  color: "#C4B99F",
                  fontSize: "12px",
                  lineHeight: 1.7,
                  marginTop: "15px",
                }}
              >
                <ShieldCheck
                  size={15}
                  style={{ display: "inline", verticalAlign: "middle" }}
                />{" "}
                इन दोनों Codes को सुरक्षित रखें। इनके बिना आपका Order Track नहीं होगा।
              </p>

              {/* Copy Tracking Details */}
              <button
                type="button"
                onClick={copyTrackingDetails}
                style={{
                  width: "100%",
                  padding: "13px",
                  marginTop: "16px",
                  border: "1px solid #D4AF37",
                  borderRadius: "9px",
                  background: "linear-gradient(90deg,#B8860B,#F3DFA5)",
                  color: "#17120A",
                  fontWeight: "bold",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "9px",
                }}
              >
                {copied ? <CheckCircle2 size={17} /> : <Copy size={17} />}
                {copied ? "COPIED SUCCESSFULLY" : "COPY TRACKING DETAILS"}
              </button>

              {/* WhatsApp Notification */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "100%",
                  padding: "15px",
                  marginTop: "13px",
                  border: "1px solid #4ADE80",
                  borderRadius: "10px",
                  background: "linear-gradient(90deg,#15803D,#22C55E)",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: "14px",
                  letterSpacing: "0.5px",
                  textDecoration: "none",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                <MessageCircle size={20} />
                SEND ORDER ON WHATSAPP
              </a>
              
<a
  href="https://www.instagram.com/sahjanwa_editor?bql=MWI4eGI2N2EyZTI3dA"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    width: "100%",
    padding: "15px",
    marginTop: "12px",
    border: "1px solid #C13584",
    borderRadius: "10px",
    background: "linear-gradient(90deg,#833AB4,#C13584,#E1306C)",
    color: "#FFFFFF",
    fontWeight: 800,
    fontSize: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    textDecoration: "none",
    boxSizing: "border-box",
  }}
>
  FOLLOW US ON INSTAGRAM
</a>


              <p
                style={{
                  color: "#A99D88",
                  fontSize: "11px",
                  textAlign: "center",
                  lineHeight: 1.6,
                  marginTop: "12px",
                }}
              >
                WhatsApp खुलेगा और Order का Message तैयार मिलेगा।
                भेजने के लिए WhatsApp में Send दबाएँ।
              </p>
            </div>
          )}
        </form>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: "28px" }}>
          <p style={{ color: "#D4AF37", fontSize: "12px", letterSpacing: "2px" }}>
            SHAURYA VISUALS
          </p>
          <p style={{ color: "#77716A", fontSize: "11px", marginTop: "8px" }}>
            Premium Creative Video Editing Studio © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </main>
  );
}
